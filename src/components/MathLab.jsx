import { useEffect, useMemo, useState } from 'react'
import { BookOpen, PencilLine, Calculator, CheckCircle2, RotateCcw, Sigma } from 'lucide-react'
import EngineeringMath from './EngineeringMath'
function FormulaText({ value, className = '' }) {
  return <EngineeringMath value={value} display className={`w-full max-w-full whitespace-pre-wrap break-words [overflow-wrap:anywhere] ${className}`} />
}

const lessons = [
  {
    category: 'Arithmetic',
    title: 'Fractions, decimals, and percentages',
    purpose: 'Build reliable numerical skills before moving to algebra and engineering calculations.',
    steps: [
      ['Adding fractions', 'Find a common denominator, convert each fraction, add the numerators, and simplify.'],
      ['Multiplying fractions', 'Multiply the numerators together and the denominators together, then reduce the result.'],
      ['Dividing fractions', 'Keep the first fraction, change division to multiplication, and use the reciprocal of the second fraction.'],
      ['Percentages', 'Convert a percentage to a decimal by dividing by 100. Multiply by the base quantity.']
    ],
    example: 'Example: 3/4 + 2/3. The least common denominator is 12. Convert: 3/4 = 9/12 and 2/3 = 8/12. Add: 9/12 + 8/12 = 17/12 = 1 5/12.',
    checks: 'Keep exact fractions until the final step when possible. Check that the result is reasonable before rounding.'
  },
  {
    category: 'Algebra',
    title: 'Linear equations and transposition',
    purpose: 'Solve for an unknown while preserving equality at every step.',
    steps: [
      ['Simplify both sides', 'Expand parentheses and combine like terms.'],
      ['Collect variable terms', 'Use the same addition or subtraction on both sides to place variable terms on one side.'],
      ['Collect constants', 'Move constant terms to the opposite side using inverse operations.'],
      ['Isolate the unknown', 'Divide or multiply both sides by the coefficient as needed.'],
      ['Verify', 'Substitute the answer into the original equation.']
    ],
    example: 'Solve 3x + 5 = 20. Subtract 5 from both sides: 3x = 15. Divide both sides by 3: x = 5. Check: 3(5) + 5 = 20, so the answer is correct.',
    checks: 'Never move a term across the equal sign without changing the operation. Write each line so the algebra can be checked.'
  },
  {
    category: 'Algebra',
    title: 'Quadratic equations',
    purpose: 'Solve second-degree equations using factoring, completing the square, or the quadratic formula.',
    steps: [
      ['Standard form', 'Write the equation as ax² + bx + c = 0, with a not equal to zero.'],
      ['Try factoring', 'Find two factors whose product is ac and whose sum is b, or use a suitable factor pair when a = 1.'],
      ['Use the zero-product property', 'If (px + q)(rx + s) = 0, set each factor equal to zero.'],
      ['Use the quadratic formula when needed', 'x = [-b ± √(b² - 4ac)]/(2a).'],
      ['Check roots', 'Substitute each root into the original equation.']
    ],
    example: 'Solve x² - 5x + 6 = 0. Factor: (x - 2)(x - 3) = 0. Therefore x - 2 = 0 or x - 3 = 0. The roots are x = 2 and x = 3.',
    checks: 'The discriminant b² - 4ac indicates whether the roots are two distinct real values, one repeated real value, or a complex pair.'
  },
  {
    category: 'Trigonometry',
    title: 'Right-triangle trigonometry',
    purpose: 'Relate angles and side lengths in triangles, a foundation for surveying, mechanics, and vectors.',
    steps: [
      ['Identify the reference angle', 'Mark the angle you are using before labeling the sides.'],
      ['Label the sides', 'Identify opposite, adjacent, and hypotenuse relative to that angle.'],
      ['Choose a ratio', 'SOH: sin θ = opposite/hypotenuse. CAH: cos θ = adjacent/hypotenuse. TOA: tan θ = opposite/adjacent.'],
      ['Substitute and solve', 'Insert known values and isolate the unknown side or angle.'],
      ['Check calculator mode', 'Use degrees when the problem states degrees and radians when it states radians.']
    ],
    example: 'A right triangle has an angle of 30° and a hypotenuse of 10 m. Opposite side = 10 sin 30° = 10(0.5) = 5 m.',
    checks: 'The hypotenuse is always opposite the right angle and is the longest side. Include the angle unit in your working.'
  },
  {
    category: 'Geometry',
    title: 'Area, perimeter, and volume',
    purpose: 'Calculate basic geometric quantities used in drawings, materials estimates, and physical engineering models.',
    steps: [
      ['Sketch and label', 'Draw the shape and write the known dimensions with units.'],
      ['Select the correct formula', 'For a rectangle A = bh; for a triangle A = ½bh; for a circle A = πr².'],
      ['Substitute values', 'Use consistent units before calculating.'],
      ['Calculate and label', 'Area uses square units; volume uses cubic units.'],
      ['Check dimensions', 'Confirm that the result has the correct physical dimension.']
    ],
    example: 'A rectangular slab is 4 m long and 3 m wide. Plan area A = length × width = 4 m × 3 m = 12 m². If thickness is 0.15 m, volume = 12 m² × 0.15 m = 1.8 m³.',
    checks: 'Do not confuse radius with diameter. Convert all dimensions to a consistent unit before multiplying.'
  },
  {
    category: 'Calculus',
    title: 'Differentiation using basic rules',
    purpose: 'Understand rate of change and calculate derivatives by hand before using symbolic tools.',
    steps: [
      ['Write the function', 'Identify the variable and any constants.'],
      ['Apply the power rule', 'For y = xⁿ, dy/dx = nxⁿ⁻¹.'],
      ['Handle constants', 'The derivative of a constant is zero.'],
      ['Differentiate term by term', 'Use linearity for sums and differences.'],
      ['Interpret the result', 'The derivative gives an instantaneous rate of change; attach appropriate units.']
    ],
    example: 'Differentiate y = 4x³ - 2x² + 7x - 9. Term by term: dy/dx = 12x² - 4x + 7. The constant -9 differentiates to zero.',
    checks: 'Reduce the exponent by one after multiplying by the original exponent. Do not forget the coefficient.'
  },
  {
    category: 'Calculus',
    title: 'Basic integration and antiderivatives',
    purpose: 'Reverse differentiation and build the foundation for areas, accumulated quantities, and engineering models.',
    steps: [
      ['Identify each term', 'Rewrite the expression as a sum of powers where possible.'],
      ['Apply the power rule for integration', 'For xⁿ with n not equal to -1, integrate to xⁿ⁺¹/(n+1).'],
      ['Integrate term by term', 'Keep coefficients and add the resulting terms.'],
      ['Add the constant', 'Include + C for an indefinite integral.'],
      ['Differentiate to verify', 'The derivative of your antiderivative should return the original integrand.']
    ],
    example: 'Integrate 6x² - 4x + 3. The result is 2x³ - 2x² + 3x + C. Differentiate it: 6x² - 4x + 3, which matches the original expression.',
    checks: 'For a definite integral, evaluate the antiderivative at the upper limit and subtract its value at the lower limit.'
  },
  {
    category: 'Matrices',
    title: 'Solving two-variable systems by elimination',
    purpose: 'Solve simultaneous linear equations manually, a method used in structural analysis, circuits, and numerical engineering.',
    steps: [
      ['Align equations', 'Write x and y terms in consistent columns.'],
      ['Choose a variable to eliminate', 'Multiply one or both equations so the selected coefficients are equal or opposites.'],
      ['Add or subtract equations', 'Combine the equations to remove one variable.'],
      ['Solve the remaining variable', 'Substitute into either original equation.'],
      ['Verify both equations', 'Check the ordered pair in both originals.']
    ],
    example: 'Solve 2x + y = 7 and x - y = 2. Add the equations: 3x = 9, so x = 3. Substitute into x - y = 2: 3 - y = 2, so y = 1. Check: 2(3) + 1 = 7.',
    checks: 'Use the original equations for verification, not only the transformed equations.'
  },
  {
    category: 'Engineering Math',
    title: 'Manual engineering calculation workflow',
    purpose: 'Use a consistent written method for engineering word problems and quantitative exercises.',
    steps: [
      ['Given', 'List every known quantity, symbol, and unit. Convert units before substitution.'],
      ['Required', 'State exactly what must be found, including the expected unit.'],
      ['Diagram and assumptions', 'Sketch the system and state assumptions such as steady state, negligible losses, or ideal geometry.'],
      ['Formula', 'Write the governing equation symbolically before inserting numbers.'],
      ['Substitution and arithmetic', 'Show each substitution, rearrangement, and intermediate calculation.'],
      ['Final answer and check', 'Round appropriately, state units, and check magnitude and physical meaning.']
    ],
    example: 'A constant force of 600 N acts over an area of 0.020 m². Given: F = 600 N, A = 0.020 m². Required: normal stress σ. Formula: σ = F/A. Substitution: σ = 600/0.020 = 30,000 N/m² = 30 kPa.',
    checks: 'Do not skip units or assumptions. A numerically correct answer with an incorrect unit is not a complete engineering solution.'
  }
]

const practice = [
  ...Array.from({ length: 10 }, (_, i) => {
    const x = i + 2, a = i + 2, b = i + 3, result = a * x + b
    return { topic: 'Linear equations', prompt: `Solve: ${a}x + ${b} = ${result}`, answer: String(x), solution: `Subtract ${b} from both sides: ${a}x = ${result - b}. Divide both sides by ${a}: x = ${x}. Check by substitution: ${a}(${x}) + ${b} = ${result}.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const p = (i + 1) * 5, base = (i + 2) * 20, result = base * p / 100
    return { topic: 'Percentages', prompt: `Find ${p}% of ${base}.`, answer: String(result), solution: `Convert the percentage to a decimal: ${p}/100 = ${p / 100}. Multiply by the base: ${base} × ${p / 100} = ${result}.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const a = i + 2, b = (i + 1) * 3, total = a + b, share = (i + 1) * 10
    return { topic: 'Ratios', prompt: `A quantity of ${total * share} units is divided in the ratio ${a}:${b}. Find the first share.`, answer: String(a * share), solution: `Total ratio parts = ${a} + ${b} = ${total}. One part = ${total * share}/${total} = ${share}. First share = ${a} × ${share} = ${a * share} units.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const l = i + 3, w = i + 2, area = l * w
    return { topic: 'Rectangle area', prompt: `A rectangle is ${l} m long and ${w} m wide. Find its area.`, answer: String(area), solution: `Formula: A = length × width. Substitute: A = ${l} × ${w} = ${area} m².` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const base = (i + 2) * 2, height = i + 3, area = base * height / 2
    return { topic: 'Triangle area', prompt: `A triangle has a base of ${base} cm and a perpendicular height of ${height} cm. Find its area in cm².`, answer: String(area), solution: `Formula: A = ½bh. Substitute: A = ½(${base})(${height}) = ${area} cm².` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const l = i + 2, w = i + 3, h = i + 1, volume = l * w * h
    return { topic: 'Cuboid volume', prompt: `A rectangular tank measures ${l} m × ${w} m × ${h} m. Find its volume.`, answer: String(volume), solution: `Formula: V = lwh. Substitute: V = ${l} × ${w} × ${h} = ${volume} m³.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const cm = (i + 1) * 25, m = cm / 100
    return { topic: 'Unit conversion', prompt: `Convert ${cm} centimetres to metres.`, answer: String(m), solution: `Since 100 cm = 1 m, divide by 100: ${cm}/100 = ${m} m.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const speed = (i + 2) * 5, time = i + 2, distance = speed * time
    return { topic: 'Speed, distance, and time', prompt: `A vehicle travels at a constant speed of ${speed} km/h for ${time} hours. Find the distance.`, answer: String(distance), solution: `Formula: distance = speed × time. Substitute: d = ${speed} × ${time} = ${distance} km.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const mass = (i + 2) * 4, volume = i + 2, density = mass / volume
    return { topic: 'Density', prompt: `A material has a mass of ${mass} kg and a volume of ${volume} m³. Find its density in kg/m³.`, answer: String(density), solution: `Formula: ρ = m/V. Substitute: ρ = ${mass}/${volume} = ${density} kg/m³.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const force = (i + 2) * 1000, area = (i + 2) * 0.01, stress = force / area / 1000
    return { topic: 'Normal stress', prompt: `A force of ${force} N acts uniformly on an area of ${area.toFixed(2)} m². Find the normal stress in kPa.`, answer: String(stress), solution: `Formula: σ = F/A. Substitute: σ = ${force}/${area.toFixed(2)} = ${force / area} Pa. Convert to kPa: ${force / area}/1000 = ${stress} kPa.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const a = i + 1, b = i + 2
    return { topic: 'Differentiation', prompt: `Differentiate with respect to x: y = ${a}x² + ${b}x.`, answer: `${2 * a}x+${b}`, solution: `Apply the power rule term by term. d(${a}x²)/dx = ${2 * a}x and d(${b}x)/dx = ${b}. Therefore dy/dx = ${2 * a}x + ${b}.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const a = i + 1, b = i + 2
    return { topic: 'Integration', prompt: `Integrate with respect to x: ${a * 2}x + ${b}.`, answer: `${a}x²+${b}x+C`, solution: `Integrate each term: ∫${a * 2}x dx = ${a}x² and ∫${b} dx = ${b}x. Add the constant of integration: ${a}x² + ${b}x + C.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const r1 = i + 2, r2 = i + 3, sum = r1 + r2, product = r1 * r2
    return { topic: 'Quadratic equations', prompt: `Solve x² - ${sum}x + ${product} = 0. Give the smaller root.`, answer: String(r1), solution: `Factor the quadratic: (x - ${r1})(x - ${r2}) = 0. Set each factor to zero: x = ${r1} or x = ${r2}. The smaller root is ${r1}.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const a = (i + 1) * 3, b = (i + 1) * 4, c = (i + 1) * 5
    return { topic: 'Pythagorean theorem', prompt: `A right triangle has perpendicular sides ${a} cm and ${b} cm. Find the hypotenuse.`, answer: String(c), solution: `Use c² = a² + b². Thus c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}. Taking the positive square root gives c = ${c} cm.` }
  }),
  ...Array.from({ length: 10 }, (_, i) => {
    const principal = (i + 1) * 1000, rate = 2 * (i + 1), years = i + 1, interest = principal * (rate / 100) * years
    return { topic: 'Simple interest', prompt: `Find the simple interest on ₱${principal} at ${rate}% per year for ${years} year(s).`, answer: String(interest), solution: `Formula: I = Prt. Substitute: I = ${principal} × ${rate / 100} × ${years} = ₱${interest}.` }
  })
]

export default function MathLab({ supabase, userId }) {
  const [solved, setSolved] = useState({})
  const [syncState, setSyncState] = useState('loading')
  const [syncError, setSyncError] = useState('')
  const [lastSaved, setLastSaved] = useState('')

  useEffect(() => {
    let active = true
    async function restoreProgress() {
      if (!supabase || !userId) {
        if (active) setSyncState('unavailable')
        return
      }
      const { data, error } = await supabase
        .from('engineering_learning_progress')
        .select('progress, updated_at')
        .eq('user_id', userId)
        .maybeSingle()
      if (!active) return
      if (error) {
        setSyncError(error.message)
        setSyncState('error')
        return
      }
      const progress = data?.progress || {}
      if (Number.isInteger(progress.selected) && progress.selected >= 0) setSelected(progress.selected)
      if (Number.isInteger(progress.questionIndex) && progress.questionIndex >= 0) setQuestionIndex(progress.questionIndex)
      if (progress.category) setCategory(progress.category)
      if (progress.solved && typeof progress.solved === 'object') setSolved(progress.solved)
      if (data?.updated_at) setLastSaved(new Date(data.updated_at).toLocaleString())
      setSyncState('saved')
    }
    restoreProgress()
    return () => { active = false }
  }, [supabase, userId])

  async function persistProgress(next = {}) {
    if (!supabase || !userId) {
      setSyncState('unavailable')
      return false
    }
    setSyncState('saving')
    setSyncError('')
    const progress = { selected, questionIndex, category, solved, ...next }
    const { data, error } = await supabase
      .from('engineering_learning_progress')
      .upsert({ user_id: userId, progress, updated_at: new Date().toISOString() }, { onConflict: 'user_id' })
      .select('updated_at')
      .single()
    if (error) {
      setSyncError(error.message)
      setSyncState('error')
      return false
    }
    setLastSaved(new Date(data.updated_at).toLocaleString())
    setSyncState('saved')
    return true
  }
  const categories = useMemo(() => ['All', ...new Set(lessons.map(item => item.category))], [])
  const [category, setCategory] = useState('All')
  const [topicSearch, setTopicSearch] = useState('')
  const [selected, setSelected] = useState(0)
  const [answer, setAnswer] = useState('')
  const [checked, setChecked] = useState(false)
  const visible = lessons.map((lesson, index) => ({ ...lesson, index })).filter(lesson => (category === 'All' || lesson.category === category) && `${lesson.title} ${lesson.category}`.toLowerCase().includes(topicSearch.trim().toLowerCase()))
  const current = lessons[selected] || lessons[0]
  const [questionIndex, setQuestionIndex] = useState(0)
  const question = practice[questionIndex]
  const normalized = value => value.toLowerCase().replace(/\s/g, '').replace(/\\*/g, '').replace(/,/g, '')
  const correct = normalized(answer) === normalized(question.answer)

  return (
    <section className="eh-mathlab space-y-6">
      <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-[#101827] p-5 sm:p-7">
        <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300"><PencilLine size={15}/> Traditional learning workspace</p>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Math Lab</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">Learn mathematics the traditional way: paper, pencil, formulas, clear working, and step-by-step reasoning. Calculators are optional and should be used only to check your manual solution.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[['Write every step','Show the process, not just the answer.'],['Understand the method','Learn why each operation is used.'],['Check your work','Verify units, signs, and final results.']].map(([title, desc]) => <div key={title} className="rounded-xl border border-white/10 bg-black/10 p-3"><p className="text-sm font-semibold text-white">{title}</p><p className="mt-1 text-xs leading-5 text-slate-400">{desc}</p></div>)}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#101827] px-4 py-3 text-xs"><div className="flex items-center gap-2"><span className="text-slate-300">{syncState === 'saved' ? 'Learning progress synced to your account' : syncState === 'saving' ? 'Saving progress…' : syncState === 'loading' ? 'Restoring saved progress…' : syncState === 'unavailable' ? 'Sign in to sync progress across devices' : 'Progress sync needs attention'}</span></div>{lastSaved && <span className="text-slate-500">Last saved: {lastSaved}</span>}{syncError && <span role="alert" className="w-full text-red-300">{syncError}</span>}</div><div className="grid gap-5 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="eh-mathlab-topics rounded-2xl border border-white/10 bg-[#101827] p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-semibold text-white"><BookOpen size={17} className="text-cyan-300"/> Browse topics</h2>
            <span className="text-xs text-slate-500">{visible.length} shown</span>
          </div>
          <label className="mb-3 block text-xs text-slate-400">Subject area
            <select value={category} onChange={event => { const nextCategory = event.target.value; setCategory(nextCategory); const next = lessons.findIndex(lesson => nextCategory === 'All' || lesson.category === nextCategory); if (next >= 0) { setSelected(next); persistProgress({ category: nextCategory, selected: next }) } else { persistProgress({ category: nextCategory }) } }} className="field-input mt-1 w-full">
              {categories.map(item => <option key={item} value={item}>{item === 'All' ? 'All subject areas' : item}</option>)}
            </select>
          </label>
          <label className="mb-3 block text-xs text-slate-400">Find a topic
            <input type="search" value={topicSearch} onChange={event => setTopicSearch(event.target.value)} placeholder="Search lessons..." className="field-input mt-1 w-full"/>
          </label>
          <div className="eh-mathlab-topic-list space-y-1">
            {visible.map((lesson, index) => <button key={lesson.title} onClick={() => { setSelected(lesson.index); persistProgress({ selected: lesson.index }) }} className={`flex w-full min-w-0 items-start gap-3 rounded-lg border px-3 py-3 text-left transition-colors ${selected === lesson.index ? 'border-cyan-300/30 bg-cyan-400/10 text-cyan-100' : 'border-transparent text-slate-400 hover:border-white/10 hover:bg-white/5 hover:text-white'}`}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/5 text-xs tabular-nums">{lesson.index + 1}</span>
              <span className="min-w-0 flex-1"><span className="block break-words text-sm font-medium leading-5">{lesson.title}</span><span className="mt-1 block text-[11px] text-slate-500">{lesson.category}</span></span>
              {selected === lesson.index && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-300"/>}
            </button>)}
            {visible.length === 0 && <p className="rounded-lg bg-white/5 px-3 py-4 text-sm text-slate-400">No topics match that search.</p>}
          </div>
        </aside>

        <article className="min-w-0 rounded-2xl border border-white/10 bg-[#101827] p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">{current.category} · Manual lesson</p>
          <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">{current.title}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">{current.purpose}</p>
          <div className="mt-6 space-y-4">
            {current.steps.map(([heading, body], index) => <div key={heading} className="flex min-w-0 gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-xs font-bold text-cyan-200">{index + 1}</span><div className="min-w-0 flex-1"><h3 className="text-sm font-semibold text-white">{heading}</h3><FormulaText value={body} className="mt-1 block text-sm leading-7 text-slate-400 eh-formula-copy"/></div></div>)}
          </div>
          <div className="mt-6 min-w-0 overflow-hidden rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
            <h3 className="flex min-w-0 items-center gap-2 text-sm font-semibold text-cyan-200"><Sigma size={16} className="shrink-0"/><span>Worked example</span></h3><p className="mt-1 text-xs text-slate-400">Follow each step and write the solution on paper.</p>
            <FormulaText value={current.example} className="mt-3 block whitespace-pre-line text-base leading-8 text-slate-100 eh-formula-copy"/>
          </div>
          <div className="mt-4 rounded-xl border border-white/10 bg-black/10 p-4"><p className="text-sm font-semibold text-white">Check your work</p><p className="mt-1 text-sm leading-6 text-slate-400">{current.checks}</p></div>
        </article>
      </div>

      <div className="min-w-0 rounded-2xl border border-white/10 bg-[#101827] p-4 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">Practice corner</p><h2 className="mt-1 text-xl font-bold text-white">Try it manually</h2><p className="mt-1 text-sm text-slate-400">Solve on paper first, then enter your final answer to check it.</p></div>
          <span className="max-w-full rounded-lg bg-white/5 px-3 py-2 text-xs leading-5 text-slate-400">Problem {questionIndex + 1} of {practice.length} · {question.topic}</span>
        </div>
        <div className="mt-5 min-w-0 overflow-hidden rounded-xl border border-white/10 bg-black/10 p-4">
          <FormulaText value={question.prompt} className="block text-lg font-semibold leading-8 text-white eh-formula-copy"/>
          <label className="mt-4 block text-xs text-slate-400" htmlFor="math-lab-answer">Your final answer</label>
          <input id="math-lab-answer" value={answer} onChange={event => { setAnswer(event.target.value); setChecked(false) }} onKeyDown={event => { if (event.key === 'Enter') setChecked(true) }} placeholder="Write your answer here" className="field-input mt-2 w-full"/>
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={async () => { setChecked(true); if (normalized(answer) === normalized(question.answer)) { const nextSolved = { ...solved, [questionIndex]: { answer, solvedAt: new Date().toISOString() } }; setSolved(nextSolved); await persistProgress({ solved: nextSolved }); } else { await persistProgress(); } }} disabled={!answer.trim()} className="rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 disabled:opacity-40">Check answer</button>
            <button onClick={() => { setAnswer(''); setChecked(false) }} className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300"><RotateCcw size={14}/> Clear</button>
            <button onClick={async () => { const nextIndex = (questionIndex + 1) % practice.length; setQuestionIndex(nextIndex); setAnswer(''); setChecked(false); await persistProgress({ questionIndex: nextIndex }); }} className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300">Next problem</button>
          </div>
          {checked && <div className={`mt-4 rounded-xl border p-4 ${correct ? 'border-emerald-400/20 bg-emerald-400/5' : 'border-amber-400/20 bg-amber-400/5'}`}><p className="flex items-center gap-2 text-sm font-semibold text-white">{correct ? <CheckCircle2 size={16} className="text-emerald-300"/> : <Calculator size={16} className="text-amber-300"/>}{correct ? 'Correct!' : 'Not quite — review the steps below.'}</p><FormulaText value={question.solution} className="mt-2 block text-base leading-8 text-slate-300 eh-formula-copy"/><p className="mt-2 text-xs text-slate-400">Expected answer: {question.answer}</p></div>}
        </div>
      </div>
      <p className="text-xs leading-5 text-slate-500">Educational resource: examples use simplified teaching assumptions. For engineering design, confirm methods, units, and applicable codes with your instructor and authoritative references.</p>
    </section>
  )
}
