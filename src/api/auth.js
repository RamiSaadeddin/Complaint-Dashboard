import client from './client'

export async function login(payload) {
  // Map the frontend `username` to backend `email` field used by your API
  const body = { email: payload.username, password: payload.password }
  // Primary endpoint seen in your Insomnia collection
  try {
    const res = await client.post('/authentication/signin', body)
    return res.data
  } catch (err) {
    // try alternative signin routes used in some backends
    if (err?.response?.status === 404) {
      const res = await client.post('/authentication/login', body)
      return res.data
    }
    throw err
  }
}

export async function signup(payload) {
  // send full payload expected by backend
  const body = { ...payload }
  try {
    const res = await client.post('/authentication/signup', body)
    return res.data
  } catch (err) {
    if (err?.response?.status === 404) {
      const res = await client.post('/authentication/register', body)
      return res.data
    }
    throw err
  }
}

export async function refresh(refreshToken) {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'}/authentication/refresh-tokens`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })
    if (!res.ok) throw new Error('refresh failed')
    return res.json()
  } catch (err) {
    throw err
  }
}

export async function signout() {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'}/authentication/signout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
    if (!res.ok) {
      // ignore errors on signout
      return null
    }
    return res.json().catch(() => null)
  } catch (err) {
    return null
  }
}
