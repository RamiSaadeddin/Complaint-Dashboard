import client from './client'

export async function uploadAttachment(formData) {
  // formData should be a FormData instance with file field(s)
  const res = await client.post('/attachment/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return res.data
}

export async function downloadAttachment(id) {
  const res = await client.get(`/attachment/download/${encodeURIComponent(String(id))}`, { responseType: 'blob' })
  return res.data
}

export default { uploadAttachment, downloadAttachment }
