async function postJSON(path, payload) {
  const response = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`)
  return data
}
export const generateStudySet = (payload) => postJSON('/api/study/generate', payload)
export const askEngineeringAI = (payload) => postJSON('/api/study/assistant', payload)
