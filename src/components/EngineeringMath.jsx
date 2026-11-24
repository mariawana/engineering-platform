const GREEK = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
  theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ',
  sigma: 'σ', tau: 'τ', phi: 'φ', omega: 'ω',
  Delta: 'Δ', Sigma: 'Σ', Omega: 'Ω', Phi: 'Φ'
}

function symbols(source) {
  return source.replaceAll('\\\\alpha', 'α').replaceAll('\\\\beta', 'β')
    .replaceAll('\\\\gamma', 'γ').replaceAll('\\\\delta', 'δ')
    .replaceAll('\\\\theta', 'θ').replaceAll('\\\\lambda', 'λ')
    .replaceAll('\\\\mu', 'μ').replaceAll('\\\\pi', 'π')
    .replaceAll('\\\\rho', 'ρ').replaceAll('\\\\sigma', 'σ')
    .replaceAll('\\\\phi', 'φ').replaceAll('\\\\omega', 'ω')
    .replaceAll('\\\\Delta', 'Δ').replaceAll('\\\\Sigma', 'Σ')
    .replaceAll('\\\\Omega', 'Ω').replaceAll('\\\\Phi', 'Φ')
}

function atom(source, key) {
  return <mrow key={key}><mtext>{symbols(source)}</mtext></mrow>
}

function renderToken(token, key) {
  const slash = token.indexOf('/')
  if (slash > 0 && slash < token.length - 1) {
    const numerator = token.slice(0, slash)
    const denominator = token.slice(slash + 1)
    return <math key={key} className="eh-shared-math" aria-label={token.replace('/', ' divided by ')}>
      <mfrac>{atom(numerator, 'numerator')}{atom(denominator, 'denominator')}</mfrac>
    </math>
  }

  const caret = token.indexOf('^')
  const underscore = token.indexOf('_')
  const marker = Math.min(caret < 0 ? Infinity : caret, underscore < 0 ? Infinity : underscore)
  if (marker > 0 && Number.isFinite(marker)) {
    const base = token.slice(0, marker)
    const rest = token.slice(marker)
    const subAt = rest.indexOf('_')
    const supAt = rest.indexOf('^')
    const sub = subAt >= 0 ? rest.slice(subAt + 1, supAt > subAt ? supAt : undefined) : ''
    const sup = supAt >= 0 ? rest.slice(supAt + 1, subAt > supAt ? subAt : undefined) : ''
    const baseNode = atom(base, 'base')
    const node = sub && sup
      ? <msubsup>{baseNode}{atom(sub, 'sub')}{atom(sup, 'sup')}</msubsup>
      : sub
        ? <msub>{baseNode}{atom(sub, 'sub')}</msub>
        : <msup>{baseNode}{atom(sup, 'sup')}</msup>
    return <math key={key} className="eh-shared-math">{node}</math>
  }
  return <span key={key}>{symbols(token)}</span>
}

/** Lightweight safe MathML renderer for common engineering notation; not a full LaTeX parser. */
export default function EngineeringMath({ value, className = '', display = false }) {
  const tokens = String(value ?? '').split(/(\\s+)/)
  const content = tokens.map((token, index) => (
    !token || /^\\s+$/.test(token)
      ? <span key={index}>{token}</span>
      : renderToken(token, index)
  ))
  return display
    ? <div className={`eh-engineering-math-block ${className}`}>{content}</div>
    : <span className={`eh-engineering-math ${className}`}>{content}</span>
}
