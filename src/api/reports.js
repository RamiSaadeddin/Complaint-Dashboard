import client from './client'

// Fetch various reports / statistics. API may return an object or list.
export async function fetchReports(params) {
  const res = await client.get('/statistics', { params }).catch(async (err) => {
    if (err?.response?.status === 404) {
      // Try alternate common path
      const r2 = await client.get('/reports', { params })
      return r2.data
    }
    throw err
  })
  return res.data || res
}

export default {
  fetchReports,
}
