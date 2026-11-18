// Engineering Mathematics 1 — authored textbook, Parts I and II.
// Each entry is a complete chapter section with topic-specific instruction.
// This is an educational text; instructors may sequence topics differently.

const makeSection = (heading, body, detail, workedExamples = [], sources = [], learningSections = {}) => ({
  heading,
  body,
  detail,
  workedExamples: workedExamples.map((example, index) =>
    typeof example === "string"
      ? { title: `Worked example ${index + 1}`, problem: example, solution: [] }
      : example
  ),
  sources,
  ...learningSections
});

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
      "ALGEBRA AS A LANGUAGE FOR ENGINEERING\n\n1. The role of algebra in engineering\n\nEngineering is the disciplined use of scientific knowledge, mathematics, experience, and judgment to solve practical problems. Many engineering problems begin before all numerical values are known. A designer may need to determine the required thickness of a plate, the current in a branch of a circuit, the flow rate through a pipe, the quantity of material required for a structure, or the production rate of a manufacturing line. Algebra makes it possible to describe these relationships with symbols. Instead of solving a problem again every time a measurement changes, an engineer can develop a general relationship and then substitute the values for a particular design.\n\nConsider a rectangular floor with length L and width W. Its area is A = LW. This equation is more useful than a calculation for one particular floor because it describes every rectangle. If the length is 8 m and the width is 5 m, the area is 40 m². If the dimensions later change to 9 m and 5.5 m, the same relationship remains valid. Algebra therefore connects a general model to specific numerical cases. It also makes assumptions visible: the floor is being treated as a rectangle, the dimensions are measured in compatible units, and irregular features are being ignored or handled separately.\n\nAlgebra is not merely a way to find an unknown marked x. It is a language for expressing constraints, predicting outcomes, comparing alternatives, and communicating a method. A correct engineering equation should represent the physical situation, not simply produce a convenient answer. The process begins by defining quantities, identifying how they are related, writing the relationship symbolically, and checking whether the resulting equation is dimensionally and physically meaningful.\n\n2. Variables, constants, coefficients, and parameters\n\nA variable is a symbol representing a quantity that may change or whose value is not yet known. Common variable symbols include x, y, t, V, I, F, A, and Q. The letter itself does not determine the meaning; the problem statement must define it. For example, V may represent voltage in an electrical problem or volume in a fluid problem. A good engineering solution defines every important symbol the first time it appears and gives its unit where applicable.\n\nA constant is a value treated as fixed within the problem. In the expression 4x + 12, the number 12 is a constant term. The coefficient is the number multiplying a variable; in 4x, the coefficient of x is 4. In an engineering formula, a coefficient may be a measured or specified parameter. For example, in the linear model y = mx + b, m is the slope and b is the vertical intercept. If a particular model fixes m and b, they are parameters for that model even though they may vary between different models.\n\nThe distinction between variable and parameter depends on the question being asked. Suppose the cost of a project is C = 250n + 18,000, where n is the number of installed units, 250 is the variable cost per unit, and 18,000 is the fixed cost. If the task is to estimate cost for different production quantities, n is the variable while the two cost values are parameters. If the task is to study how the unit cost changes, the coefficient 250 may itself be treated as a variable parameter. Symbols do not have permanent roles independent of the model.\n\nA subscript is often used to distinguish related quantities. For example, L1 and L2 may represent two lengths, V_in and V_out may represent input and output voltages, and T_initial and T_final may represent temperatures at two stages. Subscripts improve clarity when many quantities appear in the same equation. They are labels, not exponents. Thus x1 and x2 generally mean two different variables, while x² means x multiplied by itself.\n\n3. Expressions, equations, identities, and formulas\n\nAn algebraic expression combines numbers, variables, and operations but does not assert that two quantities are equal. Examples include 3x + 5, A/2, and ρV. An equation states that two expressions have equal values, as in 3x + 5 = 20. A formula is an equation expressing a general relationship between quantities, such as A = πr² for the area of a circle. In practice, formulas are equations that are used repeatedly in a subject or design context.\n\nAn identity is an equation that is true for every value in its stated domain. For example, (a + b)² = a² + 2ab + b² is an identity for all real a and b. A conditional equation is true only for particular values. The equation 2x + 3 = 11 is true when x = 4, but not for every real x. This distinction matters because simplifying an expression using an identity preserves its value for all allowed inputs, while solving a conditional equation identifies the inputs that make the equality true.\n\nAn inequality compares quantities without requiring equality. The symbols <, >, ≤, and ≥ express less than, greater than, less than or equal to, and greater than or equal to. Engineering specifications frequently use inequalities. A load rating may require F ≤ 12 kN. A temperature constraint may require 15 °C ≤ T ≤ 40 °C. A design is not automatically acceptable merely because an equation can be solved; it must also satisfy all applicable inequalities and constraints.\n\n4. Translating words into mathematical relationships\n\nA common source of algebra errors is translating a sentence incorrectly. The words “a number increased by five” can be represented by x + 5. “Five less than a number” is x − 5, not 5 − x. “Twice a number” is 2x, while “the square of a number” is x². “The square of the sum of a number and three” is (x + 3)², whereas “the sum of the square of a number and three” is x² + 3. Parentheses communicate the intended grouping.\n\nPhrases such as “per,” “each,” and “for every” often indicate multiplication or division. If a machine produces r items per hour for t hours at a constant rate, the total production is N = rt. If a total material cost C is shared equally among n units, the cost per unit is C/n. “At least” means greater than or equal to; “at most” means less than or equal to; “exactly” means equality; and “no more than” also means less than or equal to. These distinctions determine whether boundary values are permitted.\n\nTranslation should be done in a deliberate sequence. First identify the quantity being asked for. Second define a symbol for it. Third identify known quantities and their units. Fourth underline relationship words such as total, difference, product, ratio, rate, minimum, and maximum. Fifth write the relationship using symbols. Finally read the equation back in ordinary language. If the symbolic statement does not match the original sentence, correct it before calculating.\n\n5. The equality principle and equivalent equations\n\nAn equation is a statement that two expressions have the same value. The equality principle says that adding the same quantity to both sides, subtracting the same quantity from both sides, multiplying both sides by the same nonzero quantity, or dividing both sides by the same nonzero quantity produces an equivalent equation, provided the operation is defined. An equivalent equation has exactly the same solution set as the original equation.\n\nFor example, if x + 7 = 19, subtracting 7 from both sides gives x + 7 − 7 = 19 − 7, so x = 12. The operation does not magically move the 7 across the equals sign. It removes 7 from both sides while preserving equality. The familiar phrase “move it to the other side and change the sign” is a shortcut for this balanced operation. Understanding the balance prevents mistakes when equations become more complicated.\n\nMultiplying or dividing by zero is not permitted as a general equation-solving operation. Multiplying both sides by zero turns every equation into 0 = 0 and destroys information. Dividing by zero is undefined. When dividing by an expression containing a variable, the solution process must first exclude values that make that expression zero. Those excluded values are domain restrictions and must be checked in the final answer.\n\n6. Simplifying expressions and combining like terms\n\nLike terms contain the same variable factors raised to the same powers. The terms 3x and −8x are like terms, so 3x − 8x = −5x. The terms 4x² and 2x² are like terms, but x and x² are not. Constants can be combined with constants. Therefore 3x² + 5x − 2x² + 7 − 4x + 1 simplifies to x² + x + 8. Combining like terms is based on the distributive property: 3x + 5x = (3 + 5)x = 8x.\n\nThe distributive property states that a(b + c) = ab + ac. It is used to remove parentheses and to factor expressions in reverse. For example, 4(x + 3) = 4x + 12. With a negative multiplier, every term inside the parentheses changes sign after distribution: −2(x − 5) = −2x + 10. A frequent error is to multiply only the first term and leave the second unchanged. To avoid it, draw a multiplication link from the outside factor to every term inside the parentheses.\n\nSimplification should preserve the value of an expression. It should not change the order of operations or combine unlike terms. The expression 2x + 3 cannot be simplified to 5x because x and the constant 3 are unlike terms. Likewise, x² + x cannot be combined into 2x² or 2x. A useful check is to substitute a simple value such as x = 2 into the original and simplified expressions. If the numerical results differ, the simplification is incorrect.\n\n7. Order of operations and the use of parentheses\n\nThe standard order of operations is grouping symbols, exponents, multiplication and division from left to right, then addition and subtraction from left to right. Parentheses, brackets, and fraction bars indicate grouping. For example, 3 + 4(5 − 2)² is evaluated by first calculating 5 − 2 = 3, then 3² = 9, then 4 × 9 = 36, and finally 3 + 36 = 39. Performing addition first would produce a different and incorrect result.\n\nA fraction bar groups the entire numerator and denominator. The expression (a + b)/c means add a and b before dividing by c. It is not generally equal to a + b/c. Similarly, a(b + c) means multiply a by the complete sum. In engineering formulas, parentheses can determine whether a unit conversion or correction factor applies to one term or to an entire expression. Write enough parentheses to make the intended calculation unambiguous.\n\nWhen substituting measured values into a formula, place negative values in parentheses. If v = v0 + at and a = −2 m/s², write v = v0 + (−2)t. This practice reduces sign errors and makes it easier to check the arithmetic. Retain units during substitution so that the numerical operation and the physical meaning remain connected.\n\n8. Units and dimensional consistency\n\nA mathematical equation may be algebraically correct but physically meaningless if incompatible quantities are added. Length can be added to length, and time can be added to time, but length cannot be added to temperature. In the expression 5 m + 2 m, the result is 7 m. In 5 m + 2 s, there is no meaningful sum because the dimensions differ. This is called dimensional inconsistency.\n\nUnits also affect multiplication and division. If a rectangle has length 8 m and width 3 m, its area is 8 m × 3 m = 24 m². The units multiply along with the numerical values. If a vehicle travels 120 km in 2 h, its average speed is 120 km / 2 h = 60 km/h. A dimensional check confirms that distance divided by time gives speed.\n\nA coefficient may carry units. In the relation F = kx for a spring, force F is measured in newtons and displacement x in metres. Therefore k must have units N/m. Treating k as dimensionless would make the equation's units inconsistent. When an equation contains several terms, each term being added must have the same dimensions. This simple check can reveal a missing factor, an incorrect formula, or a unit conversion error before a result is used.\n\n9. Rearranging formulas and isolating a variable\n\nEngineering work often requires rearranging a known formula to solve for a different quantity. Consider A = LW. To solve for L, divide both sides by W, assuming W ≠ 0: L = A/W. To solve for W, divide by L: W = A/L, assuming L ≠ 0. The formula has not changed its meaning; it has been written in an equivalent form with a different variable isolated.\n\nConsider the speed relationship v = d/t. To solve for distance, multiply both sides by t: d = vt. To solve for time, multiply by t and divide by v, assuming v ≠ 0: t = d/v. A useful technique is to identify the operation applied to the desired variable and undo it in reverse order. If the variable is divided by t, multiply by t. If a constant is added, subtract it. If the variable is squared, take the appropriate root while considering possible positive and negative solutions and the physical context.\n\nFormula rearrangement should be performed symbolically before inserting numbers. This reduces repeated arithmetic and makes the general relationship easier to inspect. After rearranging, substitute a simple test value or reverse the algebra to verify that the original formula is recovered. Always state any condition needed for division, such as W ≠ 0 or v ≠ 0.\n\n10. Worked example: determine a required quantity from a linear model\n\nA workshop charges a fixed setup fee of ₱1,200 and ₱85 for each fabricated bracket. Let n be the number of brackets and C be the total cost in pesos. The model is C = 1200 + 85n. If the approved budget is ₱4,600, determine the greatest whole number of brackets that can be fabricated without exceeding the budget.\n\nStep 1: Define the quantities. n is a nonnegative whole number because a workshop cannot produce a fraction of a completed bracket in this context. C is the total cost in pesos. The fixed fee is ₱1,200 and the unit cost is ₱85 per bracket.\n\nStep 2: Translate the budget condition. “Without exceeding ₱4,600” means C ≤ 4600. Substitute the cost model: 1200 + 85n ≤ 4600.\n\nStep 3: Isolate n. Subtract 1200 from both sides: 85n ≤ 3400. Divide by 85, which is positive, so the inequality direction remains unchanged: n ≤ 40.\n\nStep 4: Interpret the result. The greatest whole number satisfying the inequality is 40. At 40 brackets, C = 1200 + 85(40) = 1200 + 3400 = ₱4,600. At 41 brackets, C = 1200 + 85(41) = ₱4,685, which exceeds the budget. Therefore 40 brackets is the maximum feasible production quantity.\n\nThis example shows why the final answer must respect both the algebra and the context. The inequality gives a mathematical upper bound, while the requirement that n be a whole number determines how to report the production quantity. If the variable represented a continuous material length instead, rounding down to a whole number would not necessarily be appropriate.\n\n11. Worked example: rearrange a formula and preserve units\n\nThe average speed of a vehicle is v = d/t. A test vehicle must cover a straight test distance of 1.8 km at an average speed of 12 m/s. Determine the travel time in seconds.\n\nStep 1: Identify the unknown. The required quantity is time t. The given values are d = 1.8 km and v = 12 m/s.\n\nStep 2: Convert to compatible units. Since speed is in metres per second, convert the distance to metres: 1.8 km × 1000 m/km = 1800 m. The kilometre units cancel, leaving metres.\n\nStep 3: Rearrange the formula. From v = d/t, multiply both sides by t to obtain vt = d. Divide by v: t = d/v.\n\nStep 4: Substitute. t = 1800 m / (12 m/s) = 150 s. Metres cancel, and dividing by metres per second leaves seconds.\n\nStep 5: Check reasonableness. At 12 metres each second, 150 seconds covers 12 × 150 = 1800 metres. The result is consistent with the original relationship. The final answer is 150 s, equivalent to 2.5 minutes.\n\n12. Worked example: interpret a geometric formula\n\nA rectangular equipment pad must have an area of 30 m². Its length is 2 m greater than its width. Determine the dimensions.\n\nStep 1: Define a variable. Let w be the width in metres. The length is w + 2 metres. The area formula for a rectangle is A = LW.\n\nStep 2: Form the equation. Substitute A = 30, L = w + 2, and W = w: 30 = w(w + 2). Expand: w² + 2w − 30 = 0.\n\nStep 3: Solve the quadratic equation. The quadratic formula gives w = [−2 ± √(2² − 4(1)(−30))]/2. The discriminant is 4 + 120 = 124, so w = [−2 ± √124]/2 = [−2 ± 2√31]/2 = −1 ± √31.\n\nStep 4: Apply the physical restriction. Since √31 is approximately 5.568, the two roots are approximately 4.568 and −6.568. A physical width must be positive, so reject the negative root. The width is approximately 4.568 m and the length is approximately 6.568 m.\n\nStep 5: Verify. Their product is approximately 30 m². The length exceeds the width by approximately 2 m. The dimensions satisfy both the area equation and the stated relationship. The negative mathematical root is not a physically meaningful width, illustrating why algebraic solutions must be interpreted.\n\n13. Worked example: a linear engineering relationship\n\nA sensor produces an output voltage that follows the calibrated linear relationship V = 0.4T + 1.2, where V is in volts and T is the measured temperature in degrees Celsius over the sensor's stated operating range. Determine the temperature when the output is 5.2 V.\n\nSubstitute V = 5.2: 5.2 = 0.4T + 1.2. Subtract 1.2 from both sides: 4.0 = 0.4T. Divide by 0.4: T = 10. The temperature is 10 °C. The slope 0.4 represents a change of 0.4 V per degree Celsius, while the intercept 1.2 V is the predicted output at 0 °C according to this calibration model.\n\nA model should only be used within its validated operating range. A linear equation may fit a sensor over a limited range but fail outside that range. Algebra can calculate an extrapolated value, but the calculation alone does not prove the sensor behaves linearly beyond the calibration data. This is an important difference between mathematical manipulation and engineering validation.\n\n14. Common errors in algebraic modeling\n\nA frequent error is failing to define a variable. A symbol used without a meaning or unit makes the solution difficult to check and may lead to a mismatch between the equation and the physical quantity. Define variables before writing the model. A second error is confusing a coefficient with a separate additive term. In 7x + 4, the coefficient 7 multiplies x, while 4 is added. The expression is not 7(x + 4).\n\nAnother error is translating “less than” phrases in the wrong order. “Eight less than a number” is x − 8. “A number is less than eight” is x < 8. These sentences describe different mathematical relationships. When uncertain, test the translation with a simple value and read the equation aloud. Parentheses are also essential when a phrase applies to a complete sum or difference.\n\nA third error is cancelling terms across addition. In (x + 4)/x, the x in the numerator cannot simply be cancelled with the x in the denominator because the numerator is a sum. The expression may be separated as x/x + 4/x = 1 + 4/x for x ≠ 0, but it is not equal to 4. Cancellation applies to common factors, not individual terms within sums. Factoring may be necessary before a common factor can be cancelled.\n\nA fourth error is losing a negative sign during distribution. The expression −3(x − 2) equals −3x + 6. A fifth error is dividing by a quantity that may be zero without recording the restriction. A sixth error is accepting an answer without substituting it into the original equation. Substitution is one of the simplest and most effective checks available.\n\n15. Engineering modeling: from words to equations\n\nA practical algebraic model begins with a clear statement of the system boundary. Decide what is included and what is outside the calculation. For a cost model, the boundary might include setup and material costs but exclude tax and delivery. For a fluid system, the boundary might be a pipe segment between two measurement points. For a production model, the boundary might include one work shift but not downtime outside that shift. If the boundary is vague, the equation may omit important effects or count them twice.\n\nNext identify assumptions. A linear cost model may assume a constant cost per unit. A speed calculation may assume constant average speed over the measured interval. A rectangular area model assumes right angles and straight sides. Assumptions simplify reality so that a mathematical relationship can be developed, but they also limit where the result is reliable. State assumptions explicitly and revisit them when the result seems unreasonable.\n\nThen identify inputs, outputs, and constraints. Inputs are known or selected values; outputs are the quantities calculated by the model. Constraints describe permitted values or relationships. A design may minimize cost subject to strength, size, and safety requirements. Algebraic equations describe relationships, while inequalities describe limits. Many engineering problems combine both.\n\nFinally, validate the model. Check dimensions, units, boundary conditions, and limiting cases. If a model predicts zero cost when production is zero but a setup fee should still be paid, the equation is missing a fixed-cost term. If a predicted area becomes negative for positive dimensions, the model or algebra is wrong. If a calculated voltage is outside the component rating, the design may violate a constraint even though the equation was solved correctly.\n\n16. Practice problems\n\nProblem 1. In the expression 9p − 4 + 2p, identify the variable, coefficients, constant term, and simplify the expression.\n\nProblem 2. Translate the statement “the total of three equal lengths and an additional 0.8 m is 5.3 m” into an equation. Determine each length.\n\nProblem 3. A service provider charges ₱500 as a call-out fee and ₱150 per hour. Write a cost model C in terms of hours h. Calculate the cost for 3.5 hours.\n\nProblem 4. Rearrange P = IV to make I the subject. State the restriction needed for the rearrangement.\n\nProblem 5. A rectangular panel has width w and length 3w. Write an expression for its area and determine the area when w = 0.75 m.\n\nProblem 6. A tank contains 240 L of water and drains at a constant rate of 8 L/min. Write a model for the remaining volume after t minutes. Determine when the model predicts an empty tank and state the valid time interval.\n\nProblem 7. Simplify 5(2x − 3) − 2(x + 4).\n\nProblem 8. A technician's measured resistance is R = 18.0 Ω and current is I = 0.50 A. Using V = IR, calculate voltage and show the unit cancellation or unit multiplication.\n\nProblem 9. A project has a budget limit of ₱75,000. Fixed costs are ₱15,000 and each unit costs ₱2,400. Form an inequality and determine the maximum whole number of units.\n\nProblem 10. Explain why the negative root of a quadratic model for a physical width may need to be rejected, even when it satisfies the equation.\n\n17. Fully explained practice solutions\n\nSolution 1. The variable is p. The coefficients are 9 and 2, and the constant term is −4. Combine like terms: 9p + 2p − 4 = 11p − 4. The terms 9p and 2p are like terms because both contain p to the first power.\n\nSolution 2. Let x represent each equal length in metres. Three equal lengths have total length 3x. Add 0.8 m and set the result equal to 5.3 m: 3x + 0.8 = 5.3. Subtract 0.8: 3x = 4.5. Divide by 3: x = 1.5 m. Check: 1.5 + 1.5 + 1.5 + 0.8 = 5.3 m.\n\nSolution 3. The fixed call-out fee is ₱500 and the variable charge is ₱150 for every hour. Therefore C = 500 + 150h. For h = 3.5, C = 500 + 150(3.5) = 500 + 525 = ₱1,025. The result assumes the provider charges proportionally for a fractional hour; a real tariff may instead round time to billing increments.\n\nSolution 4. Start with P = IV. Divide both sides by V to obtain I = P/V. This requires V ≠ 0. If V = 0, division by V is undefined and the original equation must be interpreted directly.\n\nSolution 5. The area is A = LW. Since L = 3w and W = w, A = 3w × w = 3w². For w = 0.75 m, A = 3(0.75 m)² = 3(0.5625 m²) = 1.6875 m².\n\nSolution 6. The initial volume is 240 L and the volume decreases by 8 L each minute. The model is V(t) = 240 − 8t. Set V(t) = 0: 240 − 8t = 0, so t = 30 min. The model is physically valid for 0 ≤ t ≤ 30 min if the tank begins full and drains at the stated constant rate. After 30 minutes, the algebraic expression becomes negative, but a negative remaining water volume is not physically meaningful.\n\nSolution 7. Distribute each multiplier: 5(2x − 3) = 10x − 15 and −2(x + 4) = −2x − 8. Combine: 10x − 15 − 2x − 8 = 8x − 23.\n\nSolution 8. V = IR = (0.50 A)(18.0 Ω) = 9.0 A·Ω. Since one ohm is one volt per ampere, A·Ω = A·(V/A) = V. Thus V = 9.0 V.\n\nSolution 9. Let n be the number of whole units. Total cost is 15,000 + 2,400n and must not exceed 75,000. Write 15,000 + 2,400n ≤ 75,000. Subtract 15,000: 2,400n ≤ 60,000. Divide by 2,400: n ≤ 25. The maximum whole number is 25 units. At 25 units, the cost is exactly ₱75,000.\n\nSolution 10. A quadratic equation can have two real roots because the algebraic relationship may be symmetric or may intersect the horizontal axis at two points. The physical variable may have an additional domain restriction. Width is a nonnegative geometric dimension, so a negative root does not represent a valid width. The solver should show the root, identify the restriction, and explain why the root is rejected rather than silently deleting it.\n\n18. Section review and mastery standard\n\nBefore moving to the next section, a student should be able to define variables, constants, coefficients, parameters, terms, expressions, equations, identities, formulas, and inequalities. The student should translate verbal statements into equations, simplify expressions using the distributive property, combine like terms, apply the order of operations, solve simple equations while preserving equality, rearrange common engineering formulas, and check dimensional consistency.\n\nA complete solution should show the variable definition, known information, governing relationship, algebraic steps, substituted values, units, final result, and a reasonableness check. In engineering, the final numerical answer is only one part of the solution. The model must represent the real situation, the algebra must preserve equivalence, and the result must satisfy physical restrictions and design constraints.\n\nUse this section as a working reference rather than memorizing isolated rules. When facing a new problem, return to the same sequence: define what is unknown, identify what is known, translate the relationship, manipulate the equation carefully, check the dimensions, and interpret the result. These habits form the foundation for later work in functions, trigonometry, calculus, mechanics, circuits, fluid systems, and engineering design.",
      ["Learning target: define algebraic quantities and translate engineering statements into mathematical models.", "Mastery check: simplify expressions, solve linear equations, rearrange formulas, and verify units.", "Assessment standard: show variable definitions, assumptions, algebraic steps, units, and a reasonableness check."],
      ["OpenStax, College Algebra, sections on algebraic expressions and equations.", "Blair, Sullivan & Sullivan, College Algebra, Pearson.", "Hibbeler, R. C., Engineering Mechanics: Statics, Pearson."]),
    makeSection("Chapter 1.2 — Real numbers, intervals, and order",
      "REAL NUMBERS, INTERVALS, AND ORDER\n\n1. Why the real number system matters\n\nEngineering quantities are represented by numbers, but engineering decisions depend on how those numbers relate to one another. A designer may need to determine whether a measured beam length is within tolerance, whether a motor temperature is below its maximum rating, whether a pressure is inside an operating range, or whether a calculated load exceeds a permitted value. Each decision involves comparison, equality, distance, or a range of acceptable values. The real number system provides the mathematical language for these tasks.\n\nThe real number line represents every real number as a point. Values increase as one moves to the right and decrease as one moves to the left. Zero separates positive and negative values. A positive value may represent a magnitude measured in a chosen positive direction; a negative value may represent an opposite direction, a deficit relative to a reference, or a value below a chosen datum. The sign must be interpreted from the variable definition. For example, a displacement of −3 m may be perfectly meaningful if rightward motion was defined as positive. A physical length of −3 m, however, is not ordinarily meaningful.\n\nThe real number line is continuous. Between any two different real numbers there are infinitely many other real numbers. This property is appropriate for many measured quantities: a pipe diameter can lie between 20 mm and 21 mm, a voltage can vary continuously over an interval, and a temperature can take values between two readings. Some engineering quantities are not continuous. The number of bolts, workers, or manufactured units is a count and is normally an integer. A mathematical model must reflect the type of quantity being represented.\n\nA numerical result is incomplete without context. The value 12 could mean 12 metres, 12 seconds, 12 kilopascals, or 12 units. A valid engineering solution identifies the quantity, its unit, the reference direction where relevant, and the conditions under which the result applies. This chapter develops the number classifications and comparison tools used to state such conditions precisely.\n\n2. The main classifications of real numbers\n\nNatural numbers are counting numbers. Many courses define them as 1, 2, 3, and so on; some conventions include zero. When the distinction affects a problem, state which convention is being used. Whole numbers commonly include zero and all positive integers. Integers include positive whole numbers, zero, and negative whole numbers. Examples include −9, −2, 0, 4, and 27. Integers are used for counts with direction or sign, indexed positions, and quantities measured relative to a reference.\n\nA rational number is any number that can be written as p/q, where p and q are integers and q is not zero. Examples include 3/5, −7/4, 8, 0.25, and 0.666…. Every integer is rational because it can be written with denominator 1. A rational decimal either terminates or repeats in a fixed pattern. For example, 0.125 = 1/8 terminates, while 0.272727… = 27/99 repeats. A repeating decimal is an exact representation when the repeating pattern continues indefinitely.\n\nAn irrational number cannot be expressed as a ratio of two integers. Its decimal expansion neither terminates nor repeats periodically. Familiar examples include √2, √3, π, and e. Irrational numbers arise naturally in geometry, trigonometry, exponential models, and physical laws. The diagonal of a unit square has length √2, while the circumference of a circle is expressed using π. These values are exact mathematical quantities even when calculations use decimal approximations.\n\nThe rational and irrational numbers together form the real numbers. Every real number is in exactly one of these two categories. A radical sign does not automatically make a number irrational. For instance, √25 = 5, which is an integer and therefore rational. Simplify radicals before classifying them. By contrast, √7 is irrational because 7 is not a perfect square. Similarly, 0.4 is rational because it equals 2/5, while π is irrational.\n\nComplex numbers extend the number system beyond the real line. They have the form a + bi, where a and b are real and i² = −1. Complex numbers are essential in subjects such as AC circuit analysis, signals, and control systems. However, ordinary greater-than and less-than comparisons are not defined for complex numbers in the same way they are for real numbers. This chapter concentrates on real values and their order.\n\n3. Exact values, decimal approximations, and precision\n\nAn exact value is expressed without replacing it by an approximation. For example, π, √2, and 1/3 are exact forms. Decimal approximations provide a finite representation suitable for calculation or reporting. The value π ≈ 3.14159 is approximate; it is not equal to π. The symbol ≈ communicates approximation, while = communicates exact equality.\n\nRounding too early can introduce avoidable error. Suppose a calculation uses π several times. Replacing π with 3.14 at the beginning may produce a slightly different final answer from carrying π through the calculation and rounding only once at the end. In a long calculation, small rounding differences can accumulate. Retain exact fractions and symbolic values when practical, or keep sufficient guard digits until the final reporting step.\n\nPrecision is not the same as accuracy. Precision concerns the fineness or repeatability of a reported measurement; accuracy concerns closeness to the true or accepted value. A digital display reading 12.4 mm does not imply that the dimension is known exactly to unlimited decimal places. The instrument resolution, calibration, measurement procedure, and environment influence what can be concluded. A value near a design limit may require more careful measurement than a value comfortably inside the permitted range.\n\nSignificant figures and rounding rules are often taught in introductory science and engineering. The appropriate reporting convention may depend on a course, laboratory procedure, project specification, or applicable standard. Do not invent precision that the measurement does not support. Keep calculations sufficiently precise, then report the result using the required convention and unit.\n\n4. Comparing real numbers and order properties\n\nThe statement a < b means a is less than b; on the number line, a is to the left of b. The statement a > b means a is greater than b. The symbols a ≤ b and a ≥ b include equality. Thus x < 5 excludes 5, whereas x ≤ 5 includes 5. This small symbol difference can change whether a design exactly at its limit is accepted.\n\nFor any two real numbers a and b, exactly one of these statements is true: a < b, a = b, or a > b. This is called the trichotomy property. The order relation is transitive: if a < b and b < c, then a < c. These properties allow comparisons to be chained. If a measured thickness is greater than the minimum requirement and the maximum requirement is greater than the measurement, the measured thickness is between the two limits.\n\nAdding the same real number to both sides of an inequality preserves its direction. If a < b, then a + c < b + c. Subtracting the same number also preserves direction because subtraction is addition of the opposite. Multiplication by a positive number preserves direction, as does division by a positive number. For example, if x < 4, then 3x < 12. Dividing 3x < 12 by 3 gives x < 4.\n\nMultiplication or division by a negative number reverses the inequality direction. For example, −2x < 10. Dividing both sides by −2 gives x > −5. The reversal is necessary because multiplication by a negative number reflects the number line. Positive values become negative, negative values become positive, and left-right order reverses. A useful check is to test x = 0 in the original inequality: 0 < 10 is true, and zero belongs to x > −5. It does not belong to the incorrect result x < −5.\n\nMultiplying an inequality by zero does not preserve an equivalent solution set. For example, multiplying x < 4 by zero gives 0 < 0, which is false and loses the original information. Dividing by zero is undefined. Therefore, every algebraic operation used to solve an inequality must be checked for whether it preserves equivalence and whether the operation is defined.\n\n5. Compound inequalities and interval notation\n\nA compound inequality combines two or more comparisons. The statement 2 < x < 7 means x is greater than 2 and less than 7 simultaneously. It is read as “x is between 2 and 7, excluding both endpoints.” The statement −3 ≤ x ≤ 5 includes both endpoints. A compound inequality can be solved by performing the same operation on all three parts. For example, −2 < 3x + 1 ≤ 10. Subtract 1 throughout to obtain −3 < 3x ≤ 9. Divide throughout by positive 3: −1 < x ≤ 3.\n\nInterval notation gives a compact way to describe a continuous set of real numbers. Parentheses indicate excluded endpoints; square brackets indicate included endpoints. The interval (2, 7) contains all real numbers greater than 2 and less than 7 but excludes 2 and 7. The interval [2, 7] includes both endpoints. The interval [2, 7) includes 2 but excludes 7. The interval (2, 7] excludes 2 but includes 7.\n\nA strict inequality x > 4 is represented by (4, ∞). The inequality x ≥ 4 is represented by [4, ∞). The inequality x < 6 is represented by (−∞, 6), and x ≤ 6 is represented by (−∞, 6]. Infinity is not a real number that can be reached and included, so an infinite endpoint always uses a parenthesis. The entire real line is (−∞, ∞).\n\nA union combines sets. For example, x ≤ −2 or x ≥ 4 is represented by (−∞, −2] ∪ [4, ∞). The symbol ∪ means that a value may belong to either interval. An intersection represents values common to both sets. If a quantity must satisfy x ≥ 1 and x ≤ 8, the intersection is [1, 8]. A number-line sketch is a useful verification: use a filled dot for an included endpoint, an open dot for an excluded endpoint, and shade the permitted region.\n\n6. Translating engineering limits into inequalities\n\nEngineering specifications commonly use phrases that correspond to inequality symbols. “At least 50” means x ≥ 50. “Greater than 50” means x > 50. “At most 50” and “no more than 50” mean x ≤ 50. “Less than 50” means x < 50. “Between 10 and 20, inclusive” means 10 ≤ x ≤ 20. “Strictly between 10 and 20” means 10 < x < 20.\n\nThe words inclusive and exclusive should never be ignored. A maximum rated pressure of 250 kPa may be expressed as p ≤ 250 kPa if the rating permits operation at the stated value. A requirement to remain below 250 kPa is p < 250 kPa. The actual specification or applicable safety rule determines whether the boundary is allowed. When wording is ambiguous, do not guess; consult the governing document or responsible engineer.\n\nSuppose a component must operate at temperatures from 15 °C through 45 °C, inclusive. Let T be the operating temperature. The requirement is 15 ≤ T ≤ 45 °C, represented by [15, 45] °C. If the component must remain strictly below 45 °C, the upper endpoint becomes open: [15, 45) °C, assuming the lower limit remains inclusive.\n\nA count introduces another restriction. If a production line must manufacture at least 40 and no more than 55 units, then 40 ≤ n ≤ 55 and n must be an integer. The interval [40, 55] by itself contains non-integer real values such as 42.5, but those values are not valid production counts. The complete model therefore includes both the interval restriction and the integer condition.\n\n7. Absolute value as distance\n\nThe absolute value of a real number is its distance from zero. It is never negative. If x ≥ 0, then |x| = x; if x < 0, then |x| = −x. Thus |7| = 7 and |−7| = 7. Absolute value removes the sign while retaining magnitude.\n\nThe expression |x − a| represents the distance between x and a on the number line. Therefore, |x − a| < r, where r is positive, means x is less than r units away from a. This is equivalent to a − r < x < a + r. If the inequality is |x − a| ≤ r, the equivalent interval is [a − r, a + r]. The strict version excludes the endpoints; the inclusive version includes them.\n\nFor example, |x − 20| ≤ 0.5 means that x is within 0.5 units of 20. Subtracting and adding the tolerance gives 19.5 ≤ x ≤ 20.5. If x is a measured diameter in millimetres, the acceptable interval is [19.5, 20.5] mm. This form is useful because it expresses a tolerance as a maximum permitted deviation from a target.\n\nAn absolute-value inequality with a greater-than sign describes values outside a central interval. The statement |x − 3| > 2 means x is more than 2 units away from 3. Therefore x < 1 or x > 5, represented by (−∞, 1) ∪ (5, ∞). Do not confuse this with |x − 3| < 2, which describes the central interval (1, 5).\n\n8. Worked example: classify numbers correctly\n\nClassify −12, 0, 5/8, √36, √7, and 0.181818… as rational or irrational. Identify all integers.\n\nFirst, −12 is an integer. It can be written as −12/1, so it is rational. Zero is an integer and rational because it can be written as 0/1. The fraction 5/8 is rational by definition. Next simplify √36: it equals 6, so it is an integer and rational. The number √7 is irrational because 7 is not a perfect square and its square root cannot be expressed as a ratio of integers. Finally, 0.181818… is a repeating decimal. A repeating decimal is rational; in this case it equals 18/99, which simplifies to 2/11. The integers are −12, 0, and 6.\n\nThe important method is to use definitions rather than appearance. A fraction is rational, but a decimal can also be rational. A radical can simplify to an integer. A repeating decimal is rational even when it has infinitely many digits. Classification is about whether a number can be expressed as a ratio of integers, not whether it contains a decimal point or radical symbol.\n\n9. Worked example: solve an inequality and verify the result\n\nSolve 5 − 4x ≤ 17 and write the answer in interval notation.\n\nSubtract 5 from both sides: −4x ≤ 12. Divide both sides by −4. Because the divisor is negative, reverse the inequality: x ≥ −3. The interval notation is [−3, ∞).\n\nCheck a value inside the proposed solution, such as x = 0. The original expression becomes 5 − 4(0) = 5, and 5 ≤ 17 is true. Check a value outside the solution, such as x = −5. The expression becomes 5 − 4(−5) = 25, and 25 ≤ 17 is false. The checks support the solution and help catch an incorrect inequality direction.\n\n10. Worked example: interpret a manufacturing tolerance\n\nA machined pin has a target diameter of 12.00 mm. The specification permits a deviation of no more than 0.03 mm. Express the requirement using absolute value and interval notation.\n\nLet d be the measured diameter in millimetres. The deviation from the target is d − 12.00. “No more than 0.03 mm” means the magnitude of the deviation is at most 0.03, so |d − 12.00| ≤ 0.03. This gives −0.03 ≤ d − 12.00 ≤ 0.03. Add 12.00 throughout: 11.97 ≤ d ≤ 12.03. The interval is [11.97, 12.03] mm.\n\nBoth endpoints are included because the phrase “no more than” permits a deviation equal to 0.03 mm. If the specification instead said “less than 0.03 mm,” the inequality would be strict and the interval would be (11.97, 12.03) mm. In an actual inspection process, measurement uncertainty and the applicable acceptance rule may also affect the conformity decision. The tolerance interval and measurement uncertainty are different concepts.\n\n11. Worked example: combine operating constraints\n\nA pump is approved to operate only when its inlet pressure p is at least 120 kPa and its outlet pressure reading is no greater than 250 kPa. For this simplified operating-range problem, let p represent the pressure being checked against both limits. Write the permitted interval and determine whether readings of 118 kPa, 120 kPa, 184 kPa, 250 kPa, and 253 kPa satisfy the stated range.\n\n“At least 120” gives p ≥ 120. “No greater than 250” gives p ≤ 250. Both conditions must be true at the same time, so 120 ≤ p ≤ 250, or [120, 250] kPa. The reading 118 kPa is below the lower limit and fails. The reading 120 kPa is exactly at the inclusive lower limit and passes. The reading 184 kPa is between the limits and passes. The reading 250 kPa is exactly at the inclusive upper limit and passes. The reading 253 kPa exceeds the upper limit and fails.\n\nThe wording determines endpoint inclusion. If either boundary is defined as a strict limit by the governing specification, the interval must be adjusted accordingly. This example is a mathematical interpretation of the stated range, not a substitute for checking a pump manufacturer's actual operating envelope or safety procedure.\n\n12. Worked example: solve an absolute-value inequality\n\nSolve |3x − 6| < 9.\n\nThe absolute-value inequality states that the expression inside the absolute-value bars lies between −9 and 9: −9 < 3x − 6 < 9. Add 6 to all three parts: −3 < 3x < 15. Divide all parts by positive 3: −1 < x < 5. The interval is (−1, 5).\n\nTo check, choose x = 2. Then |3(2) − 6| = |0| = 0, and 0 < 9 is true. At x = −1, the absolute value is |−3 − 6| = 9, which does not satisfy a strict less-than inequality. At x = 5, the absolute value is |15 − 6| = 9, which also fails. The endpoints are therefore correctly excluded.\n\n13. Domain restrictions and physical meaning\n\nA domain is the set of input values for which an expression or model is defined. Algebraic manipulation must respect domain restrictions. A denominator cannot equal zero. A real square root requires a nonnegative radicand. A real logarithm requires a positive argument. A physical model may add restrictions such as nonnegative length, nonnegative mass, positive absolute temperature, or integer production count.\n\nConsider a model that gives a candidate length L = −2.4 m. Do not automatically change it to 2.4 m. First determine what L means. If L is a signed coordinate difference, the negative sign may indicate direction and may be valid. If L is defined as the physical length of a beam, the negative value is not physically meaningful. It may indicate that a coordinate direction was chosen opposite to the actual direction, that the variable was defined incorrectly, or that the model assumptions need review.\n\nA similar distinction applies to time. A time variable measured relative to a chosen starting event may be negative if it refers to an event before that reference. A duration between two events is normally nonnegative. The mathematical sign is interpreted through the definition of the variable, not through a universal rule that every engineering variable must be positive.\n\nA physical model may only be valid over a limited interval. A linear approximation for a sensor may work over its calibration range but fail outside it. A drainage equation may predict a negative remaining volume after the tank has emptied; the formula must be restricted to the time interval during which the model applies. Domain restrictions are part of the model, not optional comments after the calculation.\n\n14. Common errors and how to prevent them\n\nError 1: Reversing an inequality during addition or subtraction. Adding or subtracting the same value from both sides does not reverse the inequality. Reversal occurs when multiplying or dividing by a negative number. Write down the operation and check its sign before deciding whether to reverse.\n\nError 2: Forgetting endpoint inclusion. A strict inequality uses an open endpoint; an inclusive inequality uses a closed endpoint. Translate the words “at least,” “at most,” “more than,” and “less than” carefully. A number line sketch makes the choice visible.\n\nError 3: Using a square bracket with infinity. Infinity is not a real endpoint that can be included. Always use parentheses at infinite ends.\n\nError 4: Assuming every radical is irrational. Simplify the radical first. √49 is 7 and rational; √10 is irrational.\n\nError 5: Treating every decimal as irrational. Terminating decimals and repeating decimals are rational. A decimal that neither terminates nor repeats is irrational.\n\nError 6: Confusing tolerance with uncertainty. Tolerance defines the permitted range of a product or process value. Measurement uncertainty describes the doubt associated with the measurement. They can both matter in inspection, but they are not interchangeable.\n\nError 7: Ignoring units. An interval for pressure should carry pressure units; an interval for length should carry length units. Do not add or compare physically incompatible quantities.\n\nError 8: Accepting a mathematically valid but physically impossible result. Check the variable definition, domain, and model assumptions. Explain why a root is rejected rather than silently deleting it.\n\n15. A systematic method for real-number and interval problems\n\nBegin by defining the quantity and its unit. Identify whether it is continuous, discrete, signed, or constrained to be nonnegative. Translate the words of the problem into comparison symbols. Mark whether each boundary is included. Solve the inequality using operations that preserve equivalence, reversing the direction only when multiplying or dividing by a negative number. Convert the result to interval notation. If the solution has more than one interval, sketch a number line. Test a value inside the proposed solution and a value outside it. Finally, interpret the result in context and state any domain restrictions.\n\nThis method is useful because it separates mathematical manipulation from engineering interpretation. The algebra determines the candidate set of values. The context determines which values are physically meaningful and permitted. Both are required for a complete answer.\n\n16. Practice problems\n\n1. Classify −15, 0.4, √64, √13, 7/9, and 0.121212… as rational or irrational. Identify the integers.\n2. Solve 8 − 5x > 23 and express the result in interval notation.\n3. Solve −4 ≤ 2x + 6 < 14.\n4. Express x ≥ −3 and x < 5 as one interval.\n5. Write |d − 25| ≤ 0.08 as a compound inequality and interval, where d is measured in millimetres.\n6. Solve |2x + 4| ≥ 10.\n7. A controller is permitted to operate between 10 °C and 38 °C, inclusive. Write the range as an inequality and interval.\n8. Explain why a negative result for a signed displacement may be valid while a negative physical diameter is not.\n9. Give one rational terminating decimal, one rational repeating decimal, and one irrational number.\n10. Explain the difference between an acceptable tolerance interval and the uncertainty of a measuring instrument.\n11. A production run must contain at least 125 and no more than 180 completed units. State the inequality and the additional restriction on the variable.\n12. Solve −3 < 2 − 4x ≤ 14 and show the interval endpoints.\n\n17. Fully explained practice solutions\n\n1. −15 is an integer and rational because it equals −15/1. The decimal 0.4 equals 2/5 and is rational. √64 = 8, so it is an integer and rational. √13 is irrational because 13 is not a perfect square. 7/9 is rational. The repeating decimal 0.121212… is rational; it equals 12/99, or 4/33. The integers are −15 and 8.\n\n2. Start with 8 − 5x > 23. Subtract 8: −5x > 15. Divide by −5 and reverse the inequality: x < −3. The interval is (−∞, −3).\n\n3. Subtract 6 throughout: −10 ≤ 2x < 8. Divide throughout by positive 2: −5 ≤ x < 4. The interval is [−5, 4).\n\n4. The value must satisfy both conditions. It is at least −3 and strictly less than 5, so −3 ≤ x < 5. The interval is [−3, 5).\n\n5. The absolute-value statement means the deviation from 25 mm is no more than 0.08 mm. Thus −0.08 ≤ d − 25 ≤ 0.08. Add 25: 24.92 ≤ d ≤ 25.08 mm. The interval is [24.92, 25.08] mm.\n\n6. |2x + 4| ≥ 10 means 2x + 4 ≤ −10 or 2x + 4 ≥ 10. The first branch gives 2x ≤ −14, so x ≤ −7. The second gives 2x ≥ 6, so x ≥ 3. The solution is (−∞, −7] ∪ [3, ∞).\n\n7. Let T be the temperature. Inclusive limits give 10 ≤ T ≤ 38. The interval is [10, 38] °C.\n\n8. A signed displacement records direction relative to a chosen positive axis, so a negative value can indicate motion in the opposite direction. A diameter is a physical size and is nonnegative. A negative calculated diameter therefore signals a variable-definition, model, or calculation issue rather than a physically valid size.\n\n9. A terminating rational decimal is 0.75 = 3/4. A repeating rational decimal is 0.333… = 1/3. An irrational example is √2 or π.\n\n10. A tolerance interval defines the permitted actual values for a product or process. Measurement uncertainty describes the range of doubt associated with a measured result. A conformity decision may need to account for both, but one does not replace the other.\n\n11. Let n be the number of completed units. The range is 125 ≤ n ≤ 180. Because n counts completed units, n must also be an integer.\n\n12. Start with −3 < 2 − 4x ≤ 14. Subtract 2 throughout: −5 < −4x ≤ 12. Divide by −4, reversing both inequality directions: 5/4 > x ≥ −3. Reorder from least to greatest: −3 ≤ x < 5/4. The interval is [−3, 1.25).\n\n18. Section mastery checklist\n\nYou should now be able to distinguish natural numbers, whole numbers, integers, rational numbers, irrational numbers, and real numbers; explain exact values and decimal approximations; compare real numbers; solve inequalities; apply the negative-multiplier reversal rule; use compound inequalities and interval notation; interpret absolute value as distance; translate engineering tolerances; and explain why domains and physical restrictions matter.\n\nA complete engineering solution should state the variable and unit, identify the relevant limits, show the inequality operations, identify endpoint inclusion, present interval notation, and interpret the result in context. When a result is outside the physical domain, explain why. When a measured value is close to a limit, recognize that measurement uncertainty and the governing inspection procedure may matter.\n\nThese ideas support later work in algebra, functions, calculus, mechanics, electrical circuits, fluid systems, surveying, manufacturing, and design. Inequalities describe safe operating regions, intervals describe permitted values, and absolute value describes deviation from a target. Mastering these tools now makes later engineering calculations clearer and more reliable.",
      ["Learning target: classify real numbers, compare values, solve inequalities, and represent solution sets with intervals.", "Mastery check: translate engineering limits, use absolute value for tolerances, and apply domain restrictions.", "Assessment standard: show endpoint inclusion, units, solution checks, and physical interpretation."],
      ["OpenStax, College Algebra, sections on real numbers, inequalities, and absolute value.", "Blair, Sullivan & Sullivan, College Algebra, Pearson.", "NIST, Guide to the SI, for measurement units and quantity conventions."]),
    makeSection("Chapter 1.3 — Laws of exponents and scientific notation",
      "EXPONENTS, POWERS, AND SCIENTIFIC NOTATION\n\n1. Why exponent notation matters\n\nEngineering calculations regularly involve quantities that differ by many orders of magnitude. A structural load may be measured in millions of newtons, while a coating thickness may be measured in millionths of a metre. Writing every zero makes calculations difficult to read and increases the chance of misplaced decimal points. Exponent notation provides a compact way to represent repeated multiplication and powers of ten. It is used in mechanics, electronics, materials science, fluid mechanics, chemistry, computing, and numerical analysis.\n\nFor a nonzero number a, the expression aⁿ means that a is multiplied by itself n times when n is a positive integer. Thus 2⁴ = 2 × 2 × 2 × 2 = 16. The number a is the base and n is the exponent. The exponent tells how many equal factors appear in the product. It does not mean that the base is multiplied by the exponent: 2⁴ is 16, not 8. This distinction is basic but important when formulas contain several powers.\n\n2. Product rule and quotient rule\n\nWhen two powers have the same base, multiplying them combines their repeated factors. For example, a³a² contains three factors of a followed by two more, so the product is a⁵. In general, aᵐaⁿ = aᵐ⁺ⁿ. The bases must be the same. The expression 2³ × 3² cannot be simplified by adding 3 and 2 because the bases differ.\n\nDivision removes common factors. For a nonzero base, a⁵/a² leaves three factors of a, giving a³. Therefore aᵐ/aⁿ = aᵐ⁻ⁿ, provided a ≠ 0. The exponent difference may be positive, zero, or negative. For example, x⁷/x³ = x⁴, while x²/x⁵ = x⁻³ = 1/x³. Any cancelled factor must be nonzero; if the original denominator could equal zero, that restriction must be recorded.\n\n3. Power raised to a power\n\nThe expression (aᵐ)ⁿ means that the complete power aᵐ is used as a factor n times. For instance, (x²)³ = x² × x² × x² = x⁶. Hence (aᵐ)ⁿ = aᵐⁿ. Parentheses matter: (2x)³ = 8x³, while 2x³ means 2 multiplied by x cubed. These are not the same expression.\n\nThe power of a product distributes to each factor: (ab)ⁿ = aⁿbⁿ. Similarly, (a/b)ⁿ = aⁿ/bⁿ when b is nonzero. It does not distribute across addition: (a+b)² is not a²+b². Expanding gives a²+2ab+b². A reliable check is to substitute simple values. With a=1 and b=2, (a+b)²=9, while a²+b²=5, proving that the incorrect rule cannot be generally true.\n\n4. Zero, negative, and fractional exponents\n\nFor a ≠ 0, a⁰ = 1. This definition is consistent with the quotient rule because a³/a³ = a³⁻³ = a⁰, while any nonzero quantity divided by itself equals one. Zero itself requires care: 0⁰ is not assigned the ordinary value one in elementary algebra because its meaning depends on the mathematical context.\n\nA negative exponent represents a reciprocal: a⁻ⁿ = 1/aⁿ for a ≠ 0. It does not make the value negative. For example, 10⁻³ = 1/1000 = 0.001. A fractional exponent represents a root: a¹/² = √a for nonnegative real a, and aᵐ/ⁿ is interpreted through roots and powers subject to the real-number domain. For example, 27¹/³ = 3. In real arithmetic, an even root of a negative number is not real.\n\n5. Scientific notation\n\nScientific notation expresses a nonzero number as c × 10ⁿ, where 1 ≤ |c| < 10 and n is an integer. The coefficient c contains the significant digits, while the power of ten records the scale. To write 4,850,000 in scientific notation, move the decimal point six places left: 4.85 × 10⁶. To write 0.000072, move it five places right: 7.2 × 10⁻⁵. A large positive exponent indicates a large magnitude; a negative exponent indicates a magnitude smaller than one.\n\nMultiplication in scientific notation is performed by multiplying coefficients and adding exponents. Thus (3 × 10⁴)(2 × 10⁻³) = 6 × 10¹ = 60. For division, divide coefficients and subtract exponents: (8 × 10⁶)/(2 × 10²) = 4 × 10⁴. For addition and subtraction, first express the quantities with the same power of ten. For example, 2.4 × 10³ + 3.1 × 10² = 2.4 × 10³ + 0.31 × 10³ = 2.71 × 10³.\n\n6. Engineering prefixes and unit conversion\n\nSI prefixes are powers of ten attached to units. Kilo means 10³, mega 10⁶, giga 10⁹, milli 10⁻³, micro 10⁻⁶, and nano 10⁻⁹. A millimetre is 10⁻³ metre, a micrometre is 10⁻⁶ metre, and a nanometre is 10⁻⁹ metre. A kilowatt is 10³ watts and a megapascal is 10⁶ pascals. The prefix changes the scale, not the physical dimension.\n\nConvert by replacing the prefix with its power of ten and keeping track of units. For example, 3.6 km = 3.6 × 10³ m = 3600 m. Likewise, 450 μm = 450 × 10⁻⁶ m = 4.50 × 10⁻⁴ m. Do not compare numerical values without checking their units. A value of 5 kN is not the same as 5 N; it is one thousand times larger.\n\n7. Significant digits and reporting\n\nScientific notation also helps communicate measurement precision. The value 2.50 × 10³ has three significant digits, while 2.5 × 10³ has two. A calculated result should not imply a level of precision unsupported by the measurements. Exact conversion factors may be treated differently from measured quantities, and rounding should normally be delayed until the final reported value to avoid accumulating rounding error.\n\n8. Worked applications\n\nA sensor reports a displacement of 0.0000038 m. Moving the decimal six places right gives 3.8 × 10⁻⁶ m, which is 3.8 μm. A motor is rated at 2.4 MW. Since mega means 10⁶, its power is 2.4 × 10⁶ W. A material sample has mass 6.0 × 10⁻³ kg and volume 2.0 × 10⁻⁶ m³. Its density is m/V = (6.0/2.0) × 10⁻³⁻⁽⁻⁶⁾ = 3.0 × 10³ kg/m³. The units simplify to kilograms per cubic metre, as expected.\n\nWhen simplifying any exponent expression, identify the base, write the applicable law, apply it only to matching bases, and state restrictions created by denominators or roots. When converting units, write the conversion factor explicitly so the unwanted unit cancels. These steps make the calculation reviewable and reduce errors.",
      ["Exponent laws are derived from repeated multiplication. Product: aᵐaⁿ=aᵐ⁺ⁿ. Quotient: aᵐ/aⁿ=aᵐ⁻ⁿ for a≠0. Power: (aᵐ)ⁿ=aᵐⁿ. Product power: (ab)ⁿ=aⁿbⁿ. Quotient power: (a/b)ⁿ=aⁿ/bⁿ for b≠0.","Zero and negative powers: a⁰=1 and a⁻ⁿ=1/aⁿ for a≠0. A negative exponent means reciprocal, not a negative result. Fractional powers represent roots and require checking the real-number domain.","Scientific notation: c×10ⁿ with 1≤|c|<10. Multiplication adds exponents; division subtracts exponents; addition and subtraction require matching powers of ten first.","Worked example — simplify (4x⁵y²)(−3x²y⁴). Multiply coefficients: 4(−3)=−12. Add exponents of matching bases: x⁵x²=x⁷ and y²y⁴=y⁶. Result: −12x⁷y⁶.","Worked example — simplify (18a⁷b³)/(6a²b⁵). Divide coefficients to obtain 3. Subtract exponents: a⁷⁻²=a⁵ and b³⁻⁵=b⁻². Rewrite the negative exponent as a denominator: 3a⁵/b², with a and b nonzero.","Worked example — evaluate (2.5×10⁶)(4×10⁻³). Multiply coefficients: 2.5×4=10. Add exponents: 6+(−3)=3. Thus 10×10³=1.0×10⁴. Normalize the coefficient so it is at least 1 and less than 10.","Worked example — convert 72 km/h to m/s. Use 72 km/h × (1000 m/1 km) × (1 h/3600 s). Kilometres and hours cancel. The result is 20 m/s. Writing units in the conversion chain exposes an incorrect factor immediately.","Practice — simplify (5m³)(−2m⁴), (p⁸q³)/(p²q⁵), and (3×10⁵)/(6×10²). Answers: −10m⁷; p⁶/q² for q≠0; and 5×10².","Practice — express 0.00000091 m in scientific notation and convert 4.2 GW to watts. Answers: 9.1×10⁻⁷ m and 4.2×10⁹ W.","Common errors include adding exponents when bases differ, distributing a power across a sum, treating a negative exponent as a negative number, and adding scientific-notation values with unlike powers without first aligning place values. Check each transformation against the original expression."],
      ["OpenStax, College Algebra, sections on integer exponents and scientific notation.","NIST, Guide for the Use of the International System of Units (SI), SI prefixes and unit notation."]),
    makeSection("Chapter 1.4 — Polynomials, products, and factoring",
      "POLYNOMIALS, PRODUCTS, AND FACTORING\n\n1. Polynomial expressions and their structure\n\nA polynomial is an algebraic expression formed from a finite sum of terms. In one variable, a polynomial has the form aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀, where the coefficients are constants and the exponents are nonnegative integers. The highest exponent with a nonzero coefficient is the degree. For example, 5x⁴ − 2x² + 7x − 9 is a fourth-degree polynomial. The coefficient of x⁴ is 5, the coefficient of x² is −2, the coefficient of x is 7, and the constant term is −9.\n\nExpressions such as 1/x, √x, and x⁻² are not polynomials in x because they involve a negative exponent, a fractional exponent, or a variable in a denominator. This distinction matters because polynomial expressions have predictable algebraic and graphical properties. Their graphs are continuous curves with no vertical asymptotes caused by a denominator, and their degree determines important features of their end behaviour.\n\n2. Like terms and polynomial operations\n\nLike terms have identical variable parts, including the same exponents on every variable. Thus 4x²y and −7x²y are like terms, but 4x²y and 4xy² are not. Combining like terms is equivalent to adding their coefficients: 4x²y − 7x²y = −3x²y. Terms that are not alike remain separate.\n\nAddition and subtraction are performed by grouping like terms. For example, (3x² + 5x − 4) + (2x² − 8x + 9) becomes 5x² − 3x + 5. When subtracting a polynomial, distribute the negative sign to every term in the second polynomial. Therefore (3x² + 5x − 4) − (2x² − 8x + 9) = x² + 13x − 13. Forgetting to change every sign is a common source of error.\n\nMultiplication uses the distributive property. Multiply each term of one polynomial by every term of the other, then combine like terms. For example, (x+3)(x+5) = x²+5x+3x+15 = x²+8x+15. A binomial multiplied by a trinomial produces six initial products before like terms are combined. Organizing the products in rows or columns helps prevent omissions.\n\n3. Special products\n\nThe square of a sum is (a+b)² = a²+2ab+b². The square of a difference is (a−b)² = a²−2ab+b². The difference of two squares is a²−b² = (a−b)(a+b). These identities are useful for expansion and factoring. The middle term in a perfect-square trinomial is twice the product of the two square roots of the first and last terms.\n\nFor instance, x²+10x+25 is a perfect square because x² and 25 are squares and the middle term is 2(x)(5)=10x. It factors as (x+5)². By contrast, x²+8x+25 is not a perfect-square trinomial because twice x times 5 is 10x, not 8x. Recognizing the pattern prevents forcing an incorrect factorization.\n\n4. Factoring out a greatest common factor\n\nFactoring reverses multiplication. Begin by identifying the greatest common factor (GCF) shared by every term. For 12x³−18x², the numerical GCF is 6 and the smallest shared power of x is x². Therefore 12x³−18x² = 6x²(2x−3). Expanding the result should reproduce the original expression exactly.\n\nA GCF may include a variable factor. For 8a²b + 12ab², the common factor is 4ab, giving 4ab(2a+3b). Always check every term: a factor is common only if it divides all terms. Factoring out a negative GCF can be useful when the leading coefficient is negative because it leaves a positive leading term inside the parentheses.\n\n5. Factoring trinomials\n\nFor a monic quadratic x²+bx+c, find two numbers whose product is c and whose sum is b. For x²+7x+12, the numbers 3 and 4 satisfy both conditions, so the factorization is (x+3)(x+4). For x²−x−12, the numbers −4 and 3 multiply to −12 and add to −1, giving (x−4)(x+3).\n\nWhen the leading coefficient is not one, use the product-sum method or grouping. For 6x²+11x+3, multiply the leading and constant coefficients: 6×3=18. Find two numbers whose product is 18 and sum is 11: 9 and 2. Split the middle term: 6x²+9x+2x+3. Group: 3x(2x+3)+1(2x+3). Factor the common binomial: (3x+1)(2x+3). Expanding verifies the result.\n\n6. Factoring by grouping\n\nGrouping is useful for four-term polynomials. Pair terms so each pair has a common factor, then look for a common binomial. For ax+ay+bx+by, group as a(x+y)+b(x+y), then factor to (a+b)(x+y). The key is choosing pairs that produce the same expression in parentheses. If the binomials differ only by a negative sign, factor out a negative from one group.\n\n7. Solving polynomial equations and the zero-product property\n\nIf a product equals zero, at least one factor must be zero. This is the zero-product property: AB=0 implies A=0 or B=0. It allows a factored polynomial equation to be solved by setting each factor equal to zero. For (x−4)(x+2)=0, the solutions are x=4 and x=−2. Do not set each term of a sum equal to zero; the property applies to a product.\n\nA root is a value that makes a polynomial equal to zero. A repeated factor represents a repeated root. For (x−3)²=0, x=3 is a root of multiplicity two. On a graph, a simple real root often corresponds to the curve crossing the horizontal axis, while a repeated root often corresponds to touching the axis and turning around. The exact graphical behaviour depends on multiplicity.\n\n8. Engineering interpretation\n\nPolynomial models appear in geometry, beam deflection approximations, motion equations, calibration curves, cost models, and optimization. A quadratic expression can describe a simplified projectile trajectory or the area of a design component as a dimension changes. Factoring can expose conditions under which a response becomes zero, reveal design dimensions that satisfy a constraint, or simplify a formula before numerical substitution.\n\nA mathematical root is not automatically a physically acceptable answer. If x represents a length, a negative value may be outside the model's physical domain. If x represents a signed coordinate, negative values may be meaningful. Interpret the variable and the assumptions before rejecting a root. In addition, a polynomial approximation should only be used within the range where its model is valid.\n\n9. Verification and problem-solving practice\n\nAfter expanding or factoring, multiply the factors back together and compare coefficients. After solving an equation, substitute each candidate into the original equation. Keep the expression in exact form as long as practical, especially when fractions or radicals appear. Use decimal approximations only when the problem requests them or when a measured engineering quantity requires a numerical report.",
      ["A polynomial has nonnegative integer exponents. Its degree is the greatest exponent with a nonzero coefficient. Terms are like terms only when their complete variable parts and exponents match.","Addition and subtraction: arrange like powers and combine coefficients. When subtracting a polynomial, distribute the minus sign through every term before combining.","Multiplication: apply the distributive property to every pair of terms. Special products include (a+b)²=a²+2ab+b², (a−b)²=a²−2ab+b², and a²−b²=(a−b)(a+b).","Factoring checklist: first take out the GCF; then inspect for a difference of squares or perfect-square trinomial; then try trinomial factoring or grouping. Verify by expansion.","Worked example — factor 15x³−20x². The GCF is 5x². Divide each term by it: 15x³/(5x²)=3x and −20x²/(5x²)=−4. Result: 5x²(3x−4).","Worked example — factor x²−2x−15. Find two integers whose product is −15 and sum is −2: −5 and 3. Therefore x²−2x−15=(x−5)(x+3). Setting the polynomial to zero gives x=5 or x=−3.","Worked example — solve 3x²+2x−8=0. Factor as (3x−4)(x+2)=0. Thus x=4/3 or x=−2. Substitution into the original equation confirms both values.","Worked example — factor 4y²−25. Recognize a difference of squares: (2y)²−5². The factors are (2y−5)(2y+5).","Practice — expand (2x−3)(x+4). Answer: 2x²+5x−12. Factor 2x²+7x+3. Answer: (2x+1)(x+3).","Practice — solve x²−6x+8=0. Factor to (x−2)(x−4)=0, so x=2 or x=4. Explain whether both roots are acceptable if x represents a positive physical length; the model's definition determines the answer.","Frequent errors: combining unlike terms, forgetting a negative sign during subtraction, omitting a cross-product when multiplying, and stopping after taking out a common factor when another factorization is possible."],
      ["OpenStax, College Algebra, polynomial expressions, products, and factoring.","Blitzer, Precalculus, polynomial functions and algebraic techniques."]),
    makeSection("Chapter 1.5 — Rational expressions and equations",
      "RATIONAL EXPRESSIONS AND EQUATIONS\n\n1. Meaning and domain of a rational expression\n\nA rational expression is a quotient in which the numerator and denominator are polynomials. Examples include (x+2)/(x−3), (x²−1)/(x+4), and 5/(2x). A rational expression is defined only where its denominator is nonzero. This restriction is part of the original expression and must be recorded before simplifying or solving.\n\nFor (x²−9)/(x²−3x), factor the numerator and denominator: [(x−3)(x+3)]/[x(x−3)]. The common factor x−3 may be cancelled, giving (x+3)/x. However, the original denominator x(x−3) is zero when x=0 or x=3. Both values remain excluded even though x−3 no longer appears in the simplified denominator. Cancellation changes the form, not the original domain.\n\n2. Factoring and simplifying\n\nTo simplify a rational expression, factor the numerator and denominator completely, identify common factors, and cancel only entire factors. A term is not a factor merely because it appears in both numerator and denominator. For example, (x+2)/x cannot be simplified by cancelling the x terms; the numerator is a sum, not a product containing x as a factor.\n\nConsider (x²−4)/(x²+x−2). Factor the numerator as (x−2)(x+2) and the denominator as (x+2)(x−1). The common factor x+2 cancels, leaving (x−2)/(x−1). The original denominator is zero at x=−2 and x=1, so both values are excluded. The simplified expression alone would show only x≠1; the original restriction x≠−2 must be retained separately.\n\n3. Multiplication and division\n\nTo multiply rational expressions, factor first, cancel common factors across the product, and multiply what remains. For example, [(x²−4)/(x²+3x+2)] × [(x+1)/(x−2)] becomes [(x−2)(x+2)/((x+1)(x+2))] × [(x+1)/(x−2)]. After cancelling factors, the product is 1, subject to all restrictions from the original denominators and the divisor expression.\n\nTo divide by a rational expression, multiply by its reciprocal. The divisor must not equal zero. For example, (x/3) ÷ (x/6) = (x/3)(6/x)=2, but the original divisor x/6 is zero when x=0, so x=0 is excluded. A simplified constant result does not remove the restriction created by the original operation.\n\n4. Addition and subtraction\n\nRational expressions can be added or subtracted only after obtaining a common denominator. If denominators are identical, combine numerators and keep the denominator. If denominators differ, find the least common denominator (LCD), rewrite each fraction, and combine. For 2/x + 3/(x+1), the LCD is x(x+1). Rewrite as 2(x+1)/[x(x+1)] + 3x/[x(x+1)]. The numerator becomes 2x+2+3x=5x+2, giving (5x+2)/[x(x+1)]. The restrictions are x≠0 and x≠−1.\n\nDo not add denominators. The rule a/b+c/d=(ad+bc)/bd follows from rewriting both fractions with the common denominator bd. Adding the denominators directly does not preserve the values of the original fractions.\n\n5. Solving rational equations\n\nA rational equation contains one or more rational expressions and an equality. Before clearing denominators, list every value that makes an original denominator zero. Then multiply each term by the LCD, solve the resulting equation, and test every candidate in the original equation. This final check is essential because algebraic transformations can introduce candidates that are not in the original domain.\n\nExample: solve 1/x + 1/2 = 1. The restriction is x≠0. The LCD is 2x. Multiply every term: 2+x=2x. Subtract x to obtain x=2. Substitution gives 1/2+1/2=1, so the solution is valid.\n\nA more difficult example is 1/(x−1)=2/(x²−1). The restrictions are x≠1 and x≠−1. Factor x²−1=(x−1)(x+1). Multiply by (x−1)(x+1): x+1=2. Thus x=1, but x=1 is excluded by the original equation. Therefore the equation has no solution. The candidate is extraneous because the transformation was performed on an expression undefined at that value.\n\n6. Complex rational equations and proportional reasoning\n\nSome rational equations represent rates or combined work. If a worker completes a job in a hours, the idealized constant rate is 1/a job per hour. If another worker completes it in b hours, their combined rate is 1/a+1/b. The total time for both working together is the reciprocal of the combined rate, provided the rates are positive and the workers can work independently at constant rates.\n\nFor example, one pump empties a tank in 6 hours and another in 3 hours. Their idealized combined rate is 1/6+1/3=1/2 tank per hour, so the time is 2 hours. This result assumes the pumps operate simultaneously, the flow rates remain constant, and there are no interactions or changing head conditions. The equation is mathematically valid under those assumptions; real pump selection requires equipment curves and system conditions.\n\n7. Asymptotes and model behaviour\n\nA rational function can become undefined where its denominator is zero. A vertical asymptote may occur at such a value, but a cancelled common factor can instead create a removable hole. For example, (x²−1)/(x−1) simplifies to x+1 for x≠1. The original function is undefined at x=1, so its graph is the line y=x+1 with a missing point at (1,2), not a complete line.\n\nFor a rational function, horizontal behaviour can often be estimated by comparing the degrees of the numerator and denominator. If the numerator degree is lower, the function approaches zero as |x| becomes large. If degrees are equal, the horizontal asymptote is the ratio of leading coefficients. If the numerator degree is larger, polynomial division may reveal a slant or higher-degree asymptote. These observations describe mathematical behaviour, not necessarily a physical operating condition.\n\n8. Engineering use and limits\n\nRatios appear throughout engineering: voltage-to-current relationships, flow per unit area, efficiency, concentration, gain, and geometric proportions. A denominator approaching zero can cause a mathematical model to predict an extremely large response. That may signal a critical condition, a singular idealization, or a range where the model is no longer valid. Engineers should not interpret an infinite or extreme mathematical value as a realizable physical state without examining the assumptions.\n\nAlways preserve units in rational models. If flow Q is divided by area A, Q/A has units of velocity. If force is divided by area, the result has units of pressure. Dimensional analysis can identify whether a ratio has the intended meaning. Record denominator restrictions, check units, and substitute solutions into the original equation before reporting a result.",
      ["The domain excludes every value that makes an original denominator zero. Factor denominators and solve each denominator equation before simplifying.","Only common factors may be cancelled. Never cancel terms across addition or subtraction. A cancelled factor does not restore an excluded value to the original domain.","Multiplication: factor all numerators and denominators, cancel common factors, then multiply. Division: multiply by the reciprocal and also exclude values that make the divisor zero.","Addition and subtraction: find the least common denominator, rewrite each fraction, combine numerators, and retain all original domain restrictions.","Worked example — simplify (x²−16)/(x²−8x+16). Factor to (x−4)(x+4)/(x−4)². Cancel one factor to obtain (x+4)/(x−4), with x≠4. The original denominator was zero at x=4.","Worked example — solve 3/(x−2)=1. Restriction: x≠2. Multiply by x−2: 3=x−2, so x=5. Check in the original equation: 3/(5−2)=1. Valid.","Worked example — solve 1/(x+1)+1/(x−1)=1. Restrictions: x≠−1,1. Combine the left side: [(x−1)+(x+1)]/(x²−1)=2/(x²−1). Set equal to 1 and multiply: 2=x²−1, so x²=3 and x=±√3. Both satisfy the restrictions and the original equation.","Worked example — identify a removable discontinuity in (x²−9)/(x−3). It simplifies to x+3 for x≠3. The graph follows the line y=x+3 but has a hole at x=3, y=6.","Practice — simplify (x²−25)/(x²+2x−15). Answer: (x+5)/(x+5?) Factor carefully: numerator (x−5)(x+5), denominator (x+5)(x−3), so result (x−5)/(x−3), with x≠−5,3.","Practice — solve 2/x+1=3 for x≠0. Subtract 1: 2/x=2, so x=1. Check in the original equation.","Common errors: cancelling across sums, forgetting restrictions after cancellation, multiplying only some terms by the LCD, and failing to test candidates in the original equation."],
      ["OpenStax, College Algebra, rational expressions, equations, and functions.","Sullivan, College Algebra, rational expressions and rational equations."]),
    makeSection("Chapter 1.6 — Linear equations and literal formulas",
      "LINEAR EQUATIONS AND LITERAL FORMULAS\n\n1. The meaning of a linear equation\n\nA linear equation in one variable can be reduced to ax+b=c, where a, b, and c are constants and a is nonzero. Its solution is the value that makes the two sides equal. The graph of a linear relationship in two variables is a straight line. Linear models are common in engineering because many relationships are proportional or approximately linear over a specified operating range.\n\nThe goal in solving a linear equation is to isolate the unknown while preserving equality. An equation is like a balance: performing the same valid operation on both sides keeps the two sides equal. Adding, subtracting, multiplying, or dividing both sides by the same quantity preserves equivalence, but division by zero is never permitted.\n\n2. Solving equations with one or more operations\n\nFor 3x+5=20, subtract 5 from both sides to obtain 3x=15, then divide by 3 to obtain x=5. The operations are undone in reverse order: addition is undone before multiplication. Check by substitution: 3(5)+5=20.\n\nFor 4(2x−3)=20, first divide both sides by 4, giving 2x−3=5. Add 3 to both sides: 2x=8. Divide by 2: x=4. An equally valid method is to distribute first: 8x−12=20, then add 12 and divide by 8. Different correct paths should lead to the same solution.\n\nIf variables occur on both sides, collect variable terms on one side and constants on the other. For 5x−7=2x+8, subtract 2x from both sides to get 3x−7=8. Add 7: 3x=15, so x=5. Check: left side is 25−7=18 and right side is 10+8=18.\n\n3. Equations with fractions and decimals\n\nFor equations containing fractions, multiplying by the least common denominator can clear denominators. Consider x/3 + x/2 = 10. The LCD is 6. Multiply every term by 6: 2x+3x=60. Thus 5x=60 and x=12. Multiplying every term is important; multiplying only one fraction changes the equation.\n\nDecimals can be handled directly or converted to fractions. For 0.4x+1.2=3.6, subtract 1.2 to get 0.4x=2.4, then divide by 0.4 to obtain x=6. Multiplying the original equation by 10 first is another option. Choose the method that reduces arithmetic errors and retain enough precision when the numbers represent measurements.\n\n4. Literal equations and formula rearrangement\n\nA literal equation contains multiple symbols. To solve it for a selected variable, treat the other symbols as known constants and isolate the target. This is a central engineering skill because a formula may be supplied in one arrangement while the measured data make another variable unknown.\n\nFrom v=d/t, solve for d by multiplying both sides by t: d=vt. To solve for t, multiply by t and divide by v: t=d/v, provided v≠0. The restriction is meaningful: if the speed is zero, the expression d/v is undefined and the original relationship must be interpreted separately.\n\nFrom V=IR, solving for I gives I=V/R, provided R≠0. Solving for R gives R=V/I, provided I≠0. From A=LW, solve for L by dividing by W: L=A/W, provided W≠0. Do not memorize isolated formulas without understanding the inverse operations; the same method applies to unfamiliar formulas.\n\n5. Rearranging formulas with parentheses and fractions\n\nSuppose the simple interest formula is I=Prt, where P is principal, r is the rate per period, and t is time in matching periods. Solving for r gives r=I/(Pt), provided P and t are nonzero. If the rate is given as a percentage, convert it to a decimal before substitution. The time unit must match the rate period.\n\nFor the density relation ρ=m/V, solve for mass by multiplying by V: m=ρV. Solve for volume by multiplying both sides by V and dividing by ρ: V=m/ρ, provided ρ≠0. Check dimensions: density has units kg/m³, so multiplying by volume in m³ gives mass in kg.\n\nConsider the average-speed relation v=(d₁+d₂)/(t₁+t₂). To solve for total distance D=d₁+d₂, multiply both sides by total time: D=v(t₁+t₂). If one distance is known, subtract it to isolate the other. Carefully preserve parentheses; v(t₁+t₂) is not generally equal to vt₁+t₂.\n\n6. Linear models, slope, and intercept\n\nA linear model often takes the form y=mx+b. The coefficient m is the slope, representing change in output per unit change in input. The intercept b is the output when the input is zero, if zero lies within the model's meaningful domain. If y is cost in pesos and x is production quantity, m may represent variable cost per unit and b fixed cost.\n\nFor example, C=150n+12,000 models a cost with a fixed component of ₱12,000 and a variable component of ₱150 per unit. At n=40, C=150(40)+12,000=₱18,000. The model assumes a constant per-unit cost and ignores thresholds, discounts, and capacity constraints. The equation is useful only while those assumptions remain reasonable.\n\n7. Units, signs, and interpretation\n\nWhen solving an engineering formula, carry units through every step. If d=vt, then (m/s)(s)=m. If R=V/I, then volts divided by amperes gives ohms. A dimensional mismatch may indicate that a formula was rearranged incorrectly or that input units were not converted consistently.\n\nThe sign of a solution should be interpreted from the variable. A negative temperature on a Celsius scale is possible; a negative elapsed duration after a defined start time may not be. A negative coordinate or velocity can indicate direction. Avoid rejecting a negative value solely because it is negative; ask what the symbol represents and how the coordinate system was defined.\n\n8. Verification and communication\n\nSubstitute the solution into the original equation, not only the rearranged equation. When rearranging a literal formula, test the original and new forms with sample values. State any restrictions, define symbols, and include units. If the equation is an approximation, state the range or conditions in which it is intended to apply.\n\nA complete engineering calculation should show the original relationship, the variable being isolated, each algebraic operation, the substituted values, the numerical result, the unit, and a brief interpretation. This makes the work easy to review and reduces the risk of using a mathematically correct value in the wrong physical context.",
      ["Equality principle: perform the same valid operation on both sides. Undo operations in reverse order. Never divide by zero.","For ax+b=c with a≠0, subtract b and divide by a: x=(c−b)/a. If variables occur on both sides, collect variable terms on one side and constants on the other.","To clear fractions, multiply every term by the least common denominator. To clear decimals, multiply every term by an appropriate power of ten.","Literal equations are rearranged by treating all non-target symbols as constants. Isolate the requested symbol using inverse operations and record any nonzero-denominator restrictions.","Worked example — solve 7−3(2x−1)=4x+5. Distribute: 7−6x+3=4x+5. Combine: 10−6x=4x+5. Subtract 4x: 10−10x=5. Subtract 10: −10x=−5. Thus x=0.5. Check both sides: 7−3(0)=7 and 4(0.5)+5=7.","Worked example — solve x/4−(x−2)/3=1. LCD is 12. Multiply all terms: 3x−4(x−2)=12. Expand: 3x−4x+8=12. Thus −x=4 and x=−4. Substitution verifies the result.","Worked example — rearrange P=2(L+W) for W. Divide by 2: P/2=L+W. Subtract L: W=P/2−L. This is the perimeter formula for a rectangle solved for width.","Worked example — rearrange Q=mcΔT for ΔT. Divide by mc: ΔT=Q/(mc), provided m and c are nonzero. Units: joules divided by kg·J/(kg·K) produce kelvins.","Practice — solve 5(3x−2)=4x+19. Answer: 3. Rearrange F=ma for a and m. Answers: a=F/m for m≠0; m=F/a for a≠0.","Practice — a contractor's simplified cost is C=850n+24,000. Find C for 30 units. Answer: ₱49,500. Explain what the slope and intercept represent.","Common errors include changing only one side of an equation, losing a negative sign during distribution, multiplying only some terms by the LCD, and failing to include units in the final result."],
      ["OpenStax, College Algebra, linear equations and literal equations.","Hibbeler, Engineering Mechanics: Statics, algebraic manipulation in engineering applications."]),
    makeSection("Chapter 1.7 — Quadratic equations and the discriminant",
      "QUADRATIC EQUATIONS AND THE DISCRIMINANT\n\n1. Definition and standard form\n\nA quadratic equation is an equation that can be written as ax²+bx+c=0, where a, b, and c are constants and a≠0. The highest power of the unknown is two. Its graph is a parabola. Depending on the coefficients, the parabola opens upward or downward and may cross the horizontal axis twice, touch it once, or not cross it at all.\n\nThe values a, b, and c control the shape and position of the graph. If a is positive, the parabola opens upward and has a minimum. If a is negative, it opens downward and has a maximum. The roots or zeros are the values of x for which the quadratic equals zero; graphically, real roots are horizontal-axis intercepts.\n\n2. Solving by factoring\n\nWhen a quadratic factors easily, factoring is usually the quickest method. For x²−5x+6=0, identify two numbers whose product is 6 and sum is −5: −2 and −3. Thus (x−2)(x−3)=0. The zero-product property gives x=2 or x=3. Verify by substitution: both values make the original polynomial zero.\n\nFor a leading coefficient other than one, use grouping or another factoring method. For 2x²−5x−3=0, factor as (2x+1)(x−3)=0. The solutions are x=−1/2 and x=3. Factoring is efficient when integer or rational factors are apparent, but not every quadratic factors neatly over the integers.\n\n3. Completing the square\n\nCompleting the square rewrites a quadratic as a perfect-square expression plus or minus a constant. Start with x²+6x+5=0. Move the constant: x²+6x=−5. Take half the coefficient of x, which is 3, and square it to obtain 9. Add 9 to both sides: x²+6x+9=4. The left side is (x+3)², so (x+3)²=4. Taking square roots gives x+3=±2, leading to x=−1 or x=−5.\n\nThe plus-or-minus is essential when taking the square root of both sides of an equation such as u²=4. Both u=2 and u=−2 satisfy the equation. Completing the square works for every quadratic with a nonzero leading coefficient and provides the foundation for deriving the quadratic formula.\n\n4. The quadratic formula\n\nFor ax²+bx+c=0, the solutions are x=[−b±√(b²−4ac)]/(2a). The entire numerator is divided by 2a. The ± symbol represents two candidate values. Identify a, b, and c with their signs before substitution. Parentheses reduce errors, especially when b or c is negative.\n\nFor 2x²−5x−3=0, a=2, b=−5, and c=−3. Substitute: x=[−(−5)±√((−5)²−4(2)(−3))]/[2(2)]. The discriminant is 25+24=49. Therefore x=(5±7)/4. The two roots are 3 and −1/2. Substitution confirms both.\n\n5. The discriminant\n\nThe discriminant is Δ=b²−4ac. It appears under the square root in the quadratic formula and determines the nature of the roots. If Δ>0, there are two distinct real roots. If Δ=0, there is one repeated real root. If Δ<0, there are two complex conjugate roots and no real horizontal-axis intercepts.\n\nThe discriminant can be evaluated before solving. For x²−4x+4=0, Δ=(−4)²−4(1)(4)=16−16=0, so the equation has a repeated root. Indeed, it factors as (x−2)²=0, giving x=2. For x²+2x+5=0, Δ=4−20=−16, so there are no real roots.\n\n6. Vertex and graph interpretation\n\nThe vertex of y=ax²+bx+c has x-coordinate x=−b/(2a). Substitute this x-value into the function to find the y-coordinate. When a>0, the vertex is the minimum point; when a<0, it is the maximum point. The axis of symmetry is the vertical line x=−b/(2a).\n\nFor y=x²−6x+5, the vertex x-coordinate is 6/2=3. Substitution gives y=9−18+5=−4, so the vertex is (3,−4). The graph opens upward. The roots are 1 and 5, which lie symmetrically around x=3. This relationship helps check a graph or a calculation.\n\n7. Quadratic models in engineering and physics\n\nIn ideal projectile motion near Earth's surface, with upward taken as positive and air resistance neglected, vertical position can be modelled as h(t)=h₀+v₀t−(1/2)gt². The coefficient of t² is negative, so the trajectory in time opens downward. The time at which the object reaches maximum height is the vertex time, and the roots of h(t)=0 represent times when the object is at the chosen zero-height level.\n\nQuadratics also appear in geometric design. If a rectangular area is fixed or one dimension depends linearly on another, a resulting area or cost relationship may be quadratic. Optimization problems often use the vertex to identify a maximum or minimum in a simplified model. However, the vertex is only relevant if it lies inside the feasible domain and the model's assumptions remain valid.\n\n8. Interpreting roots physically\n\nMathematical solutions must be interpreted in context. A negative elapsed time may be outside the interval being studied. A negative length may be impossible if the variable represents a physical dimension, while a negative coordinate may be valid if the origin and direction are defined. If a projectile equation has roots at t=0 and t=4 seconds, the first may represent launch and the second a later return to the reference height.\n\nA root can also be excluded by constraints not shown in the quadratic equation itself. A design may require x to be between specified limits, or a material dimension may need to remain positive. Record the equation's mathematical roots first, then apply the physical and design constraints transparently.\n\n9. Verification and numerical care\n\nCheck roots by substituting them into the original equation. For approximate roots, evaluate the residual—the value of the original left side after substitution. A small residual may indicate rounding, while a large residual suggests an error. Do not round intermediate values too early, especially when the discriminant is not a perfect square.\n\nA complete solution identifies the coefficients, chooses an appropriate method, shows the algebra, reports all mathematical roots, checks them, and explains which are physically meaningful. This approach is more reliable than memorizing the quadratic formula without understanding its structure.",
      ["Standard form is ax²+bx+c=0 with a≠0. Identify a, b, and c with their signs. A quadratic graph is a parabola; a>0 opens upward and a<0 opens downward.","Factoring: express the quadratic as a product of linear factors and apply the zero-product property. Verify each root in the original equation.","Completing the square: move the constant, add the square of half the x-coefficient to both sides, write a perfect square, and take both positive and negative square roots.","Quadratic formula: x=[−b±√(b²−4ac)]/(2a). Use parentheses when substituting negative coefficients and keep the full numerator over 2a.","Discriminant Δ=b²−4ac: positive means two distinct real roots; zero means one repeated real root; negative means two complex conjugate roots and no real x-intercepts.","Worked example — solve x²+2x−8=0. Factor as (x+4)(x−2)=0. Roots: x=−4 and x=2. Check: 16−8−8=0 and 4+4−8=0.","Worked example — solve 3x²+4x−2=0. Here a=3, b=4, c=−2. Δ=16+24=40. Thus x=[−4±√40]/6=[−2±√10]/3. These are two distinct real roots.","Worked example — determine the vertex of y=−2x²+8x−3. The x-coordinate is −8/[2(−2)]=2. Then y=−2(4)+16−3=5. The vertex is (2,5), a maximum because a is negative.","Worked example — a ball is launched upward from ground level with h(t)=19.6t−4.9t². Set h=0: 4.9t(4−t)=0, so t=0 or t=4 s. The positive nonzero root is the idealized return time.","Practice — solve 2x²−7x+3=0. Answer: x=3 or x=1/2. Determine the discriminant of 2x²+4x+5=0. Answer: Δ=16−40=−24, so no real roots.","Practice — find the vertex of y=x²−10x+21. Answer: (5,−4). Explain why a negative mathematical root may be rejected when the variable represents elapsed time but not when it represents a signed coordinate.","Common errors: substituting b without its sign, forgetting ±, dividing only part of the numerator by 2a, assuming every quadratic factors over integers, and reporting roots without checking the physical domain."],
      ["OpenStax, College Algebra, quadratic equations and quadratic functions.","Serway and Jewett, Physics for Scientists and Engineers, idealized projectile motion."]),
    makeSection("Chapter 1.8 — Systems of equations and inequalities",
      "A system is a set of equations that must be satisfied simultaneously. In two variables, each linear equation represents a line; a solution is an intersection point. Systems model engineering situations where multiple constraints act together, such as balancing quantities, determining mixture proportions, or finding operating points. A system may have one solution, no solution, or infinitely many solutions.",
      ["Substitution solves one equation for a variable and inserts that expression into another equation.", "Elimination adds or subtracts appropriately scaled equations to remove one variable.", "A consistent independent system has one solution. An inconsistent system has no solution. A dependent system has infinitely many solutions.", "For inequalities, the solution is a region satisfying every constraint. Boundary inclusion depends on whether the inequality is ≤ or <.", "Always interpret the result in context: a negative production quantity or a mixture fraction outside 0 to 1 may be mathematically obtained but physically invalid."],
      ["Solve x+y=10 and 2x−y=5. Add the equations: 3x=15, so x=5. Then y=5. Check both original equations.", "A shop makes two products. Let x and y be quantities. If x+y≤40 and 2x+y≤60, these inequalities define capacity constraints; feasible production lies in their intersection with x≥0,y≥0.", "If 2x+2y=8 and x+y=4, the equations describe the same line and have infinitely many solutions."],
      ["OpenStax, College Algebra, systems of linear equations and inequalities."])
  ],
  "Functions, graphs, and transformations": [
    makeSection("Chapter 2.1 — Relations and functions",
      `RELATIONS AND FUNCTIONS

1. Why engineers use relations and functions

Engineering systems are described by quantities that depend on other quantities. The temperature of a component may depend on operating time, the deflection of a beam may depend on applied load, the pressure in a liquid may depend on depth, and the total cost of production may depend on the number of units manufactured. A mathematical relation records how two or more quantities are associated. A function is a special kind of relation that assigns exactly one output to each allowed input.

The function concept is important because it provides a repeatable rule. Instead of recording a separate answer for every possible input, an engineer can use one model to calculate outputs for many inputs. For example, if a machine produces 18 components per hour at a constant rate, the production after t hours is P(t)=18t. The model can estimate production after 2 hours, 5 hours, or any other nonnegative time within the period when the constant-rate assumption is reasonable. The model is useful because it communicates the relationship, not merely one calculation.

A function is not automatically a perfect description of a real system. It is a mathematical model based on assumptions. A constant production rate may be reasonable during stable operation but inaccurate during startup, maintenance, material shortages, or equipment failure. Engineers must therefore understand both the mathematics and the physical meaning of the model.

2. Ordered pairs and relations

An ordered pair is written (x,y). The first coordinate identifies an input and the second coordinate identifies an associated output. Order matters: (2,5) and (5,2) represent different points. A relation is any collection of ordered pairs. It may be represented by a list, table, graph, equation, mapping diagram, or written rule.

Consider the relation {(1,3),(2,5),(3,7)}. Its inputs are 1, 2, and 3, while its outputs are 3, 5, and 7. The relation can be described by y=2x+1 for these points. A relation may assign one input to several outputs. For example, {(1,2),(1,4),(2,5)} is a relation, but it is not a function of x because input 1 is associated with both 2 and 4.

Repeated outputs are allowed in a function. The relation {(1,4),(2,4),(3,9)} is a function because each input has only one output. Two different inputs may produce the same output. This distinction is often misunderstood: the function rule restricts the number of outputs for each input, not the number of inputs that may share an output.

3. The definition of a function

A function f from a domain D to a codomain C assigns each element of D exactly one element of C. The domain is the set of permitted inputs. The codomain is the set in which outputs are specified to lie. The range is the set of outputs that the function actually produces. The range is therefore contained in the codomain, but the two sets need not be identical.

The notation y=f(x) means that the output y is determined by applying the rule f to the input x. The symbol f is the function's name; it is not a multiplication sign. If f(x)=3x−2, then f(4)=3(4)−2=10. The input 4 is substituted for every occurrence of x. Parentheses are especially important when the input is negative or is itself an expression.

A function must be single-valued on its domain. A physical measurement may be uncertain, but the mathematical model still needs a defined rule for assigning an output to an input. If one input appears to produce several outputs, the model may need additional input variables. For example, electrical resistance may depend on temperature as well as material and geometry. A model written only as R=f(I) may be incomplete if the operating temperature changes independently.

4. Domain, codomain, and range

The domain identifies the inputs for which the rule is allowed. Some restrictions come from algebra. A denominator cannot be zero, and a real square root requires a nonnegative radicand. Other restrictions come from the physical problem. A production count may be a nonnegative integer, time after startup may be nonnegative, and a sensor model may only be validated over a stated temperature interval.

For f(x)=1/(x−5), the mathematical domain is all real numbers except x=5. The denominator would be zero at x=5, so the function is undefined there. For g(x)=√(x−2), the real domain is x≥2 because the quantity under the square root must be nonnegative. For a cost model C(n)=1500+240n, n may be restricted to nonnegative integers if it represents a count of manufactured items.

The range describes the outputs that actually occur. If f(x)=x² for all real x, the range is y≥0 because a real square cannot be negative. If the domain is restricted to 0≤x≤3, then the range becomes 0≤y≤9. Changing the domain can therefore change the range even when the equation remains the same.

5. Testing whether a relation is a function

For a finite set of ordered pairs, check whether any input is repeated with different outputs. For a graph, use the vertical-line test: if any vertical line intersects the graph at more than one point, the graph does not represent y as a function of x. A circle fails this test because some x-values correspond to two y-values. The upper half of a circle may pass the test if the domain and equation are restricted appropriately.

The vertical-line test applies to functions of x. A graph that fails the test may still represent a relation or may represent a function of a different variable. In applied work, the independent variable must be selected carefully. A path traced by a moving object may not be a single-valued function y=f(x) if the object moves backward and passes the same horizontal position at different heights. It may be better represented parametrically using x(t) and y(t).

6. Independent and dependent variables

The independent variable is the input selected or controlled in a model. The dependent variable is the output determined by the input and the function rule. In a distance-time model, time is often treated as independent and distance as dependent. In a calibration model, the measured physical quantity may be the input and the sensor output may be the dependent variable.

The labels depend on the model and the purpose of the investigation. In an experiment, a researcher may control temperature and observe resistance. In another study, resistance may be known and the task may be to estimate temperature. The same physical quantities can occupy different mathematical roles depending on what is being solved.

7. Function models and engineering interpretation

A function should be interpreted using units, domain, assumptions, and operating conditions. Suppose C(n)=1200+85n represents the total fabrication cost in pesos for n brackets. The coefficient 85 has units pesos per bracket, while 1200 pesos is a fixed setup cost. The model is meaningful for nonnegative integer values of n and for the production range where the stated prices remain valid.

A graph can reveal whether a model is increasing, decreasing, constant, or changing direction. It can also show whether a model has a maximum or minimum, whether there are discontinuities, and whether observed data follow the proposed rule. However, a graph cannot prove that a model is physically correct. Model validation requires comparison with measurements, knowledge of the system, and assessment of uncertainty.

8. Model limitations and responsible use

Every function model has a range of validity. Extrapolation means using a model outside the input range represented by the available evidence. Extrapolation may be useful for preliminary estimates, but it is generally less reliable than interpolation within the observed range. A linear sensor calibration may fit measurements between 10 °C and 60 °C but should not automatically be assumed valid at 200 °C.

Engineers should state whether a model is theoretical, empirical, calibrated, or simplified. They should also identify assumptions such as constant speed, negligible friction, uniform material, steady flow, or ideal measurement. These assumptions are not weaknesses when they are appropriate and clearly stated. They become dangerous when they are hidden or applied outside their valid conditions.`,
      [
        "A relation is a set of ordered pairs; a function assigns exactly one output to each allowed input.",
        "The domain is the set of allowed inputs, the codomain is the declared output set, and the range is the set of outputs actually produced.",
        "A repeated input with different outputs violates the definition of a function. Repeated outputs from different inputs are permitted.",
        "For a graph of y=f(x), the vertical-line test checks whether each x-coordinate has at most one y-coordinate.",
        "Algebraic restrictions include zero denominators and negative radicands in real square-root functions. Physical restrictions include nonnegative time, integer counts, and equipment operating limits.",
        "A function model must be interpreted with its units, assumptions, and validated input range. A mathematically defined rule is not automatically a reliable physical model."
      ],
      [],
      ["OpenStax, Precalculus, sections on relations, functions, domain, and range.", "Stewart, Redlin, and Watson, Precalculus: Mathematics for Calculus, chapters on functions and mathematical models."],
      {
        workedExamples: [
          { title: "Example 1 — Determine whether a relation is a function", problem: "Consider R={(1,4),(2,5),(3,5),(1,7)}. Determine whether R is a function of its first coordinate.", solution: ["List the inputs: 1, 2, 3, and 1. Input 1 appears twice.", "Compare the outputs paired with input 1. The first pair gives 4 and the last pair gives 7.", "One input is assigned two different outputs, so the relation is not a function of its first coordinate.", "The repeated output 5 for inputs 2 and 3 is not a problem. Different inputs may share the same output."] },
          { title: "Example 2 — Find domain and range from a finite relation", problem: "For S={(-2,4),(0,0),(2,4),(3,9)}, state the domain and range.", solution: ["The domain is the set of first coordinates: {-2,0,2,3}.", "The outputs are 4, 0, 4, and 9. A set lists each value only once.", "The range is {0,4,9}.", "The relation is a function because no input is paired with more than one output."] },
          { title: "Example 3 — Apply an engineering cost function", problem: "A workshop cost model is C(n)=1500+240n pesos, where n is the number of manufactured brackets. Find the cost for 25 brackets and state the practical domain.", solution: ["Substitute n=25: C(25)=1500+240(25).", "Calculate the variable cost: 240(25)=6000 pesos.", "Add the setup cost: C(25)=1500+6000=7500 pesos.", "The practical domain is nonnegative whole numbers of brackets, subject to the workshop's capacity and the period for which the price model is valid."] }
        ],
        applications: [
          "A load-deflection function can describe how a structural member responds as an applied load changes, provided the model is used within the material and structural behavior it represents.",
          "A sensor calibration function converts a measured input such as temperature or pressure into an electrical output. The calibration range and uncertainty must accompany the equation.",
          "A production function relates operating time or available resources to output. Startup, downtime, and capacity constraints may require a piecewise or more detailed model."
        ],
        practiceExercises: [
          "Determine whether {(0,2),(1,3),(2,4),(1,5)} is a function. Explain your decision.",
          "For f(x)=4x−7, calculate f(−2), f(0), and f(3).",
          "State the real domain of g(x)=√(3x−6).",
          "State the domain and range of h(x)=x² when the domain is restricted to −2≤x≤3.",
          "A pump delivers Q(t)=12t liters during a constant-rate test. Identify the independent and dependent variables, include units, and state a reasonable time restriction."
        ],
        answerKey: [
          "Not a function: input 1 is paired with both 3 and 5.",
          "f(−2)=4(−2)−7=−15; f(0)=−7; f(3)=12−7=5.",
          "Require 3x−6≥0, so 3x≥6 and x≥2. The real domain is [2,∞).",
          "The minimum is 0 at x=0. The maximum on the interval occurs at x=3 and equals 9. The range is [0,9].",
          "Time t in hours is the independent variable; delivered volume Q in liters is dependent. For a test beginning at t=0, use t≥0 and also restrict t to the actual test duration and pump operating limits."
        ]
      }
    ),
    makeSection("Chapter 2.2 — Function notation, evaluation, and operations",
      `FUNCTION NOTATION, EVALUATION, AND OPERATIONS

1. Reading function notation

Function notation is a compact way to describe the output produced by an input. In f(x), the symbol f names the function and x identifies its input. The expression f(3) means the output when the input is 3. It does not mean f multiplied by 3. If f(x)=2x+5, then f(3)=2(3)+5=11.

The input may be a number, a negative number, or an algebraic expression. If f(x)=x²−4x, then f(−2)=(−2)²−4(−2)=4+8=12. Parentheses are essential because the entire input replaces x. Writing −2² without parentheses would normally mean −(2²), which equals −4 rather than 4.

A function may be represented by a formula, table, graph, verbal rule, or computer procedure. Evaluation means finding the output associated with a specified input. When a table is supplied, locate the row containing the input and read its corresponding output. When a graph is supplied, locate the input on the horizontal axis and read the corresponding vertical coordinate, taking care with the graph's scale and precision.

2. Evaluating expressions with units

In engineering problems, inputs and outputs often carry units. If T(t)=20+3t represents temperature in degrees Celsius after t minutes in a simplified heating test, then T(4)=20+3(4)=32 °C. The coefficient 3 has units °C/min, while 20 °C is the initial temperature. The model assumes a constant rate over the stated test interval.

Units should be substituted consistently. If a formula expects seconds but the supplied time is in minutes, convert before evaluating. If a sensor model uses pressure in kilopascals, entering a value in pascals without conversion can produce an answer that is one thousand times too large or too small. Function notation does not remove the need for dimensional analysis.

3. Operations on functions

Two functions can be combined using addition, subtraction, multiplication, and division. If f and g are functions, then (f+g)(x)=f(x)+g(x), (f−g)(x)=f(x)−g(x), and (fg)(x)=f(x)g(x). The quotient is (f/g)(x)=f(x)/g(x), but it is defined only where g(x) is not zero and both functions are defined.

Suppose f(x)=2x+3 and g(x)=x−4. Then (f+g)(x)=3x−1, (f−g)(x)=x+7, and (fg)(x)=(2x+3)(x−4)=2x²−5x−12. For the quotient, (f/g)(x)=(2x+3)/(x−4), with x≠4. The domain of the quotient must exclude any value that makes the denominator zero.

4. Composition of functions

Composition means using the output of one function as the input of another. It is written (f∘g)(x)=f(g(x)). Read the expression from the inside outward: evaluate g first, then apply f to the result. Composition is useful when an engineering process occurs in stages, such as converting a measured voltage to a temperature and then converting that temperature to a material-property estimate.

For f(x)=2x+1 and g(x)=x², the composition f(g(x)) is f(x²)=2x²+1. In the reverse order, g(f(x))=(2x+1)²=4x²+4x+1. These expressions are not equal in general. The order of operations matters because the output of the first function becomes the input of the second.

The domain of a composition must satisfy two requirements: the input must be in the domain of the inner function, and the inner function's output must be in the domain of the outer function. This second condition is easy to overlook. A composition may have a narrower domain than either formula appears to have when considered separately.

5. Piecewise-defined functions

A piecewise function uses different rules on different parts of its domain. This is useful when a system changes behavior at a threshold. A utility tariff may charge one rate for the first block of consumption and another rate for additional consumption. A machine may operate in one mode below a temperature limit and another mode above it.

For example, define f(x)=2x for 0≤x≤5 and f(x)=10+x for x>5. At x=5, use the first rule because its interval includes the endpoint. At x=6, use the second rule. The endpoint symbols matter: ≤ includes the boundary, while < excludes it. A piecewise function can be discontinuous at a boundary if the two rules do not meet.

6. Domain restrictions in combined functions

The domain of a combined function is determined by all restrictions that apply. For a sum or product, the input must be permitted in both component functions. For a quotient, the denominator function must also be nonzero. For a composition, the output of the inner function must be allowed as an input to the outer function.

Consider f(x)=√(x−1) and g(x)=1/(x−3). The function f is real for x≥1. The function g is defined for x≠3. For the sum f+g, both restrictions apply, so the domain is x≥1 with x≠3. If h(x)=√(g(x)), the radicand g(x) must be nonnegative as well as defined. Solve the inequality 1/(x−3)≥0, giving x>3. Thus the domain of h is x>3.

7. Interpreting measured and fitted functions

An empirical function is constructed from observations. A fitted line or curve summarizes a data pattern, but it does not necessarily pass through every measurement. The fitting method, residuals, measurement uncertainty, and range of data should be considered before using the model to make predictions.

For example, a linear calibration equation V(T)=0.02T+0.5 may describe a sensor's output voltage as a function of temperature. If the calibration was performed from 0 °C to 100 °C, predictions far outside that range are extrapolations. The formula can still produce a number, but that number may not represent the sensor's actual behavior.

8. A systematic method for evaluating functions

First, identify the function rule and the requested input. Second, check whether the input belongs to the domain. Third, substitute the input using parentheses. Fourth, follow the order of operations. Fifth, simplify carefully. Sixth, attach units and interpret the result in context. For compositions, evaluate the inner function completely before substituting its output into the outer function. For quotients and radicals, state domain restrictions before finalizing the result.`,
      [
        "To evaluate f(a), replace every occurrence of x with the complete input a and use parentheses to preserve signs and grouping.",
        "The sum, difference, and product of functions require inputs in the domains of both functions.",
        "The quotient (f/g)(x) also requires g(x)≠0.",
        "Composition (f∘g)(x)=f(g(x)) applies g first and then f. Composition is generally not commutative.",
        "A piecewise function uses the rule whose interval contains the input. Endpoint inclusion depends on the inequality symbols.",
        "The domain of a composition requires the inner function to be defined and its output to belong to the outer function's domain.",
        "A fitted function is a model of data, not a guarantee of exact physical behavior. State the calibration range and uncertainty."
      ],
      [],
      ["OpenStax, Precalculus, combining and composing functions.", "Stewart, Redlin, and Watson, Precalculus: Mathematics for Calculus, function operations and composition."],
      {
        workedExamples: [
          { title: "Example 1 — Evaluate a function at a negative input", problem: "Let f(x)=3x²−2x+1. Find f(−2).", solution: ["Substitute −2 for every x: f(−2)=3(−2)²−2(−2)+1.", "Evaluate the exponent: (−2)²=4.", "Multiply and combine: 3(4)+4+1=12+4+1=17.", "Therefore f(−2)=17."] },
          { title: "Example 2 — Add and divide two functions", problem: "Let f(x)=x+2 and g(x)=x−3. Find (f+g)(x) and (f/g)(x), including the quotient's restriction.", solution: ["Add the functions: (f+g)(x)=(x+2)+(x−3)=2x−1.", "Form the quotient: (f/g)(x)=(x+2)/(x−3).", "The denominator cannot be zero, so x−3≠0 and x≠3.", "The quotient is (x+2)/(x−3), with domain all real x except 3."] },
          { title: "Example 3 — Compare two composition orders", problem: "Let f(x)=2x−1 and g(x)=x²+3. Find (f∘g)(x) and (g∘f)(x).", solution: ["For f(g(x)), substitute g(x) into f: 2(x²+3)−1=2x²+5.", "For g(f(x)), substitute f(x) into g: (2x−1)²+3.", "Expand: 4x²−4x+1+3=4x²−4x+4.", "The results differ, so composition order matters."] },
          { title: "Example 4 — Evaluate a piecewise rule at a boundary", problem: "Let p(x)=x+4 for x≤2 and p(x)=3x for x>2. Find p(2) and p(3).", solution: ["At x=2, use the first rule because 2≤2. Thus p(2)=2+4=6.", "At x=3, use the second rule because 3>2. Thus p(3)=3(3)=9.", "The boundary belongs to the first interval only."] }
        ],
        applications: [
          "Composition models multi-stage calibration, such as converting voltage to temperature and temperature to a material-property estimate.",
          "Piecewise functions represent tariffs, staged operating modes, equipment limits, and processes with threshold behavior.",
          "Function operations combine separate engineering quantities, such as total cost from fixed and variable components or net flow from inflow and outflow functions."
        ],
        practiceExercises: [
          "For f(x)=2x²−5x, calculate f(−1), f(0), and f(4).",
          "Let f(x)=x+5 and g(x)=2x−1. Find (f+g)(x), (fg)(x), and (f/g)(x), including the quotient restriction.",
          "For f(x)=x² and g(x)=x−2, calculate (f∘g)(x) and (g∘f)(x).",
          "Let q(x)=4x for x<3 and q(x)=x² for x≥3. Find q(2), q(3), and q(4).",
          "Find the domain of h(x)=√(x+2)/(x−1)."
        ],
        answerKey: [
          "f(−1)=2(1)+5=7; f(0)=0; f(4)=2(16)−20=12.",
          "(f+g)(x)=3x+4. (fg)(x)=(x+5)(2x−1)=2x²+9x−5. (f/g)(x)=(x+5)/(2x−1), with x≠1/2.",
          "(f∘g)(x)=(x−2)²=x²−4x+4. (g∘f)(x)=x²−2.",
          "q(2)=4(2)=8. At x=3 and x=4 use x², so q(3)=9 and q(4)=16.",
          "Require x+2≥0, so x≥−2, and x−1≠0, so x≠1. Domain: [−2,1)∪(1,∞)."
        ]
      }
    ),
    makeSection("Chapter 2.3 — Coordinate plane, intercepts, and symmetry",
      `COORDINATE PLANE, INTERCEPTS, AND SYMMETRY

1. The Cartesian coordinate system

The Cartesian coordinate plane provides a consistent way to locate points and display relationships between two numerical quantities. It consists of a horizontal x-axis and a vertical y-axis that intersect at the origin (0,0). The axes divide the plane into four quadrants. A point is written as an ordered pair (x,y), where x describes horizontal position and y describes vertical position.

The sign of each coordinate identifies the quadrant. In Quadrant I, both coordinates are positive. In Quadrant II, x is negative and y is positive. In Quadrant III, both are negative. In Quadrant IV, x is positive and y is negative. Points on an axis are not in any quadrant. The origin is the point where both coordinates are zero.

The coordinate system is useful in engineering because it connects geometry to measurement. A site plan may use horizontal and vertical coordinates to locate a point. A graph may use time on the horizontal axis and displacement on the vertical axis. A stress-strain plot uses strain as an input and stress as an output. The axes must always be labeled with the physical quantity and its unit.

2. Plotting and reading points

To plot (a,b), begin at the origin, move horizontally to x=a, then vertically to y=b. The order is important. For (−3,2), move three units left and two units up. For (4,−1), move four units right and one unit down. A common mistake is to reverse the coordinates or to treat the first coordinate as vertical.

When reading a graph, use the axis scale rather than counting grid lines blindly. If each major interval represents 5 units, a point two major intervals from the origin represents 10 units. If the scale is not uniform or the axes use different scales, interpretation requires additional care. Graphs should be constructed so that the scale makes relevant features visible without exaggerating small differences.

3. Intercepts

The x-intercept is a point where a graph crosses or touches the x-axis. At every x-intercept, y=0. The y-intercept is a point where the graph meets the y-axis. At every y-intercept, x=0. Intercepts help identify the location of a graph and can provide physical meaning, such as an initial value, a zero output, or a break-even point.

To find an x-intercept from an equation, set y=0 and solve for x. To find a y-intercept, set x=0 and calculate y. For the line y=2x−6, setting y=0 gives 0=2x−6, so x=3 and the x-intercept is (3,0). Setting x=0 gives y=−6, so the y-intercept is (0,−6).

A graph may have no x-intercept, one x-intercept, or several x-intercepts. A quadratic may touch the x-axis at one point when its vertex lies on the axis, cross it at two points, or have no real x-intercepts. The y-intercept is found by evaluating the function at zero, provided zero belongs to the domain.

4. Distance between two points

The distance formula follows from the Pythagorean theorem. For points A(x₁,y₁) and B(x₂,y₂), the horizontal difference is x₂−x₁ and the vertical difference is y₂−y₁. These differences form the perpendicular legs of a right triangle. Therefore the straight-line distance is d=√[(x₂−x₁)²+(y₂−y₁)²].

The formula uses squared differences, so the distance is nonnegative regardless of which point is named first. Coordinate units must be consistent. If x-coordinates are in metres and y-coordinates are in centimetres, convert one set before applying the formula. The result has the same unit as the coordinates.

In surveying and layout work, coordinate distance can estimate the straight-line separation between two points. It is not necessarily the travel distance along a road or path. In a site plan, a boundary may follow irregular edges, so the straight-line distance between endpoints may be different from the actual boundary length.

5. Midpoint and symmetry of a segment

The midpoint is the point exactly halfway between two endpoints. Its x-coordinate is the average of the endpoint x-coordinates, and its y-coordinate is the average of the endpoint y-coordinates. Thus M=((x₁+x₂)/2,(y₁+y₂)/2). The midpoint formula is useful in geometry, construction layout, and coordinate analysis.

A midpoint should not be confused with a centroid. The midpoint divides a line segment into two equal lengths. A centroid is a balance point of a geometric region or system and depends on area, volume, or mass distribution. The midpoint formula applies to two points; it does not by itself find the centroid of an arbitrary shape.

6. Symmetry and even functions

A graph is symmetric about the y-axis if reflecting every point across the y-axis produces another point on the graph. For a function, this property is expressed by f(−x)=f(x), and the function is called even. The graph of f(x)=x² is even because (−x)²=x². The left and right sides are mirror images.

A graph is symmetric about the origin if rotating it 180 degrees around the origin leaves it unchanged. For a function, this property is expressed by f(−x)=−f(x), and the function is called odd. The function f(x)=x³ is odd because (−x)³=−x³. Odd functions have origin symmetry, not y-axis mirror symmetry.

Symmetry can simplify graphing and checking. If a model is even, values at positive and negative inputs are equal. If it is odd, the outputs have opposite signs. However, symmetry must be established from the function rule or verified data; it should not be assumed because a graph looks approximately symmetric.

7. Slope and rate of change

For two distinct points, the slope is m=(y₂−y₁)/(x₂−x₁), provided x₂≠x₁. Slope measures the change in y per unit change in x. A positive slope rises from left to right; a negative slope falls; zero slope describes a horizontal line. A vertical line has undefined slope because its horizontal change is zero.

Slope has units. If y represents distance in metres and x represents time in seconds, slope has units metres per second and may represent average velocity over the interval. If y represents cost in pesos and x represents units produced, slope has units pesos per unit and may represent a constant marginal cost.

8. Presenting engineering graphs responsibly

A useful graph includes a descriptive title, labeled axes, units, a readable scale, and a clear indication of the data or model. If measurements are uncertain, show uncertainty where appropriate. If a trend line is used, distinguish it from measured points. A truncated vertical axis may make small differences appear much larger than they are, so the scale should be selected honestly.

A graph is a communication tool, not a substitute for analysis. Check whether the plotted data are within the expected range, whether units are consistent, and whether the shape agrees with the model assumptions. An apparent outlier should be investigated rather than automatically deleted. It may reflect measurement error, a changed operating condition, or an important physical event.`,
      [
        "The ordered pair (x,y) gives horizontal position first and vertical position second.",
        "The x-intercept occurs where y=0; the y-intercept occurs where x=0.",
        "The distance formula is d=√[(x₂−x₁)²+(y₂−y₁)²]. The midpoint formula averages the corresponding coordinates.",
        "An even function satisfies f(−x)=f(x) and is symmetric about the y-axis. An odd function satisfies f(−x)=−f(x) and is symmetric about the origin.",
        "Slope m=(y₂−y₁)/(x₂−x₁) is a rate of change with units of output per input. Vertical lines have undefined slope.",
        "Engineering graphs require labeled quantities, units, suitable scales, and honest presentation of measured data and uncertainty."
      ],
      [],
      ["OpenStax, Precalculus, coordinate geometry and graphs.", "Hibbeler, Engineering Mechanics: Statics, vector and coordinate methods."],
      {
        workedExamples: [
          { title: "Example 1 — Find intercepts", problem: "Find the x- and y-intercepts of y=3x−12.", solution: ["For the x-intercept, set y=0: 0=3x−12.", "Add 12 and divide by 3: x=4. The x-intercept is (4,0).", "For the y-intercept, set x=0: y=3(0)−12=−12.", "The y-intercept is (0,−12)."] },
          { title: "Example 2 — Calculate distance and midpoint", problem: "Find the distance and midpoint between A(2,3) and B(8,11).", solution: ["Coordinate differences are Δx=8−2=6 and Δy=11−3=8.", "Distance: d=√(6²+8²)=√(36+64)=√100=10 units.", "Midpoint: M=((2+8)/2,(3+11)/2)=(5,7).", "The midpoint is 5 units horizontally and 4 units vertically from each endpoint, consistent with equal halves."] },
          { title: "Example 3 — Determine symmetry", problem: "Determine whether f(x)=x⁴−3x² is even, odd, or neither.", solution: ["Evaluate f(−x)=(-x)⁴−3(-x)².", "Even powers remove the negative signs: f(−x)=x⁴−3x².", "This equals f(x), so the function is even and its graph is symmetric about the y-axis."] },
          { title: "Example 4 — Interpret slope with units", problem: "A displacement-time graph contains points (2 s, 7 m) and (6 s, 19 m). Find the average slope and interpret it.", solution: ["Compute m=(19−7)/(6−2)=12/4=3.", "The units are metres per second because displacement is measured in metres and time in seconds.", "The average displacement change is 3 m for each second over the interval. If the graph is a straight-line motion model, this is the constant velocity."] }
        ],
        applications: [
          "Surveying and site layout use coordinate differences to calculate straight-line distances, locate midpoints, and check the geometry of measured points.",
          "Displacement-time graphs use slope to represent average velocity; voltage-current graphs can use slope to represent resistance under a linear model.",
          "Symmetry can reduce analysis effort when a physical system and its boundary conditions are genuinely symmetric."
        ],
        practiceExercises: [
          "Find both intercepts of y=−2x+10.",
          "Calculate the distance and midpoint between P(−1,4) and Q(5,−4).",
          "Determine whether f(x)=x³−4x is even, odd, or neither.",
          "Find the slope through (−2,3) and (4,15), including its units if x is in seconds and y is in metres.",
          "Explain why the straight-line distance between two survey points may differ from the length of a road connecting them."
        ],
        answerKey: [
          "Set y=0: 0=−2x+10, so x=5 and x-intercept (5,0). Set x=0: y=10 and y-intercept (0,10).",
          "Δx=6 and Δy=−8, so d=√(36+64)=10 units. Midpoint=((−1+5)/2,(4−4)/2)=(2,0).",
          "f(−x)=−x³+4x=−(x³−4x)=−f(x), so it is odd.",
          "m=(15−3)/(4−(−2))=12/6=2 m/s.",
          "The coordinate distance is the direct segment between endpoints. A road may curve, follow terrain, avoid obstacles, or include bends, making its traveled length longer."
        ]
      }
    ),
    makeSection("Chapter 2.4 — Linear and quadratic graphs",
      `LINEAR AND QUADRATIC GRAPHS

1. Linear functions and constant rate of change

A linear function has the general form f(x)=mx+b, where m is the slope and b is the vertical intercept. Its graph is a straight line. The defining property is a constant rate of change: whenever x increases by the same amount, y changes by the same amount. This makes linear models useful for relationships with a constant marginal rate, such as fixed-speed motion or a cost model with a constant cost per unit.

The slope m describes how much the output changes for each one-unit increase in the input. It is calculated from two points using m=(y₂−y₁)/(x₂−x₁). A positive slope means the output increases as the input increases. A negative slope means the output decreases. A zero slope means the output is constant. A vertical line cannot be written as y=f(x) because one x-value corresponds to many y-values.

The intercept b is the value of the output when x=0, provided zero is in the domain. In a cost model C(n)=250n+18000, the slope 250 represents a variable cost of 250 pesos per unit and the intercept 18000 represents the fixed cost. This interpretation depends on the chosen units and on the assumption that the variable cost remains constant.

2. Writing a linear equation from information

A line can be written in slope-intercept form y=mx+b, point-slope form y−y₁=m(x−x₁), or standard form Ax+By=C. Each form emphasizes different information. Slope-intercept form makes the slope and y-intercept visible. Point-slope form is convenient when one point and the slope are known. Standard form may be useful for solving systems or representing constraints.

To construct a line from two points, calculate the slope first, then substitute one point into y=mx+b to determine b. Always verify the equation using the second point. If the equation does not reproduce both points, a sign or arithmetic error has occurred.

3. Quadratic functions and parabolas

A quadratic function has the form f(x)=ax²+bx+c, where a≠0. Its graph is a parabola. If a>0, the parabola opens upward and has a minimum. If a<0, it opens downward and has a maximum. The coefficient a controls the direction and vertical width; the coefficients b and c affect the position of the vertex and intercepts.

The vertex is the turning point of the parabola. Its x-coordinate is x=−b/(2a), and its y-coordinate is found by substituting that x-value into the function. The axis of symmetry is the vertical line x=−b/(2a). The y-intercept is c because f(0)=c. The x-intercepts are the real roots of ax²+bx+c=0, if any exist.

Quadratic models arise in projectile motion under idealized constant gravitational acceleration, in geometric optimization, and in some energy or cost relationships. Their use requires attention to assumptions. A projectile model that ignores air resistance is a simplification; a quadratic cost curve may only fit a limited operating range.

4. The discriminant and number of real roots

For ax²+bx+c=0, the quadratic formula is x=[−b±√(b²−4ac)]/(2a). The discriminant Δ=b²−4ac determines the number of real roots. If Δ>0, there are two distinct real roots. If Δ=0, there is one repeated real root. If Δ<0, there are no real roots.

The discriminant also determines how the parabola meets the x-axis. Two distinct real roots mean the graph crosses the axis at two points. A repeated root means it touches the axis at its vertex. No real roots mean the graph does not intersect the x-axis. This interpretation links algebraic solutions to the graph.

5. Comparing linear and quadratic behavior

A linear function has constant slope. A quadratic function has a slope that changes with x. For a quadratic, the average rate of change between two points depends on the interval. The vertex marks a change from decreasing to increasing for an upward-opening parabola, or from increasing to decreasing for a downward-opening parabola.

A straight-line fit may be suitable when the data show an approximately constant rate over the operating interval. A quadratic fit may be suitable when the data show curvature. More complex models may be required when the system has saturation, discontinuities, multiple operating modes, or strong nonlinear behavior. Model selection should be based on physical reasoning and data quality, not simply on which curve looks attractive.

6. Graphing systematically

For a linear graph, identify the slope and y-intercept, plot the intercept, and use the slope to locate another point. For a quadratic graph, identify the opening direction, calculate the vertex, determine intercepts where practical, and plot additional symmetric points. A table of values can help reveal the shape, but values should be chosen to show important features rather than selected arbitrarily.

Check the scale and units. If the horizontal variable is time in seconds and the vertical variable is displacement in metres, the graph title and axes should say so. A graph with unlabeled axes cannot be interpreted reliably. When comparing two models, use the same scale where possible and identify the range over which the comparison is valid.

7. Engineering interpretation and limitations

A mathematical graph is a model of a relationship. The slope of a displacement-time line may represent velocity; the slope of a cost-output line may represent marginal cost; the vertex of a quadratic may represent a maximum range or minimum cost under stated assumptions. The meaning depends on the quantities and the model.

A model should not be extrapolated without justification. A quadratic that fits a small data range may grow unrealistically outside that range. A linear cost model may fail when production reaches capacity or when bulk discounts apply. Engineers should compare predictions with observations, identify residual errors, and revise the model when its assumptions no longer hold.`,
      [
        "A linear function y=mx+b has constant slope m and y-intercept b.",
        "Slope is the change in output divided by the change in input. Its units are output units per input unit.",
        "A quadratic function ax²+bx+c has a parabolic graph. It opens upward for a>0 and downward for a<0.",
        "The vertex has x-coordinate −b/(2a). The axis of symmetry is x=−b/(2a).",
        "The discriminant Δ=b²−4ac determines whether a quadratic has two, one repeated, or no real roots.",
        "Model selection should consider physical meaning, data range, residuals, assumptions, and whether extrapolation is reasonable."
      ],
      [],
      ["OpenStax, Precalculus, linear and quadratic functions.", "Stewart, Redlin, and Watson, Precalculus: Mathematics for Calculus, polynomial functions and graphing."],
      {
        workedExamples: [
          { title: "Example 1 — Determine a line from two points", problem: "Find the equation of the line through A(2,5) and B(6,17).", solution: ["Calculate slope: m=(17−5)/(6−2)=12/4=3.", "Use y=mx+b and substitute (2,5): 5=3(2)+b.", "Solve b=−1.", "The equation is y=3x−1. Check point B: 3(6)−1=17, so it is correct."] },
          { title: "Example 2 — Find the vertex of a quadratic", problem: "Find the vertex and opening direction of y=x²−4x+1.", solution: ["Here a=1 and b=−4. The vertex x-coordinate is −b/(2a)=4/2=2.", "Substitute x=2: y=2²−4(2)+1=4−8+1=−3.", "The vertex is (2,−3). Since a>0, the parabola opens upward and the vertex is a minimum."] },
          { title: "Example 3 — Use the discriminant", problem: "Determine the number of real roots of 2x²−4x+5=0.", solution: ["Identify a=2, b=−4, c=5.", "Calculate Δ=b²−4ac=(−4)²−4(2)(5)=16−40=−24.", "Because Δ<0, there are no real roots and the graph does not cross the x-axis."] },
          { title: "Example 4 — Interpret a linear cost model", problem: "A fabrication cost is C(n)=18000+250n pesos. Interpret its slope and intercept, then find the cost of 40 units.", solution: ["The slope is 250 pesos per unit, representing the modeled variable cost for each additional unit.", "The intercept is 18000 pesos, representing the fixed cost at zero production.", "C(40)=18000+250(40)=18000+10000=28000 pesos.", "This interpretation assumes the unit cost and fixed cost remain valid at 40 units."] }
        ],
        applications: [
          "Linear motion models describe constant velocity when displacement changes at a constant rate with time.",
          "Linear cost models separate fixed cost from variable cost and can support preliminary production or budgeting estimates.",
          "Quadratic models describe idealized projectile trajectories, parabolic reflectors, and optimization problems with a single turning point."
        ],
        practiceExercises: [
          "Find the equation of the line through (−1,4) and (3,−8).",
          "For y=−2x+6, state the slope and both intercepts.",
          "Find the vertex and opening direction of y=2x²+8x+3.",
          "Use the discriminant to determine the number of real roots of x²−6x+9=0 and x²+2x+5=0.",
          "A machine's output is modeled by P(t)=45t+10. Interpret the slope and intercept, including units if t is in hours and P is in units."
        ],
        answerKey: [
          "m=(−8−4)/(3−(−1))=−12/4=−3. Using (−1,4): 4=−3(−1)+b, so b=1. Equation: y=−3x+1.",
          "Slope −2. x-intercept: 0=−2x+6 gives x=3, so (3,0). y-intercept: (0,6).",
          "x=−8/(4)=−2. y=2(4)+8(−2)+3=8−16+3=−5. Vertex (−2,−5); opens upward because a=2>0.",
          "For x²−6x+9, Δ=36−36=0, one repeated real root. For x²+2x+5, Δ=4−20=−16, no real roots.",
          "Slope 45 units/hour is the constant modeled production rate. Intercept 10 units is the model's initial output at t=0."
        ]
      }
    ),
    makeSection("Chapter 2.5 — Transformations and inverse functions",
      `TRANSFORMATIONS AND INVERSE FUNCTIONS

1. Parent functions and graph transformations

A parent function is a basic graph used as a starting point for understanding related functions. Common examples include f(x)=x, f(x)=x², f(x)=|x|, f(x)=√x, and f(x)=1/x. Transformations move, reflect, stretch, or compress a parent graph. Recognizing these changes allows a student to sketch a new graph without plotting every point from the beginning.

A vertical translation is produced by adding a constant outside the function. The graph y=f(x)+k moves upward by k units when k is positive and downward when k is negative. A horizontal translation is produced by changing the input: y=f(x−h) moves right by h units for positive h, while y=f(x+h) moves left by h units. The sign inside the parentheses appears opposite to the direction of the horizontal shift.

2. Vertical stretches, compressions, and reflections

Multiplying the function by a constant changes its vertical scale. In y=af(x), a factor with absolute value greater than one stretches the graph vertically, while a factor between zero and one compresses it. If a is negative, the graph is also reflected across the x-axis. For example, y=2x² is narrower than y=x², while y=−x² opens downward.

Changing x to −x reflects a graph across the y-axis. The function y=f(−x) is the horizontal reflection of y=f(x). This should not be confused with −f(x), which reflects the graph across the x-axis. Parentheses and the location of the negative sign matter.

3. Combining transformations

A transformed function may include several changes at once. In y=a f(x−h)+k, the value h shifts the graph horizontally, k shifts it vertically, and a controls vertical scaling and possible reflection. The safest method is to identify the parent function first, then read the changes in a consistent order.

For example, y=−2(x−3)²+4 begins with y=x². The graph shifts right 3 units, stretches vertically by a factor of 2, reflects across the x-axis, and shifts up 4 units. Its vertex is (3,4), and it opens downward. The maximum value is 4 because the squared term is nonpositive after multiplication by −2.

4. Inverse functions as reversed mappings

An inverse function reverses the input-output relationship. If f maps an input x to an output y, the inverse maps y back to x. The inverse is written f⁻¹, but this notation does not mean 1/f. It means the inverse function. A function has an inverse that is also a function only if it is one-to-one on the chosen domain.

A function is one-to-one if different inputs produce different outputs. The horizontal-line test checks this property on a graph: if any horizontal line intersects the graph more than once, the function is not one-to-one on that domain. The function f(x)=x² over all real numbers is not one-to-one because f(2)=4 and f(−2)=4. If the domain is restricted to x≥0, the function becomes one-to-one and has an inverse.

5. Finding an inverse algebraically

To find an inverse, write y=f(x), interchange x and y, and solve the resulting equation for y. Then write the result as f⁻¹(x). State the domain and range restrictions. The domain of the inverse is the range of the original function, and the range of the inverse is the domain of the original function.

For f(x)=2x+5, write y=2x+5. Interchange x and y to get x=2y+5. Solve: y=(x−5)/2. Thus f⁻¹(x)=(x−5)/2. Verification by composition should give f(f⁻¹(x))=x and f⁻¹(f(x))=x over the appropriate domains.

6. Restricting a domain to create an inverse

If a function is not one-to-one on its full domain, restrict it to an interval where it is one-to-one. For f(x)=x², choosing x≥0 produces an increasing function with range y≥0. Its inverse is f⁻¹(x)=√x for x≥0. Choosing x≤0 instead produces a decreasing branch with inverse f⁻¹(x)=−√x for x≥0.

The choice of restriction depends on the physical context. If x represents a nonnegative length, the restriction x≥0 is natural. If x represents a signed position, both positive and negative values may matter, and a single inverse may not exist without additional information.

7. Graph relationship between a function and its inverse

The graph of an inverse is the reflection of the original graph across the line y=x. A point (a,b) on the original function becomes (b,a) on the inverse. This coordinate swap explains why the domain and range exchange roles.

The reflection property is a useful visual check, but it does not remove the need to verify domain restrictions. If the original function is not one-to-one, reflecting its full graph may produce a relation that is not a function. Restricting the original domain first resolves this issue.

8. Engineering uses and model limitations

Inverse functions appear when an engineer needs to determine an input from a measured output. A calibration equation may convert temperature into voltage; an inverse calibration estimates temperature from a measured voltage. A flow model may predict discharge from head, while an inverse model estimates the head required to produce a target discharge.

The inverse is reliable only when the original relationship is sufficiently one-to-one over the operating range and the measurement is within the calibrated range. Noise and uncertainty may mean that an inverse estimate is approximate. If multiple inputs can produce the same output, additional measurements or constraints are needed to identify the correct input.`,
      [
        "For y=f(x)+k, shift vertically by k. For y=f(x−h), shift horizontally right by h; y=f(x+h) shifts left by h.",
        "In y=af(x), |a|>1 stretches vertically, 0<|a|<1 compresses vertically, and a<0 also reflects across the x-axis.",
        "f(−x) reflects across the y-axis; −f(x) reflects across the x-axis.",
        "An inverse reverses input and output. The inverse of a function is a function only when the original function is one-to-one on its selected domain.",
        "Find an inverse by writing y=f(x), interchanging x and y, and solving for y. Verify by composition.",
        "The domain and range exchange roles between a function and its inverse. Their graphs reflect across y=x.",
        "Restrict the original domain when necessary to make the function one-to-one; choose a restriction consistent with the physical problem."
      ],
      [],
      ["OpenStax, Precalculus, transformations and inverse functions.", "Stewart, Redlin, and Watson, Precalculus: Mathematics for Calculus, inverse functions and graph transformations."],
      {
        workedExamples: [
          { title: "Example 1 — Describe a transformed parabola", problem: "Describe the transformations, vertex, and opening direction of y=−2(x−3)²+4.", solution: ["The parent function is y=x².", "The expression x−3 shifts the graph 3 units right.", "The factor −2 reflects the graph across the x-axis and stretches it vertically by a factor of 2.", "The +4 shifts it 4 units upward. The vertex is (3,4), and the graph opens downward."] },
          { title: "Example 2 — Find the inverse of a linear function", problem: "Find the inverse of f(x)=3x−6 and verify it.", solution: ["Write y=3x−6.", "Interchange x and y: x=3y−6.", "Add 6 and divide by 3: y=(x+6)/3.", "Thus f⁻¹(x)=(x+6)/3.", "Check f(f⁻¹(x))=3[(x+6)/3]−6=x+6−6=x. The inverse is correct."] },
          { title: "Example 3 — Restrict a quadratic domain", problem: "Find the inverse of f(x)=x² when the original domain is x≥0.", solution: ["Write y=x² with x≥0.", "Interchange x and y: x=y².", "Solve for y: y=±√x. Since the original domain is nonnegative, select the nonnegative branch y=√x.", "The inverse is f⁻¹(x)=√x with domain x≥0."] },
          { title: "Example 4 — Interpret an inverse calibration", problem: "A sensor follows V=0.5T+2, where V is volts and T is degrees Celsius. Solve for T in terms of V.", solution: ["Start with V=0.5T+2.", "Subtract 2: V−2=0.5T.", "Divide by 0.5: T=(V−2)/0.5=2V−4.", "The inverse calibration is T=2V−4. Use it only over the voltage and temperature range for which the sensor calibration is valid."] }
        ],
        applications: [
          "Inverse calibration converts a measured instrument output into the physical quantity being measured, such as temperature, pressure, or displacement.",
          "Graph transformations help compare related design models when an initial condition, offset, scale, or direction changes.",
          "A one-to-one flow or load relationship can be inverted to estimate the input required to achieve a target output, provided the operating range is monotonic."
        ],
        practiceExercises: [
          "Describe the transformations that produce y=3(x+2)²−5 from y=x².",
          "Find the inverse of f(x)=4x+8 and verify it by composition.",
          "Explain why f(x)=x² has no inverse function over all real numbers.",
          "Find the inverse of f(x)=x²−1 when the original domain is x≥0.",
          "A calibration relation is P=4d+10, where P is pressure in kPa and d is displacement in mm. Solve for d as a function of P and state the units."
        ],
        answerKey: [
          "Shift left 2, stretch vertically by 3, and shift down 5. Vertex (−2,−5); opens upward.",
          "y=4x+8; swap x and y: x=4y+8; y=(x−8)/4. Thus f⁻¹(x)=(x−8)/4. Composition in either order simplifies to x.",
          "It is not one-to-one: f(2)=4 and f(−2)=4. A single output would need to map back to two different inputs.",
          "Write y=x²−1, swap x and y: x=y²−1, so y²=x+1. Since the original domain is x≥0, choose y=√(x+1). The inverse is f⁻¹(x)=√(x+1), with x≥−1.",
          "P−10=4d, so d=(P−10)/4. Since P is in kPa and the coefficient is 4 kPa/mm, d is in mm."
        ]
      }
    )
  ],
  "Trigonometric functions and identities": [
    makeSection("Chapter 3.1 — Angles, radians, and the unit circle",
      `ANGLES, RADIAN MEASURE, AND THE UNIT CIRCLE

An angle describes a rotation between two rays with a common endpoint. The initial side is the ray from which rotation begins, and the terminal side is the ray after rotation. Positive angles are conventionally measured counterclockwise and negative angles clockwise. In engineering, angles describe force directions, machine rotation, survey bearings, slopes, oscillation phase, and the orientation of components.

Degrees divide one complete revolution into 360 equal parts. Radians measure an angle through the ratio of arc length to radius. If a circle has radius r and an arc of length s, the central angle in radians is θ=s/r. Therefore s=rθ. One full revolution has arc length 2πr, so its angle is 2π radians. This gives the equivalence 360°=2π rad and 180°=π rad.

To convert degrees to radians, multiply by π/180. To convert radians to degrees, multiply by 180/π. For example, 150° becomes 150π/180=5π/6 radians. A value in radians is dimensionless in the mathematical sense because it is a ratio of two lengths, although the label rad is retained to communicate angular meaning.

The unit circle is a circle of radius one centered at the origin. An angle θ measured from the positive x-axis intersects the unit circle at the point (cosθ,sinθ). This definition extends sine and cosine beyond acute angles in right triangles. It also explains why the signs of sine and cosine depend on the quadrant.

Coterminal angles have the same initial and terminal sides. They differ by a full number of revolutions: θ+2πk radians or θ+360°k, where k is an integer. Coterminal angles are useful when a rotating shaft completes several revolutions but has the same final orientation.

Arc length and sector area formulas require radians. For a central angle θ, arc length is s=rθ and sector area is A=(1/2)r²θ. Substituting degrees directly into these formulas without conversion produces an incorrect result. Always confirm the angular unit before calculating.

In engineering calculations, calculators may operate in degree or radian mode. A trigonometric value can be wrong by a large amount if the mode does not match the input. Record the angle unit in the working and check the calculator setting before evaluating sine, cosine, or tangent.`,
      [
        "A complete revolution is 360°=2π radians; a half revolution is 180°=π radians.",
        "Degree-to-radian conversion: θ_rad=θ_deg(π/180). Radian-to-degree conversion: θ_deg=θ_rad(180/π).",
        "For θ in radians, arc length s=rθ and sector area A=(1/2)r²θ.",
        "On the unit circle, the terminal point is (cosθ,sinθ). This defines sine and cosine for all real angles.",
        "Coterminal angles differ by 2πk radians or 360°k, where k is an integer.",
        "Use radians in arc-length and sector-area formulas and verify the calculator angle mode."
      ],
      [],
      ["OpenStax, Precalculus, radians and the unit circle.", "Stewart, Redlin, and Watson, Precalculus: Mathematics for Calculus, trigonometric functions."],
      {
        workedExamples: [
          { title: "Example 1 — Convert degrees to radians", problem: "Convert 225° to radians.", solution: ["Multiply by π/180: 225°(π/180°).", "Reduce 225/180 to 5/4.", "The result is 5π/4 radians."] },
          { title: "Example 2 — Find arc length", problem: "A pulley has radius 0.18 m and rotates through 2.5 radians. Find the distance traveled by a point on its rim.", solution: ["Use s=rθ because the angle is already in radians.", "Substitute s=0.18(2.5).", "The arc length is 0.45 m."] },
          { title: "Example 3 — Find a coterminal angle", problem: "Give a positive coterminal angle for −π/3.", solution: ["Add one full revolution, 2π: −π/3+2π.", "Write 2π as 6π/3: (−π+6π)/3=5π/3.", "A positive coterminal angle is 5π/3."] }
        ],
        applications: [
          "Rotational machinery uses angular displacement to relate shaft rotation to the linear distance traveled by a point on its circumference.",
          "Surveying and navigation use angular measurements to establish directions and bearings.",
          "Signal analysis uses radians to express phase in periodic electrical and mechanical systems."
        ],
        practiceExercises: [
          "Convert 315° to radians.",
          "Convert 7π/6 radians to degrees.",
          "A wheel of radius 0.4 m rotates through 1.75 rad. Find the arc length.",
          "Find a positive coterminal angle for −5π/4.",
          "Find the sector area for radius 3 m and central angle 2π/3 rad."
        ],
        answerKey: [
          "315π/180=7π/4 radians.",
          "(7π/6)(180/π)=210°.",
          "s=rθ=0.4(1.75)=0.70 m.",
          "Add 2π: −5π/4+8π/4=3π/4.",
          "A=(1/2)r²θ=(1/2)(9)(2π/3)=3π m², approximately 9.425 m²."
        ]
      }
    ),
    makeSection("Chapter 3.2 — Sine, cosine, tangent, and right triangles",
      `SINE, COSINE, TANGENT, AND RIGHT-TRIANGLE APPLICATIONS

Trigonometric ratios connect an angle to side lengths in a right triangle. For an acute angle θ, sine is the opposite side divided by the hypotenuse, cosine is the adjacent side divided by the hypotenuse, and tangent is the opposite side divided by the adjacent side. The hypotenuse is always the side opposite the right angle and is the longest side.

The mnemonic SOH-CAH-TOA summarizes the ratios, but the labels opposite and adjacent depend on the angle being considered. The same physical side may be opposite one acute angle and adjacent to the other. Identify the reference angle before selecting a ratio.

The ratios can be used to find missing sides or angles. If the angle and hypotenuse are known, sine or cosine may be used to determine a leg. If two legs are known, tangent can determine an acute angle. Inverse trigonometric functions, such as sin⁻¹, cos⁻¹, and tan⁻¹, return an angle from a ratio. Calculator mode must match the angle unit expected in the answer.

The unit-circle definitions extend these ratios to angles outside a right triangle. For a point (x,y) on a circle of radius r, cosθ=x/r and sinθ=y/r. Tangent is sinθ/cosθ when cosine is nonzero. This explains the signs in the four quadrants. Sine is positive above the x-axis, cosine is positive to the right of the y-axis, and tangent is positive where sine and cosine have the same sign.

The reciprocal functions are cosecant, secant, and cotangent. They are defined as cscθ=1/sinθ, secθ=1/cosθ, and cotθ=1/tanθ where the denominators are nonzero. The Pythagorean identity sin²θ+cos²θ=1 follows from x²+y²=1 on the unit circle. Dividing by cos²θ gives 1+tan²θ=sec²θ where cosine is nonzero.

A force vector can be resolved into perpendicular components using trigonometry. If a force F makes angle θ measured counterclockwise from the positive x-axis, then Fx=Fcosθ and Fy=Fsinθ. If the angle is measured from the vertical axis or another reference direction, the component relationships must be adjusted. The signs must reflect the actual direction of the vector.

Trigonometry is also used in surveying, ramp design, roof geometry, cable analysis, and navigation. A calculated ratio is only as useful as the geometric model behind it. Confirm that the triangle is right-angled when using right-triangle ratios, identify the reference angle, and check whether the result is physically reasonable.`,
      [
        "For a right triangle: sinθ=opposite/hypotenuse, cosθ=adjacent/hypotenuse, and tanθ=opposite/adjacent.",
        "On a circle of radius r: sinθ=y/r and cosθ=x/r. Tangent is sinθ/cosθ when cosine is nonzero.",
        "Reciprocal identities: cscθ=1/sinθ, secθ=1/cosθ, and cotθ=1/tanθ where defined.",
        "Pythagorean identity: sin²θ+cos²θ=1. Derived identity: 1+tan²θ=sec²θ.",
        "For a vector measured from +x, Fx=Fcosθ and Fy=Fsinθ. Recheck signs and reference direction.",
        "Inverse trigonometric functions return an angle from a known ratio; calculator mode and quadrant must be checked."
      ],
      [],
      ["OpenStax, Precalculus, right-triangle trigonometry and unit-circle definitions.", "Hibbeler, Engineering Mechanics: Statics, force components and vector resolution."],
      {
        workedExamples: [
          { title: "Example 1 — Find a missing side", problem: "A right triangle has hypotenuse 13 cm and an acute angle of 30°. Find the side opposite the angle.", solution: ["Use sine: sin30°=opposite/13.", "Since sin30°=0.5, opposite=13(0.5).", "The opposite side is 6.5 cm."] },
          { title: "Example 2 — Resolve a force into components", problem: "A 10 kN force acts 30° above the positive x-axis. Find its components.", solution: ["Horizontal component: Fx=10cos30°=10(0.8660)=8.66 kN.", "Vertical component: Fy=10sin30°=10(0.5)=5.00 kN.", "Both components are positive because the force points right and upward.", "Check magnitude: √(8.66²+5.00²)≈10 kN."] },
          { title: "Example 3 — Determine an angle", problem: "A ramp rises 1.2 m over a horizontal run of 4.5 m. Find its angle above horizontal.", solution: ["Use tangent: tanθ=opposite/adjacent=1.2/4.5.", "θ=tan⁻¹(0.2667).", "The angle is approximately 14.93° above horizontal."] }
        ],
        applications: [
          "Statics resolves applied forces into horizontal and vertical components before applying equilibrium equations.",
          "Surveying uses trigonometric ratios to estimate height, horizontal distance, and slope from measured angles and lengths.",
          "Civil and mechanical design use trigonometry to determine ramp slopes, roof geometry, cable directions, and machine linkages."
        ],
        practiceExercises: [
          "A right triangle has hypotenuse 20 m and angle 40°. Find the opposite and adjacent sides.",
          "Resolve a 25 kN force at 60° above +x into components.",
          "A right triangle has opposite side 7 and adjacent side 24. Find tanθ and the hypotenuse.",
          "A cable rises 3 m over a horizontal distance of 8 m. Find its angle above horizontal.",
          "Explain why a force angle measured from the vertical axis changes which component uses sine and which uses cosine."
        ],
        answerKey: [
          "Opposite=20sin40°≈12.86 m; adjacent=20cos40°≈15.32 m.",
          "Fx=25cos60°=12.5 kN; Fy=25sin60°≈21.65 kN.",
          "tanθ=7/24. Hypotenuse=√(7²+24²)=25.",
          "θ=tan⁻¹(3/8)≈20.56°.",
          "Sine and cosine are defined relative to the selected reference angle. Changing the reference axis changes which side is opposite and which is adjacent; draw the vector and label its components first."
        ]
      }
    ),
    makeSection("Chapter 3.3 — Graphs, period, amplitude, and phase",
      `TRIGONOMETRIC GRAPHS, PERIOD, AMPLITUDE, AND PHASE

Periodic behavior repeats after a fixed interval. Rotating shafts, alternating current, vibration, sound, and seasonal patterns can often be modeled using sine and cosine functions. The basic functions y=sin x and y=cos x have amplitude 1, midline y=0, and period 2π radians. Their values remain between −1 and 1.

A common sinusoidal model is y=A sin(B(x−C))+D. The amplitude is |A|, which measures the maximum distance from the midline to a peak or trough. The midline is y=D. The period is 2π/|B| when x is measured in radians. The horizontal phase shift is C to the right when C is positive. A negative A reflects the wave across its midline.

Frequency describes the number of complete cycles per unit time. If the period is T seconds, frequency is f=1/T hertz. Angular frequency is ω=2πf radians per second. In a time model such as y=A sin(ωt+φ)+D, the argument must be dimensionless; ω therefore has units rad/s and t has units seconds.

The phase constant φ determines the starting position in the cycle. Two signals can have the same amplitude and frequency but different phases. A phase difference can describe a time delay between voltage and current, or between the motion of two connected components. A phase shift changes timing, not amplitude or period.

When graphing a sinusoid, identify the midline, amplitude, period, and phase shift before plotting. One full cycle can be marked at quarter-period intervals. For a sine curve with no phase shift, the key points are midline crossing, maximum, midline crossing, minimum, and return to the midline. Cosine begins at a maximum when its amplitude is positive.

Engineering signals may include noise, harmonics, offsets, and changing amplitude. A single sinusoid is a simplified model. Compare it with measured data and state the interval over which the model is suitable. Use radians or degrees consistently and label time and amplitude units on the graph.`,
      [
        "For y=A sin(B(x−C))+D, amplitude=|A|, period=2π/|B|, phase shift=C, and midline y=D.",
        "Period T is the time for one complete cycle; frequency f=1/T in hertz.",
        "Angular frequency ω=2πf in rad/s. In y=A sin(ωt+φ)+D, ωt+φ is an angular argument.",
        "A phase shift changes the timing of a cycle. A vertical shift changes the midline.",
        "A negative amplitude reflects the wave across its midline; it does not change the period.",
        "Use a sinusoidal model only when periodic behavior and the assumed constant amplitude/frequency are reasonable."
      ],
      [],
      ["OpenStax, Precalculus, trigonometric graphs and transformations.", "Alexander and Sadiku, Fundamentals of Electric Circuits, sinusoidal signals and phase."],
      {
        workedExamples: [
          { title: "Example 1 — Read sinusoidal parameters", problem: "For y=3sin(2t−π/2)+1, identify amplitude, period, phase shift, and midline.", solution: ["Amplitude is |3|=3.", "B=2, so period=2π/2=π.", "Rewrite 2t−π/2=2(t−π/4), so the phase shift is π/4 to the right.", "The vertical shift is 1, so the midline is y=1."] },
          { title: "Example 2 — Find frequency from period", problem: "A vibration has period 0.025 s. Find frequency and angular frequency.", solution: ["Frequency f=1/T=1/0.025=40 Hz.", "Angular frequency ω=2πf=80π rad/s.", "Numerically, ω≈251.33 rad/s."] },
          { title: "Example 3 — Determine a time delay from phase", problem: "Two 50 Hz signals have a phase difference of π/3 radians. Find the equivalent time shift.", solution: ["Angular frequency is ω=2πf=100π rad/s.", "Time shift Δt=phase difference/ω=(π/3)/(100π).", "Cancel π: Δt=1/300 s≈0.00333 s, or 3.33 ms."] }
        ],
        applications: [
          "AC voltage and current are represented by sinusoids; phase difference is important in power calculations.",
          "Vibration analysis uses amplitude, frequency, and phase to characterize machine motion and identify operating conditions.",
          "Rotating machinery and wave propagation use periodic models to relate angular speed, cycle time, and measured displacement."
        ],
        practiceExercises: [
          "For y=−4cos(3x)+2, state amplitude, period, midline, and reflection.",
          "A signal completes 25 cycles in one second. Find its period and angular frequency.",
          "Find the period of y=5sin(πt/2).",
          "A 60 Hz signal has phase angle π/6. Find the equivalent time shift relative to zero phase.",
          "Explain the difference between amplitude and vertical shift in a sinusoidal model."
        ],
        answerKey: [
          "Amplitude 4; period 2π/3; midline y=2; negative amplitude reflects the cosine across the midline.",
          "f=25 Hz, T=1/25=0.04 s, ω=2π(25)=50π≈157.08 rad/s.",
          "B=π/2, so T=2π/(π/2)=4 time units.",
          "ω=2π(60)=120π; Δt=(π/6)/(120π)=1/720 s≈1.389 ms.",
          "Amplitude measures the maximum distance from the midline; vertical shift sets the midline's height."
        ]
      }
    ),
    makeSection("Chapter 3.4 — Trigonometric identities and equations",
      `TRIGONOMETRIC IDENTITIES AND EQUATIONS

An identity is an equality that is true for every value in the common domain of the expressions. A trigonometric equation is an equality that is true only for selected angle values. Identities are used to simplify expressions, derive equivalent formulas, and solve equations. The distinction matters: proving an identity means showing that both sides agree wherever defined, while solving an equation means finding all angles that satisfy it.

The fundamental Pythagorean identity is sin²θ+cos²θ=1. It follows from the unit-circle equation x²+y²=1 when x=cosθ and y=sinθ. Dividing by cos²θ gives 1+tan²θ=sec²θ, provided cosθ is not zero. Dividing by sin²θ gives 1+cot²θ=csc²θ, provided sinθ is not zero. These conditions matter because division by zero is undefined.

Even-odd identities describe behavior under negative angles: cos(−θ)=cosθ, while sin(−θ)=−sinθ. Addition and subtraction formulas express a trigonometric function of a combined angle using functions of the separate angles. For example, sin(a+b)=sin a cos b+cos a sin b. These formulas are useful when angles are not special angles or when a rotation is composed of multiple rotations.

Double-angle formulas are special cases of the addition formulas: sin2θ=2sinθcosθ and cos2θ=cos²θ−sin²θ. The cosine formula can also be written as 1−2sin²θ or 2cos²θ−1. These alternate forms are selected to match the expression being simplified.

To solve a trigonometric equation, first isolate the trigonometric function when possible. Use known unit-circle values or inverse trigonometric functions to find a reference angle. Then determine every quadrant in which the function has the required sign. If the interval includes more than one revolution, include all coterminal solutions in the interval.

A common error is to divide both sides by a trigonometric expression that might be zero. That can remove valid solutions. Another error is to report only the principal value from an inverse trigonometric function when the equation has multiple solutions. Check all candidates in the original equation and respect the specified interval.

Trigonometric identities are also used in engineering to transform wave equations, resolve rotating vectors, and simplify expressions in alternating-current analysis. Keep angle units consistent, state domain restrictions, and avoid applying an identity where one of its expressions is undefined.`,
      [
        "Fundamental identity: sin²θ+cos²θ=1.",
        "Derived identities: 1+tan²θ=sec²θ and 1+cot²θ=csc²θ, on domains where the denominators are nonzero.",
        "Even-odd identities: cos(−θ)=cosθ and sin(−θ)=−sinθ.",
        "Addition identities: sin(a±b)=sin a cos b±cos a sin b; cos(a±b)=cos a cos b∓sin a sin b.",
        "Double-angle identities: sin2θ=2sinθcosθ and cos2θ=cos²θ−sin²θ.",
        "When solving equations on a specified interval, include every solution and verify candidates in the original equation."
      ],
      [],
      ["OpenStax, Precalculus, trigonometric identities and equations.", "Stewart, Redlin, and Watson, Precalculus: Mathematics for Calculus, trigonometric identities."],
      {
        workedExamples: [
          { title: "Example 1 — Simplify using a Pythagorean identity", problem: "Simplify (1−cos²θ)/sinθ and state the restriction.", solution: ["Use sin²θ+cos²θ=1, so 1−cos²θ=sin²θ.", "The expression becomes sin²θ/sinθ.", "Cancel one factor of sinθ to obtain sinθ.", "The original denominator requires sinθ≠0."] },
          { title: "Example 2 — Solve a sine equation on an interval", problem: "Solve sinθ=1/2 for 0≤θ<2π.", solution: ["The reference angle is π/6 because sin(π/6)=1/2.", "Sine is positive in Quadrants I and II.", "The solutions are θ=π/6 and θ=π−π/6=5π/6.", "Both values lie in the requested interval."] },
          { title: "Example 3 — Apply a double-angle identity", problem: "If sinθ=3/5 and θ is in Quadrant I, find cos2θ.", solution: ["Use cos2θ=1−2sin²θ.", "Substitute sinθ=3/5: cos2θ=1−2(9/25).", "Calculate 1−18/25=7/25.", "Therefore cos2θ=7/25."] }
        ],
        applications: [
          "Identities simplify sinusoidal expressions in electrical circuit analysis and signal processing.",
          "Trigonometric equations determine angular positions or configurations that satisfy geometric and mechanical constraints.",
          "Double-angle and addition identities support calculations involving combined rotations and phase relationships."
        ],
        practiceExercises: [
          "Simplify (1−sin²θ)/cosθ and state the restriction.",
          "Solve cosθ=−√2/2 on 0≤θ<2π.",
          "Use a double-angle identity to find sin2θ when sinθ=3/5 and cosθ=4/5.",
          "Expand sin(a+b) using the addition formula.",
          "Explain why dividing an equation by sinθ may lose solutions when sinθ=0."
        ],
        answerKey: [
          "1−sin²θ=cos²θ, so the expression simplifies to cosθ, with cosθ≠0 in the original expression.",
          "Cosine is negative in Quadrants II and III; reference angle π/4. Solutions: 3π/4 and 5π/4.",
          "sin2θ=2sinθcosθ=2(3/5)(4/5)=24/25.",
          "sin(a+b)=sin a cos b+cos a sin b.",
          "If sinθ=0, division by sinθ is undefined and those values may satisfy the original equation. They must be checked separately before dividing."
        ]
      }
    )
  ],
  "Exponential and logarithmic functions": [
    makeSection("Chapter 4.1 — Exponential functions and their behavior",
      `EXPONENTIAL FUNCTIONS AND THEIR BEHAVIOR

An exponential function has the form f(x)=abˣ, where a is a nonzero initial factor, b is positive, and b is not equal to one. The variable appears in the exponent. This distinguishes exponential behavior from polynomial behavior, where the variable is raised to a fixed power. Exponential models are used for proportional growth and decay, compound interest, idealized population change, radioactive decay, and first-order system response.

The value a is the output when x=0 because b⁰=1. The base b determines whether the function grows or decays as x increases. If b>1, the function increases. If 0<b<1, the function decreases. The graph of an exponential function with positive a remains above the x-axis and approaches zero in one direction without reaching it.

The natural exponential function uses base e, where e is approximately 2.71828. It is written y=eˣ. Continuous proportional change is often modeled by y=y₀eᵏᵗ, where y₀ is the initial value, k is the continuous rate constant, and t is time. If k>0, the model grows; if k<0, it decays. The unit of k is inverse time, such as s⁻¹ or year⁻¹.

Doubling time and half-life are useful interpretations. For growth with k>0, set 2y₀=y₀eᵏᵗ and solve t=ln2/k. For decay with k<0, set y₀/2=y₀eᵏᵗ and solve t=ln2/|k|. These formulas assume the same exponential rate continues throughout the interval.

Exponential models can be useful over a limited range but should not be applied blindly. A population cannot grow without limit in a finite environment, and a chemical process may change rate as concentration, temperature, or available reactant changes. Engineers should compare the model with observed data and identify when its assumptions stop being reasonable.

The exponent must be dimensionless. In y=y₀eᵏᵗ, the product kt has no physical unit because k has inverse-time units and t has time units. This dimensional check is an important way to detect an incorrect rate constant or time conversion.`,
      [
        "An exponential function has the form f(x)=abˣ, with a≠0, b>0, and b≠1.",
        "For b>1, the function grows; for 0<b<1, it decays.",
        "Continuous growth or decay: y=y₀eᵏᵗ, where k has units of inverse time.",
        "For k>0, doubling time is ln2/k. For k<0, half-life is ln2/|k|.",
        "The exponent must be dimensionless; convert time units to match the units of the rate constant.",
        "Exponential models require a constant proportional rate and should be limited to a validated operating range."
      ],
      [],
      ["OpenStax, Precalculus, exponential functions.", "Kreyszig, Advanced Engineering Mathematics, exponential models and differential equations."],
      {
        workedExamples: [
          { title: "Example 1 — Evaluate exponential growth", problem: "A quantity follows P(t)=500(1.04)^t. Find P(3).", solution: ["Substitute t=3: P(3)=500(1.04)³.", "Calculate (1.04)³≈1.124864.", "P(3)≈562.43 units.", "The model predicts about 562.43 units after three time periods."] },
          { title: "Example 2 — Continuous decay", problem: "A sample begins at 80 g and decays according to M(t)=80e^(−0.15t), where t is in hours. Find the mass after 4 hours.", solution: ["Substitute t=4: M(4)=80e^(−0.6).", "Evaluate e^(−0.6)≈0.54881.", "M(4)≈80(0.54881)=43.90 g."] },
          { title: "Example 3 — Find a doubling time", problem: "A continuously growing quantity has rate constant k=0.08 day⁻¹. Find its doubling time.", solution: ["Use t_d=ln2/k.", "Substitute t_d=0.693147/0.08.", "The doubling time is approximately 8.66 days."] }
        ],
        applications: [
          "Radioactive decay and some chemical concentration models use exponential decay over defined conditions.",
          "Continuous growth models estimate population, investment, or biological growth when the proportional rate is approximately constant.",
          "First-order thermal, electrical, and fluid systems often show exponential approach toward or away from an equilibrium value."
        ],
        practiceExercises: [
          "Evaluate f(t)=200(1.05)^t at t=4.",
          "A sample of 120 g decays as M(t)=120e^(−0.2t). Find M(3).",
          "Find the doubling time for k=0.06 year⁻¹.",
          "Find the half-life for k=−0.12 hour⁻¹.",
          "Explain why the product kt must be dimensionless in y=y₀eᵏᵗ."
        ],
        answerKey: [
          "f(4)=200(1.05)^4≈243.10 units.",
          "M(3)=120e^(−0.6)≈120(0.54881)=65.86 g.",
          "t_d=ln2/0.06≈11.55 years.",
          "t_1/2=ln2/0.12≈5.78 hours.",
          "An exponential's exponent is a pure number. Since t has units of time, k must have reciprocal-time units so the units cancel."
        ]
      }
    ),
    makeSection("Chapter 4.2 — Logarithms as inverse functions",
      `LOGARITHMS AS INVERSE FUNCTIONS

A logarithm answers the question: to what exponent must a base be raised to produce a given positive number? The statement log_b(x)=y is equivalent to bʸ=x, where b>0, b≠1, and x>0. The logarithm is the inverse operation of exponentiation. This relationship makes logarithms useful for solving equations in which the unknown appears in an exponent.

The logarithm of one is zero because every valid base raised to zero equals one. The logarithm of the base itself is one because b¹=b. Logarithms with base 10 are called common logarithms and are often written log x. Logarithms with base e are natural logarithms and are written ln x. The natural logarithm is especially common in engineering models involving continuous growth, decay, and differential equations.

Logarithm laws follow from exponent laws. The product rule states log_b(MN)=log_b M+log_b N. The quotient rule states log_b(M/N)=log_b M−log_b N. The power rule states log_b(Mᵖ)=p log_b M. In real-valued logarithms, every argument must be positive. A product rule does not permit a zero or negative argument.

The change-of-base formula is log_b x=ln x/ln b. It allows a calculator with common or natural logarithm keys to evaluate logarithms in other bases. The denominator ln b must not be zero, which is why b cannot equal one.

A frequent error is splitting a logarithm of a sum. There is no general identity log(M+N)=log M+log N. The product rule applies only to multiplication inside the logarithm. For example, log(2·5)=log2+log5, but log(2+5) cannot be split that way.

Logarithmic scales appear in engineering and science. Decibels express ratios on a logarithmic scale, pH expresses hydrogen-ion activity logarithmically, and earthquake magnitude uses a logarithmic relationship. The exact formula and reference quantity must be known before interpreting a logarithmic value. A change of one unit on a logarithmic scale does not generally mean a simple one-unit physical change.

The domain restriction is essential. For log(x−3), the argument requires x−3>0, so x>3. When solving a logarithmic equation, write these restrictions before manipulating the equation and check the final candidate in the original expression.`,
      [
        "Definition: log_b(x)=y if and only if bʸ=x, with b>0, b≠1, and x>0.",
        "Product rule: log_b(MN)=log_b M+log_b N. Quotient rule: log_b(M/N)=log_b M−log_b N.",
        "Power rule: log_b(Mᵖ)=p log_b M, where the logarithm arguments are valid.",
        "Change of base: log_b x=ln x/ln b.",
        "A real logarithm requires a positive argument. Logarithms do not distribute over addition.",
        "Common logarithms use base 10; natural logarithms use base e."
      ],
      [],
      ["OpenStax, Precalculus, logarithmic functions and properties.", "Kreyszig, Advanced Engineering Mathematics, logarithmic and exponential functions."],
      {
        workedExamples: [
          { title: "Example 1 — Evaluate a logarithm", problem: "Evaluate log₂32.", solution: ["Ask which exponent on 2 produces 32.", "Since 2⁵=32, log₂32=5."] },
          { title: "Example 2 — Expand a logarithmic expression", problem: "Expand log₃(9x²/y), assuming x>0 and y>0.", solution: ["Apply the quotient rule: log₃(9x²)−log₃y.", "Apply the product and power rules: log₃9+log₃(x²)−log₃y.", "Simplify log₃9=2 and log₃(x²)=2log₃x.", "The result is 2+2log₃x−log₃y."] },
          { title: "Example 3 — Change the base", problem: "Evaluate log₅20 using natural logarithms.", solution: ["Use log₅20=ln20/ln5.", "Substitute approximate values: 2.995732/1.609438.", "The result is approximately 1.8614."] }
        ],
        applications: [
          "Decibel calculations use logarithms to express ratios of power or intensity.",
          "pH uses a logarithmic definition to represent hydrogen-ion activity.",
          "Natural logarithms convert exponential relationships into linear equations in time or another exponent variable."
        ],
        practiceExercises: [
          "Evaluate log₃81.",
          "Expand log₂(8x³/y), assuming x>0 and y>0.",
          "Condense 2log₅x+log₅y into one logarithm.",
          "Use change of base to evaluate log₇50 to four decimal places.",
          "State the domain of h(x)=ln(5−2x)."
        ],
        answerKey: [
          "log₃81=4 because 3⁴=81.",
          "log₂8+3log₂x−log₂y=3+3log₂x−log₂y.",
          "2log₅x=log₅(x²); adding gives log₅(x²y).",
          "log₇50=ln50/ln7≈2.0102.",
          "Require 5−2x>0, so x<2.5. Domain is (−∞,2.5)."
        ]
      }
    ),
    makeSection("Chapter 4.3 — Solving exponential and logarithmic equations",
      `SOLVING EXPONENTIAL AND LOGARITHMIC EQUATIONS

An exponential equation contains the unknown in an exponent. A logarithmic equation contains a logarithm of an expression involving the unknown. The solution method depends on the structure. If both sides can be expressed using the same positive base other than one, equate the exponents. If the bases cannot be matched, take logarithms of both sides.

For example, if 3^(2x−1)=27, rewrite 27 as 3³. Since the bases are equal and valid, 2x−1=3, giving x=2. If the equation is 5^x=17, the right side is not an integer power of 5, so take natural logarithms: x ln5=ln17 and x=ln17/ln5.

For equations involving e, natural logarithms are especially convenient. If e^(kt)=A, take ln of both sides to obtain kt=ln A, then t=ln A/k. The quantity A must be positive because the real logarithm of a nonpositive number is undefined. Also, k must not be zero when dividing by k.

A logarithmic equation can be converted to exponential form. If log_b(f(x))=c, then f(x)=b^c. The original argument restriction f(x)>0 still applies. When several logarithms appear, combine them using product, quotient, and power rules only when all arguments are valid.

Checking solutions is essential because algebraic transformations may introduce candidates that violate the original domain. For example, if an equation contains ln(x−1), then x must be greater than one. Any candidate at or below one is invalid even if it satisfies a transformed equation.

Some equations require numerical methods because they cannot be solved exactly using elementary algebra. In those cases, an engineer may use graphing, iteration, or numerical root-finding. The numerical result should include appropriate precision and a check by substitution or residual evaluation.

Applications include estimating time for a decaying concentration to reach a threshold, finding the time required for a system to approach a target value, and solving for an input from a logarithmic measurement scale. Always state units and assumptions, and distinguish an exact algebraic answer from an approximate numerical estimate.`,
      [
        "If aˣ=aʸ for a>0 and a≠1, then x=y.",
        "If bases cannot be matched, take logarithms of both sides and use log(aˣ)=x log a.",
        "For eᵏᵗ=A, t=ln A/k, provided A>0 and k≠0.",
        "For log_b(f(x))=c, convert to f(x)=bᶜ and retain the restriction f(x)>0.",
        "Check every candidate in the original equation; invalid logarithm arguments create extraneous solutions.",
        "Some exponential and logarithmic equations require numerical methods; report units, precision, and a substitution check."
      ],
      [],
      ["OpenStax, Precalculus, exponential and logarithmic equations.", "Kreyszig, Advanced Engineering Mathematics, exponential and logarithmic equations."],
      {
        workedExamples: [
          { title: "Example 1 — Solve by matching bases", problem: "Solve 3^(2x−1)=27.", solution: ["Rewrite 27 as 3³.", "Equate exponents: 2x−1=3.", "Add 1 and divide by 2: x=2.", "Check: 3^(4−1)=3³=27."] },
          { title: "Example 2 — Solve using natural logarithms", problem: "Solve 5^x=17.", solution: ["Take ln of both sides: ln(5^x)=ln17.", "Use the power rule: x ln5=ln17.", "Divide: x=ln17/ln5≈1.7604.", "Substitution gives 5^1.7604≈17, subject to rounding."] },
          { title: "Example 3 — Solve a logarithmic equation", problem: "Solve ln(x−1)=2.", solution: ["The original domain requires x−1>0, so x>1.", "Convert to exponential form: x−1=e².", "Therefore x=1+e²≈8.3891.", "The result satisfies x>1, so it is valid."] },
          { title: "Example 4 — Find a decay time", problem: "A concentration follows C(t)=100e^(−0.2t). Find the time when C=40.", solution: ["Set 40=100e^(−0.2t), then divide by 100: 0.4=e^(−0.2t).", "Take ln: ln0.4=−0.2t.", "Solve t=−ln0.4/0.2≈4.5815 time units.", "The positive time is consistent with a decaying quantity falling from 100 to 40."] }
        ],
        applications: [
          "Exponential decay equations estimate when a contaminant or chemical concentration reaches a specified threshold.",
          "Logarithmic equations convert sensor readings or logarithmic scales back into physical quantities.",
          "Growth and response models use logarithms to solve for elapsed time or rate constants."
        ],
        practiceExercises: [
          "Solve 2^(x+2)=32.",
          "Solve 7^x=20 to four decimal places.",
          "Solve log₃(x+4)=2 and state the domain restriction.",
          "Solve ln(2x−1)=0.",
          "A quantity follows A(t)=250e^(−0.1t). Find the time when A=100."
        ],
        answerKey: [
          "32=2⁵, so x+2=5 and x=3.",
          "x=ln20/ln7≈1.5390.",
          "Domain x+4>0, so x>−4. Convert: x+4=3²=9, so x=5; valid.",
          "Domain 2x−1>0, so x>0.5. Since ln(2x−1)=0, 2x−1=e⁰=1, so x=1; valid.",
          "100=250e^(−0.1t), so 0.4=e^(−0.1t). ln0.4=−0.1t; t=−ln0.4/0.1≈9.1629 time units."
        ]
      }
    )
  ],
  "Analytic geometry": [
    makeSection("Chapter 5.1 — Distance, midpoint, and coordinate geometry",
      "Analytic geometry uses algebraic equations to describe geometric objects in a coordinate system. It provides a bridge between a drawing and a calculable model. In engineering layouts, coordinates locate points, distance measures separation, and midpoint calculations locate centers between two positions. Coordinate units must be consistent and the reference origin must be defined.",
      ["Distance: d=√[(x₂−x₁)²+(y₂−y₁)²], derived from the Pythagorean theorem.", "Midpoint: M=((x₁+x₂)/2,(y₁+y₂)/2).", "The slope of a nonvertical line through two points is m=(y₂−y₁)/(x₂−x₁). A vertical line has undefined slope.", "Parallel nonvertical lines have equal slopes. Perpendicular nonvertical lines have slopes whose product is −1.", "Coordinate calculations depend on the chosen axes and datum; a correct calculation in the wrong coordinate reference may still be unusable."],
      ["Find distance from A(2,3) to B(8,11): d=√(6²+8²)=√100=10 units.", "Midpoint is ((2+8)/2,(3+11)/2)=(5,7).", "Slope AB=(11−3)/(8−2)=8/6=4/3."],
      ["OpenStax, Precalculus, analytic geometry."],
      {
        workedExamples: [
          { title: "Example 1 — Distance, midpoint, and slope", problem: "Given A(2, 3) and B(8, 11), determine the distance AB, the midpoint M, and the slope of AB.", solution: ["Identify the coordinate differences: Δx = 8 − 2 = 6 and Δy = 11 − 3 = 8.", "Distance follows from the Pythagorean theorem because the horizontal and vertical changes form the legs of a right triangle: d = √(Δx² + Δy²) = √(6² + 8²) = √100 = 10 coordinate units.", "The midpoint is halfway in both directions: M = ((2 + 8)/2, (3 + 11)/2) = (5, 7).", "Slope is vertical change divided by horizontal change: m = Δy/Δx = 8/6 = 4/3. The positive value means the line rises from left to right.", "Check: moving from A to B means 6 units right and 8 units up. The 6–8–10 right triangle confirms the distance, and (5,7) is equally far from both endpoints."] },
          { title: "Example 2 — A line segment in a site layout", problem: "Two survey control points are P(12, 5) m and Q(20, 20) m in a local Cartesian grid. Find their horizontal grid distance, midpoint, and slope.", solution: ["Calculate Δx = 20 − 12 = 8 m and Δy = 20 − 5 = 15 m.", "Distance: PQ = √(8² + 15²) = √289 = 17 m. This is a plan distance in the stated grid, not automatically a ground distance if the coordinate system requires scale or elevation corrections.", "Midpoint: M = ((12 + 20)/2, (5 + 20)/2) = (16, 12.5) m.", "Slope: m = 15/8 = 1.875. The line rises 1.875 units vertically for each unit horizontally in this coordinate representation.", "The coordinate units are metres, so the distance and midpoint coordinates are in metres. Slope is a ratio and has no units."] }
        ],
        applications: [
          "Surveying and setting out: coordinates identify control points, building corners, road centerlines, and utility locations. Distance and midpoint calculations help check spacing and locate intermediate points, but the coordinate reference system, datum, projection, and survey accuracy must be confirmed.",
          "Road and site geometry: slope between two plan points describes a straight-line gradient in the chosen coordinate plane. For actual road grade, use elevation change divided by horizontal distance; do not mistake a plan-coordinate slope for vertical grade.",
          "Structural and architectural layout: midpoint coordinates can locate the center between two supports, grid intersections, or endpoints of a member. Real construction layout must account for dimensions, tolerances, and the approved drawings.",
          "Computer-aided drafting and GIS: point coordinates, line lengths, and geometric relationships are basic operations in CAD, mapping, and spatial data processing."
        ],
        practiceExercises: [
          "For A(−1, 2) and B(5, 10), calculate the distance, midpoint, and slope.",
          "For C(4, −3) and D(4, 9), calculate the distance and midpoint. Explain why the slope is undefined.",
          "A straight site boundary joins P(10, 6) m and Q(22, 11) m. Find its length, midpoint, and slope.",
          "The midpoint of a segment is M(3, 4). One endpoint is A(−2, 7). Determine the other endpoint B.",
          "Explain why a coordinate distance calculated from a local grid may differ from a measured ground distance."
        ],
        answerKey: [
          "1. Δx = 6 and Δy = 8. Distance = √(36 + 64) = 10 units. Midpoint = (2, 6). Slope = 8/6 = 4/3.",
          "2. Δx = 0 and Δy = 12. Distance = 12 units. Midpoint = (4, 3). The slope is undefined because the line is vertical and the slope formula would require division by zero.",
          "3. Δx = 12 m and Δy = 5 m. Length = √(144 + 25) = 13 m. Midpoint = (16, 8.5) m. Slope = 5/12.",
          "4. Use B = (2xM − xA, 2yM − yA). Thus B = (2(3) − (−2), 2(4) − 7) = (8, 1).",
          "5. A grid may use a map projection or local scale factor, while a ground measurement follows the physical surface. Elevation, projection distortion, calibration, instrument precision, and the defined reference system can affect the comparison. The coordinate reference and required correction must be stated."
        ]
      }),
    makeSection("Chapter 5.2 — Equations of lines and circles",
      `EQUATIONS OF LINES AND CIRCLES

A line in the Cartesian plane represents a constant direction and a constant rate of change. The slope-intercept form y=mx+b identifies the slope m and y-intercept b. The point-slope form y−y₁=m(x−x₁) is convenient when a known point and slope are available. The standard form Ax+By=C is useful when combining line equations in systems or expressing geometric constraints.

The slope is the ratio of vertical change to horizontal change. A positive slope rises from left to right, a negative slope falls, and a zero slope is horizontal. A vertical line has no defined slope and is written x=a. A horizontal line is written y=b. Parallel nonvertical lines have equal slopes. Perpendicular nonvertical lines have slopes whose product is −1.

To write a line through two points, first calculate the slope, then use point-slope form with either point. Expand and rearrange if slope-intercept or standard form is needed. Verify the equation by substituting both points. If both points do not satisfy the equation, review the slope and sign arithmetic.

A circle is the set of all points at a fixed distance r from a center (h,k). Applying the distance formula to a general point (x,y) and the center gives (x−h)²+(y−k)²=r². This is the standard equation of a circle. The center is (h,k), and the radius is r. The squared radius is r², so a negative value for r² would not describe a real circle.

An expanded circle equation can be converted to standard form by completing the square separately in x and y. Group the x-terms and y-terms, move the constant to the other side, complete each square, and add the required values to both sides. The resulting equation reveals the center and radius.

Lines and circles are useful for describing boundaries, offsets, circular components, turning paths, and geometric constraints. A coordinate equation must still be interpreted in the correct reference system. In site layout, coordinate units and datum must be known. In mechanical design, a circle may represent a shaft or bearing centerline, but manufacturing tolerances and clearances are additional requirements beyond the ideal equation.`,
      ["Slope-intercept form: y=mx+b. Point-slope form: y−y₁=m(x−x₁).", "A vertical line is x=a and a horizontal line is y=b.", "Parallel nonvertical lines have equal slopes; perpendicular nonvertical lines have slopes whose product is −1.", "Circle equation: (x−h)²+(y−k)²=r², with center (h,k) and radius r.", "Complete the square in both coordinates to convert an expanded circle equation to standard form.", "Verify a line equation with its known points and interpret all coordinate units."],
      [],
      ["OpenStax, Precalculus, analytic geometry and circles.", "Hibbeler, Engineering Mechanics: Statics, coordinate geometry and applications."],
      {
        workedExamples: [
          { title: "Example 1 — Find a line through a point", problem: "Find the equation of the line with slope −2 through (1,4).", solution: ["Use point-slope form: y−4=−2(x−1).", "Expand: y−4=−2x+2.", "Add 4: y=−2x+6.", "Check the point: when x=1, y=−2+6=4."] },
          { title: "Example 2 — Find a circle equation", problem: "Write the equation of a circle centered at (3,−2) with radius 5.", solution: ["Use (x−h)²+(y−k)²=r².", "Substitute h=3, k=−2, and r=5.", "The equation is (x−3)²+(y+2)²=25."] },
          { title: "Example 3 — Complete the square", problem: "Find the center and radius of x²+y²−6x+4y−12=0.", solution: ["Group terms: (x²−6x)+(y²+4y)=12.", "Complete the x-square by adding 9 and the y-square by adding 4 to both sides.", "(x−3)²+(y+2)²=12+9+4=25.", "The center is (3,−2) and radius is 5."] }
        ],
        applications: ["Line equations describe straight site boundaries, centerlines, and constant-grade segments in coordinate models.", "Circle equations describe circular shafts, tanks, bearings, turning paths, and radial clearances.", "Perpendicular and parallel line relationships support layout checks and geometric design."],
        practiceExercises: ["Find the line through (−2,3) with slope 4.", "Find the slope of the line through (1,5) and (5,−3).", "Write the circle equation with center (−1,4) and radius 3.", "Convert x²+y²+2x−8y+8=0 to standard form and identify center and radius.", "Explain why a vertical line cannot be expressed as y=mx+b."],
        answerKey: ["y−3=4(x+2), so y=4x+11.", "m=(−3−5)/(5−1)=−8/4=−2.", "(x+1)²+(y−4)²=9.", "(x+1)²+(y−4)²=9; center (−1,4), radius 3.", "A vertical line has Δx=0, so its slope formula requires division by zero; it is represented by x=a."]
      }
    ),
    makeSection("Chapter 5.3 — Parabolas, ellipses, and hyperbolas",
      `PARABOLAS, ELLIPSES, AND HYPERBOLAS

Conic sections are curves produced by intersecting a plane with a double cone. The main conics are circles, parabolas, ellipses, and hyperbolas. Their equations describe geometric relationships and can model reflectors, orbits, trajectories, and some location systems. The standard form of a conic reveals its center or vertex, orientation, and scale.

A parabola is the set of points equally distant from a fixed point called the focus and a fixed line called the directrix. A vertical parabola can be written (x−h)²=4p(y−k), while a horizontal parabola can be written (y−k)²=4p(x−h). The vertex is (h,k). The sign of p determines the opening direction, and |p| is the distance from the vertex to the focus and from the vertex to the directrix.

An ellipse is the set of points for which the sum of distances to two foci is constant. In standard form, a horizontal ellipse is (x−h)²/a²+(y−k)²/b²=1 with a>b. Its center is (h,k), its horizontal semi-major axis is a, and its vertical semi-minor axis is b. For a vertical major axis, the denominators switch positions. The focal distance satisfies c²=a²−b².

A hyperbola is the set of points for which the absolute difference of distances to two foci is constant. A horizontal hyperbola has form (x−h)²/a²−(y−k)²/b²=1. Its center is (h,k), and its vertices lie a distance a to the left and right of the center. Its asymptotes are y−k=±(b/a)(x−h). A vertical hyperbola has the positive and negative terms reversed.

To identify a conic from an equation, arrange the terms, complete the square where needed, and compare the result with a standard form. The signs and denominators matter. An ellipse has two positive squared terms added; a hyperbola has one positive and one negative squared term; a parabola has only one squared variable in its standard orientation.

Conics appear in engineering in several ways. A parabolic reflector can direct waves or light toward a focus. A parabolic trajectory is an idealized projectile path when gravity is constant and air resistance is neglected. Ellipses describe some orbital paths, while hyperbolas can appear in time-difference location methods. These models should not be treated as exact descriptions without checking physical assumptions and measurement accuracy.`,
      ["Vertical parabola: (x−h)²=4p(y−k); horizontal parabola: (y−k)²=4p(x−h).", "For a parabola, vertex is (h,k); the focus and directrix are |p| from the vertex in opposite directions.", "Horizontal ellipse: (x−h)²/a²+(y−k)²/b²=1 with a>b; focal relation c²=a²−b².", "Horizontal hyperbola: (x−h)²/a²−(y−k)²/b²=1; asymptotes are y−k=±(b/a)(x−h).", "Complete squares and compare signs and denominators to identify the conic and its orientation.", "Conic models are idealizations and must be checked against the real geometry and physical assumptions."],
      [],
      ["OpenStax, Precalculus, conic sections.", "Stewart, Redlin, and Watson, Precalculus: Mathematics for Calculus, analytic geometry."],
      {
        workedExamples: [
          { title: "Example 1 — Find parabola features", problem: "For x²=8y, find the vertex, focus, directrix, and opening direction.", solution: ["Compare with x²=4py. Thus 4p=8 and p=2.", "The vertex is (0,0).", "The focus is (0,p)=(0,2).", "The directrix is y=−p=−2. Since p is positive, the parabola opens upward."] },
          { title: "Example 2 — Identify an ellipse", problem: "For x²/25+y²/9=1, identify the center, semi-major axis, semi-minor axis, and foci.", solution: ["The center is (0,0).", "The larger denominator is 25 under x², so the major axis is horizontal with a=5 and b=3.", "Compute c²=a²−b²=25−9=16, so c=4.", "The foci are (−4,0) and (4,0)."] },
          { title: "Example 3 — Identify a hyperbola", problem: "For x²/9−y²/4=1, find the vertices and asymptotes.", solution: ["The center is (0,0), a=3, and b=2.", "The positive x-term means the hyperbola opens left and right.", "Vertices are (−3,0) and (3,0).", "Asymptotes are y=±(b/a)x=±(2/3)x."] }
        ],
        applications: ["Parabolic reflectors use the focus property to direct light, radio waves, or sound.", "Idealized projectile trajectories are parabolic when acceleration is constant and air resistance is neglected.", "Elliptical and hyperbolic curves appear in orbital models and some navigation or location methods."],
        practiceExercises: ["For (x−1)²=12(y+2), find vertex, p, focus, directrix, and opening direction.", "For (x−2)²/36+(y+1)²/16=1, find center, semi-axes, and foci.", "For (y−3)²/4−(x+1)²/9=1, identify center, orientation, vertices, and asymptotes.", "Explain the physical assumption that makes a projectile trajectory approximately parabolic."],
        answerKey: ["Vertex (1,−2); 4p=12 so p=3; focus (1,1); directrix y=−5; opens upward.", "Center (2,−1); a=6 horizontal and b=4 vertical; c=√(36−16)=√20=2√5. Foci (2±2√5,−1).", "Center (−1,3); vertical hyperbola with a=2 and b=3; vertices (−1,1) and (−1,5); asymptotes y−3=±(2/3)(x+1).", "The model assumes constant gravitational acceleration and neglects air resistance and other forces that would alter the path."]
      }
    )
  ],
  "Vectors and components": [
    makeSection("Chapter 6.1 — Scalars, vectors, and vector notation",
      `SCALARS, VECTORS, AND VECTOR NOTATION

A scalar is a quantity described by magnitude alone. Examples include mass, time, temperature, energy, volume, and speed. A vector has both magnitude and direction. Examples include displacement, velocity, acceleration, and force. This difference is important because two equal magnitudes can have different physical effects when they point in different directions.

A vector is commonly drawn as an arrow. The arrow length represents magnitude according to a selected scale, and the arrowhead indicates direction. In two-dimensional Cartesian coordinates, a vector may be written as A=Aₓi+Aᵧj, where i and j are unit vectors along the positive x- and y-axes. Its component form is the ordered pair (Aₓ,Aᵧ). Components are signed: a negative x-component means the vector points partly toward the negative x-direction.

The magnitude of a two-dimensional vector is |A|=√(Aₓ²+Aᵧ²). This follows from the Pythagorean theorem because the components form perpendicular sides of a right triangle. The direction measured counterclockwise from the positive x-axis can be found using θ=atan2(Aᵧ,Aₓ). The two-argument arctangent is preferred because it uses both component signs to select the correct quadrant.

A vector's magnitude is never negative. Its components can be positive, negative, or zero. A vector with components (0,0) is the zero vector and has no defined direction. Unit vectors have magnitude one and are used to indicate direction without changing scale.

Vectors can be added geometrically using the head-to-tail method or algebraically by adding corresponding components. They can be multiplied by scalars, which changes magnitude and may reverse direction if the scalar is negative. Vectors should not be added by simply adding their magnitudes unless they are collinear and the direction signs are properly considered.

In engineering mechanics, force is a vector because its effect depends on both size and direction. A 5 kN force east and a 5 kN force west have equal magnitudes but cancel when applied along the same line in opposite directions. A 3 kN force east and a 4 kN force north do not produce a 7 kN resultant; their perpendicular resultant has magnitude 5 kN.

The coordinate system and sign convention must be stated before calculations begin. Changing the axes changes the component values, but it does not change the physical vector. A correct solution should be independent of the chosen coordinate description.`,
      ["A scalar has magnitude only; a vector has magnitude and direction.", "In two dimensions, A=Aₓi+Aᵧj. The components Aₓ and Aᵧ are signed quantities.", "Magnitude: |A|=√(Aₓ²+Aᵧ²). Direction from +x: θ=atan2(Aᵧ,Aₓ).", "A unit vector has magnitude one. The zero vector has zero magnitude and no defined direction.", "Add vectors by components or by a geometric head-to-tail construction; do not add magnitudes directly unless directions justify it.", "The component values depend on the coordinate system, while the physical vector does not."],
      [],
      ["Hibbeler, Engineering Mechanics: Statics, vector operations and force vectors.", "Beer et al., Vector Mechanics for Engineers: Statics, force vectors."],
      {
        workedExamples: [
          { title: "Example 1 — Magnitude and direction from components", problem: "A=(3,4). Find its magnitude and direction from +x.", solution: ["Magnitude: |A|=√(3²+4²)=√25=5.", "Direction: θ=atan2(4,3)≈53.13°.", "The vector has magnitude 5 units and points in Quadrant I."] },
          { title: "Example 2 — Identify a quadrant", problem: "B=(−6,8). Find its magnitude and identify its quadrant.", solution: ["|B|=√((-6)²+8²)=√100=10.", "The x-component is negative and y-component positive, so B lies in Quadrant II.", "Its direction from +x is approximately 126.87°."] },
          { title: "Example 3 — Distinguish scalar and vector quantities", problem: "Classify mass, force, speed, velocity, energy, and displacement.", solution: ["Mass, speed, and energy are scalars.", "Force, velocity, and displacement are vectors because each has magnitude and direction."] }
        ],
        applications: ["Statics represents applied forces and support reactions as vectors.", "Surveying and navigation use displacement vectors to describe direction and separation between locations.", "Computer graphics and robotics use vector coordinates to represent position, movement, and orientation."]
        ,
        practiceExercises: ["Classify pressure, acceleration, distance, momentum, and temperature as scalar or vector quantities.", "Find the magnitude of C=(−5,12).", "A vector has components (−4,−4). Identify its quadrant and magnitude.", "Explain why a 6 N east vector and a 6 N north vector do not have a 12 N resultant."],
        answerKey: ["Pressure, distance, and temperature are scalars; acceleration and momentum are vectors.", "|C|=√(25+144)=13.", "Quadrant III; magnitude √(16+16)=√32=4√2≈5.657.", "The vectors are perpendicular. Their resultant magnitude is √(6²+6²)=6√2≈8.49 N, not 12 N."]
      }
    ),
    makeSection("Chapter 6.2 — Resolving vectors into components",
      `RESOLVING VECTORS INTO COMPONENTS

Resolving a vector means expressing it as components along selected coordinate axes. Components are useful because perpendicular directions can be analyzed independently. In two-dimensional statics, a force system is often reduced to the sum of all horizontal components and the sum of all vertical components.

If a vector of magnitude A makes an angle θ measured counterclockwise from the positive x-axis, its components are Aₓ=Acosθ and Aᵧ=Asinθ. The formulas come from the definitions of cosine and sine in a right triangle. The component signs must match the direction shown in the diagram.

The reference axis matters. If the angle is measured from the positive y-axis, the horizontal component is associated with sine and the vertical component with cosine. If the vector points left, its x-component is negative. If it points downward, its y-component is negative. Never rely on the calculator's sign alone; draw the vector and assign signs from its direction.

In three dimensions, a vector has components Aₓ, Aᵧ, and A_z, and its magnitude is √(Aₓ²+Aᵧ²+A_z²). Direction angles α, β, and γ are measured from the positive coordinate axes. The direction cosines are cosα=Aₓ/|A|, cosβ=Aᵧ/|A|, and cosγ=A_z/|A|. Their squares sum to one.

A useful check is to reconstruct the magnitude from the components. The result should equal the original magnitude, apart from rounding. If a component is larger than the original magnitude, or if the signs contradict the diagram, the resolution should be reviewed.

Vector resolution is used in force equilibrium, inclined-plane analysis, cable loading, wind loading, and motion analysis. In every case, the angle reference and axis directions must be clearly stated.`,
      ["For θ measured from +x: Aₓ=Acosθ and Aᵧ=Asinθ.", "For an angle measured from +y, the sine and cosine assignments change; signs still follow the vector direction.", "In three dimensions, |A|=√(Aₓ²+Aᵧ²+A_z²).", "Direction cosines satisfy cos²α+cos²β+cos²γ=1.", "Check the signs from the sketch and reconstruct the magnitude from the components."],
      [],
      ["Hibbeler, Engineering Mechanics: Statics, force vectors and components.", "Beer et al., Vector Mechanics for Engineers: Statics, three-dimensional force systems."],
      {
        workedExamples: [
          { title: "Example 1 — Resolve a force from the x-axis", problem: "A 200 N force acts 30° above +x. Find Fx and Fy.", solution: ["Fx=200cos30°=200(0.8660)=173.2 N.", "Fy=200sin30°=200(0.5)=100 N.", "Both are positive because the force points right and upward.", "Magnitude check: √(173.2²+100²)≈200 N."] },
          { title: "Example 2 — Angle measured from the y-axis", problem: "A 500 N force points 40° left of +y. Find its components.", solution: ["The horizontal component points left: Fx=−500sin40°≈−321.4 N.", "The vertical component points upward: Fy=500cos40°≈383.0 N.", "The negative x sign and positive y sign place the vector in Quadrant II."] },
          { title: "Example 3 — Three-dimensional magnitude", problem: "A=(2,−3,6). Find its magnitude.", solution: ["Use |A|=√(Aₓ²+Aᵧ²+A_z²).", "|A|=√(2²+(−3)²+6²)=√(4+9+36)=√49=7."] }
        ],
        applications: ["Force components allow engineers to write horizontal and vertical equilibrium equations.", "Three-dimensional components describe cable forces, aircraft motion, and loads on spatial structures.", "Vector components are used in numerical simulations because coordinate-wise operations are straightforward to compute."],
        practiceExercises: ["Resolve a 150 N force at 45° above +x.", "A 300 N force points 25° below the negative x-axis. Find its components.", "Find the magnitude of V=(−2,5,−6).", "A vector of magnitude 10 has components (6,8). Verify its magnitude and find its direction from +x."],
        answerKey: ["Fx=150cos45°≈106.1 N; Fy=150sin45°≈106.1 N.", "Fx=−300cos25°≈−271.9 N; Fy=−300sin25°≈−126.8 N.", "|V|=√(4+25+36)=√65≈8.062.", "Magnitude √(36+64)=10; direction atan2(8,6)≈53.13°."]
      }
    ),
    makeSection("Chapter 6.3 — Vector addition, subtraction, and resultant",
      `VECTOR ADDITION, SUBTRACTION, AND RESULTANTS

The resultant is the single vector equal to the sum of two or more vectors. It represents the combined vector effect of the original set. For example, the resultant of several applied forces is the net force acting on a body. If the resultant is zero, the vector sum is balanced, although the body may still require a moment analysis to establish full equilibrium.

The head-to-tail method is a geometric way to add vectors. Draw the first vector, then place the tail of the next vector at the head of the first. Continue for all vectors. The resultant begins at the tail of the first vector and ends at the head of the final vector. This construction is useful for visualizing direction but is less precise than component calculations.

The component method is usually preferred for numerical work. Add all x-components to obtain Rₓ=ΣAₓ and all y-components to obtain Rᵧ=ΣAᵧ. Then calculate R=√(Rₓ²+Rᵧ²) and θ=atan2(Rᵧ,Rₓ). In three dimensions, add z-components as well and include them in the magnitude formula.

Subtraction is defined by adding the opposite vector. A−B=A+(−B). The opposite vector has the same magnitude as B but points in the reverse direction. This definition makes vector subtraction consistent with component arithmetic.

The equilibrant is the vector that balances a resultant. It has the same magnitude as the resultant but points exactly opposite. If R is the resultant, the equilibrant is −R. The equilibrant is useful in statics because an applied force equal to the equilibrant would make the net force zero.

When adding forces, preserve units and sign conventions. A force directed west may have a negative x-component if east is positive. A force directed south may have a negative y-component if north is positive. Do not add force magnitudes before considering direction.

A complete vector solution should include a diagram, component table, resultant magnitude, direction with a clear reference, and a reasonableness check. A scale drawing can be used as a rough visual check but should not replace exact calculations.`,
      ["Add components separately: Rₓ=ΣAₓ and Rᵧ=ΣAᵧ.", "Resultant magnitude: R=√(Rₓ²+Rᵧ²); direction θ=atan2(Rᵧ,Rₓ).", "Subtraction A−B is addition of the opposite vector A+(−B).", "The equilibrant has the same magnitude as the resultant and points 180° opposite.", "For three-dimensional vectors, sum x-, y-, and z-components before calculating magnitude.", "A vector diagram and sign convention should accompany engineering force calculations."],
      [],
      ["Hibbeler, Engineering Mechanics: Statics, force resultants.", "Beer et al., Vector Mechanics for Engineers: Statics, vector addition."],
      {
        workedExamples: [
          { title: "Example 1 — Add two component vectors", problem: "A=(4,−1) and B=(−2,5). Find A+B.", solution: ["Add x-components: Rx=4+(−2)=2.", "Add y-components: Ry=−1+5=4.", "The resultant is R=(2,4).", "Magnitude is √(2²+4²)=√20≈4.472; direction is atan2(4,2)≈63.43°."] },
          { title: "Example 2 — Resultant of three forces", problem: "Forces of 100 N east, 60 N north, and 40 N west act at one point. Find the resultant.", solution: ["Take east as +x and north as +y.", "Rx=100−40=60 N; Ry=60 N.", "R=√(60²+60²)=√7200≈84.85 N.", "θ=atan2(60,60)=45°. The resultant is 84.85 N at 45° north of east."] },
          { title: "Example 3 — Find the equilibrant", problem: "A resultant is 120 N at 30° above +x. State the equilibrant.", solution: ["The equilibrant has magnitude 120 N.", "Reverse the direction by 180°: 30°+180°=210°.", "The equilibrant is 120 N at 210° from +x."] }
        ],
        applications: ["Resultant forces are used to simplify multiple loads acting on a structure or machine.", "The equilibrant helps determine a force needed to balance a system in static equilibrium.", "Navigation combines displacement vectors to estimate a final position and direction."],
        practiceExercises: ["Add A=(3,−4) and B=(−5,2).", "Three forces act: 80 N east, 50 N west, and 30 N south. Find the resultant magnitude and direction.", "If R=(−6,8), find the equilibrant in component form.", "Explain why the resultant force being zero does not alone prove rotational equilibrium."],
        answerKey: ["A+B=(−2,−2); magnitude √8=2√2≈2.828.", "Rx=30 N, Ry=−30 N. Magnitude √1800≈42.43 N; direction 45° south of east.", "Equilibrant is −R=(6,−8).", "A body may have zero net force but a nonzero net moment. Rotational equilibrium also requires the sum of moments to be zero."]
      }
    )
  ],
  "Systems of linear equations": [
    makeSection("Chapter 7.1 — Linear systems and solution meaning",
      `LINEAR SYSTEMS AND THE MEANING OF A SOLUTION

A linear system is a collection of linear equations involving the same unknown quantities. A solution is a set of values that satisfies every equation at the same time. Engineering systems often produce simultaneous equations because several physical laws or constraints apply to the same process. Examples include mass balances, electrical circuit equations, force equilibrium, and resource allocation.

A linear equation in two variables has the form ax+by=c, where a and b are not both zero. Its graph is a straight line. Two equations form a system of two lines. If the lines intersect once, the system has one unique solution. If they are parallel and distinct, there is no solution. If they coincide, every point on the line is a solution and there are infinitely many solutions.

A system is consistent if at least one solution exists. It is inconsistent if no solution exists. Equations may be dependent when one equation can be obtained from another, or independent when they provide distinct constraints. The number of equations alone does not guarantee a unique solution; what matters is whether the equations provide enough independent information.

For more than two unknowns, a system can be written as a set of equations or in matrix form. A unique solution generally requires sufficient independent constraints. In three-dimensional space, each independent linear equation represents a plane. The planes may intersect at one point, share a line, coincide, or have no common intersection.

The mathematical solution must be interpreted in the physical context. A system may produce negative values for a quantity that must be nonnegative, or a value beyond equipment capacity. Such a result may indicate an incorrect model, an unsuitable assumption, or that the system has no physically feasible solution under the stated conditions.

A reliable approach is to define each unknown with units, write each relationship clearly, solve the equations, substitute the result into every original equation, and then check physical restrictions. Do not accept a result simply because the algebra is internally consistent.`,
      ["A solution must satisfy every equation in the system simultaneously.", "For two lines, one intersection gives a unique solution; parallel distinct lines give no solution; coincident lines give infinitely many.", "A system is consistent if it has at least one solution and inconsistent if it has none.", "Independent equations provide distinct constraints; dependent equations do not add new information.", "Physical restrictions such as nonnegative quantities and capacity limits must be checked after solving."],
      [],
      ["Lay, Linear Algebra and Its Applications, systems of linear equations.", "OpenStax, College Algebra, systems of linear equations."],
      {
        workedExamples: [
          { title: "Example 1 — Solve a two-equation system", problem: "Solve x+y=12 and x−y=4.", solution: ["Add the equations to eliminate y: 2x=16.", "Divide by 2: x=8.", "Substitute into x+y=12: 8+y=12, so y=4.", "Check: 8+4=12 and 8−4=4."] },
          { title: "Example 2 — Identify dependent equations", problem: "Determine the relationship between 2x+2y=10 and x+y=5.", solution: ["Divide the first equation by 2 to obtain x+y=5.", "The equations are identical and describe the same line.", "There are infinitely many ordered pairs satisfying both equations."] },
          { title: "Example 3 — Identify an inconsistent system", problem: "Consider 2x+2y=8 and x+y=5.", solution: ["Divide the first equation by 2: x+y=4.", "The second equation requires x+y=5.", "The same sum cannot equal both 4 and 5, so there is no solution. The system is inconsistent."] }
        ],
        applications: ["Material and energy balances use simultaneous equations to account for several streams or components.", "Circuit analysis uses simultaneous current and voltage equations to determine unknown branch values.", "Structural equilibrium equations solve for unknown support reactions and member forces."],
        practiceExercises: ["Solve x+y=15 and x−y=3.", "Determine whether 3x+6y=12 and x+2y=4 are independent or dependent.", "Determine whether x+2y=6 and 2x+4y=15 are consistent.", "Explain why a mathematically valid negative solution may be physically unacceptable for a production quantity."],
        answerKey: ["Add equations: 2x=18, so x=9; then y=6.", "Dependent: the first equation is three times the second; infinitely many solutions.", "Divide the first equation by 1 and compare: x+2y=6, while dividing the second by 2 gives x+2y=7.5. No solution.", "A production count cannot be negative. The model assumptions, variable definitions, or constraints must be reviewed."]
      }
    ),
    makeSection("Chapter 7.2 — Substitution and elimination methods",
      `SUBSTITUTION AND ELIMINATION METHODS

Substitution and elimination are two standard methods for solving small linear systems. Both rely on equivalent equation operations. Substitution is useful when one equation can easily be rearranged to isolate a variable. Elimination is useful when coefficients can be made equal or opposite so that adding or subtracting equations removes one unknown.

In substitution, isolate one variable in one equation. Replace that variable in the other equation with the equivalent expression. Solve the resulting equation in one unknown, then substitute the value back to find the remaining variable. Finally, check both original equations.

In elimination, arrange the equations so corresponding variables align. Multiply one or both equations by suitable nonzero constants so the coefficients of one variable are opposites. Add the equations to eliminate that variable. Solve for the remaining variable and back-substitute. Multiplying an entire equation by a nonzero constant preserves its solution set.

Fractions can be handled by multiplying both sides of an equation by a common denominator, but the operation must be applied to every term. Retain exact fractions where possible because rounding too early can produce errors. If a coefficient is zero or a special case occurs, do not divide by it without checking what the original system means.

For larger systems, Gaussian elimination applies row operations to an augmented matrix. The same principle is used: transform the system into an equivalent one that is easier to solve. Row swapping, multiplying a row by a nonzero constant, and adding a multiple of one row to another preserve the solution set.

A final check is essential. Substitute the values into each original equation, not only the transformed equations. A pair that satisfies one equation but not the other is not a solution to the system.`,
      ["Substitution isolates one variable, substitutes it into another equation, then solves and back-substitutes.", "Elimination scales and combines equations to remove one variable.", "Valid equation operations preserve the solution set; multiplying or dividing by zero is not allowed.", "Retain exact fractions until the final answer when practical.", "Check the final values in every original equation."],
      [],
      ["OpenStax, College Algebra, solving systems by substitution and elimination.", "Lay, Linear Algebra and Its Applications, row operations and Gaussian elimination."],
      {
        workedExamples: [
          { title: "Example 1 — Solve by substitution", problem: "Solve 2x+y=11 and x−y=1.", solution: ["From x−y=1, isolate y=x−1.", "Substitute into the first equation: 2x+(x−1)=11.", "Combine: 3x−1=11, so 3x=12 and x=4.", "Then y=4−1=3.", "Check: 2(4)+3=11 and 4−3=1."] },
          { title: "Example 2 — Solve by elimination", problem: "Solve 3x+2y=16 and x−2y=0.", solution: ["Add the equations because the y-coefficients are opposites.", "The result is 4x=16, so x=4.", "Substitute into x−2y=0: 4−2y=0, so y=2.", "Check: 3(4)+2(2)=16 and 4−4=0."] },
          { title: "Example 3 — Use elimination with scaling", problem: "Solve 2x+3y=13 and 3x−y=5.", solution: ["Multiply the second equation by 3: 9x−3y=15.", "Add to the first equation: 11x=28, so x=28/11.", "Substitute into 3x−y=5: y=3(28/11)−5=84/11−55/11=29/11.", "The solution is (28/11,29/11). Check by substitution in both original equations."] }
        ],
        applications: ["Substitution is convenient when a balance equation directly expresses one stream or component in terms of another.", "Elimination is useful in circuit analysis when current or voltage variables appear with opposite coefficients.", "Gaussian elimination extends the same approach to larger engineering models with many unknowns."],
        practiceExercises: ["Solve 3x+y=14 and x−y=2 by substitution.", "Solve 2x+3y=12 and 2x−y=4 by elimination.", "Solve 4x−2y=6 and 3x+y=11.", "Explain why every equation must be multiplied by the same factor when preparing it for elimination."],
        answerKey: ["From x−y=2, y=x−2. Then 3x+x−2=14, so x=4 and y=2.", "Subtract the second equation from the first: 4y=8, so y=2. Then 2x−2=4, so x=3.", "From 3x+y=11, y=11−3x. Substitute: 4x−2(11−3x)=6, so 10x=28 and x=2.8; y=2.6.", "Scaling only one term would change the equation's meaning. Multiplying every term on both sides by the same nonzero factor preserves equality."]
      }
    ),
    makeSection("Chapter 7.3 — Applications and model formulation",
      `APPLICATIONS AND FORMULATING LINEAR SYSTEMS

Applied systems begin with a written description of a process or physical situation. The first task is to define unknowns clearly. Each variable should have a meaning and unit. Next, identify the relationships that must hold simultaneously, such as conservation of mass, conservation of charge, equilibrium, total cost, or resource limits.

For a mixture problem, define the amounts of each component and write both a total-quantity equation and a component balance. For a circuit, define branch currents and use Kirchhoff's current and voltage laws with a consistent sign convention. For a statics problem, isolate each body and write the force and moment equilibrium equations. For a production problem, distinguish resource constraints from the objective being optimized.

A linear model assumes that the relationships are linear over the range being considered. Fixed unit prices, constant resistances, and idealized proportional relationships may support a linear model. If the system includes changing resistance, nonlinear material behavior, or capacity limits, additional equations or inequalities may be needed.

Units provide an important check. Do not add kilograms to liters or amperes to volts. Every term in a balance equation must represent compatible quantities. If a percentage is used, convert it to a decimal fraction before multiplying by a total amount.

A solution should be checked against both the equations and the context. A mixture cannot contain a negative amount of a component. A current direction may be assumed, but a negative solved value indicates the actual current flows in the opposite direction. A production plan must satisfy available labor, machine time, and material limits.

A well-formulated system makes assumptions visible. State whether material loss is neglected, whether mixing is uniform, whether electrical elements are ideal, or whether loads are static. A correct algebraic solution is only as reliable as the model used to produce it.`,
      ["Define each unknown with a clear physical meaning and unit before writing equations.", "Use conservation or balance laws to create equations; distinguish equalities from inequality constraints.", "For mixture problems, write total amount and component balances separately.", "For circuits, use Kirchhoff current and voltage laws with consistent directions and polarities.", "For statics, write force and moment equations for each isolated body.", "Check nonnegativity, capacity, units, and model assumptions after solving."],
      [],
      ["Felder, Rousseau, and Bullard, Elementary Principles of Chemical Processes, material balances.", "Alexander and Sadiku, Fundamentals of Electric Circuits, Kirchhoff laws.", "Hibbeler, Engineering Mechanics: Statics, equilibrium equations."],
      {
        workedExamples: [
          { title: "Example 1 — Mixture balance", problem: "A 10 kg alloy contains 30% copper. How much pure copper must be added to make the mixture 40% copper?", solution: ["Initial copper mass is 0.30(10)=3 kg.", "Let x be the kilograms of pure copper added. New copper mass is 3+x and total mass is 10+x.", "Set the target fraction: (3+x)/(10+x)=0.40.", "Multiply: 3+x=4+0.4x. Thus 0.6x=1 and x=1/0.6≈1.667 kg.", "The required addition is approximately 1.667 kg."] },
          { title: "Example 2 — Two product quantities", problem: "A shop sells 40 items consisting of notebooks at ₱50 and folders at ₱30. Total sales are ₱1,600. Find the number of each item.", solution: ["Let n be notebooks and f be folders.", "Total quantity: n+f=40.", "Revenue: 50n+30f=1600.", "From the first equation f=40−n. Substitute: 50n+30(40−n)=1600.", "20n=400, so n=20 and f=20.", "Check: 20(50)+20(30)=1600."] },
          { title: "Example 3 — Circuit current balance", problem: "At a node, 8 A enters. Two branch currents leave, with I₁+I₂=8. If I₁−I₂=2, find the branch currents.", solution: ["Add the equations: 2I₁=10, so I₁=5 A.", "Substitute: 5+I₂=8, so I₂=3 A.", "Both currents are positive in the assumed directions and their sum equals the entering current."]
          }
        ],
        applications: ["Chemical process calculations use component balances to determine unknown stream amounts and compositions.", "Business and manufacturing systems use linear equations to reconcile product quantities, prices, and total revenue.", "Electrical circuits use simultaneous equations to determine currents and voltages in interconnected branches."],
        practiceExercises: ["A 20 kg mixture is 25% salt. How much pure salt must be added to make it 40% salt?", "A store sells 30 items: pens at ₱15 and notebooks at ₱40. Total revenue is ₱750. Find each quantity.", "At a node, 12 A enters and two currents leave. If I₁+I₂=12 and I₁=2I₂, find both currents.", "List two assumptions that should be stated when modeling an alloy mixture."],
        answerKey: ["Initial salt=5 kg. (5+x)/(20+x)=0.4 gives 5+x=8+0.4x, so 0.6x=3 and x=5 kg.", "Let p+n=30 and 15p+40n=750. Substitute p=30−n: 450+25n=750, n=12 and p=18.", "I₂=4 A and I₁=8 A because 2I₂+I₂=12.", "Examples: no material loss during mixing; the mixture is uniform; percentages are exact; added material is pure salt/copper."]
      }
    )
  ],
  "Matrices and determinants": [
    makeSection("Chapter 8.1 — Matrix notation and operations",
      `MATRIX NOTATION AND OPERATIONS

A matrix is a rectangular arrangement of numbers, symbols, or expressions organized into rows and columns. Matrices provide a compact way to represent systems of linear equations, engineering measurements, coordinate transformations, network data, and numerical models. The order of a matrix is stated as rows by columns. A matrix with m rows and n columns has order m×n.

The entry in row i and column j is written aᵢⱼ. The first subscript identifies the row and the second identifies the column. A matrix is square when it has the same number of rows and columns. A row matrix has one row, while a column matrix has one column.

Two matrices can be added or subtracted only when they have the same order. The operation is performed entry by entry. Scalar multiplication multiplies every entry by the same scalar. These operations preserve the rectangular arrangement and are useful when combining data sets or scaling a system.

Matrix multiplication is different. If A has order m×n and B has order n×p, the product AB is defined and has order m×p. The number of columns in the first matrix must equal the number of rows in the second. Each entry of the product is found by multiplying a row of A by a column of B and adding the products.

Matrix multiplication is generally not commutative: AB is not usually equal to BA. Sometimes AB is defined while BA is not. The order of multiplication therefore matters and should not be changed casually. In engineering, the order often represents the order in which transformations or operations are applied.

The identity matrix I is a square matrix with ones on the main diagonal and zeros elsewhere. For a compatible matrix A, AI=IA=A. A zero matrix contains only zeros and acts as an additive identity. The transpose Aᵀ is formed by interchanging rows and columns. Transposes appear in coordinate transformations, data analysis, and matrix formulations of engineering equations.

A matrix is not just a table of numbers; its structure has meaning. Rows may represent equations, measurements, or destinations, while columns may represent variables, components, or sources. Always define the meaning and units of entries before performing calculations.`,
      ["A matrix of m rows and n columns has order m×n.", "The entry aᵢⱼ is located in row i and column j.", "Addition and subtraction require matrices of equal order and are performed entry by entry.", "If A is m×n and B is n×p, AB is defined and has order m×p.", "Matrix multiplication is generally not commutative: AB≠BA in many cases.", "The identity matrix satisfies AI=IA=A; the transpose interchanges rows and columns."],
      [],
      ["Lay, Linear Algebra and Its Applications, matrix algebra.", "Strang, Introduction to Linear Algebra, matrix operations."],
      {
        workedExamples: [
          { title: "Example 1 — Add matrices", problem: "Let A=[[1,2],[3,4]] and B=[[5,0],[−1,2]]. Find A+B.", solution: ["Add corresponding entries: [[1+5,2+0],[3+(−1),4+2]].", "The sum is [[6,2],[2,6]]."] },
          { title: "Example 2 — Multiply by a scalar", problem: "For A=[[1,2],[3,4]], find 2A.", solution: ["Multiply every entry by 2.", "2A=[[2,4],[6,8]]."] },
          { title: "Example 3 — Matrix multiplication", problem: "Find AB for A=[[1,2],[3,4]] and B=[[5,0],[−1,2]].", solution: ["Entry (1,1): 1(5)+2(−1)=3.", "Entry (1,2): 1(0)+2(2)=4.", "Entry (2,1): 3(5)+4(−1)=11.", "Entry (2,2): 3(0)+4(2)=8.", "AB=[[3,4],[11,8]]."] }
        ],
        applications: ["Matrices organize simultaneous equations for structural, electrical, and process models.", "Matrix multiplication combines coordinate transformations in robotics and computer graphics.", "Tables of measured engineering data can be represented and processed using matrix operations."],
        practiceExercises: ["If A=[[2,1],[0,3]] and B=[[1,4],[5,−2]], find A+B.", "Find −3A for A=[[2,−1],[4,0]].", "Determine the order of AB if A is 3×2 and B is 2×4.", "Explain why AB and BA may have different dimensions or one may be undefined."],
        answerKey: ["A+B=[[3,5],[5,1]].", "−3A=[[-6,3],[-12,0]].", "AB has order 3×4.", "The inner dimensions determine whether a product is defined. AB uses columns of A and rows of B; BA reverses these requirements and may not be compatible."]
      }
    ),
    makeSection("Chapter 8.2 — Determinants and matrix invertibility",
      `DETERMINANTS AND MATRIX INVERTIBILITY

A determinant is a scalar value associated with a square matrix. It provides information about whether the matrix is invertible and how the associated linear transformation changes signed area or volume. A determinant is defined only for square matrices.

For a 2×2 matrix A=[[a,b],[c,d]], the determinant is det(A)=ad−bc. The formula is the product of the main diagonal entries minus the product of the other diagonal entries. For a 3×3 matrix, the determinant can be calculated by cofactor expansion or another valid determinant method.

A square matrix is invertible if and only if its determinant is nonzero. If det(A)=0, the matrix is singular and has no inverse. Geometrically, a zero determinant means the transformation collapses area or volume into a lower-dimensional shape. Algebraically, it indicates linear dependence among the rows or columns.

Determinants also describe how row operations affect a matrix. Swapping two rows changes the sign of the determinant. Multiplying one row by a constant multiplies the determinant by that constant. Adding a multiple of one row to another does not change the determinant. These properties can simplify calculations.

For large matrices, determinant expansion by hand becomes inefficient. Numerical software uses algorithms that are more efficient. Engineering computations must also consider rounding and conditioning. A determinant close to zero can indicate that a matrix is nearly singular, so small measurement or rounding changes may cause large changes in the solution.

The determinant is a useful theoretical and diagnostic tool, but it is not always the best numerical method for solving a system. A reliable numerical workflow may use elimination or matrix factorization and examine the conditioning of the system.`,
      ["For A=[[a,b],[c,d]], det(A)=ad−bc.", "Determinants are defined only for square matrices.", "A square matrix is invertible exactly when its determinant is nonzero.", "A zero determinant means the matrix is singular and its rows or columns are linearly dependent.", "Swapping rows changes the determinant sign; scaling a row scales the determinant; adding a multiple of another row leaves it unchanged.", "A determinant near zero can indicate numerical sensitivity or near-singularity."],
      [],
      ["Lay, Linear Algebra and Its Applications, determinants and invertibility.", "Strang, Introduction to Linear Algebra, determinants and linear transformations."],
      {
        workedExamples: [
          { title: "Example 1 — Compute a 2×2 determinant", problem: "Find the determinant of A=[[3,2],[1,4]].", solution: ["Use ad−bc: det(A)=3(4)−2(1).", "det(A)=12−2=10.", "Since the determinant is nonzero, A is invertible."] },
          { title: "Example 2 — Identify a singular matrix", problem: "Determine whether B=[[2,4],[1,2]] is invertible.", solution: ["det(B)=2(2)−4(1)=4−4=0.", "The determinant is zero, so B is singular and has no inverse.", "The second row is one-half of the first, confirming row dependence."] },
          { title: "Example 3 — Expand a 3×3 determinant", problem: "Find det(C) for C=[[1,2,0],[0,3,1],[2,1,1]].", solution: ["Expand along the first row: det(C)=1(3·1−1·1)−2(0·1−1·2)+0(...).", "This becomes 1(2)−2(−2)=2+4=6.", "The determinant is 6, so C is invertible."]
          }
        ],
        applications: ["Determinants test whether a square coefficient matrix has a unique solution.", "In coordinate transformations, the determinant measures signed area or volume scaling.", "A nearly singular matrix warns that computed engineering results may be sensitive to small input changes."],
        practiceExercises: ["Find det([[5,1],[2,3]]).", "Determine whether [[4,8],[1,2]] is invertible.", "Find det([[2,0,1],[1,3,2],[0,1,4]]) by expansion along the first row.", "Explain the geometric meaning of a zero determinant."],
        answerKey: ["det=5(3)−1(2)=13.", "det=4(2)−8(1)=0, so it is not invertible.", "det=2(3·4−2·1)+1(1·1−3·0)=2(10)+1=21.", "The transformation collapses area or volume to zero, so the matrix maps independent directions into dependent directions."]
      }
    ),
    makeSection("Chapter 8.3 — Inverse matrices and solving AX=B",
      `INVERSE MATRICES AND SOLVING AX=B

The inverse of a square matrix A is a matrix A⁻¹ satisfying AA⁻¹=A⁻¹A=I. The inverse reverses the effect of multiplication by A. It exists only when A is square and invertible, which is equivalent to a nonzero determinant.

For a 2×2 matrix A=[[a,b],[c,d]], the inverse is A⁻¹=(1/(ad−bc))[[d,−b],[−c,a]], provided ad−bc is not zero. The formula swaps the diagonal entries, changes the signs of the off-diagonal entries, and divides every entry by the determinant.

A system of linear equations can be written in matrix form AX=B. Here A is the coefficient matrix, X is the column of unknowns, and B is the column of constants. If A is invertible, multiply both sides on the left by A⁻¹ to obtain X=A⁻¹B. This gives a unique solution.

The inverse method is useful for understanding the structure of a system, but explicitly computing an inverse is not always the most efficient numerical approach. Gaussian elimination and matrix factorization are often preferred in engineering software because they can be faster and more stable, especially for large systems.

Gaussian elimination applies elementary row operations to the augmented matrix [A|B]. The goal is to create row-echelon form and solve by back-substitution. Partial pivoting may be used to reduce round-off error. If a zero row or inconsistent row appears, the system may be dependent or inconsistent.

Always verify a solution by substituting it into the original equations or by checking AX=B. A unique algebraic solution may still be physically unsuitable if it violates constraints such as nonnegative quantities, maximum capacity, or permitted operating ranges.`,
      ["A⁻¹ satisfies AA⁻¹=A⁻¹A=I.", "A 2×2 matrix is invertible when ad−bc≠0.", "For A=[[a,b],[c,d]], A⁻¹=(1/(ad−bc))[[d,−b],[−c,a]].", "For AX=B with invertible A, X=A⁻¹B.", "Gaussian elimination solves systems through elementary row operations on [A|B].", "Numerical methods often prefer elimination or factorization over explicit inversion for large systems."],
      [],
      ["Lay, Linear Algebra and Its Applications, inverse matrices and linear systems.", "Strang, Introduction to Linear Algebra, Gaussian elimination and matrix inverses."],
      {
        workedExamples: [
          { title: "Example 1 — Find a 2×2 inverse", problem: "Find the inverse of A=[[2,1],[1,3]].", solution: ["det(A)=2(3)−1(1)=5.", "Apply the 2×2 inverse formula: A⁻¹=(1/5)[[3,−1],[−1,2]].", "The determinant is nonzero, so the inverse exists."] },
          { title: "Example 2 — Solve a system using an inverse", problem: "Solve 2x+y=5 and x+3y=6 using a matrix inverse.", solution: ["A=[[2,1],[1,3]] and B=[5,6]ᵀ.", "From Example 1, A⁻¹=(1/5)[[3,−1],[−1,2]].", "X=A⁻¹B=(1/5)[[15−6],[−5+12]]=(1/5)[9,7]ᵀ.", "Thus x=9/5=1.8 and y=7/5=1.4.", "Check: 2(1.8)+1.4=5 and 1.8+3(1.4)=6."] },
          { title: "Example 3 — Recognize when inverse method cannot be used", problem: "Can the inverse method solve a system whose coefficient matrix has determinant zero?", solution: ["No. A determinant of zero means the coefficient matrix is singular.", "A singular matrix has no inverse, so X=A⁻¹B cannot be applied.", "Use row reduction to determine whether the system is inconsistent or has infinitely many solutions."]
          }
        ],
        applications: ["Matrix equations represent simultaneous equilibrium, circuit, and process equations.", "Inverse matrices explain how a linear transformation can be reversed when information has not been lost.", "Gaussian elimination is a foundation of numerical solvers used in engineering analysis software."],
        practiceExercises: ["Find the inverse of [[4,1],[2,1]].", "Use an inverse matrix to solve 3x+y=7 and x+2y=5.", "Explain why a singular matrix cannot have an inverse.", "Verify the solution x=2,y=1 for 2x+y=5 and x+3y=5."],
        answerKey: ["det=4−2=2. Inverse=(1/2)[[1,−1],[−2,4]]=[[0.5,−0.5],[−1,2]].", "A=[[3,1],[1,2]], det=5, inverse=(1/5)[[2,−1],[−1,3]]. X=(1/5)[[14−5],[−7+15]]=[9/5,8/5]ᵀ. Thus x=1.8,y=1.6.", "A singular matrix maps independent directions into dependent ones and has determinant zero; no matrix can multiply it to produce the identity.", "2(2)+1=5 and 2+3(1)=5, so both equations are satisfied."]
      }
    )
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

const partContent = {
  "Part I — Algebraic Foundations": {
    heading: "Part I — Algebraic Foundations",
    wordCount: 3389,
    body: `PART I — ALGEBRAIC FOUNDATIONS: THE MATHEMATICAL LANGUAGE OF ENGINEERING

Purpose and place of this part

Algebra is the language engineers use to describe relationships before every quantity is known. A design rarely begins with a complete list of final measurements. Instead, an engineer starts with requirements, known conditions, material properties, geometric relationships, operating limits, and unknown quantities. Algebra provides a systematic way to represent these elements, derive relationships, and determine whether a proposed solution satisfies the requirements. This part develops four connected areas: algebraic manipulation and equations; functions, graphs, and transformations; trigonometric functions and identities; and exponential and logarithmic functions. Together, these topics form a foundation for later work in calculus, mechanics, circuits, fluid systems, surveying, thermodynamics, and engineering analysis.

A mathematical model is a simplified representation of a real system. It identifies the quantities that matter, describes their relationships, and states assumptions that allow analysis. For example, a simple model for the cost of manufacturing components may be C = F + cn, where F is a fixed setup cost, c is the cost per component, and n is the number produced. This model assumes that the variable cost per component is constant and that no additional cost changes occur over the production range. The equation is useful because it can answer many questions: the cost for a specified production quantity, the maximum quantity allowed by a budget, or the production quantity needed to reach a target cost. The model is only as reliable as its assumptions and input data.

Learning outcomes

After studying Part I, a learner should be able to define variables and parameters clearly; translate verbal engineering statements into equations and inequalities; simplify expressions while preserving equivalence; solve linear, quadratic, rational, and radical equations within their valid domains; rearrange formulas to isolate a required variable; interpret functions as input-output relationships; determine domains and ranges; read and construct graphs; recognize shifts, reflections, stretches, and compressions; use trigonometric ratios and identities to model angles and periodic relationships; solve basic triangle and vector-related problems; interpret exponential growth and decay; use logarithms to solve exponential equations; and check mathematical results against units, assumptions, and physical constraints.

These outcomes are not independent facts to memorize. They form a connected problem-solving process. An engineer first describes a system, then selects a mathematical representation, manipulates that representation, evaluates the result, and interprets what it means. A correct calculation based on an unsuitable model is still an unsuitable engineering answer. Likewise, a useful model can be undermined by incorrect algebra, inconsistent units, or an answer outside the model's valid range.

Chapter 1 — Algebraic manipulation and equations

Algebra begins by representing quantities with symbols. A variable may represent an unknown value or a quantity that changes. A parameter is a value treated as fixed for a particular model, although it may change when the model or design is changed. A coefficient multiplies a variable, while a constant term is independent of the variable. These distinctions are important when interpreting formulas. In y = mx + b, x and y are variables, while m and b are parameters for a particular straight-line model. If x represents time and y represents distance, m may represent a constant rate of change and b an initial distance.

Expressions and equations serve different purposes. An expression such as 4x + 7 represents a quantity but does not state that it equals another quantity. An equation such as 4x + 7 = 31 states equality and can be solved for values of x that make the statement true. An inequality such as 4x + 7 ≤ 31 describes a set of values satisfying a limit. Engineering specifications frequently use inequalities because a design quantity must remain below a maximum, above a minimum, or inside an allowable interval.

The equality principle is the basis of equation solving. Adding or subtracting the same quantity on both sides preserves equality. Multiplying or dividing both sides by the same nonzero quantity also preserves equality. When the operation involves an expression that could equal zero, the excluded values must be considered. This is not a matter of moving symbols mechanically; each algebraic step must preserve the solution set. After solving, substitute the proposed answer into the original equation. This check is particularly important when equations have been squared, multiplied by variable expressions, or simplified using cancellation, because those operations can introduce extraneous candidates or hide domain restrictions.

The distributive property, a(b + c) = ab + ac, allows an expression to be expanded. Factoring reverses this process by expressing a sum as a product. Factoring is useful for solving polynomial equations, identifying roots, simplifying rational expressions, and finding points where a model becomes zero. However, cancellation is valid only for common factors, not for individual terms within a sum. For example, a common factor may be cancelled from a numerator and denominator after factoring, but a term cannot be cancelled across addition. Every simplification should preserve the original expression wherever it is defined.

Linear equations describe relationships in which the unknown appears to the first power. A model y = mx + b has a constant rate of change m and an initial value b. In engineering, linear models can approximate sensor calibration, material cost, displacement under a constant velocity, and many other relationships over a specified range. A linear model is not automatically valid over every possible input. A sensor may behave approximately linearly only within its calibration interval, and a material may behave linearly only within an elastic range. The algebra can evaluate the formula outside that interval, but engineering judgment must determine whether the extrapolated result is meaningful.

Quadratic equations contain a squared variable and often arise from geometry, projectile motion under simplified assumptions, optimization, and energy relationships. The standard form is ax² + bx + c = 0, where a is not zero. A quadratic can be solved by factoring when suitable factors exist, by completing the square, or by the quadratic formula. The discriminant b² − 4ac indicates the type of roots: positive gives two distinct real roots, zero gives one repeated real root, and negative gives a complex conjugate pair. A physical problem may impose additional restrictions. A negative mathematical root for a width or elapsed duration may not be physically admissible, while a negative signed coordinate or displacement may be entirely valid. The meaning of the variable determines how roots should be interpreted.

Rational equations contain fractions with variable expressions in denominators. Before multiplying by a common denominator, identify values that make any denominator zero. Those values are excluded from the domain even if later algebra appears to allow them. Radical equations require similar care: a real square root has a nonnegative radicand. Squaring both sides can create candidate solutions that do not satisfy the original equation, so every candidate must be checked. These habits—recording restrictions, preserving equivalence, and verifying answers—are essential in engineering calculations where an invalid mathematical value can be mistaken for a possible design quantity.

Formula rearrangement is a practical algebra skill. A familiar relationship may need to be solved for a different variable depending on the available measurements. From V = IR, one can obtain I = V/R when R is nonzero, or R = V/I when I is nonzero. From A = LW, one can obtain L = A/W when W is nonzero. Rearranging symbolically before substituting numbers reduces arithmetic repetition and makes the relationship easier to reuse. Dimensional analysis provides an independent check: voltage divided by resistance must have units of amperes, and area divided by width must have units of length.

Chapter 2 — Functions, graphs, and transformations

A function assigns exactly one output to each input in its domain. The notation f(x) names the output associated with input x. The input is often called the independent variable, and the output is often called the dependent variable, although the choice depends on the model. For example, if the total distance travelled is modelled as d(t), time is the input and distance is the output. If electrical resistance is treated as a function of temperature, temperature is the input and resistance is the output. A function model allows engineers to predict outputs, compare conditions, and study how one quantity responds when another changes.

The domain is the set of permitted inputs, while the range is the set of outputs produced by those inputs. A formula may impose mathematical restrictions: a denominator cannot be zero, a real square-root radicand cannot be negative, and the argument of a real logarithm must be positive. A physical system may impose further restrictions. Time after a process begins may be nonnegative; a count of manufactured items is an integer; a component may operate only within a specified temperature interval. The model's domain should include both mathematical and physical restrictions.

A graph displays the relationship between input and output. The horizontal axis commonly represents the independent variable, and the vertical axis represents the dependent variable. A point (x, y) lies on the graph when y = f(x). The graph can reveal increasing or decreasing behaviour, intercepts, turning points, periodicity, asymptotes, and intervals where a model is defined. Graphs are not substitutes for equations; they are complementary representations. An equation supports exact manipulation, while a graph helps communicate behaviour and identify features that may be difficult to see from a formula alone.

The slope of a straight line measures the change in output divided by the change in input. If y = mx + b, then m = (y₂ − y₁)/(x₂ − x₁) for two distinct points. The units of slope are the output units divided by the input units. If distance is measured in metres and time in seconds, slope has units m/s and represents velocity for a distance-time graph. If cost is measured in pesos and quantity in units, slope has units pesos per unit. Interpreting the units of slope often reveals the physical meaning of a graph.

Transformations describe how a base graph changes. In y = f(x) + k, the graph shifts vertically by k. In y = f(x − h), it shifts horizontally by h to the right when h is positive. A negative multiplier outside the function reflects the graph across the horizontal axis; a negative multiplier inside the input reflects it horizontally. Multiplying the output by a factor changes vertical scale, while multiplying the input changes horizontal scale in the reciprocal direction. These transformations allow a family of models to be understood from a familiar parent function.

Piecewise functions use different rules over different parts of the domain. They are useful when a system changes operating mode, when a tariff has different rates across usage bands, or when a physical process follows one equation before a threshold and another afterward. At a boundary, determine whether each rule includes or excludes the endpoint. A discontinuity may represent an actual jump in the model, a change in operating conditions, or a limitation of the simplified description. Continuity should not be assumed without examining the definition and physical process.

Composite functions represent one relationship applied after another. If f maps an input to an intermediate quantity and g maps that intermediate quantity to a final output, then g(f(x)) describes the combined process. For example, a temperature sensor may convert physical temperature to voltage, and a controller may convert voltage to a control signal. The composition of the calibration model and controller model describes the overall input-output relationship. The range of the first function must be compatible with the domain of the second.

Inverse functions reverse a one-to-one relationship. If y = f(x), then the inverse maps y back to x. A function must be one-to-one on the chosen domain to have an inverse function. Graphically, it must pass the horizontal-line test. In engineering, inverse relationships are used to infer an input from an observed output, such as estimating temperature from a calibrated sensor voltage. Inverse calculations can amplify measurement error when the original relationship is nearly flat, so mathematical invertibility does not guarantee a reliable measurement process.

Chapter 3 — Trigonometric functions and identities

Trigonometry relates angles to side lengths and describes periodic behaviour. In a right triangle, sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, and tangent is opposite over adjacent. These ratios allow unknown lengths and angles to be calculated when sufficient information is known. The angle convention, units, and triangle orientation must be stated clearly. In engineering drawings and calculations, an angle may be expressed in degrees or radians; calculators must be set to the matching mode.

The unit circle extends trigonometric definitions beyond acute angles in right triangles. A point on a circle of radius one at angle θ has coordinates (cos θ, sin θ). This gives sine and cosine meaningful values for angles in all quadrants and explains their signs. Tangent is sin θ/cos θ and is undefined when cosine is zero. The periodicity of sine and cosine is 2π radians, or 360 degrees. Periodicity is central to rotating machinery, alternating current, vibration, wave motion, and signal analysis.

Radians measure angle by the ratio of arc length to radius. One full revolution is 2π radians, equivalent to 360 degrees. Thus π radians equals 180 degrees. Conversion between degrees and radians is necessary because calculus formulas and many engineering models use radians. For example, the derivative of sin x is cos x when x is measured in radians. Substituting degree values into formulas that assume radians without conversion leads to incorrect results.

Trigonometric identities are equations true for all values in their common domains. The fundamental identity sin² θ + cos² θ = 1 follows from the unit circle. Dividing by cos² θ gives 1 + tan² θ = sec² θ where cosine is nonzero. These identities simplify expressions, verify relationships, and solve equations. They must be applied with attention to domains; an identity involving tangent or secant is not defined at angles where cosine is zero.

The sine rule and cosine rule extend triangle solving beyond right triangles. The sine rule relates each side to the sine of its opposite angle. The cosine rule generalizes the Pythagorean theorem and can determine a side when two sides and the included angle are known, or an angle when all three sides are known. These methods are used in surveying, navigation, structural geometry, and force resolution. In surveying, measurement uncertainty and the geometry of the observation network affect the reliability of computed positions.

Periodic models often take the form y = A sin(ωt + φ) + D or y = A cos(ωt + φ) + D. Here A is amplitude, ω is angular frequency, φ is phase shift, and D is vertical offset. The period is 2π/|ω| when ω is nonzero. Such models describe idealized oscillations and alternating signals. Real systems may contain damping, noise, harmonics, or changing frequency, so a simple sinusoid may be an approximation rather than a complete physical description.

Chapter 4 — Exponential and logarithmic functions

An exponential function has the variable in the exponent, such as f(x) = abˣ, where a is a scale factor and b is a positive base not equal to one. Exponential models describe processes in which the rate of change is proportional to the current amount. Examples include idealized population growth, radioactive decay, capacitor charging and discharging under specified circuit conditions, and certain cooling or heating models. Growth occurs when the relevant base or rate produces increasing magnitude; decay occurs when it produces decreasing magnitude.

The natural exponential function eˣ is especially important because its derivative is itself and it appears in differential equations describing continuous growth and decay. A continuous model often takes the form y(t) = y₀eᵏᵗ, where y₀ is the initial value and k is a constant rate parameter. If k is positive, the model grows; if k is negative, it decays. The units of k must be reciprocal time so that kt is dimensionless. This unit check is a useful way to detect an incorrectly specified exponential model.

A logarithm answers the question: to what exponent must a base be raised to obtain a given positive value? The statement log_b(x) = y is equivalent to bʸ = x, where b is positive and not equal to one and x is positive. The common logarithm has base 10; the natural logarithm, written ln, has base e. Logarithms convert exponential relationships into forms that can be solved for an exponent. They also turn multiplication into addition and division into subtraction, which historically made them useful in numerical computation and remain useful in mathematical analysis.

The laws of logarithms follow from exponent laws. The logarithm of a product is the sum of the logarithms, the logarithm of a quotient is the difference, and the logarithm of a power brings the exponent to the front. These laws require positive arguments and a valid base. They do not permit the logarithm of a sum to be separated into a sum of logarithms. For example, log(a + b) is not generally equal to log(a) + log(b). Misusing this rule is a common algebraic error.

Solving an exponential equation often involves isolating the exponential expression and taking logarithms. Solving a logarithmic equation requires checking that every logarithm argument is positive. If an equation is transformed by exponentiating both sides, candidate solutions must still be substituted into the original logarithmic equation. A solution that makes an argument zero or negative is invalid in the real-number setting.

Engineering applications require more than manipulating symbols. A decay constant must be estimated from data; a charging model must match the circuit configuration and initial conditions; and a logarithmic scale such as decibels uses a specified reference quantity and convention. The mathematical function describes a relationship, but the engineer must define the reference, units, measurement method, and range of validity.

An integrated approach to Part I

The four chapters form a progression. Algebra supplies the rules for manipulating equations and inequalities. Functions organize relationships and provide graphical interpretations. Trigonometry handles angle-based geometry and periodic behaviour. Exponential and logarithmic functions describe proportional growth, decay, and relationships involving exponents. Later mathematics relies on all four: calculus studies rates and accumulation of functions; mechanics uses trigonometry and algebra to resolve forces; circuit analysis uses functions and exponential transients; surveying uses trigonometric geometry; and engineering economics uses exponential models for growth and discounting.

For every problem, begin by writing down what is being asked and defining the unknown with a symbol and unit. List known quantities, identify the governing relationship, and state any assumptions. Choose the mathematical method that matches the structure of the problem. Carry out the algebra carefully, preserving equality and recording domain restrictions. Check dimensions and substitute the result back into the original relationship where possible. Finally, interpret the answer: does its sign make sense, is it within the permitted operating range, and does the model apply under the stated conditions?

A worked solution should communicate reasoning rather than only a final number. It should show the model, the substitutions, the intermediate steps, and the interpretation. If a result is rejected, explain the restriction that makes it inadmissible. If a model is approximate, state its limitations. If measurements are supplied, do not report more precision than the measurement process supports. These habits make mathematical work reproducible and allow another engineer to review the assumptions and calculations.

Part I mastery review

A learner who has completed this part should be able to explain the difference between an expression, equation, identity, and inequality; simplify algebraic expressions; solve linear and quadratic equations; identify extraneous roots; rearrange common formulas; define and evaluate functions; determine domains and ranges; interpret slope and intercepts; recognize graph transformations; convert degrees and radians; use right-triangle ratios and unit-circle values; apply fundamental trigonometric identities; solve triangles with appropriate rules; interpret amplitude, period, frequency, and phase; distinguish exponential from linear growth; use logarithm laws correctly; solve exponential and logarithmic equations; and verify every result against units and domain restrictions.

The most important standard is not speed. It is the ability to justify each step and explain what the result means. A correct engineering calculation is mathematically valid, dimensionally consistent, based on an appropriate model, and interpreted within its limits. Use the chapters that follow as detailed lessons, and return to this part whenever a later topic requires a review of algebraic manipulation, function behaviour, angle relationships, or exponential models.`,
    learningOutcomes: [
      "Model engineering relationships with variables, equations, and inequalities.",
      "Solve and rearrange equations while preserving equivalence and domain restrictions.",
      "Interpret functions, graphs, domains, ranges, and transformations.",
      "Apply trigonometric ratios, identities, and periodic models.",
      "Use exponential and logarithmic relationships and verify units and assumptions."
    ],
    studyMethod: "Read the part introduction, study each chapter in sequence, work every example by hand, attempt the exercises before viewing solutions, and maintain a formula notebook that records symbol meanings, units, assumptions, and valid domains."
  }
};

export const engineeringMathematics1Textbook = {
  title: "Engineering Mathematics 1",
  subtitle: "A textbook of algebra, functions, trigonometry, geometry, vectors, and linear algebra",
  level: "Foundational engineering mathematics",
  parts: books,
  partContent,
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
