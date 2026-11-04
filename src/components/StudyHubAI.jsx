import { useState } from 'react'
import { extractStudyText } from '../lib/studyFileExtractor'
import { generateStudySet, askEngineeringAI } from '../lib/studyHubAI'
import { UploadCloud, FolderOpen } from "lucide-react";

export default function StudyHubAI({ supabase, userId, discipline = 'General Engineering' }) {
  const [tab, setTab] = useState('Create study set')
  const [file, setFile] = useState(null)
  const [sourceText, setSourceText] = useState('')
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [kind, setKind] = useState('quiz')
  const [difficulty, setDifficulty] = useState('Intermediate')
  const [count, setCount] = useState(10)
  const [sets, setSets] = useState([])
  const [current, setCurrent] = useState(null)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [question, setQuestion] = useState('')
  const [chat, setChat] = useState([])

  async function loadSets() {
    if (!supabase || !userId) return
    const { data, error: e } = await supabase.from('engineering_study_sets').select('*').eq('user_id', userId).order('created_at', { ascending: false })
    if (e) throw e
    setSets(data || [])
  }
  async function prepareFile(selected) {
    setFile(selected); setError(''); setNotice(''); setSourceText('')
    if (!selected) return
    setBusy(true)
    try { const extracted = await extractStudyText(selected); setSourceText(extracted); setTitle(selected.name.replace(/\.[^.]+$/, '')); setNotice(`Extracted ${extracted.length.toLocaleString()} characters from ${selected.name}.`) }
    catch (e) { setError(e.message); setFile(null) }
    finally { setBusy(false) }
  }
  async function createSet() {
    if (!sourceText.trim()) { setError('Upload a source file first.'); return }
    setBusy(true); setError(''); setNotice('')
    try {
      const generated = await generateStudySet({ text: sourceText, title: title || file?.name || 'Study set', subject, type: kind, difficulty, count, discipline })
      const payload = { user_id: userId, title: title || file?.name || 'Study set', type: kind, discipline, subject, source_name: file?.name || 'Uploaded notes', content: generated, source_excerpt: sourceText.slice(0, 5000) }
      const { data, error: e } = await supabase.from('engineering_study_sets').insert(payload).select('*').single()
      if (e) throw e
      setCurrent(data); setAnswers({}); setResult(null); setNotice('Your study set was generated and saved.')
      await loadSets()
    } catch (e) { setError(e.message) } finally { setBusy(false) }
  }
  async function openSet(set) { setCurrent(set); setAnswers({}); setResult(null); setTab('Study') }
  async function deleteSet(id) { const { error: e } = await supabase.from('engineering_study_sets').delete().eq('id', id).eq('user_id', userId); if (e) setError(e.message); else await loadSets() }
  async function submitAnswers() {
    const items = current?.content?.items || current?.content?.questions || []
    const score = items.filter((item, i) => answers[i] === item.answer).length
    setResult({ score, total: items.length })
    if (current?.id && current.type !== 'flashcards') {
      const { error: e } = await supabase.from('engineering_study_attempts').insert({ user_id: userId, study_set_id: current.id, score, total_items: items.length, answers })
      if (e) setError(`Score calculated, but attempt could not be saved: ${e.message}`)
    }
  }
  async function sendQuestion() {
    if (!question.trim()) return
    const q = question; setQuestion(''); setChat(prev => [...prev, { role: 'user', text: q }]); setBusy(true); setError('')
    try { const response = await askEngineeringAI({ question: q, discipline, context: sourceText.slice(0, 12000) }); setChat(prev => [...prev, { role: 'assistant', text: response.answer || 'No answer returned.' }]) }
    catch (e) { setError(e.message) } finally { setBusy(false) }
  }
  const items = current?.content?.items || current?.content?.questions || []
  return <section className="space-y-5 text-slate-200">
    <div><p className="text-xs uppercase tracking-[.2em] text-cyan-400">Learning workspace</p><h2 className="mt-1 text-2xl font-bold text-white">StudyHub AI</h2><p className="mt-1 text-sm text-slate-400">Create source-based quizzes, practice exams, flashcards and reviewers from your own materials.</p></div>
    <div className="flex flex-wrap gap-2">{['Create study set','My study sets','Engineering AI','Study'].map(x => <button key={x} onClick={() => { setTab(x); if (x === 'My study sets') loadSets().catch(e => setError(e.message)) }} className={`rounded-lg border px-3 py-2 text-sm ${tab===x?'border-cyan-400 bg-cyan-400/10 text-cyan-300':'border-white/10 text-slate-400'}`}>{x}</button>)}</div>
    {error && <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}{notice && <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">{notice}</p>}
    {tab==='Create study set' && <div className="grid gap-4 rounded-xl border border-white/10 bg-slate-900/60 p-4 md:grid-cols-2">

<label className="block space-y-3 text-sm">
  <span className="font-semibold text-slate-200">
    Upload Study Materials
  </span>

  <span className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-cyan-400/30 bg-slate-900/60 px-5 py-8 text-center transition hover:border-cyan-400 hover:bg-cyan-400/5">
    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400">
      <UploadCloud size={30} />
    </span>
    <span className="font-semibold text-white">
      Drop your study materials here
    </span>
    <span className="text-xs text-slate-400">
      PDF, PPTX, DOCX, TXT, MD or CSV
    </span>
    <span className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950">
      <FolderOpen size={18} />
      Choose File
    </span>
    <span className="text-xs text-slate-500">
      Click to browse your device
    </span>
  </span>

  <input
    type="file"
    accept=".pdf,.pptx,.docx,.txt,.md,.csv"
    onChange={e => prepareFile(e.target.files?.[0])}
    className="sr-only"
  />
</label>
      <label className="space-y-2 text-sm">Study set title<input value={title} onChange={e=>setTitle(e.target.value)} className="w-full rounded-lg border border-white/10 bg-slate-950 p-2" /></label>
      <label className="space-y-2 text-sm">Subject<input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="e.g. Engineering Mechanics" className="w-full rounded-lg border border-white/10 bg-slate-950 p-2" /></label>
      <label className="space-y-2 text-sm">Resource type<select value={kind} onChange={e=>setKind(e.target.value)} className="w-full rounded-lg border border-white/10 bg-slate-950 p-2"><option value="quiz">Quiz</option><option value="exam">Practice exam</option><option value="flashcards">Flashcards</option><option value="reviewer">Reviewer</option></select></label>
      <label className="space-y-2 text-sm">Difficulty<select value={difficulty} onChange={e=>setDifficulty(e.target.value)} className="w-full rounded-lg border border-white/10 bg-slate-950 p-2"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
      <label className="space-y-2 text-sm">Number of items<input type="number" min="3" max="40" value={count} onChange={e=>setCount(Math.max(3,Math.min(40,Number(e.target.value))))} className="w-full rounded-lg border border-white/10 bg-slate-950 p-2" /></label>
      <p className="md:col-span-2 text-xs text-slate-500">{busy?'Processing…':sourceText?`${sourceText.length.toLocaleString()} characters extracted.`:'Upload a text-based source file to begin. Scanned PDFs and legacy .ppt/.doc are not supported.'}</p>
      <button disabled={busy||!sourceText||!userId} onClick={createSet} className="rounded-lg bg-cyan-400 px-4 py-3 font-semibold text-slate-950 disabled:opacity-40 md:col-span-2">{busy?'Please wait…':'Generate and save study set'}</button>
    </div>}
    {tab==='My study sets' && <div className="space-y-3">{sets.map(s=><div key={s.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/60 p-4"><div><p className="font-semibold text-white">{s.title}</p><p className="text-xs text-slate-500">{s.type} · {s.subject||s.discipline} · {new Date(s.created_at).toLocaleDateString()}</p></div><div className="flex gap-2"><button onClick={()=>openSet(s)} className="rounded-lg bg-cyan-400 px-3 py-2 text-xs font-semibold text-slate-950">Open</button><button onClick={()=>deleteSet(s.id)} className="rounded-lg border border-red-500/30 px-3 py-2 text-xs text-red-300">Delete</button></div></div>)}{!sets.length&&<button onClick={()=>loadSets().catch(e=>setError(e.message))} className="rounded-lg border border-white/10 px-4 py-3 text-sm">Load my saved study sets</button>}</div>}
    {tab==='Study' && current && <div className="space-y-4 rounded-xl border border-white/10 bg-slate-900/60 p-4"><h3 className="text-xl font-bold text-white">{current.title}</h3>{current.type==='reviewer'?<pre className="whitespace-pre-wrap text-sm text-slate-300">{JSON.stringify(current.content,null,2)}</pre>:current.type==='flashcards'?items.map((x,i)=><details key={i} className="rounded-lg border border-white/10 p-3"><summary className="cursor-pointer">{x.front||x.question}</summary><p className="mt-2 text-sm text-cyan-200">{x.back||x.answer}</p></details>):<>{items.map((x,i)=><div key={i} className="space-y-2 border-b border-white/10 pb-4"><p className="font-medium">{i+1}. {x.question}</p>{(x.options||[]).map((o,j)=><label key={j} className="flex gap-2 text-sm text-slate-300"><input type="radio" name={`q-${i}`} checked={answers[i]===o} onChange={()=>setAnswers(p=>({...p,[i]:o}))}/>{o}</label>)}{result&&<p className="text-xs text-cyan-300">Correct answer: {x.answer}{x.explanation?` — ${x.explanation}`:''}</p>}</div>)}<button onClick={submitAnswers} className="rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950">Submit answers</button>{result&&<p className="font-semibold text-white">Score: {result.score}/{result.total}</p>}</>}</div>}
    {tab==='Engineering AI' && <div className="space-y-3 rounded-xl border border-white/10 bg-slate-900/60 p-4"><div className="max-h-96 space-y-3 overflow-auto">{chat.map((m,i)=><p key={i} className={`rounded-lg p-3 text-sm ${m.role==='user'?'ml-8 bg-cyan-400/10 text-cyan-100':'mr-8 bg-slate-800 text-slate-200'}`}>{m.text}</p>)}</div><div className="flex gap-2"><input value={question} onChange={e=>setQuestion(e.target.value)} onKeyDown={e=>e.key==='Enter'&&sendQuestion()} placeholder="Ask an engineering question…" className="min-w-0 flex-1 rounded-lg border border-white/10 bg-slate-950 p-3 text-sm"/><button disabled={busy} onClick={sendQuestion} className="rounded-lg bg-cyan-400 px-4 text-sm font-semibold text-slate-950">Send</button></div><p className="text-xs text-slate-500">AI explanations are educational aids. Independently verify calculations and safety-critical engineering decisions.</p></div>}
  </section>
}
