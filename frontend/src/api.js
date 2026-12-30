import axios from 'axios'

// Vite dev server proxies /api -> http://127.0.0.1:8000 (see vite.config.js)
const client = axios.create({
  baseURL: '/api',
  timeout: 15000,
})

export async function checkHealth() {
  const res = await client.get('/health')
  return res.data
}

export async function analyzeProfile(profile) {
  const res = await client.post('/analyze-profile', profile)
  return res.data
}

export async function getDemoProfiles() {
  const res = await client.get('/demo-profiles')
  return res.data.profiles
}

export async function saveDemoProfile(profile) {
  const res = await client.post('/save-demo-profile', profile)
  return res.data
}

export async function downloadReport(profile) {
  const res = await client.post('/generate-report', profile, { responseType: 'blob' })
  const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }))
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', `healthwise_report_${profile.name.replace(/\s+/g, '_')}.pdf`)
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.URL.revokeObjectURL(url)
}

// Extracts a friendly error message from an axios error, including
// FastAPI/Pydantic validation error arrays.
export function friendlyError(err) {
  const detail = err?.response?.data?.detail
  if (!detail) return 'Something went wrong. Please check your connection and try again.'
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) {
    return detail.map((d) => d.msg || 'Invalid input').join(' ')
  }
  return 'Something went wrong. Please try again.'
}
