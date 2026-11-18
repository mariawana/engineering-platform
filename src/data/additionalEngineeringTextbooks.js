// Additional authored textbook material for Engineering Hub.
// Each section is discipline-specific and includes explanations, calculations,
// applications, practice and references. Extend this catalog course by course.
const section = (heading, body, detail, workedExamples, applications, practiceExercises, answerKey, sources) => ({
  heading, body, detail, workedExamples, applications, practiceExercises, answerKey, sources
});
const chapter = (title, part, sections) => ({ title, part, sections });

const books = {
  "Civil Engineering": {
    "Construction Engineering": {
      title: "Construction Engineering — An Applied Course Text",
      subject: "Construction Engineering",
      parts: {
        "Part I — Materials and Measurement": [
          chapter("Construction materials", "Part I", [
            section(
              "1.1 — Material selection and engineering properties",
              "Construction materials are selected by matching their measurable properties to the demands of the completed asset and the conditions under which it will be built and used. Concrete, reinforcing steel, structural steel, asphalt, masonry, timber, aggregates, soil, and geosynthetics do not have interchangeable behavior. A material decision must consider strength, stiffness, toughness, durability, density, permeability, workability, fire behavior, exposure, availability, transport, workmanship, inspection, and life-cycle cost. The specified property is meaningful only when its test method, specimen condition, acceptance limit, and governing standard are known. For example, a concrete compressive-strength value is associated with a specified specimen, curing regime, test age, and test procedure; it is not a universal guarantee of every in-place location.",
              [
                "Separate strength from stiffness: strength concerns resistance to failure, while stiffness concerns deformation under load.",
                "Distinguish characteristic or specified values from measured test results and from design values after code-required treatment.",
                "Check material compatibility at interfaces: steel reinforcement needs adequate concrete cover and detailing; asphalt mixtures need suitable aggregate gradation and binder properties; geosynthetics need compatibility with soil and installation conditions.",
                "Specify traceability: supplier certification, batch identification, sampling location, test method, acceptance criteria, and disposition of nonconforming material."
              ],
              [
                { title: "Selecting concrete for an exposure condition", problem: "A reinforced-concrete drainage structure will be exposed to wetting, soil contact, and possible aggressive chemicals. Explain how the engineer should select the concrete specification.", solution: ["Identify the actual exposure from site investigation and project requirements; do not assume all soil or water is chemically aggressive.", "Consult the governing concrete code and project specification for exposure classification, maximum water-cementitious-material ratio, minimum specified strength, cementitious-material provisions, and cover requirements.", "Confirm aggregate quality, workability, curing provisions, testing frequency, and construction controls.", "Record the selected specification and the evidence supporting it; verify compatibility with reinforcement and placement conditions."] }
              ],
              ["Concrete durability depends on mixture proportions, permeability, cover, cracking control, curing, and exposure—not compressive strength alone.", "Steel selection must account for grade, ductility, weldability, corrosion protection, connection details, and availability.", "Aggregate grading and cleanliness affect concrete workability, strength development, and durability."],
              ["Explain why a high compressive-strength result alone does not establish concrete durability.", "Compare strength and stiffness using one example each.", "List the records needed to trace a delivered reinforcing-steel batch."],
              ["Strength is resistance to failure; stiffness is resistance to deformation. Durability and quality assurance require separate exposure, mixture, cover, curing, and inspection checks.", "A complete traceability record links the delivered batch to certificates, sampling, tests, acceptance, and installed location."],
              ["Neville, A. M., Properties of Concrete, 5th ed., Pearson, 2011.", "Mamlouk, M. S. and Zaniewski, J. P., Materials for Civil and Construction Engineers, 4th ed., Pearson, 2017.", "ASTM and applicable Philippine National Standards test methods; use the edition adopted by the project."]
            ),
            section(
              "1.2 — Concrete constituents, proportioning, and quality control",
              "Concrete is a composite material in which cementitious paste binds fine and coarse aggregates. Water enables hydration and provides workability; admixtures modify fresh or hardened properties; supplementary cementitious materials may alter strength development, permeability, heat generation, and environmental impact. The water-cementitious-materials ratio is a major influence on capillary porosity and strength, but it must be considered together with cement type, aggregate characteristics, curing, air content, temperature, and placement. A mix proportion is not a field recipe to be adjusted casually: uncontrolled water addition can change the specified mixture and compromise performance. Trial batches and production records connect laboratory proportions to actual batching and placement.",
              [
                "Define the specified performance: strength at test age, exposure class, workability range, maximum aggregate size, air requirements where applicable, and placement method.",
                "Use absolute-volume or an approved proportioning method; account for aggregate moisture and absorption when converting laboratory proportions to batch quantities.",
                "Control fresh concrete through approved sampling and tests such as slump or flow, temperature, air content, and unit mass where specified.",
                "Protect placed concrete through finishing, curing, temperature control, and prevention of early-age drying or damage."
              ],
              [
                { title: "Water-cementitious ratio", problem: "A trial mixture contains 180 kg of mixing water and 360 kg of total cementitious material per cubic metre. Determine the water-cementitious-materials ratio.", solution: ["Use w/cm = mass of mixing water ÷ mass of cementitious materials.", "Substitute: w/cm = 180 kg ÷ 360 kg.", "Calculate: w/cm = 0.50.", "The ratio is dimensionless. This calculation alone does not establish compliance; compare it with the exposure and strength requirements in the governing specification."] }
              ],
              ["Batch tickets allow the site team to verify mixture identification, batch quantities, time, and approved adjustments.", "Concrete placement planning must address access, pump or chute capacity, lift thickness, consolidation, joints, weather, and continuity.", "Curing maintains moisture and temperature conditions needed for hydration and early-age performance."],
              ["If water is increased while cementitious content is unchanged, what happens to w/cm and why is that important?", "A batch has 170 kg water and 340 kg cementitious material. Calculate w/cm.", "Name four fresh-concrete checks that may be required by a project specification."],
              ["The w/cm ratio increases; higher capillary porosity and reduced strength or durability may result, depending on mixture and curing.", "w/cm = 170/340 = 0.50.", "Possible checks include slump/flow, temperature, air content, unit mass, and sampling for strength specimens; the specification determines which apply."],
              ["Neville, Properties of Concrete, 5th ed.", "Kosmatka et al., Design and Control of Concrete Mixtures, 16th ed., Portland Cement Association."]
            ),
            section(
              "1.3 — Steel, aggregates, asphalt, and earth materials",
              "Steel is commonly used as reinforcement and as structural or temporary framing because it provides high tensile capacity and ductility, but its behavior depends on grade, section geometry, fabrication, connections, restraint, temperature, and corrosion protection. Aggregates form the load-bearing skeleton of concrete and asphalt mixtures; particle size distribution, shape, texture, strength, soundness, and cleanliness affect performance. Asphalt mixtures combine aggregate with bituminous binder and are sensitive to temperature, compaction, traffic, moisture, and binder aging. Soil used as fill is an engineered construction material whose suitability depends on gradation, plasticity, moisture-density behavior, strength, drainage, and compaction control.",
              [
                "Review material certificates and confirm that the supplied grade and dimensions match approved submittals.",
                "For aggregate, check the specified gradation and relevant durability or cleanliness tests rather than relying on visual appearance alone.",
                "For asphalt, coordinate mix design, delivery temperature, laying conditions, compaction pattern, density testing, and joint construction.",
                "For earthworks, identify unsuitable material, control moisture, place in specified lift thicknesses, and verify field compaction using the specified method."
              ],
              [
                { title: "Relative compaction", problem: "A laboratory maximum dry density is 1,920 kg/m³. A field test gives a dry density of 1,824 kg/m³. Calculate relative compaction.", solution: ["Relative compaction = field dry density ÷ laboratory maximum dry density × 100%.", "Substitute: RC = 1,824 ÷ 1,920 × 100%.", "RC = 95.0%.", "Compare the result with the project-specified acceptance requirement and confirm that the correct laboratory method and material classification were used."] }
              ],
              ["Steel corrosion protection may involve coating, concrete cover, drainage detailing, material selection, and maintenance.", "Asphalt compaction must be achieved within an appropriate temperature window; excessive delay can prevent required density.", "Earthwork acceptance requires both a valid reference moisture-density relationship and representative field testing."],
              ["Calculate relative compaction if field dry density is 1,785 kg/m³ and maximum dry density is 1,875 kg/m³.", "Why should a field density result not be compared with a laboratory maximum from a different soil or test method?", "Identify three factors that can cause poor asphalt density."],
              ["RC = 1,785/1,875 × 100 = 95.2%.", "The reference must represent the same material and applicable test method; otherwise the percentage is not a valid comparison.", "Possible causes include low compaction temperature, inadequate roller pattern or passes, unsuitable mix, segregation, and poor lift thickness control."],
              ["Das, B. M. and Sobhan, K., Principles of Geotechnical Engineering, 9th ed., Cengage, 2018.", "Mamlouk and Zaniewski, Materials for Civil and Construction Engineers, 4th ed.", "Asphalt Institute, MS-2 Asphalt Mix Design Methods, 7th ed."]
            )
          ]),
          chapter("Quantity takeoff and estimating", "Part I", [
            section(
              "2.1 — Reading drawings, specifications, and measurement rules",
              "Quantity takeoff converts the defined scope shown in drawings and specifications into measurable work items. The estimator must first establish the document set and revision status, identify scope boundaries, understand dimensions and details, and apply the measurement rules required by the contract or estimating standard. Drawings show geometry and intent; specifications define materials, workmanship, testing, and acceptance; schedules and addenda may modify either. A quantity is only reliable when its source, measurement method, assumptions, exclusions, and units are recorded. Estimating from a single plan view without checking sections, details, notes, and schedules commonly causes omissions or double counting.",
              [
                "Create a drawing register and verify that every sheet is current and coordinated.",
                "Break the work into a work breakdown structure and measurement groups such as earthworks, concrete, reinforcement, formwork, masonry, finishes, and services.",
                "Use consistent units and rules: length in m, area in m², volume in m³, mass in kg or t, and count in pieces.",
                "Record deductions, laps, waste, bulking, shrinkage, and temporary works separately according to the applicable measurement convention; do not silently mix net quantities and allowances."
              ],
              [
                { title: "Concrete volume from plan dimensions", problem: "A rectangular footing is 2.4 m long, 1.8 m wide, and 0.45 m thick. Determine its net geometric concrete volume.", solution: ["For a rectangular prism, V = L × B × t.", "Substitute: V = 2.4 m × 1.8 m × 0.45 m.", "V = 1.944 m³.", "This is the net geometric volume. Any ordering allowance, over-excavation, irregularity, or wastage must be treated separately and follow project practice."] }
              ],
              ["A takeoff sheet should show item description, drawing reference, dimensions, calculation, unit, quantity, and estimator/checker initials.", "Cross-check concrete quantities against reinforcement and formwork takeoffs to identify missing faces, openings, or construction stages.", "Use a second independent measurement for high-value or high-risk work items."],
              ["A slab is 8.0 m by 5.5 m and 150 mm thick. Determine its net concrete volume in m³.", "Why should a takeoff record include the drawing revision?", "Give two examples of quantities that should not be combined without a stated measurement rule."],
              ["Convert 150 mm to 0.150 m. V = 8.0 × 5.5 × 0.150 = 6.60 m³.", "A revision can change dimensions or scope; the record must show which design information the estimate represents.", "Examples include net concrete volume and waste allowance; excavation in bank volume and loose haul volume; measured work and temporary works."],
              ["Brook, M., Estimating and Tendering for Construction Work, 5th ed., Routledge, 2016.", "See also the measurement method and contract-specific bill-of-quantities rules adopted for the project."]
            ),
            section(
              "2.2 — Earthwork, concrete, formwork, and reinforcement quantities",
              "Earthwork quantities depend on existing and proposed ground surfaces, excavation limits, side slopes, working space, unsuitable material, groundwater, and the measurement basis. Concrete quantities are usually derived from geometric volumes after accounting for openings and construction details. Formwork is measured by the contact area requiring forms, subject to the applicable measurement rules. Reinforcement quantities require bar schedules or detailed drawings and must account for bar marks, diameters, lengths, bends, hooks, laps, anchorage, and cutting schedules. These quantities are related but not interchangeable: a cubic metre of concrete does not directly determine the steel mass or formwork area.",
              [
                "For regular excavation, calculate cross-sectional areas and apply a suitable volume method; for irregular terrain, use surveyed surfaces and digital terrain models.",
                "Distinguish bank, loose, and compacted volume. Swell and shrinkage factors are material- and condition-dependent and must be supported by project data.",
                "For reinforcement, convert bar diameter and length into mass using the approved unit-mass table or the relationship based on steel density; identify whether laps and wastage are included.",
                "For formwork, identify which faces are formed, which are cast against ground or existing work, and where reusable systems affect the cost rather than the measured quantity."
              ],
              [
                { title: "Excavation by average end area", problem: "Two consecutive cross-sections have excavation areas of 12 m² and 18 m², separated by 10 m. Estimate the volume using the average end-area method.", solution: ["Use V = (A₁ + A₂)/2 × L.", "Substitute: V = (12 + 18)/2 × 10.", "V = 15 × 10 = 150 m³.", "The method assumes the area changes reasonably between sections. Use closer sections where the ground or excavation profile changes sharply."] }
              ],
              ["A bar bending schedule should be checked against structural drawings, bar marks, cover, anchorage, and revision notes.", "Earthwork haul planning must use the correct volume state and project-specific swell or shrinkage data.", "Formwork quantities should reflect the actual formed surfaces and construction sequence."],
              ["Two end areas are 8.5 m² and 11.5 m² over a 12 m interval. Calculate average end-area volume.", "Explain why loose truck volume is not automatically equal to compacted embankment volume.", "List five details to verify before calculating reinforcement mass."],
              ["V = ((8.5 + 11.5)/2) × 12 = 120 m³.", "Excavated soil changes volume and density when disturbed and compacted; a material-specific conversion factor and moisture/compaction requirements are needed.", "Bar mark, diameter, shape, cutting length, bends/hooks, lap/splice, anchorage, cover, quantity, and drawing revision."],
              ["Brook, Estimating and Tendering for Construction Work, 5th ed.", "Peurifoy et al., Construction Planning, Equipment, and Methods, 9th ed., McGraw-Hill, 2018.", "Applicable project bar-bending schedule and measurement standard."]
            ),
            section(
              "2.3 — Unit rates, direct cost, indirect cost, and contingency",
              "A unit-rate estimate develops the cost of one unit of a work item by identifying the resources needed to produce it. Direct costs commonly include labor, materials, equipment, and subcontracted work attributable to the item. Indirect or project overhead costs support the project as a whole, such as site supervision, temporary facilities, security, utilities, and project administration. Corporate overhead, taxes, bonds, insurance, escalation, risk allowances, and profit are treated according to the tender structure and local requirements. A rate build-up must state productivity, crew composition, material wastage, equipment ownership or rental assumptions, and price date.",
              [
                "Calculate resource consumption per unit using realistic productivity and crew data.",
                "Separate material purchase cost from delivery, handling, storage, wastage, and testing where the estimate structure requires it.",
                "Avoid applying percentage markups twice; show the base to which each allowance is applied.",
                "Use a risk register to identify uncertainty and avoid disguising a known scope gap as a generic contingency."
              ],
              [
                { title: "Basic unit-rate build-up", problem: "A work item requires materials costing ₱1,250 per unit, labor costing ₱420 per unit, and equipment costing ₱180 per unit. Determine the direct unit cost before overhead, tax, risk allowance, and profit.", solution: ["Direct unit cost = material + labor + equipment.", "Substitute: ₱1,250 + ₱420 + ₱180.", "Direct unit cost = ₱1,850 per unit.", "This is not yet the tender price. Add only the applicable indirect costs and commercial components, using the stated contract and estimate basis."] }
              ],
              ["Historical rates should be adjusted for location, price date, quantity, access, productivity, and market conditions.", "A low unit rate may reflect an unrealistic production assumption rather than genuine efficiency.", "Compare estimates using the same scope, units, exclusions, tax basis, and price date."],
              ["Materials are ₱980/unit, labor ₱375/unit, and equipment ₱145/unit. Calculate direct unit cost.", "Name four assumptions that should accompany a labor productivity rate.", "Why should contingency not be used to conceal incomplete drawings?"],
              ["₱980 + ₱375 + ₱145 = ₱1,500/unit.", "Crew size, work method, site access, shift length, weather, material availability, equipment condition, and expected output.", "An incomplete scope should be identified and clarified; contingency is for defined uncertainty and risk, not a substitute for scope definition."],
              ["Brook, Estimating and Tendering for Construction Work, 5th ed.", "Gould, F. E. and Joyce, N. E., Construction Project Management, 4th ed., Pearson, 2009.", "Current supplier quotations and applicable Philippine government procurement and cost references, where relevant."]
            )
          ])
        ],
        "Part II — Planning and Site Execution": [
          chapter("Scheduling and project controls", "Part II", [
            section(
              "3.1 — Work breakdown structure, activities, and logic",
              "A construction schedule is a time model of the work required to deliver a defined scope. The work breakdown structure organizes deliverables into manageable packages; activities describe the work that consumes time and resources. Logic links show which activities must precede others, which may overlap, and which are constrained by access, approvals, inspections, curing, procurement, or temporary works. A credible schedule is built from the construction method and resource plan, not from arbitrary durations. The level of detail should support coordination and control without creating an unmanageable list of trivial tasks.",
              [
                "Define the project scope and deliverables before assigning activity durations.",
                "Break work into measurable activities with clear start and finish conditions.",
                "Use finish-to-start, start-to-start, finish-to-finish, and justified lag relationships carefully; avoid excessive hard constraints.",
                "Include design approvals, procurement, permits, testing, commissioning, weather-sensitive work, and handover activities."
              ],
              [
                { title: "Simple activity sequence", problem: "A small reinforced-concrete footing requires excavation, blinding concrete, reinforcement and formwork, concrete placement, curing, and backfill. Propose a logical sequence.", solution: ["Complete survey setting-out and utility clearance before excavation.", "Excavate, inspect founding level, and obtain required approval.", "Place blinding or bedding where specified.", "Install reinforcement and formwork; inspect dimensions, cover, cleanliness, and embedded items.", "Place and cure concrete under the approved method.", "Backfill only after the required strength, inspection, and protection conditions are satisfied."] }
              ],
              ["The baseline schedule should be linked to the approved scope, contract milestones, and resource assumptions.", "A schedule narrative explains calendars, working hours, critical assumptions, constraints, and major risks.", "A look-ahead schedule converts the baseline into near-term commitments and constraint removal."],
              ["Why should inspection and approval activities be shown explicitly in the schedule?", "Identify three activities that may be constrained by concrete curing or strength gain.", "What is the difference between a deliverable and an activity?"],
              ["Because approval is a real predecessor to subsequent work and affects the critical path and contractual dates.", "Form removal, loading, backfilling, stressing, or proceeding with subsequent construction stages, as governed by design and specification.", "A deliverable is an output or result; an activity is work performed to produce it."],
              ["Harris, F., McCaffer, R. and Edum-Fotwe, F., Modern Construction Management, 7th ed., Wiley-Blackwell, 2013.", "PMI, A Guide to the Project Management Body of Knowledge (PMBOK Guide), 7th ed., 2021."]
            ),
            section(
              "3.2 — Critical path method and float",
              "The critical path method (CPM) calculates the earliest and latest times at which activities can occur while respecting the network logic. The longest-duration path through a correctly defined network determines the minimum project duration under the assumed calendars and relationships. Forward pass calculations determine early start and finish; backward pass calculations determine late finish and start. Total float is the time an activity can be delayed without delaying the calculated project completion, subject to the network and constraints. A critical activity commonly has zero total float, but calendars, imposed dates, and multiple critical paths can affect interpretation.",
              [
                "For a finish-to-start activity with duration d, EF = ES + d using the chosen time-counting convention.",
                "For the backward pass, LS = LF − d; predecessor and successor relationships determine the controlling early/late dates.",
                "Total float = LS − ES = LF − EF for a consistent CPM calculation.",
                "Recalculate the network after approved changes; do not treat float as an independent allowance that can be spent by every party simultaneously."
              ],
              [
                { title: "Two-path network", problem: "Path A contains activities of 3, 5, and 4 days. Path B contains activities of 4 and 6 days. Both paths begin at project start and must finish before handover. Determine the project duration and the noncritical path's path-level float.", solution: ["Path A duration = 3 + 5 + 4 = 12 days.", "Path B duration = 4 + 6 = 10 days.", "The project duration is the longest path: 12 days.", "Path B is 2 days shorter, so its path-level float is 2 days under the stated simple network assumptions."] }
              ],
              ["A near-critical path deserves attention because small delays can make it critical.", "Resource constraints may require resource leveling and can change the practical sequence beyond the pure CPM network.", "Progress updates should use actual starts/finishes and remaining durations, not merely percent-complete guesses."],
              ["Path X is 7 + 2 + 5 days; Path Y is 6 + 6 days. Determine the critical path and duration.", "If a 12-day critical activity is delayed by 3 days and no recovery is possible, what happens to the forecast completion date?", "State one limitation of a purely logic-based CPM schedule."],
              ["Path X = 14 days; Path Y = 12 days. Path X is critical; project duration is 14 days.", "The forecast completion moves 3 days later, assuming no available float or mitigation elsewhere.", "CPM may omit resource limits, weather uncertainty, productivity variability, or changing site conditions."],
              ["Harris, McCaffer and Edum-Fotwe, Modern Construction Management, 7th ed.", "PMI, PMBOK Guide, 7th ed."]
            ),
            section(
              "3.3 — Progress measurement, cost control, and change",
              "Project control compares actual performance with an approved baseline and explains variances early enough for corrective action. Progress measurement should be based on objectively verifiable quantities, milestones, installed work, approved submittals, or other rules defined in the project controls plan. Cost control tracks commitments, actual costs, forecast cost to complete, variations, and cash flow. Change control records the cause, scope, time, cost, technical impact, approval status, and effect on interfaces. A schedule update is not a recovery plan unless it identifies actions, owners, resources, and measurable dates.",
              [
                "Use consistent progress rules for each activity; avoid subjective percent-complete estimates without evidence.",
                "Compare planned and actual quantities, labor hours, equipment hours, and productivity.",
                "Maintain a change log and link each approved change to revised drawings, quantities, cost, and schedule.",
                "Escalate trends such as declining productivity, late procurement, repeated rework, or unresolved design information."
              ],
              [
                { title: "Earned value snapshot", problem: "At a reporting date, planned value (PV) is ₱500,000, earned value (EV) is ₱450,000, and actual cost (AC) is ₱480,000. Calculate schedule variance and cost variance.", solution: ["Schedule variance SV = EV − PV = ₱450,000 − ₱500,000 = −₱50,000.", "Cost variance CV = EV − AC = ₱450,000 − ₱480,000 = −₱30,000.", "Negative SV indicates less work value earned than planned; negative CV indicates the earned work cost more than its budgeted value.", "Interpret these indicators with the project measurement rules and investigate the causes before forecasting final performance."] }
              ],
              ["A daily report should capture manpower, equipment, weather, work areas, quantities, instructions, delays, inspections, and safety observations.", "Cost and schedule forecasts should state assumptions and uncertainty, not just extrapolate a single number.", "Claims and variations require contemporaneous records and compliance with contract notice procedures."],
              ["If EV is ₱720,000 and AC is ₱690,000, calculate CV and interpret its sign.", "Give four records that help substantiate a delay or variation.", "Why is installed quantity often more reliable than an unsupported percent-complete estimate?"],
              ["CV = ₱720,000 − ₱690,000 = +₱30,000; the earned work cost less than its budgeted value at the reporting date.", "Daily reports, approved instructions, correspondence, photographs, delivery records, inspection records, updated schedules, and resource logs.", "Installed quantity can be measured and checked against the scope and rules; unsupported percentages are subjective and difficult to audit."],
              ["PMI, Practice Standard for Earned Value Management, 2nd ed., 2011.", "Harris, McCaffer and Edum-Fotwe, Modern Construction Management, 7th ed."]
            )
          ]),
          chapter("Construction methods, safety, and quality", "Part II", [
            section(
              "4.1 — Construction methods, temporary works, and sequencing",
              "A construction method statement explains how a defined work package will be executed, including resources, sequence, equipment, access, temporary works, quality checks, environmental controls, and safety measures. The permanent design describes the completed asset, but construction creates intermediate states that may have different load paths and stability conditions. Excavations, formwork, falsework, scaffolds, lifting arrangements, temporary bracing, traffic diversions, and partially completed frames require deliberate engineering and competent review. A method must be feasible for the actual site, not merely copied from another project.",
              [
                "Review design drawings, geotechnical information, utility records, access limits, neighboring assets, and weather exposure before selecting a method.",
                "Identify temporary load cases, support conditions, stability requirements, erection tolerances, and inspection hold points.",
                "Plan equipment capacity and working radius using manufacturer data and the actual lifting configuration.",
                "Define stop-work triggers for unexpected ground, movement, weather, equipment faults, or unsafe conditions."
              ],
              [
                { title: "Choosing an excavation support approach", problem: "A trench is planned near an existing roadway and adjacent utilities. Explain the engineering steps required before excavation.", solution: ["Confirm alignment, depth, ground conditions, groundwater, buried utilities, traffic surcharge, and nearby foundations.", "Assess excavation stability and the consequences of ground movement; select a suitable engineered support or safe battering method based on site constraints.", "Design or verify temporary support for relevant soil and surcharge actions, installation sequence, access, and dewatering effects.", "Prepare inspection, monitoring, emergency, and utility-protection procedures; obtain required approvals before work."] }
              ],
              ["Construction sequencing should minimize unsupported periods and avoid loading partially completed elements beyond their verified capacity.", "Lifting plans must consider total lifted load, rigging, center of gravity, radius, ground bearing, wind, exclusion zones, and communication.", "Temporary works design and inspection should be documented and assigned to competent persons."],
              ["Why can the temporary condition be more critical than the completed structure?", "List six items that should appear in a method statement for a major concrete pour.", "What should the team do if actual ground conditions differ materially from the geotechnical assumptions?"],
              ["Temporary stages may lack completed bracing, continuity, restraints, or full strength and may be exposed to different loads.", "Scope/location, sequence, crew/equipment, formwork/falsework, concrete supply and placement, access, inspection/hold points, curing, safety and environmental controls, contingency.", "Stop affected work, secure the area, document observations, notify responsible engineers, reassess design/method, and proceed only after approved resolution."],
              ["Peurifoy et al., Construction Planning, Equipment, and Methods, 9th ed., McGraw-Hill, 2018.", "Hanna, A. S., Construction Equipment and Methods, 2nd ed., Prentice Hall, 1998.", "Applicable temporary-works standards and project-specific engineered procedures."]
            ),
            section(
              "4.2 — Occupational safety, hazard control, and site logistics",
              "Construction safety is a planned management activity, not a collection of personal protective equipment rules. Work begins with hazard identification, risk assessment, and selection of controls using the hierarchy of controls: elimination, substitution, engineering controls, administrative controls, and personal protective equipment. High-risk work includes excavation, work at height, lifting, demolition, electrical work, confined spaces, hot work, and operation of mobile equipment. Site logistics influence safety by controlling vehicle-pedestrian interaction, storage, access, emergency routes, public interfaces, and material handling. Philippine projects must comply with applicable occupational safety and health laws and implementing rules, including the requirements relevant to construction work.",
              [
                "Prepare task-specific risk assessments and method statements before high-risk activities.",
                "Use physical barriers, edge protection, trench support, lifting exclusion zones, lockout/tagout, and ventilation where applicable.",
                "Verify worker competence, equipment inspection, permits, supervision, emergency response, and toolbox communication.",
                "Record incidents and near misses, investigate root causes, and verify corrective actions rather than stopping at blame."
              ],
              [
                { title: "Hierarchy of controls", problem: "Workers repeatedly enter an area exposed to falling objects. Give a control strategy using the hierarchy of controls.", solution: ["Eliminate the exposure where possible by redesigning the sequence so overhead work and access below do not occur at the same time.", "If elimination is not practicable, use engineered controls such as debris containment, toe boards, secured materials, and overhead protection designed for the hazard.", "Establish exclusion zones, access control, signage, supervision, and a permit or coordination process as administrative measures.", "Use suitable hard hats as the final layer; PPE does not replace feasible higher-level controls."] }
              ],
              ["A site layout plan should show gates, haul routes, pedestrian routes, lifting zones, laydown areas, fuel/chemical storage, welfare facilities, emergency access, and muster points.", "Excavation inspections should be repeated after events that can change conditions, such as heavy rain, vibration, or ground movement.", "Emergency drills should reflect credible site scenarios and actual access constraints."],
              ["Order the five hierarchy-of-control levels from most to least effective.", "Why is a hard hat alone not an adequate control for falling-object hazards?", "Name three conditions that should trigger reassessment of an excavation."],
              ["Elimination, substitution, engineering controls, administrative controls, personal protective equipment.", "PPE does not prevent objects from falling and is the least effective control level; source and exposure controls are needed.", "Heavy rain, water ingress, vibration, adjacent loading, ground movement, changed geometry, or a support-system defect."],
              ["Republic Act No. 11058 and its implementing rules; DOLE Department Order No. 13, series of 1998, where applicable and as updated.", "ILO, Safety and Health in Construction, Revised Edition, 2022.", "Project safety and health program and applicable DOLE issuances."]
            ),
            section(
              "4.3 — Quality assurance, inspection, testing, and handover",
              "Quality assurance (QA) is the planned system of processes intended to prevent defects; quality control (QC) verifies through inspection and testing whether the work conforms to specified requirements. An inspection and test plan identifies characteristics to inspect, test methods, frequency, acceptance criteria, responsible parties, and hold or witness points. Nonconforming work must be identified, controlled, evaluated, and dispositioned by authorized personnel. Handover closes the construction phase by transferring verified asset information, test records, as-built drawings, operation and maintenance manuals, warranties, permits, training, and outstanding-item records to the owner or operator.",
              [
                "Use approved submittals, method statements, inspection checklists, material certificates, and test plans before work begins.",
                "Identify hold points where work cannot proceed until required inspection or approval is complete.",
                "Trace test results to location, date, material batch, test method, acceptance limit, and responsible laboratory or inspector.",
                "Close nonconformances with documented technical evaluation, corrective action, reinspection, and approval; do not conceal defective work."
              ],
              [
                { title: "Concrete test result below specified strength", problem: "A compressive-strength test result is below the specified acceptance value. What should the project team do?", solution: ["Verify specimen identification, sampling, curing, test age, test procedure, equipment calibration, and the governing acceptance rule.", "Review batch records, placement location, field observations, curing records, and related test results.", "Notify the responsible engineer and follow the specification's investigation process; additional testing or in-place evaluation may be required.", "Do not automatically accept or reject the structure from one isolated result. The authorized engineer must evaluate structural significance and determine the permitted disposition."] }
              ],
              ["QA/QC records should be organized by asset and location so future maintenance teams can retrieve evidence.", "As-built drawings should record approved field changes and actual installed locations, not merely reproduce design drawings.", "Commissioning confirms system performance under defined operating conditions and should include witnessed results where required."],
              ["Distinguish QA from QC in your own words.", "List seven documents that should be considered for handover of a completed pumping station.", "Why must nonconforming work be controlled before it is covered or concealed?"],
              ["QA establishes preventive processes; QC checks the delivered work against requirements.", "Examples: as-built drawings, test and commissioning records, O&M manuals, warranties, asset register, permits/approvals, training records, material certificates, and punch-list closure.", "Once concealed, inspection and repair become more difficult and evidence of the original condition may be lost."],
              ["ISO 9001:2015, Quality management systems — Requirements.", "PMI, PMBOK Guide, 7th ed., 2021.", "Project specifications, inspection and test plan, and applicable DPWH/agency requirements."]
            )
          ])
        ]
      }
    }
  }
};

export function getAdditionalEngineeringBook(fieldName, subjectName) {
  return books[fieldName]?.[subjectName] ?? null;
}

export function getAdditionalEngineeringLesson(fieldName, subjectName, topicName, sectionIndex) {
  const book = getAdditionalEngineeringBook(fieldName, subjectName);
  if (!book) return null;
  for (const chapters of Object.values(book.parts)) {
    const found = chapters.find(item => item.title.toLowerCase() === topicName.toLowerCase());
    if (found) return found.sections[sectionIndex] ?? null;
  }
  return null;
}
