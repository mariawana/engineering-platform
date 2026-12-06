const GREEK = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
  theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ',
  sigma: 'σ', tau: 'τ', phi: 'φ', omega: 'ω',
  Delta: 'Δ', Sigma: 'Σ', Omega: 'Ω', Phi: 'Φ'
}
const slash = String.fromCharCode(92)

function symbols(source) {
  return source.replace(new RegExp(slash + slash + '(alpha|beta|gamma|delta|epsilon|theta|lambda|mu|pi|rho|sigma|tau|phi|omega|Delta|Sigma|Omega|Phi)\\b', 'g'), (_, name) => GREEK[name])
}

function atom(source, key) {
  return <mrow key={key}><mtext>{symbols(source)}</mtext></mrow>
}

function renderToken(token, key) {
  const latexFraction = token.match(/^\\frac\\{([^{}]+)\\}\\{([^{}]+)\\}$/)
  if (latexFraction) {
    return <math key={key} className="eh-shared-math" aria-label={latexFraction[1] + ' divided by ' + latexFraction[2]}>
      <mfrac>{atom(latexFraction[1], 'numerator')}{atom(latexFraction[2], 'denominator')}</mfrac>
    </math>
  }

  const root = token.match(/^(?:sqrt|√)\\((.+)\\)$/)
  if (root) {
    return <math key={key} className="eh-shared-math" aria-label={'square root of ' + root[1]}>
      <msqrt>{atom(root[1], 'radicand')}</msqrt>
    </math>
  }

  const slashAt = token.indexOf('/')
  if (slashAt > 0 && slashAt < token.length - 1) {
    const numerator = token.slice(0, slashAt)
    const denominator = token.slice(slashAt + 1)
    return <math key={key} className="eh-shared-math" aria-label={numerator + ' divided by ' + denominator}>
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

/**
 * Safe, lightweight MathML renderer for common engineering notation.
 * Supports simple and LaTeX fractions, roots, powers, subscripts and Greek letters.
 * It is not a full LaTeX typesetter; complex nested expressions should be supplied as structured MathML.
 */
export default function EngineeringMath({ value, className = '', display = false }) {
  const source = String(value ?? '').trim()
  // Semicolons and explicit newlines separate complete equations in display mode.
  const lines = source.split(/(?:\s*;\s*|\n)+/).map(line => line.trim()).filter(Boolean)
  const renderLine = (line, lineIndex) => {
    // Join spaced simple ratios (for example, A / B) before token rendering.
    const words = line.split(/\\s+/).filter(Boolean)
    const tokens = []
    for (let i = 0; i < words.length; i += 1) {
      if (words[i + 1] === '/' && words[i + 2]) {
        tokens.push(words[i] + '/' + words[i + 2])
        i += 2
      } else {
        tokens.push(words[i])
      }
    }
    return <span className="eh-engineering-equation" key={lineIndex}>
      {tokens.map((token, index) => (
        <span key={index}>
          {index > 0 ? ' ' : ''}
          {renderToken(token, index)}
        </span>
      ))}
    </span>
  }
  return display
    ? <div className={`eh-engineering-math-block ${className}`}>
        {lines.map(renderLine)}
      </div>
    : <span className={`eh-engineering-math ${className}`}>
        {lines.map((line, index) => <span key={index}>{index > 0 ? '; ' : ''}{renderLine(line, index)}</span>)}
      </span>
}
