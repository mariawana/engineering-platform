import EngineeringMath from './EngineeringMath'
import { useMemo, useState } from 'react'
import { Activity, Calculator, Info, Download } from 'lucide-react'

function buildSeries(solved, samples = 100) {
  const { kind, load, span, position, loads = [] } = solved
  if (kind === 'Point load') {
    const a = position, b = span - a, RA = load * b / span, RB = load * a / span
    const left = Array.from({ length: samples + 1 }, (_, i) => { const x = a * i / samples; return { x, shear: RA, moment: RA * x } })
    const right = Array.from({ length: samples + 1 }, (_, i) => { const x = a + b * i / samples; return { x, shear: -RB, moment: RB * (span - x) } })
    return [...left, ...right]
  }
  if (kind === 'Multiple point loads') {
    const RA = loads.reduce((s, p) => s + p.P * (span - p.a) / span, 0)
    const positions = [...new Set([
      ...Array.from({ length: samples + 1 }, (_, i) => span * i / samples),
      ...loads.map(p => p.a)
    ])].sort((a, b) => a - b)
    const series = []
    for (const x of positions) {
      const atLoad = loads.filter(p => Math.abs(p.a - x) < 1e-10)
      const priorLoad = loads.filter(p => p.a < x - 1e-10)
      const moment = RA * x - loads.reduce((sum, p) => sum + (x >= p.a ? p.P * (x - p.a) : 0), 0)
      const shearBefore = RA - priorLoad.reduce((sum, p) => sum + p.P, 0)
      const jump = atLoad.reduce((sum, p) => sum + p.P, 0)
      if (atLoad.length) {
        series.push({ x, shear: shearBefore, moment })
        series.push({ x, shear: shearBefore - jump, moment })
      } else {
        series.push({ x, shear: shearBefore, moment })
      }
    }
    return series
  }
  return Array.from({ length: samples + 1 }, (_, i) => { const x = span * i / samples; return { x, shear: load * (span / 2 - x), moment: load * x * (span - x) / 2 } })
}

function findPeakDeflection(deflectionAt, span) {
  const derivative = x => {
    const h = Math.max(span * 1e-6, 1e-9)
    const left = Math.max(0, x - h), right = Math.min(span, x + h)
    return (deflectionAt(right) - deflectionAt(left)) / (right - left)
  }
  const candidates = [{ x: 0, delta: deflectionAt(0) }, { x: span, delta: deflectionAt(span) }]
  const divisions = 1000
  let previousX = 0
  let previousSlope = derivative(0)
  for (let i = 1; i <= divisions; i++) {
    const x = span * i / divisions
    const slope = derivative(x)
    if (previousSlope * slope < 0) {
      let low = previousX, high = x
      let lowSlope = previousSlope
      for (let j = 0; j < 60; j++) {
        const mid = (low + high) / 2
        const midSlope = derivative(mid)
        if (lowSlope * midSlope <= 0) high = mid
        else { low = mid; lowSlope = midSlope }
      }
      const peakX = (low + high) / 2
      candidates.push({ x: peakX, delta: deflectionAt(peakX) })
    }
    previousX = x
    previousSlope = slope
  }
  return candidates.reduce((best, point) => Math.abs(point.delta) > Math.abs(best.delta) ? point : best)
}

function Diagram({ points, field, label, unit }) {
  const max = Math.max(1e-12, ...points.map(p => Math.abs(p[field])))
  const width = 640, height = 170, pad = 24, mid = height / 2, minX = points[0].x, maxX = points[points.length-1].x
  const xAt = x => pad + (x-minX) / (maxX-minX || 1) * (width - 2 * pad)
  const yAt = value => mid - value / max * (height * .39)
  const coords = points.map(p => [xAt(p.x), yAt(p[field])])
  const path = coords.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' ')
  const peakIndex = points.reduce((best, point, index) => Math.abs(point[field]) > Math.abs(points[best][field]) ? index : best, 0)
  const peakPoint = points[peakIndex]
  const peakX = xAt(peakPoint.x), peakY = yAt(peakPoint[field])
  return <div className="rounded-xl border border-white/10 bg-black/20 p-3">
    <div className="mb-2 flex items-center justify-between gap-2"><p className="text-sm font-semibold text-white">{label}</p><p className="text-xs text-slate-500">Peak sampled magnitude: {max.toLocaleString(undefined,{maximumFractionDigits:5})} {unit}</p></div>
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="h-auto w-full">
      <line x1={pad} y1={mid} x2={width-pad} y2={mid} stroke="currentColor" opacity=".5"/>
      <line x1={pad} y1={pad/2} x2={pad} y2={height-pad/2} stroke="currentColor" opacity=".18"/>
      <path d={path} fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
      <circle cx={peakX} cy={peakY} r="4" fill="#22d3ee" stroke="#0f172a" strokeWidth="2"/>
      <text x={pad+4} y={mid-5} fill="currentColor" opacity=".65" fontSize="10">0</text>
      <text x={pad} y={height-5} fill="currentColor" opacity=".6" fontSize="11">0 m</text>
      <text x={width-pad} y={height-5} fill="currentColor" opacity=".6" fontSize="11" textAnchor="end">{maxX.toFixed(2)} m</text>
      <text x={Math.min(width-pad-4,Math.max(pad+4,peakX))} y={Math.max(12,peakY-8)} fill="#67e8f9" fontSize="10" textAnchor={peakX>width*.75?'end':'middle'}>{Math.abs(peakPoint[field]).toLocaleString(undefined,{maximumFractionDigits:4})} {unit}</text>
    </svg>
  </div>
}


export default function BeamAnalysis() {
  const [kind, setKind] = useState('Point load')
  const [position, setPosition] = useState('3')
  const [load, setLoad] = useState('20')
  const [span, setSpan] = useState('6')
  const [loadRows, setLoadRows] = useState('20, 2\n15, 4.5')
  const [elasticity, setElasticity] = useState('200')
  const [inertia, setInertia] = useState('8000')
  const [error, setError] = useState('')
  const [solved, setSolved] = useState(null)
  const result = useMemo(() => solved ? buildSeries(solved) : null, [solved])
  function solve() {
    setError(''); setSolved(null)
    const P = Number(load), L = Number(span), E = Number(elasticity), I = Number(inertia), a = Number(position)
    if (![P,L,E,I,a].every(Number.isFinite) || L <= 0 || E <= 0 || I <= 0 || (kind !== 'Multiple point loads' && P <= 0) || (kind==='Point load' && (a<=0 || a>=L))) {
      setError('Enter positive finite values for load, span, elastic modulus and second moment of area. A point load must be between the supports.')
      return
    }
    if (kind === 'Multiple point loads') {
      let loads
      try {
        loads = loadRows.trim().split(/\n+/).map((line,i) => {
          const parts = line.split(/[,;\s]+/).filter(Boolean).map(Number)
          if (parts.length !== 2 || !parts.every(Number.isFinite) || parts[0] <= 0 || parts[1] <= 0 || parts[1] >= L) throw new Error(`Load row ${i+1}: enter positive load (kN), position (m), and keep the position inside the span.`)
          return { P: parts[0], a: parts[1] }
        })
        if (!loads.length) throw new Error('Enter at least one point load.')
      } catch(e) { setError(e.message); return }
      const RA = loads.reduce((s,p)=>s+p.P*(L-p.a)/L,0)
      const RB = loads.reduce((s,p)=>s+p.P*p.a/L,0)
      loads.sort((left, right) => left.a - right.a)
      const points = buildSeries({kind,span:L,loads})
      // Shear is piecewise constant; evaluate both sides of every load
      // instead of relying on the diagram's display sampling grid.
      let runningShear = RA
      let peakShear = Math.abs(runningShear)
      for (const pointLoad of loads) {
        peakShear = Math.max(peakShear, Math.abs(runningShear - pointLoad.P))
        runningShear -= pointLoad.P
      }
      // For point loads, moment is linear between load positions. Its interior
      // extrema occur where shear crosses zero, so evaluate those locations exactly.
      const candidateXs = new Set([0, L, ...loads.map(p => p.a)])
      const boundaries = [0, ...loads.map(p => p.a), L]
      for (let i = 0; i < boundaries.length - 1; i++) {
        const left = boundaries[i], right = boundaries[i + 1]
        const mid = (left + right) / 2
        const shearAtMid = RA - loads.reduce((sum, p) => sum + (p.a <= mid ? p.P : 0), 0)
        if (Math.abs(shearAtMid) < 1e-12) candidateXs.add(mid)
      }
      const peakMomentPoint = [...candidateXs].map(x => ({
        x,
        moment: RA * x - loads.reduce((sum, p) => sum + (x >= p.a ? p.P * (x - p.a) : 0), 0)
      })).reduce((best, point) => Math.abs(point.moment) > Math.abs(best.moment) ? point : best)
      // E: GPa to kN/m² (×1,000,000); I: cm⁴ to m⁴ (×1e-8).
      // Therefore EI in kN·m² equals E × I × 0.01.
      const EI = E * I * 0.01
      const deflectionAt = x => loads.reduce((sum, p) => {
        const a = p.a, b = L - a
        // Loads are already in kN; EI is in kN·m², so no ×1000 is needed.
        const delta = x <= a
          ? p.P * b * x * (L * L - b * b - x * x) / (6 * L * EI)
          : p.P * a * (L - x) * (L * L - a * a - (L - x) * (L - x)) / (6 * L * EI)
        return sum + delta
      }, 0)
      const peakDeflection = findPeakDeflection(deflectionAt, L)
      setSolved({kind,load:0,span:L,loads,reactions:RA,rightReaction:RB,maxShear:peakShear,maxMoment:Math.abs(peakMomentPoint.moment),maxMomentAt:peakMomentPoint.x,deflectionMm:peakDeflection.delta*1000,maxDeflectionAt:peakDeflection.x})
      return
    }
    const reactions = kind === 'Point load' ? P*(L-a)/L : P*L/2
    const rightReaction = kind === 'Point load' ? P*a/L : reactions
    const maxShear = Math.max(reactions,rightReaction)
    const maxMoment = kind === 'Point load' ? P*a*(L-a)/L : P*L*L/8
    // E: GPa to kN/m² and I: cm⁴ to m⁴; EI = E × I × 0.01 kN·m².
    const EI = E * I * 0.01
    const deflectionM = kind === 'Point load' ? P*a*a*Math.pow(L-a,2)/(3*EI*L) : 5*P*Math.pow(L,4)/(384*EI)
    setSolved({kind,load:P,span:L,position:a,reactions,rightReaction,maxShear,maxMoment,deflectionMm:deflectionM*1000})
  }
  function exportCsv() {
    if (!solved || !result) return
    const rows = [['x_m','shear_kN','moment_kNm'], ...result.map(p=>[p.x,p.shear,p.moment])]
    const blob = new Blob([rows.map(r=>r.join(',')).join('\n')],{type:'text/csv'})
    const url = URL.createObjectURL(blob); const a=document.createElement('a');a.href=url;a.download='beam-analysis-results.csv';a.click();URL.revokeObjectURL(url)
  }
  return <section className="eh-beam-analysis space-y-4">
    <header><div className="flex items-center gap-2"><Activity className="text-cyan-300"/><h2 className="text-lg font-semibold text-white">Beam analysis and diagrams</h2></div><p className="mt-1 text-sm text-slate-400">Elastic, prismatic, simply supported beam models with point loads, multiple point loads and full-span uniformly distributed loads.</p></header>
    <div className="rounded-xl border border-white/10 bg-[#101827] p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Governing relationships · selected load case</p>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        {kind==='Point load' ? <>
          <div className="rounded-lg bg-black/20 p-3"><p className="text-xs text-slate-400">Support reactions</p><div className="mt-1 text-lg leading-relaxed text-cyan-200"><EngineeringMath display value="RA = P(L − a)/L · RB = Pa/L"/></div></div>
          <div className="rounded-lg bg-black/20 p-3"><p className="text-xs text-slate-400">Maximum bending moment</p><div className="mt-1 text-lg leading-relaxed text-cyan-200"><EngineeringMath display value="Mmax = Pab/L · b = L − a"/></div></div>
          <div className="rounded-lg bg-black/20 p-3 sm:col-span-2"><p className="text-xs text-slate-400">Deflection at load point</p><div className="mt-1 text-lg leading-relaxed text-cyan-200"><EngineeringMath display value="δa = Pa²b²/(3EIL)"/></div></div>
        </> : kind==='Full-span uniformly distributed load' ? <>
          <div className="rounded-lg bg-black/20 p-3"><p className="text-xs text-slate-400">Support reactions</p><div className="mt-1 text-lg leading-relaxed text-cyan-200"><EngineeringMath display value="RA = RB = wL/2"/></div></div>
          <div className="rounded-lg bg-black/20 p-3"><p className="text-xs text-slate-400">Maximum bending moment</p><div className="mt-1 text-lg leading-relaxed text-cyan-200"><EngineeringMath display value="Mmax = wL²/8"/></div></div>
          <div className="rounded-lg bg-black/20 p-3 sm:col-span-2"><p className="text-xs text-slate-400">Maximum deflection</p><div className="mt-1 text-lg leading-relaxed text-cyan-200"><EngineeringMath display value="δmax = 5wL⁴/(384EI)"/></div></div>
        </> : <div className="rounded-lg bg-black/20 p-3 sm:col-span-2 text-sm leading-6 text-slate-300">Multiple point-load reactions, shear, bending moments and elastic deflection are calculated by superposition. The peak combined deflection is located by numerically solving for stationary points of the superposed deflection curve.</div>}
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-500">P is a point load, w is a uniformly distributed load, L is span, a and b are distances from the load to the left and right supports, E is elastic modulus, and I is the second moment of area. Equations assume a simply supported, prismatic, linearly elastic Euler–Bernoulli beam.</p>
    </div>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <article className="space-y-3 rounded-2xl border border-white/10 bg-[#101827] p-5">
        <label className="block text-xs text-slate-400">Load case<select value={kind} onChange={e=>{setKind(e.target.value);setSolved(null)}} className="field-input mt-1 w-full"><option>Point load</option><option>Multiple point loads</option><option>Full-span uniformly distributed load</option></select></label>
        {kind==='Multiple point loads' ? <label className="block text-xs text-slate-400">Loads — one per line: load (kN), position from left support (m)<textarea rows={4} value={loadRows} onChange={e=>setLoadRows(e.target.value)} className="field-input mt-1 w-full font-mono text-sm"/><span className="mt-1 block text-[11px] text-slate-500">Example: 20, 2 means 20 kN at 2 m from the left support.</span></label> : <label className="block text-xs text-slate-400">{kind==='Point load'?'Point load (kN)':'Uniform load (kN/m)'}<input type="number" min="0" step="any" value={load} onChange={e=>setLoad(e.target.value)} className="field-input mt-1 w-full"/></label>}
        {kind==='Point load'&&<label className="block text-xs text-slate-400">Point load distance from left support a (m)<input type="number" min="0" step="any" value={position} onChange={e=>setPosition(e.target.value)} className="field-input mt-1 w-full"/></label>}
        <label className="block text-xs text-slate-400">Span L (m)<input type="number" min="0" step="any" value={span} onChange={e=>setSpan(e.target.value)} className="field-input mt-1 w-full"/></label>
        <label className="block text-xs text-slate-400">Elastic modulus E (GPa)<input type="number" min="0" step="any" value={elasticity} onChange={e=>setElasticity(e.target.value)} className="field-input mt-1 w-full"/></label>
        <label className="block text-xs text-slate-400">Second moment of area I (cm⁴)<input type="number" min="0" step="any" value={inertia} onChange={e=>setInertia(e.target.value)} className="field-input mt-1 w-full"/></label>
        <button onClick={solve} className="flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950"><Calculator size={16}/> Analyze beam</button>
        {error&&<p role="alert" className="rounded-lg border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-300">{error}</p>}
        <div className="flex gap-2 rounded-lg border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-200"><Info size={16} className="shrink-0"/>Deflection assumes linear-elastic Euler–Bernoulli behavior, constant EI, small displacement and ideal simple supports. For multiple point loads, deflection is calculated by superposition and the reported peak is located using numerical stationary-point search and may have small numerical tolerance. Not a code design check.</div>
      </article>
      <div className="space-y-3">
        {solved ? <>
          <div className="grid grid-cols-2 gap-3">
            {[['Left reaction',solved.reactions,'kN'],['Right reaction',solved.rightReaction,'kN'],['Maximum shear',solved.maxShear,'kN'],['Maximum moment',solved.maxMoment,'kN·m'],...(solved.kind==='Multiple point loads'?[[ 'Peak moment location',solved.maxMomentAt,'m'],['Total applied load',solved.loads.reduce((s,p)=>s+p.P,0),'kN'],['Peak deflection location',solved.maxDeflectionAt,'m']]:[]),[solved.kind==='Point load'?'Deflection at load point':'Maximum deflection',solved.deflectionMm,'mm']].map(([label,value,unit])=><div key={label} className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3"><p className="text-xs text-slate-400">{label}</p><p className="mt-1 text-lg font-bold text-white">{value.toLocaleString(undefined,{maximumFractionDigits:6})} <span className="text-xs text-cyan-200">{unit}</span></p></div>)}
          </div>
          <div className="flex justify-end"><button onClick={exportCsv} className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-cyan-300 hover:bg-white/5"><Download size={14}/> Export diagram data (CSV)</button></div>
          <Diagram points={result} field="shear" label="Shear force diagram (SFD)" unit="kN"/>
          <Diagram points={result} field="moment" label="Bending moment diagram (BMD)" unit="kN·m"/>
        </> : <div className="flex min-h-56 items-center justify-center rounded-2xl border border-dashed border-white/10 p-6 text-center text-sm text-slate-500">Enter the beam properties and run the analysis to generate reactions, shear and moment diagrams, and an elastic deflection estimate.</div>}
      </div>
    </div>
  </section>
}
