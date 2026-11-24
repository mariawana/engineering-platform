const GREEK = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
  theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ',
  sigma: 'σ', tau: 'τ', phi: 'φ', omega: 'ω',
  Delta: 'Δ', Sigma: 'Σ', Omega: 'Ω', Phi: 'Φ'
}

function symbols(source) {
  return source.replace(/\\(alpha|beta|gamma|delta|epsilon|theta|lambda|mu|pi|rho|sigma|tau|phi|omega|Delta|Sigma|Omega|Phi)\\b/g, (_, name) => GREEK[name])
}

function atom(source, key) {
  return <mrow key={key}><mtext>{symbols(source)}</mtext></mrow>
}

function renderToken(token, key) {
  const fraction = token.match(/^(.+?)\\/(.+)$/)
  if (fraction) {
    return <math key={key} className="eh-shared-math" aria-label={token.replace('/', ' divided by ')}>
      <mfrac>{atom(fraction[1], 'numerator')}{atom(fraction[2], 'denominator')}</mfrac>
    </math>
  }

  const match = token.match(/^([^_^]+)(?:_([^_^]+))?(?:\\^(.+))?$/)
  if (match && (match[2] || match[3])) {
    const base = atom(match[1], 'base')
    const sub = match[2] ? atom(match[2], 'sub') : null
    const sup = match[3] ? atom(match[3], 'sup') : null
    const node = sub && sup
      ? <msubsup>{base}{sub}{sup}</msubsup>
      : sub
        ? <msub>{base}{sub}</msub>
        : <msup>{base}{sup}</msup>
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
