// Engineering Mathematics 1 — authored textbook, Parts I and II.
// Each entry is a complete chapter section with topic-specific instruction.
// This is an educational text; instructors may sequence topics differently.

const makeSection = (heading, body, detail, sources = []) => ({ heading, body, detail, sources });

const books = {
  "Part I — Algebraic Foundations": {
    chapters: [
      "Algebraic manipulation and equations",
      "Functions, graphs, and transformations",
      "Trigonometric functions and identities",
      "Exponential and logarithmic functions"
    ]
  },
  "Part II — Mathematical Tools for Engineering": {
    chapters: [
      "Analytic geometry",
      "Vectors and components",
      "Systems of linear equations",
      "Matrices and determinants"
    ]
  }
};

const chapters = {
  "Algebraic manipulation and equations": [
    makeSection("Chapter 1.1 — Algebra as a language for engineering",
      "Algebra represents quantities with symbols so that relationships can be analyzed before numerical values are known. In engineering, symbols may represent length, force, voltage, flow rate, temperature, cost, or an unknown design quantity. An expression such as 3x + 12 is a mathematical object; an equation such as 3x + 12 = 42 states that two quantities are equal and can be used to determine an unknown. The first discipline of algebra is to preserve equality: every operation performed on one side of an equation must also be performed on the other side.",
      ["A variable is a symbol whose value may change or is not yet known. A constant has a fixed value within the problem. A coefficient multiplies a variable; in 7x, the coefficient is 7.", "A term is a signed part of an expression separated by addition or subtraction. In 4x² − 3x + 8, the terms are 4x², −3x, and 8.", "An expression has no equality or inequality symbol. An equation contains an equals sign. An identity is true for every value in its stated domain, while a conditional equation is true only for particular values.", "Engineering quantities must carry units. If x is a length in metres, then 3x has units of metres only if 3 is dimensionless; adding 3 m to 3 s would be physically meaningless.", "Before solving, translate the written problem into a defined variable, a mathematical relationship, and a clear target."],
      ["Learning target: distinguish expressions, equations, identities, variables, coefficients, and constants.", "Check: In 5A + 2, identify the variable, coefficient, and constant. Answer: A, 5, and 2.", "Dimensional check: terms added in one equation must represent compatible dimensions and units."],
      ["Blair, Sullivan & Sullivan, College Algebra, Pearson.", "OpenStax, College Algebra, chapters on algebraic expressions and equations."]),
    makeSection("Chapter 1.2 — Real numbers, intervals, and order",
      "The real number system includes rational and irrational numbers and provides the ordinary number line used in most introductory engineering calculations. Rational numbers can be written as a ratio of integers; terminating and repeating decimals are rational. Irrational numbers, such as √2 and π, cannot be represented exactly as a ratio of integers. Engineering calculations often use decimal approximations, but intermediate rounding should be delayed to avoid accumulating error.",
      ["The order relation a < b means a is located to the left of b on the number line. If a < b, adding the same number c preserves the order: a + c < b + c.", "Multiplying an inequality by a positive number preserves its direction. Multiplying by a negative number reverses its direction; for example, −2x < 6 becomes x > −3 after division by −2.", "Interval notation: [a,b] includes both endpoints; (a,b) excludes both; [a,b) includes a but excludes b. Infinite endpoints always use parentheses.", "Absolute value |x| is distance from zero. Thus |x − 4| < 2 means x is within 2 units of 4, giving 2 < x < 6.", "A physical domain may impose additional restrictions: time, mass, length, and number of items are normally nonnegative; a count is often an integer."],
      ["Solve −3x + 5 ≤ 14. Subtract 5: −3x ≤ 9. Divide by −3 and reverse the inequality: x ≥ −3.", "Write the solution of −2 < x ≤ 5 in interval notation: (−2,5].", "For an engineering tolerance of 20.0 ± 0.2 mm, the acceptable interval is [19.8,20.2] mm if both tolerance endpoints are included."],
      ["OpenStax, College Algebra, real numbers and inequalities."]),
    makeSection("Chapter 1.3 — Laws of exponents and scientific notation",
      "Exponent rules shorten repeated multiplication and are essential when working with very large and very small engineering quantities. For a nonzero base a and integer exponents, aᵐaⁿ = aᵐ⁺ⁿ, aᵐ/aⁿ = aᵐ⁻ⁿ, and (aᵐ)ⁿ = aᵐⁿ. These rules follow from counting repeated factors; they are not arbitrary shortcuts. Restrictions matter: division by zero is undefined, and real-valued fractional powers may require nonnegative bases depending on the denominator of the exponent.",
      ["Zero exponent: a⁰ = 1 for a ≠ 0. Negative exponent: a⁻ⁿ = 1/aⁿ for a ≠ 0.", "Product of powers with the same base: aᵐaⁿ = aᵐ⁺ⁿ. Quotient: aᵐ/aⁿ = aᵐ⁻ⁿ.", "Power of a product: (ab)ⁿ = aⁿbⁿ. Power of a quotient: (a/b)ⁿ = aⁿ/bⁿ when b ≠ 0.", "Scientific notation writes a number as c × 10ⁿ, where 1 ≤ |c| < 10. It is useful for micrometres, nanoseconds, large loads, and astronomical or microscopic scales.", "Unit prefixes are powers of ten: kilo = 10³, mega = 10⁶, milli = 10⁻³, micro = 10⁻⁶, and nano = 10⁻⁹. Always distinguish the numerical prefix from the physical unit."],
      ["Simplify (2x³)(5x⁴) = 10x⁷: multiply coefficients and add exponents.", "Simplify (12a⁵b²)/(3a²b) = 4a³b, assuming a and b are nonzero.", "Convert 0.0000047 m to scientific notation: 4.7 × 10⁻⁶ m, or 4.7 μm.", "A 3.2 MW load equals 3.2 × 10⁶ W. Preserve the prefix until the final unit conversion."],
      ["OpenStax, College Algebra, integer exponents and scientific notation."]),
    makeSection("Chapter 1.4 — Polynomials, products, and factoring",
      "A polynomial is a finite sum of terms whose variable exponents are nonnegative integers. Polynomial algebra is used to rearrange equations, simplify models, and identify roots. Factoring reverses multiplication: it expresses a polynomial as a product of simpler factors. The zero-product property states that if AB = 0, then A = 0 or B = 0; this is the key step in solving many polynomial equations.",
      ["Like terms have identical variable parts and exponents; 3x² and −5x² combine to −2x², but x² and x cannot be combined.", "Distributive property: a(b + c) = ab + ac. Factoring out a common factor reverses this operation.", "Difference of squares: a² − b² = (a − b)(a + b). Perfect-square trinomials: a² ± 2ab + b² = (a ± b)².", "For ax² + bx + c, look for factors whose product is ac and whose sum is b, or use the quadratic formula when factoring is not convenient.", "A root is a value that makes the polynomial equal to zero. A root may be repeated; multiplicity affects the graph where the curve meets or crosses the axis."],
      ["Factor 6x² + 11x + 3. Find factors of 18 that sum to 11: 9 and 2. Rewrite 6x² + 9x + 2x + 3 = 3x(2x+3) + 1(2x+3) = (3x+1)(2x+3).", "Solve x² − 9 = 0: (x−3)(x+3)=0, so x=3 or x=−3.", "Expand (2x−5)(x+4): 2x²+8x−5x−20 = 2x²+3x−20. Check by multiplying each term."],
      ["OpenStax, College Algebra, polynomial and rational expressions."]),
    makeSection("Chapter 1.5 — Rational expressions and equations",
      "A rational expression is a quotient of polynomials. Its domain excludes values that make the original denominator zero, even if a common factor later cancels. Simplification changes the displayed form but does not restore an excluded input to the original domain. Rational equations are solved by multiplying by a common denominator, then checking every candidate in the original equation to reject extraneous solutions.",
      ["Factor numerators and denominators before cancelling common factors. Only factors—not individual terms—may be cancelled.", "For (x²−9)/(x²−3x), factor to [(x−3)(x+3)]/[x(x−3)] = (x+3)/x, but the original restrictions remain x ≠ 0 and x ≠ 3.", "To add rational expressions, use a common denominator. For a/b + c/d, the common-denominator form is (ad+bc)/bd when b and d are nonzero.", "For a rational equation, list excluded denominator values first, clear denominators, solve, and substitute candidates into the original equation.", "In engineering, rational models may describe ratios, gains, efficiencies, and response functions; singularities can indicate a model limit rather than a physically achievable infinite quantity."],
      ["Simplify (x²−4)/(x²+x−2). Factor: (x−2)(x+2)/[(x+2)(x−1)] = (x−2)/(x−1), with x ≠ −2 and x ≠ 1 retained from the original expression.", "Solve 1/x + 1/2 = 1 for x ≠ 0. Multiply by 2x: 2 + x = 2x, so x=2. Substitution confirms the solution.", "Check: why is x=−2 still excluded after cancellation? Because the original denominator was zero there."],
      ["OpenStax, College Algebra, rational expressions and equations."]),
    makeSection("Chapter 1.6 — Linear equations and literal formulas",
      "A linear equation in one unknown can be written ax+b=c, where a ≠ 0. Solving isolates the unknown while preserving equality. Literal equations contain several symbols and are rearranged to solve for a selected variable. This skill is central in engineering because formulas are routinely rearranged to determine a missing quantity, such as velocity from distance and time or resistance from voltage and current.",
      ["Use inverse operations in reverse order: undo addition or subtraction first, then multiplication or division.", "For ax+b=c, subtract b to obtain ax=c−b, then divide by a: x=(c−b)/a.", "When rearranging a formula, treat the target symbol as the unknown and all other symbols as known constants, while respecting restrictions such as nonzero denominators.", "For v=d/t, multiply both sides by t to obtain vt=d, then divide by v (if v ≠ 0) to obtain t=d/v.", "Check a rearranged formula by substituting sample values into both the original and rearranged forms."],
      ["Solve 4(2x−3)=20. Divide by 4: 2x−3=5. Add 3: 2x=8. Divide by 2: x=4. Check: 4(8−3)=20.", "Rearrange V=IR for R: divide by I, assuming I ≠ 0, to obtain R=V/I.", "A vehicle travels 150 km at a constant average speed of 60 km/h. t=d/v=150/60=2.5 h. This is an average-speed model, not a statement about instantaneous speed."],
      ["OpenStax, College Algebra, linear equations and formulas."]),
    makeSection("Chapter 1.7 — Quadratic equations and the discriminant",
      "A quadratic equation has the standard form ax²+bx+c=0 with a ≠ 0. Its solutions are the x-intercepts of the corresponding parabola when real roots exist. Quadratics arise in ideal projectile motion, geometric constraints, and optimization. The discriminant Δ=b²−4ac predicts the type of roots before the quadratic formula is evaluated.",
      ["Factoring is efficient when the polynomial has simple factors. Completing the square rewrites the quadratic as a perfect square plus a constant.", "Quadratic formula: x=[−b ± √(b²−4ac)]/(2a). The denominator is 2a and the ± produces up to two roots.", "If Δ>0, there are two distinct real roots; if Δ=0, one repeated real root; if Δ<0, two complex conjugate roots and no real x-intercepts.", "The vertex x-coordinate is −b/(2a). If a>0 the parabola opens upward and the vertex is a minimum; if a<0 it opens downward and the vertex is a maximum.", "Check whether both mathematical roots are physically admissible. A negative time or negative length may need to be rejected by the model's domain."],
      ["Solve 2x²−5x−3=0. Here a=2,b=−5,c=−3. Δ=25+24=49. x=[5±7]/4, so x=3 or x=−0.5.", "For h(t)=−4.9t²+19.6t, solve h(t)=0: −4.9t(t−4)=0, so t=0 or t=4 s. The initial time is launch; the positive root is the return time under the idealized model.", "For x²−4x+4=0, Δ=0 and x=2 is a repeated root."],
      ["OpenStax, College Algebra, quadratic equations and functions."]),
    makeSection("Chapter 1.8 — Systems of equations and inequalities",
      "A system is a set of equations that must be satisfied simultaneously. In two variables, each linear equation represents a line; a solution is an intersection point. Systems model engineering situations where multiple constraints act together, such as balancing quantities, determining mixture proportions, or finding operating points. A system may have one solution, no solution, or infinitely many solutions.",
      ["Substitution solves one equation for a variable and inserts that expression into another equation.", "Elimination adds or subtracts appropriately scaled equations to remove one variable.", "A consistent independent system has one solution. An inconsistent system has no solution. A dependent system has infinitely many solutions.", "For inequalities, the solution is a region satisfying every constraint. Boundary inclusion depends on whether the inequality is ≤ or <.", "Always interpret the result in context: a negative production quantity or a mixture fraction outside 0 to 1 may be mathematically obtained but physically invalid."],
      ["Solve x+y=10 and 2x−y=5. Add the equations: 3x=15, so x=5. Then y=5. Check both original equations.", "A shop makes two products. Let x and y be quantities. If x+y≤40 and 2x+y≤60, these inequalities define capacity constraints; feasible production lies in their intersection with x≥0,y≥0.", "If 2x+2y=8 and x+y=4, the equations describe the same line and have infinitely many solutions."],
      ["OpenStax, College Algebra, systems of linear equations and inequalities."])
  ],
  "Functions, graphs, and transformations": [
    makeSection("Chapter 2.1 — Relations and functions",
      "A relation is a set of ordered pairs. A function is a relation in which each allowed input is assigned exactly one output. Engineering models are often functions: displacement depends on time, pressure depends on depth, and cost depends on production quantity. Function notation y=f(x) names the output produced by the input x. A function model must state its domain and units, not merely its equation.",
      ["Domain: all allowed inputs. Range: all outputs produced by those inputs.", "Use the vertical-line test on a graph: if a vertical line crosses the graph more than once, the graph is not a function of x.", "A function can be represented by an equation, table, graph, verbal rule, or algorithm.", "The practical domain may be narrower than the mathematical domain because of physical constraints, equipment limits, or the range of experimental data.", "Independent and dependent variables must be identified explicitly; correlation alone does not establish a causal relationship."],
      ["For f(x)=3x−2, f(4)=3(4)−2=10.", "For C(n)=1500+240n, where n is a count of items, the mathematical rule is linear but the practical domain is nonnegative integers.", "For g(x)=1/(x−5), x=5 is excluded from the domain because division by zero is undefined."],
      ["OpenStax, Precalculus, functions and their representations."]),
    makeSection("Chapter 2.2 — Function notation, evaluation, and operations",
      "Function notation makes input-output relationships precise. To evaluate f(a), replace every occurrence of x in the rule with a, using parentheses when the input is negative or an expression. Functions can also be combined by addition, subtraction, multiplication, division, and composition. The domain of a combined function must satisfy the restrictions of every component operation.",
      ["(f+g)(x)=f(x)+g(x); (fg)(x)=f(x)g(x). For (f/g)(x), require g(x) ≠ 0.", "Composition (f∘g)(x)=f(g(x)) means apply g first, then f. Order matters: f∘g is not generally equal to g∘f.", "If f(x)=x² and g(x)=x+1, then f(g(x))=(x+1)²=x²+2x+1.", "A piecewise function uses different rules on different intervals. At a boundary, evaluate the rule assigned to that endpoint.", "For measured engineering data, distinguish a fitted function from the raw observations and document the range over which the fit is credible."],
      ["Let f(x)=2x+1 and g(x)=x². Then (f∘g)(3)=f(9)=19, while (g∘f)(3)=g(7)=49.", "If h(x)=√(x−2), its real domain is x≥2.", "If p(x)=1/(x+1), evaluate p(3)=1/4; x=−1 is excluded."],
      ["OpenStax, Precalculus, combining functions."]),
    makeSection("Chapter 2.3 — Coordinate plane, intercepts, and symmetry",
      "The Cartesian coordinate plane locates points using an ordered pair (x,y). The x-coordinate measures horizontal position and the y-coordinate vertical position. Intercepts identify where a graph meets an axis. Symmetry can simplify graphing and reveal properties of a model. In engineering plots, axes must include physical quantity names and units, and the scale must not distort interpretation.",
      ["The x-intercept occurs where y=0; the y-intercept occurs where x=0.", "A graph is even if f(−x)=f(x), giving symmetry about the y-axis. It is odd if f(−x)=−f(x), giving rotational symmetry about the origin.", "For y=mx+b, m is slope and b is the y-intercept. Slope is rise over run and has units of output per input.", "The distance between (x₁,y₁) and (x₂,y₂) is √[(x₂−x₁)²+(y₂−y₁)²].", "A graph should show the data range, units, labels, and any uncertainty or tolerance relevant to the conclusion."],
      ["For y=2x−6, set y=0 to obtain x=3; set x=0 to obtain y=−6.", "f(x)=x² is even because (−x)²=x². f(x)=x³ is odd because (−x)³=−x³.", "Distance from (1,2) to (4,6) is √(3²+4²)=5 units."],
      ["OpenStax, Precalculus, graphs and symmetry."]),
    makeSection("Chapter 2.4 — Linear and quadratic graphs",
      "A linear function has a constant rate of change and graphs as a straight line. A quadratic function graphs as a parabola and has a rate of change that varies with x. These two models appear frequently in introductory engineering analysis, but a good fit to a small data set does not guarantee the model remains valid outside the observed range.",
      ["For y=mx+b, m=(y₂−y₁)/(x₂−x₁). A positive slope rises left to right; a negative slope falls.", "For y=ax²+bx+c, the axis of symmetry is x=−b/(2a) and the vertex lies on that axis.", "If a>0, the quadratic has a minimum at its vertex; if a<0, it has a maximum.", "Intercepts are obtained by setting the other coordinate to zero. Factoring or the quadratic formula can find x-intercepts.", "Units of slope are output units divided by input units; for a displacement-time graph, slope has units m/s."],
      ["A line through (2,5) and (6,17) has m=(17−5)/(6−2)=3. Using y=mx+b and (2,5): b=−1, so y=3x−1.", "For y=x²−4x+1, the vertex x-coordinate is 2; y(2)=−3, so the vertex is (2,−3)."],
      ["OpenStax, Precalculus, linear and quadratic functions."]),
    makeSection("Chapter 2.5 — Transformations and inverse functions",
      "Graph transformations change a parent function's position, scale, or orientation. They allow engineers to interpret modified models without plotting every point from scratch. An inverse function reverses the input-output mapping; it exists as a function only when the original function is one-to-one on the selected domain.",
      ["f(x)+k shifts a graph upward by k; f(x−h) shifts it right by h.", "af(x) stretches vertically when |a|>1 and compresses when 0<|a|<1; a negative a reflects across the x-axis.", "f(−x) reflects across the y-axis. −f(x) reflects across the x-axis.", "To find an inverse, write y=f(x), interchange x and y, then solve for y. Verify by composition.", "If a function is not one-to-one, restrict its domain before defining an inverse; the square function becomes invertible on x≥0 or x≤0."],
      ["For f(x)=x², restrict x≥0. Write y=x², interchange: x=y², and solve y=√x. Thus f⁻¹(x)=√x for x≥0.", "The graph y=(x−3)²+2 is y=x² shifted right 3 and up 2.", "Check inverse: f(f⁻¹(x))=(√x)²=x for x≥0."],
      ["OpenStax, Precalculus, transformations and inverse functions."])
  ],
  "Trigonometric functions and identities": [
    makeSection("Chapter 3.1 — Angles, radians, and the unit circle",
      "Trigonometry connects angles to ratios and coordinates. It is used in surveying, statics, navigation, rotating machinery, wave analysis, and signal processing. An angle can be measured in degrees or radians. Radians are especially important in calculus and rotational kinematics because the radian measure relates arc length directly to radius.",
      ["One complete revolution is 360° or 2π radians. Convert degrees to radians by multiplying by π/180; convert radians to degrees by multiplying by 180/π.", "For a circle of radius r and central angle θ in radians, arc length s=rθ. Sector area is A=(1/2)r²θ.", "On the unit circle, a point at angle θ has coordinates (cosθ,sinθ).", "Angles are coterminal when they differ by an integer multiple of 2π (or 360°).", "In engineering calculations, confirm whether a calculator is in degree or radian mode before evaluating trigonometric expressions."],
      ["Convert 150°: 150(π/180)=5π/6 rad.", "A wheel radius is 0.25 m and rotates through 3 rad. Arc length s=0.25(3)=0.75 m.", "A point at θ=π/3 on the unit circle is (1/2,√3/2)."],
      ["OpenStax, Precalculus, radians and the unit circle."]),
    makeSection("Chapter 3.2 — Sine, cosine, tangent, and right triangles",
      "For a right triangle and an acute angle θ, sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, and tangent is opposite over adjacent. These ratios describe direction and component relationships. The ratios extend to all real angles through the unit circle, where signs depend on the quadrant.",
      ["sinθ=y/r and cosθ=x/r on a circle of radius r; tanθ=sinθ/cosθ when cosθ≠0.", "Reciprocal functions: cscθ=1/sinθ, secθ=1/cosθ, cotθ=1/tanθ where defined.", "The Pythagorean identity is sin²θ+cos²θ=1. Dividing by cos²θ gives 1+tan²θ=sec²θ.", "Quadrant signs: sine is positive in I and II; cosine in I and IV; tangent in I and III.", "For a vector magnitude F at angle θ measured from +x, Fx=Fcosθ and Fy=Fsinθ. If the angle is measured from another axis, adapt the component definitions."],
      ["A 10 kN force acts 30° above +x. Fx=10cos30°=8.66 kN; Fy=10sin30°=5.00 kN.", "A right triangle has opposite side 3 and hypotenuse 5. sinθ=3/5; adjacent side is 4, so cosθ=4/5 and tanθ=3/4.", "Check: (3/5)²+(4/5)²=9/25+16/25=1."],
      ["OpenStax, Precalculus, trigonometric functions."]),
    makeSection("Chapter 3.3 — Graphs, period, amplitude, and phase",
      "Sine and cosine model periodic behavior. A basic sine wave repeats every 2π radians, has amplitude 1, and ranges from −1 to 1. Engineering signals often have an amplitude, frequency, phase shift, and vertical offset. These parameters describe the scale, repetition rate, and timing of an oscillation.",
      ["For y=A sin(B(x−C))+D, amplitude is |A|, period is 2π/|B|, phase shift is C, and vertical shift is D.", "Frequency in cycles per second is f=1/T, where T is period in seconds; angular frequency is ω=2πf in rad/s.", "A negative amplitude reflects the wave across its midline; the midline is y=D.", "A phase shift changes where the cycle begins but does not change amplitude or period.", "Use consistent units: if time is in seconds and ω is rad/s, the argument ωt is dimensionless."],
      ["For y=3sin(2t−π/2)+1, amplitude=3, period=2π/2=π, phase shift=(π/2)/2=π/4 to the right, and midline y=1.", "A signal has period 0.02 s. Its frequency is 1/0.02=50 Hz.", "If f=60 Hz, ω=2π(60)=120π≈377 rad/s."],
      ["OpenStax, Precalculus, trigonometric graphs."]),
    makeSection("Chapter 3.4 — Trigonometric identities and equations",
      "Identities are equations true for every value in the common domain. They are used to simplify expressions, prove equivalence, and solve trigonometric equations. The most reliable strategy is to transform one side at a time using identities whose conditions are satisfied; avoid dividing by an expression that may be zero unless those cases are checked separately.",
      ["Fundamental identity: sin²θ+cos²θ=1. Derived identities include 1+tan²θ=sec²θ and 1+cot²θ=csc²θ.", "Even-odd identities: cos(−θ)=cosθ and sin(−θ)=−sinθ.", "Addition formulas: sin(a±b)=sin a cos b ± cos a sin b; cos(a±b)=cos a cos b ∓ sin a sin b.", "Double-angle formulas: sin2θ=2sinθcosθ; cos2θ=cos²θ−sin²θ=1−2sin²θ=2cos²θ−1.", "When solving over an interval, list all solutions in that interval and account for periodicity."],
      ["Simplify (1−cos²θ)/sinθ. By the Pythagorean identity, numerator=sin²θ; expression=sinθ for sinθ≠0.", "Solve sinθ=1/2 on [0,2π): θ=π/6 and 5π/6.", "Verify sin(π/3+π/6)=sin(π/2)=1 using the addition formula."],
      ["OpenStax, Precalculus, trigonometric identities and equations."])
  ],
  "Exponential and logarithmic functions": [
    makeSection("Chapter 4.1 — Exponential functions and their behavior",
      "An exponential function has the form f(x)=abˣ, where a is a nonzero initial factor, b>0, and b≠1. The input appears in the exponent. Exponential models describe proportional growth or decay, compound interest, idealized population change, radioactive decay, and first-order system response. Their use assumes a constant proportional rate over the modeled interval.",
      ["If b>1, the function grows as x increases; if 0<b<1, it decays.", "The natural exponential eˣ is especially useful because its derivative is itself and continuous proportional-rate models take the form y=y₀eᵏᵗ.", "For y=y₀eᵏᵗ, k has units of inverse time. Positive k represents growth; negative k represents decay.", "The doubling time for k>0 is ln2/k. The half-life for k<0 is ln2/|k|.", "An exponential model does not grow indefinitely in many real systems; capacity limits, changing conditions, and competing processes can invalidate it."],
      ["A population begins at 500 and grows at 4% per year continuously. y=500e^(0.04t). At t=5, y≈500e^0.2≈610.7.", "A substance decays with k=−0.15 h⁻¹ from 80 g. After 4 h, y=80e^(−0.6)≈43.90 g.", "For k=0.08 day⁻¹, doubling time=ln2/0.08≈8.66 days."],
      ["OpenStax, Precalculus, exponential functions."]),
    makeSection("Chapter 4.2 — Logarithms as inverse functions",
      "A logarithm answers the question: to what exponent must a base be raised to produce a given positive number? The statement log_b(x)=y is equivalent to bʸ=x, where b>0, b≠1, and x>0. Logarithms convert multiplicative and exponential relationships into additive relationships and are useful for solving exponential equations and interpreting scales.",
      ["log_b(1)=0 because b⁰=1. log_b(b)=1 because b¹=b.", "Product rule: log_b(MN)=log_b M+log_b N. Quotient rule: log_b(M/N)=log_b M−log_b N.", "Power rule: log_b(Mᵖ)=p log_b M. The arguments M and N must be positive in real logarithms.", "Change of base: log_b x = ln x/ln b. Common logarithm uses base 10; natural logarithm uses base e.", "The logarithm of a sum is not the sum of logarithms: log(M+N) cannot be split using the product rule."],
      ["Evaluate log₂32: since 2⁵=32, the answer is 5.", "Expand log₃(9x²/y)=log₃9+2log₃x−log₃y, for x>0 and y>0; this equals 2+2log₃x−log₃y.", "Solve 10ˣ=250: x=log₁₀250=ln250/ln10≈2.3979."],
      ["OpenStax, Precalculus, logarithmic functions and properties."]),
    makeSection("Chapter 4.3 — Solving exponential and logarithmic equations",
      "Exponential equations contain the unknown in an exponent; logarithmic equations contain a logarithm of an expression involving the unknown. If both sides can be written with the same base, equate exponents. Otherwise, take logarithms of both sides. For logarithmic equations, state domain restrictions before solving and check candidates in the original equation.",
      ["For aˣ=aʸ with a>0 and a≠1, x=y. If bases cannot be matched, apply ln to both sides.", "From eᵏᵗ=A, take natural logarithms: kt=ln A, so t=ln A/k, provided A>0 and k≠0.", "For log_b(f(x))=c, convert to f(x)=bᶜ and retain the requirement f(x)>0.", "When several logarithms appear, combine them only using valid product, quotient, or power rules.", "A candidate that makes any original logarithm argument zero or negative is extraneous."],
      ["Solve 3^(2x−1)=27. Since 27=3³, 2x−1=3, so x=2.", "Solve ln(x−1)=2. Convert: x−1=e², so x=1+e². Domain x>1 is satisfied.", "A process variable follows C=100e^(−0.2t). Find t when C=40: 0.4=e^(−0.2t), ln0.4=−0.2t, t=−ln0.4/0.2≈4.58 time units."],
      ["OpenStax, Precalculus, exponential and logarithmic equations."])
  ],
  "Analytic geometry": [
    makeSection("Chapter 5.1 — Distance, midpoint, and coordinate geometry",
      "Analytic geometry uses algebraic equations to describe geometric objects in a coordinate system. It provides a bridge between a drawing and a calculable model. In engineering layouts, coordinates locate points, distance measures separation, and midpoint calculations locate centers between two positions. Coordinate units must be consistent and the reference origin must be defined.",
      ["Distance: d=√[(x₂−x₁)²+(y₂−y₁)²], derived from the Pythagorean theorem.", "Midpoint: M=((x₁+x₂)/2,(y₁+y₂)/2).", "The slope of a nonvertical line through two points is m=(y₂−y₁)/(x₂−x₁). A vertical line has undefined slope.", "Parallel nonvertical lines have equal slopes. Perpendicular nonvertical lines have slopes whose product is −1.", "Coordinate calculations depend on the chosen axes and datum; a correct calculation in the wrong coordinate reference may still be unusable."],
      ["Find distance from A(2,3) to B(8,11): d=√(6²+8²)=√100=10 units.", "Midpoint is ((2+8)/2,(3+11)/2)=(5,7).", "Slope AB=(11−3)/(8−2)=8/6=4/3."],
      ["OpenStax, Precalculus, analytic geometry."]),
    makeSection("Chapter 5.2 — Equations of lines and circles",
      "A line can be represented by slope-intercept form y=mx+b, point-slope form y−y₁=m(x−x₁), or standard form Ax+By=C. A circle is the set of points at a fixed distance r from a center (h,k). These equations support layout, geometric constraints, and simple path descriptions.",
      ["Point-slope form is useful when one point and slope are known. Convert to another form by expanding and rearranging.", "A vertical line is x=a; a horizontal line is y=b.", "Circle standard form: (x−h)²+(y−k)²=r². Center is (h,k); radius is r.", "To identify a circle from expanded form, complete the square in x and y.", "A geometric model must be checked against real dimensions, tolerances, and boundary conditions."],
      ["Line with slope −2 through (1,4): y−4=−2(x−1), so y=−2x+6.", "Circle centered at (3,−2) with radius 5: (x−3)²+(y+2)²=25.", "For x²+y²−6x+4y−12=0, complete squares: (x−3)²+(y+2)²=25; center (3,−2), radius 5."],
      ["OpenStax, Precalculus, conic sections and circles."]),
    makeSection("Chapter 5.3 — Parabolas, ellipses, and hyperbolas",
      "Conic sections arise from intersections of a plane and a double cone and have useful geometric properties. Parabolas appear in idealized projectile trajectories and reflector geometry; ellipses describe some orbital paths; hyperbolas occur in certain location and wave problems. Their standard forms reveal orientation, center or vertex, and scale parameters.",
      ["Vertical parabola: (x−h)²=4p(y−k); horizontal parabola: (y−k)²=4p(x−h). The sign of p determines opening direction.", "Ellipse centered at (h,k): (x−h)²/a²+(y−k)²/b²=1 for a horizontal major axis when a>b.", "Hyperbola horizontal form: (x−h)²/a²−(y−k)²/b²=1; asymptotes guide its branches.", "For a parabola, the focus and directrix are located a distance |p| from the vertex.", "A conic fit is a mathematical description; validate it against the physical geometry and measurement accuracy."],
      ["For x²=8y, 4p=8 so p=2; vertex is (0,0), focus (0,2), directrix y=−2.", "For x²/25+y²/9=1, center is (0,0), horizontal semi-major axis is 5, and semi-minor axis is 3.", "For x²/9−y²/4=1, vertices are (±3,0) and asymptotes are y=±(2/3)x."],
      ["OpenStax, Precalculus, conic sections."])
  ],
  "Vectors and components": [
    makeSection("Chapter 6.1 — Scalars, vectors, and vector notation",
      "A scalar is described by magnitude alone; examples include mass, time, temperature, and energy. A vector has magnitude and direction; examples include force, displacement, velocity, and acceleration. Engineering analysis frequently uses vectors because direction changes the effect of a quantity. A vector must be represented consistently with the coordinate system and sign convention.",
      ["In two dimensions, write A=Aₓi+Aᵧj, where i and j are unit vectors along positive x and y.", "Magnitude: |A|=√(Aₓ²+Aᵧ²). Direction from +x: θ=atan2(Aᵧ,Aₓ), which uses both signs to select the correct quadrant.", "A vector's components are signed scalars. Negative Aₓ means the vector points partly toward −x.", "Vectors can be represented by arrows, ordered component pairs, or magnitude and direction.", "Do not add vector magnitudes directly unless the vectors are collinear and their directions are handled with signs."],
      ["A=(3,4) has magnitude √(9+16)=5 and direction atan2(4,3)≈53.13°.", "B=(−6,8) has magnitude 10; its direction lies in Quadrant II.", "A 3 N east vector and 4 N north vector have resultant magnitude 5 N, not 7 N."],
      ["Hibbeler, Engineering Mechanics: Statics, vector operations and force vectors."]),
    makeSection("Chapter 6.2 — Resolving vectors into components",
      "Resolving a vector means expressing it as perpendicular components along chosen coordinate axes. Components make vector addition and equilibrium calculations easier. The trigonometric formulas depend on where the angle is measured; always draw the vector and identify the angle reference before selecting sine or cosine.",
      ["If θ is measured counterclockwise from +x, Aₓ=A cosθ and Aᵧ=A sinθ.", "If an angle is measured from +y, the roles of sine and cosine switch; signs still follow the actual direction.", "In three dimensions, a vector has components Aₓ, Aᵧ, and A_z; its magnitude is √(Aₓ²+Aᵧ²+A_z²).", "Direction cosines are cosα=Aₓ/|A|, cosβ=Aᵧ/|A|, and cosγ=A_z/|A|; their squared sum equals one.", "Check that the component magnitudes do not exceed the original vector magnitude and that their signs match the sketch."],
      ["A 200 N force at 30° above +x: Fx=200cos30°=173.2 N; Fy=200sin30°=100 N.", "A 500 N force points 40° left of +y. Fx=−500sin40°=−321.4 N; Fy=500cos40°=383.0 N.", "Magnitude check: √(173.2²+100²)≈200 N."],
      ["Hibbeler, Engineering Mechanics: Statics, force vectors."]),
    makeSection("Chapter 6.3 — Vector addition, subtraction, and resultant",
      "The resultant of several vectors is their vector sum. The head-to-tail method provides a geometric construction, while the component method is efficient for numerical calculations. The resultant represents the combined effect of the vectors under the mathematical model; it does not imply that the individual physical actions disappear.",
      ["Add components separately: Rₓ=ΣAₓ and Rᵧ=ΣAᵧ. Then R=√(Rₓ²+Rᵧ²).", "Direction is θ=atan2(Rᵧ,Rₓ). Use quadrant-aware angle calculation.", "Subtraction A−B is addition of the opposite vector A+(−B).", "For three or more vectors, sum every x-component and every y-component before finding magnitude and direction.", "Use a scale drawing only as a visual check; measured graphical results are less precise than component calculations."],
      ["A=(4,−1) and B=(−2,5). R=(2,4), so |R|=√20=4.472 and θ≈63.43°.", "Forces 100 N east, 60 N north, and 40 N west give Rx=60 N, Ry=60 N, R=84.85 N at 45° north of east.", "The equilibrant is the vector opposite the resultant: same magnitude, direction 180° opposite."],
      ["Hibbeler, Engineering Mechanics: Statics, force resultants."])
  ],
  "Systems of linear equations": [
    makeSection("Chapter 7.1 — Linear systems and solution meaning",
      "A linear system is a set of linear equations sharing the same unknowns. A solution is an ordered set of values that satisfies every equation simultaneously. In engineering, systems can represent simultaneous material balances, circuit equations, force equilibrium, and resource constraints. The number of equations alone does not guarantee a unique solution; independence and consistency matter.",
      ["A two-variable linear equation ax+by=c represents a line when a and b are not both zero.", "One intersection gives a unique solution; parallel distinct lines give no solution; coincident lines give infinitely many solutions.", "For n unknowns, each independent equation adds a constraint. A unique solution generally requires sufficient independent information.", "A system is consistent if at least one solution exists and inconsistent if none exists.", "Interpret mathematical solutions against physical restrictions such as nonnegative quantities, capacity, and conservation."],
      ["Solve x+y=12 and x−y=4. Add: 2x=16, x=8; then y=4.", "Check: 8+4=12 and 8−4=4.", "If 2x+2y=10 and x+y=5, the equations are dependent and describe the same line."],
      ["Lay, Linear Algebra and Its Applications, systems of linear equations."]),
    makeSection("Chapter 7.2 — Substitution and elimination methods",
      "Substitution and elimination are exact algebraic methods for small systems. Substitution is convenient when one equation easily isolates a variable. Elimination is often efficient when coefficients can be made equal or opposite. Every transformation must preserve equivalence, and the final pair should be checked in the original equations.",
      ["Substitution: isolate one variable, replace it in the other equation, solve the resulting single-variable equation, then back-substitute.", "Elimination: multiply one or both equations by constants so one variable has opposite coefficients; add the equations to remove it.", "Avoid dividing by an expression that may be zero without checking that special case.", "For systems with fractions, clear denominators carefully and preserve restrictions from the original equations.", "If arithmetic is complex, retain exact fractions until the final numerical result."],
      ["Solve 2x+y=11 and x−y=1. From the second, y=x−1. Substitute: 2x+x−1=11, so x=4; y=3.", "Elimination: add 2x+y=11 and x−y=1 after multiplying the second equation by 1? Coefficients of y are opposite already: sum gives 3x=12, x=4, y=3.", "Check both: 2(4)+3=11 and 4−3=1."],
      ["OpenStax, College Algebra, systems of linear equations."]),
    makeSection("Chapter 7.3 — Applications and model formulation",
      "The most important step in an applied system is often translating the written situation into equations. Define unknowns with units, identify conservation or balance relationships, and distinguish equality constraints from inequalities. A system should be checked for omitted variables, double-counted quantities, and inconsistent units before solving.",
      ["For a mixture, define component amounts and write total amount and component balances separately.", "For a circuit, define branch currents and write Kirchhoff current and voltage equations with a consistent sign convention.", "For statics, write force and moment equilibrium equations for each isolated body.", "For production, distinguish resource constraints from an objective such as minimizing cost or maximizing output.", "A mathematically solvable model can still be inappropriate if its assumptions do not match the real process."],
      ["A 10 kg alloy is 30% copper and 70% other metal. Let x be kg of pure copper added to obtain a 40% copper mixture: (3+x)/(10+x)=0.4. Solve 3+x=4+0.4x; 0.6x=1; x=1.667 kg.", "Two resistors in parallel share the same voltage; current balance and Ohm's law form a linear system when resistances are fixed.", "State assumptions: no material loss, uniform mixing, and exact composition values in the alloy example."],
      ["Felder, Rousseau & Bullard, Elementary Principles of Chemical Processes, material balances."])
  ],
  "Matrices and determinants": [
    makeSection("Chapter 8.1 — Matrix notation and operations",
      "A matrix is a rectangular array of numbers arranged in rows and columns. Matrices organize systems of equations, engineering measurements, coordinate transformations, and computational data. The order of a matrix is stated as rows by columns. Addition requires equal dimensions; multiplication requires the number of columns in the first matrix to equal the number of rows in the second.",
      ["A matrix A=[aᵢⱼ] has entry aᵢⱼ in row i and column j.", "Addition and subtraction are performed entry by entry for matrices of the same order.", "Scalar multiplication multiplies every entry by the scalar.", "Matrix multiplication is generally not commutative: AB is not usually equal to BA.", "The identity matrix I leaves a compatible matrix unchanged under multiplication: AI=IA=A."],
      ["A=[[1,2],[3,4]], B=[[5,0],[−1,2]]. A+B=[[6,2],[2,6]].", "2A=[[2,4],[6,8]].", "AB=[[3,4],[11,8]], while BA=[[5,10],[5,6]], demonstrating AB≠BA."],
      ["Lay, Linear Algebra and Its Applications, matrix algebra."]),
    makeSection("Chapter 8.2 — Determinants and matrix invertibility",
      "A determinant is a scalar associated with a square matrix. It indicates whether the matrix is invertible and, in geometric settings, how a linear transformation scales signed area or volume. A zero determinant means the rows or columns are linearly dependent and the matrix has no inverse.",
      ["For [[a,b],[c,d]], det(A)=ad−bc.", "For a 3×3 matrix, expand along a row or column using signed minors, or use a valid row-reduction method.", "A square matrix is invertible exactly when its determinant is nonzero.", "The determinant changes sign when two rows are swapped; multiplying one row by k multiplies the determinant by k.", "Determinants can be sensitive to numerical rounding for ill-conditioned matrices; computational results should be interpreted with numerical stability in mind."],
      ["For A=[[3,2],[1,4]], det(A)=3(4)−2(1)=10, so A is invertible.", "For B=[[2,4],[1,2]], det(B)=4−4=0; rows are proportional and B is singular.", "Geometric interpretation: a zero determinant collapses area to zero under the associated linear transformation."],
      ["Lay, Linear Algebra and Its Applications, determinants and invertibility."]),
    makeSection("Chapter 8.3 — Inverse matrices and solving AX=B",
      "A square invertible matrix A has an inverse A⁻¹ satisfying AA⁻¹=A⁻¹A=I. A linear system can be written compactly as AX=B. If A is invertible, X=A⁻¹B. In practical numerical work, direct elimination or factorization is often preferred to explicitly computing an inverse because it can be more efficient and numerically stable.",
      ["For a 2×2 matrix A=[[a,b],[c,d]], A⁻¹=(1/(ad−bc))[[d,−b],[−c,a]], provided ad−bc≠0.", "The solution AX=B is unique when A is square and invertible.", "Gaussian elimination transforms an augmented matrix [A|B] to row-echelon form using elementary row operations.", "Pivoting may be used in numerical algorithms to reduce round-off error.", "If the system is singular or underdetermined, additional conditions or a different solution concept may be required."],
      ["Solve 2x+y=5 and x+3y=6. Matrix A=[[2,1],[1,3]], B=[5,6]. det(A)=6−1=5. Inverse=(1/5)[[3,−1],[−1,2]]. X=A⁻¹B=(1/5)[[15−6],[−5+12]]=[9/5,7/5]. Thus x=1.8,y=1.4.", "Check: 2(1.8)+1.4=5; 1.8+3(1.4)=6.", "Do not use the inverse formula when determinant is zero."],
      ["Lay, Linear Algebra and Its Applications, inverse matrices and linear systems."])
  ]
};

const topicToPart = {
  "Algebraic manipulation and equations": "Part I — Algebraic Foundations",
  "Functions, graphs, and transformations": "Part I — Algebraic Foundations",
  "Trigonometric functions and identities": "Part I — Algebraic Foundations",
  "Exponential and logarithmic functions": "Part I — Algebraic Foundations",
  "Analytic geometry": "Part II — Mathematical Tools for Engineering",
  "Vectors and components": "Part II — Mathematical Tools for Engineering",
  "Systems of linear equations": "Part II — Mathematical Tools for Engineering",
  "Matrices and determinants": "Part II — Mathematical Tools for Engineering"
};

export const engineeringMathematics1Textbook = {
  title: "Engineering Mathematics 1",
  subtitle: "A textbook of algebra, functions, trigonometry, geometry, vectors, and linear algebra",
  level: "Foundational engineering mathematics",
  parts: books,
  chapters: Object.fromEntries(Object.entries(chapters).map(([title, sections]) => [title, {
    part: topicToPart[title],
    sections,
    sectionCount: sections.length
  }])),
  references: [
    "OpenStax, College Algebra and Precalculus (free open educational textbooks).",
    "Lay, David C. Linear Algebra and Its Applications. Pearson.",
    "Hibbeler, R. C. Engineering Mechanics: Statics. Pearson."
  ]
};

export function getEngineeringMathematics1Chapter(topicName, sectionIndex) {
  const chapter = engineeringMathematics1Textbook.chapters[topicName];
  return chapter?.sections?.[sectionIndex] ?? null;
}

export function getEngineeringMathematics1BookPart(topicName) {
  return topicToPart[topicName] ?? null;
}
