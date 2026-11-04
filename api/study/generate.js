export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  if (!process.env.GEMINI_API_KEY) return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' })
  const { text = '', title = 'Study material', subject = '', type = 'quiz', difficulty = 'Intermediate', count = 10, discipline = 'General Engineering' } = req.body || {}
  if (typeof text !== 'string' || !text.trim() || text.length > 70000) return res.status(400).json({ error: 'Source text is missing or too long.' })
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash'
  const schema = type === 'reviewer' ? 'Return JSON with sections (array of objects with heading and content), keyTerms (array), and formulas (array).' : type === 'flashcards' ? 'Return JSON with items array; each item has front and back.' : 'Return JSON with items array; each item has question, options (array of 4 strings), answer (exact option text), and explanation.'
  const prompt = `Create a careful ${difficulty} ${type} for ${discipline}. Subject: ${subject}. Source title: ${title}. Make ${Math.max(3, Math.min(40, Number(count) || 10))} items where applicable. Use only the provided source; do not invent source-specific facts or formulas. If the source is insufficient, say so in the content. ${schema}\nSOURCE:\n${text}`
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.3 } }) })
    const payload = await response.json()
    if (!response.ok) return res.status(response.status).json({ error: payload.error?.message || 'Gemini generation failed.' })
    const raw = payload.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '{}'
    try { return res.status(200).json(JSON.parse(raw)) } catch { return res.status(502).json({ error: 'The AI returned invalid JSON. Try again.' }) }
  } catch (e) { return res.status(500).json({ error: e.message || 'AI request failed.' }) }
}
