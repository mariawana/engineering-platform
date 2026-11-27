
import { useEffect, useMemo, useRef, useState } from 'react'
import { extractStudyText } from '../lib/studyFileExtractor'
import {
  UploadCloud, FolderOpen, FileText, BookOpen, Plus, CheckCircle2,
  X, Trash2, Trophy, BarChart3, ClipboardCheck, Search, RotateCcw,
  Eye, EyeOff, Clock, Layers, GraduationCap, BookMarked, ChevronRight,
  Sparkles, Target, Filter, ArrowUpDown, RefreshCw
} from 'lucide-react'

const ENGINEERING_FIELDS = [
  'General Engineering',
  'Civil Engineering',
  'Mechanical Engineering',
  'Electrical Engineering',
  'Electronics Engineering',
  'Computer Engineering',
  'Chemical Engineering',
  'Industrial Engineering',
  'Geodetic Engineering',
  'Agricultural and Biosystems Engineering',
  'Aerospace Engineering',
  'Biomedical Engineering',
  'Environmental Engineering',
  'Geological Engineering',
  'Marine Engineering',
  'Mining Engineering',
  'Metallurgical Engineering',
  'Sanitary Engineering',
  'Petroleum Engineering',
  'Materials Engineering',
  'Nuclear Engineering'
]

const SUBJECT_CATEGORIES = [
  'Mathematics and Applied Mathematics',
  'Engineering Mechanics',
  'Engineering Materials and Metallurgy',
  'Statics and Dynamics',
  'Strength of Materials',
  'Structural Analysis and Design',
  'Reinforced Concrete Design',
  'Steel and Timber Design',
  'Geotechnical Engineering and Soil Mechanics',
  'Foundation Engineering',
  'Transportation and Highway Engineering',
  'Hydraulics and Fluid Mechanics',
  'Hydrology and Water Resources',
  'Surveying and Geomatics',
  'Construction Methods and Management',
  'Quantity Surveying and Cost Engineering',
  'Thermodynamics and Heat Transfer',
  'Machine Design and Mechanics',
  'Electrical Circuits and Power Systems',
  'Electronics and Communications',
  'Computer Architecture and Organization',
  'Programming and Software Engineering',
  'Data Communications and Networking',
  'Chemical Process Principles',
  'Material and Energy Balances',
  'Industrial Engineering and Operations Research',
  'Geodesy and Photogrammetry',
  'Irrigation and Drainage Engineering',
  'Aerodynamics and Flight Mechanics',
  'Biomedical Instrumentation',
  'Environmental Engineering and Pollution Control',
  'Engineering Geology and Rock Mechanics',
  'Marine Power and Propulsion',
  'Mine Planning and Ventilation',
  'Extractive and Physical Metallurgy',
  'Water Supply and Wastewater Engineering',
  'Drilling and Reservoir Engineering',
  'Materials Science and Testing',
  'Nuclear Physics and Reactor Engineering',
  'Other'
]

const emptyQuestion = () => ({
  question: '',
  options: ['', '', '', ''],
  answer: '',
  explanation: ''
})

const shuffleItems = items => {
  const shuffled = [...items]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

const normalizeAnswer = value =>
  String(value ?? '').trim().replace(/\s+/g, ' ').toLowerCase()

const formatTime = seconds =>
  `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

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
  const sections = reviewer.split(/\n-{5,}\n/).filter(s => s.trim())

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
          <article key={index} className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/70">
            <div className="border-b border-cyan-400/20 bg-cyan-400/5 px-4 py-3">
              <h3 className="font-bold text-cyan-300">{heading}</h3>
            </div>
            <div className="space-y-2 p-4">
              {body.split('\n').map((line, i) => {
                const trimmed = line.trim()
                if (!trimmed) return <div key={i} className="h-1" />
                const formula = trimmed.includes('=') && trimmed.length < 180
                const list = /^([-•*]|\d+[.)])\s/.test(trimmed)

                return (
                  <p key={i} className={
                    formula
                      ? 'rounded-lg border border-cyan-400/20 bg-slate-950 px-3 py-2 font-mono text-sm text-cyan-200'
                      : list
                        ? 'pl-3 text-sm leading-7 text-slate-300'
                        : 'whitespace-pre-wrap text-sm leading-7 text-slate-300'
                  }>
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
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">{description}</p>
      {action && (
        <button type="button" onClick={onAction} className="mt-5 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300">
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
  const defaultField = ENGINEERING_FIELDS.includes(discipline)
    ? discipline
    : 'General Engineering'

  const [tab, setTab] = useState('Create study set')
  const [file, setFile] = useState(null)
  const [sourceText, setSourceText] = useState('')
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [selectedDiscipline, setSelectedDiscipline] = useState(defaultField)
  const [topic, setTopic] = useState('')
  const [chapter, setChapter] = useState('')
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
  const [refreshing, setRefreshing] = useState(false)
  const [expandedAttemptId, setExpandedAttemptId] = useState(null)
  const [attemptSearch, setAttemptSearch] = useState('')
  const [attemptTypeFilter, setAttemptTypeFilter] = useState('all')
  const submittingRef = useRef(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  // Library search, filters and sorting
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [disciplineFilter, setDisciplineFilter] = useState('all')
  const [subjectFilter, setSubjectFilter] = useState('all')
  const [topicFilter, setTopicFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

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

  const completedIds = new Set(completionAttempts.map(a => a.study_set_id))
  const currentCompleted = current ? completedIds.has(current.id) : false

  const subjectOptions = useMemo(
    () => [...new Set(sets.map(s => s.subject).filter(Boolean))].sort(),
    [sets]
  )

  const topicOptions = useMemo(
    () => [...new Set(sets.map(s => s.content?.metadata?.topic).filter(Boolean))].sort(),
    [sets]
  )

  const filteredSets = useMemo(() => {
    const search = searchTerm.toLowerCase().trim()

    const filtered = sets.filter(set => {
      const metadata = set.content?.metadata || {}
      const searchable = [
        set.title,
        set.subject,
        set.discipline,
        metadata.topic,
        metadata.chapter
      ].join(' ').toLowerCase()

      return (
        (!search || searchable.includes(search)) &&
        (typeFilter === 'all' || set.type === typeFilter) &&
        (disciplineFilter === 'all' || set.discipline === disciplineFilter) &&
        (subjectFilter === 'all' || set.subject === subjectFilter) &&
        (topicFilter === 'all' || metadata.topic === topicFilter)
      )
    })

    return filtered.sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.created_at) - new Date(b.created_at)
      }
      if (sortBy === 'alphabetical') {
        return (a.title || '').localeCompare(b.title || '')
      }
      if (sortBy === 'subject') {
        return (a.subject || '').localeCompare(b.subject || '') ||
          (a.title || '').localeCompare(b.title || '')
      }
      return new Date(b.created_at) - new Date(a.created_at)
    })
  }, [sets, searchTerm, typeFilter, disciplineFilter, subjectFilter, topicFilter, sortBy])

  const averageScore = quizAttempts.length
    ? Math.round(quizAttempts.reduce((total, attempt) => {
        const count = Number(attempt.total_items) || 0
        return total + (count ? Number(attempt.score) / count * 100 : 0)
      }, 0) / quizAttempts.length)
    : 0

  const completedStudySetCount = sets.filter(set => completedIds.has(set.id)).length
  const completionPercentage = sets.length
    ? Math.min(100, Math.round(completedStudySetCount / sets.length * 100))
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

  useEffect(() => {
    if (!supabase || !userId) {
      setSets([])
      setAttempts([])
      return
    }
    let active = true
    setSets([])
    setAttempts([])
    setError('')
    Promise.all([loadSets(() => active), loadProgress(() => active)]).catch(error => {
      if (active) setError(error.message || 'Unable to synchronize StudyHub data.')
    })
    return () => { active = false }
  }, [supabase, userId])

  async function loadSets(isActive = () => true) {
    if (!supabase || !userId) return
    const { data, error } = await supabase
      .from('engineering_study_sets')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(500)

    if (error) throw error
    if (isActive()) setSets(data || [])
  }

  async function loadProgress(isActive = () => true) {
    if (!supabase || !userId) return
    const { data, error } = await supabase
      .from('engineering_study_attempts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1000)

    if (error) throw error
    if (isActive()) setAttempts(data || [])
  }

  async function refreshStudyData() {
    if (!supabase || !userId || refreshing) return
    setRefreshing(true)
    setError('')
    setNotice('')
    try {
      await Promise.all([loadSets(), loadProgress()])
      setNotice('StudyHub data is up to date.')
    } catch (refreshError) {
      setError(refreshError.message || 'Unable to refresh your StudyHub data.')
    } finally {
      setRefreshing(false)
    }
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
      if (!extracted?.trim()) throw new Error('No readable text was found in this file.')
      if (!supabase || !userId) throw new Error('Please sign in to save materials.')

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
          category: selectedDiscipline,
          size_bytes: selected.size,
          mime_type: selected.type || 'application/octet-stream'
        })

      if (recordError) {
        const { error: cleanupError } = await supabase.storage.from(bucket).remove([storagePath])
        if (cleanupError) throw new Error(`${recordError.message} The uploaded file could not be rolled back: ${cleanupError.message}`)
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
    setSelectedDiscipline(defaultField)
    setTopic('')
    setChapter('')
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

    if (!title.trim()) return setError('Please enter a study set title.')
    if (!supabase || !userId) return setError('Please sign in before saving a study set.')

    const metadata = {
      topic: topic.trim(),
      chapter: chapter.trim()
    }

    let content

    if (kind === 'reviewer') {
      const reviewerContent = buildReviewer()
      if (!reviewerContent) return setError('Please complete at least one reviewer section.')
      content = { reviewer: reviewerContent, metadata }
    } else if (kind === 'flashcards') {
      const validCards = cards.filter(c => c.front.trim() && c.back.trim())
      if (!validCards.length) return setError('Please create at least one complete flashcard.')
      content = {
        items: validCards.map(c => ({ front: c.front.trim(), back: c.back.trim() })),
        metadata
      }
    } else {
      const validQuestions = questions.filter(q => q.question.trim())
      if (!validQuestions.length) return setError('Please add at least one question.')

      for (let i = 0; i < validQuestions.length; i++) {
        const q = validQuestions[i]
        const options = q.options.map(x => x.trim())

        if (options.some(x => !x)) return setError(`Question ${i + 1} needs all four answer choices.`)
        if (new Set(options).size !== 4) return setError(`Question ${i + 1} must have four different choices.`)
        if (!options.includes(q.answer.trim())) return setError(`Choose the correct answer for Question ${i + 1}.`)
      }

      content = {
        items: validQuestions.map(q => ({
          question: q.question.trim(),
          options: q.options.map(x => x.trim()),
          answer: q.answer.trim(),
          explanation: q.explanation.trim()
        })),
        metadata,
        ...(kind === 'exam' ? { timeLimitMinutes: Number(examMinutes) || 30 } : {})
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
          discipline: selectedDiscipline,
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
        ['quiz', 'exam'].includes(kind)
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
    submittingRef.current = false
    setCurrent(set)
    const savedItems = set.content?.items || []
    setStudyItems(
      ['quiz', 'exam'].includes(set.type) ? shuffleItems(savedItems) : savedItems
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
    if (result || submittingRef.current) return

    if (!timedOut && studyItems.some((_, i) => answers[i] === undefined)) {
      setError('Please answer all questions first.')
      return
    }

    submittingRef.current = true
    const score = studyItems.reduce((total, item, index) =>
      total + (normalizeAnswer(answers[index]) === normalizeAnswer(item.answer) ? 1 : 0), 0)

    const finalResult = {
      score,
      total: studyItems.length,
      percentage: studyItems.length ? Math.round(score / studyItems.length * 100) : 0,
      timedOut
    }

    setResult(finalResult)
    setShowAnswerReview(true)
    setError('')
    setNotice(timedOut ? 'Time is up! Your exam was automatically submitted.' : '')

    try {
      if (current?.id && supabase && userId) {
        const { error } = await supabase
          .from('engineering_study_attempts')
          .insert({
            user_id: userId,
            study_set_id: current.id,
            score,
            total_items: studyItems.length,
            answers: {
              ...answers,
              __studyhub_items: studyItems.map(item => ({
                question: item.question,
                options: item.options,
                answer: item.answer,
                explanation: item.explanation || ''
              })),
              __studyhub_timed_out: timedOut
            }
          })

        if (error) {
          setError(`Score calculated, but saving failed: ${error.message}`)
        } else {
          await loadProgress()
          if (!timedOut) setNotice('Your attempt and score were saved.')
        }
      }
    } catch (saveError) {
      setError(`Score calculated, but saving failed: ${saveError.message || 'Please refresh your progress and try again.'}`)
    } finally {
      submittingRef.current = false
    }
  }

  function retakeAssessment() {
    submittingRef.current = false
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
    setQuestions(old => old.map((item, i) => i === index ? { ...item, ...changes } : item))
  }

  function updateCard(index, changes) {
    setCards(old => old.map((item, i) => i === index ? { ...item, ...changes } : item))
  }

  function exportAttemptHistory() {
    const search = attemptSearch.trim().toLowerCase()
    const filteredAttempts = quizAttempts.filter(attempt => {
      const studySet = sets.find(set => set.id === attempt.study_set_id)
      const type = studySet?.type || 'unknown'
      return (attemptTypeFilter === 'all' || type === attemptTypeFilter) &&
        (!search || (studySet?.title || 'Study set').toLowerCase().includes(search))
    })
    const rows = [...filteredAttempts]
      .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
      .map(attempt => {
        const studySet = sets.find(set => set.id === attempt.study_set_id)
        const total = Number(attempt.total_items) || 0
        return [
          studySet?.title || 'Study set',
          studySet?.type || 'Assessment',
          attempt.score,
          total,
          total ? Math.round(Number(attempt.score) / total * 100) : 0,
          attempt.answers?.__studyhub_timed_out ? 'Yes' : 'No',
          attempt.created_at || ''
        ]
      })
    const quote = value => '"' + String(value ?? '').replace(/"/g, '""') + '"'
    const csv = [
      ['Study set', 'Type', 'Score', 'Total questions', 'Percentage', 'Timed out', 'Attempt date'],
      ...rows
    ].map(row => row.map(quote).join(',')).join('\\r\\n')
    const blob = new Blob(['\\uFEFF', csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'studyhub-assessment-history.csv'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  function openProgress() {
    setTab('Progress')
    setError('')
    setNotice('')
    Promise.all([loadSets(), loadProgress()])
      .catch(e => setError(e.message || 'Unable to load your progress.'))
  }

  function exportReviewerPDF() {
    if (current?.type === 'reviewer') window.print()
  }

  function switchTab(nextTab) {
    if (nextTab === 'Progress') return openProgress()
    setTab(nextTab)
    setError('')
    setNotice('')
    if (nextTab === 'My study sets') {
      loadSets().catch(e => setError(e.message))
    }
  }

  return (
    <section className="eh-studyhub min-w-0 space-y-5 text-slate-200">
      <style>{`
        @media print {
          @page { size: A4; margin: 18mm; }
          body * { visibility: hidden !important; }
          #studyhub-print-area, #studyhub-print-area * { visibility: visible !important; }
          #studyhub-print-area {
            position: absolute !important; left: 0 !important; top: 0 !important;
            width: 100% !important; color: #111827 !important; background: white !important;
          }
          #studyhub-print-area article { break-inside: avoid; background: white !important; border: 1px solid #d1d5db !important; margin-bottom: 16px !important; }
          #studyhub-print-area article div { background: white !important; border-color: #d1d5db !important; }
          #studyhub-print-area h1, #studyhub-print-area h3, #studyhub-print-area p { color: #111827 !important; }
          #studyhub-print-area .font-mono { background: #f1f5f9 !important; color: #111827 !important; }
          #studyhub-print-area { font-family: Arial, sans-serif !important; }
        }
      `}</style>

      <div className="print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.18em] text-cyan-300">
            Learning workspace
          </span>
          <span className="text-xs text-slate-500">{selectedDiscipline}</span>
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">StudyHub</h2>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-400">
          Your personal engineering study space. Create reviewers, practice with flashcards, and track your learning progress.
        </p>
      </div>

      <div className="eh-studyhub-stats grid grid-cols-2 gap-3 sm:grid-cols-4 print:hidden">
        {[
          { label: 'Study sets', value: sets.length, icon: BookMarked },
          { label: 'Completed', value: completedIds.size, icon: CheckCircle2 },
          { label: 'Attempts', value: quizAttempts.length, icon: Target },
          { label: 'Average score', value: `${averageScore}%`, icon: Trophy }
        ].map(item => {
          const Icon = item.icon
          return (
            <div key={item.label} className="rounded-xl border border-white/10 bg-slate-900/60 p-3 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-400">{item.label}</span>
                <Icon size={16} className="text-cyan-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums text-white">{item.value}</p>
            </div>
          )
        })}
      </div>

      <div className="eh-studyhub-toolbar flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex min-w-0 gap-2 overflow-x-auto pb-1">
        {[
          { label: 'Create study set', icon: Plus },
          { label: 'My study sets', icon: FolderOpen },
          { label: 'Study', icon: BookOpen },
          { label: 'Progress', icon: BarChart3 }
        ].map(item => {
          const Icon = item.icon
          const active = tab === item.label
          return (
            <button key={item.label} type="button" onClick={() => switchTab(item.label)}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
                active ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300' : 'border-white/10 bg-slate-900/40 text-slate-400 hover:border-white/20 hover:text-white'
              }`}>
              <Icon size={15} />{item.label}
            </button>
          )
        })}
        </div>
        <button type="button" onClick={refreshStudyData} disabled={!userId || refreshing}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-50">
          <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
          {refreshing ? 'Syncing...' : 'Refresh data'}
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300 print:hidden">
          <X size={16} className="mt-0.5 shrink-0" /><p>{error}</p>
        </div>
      )}
      {notice && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300 print:hidden">
          <CheckCircle2 size={16} className="mt-0.5 shrink-0" /><p>{notice}</p>
        </div>
      )}

      {/* CREATE STUDY SET */}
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
                <p className="text-sm font-semibold text-white">{file ? file.name : 'Choose a file or browse'}</p>
                <p className="mt-1 text-xs text-slate-500">PDF, PPTX, DOCX, TXT, MD or CSV</p>
              </div>
              <span className="rounded-lg bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950">Browse files</span>
              <input type="file" accept=".pdf,.pptx,.docx,.txt,.md,.csv" className="hidden" onChange={e => prepareFile(e.target.files?.[0])} />
            </label>
            {busy && <p className="mt-2 text-xs text-cyan-300">Processing your file...</p>}
            {sourceText && (
              <div className="mt-3 rounded-lg border border-emerald-400/20 bg-emerald-400/5 p-3">
                <p className="text-xs font-semibold text-emerald-300"><CheckCircle2 size={14} className="mr-1 inline" />Material saved successfully</p>
                <p className="mt-1 text-xs text-slate-400">{sourceText.length.toLocaleString()} characters extracted.</p>
              </div>
            )}
          </div>

          {/* NEW: ENGINEERING FIELD, SUBJECT, TOPIC AND CHAPTER */}
          <div className="grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
            <label className="block min-w-0 space-y-2 text-sm">
              <span className="font-medium text-slate-300">Engineering field</span>
              <select className={inputClass} value={selectedDiscipline} onChange={e => { setSelectedDiscipline(e.target.value); setSubject(''); setTopic('') }}>
                {ENGINEERING_FIELDS.map(field => <option key={field} value={field}>{field}</option>)}
              </select>
            </label>
            <label className="block min-w-0 space-y-2 text-sm">
              <span className="font-medium text-slate-300">Study set title</span>
              <input className={inputClass} value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Engineering Mechanics Reviewer" />
            </label>
            <label className="block min-w-0 space-y-2 text-sm">
              <span className="font-medium text-slate-300">Subject</span>
              <input list="studyhub-subject-categories" className={inputClass} value={subject} onChange={e => setSubject(e.target.value)} placeholder="e.g. Engineering Mechanics" />
              <datalist id="studyhub-subject-categories">
                {SUBJECT_CATEGORIES.map(category => <option key={category} value={category} />)}
              </datalist>
            </label>
            <label className="block min-w-0 space-y-2 text-sm">
              <span className="font-medium text-slate-300">Topic</span>
              <input className={inputClass} value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g. Forces and Equilibrium" />
            </label>
            <label className="block min-w-0 space-y-2 text-sm sm:col-span-2">
              <span className="font-medium text-slate-300">Chapter (optional)</span>
              <input className={inputClass} value={chapter} onChange={e => setChapter(e.target.value)} placeholder="e.g. Chapter 3 — Concurrent Forces" />
            </label>
          </div>

          <label className="block space-y-2 text-sm">
            <span className="font-medium text-slate-300">Resource type</span>
            <select className={inputClass} value={kind} onChange={e => { setKind(e.target.value); setError('') }}>
              <option value="reviewer">Structured Reviewer / Notes</option>
              <option value="flashcards">Flashcards</option>
              <option value="quiz">Quiz</option>
              <option value="exam">Practice Exam</option>
            </select>
          </label>

          {kind === 'exam' && (
            <label className="block space-y-2 text-sm">
              <span className="flex items-center gap-2 font-semibold text-cyan-300"><Clock size={16} />Exam time limit (minutes)</span>
              <input type="number" min="1" max="300" className={inputClass} value={examMinutes}
                onChange={e => setExamMinutes(e.target.value === '' ? '' : Math.min(300, Math.max(1, Number(e.target.value))))}
                onBlur={() => { if (!examMinutes || Number(examMinutes) < 1) setExamMinutes(30) }} />
              <span className="text-xs text-slate-500">Default: 30 minutes. Maximum: 300 minutes.</span>
            </label>
          )}

          {kind === 'reviewer' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
                <div className="flex items-center gap-2"><Sparkles size={17} className="text-cyan-300" /><p className="font-semibold text-cyan-300">Structured Engineering Reviewer</p></div>
                <p className="mt-1 text-xs leading-5 text-slate-400">Organize your lesson like a textbook, with explanations, formulas, worked examples, and practice problems.</p>
              </div>
              {[
                { label: '1. Topic Overview', value: reviewerOverview, setter: setReviewerOverview, rows: 4, placeholder: 'Introduce the topic, its background, purpose, importance, and engineering applications.' },
                { label: '2. Learning Objectives', value: reviewerObjectives, setter: setReviewerObjectives, rows: 4, placeholder: 'By the end of this lesson, students should be able to...' },
                { label: '3. Key Concepts and Definitions', value: reviewerConcepts, setter: setReviewerConcepts, rows: 7, placeholder: 'Discuss important terminology, principles, definitions, and detailed explanations.' },
                { label: '4. Important Formulas', value: reviewerFormulas, setter: setReviewerFormulas, rows: 6, placeholder: 'Formula, meaning of each variable, units, assumptions, and when to use it.' },
                { label: '5. Step-by-Step Worked Examples', value: reviewerExamples, setter: setReviewerExamples, rows: 9, placeholder: 'Problem statement, given values, required quantity, formula, substitution, solution steps, and final answer.' },
                { label: '6. Practice Questions', value: reviewerPractice, setter: setReviewerPractice, rows: 7, placeholder: 'Add conceptual questions and numerical engineering problems for independent practice.' },
                { label: '7. Answer Key', value: reviewerAnswerKey, setter: setReviewerAnswerKey, rows: 7, placeholder: 'Provide the correct answers and solution steps for the practice questions.' }
              ].map(section => (
                <label key={section.label} className="block space-y-2 text-sm">
                  <span className="font-semibold text-white">{section.label}</span>
                  <textarea rows={section.rows} className={inputClass} value={section.value} onChange={e => section.setter(e.target.value)} placeholder={section.placeholder} />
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
                    <button type="button" onClick={() => setCards(old => old.filter((_, j) => j !== i))} className="rounded-lg p-2 text-red-400 hover:bg-red-400/10"><Trash2 size={16} /></button>
                  </div>
                  <input className={inputClass} placeholder="Front / Question" value={card.front} onChange={e => updateCard(i, { front: e.target.value })} />
                  <textarea className={inputClass} rows={3} placeholder="Back / Answer" value={card.back} onChange={e => updateCard(i, { back: e.target.value })} />
                </div>
              ))}
              <button type="button" className="rounded-xl border border-cyan-400/30 px-4 py-2.5 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/10" onClick={() => setCards(old => [...old, { front: '', back: '' }])}>
                <Plus size={15} className="mr-1 inline" />Add flashcard
              </button>
            </div>
          )}

          {(kind === 'quiz' || kind === 'exam') && (
            <div className="space-y-4">
              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-xs leading-5 text-slate-300">
                Each question requires four different choices and one correct answer.
                {kind === 'exam' && <p className="mt-1 text-cyan-300">The exam automatically submits when the timer reaches zero.</p>}
              </div>
              {questions.map((q, i) => (
                <div key={i} className="space-y-3 rounded-xl border border-white/10 bg-slate-950/40 p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-white">Question {i + 1}</p>
                    <button type="button" onClick={() => setQuestions(old => old.filter((_, j) => j !== i))} className="rounded-lg p-2 text-red-400 hover:bg-red-400/10"><Trash2 size={16} /></button>
                  </div>
                  <textarea className={inputClass} rows={2} placeholder="Enter your question" value={q.question} onChange={e => updateQuestion(i, { question: e.target.value })} />
                  {q.options.map((option, j) => (
                    <input key={j} className={inputClass} placeholder={`Option ${String.fromCharCode(65 + j)}`} value={option} onChange={e => updateQuestion(i, { options: q.options.map((o, n) => n === j ? e.target.value : o) })} />
                  ))}
                  <label className="block space-y-2 text-sm">
                    <span className="text-slate-300">Correct answer</span>
                    <select className={inputClass} value={q.answer} onChange={e => updateQuestion(i, { answer: e.target.value })}>
                      <option value="">Select the correct option</option>
                      {q.options.map((option, index) => option.trim() && <option key={index} value={option}>{String.fromCharCode(65 + index)}. {option}</option>)}
                    </select>
                  </label>
                  <input className={inputClass} placeholder="Explanation (optional)" value={q.explanation} onChange={e => updateQuestion(i, { explanation: e.target.value })} />
                </div>
              ))}
              <button type="button" className="rounded-xl border border-cyan-400/30 px-4 py-2.5 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/10" onClick={() => setQuestions(old => [...old, emptyQuestion()])}>
                <Plus size={15} className="mr-1 inline" />Add question
              </button>
            </div>
          )}

          <div className="flex flex-col-reverse gap-2 border-t border-white/10 pt-4 sm:flex-row">
            <button type="button" disabled={busy} onClick={resetEditor} className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 disabled:opacity-50">Clear editor</button>
            <button type="button" disabled={busy || !userId} onClick={createSet} className={`${buttonClass} flex-1`}>
              {busy ? 'Saving study set...' : 'Save study set'}
            </button>
          </div>
        </div>
      )}

      {/* MY STUDY SETS */}
      {tab === 'My study sets' && (
        <div className="space-y-4 print:hidden">
          <div className="relative">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input className={`${inputClass} pl-10`} placeholder="Search title, subject, topic, chapter or field..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>

          {/* ADVANCED FILTERS */}
          <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-cyan-300">
              <Filter size={15} /> Advanced filters
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <select className={inputClass} value={disciplineFilter} onChange={e => setDisciplineFilter(e.target.value)}>
                <option value="all">All engineering fields</option>
                {ENGINEERING_FIELDS.map(field => <option key={field} value={field}>{field}</option>)}
              </select>
              <select className={inputClass} value={subjectFilter} onChange={e => setSubjectFilter(e.target.value)}>
                <option value="all">All subjects</option>
                {subjectOptions.map(value => <option key={value} value={value}>{value}</option>)}
              </select>
              <select className={inputClass} value={topicFilter} onChange={e => setTopicFilter(e.target.value)}>
                <option value="all">All topics</option>
                {topicOptions.map(value => <option key={value} value={value}>{value}</option>)}
              </select>
              <select className={inputClass} value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                <option value="all">All material types</option>
                <option value="reviewer">Reviewers</option>
                <option value="flashcards">Flashcards</option>
                <option value="quiz">Quizzes</option>
                <option value="exam">Practice exams</option>
              </select>
              <select className={inputClass} value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="alphabetical">Alphabetical (A–Z)</option>
                <option value="subject">Group by subject</option>
              </select>
              <button type="button" onClick={() => {
                setSearchTerm('')
                setTypeFilter('all')
                setDisciplineFilter('all')
                setSubjectFilter('all')
                setTopicFilter('all')
                setSortBy('newest')
              }} className="rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-300 hover:bg-white/5">
                <RotateCcw size={14} className="mr-2 inline" />Reset filters
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-slate-400">Showing <span className="font-semibold text-white">{filteredSets.length}</span> of {sets.length} study sets</p>
            <button type="button" onClick={() => loadSets().catch(e => setError(e.message))} className="text-xs font-semibold text-cyan-300 hover:text-cyan-200">Refresh</button>
          </div>

          {filteredSets.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {filteredSets.map(s => {
                const info = typeInfo[s.type] || typeInfo.reviewer
                const Icon = info.icon
                const completed = completedIds.has(s.id)
                const itemCount = s.content?.items?.length || 0
                const metadata = s.content?.metadata || {}

                return (
                  <article key={s.id} className="group flex min-w-0 flex-col rounded-2xl border border-white/10 bg-slate-900/60 p-4 transition hover:border-cyan-400/30 hover:bg-slate-900">
                    <div className="flex items-start justify-between gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${info.background}`}><Icon size={19} className={info.color} /></div>
                      {completed && <span className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300"><CheckCircle2 size={12} />Completed</span>}
                    </div>
                    <div className="mt-4 min-w-0 flex-1">
                      <h3 className="break-words font-semibold text-white group-hover:text-cyan-200">{s.title}</h3>
                      <p className="mt-1 truncate text-xs text-slate-400">{s.subject || 'Uncategorized subject'}</p>
                      <p className="mt-1 text-[11px] text-slate-500">{s.discipline || 'General Engineering'}</p>
                      {(metadata.topic || metadata.chapter) && (
                        <div className="mt-2 space-y-1">
                          {metadata.topic && <p className="text-xs text-cyan-300">Topic: {metadata.topic}</p>}
                          {metadata.chapter && <p className="text-xs text-slate-400">Chapter: {metadata.chapter}</p>}
                        </div>
                      )}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${info.border} ${info.color} ${info.background}`}>{info.label}</span>
                        {itemCount > 0 && <span className="text-[10px] text-slate-500">{itemCount} {s.type === 'flashcards' ? 'cards' : 'questions'}</span>}
                        {s.type === 'exam' && <span className="text-[10px] text-slate-500">{s.content?.timeLimitMinutes || 30} min</span>}
                      </div>
                      <p className="mt-3 text-[11px] text-slate-500">Created {new Date(s.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="mt-4 flex gap-2 border-t border-white/5 pt-3">
                      <button type="button" onClick={() => openSet(s)} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-3 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300">Open study set <ChevronRight size={14} /></button>
                      <button type="button" onClick={() => deleteSet(s.id)} className="rounded-lg border border-red-500/20 px-3 text-red-300 hover:bg-red-500/10" aria-label={`Delete ${s.title}`}><Trash2 size={15} /></button>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <EmptyState icon={Search} title={sets.length ? 'No matching study sets' : 'Your study library is empty'}
              description={sets.length ? 'Try changing your search or filters.' : 'Create your first reviewer, flashcard deck, quiz, or practice exam.'}
              action={sets.length ? undefined : 'Create your first study set'} onAction={() => setTab('Create study set')} />
          )}
        </div>
      )}

      {/* PROGRESS */}
      {tab === 'Progress' && (
        <div className="space-y-5 print:hidden">
          <div>
            <div className="flex items-center gap-2"><BarChart3 className="text-cyan-400" /><h3 className="text-xl font-bold text-white">Learning Progress</h3></div>
            <p className="mt-1 text-sm text-slate-400">Track your completed materials and assessment performance.</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Completed study sets', value: completedIds.size, icon: CheckCircle2 },
              { label: 'Quiz and exam attempts', value: quizAttempts.length, icon: ClipboardCheck },
              { label: 'Average score', value: `${averageScore}%`, icon: Trophy }
            ].map(item => {
              const Icon = item.icon
              return <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <div className="flex items-center justify-between"><p className="text-xs text-slate-400">{item.label}</p><Icon size={17} className="text-cyan-400" /></div>
                <p className="mt-3 text-3xl font-bold text-white">{item.value}</p>
              </div>
            })}
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div><h4 className="font-semibold text-white">Overall completion</h4><p className="mt-1 text-xs text-slate-400">Your completed study sets</p></div>
              <p className="text-2xl font-bold text-cyan-300">{completionPercentage}%</p>
            </div>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-cyan-400 transition-all duration-500" style={{ width: `${completionPercentage}%` }} />
            </div>
            <p className="mt-2 text-xs text-slate-500">{completedIds.size} out of {sets.length} study sets completed</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2"><ClipboardCheck size={18} className="text-cyan-400" /><h4 className="font-semibold text-white">Study set completion</h4></div>
            {sets.length ? <div className="space-y-1">
              {sets.map(set => {
                const completed = completedIds.has(set.id)
                const info = typeInfo[set.type] || typeInfo.reviewer
                const Icon = info.icon
                return <div key={set.id} className="flex items-center gap-3 border-b border-white/5 py-3 last:border-0">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${info.background}`}><Icon size={16} className={info.color} /></div>
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-white">{set.title}</p><p className="text-xs text-slate-500">{info.label} · {set.discipline}</p></div>
                  <span className={`shrink-0 text-[11px] font-semibold ${completed ? 'text-emerald-300' : 'text-slate-500'}`}>{completed ? 'Completed' : 'In progress'}</span>
                </div>
              })}
            </div> : <p className="text-sm text-slate-500">No study sets available yet.</p>}
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2"><Trophy size={18} className="text-cyan-400" /><h4 className="font-semibold text-white">Quiz and exam history</h4></div>
              <button type="button" onClick={exportAttemptHistory} disabled={!quizAttempts.length}
                className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-cyan-300 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40">Export CSV</button>
            </div>
            <div className="mb-3 grid gap-2 sm:grid-cols-[1fr_180px]">
              <input value={attemptSearch} onChange={event => setAttemptSearch(event.target.value)} placeholder="Search assessment history..."
                className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50" />
              <select value={attemptTypeFilter} onChange={event => setAttemptTypeFilter(event.target.value)}
                className="rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-400/50">
                <option value="all">All assessment types</option>
                <option value="quiz">Quizzes</option>
                <option value="exam">Exams</option>
                <option value="unknown">Other / unavailable</option>
              </select>
            </div>
            {quizAttempts.filter(attempt => {
              const studySet = sets.find(set => set.id === attempt.study_set_id)
              const type = studySet?.type || 'unknown'
              const search = attemptSearch.trim().toLowerCase()
              return (attemptTypeFilter === 'all' || type === attemptTypeFilter) &&
                (!search || (studySet?.title || 'Study set').toLowerCase().includes(search))
            }).length ? quizAttempts.filter(attempt => {
              const studySet = sets.find(set => set.id === attempt.study_set_id)
              const type = studySet?.type || 'unknown'
              const search = attemptSearch.trim().toLowerCase()
              return (attemptTypeFilter === 'all' || type === attemptTypeFilter) &&
                (!search || (studySet?.title || 'Study set').toLowerCase().includes(search))
            }).sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)).map((attempt, index) => {
              const studySet = sets.find(set => set.id === attempt.study_set_id)
              const total = Number(attempt.total_items) || 0
              const percentage = total ? Math.round(Number(attempt.score) / total * 100) : 0
              const attemptItems = Array.isArray(attempt.answers?.__studyhub_items) ? attempt.answers.__studyhub_items : []
              const expanded = expandedAttemptId === attempt.id
              return <div key={attempt.id || index} className="border-b border-white/5 py-3 last:border-0">
                <button type="button" onClick={() => setExpandedAttemptId(expanded ? null : attempt.id)}
                  className="flex w-full flex-wrap items-center justify-between gap-3 text-left">
                  <div className="min-w-0"><p className="truncate text-sm font-medium text-white">{studySet?.title || 'Study set'}</p><p className="text-xs text-slate-500">{studySet?.type || 'Assessment'} · {attempt.created_at ? new Date(attempt.created_at).toLocaleString() : 'Date unavailable'}</p></div>
                  <div className="flex shrink-0 items-center gap-3"><div className="text-right"><p className="font-semibold text-cyan-300">{attempt.score}/{attempt.total_items}</p><p className="text-xs text-slate-400">{percentage}%</p></div><ChevronRight size={16} className={`text-slate-500 transition-transform ${expanded ? 'rotate-90' : ''}`} /></div>
                </button>
                {expanded && (
                  <div className="mt-3 space-y-3 rounded-xl border border-white/10 bg-slate-950/60 p-3">
                    {attemptItems.length ? attemptItems.map((item, itemIndex) => {
                      const selected = attempt.answers?.[itemIndex]
                      const correct = normalizeAnswer(selected) === normalizeAnswer(item.answer)
                      return <div key={itemIndex} className="rounded-lg border border-white/5 p-3">
                        <p className="text-sm font-medium text-white">{itemIndex + 1}. {item.question}</p>
                        <p className={`mt-2 text-xs ${correct ? 'text-emerald-300' : 'text-rose-300'}`}>Your answer: {selected ?? 'No answer'} {correct ? '· Correct' : '· Incorrect'}</p>
                        <p className="mt-1 text-xs text-cyan-200">Correct answer: {item.answer}</p>
                        {item.explanation && <p className="mt-2 text-xs leading-5 text-slate-400">{item.explanation}</p>}
                      </div>
                    }) : <p className="text-xs text-slate-400">Detailed answer review is available for attempts saved after this update. Older attempts still show their score and date.</p>}
                    {attempt.answers?.__studyhub_timed_out && <p className="text-xs text-amber-300">This exam attempt ended when the timer ran out.</p>}
                  </div>
                )}
              </div>
            }) : <p className="text-sm text-slate-500">{quizAttempts.length ? 'No attempts match your search or filter.' : 'No quiz or exam attempts yet.'}</p>}
          </div>

          <button type="button" onClick={() => Promise.all([loadSets(), loadProgress()]).catch(e => setError(e.message))} className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 hover:bg-white/5">Refresh progress</button>
        </div>
      )}

      {/* STUDY */}
      {tab === 'Study' && (
        <div className="space-y-4">
          {!current ? (
            <EmptyState icon={BookOpen} title="No study set selected" description="Choose a saved study set to open your reviewer, flashcards, quiz, or practice exam." action="Browse study sets" onAction={() => switchTab('My study sets')} />
          ) : (
            <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4 sm:p-5 print:border-0 print:bg-white print:p-0">
              <div className="flex flex-wrap items-start justify-between gap-3 print:hidden">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${(typeInfo[current.type] || typeInfo.reviewer).border} ${(typeInfo[current.type] || typeInfo.reviewer).color} ${(typeInfo[current.type] || typeInfo.reviewer).background}`}>{(typeInfo[current.type] || typeInfo.reviewer).label}</span>
                    {currentCompleted && <span className="text-[10px] font-semibold text-emerald-300"><CheckCircle2 size={12} className="mr-1 inline" />Completed</span>}
                  </div>
                  <h3 className="mt-2 break-words text-xl font-bold text-white">{current.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{current.subject || current.discipline}</p>
                  {current.content?.metadata?.topic && <p className="mt-1 text-xs text-cyan-300">Topic: {current.content.metadata.topic}</p>}
                  {current.content?.metadata?.chapter && <p className="mt-1 text-xs text-slate-400">Chapter: {current.content.metadata.chapter}</p>}
                </div>
                <button type="button" onClick={() => switchTab('My study sets')} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 hover:bg-white/5">Back to library</button>
              </div>

              {current.type === 'reviewer' ? (
                <div className="space-y-4">
                  <button type="button" onClick={exportReviewerPDF} className={`${buttonClass} print:hidden`}><FileText size={16} className="mr-2 inline" />Export Reviewer as PDF</button>
                  <div id="studyhub-print-area">
                    <div className="mb-6 border-b border-slate-300 pb-4">
                      <h1 className="text-2xl font-bold text-slate-900">{current.title}</h1>
                      <p className="mt-2 text-sm text-slate-600">{current.subject || current.discipline}</p>
                      <p className="mt-1 text-xs text-slate-500">Engineering Hub · Study Reviewer</p>
                    </div>
                    <ReviewerDisplay content={current.content} />
                  </div>
                </div>
              ) : current.type === 'flashcards' ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400"><span>{studyItems.length} flashcards</span><span>Tap a card to reveal its answer</span></div>
                  {studyItems.length ? <div className="grid gap-3 sm:grid-cols-2">
                    {studyItems.map((item, i) => <details key={i} className="group rounded-xl border border-white/10 bg-slate-950/50 p-4 transition hover:border-violet-400/30">
                      <summary className="cursor-pointer list-none">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-violet-300">Card {i + 1}</span>
                          <span className="text-xs text-slate-500 group-open:hidden">Reveal answer +</span>
                          <span className="hidden text-xs text-slate-500 group-open:inline">Hide answer −</span>
                        </div>
                        <p className="font-semibold leading-6 text-white">{item.front}</p>
                      </summary>
                      <div className="mt-4 border-t border-violet-400/20 pt-4 text-sm leading-6 text-violet-200">{item.back}</div>
                    </details>)}
                  </div> : <EmptyState title="No flashcards in this set" description="This flashcard set does not contain any cards." />}
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/5 bg-slate-950/50 p-3 text-xs text-slate-400">
                    <span>{studyItems.length} questions</span>
                    <span>{Object.keys(answers).length}/{studyItems.length} answered</span>
                    {current.type === 'exam' && !result && <span className={`flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-sm font-bold ${timerSeconds <= 60 ? 'bg-red-500/20 text-red-300' : 'bg-cyan-400/10 text-cyan-300'}`}><Clock size={15} />{formatTime(timerSeconds)}</span>}
                  </div>
                  {current.type === 'exam' && !result && <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-xs leading-5 text-slate-300"><Clock size={14} className="mr-1 inline text-cyan-300" />Time limit: {current.content?.timeLimitMinutes || 30} minutes. Your exam automatically submits when the timer reaches zero.</div>}

                  {studyItems.map((item, i) => {
                    const selected = answers[i]
                    const isCorrect = normalizeAnswer(selected) === normalizeAnswer(item.answer)
                    return <div key={i} className="space-y-3 rounded-xl border border-white/10 bg-slate-950/30 p-3 sm:p-4">
                      <div className="flex items-start gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-xs font-bold text-cyan-300">{i + 1}</span>
                        <p className="pt-1 font-medium leading-6 text-white">{item.question}</p>
                      </div>
                      <div className="space-y-2 pl-0 sm:pl-10">
                        {(item.options || []).map((option, j) => {
                          const isSelected = selected === option
                          const isCorrectOption = option === item.answer
                          let style = 'border-white/10 bg-slate-900/50 hover:border-white/20'
                          if (selected !== undefined && isCorrectOption) style = 'border-emerald-400/50 bg-emerald-400/10'
                          else if (isSelected && !isCorrect) style = 'border-red-400/50 bg-red-400/10'
                          return <label key={j} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${style}`}>
                            <input type="radio" name={`q-${i}`} checked={isSelected} disabled={selected !== undefined || !!result} onChange={() => selectAnswer(i, option)} className="mt-1 accent-cyan-400" />
                            <span className="leading-6 text-slate-200"><span className="mr-2 font-semibold text-slate-500">{String.fromCharCode(65 + j)}.</span>{option}</span>
                          </label>
                        })}
                      </div>
                      {selected !== undefined && !result && <div className={`rounded-xl p-3 text-sm sm:ml-10 ${isCorrect ? 'bg-emerald-400/10 text-emerald-300' : 'bg-red-400/10 text-red-300'}`}>
                        <p className="font-semibold">{isCorrect ? 'Correct answer!' : 'Incorrect answer.'}</p>
                        {!isCorrect && <p className="mt-1">Correct answer: {item.answer}</p>}
                        {item.explanation && <p className="mt-2 leading-6 text-slate-300">Explanation: {item.explanation}</p>}
                      </div>}
                    </div>
                  })}

                  {studyItems.length > 0 && (
                    <>
                      {!result && <button type="button" onClick={() => submitAnswers(false)} disabled={current.type !== 'exam' && Object.keys(answers).length !== studyItems.length} className={`${buttonClass} w-full print:hidden`}><CheckCircle2 size={17} className="mr-2 inline" />Finish {current.type === 'exam' ? 'exam' : 'quiz'}</button>}
                      {result && <div className="space-y-4">
                        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
                          <div className="flex items-center gap-2"><Trophy size={22} className="text-cyan-400" /><p className="font-semibold text-white">Assessment completed</p></div>
                          {result.timedOut && <p className="mt-2 text-sm font-semibold text-red-300">Time expired — your exam was automatically submitted.</p>}
                          <p className="mt-4 text-sm text-slate-400">Final score</p>
                          <p className="text-4xl font-bold text-white">{result.score}/{result.total}</p>
                          <p className="mt-1 text-lg font-semibold text-cyan-300">{result.percentage}% correct</p>
                          <p className="mt-2 text-sm leading-6 text-slate-400">{result.percentage >= 75 ? 'Good work! Keep reviewing to strengthen your understanding.' : 'Keep practicing. Review your mistakes and try again.'}</p>
                          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-cyan-400 transition-all" style={{ width: `${result.percentage}%` }} /></div>
                          <div className="mt-4 grid grid-cols-2 gap-3">
                            <div className="rounded-xl bg-emerald-400/10 p-3"><p className="text-xs text-slate-400">Correct answers</p><p className="text-xl font-bold text-emerald-300">{result.score}</p></div>
                            <div className="rounded-xl bg-red-400/10 p-3"><p className="text-xs text-slate-400">Incorrect answers</p><p className="text-xl font-bold text-red-300">{result.total - result.score}</p></div>
                          </div>
                        </div>
                        <button type="button" onClick={() => setShowAnswerReview(old => !old)} className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 px-4 py-3 text-sm font-semibold text-cyan-300 hover:bg-cyan-400/10">
                          {showAnswerReview ? <><EyeOff size={16} />Hide Answer Review</> : <><Eye size={16} />Review All Answers</>}
                        </button>
                        {showAnswerReview && <div className="space-y-4">
                          <h4 className="font-bold text-white">Answer Review</h4>
                          {studyItems.map((item, index) => {
                            const selected = answers[index]
                            const correct = normalizeAnswer(selected) === normalizeAnswer(item.answer)
                            return <div key={index} className={`space-y-3 rounded-xl border p-4 ${correct ? 'border-emerald-400/30 bg-emerald-400/5' : 'border-red-400/30 bg-red-400/5'}`}>
                              <div className="flex items-start justify-between gap-3"><p className="font-semibold text-white">Question {index + 1}</p><span className={`shrink-0 text-xs font-semibold ${correct ? 'text-emerald-300' : 'text-red-300'}`}>{correct ? 'Correct' : 'Incorrect'}</span></div>
                              <p className="text-sm leading-6 text-slate-200">{item.question}</p>
                              <div className="grid gap-2 sm:grid-cols-2">
                                <div className="rounded-lg bg-slate-950/60 p-3"><p className="text-xs text-slate-500">Your answer</p><p className={`mt-1 text-sm ${correct ? 'text-emerald-300' : 'text-red-300'}`}>{selected || 'No answer'}</p></div>
                                <div className="rounded-lg bg-slate-950/60 p-3"><p className="text-xs text-slate-500">Correct answer</p><p className="mt-1 text-sm font-medium text-emerald-300">{item.answer}</p></div>
                              </div>
                              {item.explanation && <div className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-3"><p className="text-xs font-semibold text-cyan-300">Explanation</p><p className="mt-1 text-sm leading-6 text-slate-300">{item.explanation}</p></div>}
                            </div>
                          })}
                        </div>}
                        <button type="button" onClick={retakeAssessment} className={`${buttonClass} w-full`}><RotateCcw size={16} className="mr-2 inline" />Retake {current.type === 'exam' ? 'Exam' : 'Quiz'}</button>
                      </div>}
                    </>
                  )}
                </>
              )}

              <div className="border-t border-white/10 pt-4 print:hidden">
                {currentCompleted ? <p className="text-sm font-medium text-emerald-300"><CheckCircle2 size={16} className="mr-2 inline" />This study set is completed.</p> :
                  <button type="button" onClick={markCompleted} disabled={busy} className={buttonClass}><CheckCircle2 size={16} className="mr-2 inline" />{busy ? 'Saving...' : 'Mark as completed'}</button>}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
