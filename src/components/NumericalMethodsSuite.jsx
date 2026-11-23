import { useState } from 'react'
import { Activity, Grid3X3, Sigma } from 'lucide-react'

function evaluate(source, x, y = 0) {
  const tokens = source.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[a-z]+|[()+\-*/^]/gi) || []
  if (tokens.join('').toLowerCase() !== source.replace(/\s+/g, '').toLowerCase()) throw new Error('Use explicit multiplication, such as 2*x.')
  let i = 0
  const peek = () => tokens[i]
  const take = () => tokens[i++]
  function primary() {
    const t = take()
    if (!t) throw new Error('Incomplete expression.')
    if (t === '+') return primary()
    if (t === '-') return -primary()
    if (t === '(') { const v = expression(); if (take() !== ')') throw new Error('Missing closing parenthesis.'); return v }
    if (/^(\d|\.)/.test(t)) return Number(t)
    if (t.toLowerCase() === 'x') return x
    if (t.toLowerCase() === 'y') return y
    if (t.toLowerCase() === 'pi') return Math.PI
    const fns = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log: Math.log10 }
    const fn = fns[t.toLowerCase()]
    if (fn) { if (take() !== '(') throw new Error('Function must be followed by parentheses.'); const v = expression(); if (take() !== ')') throw new Error('Missing function parenthesis.'); return fn(v) }
    throw new Error('Unsupported symbol: ' + t)
  }
  function power() { let v = primary(); if (peek() === '^') { take(); v = v ** power() } return v }
  function term() { let v = power(); while (peek() === '*' || peek() === '/') { const op = take(), r = power(); v = op === '*' ? v * r : v / r } return v }
  function expression() { let v = term(); while (peek() === '+' || peek() === '-') { const op = take(), r = term(); v = op === '+' ? v + r : v - r } return v }
  const result = expression()
  if (i !== tokens.length || !Number.isFinite(result)) throw new Error('Expression is undefined or non-finite.')
  return result
}

function parsePairs(text) {
  const rows = text.trim().split(/\n+/).map(line => line.trim().split(/[ ,;]+/).map(Number))
  if (rows.length < 2 || rows.some(row => row.length !== 2 || row.some(n => !Number.isFinite(n)))) throw new Error('Enter at least two valid x,y pairs, one per line.')
  if (new Set(rows.map(row => row[0])).size !== rows.length) throw new Error('Each x value must be unique.')
  return rows
}

export default function NumericalMethodsSuite() {
  const [matrix, setMatrix] = useState('10, -1, 2, 6\n-1, 11, -1, 25\n2, -1, 10, -11')
  const [tolerance, setTolerance] = useState('0.000001')
  const [limit, setLimit] = useState('500')
  const [matrixSolution, setMatrixSolution] = useState(null)
  const [points, setPoints] = useState('0,1\n1,3\n2,5\n3,7')
  const [target, setTarget] = useState('1.5')
  const [dataResult, setDataResult] = useState(null)
  const [fn, setFn] = useState('x^3')
  const [at, setAt] = useState('2')
  const [step, setStep] = useState('0.001')
  const [derivative, setDerivative] = useState(null)
  const [odeFn, setOdeFn] = useState('x + y')
  const [x0, setX0] = useState('0')
  const [y0, setY0] = useState('1')
  const [xEnd, setXEnd] = useState('1')
  const [odeSteps, setOdeSteps] = useState('10')
  const [odeTable, setOdeTable] = useState(null)
  const [error, setError] = useState('')

  function gaussSeidel() {
    setError(''); setMatrixSolution(null)
    try {
      const a = matrix.trim().split(/\n+/).map(line => line.split(/[ ,;]+/).map(Number))
      const n = a.length, tol = Number(tolerance), max = Number(limit)
      if (!n || a.some(row => row.length !== n + 1 || row.some(v => !Number.isFinite(v)))) throw new Error('Enter an n × (n+1) augmented matrix.')
      if (!Number.isFinite(tol) || tol <= 0 || !Number.isInteger(max) || max < 1 || max > 100000) throw new Error('Check the positive tolerance and iteration limit.')
      if (a.some((row, i) => Math.abs(row[i]) < 1e-12)) throw new Error('The diagonal must be nonzero. Reorder equations if appropriate.')
      const x = Array(n).fill(0); let converged = false, used = 0
      for (let k = 0; k < max; k++) {
        let change = 0
        for (let i = 0; i < n; i++) {
          let sum = a[i][n]
          for (let j = 0; j < n; j++) if (j !== i) sum -= a[i][j] * x[j]
          const next = sum / a[i][i]
          change = Math.max(change, Math.abs(next - x[i])); x[i] = next
        }
        used = k + 1
        if (change <= tol) { converged = true; break }
      }
      if (!converged) throw new Error('Did not converge. Check diagonal dominance, equation ordering and iteration limit.')
      setMatrixSolution({ x, used })
    } catch (e) { setError(e.message) }
  }

  function analyze() {
    setError(''); setDataResult(null)
    try {
      const rows = parsePairs(points), sorted = [...rows].sort((a, b) => a[0] - b[0]), x = Number(target)
      if (!Number.isFinite(x) || x < sorted[0][0] || x > sorted[sorted.length - 1][0]) throw new Error('Target x must be within the supplied data range.')
      const k = x === sorted[sorted.length - 1][0] ? sorted.length - 2 : sorted.findIndex((p, i) => i < sorted.length - 1 && x >= p[0] && x <= sorted[i + 1][0])
      const p = sorted[Math.max(0, Math.min(k, sorted.length - 2))], q = sorted[Math.max(0, Math.min(k, sorted.length - 2)) + 1]
      const interpolated = p[1] + (x - p[0]) * (q[1] - p[1]) / (q[0] - p[0])
      const n = rows.length, mx = rows.reduce((s, r) => s + r[0], 0) / n, my = rows.reduce((s, r) => s + r[1], 0) / n
      const slope = rows.reduce((s, r) => s + (r[0] - mx) * (r[1] - my), 0) / rows.reduce((s, r) => s + (r[0] - mx) ** 2, 0)
      const intercept = my - slope * mx, total = rows.reduce((s, r) => s + (r[1] - my) ** 2, 0), residual = rows.reduce((s, r) => s + (r[1] - (intercept + slope * r[0])) ** 2, 0)
      setDataResult({ interpolated, slope, intercept, r2: total === 0 ? 1 : 1 - residual / total })
    } catch (e) { setError(e.message) }
  }

  function differentiate() {
    setError(''); setDerivative(null)
    try {
      const x = Number(at), h = Number(step)
      if (!Number.isFinite(x) || !Number.isFinite(h) || h <= 0) throw new Error('Enter a finite x and positive step size.')
      const value = (evaluate(fn, x + h) - evaluate(fn, x - h)) / (2 * h)
      setDerivative(value)
    } catch (e) { setError(e.message) }
  }

  function euler() {
    setError(''); setOdeTable(null)
    try {
      let x = Number(x0), y = Number(y0), end = Number(xEnd), n = Number(odeSteps)
      if (![x, y, end, n].every(Number.isFinite) || x === end || !Number.isInteger(n) || n < 1 || n > 10000) throw new Error('Enter valid initial values, a different final x and 1–10,000 steps.')
      const h = (end - x) / n, rows = [{ x, y }]
      for (let i = 0; i < n; i++) { y += h * evaluate(odeFn, x, y); x += h; if (!Number.isFinite(y)) throw new Error('The Euler solution became non-finite.'); rows.push({ x, y }) }
      setOdeTable(rows)
    } catch (e) { setError(e.message) }
  }

  const field = 'field-input mt-1 w-full'
  const label = 'block text-xs text-slate-400'
  return <div className="mt-4 grid gap-4 xl:grid-cols-2">
    <article className="space-y-3 rounded-2xl border border-white/10 bg-[#101827] p-5">
      <div className="flex items-center gap-2"><Grid3X3 className="text-cyan-300"/><h2 className="font-semibold text-white">Gauss-Seidel iterative solver</h2></div>
      <p className="text-xs text-slate-400">Solve a linear system using successive substitution. Convergence is not guaranteed; diagonal dominance is a useful sufficient condition.</p>
      <textarea rows={4} value={matrix} onChange={e=>setMatrix(e.target.value)} className={field+' font-mono'}/>
      <div className="grid grid-cols-2 gap-3"><label className={label}>Tolerance<input value={tolerance} onChange={e=>setTolerance(e.target.value)} type="number" step="any" className={field}/></label><label className={label}>Maximum iterations<input value={limit} onChange={e=>setLimit(e.target.value)} type="number" className={field}/></label></div>
      <button onClick={gaussSeidel} className="rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950">Solve iteratively</button>
      {matrixSolution&&<div className="rounded-lg bg-cyan-400/5 p-3 text-sm text-cyan-200">Converged in {matrixSolution.used} iterations.{matrixSolution.x.map((v,i)=><p key={i}>x{i+1} = {v.toPrecision(10)}</p>)}</div>}
    </article>
    <article className="space-y-3 rounded-2xl border border-white/10 bg-[#101827] p-5">
      <div className="flex items-center gap-2"><Activity className="text-cyan-300"/><h2 className="font-semibold text-white">Interpolation and linear regression</h2></div>
      <p className="text-xs text-slate-400">Enter x,y data pairs, one per line. Interpolation is piecewise linear; regression fits a least-squares straight line.</p>
      <textarea rows={5} value={points} onChange={e=>setPoints(e.target.value)} className={field+' font-mono'}/>
      <label className={label}>Target x for interpolation<input type="number" value={target} onChange={e=>setTarget(e.target.value)} className={field}/></label>
      <button onClick={analyze} className="rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950">Analyze data</button>
      {dataResult&&<div className="rounded-lg bg-cyan-400/5 p-3 text-sm text-cyan-200"><p>Interpolated y = {dataResult.interpolated.toPrecision(10)}</p><p>Regression: y = {dataResult.slope.toPrecision(8)}x + {dataResult.intercept.toPrecision(8)}</p><p>R² = {dataResult.r2.toPrecision(8)}</p></div>}
    </article>
    <article className="space-y-3 rounded-2xl border border-white/10 bg-[#101827] p-5">
      <h2 className="font-semibold text-white">Numerical differentiation · central difference</h2>
      <p className="text-xs text-slate-400">Uses f′(x) ≈ [f(x+h) − f(x−h)]/(2h).</p>
      <label className={label}>Function f(x)<input value={fn} onChange={e=>setFn(e.target.value)} className={field}/></label>
      <div className="grid grid-cols-2 gap-3"><label className={label}>Evaluate at x<input type="number" value={at} onChange={e=>setAt(e.target.value)} className={field}/></label><label className={label}>Step size h<input type="number" value={step} onChange={e=>setStep(e.target.value)} className={field}/></label></div>
      <button onClick={differentiate} className="rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950">Differentiate</button>
      {derivative!==null&&<p className="rounded-lg bg-cyan-400/5 p-3 text-lg font-bold text-cyan-200">f′(x) ≈ {derivative.toPrecision(12)}</p>}
    </article>
    <article className="space-y-3 rounded-2xl border border-white/10 bg-[#101827] p-5">
      <h2 className="font-semibold text-white">First-order ODE · explicit Euler</h2>
      <p className="text-xs text-slate-400">Solve dy/dx = f(x,y) from an initial condition. The expression syntax supports x, y, arithmetic, powers and basic functions.</p>
      <label className={label}>dy/dx = f(x,y)<input value={odeFn} onChange={e=>setOdeFn(e.target.value)} className={field}/></label>
      <div className="grid grid-cols-2 gap-3">{[['Initial x',x0,setX0],['Initial y',y0,setY0],['Final x',xEnd,setXEnd],['Steps',odeSteps,setOdeSteps]].map(([name,value,set])=><label key={name} className={label}>{name}<input type="number" value={value} onChange={e=>set(e.target.value)} className={field}/></label>)}</div>
      <button onClick={euler} className="rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950">Solve with Euler</button>
      {odeTable&&<div className="max-h-48 overflow-auto rounded-lg bg-cyan-400/5 p-3 text-xs text-slate-200">{odeTable.map((r,i)=><p key={i}>Step {i}: x = {r.x.toFixed(6)}, y ≈ {r.y.toFixed(10)}</p>)}</div>}
    </article>
    {error&&<p className="xl:col-span-2 rounded-lg border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-300">{error}</p>}
  </div>
}
