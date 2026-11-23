// Shared textbook-style lesson engine for all seven engineering disciplines.
// Each curriculum topic is taught as a chapter with foundations, governing models,
// derivations, worked calculations, applications, practice, review, and references.
const disciplines = {
  "Civil Engineering": {
    focus:"structures, geotechnics, transportation, surveying, water resources, construction, and public infrastructure",
    principles:["equilibrium and compatibility","material behavior and limit states","effective stress and soil-water interaction","conservation of mass and energy","geometry, loads, and boundary conditions"],
    equations:["ΣF = 0; ΣM = 0 — static equilibrium","σ = P/A — average axial stress","Q = Av — continuity for mean flow","V = LWH — rectangular volume","i = Δh/L — hydraulic gradient"],
    terms:"load path, support reaction, serviceability, bearing capacity, settlement, hydraulic grade line, datum, tolerance, and construction sequence",
    applications:["Translate a physical site or structure into a documented engineering model.","Check dimensions, units, boundary conditions, and applicable Philippine standards.","Relate analysis results to constructability, maintenance, safety, and public service."]
  },
  "Mechanical Engineering": {
    focus:"machines, mechanisms, energy conversion, thermal systems, fluid machinery, manufacturing, and machine reliability",
    principles:["Newton's laws and rigid-body kinematics","conservation of mass, momentum, and energy","thermodynamic state and process relations","stress, fatigue, wear, and thermal expansion","dynamic response and control"],
    equations:["ΣF = ma — translational dynamics","M = Iα — rotational dynamics","P = Tω — rotational power","Q̇ = ṁcpΔT — sensible heat rate","η = useful output/input — efficiency"],
    terms:"free-body diagram, degree of freedom, torque, angular speed, work, heat, enthalpy, efficiency, fatigue life, and operating envelope",
    applications:["Connect component-level calculations to the behavior of the complete machine or plant.","Evaluate power, losses, temperature, vibration, wear, and maintainability.","State operating limits and distinguish ideal calculations from actual equipment performance."]
  },
  "Electrical Engineering": {
    focus:"electric circuits, machines, power generation, transmission, distribution, protection, control, and electrical installations",
    principles:["conservation of charge and energy","Kirchhoff's current and voltage laws","electromagnetic induction","steady-state and transient response","power, power factor, and system protection"],
    equations:["V = IR — Ohm's law","ΣI = 0 — Kirchhoff's Current Law","ΣV = 0 — Kirchhoff's Voltage Law","P = VI; P = I²R; P = V²/R — resistive power","XL = 2πfL; XC = 1/(2πfC) — reactance"],
    terms:"voltage, current, resistance, impedance, phase angle, power factor, apparent power, grounding, fault current, and protective coordination",
    applications:["Model a circuit or power network with explicit reference directions and polarities.","Check ratings, insulation, grounding, fault protection, and operating conditions.","Distinguish ideal circuit calculations from code-compliant installation design."]
  },
  "Electronics Engineering": {
    focus:"semiconductor devices, analog and digital circuits, signals, communications, instrumentation, and embedded hardware",
    principles:["semiconductor junction behavior","linear circuit and network models","Boolean logic and sequential state","signal representation and frequency response","feedback, stability, and measurement"],
    equations:["V = IR — resistive relationship","τ = RC — first-order RC time constant","f = 1/T — frequency and period","A_v = Vout/Vin — voltage gain","P = VI — electrical power"],
    terms:"biasing, diode drop, transistor region, gain, bandwidth, cutoff frequency, logic level, propagation delay, sampling, and noise",
    applications:["Move from device behavior to circuit-level and system-level operation.","Check signal amplitude, frequency, loading, noise, tolerances, and power dissipation.","Use simulation as a check, not as a replacement for understanding device assumptions."]
  },
  "Computer Engineering": {
    focus:"digital systems, computer architecture, programming, embedded systems, computer networks, and hardware-software integration",
    principles:["binary representation and Boolean algebra","algorithm correctness and computational complexity","processor datapaths and memory hierarchy","digital timing and finite-state behavior","communication protocols and system reliability"],
    equations:["CPU time = instruction count × CPI × clock-cycle time","Unsigned n-bit range = 0 to 2ⁿ − 1","Data rate = data transferred/time","Amdahl speedup = 1/[(1−p)+p/s]","Storage capacity = number of addressable locations × bits/location"],
    terms:"bit, byte, word, instruction set, datapath, register, cache, latency, throughput, interrupt, protocol, and state machine",
    applications:["Trace information from input through processing, memory, communication, and output.","Evaluate correctness, timing, resource use, interfaces, and failure behavior.","Test boundary conditions and verify both hardware and software assumptions."]
  },
  "Chemical Engineering": {
    focus:"material and energy balances, thermodynamics, transport phenomena, reaction engineering, separation, and process safety",
    principles:["conservation of mass and energy","phase and chemical equilibrium","reaction stoichiometry and kinetics","momentum, heat, and mass transport","process dynamics and hazard control"],
    equations:["Input − Output + Generation − Consumption = Accumulation","PV = nRT — ideal-gas model","n = m/MW — amount of substance","Q̇ = ṁcpΔT — sensible heat rate","X = (moles reacted/moles fed) × 100% — conversion"],
    terms:"control volume, component balance, limiting reactant, conversion, yield, selectivity, enthalpy, phase equilibrium, residence time, and process hazard",
    applications:["Draw a process-flow diagram and define the balance boundary before calculating.","Close total and component balances and verify units and composition sums.","Consider heat release, pressure, toxicity, flammability, operability, and safeguards."]
  },
  "Industrial Engineering": {
    focus:"productivity, work systems, quality, operations research, logistics, human factors, and continuous improvement",
    principles:["systems thinking and process analysis","measurement, variation, and statistical inference","optimization under constraints","work design, ergonomics, and safety","flow, capacity, inventory, and service performance"],
    equations:["Productivity = output/input","Efficiency = useful output/input × 100%","Takt time = available production time/customer demand","EOQ = √(2DS/H) — basic deterministic model","Cp = (USL−LSL)/(6σ) — process capability under stated assumptions"],
    terms:"cycle time, takt time, throughput, bottleneck, utilization, work content, control chart, lead time, inventory, and service level",
    applications:["Map the process and distinguish value-adding work from delay and rework.","Use data to identify variation and bottlenecks before recommending changes.","Evaluate cost, quality, safety, ergonomics, and the effect on the whole system."]
  },
  "Geodetic Engineering": { focus:"geodesy, surveying, positioning, mapping, photogrammetry, remote sensing, and geospatial information", principles:["coordinate geometry and reference systems","measurement adjustment and uncertainty","terrestrial and satellite positioning","map projections and spatial data quality"], equations:["ΔE = L sin Az; ΔN = L cos Az — coordinate increments","s = √(ΔE² + ΔN²) — horizontal distance","v = Δd/Δt — rate of change","Σv = 0 — observation adjustment condition"], terms:"survey control, datum, azimuth, traverse, geoid, ellipsoid, GNSS, residual, and least squares", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Agricultural and Biosystems Engineering": { focus:"agricultural machinery, soil and water, postharvest systems, structures, and biosystems", principles:["conservation of mass and energy","soil-water-plant relationships","machine power and field capacity","environmental control and process design"], equations:["P = Fv — power","Q = Av — flow rate","η = useful output/input — efficiency","FC = field area/time — field capacity"], terms:"field capacity, irrigation duty, infiltration, moisture content, efficiency, and postharvest loss", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Aerospace Engineering": { focus:"aerodynamics, flight mechanics, propulsion, aircraft structures, and space systems", principles:["Newtonian mechanics and conservation laws","compressible and incompressible flow","thermodynamic cycles and propulsion","structural loads and flight stability"], equations:["L = ½ρV²SC_L — lift model","D = ½ρV²SC_D — drag model","M = V/a — Mach number","T/W — thrust-to-weight ratio"], terms:"lift, drag, thrust, Mach number, aspect ratio, specific impulse, and dynamic pressure", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Biomedical Engineering": { focus:"biomechanics, biomaterials, biomedical instrumentation, imaging, and medical devices", principles:["mechanics of biological tissues","electrical and physiological signals","transport in biological systems","measurement, safety, and device validation"], equations:["σ = F/A — average stress","f = 1/T — frequency","SNR = signal/noise — signal-to-noise ratio","Q̇ = kAΔT/L — conductive heat transfer"], terms:"biocompatibility, bioelectric signal, sensitivity, resolution, calibration, and risk control", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Environmental Engineering": { focus:"water and wastewater, air quality, solid waste, pollution prevention, and environmental systems", principles:["mass conservation and reaction kinetics","fluid transport and treatment processes","chemical and biological transformations","risk, exposure, and regulatory limits"], equations:["C = m/V — concentration","Q = V/t — flow rate","η = (Cin−Cout)/Cin × 100% — removal efficiency","θ = V/Q — hydraulic residence time"], terms:"concentration, loading, residence time, removal efficiency, dissolved oxygen, and effluent quality", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Geological Engineering": { focus:"engineering geology, rock and soil behavior, hydrogeology, geophysics, and geohazards", principles:["geological structure and material behavior","effective stress and rock mass classification","groundwater flow","slope and foundation stability"], equations:["σ' = σ − u — effective stress","FS = resisting action/driving action — factor of safety","v = ki — Darcy velocity","γ = W/V — unit weight"], terms:"lithology, discontinuity, joint set, permeability, factor of safety, and groundwater table", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Marine Engineering": { focus:"marine propulsion, ship machinery, boilers, auxiliary systems, and onboard electrical systems", principles:["thermodynamic cycles and energy conversion","fluid machinery and piping systems","combustion and heat transfer","reliability, safety, and marine operating conditions"], equations:["P = Tω — shaft power","η = useful output/input — efficiency","Q̇ = ṁcpΔT — heat rate","ṁ = ρQ — mass flow"], terms:"shaft power, specific fuel consumption, propeller, boiler efficiency, cavitation, and machinery watch", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Mining Engineering": { focus:"mine planning, excavation, rock mechanics, ventilation, mineral processing, and mine safety", principles:["rock mass behavior and ground control","mine geometry and surveying","material handling and ventilation","mineral liberation and process recovery"], equations:["R = recovered valuable material/feed valuable material","Q = Av — ventilation flow","V = LWH — excavation volume","FS = resisting/driving — stability ratio"], terms:"ore grade, dilution, recovery, overburden ratio, ventilation quantity, and ground support", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Metallurgical Engineering": { focus:"mineral processing, metal extraction, physical metallurgy, corrosion, and materials performance", principles:["mass and energy conservation","phase equilibria and transformations","reaction kinetics and transport","microstructure-property relationships"], equations:["Recovery = product value/feed value × 100%","n = m/MW — amount of substance","Q = mcΔT — sensible heat","ρ = m/V — density"], terms:"ore grade, recovery, yield, phase, alloy, heat treatment, and corrosion rate", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Sanitary Engineering": { focus:"water supply, treatment, wastewater collection, treatment, and public health infrastructure", principles:["mass balance and fluid mechanics","physical, chemical, and biological treatment","hydraulic design and process kinetics","public health protection and environmental compliance"], equations:["Q = V/t — flow rate","θ = V/Q — detention time","η = (Cin−Cout)/Cin × 100% — removal efficiency","Load = Q × C — mass loading"], terms:"turbidity, BOD, COD, detention time, sludge age, disinfection, and residual chlorine", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Petroleum Engineering": { focus:"drilling, reservoir characterization, well completion, production, and petroleum systems", principles:["porous media flow","fluid phase behavior and thermodynamics","wellbore hydraulics","reservoir pressure and production decline"], equations:["q = kAΔP/(μL) — Darcy-type flow model","PV = nRT — ideal gas relation","RF = produced/initial in-place × 100%","ρ = m/V — density"], terms:"porosity, permeability, saturation, skin, productivity index, and recovery factor", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Materials Engineering": { focus:"material structure, properties, processing, selection, and degradation", principles:["atomic and crystal structure","stress-strain and failure behavior","phase transformations and diffusion","processing-microstructure-property relationships"], equations:["σ = F/A — average stress","ε = ΔL/L — engineering strain","E = σ/ε — elastic modulus in linear range","α = ΔL/(LΔT) — thermal expansion coefficient"], terms:"crystal lattice, yield strength, toughness, ductility, fatigue, creep, and corrosion", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
  "Nuclear Engineering": { focus:"nuclear physics, reactor systems, radiation measurement, shielding, and nuclear safety", principles:["radioactive decay and nuclear reactions","neutron balance and reactor kinetics","heat transfer and coolant systems","radiation protection and defense in depth"], equations:["N = N₀e^(−λt) — radioactive decay","t½ = ln(2)/λ — half-life","P = E/t — power","Q̇ = ṁcpΔT — heat rate"], terms:"activity, half-life, neutron flux, criticality, dose, shielding, and decay constant", applications:["Define the physical or operational system and select a model that matches the stated conditions.","Show assumptions, units, calculation steps, and validation checks.","Evaluate safety, uncertainty, standards, lifecycle effects, and practical limitations."] },
};

function selectExample(field, subject, topic) {
  const t = (subject + " " + topic).toLowerCase();
  if (/survey|traverse|coordinate|level|distance/.test(t)) return {
    title:"Worked example — coordinate distance",
    problem:"A survey line runs from A(E=100.000 m, N=200.000 m) to B(E=160.000 m, N=280.000 m). Determine its horizontal length and bearing angle measured from the east axis.",
    solution:["ΔE = 160.000 − 100.000 = 60.000 m; ΔN = 280.000 − 200.000 = 80.000 m.","L = √(ΔE² + ΔN²) = √(60² + 80²) = 100.000 m.","θ = tan⁻¹(80/60) = 53.13° north of east. The coordinate signs place the line in the northeast quadrant.","Check: the 60–80–100 triangle is consistent. A field survey must also account for instrument, centering, and observation errors."]
  };
  if (/hydraul|fluid|pipe|flow|water|hydrolog|drain/.test(t)) return {
    title:"Worked example — continuity and mean flow",
    problem:"Water flows steadily through a full circular pipe of internal diameter 0.20 m at a mean velocity of 1.50 m/s. Determine the discharge.",
    solution:["A = πD²/4 = π(0.20²)/4 = 0.031416 m².","Q = Av = 0.031416(1.50) = 0.04712 m³/s.","Convert if useful: 0.04712 m³/s × 1,000 = 47.12 L/s.","This is a continuity calculation only. Friction loss, pressure, pump requirements, and transient conditions are not evaluated."]
  };
  if (/stress|strain|material|deform|strength|beam|structure|mechanic|statics|force|moment/.test(t)) return {
    title:"Worked example — average axial stress",
    problem:"A straight steel tie carries an axial tensile force of 60 kN. Its uniform cross-sectional area is 600 mm². Calculate the average normal stress.",
    solution:["Convert force: P = 60 kN = 60,000 N. Convert area: A = 600 mm² = 600 × 10⁻⁶ m² = 0.000600 m².","σ = P/A = 60,000/0.000600 = 100,000,000 Pa.","σ = 100 MPa (since 1 MPa = 10⁶ Pa).","This is average stress under concentric axial loading. It is not a member design approval; local concentrations, buckling, fatigue, connections, and code factors may govern."]
  };
  if (/thermo|heat|energy|refriger|power plant/.test(t) || field === "Mechanical Engineering") return {
    title:"Worked example — mechanical power",
    problem:"A rotating shaft transmits a torque of 40 N·m at 1,500 revolutions per minute. Determine the ideal transmitted power.",
    solution:["Convert speed: ω = 1,500(2π/60) = 157.08 rad/s.","Use P = Tω = 40(157.08) = 6,283 W.","P ≈ 6.28 kW. Confirm units: N·m × rad/s is equivalent to J/s because radians are dimensionless.","Actual shaft input and useful output differ when bearing, windage, coupling, and transmission losses are present."]
  };
  if (/circuit|electri|power system|machine|resistance|voltage|current/.test(t) || field === "Electrical Engineering") return {
    title:"Worked example — DC circuit",
    problem:"An ideal 24 V DC source is connected across a 12 Ω resistor. Determine current and resistor power.",
    solution:["Ohm's law: I = V/R = 24/12 = 2 A.","Power: P = VI = 24(2) = 48 W.","Independent check: P = I²R = 2²(12) = 48 W.","This ideal calculation excludes source internal resistance, wiring losses, thermal derating, and protective-device selection."]
  };
  if (/digital|logic|computer|processor|architecture|program|embedded|network/.test(t) || field === "Computer Engineering") return {
    title:"Worked example — processor execution time",
    problem:"A processor executes 2.0 × 10⁹ instructions with an average CPI of 1.5 at a clock frequency of 2.0 GHz. Estimate CPU execution time.",
    solution:["CPU time = instruction count × CPI / clock frequency.","T = (2.0 × 10⁹)(1.5)/(2.0 × 10⁹ s⁻¹) = 1.5 s.","The units reduce to seconds because cycles cancel between CPI and clock frequency.","This simplified estimate excludes I/O wait, operating-system overhead, cache variation, and other system-level effects."]
  };
  if (/chemical|material balance|reaction|process|mass transfer|separation|thermo/.test(t) || field === "Chemical Engineering") return {
    title:"Worked example — steady-state mass balance",
    problem:"A nonreactive mixing vessel receives two liquid streams at 2.0 kg/s and 3.0 kg/s. It operates at steady state with one outlet and no accumulation. Determine the outlet mass flow rate.",
    solution:["General mass balance: accumulation = input − output + generation − consumption.","At steady state with no reaction: 0 = 2.0 + 3.0 − ṁout.","ṁout = 5.0 kg/s.","If the inlet streams have different compositions, total mass balance alone is insufficient; component balances are also required."]
  };
  if (/quality|production|operation|inventory|queue|work study|productivity|industrial|supply/.test(t) || field === "Industrial Engineering") return {
    title:"Worked example — takt time",
    problem:"A production cell has 420 minutes of planned productive time per shift and customer demand is 140 units per shift. Determine the required takt time.",
    solution:["Takt time = available productive time / customer demand.","Takt = 420 min/shift ÷ 140 units/shift = 3 min/unit.","The unit check gives minutes per unit. The process must meet this customer pace on average.","Takt time is not the same as observed cycle time; downtime, breaks, product mix, defects, and capacity constraints must be considered."]
  };
  return {
    title:"Worked example — engineering model and unit check",
    problem:"A system is described by a governing relationship. Explain how to convert measured inputs into a result that can be checked and interpreted.",
    solution:["Draw and label the system boundary; identify inputs, outputs, and the quantity being requested.","List known values with units and state assumptions before choosing an equation.","Substitute values only after converting them to a consistent unit system.","Check dimensions, sign, magnitude, and limiting behavior. Explain what the model does not include."]
  };
}

const sectionTitles = [
  "Chapter purpose and engineering context",
  "Learning outcomes, prerequisites, and terminology",
  "Physical principles and conceptual model",
  "System boundaries, assumptions, and diagrams",
  "Governing equations, symbols, and SI units",
  "Derivation and method selection",
  "Fully worked engineering calculation",
  "Interpretation, applications, and design implications",
  "Advanced considerations, uncertainty, and limitations",
  "Common errors and engineering safety",
  "Practice problems and explained answer guide",
  "Chapter review and further reading"
];

export const comprehensiveLessonSectionTitles = sectionTitles;

export function buildComprehensiveLesson(fieldName, subjectName, topicName, index, sources = []) {
  const profile = disciplines[fieldName] || disciplines["Civil Engineering"];
  const topic = topicName.toLowerCase();
  const example = selectExample(fieldName, subjectName, topicName);
  const equations = profile.equations;
  const sectionBodies = [
    `${topicName} is a core chapter within ${subjectName} in ${fieldName}. It is studied because engineers must be able to describe a real system, predict how it behaves, evaluate alternatives, and communicate a defensible technical decision. In practice, ${profile.focus} interact with site conditions, material variability, operating demands, regulations, cost, and safety. A useful understanding therefore goes beyond memorizing a definition: it connects physical behavior to a mathematical model, identifies when that model is valid, and interprets what the result means for the complete system. This chapter develops ${topicName.toLowerCase()} from its foundations through analysis, calculation, application, and review. Treat each equation as a model with conditions, not as a formula to apply without checking the problem statement.`,
    `By the end of this chapter, you should be able to define the important terms in ${topicName.toLowerCase()}, identify the engineering quantities involved, explain the governing physical principle, select a suitable analysis method, carry out a traceable calculation, and assess whether the result is reasonable. Before starting, review algebra, ratios, scientific notation, unit conversion, graphs, and the mathematics required by the course. Relevant discipline vocabulary includes ${profile.terms}. Define unfamiliar terms in your own notes and keep symbols consistent with the assigned textbook. A strong solution shows the path from given information to the requested result; it does not hide assumptions or skip unit conversions.`,
    `The subject is connected to several broad principles used throughout ${fieldName}: ${profile.principles.join("; ")}. Determine which principle actually governs the stated problem. For example, conservation laws describe what must balance across a chosen system, constitutive relationships describe how a material or component responds, and equilibrium or compatibility conditions restrict possible behavior. These principles are not interchangeable. A steady-state mass balance is not a substitute for an energy balance; a strength check does not establish acceptable deformation; and a correct circuit equation does not by itself establish safe installation. Identify the physical meaning of every term before simplifying an equation. Where a model is idealized, state what real effects have been neglected.`,
    `Start by defining the object, process, network, or region being analyzed. State what is inside the boundary, what crosses it, and what is treated as an external action. Choose a coordinate system, reference direction, datum, sign convention, or flow direction that makes the analysis clear. Then prepare the diagram appropriate to the topic: a free-body diagram for a mechanical system, circuit diagram for an electrical network, process-flow diagram for a plant, block or state diagram for a computer system, or process map for an industrial system. Label dimensions, inputs, outputs, material properties, operating conditions, and unknowns. A diagram is part of the mathematical model, not decoration. If the system boundary or diagram is wrong, later calculations may be internally consistent but describe the wrong physical problem.`,
    `Use only relationships that match the model and the question. Discipline reference equations include: ${equations.join("; ")}. These are reference relationships across the field; not every equation applies to every topic. For each selected equation, define every symbol, identify its SI unit, and state the assumptions or operating range. Convert data before substitution: for example, mm² to m², kN to N, minutes to seconds, or litres to cubic metres when required. Check dimensions on both sides of an equation. For empirical correlations, record the units and range used by the source because coefficients may depend on the unit system. For code-based equations, consult the correct edition and load or resistance factors rather than relying on a generic formula sheet.`,
    `A derivation should make the logic visible. Begin with the governing law, definition, or balance in its general form. Draw the system and identify each term. Apply simplifying assumptions one at a time and explain why each is reasonable for the problem. Rearrange algebraically only after the physical model is established. Keep signs and units through intermediate steps, and avoid rounding until the final result. When selecting a method, consider whether the system is static or dynamic, steady or transient, linear or nonlinear, lumped or distributed, deterministic or uncertain. If more than one method is available, choose the one that best fits the available data and required accuracy. Check the result with an independent equation, limiting case, order-of-magnitude estimate, or conservation statement whenever possible.`,
    `The following worked problem demonstrates a complete engineering solution sequence for a representative ${fieldName} calculation. Problem: ${example.problem} Solution: ${example.solution.join(" ")} The important lesson is the method: identify the requested quantity, list the known values, convert units, select the governing relationship, substitute with signs and units, and check the result. A numerical answer should always be followed by a sentence explaining its physical meaning. Also state what the calculation does not establish. A simple stress result does not certify a member; a flow-rate result does not size a pump; and an ideal circuit result does not verify electrical protection. When the actual topic requires a different governing model, use this solution structure with the topic-specific equations and data from the course text.`,
    `Interpret the answer in the context of the complete engineering system. Ask whether its magnitude and direction are physically plausible, whether it meets the stated requirement, and whether another component or process stage controls performance. In ${fieldName}, ${profile.applications.join(" ")} Relate the calculation to measurable outcomes such as capacity, efficiency, deformation, reliability, quality, throughput, energy use, or service life. Consider interfaces with other disciplines: a mechanical component may depend on electrical control; a chemical process may depend on heat-transfer capacity; a civil structure may depend on soil behavior; and an industrial process may depend on equipment reliability and human work design. Engineering decisions should be traceable to evidence, assumptions, and stated acceptance criteria.`,
    `More advanced analysis examines the effects of changing inputs, uncertainty, and non-ideal behavior. Perform a sensitivity check by changing one important input within a reasonable range and observing the effect on the result. Distinguish measurement error, manufacturing tolerance, model error, and natural variability. Identify whether the governing relationship is linear and whether superposition is valid before scaling results. For dynamic systems, consider transient response and stability; for materials, consider fatigue, temperature, degradation, and failure modes; for processes, consider off-design operation and disturbances; for networks, consider congestion, fault behavior, and redundancy. Never invent precision that the input data do not support. If the answer depends strongly on an uncertain parameter, report the dependency and obtain better evidence before making a critical decision.`,
    `Frequent mistakes include choosing an equation before defining the system, mixing unit systems, omitting a relevant input or reaction, using the wrong sign convention, confusing a rate with a total quantity, rounding too early, and reporting a result without interpretation. Another serious error is applying an equation outside its assumptions or treating an educational example as an approved design. Check source data, dimensions, boundary conditions, calculation steps, and the applicable standards. For safety-critical systems, identify hazards and consequences, apply the required engineering controls, and obtain review by a qualified professional. Philippine projects must use applicable current laws, codes, agency requirements, and project specifications; international textbooks provide theory but do not automatically replace local requirements.`,
    `Use these activities to test understanding of ${topicName.toLowerCase()}. (1) Explain the physical meaning of the main quantity in this topic and state its SI unit. (2) Draw a labeled diagram and identify the system boundary, inputs, outputs, and unknown. (3) Select one governing relationship and define every symbol and assumption. (4) Create a numerical problem using realistic values from your assigned textbook, solve it step by step, and include a dimensional check. (5) Change one input by 10% and determine how the result changes; explain whether the relationship is linear. (6) Describe one practical failure mode or limitation that a simple calculation does not capture. Suggested answer guide: a complete response defines the model, states assumptions, uses consistent units, shows intermediate steps, checks the result independently, and explains limitations. Compare numerical answers with the assigned reference's solution method rather than memorizing a final number.`,
    `Chapter review: explain ${topicName.toLowerCase()} without relying on a memorized one-line definition; identify the governing physical principles; draw the correct model; state the applicable assumptions; define variables and SI units; derive or justify the selected equation; solve a representative problem; check dimensions and plausibility; and discuss practical limits. Build a formula sheet that includes each equation, variable definitions, units, assumptions, and a small note about when it applies. For further reading, use the course references listed below and locate the chapter that treats this topic in the specific edition you own. Chapter and page numbering may differ between editions. Pair reading with end-of-chapter problems, laboratory evidence, simulation, and instructor feedback. Keep a correction log of errors so review focuses on misunderstandings rather than repeated reading.`
  ];
  const body = sectionBodies[index] || sectionBodies[0];
  const detailSets = [
    ["Define the physical system and the engineering decision this topic supports.","Identify the input data, expected output, and relevant constraints.","Separate observed facts from assumptions and idealizations.","Explain why the topic matters to the selected engineering discipline."],
    ["List prerequisite mathematics, science, and technical vocabulary.","Define each symbol before using it in a calculation.","Use SI units consistently and document conversions.","State what a successful solution or analysis must demonstrate."],
    ["Identify the governing conservation law, equilibrium condition, constitutive relation, or algorithmic principle.","Explain the physical meaning of each term.","Distinguish the governing principle from a convenient calculation formula.","State conditions under which the principle or model applies."],
    ["Draw a topic-appropriate diagram and label all relevant quantities.","Choose a coordinate system, datum, sign convention, or process boundary.","List all known values and unknowns with units.","Check that the diagram represents the actual problem rather than an assumed idealization."],
    ["Write the general equation before inserting numbers.","Define all variables, SI units, and sign conventions.","Check dimensional homogeneity on both sides.","Verify the equation's assumptions and valid range in the assigned reference."],
    ["Start from the governing law or definition.","Apply simplifying assumptions one at a time and justify them.","Show intermediate algebra and retain units.","Use an independent check, limiting case, or conservation statement."],
    ["Read the problem carefully and identify the requested quantity.","List known values with consistent SI units.","Choose the governing relationship and explain why it applies.","Show substitution, intermediate arithmetic, and dimensional checks.","Interpret the answer and state the limits of the simplified model."],
    ["Translate the numerical result into a physical or operational interpretation.","Identify the next design, operating, or management decision affected by the result.","Explain relevant discipline interfaces and downstream effects.","State what the calculation does not prove."],
    ["Vary an important input and assess sensitivity.","Identify measurement uncertainty, tolerances, and model error.","Consider non-ideal, transient, or off-design conditions where relevant.","Do not extrapolate empirical relationships beyond their validated range."],
    ["Check units, signs, data, boundary conditions, and model selection.","Do not treat simplified examples as certified designs or installation instructions.","Identify hazards, failure consequences, and required controls.","Check current local codes, standards, and qualified review requirements."],
    ["Complete one conceptual explanation and one diagram-based problem.","Solve at least three numerical or procedural problems from the assigned textbook.","Change one input and explain its effect on the answer.","Write a short explanation of one limitation or failure mode."],
    ["Summarize the topic in your own words without copying the definition.","Rebuild the governing equation and define every symbol.","Record textbook title, author, edition, chapter, and page range.","Review errors and re-solve missed problems without looking at the answer."]
  ];
  const workedExamples = index === 6 ? [{title:example.title,problem:example.problem,solution:example.solution}] : [];
  const practiceExercises = index === 10 ? [
    "Concept check: explain the main governing principle for this topic and identify one assumption required to use it.",
    "Modeling task: draw a labeled diagram of a realistic system related to this topic. Mark the boundary, inputs, outputs, and unknown quantities.",
    "Calculation task: select a representative end-of-chapter numerical problem from the assigned textbook. Show the given data, required quantity, equation, substitution, units, and final interpretation.",
    "Sensitivity task: change one important input by 10%. Recalculate the result and explain whether the response is proportional.",
    "Engineering judgment: identify one real-world condition that the simplified model does not include and explain how it could affect the result."
  ] : [];
  const answerKey = index === 10 ? [
    "A complete conceptual answer names the governing principle, explains its physical meaning, and states the conditions under which it applies.",
    "A complete model includes a clear boundary, correctly directed quantities, dimensions or operating conditions, and all relevant inputs and outputs.",
    "The numerical answer depends on the selected textbook problem. The solution must show unit conversion, equation selection, substitution, intermediate steps, and a dimensional and plausibility check.",
    "For a linear proportional relationship, a 10% input increase produces a 10% output increase when all other variables remain fixed. For nonlinear models, recalculate using the full equation rather than assuming proportionality.",
    "Examples include friction, heat loss, leakage, nonuniform material properties, instrument error, human factors, component tolerances, transient loads, and local code requirements. Select the limitation that is relevant to the actual topic."
  ] : [];
  const learningObjectives = [
    `Explain the purpose and engineering scope of ${topicName} within ${subjectName}.`,
    `Identify the governing principles, variables, and boundary conditions relevant to ${topicName}.`,
    `Select and justify an appropriate analysis method for a clearly defined ${fieldName.toLowerCase()} problem.`,
    `Carry out a traceable solution using consistent SI units, stated assumptions, and independent checks.`,
    `Interpret the result and explain its practical limitations, safety implications, and relevance to engineering decisions.`
  ];
  const prerequisites = [
    "Algebraic rearrangement, ratios, scientific notation, and dimensional consistency.",
    "SI base and derived units, prefixes, significant figures, and unit conversion.",
    `Basic concepts from ${subjectName}; review the preceding course topic and instructor-provided notes.`
  ];
  const keyTerms = profile.terms.split(", ").map(term => ({
    term: term.trim(),
    meaning: `A technical term used when describing or analyzing ${topicName.toLowerCase()} in ${fieldName.toLowerCase()}. Confirm its precise discipline-specific definition in the assigned textbook before using it in a design report.`
  }));
  const equationNotes = equations.map((equation, equationIndex) => ({
    equation,
    variables: "Define each symbol from the original reference and attach its SI unit before substitution.",
    assumptions: "Use only when the physical model, boundary conditions, and stated assumptions match the problem. Check the source for restrictions and applicable coefficients.",
    limitation: "A reference equation is not automatically a complete design check; verify the governing standard, material or equipment data, and required safety factors."
  }));
  const derivationSteps = [
    "Write the governing physical law, definition, or balance in its general form before simplifying.",
    "Draw and label the system, define the boundary, and identify every input, output, reaction, and unknown.",
    "State the assumptions explicitly and explain which real effects are neglected.",
    "Substitute the topic-appropriate constitutive relationship or geometry only after the governing model is established.",
    "Rearrange symbolically, preserve signs and units, then substitute numerical values.",
    "Check dimensional homogeneity, limiting behavior, and the physical plausibility of the result."
  ];
  const engineeringCaseStudy = {
    context: `A project team working in ${profile.focus} must evaluate a problem involving ${topicName.toLowerCase()} before selecting a practical course of action.`,
    investigation: "The team first confirms source data, site or operating conditions, equipment and material properties, the applicable acceptance criteria, and the limits of the available measurements.",
    decision: "The analysis is documented with a labeled model, traceable calculations, sensitivity checks, and a comparison of feasible alternatives. A qualified reviewer checks assumptions and applicable requirements before implementation.",
    lesson: "The case demonstrates that an engineering calculation supports a decision but does not replace field verification, risk assessment, code compliance, or professional judgment."
  };
  const commonMistakes = [
    "Choosing a formula before defining the system and the requested quantity.",
    "Mixing units, using inconsistent sign conventions, or rounding intermediate values too early.",
    "Treating assumptions or idealized boundary conditions as if they were measured facts.",
    "Reporting a numerical answer without dimensional, plausibility, or independent verification.",
    "Applying a simplified educational model as a final design or safety certification."
  ];
  const reviewQuestions = [
    `Define ${topicName} and explain its role in ${subjectName}.`,
    "Which governing principle controls the problem, and what assumptions are required?",
    "What variables, SI units, boundary conditions, and measurements must be established?",
    "How would you check the calculation independently and interpret the result?",
    "Which real-world effects, safety concerns, or standards could change the engineering decision?"
  ];
  const sectionSummary = `In this part, connect the concepts of ${topicName.toLowerCase()} to the engineering purpose of ${subjectName}. Retain the governing model, its assumptions, the meaning and units of each variable, and the method used to validate a result. A defensible engineering explanation states both what the analysis establishes and what remains outside its scope.`;
  return {
    heading:sectionTitles[index] || sectionTitles[0],
    body,
    detail:detailSets[index] || detailSets[0],
    learningObjectives,
    prerequisites,
    keyTerms,
    equationNotes,
    derivationSteps,
    workedExamples,
    engineeringCaseStudy,
    applications:index === 7 ? profile.applications : [],
    commonMistakes,
    practiceExercises,
    answerKey,
    reviewQuestions,
    sectionSummary,
    sources
  };
}
