import client from './client'

export async function listDepartments(params) {
  const res = await client.get('/department', { params })
  return res.data
}

export async function getDepartment(id) {
  const res = await client.get(`/department/${encodeURIComponent(String(id))}`)
  return res.data
}

export async function createDepartment(body) {
  const res = await client.post('/department', body)
  return res.data
}

export async function updateDepartment(id, body) {
  const res = await client.patch(`/department/${encodeURIComponent(String(id))}`, body)
  return res.data
}

export async function archiveDepartment(id) {
  const res = await client.delete(`/department/archive/${encodeURIComponent(String(id))}`)
  return res.data
}

export async function unarchiveDepartment(id) {
  const res = await client.patch(`/department/archive/${encodeURIComponent(String(id))}`)
  return res.data
}

export async function deleteDepartment(id) {
  const res = await client.delete(`/department/delete/${encodeURIComponent(String(id))}`)
  return res.data
}

export default {
  listDepartments,
  getDepartment,
  createDepartment,
  updateDepartment,
  archiveDepartment,
  unarchiveDepartment,
  deleteDepartment,
}
