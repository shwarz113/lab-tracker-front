export const API = import.meta.env.VITE_API_URL || 'https://lab-tracker-back.onrender.com'

export interface Metric {
  id: string
  userId: string
  name: string
  unit?: string | null
  refLow?: number | null
  refHigh?: number | null
  _count?: { values: number }
}

export interface ValuePoint {
  id?: string
  metricId?: string
  date: string
  value: number
}

export async function fetchHealth(): Promise<any> {
  const res = await fetch(`${API}/api/health`)
  if (!res.ok) throw new Error('Failed to fetch metrics')
  return res.json()
}

export async function fetchMetrics(): Promise<{ metrics: Metric[] }> {
  const res = await fetch(`${API}/api/metrics`)
  if (!res.ok) throw new Error('Failed to fetch metrics')
  return res.json()
}

export async function fetchValues(name?: string, unit?: string, from?: string, to?: string): Promise<{ values: ValuePoint[] }> {
  const url = new URL(`${API}/api/values`)
  if (name) url.searchParams.set('name', name)
  if (unit) url.searchParams.set('unit', unit)
  if (from) url.searchParams.set('from', from)
  if (to) url.searchParams.set('to', to)
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch values')
  return res.json()
}

export async function uploadPdf(file: File): Promise<{ ok: boolean; inserted?: number; preview?: any[]; error?: string }> {
  const fd = new FormData()
  fd.append('file', file)
  const res = await fetch(`${API}/api/labs`, { method: 'POST', body: fd })
  if (!res.ok) throw new Error(`Upload failed with status ${res.status}`)
  return res.json()
}
