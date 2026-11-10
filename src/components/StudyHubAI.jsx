
import { useState } from 'react'
import { extractStudyText } from '../lib/studyFileExtractor'
import {
  UploadCloud, FolderOpen, FileText, Trash2,
  BookOpen, Plus, CheckCircle2, X
} from 'lucide-react'

export default function StudyHubAI({
  supabase,
  userId,
  discipline = 'General Engineering'
}) {
  const [tab, setTab] = useState('Create study set')
  const [file, setFile] = useState(null)
  const [sourceText, setSourceText] = useState('')
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [kind, setKind] = useState('quiz')
  const [reviewer, setReviewer] = useState('')
  const [questions, setQuestions] = useState([
    { question: '', options: ['', '', '', ''], answer: '', explanation: '' }
  ])
  const [cards, setCards] = useState([
    { front: '', back: '' }
  ])
  const [sets, setSets] = useState([])
  const [current, setCurrent] = useState(null)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  async function loadSets() {
    if (!supabase || !userId) return

    const { data, error } = await supabase
      .from('engineering_study_sets')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    setSets(data || [])
  }

  async function prepareFile(selected) {
    setFile(selected || null)
    setSourceText('')
    setError('')
    setNotice('')

    if (!selected) return

    setBusy(true)

    try {
      const extracted = await extractStudyText(selected)

      if (!extracted?.trim()) {
        throw new Error('No readable text was found in this file.')
      }

      if (!supabase || !userId) {
        throw new Error('Please sign in to save materials.')
      }

      const bucket = 'study-materials'
      const safeName = selected.name.replace(/[^a-zA-Z0-9._-]/g, '_')
      const storagePath =
        `${userId}/${Date.now()}-${safeName}`

      const { error: storageError } = await supabase.storage
        .from(bucket)
        .upload(storagePath, selected, {
          contentType: selected.type || 'application/octet-stream',
          upsert: false
        })

      if (storageError) throw storageError

      const { error: recordError } = await supabase
        .from('study_materials')
        .insert({
          user_id: userId,
          file_name: selected.name,
          storage_path: storagePath,
          category: discipline,
          size_bytes: selected.size,
          mime_type: selected.type || 'application/octet-stream'
        })

      if (recordError) {
        await supabase.storage.from(bucket).remove([storagePath])
        throw recordError
      }

      setSourceText(extracted)
      setTitle(selected.name.replace(/\.[^.]+$/, ''))
      setNotice(`${selected.name} saved to My Materials.`)
    } catch (e) {
      setError(e.message || 'Unable to upload this file.')
    } finally {
      setBusy(false)
    }
  }

  function resetEditor() {
    setReviewer('')
    setQuestions([
      { question: '', options: ['', '', '', ''], answer: '', explanation: '' }
    ])
    setCards([{ front: '', back: '' }])
    setAnswers({})
    setResult(null)
  }

  async function createSet() {
    if (!title.trim()) {
      setError('Please enter a study set title.')
      return
    }

    if (!supabase || !userId) {
      setError('Please sign in before saving a study set.')
      return
    }

    let content

    if (kind === 'reviewer') {
      if (!reviewer.trim()) {
        setError('Please write your reviewer content.')
        return
      }
      content = { reviewer: reviewer.trim() }
    } else if (kind === 'flashcards') {
      const validCards = cards.filter(
        card => card.front.trim() && card.back.trim()
      )

      if (!validCards.length) {
        setError('Please create at least one complete flashcard.')
        return
      }

      content = {
        items: validCards.map(card => ({
          front: card.front.trim(),
          back: card.back.trim()
        }))
      }
    } else {
      const validQuestions = questions.filter(
        q => q.question.trim()
      )

      if (!validQuestions.length) {
        setError('Please add at least one question.')
        return
      }

      for (const q of validQuestions) {
        const options = q.options.map(x => x.trim()).filter(Boolean)

        if (options.length < 2) {
          setError('Each question needs at least two answer choices.')
          return
        }

        if (!options.includes(q.answer.trim())) {
          setError('The correct answer must match one of the choices.')
          return
        }
      }

      content = {
        items: validQuestions.map(q => ({
          question: q.question.trim(),
          options: q.options.map(x => x.trim()).filter(Boolean),
          answer: q.answer.trim(),
          explanation: q.explanation.trim()
        }))
      }
    }

    setBusy(true)
    setError('')
    setNotice('')

    try {
      const { data, error } = await supabase
        .from('engineering_study_sets')
        .insert({
          user_id: userId,
          title: title.trim(),
          type: kind,
          discipline,
          subject: subject.trim(),
          source_name: file?.name || 'Manually created',
          content,
          source_excerpt: sourceText.slice(0, 5000)
        })
        .select('*')
        .single()

      if (error) throw error

      setCurrent(data)
      setAnswers({})
      setResult(null)
      await loadSets()
      setTab('Study')
      setNotice('Your study set was saved successfully.')
    } catch (e) {
      setError(e.message || 'Unable to save your study set.')
    } finally {
      setBusy(false)
    }
  }

  function openSet(set) {
    setCurrent(set)
    setAnswers({})
    setResult(null)
    setError('')
    setTab('Study')
  }

  async function deleteSet(id) {
    if (!supabase || !userId) return

    const { error } = await supabase
      .from('engineering_study_sets')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)

    if (error) {
      setError(error.message)
      return
    }

    if (current?.id === id) setCurrent(null)

    await loadSets()
    setNotice('Study set deleted.')
  }

  async function submitAnswers() {
    const items = current?.content?.items || []

    const unanswered = items.some(
      (_, index) => !String(answers[index] ?? '').trim()
    )

    if (unanswered) {
      setError('Please answer all questions first.')
      return
    }

    const normalize = value =>
      String(value ?? '').trim().replace(/\s+/g, ' ').toLowerCase()

    const score = items.reduce((total, item, index) => {
      return total + (
        normalize(answers[index]) === normalize(item.answer) ? 1 : 0
      )
    }, 0)

    setResult({
      score,
      total: items.length,
      percentage: Math.round(score / items.length * 100)
    })

    setError('')

    if (current?.id && supabase && userId) {
      const { error } = await supabase
        .from('engineering_study_attempts')
        .insert({
          user_id: userId,
          study_set_id: current.id,
          score,
          total_items: items.length,
          answers
        })

      if (error) {
        setError(`Score calculated, but saving failed: ${error.message}`)
      }
    }
  }

  const items = current?.content?.items || []

  const inputClass =
    'w-full rounded-lg border border-white/10 bg-slate-950 p-3 text-white outline-none focus:border-cyan-400'

  const buttonClass =
    'rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-300'

  return (
    <section className="space-y-5 text-slate-200">
      <div>
        <p className="text-xs uppercase tracking-[.2em] text-cyan-400">
          Learning workspace
        </p>
        <h2 className="mt-1 text-2xl font-bold text-white">StudyHub</h2>
        <p className="mt-1 text-sm text-slate-400">
          Create and manage your own study materials, reviewers,
          flashcards, quizzes, and practice exams.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {['Create study set', 'My study sets', 'Study'].map(x => (
          <button
            key={x}
            onClick={() => {
              setTab(x)
              setError('')
              setNotice('')
              if (x === 'My study sets') {
                loadSets().catch(e => setError(e.message))
              }
            }}
            className={`rounded-lg border px-3 py-2 text-sm ${
              tab === x
                ? 'border-cyan-400 bg-cyan-400/10 text-cyan-300'
                : 'border-white/10 text-slate-400'
            }`}
          >
            {x}
          </button>
        ))}
      </div>

      {error && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          {error}
        </p>
      )}

      {notice && (
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">
          {notice}
        </p>
      )}

      {tab === 'Create study set' && (
        <div className="space-y-4 rounded-xl border border-white/10 bg-slate-900/60 p-4">
          <div className="space-y-2">
            <p className="font-semibold">Upload Study Materials</p>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-cyan-400/30 p-4">
              <UploadCloud className="text-cyan-400" />
              <span className="flex-1 text-sm">
                Choose PDF, PPTX, DOCX, TXT, MD or CSV
              </span>
              <span className={buttonClass}>
                <FolderOpen size={15} className="inline" /> Browse
              </span>
              <input
                type="file"
                accept=".pdf,.pptx,.docx,.txt,.md,.csv"
                className="hidden"
                onChange={e => prepareFile(e.target.files?.[0])}
              />
            </label>
            {file && (
              <p className="text-xs text-cyan-300">
                <FileText size={14} className="mr-1 inline" />
                {file.name}
              </p>
            )}
            {sourceText && (
              <p className="text-xs text-slate-400">
                {sourceText.length.toLocaleString()} characters extracted.
              </p>
            )}
          </div>

          <label className="block space-y-2 text-sm">
            Study set title
            <input
              className={inputClass}
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter a title"
            />
          </label>

          <label className="block space-y-2 text-sm">
            Subject
            <input
              className={inputClass}
              value={subject}
              onChange={e => setSubject(e.target.value)}
              placeholder="e.g. Engineering Mechanics"
            />
          </label>

          <label className="block space-y-2 text-sm">
            Resource type
            <select
              className={inputClass}
              value={kind}
              onChange={e => {
                setKind(e.target.value)
                setError('')
              }}
            >
              <option value="reviewer">Reviewer / Notes</option>
              <option value="flashcards">Flashcards</option>
              <option value="quiz">Quiz</option>
              <option value="exam">Practice Exam</option>
            </select>
          </label>

          {kind === 'reviewer' && (
            <label className="block space-y-2 text-sm">
              Reviewer content
              <textarea
                rows={10}
                className={inputClass}
                value={reviewer}
                onChange={e => setReviewer(e.target.value)}
                placeholder="Write or paste your reviewer here..."
              />
            </label>
          )}

          {kind === 'flashcards' && (
            <div className="space-y-3">
              {cards.map((card, i) => (
                <div key={i} className="space-y-2 rounded-lg border border-white/10 p-3">
                  <div className="flex justify-between">
                    <p className="font-medium">Card {i + 1}</p>
                    <button
                      onClick={() => setCards(old => old.filter((_, j) => j !== i))}
                      className="text-red-400"
                    >
                      <X size={17} />
                    </button>
                  </div>
                  <input
                    className={inputClass}
                    placeholder="Front / Question"
                    value={card.front}
                    onChange={e => setCards(old => old.map((c, j) =>
                      j === i ? { ...c, front: e.target.value } : c
                    ))}
                  />
                  <textarea
                    className={inputClass}
                    placeholder="Back / Answer"
                    value={card.back}
                    onChange={e => setCards(old => old.map((c, j) =>
                      j === i ? { ...c, back: e.target.value } : c
                    ))}
                  />
                </div>
              ))}
              <button
                className="border border-cyan-400/30 rounded-lg px-3 py-2 text-cyan-300"
                onClick={() => setCards(old => [...old, { front: '', back: '' }])}
              >
                <Plus size={15} className="inline" /> Add flashcard
              </button>
            </div>
          )}

          {(kind === 'quiz' || kind === 'exam') && (
            <div className="space-y-4">
              {questions.map((q, i) => (
                <div key={i} className="space-y-2 rounded-lg border border-white/10 p-3">
                  <div className="flex justify-between">
                    <p className="font-semibold">Question {i + 1}</p>
                    <button
                      onClick={() => setQuestions(old => old.filter((_, j) => j !== i))}
                      className="text-red-400"
                    >
                      <X size={17} />
                    </button>
                  </div>
                  <textarea
                    className={inputClass}
                    rows={2}
                    placeholder="Enter your question"
                    value={q.question}
                    onChange={e => setQuestions(old => old.map((item, j) =>
                      j === i ? { ...item, question: e.target.value } : item
                    ))}
                  />
                  {q.options.map((option, j) => (
                    <input
                      key={j}
                      className={inputClass}
                      placeholder={`Option ${String.fromCharCode(65 + j)}`}
                      value={option}
                      onChange={e => setQuestions(old => old.map((item, k) =>
                        k === i ? {
                          ...item,
                          options: item.options.map((o, n) =>
                            n === j ? e.target.value : o
                          )
                        } : item
                      ))}
                    />
                  ))}
                  <input
                    className={inputClass}
                    placeholder="Correct answer (must match an option)"
                    value={q.answer}
                    onChange={e => setQuestions(old => old.map((item, j) =>
                      j === i ? { ...item, answer: e.target.value } : item
                    ))}
                  />
                  <input
                    className={inputClass}
                    placeholder="Explanation (optional)"
                    value={q.explanation}
                    onChange={e => setQuestions(old => old.map((item, j) =>
                      j === i ? { ...item, explanation: e.target.value } : item
                    ))}
                  />
                </div>
              ))}
              <button
                className="border border-cyan-400/30 rounded-lg px-3 py-2 text-cyan-300"
                onClick={() => setQuestions(old => [...old, {
                  question: '', options: ['', '', '', ''],
                  answer: '', explanation: ''
                }])}
              >
                <Plus size={15} className="inline" /> Add question
              </button>
            </div>
          )}

          <button
            disabled={busy || !userId}
            onClick={createSet}
            className={`${buttonClass} w-full disabled:opacity-40`}
          >
            {busy ? 'Saving...' : 'Save study set'}
          </button>
        </div>
      )}

      {tab === 'My study sets' && (
        <div className="space-y-3">
          {sets.map(s => (
            <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/60 p-4">
              <div>
                <p className="font-semibold text-white">{s.title}</p>
                <p className="text-xs text-slate-500">
                  {s.type} · {s.subject || s.discipline} ·
                  {' '}{new Date(s.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2">
                <button className={buttonClass} onClick={() => openSet(s)}>
                  Open
                </button>
                <button
                  onClick={() => deleteSet(s.id)}
                  className="rounded-lg border border-red-500/30 px-3 py-2 text-xs text-red-300"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {!sets.length && (
            <div className="rounded-xl border border-white/10 p-6 text-center">
              <BookOpen className="mx-auto mb-2 text-slate-500" />
              No saved study sets yet.
              <button
                onClick={() => loadSets().catch(e => setError(e.message))}
                className="mt-3 block mx-auto text-cyan-300"
              >
                Refresh
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'Study' && (
        <div className="space-y-4">
          {!current ? (
            <div className="rounded-xl border border-white/10 p-8 text-center">
              <BookOpen className="mx-auto mb-3 text-cyan-400" />
              No study set selected.
            </div>
          ) : (
            <div className="space-y-4 rounded-xl border border-white/10 bg-slate-900/60 p-4">
              <div className="flex justify-between gap-3">
                <div>
                  <p className="text-xs uppercase text-cyan-400">{current.type}</p>
                  <h3 className="text-xl font-bold text-white">{current.title}</h3>
                  <p className="text-xs text-slate-500">{current.subject}</p>
                </div>
                <button
                  onClick={() => setTab('My study sets')}
                  className="text-sm text-cyan-300"
                >
                  Back
                </button>
              </div>

              {current.type === 'reviewer' ? (
                <div className="whitespace-pre-wrap rounded-lg bg-slate-950/60 p-4 text-sm leading-relaxed">
                  {current.content?.reviewer || current.content?.content || ''}
                </div>
              ) : current.type === 'flashcards' ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {items.map((item, i) => (
                    <details key={i} className="rounded-xl border border-white/10 bg-slate-950/50 p-4">
                      <summary className="cursor-pointer font-medium text-white">
                        {item.front}
                      </summary>
                      <div className="mt-3 border-t border-white/10 pt-3 text-sm text-cyan-200">
                        {item.back}
                      </div>
                    </details>
                  ))}
                </div>
              ) : (
                <>
                  {items.map((item, i) => (
                    <div key={i} className="space-y-3 border-b border-white/10 pb-4">
                      <p className="font-medium text-white">{i + 1}. {item.question}</p>
                      {(item.options || []).map((option, j) => (
                        <label key={j} className={`flex cursor-pointer gap-2 rounded-lg border p-3 text-sm ${
                          answers[i] === option
                            ? 'border-cyan-400 bg-cyan-400/5'
                            : 'border-white/10'
                        }`}>
                          <input
                            type="radio"
                            name={`q-${i}`}
                            checked={answers[i] === option}
                            disabled={!!result}
                            onChange={() => setAnswers(old => ({ ...old, [i]: option }))}
                          />
                          {option}
                        </label>
                      ))}
                      {result && (
                        <div className="rounded-lg bg-slate-950/60 p-3 text-sm">
                          <p className="text-cyan-300">Correct answer: {item.answer}</p>
                          {item.explanation && <p className="mt-1 text-slate-400">{item.explanation}</p>}
                        </div>
                      )}
                    </div>
                  ))}
                  {items.length > 0 && (
                    <>
                      <button
                        onClick={submitAnswers}
                        disabled={!!result}
                        className={`${buttonClass} disabled:opacity-50`}
                      >
                        <CheckCircle2 size={17} className="inline mr-2" />
                        Submit answers
                      </button>
                      {result && (
                        <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
                          <p className="text-sm text-slate-400">Your score</p>
                          <p className="text-3xl font-bold text-white">
                            {result.score}/{result.total}
                          </p>
                          <p className="text-cyan-300">{result.percentage}% correct</p>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  )
}
