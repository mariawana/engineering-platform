/** Shared lightweight MathML formatter. Token fractions, powers, and subscripts; not a full LaTeX engine. */
export default function EngineeringMath({ value, className = '' }) {
  const tokens = String(value ?? '').split(/(\\s+)/)
  return <span className={className}>{tokens.map((token, index) => {
    if (!token || /^\\s+$/.test(token)) return <span key={index}>{token}</span>
    const fraction = token.match(/^([^/]+)\\/([^/]+)$/)
    if (fraction) return <math key={index} className="eh-shared-math"><mfrac><mrow><mtext>{fraction[1]}</mtext></mrow><mrow><mtext>{fraction[2]}</mtext></mrow></mfrac></math>
    const power = token.match(/^(.+?)\\^(.+)$/)
    if (power) return <math key={index} className="eh-shared-math"><msup><mrow><mtext>{power[1]}</mtext></mrow><mrow><mtext>{power[2]}</mtext></mrow></msup></math>
    const sub = token.match(/^(.+?)_(.+)$/)
    if (sub) return <math key={index} className="eh-shared-math"><msub><mrow><mtext>{sub[1]}</mtext></mrow><mrow><mtext>{sub[2]}</mtext></mrow></msub></math>
    return <span key={index}>{token}</span>
  })}</span>
}
