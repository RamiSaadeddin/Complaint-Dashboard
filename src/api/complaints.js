import client from './client'

// Attempts to retrieve complaints. Tries employee-scoped endpoint first,
// then generic admin endpoint.
export async function fetchComplaints(params) {
  try {
    const res = await client.get('/complaints/employee/assigned-complaints', { params })
    return res.data
  } catch (err) {
    if (err?.response?.status === 404) {
      const res = await client.get('/complaints', { params })
      return res.data
    }
    throw err
  }
}

export async function fetchAssignedComplaints() {
  const res = await client.get('/complaints/employee/assigned-complaints')
  return res.data
}

export async function fetchDepartmentComplaints() {
  const res = await client.get('/complaints/employee/department-complaints')
  return res.data
}

export async function fetchComplaint(id) {
  // sanitize id in case it contains a prefixed path (e.g. "employee/000..")
  const rawId = String(id)
  const safeId = rawId.includes('/') ? rawId.split('/').pop() : rawId
  const res = await client.get(`/complaints/${encodeURIComponent(String(safeId))}`)
  return res.data
}

export async function updateComplaintStatus(id, status) {
  const res = await client.patch(`/complaints/employee/${id}/status`, { status }).catch(async (err) => {
    if (err?.response?.status === 404) return client.patch(`/complaints/${id}/status`, { status })
    throw err
  })
  return res.data
}

export async function addNote(id, note) {
  const attempts = [
    () => client.post(`/complaints/${id}/notes`, note),
    () => client.post(`/complaints/${id}/comment`, note),
    () => client.post(`/complaints/${id}/comments`, note),
    () => client.post(`/comment`, { complaintId: id, ...note }),
  ]

  let lastErr
  for (const attempt of attempts) {
    try {
      const res = await attempt()
      return res.data
    } catch (err) {
      lastErr = err
      if (err?.response?.status === 404) continue
      throw err
    }
  }
  throw lastErr
}

export async function assignComplaint(id) {
  // Assign to current employee (self) if endpoint exists
  try {
    const res = await client.post(`/complaints/employee/${encodeURIComponent(String(id))}/assign`)
    return res.data
  } catch (err) {
    if (err?.response?.status === 404) {
      const r2 = await client.post(`/complaints/${encodeURIComponent(String(id))}/assign`)
      return r2.data
    }
    throw err
  }
}

export async function archiveComplaint(id) {
  try {
    const res = await client.delete(`/complaints/employee/${encodeURIComponent(String(id))}/archive`)
    return res.data
  } catch (err) {
    if (err?.response?.status === 404) {
      const r2 = await client.delete(`/complaints/${encodeURIComponent(String(id))}/archive`)
      return r2.data
    }
    throw err
  }
}

export async function unarchiveComplaint(id) {
  try {
    const res = await client.patch(`/complaints/employee/${encodeURIComponent(String(id))}/archive`)
    return res.data
  } catch (err) {
    if (err?.response?.status === 404) {
      const r2 = await client.patch(`/complaints/${encodeURIComponent(String(id))}/archive`)
      return r2.data
    }
    throw err
  }
}
