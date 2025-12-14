import client from './client'

export async function createEmployee(body) {
  const res = await client.post('/user/employee', body)
  return res.data
}

export async function updateEmployeeProfile(id, body) {
  const res = await client.patch(`/user/employee/profile/${encodeURIComponent(String(id))}`, body)
  return res.data
}

export async function promoteEmployee(id) {
  const res = await client.post(`/user/employee/promote/${encodeURIComponent(String(id))}`)
  return res.data
}

export async function archiveUser(id) {
  const res = await client.delete(`/user/archive/${encodeURIComponent(String(id))}`)
  return res.data
}

export async function getProfile() {
  const res = await client.get('/user/profile')
  return res.data
}

export async function updateProfile(body) {
  const res = await client.patch('/user/profile', body)
  return res.data
}

export default {
  createEmployee,
  updateEmployeeProfile,
  promoteEmployee,
  archiveUser,
  getProfile,
  updateProfile,
}
