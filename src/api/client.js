import axios from "axios";

/**
 * IMPORTANT:
 * VITE_API_BASE_URL must point to the BACKEND, not Vite.
 * Example: http://localhost:3000
 */
const API_BASE =
  import.meta.env.VITE_API_BASE_URL ??
  "http://localhost:3000"; // 👈 adjust if backend uses another port

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false, // set to true ONLY if backend uses cookies
});

/* =========================
   REQUEST INTERCEPTOR
   ========================= */
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* =========================
   TOKEN REFRESH LOGIC
   ========================= */
let isRefreshing = false;
let refreshQueue = [];

async function doRefresh() {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) throw new Error("No refresh token");

  const res = await fetch(`${API_BASE}/authentication/refresh-tokens`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || "Refresh token failed");
  }

  const data = await res.json();
  const accessToken = data?.accessToken || data?.token;

  if (accessToken) {
    localStorage.setItem("token", accessToken);
    if (data.refreshToken) {
      localStorage.setItem("refreshToken", data.refreshToken);
    }
  }

  return accessToken;
}

/* =========================
   RESPONSE INTERCEPTOR
   ========================= */
client.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error?.config;
    const status = error?.response?.status;

    if (status === 401 && original && !original._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          refreshQueue.push({ resolve, reject });
        })
          .then(() => client(original))
          .catch((err) => Promise.reject(err));
      }

      original._retry = true;
      isRefreshing = true;

      try {
        await doRefresh();
        refreshQueue.forEach((q) => q.resolve());
        refreshQueue = [];
        isRefreshing = false;
        return client(original);
      } catch (e) {
        refreshQueue.forEach((q) => q.reject(e));
        refreshQueue = [];
        isRefreshing = false;

        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");

        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }

        return Promise.reject(e);
      }
    }

    return Promise.reject(error);
  }
);

export default client;
