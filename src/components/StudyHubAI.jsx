
import { useState } from 'react'
import { extractStudyText } from '../lib/studyFileExtractor'
import { generateStudySet } from '../lib/studyHubAI'
import { UploadCloud, FolderOpen, FileText, Trash2, BookOpen, Plus, CheckCircle2 } from 'lucide-react'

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
  const [difficulty, setDifficulty] = useState('Intermediate')
  const [count, setCount] = useState(10)
  const [sets, setSets] = useState([])
  const [current, setCurrent] = useState(null)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  async function loadSets() {
    if (!supabase || !userId) return

    const { data, error: e } = await supabase
      .from('engineering_study_sets')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (e) throw e
    setSets(data || [])
  }

  
async function prepareFile(selected) {
  setFile(selected)
  setError('')
  setNotice('')
  setSourceText('')

  if (!selected) return

  setBusy(true)

  try {
    const extracted = await extractStudyText(selected)

    if (!extracted?.trim()) {
      throw new Error('No readable text was found in this file.')
    }

    setSourceText(extracted)
    setTitle(selected.name.replace(/\.[^.]+$/, ''))

    if (!supabase || !userId) {
      throw new Error('Please sign in to save materials.')
    }

    const bucket = 'study-materials'
    const safeName = selected.name.replace(/[^a-zA-Z0-9._-]/g, '_')
    const storagePath = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 9)}-${safeName}`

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

    setNotice(
      `${selected.name} extracted and saved to My Materials. ${extracted.length.toLocaleString()} characters ready.`
    )

  } catch (e) {
    setError(e.message || 'Unable to process or save this file.')
  } finally {
    setBusy(false)
  }
}

  async function createSet() {
    if (!sourceText.trim()) {
      setError('Upload a source file first.')
      return
    }

    if (!userId || !supabase) {
      setError('Please sign in before saving a study set.')
      return
    }

    setBusy(true)
    setError('')
    setNotice('')

    try {
      const generated = await generateStudySet({
  topic: title || file?.name || subject || 'Uploaded study material',
  sourceText,
  content: sourceText,
  title: title || file?.name || 'Study set',
  subject,
  type: kind,
  difficulty,
  count,
  discipline
})

      const content =
        typeof generated === 'string'
          ? JSON.parse(generated)
          : generated

      const payload = {
        user_id: userId,
        title: title || file?.name || 'Study set',
        type: kind,
        discipline,
        subject,
        source_name: file?.name || 'Uploaded notes',
        content,
        source_excerpt: sourceText.slice(0, 5000)
      }

      const { data, error: e } = await supabase
        .from('engineering_study_sets')
        .insert(payload)
        .select('*')
        .single()

      if (e) throw e

      setCurrent(data)
      setAnswers({})
      setResult(null)
      setTab('Study')
      setNotice('Your study set was generated and saved.')

      await loadSets()
    } catch (e) {
      setError(e.message || 'Unable to generate your study set.')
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

    const { error: e } = await supabase
      .from('engineering_study_sets')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)

    if (e) {
      setError(e.message)
    } else {
      if (current?.id === id) setCurrent(null)
      await loadSets()
      setNotice('Study set deleted.')
    }
  }

  async function submitAnswers() {
    const items =
      current?.content?.items ||
      current?.content?.questions ||
      []

    const score = items.filter(
      (item, i) => answers[i] === item.answer
    ).length

    setResult({ score, total: items.length })
    setError('')

    if (current?.id && current.type !== 'flashcards') {
      const { error: e } = await supabase
        .from('engineering_study_attempts')
        .insert({
          user_id: userId,
          study_set_id: current.id,
          score,
          total_items: items.length,
          answers
        })

      if (e) {
        setError(
          `Score calculated, but attempt could not be saved: ${e.message}`
        )
      }
    }
  }

  const items =
    current?.content?.items ||
    current?.content?.questions ||
    []

  return (
    <section className="space-y-5 text-slate-200">

      {/* HEADER */}
      <div>
        <p className="text-xs uppercase tracking-[.2em] text-cyan-400">
          Learning workspace
        </p>

        <h2 className="mt-1 text-2xl font-bold text-white">
          StudyHub
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Create source-based quizzes, practice exams,
          flashcards and reviewers from your own materials.
        </p>
      </div>

      {/* NAVIGATION */}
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
            className={`rounded-lg border px-3 py-2 text-sm transition ${
              tab === x
                ? 'border-cyan-400 bg-cyan-400/10 text-cyan-300'
                : 'border-white/10 text-slate-400 hover:border-cyan-400/40'
            }`}
          >
            {x}
          </button>
        ))}
      </div>

      {/* ALERTS */}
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

      {/* CREATE STUDY SET */}
      {tab === 'Create study set' && (
        <div className="grid gap-4 rounded-xl border border-white/10 bg-slate-900/60 p-4 md:grid-cols-2">

          {/* COMPACT FILE UPLOAD */}
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-slate-200">
              Upload Study Materials
            </p>

            <label className="block cursor-pointer">
              <span className="flex items-center gap-3 rounded-xl border border-dashed border-cyan-400/30 bg-slate-950/60 p-3 transition hover:border-cyan-400 hover:bg-cyan-400/5">

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400">
                  <UploadCloud size={21} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-white">
                    Choose a file
                  </span>

                  <span className="block text-xs text-slate-400">
                    PDF, PPTX, DOCX, TXT, MD or CSV
                  </span>
                </span>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-2 text-xs font-semibold text-slate-950">
                  <FolderOpen size={15} />
                  Browse
                </span>
              </span>

              <input
                type="file"
                accept=".pdf,.pptx,.docx,.txt,.md,.csv"
                onChange={e => prepareFile(e.target.files?.[0])}
                className="sr-only"
              />
            </label>

            {file && (
              <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950/60 p-2">
                <FileText size={16} className="shrink-0 text-cyan-400" />

                <span className="min-w-0 flex-1 truncate text-xs text-slate-300">
                  {file.name}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setFile(null)
                    setSourceText('')
                    setTitle('')
                    setNotice('')
                    setError('')
                  }}
                  className="text-slate-500 transition hover:text-red-400"
                  title="Remove file"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            )}
          </div>

          {/* TITLE */}
          <label className="space-y-2 text-sm">
            <span>Study set title</span>

            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter study set title"
              className="w-full rounded-lg border border-white/10 bg-slate-950 p-2 text-white outline-none focus:border-cyan-400"
            />
          </label>

          {/* SUBJECT */}
          <label className="space-y-2 text-sm">
            <span>Subject</span>

            <input
              value={subject}
              onChange={e => setSubject(e.target.value)}
              placeholder="e.g. Engineering Mechanics"
              className="w-full rounded-lg border border-white/10 bg-slate-950 p-2 text-white outline-none focus:border-cyan-400"
            />
          </label>

          {/* RESOURCE TYPE */}
          <label className="space-y-2 text-sm">
            <span>Resource type</span>

            <select
              value={kind}
              onChange={e => setKind(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-slate-950 p-2 text-white outline-none focus:border-cyan-400"
            >
              <option value="quiz">Quiz</option>
              <option value="exam">Practice exam</option>
              <option value="flashcards">Flashcards</option>
              <option value="reviewer">Reviewer</option>
            </select>
          </label>

          {/* DIFFICULTY */}
          <label className="space-y-2 text-sm">
            <span>Difficulty</span>

            <select
              value={difficulty}
              onChange={e => setDifficulty(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-slate-950 p-2 text-white outline-none focus:border-cyan-400"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </label>

          {/* ITEM COUNT */}
          <label className="space-y-2 text-sm">
            <span>Number of items</span>

            <input
              type="number"
              min="3"
              max="40"
              value={count}
              onChange={e =>
                setCount(
                  Math.max(3, Math.min(40, Number(e.target.value)))
                )
              }
              className="w-full rounded-lg border border-white/10 bg-slate-950 p-2 text-white outline-none focus:border-cyan-400"
            />
          </label>

          {/* FILE STATUS */}
          <div className="md:col-span-2">
            <p className="text-xs text-slate-500">
              {busy
                ? 'Processing your file or generating your study set…'
                : sourceText
                  ? `${sourceText.length.toLocaleString()} characters extracted and ready.`
                  : 'Upload a text-based source file to begin. Scanned PDFs and legacy .ppt/.doc files are not supported.'}
            </p>
          </div>

          {/* GENERATE */}
          <button
            disabled={busy || !sourceText || !userId}
            onClick={createSet}
            className="flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40 md:col-span-2"
          >
            <Plus size={18} />
            {busy ? 'Please wait…' : 'Generate and save study set'}
          </button>
        </div>
      )}

      {/* MY STUDY SETS */}
      {tab === 'My study sets' && (
        <div className="space-y-3">

          {sets.map(s => (
            <div
              key={s.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/60 p-4"
            >
              <div className="min-w-0">
                <p className="font-semibold text-white">
                  {s.title}
                </p>

                <p className="text-xs text-slate-500">
                  {s.type} · {s.subject || s.discipline} ·{' '}
                  {new Date(s.created_at).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => openSet(s)}
                  className="rounded-lg bg-cyan-400 px-3 py-2 text-xs font-semibold text-slate-950"
                >
                  Open
                </button>

                <button
                  onClick={() => deleteSet(s.id)}
                  className="rounded-lg border border-red-500/30 px-3 py-2 text-xs text-red-300 transition hover:bg-red-500/10"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {!sets.length && (
            <div className="rounded-xl border border-white/10 bg-slate-900/60 p-6 text-center">
              <BookOpen size={28} className="mx-auto mb-3 text-slate-500" />

              <p className="font-medium text-white">
                No saved study sets yet
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Create your first study set using your learning materials.
              </p>

              <button
                onClick={() => loadSets().catch(e => setError(e.message))}
                className="mt-4 rounded-lg border border-cyan-400/30 px-4 py-2 text-sm text-cyan-300 hover:bg-cyan-400/10"
              >
                Refresh study sets
              </button>
            </div>
          )}
        </div>
      )}

      {/* STUDY VIEW */}
      {tab === 'Study' && (
        <div className="space-y-4">

          {!current ? (
            <div className="rounded-xl border border-white/10 bg-slate-900/60 p-8 text-center">
              <BookOpen size={30} className="mx-auto mb-3 text-cyan-400" />

              <p className="font-semibold text-white">
                No study set selected
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Open a saved study set or create a new one.
              </p>

              <button
                onClick={() => setTab('Create study set')}
                className="mt-4 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950"
              >
                Create study set
              </button>
            </div>
          ) : (
            <div className="space-y-4 rounded-xl border border-white/10 bg-slate-900/60 p-4">

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wider text-cyan-400">
                    {current.type}
                  </p>

                  <h3 className="text-xl font-bold text-white">
                    {current.title}
                  </h3>

                  <p className="text-xs text-slate-500">
                    {current.subject || current.discipline}
                  </p>
                </div>

                <button
                  onClick={() => setTab('My study sets')}
                  className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 hover:border-cyan-400/40"
                >
                  Back to study sets
                </button>
              </div>

              {/* REVIEWER */}
              {current.type === 'reviewer' ? (
                <pre className="whitespace-pre-wrap rounded-lg bg-slate-950/60 p-4 text-sm leading-relaxed text-slate-300">
                  {typeof current.content === 'string'
                    ? current.content
                    : current.content?.reviewer ||
                      current.content?.content ||
                      JSON.stringify(current.content, null, 2)}
                </pre>

              ) : current.type === 'flashcards' ? (

                /* FLASHCARDS */
                <div className="grid gap-3 sm:grid-cols-2">
                  {items.map((x, i) => (
                    <details
                      key={i}
                      className="group rounded-xl border border-white/10 bg-slate-950/50 p-4"
                    >
                      <summary className="cursor-pointer font-medium text-white">
                        {x.front || x.question}
                      </summary>

                      <div className="mt-3 border-t border-white/10 pt-3 text-sm text-cyan-200">
                        {x.back || x.answer}
                      </div>
                    </details>
                  ))}
                </div>

              ) : (

                /* QUIZ AND EXAM */
                <>
                  {items.map((x, i) => (
                    <div
                      key={i}
                      className="space-y-3 border-b border-white/10 pb-4"
                    >
                      <p className="font-medium text-white">
                        {i + 1}. {x.question}
                      </p>

                      {(x.options || []).map((o, j) => (
                        <label
                          key={j}
                          className={`flex cursor-pointer items-start gap-2 rounded-lg border p-3 text-sm transition ${
                            answers[i] === o
                              ? 'border-cyan-400/50 bg-cyan-400/5 text-white'
                              : 'border-white/10 text-slate-300 hover:border-white/20'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${i}`}
                            checked={answers[i] === o}
                            onChange={() =>
                              setAnswers(p => ({ ...p, [i]: o }))
                            }
                            className="mt-1 accent-cyan-400"
                          />

                          {o}
                        </label>
                      ))}

                      {result && (
                        <div className="rounded-lg bg-slate-950/60 p-3 text-sm">
                          <p className="text-cyan-300">
                            Correct answer: {x.answer}
                          </p>

                          {x.explanation && (
                            <p className="mt-1 text-slate-400">
                              {x.explanation}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}

                  {items.length > 0 && (
                    <>
                      <button
                        onClick={submitAnswers}
                        disabled={!!result}
                        className="rounded-lg bg-cyan-400 px-4 py-3 font-semibold text-slate-950 disabled:opacity-50"
                      >
                        <span className="inline-flex items-center gap-2">
                          <CheckCircle2 size={17} />
                          Submit answers
                        </span>
                      </button>

                      {result && (
                        <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
                          <p className="text-sm text-slate-400">
                            Your score
                          </p>

                          <p className="mt-1 text-3xl font-bold text-white">
                            {result.score}/{result.total}
                          </p>

                          <p className="mt-1 text-sm text-cyan-300">
                            {Math.round(
                              (result.score / result.total) * 100
                            )}% correct
                          </p>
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
