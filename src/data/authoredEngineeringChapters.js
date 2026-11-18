// Authored introductory engineering chapters spanning the seven disciplines.
// These chapters are topic-specific educational material, not certified design guidance.
const makeChapter = ({title, purpose, theory, formulas, derivation, example, practice, answers, application, cautions, references}) => {
  const sections = [
    {heading: `1. ${title}: purpose and scope`, body: purpose, detail: ['Identify the physical system and the quantity being analyzed.', 'Separate known data, unknowns, and design assumptions.', 'State the range in which the model is valid.']},
    {heading: '2. Core concepts and terminology', body: theory, detail: formulas.variables},
    {heading: '3. Governing equations', body: formulas.equations, detail: formulas.notes},
    {heading: '4. Derivation and method', body: derivation, detail: formulas.method},
    {heading: '5. Worked engineering example', body: example.question, detail: example.solution},
    {heading: '6. Interpretation and checks', body: 'Interpret the result in the context of the system. Check units, sign conventions, limiting behavior, and whether the assumptions used in the model are satisfied.', detail: ['Substitute the result into the governing equation.', 'Check dimensional consistency.', 'Compare the magnitude with expected physical behavior.']},
    {heading: '7. Engineering applications', body: application, detail: ['Identify the input data required in a real application.', 'Explain what the calculated quantity tells the engineer.', 'State what additional checks are required before a design decision.']},
    {heading: '8. Assumptions, limitations, and common errors', body: cautions, detail: ['Do not extrapolate beyond the stated model assumptions.', 'Keep units and sign conventions consistent.', 'Distinguish an educational calculation from a code-compliant design.']},
    {heading: '9. Practice problems', body: practice, detail: ['Show the governing equation before substitution.', 'Include units in every intermediate result.', 'Explain the engineering meaning of the final answer.']},
    {heading: '10. Answer key and reasoning', body: answers, detail: ['Compare the setup as well as the final answer.', 'Find the first incorrect step if your answer differs.', 'Recheck units and sign convention.']},
    {heading: '11. Chapter reviewer', body: theory, detail: formulas.reviewer},
    {heading: '12. References and further study', body: 'Use the latest edition adopted by the course and consult applicable local codes and standards for design work.', detail: references}
  ];
  // Keep practice problems and answer keys focused on their own purpose.
  // Attach the chapter bibliography as a dedicated field on each lesson part
  // so the lesson viewer can render references separately from lesson content.
  return sections.slice(0, 10).map(section => ({
    ...section,
    sources: references
  }));
};

const chapters = {
  'Mechanics of Materials::Normal stress and strain': makeChapter({
    title:'Normal stress and strain',
    purpose:'This chapter develops the relationship between axial force, cross-sectional area, deformation, and material stiffness. It is the starting point for checking tension members, compression members, and material-test specimens.',
    theory:'Normal stress is the internal axial force intensity on a section. Average normal strain is the change in length divided by original length. Tensile force is commonly positive and causes elongation; compressive force is commonly negative and causes shortening.',
    formulas:{
      variables:['P = internal axial force (N); A = cross-sectional area (m² or mm²); L = original length; δ = axial deformation; E = Young’s modulus; σ = normal stress; ε = normal strain.'],
      equations:'σ_avg = P/A; ε = δ/L; within the linear-elastic range, σ = Eε. For a uniform prismatic bar with constant P, A, and E: δ = PL/(AE).',
      notes:['1 Pa = 1 N/m²; 1 MPa = 1 N/mm².', 'Strain is dimensionless.', 'The deformation equation assumes uniform axial loading and linear-elastic material behavior.'],
      method:['Start from σ=P/A.', 'Apply Hooke’s law ε=σ/E.', 'Use ε=δ/L and substitute σ=P/A.', 'Rearrange: δ/L=P/(AE), hence δ=PL/(AE).'],
      reviewer:['Stress measures force intensity; strain measures relative deformation.', 'Hooke’s law applies only within the linear-elastic range.', 'Use consistent units, especially when area is in mm² and force is in N.']
    },
    derivation:'For a uniform bar, average stress is P/A. In the linear-elastic range, strain is σ/E. Since strain is also δ/L, equate δ/L=P/(AE) and solve for δ. If the bar has segments or varying properties, calculate each segment deformation and add algebraically.',
    example:{question:'A steel rod is 2.0 m long, has area 300 mm², carries 30 kN tension, and has E=200 GPa. Find average stress and elongation.',solution:['Convert P=30,000 N; A=300 mm²; L=2,000 mm; E=200,000 N/mm².','Stress: σ=P/A=30,000/300=100 N/mm²=100 MPa.','Elongation: δ=PL/(AE)=(30,000×2,000)/(300×200,000) mm.','δ=1.00 mm. The rod elongates by 1.00 mm under the stated idealized assumptions.']},
    practice:'1) A 12 kN tensile load acts on a 200 mm² bar. Find average stress. 2) A 1.5 m bar elongates 0.75 mm. Find average strain. 3) For P=20 kN, L=1,000 mm, A=250 mm², and E=200,000 N/mm², find δ.',
    answers:'1) σ=12,000/200=60 N/mm²=60 MPa. 2) ε=0.75/1,500=0.0005. 3) δ=PL/(AE)=(20,000×1,000)/(250×200,000)=0.40 mm.',
    application:'Used in tie rods, hangers, cables, columns under axial load, tensile-test interpretation, and preliminary deformation checks.',
    cautions:'Average stress does not capture local stress concentration near holes or abrupt geometry changes. Compression members may buckle before the material reaches its compressive strength. Use code-specific resistance factors and stability checks for actual design.',
    references:['Hibbeler, Mechanics of Materials, sections on stress, strain, and axial loading.','Gere & Goodno, Mechanics of Materials, chapters on stress, strain, and axial deformation.']
  }),
  'Thermodynamics::Properties of pure substances': makeChapter({
    title:'Properties of pure substances',
    purpose:'Thermodynamic property tables and phase diagrams describe how a pure substance changes state. Engineers use them to determine energy, volume, and phase condition in boilers, condensers, turbines, compressors, and refrigeration equipment.',
    theory:'A pure substance has fixed chemical composition, even when more than one phase is present. Common phases are solid, liquid, and vapor. Saturated liquid is about to vaporize; saturated vapor is about to condense; a liquid-vapor mixture lies between these states.',
    formulas:{
      variables:['P = absolute pressure (Pa or kPa); T = temperature (K or °C as specified); v = specific volume (m³/kg); u = specific internal energy (kJ/kg); h = specific enthalpy (kJ/kg); x = quality (mass fraction of vapor).'],
      equations:'For a saturated mixture: y = y_f + x(y_g−y_f), where y may be v, u, or h. Quality: x = m_vapor/(m_liquid+m_vapor). For an ideal gas: Pv=RT on a mass basis.',
      notes:['Quality is defined only in the saturated liquid-vapor region and lies from 0 to 1.', 'Use absolute pressure in equations of state.', 'Read table headings and units carefully; do not mix mass-specific and total properties.'],
      method:['Identify two independent state properties.', 'Determine whether the state is compressed liquid, saturated mixture, or superheated vapor.', 'Select the correct table or property relation.', 'Interpolate only when the table and problem assumptions permit it.'],
      reviewer:['A pure substance has constant chemical composition.', 'Saturated states lie on the phase boundary.', 'Quality is the vapor mass fraction, not vapor volume fraction.']
    },
    derivation:'For a saturated mixture, total property per unit mass is the mass-weighted average of saturated-liquid and saturated-vapor values: y=(m_f y_f+m_g y_g)/(m_f+m_g). Define x=m_g/(m_f+m_g); then y=y_f+x(y_g−y_f).',
    example:{question:'At a specified pressure, a saturated water mixture has v_f=0.00106 m³/kg and v_g=0.8857 m³/kg. If quality x=0.20, find specific volume.',solution:['Use v=v_f+x(v_g−v_f).','v=0.00106+0.20(0.8857−0.00106).','v=0.00106+0.176928=0.177988 m³/kg.','The mixture specific volume is approximately 0.1780 m³/kg.']},
    practice:'At a saturated state, h_f=500 kJ/kg and h_g=2,700 kJ/kg. Find mixture enthalpy for x=0.35. What does x=0.35 mean?',
    answers:'h=500+0.35(2,700−500)=1,270 kJ/kg. Quality 0.35 means 35% of the mixture mass is vapor and 65% is liquid.',
    application:'Property evaluation is needed for energy balances and performance analysis of steam power cycles, refrigeration cycles, heat exchangers, and phase-change equipment.',
    cautions:'Do not apply saturated-mixture quality in the compressed-liquid or superheated-vapor regions. Use the correct substance tables, pressure basis, and property units; property values depend on state.',
    references:['Çengel & Boles, Thermodynamics: An Engineering Approach, chapters on pure substances and property tables.','Moran, Shapiro et al., Fundamentals of Engineering Thermodynamics, property relations and phase diagrams.']
  }),
  'Circuit Analysis::Kirchhoff laws': makeChapter({
    title:'Kirchhoff current and voltage laws',
    purpose:'Kirchhoff’s laws provide the conservation equations used to analyze lumped electrical networks. They form the basis of nodal analysis, mesh analysis, and many circuit-solving methods.',
    theory:'Kirchhoff’s Current Law (KCL) states that charge does not accumulate at an ideal circuit node: the algebraic sum of currents is zero. Kirchhoff’s Voltage Law (KVL) states that the algebraic sum of voltage rises and drops around a closed loop is zero under the lumped-circuit model.',
    formulas:{
      variables:['I = current (A); V = voltage (V); R = resistance (Ω); node = electrical connection point; loop = closed path in a circuit.'],
      equations:'KCL: ΣI_entering = ΣI_leaving. KVL: ΣV_rises−ΣV_drops=0. For a resistor, Ohm’s law is V=IR using the passive sign convention.',
      notes:['Choose current reference directions before writing equations.', 'A negative solved current means the actual direction is opposite the assumed reference.', 'A resistor drop in the direction of current is IR under the passive sign convention.'],
      method:['Label node voltages and branch-current directions.', 'Write one independent KCL equation per non-reference node for nodal analysis.', 'Alternatively, assign mesh currents and write KVL around independent loops.', 'Solve simultaneous equations and verify power balance.'],
      reviewer:['KCL is charge conservation at nodes.', 'KVL is energy conservation around loops.', 'A consistent sign convention is more important than choosing a particular direction.']
    },
    derivation:'At a node, conservation of charge gives dQ/dt=ΣI_in−ΣI_out. For an ideal node with no charge accumulation, dQ/dt=0, so ΣI_in=ΣI_out. Around a closed loop, returning to the starting potential gives net voltage change zero, which is KVL.',
    example:{question:'A node receives 5 A and 2 A. Two currents leave: 4 A and I. Find I.',solution:['Apply KCL: current entering = current leaving.','5+2=4+I.','7=4+I, so I=3 A leaving the node.','Check: 7 A enters and 7 A leaves.']},
    practice:'1) A node has 8 A entering and 3 A and I leaving. Find I. 2) A loop has a 12 V source and two series resistor drops of 5 V and V₂. Find V₂.',
    answers:'1) 8=3+I, so I=5 A. 2) KVL: 12−5−V₂=0, so V₂=7 V.',
    application:'Used to solve resistor networks, sensor interfaces, DC and AC circuit models, power distribution networks, and electronic circuit bias conditions.',
    cautions:'The simple lumped KVL model assumes circuit dimensions are small relative to relevant electromagnetic wavelengths and ignores distributed effects. For time-varying magnetic flux linked to a loop, induced emf must be included. Avoid mixing passive and active sign conventions.',
    references:['Alexander & Sadiku, Fundamentals of Electric Circuits, chapters on basic laws and circuit analysis.','Nilsson & Riedel, Electric Circuits, sections on Kirchhoff laws and network analysis.']
  }),
  'Digital Logic Design::Binary arithmetic and Boolean algebra': makeChapter({
    title:'Binary arithmetic and Boolean algebra',
    purpose:'Digital systems represent information using discrete logic levels. Binary arithmetic and Boolean algebra provide the mathematical language for designing, simplifying, and verifying digital circuits.',
    theory:'A binary digit (bit) is either 0 or 1. In an unsigned positional number, each bit has a weight that is a power of two. Boolean variables take values 0 or 1; AND, OR, and NOT are the basic operations.',
    formulas:{
      variables:['b_i = binary digit; i = bit position starting at zero from the right; n = number of bits.'],
      equations:'Unsigned value = Σ b_i 2^i. Boolean identities: A+0=A; A·1=A; A+A=A; A·A=A; A+Ā=1; A·Ā=0; De Morgan: overline(A·B)=Ā+ B̄ and overline(A+B)=Ā·B̄.',
      notes:['In Boolean algebra, + means OR and multiplication means AND.', 'NOT is written with a bar or prime.', 'For n bits, unsigned range is 0 to 2ⁿ−1.'],
      method:['Convert binary to decimal by summing bit weights.', 'For addition, add from the least significant bit and carry when the sum reaches 2.', 'Use Boolean identities to simplify logic expressions.', 'Verify a simplification with a truth table.'],
      reviewer:['Binary place values are powers of two.', 'AND is 1 only when both inputs are 1; OR is 1 when at least one input is 1.', 'De Morgan’s laws move a complement across an AND/OR operation while changing the operator.']
    },
    derivation:'For a positional base-2 number, each position contributes its digit multiplied by its place weight. Thus 10110₂ = 1·2⁴+0·2³+1·2²+1·2¹+0·2⁰. Boolean identities follow from the truth tables of the operations.',
    example:{question:'Convert 101101₂ to decimal, then add 0111₂.',solution:['Convert: 101101₂=32+0+8+4+0+1=45₁₀.','Binary addition: 101101₂ + 000111₂.','From right to left: 1+1=10 (write 0, carry 1); next 0+1+1=10; next 1+1+1=11; continue carrying through the remaining positions.','Result: 110100₂, which is 52₁₀. Check: 45+7=52.']},
    practice:'1) Convert 110010₂ to decimal. 2) Add 1011₂+0110₂. 3) Simplify A·1 + A·0.',
    answers:'1) 32+16+0+0+2+0=50. 2) 1011₂+0110₂=10001₂ (11+6=17). 3) A·1+A·0=A+0=A.',
    application:'Used in arithmetic logic units, counters, processors, memory addressing, digital controllers, and logic minimization for combinational circuits.',
    cautions:'Distinguish unsigned arithmetic from signed two’s-complement representation. Fixed-width arithmetic can overflow. Boolean + and multiplication are not ordinary arithmetic addition and multiplication.',
    references:['Mano & Ciletti, Digital Design, chapters on number systems and Boolean algebra.','Harris & Harris, Digital Design and Computer Architecture, sections on digital representation and logic.']
  }),
  'Chemical Engineering Principles::Material balance fundamentals': makeChapter({
    title:'Material balance fundamentals',
    purpose:'A material balance accounts for the mass of a process stream entering, leaving, accumulating in, or being generated/consumed by a system. It is the foundation of process calculations and equipment sizing.',
    theory:'A process boundary defines the system. For total mass, chemical reaction does not create or destroy mass. For a selected species, reaction may generate or consume that species. A steady-state process has no accumulation within the boundary.',
    formulas:{
      variables:['ṁ = mass flow rate (kg/s); m = mass (kg); x_i = mass fraction of component i; ṅ = molar flow rate (kmol/s).'],
      equations:'General total mass balance: Input + Generation − Output − Consumption = Accumulation. For total mass with no nuclear effects, generation and consumption terms are zero. At steady state: total mass in = total mass out.',
      notes:['Choose a clear system boundary before writing the balance.', 'Use a consistent basis, such as 100 kg feed or 1 hour of operation.', 'For a mixture, component mass flow = total mass flow × component mass fraction.'],
      method:['Draw and label the process flow diagram.', 'Choose a calculation basis.', 'List known stream flow rates and compositions.', 'Write total and component balances.', 'Solve unknowns and check that component fractions sum to one.'],
      reviewer:['Steady state means no accumulation, not necessarily no flow.', 'Total mass is conserved across a process boundary.', 'Component balances are needed to track composition and reaction.']
    },
    derivation:'For a control volume, conservation of mass states that the rate of mass accumulation equals total mass inflow minus total mass outflow. At steady state, accumulation is zero, so total inflow equals total outflow.',
    example:{question:'A mixer combines 100 kg/h of stream A with 50 kg/h of stream B. Assuming no reaction or losses, find outlet mass flow.',solution:['Total mass in = 100+50=150 kg/h.','At steady state with no accumulation, total mass out = total mass in.','Outlet flow = 150 kg/h.']},
    practice:'A steady mixer receives 80 kg/h water and 20 kg/h salt solution containing 10 wt% salt. Find outlet flow and salt mass fraction, assuming the first stream is pure water.',
    answers:'Outlet flow=80+20=100 kg/h. Salt flow=0.10(20)=2 kg/h. Salt mass fraction=2/100=0.02, or 2 wt%.',
    application:'Used in mixing, separation, drying, evaporation, distillation, recycling, wastewater treatment, and chemical reactor calculations.',
    cautions:'Do not confuse mass fraction with mole fraction. A steady-state assumption must be justified. If a reaction occurs, species balances need stoichiometric generation/consumption terms even though total mass remains conserved.',
    references:['Felder, Rousseau & Bullard, Elementary Principles of Chemical Processes, material balances.','Himmelblau & Riggs, Basic Principles and Calculations in Chemical Engineering.']
  }),
  'Operations Research::Linear programming formulation': makeChapter({
    title:'Linear programming formulation',
    purpose:'Linear programming (LP) allocates limited resources to optimize a linear objective subject to linear constraints. It is used in production planning, blending, transportation, staffing, and resource allocation.',
    theory:'An LP model consists of decision variables, an objective function, and constraints. The feasible region contains all variable values satisfying every constraint. A feasible optimum, when it exists and is bounded, occurs at an extreme point of the feasible region.',
    formulas:{
      variables:['x_j = decision variable; c_j = objective coefficient; a_ij = resource use coefficient; b_i = resource availability.'],
      equations:'Maximize or minimize Z=Σc_jx_j subject to Σa_ijx_j≤, =, or ≥b_i and x_j≥0.',
      notes:['Decision variables must represent controllable choices.', 'Units on both sides of each constraint must match.', 'Nonnegativity is common but not universal; some variables may be unrestricted or bounded.'],
      method:['Define decision variables in words and units.', 'Write the objective from contribution, cost, time, or output.', 'Translate each resource or requirement into a constraint.', 'Add sign and bound restrictions.', 'Check a candidate solution against every constraint.'],
      reviewer:['Objective function states what is optimized.', 'Constraints describe limits or requirements.', 'Feasibility and optimality are different: a feasible solution may not be best.']
    },
    derivation:'For each activity j, let x_j be its level and c_j its contribution to the objective. Total contribution is the sum c_jx_j. If resource i requires a_ij units per activity and b_i units are available, total use cannot exceed availability: Σa_ijx_j≤b_i.',
    example:{question:'A workshop makes tables and chairs. Each table earns ₱500 and uses 4 labor hours; each chair earns ₱200 and uses 2 hours. With 40 labor hours, formulate the profit-maximization model.',solution:['Let T=number of tables and C=number of chairs.','Maximize profit: Z=500T+200C.','Labor constraint: 4T+2C≤40.','Nonnegativity: T≥0, C≥0.','If products must be whole units, add integer restrictions; ordinary LP alone permits fractional values.']},
    practice:'A product A earns ₱30 and uses 2 machine hours; product B earns ₱40 and uses 4 machine hours. At most 40 machine hours are available. Write the LP model.',
    answers:'Let A and B be production quantities. Maximize Z=30A+40B subject to 2A+4B≤40, A≥0, B≥0. Add integer restrictions if only whole units can be produced.',
    application:'LP supports product mix decisions, transportation plans, workforce allocation, blending, and capacity planning.',
    cautions:'Linearity assumes proportionality and additivity. Real processes may have setup costs, economies of scale, indivisible decisions, uncertainty, or nonlinear behavior. Do not treat a mathematical optimum as an operational plan without checking these factors.',
    references:['Hillier & Lieberman, Introduction to Operations Research, linear programming chapters.','Taha, Operations Research: An Introduction, linear programming models.']
  }),
  'Geotechnical Engineering::Soil properties and classification': makeChapter({
    title:'Soil properties and classification',
    purpose:'Soil classification organizes soils by particle-size distribution and plasticity so engineers can communicate expected behavior and select appropriate tests. Classification is an index-based description, not a substitute for strength, compressibility, or field-performance testing.',
    theory:'Soil is commonly treated as a three-phase system of solids, water, and air. Index properties describe the state and grading of soil. In USCS, coarse- versus fine-grained classification is based on the fraction passing the No. 200 sieve, with additional grading and plasticity criteria.',
    formulas:{
      variables:['w = water content (%); M_w = mass of water; M_s = mass of dry soil solids; e = void ratio; V_v = void volume; V_s = solids volume; n = porosity.'],
      equations:'w=(M_w/M_s)×100%; e=V_v/V_s; n=V_v/(V_v+V_s)=e/(1+e). Degree of saturation S=V_w/V_v.',
      notes:['Water content is based on dry soil mass.', 'Void ratio and porosity are dimensionless.', 'Use the specified classification system and current test standards.'],
      method:['Determine natural water content by mass measurements.', 'Obtain particle-size distribution using sieving and, where appropriate, sedimentation.', 'For fine-grained soils, determine liquid and plastic limits.', 'Apply the selected classification chart and symbols.', 'Report test method, sample condition, and classification.'],
      reviewer:['Water content compares water mass to dry solids mass.', 'Void ratio compares void volume to solids volume.', 'Classification does not directly provide allowable bearing pressure.']
    },
    derivation:'Total volume is V=V_s+V_v. Porosity is n=V_v/V. Since e=V_v/V_s, divide numerator and denominator by V_s: n=e/(1+e). Conversely, e=n/(1−n).',
    example:{question:'A soil sample has dry mass 500 g and water mass 75 g. Its void volume is 180 cm³ and solids volume is 300 cm³. Find water content, void ratio, and porosity.',solution:['Water content: w=(75/500)×100=15%.','Void ratio: e=180/300=0.60.','Porosity: n=180/(180+300)=0.375=37.5%.','Check: e/(1+e)=0.60/1.60=0.375.']},
    practice:'A sample has dry mass 800 g and water mass 96 g. If e=0.75, find water content and porosity.',
    answers:'w=(96/800)×100=12%. n=e/(1+e)=0.75/1.75=0.4286, or 42.86%.',
    application:'Used in site investigation reporting, preliminary earthwork evaluation, selecting laboratory tests, and organizing geotechnical data for design.',
    cautions:'Do not infer shear strength or settlement directly from a soil group symbol. Classification criteria depend on the adopted standard; confirm sieve sizes, plasticity chart rules, and local reporting requirements.',
    references:['Das & Sobhan, Principles of Geotechnical Engineering, soil composition and classification.','ASTM D2487, Standard Practice for Classification of Soils for Engineering Purposes (USCS); consult the current adopted edition.']
  }),

  'Structural Analysis::Support reactions': makeChapter({
    title:'Support reactions in statically determinate structures',
    purpose:'Support reactions are the external forces and moments developed where a structure is restrained. They connect applied loading on a beam, frame, or truss to the foundation and ground. A correct reaction analysis is the first step in determining internal shear, bending moment, and member force. This chapter develops support idealization, free-body diagrams, equilibrium equations, load resultants, and reaction calculations for common two-dimensional determinate structures.',
    theory:'A support restricts one or more possible movements. In a planar model, a roller or smooth surface typically provides one reaction normal to the supporting surface; a pin provides two force components but allows rotation; and a fixed support provides horizontal force, vertical force, and a reaction couple. These are idealizations. Actual connections have stiffness, clearance, friction, and construction details, but the ideal model is useful when its assumptions match the structure. A structure is statically determinate when all support reactions and internal actions can be found from equilibrium alone, provided the structure is stable. For a single planar rigid body, the independent equilibrium equations are ΣFx=0, ΣFy=0, and ΣM=0.',
    formulas:{
      variables:['A_x, A_y = horizontal and vertical reaction components at support A (N or kN); B_y = vertical reaction at support B (N or kN); P = concentrated load (N or kN); w = uniformly distributed load intensity (N/m or kN/m); L = span or loaded length (m); M = moment (N·m or kN·m); x = distance measured from the stated reference point (m).'],
      equations:'For a planar structure in static equilibrium: ΣF_x=0; ΣF_y=0; ΣM_O=0. A uniformly distributed load w over length L has resultant W=wL acting at the centroid of the loaded length. For a uniform load over the full span of a simply supported beam, A_y=B_y=wL/2. For a point load P at distance a from A on a span L, B_y=Pa/L and A_y=P(L−a)/L.',
      notes:['A force has magnitude and direction; write components using a declared positive axis.','The moment of a force about O is force multiplied by the perpendicular distance to its line of action.','A counterclockwise-positive convention is common, but any consistent convention is acceptable.','Replace distributed loading with its equivalent resultant only when calculating overall reactions; retain the original load distribution when later finding internal shear and moment.'],
      method:['Draw the complete structure as an isolated free-body diagram.','Replace each support with only the reaction components allowed by its idealized support type.','Show all applied loads, dimensions, distributed-load extents, and couple moments.','Replace each distributed load by its resultant at the centroid of its load diagram when solving global equilibrium.','Choose a moment center that eliminates as many unknown reactions as possible.','Solve the remaining force equations and check all three equilibrium equations.']
    },
    derivation:'Consider a simply supported beam AB of span L with a point load P located a distance a from A. The unknown vertical reactions are A_y and B_y. Taking moments about A eliminates A_y because its line of action passes through A: ΣM_A=0 gives B_yL−Pa=0, so B_y=Pa/L. Vertical equilibrium gives A_y+B_y−P=0; therefore A_y=P−Pa/L=P(L−a)/L. Horizontal equilibrium gives A_x=0 when no horizontal external load is applied. The result satisfies force and moment equilibrium. The reactions are not generally equal unless the point load is at midspan.',
    example:{question:'A simply supported beam has a 6 m span. A 12 kN point load acts 2 m from the left pin support A. Determine the horizontal and vertical reactions at A and the vertical reaction at the right roller support B.',solution:['Free-body diagram: show A_x and A_y at the pin, B_y at the roller, and the 12 kN downward load 2 m from A.','Take moments about A: ΣM_A=0: B_y(6)−12(2)=0. Thus B_y=24/6=4 kN upward.','Use vertical equilibrium: ΣF_y=0: A_y+B_y−12=0, so A_y=12−4=8 kN upward.','Use horizontal equilibrium: ΣF_x=0: A_x=0 because there is no applied horizontal force.','Check moments about B: 12(4)−8(6)=48−48=0 kN·m. The reactions balance the applied load and moment.']},
    practice:'1) A 5 m simply supported beam carries a 10 kN point load 1 m from the left support. Find both vertical reactions. 2) A 4 m beam carries a uniform load of 3 kN/m over its entire span. Find the resultant load, its location, and the support reactions. 3) A 7 m beam carries a 14 kN point load 2.5 m from the left support and a 2 kN·m clockwise couple. State your sign convention and solve the reactions.',
    answers:'1) Taking moments about A: B_y(5)=10(1), so B_y=2 kN; vertical equilibrium gives A_y=8 kN. 2) Resultant W=wL=3(4)=12 kN at midspan, 2 m from either support; symmetry gives A_y=B_y=6 kN. 3) With counterclockwise positive, ΣM_A=0 gives 7B_y−14(2.5)−2=0, so B_y=37/7=5.286 kN; vertical equilibrium gives A_y=14−5.286=8.714 kN. The clockwise couple is included with a negative sign and does not depend on its point of application.',
    application:'Reaction calculations are used before sizing beams, columns, bearings, connections, bridge supports, machine frames, and foundations. The reaction at a support becomes an action that must be transferred through a base plate, anchor bolts, footing, pile cap, or other load-transfer component. In construction, reactions also change when temporary supports are installed or removed, concrete gains strength, formwork is stripped, or equipment imposes temporary loads. Engineers therefore distinguish the completed structure from each temporary construction stage.',
    cautions:'Do not choose reactions by intuition or assume equal reactions unless symmetry and loading justify it. Do not count a pin as a moment-resisting fixed support. A roller reaction acts normal to its contact surface, not automatically vertical if the surface is inclined. A statically determinate set of equations does not guarantee structural stability: inspect geometry and support arrangement for mechanisms. The equations in this chapter assume planar static equilibrium and idealized supports. Real design also requires load combinations, code factors, member strength, serviceability, connection design, foundation checks, and consideration of three-dimensional effects.',
    references:['Hibbeler, R. C. Structural Analysis, 10th edition, Pearson. Chapters on structural loads, support reactions, and statically determinate beams.','Hibbeler, R. C. Engineering Mechanics: Statics, 15th edition, Pearson. Chapters on force systems, moments, and equilibrium of rigid bodies.','Beer, F. P., Johnston, E. R., Mazurek, D. F., et al. Vector Mechanics for Engineers: Statics, 12th edition, McGraw-Hill. Sections on equivalent force systems and rigid-body equilibrium.']
  }),
};

export function getAuthoredEngineeringChapter(subjectName, topicName) {
  return chapters[`${subjectName}::${topicName}`] ?? null;
}

export function getAuthoredEngineeringLesson(subjectName, topicName, sectionIndex) {
  const sections = chapters[`${subjectName}::${topicName}`];
  return sections?.[sectionIndex] ?? null;
}
