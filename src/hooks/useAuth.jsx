import React, { createContext, useContext, useState } from "react";
import * as authApi from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("user");
    return u ? JSON.parse(u) : null;
  });

  const login = async (payload) => {
    const data = await authApi.login(payload);
    const token = data?.accessToken || data?.token;
    if (token) {
      localStorage.setItem("token", token);
      if (data.refreshToken)
        localStorage.setItem("refreshToken", data.refreshToken);
      const profile = data.user || {
        username: payload.username,
        role: data.role,
      };
      localStorage.setItem("user", JSON.stringify(profile));
      setUser(profile);
    }
    return data;
  };

  const signup = async (payload) => {
    const data = await authApi.signup(payload);
    return data;
  };

  const logout = () => {
    try {
      authApi.signout();
    } catch (e) {}
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("refreshToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
