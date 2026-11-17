// Authored core mathematics chapters. These are topic-specific teaching modules,
// not generic discipline filler. Expand this catalog with reviewed chapters before marking
// additional subjects complete.
const chapter = (title, explanation, formula, worked, practice, answer, applications, limits, sources) => {
  const sections = [
  { heading: '1. ' + title + ': concept and purpose', body: explanation, detail: ['Identify the mathematical objects and the question being asked.', 'Write down the given information and the required result.', 'State the domain and assumptions before using a formula.'] },
  { heading: '2. Definitions and notation', body: 'Use the notation consistently. Define each variable, its allowed values, and any units attached to an engineering quantity. A mathematical symbol has meaning only after its role is stated.', detail: ['Define independent and dependent variables.', 'Distinguish a parameter from a variable.', 'Keep exact values until the final rounding step.'] },
  { heading: '3. Governing principle', body: formula.theory, detail: formula.principles },
  { heading: '4. Formula development', body: formula.derivation, detail: formula.steps },
  { heading: '5. Worked example', body: worked.question, detail: worked.solution },
  { heading: '6. Interpretation and verification', body: 'Interpret the result in the context of the original question. Check the domain, sign, units, and whether the result is reasonable. A mathematically valid result may still be physically invalid if it violates the model assumptions.', detail: ['Substitute the result back into the original relation.', 'Check signs and limiting behavior.', 'For applied quantities, check units and physical feasibility.'] },
  { heading: '7. Engineering applications', body: applications, detail: ['Translate a practical situation into variables and equations.', 'Choose a model appropriate to the available data.', 'Explain the result to another person using units and context.'] },
  { heading: '8. Common errors and limitations', body: limits, detail: ['Do not use a method outside its stated conditions.', 'Do not skip algebraic steps when a sign or exponent can change.', 'Check whether an approximation is justified.'] },
  { heading: '9. Practice exercises', body: practice, detail: ['Solve without looking at the worked example first.', 'Show each algebraic step.', 'Check the result using a second method where possible.'] },
  { heading: '10. Answer key with reasoning', body: answer, detail: ['Compare your method, not only the final number.', 'If your result differs, locate the first incorrect transformation.', 'Write a correction note for recurring mistakes.'] },
  { heading: '11. Chapter reviewer', body: 'Review the definition, governing rule, assumptions, solution procedure, and verification method from this chapter. Re-derive the central formula from memory and solve one new problem with changed values.', detail: ['Explain the central idea in your own words.', 'State when the method is appropriate.', 'Solve one conceptual and one numerical problem.'] },
  { heading: '12. Further reading', body: 'Use the assigned course textbook and instructor notes for the complete sequence of proofs and graded exercises. References below are starting points; confirm the edition and section used by your class.', detail: sources }
];
  sections[8].body += ' Chapter review: explain the main principle, state its assumptions, and re-derive the central relation from memory.';
  sections[8].detail.push('Reviewer: state when the method applies and identify one limitation.');
  sections[9].body += ' Further reading: consult the references listed for this topic and the edition assigned by your instructor.';
  sections[9].detail.push(...sources);
  return sections.slice(0, 10);
};

const topics = {
  'Differential equations: order, degree, and classification': {
    explanation: 'A differential equation relates an unknown function to one or more of its derivatives. Its order is the highest derivative present. For polynomial expressions in derivatives, its degree is the power of the highest-order derivative after radicals and fractions involving derivatives have been removed where algebraically possible. Equations may be ordinary (ODE) or partial (PDE), linear or nonlinear, and homogeneous or nonhomogeneous.',
    formula: { theory: 'An nth-order ODE has the form F(x,y,y′,…,y⁽ⁿ⁾)=0. A linear ODE has y and its derivatives only to the first power and is not multiplied together; coefficients may depend on the independent variable.', principles: ['Order is determined by the highest derivative.', 'Degree is defined only when the equation is polynomial in derivatives.', 'Linearity is a structural property, not a statement about the graph.'], derivation: 'Rewrite the equation to identify the highest derivative and inspect how the dependent variable and its derivatives appear. If derivatives occur inside nonlinear functions such as sin(y′), the usual polynomial degree is not defined.', steps: ['Identify independent and dependent variables.', 'Find the highest derivative to determine order.', 'Rewrite as a polynomial in derivatives if possible.', 'Determine degree only if that polynomial form exists.', 'Test linearity by checking powers and products of y and its derivatives.'] },
    worked: { question: 'Classify y″ + 3xy′ + 2y = eˣ and (y′)² + y = x.', solution: ['First equation: highest derivative is y″, so order 2. It is linear because y, y′, y″ occur to first power and are not multiplied together. It is nonhomogeneous because the right side is eˣ.', 'Second equation: highest derivative is y′, so order 1. It is nonlinear because y′ is squared. Its degree is 2 because the highest derivative appears squared in polynomial form.'] },
    practice: 'Classify: (1) y‴−4y′+y=0; (2) y′+y²=x; (3) (y″)³+y′=0.',
    answer: '(1) Third order, first degree, linear, homogeneous. (2) First order, first degree, nonlinear. (3) Second order, third degree, nonlinear.',
    applications: 'Classification helps select a solution method and understand whether a model describes a single state variable, a coupled system, or a spatially varying field.',
    limits: 'Do not assign a degree when the equation is not polynomial in derivatives. Homogeneous has different meanings in linear ODEs and first-order differential forms; state which definition is being used.',
    sources: ['Boyce, DiPrima & Meade, Elementary Differential Equations and Boundary Value Problems.', 'Zill, A First Course in Differential Equations with Modeling Applications.']
  },
  'Separable differential equations': {
    explanation: 'A first-order differential equation is separable when it can be written as dy/dx=g(x)h(y). Dividing by h(y) and multiplying by dx separates the variables, allowing integration on each side.',
    formula: { theory: 'dy/dx=g(x)h(y) ⇒ dy/h(y)=g(x)dx; integrate both sides and apply an initial condition if supplied.', principles: ['Check for constant solutions lost when dividing by h(y).', 'Use absolute values in logarithmic antiderivatives.', 'An initial condition determines the integration constant.'], derivation: 'Treat the differential relation dy/dx=g(x)h(y) algebraically where h(y)≠0. Move all y terms with dy and all x terms with dx, then integrate both sides.', steps: ['Factor the equation into an x-only and y-only part.', 'Record equilibrium solutions h(y)=0.', 'Separate variables.', 'Integrate both sides.', 'Apply the initial condition and solve for the constant.'] },
    worked: { question: 'Solve dy/dx=2xy with y(0)=3.', solution: ['Separate: dy/y=2x dx.', 'Integrate: ln|y|=x²+C.', 'Exponentiate: y=Aeˣ², where A may be positive or negative.', 'Apply y(0)=3: A=3.', 'Solution: y=3eˣ².'] },
    practice: '1) Solve dy/dx=3x²/y. 2) Solve dy/dx=−2y with y(0)=5.',
    answer: '1) y dy=3x²dx; y²/2=x³+C, so y²=2x³+C₁. 2) dy/y=−2dx; ln|y|=−2x+C, so y=5e⁻²ˣ.',
    applications: 'Separable equations model ideal population growth/decay, simple mixing processes, cooling under suitable assumptions, and some motion laws.',
    limits: 'Dividing by a factor involving y can remove equilibrium solutions. Check those solutions separately and verify the final implicit or explicit solution by differentiation.',
    sources: ['Boyce, DiPrima & Meade, Elementary Differential Equations and Boundary Value Problems.', 'OpenStax, Differential Equations, first-order equations.']
  },
  'First-order linear equations and integrating factors': {
    explanation: 'A first-order linear ODE has standard form y′+P(x)y=Q(x). Multiplying by an integrating factor converts the left side into the derivative of a product, making the equation directly integrable.',
    formula: { theory: 'μ(x)=e^(∫P(x)dx). Then (μy)′=μQ and y=[∫μQ dx+C]/μ.', principles: ['Normalize the coefficient of y′ to one.', 'Compute the integrating factor from P(x).', 'Do not confuse the integrating factor with the final solution.'], derivation: 'Multiply y′+Py=Q by μ. Choose μ so μ′=Pμ. Then μy′+μPy=(μy)′, so integrate (μy)′=μQ.', steps: ['Divide by the coefficient of y′.', 'Identify P(x) and Q(x).', 'Compute μ=e^(∫P dx).', 'Multiply the entire equation by μ.', 'Integrate and solve for y.', 'Apply the initial condition.'] },
    worked: { question: 'Solve y′+2y=4 with y(0)=1.', solution: ['P=2, so μ=e^(∫2dx)=e²ˣ.', 'Multiply: e²ˣy′+2e²ˣy=4e²ˣ.', 'Left side is (e²ˣy)′.', 'Integrate: e²ˣy=2e²ˣ+C.', 'y=2+Ce⁻²ˣ. Use y(0)=1: C=−1.', 'Solution: y=2−e⁻²ˣ.'] },
    practice: '1) Solve y′+3y=6. 2) Solve y′−y=x.',
    answer: '1) μ=e³ˣ; (e³ˣy)′=6e³ˣ; y=2+Ce⁻³ˣ. 2) μ=e⁻ˣ; (e⁻ˣy)′=xe⁻ˣ; integrate by parts to obtain y=−x−1+Ceˣ.',
    applications: 'Linear first-order models describe charging/discharging approximations, mixing tanks with known flow, thermal response, and systems with proportional loss plus external input.',
    limits: 'The equation must be linear in y and y′. If the coefficient of y′ is not one, normalize first; check intervals where coefficients are discontinuous.',
    sources: ['Boyce, DiPrima & Meade, Elementary Differential Equations and Boundary Value Problems.', 'Zill, A First Course in Differential Equations with Modeling Applications.']
  },
  'Exact differential equations': {
    explanation: 'A first-order equation M(x,y)dx+N(x,y)dy=0 is exact if there is a potential function F(x,y) whose total differential is dF=Mdx+Ndy. Under suitable smoothness conditions on a simply connected region, exactness is tested by comparing partial derivatives.',
    formula: { theory: 'Exactness test: ∂M/∂y=∂N/∂x. If exact, solve Fₓ=M and Fᵧ=N; the implicit solution is F(x,y)=C.', principles: ['Treat the other variable as constant during partial integration.', 'Include an unknown function of the other variable.', 'Verify the result by differentiating F.'], derivation: 'If dF=Fₓdx+Fᵧdy, then M=Fₓ and N=Fᵧ. Equality of mixed partial derivatives gives Mᵧ=Nₓ when the derivatives are continuous.', steps: ['Identify M and N.', 'Compute Mᵧ and Nₓ.', 'If equal, integrate M with respect to x.', 'Add an unknown function of y.', 'Differentiate the candidate F with respect to y and match N.', 'Set F=C.'] },
    worked: { question: 'Solve (2xy+3)dx+(x²+4y)dy=0.', solution: ['M=2xy+3 and N=x²+4y.', 'Mᵧ=2x and Nₓ=2x, so the equation is exact.', 'Integrate M with respect to x: F=x²y+3x+g(y).', 'Differentiate with respect to y: Fᵧ=x²+g′(y).', 'Match N: x²+g′(y)=x²+4y, so g′=4y and g=2y².', 'Implicit solution: x²y+3x+2y²=C.'] },
    practice: 'Test and solve (3x²+2y)dx+(2x+4y)dy=0.',
    answer: 'Mᵧ=2 and Nₓ=2, so exact. Integrate M: F=x³+2xy+g(y). Match Fᵧ=2x+g′=2x+4y, so g=2y². Solution x³+2xy+2y²=C.',
    applications: 'Exact equations appear in conservative systems and potential-function formulations where a state relation can be represented by a scalar function.',
    limits: 'The partial-derivative test relies on regularity assumptions and a suitable domain. A non-exact equation may require an integrating factor or another method.',
    sources: ['Boyce, DiPrima & Meade, Elementary Differential Equations and Boundary Value Problems.']
  },
  'Second-order linear equations with constant coefficients': {
    explanation: 'A second-order homogeneous linear ODE with constant coefficients has form ay″+by′+cy=0. Assuming an exponential trial solution y=eʳˣ leads to a characteristic polynomial whose roots determine the solution form.',
    formula: { theory: 'Characteristic equation ar²+br+c=0. Distinct real roots r₁,r₂: y=C₁eʳ¹ˣ+C₂eʳ²ˣ. Repeated root r: y=(C₁+C₂x)eʳˣ. Complex roots α±iβ: y=eᵅˣ(C₁cosβx+C₂sinβx).', principles: ['The order is two, so two independent constants are expected.', 'Use the discriminant to classify roots.', 'Initial conditions determine the constants.'], derivation: 'Assume y=eʳˣ. Then y′=reʳˣ and y″=r²eʳˣ. Substitution gives eʳˣ(ar²+br+c)=0. Since eʳˣ is nonzero, solve the characteristic equation.', steps: ['Write the characteristic polynomial.', 'Find its roots.', 'Choose the corresponding solution form.', 'Apply initial conditions to determine C₁ and C₂.', 'Differentiate to verify the solution.'] },
    worked: { question: 'Solve y″−5y′+6y=0, y(0)=1, y′(0)=0.', solution: ['Characteristic equation r²−5r+6=0=(r−2)(r−3).', 'Roots 2 and 3 are distinct, so y=C₁e²ˣ+C₂e³ˣ.', 'At x=0: C₁+C₂=1.', 'y′=2C₁e²ˣ+3C₂e³ˣ; at zero: 2C₁+3C₂=0.', 'Solve: C₁=3 and C₂=−2.', 'Solution: y=3e²ˣ−2e³ˣ.'] },
    practice: 'Solve y″−4y′+4y=0 and y″+4y=0.',
    answer: '1) Repeated root r=2 gives y=(C₁+C₂x)e²ˣ. 2) Roots ±2i give y=C₁cos2x+C₂sin2x.',
    applications: 'Second-order equations model undamped or damped vibration, RLC circuits, structural response, and many linear dynamic systems.',
    limits: 'The characteristic-root method here assumes constant coefficients and a homogeneous equation. Nonhomogeneous forcing requires a particular solution in addition to the complementary solution.',
    sources: ['Boyce, DiPrima & Meade, Elementary Differential Equations and Boundary Value Problems.', 'Zill, A First Course in Differential Equations with Modeling Applications.']
  },
  'Applications: exponential growth and decay': {
    explanation: 'When the rate of change of a quantity is proportional to the quantity present, the model is dy/dt=ky. Positive k gives exponential growth; negative k gives exponential decay.',
    formula: { theory: 'dy/dt=ky ⇒ y(t)=y₀eᵏᵗ. For half-life t₁/₂, k=−ln(2)/t₁/₂.', principles: ['The proportionality constant k has units of inverse time.', 'The initial condition sets y₀.', 'The model assumes a constant proportional rate over the interval.'], derivation: 'Separate dy/y=kdt, integrate ln|y|=kt+C, exponentiate, and use y(0)=y₀ to determine the constant.', steps: ['Define the quantity and time unit.', 'Write the proportional-rate equation.', 'Solve by separation.', 'Use the initial condition.', 'Interpret the sign and magnitude of k.'] },
    worked: { question: 'A quantity starts at 80 units and decays with k=−0.2 per hour. Find the amount after 3 hours.', solution: ['Model: y=80e^(−0.2t).', 'At t=3: y=80e^(−0.6).', 'y≈80(0.5488)=43.90 units.', 'The model predicts about 43.9 units after 3 hours, assuming a constant decay rate.'] },
    practice: 'A culture has 200 cells and doubles every 5 hours. Find its model and predicted count after 10 hours.',
    answer: 'k=ln2/5 per hour. y=200e^((ln2/5)t). At 10 hours, y=200e^(2ln2)=800 cells.',
    applications: 'Exponential models are used for idealized population change, radioactive decay, depreciation, cooling approximations under specific conditions, and first-order system response.',
    limits: 'Real systems may have capacity limits, changing environmental conditions, multiple compartments, or time-varying rates. Check whether constant-k behavior is justified.',
    sources: ['Boyce, DiPrima & Meade, Elementary Differential Equations and Boundary Value Problems.']
  },

  'Limits and one-sided limits': {
    explanation: 'A limit describes the value a function approaches as its input approaches a specified point. The function need not be defined at that point, and its value there need not equal the limit. A two-sided limit exists only when the left-hand and right-hand limits agree.',
    formula: { theory: 'For a function f, lim(x→a) f(x)=L means f(x) can be made arbitrarily close to L by taking x sufficiently close to a (but not necessarily equal to a).', principles: ['Evaluate direct substitution first when continuity permits it.', 'For a two-sided limit, compare left-hand and right-hand behavior.', 'For rational functions, factor and simplify only while preserving the punctured domain.'], derivation: 'For polynomial and rational functions with nonzero denominator at a, continuity gives lim(x→a) f(x)=f(a). When substitution gives 0/0, factor or rationalize to expose the behavior near a.', steps: ['Substitute x=a.', 'If a finite value results and the function is continuous there, that value is the limit.', 'If an indeterminate form occurs, simplify algebraically or use a suitable limit law.', 'Check one-sided limits when the expression is piecewise or has a vertical asymptote.'] },
    worked: { question: 'Evaluate lim(x→3) (x²−9)/(x−3).', solution: ['Direct substitution gives 0/0, so factor the numerator.', 'x²−9=(x−3)(x+3).', 'For x≠3, the expression simplifies to x+3.', 'The limit is 3+3=6. The original function is undefined at x=3, but the limit exists.'] },
    practice: '1) Evaluate lim(x→2)(x²−4)/(x−2). 2) Find the left- and right-hand limits of f(x)=|x|/x as x→0. 3) Evaluate lim(x→0) sin(5x)/x.',
    answer: '1) Factor to x+2, giving 4. 2) Left limit = −1 and right limit = +1, so the two-sided limit does not exist. 3) Rewrite as 5[sin(5x)/(5x)]; the standard trigonometric limit gives 5.',
    applications: 'Limits support instantaneous rates of change, tangent slopes, velocity from average velocity, and the definition of continuity used in numerical and physical models.',
    limits: 'A common mistake is cancelling terms without factoring or assuming that f(a) must equal the limit. A graph can suggest behavior but does not replace algebraic reasoning near discontinuities.',
    sources: ['OpenStax, Calculus Volume 1, Limits. https://openstax.org/details/books/calculus-volume-1', 'Stewart, Calculus: Early Transcendentals, chapter on limits and derivatives.']
  },
  'Continuity of functions': {
    explanation: 'A function is continuous at x=a when f(a) exists, the limit as x approaches a exists, and that limit equals f(a). Continuity means there is no break, jump, or infinite behavior at the point under the mathematical model.',
    formula: { theory: 'Continuity at a requires all three: f(a) is defined; lim(x→a)f(x) exists; and lim(x→a)f(x)=f(a).', principles: ['Polynomials are continuous for all real x.', 'Rational functions are continuous wherever their denominator is nonzero.', 'Piecewise functions require matching one-sided limits and the defined point value.'], derivation: 'Apply the three-part definition separately. For a piecewise function, compute the left limit and right limit at the boundary, equate them if continuity is required, then compare the common limit with f(a).', steps: ['Check that f(a) is defined.', 'Compute the left-hand limit.', 'Compute the right-hand limit.', 'Confirm they are equal.', 'Compare their common value with f(a).'] },
    worked: { question: 'Find k so f(x)=kx+1 for x<2 and f(x)=x²−1 for x≥2 is continuous at x=2.', solution: ['The right-hand value is f(2)=2²−1=3.', 'The left-hand limit is 2k+1.', 'Continuity requires 2k+1=3.', 'Thus 2k=2 and k=1.'] },
    practice: '1) State the three conditions for continuity. 2) Find k for f(x)=kx+2 when x<1 and f(x)=3x when x≥1. 3) Identify where (x+1)/(x−4) is discontinuous.',
    answer: '1) Defined value, existing two-sided limit, and equality of limit and value. 2) k+2=3, so k=1. 3) x=4, where the denominator is zero.',
    applications: 'Continuity is important when a model represents smoothly varying displacement, temperature, pressure, or cost. Discontinuities can represent switching, impacts, thresholds, or changes in operating modes.',
    limits: 'Do not confuse a removable hole with a jump or vertical asymptote. A model may be piecewise continuous while still having physically meaningful switching behavior.',
    sources: ['OpenStax, Calculus Volume 1, Continuity. https://openstax.org/details/books/calculus-volume-1']
  },
  'The derivative and its geometric meaning': {
    explanation: 'The derivative is the instantaneous rate of change of a function with respect to its input. Geometrically it is the slope of the tangent line. For position as a function of time, the derivative is velocity; differentiating velocity gives acceleration.',
    formula: { theory: 'f′(x)=lim(h→0)[f(x+h)−f(x)]/h, when the limit exists. The tangent line at x=a is y−f(a)=f′(a)(x−a).', principles: ['A positive derivative indicates local increase.', 'A negative derivative indicates local decrease.', 'A zero derivative gives a horizontal tangent but does not by itself prove a maximum or minimum.'], derivation: 'Begin with the slope of a secant through (x,f(x)) and (x+h,f(x+h)). Let the second point approach the first by taking h→0. The limiting secant slope is the tangent slope and defines the derivative.', steps: ['Write the difference quotient.', 'Substitute f(x+h) and f(x).', 'Expand and simplify.', 'Cancel the common factor h only after factoring.', 'Take the limit as h approaches zero.'] },
    worked: { question: 'Use the definition to differentiate f(x)=x².', solution: ['f′(x)=lim(h→0)[(x+h)²−x²]/h.', 'Expand: (x²+2xh+h²−x²)/h.', 'Simplify: (2xh+h²)/h=2x+h.', 'Take h→0: f′(x)=2x.'] },
    practice: '1) Use the definition to differentiate f(x)=3x+4. 2) Find the slope of y=x² at x=3. 3) Find the tangent-line equation to y=x² at x=2.',
    answer: '1) The difference quotient is 3, so f′(x)=3. 2) f′(3)=6. 3) Point (2,4), slope 4: y−4=4(x−2), or y=4x−4.',
    applications: 'Derivatives model velocity, acceleration, marginal cost, flow gradients, sensitivity of outputs to design variables, and rates of temperature or concentration change.',
    limits: 'A derivative may fail to exist at a corner, cusp, discontinuity, or vertical tangent. A zero derivative is only a candidate condition for a stationary point.',
    sources: ['OpenStax, Calculus Volume 1, Definition of the Derivative. https://openstax.org/details/books/calculus-volume-1']
  },
  'Rules of differentiation': {
    explanation: 'Differentiation rules provide efficient ways to compute derivatives without repeatedly applying the limit definition. The core rules include the constant, power, constant-multiple, sum, product, quotient, and chain rules.',
    formula: { theory: 'Power: d(xⁿ)/dx=nxⁿ⁻¹. Product: (uv)′=u′v+uv′. Quotient: (u/v)′=(u′v−uv′)/v². Chain: d[f(g(x))]/dx=f′(g(x))g′(x).', principles: ['Differentiate each term of a sum separately.', 'Use the product rule for a product of variable functions.', 'Use the chain rule for a composition of functions.', 'Check the denominator is nonzero for quotient expressions.'], derivation: 'The sum and constant-multiple rules follow from the limit definition and limit laws. Product and quotient rules follow by algebraic rearrangement of difference quotients. The chain rule accounts for the rate at which an inner function changes.', steps: ['Identify the structure of the expression.', 'Choose the matching rule.', 'Differentiate inner and outer functions where needed.', 'Simplify only after applying the rule correctly.', 'Check by expanding or using an alternative method when practical.'] },
    worked: { question: 'Differentiate y=(3x²+1)⁵.', solution: ['Let u=3x²+1, so y=u⁵.', 'Outer derivative: 5u⁴.', 'Inner derivative: du/dx=6x.', 'Chain rule: dy/dx=5(3x²+1)⁴(6x)=30x(3x²+1)⁴.'] },
    practice: '1) Differentiate 7x⁵−4x²+9. 2) Differentiate (x²+1)(x³−2). 3) Differentiate (2x+1)⁴.',
    answer: '1) 35x⁴−8x. 2) Product rule gives 2x(x³−2)+3x²(x²+1)=5x⁴+3x²−4x. 3) Chain rule gives 8(2x+1)³.',
    applications: 'Differentiation rules are used to build motion equations, optimize dimensions and cost, estimate sensitivity, and solve engineering models involving products, ratios, and nested relationships.',
    limits: 'The most common error is omitting the derivative of the inner function in the chain rule or reversing terms in the quotient-rule numerator.',
    sources: ['OpenStax, Calculus Volume 1, Derivatives. https://openstax.org/details/books/calculus-volume-1']
  },
  'Implicit differentiation': {
    explanation: 'Implicit differentiation is used when x and y are related by an equation that is not solved explicitly for y. Differentiate both sides with respect to x and treat y as a function of x, so every derivative of a y-expression includes dy/dx.',
    formula: { theory: 'If F(x,y)=0 defines y locally as a differentiable function of x, then dy/dx=−Fₓ/Fᵧ when Fᵧ≠0.', principles: ['Differentiate both sides with respect to the same variable.', 'Apply the chain rule to every term containing y.', 'Collect dy/dx terms before solving.'], derivation: 'Differentiate F(x,y(x))=0 using the multivariable chain rule: Fₓ+Fᵧ(dy/dx)=0. Rearranging gives dy/dx=−Fₓ/Fᵧ when Fᵧ is nonzero.', steps: ['Differentiate each term with respect to x.', 'For yⁿ, write nyⁿ⁻¹(dy/dx).', 'Collect all dy/dx terms on one side.', 'Factor and isolate dy/dx.'] },
    worked: { question: 'Find dy/dx for x²+y²=25.', solution: ['Differentiate: 2x+2y(dy/dx)=0.', 'Move 2x: 2y(dy/dx)=−2x.', 'Divide by 2y: dy/dx=−x/y, for y≠0.'] },
    practice: '1) Differentiate x³+y³=8. 2) Find the slope at (3,4) on x²+y²=25. 3) Differentiate xy+y²=6.',
    answer: '1) 3x²+3y²y′=0, so y′=−x²/y². 2) y′=−3/4. 3) y+xy′+2yy′=0, so y′=−y/(x+2y).',
    applications: 'Implicit relationships occur in geometric constraints, linkage motion, thermodynamic state equations, and design curves where solving explicitly for one variable is inconvenient.',
    limits: 'Check points where the denominator in the derivative expression is zero. The curve may have a vertical tangent or fail to define y as a differentiable function of x there.',
    sources: ['OpenStax, Calculus Volume 1, Derivatives. https://openstax.org/details/books/calculus-volume-1']
  },
  'Related rates': {
    explanation: 'Related-rates problems connect quantities that change with time. First write an equation relating the quantities, then differentiate with respect to time and substitute the known instantaneous values.',
    formula: { theory: 'If G(x,y,...)=0 and each variable depends on time, differentiate using the chain rule: Gₓ dx/dt + Gᵧ dy/dt + … = 0.', principles: ['Differentiate with respect to time, not with respect to a spatial variable.', 'Use consistent units for rates.', 'Substitute instantaneous values after differentiating.'], derivation: 'A geometric or physical constraint remains true as the system changes. Differentiating that constraint with respect to time produces a relationship among the instantaneous rates.', steps: ['Draw and label the changing system.', 'Write the constraint equation.', 'Differentiate both sides with respect to time.', 'Substitute the instant-specific values.', 'Solve for the unknown rate and state its direction.'] },
    worked: { question: 'A circle’s radius increases at 2 cm/s. Find dA/dt when r=5 cm.', solution: ['Area: A=πr².', 'Differentiate with respect to time: dA/dt=2πr(dr/dt).', 'Substitute r=5 cm and dr/dt=2 cm/s.', 'dA/dt=2π(5)(2)=20π cm²/s ≈62.83 cm²/s.'] },
    practice: '1) A sphere radius grows at 0.1 cm/s. Find volume growth when r=3 cm. 2) A 10 m ladder slides down a wall; its foot moves away at 0.5 m/s. Find the downward speed when the foot is 6 m from the wall.',
    answer: '1) V=4πr³/3, so dV/dt=4πr²r′=4π(9)(0.1)=3.6π cm³/s. 2) x²+y²=100; 2xx′+2yy′=0. At x=6, y=8, y′=−(6/8)(0.5)=−0.375 m/s.',
    applications: 'Related rates model moving boundaries, filling tanks, changing fluid levels, expanding thermal components, and the motion of connected mechanical parts.',
    limits: 'Do not substitute numerical values before differentiating; doing so can turn changing variables into constants and destroy the rate relationship.',
    sources: ['OpenStax, Calculus Volume 1, Applications of Derivatives. https://openstax.org/details/books/calculus-volume-1']
  },
  'Applications of derivatives: optimization': {
    explanation: 'Optimization uses derivatives to locate candidate maximum or minimum values of a quantity subject to constraints. Engineering examples include minimizing material use, maximizing capacity, and balancing cost against performance.',
    formula: { theory: 'Interior extrema of a differentiable function occur at critical numbers where f′(x)=0 or f′(x) does not exist. The second derivative test can classify a stationary point when f′(c)=0 and f″(c)≠0.', principles: ['Define the objective function.', 'Translate constraints into one independent variable where possible.', 'Check endpoints as well as interior critical points.'], derivation: 'At a smooth interior local extremum, the tangent is horizontal, so f′(c)=0. This condition gives candidates, not a guarantee of a global optimum. Compare all candidates and feasible endpoints.', steps: ['Draw the geometry or system.', 'Define variables and constraints.', 'Write the objective function.', 'Differentiate and solve f′(x)=0.', 'Test critical points and endpoints.', 'Interpret the optimum and verify feasibility.'] },
    worked: { question: 'A rectangle has perimeter 40 m. Find the dimensions giving maximum area.', solution: ['Let sides be x and y. Constraint: 2x+2y=40, so y=20−x.', 'Area A=x(20−x)=20x−x².', 'Derivative A′=20−2x. Set to zero: x=10 m.', 'Then y=10 m. A″=−2<0, so this is a maximum.', 'Maximum area =100 m².'] },
    practice: '1) A 24 m fence forms a rectangle. Find maximum area. 2) For f(x)=x³−3x, find critical points and classify them.',
    answer: '1) A square 6 m by 6 m gives maximum area 36 m². 2) f′=3x²−3=0 gives x=±1. f″=6x: x=−1 is local maximum; x=1 is local minimum.',
    applications: 'Optimization is used in structural sizing, material takeoff, transportation planning, process conditions, energy use, and economic design trade-offs.',
    limits: 'A local optimum is not automatically global. Real designs also include discrete choices, safety factors, codes, uncertainty, durability, and constructability.',
    sources: ['OpenStax, Calculus Volume 1, Applications of Derivatives. https://openstax.org/details/books/calculus-volume-1']
  },
  'Curve sketching and engineering interpretation': {
    explanation: 'Curve analysis uses first and second derivatives to describe where a function increases, decreases, bends upward or downward, and has local extrema or inflection points.',
    formula: { theory: 'f′>0 indicates increase; f′<0 indicates decrease. f″>0 indicates concave up; f″<0 indicates concave down. An inflection point requires a change in concavity.', principles: ['Critical numbers partition the domain into intervals.', 'A sign chart determines increasing/decreasing behavior.', 'A zero of f″ is only a possible inflection point.'], derivation: 'The first derivative gives tangent slope and therefore local monotonic behavior. The second derivative gives the rate of change of slope and describes concavity. Sign changes, not zeros alone, determine transitions.', steps: ['Find the domain and intercepts.', 'Compute f′ and locate critical numbers.', 'Build a first-derivative sign chart.', 'Compute f″ and test concavity intervals.', 'Check possible inflection points for a concavity change.', 'Combine the results into a labeled sketch.'] },
    worked: { question: 'Analyze f(x)=x³−3x².', solution: ['f′=3x²−6x=3x(x−2); critical numbers are 0 and 2.', 'Sign of f′: positive for x<0, negative for 0<x<2, positive for x>2.', 'Local maximum at x=0: f(0)=0. Local minimum at x=2: f(2)=−4.', 'f″=6x−6; concavity changes at x=1.', 'At x=1, f(1)=−2, so the inflection point is (1,−2).'] },
    practice: 'For f(x)=x³−6x²+9x, find critical numbers, increasing/decreasing intervals, and possible inflection point.',
    answer: 'f′=3(x−1)(x−3): increasing on (−∞,1), decreasing on (1,3), increasing on (3,∞). f″=6x−12 changes sign at x=2; inflection point is (2,2).',
    applications: 'Curve analysis helps interpret load-deflection curves, cost functions, response curves, and performance graphs before numerical design choices are made.',
    limits: 'A plotted curve can hide local behavior or scale effects. Always support a sketch with derivative signs and domain restrictions.',
    sources: ['OpenStax, Calculus Volume 1, Applications of Derivatives. https://openstax.org/details/books/calculus-volume-1']
  },
  'Introduction to antiderivatives': {
    explanation: 'An antiderivative reverses differentiation. If F′(x)=f(x), then F is an antiderivative of f. The family of all antiderivatives differs by an arbitrary constant because the derivative of a constant is zero.',
    formula: { theory: 'If F′(x)=f(x), then ∫f(x)dx=F(x)+C. Power rule: ∫xⁿdx=xⁿ⁺¹/(n+1)+C for n≠−1.', principles: ['Differentiate a proposed antiderivative to verify it.', 'Include the constant of integration for indefinite integrals.', 'The power rule excludes exponent −1, which gives ln|x|+C.'], derivation: 'Choose F so that differentiating F reproduces f. For a power xⁿ, increase the exponent by one and divide by the new exponent; differentiation verifies the result.', steps: ['Identify the integrand and its structure.', 'Apply a matching integration rule.', 'Add +C for an indefinite integral.', 'Differentiate the answer to check it.'] },
    worked: { question: 'Evaluate ∫(6x²−4x+3)dx.', solution: ['Integrate term by term.', '∫6x²dx=2x³.', '∫−4xdx=−2x².', '∫3dx=3x.', 'Answer: 2x³−2x²+3x+C. Differentiation returns 6x²−4x+3.'] },
    practice: '1) Integrate 5x⁴−2x+7. 2) Integrate 1/x. 3) Find F if F′(x)=4x³ and F(0)=2.',
    answer: '1) x⁵−x²+7x+C. 2) ln|x|+C. 3) F=x⁴+C and F(0)=2 gives C=2, so F=x⁴+2.',
    applications: 'Antiderivatives recover position from velocity, accumulated quantity from a rate, and potential functions from gradients in suitable models.',
    limits: 'Forgetting +C loses the family of solutions. Definite integrals and initial conditions are needed to determine a particular accumulated quantity or constant.',
    sources: ['OpenStax, Calculus Volume 1, Integration. https://openstax.org/details/books/calculus-volume-1']
  }
};

export function getAuthoredCoreLesson(fieldName, subjectName, topicName, index) {
  const data = (subjectName === 'Calculus 1' || subjectName === 'Differential Equations') ? topics[topicName] : null;
  if (!data) return null;
  const sections = chapter(topicName, data.explanation, data.formula, data.worked, data.practice, data.answer, data.applications, data.limits, data.sources);
  return sections[index] ? { ...sections[index], sources: data.sources } : null;
}
