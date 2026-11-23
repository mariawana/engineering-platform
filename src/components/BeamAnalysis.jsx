import { useMemo, useState } from 'react'
import { Activity, Calculator, Info } from 'lucide-react'

function buildSeries(kind, load, span, position = span / 2, samples = 40) {
  if (kind === 'Point load') {
    const a = position, b = span - a, RA = load * b / span, RB = load * a / span
    const left = Array.from({ length: samples + 1 }, (_, i) => { const x = a * i / samples; return { x, shear: RA, moment: RA * x } })
    const right = Array.from({ length: samples + 1 }, (_, i) => { const x = a + b * i / samples; return { x, shear: -RB, moment: RB * (span - x) } })
    return [...left, ...right]
  }
  return Array.from({ length: samples + 1 }, (_, i) => { const x = span * i / samples; return { x, shear: load * (span / 2 - x), moment: load * x * (span - x) / 2 } })
}

function Diagram({ points, field, label, unit }) {
  const max = Math.max(1e-12, ...points.map(p => Math.abs(p[field])))
  const width = 640, height = 170, pad = 24, mid = height / 2, minX = points[0].x, maxX = points[points.length-1].x
  const coords = points.map(p => [pad + (p.x-minX) / (maxX-minX || 1) * (width - 2 * pad), mid - p[field] / max * (height * .39)])
  const path = coords.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' ')
  return <div className="rounded-xl border border-white/10 bg-black/20 p-3">
    <div className="mb-2 flex items-center justify-between gap-2"><p className="text-sm font-semibold text-white">{label}</p><p className="text-xs text-slate-500">Peak magnitude: {max.toLocaleString(undefined,{maximumFractionDigits:5})} {unit}</p></div>
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="h-auto w-full">
      <line x1={pad} y1={mid} x2={width-pad} y2={mid} stroke="currentColor" opacity=".35" strokeDasharray="4 4"/>
      <path d={path} fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
      <text x={pad} y={height-5} fill="currentColor" opacity=".6" fontSize="11">0 m</text>
      <text x={width-pad} y={height-5} fill="currentColor" opacity=".6" fontSize="11" textAnchor="end">{maxX.toFixed(2)} m</text>
    </svg>
  </div>
}

export default function BeamAnalysis() {
  const [kind, setKind] = useState('Point load')
  const [position, setPosition] = useState('3')
  const [load, setLoad] = useState('20')
  const [span, setSpan] = useState('6')
  const [elasticity, setElasticity] = useState('200')
  const [inertia, setInertia] = useState('8000')
  const [error, setError] = useState('')
  const [solved, setSolved] = useState(null)
  const result = useMemo(() => {
    if (!solved) return null
    return buildSeries(solved.kind, solved.load, solved.span, solved.position)
  }, [solved])
  function solve() {
    setError(''); setSolved(null)
    const P = Number(load), L = Number(span), E = Number(elasticity), I = Number(inertia), a = Number(position)
    if (![P,L,E,I,a].every(Number.isFinite) || P <= 0 || L <= 0 || E <= 0 || I <= 0 || (kind==='Point load' && (a<=0 || a>=L))) {
      setError('Enter positive finite values for load, span, elastic modulus and second moment of area.')
      return
    }
    const reactions = kind === 'Point load' ? P*(L-a)/L : P*L/2
    const rightReaction = kind === 'Point load' ? P*a/L : reactions
    const maxShear = Math.max(reactions,rightReaction)
    const maxMoment = kind === 'Point load' ? P*a*(L-a)/L : P*L*L/8
    // E is in GPa and I is in cm^4; EI = E × 10^9 × I × 10^-8 = 10EI N·m².
    const EI = E * I * 10
    const deflectionM = kind === 'Point load'
      ? (P*1000)*a*a*Math.pow(L-a,2)/(3*EI*L)
      : (P*1000)*Math.pow(L,4)/(384*EI)
    setSolved({ kind, load:P, span:L, position:a, reactions, rightReaction, maxShear, maxMoment, deflectionMm:deflectionM*1000 })
  }
  return <section className="space-y-4">
    <header><div className="flex items-center gap-2"><Activity className="text-cyan-300"/><h2 className="text-lg font-semibold text-white">Beam analysis and diagrams</h2></div><p className="mt-1 text-sm text-slate-400">Elastic, prismatic, simply supported beam models. Point loads may be positioned anywhere between the supports; diagrams use the actual load location.</p></header>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <article className="space-y-3 rounded-2xl border border-white/10 bg-[#101827] p-5">
        <label className="block text-xs text-slate-400">Load case<select value={kind} onChange={e=>{setKind(e.target.value);setSolved(null)}} className="field-input mt-1 w-full"><option>Point load</option><option>Full-span uniformly distributed load</option></select></label>
        <label className="block text-xs text-slate-400">{kind==='Point load'?'Point load (kN)':'Uniform load (kN/m)'}<input type="number" min="0" step="any" value={load} onChange={e=>setLoad(e.target.value)} className="field-input mt-1 w-full"/></label>
        {kind==='Point load'&&<label className="block text-xs text-slate-400">Point load distance from left support a (m)<input type="number" min="0" step="any" value={position} onChange={e=>setPosition(e.target.value)} className="field-input mt-1 w-full"/></label>}
        <label className="block text-xs text-slate-400">Span L (m)<input type="number" min="0" step="any" value={span} onChange={e=>setSpan(e.target.value)} className="field-input mt-1 w-full"/></label>
        <label className="block text-xs text-slate-400">Elastic modulus E (GPa)<input type="number" min="0" step="any" value={elasticity} onChange={e=>setElasticity(e.target.value)} className="field-input mt-1 w-full"/></label>
        <label className="block text-xs text-slate-400">Second moment of area I (cm⁴)<input type="number" min="0" step="any" value={inertia} onChange={e=>setInertia(e.target.value)} className="field-input mt-1 w-full"/></label>
        <button onClick={solve} className="flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950"><Calculator size={16}/> Analyze beam</button>
        {error&&<p role="alert" className="rounded-lg border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-300">{error}</p>}
        <div className="flex gap-2 rounded-lg border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-200"><Info size={16} className="shrink-0"/>Deflection assumes linear-elastic Euler–Bernoulli behavior, constant EI, small displacement and ideal simple supports. For an eccentric point load, the displayed deflection is at the load location, not necessarily the maximum along the span. Not a code design check.</div>
      </article>
      <div className="space-y-3">
        {solved ? <>
          <div className="grid grid-cols-2 gap-3">
            {[['Left reaction',solved.reactions,'kN'],['Right reaction',solved.rightReaction,'kN'],['Maximum shear',solved.maxShear,'kN'],['Maximum moment',solved.maxMoment,'kN·m'],[solved.kind==='Point load'?'Deflection at load point':'Maximum deflection',solved.deflectionMm,'mm']].map(([label,value,unit])=><div key={label} className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3"><p className="text-xs text-slate-400">{label}</p><p className="mt-1 text-lg font-bold text-white">{value.toLocaleString(undefined,{maximumFractionDigits:6})} <span className="text-xs text-cyan-200">{unit}</span></p></div>)}
          </div>
          <Diagram points={result} field="shear" label="Shear force diagram (SFD)" unit="kN"/>
          <Diagram points={result} field="moment" label="Bending moment diagram (BMD)" unit="kN·m"/>
        </> : <div className="flex min-h-56 items-center justify-center rounded-2xl border border-dashed border-white/10 p-6 text-center text-sm text-slate-500">Enter the beam properties and run the analysis to generate reactions, shear and moment diagrams, and an elastic deflection estimate.</div>}
      </div>
    </div>
  </section>
}
