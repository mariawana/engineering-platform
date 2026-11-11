
import { useEffect, useState } from 'react'
import { extractStudyText } from '../lib/studyFileExtractor'
import {
  UploadCloud, FolderOpen, FileText, BookOpen,
  Plus, CheckCircle2, X, Trash2, Trophy,
  BarChart3, ClipboardCheck, Search, RotateCcw,
  Eye, EyeOff, Clock, Layers, GraduationCap,
  BookMarked, ChevronRight, Sparkles, Target
} from 'lucide-react'

const emptyQuestion = () => ({
  question: '',
  options: ['', '', '', ''],
  answer: '',
  explanation: ''
})

function shuffleItems(items) {
  const shuffled = [...items]

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  return shuffled
}

function normalizeAnswer(value) {
  return String(value ?? '').trim().replace(/\s+/g, ' ').toLowerCase()
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

const typeInfo = {
  reviewer: {
    label: 'Reviewer',
    icon: BookOpen,
    color: 'text-cyan-300',
    background: 'bg-cyan-400/10',
    border: 'border-cyan-400/20'
  },
  flashcards: {
    label: 'Flashcards',
    icon: Layers,
    color: 'text-violet-300',
    background: 'bg-violet-400/10',
    border: 'border-violet-400/20'
  },
  quiz: {
    label: 'Quiz',
    icon: ClipboardCheck,
    color: 'text-amber-300',
    background: 'bg-amber-400/10',
    border: 'border-amber-400/20'
  },
  exam: {
    label: 'Practice Exam',
    icon: GraduationCap,
    color: 'text-emerald-300',
    background: 'bg-emerald-400/10',
    border: 'border-emerald-400/20'
  }
}

function ReviewerDisplay({ content }) {
  const reviewer = content?.reviewer || content?.content || ''

  const sections = reviewer
    .split(/\n-{5,}\n/)
    .filter(section => section.trim())

  if (!reviewer.trim()) {
    return <p className="text-sm text-slate-500">This reviewer has no content.</p>
  }

  return (
    <div className="space-y-4">
      {sections.map((section, index) => {
        const lines = section.trim().split('\n')
        const heading = lines.shift()
        const body = lines.join('\n').trim()

        return (
          <article
            key={index}
            className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/70"
          >
            <div className="border-b border-cyan-400/20 bg-cyan-400/5 px-4 py-3">
              <h3 className="font-bold tracking-wide text-cyan-300">{heading}</h3>
            </div>

            <div className="space-y-2 p-4">
              {body.split('\n').map((line, lineIndex) => {
                const trimmed = line.trim()

                if (!trimmed) return <div key={lineIndex} className="h-1" />

                const isFormula = trimmed.includes('=') && trimmed.length < 180
                const isList = /^([-•*]|\d+[.)])\s/.test(trimmed)

                return (
                  <p
                    key={lineIndex}
                    className={
                      isFormula
                        ? 'rounded-lg border border-cyan-400/20 bg-slate-950 px-3 py-2 font-mono text-sm leading-6 text-cyan-200'
                        : isList
                          ? 'pl-3 text-sm leading-7 text-slate-300'
                          : 'whitespace-pre-wrap text-sm leading-7 text-slate-300'
                    }
                  >
                    {trimmed}
                  </p>
                )
              })}
            </div>
          </article>
        )
      })}
    </div>
  )
}

function EmptyState({ icon: Icon = BookOpen, title, description, action, onAction }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 px-5 py-10 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
        <Icon size={25} className="text-cyan-300" />
      </div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
        {description}
      </p>
      {action && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          {action}
        </button>
      )}
    </div>
  )
}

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
  const [kind, setKind] = useState('reviewer')

  const [examMinutes, setExamMinutes] = useState(30)
  const [timerSeconds, setTimerSeconds] = useState(0)

  const [reviewerOverview, setReviewerOverview] = useState('')
  const [reviewerObjectives, setReviewerObjectives] = useState('')
  const [reviewerConcepts, setReviewerConcepts] = useState('')
  const [reviewerFormulas, setReviewerFormulas] = useState('')
  const [reviewerExamples, setReviewerExamples] = useState('')
  const [reviewerPractice, setReviewerPractice] = useState('')
  const [reviewerAnswerKey, setReviewerAnswerKey] = useState('')

  const [questions, setQuestions] = useState([emptyQuestion()])
  const [cards, setCards] = useState([{ front: '', back: '' }])

  const [sets, setSets] = useState([])
  const [attempts, setAttempts] = useState([])
  const [current, setCurrent] = useState(null)
  const [studyItems, setStudyItems] = useState([])
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [showAnswerReview, setShowAnswerReview] = useState(false)

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  const inputClass =
    'w-full min-w-0 rounded-xl border border-white/10 bg-slate-950/80 p-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10'

  const buttonClass =
    'rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50'

  const completionAttempts = attempts.filter(
    attempt => attempt.answers?.__studyhub_event === 'completion'
  )

  const quizAttempts = attempts.filter(
    attempt => attempt.answers?.__studyhub_event !== 'completion'
  )

  const completedIds = new Set(
    completionAttempts.map(attempt => attempt.study_set_id)
  )

  const currentCompleted = current
    ? completedIds.has(current.id)
    : false

  const filteredSets = sets.filter(set => {
    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      !search ||
      set.title?.toLowerCase().includes(search) ||
      set.subject?.toLowerCase().includes(search) ||
      set.discipline?.toLowerCase().includes(search)

    const matchesType =
      typeFilter === 'all' || set.type === typeFilter

    return matchesSearch && matchesType
  })

  const averageScore = quizAttempts.length
    ? Math.round(
        quizAttempts.reduce((total, attempt) => {
          const totalItems = Number(attempt.total_items) || 0
          return total + (totalItems > 0
            ? Number(attempt.score) / totalItems * 100
            : 0)
        }, 0) / quizAttempts.length
      )
    : 0

  const completionPercentage = sets.length
    ? Math.round(completedIds.size / sets.length * 100)
    : 0

  useEffect(() => {
    if (
      tab !== 'Study' ||
      current?.type !== 'exam' ||
      result ||
      studyItems.length === 0
    ) return

    if (timerSeconds <= 0) {
      submitAnswers(true)
      return
    }

    const timer = setTimeout(() => {
      setTimerSeconds(seconds => Math.max(0, seconds - 1))
    }, 1000)

    return () => clearTimeout(timer)
  }, [tab, current?.id, current?.type, result, timerSeconds, studyItems.length])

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

  async function loadProgress() {
    if (!supabase || !userId) return

    const { data, error } = await supabase
      .from('engineering_study_attempts')
      .select('*')
      .eq('user_id', userId)

    if (error) throw error
    setAttempts(data || [])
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
      const storagePath = `${userId}/${Date.now()}-${safeName}`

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
    setTitle('')
    setSubject('')
    setFile(null)
    setSourceText('')
    setKind('reviewer')
    setExamMinutes(30)

    setReviewerOverview('')
    setReviewerObjectives('')
    setReviewerConcepts('')
    setReviewerFormulas('')
    setReviewerExamples('')
    setReviewerPractice('')
    setReviewerAnswerKey('')

    setQuestions([emptyQuestion()])
    setCards([{ front: '', back: '' }])
    setAnswers({})
    setResult(null)
    setShowAnswerReview(false)
    setTimerSeconds(0)
    setError('')
    setNotice('')
  }

  function buildReviewer() {
    const sections = [
      ['1. TOPIC OVERVIEW', reviewerOverview],
      ['2. LEARNING OBJECTIVES', reviewerObjectives],
      ['3. KEY CONCEPTS AND DEFINITIONS', reviewerConcepts],
      ['4. IMPORTANT FORMULAS', reviewerFormulas],
      ['5. STEP-BY-STEP WORKED EXAMPLES', reviewerExamples],
      ['6. PRACTICE QUESTIONS', reviewerPractice],
      ['7. ANSWER KEY', reviewerAnswerKey]
    ]

    return sections
      .filter(([, value]) => value.trim())
      .map(([heading, value]) => `${heading}\n\n${value.trim()}`)
      .join('\n\n----------------------------------------\n\n')
  }

  async function createSet() {
    setError('')
    setNotice('')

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
      const reviewerContent = buildReviewer()

      if (!reviewerContent) {
        setError('Please complete at least one reviewer section.')
        return
      }

      content = { reviewer: reviewerContent }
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
      const validQuestions = questions.filter(q => q.question.trim())

      if (!validQuestions.length) {
        setError('Please add at least one question.')
        return
      }

      for (let i = 0; i < validQuestions.length; i++) {
        const q = validQuestions[i]
        const options = q.options.map(x => x.trim())

        if (options.some(option => !option)) {
          setError(`Question ${i + 1} needs all four answer choices.`)
          return
        }

        if (new Set(options).size !== 4) {
          setError(`Question ${i + 1} must have four different choices.`)
          return
        }

        if (!options.includes(q.answer.trim())) {
          setError(`Choose the correct answer for Question ${i + 1}.`)
          return
        }
      }

      content = {
        items: validQuestions.map(q => ({
          question: q.question.trim(),
          options: q.options.map(x => x.trim()),
          answer: q.answer.trim(),
          explanation: q.explanation.trim()
        })),
        ...(kind === 'exam'
          ? { timeLimitMinutes: Number(examMinutes) || 30 }
          : {})
      }
    }

    setBusy(true)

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
      setStudyItems(
        kind === 'quiz' || kind === 'exam'
          ? shuffleItems(data.content?.items || [])
          : data.content?.items || []
      )

      setTimerSeconds(
        kind === 'exam'
          ? (Number(data.content?.timeLimitMinutes) || 30) * 60
          : 0
      )

      setAnswers({})
      setResult(null)
      setShowAnswerReview(false)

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

    const savedItems = set.content?.items || []

    setStudyItems(
      set.type === 'quiz' || set.type === 'exam'
        ? shuffleItems(savedItems)
        : savedItems
    )

    setTimerSeconds(
      set.type === 'exam'
        ? (Number(set.content?.timeLimitMinutes) || 30) * 60
        : 0
    )

    setAnswers({})
    setResult(null)
    setShowAnswerReview(false)
    setError('')
    setNotice('')
    setTab('Study')
  }

  async function deleteSet(id) {
    if (!supabase || !userId) return

    if (!window.confirm('Are you sure you want to delete this study set?')) return

    const { error } = await supabase
      .from('engineering_study_sets')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)

    if (error) {
      setError(error.message)
      return
    }

    if (current?.id === id) {
      setCurrent(null)
      setStudyItems([])
      setAnswers({})
      setResult(null)
      setShowAnswerReview(false)
      setTimerSeconds(0)
    }

    await loadSets()
    setNotice('Study set deleted.')
  }

  async function markCompleted() {
    if (!current?.id || !supabase || !userId) return

    if (completedIds.has(current.id)) {
      setNotice('This study set is already marked as completed.')
      return
    }

    setBusy(true)
    setError('')
    setNotice('')

    try {
      const { error } = await supabase
        .from('engineering_study_attempts')
        .insert({
          user_id: userId,
          study_set_id: current.id,
          score: 1,
          total_items: 1,
          answers: {
            __studyhub_event: 'completion',
            completion_type: current.type
          }
        })

      if (error) throw error

      await loadProgress()
      setNotice('Study set marked as completed!')
    } catch (e) {
      setError(e.message || 'Unable to save completion.')
    } finally {
      setBusy(false)
    }
  }

  function selectAnswer(index, option) {
    if (result || answers[index] !== undefined) return

    setAnswers(old => ({ ...old, [index]: option }))
  }

  async function submitAnswers(timedOut = false) {
    if (result) return

    if (!timedOut) {
      const unanswered = studyItems.some(
        (_, index) => answers[index] === undefined
      )

      if (unanswered) {
        setError('Please answer all questions first.')
        return
      }
    }

    const score = studyItems.reduce((total, item, index) => {
      return total + (
        normalizeAnswer(answers[index]) === normalizeAnswer(item.answer)
          ? 1
          : 0
      )
    }, 0)

    const finalResult = {
      score,
      total: studyItems.length,
      percentage: studyItems.length
        ? Math.round(score / studyItems.length * 100)
        : 0,
      timedOut
    }

    setResult(finalResult)
    setShowAnswerReview(true)
    setError('')
    setNotice(
      timedOut
        ? 'Time is up! Your exam was automatically submitted.'
        : ''
    )

    if (current?.id && supabase && userId) {
      const { error } = await supabase
        .from('engineering_study_attempts')
        .insert({
          user_id: userId,
          study_set_id: current.id,
          score,
          total_items: studyItems.length,
          answers
        })

      if (error) {
        setError(`Score calculated, but saving failed: ${error.message}`)
      } else {
        await loadProgress()

        if (!timedOut) setNotice('Your attempt and score were saved.')
      }
    }
  }

  function retakeAssessment() {
    if (!current || !['quiz', 'exam'].includes(current.type)) return

    const savedItems = current.content?.items || []

    setStudyItems(shuffleItems(savedItems))
    setAnswers({})
    setResult(null)
    setShowAnswerReview(false)

    setTimerSeconds(
      current.type === 'exam'
        ? (Number(current.content?.timeLimitMinutes) || 30) * 60
        : 0
    )

    setError('')
    setNotice('New attempt started! Questions have been randomized.')
  }

  function updateQuestion(index, changes) {
    setQuestions(old =>
      old.map((item, i) => i === index ? { ...item, ...changes } : item)
    )
  }

  function updateCard(index, changes) {
    setCards(old =>
      old.map((item, i) => i === index ? { ...item, ...changes } : item)
    )
  }

  function openProgress() {
    setTab('Progress')
    setError('')
    setNotice('')

    Promise.all([loadSets(), loadProgress()])
      .catch(e => setError(e.message || 'Unable to load your progress.'))
  }

  function exportReviewerPDF() {
    if (current?.type !== 'reviewer') return
    window.print()
  }

  function switchTab(nextTab) {
    if (nextTab === 'Progress') {
      openProgress()
      return
    }

    setTab(nextTab)
    setError('')
    setNotice('')

    if (nextTab === 'My study sets') {
      loadSets().catch(e => setError(e.message))
    }
  }

  return (
    <section className="min-w-0 space-y-5 text-slate-200">
      <style>{`
        @media print {
          @page { size: A4; margin: 18mm; }
          body * { visibility: hidden !important; }
          #studyhub-print-area,
          #studyhub-print-area * { visibility: visible !important; }
          #studyhub-print-area {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            color: #111827 !important;
            background: white !important;
          }
          #studyhub-print-area article {
            break-inside: avoid;
            background: white !important;
            border: 1px solid #d1d5db !important;
            margin-bottom: 16px !important;
          }
          #studyhub-print-area article div {
            background: white !important;
            border-color: #d1d5db !important;
          }
          #studyhub-print-area h1,
          #studyhub-print-area h3,
          #studyhub-print-area p { color: #111827 !important; }
          #studyhub-print-area .font-mono {
            background: #f1f5f9 !important;
            color: #111827 !important;
          }
          #studyhub-print-area { font-family: Arial, sans-serif !important; }
        }
      `}</style>

      {/* Header */}
      <div className="print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.18em] text-cyan-300">
            Learning workspace
          </span>
          <span className="text-xs text-slate-500">{discipline}</span>
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          StudyHub
        </h2>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-400">
          Your personal engineering study space. Create reviewers, practice
          with flashcards, and track your learning progress.
        </p>
      </div>

      {/* Quick overview */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 print:hidden">
        {[
          { label: 'Study sets', value: sets.length, icon: BookMarked },
          { label: 'Completed', value: completedIds.size, icon: CheckCircle2 },
          { label: 'Attempts', value: quizAttempts.length, icon: Target },
          { label: 'Average score', value: `${averageScore}%`, icon: Trophy }
        ].map(item => {
          const Icon = item.icon

          return (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-slate-900/60 p-3 sm:p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-400">{item.label}</span>
                <Icon size={16} className="text-cyan-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums text-white">
                {item.value}
              </p>
            </div>
          )
        })}
      </div>

      {/* Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-1 print:hidden">
        {[
          { label: 'Create study set', icon: Plus },
          { label: 'My study sets', icon: FolderOpen },
          { label: 'Study', icon: BookOpen },
          { label: 'Progress', icon: BarChart3 }
        ].map(item => {
          const Icon = item.icon
          const active = tab === item.label

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => switchTab(item.label)}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
                active
                  ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300'
                  : 'border-white/10 bg-slate-900/40 text-slate-400 hover:border-white/20 hover:text-white'
              }`}
            >
              <Icon size={15} />
              {item.label}
            </button>
          )
        })}
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300 print:hidden">
          <X size={16} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {notice && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300 print:hidden">
          <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
          <p>{notice}</p>
        </div>
      )}

      {/* CREATE */}
      {tab === 'Create study set' && (
        <div className="space-y-5 rounded-2xl border border-white/10 bg-slate-900/50 p-4 sm:p-5 print:hidden">
          <div>
            <div className="flex items-center gap-2">
              <UploadCloud size={19} className="text-cyan-400" />
              <h3 className="font-semibold text-white">Upload study materials</h3>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Upload a document to save it to My Materials and use it as a reference.
            </p>

            <label className="mt-3 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-cyan-400/30 bg-cyan-400/[0.03] p-5 text-center transition hover:border-cyan-300/60 hover:bg-cyan-400/[0.06] sm:flex-row sm:text-left">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                <FolderOpen size={21} className="text-cyan-300" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white">
                  {file ? file.name : 'Choose a file or browse'}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  PDF, PPTX, DOCX, TXT, MD or CSV
                </p>
              </div>
              <span className="rounded-lg bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950">
                Browse files
              </span>
              <input
                type="file"
                accept=".pdf,.pptx,.docx,.txt,.md,.csv"
                className="hidden"
                onChange={e => prepareFile(e.target.files?.[0])}
              />
            </label>

            {busy && (
              <p className="mt-2 text-xs text-cyan-300">Processing your file...</p>
            )}

            {sourceText && (
              <div className="mt-3 rounded-lg border border-emerald-400/20 bg-emerald-400/5 p-3">
                <p className="text-xs font-semibold text-emerald-300">
                  <CheckCircle2 size={14} className="mr-1 inline" />
                  Material saved successfully
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {sourceText.length.toLocaleString()} characters extracted.
                  You can now use the document as a reference.
                </p>
              </div>
            )}
          </div>

          <div className="grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
            <label className="block min-w-0 space-y-2 text-sm">
              <span className="font-medium text-slate-300">Study set title</span>
              <input
                className={inputClass}
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Engineering Mechanics Reviewer"
              />
            </label>

            <label className="block min-w-0 space-y-2 text-sm">
              <span className="font-medium text-slate-300">Subject</span>
              <input
                className={inputClass}
                value={subject}
                onChange={e => setSubject(e.target.value)}
                placeholder="e.g. Engineering Mechanics"
              />
            </label>
          </div>

          <label className="block space-y-2 text-sm">
            <span className="font-medium text-slate-300">Resource type</span>
            <select
              className={inputClass}
              value={kind}
              onChange={e => {
                setKind(e.target.value)
                setError('')
              }}
            >
              <option value="reviewer">Structured Reviewer / Notes</option>
              <option value="flashcards">Flashcards</option>
              <option value="quiz">Quiz</option>
              <option value="exam">Practice Exam</option>
            </select>
          </label>

          {kind === 'exam' && (
            <label className="block space-y-2 text-sm">
              <span className="flex items-center gap-2 font-semibold text-cyan-300">
                <Clock size={16} />
                Exam time limit (minutes)
              </span>
              <input
                type="number"
                min="1"
                max="300"
                className={inputClass}
                value={examMinutes}
                onChange={e => {
                  const value = e.target.value
                  setExamMinutes(
                    value === '' ? '' : Math.min(300, Math.max(1, Number(value)))
                  )
                }}
                onBlur={() => {
                  if (!examMinutes || Number(examMinutes) < 1) setExamMinutes(30)
                }}
              />
              <span className="text-xs text-slate-500">
                Default: 30 minutes. Maximum: 300 minutes.
              </span>
            </label>
          )}

          {kind === 'reviewer' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={17} className="text-cyan-300" />
                  <p className="font-semibold text-cyan-300">
                    Structured Engineering Reviewer
                  </p>
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Organize your lesson like a textbook, with explanations,
                  formulas, worked examples, and practice problems.
                </p>
              </div>

              {[
                {
                  label: '1. Topic Overview',
                  value: reviewerOverview,
                  setter: setReviewerOverview,
                  rows: 4,
                  placeholder: 'Introduce the topic, its background, purpose, importance, and engineering applications.'
                },
                {
                  label: '2. Learning Objectives',
                  value: reviewerObjectives,
                  setter: setReviewerObjectives,
                  rows: 4,
                  placeholder: 'By the end of this lesson, students should be able to...'
                },
                {
                  label: '3. Key Concepts and Definitions',
                  value: reviewerConcepts,
                  setter: setReviewerConcepts,
                  rows: 7,
                  placeholder: 'Discuss important terminology, principles, definitions, and detailed explanations.'
                },
                {
                  label: '4. Important Formulas',
                  value: reviewerFormulas,
                  setter: setReviewerFormulas,
                  rows: 6,
                  placeholder: 'Formula, meaning of each variable, units, assumptions, and when to use it.'
                },
                {
                  label: '5. Step-by-Step Worked Examples',
                  value: reviewerExamples,
                  setter: setReviewerExamples,
                  rows: 9,
                  placeholder: 'Problem statement, given values, required quantity, formula, substitution, solution steps, and final answer.'
                },
                {
                  label: '6. Practice Questions',
                  value: reviewerPractice,
                  setter: setReviewerPractice,
                  rows: 7,
                  placeholder: 'Add conceptual questions and numerical engineering problems for independent practice.'
                },
                {
                  label: '7. Answer Key',
                  value: reviewerAnswerKey,
                  setter: setReviewerAnswerKey,
                  rows: 7,
                  placeholder: 'Provide the correct answers and solution steps for the practice questions.'
                }
              ].map(section => (
                <label key={section.label} className="block space-y-2 text-sm">
                  <span className="font-semibold text-white">{section.label}</span>
                  <textarea
                    rows={section.rows}
                    className={inputClass}
                    value={section.value}
                    onChange={e => section.setter(e.target.value)}
                    placeholder={section.placeholder}
                  />
                </label>
              ))}
            </div>
          )}

          {kind === 'flashcards' && (
            <div className="space-y-3">
              {cards.map((card, i) => (
                <div key={i} className="space-y-3 rounded-xl border border-white/10 bg-slate-950/40 p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white">Card {i + 1}</p>
                    <button
                      type="button"
                      onClick={() => setCards(old => old.filter((_, j) => j !== i))}
                      className="rounded-lg p-2 text-red-400 hover:bg-red-400/10"
                      aria-label={`Remove card ${i + 1}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <input
                    className={inputClass}
                    placeholder="Front / Question"
                    value={card.front}
                    onChange={e => updateCard(i, { front: e.target.value })}
                  />
                  <textarea
                    className={inputClass}
                    rows={3}
                    placeholder="Back / Answer"
                    value={card.back}
                    onChange={e => updateCard(i, { back: e.target.value })}
                  />
                </div>
              ))}

              <button
                type="button"
                className="rounded-xl border border-cyan-400/30 px-4 py-2.5 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/10"
                onClick={() => setCards(old => [...old, { front: '', back: '' }])}
              >
                <Plus size={15} className="mr-1 inline" /> Add flashcard
              </button>
            </div>
          )}

          {(kind === 'quiz' || kind === 'exam') && (
            <div className="space-y-4">
              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-xs leading-5 text-slate-300">
                Each question requires four different choices and one correct answer.
                {kind === 'exam' && (
                  <p className="mt-1 text-cyan-300">
                    The exam automatically submits when the timer reaches zero.
                  </p>
                )}
              </div>

              {questions.map((q, i) => (
                <div key={i} className="space-y-3 rounded-xl border border-white/10 bg-slate-950/40 p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-white">Question {i + 1}</p>
                    <button
                      type="button"
                      onClick={() => setQuestions(old => old.filter((_, j) => j !== i))}
                      className="rounded-lg p-2 text-red-400 hover:bg-red-400/10"
                      aria-label={`Remove question ${i + 1}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <textarea
                    className={inputClass}
                    rows={2}
                    placeholder="Enter your question"
                    value={q.question}
                    onChange={e => updateQuestion(i, { question: e.target.value })}
                  />

                  {q.options.map((option, j) => (
                    <input
                      key={j}
                      className={inputClass}
                      placeholder={`Option ${String.fromCharCode(65 + j)}`}
                      value={option}
                      onChange={e => updateQuestion(i, {
                        options: q.options.map((o, n) =>
                          n === j ? e.target.value : o
                        )
                      })}
                    />
                  ))}

                  <label className="block space-y-2 text-sm">
                    <span className="text-slate-300">Correct answer</span>
                    <select
                      className={inputClass}
                      value={q.answer}
                      onChange={e => updateQuestion(i, { answer: e.target.value })}
                    >
                      <option value="">Select the correct option</option>
                      {q.options.map((option, index) => (
                        option.trim() && (
                          <option key={index} value={option}>
                            {String.fromCharCode(65 + index)}. {option}
                          </option>
                        )
                      ))}
                    </select>
                  </label>

                  <input
                    className={inputClass}
                    placeholder="Explanation (optional)"
                    value={q.explanation}
                    onChange={e => updateQuestion(i, { explanation: e.target.value })}
                  />
                </div>
              ))}

              <button
                type="button"
                className="rounded-xl border border-cyan-400/30 px-4 py-2.5 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/10"
                onClick={() => setQuestions(old => [...old, emptyQuestion()])}
              >
                <Plus size={15} className="mr-1 inline" /> Add question
              </button>
            </div>
          )}

          <div className="flex flex-col-reverse gap-2 border-t border-white/10 pt-4 sm:flex-row">
            <button
              type="button"
              disabled={busy}
              onClick={resetEditor}
              className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
            >
              Clear editor
            </button>
            <button
              type="button"
              disabled={busy || !userId}
              onClick={createSet}
              className={`${buttonClass} flex-1`}
            >
              {busy ? 'Saving study set...' : 'Save study set'}
            </button>
          </div>
        </div>
      )}

      {/* MY STUDY SETS */}
      {tab === 'My study sets' && (
        <div className="space-y-4 print:hidden">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                className={`${inputClass} pl-10`}
                placeholder="Search title or subject..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              className={`${inputClass} sm:w-48`}
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
            >
              <option value="all">All materials</option>
              <option value="reviewer">Reviewers</option>
              <option value="flashcards">Flashcards</option>
              <option value="quiz">Quizzes</option>
              <option value="exam">Practice exams</option>
            </select>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-slate-400">
              Showing <span className="font-semibold text-white">{filteredSets.length}</span> of {sets.length} study sets
            </p>
            <button
              type="button"
              onClick={() => loadSets().catch(e => setError(e.message))}
              className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
            >
              Refresh
            </button>
          </div>

          {filteredSets.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {filteredSets.map(s => {
                const info = typeInfo[s.type] || typeInfo.reviewer
                const Icon = info.icon
                const completed = completedIds.has(s.id)
                const itemCount = s.content?.items?.length || 0

                return (
                  <article
                    key={s.id}
                    className="group flex min-w-0 flex-col rounded-2xl border border-white/10 bg-slate-900/60 p-4 transition hover:border-cyan-400/30 hover:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${info.background}`}>
                        <Icon size={19} className={info.color} />
                      </div>

                      {completed && (
                        <span className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                          <CheckCircle2 size={12} /> Completed
                        </span>
                      )}
                    </div>

                    <div className="mt-4 min-w-0 flex-1">
                      <h3 className="break-words font-semibold text-white transition group-hover:text-cyan-200">
                        {s.title}
                      </h3>
                      <p className="mt-1 truncate text-xs text-slate-400">
                        {s.subject || s.discipline || 'General Engineering'}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${info.border} ${info.color} ${info.background}`}>
                          {info.label}
                        </span>
                        {itemCount > 0 && (
                          <span className="text-[10px] text-slate-500">
                            {itemCount} {s.type === 'flashcards' ? 'cards' : 'questions'}
                          </span>
                        )}
                        {s.type === 'exam' && (
                          <span className="text-[10px] text-slate-500">
                            {s.content?.timeLimitMinutes || 30} min
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-[11px] text-slate-500">
                        Created {new Date(s.created_at).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="mt-4 flex gap-2 border-t border-white/5 pt-3">
                      <button
                        type="button"
                        onClick={() => openSet(s)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-3 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-300"
                      >
                        Open study set <ChevronRight size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSet(s.id)}
                        className="rounded-lg border border-red-500/20 px-3 text-red-300 transition hover:bg-red-500/10"
                        aria-label={`Delete ${s.title}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <EmptyState
              icon={Search}
              title={sets.length ? 'No matching study sets' : 'Your study library is empty'}
              description={
                sets.length
                  ? 'Try another search term or change the material filter.'
                  : 'Create your first reviewer, flashcard deck, quiz, or practice exam to start building your study library.'
              }
              action={sets.length ? undefined : 'Create your first study set'}
              onAction={() => setTab('Create study set')}
            />
          )}
        </div>
      )}

      {/* PROGRESS */}
      {tab === 'Progress' && (
        <div className="space-y-5 print:hidden">
          <div>
            <div className="flex items-center gap-2">
              <BarChart3 className="text-cyan-400" />
              <h3 className="text-xl font-bold text-white">Learning Progress</h3>
            </div>
            <p className="mt-1 text-sm text-slate-400">
              Track your completed materials and assessment performance.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Completed study sets', value: completedIds.size, icon: CheckCircle2 },
              { label: 'Quiz and exam attempts', value: quizAttempts.length, icon: ClipboardCheck },
              { label: 'Average score', value: `${averageScore}%`, icon: Trophy }
            ].map(item => {
              const Icon = item.icon

              return (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-400">{item.label}</p>
                    <Icon size={17} className="text-cyan-400" />
                  </div>
                  <p className="mt-3 text-3xl font-bold text-white">{item.value}</p>
                </div>
              )
            })}
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h4 className="font-semibold text-white">Overall completion</h4>
                <p className="mt-1 text-xs text-slate-400">
                  Your completed study sets
                </p>
              </div>
              <p className="text-2xl font-bold text-cyan-300">
                {completionPercentage}%
              </p>
            </div>

            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>

            <p className="mt-2 text-xs text-slate-500">
              {completedIds.size} out of {sets.length} study sets completed
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2">
              <ClipboardCheck size={18} className="text-cyan-400" />
              <h4 className="font-semibold text-white">Study set completion</h4>
            </div>

            {sets.length ? (
              <div className="space-y-1">
                {sets.map(set => {
                  const completed = completedIds.has(set.id)
                  const info = typeInfo[set.type] || typeInfo.reviewer

                  return (
                    <div
                      key={set.id}
                      className="flex items-center gap-3 border-b border-white/5 py-3 last:border-0"
                    >
                      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${info.background}`}>
                        <info.icon size={16} className={info.color} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">{set.title}</p>
                        <p className="text-xs capitalize text-slate-500">{info.label}</p>
                      </div>

                      <span className={`shrink-0 text-[11px] font-semibold ${
                        completed ? 'text-emerald-300' : 'text-slate-500'
                      }`}>
                        {completed ? 'Completed' : 'In progress'}
                      </span>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No study sets available yet.</p>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2">
              <Trophy size={18} className="text-cyan-400" />
              <h4 className="font-semibold text-white">Quiz and exam history</h4>
            </div>

            {quizAttempts.length ? (
              [...quizAttempts]
                .sort((a, b) =>
                  new Date(b.created_at || 0) - new Date(a.created_at || 0)
                )
                .map((attempt, index) => {
                  const studySet = sets.find(
                    set => set.id === attempt.study_set_id
                  )

                  const totalItems = Number(attempt.total_items) || 0
                  const percentage = totalItems > 0
                    ? Math.round(Number(attempt.score) / totalItems * 100)
                    : 0

                  return (
                    <div
                      key={attempt.id || index}
                      className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 py-3 last:border-0"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-white">
                          {studySet?.title || 'Study set'}
                        </p>
                        <p className="text-xs text-slate-500">
                          {studySet?.type || 'Assessment'} ·{' '}
                          {attempt.created_at
                            ? new Date(attempt.created_at).toLocaleDateString()
                            : 'Date unavailable'}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="font-semibold text-cyan-300">
                          {attempt.score}/{attempt.total_items}
                        </p>
                        <p className="text-xs text-slate-400">{percentage}%</p>
                      </div>
                    </div>
                  )
                })
            ) : (
              <p className="text-sm text-slate-500">No quiz or exam attempts yet.</p>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              Promise.all([loadSets(), loadProgress()])
                .catch(e => setError(e.message))
            }
            className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-white/5"
          >
            Refresh progress
          </button>
        </div>
      )}

      {/* STUDY */}
      {tab === 'Study' && (
        <div className="space-y-4">
          {!current ? (
            <EmptyState
              icon={BookOpen}
              title="No study set selected"
              description="Choose a saved study set to open your reviewer, flashcards, quiz, or practice exam."
              action="Browse study sets"
              onAction={() => switchTab('My study sets')}
            />
          ) : (
            <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4 sm:p-5 print:border-0 print:bg-white print:p-0">
              <div className="flex flex-wrap items-start justify-between gap-3 print:hidden">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                      (typeInfo[current.type] || typeInfo.reviewer).border
                    } ${(typeInfo[current.type] || typeInfo.reviewer).color} ${
                      (typeInfo[current.type] || typeInfo.reviewer).background
                    }`}>
                      {(typeInfo[current.type] || typeInfo.reviewer).label}
                    </span>
                    {currentCompleted && (
                      <span className="text-[10px] font-semibold text-emerald-300">
                        <CheckCircle2 size={12} className="mr-1 inline" />
                        Completed
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 break-words text-xl font-bold text-white">
                    {current.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {current.subject || current.discipline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => switchTab('My study sets')}
                  className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 hover:bg-white/5"
                >
                  Back to library
                </button>
              </div>

              {current.type === 'reviewer' ? (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={exportReviewerPDF}
                    className={`${buttonClass} print:hidden`}
                  >
                    <FileText size={16} className="mr-2 inline" />
                    Export Reviewer as PDF
                  </button>

                  <div id="studyhub-print-area">
                    <div className="mb-6 border-b border-slate-300 pb-4">
                      <h1 className="text-2xl font-bold text-slate-900">
                        {current.title}
                      </h1>
                      <p className="mt-2 text-sm text-slate-600">
                        {current.subject || current.discipline}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Engineering Hub · Study Reviewer
                      </p>
                    </div>
                    <ReviewerDisplay content={current.content} />
                  </div>
                </div>
              ) : current.type === 'flashcards' ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{studyItems.length} flashcards</span>
                    <span>Tap a card to reveal its answer</span>
                  </div>

                  {studyItems.length ? (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {studyItems.map((item, i) => (
                        <details
                          key={i}
                          className="group rounded-xl border border-white/10 bg-slate-950/50 p-4 transition hover:border-violet-400/30"
                        >
                          <summary className="cursor-pointer list-none">
                            <div className="mb-3 flex items-center justify-between">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-violet-300">
                                Card {i + 1}
                              </span>
                              <span className="text-xs text-slate-500 group-open:hidden">
                                Reveal answer +
                              </span>
                              <span className="hidden text-xs text-slate-500 group-open:inline">
                                Hide answer −
                              </span>
                            </div>
                            <p className="font-semibold leading-6 text-white">
                              {item.front}
                            </p>
                          </summary>
                          <div className="mt-4 border-t border-violet-400/20 pt-4 text-sm leading-6 text-violet-200">
                            {item.back}
                          </div>
                        </details>
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      title="No flashcards in this set"
                      description="This flashcard set does not contain any cards."
                    />
                  )}
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/5 bg-slate-950/50 p-3 text-xs text-slate-400">
                    <span>{studyItems.length} questions</span>
                    <span>
                      {Object.keys(answers).length}/{studyItems.length} answered
                    </span>

                    {current.type === 'exam' && !result && (
                      <span className={`flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-sm font-bold ${
                        timerSeconds <= 60
                          ? 'bg-red-500/20 text-red-300'
                          : 'bg-cyan-400/10 text-cyan-300'
                      }`}>
                        <Clock size={15} />
                        {formatTime(timerSeconds)}
                      </span>
                    )}
                  </div>

                  {current.type === 'exam' && !result && (
                    <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-xs leading-5 text-slate-300">
                      <Clock size={14} className="mr-1 inline text-cyan-300" />
                      Time limit: {current.content?.timeLimitMinutes || 30} minutes.
                      Your exam automatically submits when the timer reaches zero.
                    </div>
                  )}

                  {studyItems.map((item, i) => {
                    const selected = answers[i]
                    const isCorrect =
                      normalizeAnswer(selected) === normalizeAnswer(item.answer)

                    return (
                      <div
                        key={i}
                        className="space-y-3 rounded-xl border border-white/10 bg-slate-950/30 p-3 sm:p-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-xs font-bold text-cyan-300">
                            {i + 1}
                          </span>
                          <p className="pt-1 font-medium leading-6 text-white">
                            {item.question}
                          </p>
                        </div>

                        <div className="space-y-2 pl-0 sm:pl-10">
                          {(item.options || []).map((option, j) => {
                            const isSelected = selected === option
                            const isCorrectOption = option === item.answer

                            let optionStyle = 'border-white/10 bg-slate-900/50 hover:border-white/20'

                            if (selected !== undefined && isCorrectOption) {
                              optionStyle = 'border-emerald-400/50 bg-emerald-400/10'
                            } else if (isSelected && !isCorrect) {
                              optionStyle = 'border-red-400/50 bg-red-400/10'
                            }

                            return (
                              <label
                                key={j}
                                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${optionStyle}`}
                              >
                                <input
                                  type="radio"
                                  name={`q-${i}`}
                                  checked={isSelected}
                                  disabled={selected !== undefined || !!result}
                                  onChange={() => selectAnswer(i, option)}
                                  className="mt-1 accent-cyan-400"
                                />
                                <span className="leading-6 text-slate-200">
                                  <span className="mr-2 font-semibold text-slate-500">
                                    {String.fromCharCode(65 + j)}.
                                  </span>
                                  {option}
                                </span>
                              </label>
                            )
                          })}
                        </div>

                        {selected !== undefined && !result && (
                          <div className={`rounded-xl p-3 text-sm sm:ml-10 ${
                            isCorrect
                              ? 'bg-emerald-400/10 text-emerald-300'
                              : 'bg-red-400/10 text-red-300'
                          }`}>
                            <p className="font-semibold">
                              {isCorrect ? 'Correct answer!' : 'Incorrect answer.'}
                            </p>
                            {!isCorrect && (
                              <p className="mt-1">
                                Correct answer: {item.answer}
                              </p>
                            )}
                            {item.explanation && (
                              <p className="mt-2 leading-6 text-slate-300">
                                Explanation: {item.explanation}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })}

                  {studyItems.length > 0 && (
                    <>
                      {!result && (
                        <button
                          type="button"
                          onClick={() => submitAnswers(false)}
                          disabled={
                            current.type !== 'exam' &&
                            Object.keys(answers).length !== studyItems.length
                          }
                          className={`${buttonClass} w-full print:hidden`}
                        >
                          <CheckCircle2 size={17} className="mr-2 inline" />
                          Finish {current.type === 'exam' ? 'exam' : 'quiz'}
                        </button>
                      )}

                      {result && (
                        <div className="space-y-4">
                          <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
                            <div className="flex items-center gap-2">
                              <Trophy size={22} className="text-cyan-400" />
                              <p className="font-semibold text-white">
                                Assessment completed
                              </p>
                            </div>

                            {result.timedOut && (
                              <p className="mt-2 text-sm font-semibold text-red-300">
                                Time expired — your exam was automatically submitted.
                              </p>
                            )}

                            <p className="mt-4 text-sm text-slate-400">Final score</p>
                            <p className="text-4xl font-bold text-white">
                              {result.score}/{result.total}
                            </p>
                            <p className="mt-1 text-lg font-semibold text-cyan-300">
                              {result.percentage}% correct
                            </p>
                            <p className="mt-2 text-sm leading-6 text-slate-400">
                              {result.percentage >= 75
                                ? 'Good work! Keep reviewing to strengthen your understanding.'
                                : 'Keep practicing. Review your mistakes and try again.'}
                            </p>

                            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                              <div
                                className="h-full rounded-full bg-cyan-400 transition-all"
                                style={{ width: `${result.percentage}%` }}
                              />
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-3">
                              <div className="rounded-xl bg-emerald-400/10 p-3">
                                <p className="text-xs text-slate-400">Correct answers</p>
                                <p className="text-xl font-bold text-emerald-300">
                                  {result.score}
                                </p>
                              </div>
                              <div className="rounded-xl bg-red-400/10 p-3">
                                <p className="text-xs text-slate-400">Incorrect answers</p>
                                <p className="text-xl font-bold text-red-300">
                                  {result.total - result.score}
                                </p>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setShowAnswerReview(old => !old)}
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10"
                          >
                            {showAnswerReview ? (
                              <>
                                <EyeOff size={16} /> Hide Answer Review
                              </>
                            ) : (
                              <>
                                <Eye size={16} /> Review All Answers
                              </>
                            )}
                          </button>

                          {showAnswerReview && (
                            <div className="space-y-4">
                              <h4 className="font-bold text-white">Answer Review</h4>

                              {studyItems.map((item, index) => {
                                const selected = answers[index]
                                const correct =
                                  normalizeAnswer(selected) === normalizeAnswer(item.answer)

                                return (
                                  <div
                                    key={index}
                                    className={`space-y-3 rounded-xl border p-4 ${
                                      correct
                                        ? 'border-emerald-400/30 bg-emerald-400/5'
                                        : 'border-red-400/30 bg-red-400/5'
                                    }`}
                                  >
                                    <div className="flex items-start justify-between gap-3">
                                      <p className="font-semibold text-white">
                                        Question {index + 1}
                                      </p>
                                      <span className={`shrink-0 text-xs font-semibold ${
                                        correct ? 'text-emerald-300' : 'text-red-300'
                                      }`}>
                                        {correct ? 'Correct' : 'Incorrect'}
                                      </span>
                                    </div>

                                    <p className="text-sm leading-6 text-slate-200">
                                      {item.question}
                                    </p>

                                    <div className="grid gap-2 sm:grid-cols-2">
                                      <div className="rounded-lg bg-slate-950/60 p-3">
                                        <p className="text-xs text-slate-500">Your answer</p>
                                        <p className={`mt-1 text-sm ${
                                          correct ? 'text-emerald-300' : 'text-red-300'
                                        }`}>
                                          {selected || 'No answer'}
                                        </p>
                                      </div>
                                      <div className="rounded-lg bg-slate-950/60 p-3">
                                        <p className="text-xs text-slate-500">Correct answer</p>
                                        <p className="mt-1 text-sm font-medium text-emerald-300">
                                          {item.answer}
                                        </p>
                                      </div>
                                    </div>

                                    {item.explanation && (
                                      <div className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-3">
                                        <p className="text-xs font-semibold text-cyan-300">
                                          Explanation
                                        </p>
                                        <p className="mt-1 text-sm leading-6 text-slate-300">
                                          {item.explanation}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                )
                              })}
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={retakeAssessment}
                            className={`${buttonClass} w-full`}
                          >
                            <RotateCcw size={16} className="mr-2 inline" />
                            Retake {current.type === 'exam' ? 'Exam' : 'Quiz'}
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}

              <div className="border-t border-white/10 pt-4 print:hidden">
                {currentCompleted ? (
                  <p className="text-sm font-medium text-emerald-300">
                    <CheckCircle2 size={16} className="mr-2 inline" />
                    This study set is completed.
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={markCompleted}
                    disabled={busy}
                    className={buttonClass}
                  >
                    <CheckCircle2 size={16} className="mr-2 inline" />
                    {busy ? 'Saving...' : 'Mark as completed'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
