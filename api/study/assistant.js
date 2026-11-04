export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  if (!process.env.GEMINI_API_KEY) return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' })
  const { question = '', context = '', discipline = 'General Engineering' } = req.body || {}
  if (typeof question !== 'string' || !question.trim() || question.length > 5000) return res.status(400).json({ error: 'Enter a question under 5,000 characters.' })
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash'
  const prompt = `You are an educational engineering assistant for ${discipline}. Explain clearly, show assumptions and units, and distinguish estimates from verified results. Never present yourself as a licensed engineer. For safety-critical design, construction, electrical, chemical, or structural decisions, advise independent review by a qualified professional.\nSTUDENT QUESTION: ${question}\nOPTIONAL SOURCE CONTEXT: ${String(context).slice(0,12000)}`
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) })
    const payload = await response.json()
    if (!response.ok) return res.status(response.status).json({ error: payload.error?.message || 'Gemini request failed.' })
    const answer = payload.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('\n') || 'No answer was returned.'
    return res.status(200).json({ answer })
  } catch (e) { return res.status(500).json({ error: e.message || 'AI request failed.' }) }
}
