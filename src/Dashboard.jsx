import { useEffect, useMemo, useState } from 'react'
import { supabase } from './lib/supabase'
import StudyHubAI from './components/StudyHubAI'
import DisciplineToolsWorkspace from './components/DisciplineToolsWorkspace'
import EngineeringProblemSolver from './components/EngineeringProblemSolver'
import CELEFormulaLibrary from './components/CELEFormulaLibrary'
import CELEPracticeBank from './components/CELEPracticeBank'
import CELESourceLibrary from './components/CELESourceLibrary'
import EngineeringFieldPracticeBank from './components/EngineeringFieldPracticeBank'
import MathLab from './components/MathLab'
import ComputationCenterBoundary from './components/ComputationCenterBoundary'
import CivilEngineeringWorkspace from './components/CivilEngineeringWorkspace'
import NumericalMethodsSuite from './components/NumericalMethodsSuite'
import { engineeringCurricula, getEngineeringSubjects } from './data/engineeringCurricula'
import { subjectTopicCatalog, detailedLessonCatalog } from './data/detailedLessons'
import { buildComprehensiveLesson } from './data/comprehensiveLessonEngine'
import { getAuthoredCoreLesson } from './data/authoredCoreLessons'
import { getAuthoredEngineeringLesson, getAuthoredEngineeringChapter } from './data/authoredEngineeringChapters'
import { getEngineeringMathematics1Chapter, getEngineeringMathematics1BookPart, engineeringMathematics1Textbook } from './data/engineeringMathematics1Book'
import { getDisciplineFoundationLesson, getDisciplineFoundationBook } from './data/disciplineFoundationBooks'
import { getAdditionalEngineeringLesson, getAdditionalEngineeringBook } from './data/additionalEngineeringTextbooks'
import {
  LayoutDashboard, Calculator, BookOpen, ClipboardList, Building2, Ruler, PencilLine,
  FolderKanban, Settings, Search, Bell, Menu, HardHat, ArrowUpRight,
  Activity, Layers, ChartNoAxesCombined, Cpu, Zap, Factory, FlaskConical, Sigma,
  Cog, CircuitBoard, ArrowLeft, Upload, Download, Trash2, FileText,
  X, Plus, CheckCircle2, Circle, Gauge, Wrench, Pencil, Save, Copy, History, Inbox, CheckCheck, Sun, Moon, Mail, ExternalLink, Link2, ShieldCheck
} from 'lucide-react'

const disciplineFormulaReferences = {
  "Civil Engineering": [
    [
      "Beam flexure",
      "σ = My / I",
      "σ = bending stress (MPa); M = internal moment (N·mm); y = distance from neutral axis (mm); I = second moment of area (mm⁴). Elastic beam theory; verify section behavior and code limits."
    ],
    [
      "Effective stress in soil",
      "σ′ = σ − u",
      "σ′ = effective stress; σ = total stress; u = pore-water pressure (kPa). Applies to saturated soil using consistent stress datum."
    ],
    [
      "Darcy flow",
      "Q = k i A",
      "Q = seepage discharge (m³/s); k = hydraulic conductivity (m/s); i = hydraulic gradient; A = flow area (m²). Laminar seepage through soil; check anisotropy and boundary conditions."
    ],
    [
      "Rational method",
      "Q = C i A",
      "Q = peak runoff (use consistent units); C = runoff coefficient; i = rainfall intensity; A = catchment area. Small catchment approximation; select duration and return period from local criteria."
    ],
    [
      "Open-channel Manning",
      "V = (1/n) Rₕ^(2/3) S^(1/2)",
      "V = mean velocity (m/s); n = Manning roughness; Rₕ = hydraulic radius (m); S = energy slope. Steady uniform flow approximation; validate roughness and flow regime."
    ]
  ],
  "Mechanical Engineering": [
    [
      "Rotational power",
      "P = Tω",
      "P = shaft power (W); T = torque (N·m); ω = angular speed (rad/s). Use transmitted torque and actual angular speed."
    ],
    [
      "First law, closed system",
      "Q − W = ΔU + ΔKE + ΔPE",
      "Q = heat into system; W = work by system; energy terms in J. Define system boundary and sign convention before calculation."
    ],
    [
      "Fourier conduction",
      "q̇ = −kA(dT/dx)",
      "q̇ = heat-transfer rate (W); k = conductivity (W/m·K); A = area (m²). One-dimensional conduction form; account for contact and temperature-dependent properties."
    ],
    [
      "Reynolds number",
      "Re = ρVD/μ",
      "ρ = density (kg/m³); V = mean speed (m/s); D = characteristic diameter (m); μ = dynamic viscosity (Pa·s). Use correct characteristic length and flow regime."
    ],
    [
      "Thin-wall hoop stress",
      "σₕ = pD/(2t)",
      "p = internal gauge pressure; D = diameter; t = wall thickness. Thin-wall approximation; not valid near discontinuities or when wall is not thin."
    ]
  ],
  "Electrical Engineering": [
    [
      "Ohm's law",
      "V = IR",
      "V = voltage (V); I = current (A); R = resistance (Ω). Linear ohmic element at stated operating conditions."
    ],
    [
      "Single-phase real power",
      "P = VI cosφ",
      "P = real power (W); V and I are RMS values; φ = phase angle. Sinusoidal steady state; distinguish real, reactive and apparent power."
    ],
    [
      "Three-phase real power",
      "P = √3 Vₗ Iₗ cosφ",
      "Vₗ = line voltage (V); Iₗ = line current (A); φ = power-factor angle. Balanced three-phase system; specify line quantities."
    ],
    [
      "Inductive reactance",
      "Xₗ = 2πfL",
      "f = frequency (Hz); L = inductance (H); Xₗ = reactance (Ω). Sinusoidal steady-state AC."
    ],
    [
      "Transformer ratio",
      "V₁/V₂ = N₁/N₂",
      "V = winding RMS voltage; N = turns. Ideal transformer approximation; real losses and regulation require equivalent-circuit analysis."
    ]
  ],
  "Electronics Engineering": [
    [
      "Diode equation",
      "I_D = I_S(e^(V_D/(nV_T)) − 1)",
      "I_D = diode current; I_S = saturation current; V_D = junction voltage; n = ideality factor; V_T = thermal voltage. Temperature-sensitive model; use valid device parameters."
    ],
    [
      "LED series resistor",
      "R = (V_S − V_F)/I_F",
      "R = resistance (Ω); V_S = supply (V); V_F = LED forward voltage; I_F = target current (A). Check resistor power and LED maximum ratings."
    ],
    [
      "RC time constant",
      "τ = RC",
      "τ = seconds; R = Ω; C = F. First-order ideal RC response; initial/final conditions determine transient equation."
    ],
    [
      "Non-inverting amplifier",
      "Aᵥ = 1 + R_f/R_g",
      "Aᵥ = closed-loop voltage gain; resistors in Ω. Assumes ideal op-amp feedback and operation within supply/output limits."
    ],
    [
      "Sampling condition",
      "f_s > 2f_max",
      "f_s = sampling frequency; f_max = highest signal frequency. Ideal Nyquist lower bound; practical systems need anti-alias filtering and margin."
    ]
  ],
  "Computer Engineering": [
    [
      "CPU execution time",
      "T_CPU = IC × CPI / f_clk",
      "IC = instruction count; CPI = average cycles/instruction; f_clk = clock frequency (Hz). Compare equivalent workloads and include memory/I/O effects when relevant."
    ],
    [
      "Amdahl's law",
      "S = 1/[(1−p)+p/s]",
      "p = parallelizable fraction; s = speedup of parallel portion; S = total speedup. Fixed-workload model; overhead can reduce actual gain."
    ],
    [
      "Data transfer time",
      "t = B/R",
      "B = data size (bits); R = effective throughput (bit/s). Include protocol overhead, latency and unit conversions."
    ],
    [
      "Two's-complement range",
      "−2^(n−1) to 2^(n−1)−1",
      "n = number of bits. Signed two's-complement representation; arithmetic overflow must be checked."
    ],
    [
      "IPv4 subnet count",
      "Hosts/subnet = 2^h − 2",
      "h = host bits for conventional subnetting. Traditional network/broadcast reservation; /31 and /32 have special uses."
    ]
  ],
  "Chemical Engineering": [
    [
      "Component material balance",
      "Input − Output + Generation − Consumption = Accumulation",
      "All terms use the same component and mass or molar basis per time. Define control volume and steady/unsteady state."
    ],
    [
      "Ideal gas equation",
      "PV = nRT",
      "P = absolute pressure; V = volume; n = amount (mol); R = gas constant; T = absolute temperature (K). Check pressure range and non-ideality."
    ],
    [
      "Molarity",
      "C = n/V",
      "C = mol/L; n = solute amount (mol); V = final solution volume (L). Specify temperature where volume changes matter."
    ],
    [
      "Reactor conversion",
      "X_A = (F_A0 − F_A)/F_A0",
      "F_A0 and F_A = inlet and outlet molar flow of A. Steady flow basis; account for stoichiometry and changing total flow."
    ],
    [
      "Heat duty",
      "Q̇ = ṁ C_p ΔT",
      "ṁ = mass flow (kg/s); C_p = heat capacity (J/kg·K); ΔT = temperature change (K). Sensible heat only; include phase change/reaction separately."
    ]
  ],
  "Industrial Engineering": [
    [
      "Productivity",
      "Productivity = Output/Input",
      "Use a defined output and matching input basis (units, labor-hours, machine-hours or cost). Compare like periods and product mix."
    ],
    [
      "Takt time",
      "Takt = Available production time / Customer demand",
      "Use net available time after planned breaks; demand and time must share the same period."
    ],
    [
      "Economic order quantity",
      "Q* = √(2DS/H)",
      "D = annual demand (units/year); S = ordering cost/order; H = holding cost/unit-year. Basic EOQ assumptions exclude quantity discounts and shortages."
    ],
    [
      "Break-even quantity",
      "Q_BE = Fixed cost/(Price − Variable cost/unit)",
      "All costs and price use same currency and period; contribution margin must be positive."
    ],
    [
      "Process capability",
      "C_p = (USL − LSL)/(6σ)",
      "USL/LSL = specification limits; σ = within-process standard deviation. Assumes stable, approximately normal process; Cpk also considers centering."
    ]
  ],
  "Geodetic Engineering": [
    [
      "Plane-coordinate distance",
      "D = √[(E₂−E₁)² + (N₂−N₁)²]",
      "E,N = easting and northing in the same projected coordinate system; D in same linear unit. Grid distance may require projection/ground corrections."
    ],
    [
      "Azimuth from coordinates",
      "Az = atan2(ΔE, ΔN)",
      "ΔE = E₂−E₁; ΔN = N₂−N₁. Convert to 0–360° and use surveying azimuth convention clockwise from north."
    ],
    [
      "Leveling height of instrument",
      "HI = RL_BM + BS; RL_P = HI − FS",
      "RL = reduced level; BS = backsight; FS = foresight. Use consistent units and apply turning-point/check arithmetic."
    ],
    [
      "Traverse latitude and departure",
      "Lat = L cosθ; Dep = L sinθ",
      "L = horizontal line length; θ = bearing angle from the correct reference axis. Apply quadrant signs consistently."
    ],
    [
      "Ellipsoidal height",
      "h = H + N",
      "h = ellipsoidal height; H = orthometric height; N = geoid undulation. Heights must use compatible vertical datum and geoid model."
    ]
  ],
  "Agricultural and Biosystems Engineering": [
    [
      "Application rate",
      "R = Q/A",
      "R = irrigation/application depth per time; Q = applied volume per time; A = area. Ensure consistent units and account for distribution uniformity."
    ],
    [
      "Pump hydraulic power",
      "P_h = ρgQH",
      "ρ = fluid density; Q = flow (m³/s); H = total head (m). Shaft input power is higher by pump efficiency."
    ],
    [
      "Field capacity",
      "C_th = Wv/10",
      "C_th = theoretical field capacity (ha/h); W = implement width (m); v = speed (km/h). Effective capacity includes field efficiency."
    ],
    [
      "Irrigation water duty",
      "d = V/A",
      "V = water volume; A = irrigated area. State depth/volume units and crop/soil/time basis."
    ],
    [
      "Moisture content, dry basis",
      "MC_db = (m_wet−m_dry)/m_dry × 100%",
      "Masses measured before and after specified drying procedure; report method and sample condition."
    ]
  ],
  "Aerospace Engineering": [
    [
      "Lift",
      "L = ½ρV²SC_L",
      "ρ = air density; V = true airspeed; S = reference wing area; C_L = lift coefficient. Coefficient depends on configuration, angle of attack and flow regime."
    ],
    [
      "Drag",
      "D = ½ρV²SC_D",
      "ρ, V, S as defined for lift; C_D = drag coefficient. Use appropriate polar/configuration and compressibility effects."
    ],
    [
      "Thrust-to-weight ratio",
      "T/W = T/W_g",
      "T = thrust (N); W_g = aircraft weight (N). State flight condition and engine rating."
    ],
    [
      "Mach number",
      "M = V/a",
      "V = local flow speed; a = local speed of sound. Sound speed depends on local thermodynamic state."
    ],
    [
      "Specific impulse",
      "I_sp = F/(ṁg₀)",
      "F = thrust; ṁ = propellant mass flow; g₀ = standard gravity. Use consistent units and state propulsion convention."
    ]
  ],
  "Biomedical Engineering": [
    [
      "Ohmic electrode relation",
      "V = IR",
      "V = potential difference; I = current; R = effective resistance. Biological interfaces are often frequency-dependent and non-ohmic; use only as a simplified model."
    ],
    [
      "Sampling frequency",
      "f_s ≥ 2f_max",
      "f_max = highest signal frequency. Practical biomedical acquisition requires anti-alias filtering and adequate margin."
    ],
    [
      "ADC quantization step",
      "Δ = V_range/2^n",
      "V_range = full-scale input range; n = ADC bits. Ideal uniform quantizer; distinguish resolution from accuracy/noise."
    ],
    [
      "Poiseuille flow",
      "Q = πr⁴ΔP/(8μL)",
      "r = vessel/tube radius; ΔP = pressure drop; μ = dynamic viscosity; L = length. Ideal laminar Newtonian flow in a rigid circular tube; physiology may violate assumptions."
    ],
    [
      "BMI",
      "BMI = m/h²",
      "m = mass (kg); h = height (m). Screening index only; not a direct measure of body composition or diagnosis."
    ]
  ],
  "Environmental Engineering": [
    [
      "Pollutant mass loading",
      "Load = Q C",
      "Q = flow rate; C = concentration. Convert units carefully to obtain mass/time; use representative flow and concentration."
    ],
    [
      "First-order removal",
      "C_t = C₀e^(−kt)",
      "C₀ and C_t = initial and final concentrations; k = rate constant (1/time); t = time. Valid only when first-order kinetics are suitable."
    ],
    [
      "Dilution mixing",
      "C_mix = (Q₁C₁+Q₂C₂)/(Q₁+Q₂)",
      "Flows and concentrations for completely mixed streams; assumes conservative constituent and steady mixing."
    ],
    [
      "Hydraulic retention time",
      "HRT = V/Q",
      "V = effective reactor volume; Q = flow rate. Nominal value; short-circuiting and dead zones alter actual residence-time distribution."
    ],
    [
      "Removal efficiency",
      "η = (C_in−C_out)/C_in × 100%",
      "Influent and effluent concentrations use same basis and representative sampling period."
    ]
  ],
  "Geological Engineering": [
    [
      "Factor of safety, planar sliding",
      "FS = resisting shear / driving shear",
      "Use forces or stresses on the same potential failure plane. Select drained/undrained strength parameters consistent with pore pressure and loading."
    ],
    [
      "Mohr-Coulomb shear strength",
      "τ_f = c′ + σ′ tanφ′",
      "c′ = effective cohesion; σ′ = effective normal stress; φ′ = effective friction angle. Parameters depend on drainage, stress history and test interpretation."
    ],
    [
      "Hydraulic gradient",
      "i = Δh/L",
      "Δh = head loss; L = flow length. Use compatible piezometric head datum and representative flow path."
    ],
    [
      "Rock quality designation",
      "RQD = Σ core pieces ≥100 mm / core run × 100%",
      "Measure sound, qualifying core pieces along run; document drilling and core handling because breakage affects result."
    ],
    [
      "Barton-style discontinuity shear",
      "τ ≈ σ′ₙ tan[JRC log₁₀(JCS/σ′ₙ)+φ_r]",
      "JRC = roughness coefficient; JCS = joint-wall compressive strength; φ_r = residual friction angle. Empirical model; respect parameter ranges and scale effects."
    ]
  ],
  "Marine Engineering": [
    [
      "Propeller/shaft power",
      "P = 2πnT",
      "n = rotational speed (rev/s); T = shaft torque (N·m). Use consistent shaft station and account for transmission losses."
    ],
    [
      "Hydrostatic pressure",
      "p = ρgh",
      "ρ = fluid density; g = gravity; h = depth below free surface. Gauge pressure for a static fluid of approximately constant density."
    ],
    [
      "Displacement mass",
      "m = ρ∇",
      "ρ = water density; ∇ = displaced volume (m³). State water density/salinity and loading condition."
    ],
    [
      "Brake specific fuel consumption",
      "BSFC = ṁ_f/P_b",
      "ṁ_f = fuel mass flow; P_b = brake power. Report units and engine operating point."
    ],
    [
      "Propeller advance ratio",
      "J = V_A/(nD)",
      "V_A = advance speed; n = rev/s; D = propeller diameter. Use consistent test/operating definitions."
    ]
  ],
  "Mining Engineering": [
    [
      "Ore grade",
      "Grade = valuable mineral mass / ore mass × 100%",
      "Use a stated mass basis and assay method; distinguish head grade, concentrate grade and tailings grade."
    ],
    [
      "Metal recovery",
      "Recovery = metal in product / metal in feed × 100%",
      "Use compatible mass/assay data and accounting period; reconcile plant mass balance."
    ],
    [
      "Ventilation quantity",
      "Q = AV",
      "Q = airflow (m³/s); A = airway area (m²); V = average air velocity (m/s). Measure representative velocity profile and operating condition."
    ],
    [
      "Blasting powder factor",
      "PF = explosive mass / rock volume",
      "State whether expressed as kg/m³ or tonnes/kg; design depends on rock mass, explosive and regulatory constraints."
    ],
    [
      "Shaft power",
      "P = ρgQH/η",
      "ρ = fluid density; Q = flow; H = head; η = pump efficiency. Include system curve and duty point."
    ]
  ],
  "Metallurgical Engineering": [
    [
      "Lever rule, two-phase region",
      "W_α = (C_β−C₀)/(C_β−C_α)",
      "C values are phase-diagram compositions on the same basis. Applies to equilibrium two-phase tie-line conditions."
    ],
    [
      "Bragg's law",
      "nλ = 2d sinθ",
      "λ = X-ray wavelength; d = interplanar spacing; θ = Bragg angle. Confirm whether instrument reports 2θ."
    ],
    [
      "Fick's first law",
      "J = −D(dC/dx)",
      "J = diffusion flux; D = diffusivity; C = concentration. Steady one-dimensional diffusion approximation."
    ],
    [
      "Corrosion penetration rate",
      "CR = K W/(ρAt)",
      "W = mass loss; ρ = density; A = exposed area; t = exposure time; K = unit conversion constant. State units and standardized cleaning procedure."
    ],
    [
      "Theoretical density",
      "ρ = (nA)/(N_A V_c)",
      "n = atoms per unit cell; A = atomic mass; N_A = Avogadro constant; V_c = unit-cell volume. Ideal crystal without porosity/defects."
    ]
  ],
  "Sanitary Engineering": [
    [
      "Population projection, geometric",
      "P_n = P₀(1+r)^n",
      "P₀ = base population; r = annual growth rate; n = years. Select method based on local demographic trend and planning guidance."
    ],
    [
      "Average water demand",
      "Q_avg = P q",
      "P = design population; q = per-capita demand. Convert daily volume to required flow units and add appropriate demand components."
    ],
    [
      "Detention time",
      "t = V/Q",
      "V = effective tank volume; Q = flow rate. Nominal hydraulic detention; verify baffling and short-circuiting."
    ],
    [
      "Chlorine dose",
      "Dose = applied chlorine mass / water volume",
      "Distinguish dose from residual; account for chlorine demand, contact time, pH and water quality."
    ],
    [
      "BOD exertion",
      "BOD_t = L₀(1−e^(−kt))",
      "L₀ = ultimate BOD; k = deoxygenation constant; t = time. Temperature and test method affect k."
    ]
  ],
  "Petroleum Engineering": [
    [
      "Hydrostatic well pressure",
      "P = ρgh",
      "ρ = fluid density; g = gravity; h = true vertical depth. Use consistent density profile and pressure datum."
    ],
    [
      "Darcy radial flow, oilfield units",
      "q = 0.00708 k h Δp/[μB(ln(r_e/r_w)+s)]",
      "k = permeability (mD); h = pay thickness (ft); Δp = pressure difference (psi); μ = viscosity (cP); B = formation volume factor; radii in consistent units; s = skin. Verify unit system and flow assumptions."
    ],
    [
      "Porosity",
      "φ = V_p/V_b",
      "V_p = pore volume; V_b = bulk volume. State effective or total porosity and measurement method."
    ],
    [
      "Water saturation",
      "S_w = V_w/V_p",
      "V_w = water volume in pores; V_p = pore volume. Saturations sum to unity only for all included fluid phases."
    ],
    [
      "Productivity index",
      "J = q/(p_r−p_wf)",
      "q = production rate; p_r = reservoir pressure; p_wf = flowing bottom-hole pressure. State test conditions and flow regime."
    ]
  ],
  "Materials Engineering": [
    [
      "Density",
      "ρ = m/V",
      "m = mass; V = bulk or true volume. Specify whether porosity is included and measurement method."
    ],
    [
      "Thermal expansion",
      "ΔL = αL₀ΔT",
      "α = linear expansion coefficient (1/K); L₀ = initial length; ΔT = temperature change. Constant α approximation over stated temperature interval."
    ],
    [
      "Elastic modulus",
      "E = σ/ε",
      "σ = normal stress; ε = axial strain. Linear-elastic region; use engineering or true measures consistently."
    ],
    [
      "Diffusion length scale",
      "x ≈ √(Dt)",
      "D = diffusivity (m²/s); t = time. Order-of-magnitude scale, not a full boundary-value solution."
    ],
    [
      "Rule of mixtures, longitudinal",
      "E_c ≈ V_fE_f + V_mE_m",
      "V and E are volume fractions and moduli of fiber/matrix. Ideal continuous aligned fibers and perfect bonding along loading direction."
    ]
  ],
  "Nuclear Engineering": [
    [
      "Radioactive decay",
      "N = N₀e^(−λt)",
      "N₀ and N = initial/current nuclei or activity; λ = decay constant (1/time); t = time. Single radionuclide exponential decay."
    ],
    [
      "Half-life",
      "t₁/₂ = ln2/λ",
      "λ = decay constant. Use consistent time units."
    ],
    [
      "Activity",
      "A = λN",
      "A = activity (Bq); λ = s⁻¹; N = number of undecayed nuclei."
    ],
    [
      "Mass-energy equivalence",
      "E = mc²",
      "m = mass defect (kg); c = speed of light (m/s). Distinguish mass defect from total system mass."
    ],
    [
      "Attenuation",
      "I = I₀e^(−μx)",
      "μ = linear attenuation coefficient; x = material thickness. Narrow-beam exponential model; buildup/scattering require corrections."
    ]
  ]
};

const disciplineEngineeringConditions = {
  "Civil Engineering": [
    "Load path, support restraint, structural stability and construction sequence",
    "Material strength, age, durability, cracking, creep and shrinkage",
    "Soil stratigraphy, groundwater, drainage, effective stress and settlement",
    "Rainfall intensity, catchment response, flood level, channel roughness and design return period",
    "Applicable Philippine/local codes, geotechnical reports, exposure class and construction tolerances"
  ],
  "Mechanical Engineering": [
    "Operating speed, torque, vibration, alignment and transient loading",
    "Temperature range, thermal expansion, heat rejection and insulation",
    "Lubrication, wear, fatigue, corrosion and maintenance condition",
    "Fluid properties, pressure, cavitation risk and flow regime",
    "Material limits, factor of safety, manufacturing tolerances and applicable machinery codes"
  ],
  "Electrical Engineering": [
    "Nominal voltage, frequency, phase arrangement and grounding system",
    "Continuous, peak, starting and fault current conditions",
    "Power factor, harmonics, voltage drop and conductor temperature",
    "Insulation class, ambient temperature, enclosure/IP rating and installation method",
    "Protection coordination, short-circuit level, earthing and applicable electrical code"
  ],
  "Electronics Engineering": [
    "Supply rails, signal amplitude, frequency and source/load impedance",
    "Component tolerances, temperature drift and device operating region",
    "Noise, grounding, shielding, parasitic capacitance/inductance and bandwidth",
    "Thermal dissipation, junction temperature and heat sinking",
    "ESD handling, isolation, current limits and safe measurement practice"
  ],
  "Computer Engineering": [
    "Clock rate, workload, instruction mix and memory hierarchy",
    "Word length, signedness, overflow, precision and numerical representation",
    "Bandwidth, latency, packet loss, protocol overhead and network topology",
    "Power budget, thermal throttling, cooling and reliability",
    "Hardware/software interface, timing constraints, security and fault tolerance"
  ],
  "Chemical Engineering": [
    "Control-volume boundary, steady or transient operation and stream basis",
    "Temperature, absolute pressure, phase equilibrium and non-ideal behavior",
    "Composition, concentration, reaction stoichiometry and conversion",
    "Heat/mass transfer resistance, mixing, residence time and equipment limits",
    "Corrosion, toxicity, flammability, pressure relief and process safety constraints"
  ],
  "Industrial Engineering": [
    "Demand variability, product mix, takt and service-level requirements",
    "Labor availability, ergonomic limits, fatigue and safe work design",
    "Machine capacity, downtime, bottlenecks, setup and changeover losses",
    "Inventory lead time, uncertainty, storage and supply-chain constraints",
    "Data quality, process stability, specification limits and economic assumptions"
  ],
  "Geodetic Engineering": [
    "Reference ellipsoid, geodetic datum, coordinate reference system and epoch",
    "Projection scale, grid-to-ground distance and meridian convergence",
    "Instrument calibration, centering, collimation, prism constants and setup stability",
    "Atmospheric refraction, temperature/pressure corrections and line-of-sight conditions",
    "Vertical datum, geoid model, tidal datum and uncertainty/closure tolerances"
  ],
  "Agricultural and Biosystems Engineering": [
    "Soil texture, infiltration, field slope, crop water demand and root depth",
    "Rainfall, evapotranspiration, seasonal climate and water availability",
    "Pump duty point, suction lift, friction losses and system efficiency",
    "Machinery speed, implement width, field efficiency and soil trafficability",
    "Food/product moisture, temperature, hygiene and postharvest storage conditions"
  ],
  "Aerospace Engineering": [
    "Altitude, air density, temperature, pressure and atmospheric model",
    "Mach number, Reynolds number, compressibility and boundary-layer state",
    "Angle of attack, configuration, control surface and stability margins",
    "Flight load factor, gust, maneuver and fatigue spectrum",
    "Propulsion operating limits, thermal loads, vibration and certification requirements"
  ],
  "Biomedical Engineering": [
    "Patient/user safety, biocompatibility and intended-use classification",
    "Signal bandwidth, sampling, filtering, noise and electrode/sensor interface",
    "Calibration, accuracy, resolution, drift and measurement uncertainty",
    "Electrical isolation, leakage current, sterilization and infection control",
    "Physiological variability, ethical constraints and applicable medical-device standards"
  ],
  "Environmental Engineering": [
    "Influent flow variability, peak factor and representative sampling",
    "pH, temperature, alkalinity, dissolved oxygen and chemical speciation",
    "Hydraulic residence time, mixing, short-circuiting and treatment loading",
    "Receiving-water criteria, discharge limits and seasonal conditions",
    "Sludge/residual handling, worker exposure and environmental permitting"
  ],
  "Geological Engineering": [
    "Lithology, discontinuities, weathering grade and rock-mass structure",
    "Groundwater level, pore pressure, seepage and seasonal variation",
    "Stress history, drainage condition, excavation sequence and disturbance",
    "Slope geometry, seismic loading, erosion and potential failure mechanism",
    "Scale effects, investigation coverage, uncertainty and monitoring triggers"
  ],
  "Marine Engineering": [
    "Seawater density, salinity, temperature, depth and corrosion exposure",
    "Hull loading, displacement, trim, stability and free-surface effects",
    "Engine load, shaft speed, vibration, lubrication and cooling conditions",
    "Cavitation, propeller immersion, wake and sea-state effects",
    "Fire/flooding safety, class requirements and maintainability at sea"
  ],
  "Mining Engineering": [
    "Orebody geometry, grade variability, dilution and recovery targets",
    "Rock mass rating, stress regime, groundwater and excavation stability",
    "Ventilation quantity, contaminant levels, heat and occupational exposure",
    "Explosive type, blast geometry, vibration limits and exclusion zones",
    "Haulage capacity, equipment availability, mine sequencing and regulatory controls"
  ],
  "Metallurgical Engineering": [
    "Alloy composition, phase constitution and impurity content",
    "Thermal history, heating/cooling rate and atmosphere",
    "Grain size, segregation, porosity and prior deformation",
    "Corrosion environment, oxidation potential and service temperature",
    "Sampling representativeness, test method, calibration and acceptance criteria"
  ],
  "Sanitary Engineering": [
    "Design population, per-capita demand and peak factors",
    "Raw-water quality, turbidity, pH, temperature and seasonal variation",
    "Hydraulic loading, detention time, mixing and short-circuiting",
    "Disinfection demand, residual, contact time and pathogen targets",
    "Sludge handling, worker safety, discharge permits and public-health criteria"
  ],
  "Petroleum Engineering": [
    "Reservoir pressure, temperature, fluid composition and PVT properties",
    "Porosity, permeability, saturation, heterogeneity and anisotropy",
    "Well geometry, true vertical depth, trajectory and completion condition",
    "Multiphase flow, skin, relative permeability and production regime",
    "Well integrity, kick/loss risk, H₂S exposure and pressure-control barriers"
  ],
  "Materials Engineering": [
    "Composition, phase distribution, microstructure and processing history",
    "Temperature, strain rate, loading direction and service environment",
    "Defects, porosity, anisotropy, residual stress and surface condition",
    "Corrosion, oxidation, UV, moisture, fatigue and creep exposure",
    "Specimen preparation, test standard, calibration and uncertainty"
  ]
};

const fields = [
  {
    name: 'Civil Engineering',
    icon: Building2,
    desc: 'Structures, construction, transportation and surveying',
    focus: ['Structural Engineering', 'Geotechnical Engineering', 'Transportation Engineering', 'Hydraulics', 'Construction Management'],
    tools: ['Concrete volume estimator', 'Beam load reference', 'Slope calculator', 'Earthwork estimator'],
    formulas: disciplineFormulaReferences['Civil Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Civil Engineering']
  },
  {
    name: 'Mechanical Engineering',
    icon: Cog,
    desc: 'Machines, mechanics, energy and thermodynamics',
    focus: ['Mechanics of Materials', 'Thermodynamics', 'Fluid Mechanics', 'Machine Design', 'Heat Transfer'],
    tools: ['Torque calculator', 'Mechanical power calculator', 'Kinetic energy calculator', 'Pressure conversion'],
    formulas: disciplineFormulaReferences['Mechanical Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Mechanical Engineering']
  },
  {
    name: 'Electrical Engineering',
    icon: Zap,
    desc: 'Circuits, power systems and electrical machines',
    focus: ['Circuit Theory', 'Power Systems', 'Electrical Machines', 'Control Systems', 'Renewable Energy'],
    tools: ['Ohm’s law calculator', 'Electrical power calculator', 'Series resistance', 'Parallel resistance'],
    formulas: disciplineFormulaReferences['Electrical Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Electrical Engineering']
  },
  {
    name: 'Electronics Engineering',
    icon: CircuitBoard,
    desc: 'Electronic circuits, devices and communication systems',
    focus: ['Analog Electronics', 'Digital Electronics', 'Microprocessors', 'Signals and Systems', 'Communications'],
    tools: ['Ohm’s law calculator', 'LED resistor estimator', 'RC time constant', 'Frequency calculator'],
    formulas: disciplineFormulaReferences['Electronics Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Electronics Engineering']
  },
  {
    name: 'Computer Engineering',
    icon: Cpu,
    desc: 'Computer hardware, software, embedded systems and networks',
    focus: ['Computer Architecture', 'Digital Systems', 'Embedded Systems', 'Networking', 'Programming'],
    tools: ['Number base converter', 'Data transfer time', 'CPU execution time', 'IPv4 subnet planner', 'Logic gate calculator'],
    formulas: disciplineFormulaReferences['Computer Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Computer Engineering']
  },
  {
    name: 'Chemical Engineering',
    icon: FlaskConical,
    desc: 'Chemical processes, reactions and process equipment',
    focus: ['Material Balances', 'Thermodynamics', 'Reaction Engineering', 'Mass Transfer', 'Process Control'],
    tools: ['Molarity calculator', 'Dilution calculator', 'Ideal gas calculator', 'Percent yield calculator', 'Material balance calculator'],
    formulas: disciplineFormulaReferences['Chemical Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Chemical Engineering']
  },
  {
    name: 'Industrial Engineering',
    icon: Factory,
    desc: 'Operations, productivity, quality and systems optimization',
    focus: ['Operations Research', 'Work Study', 'Quality Engineering', 'Production Planning', 'Supply Chain'],
    tools: ['Productivity calculator', 'Process efficiency calculator', 'Takt time calculator', 'Break-even calculator', 'Economic order quantity'],
    formulas: disciplineFormulaReferences['Industrial Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Industrial Engineering']
  },
  { name: 'Geodetic Engineering', icon: Ruler, desc: 'Land measurement, positioning, mapping and geospatial data', focus: ["Geodesy","Surveying","Photogrammetry","Remote Sensing","GIS"], tools: ["Coordinate distance calculator","Traverse calculator","Leveling calculator","Area computation"], formulas: disciplineFormulaReferences['Geodetic Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Geodetic Engineering'] },
  { name: 'Agricultural and Biosystems Engineering', icon: Cog, desc: 'Agricultural machinery, water, structures and biosystems', focus: ["Soil and Water Engineering","Farm Machinery","Irrigation","Postharvest Systems"], tools: ["Irrigation calculator","Pump power calculator","Machinery field capacity"], formulas: disciplineFormulaReferences['Agricultural and Biosystems Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Agricultural and Biosystems Engineering'] },
  { name: 'Aerospace Engineering', icon: Cpu, desc: 'Aircraft, spacecraft, aerodynamics and propulsion', focus: ["Aerodynamics","Flight Mechanics","Propulsion","Aircraft Structures"], tools: ["Lift calculator","Thrust-to-weight calculator","Atmospheric properties"], formulas: disciplineFormulaReferences['Aerospace Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Aerospace Engineering'] },
  { name: 'Biomedical Engineering', icon: Activity, desc: 'Medical devices, biomechanics and engineering in healthcare', focus: ["Biomaterials","Biomechanics","Medical Imaging","Biomedical Instrumentation"], tools: ["Signal calculator","Unit conversion","Sampling calculator"], formulas: disciplineFormulaReferences['Biomedical Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Biomedical Engineering'] },
  { name: 'Environmental Engineering', icon: FlaskConical, desc: 'Water, air, waste and environmental protection systems', focus: ["Water Treatment","Wastewater","Air Pollution Control","Environmental Impact"], tools: ["Flow calculator","Dilution calculator","Mass balance"], formulas: disciplineFormulaReferences['Environmental Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Environmental Engineering'] },
  { name: 'Geological Engineering', icon: Layers, desc: 'Earth materials, rock mechanics and geohazard assessment', focus: ["Engineering Geology","Rock Mechanics","Hydrogeology","Slope Stability"], tools: ["Slope calculator","Coordinate calculator","Unit conversion"], formulas: disciplineFormulaReferences['Geological Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Geological Engineering'] },
  { name: 'Marine Engineering', icon: Cog, desc: 'Ship machinery, marine power and onboard systems', focus: ["Marine Engines","Marine Boilers","Ship Construction","Marine Electrical Systems"], tools: ["Power calculator","Fuel rate calculator","Pressure conversion"], formulas: disciplineFormulaReferences['Marine Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Marine Engineering'] },
  { name: 'Mining Engineering', icon: HardHat, desc: 'Mine design, excavation, ventilation and mineral processing', focus: ["Mine Surveying","Drilling and Blasting","Mine Ventilation","Mineral Processing"], tools: ["Volume calculator","Ventilation calculator","Grade calculator"], formulas: disciplineFormulaReferences['Mining Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Mining Engineering'] },
  { name: 'Metallurgical Engineering', icon: FlaskConical, desc: 'Metal extraction, processing, properties and performance', focus: ["Extractive Metallurgy","Physical Metallurgy","Corrosion","Mineral Processing"], tools: ["Mass balance","Concentration calculator","Heat calculator"], formulas: disciplineFormulaReferences['Metallurgical Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Metallurgical Engineering'] },
  { name: 'Sanitary Engineering', icon: FlaskConical, desc: 'Public health infrastructure, water and wastewater systems', focus: ["Water Supply","Water Treatment","Wastewater Treatment","Solid Waste"], tools: ["Flow calculator","Tank volume calculator","Detention time"], formulas: disciplineFormulaReferences['Sanitary Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Sanitary Engineering'] },
  { name: 'Petroleum Engineering', icon: Gauge, desc: 'Reservoirs, drilling, wells and hydrocarbon production', focus: ["Drilling Engineering","Reservoir Engineering","Well Logging","Production Engineering"], tools: ["Pressure calculator","Flow calculator","Material balance"], formulas: disciplineFormulaReferences['Petroleum Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Petroleum Engineering'] },
  { name: 'Materials Engineering', icon: Layers, desc: 'Material structure, properties, processing and selection', focus: ["Materials Science","Polymers","Ceramics","Composites"], tools: ["Density calculator","Stress calculator","Thermal expansion"], formulas: disciplineFormulaReferences['Materials Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Materials Engineering'] },
  { name: 'Nuclear Engineering', icon: Activity, desc: 'Nuclear systems, radiation, reactor theory and safety', focus: ["Nuclear Physics","Reactor Theory","Radiation Protection","Nuclear Safety"], tools: ["Half-life calculator","Energy calculator","Unit conversion"], formulas: disciplineFormulaReferences['Nuclear Engineering'],
    engineeringConditions: disciplineEngineeringConditions['Nuclear Engineering'] },
]

const modules = [
  { name: 'Calculators', desc: 'Solve and convert engineering measurements', icon: Calculator },
  { name: 'Computation Center', desc: 'Numerical methods, engineering computations and unit conversion', icon: Sigma },
  { name: 'StudyHub', desc: 'Lessons, flashcards, quizzes and formulas', icon: BookOpen },
  { name: 'Math Lab', desc: 'Traditional mathematics and manual step-by-step calculations', icon: PencilLine },
  { name: 'My Materials', desc: 'Upload and organize study files', icon: FileText },
  { name: 'Projects', desc: 'Organize projects, tasks and progress', icon: ClipboardList },
  { name: 'Engineering Analysis', desc: 'Work with technical equations and references', icon: Activity },
  { name: 'Surveying Tools', desc: 'Distance, level and coordinate calculations', icon: Ruler },
  { name: 'Structural Analysis', desc: 'Beam, deformation and column stability calculations', icon: Building2 },
  { name: 'Fluid Mechanics', desc: 'Fluid pressure, flow, Reynolds number and pipe losses', icon: Gauge },
  { name: 'Thermodynamics', desc: 'Ideal gas, heat transfer and thermal efficiency', icon: FlaskConical },
  { name: 'Electrical Engineering Tools', desc: 'DC circuits, resistance networks and three-phase power', icon: Zap },
  { name: 'Electronics Engineering Tools', desc: 'LEDs, RC circuits, capacitors and amplifier gain', icon: CircuitBoard },
  { name: 'Computer Engineering Tools', desc: 'Number systems, computing performance, networking and logic', icon: Cpu },
  { name: 'Chemical Engineering Tools', desc: 'Concentration, gas behavior, reaction yield and material balances', icon: FlaskConical },
  { name: 'Industrial Engineering Tools', desc: 'Productivity, process efficiency, production pace and cost analysis', icon: Factory },
  { name: 'Geodetic Engineering Tools', desc: 'Coordinate geometry, traverse and leveling calculations', icon: Ruler },
  { name: 'Agricultural and Biosystems Engineering Tools', desc: 'Irrigation, pump power and machinery capacity', icon: Cog },
  { name: 'Aerospace Engineering Tools', desc: 'Aerodynamic lift, dynamic pressure and flight performance', icon: Cpu },
  { name: 'Biomedical Engineering Tools', desc: 'Signal sampling, ADC resolution and instrumentation', icon: Activity },
  { name: 'Environmental Engineering Tools', desc: 'Dilution, flow rate and pollutant removal calculations', icon: FlaskConical },
  { name: 'Geological Engineering Tools', desc: 'Slope geometry, density and hydraulic gradient', icon: Layers },
  { name: 'Marine Engineering Tools', desc: 'Shaft power, fuel rate and hydrostatic pressure', icon: Cog },
  { name: 'Mining Engineering Tools', desc: 'Mine ventilation, ore grade and excavation volume', icon: HardHat },
  { name: 'Metallurgical Engineering Tools', desc: 'Thermal energy, concentration and metal recovery', icon: FlaskConical },
  { name: 'Sanitary Engineering Tools', desc: 'Detention time, pipe flow and chemical dose', icon: Gauge },
  { name: 'Petroleum Engineering Tools', desc: 'Well pressure, productivity index and pressure gradient', icon: Gauge },
  { name: 'Materials Engineering Tools', desc: 'Stress, thermal expansion and material density', icon: Layers },
  { name: 'Nuclear Engineering Tools', desc: 'Radioactive decay, decay constant and mass-energy', icon: Activity }
]

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard, group: 'Workspace' },
  { name: 'My Profile', icon: Settings, group: 'Workspace' },
  { name: 'Notifications', icon: Bell, group: 'Workspace' },
  { name: 'Activity History', icon: History, group: 'Workspace' },
  { name: 'Contact Us', icon: Mail, group: 'Workspace' },
  { name: 'Engineering Fields', icon: Layers, group: 'Workspace' },
  { name: 'Calculators', icon: Calculator, group: 'Tools' },
  { name: 'Computation Center', icon: Sigma, group: 'Tools' },
  { name: 'Materials Engineering Labs', icon: FlaskConical, group: 'Tools' },
  { name: 'Civil Engineering Workspace', icon: Building2, group: 'Tools' },
  { name: 'Engineering Problem Solver', icon: ClipboardList, group: 'Tools' },
  { name: 'StudyHub', icon: BookOpen, group: 'Learning' },
  { name: 'Saved Lessons', icon: BookOpen, group: 'Learning' },
  { name: 'Math Lab', icon: PencilLine, group: 'Learning' },
  { name: 'Board Exam Resources', icon: ClipboardList, group: 'Learning' },
  { name: 'Civil Engineering Formula Library', icon: Calculator, group: 'Learning' },
  { name: 'CELE Source Library', icon: BookOpen, group: 'Learning' },
  { name: 'Board-exam Practice Bank', icon: ClipboardList, group: 'Learning' },
  { name: 'My Materials', icon: FileText, group: 'Learning' },
  { name: 'Projects', icon: FolderKanban, group: 'Workspace' },
  { name: 'Engineering Analysis', icon: Activity, group: 'Tools' },
  { name: 'Surveying Tools', icon: Ruler, group: 'Tools' },
  { name: 'Structural Analysis', icon: Building2, group: 'Tools' },
  { name: 'Fluid Mechanics', icon: Gauge, group: 'Tools' },
  { name: 'Thermodynamics', icon: FlaskConical, group: 'Tools' },
  { name: 'Electrical Engineering Tools', icon: Zap, group: 'Tools' },
  { name: 'Electronics Engineering Tools', icon: CircuitBoard, group: 'Tools' },
  { name: 'Computer Engineering Tools', icon: Cpu, group: 'Tools' },
  { name: 'Chemical Engineering Tools', icon: FlaskConical, group: 'Tools' },
  { name: 'Industrial Engineering Tools', icon: Factory, group: 'Tools' },
  { name: 'Geodetic Engineering Tools', icon: Ruler, group: 'Tools' },
  { name: 'Agricultural and Biosystems Engineering Tools', icon: Cog, group: 'Tools' },
  { name: 'Aerospace Engineering Tools', icon: Cpu, group: 'Tools' },
  { name: 'Biomedical Engineering Tools', icon: Activity, group: 'Tools' },
  { name: 'Environmental Engineering Tools', icon: FlaskConical, group: 'Tools' },
  { name: 'Geological Engineering Tools', icon: Layers, group: 'Tools' },
  { name: 'Marine Engineering Tools', icon: Cog, group: 'Tools' },
  { name: 'Mining Engineering Tools', icon: HardHat, group: 'Tools' },
  { name: 'Metallurgical Engineering Tools', icon: FlaskConical, group: 'Tools' },
  { name: 'Sanitary Engineering Tools', icon: Gauge, group: 'Tools' },
  { name: 'Petroleum Engineering Tools', icon: Gauge, group: 'Tools' },
  { name: 'Materials Engineering Tools', icon: Layers, group: 'Tools' },
  { name: 'Nuclear Engineering Tools', icon: Activity, group: 'Tools' }
]

const conversionUnits = {
  Length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, ft: 0.3048, in: 0.0254, mile: 1609.344 },
  Area: { 'm²': 1, 'km²': 1000000, 'cm²': 0.0001, 'ft²': 0.092903, 'in²': 0.00064516, hectare: 10000 },
  Volume: { 'm³': 1, L: 0.001, mL: 0.000001, 'cm³': 0.000001, 'ft³': 0.0283168, gallon: 0.00378541 },
  Mass: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.45359237, tonne: 1000 },
  Time: { s: 1, min: 60, h: 3600, day: 86400 },
  Force: { N: 1, kN: 1000, MN: 1000000, lbf: 4.4482216 },
  Pressure: { Pa: 1, kPa: 1000, MPa: 1000000, bar: 100000, psi: 6894.757 },
  Energy: { J: 1, kJ: 1000, MJ: 1000000, Wh: 3600, kWh: 3600000 },
  Power: { W: 1, kW: 1000, MW: 1000000, hp: 745.7 },
  Temperature: { '°C': 1, '°F': 1, K: 1 }
}

function convertTemperature(value, from, to) {
  let celsius = value
  if (from === '°F') celsius = (value - 32) * 5 / 9
  if (from === 'K') celsius = value - 273.15
  if (to === '°F') return celsius * 9 / 5 + 32
  if (to === 'K') return celsius + 273.15
  return celsius
}

function Panel({ children, className = '' }) {
  return <div className={`rounded-2xl border border-white/10 bg-[#101827] ${className}`}>{children}</div>
}

function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-6">
      {eyebrow && <p className="mb-2 text-xs uppercase tracking-[0.2em] text-cyan-400">{eyebrow}</p>}
      <h1 className="text-2xl font-bold text-white sm:text-3xl">{title}</h1>
      {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">{description}</p>}
    </div>
  )
}

function recordEngineeringEvent(userId, title, message, action, entityType = 'workspace', entityId = null) {
  if (!userId) return Promise.resolve()
  const createdAt = new Date().toISOString()
  // Activity history is secondary: never keep a successful project/material action
  // in a loading state while notification logging is slow or unavailable.
  Promise.all([
    supabase.from('engineering_notifications').insert({
      user_id: userId,
      title,
      message,
      created_at: createdAt
    }),
    supabase.from('engineering_activity_logs').insert({
      user_id: userId,
      action,
      details: message,
      entity_type: entityType,
      entity_id: entityId,
      created_at: createdAt
    })
  ]).then(results => {
    const failed = results.find(result => result.error)
    if (failed) console.error('Unable to record workspace activity:', failed.error)
    else window.dispatchEvent(new Event('engineering-notifications-updated'))
  }).catch(error => {
    console.error('Unable to record workspace activity:', error)
  })
  return Promise.resolve()
}

function NotificationsWorkspace() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function loadNotifications() {
    setLoading(true)
    setError('')
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      if (userError || !user) throw userError || new Error('Please sign in again to view notifications.')
      const { data, error: loadError } = await supabase
        .from('engineering_notifications')
        .select('id, title, message, read_at, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(100)
      if (loadError) throw loadError
      setItems(data || [])
    } catch (loadError) {
      setError(loadError.message || 'Unable to load notifications. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadNotifications() }, [])

  async function markAllRead() {
    const unreadIds = items.filter(item => !item.read_at).map(item => item.id)
    if (!unreadIds.length) return
    setBusy(true)
    setError('')
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      if (authError || !user) throw authError || new Error('Please sign in again.')
      const readAt = new Date().toISOString()
      const { error: updateError } = await supabase
        .from('engineering_notifications')
        .update({ read_at: readAt })
        .in('id', unreadIds)
        .eq('user_id', user.id)
      if (updateError) throw updateError
      setItems(previous => previous.map(item => unreadIds.includes(item.id) ? { ...item, read_at: readAt } : item))
      window.dispatchEvent(new Event('engineering-notifications-updated'))
    } catch (actionError) {
      setError(actionError.message || 'Unable to update notifications.')
    } finally {
      setBusy(false)
    }
  }

  async function deleteNotification(id) {
    setBusy(true)
    setError('')
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      if (authError || !user) throw authError || new Error('Please sign in again.')
      const { error: deleteError } = await supabase
        .from('engineering_notifications')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id)
      if (deleteError) throw deleteError
      setItems(previous => previous.filter(item => item.id !== id))
      window.dispatchEvent(new Event('engineering-notifications-updated'))
    } catch (actionError) {
      setError(actionError.message || 'Unable to delete this notification.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section>
      <PageHeading eyebrow="Your workspace" title="Notifications" description="Updates about projects, tasks, and study materials in your account." />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-400">{items.filter(item => !item.read_at).length} unread notification(s)</p>
        <button onClick={markAllRead} disabled={busy || !items.some(item => !item.read_at)} className="flex items-center gap-2 rounded-xl border border-cyan-400/20 px-4 py-2 text-sm text-cyan-200 disabled:opacity-40"><CheckCheck size={16} /> Mark all as read</button>
      </div>
      {error && <p role="alert" className="mb-4 rounded-xl border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-300">{error}</p>}
      {loading ? <Panel className="p-6 text-sm text-slate-400">Loading notifications...</Panel> : items.length === 0 ? (
        <Panel className="flex flex-col items-center gap-3 p-10 text-center"><Inbox size={34} className="text-cyan-300" /><h3 className="font-semibold text-white">You're all caught up</h3><p className="text-sm text-slate-400">New workspace updates will appear here.</p></Panel>
      ) : (
        <div className="space-y-3">{items.map(item => (
          <Panel key={item.id} className={`flex items-start gap-3 p-4 ${item.read_at ? 'opacity-75' : 'border-cyan-400/20'}`}>
            <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${item.read_at ? 'bg-slate-600' : 'bg-cyan-300'}`} />
            <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold text-white">{item.title}</h3>{!item.read_at && <span className="rounded-full bg-cyan-400/10 px-2 py-0.5 text-[10px] text-cyan-200">NEW</span>}</div><p className="mt-1 text-sm text-slate-400">{item.message}</p><p className="mt-2 text-xs text-slate-600">{new Date(item.created_at).toLocaleString()}</p></div>
            <button onClick={() => deleteNotification(item.id)} disabled={busy} aria-label="Delete notification" className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-red-300 disabled:opacity-40"><Trash2 size={16} /></button>
          </Panel>
        ))}</div>
      )}
    </section>
  )
}

function ActivityHistoryWorkspace() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    let active = true
    async function loadActivity() {
      try {
        const { data: { user }, error: userError } = await supabase.auth.getUser()
        if (userError || !user) throw userError || new Error('Please sign in again to view activity.')
        const { data, error: loadError } = await supabase
          .from('engineering_activity_logs')
          .select('id, action, details, entity_type, created_at')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(200)
        if (loadError) throw loadError
        if (active) setItems(data || [])
      } catch (loadError) {
        if (active) setError(loadError.message || 'Unable to load activity. Check your connection and try again.')
      } finally {
        if (active) setLoading(false)
      }
    }
    loadActivity()
    return () => { active = false }
  }, [])

  const filtered = items.filter(item => `${item.action} ${item.details} ${item.entity_type}`.toLowerCase().includes(search.toLowerCase()))
  return (
    <section>
      <PageHeading eyebrow="Account timeline" title="Activity History" description="Review important actions you've taken across your Engineering Hub workspace." />
      <div className="mb-4"><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search your activity..." className="field-input sm:max-w-md" /></div>
      {error && <p role="alert" className="mb-4 rounded-xl border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-300">{error}</p>}
      {loading ? <Panel className="p-6 text-sm text-slate-400">Loading activity...</Panel> : filtered.length === 0 ? (
        <Panel className="p-8 text-center"><History size={32} className="mx-auto mb-3 text-cyan-300" /><p className="font-semibold text-white">No activity found</p><p className="mt-1 text-sm text-slate-400">Your project and materials actions will appear here.</p></Panel>
      ) : (
        <div className="space-y-3">{filtered.map(item => <Panel key={item.id} className="flex gap-3 p-4"><div className="mt-0.5 rounded-xl bg-cyan-400/10 p-2 text-cyan-300"><Activity size={17} /></div><div className="min-w-0 flex-1"><h3 className="font-semibold text-white">{item.action}</h3><p className="mt-1 text-sm text-slate-400">{item.details}</p><p className="mt-2 text-xs text-slate-600">{new Date(item.created_at).toLocaleString()} · {item.entity_type || 'workspace'}</p></div></Panel>)}</div>
      )}
    </section>
  )
}

function FieldWorkspace({ field, onBack, onOpenModule, initialSavedLesson = null }) {
  const [tab, setTab] = useState(initialSavedLesson ? 'Areas of Study' : 'Overview')
  const [query, setQuery] = useState('')
  const visibleTools = field.tools.filter(tool => tool.toLowerCase().includes(query.toLowerCase()))
  const tabs = ['Overview', 'Areas of Study', 'Tools & Topics', 'Formula Sheet']

  return (
    <section>
      <button onClick={onBack} className="mb-5 flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200">
        <ArrowLeft size={16} /> Back to engineering fields
      </button>

      <Panel className="mb-6 overflow-hidden">
        <div className="bg-gradient-to-r from-cyan-500/10 via-[#17233b] to-violet-500/10 p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Discipline workspace</p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4 text-cyan-300">
              <field.icon size={34} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">{field.name}</h1>
              <p className="mt-2 text-sm text-slate-300">{field.desc}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-white/10 p-4">
          {tabs.map(item => (
            <button key={item} onClick={() => setTab(item)}
              className={`rounded-xl px-4 py-2 text-sm ${tab === item ? 'bg-cyan-400 font-semibold text-slate-950' : 'border border-white/10 text-slate-300 hover:bg-white/5'}`}>
              {item}
            </button>
          ))}
        </div>
      </Panel>

      {tab === 'Overview' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Panel className="p-5">
            <div className="mb-3 flex items-center justify-between gap-3"><h2 className="font-semibold text-white">Areas of study</h2><button onClick={() => setTab('Areas of Study')} className="text-xs font-medium text-cyan-300 hover:text-cyan-200">Explore all →</button></div>
            <div className="grid gap-2 sm:grid-cols-2">
              {field.focus.map(item => <button key={item} onClick={() => setTab('Areas of Study')} className="rounded-xl border border-white/10 bg-[#0b1220] p-3 text-left text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200">{item}</button>)}
            </div>
          </Panel>

          <Panel className="p-5">
            <h2 className="mb-3 font-semibold text-white">Quick access</h2>
            <p className="mb-4 text-sm text-slate-400">Use shared tools alongside your discipline-specific references.</p>
            <div className="grid gap-2 sm:grid-cols-2">
              <button onClick={() => onOpenModule('Calculators')} className="rounded-xl bg-cyan-400/10 p-3 text-left text-sm text-cyan-200 hover:bg-cyan-400/15">Open calculators ↗</button>
              <button onClick={() => onOpenModule('StudyHub')} className="rounded-xl bg-violet-400/10 p-3 text-left text-sm text-violet-200 hover:bg-violet-400/15">Open StudyHub ↗</button>
              <button onClick={() => onOpenModule('My Materials')} className="rounded-xl bg-cyan-400/10 p-3 text-left text-sm text-cyan-200 hover:bg-cyan-400/15">My materials ↗</button>
              <button onClick={() => onOpenModule('Projects')} className="rounded-xl bg-violet-400/10 p-3 text-left text-sm text-violet-200 hover:bg-violet-400/15">Manage projects ↗</button>
            </div>
          </Panel>
        </div>
      )}

      {tab === 'Areas of Study' && <AreasOfStudyWorkspace initialField={field.name} embedded initialSavedLesson={initialSavedLesson} />}

      {tab === 'Tools & Topics' && (
        <Panel className="p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">Discipline tools and topics</h2>
              <p className="mt-1 text-xs text-slate-400">Starter references for specialized tools.</p>
            </div>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tools..."
              className="w-full rounded-xl border border-white/10 bg-[#080d18] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400 sm:w-56" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {visibleTools.map((tool, i) => (
              <div key={tool} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b1220] p-4">
                <div className="rounded-lg bg-cyan-400/10 p-2 text-cyan-300"><Wrench size={18} /></div>
                <div>
                  <p className="text-sm font-medium text-white">{tool}</p>
                  <p className="mt-1 text-xs text-slate-500">Planned specialized tool · {i + 1}</p>
                </div>
              </div>
            ))}
            {visibleTools.length === 0 && <p className="text-sm text-slate-400">No matching tools.</p>}
          </div>
        </Panel>
      )}

      {tab === 'Formula Sheet' && (
        <div className="grid gap-3 sm:grid-cols-2">
          {field.formulas.map(([name, formula, desc]) => (
            <Panel key={name} className="p-5">
              <p className="text-sm text-cyan-300">{name}</p>
              <p className="my-3 break-words text-2xl font-bold text-white">{formula}</p>
              <p className="text-sm text-slate-400">{desc}</p>
            </Panel>
          ))}
        </div>
      )}
      {tab === 'Formula Sheet' && (
        <Panel className="mt-5 p-5">
          <h2 className="text-lg font-semibold text-white">Engineering conditions for {field.name}</h2>
          <p className="mt-1 text-sm text-slate-400">Check these operating, environmental, material and design conditions before selecting or applying an equation.</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">{(field.engineeringConditions || []).map((condition, index) => <li key={index} className="rounded-xl border border-white/10 bg-[#0b1220] p-3 text-sm leading-6 text-slate-300"><span className="mr-2 font-semibold text-cyan-300">{index + 1}.</span>{condition}</li>)}</ul>
        </Panel>
      )}
    </section>
  )
}

function evaluateEquation(sourceExpression, x) {
  if (typeof sourceExpression !== 'string') {
    throw new Error('Equation parser expected text. Enter an equation such as x^2 - 9 = 0.');
  }

  const input = sourceExpression.trim().toLowerCase();

  if (!input) {
    throw new Error('Enter an equation.');
  }

  const tokens = input.match(
    /(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-zA-Z]+|[+\-*/^()]|./g
  );

  if (!tokens) {
    throw new Error('Enter a valid mathematical expression.');
  }

  const t = tokens.map(token => token.trim()).filter(Boolean);
  let pos = 0;

  const functions = {
    sin: value => Math.sin(value * Math.PI / 180),
    cos: value => Math.cos(value * Math.PI / 180),
    tan: value => Math.tan(value * Math.PI / 180),
    sqrt: Math.sqrt,
    log: Math.log10,
    ln: Math.log,
    abs: Math.abs,
    exp: Math.exp
  };

  function expression() {
    let value = term();

    while (t[pos] === '+' || t[pos] === '-') {
      const op = t[pos++];
      const next = term();
      value = op === '+' ? value + next : value - next;
    }

    return value;
  }

  function term() {
    let value = unary();

    while (pos < t.length) {
      const op = t[pos];

      if (op === '*' || op === '/') {
        pos++;
        const next = unary();
        value = op === '*' ? value * next : value / next;
      } else if (
        op === '(' ||
        /^[a-zA-Z]/.test(op || '') ||
        /^\d/.test(op || '.') ||
        op === '.'
      ) {
        value *= unary();
      } else {
        break;
      }
    }

    return value;
  }

  function unary() {
    if (t[pos] === '+') {
      pos++;
      return unary();
    }

    if (t[pos] === '-') {
      pos++;
      return -unary();
    }

    return power();
  }

  function power() {
    let value = primary();

    if (t[pos] === '^') {
      pos++;
      value = value ** unary();
    }

    return value;
  }

  function primary() {
    const token = t[pos++];

    if (!token) {
      throw new Error('Incomplete expression.');
    }

    if (token === '(') {
      const value = expression();

      if (t[pos++] !== ')') {
        throw new Error('Missing closing parenthesis.');
      }

      return value;
    }

    if (/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(token)) {
      return Number(token);
    }

    if (token === 'x') return x;
    if (token === 'pi') return Math.PI;
    if (token === 'e') return Math.E;

    if (Object.prototype.hasOwnProperty.call(functions, token)) {
      if (t[pos++] !== '(') {
        throw new Error(`${token} requires parentheses.`);
      }

      const argument = expression();

      if (t[pos++] !== ')') {
        throw new Error('Missing closing parenthesis.');
      }

      return functions[token](argument);
    }

    throw new Error(`Unsupported name: ${token}. Use x, pi, e, or a supported function such as sin(x), cos(x), sqrt(x), log(x), ln(x), abs(x), or exp(x).`);
  }

  const result = expression();

  if (pos !== t.length || !Number.isFinite(result)) {
    throw new Error('Invalid or undefined expression.');
  }

  return result;
}

function solveNumerically(equation, initialGuess, tolerance, maxIterations) {
  if (typeof equation !== 'string') {
    throw new Error('Enter the equation as text, for example: x^2 - 9 = 0.');
  }

  const parts = equation.trim().split('=');

  if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
    throw new Error('Enter an equation with exactly one equals sign.');
  }

  const f = x =>
    evaluateEquation(parts[0], x) - evaluateEquation(parts[1], x);

  let x = initialGuess;
  let previousX = x + Math.max(Math.abs(x) * 0.001, 0.001);
  let previousF = f(previousX);
  const history = [];

  for (let iteration = 1; iteration <= maxIterations; iteration++) {
    const fx = f(x);

    if (!Number.isFinite(fx)) {
      throw new Error('Undefined value encountered. Try another initial guess.');
    }

    history.push({ iteration, x, fx });

    if (Math.abs(fx) <= tolerance) {
      return { root: x, iterations: iteration - 1, error: Math.abs(fx), history };
    }

    const h = Math.max(Math.abs(x) * 1e-6, 1e-6);
    const derivative = (f(x + h) - f(x - h)) / (2 * h);

    let nextX;

    if (Number.isFinite(derivative) && Math.abs(derivative) > 1e-12) {
      nextX = x - fx / derivative;
    } else {
      const denominator = fx - previousF;

      if (!Number.isFinite(denominator) || Math.abs(denominator) < 1e-12) {
        throw new Error('Solver cannot converge. Try a different initial guess.');
      }

      nextX = x - fx * (x - previousX) / denominator;
    }

    previousX = x;
    previousF = fx;
    x = nextX;

    if (!Number.isFinite(x) || Math.abs(x) > 1e12) {
      throw new Error('Solution diverged. Try a different initial guess.');
    }
  }

  const finalError = Math.abs(f(x));

  if (finalError <= tolerance) {
    return { root: x, iterations: maxIterations, error: finalError, history };
  }

  throw new Error('Maximum iterations reached without convergence.');
}

function CalculatorWorkspace() {
  const [tab, setTab] = useState('Unit Converter')
  const [category, setCategory] = useState('Length')
  const [value, setValue] = useState('1')
  const [from, setFrom] = useState('m')
  const [to, setTo] = useState('km')
  const [sciA, setSciA] = useState('');
  const [sciB, setSciB] = useState('');
  const [sciOperation, setSciOperation] = useState('sin');
  const [solveEquationInput, setSolveEquationInput] = useState('x^2 - 9 = 0');
  const [initialGuess, setInitialGuess] = useState('2');
  const [solveTolerance, setSolveTolerance] = useState('0.000001');
  const [maxIterations, setMaxIterations] = useState('100');
  const [solveResult, setSolveResult] = useState(null);
  const [solveError, setSolveError] = useState('');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [thickness, setThickness] = useState('');
  const [waste, setWaste] = useState('5');
  const [solveFor, setSolveFor] = useState('V');
  const [voltage, setVoltage] = useState('');
  const [current, setCurrent] = useState('');
  const [resistance, setResistance] = useState('');
  const [mass, setMass] = useState('');
  const [acceleration, setAcceleration] = useState('');
  const [force, setForce] = useState('');
  const [radius, setRadius] = useState('');
  const [torque, setTorque] = useState('');
  const [rpm, setRpm] = useState('');
  const [beamSpan, setBeamSpan] = useState('6');
  const [beamPoint, setBeamPoint] = useState('');
  const [beamPosition, setBeamPosition] = useState('3');
  const [beamUdl, setBeamUdl] = useState('');
  const [trussAngle, setTrussAngle] = useState('45');
  const [trussLoad, setTrussLoad] = useState('10');
  const [barDiameter, setBarDiameter] = useState('16');
  const [barLength, setBarLength] = useState('12');
  const [barCount, setBarCount] = useState('10');
  const [steelDensity, setSteelDensity] = useState('7850');
  const [rebarWaste, setRebarWaste] = useState('5');
  const [bbsRows, setBbsRows] = useState([{ id: 1, mark: 'B1', member: 'Beam', shape: 'Straight', diameter: '16', quantity: '10', cutLength: '6.0', notes: '' }]);
  const [nextBbsId, setNextBbsId] = useState(2);
  const [soilLoad, setSoilLoad] = useState('500');
  const [footingLength, setFootingLength] = useState('2');
  const [footingWidth, setFootingWidth] = useState('2');
  const [pipeDiameter, setPipeDiameter] = useState('0.2');
  const [flowVelocity, setFlowVelocity] = useState('2');
  

  const tabs = ['Unit Converter', 'Scientific', 'Construction', 'Electrical', 'Mechanical', 'Beam Analysis', 'Truss Forces', 'Rebar Estimate', 'Soil Bearing', 'Pipe Flow'];
  const units = Object.keys(conversionUnits[category]);
  const number = Number(value);
  const result = category === 'Temperature'
    ? convertTemperature(number, from, to)
    : number * conversionUnits[category][from] / conversionUnits[category][to];
  const validUnitResult = value.trim() !== '' && Number.isFinite(number) && Number.isFinite(result);

  function changeCategory(next) {
    const nextUnits = Object.keys(conversionUnits[next]);
    setCategory(next);
    setFrom(nextUnits[0]);
    setTo(nextUnits[1] || nextUnits[0]);
  }

  const a = Number(sciA);
  const b = Number(sciB);
  let sciResult = NaN;
  if (sciA.trim() !== '') {
    const radians = a * Math.PI / 180;
    if (sciOperation === 'sin') sciResult = Math.sin(radians);
    if (sciOperation === 'cos') sciResult = Math.cos(radians);
    if (sciOperation === 'tan') sciResult = Math.tan(radians);
    if (sciOperation === 'sqrt') sciResult = Math.sqrt(a);
    if (sciOperation === 'log') sciResult = Math.log10(a);
    if (sciOperation === 'ln') sciResult = Math.log(a);
    if (sciOperation === 'square') sciResult = a ** 2;
    if (sciOperation === 'power' && sciB.trim() !== '') sciResult = a ** b;
    if (sciOperation === 'divide' && sciB.trim() !== '') sciResult = b === 0 ? NaN : a / b;
    if (sciOperation === 'multiply' && sciB.trim() !== '') sciResult = a * b;
    if (sciOperation === 'add' && sciB.trim() !== '') sciResult = a + b;
    if (sciOperation === 'subtract' && sciB.trim() !== '') sciResult = a - b;
  }
  const sciNeedsB = ['power', 'divide', 'multiply', 'add', 'subtract'].includes(sciOperation);
  const sciValid = Number.isFinite(sciResult) && (!sciNeedsB || sciB.trim() !== '');

  function handleShiftSolve() {
  setSolveResult(null);
  setSolveError('');

  const equation = typeof solveEquationInput === 'string' ? solveEquationInput.trim() : '';
  const guess = Number(initialGuess);
  const tolerance = Number(solveTolerance);
  const iterations = Number(maxIterations);

  if (
    !equation ||
    !Number.isFinite(guess) ||
    !Number.isFinite(tolerance) ||
    tolerance <= 0 ||
    !Number.isInteger(iterations) ||
    iterations < 1 ||
    iterations > 1000
  ) {
    setSolveError('Check your equation, initial guess, tolerance and iteration limit.');
    return;
  }

  try {
    const result = solveNumerically(
      equation,
      guess,
      tolerance,
      iterations
    );

    setSolveResult(result);
  } catch (error) {
    setSolveError(error.message || 'Unable to solve this equation.');
  }
}


  const concreteVolume = Number(length) * Number(width) * Number(thickness);
  const concreteWithWaste = concreteVolume * (1 + Number(waste) / 100);
  const constructionValid = [length, width, thickness, waste].every(v => v.trim() !== '') && [length, width, thickness, waste].every(v => Number.isFinite(Number(v))) && Number(length) > 0 && Number(width) > 0 && Number(thickness) > 0 && Number(waste) >= 0;

  const v = Number(voltage), i = Number(current), r = Number(resistance);
  let electricalResult = NaN;
  let electricalFormula = '';
  if (solveFor === 'V' && current.trim() && resistance.trim()) { electricalResult = i * r; electricalFormula = 'V = I × R'; }
  if (solveFor === 'I' && voltage.trim() && resistance.trim() && r !== 0) { electricalResult = v / r; electricalFormula = 'I = V ÷ R'; }
  if (solveFor === 'R' && voltage.trim() && current.trim() && i !== 0) { electricalResult = v / i; electricalFormula = 'R = V ÷ I'; }
  const electricalValid = Number.isFinite(electricalResult) && ((solveFor === 'V' && current.trim() && resistance.trim()) || (solveFor === 'I' && voltage.trim() && resistance.trim()) || (solveFor === 'R' && voltage.trim() && current.trim()));

  const forceResult = Number(mass) * Number(acceleration);
  const torqueResult = Number(force) * Number(radius);
  const mechanicalPower = Number(torque) * (2 * Math.PI * Number(rpm) / 60);
  const forceValid = mass.trim() !== '' && acceleration.trim() !== '' && Number.isFinite(forceResult);
  const torqueValid = force.trim() !== '' && radius.trim() !== '' && Number.isFinite(torqueResult);
  const powerValid = torque.trim() !== '' && rpm.trim() !== '' && Number.isFinite(mechanicalPower);
  const fmt = n => Number.isFinite(n) ? Number(n.toFixed(6)).toLocaleString() : '—';
  const inputClass = 'field-input';
  const labelClass = 'mb-2 block text-sm text-slate-400';

  return (
    <section>
      <PageHeading eyebrow="Engineering tools" title="Engineering Calculators" description="Five interactive tools for common engineering calculations. Check units, assumptions and significant figures before applying results to real projects." />

      <div className="mb-5 flex flex-wrap gap-2">
        {tabs.map(item => <button key={item} onClick={() => setTab(item)} className={`rounded-xl px-4 py-2 text-sm ${tab === item ? 'bg-cyan-400 font-semibold text-slate-950' : 'border border-white/10 bg-[#101827] text-slate-300 hover:bg-white/5'}`}>{item}</button>)}
      </div>

      {tab === 'Unit Converter' && (
        <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <Panel className="space-y-5 p-5 sm:p-6">
            <div><label className={labelClass}>Measurement type</label><select value={category} onChange={e => changeCategory(e.target.value)} className={inputClass}>{Object.keys(conversionUnits).map(item => <option key={item}>{item}</option>)}</select></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className={labelClass}>Value</label><input type="number" value={value} onChange={e => setValue(e.target.value)} className={inputClass} /></div>
              <div><label className={labelClass}>Convert from</label><select value={from} onChange={e => setFrom(e.target.value)} className={inputClass}>{units.map(unit => <option key={unit}>{unit}</option>)}</select></div>
            </div>
            <div><label className={labelClass}>Convert to</label><select value={to} onChange={e => setTo(e.target.value)} className={inputClass}>{units.map(unit => <option key={unit}>{unit}</option>)}</select></div>
            <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5"><p className="text-sm text-cyan-300">Converted result</p><p className="mt-2 break-all text-3xl font-bold text-white">{validUnitResult ? fmt(result) : 'Enter a valid number'}</p><p className="mt-1 text-sm text-slate-400">{to}</p></div>
          </Panel>
          <Panel className="p-5"><div className="mb-3 flex items-center gap-2 text-cyan-300"><Gauge size={20} /><h2 className="font-semibold text-white">Converter notes</h2></div><ul className="space-y-3 text-sm leading-6 text-slate-400"><li>• Supports length, area, volume, mass, time, force, pressure, energy and power.</li><li>• Temperature uses dedicated Celsius, Fahrenheit and Kelvin formulas.</li><li>• Results are rounded to six decimal places for display.</li></ul><p className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs text-amber-200">Confirm the unit system before using a converted value in design calculations.</p></Panel>
        </div>
      )}

      {tab === 'Scientific' && (
        <div className="space-y-4">
          <Panel className="space-y-5 p-5 sm:p-6">
          <div className="border-t border-white/10 pt-5">
  <div className="mb-4">
    <div className="flex flex-wrap items-center gap-2">
      <h2 className="text-lg font-bold text-white">SHIFT SOLVE</h2>
      <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2 py-1 text-xs text-cyan-300">
        Numerical Solver
      </span>
    </div>
    <p className="mt-1 text-sm text-slate-400">
      Find a numerical root using Newton-Raphson with Secant fallback. Use x as the unknown and write functions with parentheses, such as sin(x).
    </p>
  </div>

  <div className="space-y-4">
    <div>
      <label className={labelClass}>Equation</label>
      <input
        value={solveEquationInput}
        onChange={e => setSolveEquationInput(e.target.value)}
        placeholder="Example: x^2 - 9 = 0"
        className={inputClass}
      />
    </div>

    <div className="grid gap-3 sm:grid-cols-3">
      <div>
        <label className={labelClass}>Initial guess</label>
        <input
          type="number"
          step="any"
          value={initialGuess}
          onChange={e => setInitialGuess(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Tolerance</label>
        <input
          type="number"
          step="any"
          min="0"
          value={solveTolerance}
          onChange={e => setSolveTolerance(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Max iterations</label>
        <input
          type="number"
          min="1"
          max="1000"
          value={maxIterations}
          onChange={e => setMaxIterations(e.target.value)}
          className={inputClass}
        />
      </div>
    </div>

    <button
      type="button"
      onClick={handleShiftSolve}
      className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
    >
      SHIFT SOLVE →
    </button>

    {solveError && (
      <div className="rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-300">
        {solveError}
      </div>
    )}

    {solveResult && (
      <div className="space-y-4">
        <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5">
          <p className="text-sm text-cyan-300">Numerical root</p>
          <p className="mt-2 break-all text-3xl font-bold text-white">
            x = {fmt(solveResult.root)}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            <span className="text-emerald-400">Converged</span>
            {' · '}Iterations: {solveResult.iterations}
            {' · '}Residual error: {solveResult.error.toExponential(4)}
          </p>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Iteration history</h3>
          <div className="max-h-64 overflow-auto rounded-xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-[#101827] text-slate-400">
                <tr>
                  <th className="p-3">Iteration</th>
                  <th className="p-3">x</th>
                  <th className="p-3">f(x)</th>
                </tr>
              </thead>
              <tbody>
                {solveResult.history.map(item => (
                  <tr key={item.iteration} className="border-t border-white/5">
                    <td className="p-3 text-slate-400">{item.iteration}</td>
                    <td className="p-3 text-white">{fmt(item.x)}</td>
                    <td className="p-3 text-cyan-300">{item.fx.toExponential(4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
          <p className="font-semibold text-white">Verification</p>
          <p className="mt-2">
            Substituting x = {fmt(solveResult.root)} into the equation
            gives a residual of {solveResult.error.toExponential(4)}.
          </p>
        </div>
      </div>
    )}
  </div>
</div>
          </Panel>
          <Panel className="space-y-5 p-5 sm:p-6">

          <div><label className={labelClass}>Operation</label><select value={sciOperation} onChange={e => setSciOperation(e.target.value)} className={inputClass}><optgroup label="Trigonometry (degrees)"><option value="sin">Sine</option><option value="cos">Cosine</option><option value="tan">Tangent</option></optgroup><optgroup label="Scientific functions"><option value="sqrt">Square root</option><option value="square">Square</option><option value="log">Base-10 logarithm</option><option value="ln">Natural logarithm</option></optgroup><optgroup label="Two-number operations"><option value="add">Addition</option><option value="subtract">Subtraction</option><option value="multiply">Multiplication</option><option value="divide">Division</option><option value="power">Power (xʸ)</option></optgroup></select></div>
          <div className="grid gap-4 sm:grid-cols-2"><div><label className={labelClass}>{sciNeedsB ? 'First number (x)' : 'Number / angle in degrees'}</label><input type="number" value={sciA} onChange={e => setSciA(e.target.value)} placeholder="Enter a number" className={inputClass} /></div>{sciNeedsB && <div><label className={labelClass}>Second number (y)</label><input type="number" value={sciB} onChange={e => setSciB(e.target.value)} placeholder="Enter a number" className={inputClass} /> </div>}</div>
          <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5"><p className="text-sm text-cyan-300">Result</p><p className="mt-2 break-all text-3xl font-bold text-white">{sciValid ? fmt(sciResult) : 'Enter valid input'}</p><p className="mt-2 text-xs text-slate-400">Trigonometric inputs are interpreted in degrees. Division by zero and invalid logarithm or square-root inputs are not accepted.</p></div>
          </Panel>
        </div>
      )}

      {tab === 'Construction' && (
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <Panel className="space-y-4 p-5 sm:p-6"><div><h2 className="font-semibold text-white">Concrete volume estimator</h2><p className="mt-1 text-sm text-slate-400">For a simple rectangular slab, footing or beam section.</p></div>
            <div className="grid gap-4 sm:grid-cols-2"><div><label className={labelClass}>Length (m)</label><input type="number" min="0" step="any" value={length} onChange={e => setLength(e.target.value)} placeholder="e.g. 5" className={inputClass} /></div><div><label className={labelClass}>Width (m)</label><input type="number" min="0" step="any" value={width} onChange={e => setWidth(e.target.value)} placeholder="e.g. 4" className={inputClass} /></div><div><label className={labelClass}>Thickness / depth (m)</label><input type="number" min="0" step="any" value={thickness} onChange={e => setThickness(e.target.value)} placeholder="e.g. 0.15" className={inputClass} /></div><div><label className={labelClass}>Wastage allowance (%)</label><input type="number" min="0" step="any" value={waste} onChange={e => setWaste(e.target.value)} className={inputClass} /></div></div>
          </Panel>
          <Panel className="p-5"><p className="text-sm text-cyan-300">Estimated concrete volume</p><p className="mt-2 text-3xl font-bold text-white">{constructionValid ? `${fmt(concreteWithWaste)} m³` : 'Enter valid dimensions'}</p><div className="mt-4 space-y-2 text-sm text-slate-400"><p>Base volume: {constructionValid ? `${fmt(concreteVolume)} m³` : '—'}</p><p>Wastage allowance: {constructionValid ? `${fmt(concreteWithWaste - concreteVolume)} m³` : '—'}</p><p>Formula: length × width × thickness × (1 + wastage %)</p></div><p className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs text-amber-200">This is a geometric volume estimate only. It does not determine structural adequacy, mix design or reinforcement.</p></Panel>
        </div>
      )}

      {tab === 'Electrical' && (
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <Panel className="space-y-4 p-5"><div><h2 className="font-semibold text-white">Ohm’s Law calculator</h2><p className="mt-1 text-sm text-slate-400">Enter two known values and select the value to solve.</p></div><div><label className={labelClass}>Calculate</label><select value={solveFor} onChange={e => setSolveFor(e.target.value)} className={inputClass}><option value="V">Voltage (V)</option><option value="I">Current (I)</option><option value="R">Resistance (R)</option></select></div>
            <div className="grid gap-3 sm:grid-cols-2"><div><label className={labelClass}>Voltage (V)</label><input type="number" value={voltage} onChange={e => setVoltage(e.target.value)} disabled={solveFor === 'V'} placeholder="Volts" className={`${inputClass} disabled:opacity-40`} /></div><div><label className={labelClass}>Current (A)</label><input type="number" value={current} onChange={e => setCurrent(e.target.value)} disabled={solveFor === 'I'} placeholder="Amperes" className={`${inputClass} disabled:opacity-40`} /></div><div><label className={labelClass}>Resistance (Ω)</label><input type="number" value={resistance} onChange={e => setResistance(e.target.value)} disabled={solveFor === 'R'} placeholder="Ohms" className={`${inputClass} disabled:opacity-40`} /></div></div>
          </Panel>
          <Panel className="p-5"><p className="text-sm text-cyan-300">Calculated {solveFor === 'V' ? 'voltage' : solveFor === 'I' ? 'current' : 'resistance'}</p><p className="mt-2 text-3xl font-bold text-white">{electricalValid ? `${fmt(electricalResult)} ${solveFor === 'V' ? 'V' : solveFor === 'I' ? 'A' : 'Ω'}` : 'Enter the two known values'}</p><p className="mt-3 text-sm text-slate-400">{electricalFormula || 'Formula will appear when valid inputs are entered.'}</p><p className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs text-amber-200">Basic DC Ohm’s Law only. AC circuits, component ratings, safety factors and electrical code requirements are not included.</p></Panel>
        </div>
      )}

      {tab === 'Mechanical' && (
        <div className="grid gap-4 xl:grid-cols-3">
          <Panel className="space-y-3 p-5"><h2 className="font-semibold text-white">Force · F = ma</h2><div><label className={labelClass}>Mass (kg)</label><input type="number" value={mass} onChange={e => setMass(e.target.value)} className={inputClass} placeholder="Mass" /></div><div><label className={labelClass}>Acceleration (m/s²)</label><input type="number" value={acceleration} onChange={e => setAcceleration(e.target.value)} className={inputClass} placeholder="Acceleration" /></div><div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">Force</p><p className="mt-1 text-2xl font-bold text-white">{forceValid ? `${fmt(forceResult)} N` : '—'}</p></div></Panel>
          <Panel className="space-y-3 p-5"><h2 className="font-semibold text-white">Torque · τ = Fr</h2><div><label className={labelClass}>Force (N)</label><input type="number" value={force} onChange={e => setForce(e.target.value)} className={inputClass} placeholder="Force" /></div><div><label className={labelClass}>Lever arm (m)</label><input type="number" value={radius} onChange={e => setRadius(e.target.value)} className={inputClass} placeholder="Radius" /></div><div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">Torque (perpendicular force)</p><p className="mt-1 text-2xl font-bold text-white">{torqueValid ? `${fmt(torqueResult)} N·m` : '—'}</p></div></Panel>
          <Panel className="space-y-3 p-5"><h2 className="font-semibold text-white">Rotational power · P = τω</h2><div><label className={labelClass}>Torque (N·m)</label><input type="number" value={torque} onChange={e => setTorque(e.target.value)} className={inputClass} placeholder="Torque" /></div><div><label className={labelClass}>Speed (RPM)</label><input type="number" value={rpm} onChange={e => setRpm(e.target.value)} className={inputClass} placeholder="RPM" /></div><div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">Mechanical power</p><p className="mt-1 text-2xl font-bold text-white">{powerValid ? `${fmt(mechanicalPower)} W` : '—'}</p></div></Panel>
        </div>
      )}
      {tab === 'Beam Analysis' && (() => {
        const L = Number(beamSpan), P = Number(beamPoint), a = Number(beamPosition), w = Number(beamUdl);
        const valid = beamSpan.trim() !== '' && beamPoint.trim() !== '' && beamUdl.trim() !== '' && L > 0 && P >= 0 && w >= 0 && a >= 0 && a <= L && [L,P,a,w].every(Number.isFinite);
        const RB = valid ? (P * a + w * L * (L / 2)) / L : NaN;
        const RA = valid ? P + w * L - RB : NaN;
        const maxMoment = valid ? (P * a * (L-a) / L) + (w * L * L / 8) : NaN;
        return <Panel className="space-y-4 p-5"><div><h2 className="font-semibold text-white">Simply supported beam — one point load + full-span UDL</h2><p className="text-sm text-slate-400">Loads are vertical and downward; supports are ideal pins/rollers. UDL is uniform over the entire span.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">{[["Span L (m)",beamSpan,setBeamSpan],["Point load P (kN)",beamPoint,setBeamPoint],["Point load position a from left (m)",beamPosition,setBeamPosition],["Uniform load w (kN/m)",beamUdl,setBeamUdl]].map(([label,val,set])=><label key={label} className="text-sm text-slate-400">{label}<input type="number" min="0" step="any" value={val} onChange={e=>set(e.target.value)} className="field-input mt-2"/></label>)}</div>
          <div className="grid gap-3 sm:grid-cols-3"><div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-slate-400">Left reaction Rₐ</p><p className="text-2xl font-bold text-cyan-300">{valid?`${fmt(RA)} kN`:'—'}</p></div><div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-slate-400">Right reaction Rᵦ</p><p className="text-2xl font-bold text-cyan-300">{valid?`${fmt(RB)} kN`:'—'}</p></div><div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-slate-400">Midspan reference moment*</p><p className="text-2xl font-bold text-cyan-300">{valid?`${fmt(maxMoment)} kN·m`:'—'}</p></div></div>
          <p className="text-xs text-slate-400">Equilibrium: Rₐ + Rᵦ = P + wL; moments about A: RᵦL = Pa + wL²/2. *The displayed moment combines the point-load maximum expression and UDL maximum expression; it is a conservative sum, not necessarily the exact maximum combined moment for every load position. Use a full shear/moment analysis for design.</p>
        </Panel>
      })()}

      {tab === 'Truss Forces' && (() => {
        const angle = Number(trussAngle)*Math.PI/180, loadN = Number(trussLoad)*1000;
        const valid = trussAngle.trim()!=='' && trussLoad.trim()!=='' && Number.isFinite(angle) && angle>0 && angle<Math.PI/2 && loadN>=0;
        const member = valid ? loadN/(2*Math.sin(angle)) : NaN;
        const horizontal = valid ? member*Math.cos(angle) : NaN;
        return (
          <Panel className="space-y-4 p-5">
            <h2 className="font-semibold text-white">Symmetric two-member triangular truss — apex load</h2>
            <p className="text-sm text-slate-400">Ideal pin-jointed geometry, equal member angles, centered vertical load, and no other loads. Member axial forces are equal.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm text-slate-400">Member angle above horizontal (degrees)<input type="number" min="0.1" max="89.9" value={trussAngle} onChange={e=>setTrussAngle(e.target.value)} className="field-input mt-2"/></label>
              <label className="text-sm text-slate-400">Apex load (kN)<input type="number" min="0" value={trussLoad} onChange={e=>setTrussLoad(e.target.value)} className="field-input mt-2"/></label>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-slate-400">Axial force per member</p><p className="text-2xl font-bold text-cyan-300">{valid ? fmt(member/1000) + " kN" : "—"}</p><p className="text-xs text-slate-500">Compression for a downward apex load</p></div>
              <div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-slate-400">Horizontal support thrust</p><p className="text-2xl font-bold text-cyan-300">{valid ? fmt(horizontal/1000) + " kN" : "—"}</p><p className="text-xs text-slate-500">Equal and opposite horizontal reactions</p></div>
            </div>
            <p className="text-xs text-slate-400">Member force = P / (2 sin θ). Horizontal thrust = member force × cos θ. Confirm support conditions and actual truss geometry before design use.</p>
          </Panel>
        );
      })()}

      {tab === 'Rebar Estimate' && (() => {
        const density = Number(steelDensity);
        const wastePct = Number(rebarWaste);
        const rows = bbsRows.map(row => {
          const d = Number(row.diameter), qty = Number(row.quantity), cut = Number(row.cutLength);
          const valid = row.diameter.trim() !== '' && row.quantity.trim() !== '' && row.cutLength.trim() !== '' &&
            Number.isFinite(d) && Number.isFinite(qty) && Number.isFinite(cut) &&
            d > 0 && qty > 0 && Number.isInteger(qty) && cut > 0 && density > 0;
          const area = valid ? Math.PI * d ** 2 / 4 : NaN;
          const unitMass = valid ? density * Math.PI / 4 * (d / 1000) ** 2 : NaN;
          const totalLength = valid ? qty * cut : NaN;
          return { ...row, valid, area, unitMass, totalLength, mass: valid ? unitMass * totalLength : NaN };
        });
        const validRows = rows.filter(row => row.valid);
        const totalLength = validRows.reduce((sum, row) => sum + row.totalLength, 0);
        const netMass = validRows.reduce((sum, row) => sum + row.mass, 0);
        const validSettings = steelDensity.trim() !== '' && rebarWaste.trim() !== '' &&
          Number.isFinite(density) && density > 0 && Number.isFinite(wastePct) && wastePct >= 0;
        const procurementMass = validSettings ? netMass * (1 + wastePct / 100) : NaN;
        const updateRow = (id, key, value) => setBbsRows(current => current.map(row => row.id === id ? { ...row, [key]: value } : row));
        const addRow = () => {
          setBbsRows(current => [...current, { id: nextBbsId, mark: `B${nextBbsId}`, member: 'Beam', shape: 'Straight', diameter: '16', quantity: '1', cutLength: '6.0', notes: '' }]);
          setNextBbsId(value => value + 1);
        };
        const exportCsv = () => {
          const header = ['Bar Mark','Member','Shape','Diameter (mm)','Area (mm²)','Quantity','Cut Length Each (m)','Total Length (m)','Unit Mass (kg/m)','Total Mass (kg)','Notes'];
          const csvRows = rows.filter(row => row.valid).map(row => [row.mark,row.member,row.shape,row.diameter,row.area.toFixed(3),row.quantity,row.cutLength,row.totalLength.toFixed(3),row.unitMass.toFixed(4),row.mass.toFixed(3),row.notes]);
          const summaryRows = [
            [],
            ['SUMMARY'],
            ['Total scheduled length (m)', totalLength.toFixed(3)],
            ['Net theoretical mass (kg)', netMass.toFixed(3)],
            ['Waste allowance (%)', wastePct],
            ['Estimated procurement mass (kg)', validSettings ? procurementMass.toFixed(3) : 'Invalid settings'],
            ['Standard reference', 'NSCP project requirements / ACI 318M-19 Chapter 25 reference equations'],
            ['Note', 'Cut lengths are user-entered unless calculated from approved shape dimensions. Verify project-specific detailing and code adoption.']
          ];
          const csv = [header].concat(csvRows, summaryRows).map(rowValues => rowValues.map(JSON.stringify).join(',')).join('\r\n');
          const blob = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8;' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url; link.download = 'rebar-bbs.csv'; link.click();
          URL.revokeObjectURL(url);
        };
        const field = 'field-input mt-1';
        return <div id="rebar-bbs-print" className="space-y-4">
          <style>{`@media print { body * { visibility: hidden !important; } #rebar-bbs-print, #rebar-bbs-print * { visibility: visible !important; } #rebar-bbs-print { position: absolute !important; inset: 0 auto auto 0 !important; width: 100% !important; padding: 16px !important; background: #fff !important; color: #111 !important; } #rebar-bbs-print .bbs-row-editor, #rebar-bbs-print .bbs-formula-reference, #rebar-bbs-print .bbs-print-actions { display: none !important; } #rebar-bbs-print h2, #rebar-bbs-print h3, #rebar-bbs-print p, #rebar-bbs-print span, #rebar-bbs-print td, #rebar-bbs-print th { color: #111 !important; } #rebar-bbs-print .rounded-xl, #rebar-bbs-print .rounded-lg { background: #fff !important; border-color: #bbb !important; box-shadow: none !important; } #rebar-bbs-print table { width: 100% !important; min-width: 0 !important; border-collapse: collapse !important; } #rebar-bbs-print th, #rebar-bbs-print td { border: 1px solid #999 !important; padding: 6px !important; } @page { size: landscape; margin: 12mm; } }`}</style>
          <Panel className="space-y-3 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div><h2 className="text-lg font-semibold text-white">Rebar Quantity Calculator & BBS Generator</h2>
              <p className="mt-1 text-sm text-slate-400">Prepare a bar schedule from approved drawing dimensions and cut lengths.</p></div>
              <span className="rounded-lg border border-cyan-400/20 px-2 py-1 text-xs text-cyan-300">Metric · kg · m</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm text-slate-400">Steel density (kg/m³)<input type="number" min="1" step="any" value={steelDensity} onChange={e=>setSteelDensity(e.target.value)} className={field}/></label>
              <label className="text-sm text-slate-400">Procurement waste allowance (%)<input type="number" min="0" step="any" value={rebarWaste} onChange={e=>setRebarWaste(e.target.value)} className={field}/></label>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="rounded-xl bg-white/5 p-3"><p className="text-xs text-slate-400">Total scheduled length</p><p className="text-xl font-semibold text-white">{fmt(totalLength)} m</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="text-xs text-slate-400">Net theoretical mass</p><p className="text-xl font-semibold text-white">{fmt(netMass)} kg</p></div>
              <div className="rounded-xl bg-cyan-400/10 p-3"><p className="text-xs text-cyan-200">Estimated procurement mass</p><p className="text-xl font-semibold text-cyan-300">{validSettings ? fmt(procurementMass) : '—'} kg</p></div>
            </div>
            <div className="bbs-print-actions flex flex-wrap gap-2">
              <button type="button" onClick={addRow} className="rounded-lg bg-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950">+ Add bar row</button>
              <button type="button" onClick={exportCsv} disabled={!validRows.length || !validSettings} className="rounded-lg border border-white/15 px-3 py-2 text-sm text-white disabled:opacity-40">Export BBS CSV</button>
              <button type="button" onClick={()=>window.print()} className="rounded-lg border border-white/15 px-3 py-2 text-sm text-white">Print BBS</button>
            </div>
          </Panel>
          <Panel className="space-y-3 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2"><h3 className="font-semibold text-white">Bar Bending Schedule</h3><span className="text-xs text-slate-500">{bbsRows.length} rows</span></div>
            {rows.map((row, index) => <div key={row.id} className="bbs-row-editor rounded-xl border border-white/10 bg-white/[0.025] p-3">
              <div className="mb-3 flex items-center justify-between"><p className="text-sm font-semibold text-cyan-300">Bar row {index + 1}</p><button type="button" onClick={()=>setBbsRows(current=>current.filter(item=>item.id!==row.id))} disabled={bbsRows.length===1} className="text-xs text-rose-300 disabled:opacity-30">Remove</button></div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                <label className="text-xs text-slate-400">Bar mark<input value={row.mark} onChange={e=>updateRow(row.id,'mark',e.target.value)} className={field}/></label>
                <label className="text-xs text-slate-400">Structural member<input value={row.member} onChange={e=>updateRow(row.id,'member',e.target.value)} placeholder="Beam, column, slab..." className={field}/></label>
                <label className="text-xs text-slate-400">Shape<select value={row.shape} onChange={e=>updateRow(row.id,'shape',e.target.value)} className={field}><option>Straight</option><option>L-bar</option><option>U-bar</option><option>Stirrup / Tie</option><option>Cranked</option><option>Other / Custom</option></select></label>
                <label className="text-xs text-slate-400">Bar diameter (mm)<input type="number" min="1" step="any" value={row.diameter} onChange={e=>updateRow(row.id,'diameter',e.target.value)} className={field}/></label>
                <label className="text-xs text-slate-400">Quantity (pcs)<input type="number" min="1" step="1" value={row.quantity} onChange={e=>updateRow(row.id,'quantity',e.target.value)} className={field}/></label>
                <label className="text-xs text-slate-400">Cut length each (m)<input type="number" min="0" step="any" value={row.cutLength} onChange={e=>updateRow(row.id,'cutLength',e.target.value)} className={field}/></label>
                <label className="text-xs text-slate-400 sm:col-span-2">Notes / dimensions<input value={row.notes} onChange={e=>updateRow(row.id,'notes',e.target.value)} placeholder="Enter approved shape dimensions, hooks, bends, lap details..." className={field}/></label>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                <div className="rounded-lg bg-white/5 p-2"><span className="text-slate-500">Total length</span><p className="mt-1 font-semibold text-white">{row.valid ? fmt(row.totalLength)+' m' : 'Check inputs'}</p></div>
                <div className="rounded-lg bg-white/5 p-2"><span className="text-slate-500">Area</span><p className="mt-1 font-semibold text-white">{row.valid ? fmt(row.area)+' mm²' : '—'}</p></div>
                <div className="rounded-lg bg-white/5 p-2"><span className="text-slate-500">Unit mass</span><p className="mt-1 font-semibold text-white">{row.valid ? fmt(row.unitMass)+' kg/m' : '—'}</p></div>
                <div className="rounded-lg bg-white/5 p-2"><span className="text-slate-500">Row mass</span><p className="mt-1 font-semibold text-white">{row.valid ? fmt(row.mass)+' kg' : '—'}</p></div>
              </div>
            </div>)}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-xs">
                <thead className="text-slate-400"><tr>{['Mark','Member','Shape','Ø mm','Area mm²','Qty','Cut m','Total m','Mass kg'].map(label=><th key={label} className="border-b border-white/10 px-2 py-2">{label}</th>)}</tr></thead>
                <tbody>{rows.map(row=><tr key={row.id} className="text-slate-200"><td className="border-b border-white/5 px-2 py-2">{row.mark}</td><td className="border-b border-white/5 px-2 py-2">{row.member}</td><td className="border-b border-white/5 px-2 py-2">{row.shape}</td><td className="border-b border-white/5 px-2 py-2">{row.diameter}</td><td className="border-b border-white/5 px-2 py-2">{row.valid?fmt(row.area):'—'}</td><td className="border-b border-white/5 px-2 py-2">{row.quantity}</td><td className="border-b border-white/5 px-2 py-2">{row.cutLength}</td><td className="border-b border-white/5 px-2 py-2">{row.valid?fmt(row.totalLength):'—'}</td><td className="border-b border-white/5 px-2 py-2">{row.valid?fmt(row.mass):'—'}</td></tr>)}</tbody>
              </table>
            </div>
          </Panel>
          <Panel className="bbs-formula-reference space-y-3 p-4 sm:p-5">
            <h3 className="font-semibold text-white">Formula reference</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-white/5 p-3"><p className="text-sm font-semibold text-white">Bar cross-sectional area</p><p className="mt-2 text-cyan-300">A = πd² / 4</p><p className="mt-1 text-xs text-slate-400">Use d in mm for area in mm². Convert to m² by dividing by 1,000,000.</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="text-sm font-semibold text-white">Theoretical unit mass</p><p className="mt-2 text-cyan-300">m′ = ρ × (π/4) × (d/1000)²</p><p className="mt-1 text-xs text-slate-400">ρ in kg/m³; d in mm; result in kg/m. Default density: 7,850 kg/m³.</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="text-sm font-semibold text-white">Total scheduled length</p><p className="mt-2 text-cyan-300">L = n × ℓ</p><p className="mt-1 text-xs text-slate-400">n = number of pieces; ℓ = cut length of one piece, in metres.</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="text-sm font-semibold text-white">Net steel mass</p><p className="mt-2 text-cyan-300">W = L × m′</p><p className="mt-1 text-xs text-slate-400">Calculate each diameter separately, then sum all bar marks.</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="text-sm font-semibold text-white">Procurement allowance</p><p className="mt-2 text-cyan-300">Wₚ = W × (1 + r/100)</p><p className="mt-1 text-xs text-slate-400">r = selected waste allowance. Keep this separate from net design quantity.</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="text-sm font-semibold text-white">Bar spacing quantity</p><p className="mt-2 text-cyan-300">N = ⌈(B − 2c)/s⌉ + 1</p><p className="mt-1 text-xs text-slate-400">For bars at both ends of a straight run, B is overall distribution width, c is equal end cover to bar centreline, and s is the maximum permitted spacing. This gives spacing not greater than s; verify edge layout on drawings.</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="text-sm font-semibold text-white">Clear distance between bar centres</p><p className="mt-2 text-cyan-300">sₐ = (B − 2c)/(N − 1)</p><p className="mt-1 text-xs text-slate-400">Use when N bars are equally distributed between two end bar centre-lines. Requires N ≥ 2.</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="text-sm font-semibold text-white">Mass from nominal diameter (approx.)</p><p className="mt-2 text-cyan-300">m′ ≈ d²/162.2 kg/m</p><p className="mt-1 text-xs text-slate-400">d in mm; approximation for steel density near 7,850 kg/m³. The calculator uses the density-based circular-section equation instead.</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="text-sm font-semibold text-white">Total mass by bar mark</p><p className="mt-2 text-cyan-300">Wᵢ = nᵢ × ℓᵢ × m′ᵢ</p><p className="mt-1 text-xs text-slate-400">Sum W = ΣWᵢ across all bar marks. Keep different diameters as separate rows.</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="text-sm font-semibold text-white">Cut length and shape geometry</p><p className="mt-2 text-cyan-300">ℓcut = Σ straight segments + Σ bend allowances − Σ bend deductions</p><p className="mt-1 text-xs text-slate-400">The terms depend on whether dimensions are outside, inside, or centreline dimensions, bend radii, hook rules and the adopted BBS convention. Do not apply one generic deduction to every bar shape.</p></div>
              <div className="rounded-xl bg-white/5 p-3 sm:col-span-2"><p className="text-sm font-semibold text-white">ACI 318M-19 · Straight tension development (25.4.2.4)</p><p className="mt-2 text-cyan-300">ℓd = max [(fy / (1.1 λ √f′c)) × (ψt ψe ψs ψg / ((cb + Ktr)/db))] db, 300 mm]</p><p className="mt-1 text-xs text-slate-400">fy and f′c in MPa; db, cb, Ktr and ℓd in mm. Limit (cb + Ktr)/db to 2.5. Ktr = 40Atr/(s n). Use applicable ACI modification factors and minimum requirements; this is not a substitute for the full code checks.</p></div>
              <div className="rounded-xl bg-white/5 p-3 sm:col-span-2"><p className="text-sm font-semibold text-white">ACI 318M-19 · Standard hooked-bar tension development (25.4.3.1)</p><p className="mt-2 text-cyan-300">ℓdh = max [(fy ψe ψr ψo ψc / (23 λ √f′c)) db^1.5, 8db, 150 mm]</p><p className="mt-1 text-xs text-slate-400">Metric form. Factors depend on epoxy coating, confinement, bar location/cover and concrete strength. Hooked-bar development is not the same as hook tail extension or BBS cut length.</p></div>
              <div className="rounded-xl bg-white/5 p-3 sm:col-span-2"><p className="text-sm font-semibold text-white">ACI 318M-19 · Tension lap splice classes (25.5.2)</p><p className="mt-2 text-cyan-300">Class A: ℓst = 1.0ℓd · Class B: ℓst = 1.3ℓd</p><p className="mt-1 text-xs text-slate-400">Class A applies only when all code conditions are satisfied (including provided steel at least twice required and no more than half the bars spliced within the required lap length); otherwise Class B. Apply the code minimum and all member/seismic provisions.</p></div>
            </div>
            <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-relaxed text-amber-100">
              <strong>Code and calculation boundary:</strong> NSCP governs the project where adopted by the authority having jurisdiction; ACI 318M-19 Chapter 25 is shown here as the selected reference basis for reinforcement detailing formulas, not a claim that every NSCP edition adopts it unchanged. Confirm the governing NSCP edition, amendments, project specifications and engineer direction. The calculator currently totals entered cut lengths; shape names do not automatically generate bend deductions, hook extensions or code-compliant cut lengths. Development and lap formulas shown are reference equations and require all applicable factors, limits, seismic provisions and detailing checks. Use approved structural drawings and engineer-reviewed BBS data.
            </div>
          </Panel>
        </div>;
      })()}

      {tab === 'Soil Bearing' && (() => {
        const load=Number(soilLoad), bl=Number(footingLength), bw=Number(footingWidth);
        const valid=[soilLoad,footingLength,footingWidth].every(x=>x.trim()!=='')&&load>=0&&bl>0&&bw>0&&[load,bl,bw].every(Number.isFinite);
        const area=valid?bl*bw:NaN, pressure=valid?load/area:NaN;
        return <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">Average footing contact pressure</h2><p className="text-sm text-slate-400">Calculates average gross pressure from a vertical service load divided by a rectangular footing area. Assumes concentric loading and full contact.</p><div className="grid gap-3 sm:grid-cols-3"><label className="text-sm text-slate-400">Vertical load (kN)<input type="number" min="0" step="any" value={soilLoad} onChange={e=>setSoilLoad(e.target.value)} className="field-input mt-2"/></label><label className="text-sm text-slate-400">Footing length (m)<input type="number" min="0" step="any" value={footingLength} onChange={e=>setFootingLength(e.target.value)} className="field-input mt-2"/></label><label className="text-sm text-slate-400">Footing width (m)<input type="number" min="0" step="any" value={footingWidth} onChange={e=>setFootingWidth(e.target.value)} className="field-input mt-2"/></label></div><div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-slate-400">Average contact pressure</p><p className="text-3xl font-bold text-cyan-300">{valid?`${fmt(pressure)} kPa`:'—'}</p><p className="text-sm text-slate-400">Area: {valid?`${fmt(area)} m²`:'—'} · q = P/A</p></div><p className="text-xs text-amber-200">This is not a bearing-capacity check. It does not account for eccentricity, groundwater, settlement, shear failure, load combinations, or code requirements. Obtain geotechnical parameters before design.</p></Panel>
      })()}

      {tab === 'Pipe Flow' && (() => {
        const d=Number(pipeDiameter), vel=Number(flowVelocity);
        const valid=pipeDiameter.trim()!==''&&flowVelocity.trim()!==''&&d>0&&vel>=0&&Number.isFinite(d*vel);
        const area=valid?Math.PI*d*d/4:NaN, q=valid?area*vel:NaN;
        return <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">Pipe flow rate from mean velocity</h2><p className="text-sm text-slate-400">For steady incompressible flow in a full circular pipe, Q = AV.</p><div className="grid gap-3 sm:grid-cols-2"><label className="text-sm text-slate-400">Internal diameter (m)<input type="number" min="0" step="any" value={pipeDiameter} onChange={e=>setPipeDiameter(e.target.value)} className="field-input mt-2"/></label><label className="text-sm text-slate-400">Mean velocity (m/s)<input type="number" min="0" step="any" value={flowVelocity} onChange={e=>setFlowVelocity(e.target.value)} className="field-input mt-2"/></label></div><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-slate-400">Flow rate</p><p className="text-2xl font-bold text-cyan-300">{valid?`${fmt(q)} m³/s`:'—'}</p><p className="text-sm text-slate-400">{valid?`${fmt(q*1000)} L/s`:'—'}</p></div><div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-slate-400">Cross-sectional area</p><p className="text-2xl font-bold text-cyan-300">{valid?`${fmt(area)} m²`:'—'}</p></div></div><p className="text-xs text-slate-400">This calculates discharge only. It does not estimate friction losses, pump head, cavitation, or system capacity.</p></Panel>
      })()}

        <p className="mt-5 text-xs leading-5 text-slate-500">
        Educational tools for preliminary calculations only. Verify formulas, assumptions, units and results with applicable standards and a qualified engineer before real-world use.
      </p>
    </section>
  );
}

const studyCards = [
  { category: 'Civil', question: 'What is the SI unit of force?', answer: 'Newton (N)' },
  { category: 'Mechanical', question: 'What is the SI unit of power?', answer: 'Watt (W)' },
  { category: 'Electrical', question: 'What is the SI unit of electric current?', answer: 'Ampere (A)' },
  { category: 'Electronics', question: 'What does LED stand for?', answer: 'Light Emitting Diode' },
  { category: 'Computer', question: 'What is the base of the binary number system?', answer: 'Base 2' },
  { category: 'Chemical', question: 'What is the chemical formula of water?', answer: 'H₂O' },
  { category: 'Industrial', question: 'What does KPI stand for?', answer: 'Key Performance Indicator' }
]

const quizQuestions = [
  { question: 'What is the SI unit of length?', options: ['Kilogram', 'Meter', 'Newton', 'Second'], answer: 'Meter', explanation: 'The meter (m) is the SI base unit of length.' },
  { question: 'Which instrument measures electric current?', options: ['Voltmeter', 'Thermometer', 'Ammeter', 'Barometer'], answer: 'Ammeter', explanation: 'An ammeter measures electric current and is connected in series in a basic circuit.' },
  { question: 'What is the SI unit of pressure?', options: ['Pascal', 'Joule', 'Watt', 'Ampere'], answer: 'Pascal', explanation: 'One pascal (Pa) equals one newton per square meter.' },
  { question: 'Which law states that force equals mass times acceleration?', options: ['Ohm’s Law', 'Newton’s Second Law', 'Hooke’s Law', 'Faraday’s Law'], answer: 'Newton’s Second Law', explanation: 'Newton’s Second Law is commonly written as F = ma.' },
  { question: 'What is the SI unit of energy?', options: ['Watt', 'Joule', 'Newton', 'Volt'], answer: 'Joule', explanation: 'The joule (J) is the SI derived unit of energy and work.' }
]

const formulaLibrary = [
  ['Newton’s Second Law', 'F = ma', 'Force = mass × acceleration', 'General'],
  ['Ohm’s Law', 'V = IR', 'Voltage = current × resistance', 'Electrical'],
  ['Electrical Power', 'P = VI', 'Power = voltage × current', 'Electrical'],
  ['Power', 'P = W / t', 'Power = work ÷ time', 'General'],
  ['Density', 'ρ = m / V', 'Density = mass ÷ volume', 'General'],
  ['Kinetic Energy', 'KE = ½mv²', 'One-half × mass × velocity squared', 'Mechanical'],
  ['Pressure', 'P = F / A', 'Pressure = force ÷ area', 'General'],
  ['Stress', 'σ = F / A', 'Normal stress = force ÷ cross-sectional area', 'Civil'],
  ['Strain', 'ε = ΔL / L', 'Change in length ÷ original length', 'Civil'],
  ['Concrete Volume', 'V = L × W × H', 'Rectangular volume = length × width × height', 'Civil'],
  ['Torque', 'τ = rF sin θ', 'Moment of a force about an axis', 'Mechanical'],
  ['Mechanical Power', 'P = τω', 'Torque × angular velocity', 'Mechanical'],
  ['Molarity', 'M = n / V', 'Moles of solute ÷ solution volume in liters', 'Chemical'],
  ['Ohm’s Law – Resistance', 'R = V / I', 'Resistance = voltage ÷ current', 'Electronics']
]

const studyLessons = [
  { id: 'units', category: 'General', title: 'SI Units and Measurement', level: 'Beginner', duration: '8 min', summary: 'Understand base units, derived units and dimensional consistency.', points: ['The SI system provides a standard measurement language for engineering.', 'Base units include meter (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol) and candela (cd).', 'Derived units are built from base units. For example, force is measured in newtons: kg·m/s².', 'Always convert values to consistent units before substituting them into a formula.'] },
  { id: 'forces', category: 'Civil', title: 'Forces and Equilibrium', level: 'Beginner', duration: '10 min', summary: 'Learn how forces act and how equilibrium is described.', points: ['A force has magnitude, direction and a point or line of application.', 'A body is in translational equilibrium when the vector sum of forces is zero: ΣF = 0.', 'For rotational equilibrium, the sum of moments about a point is zero: ΣM = 0.', 'Draw a free-body diagram before solving a statics problem.'] },
  { id: 'circuits', category: 'Electrical', title: 'Introduction to DC Circuits', level: 'Beginner', duration: '9 min', summary: 'Review voltage, current, resistance and their relationship.', points: ['Voltage is electrical potential difference, measured in volts (V).', 'Current is the rate of flow of electric charge, measured in amperes (A).', 'Resistance opposes current flow and is measured in ohms (Ω).', 'For a basic ohmic resistor, Ohm’s Law is V = IR.'] },
  { id: 'motion', category: 'Mechanical', title: 'Linear Motion Basics', level: 'Beginner', duration: '8 min', summary: 'Connect displacement, velocity and acceleration.', points: ['Displacement describes change in position and includes direction.', 'Average velocity is displacement divided by elapsed time.', 'Acceleration is the rate of change of velocity.', 'For constant acceleration, use equations of motion only when their assumptions apply.'] },
  { id: 'matter', category: 'Chemical', title: 'Matter, Mass and Density', level: 'Beginner', duration: '7 min', summary: 'Review mass, volume and density in engineering materials.', points: ['Mass measures the amount of matter and is measured in kilograms (kg).', 'Volume describes the space occupied by a material.', 'Density is mass per unit volume: ρ = m/V.', 'Use compatible units, such as kg and m³, to obtain density in kg/m³.'] },
  { id: 'binary', category: 'Computer', title: 'Binary Number System', level: 'Beginner', duration: '7 min', summary: 'Understand how digital systems represent information using bits.', points: ['Binary is a base-2 number system using only 0 and 1.', 'Each binary digit is called a bit.', 'Place values from right to left are powers of two: 1, 2, 4, 8 and so on.', 'Digital hardware uses binary states to represent and process information.'] },
  { id: 'quality', category: 'Industrial', title: 'Quality Control Fundamentals', level: 'Beginner', duration: '8 min', summary: 'Explore process consistency and basic quality concepts.', points: ['Quality control checks whether outputs meet defined requirements.', 'A process should be measured using relevant and reliable data.', 'Variation can come from common causes or identifiable special causes.', 'Documenting results helps teams monitor performance and improve processes.'] }
]

function StudyHubWorkspace() {
  const [tab, setTab] = useState('Lessons')
  const [category, setCategory] = useState('All')
  const [cardIndex, setCardIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [cardOrder, setCardOrder] = useState(studyCards)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [formulaSearch, setFormulaSearch] = useState('')
  const [formulaCategory, setFormulaCategory] = useState('All')
  const [favorites, setFavorites] = useState([])
  const [completedLessons, setCompletedLessons] = useState([])
  const [activeLesson, setActiveLesson] = useState(null)
  const [sourceFiles, setSourceFiles] = useState([])
  const [sourceLoading, setSourceLoading] = useState(false)
  const [sourceError, setSourceError] = useState('')
  const [selectedSources, setSelectedSources] = useState([])

  useEffect(() => {
    if (tab !== 'My Files') return
    let active = true
    async function loadSourceFiles() {
      setSourceLoading(true)
      setSourceError('')
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      if (authError || !user) { if (active) { setSourceError(authError?.message || 'Please sign in to access your files.'); setSourceLoading(false) } return }
      const { data, error } = await supabase.from('study_materials').select('id, file_name, storage_path, category, size_bytes, mime_type, created_at').eq('user_id', user.id).order('created_at', { ascending: false })
      if (active) { setSourceFiles(data || []); setSourceError(error?.message || ''); setSourceLoading(false) }
    }
    loadSourceFiles().catch(loadError => { if (active) { setSourceError(loadError.message || 'Unable to load your study files.'); setSourceLoading(false) } })
    return () => { active = false }
  }, [tab])

  async function openStudySource(file) {
    setSourceError('')
    try {
      const { data, error } = await supabase.storage.from('study-materials').createSignedUrl(file.storage_path, 60)
      if (error) throw error
      const opened = window.open(data.signedUrl, '_blank', 'noopener,noreferrer')
      if (!opened) setSourceError('Your browser blocked the file window. Allow pop-ups and try again.')
    } catch (openError) {
      setSourceError(openError.message || 'Unable to open this study file.')
    }
  }

  useEffect(() => {
    try {
      setFavorites(JSON.parse(localStorage.getItem('engineeringHubStudyFavorites') || '[]'))
      setCompletedLessons(JSON.parse(localStorage.getItem('engineeringHubCompletedLessons') || '[]'))
    } catch {
      setFavorites([])
      setCompletedLessons([])
    }
  }, [])

  const categories = ['All', ...new Set(studyCards.map(card => card.category))]
  const filteredCards = category === 'All' ? cardOrder : cardOrder.filter(card => card.category === category)
  const currentCard = filteredCards[cardIndex] || filteredCards[0]
  const score = quizQuestions.filter((q, i) => answers[i] === q.answer).length
  const filteredFormulas = formulaLibrary.filter(([name, formula, desc, group]) =>
    (formulaCategory === 'All' || group === formulaCategory) && `${name} ${formula} ${desc} ${group}`.toLowerCase().includes(formulaSearch.toLowerCase())
  )
  const filteredLessons = studyLessons.filter(lesson => category === 'All' || lesson.category === category || (category === 'Civil' && lesson.category === 'General'))
  const lessonProgress = Math.round((completedLessons.length / studyLessons.length) * 100)

  function toggleFavorite(name) {
    setFavorites(previous => {
      const next = previous.includes(name) ? previous.filter(item => item !== name) : [...previous, name]
      localStorage.setItem('engineeringHubStudyFavorites', JSON.stringify(next))
      return next
    })
  }

  function markLessonComplete(id) {
    setCompletedLessons(previous => {
      const next = previous.includes(id) ? previous : [...previous, id]
      localStorage.setItem('engineeringHubCompletedLessons', JSON.stringify(next))
      return next
    })
  }

  function shuffleCards() {
    const shuffled = [...studyCards]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    setCardOrder(shuffled)
    setCardIndex(0)
    setFlipped(false)
  }

  return (
    <section>
      <PageHeading eyebrow="Learn · practice · improve" title="Engineering StudyHub" description="Study bite-sized lessons, practice with quizzes and flashcards, and keep important formulas close." />

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <Panel className="p-4"><p className="text-xs text-slate-400">Lessons completed</p><p className="mt-1 text-2xl font-bold text-white">{completedLessons.length}/{studyLessons.length}</p></Panel>
        <Panel className="p-4"><p className="text-xs text-slate-400">Learning progress</p><p className="mt-1 text-2xl font-bold text-cyan-300">{lessonProgress}%</p><div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-cyan-400" style={{ width: `${lessonProgress}%` }} /></div></Panel>
        <Panel className="p-4"><p className="text-xs text-slate-400">Saved formulas</p><p className="mt-1 text-2xl font-bold text-white">{favorites.length}</p></Panel>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {['Lessons', 'Flashcards', 'Quiz', 'Formula Library', 'My Files'].map(item => (
          <button key={item} onClick={() => { setTab(item); setActiveLesson(null) }} className={`rounded-xl px-4 py-2 text-sm ${tab === item ? 'bg-cyan-400 font-semibold text-slate-950' : 'border border-white/10 bg-[#101827] text-slate-300'}`}>{item}</button>
        ))}
      </div>

      {tab === 'Lessons' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold text-white">Engineering mini-lessons</h2><p className="text-sm text-slate-400">Short beginner-friendly topics across engineering fields.</p></div><select value={category} onChange={e => { setCategory(e.target.value); setActiveLesson(null) }} className="field-input max-w-xs"><option value="All">All disciplines</option>{fields.map(field => <option key={field.name} value={field.name.split(' ')[0]}>{field.name}</option>)}</select></div>
          {activeLesson ? (
            <Panel className="space-y-5 p-5">
              <button onClick={() => setActiveLesson(null)} className="text-sm text-cyan-300">← Back to lessons</button>
              <div><p className="text-xs uppercase tracking-widest text-cyan-300">{activeLesson.category} · {activeLesson.level} · {activeLesson.duration}</p><h2 className="mt-2 text-2xl font-bold text-white">{activeLesson.title}</h2><p className="mt-2 text-sm text-slate-400">{activeLesson.summary}</p></div>
              <ol className="space-y-3">{activeLesson.points.map((point, index) => <li key={index} className="flex gap-3 rounded-xl border border-white/10 bg-[#0b1220] p-4"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-xs font-bold text-cyan-300">{index + 1}</span><p className="text-sm leading-6 text-slate-300">{point}</p></li>)}</ol>
              <button onClick={() => markLessonComplete(activeLesson.id)} disabled={completedLessons.includes(activeLesson.id)} className="w-full rounded-xl bg-cyan-400 p-3 font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-50">{completedLessons.includes(activeLesson.id) ? 'Lesson completed ✓' : 'Mark lesson as completed'}</button>
            </Panel>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">{filteredLessons.map(lesson => <Panel key={lesson.id} className="flex flex-col gap-3 p-5"><div className="flex items-center justify-between gap-2"><span className="rounded-full bg-violet-400/10 px-3 py-1 text-xs text-violet-200">{lesson.category}</span><span className="text-xs text-slate-500">{lesson.duration}</span></div><div><h3 className="font-semibold text-white">{lesson.title}</h3><p className="mt-2 text-sm text-slate-400">{lesson.summary}</p></div><div className="mt-auto flex items-center justify-between"><span className="text-xs text-slate-500">{completedLessons.includes(lesson.id) ? 'Completed ✓' : lesson.level}</span><button onClick={() => setActiveLesson(lesson)} className="rounded-lg bg-cyan-400/10 px-3 py-2 text-sm text-cyan-300">{completedLessons.includes(lesson.id) ? 'Review' : 'Start lesson'} →</button></div></Panel>)}</div>
          )}
        </div>
      )}

      {tab === 'Flashcards' && (
        <Panel className="space-y-5 p-5">
          <div className="flex flex-wrap gap-2"><select value={category} onChange={e => { setCategory(e.target.value); setCardIndex(0); setFlipped(false) }} className="field-input flex-1"><option value="All">All disciplines</option>{categories.filter(item => item !== 'All').map(item => <option key={item}>{item}</option>)}</select><button onClick={shuffleCards} className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300">Shuffle cards</button></div>
          {currentCard ? <><button onClick={() => setFlipped(!flipped)} className="flex min-h-64 w-full flex-col items-center justify-center rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#102638] to-[#211c3d] p-8 text-center"><p className="mb-6 text-xs uppercase tracking-widest text-cyan-300">{flipped ? 'Answer' : `${currentCard.category} Engineering`}</p><h2 className="text-2xl font-bold text-white">{flipped ? currentCard.answer : currentCard.question}</h2><p className="mt-8 text-sm text-slate-400">Click to flip card</p></button><div className="flex flex-wrap items-center justify-between gap-3"><span className="text-sm text-slate-400">Card {cardIndex + 1} of {filteredCards.length}</span><div className="flex gap-2"><button onClick={() => toggleFavorite(currentCard.question)} className="rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-300">{favorites.includes(currentCard.question) ? '★ Saved' : '☆ Save card'}</button><button onClick={() => { setCardIndex((cardIndex + 1) % filteredCards.length); setFlipped(false) }} className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950">Next card →</button></div></div></> : <p className="py-10 text-center text-slate-400">No flashcards in this category.</p>}
        </Panel>
      )}

      {tab === 'Quiz' && (
        <Panel className="space-y-6 p-5">
          <div className="flex justify-between gap-3"><div><h2 className="font-semibold text-white">Engineering Knowledge Quiz</h2><p className="mt-1 text-xs text-slate-400">Choose one answer for each question.</p></div><span className="text-sm text-cyan-300">{Object.keys(answers).length}/5 answered</span></div>
          {quizQuestions.map((question, index) => (
            <div key={index} className="space-y-3 border-b border-white/10 pb-5"><p className="font-medium text-white">{index + 1}. {question.question}</p><div className="grid gap-2 sm:grid-cols-2">{question.options.map(option => { const selected = answers[index] === option; const correct = submitted && option === question.answer; const wrong = submitted && selected && !correct; return <button key={option} disabled={submitted} onClick={() => setAnswers({ ...answers, [index]: option })} className={`rounded-xl border p-3 text-left text-sm ${correct ? 'border-green-400 bg-green-400/10 text-green-300' : wrong ? 'border-red-400 bg-red-400/10 text-red-300' : selected ? 'border-cyan-400 bg-cyan-400/10 text-cyan-300' : 'border-white/10 bg-[#0b1220] text-slate-300'}`}>{option}</button> })}</div>{submitted && <p className="rounded-lg bg-white/5 p-3 text-xs leading-5 text-slate-300">{question.explanation}</p>}</div>
          ))}
          {!submitted ? <button disabled={Object.keys(answers).length !== 5} onClick={() => setSubmitted(true)} className="w-full rounded-xl bg-cyan-400 p-3 font-semibold text-slate-950 disabled:opacity-40">Submit answers</button> : <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5"><h3 className="text-xl font-bold text-white">Your score: {score}/5</h3><p className="mt-1 text-sm text-slate-400">{score === 5 ? 'Excellent work!' : 'Review the explanations and try again.'}</p><button onClick={() => { setAnswers({}); setSubmitted(false) }} className="mt-3 text-sm text-cyan-300">Try again →</button></div>}
        </Panel>
      )}

      {tab === 'My Files' && (
        <div className="space-y-4">
          <Panel className="space-y-2 p-5">
            <h2 className="font-semibold text-white">Study from your own materials</h2>
            <p className="text-sm leading-6 text-slate-400">Choose files from your private My Materials library. You can open the original source and select files to use together when preparing a study set. PDF and PowerPoint content extraction and AI-generated activities will be connected in the next backend stage; this screen does not pretend to generate questions before the file contents are parsed.</p>
            <p className="text-xs text-slate-500">To upload new files, use My Materials in the main navigation.</p>
          </Panel>
          {sourceError && <p className="rounded-xl border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-300">{sourceError}</p>}
          {sourceLoading ? <Panel className="p-6 text-center text-sm text-slate-400">Loading your private files...</Panel> : sourceFiles.length ? <div className="space-y-3">{sourceFiles.map(file => <Panel key={file.id} className="flex flex-wrap items-center justify-between gap-3 p-4"><label className="flex min-w-0 flex-1 items-center gap-3"><input type="checkbox" checked={selectedSources.includes(file.id)} onChange={e => setSelectedSources(previous => e.target.checked ? [...previous, file.id] : previous.filter(id => id !== file.id))} className="h-4 w-4 accent-cyan-400"/><span className="min-w-0"><span className="block truncate text-sm font-medium text-white">{file.file_name}</span><span className="text-xs text-slate-500">{file.category} · {(file.size_bytes / 1048576).toFixed(2)} MB</span></span></label><button onClick={() => openStudySource(file)} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-cyan-300">Open source ↗</button></Panel>)}</div> : <Panel className="p-8 text-center text-sm text-slate-400">No uploaded materials yet. Add PDFs, PowerPoints, or notes in My Materials first.</Panel>}
          <Panel className="p-4"><p className="text-sm text-slate-300">Selected source files: <strong className="text-cyan-300">{selectedSources.length}</strong></p><p className="mt-1 text-xs text-slate-500">Your selection is ready for the upcoming source-based quiz, exam, flashcard, and reviewer generator.</p></Panel>
        </div>
      )}

      {tab === 'Formula Library' && (
        <div className="space-y-4"><div className="flex flex-wrap gap-3"><input value={formulaSearch} onChange={e => setFormulaSearch(e.target.value)} placeholder="Search formula or concept..." className="field-input min-w-0 flex-1"/><select value={formulaCategory} onChange={e => setFormulaCategory(e.target.value)} className="field-input w-auto"><option>All</option><option>General</option><option>Civil</option><option>Mechanical</option><option>Electrical</option><option>Chemical</option><option>Electronics</option></select></div><div className="grid gap-3 sm:grid-cols-2">{filteredFormulas.map(([name, formula, desc, group]) => <Panel key={name} className="p-5"><div className="flex items-start justify-between gap-3"><p className="text-sm text-cyan-300">{name}</p><button onClick={() => toggleFavorite(name)} className="text-lg text-amber-300" title="Save formula">{favorites.includes(name) ? '★' : '☆'}</button></div><h3 className="my-3 text-2xl font-bold text-white">{formula}</h3><p className="text-sm text-slate-400">{desc}</p><span className="mt-3 inline-block rounded-full bg-white/5 px-2 py-1 text-xs text-slate-500">{group}</span></Panel>)}</div>{filteredFormulas.length === 0 && <p className="py-8 text-center text-sm text-slate-400">No formulas match your search.</p>}</div>
      )}
    </section>
  )
}



const studyCurriculum = [
  {
    field: 'Geodetic Engineering',
    icon: Ruler,
    color: 'violet',
    subjects: [
      ['General Surveying', 'Fundamentals of land measurement, field procedures, instruments, and survey computations.', ['Surveying scope and principles', 'Linear measurement and taping', 'Compass surveying and bearings', 'Leveling and reduced levels', 'Traversing and coordinate calculations', 'Survey errors and precision']],
      ['Cartography', 'Map design, representation, scale, symbols, and spatial communication.', ['Map types and purposes', 'Map scale and projections', 'Coordinate reference systems', 'Cartographic symbols and lettering', 'Map compilation and layout']],
      ['Principles of Geology', 'Earth materials, geological structures, and processes relevant to surveying.', ['Minerals and rocks', 'Weathering and erosion', 'Geological structures', 'Geologic maps and interpretation']],
      ['Engineering Surveys', 'Survey methods supporting engineering planning, construction, and monitoring.', ['Control surveys', 'Construction layout', 'Profile and cross-section surveys', 'As-built and deformation surveys']],
      ['Geometric Geodesy', 'Mathematical representation of the Earth and geodetic reference systems.', ['Earth geometry and ellipsoids', 'Geodetic latitude and longitude', 'Datums and reference ellipsoids', 'Geodetic coordinate transformations']],
      ['Theory of Errors and Adjustments', 'Measurement uncertainty, error propagation, and least-squares adjustment.', ['Types and sources of errors', 'Precision and accuracy', 'Error propagation', 'Weighted observations', 'Least-squares adjustment']],
      ['Hydrographic Surveying', 'Surveying water bodies and mapping underwater topography.', ['Hydrographic survey planning', 'Sounding methods and equipment', 'Tide observations and reductions', 'Bathymetric data processing']],
      ['Physical Geodesy', 'Earth gravity field, geoid, and physical reference surfaces.', ['Gravity and gravitational potential', 'Geoid and mean sea level', 'Gravity observations', 'Height systems']],
      ['Geodetic Engineering Laws, Obligations, Contracts and Ethics', 'Professional responsibilities, legal practice, contracts, and ethical duties.', ['Professional regulation and scope', 'Land and property legal framework', 'Contracts and obligations', 'Professional ethics and liability']],
      ['Satellite Geodesy', 'Satellite-based positioning and geodetic observation systems.', ['GNSS constellation fundamentals', 'Satellite orbits and signals', 'Positioning techniques', 'GNSS error sources and corrections']],
      ['Geodetic Computations and Adjustments', 'Computational methods for geodetic coordinates and observations.', ['Coordinate computations', 'Traverse adjustment', 'Area computations', 'Network adjustment and reporting']],
      ['Geodetic Surveying', 'Integrated geodetic field methods and precision survey practice.', ['Geodetic control networks', 'Horizontal and vertical control', 'Field observation procedures', 'Data reduction and quality assurance']]
    ]
  },
  {
    field: 'Civil Engineering',
    icon: Building2,
    color: 'cyan',
    subjects: [
      ['Engineering Mechanics', 'Forces, equilibrium, motion and moments.', ['Force systems and vector resolution', 'Equilibrium of particles', 'Moments and couples', 'Friction', 'Centroids of lines and areas', 'Center of gravity and mass centers', 'Distributed loads and equivalent resultants', 'Frames and machines', 'Internal forces in members', 'Shear-force and bending-moment diagrams', 'Area moments of inertia', 'Principle of virtual work', 'Kinematics of particles', 'Kinetics of particles', 'Work and energy methods', 'Impulse and momentum', 'Rigid-body dynamics']],
      ['Strength of Materials', 'How solid materials respond to loads.', ['Stress and strain', 'Axial deformation', 'Torsion of circular shafts', 'Shear force and bending stress']],
      ['Mechanics of Deformable Bodies 1', 'Stress, strain, and axial force effects in deformable members. Includes the assigned Simple Stress problems and worked solutions.', ['Simple Stress', 'Shearing Stress', 'Bearing Stress', 'Thin-Walled Cylinders', 'Simple Strain', 'Statically Indeterminate Members', 'Thermal Stresses', 'Shear and Moment in Beams', 'Moving Loads', 'Stresses in Beams']],
      ['Structural Analysis', 'Methods for determining reactions and internal forces.', ['Support reactions', 'Trusses', 'Frames and machines', 'Shear-force and bending-moment diagrams', 'Deflection methods']],
      ['Geotechnical Engineering', 'Soil behavior and foundation engineering.', ['Soil properties and classification', 'Permeability and seepage', 'Consolidation and settlement', 'Shear strength and bearing capacity']],
      ['Hydraulics and Hydrology', 'Fluid behavior and water systems.', ['Fluid properties and hydrostatics', 'Continuity and energy equations', 'Pipe flow and head loss', 'Rainfall-runoff and drainage']],
      ['Transportation Engineering', 'Planning, design and operation of transport systems.', ['Traffic flow fundamentals', 'Road geometric design', 'Pavement materials and design', 'Traffic control and safety']],
      ['Construction Engineering', 'Planning, methods, materials and site execution.', ['Construction materials', 'Quantity takeoff and estimating', 'Scheduling and project controls', 'Construction methods and safety']],
      ['Surveying and Geomatics', 'Measurement, positioning and spatial data.', ['Surveying instruments and errors', 'Traversing and leveling', 'Coordinate geometry and area', 'Mapping and GNSS basics']],
      ['Reinforced Concrete Design', 'Behavior, analysis, and design of reinforced concrete members using applicable design codes.', ['Concrete and reinforcing steel properties', 'Limit states and strength design', 'Flexural design of rectangular beams', 'Shear design and stirrups', 'Bond, development length, and splices', 'One-way slabs', 'Two-way slabs', 'Columns under axial load and bending', 'Isolated footing design', 'Serviceability, detailing, and durability']],
      ['Steel Design', 'Analysis and design of structural steel members and connections.', ['Structural steel properties and specifications', 'Tension members and net section rupture', 'Compression members and buckling', 'Flexural members and lateral-torsional buckling', 'Shear strength of steel beams', 'Bolted connections', 'Welded connections', 'Beam-columns and combined forces', 'Serviceability and deflection', 'Structural stability and design documentation']],
      ['Advanced Geotechnical Engineering', 'Applied soil mechanics, site investigation, and foundation design.', ['Subsurface exploration and sampling', 'Index properties and phase relationships', 'Soil classification systems', 'Effective stress and pore pressure', 'Seepage and flow nets', 'Consolidation and settlement calculations', 'Shear strength tests and parameters', 'Lateral earth pressure and retaining walls', 'Shallow foundation bearing capacity', 'Slope stability and ground improvement']],
      ['Fluid Mechanics and Hydraulics', 'Fluid properties, conservation laws, internal flow, and hydraulic systems.', ['Fluid properties and pressure measurement', 'Hydrostatic forces on plane surfaces', 'Buoyancy and stability of floating bodies', 'Continuity equation and flow rate', 'Bernoulli equation and energy grade lines', 'Momentum equation and force on fittings', 'Pipe flow and Reynolds number', 'Major and minor head losses', 'Pumps, system curves, and cavitation', 'Open-channel flow fundamentals']],
      ['Hydrology and Water Resources', 'Rainfall, runoff, watershed processes, and water-resource planning.', ['Hydrologic cycle and watershed characteristics', 'Rainfall measurement and data analysis', 'Evaporation and infiltration', 'Runoff processes and hydrographs', 'Rational method and peak discharge', 'Unit hydrograph concepts', 'Flood frequency and design storms', 'Reservoir storage and routing', 'Urban drainage and stormwater management', 'Water resources planning and risk']],
      ['Transportation and Highway Engineering', 'Planning, geometric design, traffic operations, and pavement systems.', ['Transportation systems and planning', 'Traffic stream parameters and capacity', 'Traffic studies and data collection', 'Highway geometric design principles', 'Horizontal and vertical alignment', 'Sight distance and superelevation', 'Pavement materials and properties', 'Flexible pavement design concepts', 'Rigid pavement design concepts', 'Traffic control, road safety, and intersection design']],
      ['Environmental Engineering', 'Water quality, pollution control, sanitation, and sustainable environmental systems.', ['Environmental engineering fundamentals and sustainability', 'Water quality parameters and sampling', 'Water treatment process fundamentals', 'Coagulation, flocculation, and sedimentation', 'Filtration and disinfection', 'Wastewater characteristics and collection', 'Biological wastewater treatment', 'Sludge treatment and disposal', 'Air pollution and emission control', 'Solid waste management and resource recovery']],
      ['Engineering Mathematics', 'Mathematical methods used to model and solve engineering problems.', ['Functions, limits, and continuity', 'Differentiation and engineering applications', 'Integration and applications', 'Techniques of integration', 'Sequences, series, and approximations', 'Vectors and analytic geometry', 'Matrices and systems of linear equations', 'Ordinary differential equations', 'Laplace transforms and applications', 'Numerical methods and error analysis']],
      ['Building Materials and Construction Technology', 'Properties, selection, testing, and construction use of common civil engineering materials.', ['Material properties and testing principles', 'Cement chemistry and types', 'Aggregates and grading', 'Fresh and hardened concrete', 'Concrete mix proportioning concepts', 'Concrete production, placement, and curing', 'Steel, timber, and masonry materials', 'Bituminous materials and asphalt mixtures', 'Non-destructive testing and quality control', 'Material durability, deterioration, and repair']],
      ['Construction Management and Project Controls', 'Planning, estimating, scheduling, procurement, quality, and site management.', ['Construction project delivery methods', 'Work breakdown structures and scope', 'Quantity takeoff and cost estimating', 'Construction equipment and productivity', 'Bar charts and network scheduling', 'Critical path method', 'Resource allocation and leveling', 'Earned value and cost control', 'Quality assurance and inspection', 'Site safety, risk, and contract administration']],
      ['Engineering Economics and Project Evaluation', 'Economic comparison and financial evaluation of engineering alternatives.', ['Time value of money', 'Simple and compound interest', 'Present worth and future worth', 'Annual worth and capital recovery', 'Rate of return methods', 'Benefit-cost analysis', 'Depreciation and replacement studies', 'Cost estimation and life-cycle costing', 'Sensitivity and risk analysis', 'Public infrastructure project evaluation']],
      ['Disaster Risk Reduction and Resilient Infrastructure', 'Hazard assessment, risk reduction, and infrastructure resilience.', ['Hazards, exposure, vulnerability, and risk', 'Seismic hazards and site effects', 'Flood hazards and floodplain concepts', 'Landslide mechanisms and susceptibility', 'Wind hazards and structural response', 'Risk assessment and prioritization', 'Resilient infrastructure planning', 'Emergency response and continuity', 'Damage assessment and recovery', 'Climate adaptation and resilient design principles']],

      // SECOND SEMESTER
      ['CE Project 2', 'Advanced civil engineering project development, implementation, documentation, and presentation.', ['Project planning and development', 'Problem identification and research', 'Review of related literature', 'Research methodology', 'Engineering design and analysis', 'Data collection and interpretation', 'Project implementation', 'Technical documentation', 'Project evaluation', 'Final presentation and defense']],

      ['Quantity Surveying', 'Measurement, quantity takeoff, material estimation, and construction cost evaluation.', ['Introduction to quantity surveying', 'Construction drawings and specifications', 'Units and methods of measurement', 'Site preparation and earthwork estimation', 'Concrete quantity estimation', 'Formwork and reinforcement estimation', 'Masonry and finishing works', 'Roofing and structural works', 'Plumbing and electrical quantities', 'Bill of quantities preparation', 'Material takeoff', 'Construction cost estimation']],

      ['Construction Method and Project Management', 'Construction methods, project planning, scheduling, resource management, and project control.', ['Principles of construction management', 'Construction project life cycle', 'Construction methods and techniques', 'Project organization', 'Project planning and scheduling', 'Critical path method (CPM)', 'Program evaluation and review technique (PERT)', 'Labor and resource management', 'Materials and equipment management', 'Construction site layout', 'Quality assurance and quality control', 'Construction contracts and procurement', 'Project monitoring and control', 'Project closeout']],

      ['CE Correlation 2', 'Integrated application of civil engineering principles through comprehensive engineering problems.', ['Engineering mathematics review', 'Engineering mechanics', 'Strength of materials', 'Structural analysis', 'Reinforced concrete design', 'Steel design', 'Geotechnical engineering', 'Hydraulics and fluid mechanics', 'Transportation engineering', 'Construction engineering', 'Integrated civil engineering problems', 'Comprehensive problem solving']],

      ['Advanced Construction Methods and Equipment', 'Modern construction methods, heavy equipment, productivity, equipment selection, and technology.', ['Advanced construction technologies', 'Modern construction methods', 'Heavy construction equipment', 'Earthmoving equipment', 'Excavation and foundation equipment', 'Concrete production and placement equipment', 'Lifting and material handling equipment', 'Road construction equipment', 'Equipment selection', 'Equipment cost analysis', 'Equipment productivity', 'Construction automation and robotics', 'Equipment maintenance and safety']],

      ['Database Management in Construction', 'Database systems and digital information management for construction projects.', ['Introduction to database management systems', 'Construction information systems', 'Database models and architecture', 'Entity relationship diagrams', 'Relational database design', 'Tables, records, and relationships', 'SQL fundamentals', 'Data queries and manipulation', 'Construction project databases', 'Materials and inventory databases', 'Construction cost databases', 'Database security and backup', 'Construction data reporting']],

            ['Construction Occupational Safety and Health', 'Construction workplace safety, hazard prevention, risk assessment, and occupational health.', ['Fundamentals of construction safety', 'Philippine OSH laws and regulations', 'Hazard identification', 'Risk assessment and control', 'Safety management systems', 'Personal protective equipment', 'Working at heights', 'Excavation and trenching safety', 'Electrical and fire safety', 'Scaffolding safety', 'Lifting and rigging safety', 'Construction equipment safety', 'Emergency preparedness and first aid', 'Accident investigation and reporting', 'Occupational health and workplace hygiene', 'Safety inspection and compliance']]
    ]
  }, // IMPORTANT: comma separates engineering fields

  {
    field: 'Mechanical Engineering', icon: Cog, color: 'violet', subjects: [
      ['Engineering Mechanics', 'Statics and dynamics of mechanical systems.', ['Force systems and equilibrium', 'Kinematics of particles', 'Kinetics and work-energy', 'Impulse and momentum']],
      ['Mechanics of Materials', 'Stress, deformation and failure of components.', ['Normal stress and strain', 'Torsion and power transmission', 'Beam shear and bending', 'Combined loading and failure theories']],
      ['Thermodynamics', 'Energy, heat, work and thermodynamic cycles.', ['Properties of pure substances', 'First law for closed systems', 'Control-volume energy analysis', 'Power and refrigeration cycles']],
      ['Fluid Mechanics', 'Fluids at rest and in motion.', ['Fluid statics', 'Continuity and Bernoulli equations', 'Dimensional analysis and similitude', 'Internal flow and turbomachinery']],
      ['Heat Transfer', 'Thermal energy transfer mechanisms.', ['Conduction and thermal resistance', 'Convection fundamentals', 'Radiation heat transfer', 'Heat exchangers']],
      ['Machine Design', 'Design of safe and functional machine elements.', ['Design process and material selection', 'Failure theories and fatigue', 'Shafts, keys and couplings', 'Gears, bearings and fasteners']],
      ['Manufacturing Engineering', 'Processes used to make engineering products.', ['Casting and forming', 'Machining and cutting tools', 'Welding and joining', 'CNC and additive manufacturing']],
      ['Vibration and Control', 'Dynamic response and control of mechanical systems.', ['Free and forced vibration', 'Damping and resonance', 'Feedback control fundamentals', 'Stability and response']]
    ]
  },
  {
    field: 'Electrical Engineering', icon: Zap, color: 'amber', subjects: [
      ['Circuit Analysis', 'Analyze voltage, current and power in electrical networks.', ['Voltage, current and passive sign convention', 'Kirchhoff laws', 'Nodal and mesh analysis', 'Thevenin and Norton equivalents']],
      ['Electromagnetics', 'Electric and magnetic fields and their interactions.', ['Electric field and potential', 'Gauss law', 'Magnetic fields and Ampere law', 'Faraday law and induction']],
      ['Electrical Machines', 'Transformers and rotating electrical machines.', ['Transformer principles and equivalent circuits', 'DC machines', 'Induction motors', 'Synchronous machines']],
      ['Power Systems', 'Generation, transmission and distribution of electricity.', ['Three-phase systems', 'Transmission-line parameters', 'Load-flow fundamentals', 'Fault analysis and protection']],
      ['Power Electronics', 'Conversion and control of electrical power.', ['Power semiconductor devices', 'AC-DC rectifiers', 'DC-DC converters', 'Inverters and applications']],
      ['Control Systems', 'Model and control dynamic systems.', ['Transfer functions and block diagrams', 'Time-domain response', 'Stability and root locus', 'Frequency response']],
      ['Electrical Installation', 'Design and safety of electrical installations.', ['Loads and demand calculations', 'Conductors and overcurrent protection', 'Grounding and bonding', 'Wiring plans and inspection']],
      ['Renewable Energy Systems', 'Electrical generation from renewable resources.', ['Solar photovoltaic fundamentals', 'Wind energy conversion', 'Energy storage systems', 'Grid integration and microgrids']]
    ]
  },
  {
    field: 'Electronics Engineering', icon: CircuitBoard, color: 'pink', subjects: [
      ['Electronic Devices', 'Semiconductor materials and electronic components.', ['Semiconductor fundamentals', 'PN junction diodes', 'BJT operation and biasing', 'MOSFET operation']],
      ['Analog Electronics', 'Continuous-signal circuits and amplification.', ['Diode applications', 'Transistor amplifiers', 'Operational amplifier circuits', 'Frequency response and feedback']],
      ['Digital Electronics', 'Digital logic and binary information systems.', ['Number systems and codes', 'Boolean algebra', 'Combinational logic', 'Sequential logic and state machines']],
      ['Microprocessors and Microcontrollers', 'Programmable hardware and processor systems.', ['Processor architecture', 'Memory and I/O interfacing', 'Timers, interrupts and peripherals', 'Embedded programming fundamentals']],
      ['Signals and Systems', 'Representations and analysis of signals.', ['Continuous and discrete signals', 'Linear time-invariant systems', 'Convolution', 'Fourier and Laplace analysis']],
      ['Communications Systems', 'Transmission and reception of information.', ['Communication system blocks', 'Amplitude and frequency modulation', 'Digital modulation', 'Noise and signal-to-noise ratio']],
      ['Instrumentation', 'Measurement systems and sensor interfaces.', ['Measurement characteristics and errors', 'Sensors and transducers', 'Signal conditioning', 'Data acquisition']],
      ['Electromagnetic Compatibility', 'Managing interference in electronic systems.', ['Sources and coupling of interference', 'Grounding and shielding', 'Filtering and layout practices', 'EMC testing concepts']]
    ]
  },
  {
    field: 'Computer Engineering', icon: Cpu, color: 'cyan', subjects: [
      ['Computer Architecture', 'How processors, memory and systems are organized.', ['Instruction sets and data representation', 'Datapath and control unit', 'Pipelining and hazards', 'Memory hierarchy and caches']],
      ['Programming Fundamentals', 'Problem solving and implementation through code.', ['Algorithms and flowcharts', 'Variables, types and operators', 'Control structures and functions', 'Testing and debugging']],
      ['Data Structures and Algorithms', 'Organize data and analyze computational efficiency.', ['Arrays, linked lists and stacks', 'Queues, trees and graphs', 'Searching and sorting', 'Algorithm complexity']],
      ['Digital Logic Design', 'Design of digital circuits and systems.', ['Binary arithmetic and Boolean algebra', 'Logic gates and minimization', 'Combinational circuit design', 'Sequential circuits and counters']],
      ['Operating Systems', 'Software that manages computer resources.', ['Processes and threads', 'CPU scheduling', 'Memory management', 'File systems and synchronization']],
      ['Computer Networks', 'Communication between connected computing devices.', ['OSI and TCP/IP models', 'Ethernet and switching', 'IP addressing and subnetting', 'Routing and network security basics']],
      ['Embedded Systems', 'Computing systems built into devices.', ['Microcontroller architecture', 'GPIO, timers and interrupts', 'Serial communication protocols', 'Real-time design concepts']],
      ['Cybersecurity Fundamentals', 'Protect systems, networks and information.', ['Threats, vulnerabilities and risk', 'Authentication and access control', 'Cryptography fundamentals', 'Secure software and network practices']]
    ]
  },
  {
    field: 'Chemical Engineering', icon: FlaskConical, color: 'emerald', subjects: [
      ['Chemical Engineering Principles', 'Foundational calculations for chemical processes.', ['Units and dimensional consistency', 'Material balance fundamentals', 'Gas and vapor properties', 'Process variables and diagrams']],
      ['Chemical Thermodynamics', 'Energy and equilibrium in chemical systems.', ['First law and energy balances', 'Properties of fluids and mixtures', 'Phase equilibrium', 'Chemical reaction equilibrium']],
      ['Fluid Flow', 'Transport of fluids through equipment and pipelines.', ['Fluid statics and pressure', 'Flow regimes and Reynolds number', 'Pipe friction and fittings', 'Pumps and flow measurement']],
      ['Heat Transfer', 'Thermal design of process equipment.', ['Conduction and convection', 'Heat exchangers', 'Boiling and condensation', 'Thermal equipment calculations']],
      ['Mass Transfer', 'Movement of species between phases.', ['Diffusion fundamentals', 'Gas absorption and stripping', 'Distillation principles', 'Extraction and drying']],
      ['Reaction Engineering', 'Rates and design of chemical reactors.', ['Reaction kinetics', 'Batch reactor design', 'CSTR and plug-flow reactors', 'Catalysis and reactor performance']],
      ['Process Control', 'Measurement and control of process variables.', ['Process dynamics', 'Feedback control loops', 'Controller tuning concepts', 'Instrumentation and safety interlocks']],
      ['Process Design and Safety', 'Design and safe operation of chemical plants.', ['Process flow diagrams and P&IDs', 'Equipment selection basics', 'Hazard identification and risk', 'Waste minimization and process safety']]
    ]
  },
  {
    field: 'Industrial Engineering', icon: Factory, color: 'orange', subjects: [
      ['Engineering Economy', 'Evaluate the economic value of engineering decisions.', ['Time value of money', 'Cash-flow diagrams', 'Present and annual worth', 'Replacement and benefit-cost analysis']],
      ['Operations Research', 'Use mathematical models to optimize decisions.', ['Linear programming formulation', 'Graphical solution and simplex concepts', 'Transportation and assignment models', 'Queuing and decision analysis']],
      ['Work Study and Ergonomics', 'Improve work methods and human-system performance.', ['Method study and process charts', 'Time study and standard time', 'Work measurement and allowances', 'Ergonomic risk and workplace design']],
      ['Quality Engineering', 'Monitor and improve product and process quality.', ['Quality concepts and tools', 'Control charts', 'Process capability', 'Acceptance sampling and continuous improvement']],
      ['Production Planning', 'Plan resources and control manufacturing operations.', ['Demand forecasting', 'Aggregate planning and MRP', 'Scheduling and sequencing', 'Capacity planning']],
      ['Supply Chain Management', 'Coordinate sourcing, inventory and distribution.', ['Supply chain structures', 'Inventory policies', 'Procurement and supplier evaluation', 'Logistics and distribution']],
      ['Facilities Planning', 'Design efficient layouts and material flow.', ['Systematic layout planning', 'Process and product layouts', 'Material handling', 'Location and capacity decisions']],
      ['Systems Engineering', 'Design and improve complex integrated systems.', ['Systems thinking and requirements', 'Process mapping and simulation', 'Reliability and maintainability', 'Project and risk management']]
    ]
  }
]

const lessonDetails = {
  'Force systems and vector resolution': {
    definition: 'A force is a vector quantity: it has magnitude, direction, and a point or line of application. Vector resolution expresses one force as perpendicular components so equilibrium equations can be applied consistently.',
    concepts: ['Choose a coordinate system before resolving forces.', 'For a force F at angle θ measured from the positive x-axis: Fx = F cos θ and Fy = F sin θ.', 'Use signs to preserve direction: right/up are commonly positive; left/down are commonly negative.', 'For 3D problems, resolve into x, y, and z components using direction cosines.'],
    example: 'A 100 N force acts 30° above the positive horizontal axis. Fx = 100 cos 30° = 86.6 N and Fy = 100 sin 30° = 50.0 N. The resultant components reconstruct the original 100 N force.',
    application: 'Force components are used to calculate support reactions, member forces, cable tensions, and loads transferred through frames and structures.',
    errors: ['Using sine for the adjacent component when the angle is measured from the x-axis.', 'Dropping negative signs for leftward or downward components.', 'Mixing degrees and radians in a calculator.', 'Adding force magnitudes directly when their directions differ.']
  },
  'Stress and strain': {
    definition: 'Normal stress describes internal force intensity over a cross-sectional area. Normal strain describes relative change in length. In a uniform axially loaded prismatic bar, average normal stress is σ = P/A and average normal strain is ε = δ/L.',
    concepts: ['σ = P/A, where P is axial force in newtons and A is area in square metres; stress is in pascals (Pa).', 'ε = δ/L, where δ and L use the same length unit; strain is dimensionless.', 'For a linearly elastic material within its proportional range, Hooke’s law is σ = Eε, where E is Young’s modulus in Pa.', 'Tension produces elongation; compression produces shortening under the usual sign convention.'],
    example: 'A straight bar carries 20 kN tension over an area of 400 mm². Convert area: 400 mm² = 400 × 10⁻⁶ m². Average stress = 20,000 / 0.0004 = 50 MPa. This is an average stress and does not capture local stress concentrations.',
    application: 'Stress and strain calculations help engineers check bars, ties, columns, machine parts, and material-test results against allowable limits and design codes.',
    errors: ['Using mm² with N and reporting the result as Pa without conversion.', 'Treating strain as a length rather than a ratio.', 'Applying Hooke’s law beyond the material’s linear-elastic range.', 'Assuming average stress equals peak local stress near holes, notches, or connections.']
  },
  'Kirchhoff laws': {
    definition: 'Kirchhoff’s Current Law (KCL) states that the algebraic sum of currents at a node is zero. Kirchhoff’s Voltage Law (KVL) states that the algebraic sum of voltage changes around a closed loop is zero, under the lumped-circuit model.',
    concepts: ['KCL follows conservation of electric charge: total current entering a node equals total current leaving it.', 'KVL follows energy conservation: signed voltage rises and drops around a loop sum to zero.', 'Choose and keep a consistent current direction; a negative solved current means the actual direction is opposite.', 'Use the passive sign convention when relating voltage, current, and absorbed power.'],
    example: 'At a node, 5 A enters and two branch currents leave. If one leaving current is 2 A, KCL gives 5 − 2 − I₂ = 0, so I₂ = 3 A.',
    application: 'KCL and KVL are the foundation of nodal analysis, mesh analysis, network troubleshooting, and circuit simulation.',
    errors: ['Counting a current as entering at one point and leaving at another inconsistently.', 'Changing the assumed current direction midway through equations.', 'Ignoring polarity when summing loop voltages.', 'Applying a simple lumped KVL model where significant time-varying magnetic flux links the loop without accounting for induced emf.']
  },
  'First law for closed systems': {
    definition: 'The first law of thermodynamics is conservation of energy. For a closed system, energy can cross the boundary as heat or work, but mass does not cross it. With the convention that heat into the system and work done by the system are positive: ΔE = Q − W.',
    concepts: ['Total energy E includes internal, kinetic, and potential energy.', 'For many stationary systems, changes in kinetic and potential energy are negligible, giving ΔU = Q − W.', 'Use consistent units, commonly joules (J) or kilojoules (kJ).', 'State the sign convention before substituting values; alternative textbook conventions may define work differently.'],
    example: 'A closed system receives 500 kJ of heat and does 180 kJ of work. With heat-in and work-by-system positive, ΔE = 500 − 180 = 320 kJ. The system’s total energy increases by 320 kJ.',
    application: 'The energy balance is used for piston-cylinder devices, sealed tanks, batteries, and many thermal-system calculations.',
    errors: ['Using an open-system control-volume equation for a closed system.', 'Forgetting the sign convention for work.', 'Mixing kJ and J.', 'Ignoring kinetic or potential energy changes when they are not negligible.']
  },
  'Algorithms and flowcharts': {
    definition: 'An algorithm is a finite, ordered, unambiguous procedure for solving a problem. A flowchart represents the procedure graphically using standard symbols for actions, decisions, input/output, and flow direction.',
    concepts: ['A sound algorithm identifies inputs, outputs, processing steps, and stopping conditions.', 'Sequence executes instructions in order; selection chooses a branch; iteration repeats a block while a condition holds.', 'A flowchart typically uses an oval for start/end, a parallelogram for input/output, a rectangle for processing, and a diamond for decisions.', 'Test boundary cases, invalid inputs, and ordinary cases before relying on the result.'],
    example: 'To find the larger of two numbers: read A and B; if A > B, display A; otherwise if B > A, display B; otherwise display “equal”. This explicitly handles the tie case.',
    application: 'Algorithms and flowcharts support embedded control logic, automation, data processing, and software that monitors engineering systems.',
    errors: ['Leaving a decision branch without an outcome.', 'Creating an infinite loop with no reachable stopping condition.', 'Not defining units or valid input ranges.', 'Testing only one typical input and missing edge cases.']
  },
  'Material balance fundamentals': {
    definition: 'A material balance applies conservation of mass to a defined process system. For a general system: accumulation = input − output + generation − consumption. For a nonreactive steady-state process, accumulation, generation, and consumption are zero, so total input equals total output.',
    concepts: ['Draw a process boundary and identify every inlet and outlet stream.', 'Choose a basis such as 1 hour, 100 kg feed, or 1 kmol feed.', 'Use total-mass balance and, when useful, component balances.', 'For reacting systems, account for species generation and consumption using stoichiometry; total mass is conserved even when species change.'],
    example: 'At steady state, a nonreactive mixer receives 40 kg/min water and 10 kg/min salt solution. Total outlet mass flow is 50 kg/min, assuming no accumulation, leakage, or reaction.',
    application: 'Material balances are used in mixing, separation, drying, combustion, wastewater treatment, and chemical plant design.',
    errors: ['Failing to define the system boundary.', 'Mixing mass fraction with mole fraction.', 'Using a volume balance when density changes matter.', 'Ignoring accumulation in a batch or transient process.']
  },
  'Time value of money': {
    definition: 'The time value of money recognizes that a cash amount available now is not economically equivalent to the same nominal amount received later because of interest, opportunity cost, inflation, and risk.',
    concepts: ['For a single amount with compound interest, future worth is F = P(1+i)ⁿ.', 'Present worth is P = F/(1+i)ⁿ.', 'P is present amount, F is future amount, i is interest rate per period, and n is number of periods.', 'The interest period and cash-flow period must match. Use a consistent nominal or effective rate convention.'],
    example: 'If ₱10,000 is invested for 2 years at 5% per year compounded annually, F = 10,000(1.05)² = ₱11,025. This excludes taxes, fees, and changes in purchasing power.',
    application: 'Engineers use present-worth and annual-worth methods to compare equipment purchases, maintenance plans, energy projects, and infrastructure alternatives.',
    errors: ['Using a monthly n with an annual interest rate.', 'Applying simple interest when the problem specifies compounding.', 'Comparing alternatives with different study periods without an appropriate method.', 'Ignoring cash-flow timing and sign convention.']
  }
}



// Curated, topic-specific textbook lessons for the first cross-discipline content release.
// Each entry contains ten distinct parts; equations are SI-based and assumptions are stated.
const crossDisciplineTextbookLessons = {
  'Force systems and vector resolution': [
    ['Physical meaning of a force','A force is an interaction that can change a body’s motion or deform it. It is characterized by magnitude, direction, sense, and line of action. In a particle model, only the force vector is needed; for an extended rigid body, the point or line of application also matters because it can create a moment.',['SI unit: newton (N), where 1 N = 1 kg·m/s².','A force is a vector, so its components must be added algebraically by axis.','Draw the body isolated from its surroundings before identifying external forces.']],
    ['Coordinate systems and vector notation','Choose axes that simplify the geometry. In a Cartesian system, a force is written F = Fx i + Fy j + Fz k. Unit vectors i, j, and k identify positive coordinate directions. The same physical force has different component values if the axes are rotated, but its magnitude and physical effect do not change.',['State the positive directions on the sketch.','Use signed components: a leftward or downward component is negative under the usual right/up-positive convention.','For a 2D problem, the resultant magnitude is R = √(Rx² + Ry²).']],
    ['Resolving a force in two dimensions','If θ is measured counterclockwise from +x, Fx = F cos θ and Fy = F sin θ. If the angle is measured from the vertical, the sine and cosine roles interchange. Resolve direction first; do not choose signs from memory alone.',['Example: F = 500 N at 30° above +x. Fx = 500 cos 30° = 433.0 N; Fy = 500 sin 30° = 250 N.','Check: √(433.0² + 250²) ≈ 500 N.','The reconstructed angle is tan⁻¹(Fy/Fx) = 30° in the first quadrant.']],
    ['Resultants of concurrent forces','For forces meeting at one point, sum components: Rx = ΣFx and Ry = ΣFy. The resultant is R = √(Rx² + Ry²), with direction determined using atan2(Ry,Rx) or a quadrant check. This is vector addition, not simple addition of magnitudes.',['Example: 100 N east, 60 N north, and 40 N west give Rx = 60 N and Ry = 60 N.','R = √(60²+60²) = 84.85 N at 45° north of east.','Opposite directions subtract; perpendicular components combine by the Pythagorean theorem.']],
    ['Three-dimensional force components','A 3D force has components Fx, Fy, Fz and magnitude F = √(Fx²+Fy²+Fz²). Direction angles α, β, γ satisfy cos²α + cos²β + cos²γ = 1. A position vector along a cable is often the clearest way to obtain its unit vector.',['For endpoints A and B, rAB = (xB−xA)i +(yB−yA)j +(zB−zA)k.','The unit vector is uAB = rAB/|rAB|; cable force is F = T uAB.','Use the coordinate differences in a consistent order from the point where the force acts toward the other endpoint.']],
    ['Unit vectors and cable forces','A unit vector has magnitude one and specifies direction only. For a straight cable, tension acts along the cable and pulls away from the point being isolated. Tension magnitude is nonnegative; a negative algebraic result usually signals an assumed direction or model inconsistency.',['Example: r = 3i + 4j m has length 5 m, so u = 0.6i + 0.8j.','If cable tension is 2 kN, F = 1.2i + 1.6j kN.','The components reconstruct √(1.2²+1.6²)=2 kN.']],
    ['Dot product and angle between vectors','The dot product A·B = AxBx + AyBy + AzBz = |A||B|cosθ. It is a scalar and is useful for finding an angle or projecting a vector onto a direction. A·B = 0 means the vectors are perpendicular when both are nonzero.',['Projection of A onto unit direction u is A·u.','Angle: cosθ = (A·B)/(|A||B|); check rounding before applying inverse cosine.','Do not confuse the dot product with the cross product, which produces a vector.']],
    ['Equilibrium connection and free-body diagrams','Force resolution prepares the equations of equilibrium. For a particle in static equilibrium, ΣF = 0, so in 2D ΣFx = 0 and ΣFy = 0. A free-body diagram includes only forces acting on the isolated body, not forces the body exerts on other objects.',['Show weight, contact reactions, cable tensions, applied loads, and other external forces.','Replace a support or connection with its correct reaction model.','For an extended body, also apply moment equilibrium; force balance alone may be insufficient.']],
    ['Worked engineering application','A sign of weight 300 N is supported by two cables. Cable A makes 30° above the leftward horizontal; cable B makes 45° above the rightward horizontal. At the joint, ΣFx=0 and ΣFy=0. Horizontal balance gives TB cos45° = TA cos30°. Vertical balance gives TA sin30° + TB sin45° = 300 N. Substitution gives TA ≈ 219.6 N and TB ≈ 268.9 N.',['Check horizontal: 268.9(0.7071) − 219.6(0.8660) ≈ 0 N.','Check vertical: 219.6(0.5)+268.9(0.7071) ≈ 300 N.','Assumptions: ideal massless cables, pin-like joint, static loading, and angles measured as stated.']],
    ['Limitations, practice, and reading','Vector methods are exact for the stated geometry, but real structures also require material behavior, connection details, load combinations, and code checks. Practice by drawing the free-body diagram before writing equations.',['Practice: resolve 750 N at 20° below +x; answer: Fx=704.8 N, Fy=−256.5 N.','Practice: combine 80 N east and 150 N north; answer: 170 N at 61.9° north of east.','Reference: Hibbeler, Engineering Mechanics: Statics, 15th ed., Pearson, force-vector chapter; Beer et al., Vector Mechanics for Engineers: Statics, 12th ed., McGraw-Hill, force vectors and particle statics.']]
  ],
  'First law for closed systems': [
    ['System, surroundings, and boundary','A thermodynamic system is a specified quantity of matter or region in space. A closed system contains a fixed mass; energy may cross its boundary as heat or work, but mass does not. The boundary may be real or imaginary and may move.',['State the system boundary before writing an energy balance.','A control volume is different: mass can cross its control surface.','Use a consistent sign convention for heat and work.']],
    ['Energy stored in a system','Total energy E includes internal energy U, kinetic energy KE, and potential energy PE: E = U + KE + PE. Internal energy is microscopic energy associated with molecular states; KE and PE describe macroscopic motion and elevation.',['For a stationary tank, changes in KE and PE may be negligible—but justify this.','Specific energy u = U/m has units kJ/kg.','Temperature alone does not determine energy unless the substance model and state information are known.']],
    ['Heat and work interactions','Heat is energy transfer caused by a temperature difference. Work is energy transfer associated with a generalized force acting through a displacement, including boundary work. Neither heat nor work is a property stored in a system.',['Heat into the system is positive in the convention used here.','Work done by the system is positive in the convention used here.','For a quasi-equilibrium piston process, boundary work Wb = ∫P dV.']],
    ['First-law equation','For a closed system, ΔE = Q − W, where Q is net heat added and W is net work done by the system. Expanded: ΔU + ΔKE + ΔPE = Q − W. This is conservation of energy, not a statement that temperature must rise.',['Units must match, e.g. kJ for all energy terms.','For a cycle, the system returns to its initial state and ΔEcycle = 0, hence Qnet = Wnet.','The sign convention must be written beside the equation.']],
    ['Constant-pressure boundary work','For a quasi-equilibrium process at constant pressure, Wb = P(V2−V1). Pressure must be absolute for thermodynamic state relations; the work expression uses consistent pressure and volume units.',['1 kPa·m³ = 1 kJ.','Expansion gives positive work by the system; compression gives negative work by the system.','If pressure varies, integrate the P–V path rather than using a constant-pressure shortcut.']],
    ['Specific heats and sensible energy','For an ideal gas with approximately constant specific heats, ΔU = m cv (T2−T1). The relation is appropriate when the ideal-gas model is valid and cv can be treated as constant over the temperature interval.',['cv is specific heat at constant volume, in kJ/(kg·K).','For liquids and solids, ΔU ≈ mcΔT is often used over modest temperature ranges.','Use temperature differences in kelvin or degrees Celsius; the numerical difference is the same.']],
    ['Worked example: heating a closed gas','A closed gas receives 500 kJ of heat and does 180 kJ of boundary and other work. Neglect changes in kinetic and potential energy. With heat-in and work-by-system positive, ΔU = Q−W = 500−180 = 320 kJ. The gas internal energy increases by 320 kJ.',['Known: Q=+500 kJ; W=+180 kJ.','Equation: ΔU=Q−W because ΔKE≈0 and ΔPE≈0.','Substitution: ΔU=500−180=+320 kJ.','Interpretation: the positive sign means stored internal energy increased.']],
    ['P–V diagrams and process paths','A P–V diagram plots pressure against volume. For a quasi-equilibrium process, the area under the process curve represents boundary work. Different paths between the same states can produce different work even though the change in a property such as internal energy is fixed.',['Constant volume: boundary work is zero.','A clockwise cycle on a P–V diagram represents positive net work by the system under the usual convention.','Do not infer heat or work from endpoints alone when the path is unknown.']],
    ['Common errors and model limits','The closed-system first law is an energy accounting equation. It does not by itself provide a property relation; tables, equations of state, or caloric models may be needed to determine state changes.',['Do not mix kJ and J.','Do not use gauge pressure in a gas state equation.','Do not neglect KE or PE if the system speed or elevation change is important.','For flowing devices, use a control-volume energy equation instead.']],
    ['Practice and source reading','A closed system receives 250 kJ heat and has 90 kJ work done on it. With work-by-system positive, W=−90 kJ, so ΔE=250−(−90)=340 kJ. Further study should distinguish closed-system energy balances from steady-flow control-volume balances.',['Practice: Q=−40 kJ and W=+15 kJ; ΔE=−55 kJ.','Practice: a rigid tank has no boundary work; if Q=75 kJ and other work is zero, ΔU=75 kJ when KE/PE changes are negligible.','Reference: Çengel, Boles & Kanoğlu, Thermodynamics: An Engineering Approach, 9th ed., McGraw-Hill, energy analysis of closed systems; Moran et al., Fundamentals of Engineering Thermodynamics, Wiley, first-law analysis.']]
  ],
  'Kirchhoff laws': [
    ['Lumped-circuit model and variables','Circuit analysis models interconnected elements using voltage, current, and element relations. Voltage is energy per unit charge (V); current is charge flow rate (A). The lumped model assumes component dimensions are small enough that propagation and distributed electromagnetic effects can be neglected at the frequencies of interest.',['Use the passive sign convention: current entering the positive-voltage terminal means positive absorbed power p=vi.','A node is a connected set of ideal conductors; a branch connects two nodes.','Choose reference directions before writing equations.']],
    ['Kirchhoff current law','Kirchhoff’s Current Law (KCL) states that the algebraic sum of currents at a node is zero. It follows from conservation of electric charge when charge does not accumulate at the ideal node.',['ΣI=0 with entering and leaving currents assigned opposite signs.','Equivalent form: total current entering = total current leaving.','A negative solved current means its actual direction is opposite the assumed reference.']],
    ['Kirchhoff voltage law','Kirchhoff’s Voltage Law (KVL) states that the algebraic sum of voltage rises and drops around a closed loop is zero for the lumped circuit model. It follows from energy conservation with the relevant induced-emf effects accounted for.',['Choose a loop direction and keep it throughout.','Across a resistor in the direction of current, the voltage change is −IR.','Across an ideal source, the sign depends on the direction in which the loop crosses its polarity.']],
    ['Resistor constitutive relation','For an ohmic resistor under specified operating conditions, v=iR. Resistance R is measured in ohms (Ω). Power can be written p=vi=i²R=v²/R; these expressions describe absorbed power under the passive sign convention.',['R is not always constant for all temperatures, fields, or devices.','A resistor dissipates electrical energy as heat in the ordinary passive model.','Check whether a problem gives peak, RMS, or instantaneous AC values.']],
    ['Single-node worked example','A node has 5 A entering and two currents leaving: 2 A and I₂. KCL gives 5−2−I₂=0, hence I₂=3 A leaving. The result is physically consistent because the outgoing currents sum to the incoming 5 A.',['Define entering currents as positive for this equation.','Write 5−2−I₂=0.','Solve I₂=3 A.','Check: 2+3=5 A.']],
    ['Single-loop worked example','A 12 V ideal source drives a series loop containing 2 Ω and 4 Ω resistors. KVL gives 12−2I−4I=0, so I=2 A. The drops are 4 V and 8 V, which sum to the 12 V source rise.',['Equivalent resistance: Req=2+4=6 Ω.','Current: I=12/6=2 A.','Voltage drops: V1=IR1=4 V; V2=IR2=8 V.','Power check: source supplies 24 W; resistors absorb 8 W and 16 W.']],
    ['Nodal and mesh analysis connection','KCL is the basis of nodal analysis: select a reference node, assign node voltages, and write current relations for each nonreference node. KVL is the basis of mesh analysis for planar circuits: assign mesh currents and write loop equations.',['For a resistor between nodes a and b, current from a to b is (Va−Vb)/R.','A voltage source between nonreference nodes may require a supernode.','Mesh analysis may require a supermesh when a current source lies between meshes.']],
    ['Power balance and verification','A solved circuit should satisfy both Kirchhoff laws and power conservation. The algebraic sum of power for all elements is zero when using a consistent passive sign convention and including sources.',['Compute p=vi for every element with consistent reference polarities.','Negative absorbed power indicates an element delivering power.','If KCL, KVL, and power balance disagree, revisit signs, references, and arithmetic.']],
    ['Limits, safety, and common errors','Kirchhoff laws are foundational but a circuit model must reflect real components, parasitics, frequency, and safety constraints. Never work on energized mains circuits without appropriate training and procedures.',['Do not connect an ammeter in parallel with a source.','Use resistor power ratings and voltage/current limits.','At high frequencies, parasitic capacitance, inductance, and transmission-line effects may invalidate a simple lumped model.']],
    ['Practice and textbook reading','Practice KCL with at least three branches, then solve a two-loop resistive circuit using KVL and verify power. Use the textbook’s sign convention consistently; do not mix conventions mid-solution.',['Practice: 8 A enters a node; 3 A and 1.5 A leave. Remaining current leaving = 3.5 A.','Practice: 9 V across 3 Ω gives 3 A and 27 W absorbed.','Reference: Alexander & Sadiku, Fundamentals of Electric Circuits, 7th ed., McGraw-Hill, basic laws and circuit analysis; Nilsson & Riedel, Electric Circuits, 11th ed., Pearson, Kirchhoff laws.']]
  ],
  'Algorithms and flowcharts': [
    ['Problem definition and specification','An algorithm is a finite, ordered, unambiguous sequence of steps that transforms defined inputs into required outputs. Engineering software begins with a precise problem statement: what is measured, what must be calculated, what constraints apply, and how errors are handled.',['Specify input type, units, allowable range, and missing-data behavior.','Specify output format, precision, and meaning.','Separate requirements from implementation choices.']],
    ['Sequence, selection, and iteration','The three fundamental control structures are sequence (steps in order), selection (choose a branch), and iteration (repeat while a condition is met). Complex programs can be constructed from these structures.',['A selection condition should be a Boolean expression.','A loop needs initialization, a condition, and progress toward termination.','Use a trace table to follow variable values through each step.']],
    ['Flowchart symbols and conventions','A flowchart communicates algorithm logic using standardized shapes: terminator for start/end, parallelogram for input/output, rectangle for processing, diamond for decisions, and arrows for flow. Connectors help avoid tangled lines.',['Label decision exits, commonly Yes/No or True/False.','Keep flow direction consistent, usually top-to-bottom or left-to-right.','Every path should reach a valid termination or explicitly defined loop.']],
    ['Worked algorithm: maximum of two values','Given real values A and B, output the larger value or report equality. Read A and B; if A>B output A; else if B>A output B; otherwise output “equal”. This covers all three mutually exclusive outcomes.',['Test A=8, B=3: output 8.','Test A=2, B=7: output 7.','Test A=4, B=4: output equal.','The equality branch is essential; omitting it leaves a case undefined.']],
    ['Pseudocode and refinement','Pseudocode expresses logic in language-independent form. Refinement breaks a large task into smaller procedures with clear inputs and outputs. This makes an algorithm easier to test and maintain.',['Use meaningful variable names and consistent indentation.','Avoid language-specific syntax unless the goal is implementation.','Document units in variable names or interface contracts where appropriate.']],
    ['Testing and boundary cases','Testing checks whether implementation matches the specification. Include normal cases, boundary values, invalid values, and cases that exercise every branch. A test case should state input, expected output, and observed output.',['For an average calculation, test empty input, one value, negative values if allowed, and very large values.','Use assertions for invariants such as count≥0.','Testing cannot prove correctness for every input, but systematic coverage exposes defects.']],
    ['Numerical precision and engineering data','Computers represent many real numbers approximately using finite-precision formats. Rounding, cancellation, overflow, underflow, and unit mistakes can affect engineering calculations.',['Avoid comparing floating-point values for exact equality; use a justified tolerance.','Keep units explicit and convert before calculation.','Choose precision based on measurement uncertainty and engineering requirements, not arbitrary decimal places.']],
    ['Complexity and efficiency','Algorithmic complexity describes how resource use grows with input size. Big-O notation characterizes asymptotic growth, such as O(n), O(n log n), or O(n²), while practical performance also depends on constants, memory, and data characteristics.',['A single pass through n records is typically O(n).','Two nested loops each traversing n items are typically O(n²).','Do not optimize prematurely; first establish correctness and measure bottlenecks.']],
    ['Engineering application and reliability','Algorithms may process sensor readings, calculate loads, control equipment, or analyze inspection data. Reliability requires input validation, fault handling, logging, version control, and independent verification for safety-relevant outputs.',['Reject impossible physical values or flag them for review.','Separate numerical computation from user-interface formatting.','Provide traceable calculation steps and document model assumptions.']],
    ['Practice and source reading','Write pseudocode and a flowchart for converting a temperature, computing the mean of valid sensor readings, and identifying values outside a specified range. Test normal, boundary, and invalid inputs.',['Practice: design a loop that sums n positive measurements and reports their mean; define behavior for n=0.','Practice: create a decision tree for classifying a reading as below, within, or above an allowed band.','Reference: Cormen et al., Introduction to Algorithms, 4th ed., MIT Press, algorithm design and analysis; Gaddis, Starting Out with Programming Logic and Design, Pearson, control structures and flowcharts.']]
  ],
  'Material balance fundamentals': [
    ['Process boundary and flow diagram','A material balance applies conservation of mass to a defined process system. Draw the system boundary and label every inlet, outlet, generation, consumption, and accumulation term. A process flow diagram helps prevent omitted streams.',['Use a consistent basis, such as 1 h, 1 batch, or 100 kg feed.','Label stream flow rates and compositions with units.','Distinguish total mass from component mass and molar quantities.']],
    ['General balance equation','For a chosen component or total mass: accumulation = input − output + generation − consumption. For total mass in a nonreactive process, generation and consumption are zero. At steady state, accumulation is zero.',['Steady, nonreactive: Σṁin = Σṁout.','Transient processes require an accumulation term.','For a reacting component, generation and consumption arise from reaction stoichiometry.']],
    ['Mass fraction and composition','Mass fraction wi = mi/mtotal; mole fraction yi = ni/ntotal. Fractions sum to one for a complete composition basis. Converting between mass and mole fractions requires molecular weights.',['Mass fraction is dimensionless and may be reported as kg component/kg mixture.','For a binary mixture, wA+wB=1.','Do not combine mass and mole fractions in one balance equation without conversion.']],
    ['Single-component balance example','A mixer receives 120 kg/h water in stream 1 and 80 kg/h water in stream 2. With no outlet accumulation and no other streams, the outlet mass flow is 200 kg/h. This follows directly from steady-state total mass conservation.',['Input = 120+80 = 200 kg/h.','At steady state, accumulation=0.','Output = input = 200 kg/h.']],
    ['Component balance in a mixer','A stream of 100 kg/h containing 20 wt% solute mixes with a second stream of 50 kg/h containing 60 wt% solute. Solute flow in = 20+30=50 kg/h; total flow out=150 kg/h; outlet solute mass fraction=50/150=0.3333 or 33.33 wt%.',['Stream 1 solute: 100(0.20)=20 kg/h.','Stream 2 solute: 50(0.60)=30 kg/h.','Outlet solute fraction: 50 kg/h ÷ 150 kg/h = 0.3333.','Assumptions: steady operation, no reaction, no losses, and complete mixing.']],
    ['Recycle, bypass, and purge','Recycle returns part of a process stream; bypass diverts material around a unit; purge removes material to prevent unwanted buildup. These streams create additional balance equations but do not violate conservation.',['Number each stream and define unknown flow rates.','Write independent component balances around carefully chosen boundaries.','A purge is often needed when an inert species enters a recycle loop.']],
    ['Reaction stoichiometry and limiting reactant','For a reaction aA+bB→cC, stoichiometric coefficients relate molar consumption and production. The limiting reactant is consumed first for the specified feed ratio and determines theoretical product formation.',['Use molar flow rates for stoichiometric equations.','Extent of reaction ξ relates species changes: ni=ni,0+νiξ.','Check atom balances for every element.']],
    ['Degrees of freedom','A process problem is solvable when the number of independent equations matches the number of unknowns after accounting for specifications. Counting variables and independent relations helps identify missing measurements or redundant equations.',['List unknown stream flows and compositions.','Count independent total and component balances plus given specifications.','Do not count a dependent equation twice.']],
    ['Common errors and safety context','Material balances are only as reliable as stream measurements, sampling, composition data, and process-boundary definitions. Real plants also require pressure, temperature, phase, reaction, and safety analyses.',['Do not confuse wet-basis and dry-basis compositions.','Check that all mass fractions sum to one.','Include leaks, vents, drains, and accumulation if relevant.','A mass balance alone does not establish process safety or equipment suitability.']],
    ['Practice and source reading','A 200 kg/h feed contains 25 wt% A and is separated into a product stream containing 40 wt% A and a second stream containing 10 wt% A. Set total and A-component balances, then solve the two outlet rates.',['Let P and S be outlet rates: P+S=200; 0.40P+0.10S=50. Solving gives P=66.67 kg/h and S=133.33 kg/h.','Check total: 66.67+133.33=200 kg/h.','Reference: Felder, Rousseau & Bullard, Elementary Principles of Chemical Processes, 4th ed., Wiley, material balances; Himmelblau & Riggs, Basic Principles and Calculations in Chemical Engineering, 8th ed., Pearson.']]
  ],
  'Time value of money': [
    ['Economic equivalence and cash-flow timing','Engineering economy compares alternatives whose costs and benefits occur at different times. A cash-flow diagram places each amount at the time it occurs; the interest rate converts amounts to an equivalent basis.',['Define the perspective, analysis period, and time unit.','Use a consistent sign convention: costs negative and benefits positive, or vice versa.','Cash flows at different times are not directly additive without time-value adjustment.']],
    ['Simple and compound interest','Simple interest is calculated on principal only: F=P(1+in). Compound interest earns interest on accumulated interest: F=P(1+i)^n. Most engineering-economy factors assume discrete compounding at the stated period.',['P is present amount; F is future amount; i is interest per period; n is number of periods.','Match i and n to the same period (monthly with months, annual with years).','Nominal and effective annual rates are not interchangeable.']],
    ['Present worth','Present worth discounts future cash flows to time zero: P=F/(1+i)^n. For multiple flows, sum each discounted amount: PW=Σ Ft/(1+i)^t. The discount rate reflects the chosen economic basis and risk assumptions.',['A future cost has a smaller present equivalent when i>0.','Use end-of-period timing unless the problem states otherwise.','For irregular cash flows, discount each flow separately.']],
    ['Uniform series and annuities','For equal end-of-period payments A over n periods, present worth P=A[(1+i)^n−1]/[i(1+i)^n]. The factor assumes equal spacing and a constant interest rate.',['Payment timing matters: ordinary annuity is end-of-period; annuity due is beginning-of-period.','Check the formula limit as i approaches zero: P approaches nA.','Use a consistent currency and period.']],
    ['Worked example: future value','Deposit ₱10,000 now at 6% effective annual interest for 3 years, compounded annually. F=P(1+i)^n=10,000(1.06)^3=₱11,910.16. This is the future equivalent before fees, taxes, or inflation adjustments.',['P=₱10,000; i=0.06/year; n=3 years.','F=10,000×1.191016=₱11,910.16.','Interest earned=₱1,910.16.']],
    ['Annual worth and capital recovery','Annual worth converts an alternative’s present cost and benefits into an equivalent uniform annual amount. For a capital cost P recovered over n periods at i, A=P[i(1+i)^n/((1+i)^n−1)].',['Include salvage value using its present-worth equivalent.','Use the same study period for alternatives or a justified repeatability assumption.','Annual worth is useful when comparing alternatives with different initial costs.']],
    ['Rate of return and incremental comparison','The internal rate of return is the rate that makes net present worth equal zero. When comparing mutually exclusive alternatives, incremental analysis is needed; choosing the largest standalone rate can produce an incorrect decision.',['NPW(i)=ΣFt/(1+i)^t.','IRR solves NPW(i)=0 and may be non-unique for unconventional cash flows.','Compare alternatives using a consistent minimum attractive rate of return and decision rule.']],
    ['Inflation, taxes, and real versus nominal rates','Nominal cash flows should be evaluated with nominal rates; real cash flows with real rates. The relation (1+inom)=(1+ireal)(1+f) links nominal rate, real rate, and inflation f. Tax effects and depreciation can change after-tax cash flows.',['Do not mix constant-purchasing-power estimates with nominal discount rates.','State whether cash flows are before-tax or after-tax.','Include only tax and depreciation treatments appropriate to the jurisdiction and project.']],
    ['Sensitivity and risk','Economic estimates depend on uncertain demand, service life, cost, interest rates, and residual value. Sensitivity analysis varies one or more assumptions to see whether the preferred alternative changes.',['Identify dominant uncertain variables.','Use scenarios or probability distributions when data justify them.','A positive calculated net present worth does not eliminate execution or market risk.']],
    ['Practice and source reading','A project costs ₱50,000 now and returns ₱20,000 at each year-end for 3 years. At 10%, compute NPW=−50,000+20,000/(1.1)+20,000/(1.1²)+20,000/(1.1³)=approximately −₱263.71; under these assumptions it is slightly below zero.',['Check the discounting period and cash-flow timing.','Practice: calculate the future value of ₱5,000 at 8% for 4 years: ₱6,802.44.','Reference: Blank & Tarquin, Engineering Economy, 8th ed., McGraw-Hill, time value and worth analysis; Sullivan, Wicks & Koelling, Engineering Economy, Pearson, economic comparison of alternatives.']]
  ],
  'Linear programming formulation': [
    ['Optimization model and decision variables','Linear programming (LP) selects decision-variable values to maximize or minimize a linear objective while satisfying linear constraints. Variables represent controllable quantities such as production amounts, labor allocation, or shipment quantities.',['Define units and nonnegativity conditions.','The objective and constraints must be linear for a standard LP.','Distinguish decisions from parameters, which are fixed input data.']],
    ['Objective function','The objective function quantifies the goal, such as contribution margin, cost, time, or resource use. For two products, maximize Z=c1x1+c2x2 where cj is contribution per unit and xj is quantity.',['Ensure coefficients use compatible units.','Do not maximize revenue if the actual goal is profit unless costs are accounted for.','State whether the objective is maximize or minimize.']],
    ['Constraints and feasible region','Constraints express limited resources or required performance. A resource limit may be a1x1+a2x2≤b. The feasible region contains all variable combinations satisfying every constraint and variable bound.',['Use ≤ for capacity limits, ≥ for minimum requirements, and = for exact balances.','A point outside any constraint is infeasible.','The intersection of linear half-spaces is convex.']],
    ['Worked formulation: two products','A shop makes tables x and chairs y. Each table uses 4 labor hours and each chair 2; 40 labor hours are available. Each table uses 3 board-feet and each chair 1; 24 board-feet are available. Profit is ₱500/table and ₱200/chair. Maximize Z=500x+200y subject to 4x+2y≤40, 3x+y≤24, x,y≥0.',['Variables: x=tables, y=chairs, both units per planning period.','Labor: 4x+2y≤40. Material: 3x+y≤24.','Objective: maximize Z=500x+200y.']],
    ['Graphical solution for two variables','For a two-variable LP, plot each constraint boundary and identify the feasible polygon. If an optimum exists and the feasible region is bounded, at least one optimal extreme point exists. Evaluate the objective at each feasible corner.',['Labor boundary: 4x+2y=40.','Material boundary: 3x+y=24.','Intersection solves 2x+y=20 and 3x+y=24, giving x=4, y=12.','Profit at intersection: Z=500(4)+200(12)=₱4,400.']],
    ['Slack, surplus, and binding constraints','Slack measures unused capacity in a ≤ constraint; surplus measures excess above a ≥ minimum. A binding constraint holds at equality at the solution. Multiple constraints can bind at an optimum.',['At x=4,y=12, labor use=40 h, so labor is binding.','Material use=24 board-ft, so material is also binding.','Slack has the same units as its resource.']],
    ['Unboundedness, infeasibility, and multiple optima','An LP may be infeasible if no point satisfies all constraints, unbounded if the objective can improve indefinitely, or have multiple optimal points when the objective is parallel to an active boundary edge.',['Check feasibility before interpreting an optimum.','An unbounded result often signals a missing resource or upper-bound constraint.','Multiple optima can represent equally good operating plans under the stated objective.']],
    ['Sensitivity and shadow prices','Sensitivity analysis studies how the optimal objective and solution respond to changes in model coefficients or right-hand-side resource limits. A shadow price estimates the marginal objective improvement from one additional unit of a binding resource within the allowable range.',['Do not extrapolate a shadow price outside its sensitivity range.','A nonbinding constraint generally has zero local shadow price in the standard LP model.','Validate model assumptions before interpreting economic meaning.']],
    ['Implementation and model limitations','LP assumes proportionality, additivity, divisibility, and certainty in the basic formulation. Real operations may require integer variables, nonlinear relations, uncertainty, or time-dependent decisions.',['If products must be whole units, use integer programming.','If setup costs are fixed, a basic continuous LP may be inadequate.','Document data sources and validate the solution with operational constraints.']],
    ['Practice and source reading','Formulate a diet or production problem with at least two decision variables, an objective, resource constraints, and nonnegativity. Solve graphically and test each corner point.',['Practice: maximize 3x+2y subject to x+y≤4, x≤2, y≤3, x,y≥0. Optimum is x=2,y=2 with Z=10.','Explain which constraints bind at the optimum.','Reference: Hillier & Lieberman, Introduction to Operations Research, 11th ed., McGraw-Hill, linear programming; Taha, Operations Research: An Introduction, 10th ed., Pearson, LP formulation and graphical method.']]
  ]
}


function makeLesson(fieldName, subject, topic) {
  const curated = lessonDetails[topic]
  if (curated) return curated

  const subjectName = subject[0]

  const lessonGuides = {
    'CE Project 2': {
      principle: 'A civil engineering project must be based on a clearly defined problem, reliable technical information, appropriate methodology, and verifiable results.',
      formulas: ['Project completion (%) = (Completed work / Total planned work) × 100', 'Schedule variance = Earned Value − Planned Value'],
      example: 'A project team plans 20 activities and completes 15. Completion = (15 / 20) × 100 = 75%. The team should compare actual progress with the approved schedule and investigate delayed activities.'
    },
    'Quantity Surveying': {
      principle: 'Quantity surveying measures construction work from drawings and specifications to establish material quantities, labor requirements, and project costs.',
      formulas: ['Volume = Length × Width × Height', 'Cost = Quantity × Unit Rate', 'Total project cost = Σ (Quantity × Unit Rate)'],
      example: 'A concrete slab measures 8 m × 5 m × 0.15 m. Volume = 8 × 5 × 0.15 = 6 m³. If the assumed concrete rate is ₱5,000/m³, estimated concrete cost = 6 × ₱5,000 = ₱30,000. This excludes reinforcement, formwork, labor, and other applicable costs.'
    },
    'Construction Method and Project Management': {
      principle: 'Construction project management coordinates scope, time, cost, quality, resources, procurement, and risks throughout project execution.',
      formulas: ['Total duration along a path = Sum of activity durations', 'Schedule variance = Earned Value − Planned Value', 'Cost variance = Earned Value − Actual Cost'],
      example: 'Three sequential activities require 3, 5, and 2 days. Their total path duration is 3 + 5 + 2 = 10 days. If these activities form the critical path, a delay in any one can delay project completion.'
    },
    'CE Correlation 2': {
      principle: 'Civil engineering correlation integrates mathematics, mechanics, structures, geotechnics, hydraulics, transportation, and construction into connected engineering solutions.',
      formulas: ['Equilibrium: ΣFx = 0 and ΣFy = 0', 'Normal stress: σ = P/A', 'Flow continuity: Q = AV'],
      example: 'A member carries an axial force of 60 kN over a cross-sectional area of 0.003 m². Stress = 60,000 / 0.003 = 20,000,000 Pa = 20 MPa. The result must be compared with the material properties and applicable design requirements.'
    },
    'Advanced Construction Methods and Equipment': {
      principle: 'Construction equipment and methods are selected by considering site conditions, production requirements, equipment capacity, safety, operating cost, and productivity.',
      formulas: ['Productivity = Output / Time', 'Equipment hourly cost = Ownership cost per hour + Operating cost per hour'],
      example: 'An excavator moves 120 m³ of soil in 4 hours. Productivity = 120 / 4 = 30 m³/hour. Actual production should account for cycle time, operator efficiency, soil conditions, and equipment availability.'
    },
    'Database Management in Construction': {
      principle: 'A construction database organizes project information into structured records so that drawings, materials, workers, costs, equipment, and project activities can be stored and retrieved consistently.',
      formulas: ['Database relationship: Primary Key → Foreign Key', 'Query result = Records satisfying specified conditions'],
      example: 'A materials table may contain material_id, material_name, quantity, and unit_cost. A SQL query such as SELECT material_name, quantity FROM Materials WHERE quantity < 50; retrieves materials with less than 50 units in stock.'
    },
    'Construction Occupational Safety and Health': {
      principle: 'Construction occupational safety and health identifies hazards, evaluates risks, applies control measures, and monitors workplace conditions to prevent injuries and occupational illness.',
      formulas: ['Risk score = Likelihood × Severity', 'Incident rate = (Number of incidents × Standard multiplier) / Total hours worked'],
      example: 'A hazard has a likelihood score of 3 and severity score of 4 using an assumed 1–5 assessment scale. Risk score = 3 × 4 = 12. The organization should apply its risk matrix to determine the required controls and priority.'
    }
  }

  const guide = lessonGuides[subjectName] || {}
  const isQuantity = subjectName === 'Quantity Surveying'
  const isDatabase = subjectName === 'Database Management in Construction'
  const isSafety = subjectName === 'Construction Occupational Safety and Health'

  return {
    title: topic,
    definition: `${topic} is an important area of ${subjectName} within ${fieldName}. It examines the engineering principles, procedures, technical methods, and practical decisions used to solve problems in professional engineering work. ${guide.principle || `The study of ${topic.toLowerCase()} requires understanding its fundamental concepts, governing principles, relevant calculations, and practical applications.`}`,

    objectives: [
      `Explain the fundamental principles of ${topic}.`,
      `Identify important engineering terms, variables, units, and assumptions.`,
      `Apply appropriate methods and calculations to engineering problems.`,
      `Interpret results and relate them to actual engineering practice.`,
      `Recognize relevant safety requirements, limitations, and standards.`
    ],

    concepts: [
      `Introduction: Understand the meaning, purpose, and scope of ${topic}.`,
      `Fundamental principles: Study the physical, mathematical, technical, or management principles governing the subject.`,
      `Engineering variables: Identify known quantities, unknown quantities, units, parameters, and assumptions.`,
      `Methods and procedures: Select a suitable method based on the engineering problem and applicable requirements.`,
      `Analysis and interpretation: Evaluate the result, check its accuracy, and explain its practical significance.`
    ],

    formulas: guide.formulas || [
      'Identify the governing equation appropriate to the engineering problem.',
      'Define each variable and use consistent units.',
      'Check assumptions and applicable engineering standards before calculation.'
    ],

    example: guide.example || `Consider an engineering problem involving ${topic.toLowerCase()}. Begin by identifying the problem, drawing or describing the system, listing the known and unknown quantities, and stating assumptions. Select the appropriate engineering principle, perform the analysis using consistent units, and evaluate whether the result is reasonable. Explain how the result affects engineering design, construction, operation, or safety.`,

    workedSolution: [
      'Step 1 – Understand the problem: Identify what is given and what must be determined.',
      'Step 2 – Identify the principle: Select the appropriate equation, procedure, or engineering method.',
      'Step 3 – State assumptions: Record conditions and limitations that affect the solution.',
      'Step 4 – Solve: Substitute the given values and show calculations with units.',
      'Step 5 – Verify: Check dimensions, arithmetic, assumptions, and physical reasonableness.',
      'Step 6 – Interpret: Explain what the answer means in actual engineering practice.'
    ],

    application: `${topic} is applied in professional civil engineering work involving planning, investigation, analysis, design, construction, inspection, project management, or operation. Engineers must use verified information, relevant Philippine regulations, applicable design codes, and professional judgment.`,

    errors: [
      'Memorizing a formula without understanding when it applies.',
      'Mixing measurement units or forgetting unit conversions.',
      'Ignoring assumptions, limitations, and boundary conditions.',
      'Using incomplete or unreliable project information.',
      'Skipping calculations or failing to verify the final answer.',
      'Ignoring safety requirements and applicable engineering standards.'
    ],

    reviewQuestions: [
      `What is ${topic}, and why is it important in ${subjectName}?`,
      `What fundamental principles govern ${topic}?`,
      'What information and assumptions are needed before solving a related problem?',
      'How is this topic applied in actual engineering projects?',
      'What common mistakes should engineers avoid?'
    ],

    studyNote: isQuantity
      ? 'Always distinguish net quantities, gross quantities, allowances, and wastage. Confirm dimensions from drawings and specifications.'
      : isDatabase
      ? 'Practice database design, primary keys, foreign keys, relationships, and SQL using sample construction project records.'
      : isSafety
      ? 'Use the applicable Philippine OSH requirements and site-specific risk assessment. A calculated risk score does not replace professional safety judgment.'
      : 'Use the applicable engineering codes, standards, verified data, and assumptions for every design or calculation.'
  }
}


const engineeringBooks = {
  'Civil Engineering': [
    'Hibbeler, R. C. Engineering Mechanics: Statics. Pearson.',
    'Hibbeler, R. C. Mechanics of Materials. Pearson.',
    'Nilson, Darwin, and Dolan. Design of Concrete Structures. McGraw-Hill.',
    'McCormac and Brown. Design of Reinforced Concrete. Wiley.',
    'Das, B. M. Principles of Geotechnical Engineering. Cengage.',
    'Chanson, H. The Hydraulics of Open Channel Flow. Elsevier.',
    'Mays, L. W. Water Resources Engineering. Wiley.'
  ],
  'Mechanical Engineering': [
    'Hibbeler, R. C. Engineering Mechanics: Dynamics. Pearson.',
    'Budynas and Nisbett. Shigley’s Mechanical Engineering Design. McGraw-Hill.',
    'Çengel and Boles. Thermodynamics: An Engineering Approach. McGraw-Hill.',
    'Çengel and Cimbala. Fluid Mechanics: Fundamentals and Applications. McGraw-Hill.',
    'Incropera et al. Fundamentals of Heat and Mass Transfer. Wiley.'
  ],
  'Electrical Engineering': [
    'Alexander and Sadiku. Fundamentals of Electric Circuits. McGraw-Hill.',
    'Nilsson and Riedel. Electric Circuits. Pearson.',
    'Chapman, S. J. Electric Machinery Fundamentals. McGraw-Hill.',
    'Glover, Sarma, and Overbye. Power System Analysis and Design. Cengage.'
  ],
  'Electronics Engineering': [
    'Sedra and Smith. Microelectronic Circuits. Oxford University Press.',
    'Boylestad and Nashelsky. Electronic Devices and Circuit Theory. Pearson.',
    'Razavi, B. Fundamentals of Microelectronics. Wiley.',
    'Mano and Ciletti. Digital Design. Pearson.'
  ],
  'Computer Engineering': [
    'Patterson and Hennessy. Computer Organization and Design. Morgan Kaufmann.',
    'Harris and Harris. Digital Design and Computer Architecture. Morgan Kaufmann.',
    'Silberschatz, Galvin, and Gagne. Operating System Concepts. Wiley.',
    'Tanenbaum and Austin. Structured Computer Organization. Pearson.'
  ],
  'Chemical Engineering': [
    'Felder, Rousseau, and Bullard. Elementary Principles of Chemical Processes. Wiley.',
    'Geankoplis. Transport Processes and Separation Process Principles. Prentice Hall.',
    'Fogler, H. S. Elements of Chemical Reaction Engineering. Pearson.',
    'Smith, Van Ness, and Abbott. Introduction to Chemical Engineering Thermodynamics. McGraw-Hill.'
  ],
  'Industrial Engineering': [
    'Niebel and Freivalds. Methods, Standards, and Work Design. McGraw-Hill.',
    'Heizer, Render, and Munson. Operations Management. Pearson.',
    'Montgomery, D. C. Introduction to Statistical Quality Control. Wiley.',
    'Taha, H. A. Operations Research: An Introduction. Pearson.'
  ]
}


const forceSystemsStaticalLessons = [
  {
    heading: '1. What a force system represents',
    body: 'A force system is a collection of forces acting on a particle or body. In engineering statics, the first task is to describe each force by its magnitude, direction, sense, and point or line of application. A force is a vector: changing its direction changes its physical effect even when its magnitude stays the same. The SI unit is the newton (N), where 1 N = 1 kg·m/s².',
    detail: [
      'Distinguish a particle model from a rigid-body model. A particle model neglects body size and rotation; it is useful when all forces can be treated as concurrent at one point. A rigid body model must also account for moments and the locations of force lines of action.',
      'A force is commonly described by magnitude, direction angle, sense (for example, up-right rather than down-left), and point of application. For a force acting along a cable, its line of action follows the cable.',
      'Common force types include applied forces, cable tensions, contact reactions, spring forces, and weight. A cable in an ideal statics model pulls along its length; it does not push.',
      'A free-body diagram is a separate sketch of the isolated body with every external force and couple shown. Internal forces are not drawn on the isolated body unless the body is cut to expose them.',
      'Worked check: a 250 N force directed 30° above the positive x-axis is not equivalent to a 250 N force directed 30° below it. Their vertical components have opposite signs.'
    ]
  },
  {
    heading: '2. Scalars, vectors, and vector notation',
    body: 'A scalar is completely described by magnitude; examples include mass, time, temperature, and energy. A vector requires magnitude and direction; examples include force, displacement, velocity, and moment. In a two-dimensional Cartesian coordinate system, a vector can be represented by its x- and y-components.',
    detail: [
      'Write a force vector as F or as F⃗. Its magnitude is |F| or F. A component such as Fₓ is a signed scalar: positive along +x and negative along −x.',
      'Unit vectors i and j indicate the positive x- and y-directions. In 3D, k indicates +z. Thus F = Fₓi + Fᵧj (+ Fzk).',
      'The magnitude of a 2D vector is F = √(Fₓ² + Fᵧ²). The direction angle from +x is θ = atan2(Fᵧ, Fₓ); use the signs of both components to identify the correct quadrant.',
      'Never add magnitudes alone unless the vectors are collinear and their senses have been handled with signs. Two perpendicular 3 N forces do not produce a 6 N resultant; their resultant magnitude is √(3² + 3²) = 4.24 N.',
      'Dimensional check: every force component and resultant must have units of newtons (N). Angles are dimensionless, usually expressed in degrees or radians.'
    ]
  },
  {
    heading: '3. Resolving a force into rectangular components',
    body: 'When an angle θ is measured counterclockwise from the positive x-axis, the rectangular components are Fₓ = F cos θ and Fᵧ = F sin θ. The signs follow the actual direction of the vector. If the angle is measured from another axis, first identify which side is adjacent and which is opposite; do not apply sine and cosine by memorized position alone.',
    detail: [
      'Formula: Fₓ = F cos θ; Fᵧ = F sin θ, for θ measured from +x. Units: F, Fₓ, and Fᵧ in N; θ in degrees or radians.',
      'For a vector in quadrant II, Fₓ is negative and Fᵧ positive. In quadrant III both are negative. In quadrant IV, Fₓ is positive and Fᵧ negative.',
      'Worked example: F = 600 N at 35° above +x. Fₓ = 600 cos 35° = 491.5 N; Fᵧ = 600 sin 35° = 344.1 N. Therefore F = (491.5 i + 344.1 j) N.',
      'Check: √(491.5² + 344.1²) ≈ 600 N. The recovered direction atan2(344.1, 491.5) ≈ 35°.',
      'If the angle is 25° below the negative x-axis, components are Fₓ = −F cos 25° and Fᵧ = −F sin 25°. Draw a small coordinate sketch before assigning signs.',
      'Common mistake: using F sin θ for the x-component when θ is measured from the x-axis. Another is entering a calculator in radians while the angle is in degrees.'
    ]
  },
  {
    heading: '4. Direction angles and forces along a cable',
    body: 'A force whose line of action is known can be expressed using a unit vector. In 2D, if a cable runs from point A to point B, its direction vector is rAB = (xB − xA)i + (yB − yA)j. The unit vector is uAB = rAB/|rAB|, and a tension T directed from A toward B is F = T uAB.',
    detail: [
      'For a 2D line from A(xA,yA) to B(xB,yB), Δx = xB − xA and Δy = yB − yA. Length L = √(Δx² + Δy²). Unit direction uAB = (Δx/L)i + (Δy/L)j.',
      'Worked example: A(0,0), B(3,4) m. rAB = 3i + 4j m; L = 5 m; uAB = 0.6i + 0.8j. If cable tension is 500 N, F = 300i + 400j N.',
      'The unit vector has no units and magnitude exactly 1. Multiplying it by a force magnitude in N produces force components in N.',
      'Direction matters: uAB points from A to B, while uBA = −uAB. If the force on the isolated joint acts toward B, use the correct direction for that joint.',
      'For 3D, include Δz and L = √(Δx² + Δy² + Δz²); the direction cosines are Δx/L, Δy/L, and Δz/L.'
    ]
  },
  {
    heading: '5. Adding concurrent forces by components',
    body: 'Forces acting through one common point are concurrent. Their resultant is the vector sum of all forces. Resolve each force into the same coordinate axes, add x-components algebraically, and add y-components algebraically.',
    detail: [
      'ΣFₓ = F₁ₓ + F₂ₓ + … and ΣFᵧ = F₁ᵧ + F₂ᵧ + …. The resultant is R = (ΣFₓ)i + (ΣFᵧ)j.',
      'Magnitude: R = √[(ΣFₓ)² + (ΣFᵧ)²]. Direction: θ = atan2(ΣFᵧ, ΣFₓ), measured from +x.',
      'Worked example: F₁ = 100 N at 0°; F₂ = 80 N at 90°; F₃ = 50 N at 180°. ΣFₓ = 100 − 50 = 50 N; ΣFᵧ = 80 N.',
      'R = √(50² + 80²) = 94.34 N. θ = atan2(80,50) = 58.0° above +x.',
      'Check the resultant direction against the component signs. Since both sums are positive, the resultant must lie in quadrant I.',
      'The parallelogram law and triangle law are graphical vector-addition methods. They are useful for visualization, while component addition is generally more precise for numerical work.'
    ]
  },
  {
    heading: '6. Resultant and equilibrant',
    body: 'The resultant R is the single vector that has the same combined effect as the original concurrent force system on a particle. The equilibrant E has the same magnitude as R but acts in the opposite direction, so R + E = 0.',
    detail: [
      'If R = Rₓi + Rᵧj, then E = −R = −Rₓi − Rᵧj. Its magnitude equals |R| and its direction differs by 180°.',
      'Continuing the previous example, R = 50i + 80j N. Therefore E = −50i − 80j N, with magnitude 94.34 N and direction 238.0° measured counterclockwise from +x.',
      'A zero resultant means the concurrent force system is in translational equilibrium: ΣFₓ = 0 and ΣFᵧ = 0. This condition alone is sufficient for a particle model, not for a general rigid body.',
      'If a problem asks for the force required to hold a ring or pin in equilibrium, the required force is the equilibrant of the other applied forces.',
      'Do not confuse resultant and equilibrant: the resultant describes the combined applied forces; the equilibrant is the balancing force that makes the total zero.'
    ]
  },
  {
    heading: '7. Three-dimensional force components',
    body: 'In three dimensions, a force is represented by three mutually perpendicular components. A force vector is F = Fₓi + Fᵧj + Fzk, and its magnitude is √(Fₓ² + Fᵧ² + Fz²). When a force direction is specified by two points, form the 3D position vector and divide by its length to obtain a unit vector.',
    detail: [
      'For points A(xA,yA,zA) and B(xB,yB,zB), rAB = Δx i + Δy j + Δz k and L = √(Δx² + Δy² + Δz²).',
      'The unit vector is uAB = rAB/L. A force of magnitude F along AB is F = F uAB.',
      'Worked example: rAB = 2i + 3j + 6k m. L = √(4+9+36) = 7 m. For T = 700 N, F = 700(2/7 i + 3/7 j + 6/7 k) = 200i + 300j + 600k N.',
      'Magnitude check: √(200² + 300² + 600²) = 700 N.',
      'Direction angles α, β, γ with the positive x, y, z axes satisfy cos α = Fₓ/F, cos β = Fᵧ/F, cos γ = Fz/F and cos²α + cos²β + cos²γ = 1.',
      'A negative component is valid and indicates a direction opposite the positive coordinate axis.'
    ]
  },
  {
    heading: '8. Dot product, projection, and angle between vectors',
    body: 'The dot product of vectors A and B is A·B = |A||B|cos θ. In Cartesian form, A·B = AxBx + AyBy (+ AzBz). It produces a scalar and can be used to determine the angle between vectors or the component of one vector along another.',
    detail: [
      'Angle formula: cos θ = (A·B)/(|A||B|), so θ = cos⁻¹[(A·B)/(|A||B|)]. Use the calculator’s inverse cosine and check that rounding has not moved the ratio outside −1 to +1.',
      'Scalar projection of A onto the direction of B is A·uB, where uB = B/|B|. Vector projection is (A·uB)uB.',
      'Worked example: A = 3i + 4j and B = 4i − 3j. A·B = 3(4) + 4(−3) = 0, so the vectors are perpendicular (90°).',
      'The dot product is positive for an acute angle, zero for a right angle, and negative for an obtuse angle.',
      'Units: if A and B are forces in N, A·B has units N². A dot product used for work has force multiplied by displacement, giving N·m = J.',
      'Do not confuse dot product with cross product. Dot product returns a scalar; cross product returns a vector perpendicular to the two input vectors.'
    ]
  },
  {
    heading: '9. Mixed worked problem and solution method',
    body: 'A good force-system solution begins with a sketch and a declared coordinate system. Each force is resolved independently, then components are summed. This method reduces sign errors and makes the final magnitude and direction easy to verify.',
    detail: [
      'Problem: A bracket pin is pulled by three concurrent cables. F₁ = 400 N at 20° above +x; F₂ = 250 N at 40° above −x; F₃ = 180 N vertically downward. Determine the resultant.',
      'Resolve F₁: F₁x = 400cos20° = 375.9 N; F₁y = 400sin20° = 136.8 N.',
      'Resolve F₂: F₂x = −250cos40° = −191.5 N; F₂y = 250sin40° = 160.7 N.',
      'Resolve F₃: F₃x = 0 N; F₃y = −180 N.',
      'Sum: Rx = 375.9 − 191.5 = 184.4 N; Ry = 136.8 + 160.7 − 180 = 117.5 N.',
      'Magnitude: R = √(184.4² + 117.5²) ≈ 218.6 N. Direction: θ = atan2(117.5,184.4) ≈ 32.5° above +x.',
      'Final check: both resultant components are positive, so quadrant I is correct. Small differences may occur from rounding intermediate trigonometric values.'
    ]
  },
  {
    heading: '10. Knowledge check, practice, and textbook study plan',
    body: 'You should now be able to identify vector quantities, resolve forces, form unit vectors, add concurrent forces, and calculate a resultant. The next step is independent practice: draw each force system, show signs and units, and verify the resultant by recomputing its magnitude and direction.',
    detail: [
      'Concept check 1: What information is required to describe a force completely? Answer: magnitude, direction and sense, and point or line of application.',
      'Concept check 2: A 100 N force is directed 60° below +x. Answer: Fx = 50 N and Fy = −86.6 N.',
      'Practice 1: Resolve 750 N at 125° from +x. Answer: Fx ≈ −430.2 N; Fy ≈ 614.4 N.',
      'Practice 2: Add 120i + 50j N and −40i + 90j N. Answer: R = 80i + 140j N; |R| ≈ 161.2 N; θ ≈ 60.3°.',
      'Practice 3: A cable runs from A(1,2,0) m to B(4,6,12) m and carries 260 N tension. Answer: rAB = 3i + 4j + 12k m, L = 13 m, F = 60i + 80j + 240k N.',
      'Self-check rubric: include a sketch, coordinate axes, force components, signed summations, magnitude, direction quadrant, units, and a brief physical interpretation.',
      'Textbook study: Hibbeler, Engineering Mechanics: Statics, 15th ed., Chapter 2 “Force Vectors” (especially vector operations, force addition, Cartesian vectors, position vectors, and dot product). Then study Chapter 3 for particle equilibrium and Chapter 4 for force-system resultants.',
      'Second explanation and extra practice: Beer, Johnston, Mazurek et al., Vector Mechanics for Engineers: Statics, 12th ed., Chapters 1–2. Use the publisher’s table of contents to match the chapter sequence to your edition.'
    ]
  }
]

const equilibriumParticleLessons = [
  { heading: '1. Meaning of particle equilibrium', body: 'A particle is in equilibrium when the vector sum of all external forces acting on it is zero. In a planar problem this requires both horizontal and vertical force sums to vanish. The particle idealization is appropriate when the body dimensions and possible rotation are not relevant to the question.', detail: ['Equilibrium condition: ΣF = 0. In 2D: ΣFx = 0 and ΣFy = 0. In 3D: ΣFx = ΣFy = ΣFz = 0.', 'A zero resultant means no translational acceleration according to Newton’s second law, ΣF = ma, when a = 0.', 'The particle model cannot determine a body’s rotational equilibrium or internal stress distribution.', 'Draw the isolated particle and show every external force: applied loads, weight, cable tensions, spring forces, and contact reactions.', 'Example: a 10 kg suspended lamp has weight W = mg = 10(9.81) = 98.1 N downward. The supporting vertical cable tension must be 98.1 N upward for equilibrium.'] },
  { heading: '2. Free-body diagrams and force identification', body: 'A free-body diagram (FBD) isolates the particle from its surroundings and replaces each removed contact or connection with the force it exerts. Correct force identification is usually more important than algebraic manipulation.', detail: ['Choose the particle or pin to isolate; sketch it clearly and separate it from the surrounding structure.', 'Draw known applied forces in their actual directions. Draw cable tension away from the particle along the cable.', 'For a smooth contact, the normal reaction is perpendicular to the contacting surface. For a rough contact, friction acts tangent to the surface and opposes impending or relative motion.', 'Show weight through the center of gravity; for a particle model it is applied at the particle location.', 'Label unknown magnitudes symbolically. If an unknown direction is uncertain, assume a direction; a negative solution indicates the opposite direction.', 'Do not draw action-reaction pairs on the same isolated particle. They act on different bodies.'] },
  { heading: '3. Cartesian equilibrium equations', body: 'Resolve every force into components along one consistent coordinate system. Equilibrium is satisfied when the signed component sums are independently zero.', detail: ['For a force F at angle θ from +x: Fx = F cos θ and Fy = F sin θ; assign signs from the actual quadrant.', 'Write ΣFx = 0 and ΣFy = 0 before substituting numbers. These are two independent scalar equations in a 2D particle problem.', 'For 3D, include ΣFz = 0. Use direction cosines or a unit vector for forces whose directions are defined by geometry.', 'Worked example: a 200 N force acts right and a 120 N force acts upward. A third force required for equilibrium is F3 = −200i −120j N.', 'Its magnitude is √(200² + 120²) = 233.2 N. Its direction is 31.0° below the negative x-axis (or 211.0° counterclockwise from +x).', 'Check by adding components: 200 − 200 = 0 N and 120 − 120 = 0 N.'] },
  { heading: '4. Two-force and three-force particle systems', body: 'A particle acted on by two forces can be in equilibrium only when the forces are equal in magnitude, opposite in direction, and collinear. For three concurrent forces in a plane, the force triangle or Lami’s theorem may be used when the geometry is suitable.', detail: ['Two-force equilibrium: F1 + F2 = 0, therefore F2 = −F1.', 'Three-force equilibrium can be solved with x-y components or a closed force triangle.', 'Lami’s theorem: F1/sin α = F2/sin β = F3/sin γ, where each angle is the included angle between the other two forces. Use only for exactly three concurrent, coplanar forces in equilibrium.', 'Example: three concurrent forces have magnitudes 100 N, 150 N, and unknown T. If the angles opposite them are 30°, 60°, and 90°, Lami gives T = 150 sin 90° / sin 60° = 173.2 N only when the stated angle pairing is correct.', 'Always draw the force triangle and verify which angle is opposite each force; incorrect angle pairing is a common source of error.'] },
  { heading: '5. Cable tensions and geometric direction', body: 'An ideal flexible cable carries tension along its own axis and pulls on the attached particle. The direction is found from cable geometry, then the unknown tension magnitudes are solved from equilibrium.', detail: ['For endpoints A(xA,yA) and B(xB,yB), form rAB = (xB−xA)i + (yB−yA)j.', 'Cable length L = √[(xB−xA)²+(yB−yA)²]; unit vector uAB = rAB/L.', 'Cable force on the particle is T u, where T is a nonnegative tension magnitude in newtons.', 'Worked example: a cable from O(0,0) to A(3,4) has unit direction 0.6i + 0.8j. A 500 N tension therefore has components 300 N right and 400 N up.', 'For a joint supported by two cables and a weight, write two component equations and solve the two unknown tensions simultaneously.', 'A cable cannot sustain compression in the ideal cable model; a negative computed tension means the assumed arrangement or direction is physically inconsistent.'] },
  { heading: '6. Springs and inclined-plane equilibrium', body: 'A linear spring exerts a force proportional to its change in length within its linear operating range. On an inclined plane, resolve weight into components parallel and perpendicular to the plane.', detail: ['Hooke’s law for an ideal linear spring: Fs = kx, where k is stiffness in N/m and x is extension or compression in m from the undeformed length.', 'Spring force acts along the spring and opposes the deformation from its natural length.', 'For a block on a plane inclined at angle θ, weight components are W sin θ parallel down the plane and W cos θ normal into the plane.', 'For a smooth plane with a cable parallel to the plane, equilibrium gives T = W sin θ and N = W cos θ.', 'Example: W = 500 N on a smooth 30° incline. T = 500 sin30° = 250 N; N = 500 cos30° = 433 N.', 'If friction is present, include a tangential friction force and use the correct impending-motion or static-friction condition.'] },
  { heading: '7. Friction and impending motion', body: 'Static friction adjusts as needed up to a limiting value. At impending slip, the limiting static-friction magnitude is Fmax = μsN. During sliding, a kinetic-friction model often uses Fk = μkN.', detail: ['Static friction satisfies 0 ≤ Fs ≤ μsN; it is not automatically equal to μsN.', 'At impending motion, Fs = μsN and acts opposite the direction the surfaces are about to move relative to each other.', 'Kinetic friction is commonly modeled as Fk = μkN during sliding; μk is often less than μs, but use measured or specified values.', 'On a horizontal surface, N = W only when no other force has a vertical component and there is no vertical acceleration.', 'Example: a 200 N block on a horizontal floor has μs = 0.30. The maximum static friction is 0.30(200) = 60 N. A 40 N horizontal pull can be resisted without sliding; a 70 N pull exceeds the static limit.', 'Do not assume friction direction from the applied force alone; determine the impending or actual relative motion first.'] },
  { heading: '8. Solving simultaneous equilibrium problems', body: 'Many particle problems require solving two or three simultaneous equations for unknown forces. A disciplined sequence reduces sign errors and exposes physically impossible results.', detail: ['Step 1: isolate the particle and draw the FBD.', 'Step 2: choose axes that simplify the geometry, often parallel and perpendicular to a surface.', 'Step 3: express angled forces using components or unit vectors.', 'Step 4: write all independent equilibrium equations symbolically.', 'Step 5: solve algebraically, then substitute values with units.', 'Step 6: check force balance, signs, cable tension positivity, and physical plausibility.', 'If there are more unknowns than independent equations, the problem needs additional geometric, constitutive, or compatibility information; do not invent an extra equation.'] },
  { heading: '9. Three-dimensional particle equilibrium', body: 'A 3D particle is in equilibrium when the sum of force components along all three mutually perpendicular axes is zero. Cable forces are often represented with 3D unit vectors.', detail: ['For a cable from A to B, rAB = Δx i + Δy j + Δz k and L = √(Δx²+Δy²+Δz²).', 'The unit vector is uAB = rAB/L and cable force is T uAB.', 'Write ΣFx = 0, ΣFy = 0, and ΣFz = 0. Three independent equations can solve up to three independent scalar unknowns.', 'Example: a cable direction vector 2i+3j+6k has length 7, so its unit vector is (2/7)i+(3/7)j+(6/7)k.', 'For T = 700 N, components are 200i + 300j + 600k N. The component magnitude check returns 700 N.', 'Direction cosines must satisfy cos²α + cos²β + cos²γ = 1.'] },
  { heading: '10. Knowledge check, design limits, and textbook reading', body: 'Particle equilibrium is a foundational model for joints, rings, pins, cable junctions, and simplified force-transfer problems. Correct use requires a defensible free-body diagram and a model appropriate to the physical system.', detail: ['Question 1: A 300 N force acts at 60° above +x. Components: Fx = 150 N; Fy = 259.8 N.', 'Question 2: A 400 N weight rests on a smooth 25° incline and is held by a cable parallel to the plane. T = 400 sin25° = 169.0 N; N = 400 cos25° = 362.5 N.', 'Question 3: A horizontal 50 N pull acts on a 100 N block with μs = 0.60. Since 50 N < 60 N maximum static friction, the block can remain at rest; actual friction is 50 N.', 'Question 4: Why is ΣF = 0 insufficient for a general rigid body? Because rotational equilibrium also requires ΣM = 0.', 'Textbook reading: Hibbeler, Engineering Mechanics: Statics, 15th ed., Chapter 3, Equilibrium of a Particle; review Chapter 2, Force Vectors, first.', 'Additional reference: Beer, Johnston, Mazurek et al., Vector Mechanics for Engineers: Statics, 12th ed., section on equilibrium of particles. Match section numbering to your edition.', 'Limit: ideal cables, friction laws, and springs are simplified models. Real structures require member, connection, deformation, stability, code, and safety checks by qualified engineers.'] }
]


const momentsCouplesLessons = [
  { heading: '1. Moment of a force: meaning and physical effect', body: 'A force can cause translation and rotation. The moment of a force about a point measures its tendency to rotate a body about that point. In planar statics, the magnitude is M = Fd, where F is the force magnitude and d is the perpendicular distance from the reference point to the force line of action. The SI unit is newton-metre (N·m).', detail: ['A moment is always defined relative to a reference point or axis. The same force can have different moments about different points.', 'The perpendicular distance is the shortest distance from the reference point to the infinite line of action of the force—not necessarily the distance to the point where the force is applied.', 'A force whose line of action passes through the reference point has zero moment about that point.', 'Worked example: a 150 N force has a perpendicular lever arm of 0.40 m about point O. M_O = 150(0.40) = 60 N·m.', 'Moment is not the same physical quantity as energy, even though both use dimensions equivalent to N·m. Use N·m for moment and J for energy.'] },
  { heading: '2. Clockwise and counterclockwise sign convention', body: 'For a two-dimensional problem, choose a sign convention and apply it consistently. A common convention is counterclockwise positive and clockwise negative. The sign describes the rotational tendency about the chosen point.', detail: ['Sketch the body and imagine the rotation that the force would cause if the body were free to rotate about the reference point.', 'For the common convention: counterclockwise moment is positive; clockwise moment is negative.', 'If a force tends to rotate a body clockwise about O, write its moment as negative even if the force components themselves are positive.', 'Worked example: a 100 N downward force acts 0.30 m to the right of O. It tends to rotate clockwise, so M_O = −100(0.30) = −30 N·m.', 'The opposite convention is also valid. Never mix conventions within one equation.'] },
  { heading: '3. Moment using force components in 2D', body: 'A force can be resolved into perpendicular Cartesian components. For a force applied at position (x,y) relative to O, with components Fx and Fy, the scalar out-of-plane moment is M_O = xFy − yFx. This expression is the z-component of the cross product r × F.', detail: ['Use x and y as signed coordinates in metres and Fx and Fy as signed force components in newtons.', 'M_O = xFy − yFx has units N·m. Positive values are counterclockwise under the usual convention.', 'Worked example: r = (2i + 1j) m and F = (30i − 40j) N. M_O = 2(−40) − 1(30) = −110 N·m, clockwise.', 'The horizontal component contributes through the vertical offset y; the vertical component contributes through the horizontal offset x.', 'This component method avoids searching visually for the perpendicular distance, especially when the force is oblique.'] },
  { heading: '4. Varignon’s theorem', body: 'Varignon’s theorem states that the moment of a force about a point equals the sum of the moments of its components about that same point. It also allows the moment of a system of forces to be found by summing individual moments.', detail: ['For F = Fx i + Fy j, M_O(F) = M_O(Fx) + M_O(Fy).', 'For multiple forces, M_O,total = Σ(x_i Fy_i − y_i Fx_i) in a planar Cartesian system.', 'Worked example: at r = (2,1) m, F = (30,−40) N. The x-component contributes −30 N·m; the y-component contributes −80 N·m; total = −110 N·m.', 'Varignon’s theorem is useful when a force has awkward geometry but its components have simple perpendicular distances.', 'Do not add unsigned moment magnitudes; retain the chosen sign convention.'] },
  { heading: '5. Moment about an axis and 3D cross product', body: 'In three dimensions, the moment vector of a force about point O is M_O = r × F. Here r is the position vector from O to any point on the force line of action, and F is the force vector. The result is a vector perpendicular to the plane containing r and F.', detail: ['Let r = x i + y j + z k and F = Fx i + Fy j + Fz k. Then M = (yFz − zFy)i + (zFx − xFz)j + (xFy − yFx)k.', 'The right-hand rule determines the direction of the moment vector.', 'The magnitude is |M| = |r||F|sinθ, where θ is the included angle between r and F.', 'Moment about a specified axis is the scalar projection M_axis = u_axis · M, where u_axis is a unit vector along that axis.', 'Use a position vector to a point on the force line of action; moving the point along that same line does not change the moment about O.'] },
  { heading: '6. Couples: a pure rotational effect', body: 'A couple consists of two equal, opposite, parallel forces whose lines of action are separated by a perpendicular distance. The resultant force is zero, but the net moment is nonzero. A couple produces a pure rotational tendency.', detail: ['The couple-moment magnitude is Mc = Fd, where d is the perpendicular separation between the two force lines.', 'The couple moment is a free vector: its external effect on a rigid body is independent of the reference point.', 'Worked example: two 250 N forces form a couple with perpendicular separation 0.18 m. Mc = 250(0.18) = 45 N·m.', 'The forces must be equal and opposite and parallel for a pure couple. If their magnitudes differ, the system also has a nonzero resultant force.', 'Examples include turning a steering wheel with two hands and applying a wrench force pair.'] },
  { heading: '7. Equivalent force-couple systems', body: 'A force acting at one point on a rigid body can be moved to another reference point if an additional couple moment is included. This creates an equivalent force-couple system with the same external effect on the rigid body.', detail: ['When moving a force F from point A to point O, retain the same force at O and add M_O = r_OA × F, where r_OA is from O to A.', 'The added couple accounts for the rotational effect lost when the force application point is shifted.', 'Worked example: a 400 N vertical downward force acts 0.25 m to the right of O. Moving it to O requires a clockwise couple of 100 N·m.', 'Equivalent systems must preserve both the resultant force and the resultant moment.', 'This method is used to simplify loading diagrams and reduce distributed or offset loading to a force-couple representation.'] },
  { heading: '8. Resultant moment of a force system', body: 'For a rigid body in a plane, the resultant moment about O is the algebraic sum of the moments of all external forces and applied couples about O. This quantity is needed together with the resultant force to describe the external loading.', detail: ['ΣM_O = Σ(x_i Fy_i − y_i Fx_i) + ΣMc for planar systems.', 'Applied couples are included directly with their signs; they do not require a lever arm.', 'Worked example: a +80 N·m counterclockwise couple, a −35 N·m clockwise force moment, and a +20 N·m force moment give ΣM = +65 N·m.', 'Choose a reference point that eliminates as many unknown force moments as possible when solving equilibrium problems.', 'A zero resultant moment about one point, by itself, does not establish full equilibrium unless the resultant force is also zero.'] },
  { heading: '9. Worked applications and common calculation checks', body: 'Moment calculations appear in beams, brackets, levers, frames, lifting devices, and machine components. The most reliable approach is to draw the body, select a reference point, establish signs, and use either perpendicular distances or the cross product.', detail: ['Example: a horizontal 500 N force acts at a point 0.60 m above O. Its moment magnitude is 500(0.60) = 300 N·m; determine the sign from the rotation sense.', 'Example: a 200 N force acts at 30° below +x at position r = (0.4i + 0.2j) m. Fx = 173.2 N, Fy = −100 N. M_O = 0.4(−100) − 0.2(173.2) = −74.64 N·m.', 'Check dimensions: metre multiplied by newton gives N·m.', 'Check limiting cases: if the line of action passes through O, the computed moment must be zero.', 'Common errors: using the slanted distance instead of perpendicular distance, reversing the position vector, dropping negative component signs, and confusing force moment with a couple.'] },
  { heading: '10. Knowledge check, design relevance, and textbook reading', body: 'Moments and couples are central to rigid-body equilibrium and structural analysis. They quantify rotational effects but do not alone establish strength, stiffness, stability, or code compliance.', detail: ['Question 1: A 120 N force has a perpendicular arm of 0.5 m. Moment magnitude = 60 N·m.', 'Question 2: A 60 N downward force acts 2 m right of O. With counterclockwise positive, M_O = −120 N·m.', 'Question 3: r = (1i + 2j) m and F = (10i + 5j) N. M_O = 1(5) − 2(10) = −15 N·m.', 'Question 4: A couple has two 80 N forces separated by 0.3 m. Its magnitude is 24 N·m and its resultant force is zero.', 'Textbook reading: Hibbeler, Engineering Mechanics: Statics, 15th ed., chapter titled Force System Resultants; consult the section on moment of a force, cross products, couples, and equivalent systems. Chapter numbering can differ by edition/format.', 'Additional reference: Beer, Johnston, Mazurek et al., Vector Mechanics for Engineers: Statics, 12th ed., sections on moments, couples, and equivalent systems of forces.', 'For real structural design, use applicable load combinations, material and connection checks, relevant codes, and qualified engineering review.'] }
]


const staticsExpansionBooks = {
  'Friction': [
    'Hibbeler, R. C. Engineering Mechanics: Statics, 15th ed., Pearson. Read the sections on dry friction, wedges, screws, and belt friction (section numbering varies by edition).',
    'Beer, F. P., Johnston, E. R., Mazurek, D. F., et al. Vector Mechanics for Engineers: Statics, 12th ed., McGraw-Hill. Read the chapter/sections on friction and applications.'
  ],
  'Centroids of lines and areas': [
    'Hibbeler, R. C. Engineering Mechanics: Statics, 15th ed., Pearson. Read the sections on center of gravity, center of mass, and centroids of composite bodies.',
    'Beer, F. P., Johnston, E. R., Mazurek, D. F., et al. Vector Mechanics for Engineers: Statics, 12th ed., McGraw-Hill. Read the sections on centroids and centers of gravity.'
  ],
  'Center of gravity and mass centers': [
    'Hibbeler, R. C. Engineering Mechanics: Statics, 15th ed., Pearson. Read the sections on centers of gravity, centers of mass, and composite bodies.',
    'Meriam, J. L., Kraige, L. G., and Bolton, J. N. Engineering Mechanics: Statics, 9th ed., Wiley. Read the sections on distributed forces and centroids.'
  ],
  'Distributed loads and equivalent resultants': [
    'Hibbeler, R. C. Engineering Mechanics: Statics, 15th ed., Pearson. Read the sections on distributed force systems and equivalent resultants.',
    'Beer, F. P., Johnston, E. R., Mazurek, D. F., et al. Vector Mechanics for Engineers: Statics, 12th ed., McGraw-Hill. Read the sections on distributed loads and force-system resultants.'
  ],
  'Trusses': [
    'Hibbeler, R. C. Structural Analysis, 10th ed., Pearson. Read the chapters on plane trusses, method of joints, and method of sections.',
    'Hibbeler, R. C. Engineering Mechanics: Statics, 15th ed., Pearson. Read the sections on simple trusses and analysis of structures.'
  ]

  ,
  'Frames and machines': [
    'Hibbeler, R. C. Engineering Mechanics: Statics, 15th ed., Pearson. Sections on frames and machines and analysis of structures.',
    'Beer, Johnston, Mazurek et al. Vector Mechanics for Engineers: Statics, 12th ed., McGraw-Hill. Sections on rigid bodies and internal forces.'
  ],
  'Internal forces in members': [
    'Hibbeler, R. C. Engineering Mechanics: Statics, 15th ed., Pearson. Sections on internal forces and distributed loading.',
    'Gere, J. M. and Goodno, B. J. Mechanics of Materials, 9th ed., Cengage. Chapters on loadings, shear force, and bending moment.'
  ],
  'Shear-force and bending-moment diagrams': [
    'Hibbeler, R. C. Engineering Mechanics: Statics, 15th ed., Pearson. Sections on shear and moment diagrams.',
    'Gere, J. M. and Goodno, B. J. Mechanics of Materials, 9th ed., Cengage. Beam shear and bending chapters.'
  ],
  'Area moments of inertia': [
    'Hibbeler, R. C. Engineering Mechanics: Statics, 15th ed., Pearson. Sections on moments of inertia of areas.',
    'Gere, J. M. and Goodno, B. J. Mechanics of Materials, 9th ed., Cengage. Sections on geometric properties of sections.'
  ],
  'Principle of virtual work': [
    'Hibbeler, R. C. Engineering Mechanics: Statics, 15th ed., Pearson. Sections on virtual work.',
    'Beer, Johnston, Mazurek et al. Vector Mechanics for Engineers: Statics, 12th ed., McGraw-Hill. Sections on virtual work and potential energy.'
  ]

}

function staticsExpansionLessons(topic) {
  const common = {
    'Friction': [
      ['Friction model and contact forces', 'Dry friction is a tangential contact force that opposes relative sliding or the tendency to slide between contacting surfaces. The normal reaction N acts perpendicular to the contact surface. In the Coulomb model, friction is bounded by a coefficient times the normal force.', ['Static friction is self-adjusting: 0 ≤ Fₛ ≤ μₛN. It is not automatically μₛN.', 'At impending slip, Fₛ,max = μₛN. During sliding, the simple kinetic model is Fₖ = μₖN.', 'N is measured in newtons (N); μₛ and μₖ are dimensionless. The model is an approximation for dry contact.', 'Draw the free-body diagram and show N perpendicular to the surface and friction tangent to it.']],
      ['Static versus kinetic friction', 'Static friction prevents relative motion while the contact remains stuck; kinetic friction acts after sliding begins. The coefficients depend on the material pair, surface condition, lubrication, temperature, and test method.', ['A 300 N block on a level floor with μₛ = 0.40 has Fₛ,max = 120 N if N = 300 N.', 'A 70 N horizontal pull can be balanced by 70 N static friction; the block does not necessarily experience 120 N friction.', 'If the block slides and μₖ = 0.30, the kinetic model gives Fₖ = 90 N for N = 300 N.', 'Do not assume μₖ is always a fixed universal value; use supplied or experimentally justified data.']],
      ['Inclined-plane friction', 'For a block on an incline of angle θ, resolve weight W into W sinθ down the plane and W cosθ normal to the plane. If no other force has a normal component, N = W cosθ.', ['For impending downward motion, friction acts up the plane; at impending slip Fₛ = μₛN.', 'At the limiting angle of repose, tan θₘ = μₛ for a block just about to slide on a simple incline.', 'Example: W = 500 N, θ = 20°, μₛ = 0.30. N = 500cos20° = 469.8 N; Fₛ,max = 140.9 N; downslope weight = 171.0 N, so rest is not possible without another restraint.', 'Friction direction must oppose impending relative motion, not simply oppose the direction of the applied force.']],
      ['Wedges and force transmission', 'A wedge converts a horizontal or vertical applied force into a larger force in another direction. Its analysis uses equilibrium of each isolated body and friction forces at each contact interface.', ['Draw separate free-body diagrams for the wedge and the body being lifted or moved.', 'At each rough interface, identify the impending relative motion before assigning the friction direction.', 'Use F = μₛN only at an interface that is at impending slip; otherwise static friction is an unknown bounded by that limit.', 'Wedge angle, contact geometry, and friction at all interfaces affect the required effort; there is no single universal wedge formula.']],
      ['Screw friction and power screws', 'A power screw converts torque into axial force. Thread friction and collar friction oppose motion and reduce mechanical efficiency relative to an ideal frictionless screw.', ['For a square-thread screw, lead angle λ is defined by tan λ = lead/(πdₘ), where dₘ is mean thread diameter.', 'A simplified thread-friction model uses friction angle φ = tan⁻¹ μ; self-locking behavior depends on the lead angle and friction conditions.', 'Torque calculations must distinguish raising from lowering the load and account for collar friction when specified.', 'Use manufacturer data and design standards for real lifting devices; screw-jack equations are idealized models.']],
      ['Belt friction', 'A flexible belt wrapped around a drum develops different tensions on its tight and slack sides. Under the impending-slip capstan model, the tension ratio depends exponentially on the wrap angle.', ['T₁/T₂ = e^(μθ), where T₁ is tight-side tension, T₂ slack-side tension, μ is the friction coefficient, and θ is wrap angle in radians.', 'Example: μ = 0.25 and θ = π rad gives T₁/T₂ = e^(0.25π) ≈ 2.19 at impending slip.', 'The wrap angle must be in radians in the exponential relation.', 'The capstan equation assumes a flexible belt, uniform friction coefficient, and impending slip; pulley geometry and belt stiffness can require more detailed models.']],
      ['Multiple-contact friction systems', 'For connected bodies, each contact has its own normal and friction force. Equilibrium equations must be written for each body, with action-reaction pairs equal and opposite at shared interfaces.', ['Create one free-body diagram per body, including pin forces, applied loads, weight, normal reactions, and friction.', 'Use Newton’s third law to relate the contact forces on the two bodies.', 'Check whether each contact is sticking, impending slip, or sliding; the correct friction relation depends on the state.', 'Count unknowns and independent equilibrium equations before solving; additional compatibility or motion information may be needed.']],
      ['Friction cones and impending motion', 'In three dimensions, the resultant contact force lies within a friction cone for sticking contact. At impending slip it lies on the cone boundary, where the tangential component reaches μₛN.', ['The friction angle is φ = tan⁻¹ μₛ.', 'For a 2D contact, the resultant reaction R has components N and F; at limiting friction, tan φ = F/N = μₛ.', 'Inside the friction cone, static equilibrium is possible; on the boundary, impending slip occurs; outside it, the assumed sticking state is impossible.', 'This geometric model is useful for checking contact-force direction but does not replace a full contact or wear analysis.']],
      ['Worked design-style example and checks', 'A 200 N crate rests on a 15° incline. Determine whether it can remain at rest if μₛ = 0.25 and no other force acts.', ['Normal reaction: N = Wcos15° = 200(0.9659) = 193.2 N.', 'Downslope component: Wsin15° = 200(0.2588) = 51.76 N.', 'Maximum static friction: μₛN = 0.25(193.2) = 48.30 N. Since 51.76 N > 48.30 N, static equilibrium is not possible under this model.', 'The crate will tend to slide down. A retaining force or a larger friction capacity is required; do not infer a safe restraint design from this simple example alone.']],
      ['Practice, limitations, and textbook reading', 'Use friction equations only after defining the contact state and the likely relative motion. Real friction is affected by surface roughness, contamination, wear, pressure, speed, temperature, and lubrication.', ['Practice: W = 400 N on a level surface, μₛ = 0.35. Maximum static friction = 140 N. A 100 N pull can be resisted; a 160 N pull exceeds the static limit.', 'Practice: μ = 0.20, belt wrap θ = 180°. T₁/T₂ = e^(0.2π) ≈ 1.87 at impending slip.', 'Common errors: setting static friction equal to μₛN in every case; using degrees in the capstan equation; choosing friction direction without checking impending motion.', 'Read the listed Hibbeler and Beer friction sections; compare assumptions and solve end-of-section problems.']]
    ],
    'Centroids of lines and areas': [
      ['Centroid definition and first moments', 'The centroid is the geometric center of a line, area, or volume. For a uniform thin plate of constant density and thickness, its centroid coincides with its center of mass.', ['For a plane area A, x̄ = (1/A)∫x dA and ȳ = (1/A)∫y dA.', 'First moments are Qy = ∫x dA and Qx = ∫y dA; units are m³ for area first moments.', 'The centroid may lie outside the material region for a concave shape.', 'The centroid depends on geometry, not on gravitational acceleration.']],
      ['Centroids of standard shapes', 'Common standard-area centroids can be used as building blocks for composite sections. Rectangles, triangles, circles, and semicircles have well-known centroid locations.', ['Rectangle b×h: centroid at (b/2,h/2) from a corner.', 'Triangle: centroid lies one-third of the altitude from the base (or two-thirds from the opposite vertex).', 'Circle: centroid at its center. Semicircle area centroid lies 4r/(3π) from its diameter along its symmetry axis.', 'Check the reference axis: centroid coordinates are always measured from the chosen datum.']],
      ['Composite areas', 'A composite area is divided into simple shapes whose areas and centroid coordinates are known. Holes are treated as negative areas.', ['x̄ = Σ(Aᵢxᵢ)/ΣAᵢ and ȳ = Σ(Aᵢyᵢ)/ΣAᵢ.', 'Use positive areas for material and negative areas for holes or cutouts.', 'Example: two rectangles A₁=1000 mm² at x₁=20 mm and A₂=500 mm² at x₂=80 mm give x̄=(1000·20+500·80)/1500=40 mm.', 'Use one consistent unit system and measure all component centroids from the same datum.']],
      ['Centroids by integration', 'For irregular shapes, the centroid is found by integrating elemental area or line segments. The choice of differential element should simplify the boundary description.', ['For a vertical strip, dA = y(x)dx; then A=∫y dx and x̄=∫x y dx/A.', 'For a horizontal strip, dA = x(y)dy; choose whichever representation is simpler.', 'For a region between curves yᵤ(x) and yₗ(x), dA=[yᵤ−yₗ]dx.', 'Set correct integration limits and sketch the region before integrating.']],
      ['Centroids of composite built-up sections', 'Built-up structural sections are assembled from plates, rectangles, channels, or other shapes. Their centroid is obtained by area-weighted averaging, provided the component geometry is known.', ['Tabulate each component’s area, xᵢ, yᵢ, Aᵢxᵢ, and Aᵢyᵢ.', 'For a symmetric section, the centroid lies on its axis of symmetry; use this as a check.', 'Example: equal areas placed symmetrically about y-axis must give x̄=0.', 'Do not confuse centroid with shear center; they are different section properties.']],
      ['Centroids of lines and wires', 'For a uniform slender wire, the line centroid is weighted by length rather than area. Composite wires are treated as segments with their own lengths and segment centroids.', ['x̄ = Σ(Lᵢxᵢ)/ΣLᵢ and ȳ = Σ(Lᵢyᵢ)/ΣLᵢ for uniform linear density.', 'A straight segment centroid is at its midpoint.', 'For a circular arc, the centroid is on the symmetry axis; derive or use the standard arc formula for the specified angle.', 'If linear density varies, use mass-weighted integration rather than length weighting alone.']],
      ['Centroid versus center of mass', 'Centroid is purely geometric. Center of mass depends on mass distribution. They coincide for a homogeneous body of uniform thickness and density, but can differ when density or thickness varies.', ['For discrete masses, x̄ₘ=Σmᵢxᵢ/Σmᵢ and ȳₘ=Σmᵢyᵢ/Σmᵢ.', 'For a uniform plate, mass is proportional to area, so the mass center equals the area centroid.', 'For layered or nonuniform materials, use density-weighted areas or volumes.', 'A centroid calculation alone does not determine stability or structural adequacy.']],
      ['Centroid of common engineering sections', 'I-, T-, L-, channel-, and box-shaped sections are commonly analyzed by splitting them into rectangles or subtracting voids. Symmetry often reduces the number of unknown coordinates.', ['For an I-section symmetric about its vertical axis, x̄ lies on that axis.', 'For a T-section, divide flange and web into rectangles; compute ȳ using area weighting.', 'For an angle section, choose a convenient outside corner as datum and include overlap only once.', 'Check the result lies within a plausible region relative to the component areas.']],
      ['Worked example and verification', 'A plate consists of a 100 mm by 20 mm rectangle at the bottom and a 20 mm by 80 mm web centered on it. Find the centroid from the bottom-left corner.', ['Flange: A₁=2000 mm², centroid (50,10) mm. Web: A₂=1600 mm², centroid (50,60) mm.', 'Total area A=3600 mm². x̄=50 mm by symmetry.', 'ȳ=[2000(10)+1600(60)]/3600=32.22 mm.', 'Check: ȳ is between 10 and 60 mm and closer to the larger flange centroid than an equal-area average would be.']],
      ['Practice and textbook study', 'Centroid calculations are foundational for section properties, distributed-load resultants, and mechanics of materials. Always identify the geometric region and datum explicitly.', ['Practice: rectangle 120 mm×40 mm. Centroid is 60 mm from one vertical edge and 20 mm from the base.', 'Practice: right triangle with base 90 mm and height 60 mm. Centroid is 30 mm from the right-angle vertex along the base and 20 mm along the altitude.', 'Common errors: counting overlapping areas twice, treating holes as positive, mixing mm and m, and measuring component centroids from inconsistent datums.', 'Read the centroid sections in Hibbeler Statics and Beer et al.; complete composite-area and integration problems.']]
    ],
    'Center of gravity and mass centers': [
      ['Weight, mass, and center of gravity', 'Mass measures inertia and is measured in kilograms; weight is gravitational force and is measured in newtons. The center of gravity is the point through which the resultant gravitational force acts for the body under a uniform gravitational field.', ['W=mg, where W is weight (N), m is mass (kg), and g is gravitational acceleration (m/s²).', 'For a body in a uniform gravitational field, center of gravity and center of mass coincide.', 'For discrete particles, x̄=Σmᵢxᵢ/Σmᵢ and similarly for y and z.', 'Do not use kilograms in force equilibrium without converting mass to weight when required.']],
      ['Center of mass of discrete systems', 'A system of particles has a mass center located at the mass-weighted average of particle positions. The location is independent of the coordinate origin when transformed consistently.', ['x̄=Σmᵢxᵢ/M, ȳ=Σmᵢyᵢ/M, z̄=Σmᵢzᵢ/M, where M=Σmᵢ.', 'Example: 2 kg at x=0 m and 6 kg at x=3 m gives x̄=(2·0+6·3)/8=2.25 m.', 'The mass center can be outside the material for a ring or curved body.', 'Use signed coordinates relative to a clearly stated datum.']],
      ['Continuous mass distributions', 'For continuous bodies, integrate over differential mass elements. If density is uniform, the calculation can simplify to a geometric centroid.', ['x̄=(1/M)∫x dm, with dm=ρdV for volumetric density.', 'For a thin lamina of uniform areal density, dm=σdA and the mass center equals the area centroid.', 'For a slender rod with linear density λ, dm=λ dx.', 'If density varies spatially, keep ρ(x,y,z) inside the integral.']],
      ['Center of gravity of composite bodies', 'A composite body is separated into simple parts with known masses and mass-center coordinates. Removed material is represented by negative mass in a bookkeeping sum when appropriate.', ['x̄=Σ(mᵢxᵢ)/Σmᵢ; use mass, not area, unless uniform density and thickness justify area weighting.', 'For materials of different densities, mᵢ=ρᵢVᵢ.', 'Example: 4 kg at x=0.2 m and 6 kg at x=0.8 m gives x̄=0.56 m.', 'Check whether cutouts, fluids, attachments, or moving contents contribute to total mass.']],
      ['Centroid, mass center, and center of gravity compared', 'These three points are often identical for a homogeneous body in a uniform gravitational field, but they describe different physical ideas and may differ for nonuniform bodies or nonuniform gravity.', ['Centroid depends on geometry; center of mass depends on mass distribution; center of gravity depends on the gravitational field.', 'For a uniform plate in ordinary near-Earth conditions, all three points coincide.', 'For a layered plate with unequal densities, the geometric centroid may not equal the mass center.', 'For very large bodies or strong gravity gradients, the gravitational resultant may not act exactly through the mass center.']],
      ['Stability and tipping basics', 'The position of the center of gravity affects whether a supported body tends to remain stable or tip. For a rigid body on a horizontal support, the vertical projection of its center of gravity must remain within the support region for static stability in the simple model.', ['A lower center of gravity generally increases resistance to tipping for a given support footprint.', 'If the line of action of weight falls outside the support polygon, the body tends to rotate about an edge.', 'A wider base increases the support polygon, but actual stability also depends on external loads, anchorage, and dynamic effects.', 'This simple criterion does not replace stability analysis for vehicles, cranes, scaffolds, or structures.']],
      ['Distributed weight and hydrostatic context', 'A body’s weight may be modeled as a distributed body force. In a uniform field, the resultant weight equals total mass times g and acts through the center of gravity.', ['For uniform density ρ and volume V, W=ρVg.', 'For layered bodies, calculate each component weight Wᵢ=mᵢg and use a weight-weighted location.', 'Hydrostatic pressure is a surface traction, not body weight; it produces a separate resultant force and moment.', 'Keep body forces and surface forces distinct on the free-body diagram.']],
      ['Three-dimensional mass centers', 'In 3D, the mass center has x, y, and z coordinates found from three mass moments. Symmetry can simplify one or more coordinates.', ['x̄=∫x dm/M, ȳ=∫y dm/M, z̄=∫z dm/M.', 'For a uniform solid cylinder, the mass center is at the midpoint of its axis and at the center of its circular cross-section.', 'For a symmetric body, the mass center lies on every symmetry plane or axis.', 'Use volume integration for uniform solid bodies and density-weighted integration for nonuniform bodies.']],
      ['Worked example and engineering interpretation', 'A machine assembly contains a 12 kg motor centered at x=0.15 m and an 8 kg gearbox centered at x=0.65 m along a mounting rail. Find the combined mass center.', ['Total mass M=12+8=20 kg.', 'x̄=[12(0.15)+8(0.65)]/20=(1.8+5.2)/20=0.35 m.', 'The combined center is closer to the heavier motor, as expected.', 'This result helps estimate support reactions but does not determine bolt strength, vibration response, or dynamic balance.']],
      ['Practice and textbook study', 'Mass-center and center-of-gravity calculations are used in lifting, transport, vehicle stability, machine layout, and structural loading.', ['Practice: masses 3 kg at x=0 m, 2 kg at x=1 m, and 5 kg at x=2 m. Answer: x̄=1.2 m.', 'Practice: a uniform 2 m rod has its center at 1 m from either end.', 'Common errors: confusing mass and weight; using area when densities differ; forgetting that a hole removes mass; assuming the center must lie inside the body.', 'Read the center-of-gravity and mass-center sections in Hibbeler Statics or Meriam, Kraige & Bolton Statics.']]
    ],
    'Distributed loads and equivalent resultants': [
      ['Distributed force intensity', 'A distributed load is force per unit length, area, or volume. For a beam line load w(x), the units are N/m and the resultant is the area under the load-intensity diagram.', ['R=∫ₐᵇ w(x)dx; for a uniform load w₀ over length L, R=w₀L.', 'The resultant acts at x̄=(1/R)∫xw(x)dx measured from the chosen datum.', 'A line load in N/m multiplied by length in m produces force in N.', 'Use a consistent sign convention for upward and downward loading.']],
      ['Uniform distributed load', 'A uniform distributed load has constant intensity. Its equivalent point load acts at the midpoint of the loaded length.', ['R=wL and xR=L/2 from either end of the loaded segment.', 'Example: 4 kN/m over 6 m gives R=24 kN at 3 m from the left end.', 'For a simply supported beam, this resultant can be used to find support reactions, but internal shear and moment still vary along the span.', 'Do not apply the midpoint location to a nonuniform load without deriving its centroid.']],
      ['Triangular and trapezoidal loads', 'A triangular load varies linearly from zero to a peak; its resultant is the triangle area and acts one-third of the base from the larger-intensity end.', ['For a triangular load with peak w₀ and length L, R=½w₀L.', 'Its line of action is L/3 from the high-intensity end (2L/3 from the zero end).', 'A trapezoidal load can be decomposed into a rectangle and triangle, then combine their resultants by moments.', 'Example: w₀=8 kN/m, L=5 m gives R=20 kN, located 1.667 m from the high end.']],
      ['General load using integration', 'For a varying load w(x), integrate intensity to obtain the resultant and its first moment. The resultant location is the centroid of the load diagram.', ['R=∫w(x)dx; xR=∫xw(x)dx/R.', 'For w(x)=kx over 0≤x≤L, R=kL²/2 and xR=2L/3 from x=0.', 'If w(x) changes sign, the algebraic resultant and first moment must retain sign.', 'Check that xR lies within the loaded region for a nonnegative load distribution.']],
      ['Equivalent force-couple system', 'A distributed load can be replaced by a single resultant force at its line of action for external equilibrium of a rigid body. If the force is moved to another point, an equivalent couple must be added.', ['At point O, equivalent moment is M_O=∫xw(x)dx for a vertical load on a beam axis.', 'Moving resultant R from its centroid to O requires couple M=R·d perpendicular distance.', 'The equivalent system preserves both resultant force and resultant moment.', 'This equivalence does not preserve local stress distribution or deflection along the beam.']],
      ['Combining multiple load regions', 'Complex loading can be divided into rectangles, triangles, or other simple regions. Compute each force and location, then sum forces and moments.', ['R_total=ΣRᵢ and xR=Σ(Rᵢxᵢ)/ΣRᵢ for parallel loads with consistent signs.', 'Treat upward loads as negative if downward is positive, or vice versa, but remain consistent.', 'Example: 10 kN at 2 m and 6 kN at 5 m give R=16 kN and xR=(20+30)/16=3.125 m.', 'For opposing loads, the resultant may be small and its line of action may lie outside the loaded span.']],
      ['Load conversion for beam equilibrium', 'For support-reaction calculations, replace each distributed load by its resultant and apply rigid-body equilibrium. Select a moment center that removes unknown reactions where possible.', ['Use ΣFy=0 and ΣM=0 for a planar beam with vertical loads and reactions; include ΣFx=0 if horizontal forces exist.', 'For a simply supported beam with a uniform load w over full span L, symmetric reactions are wL/2 each.', 'For partial loading, locate the resultant at the center of the loaded segment, not automatically at the beam midpoint.', 'This step gives external reactions; internal shear and bending moment require section cuts or diagrams.']],
      ['Worked example: trapezoidal load', 'A 6 m beam carries a downward load varying linearly from 2 kN/m at the left end to 8 kN/m at the right end. Replace it with an equivalent point load.', ['Decompose into a rectangle 2 kN/m over 6 m: R₁=12 kN at x₁=3 m.', 'Add a triangle rising from 0 to 6 kN/m over 6 m: R₂=½(6)(6)=18 kN at x₂=4 m from the left.', 'Total R=30 kN. Location xR=(12·3+18·4)/30=(36+72)/30=3.60 m from the left.', 'Check: the resultant is closer to the high-load end, which is physically reasonable.']],
      ['Applications, assumptions, and common errors', 'Equivalent resultants simplify global equilibrium for beams, frames, retaining systems, and pressure-loaded surfaces. The idealization must match the load distribution and the analysis objective.', ['For hydrostatic pressure, pressure varies with depth; integrate or use the pressure-diagram centroid to find resultant and location.', 'For a beam’s self-weight, w=ρAg for a prismatic member with constant density and area.', 'Common errors: using the wrong centroid location, forgetting partial-load limits, mixing kN/m and N/m, or treating a resultant as preserving local stresses.', 'For real design, include load combinations, dynamic effects, code requirements, and verified load paths.']],
      ['Practice and textbook reading', 'Practice converting load diagrams into equivalent forces and moments, then use those resultants in equilibrium equations.', ['Practice: 3 kN/m uniform load over 4 m. Answer: 12 kN at 2 m from the loaded segment start.', 'Practice: triangular load 0 to 10 kN/m over 3 m. Answer: 15 kN at 2 m from zero end (1 m from peak end).', 'Practice: w(x)=2x kN/m from x=0 to 4 m. Answer: R=16 kN at x=8/3=2.667 m.', 'Read distributed-force and equivalent-resultant sections in Hibbeler Statics and Beer et al.; solve end-of-section beam-loading problems.']]
    ],
    'Trusses': [
      ['Ideal truss model and assumptions', 'A plane truss is an assembly of straight slender members connected at their ends by ideal pins. Loads and support reactions are applied at joints in the ideal model, so each member is a two-force member carrying axial tension or compression.', ['Members are straight, joints are frictionless pins, and member self-weight is neglected or converted to joint loads unless stated otherwise.', 'The ideal truss is geometrically stable and usually statically determinate for introductory analysis.', 'Tension pulls away from a joint; compression pushes toward a joint.', 'Real connections, eccentricities, member bending, buckling, and self-weight may require more advanced analysis.']],
      ['Support reactions and stability', 'Before solving member forces, determine the external support reactions using whole-truss equilibrium. A plane truss commonly has pin and roller supports, but actual boundary conditions must be identified from the drawing.', ['For a planar structure, use ΣFx=0, ΣFy=0, and ΣM=0 to find up to three independent reaction components.', 'A pin support typically provides two reaction components; a roller on a horizontal surface provides one vertical component.', 'Check geometry and support arrangement for external stability; equations alone do not guarantee a stable structure.', 'Take moments about a support to eliminate its unknown reactions when convenient.']],
      ['Method of joints', 'The method of joints isolates one pin at a time. Since each joint is a particle in equilibrium, use ΣFx=0 and ΣFy=0 to solve member axial forces.', ['Start at a joint with no more than two unknown member forces after reactions are known.', 'Assume unknown member forces are in tension and draw arrows away from the joint; a negative answer means compression.', 'Resolve inclined member forces using geometry and direction cosines.', 'Continue joint by joint, carrying signed results and checking equilibrium at each joint.']],
      ['Zero-force members', 'Certain members carry zero force for a particular loading condition and ideal geometry. Identifying them reduces the number of equations required.', ['At an unloaded joint with only two non-collinear members, both members are zero-force members.', 'At a joint with three members, two collinear members, and no external load or support reaction, the non-collinear member is zero-force.', 'These rules apply only when the joint has no applied external force or support reaction.', 'A zero-force member may still be important for stability, bracing, construction stages, or alternate load cases.']],
      ['Method of sections', 'The method of sections cuts through a truss and isolates one side. It is efficient when only a few selected member forces are required.', ['Choose a cut crossing no more than three unknown member forces in a typical planar determinate truss.', 'Apply ΣM=0 about the intersection of two cut-member lines to solve the third force directly when possible.', 'Then use ΣFx=0 and ΣFy=0 to solve remaining cut forces.', 'Select the side of the cut with fewer external loads and reactions.']],
      ['Geometry and member direction cosines', 'Truss member forces act along member centerlines in the ideal pin-jointed model. Geometry determines the horizontal and vertical components used in joint equilibrium.', ['For a member from A(xA,yA) to B(xB,yB), L=√[(Δx)²+(Δy)²], ux=Δx/L, uy=Δy/L.', 'A tension force T directed away from the joint has components Tux and Tuy.', 'For a 3-4-5 triangle, direction cosines are 3/5 and 4/5, with signs determined by direction.', 'Do not estimate angles from an unscaled sketch when exact dimensions are provided.']],
      ['Compound trusses and load paths', 'A compound truss consists of connected simple trusses. Analyze its connections and load path carefully, using equilibrium of the whole assembly and selected joints or sections.', ['Trace how loads move from loaded joints through members to supports.', 'Use action-reaction pairs at internal connection joints when separating subassemblies.', 'Check whether the truss is internally stable and whether its members form a triangulated system.', 'Construction sequence and temporary bracing can create load cases not represented by the completed-truss model.']],
      ['Worked example: simple triangular truss', 'A symmetric triangular truss has a 6 m span, a 4 m rise, and a 12 kN downward load at the apex. Find the support reactions and the two inclined member forces.', ['By symmetry and vertical equilibrium, each support vertical reaction is 6 kN; horizontal reactions are zero for the ideal symmetric pin/roller arrangement.', 'Each inclined member has length √(3²+4²)=5 m, so its direction ratios are 3/5 horizontal and 4/5 vertical.', 'At the apex, vertical equilibrium gives 2T(4/5)=12, so T=7.5 kN in each inclined member.', 'The positive tension assumption is consistent with members pulling down and outward on the apex joint; horizontal components cancel.']],
      ['Member force interpretation and design limits', 'The truss analysis yields ideal axial member forces. Design must then check tensile yielding and rupture, compression buckling, slenderness, connection capacity, fatigue where relevant, and serviceability.', ['Tension members require checks for gross-section yielding, net-section rupture, and connection limit states under the applicable design standard.', 'Compression members require buckling checks; Euler’s Pcr=π²EI/(KL)² is an ideal elastic-column relation with stated end-restraint and slenderness assumptions.', 'Joint eccentricity and member self-weight can introduce bending not captured by the ideal truss model.', 'Use the governing local code and qualified engineering review for actual structures.']],
      ['Practice, checks, and textbook reading', 'A reliable truss solution includes a complete free-body diagram, support reactions, clear member directions, equilibrium equations, tension/compression labels, and verification.', ['Practice: a horizontal 8 kN load at a joint must be balanced by horizontal components of connected members and/or support reaction.', 'Check: for every isolated joint, the algebraic sums of x and y components should be approximately zero within rounding.', 'Common errors: solving members before support reactions, assuming every member is in tension, cutting too many unknowns, and overlooking zero-force-member rule conditions.', 'Read Hibbeler Structural Analysis, 10th ed., chapters on plane trusses, and Hibbeler Statics sections on analysis of structures.']]
    ],
  "Frames and machines": [
    ["Purpose and idealization", "A frame or machine is an assembly of connected members. Unlike a simple truss, members may carry more than two forces and can experience axial force, shear, and bending.", ["Separate the assembly at pins or contact points. Identify two-force members only when exactly two forces act and no couple acts. Ideal pins transmit force components but no couple. Draw the complete external free-body diagram first."]],
    ["Whole-assembly equilibrium", "Treat the entire frame or machine as one rigid system to determine external support reactions before isolating components.", ["For planar equilibrium use ΣFx=0, ΣFy=0, and ΣMO=0. Internal pin forces cancel in the whole-assembly diagram. Choose a moment center that removes unknown reactions."]],
    ["Member isolation and pin forces", "After external reactions are found, isolate individual members. At an internal pin, the force on one member is equal and opposite to the force on the connected member.", ["Use action-reaction pairs with consistent x-y signs. Do not show both forces acting on the same isolated member. A pin can transmit two force components; it does not transmit a couple in the ideal model."]],
    ["Two-force members", "A member acted on by only two forces and no couple is a two-force member. Its forces must be equal, opposite, and collinear.", ["The line of action follows the line joining the two points of force application. This can reduce two unknown components to one axial unknown. Verify that no other load or weight is included."]],
    ["Three-force members", "A rigid member acted on by three nonparallel forces in equilibrium has concurrent lines of action (or the forces are parallel).", ["Use geometry to locate the concurrency point, then apply force-component equilibrium. If a couple or distributed load acts, the three-force concurrency shortcut does not apply."]],
    ["Machine mechanical advantage", "A machine transmits forces and may change their magnitude or direction. Ideal mechanical advantage follows from equilibrium and geometry, not from energy creation.", ["For an ideal lever, F_in d_in = F_out d_out. For a frictionless mechanism, input work equals output work. Real machines lose energy to friction and deformation."]],
    ["Friction and contact in mechanisms", "Contact forces can include normal reactions and friction. Their directions depend on the possible relative motion at the contact.", ["Use F≤μsN for sticking and F=μsN only at impending slip. During sliding, a simple model uses F=μkN. Check whether a roller, smooth surface, or rough contact is specified."]],
    ["Worked example: pin-connected member", "A horizontal member is pinned at A and connected to a two-force link at B. If the link force is known to act at 30° above horizontal, resolve it before solving the member equilibrium.", ["For link force T, components are Tx=Tcos30° and Ty=Tsin30°. Apply ΣFx=0 and ΣFy=0 to the isolated member; then use ΣMA=0 to check the moment balance. Keep action-reaction directions explicit."]],
    ["Analysis workflow and checks", "A reliable frame solution alternates between whole-system and member free-body diagrams. Unknown internal pin forces are solved from member equilibrium.", ["Label every member and pin. Check each isolated member with all three planar equations. Compare the sum of member equations with whole-system equilibrium; internal forces should cancel."]],
    ["Applications, limitations, and reading", "Frames appear in roof supports, cranes, brackets, presses, and machine linkages. Introductory statics assumes ideal rigid members and ideal joints.", ["Real design must consider member self-weight, connection eccentricity, buckling, fatigue, wear, clearances, and dynamic loads. Read the cited Hibbeler and Beer sections and solve complete frame-and-machine problems."]]
  ],
  "Internal forces in members": [
    ["Why internal resultants are needed", "When a loaded member is cut at a section, the removed material is replaced by internal force and moment resultants that maintain equilibrium of the exposed part.", ["In 2D, the section resultants are usually axial force N, shear force V, and bending moment M. In 3D, torsion and additional shear components may also appear."]],
    ["Method of sections", "Make an imaginary cut at the location of interest and draw a free-body diagram of one side. Solve the section resultants from equilibrium.", ["Use ΣFx=0, ΣFy=0, and ΣM=0 in planar problems. Select the side with fewer applied loads and support reactions."]],
    ["Sign conventions", "A consistent sign convention is essential because internal-force signs depend on the face exposed by the cut.", ["State the convention on the diagram. A common beam convention takes positive shear upward on the left face and positive sagging bending moment. If using another convention, keep it consistent."]],
    ["Axial force", "Axial force acts normal to the cut section along the member axis. It is tensile when it pulls the cut face away and compressive when it pushes toward the cut.", ["For a prismatic bar under concentric axial load, average normal stress is σ=N/A. This stress formula assumes a suitable uniform stress state away from load introduction and discontinuities."]],
    ["Transverse shear force", "Shear force acts tangentially to the cut section and balances transverse loading. It contributes to shear stress within the member.", ["For beams, internal shear V is found from vertical force equilibrium of a cut segment. Do not confuse shear force V (N) with shear stress τ (Pa)."]],
    ["Bending moment", "Bending moment is the internal couple resultant that balances external moments on the cut segment. It causes flexural normal stresses in a beam.", ["For elastic linear beam theory, σx=−My/I for bending about a principal centroidal axis. Verify sign convention, axis, material linearity, and small-deformation assumptions."]],
    ["Torsion in a shaft", "A shaft section may carry internal torque T about its longitudinal axis. For a circular, linearly elastic shaft, τ=Tr/J.", ["T is in N·m, r in m, J in m⁴, and τ in Pa. The elementary formula applies to circular shafts under Saint-Venant torsion away from disturbances; noncircular sections need other treatment."]],
    ["Worked section-cut example", "A simply supported beam carries a 10 kN downward point load. At a section to the left of the load, isolate the left segment and write equilibrium using the support reaction and internal resultants.", ["If the left reaction is 6 kN and the cut is 2 m from the support with no load between, V=+6 kN under the stated left-face convention and M=6(2)=12 kN·m. The actual signs depend on the diagram convention."]],
    ["Internal-force diagrams and checks", "Internal force varies along a member as external loading changes. Section cuts at key points establish the values needed to construct diagrams.", ["Check jumps at concentrated forces for shear and jumps at applied couples for moment. Distributed loads create continuous changes in shear. Verify boundary values against support conditions."]],
    ["Applications and textbook reading", "Internal resultants are the bridge between statics and mechanics of materials. They are used to calculate stress, deformation, and member capacity.", ["Read Hibbeler Statics sections on internal forces and Gere & Goodno Mechanics of Materials sections on beam loading. Design also requires code-based load combinations and strength/serviceability checks."]]
  ],
  "Shear-force and bending-moment diagrams": [
    ["Beam loading and sign conventions", "Shear-force and bending-moment diagrams show how internal V and M vary along a beam. Establish the positive sign convention before drawing.", ["A common convention uses positive sagging moment and positive shear on the left cut face acting upward. Label units: V in N or kN; M in N·m or kN·m."]],
    ["Relationship between load and shear", "For a beam coordinate x with distributed load w(x), one common sign convention gives dV/dx=−w(x). Thus the slope of the shear diagram is controlled by load intensity.", ["A constant distributed load produces a linear shear diagram. No distributed load gives constant shear between concentrated actions. Check the chosen sign convention."]],
    ["Relationship between shear and moment", "With the same common convention, dM/dx=V. The change in bending moment between two sections equals the signed area under the shear diagram.", ["Where V is positive, M increases with x. A local extremum of M often occurs where V crosses zero, provided the point is within a smooth region."]],
    ["Concentrated forces and couples", "A concentrated transverse force causes a jump in the shear diagram equal to the force magnitude with sign. A concentrated couple causes a jump in the moment diagram.", ["A point force does not create an instantaneous jump in M for an ideal beam without an applied couple at that point. A point couple changes M but not V."]],
    ["Uniformly distributed load", "A constant load intensity w produces a linear shear variation and a parabolic bending-moment variation.", ["For a simply supported beam of span L with full-span uniform load w, reactions are wL/2 each. V(x)=wL/2−wx and M(x)=wLx/2−wx²/2 under the usual convention."]],
    ["Triangular and varying loads", "A linearly varying load gives a quadratic shear function and a cubic moment function. Integrate the load-shear-moment relationships or use areas.", ["For w(x)=kx, integrate dV/dx=−kx to obtain V=C−kx²/2; then integrate dM/dx=V. Apply boundary conditions and concentrated actions."]],
    ["Worked example: simply supported beam", "A 4 m simply supported beam carries a 6 kN point load at midspan. By symmetry each vertical reaction is 3 kN.", ["Shear is +3 kN from the left support to the load, drops by 6 kN to −3 kN, then remains −3 kN to the right support. Moment rises linearly to 6 kN·m at midspan, then falls linearly to zero."]],
    ["Maximum moment and points of contraflexure", "A maximum or minimum bending moment commonly occurs where V=0. A point of contraflexure is where bending moment changes sign.", ["Solve V(x)=0 within each interval to locate candidate extrema. Solve M(x)=0 to locate zero-moment points; distinguish a support zero from an internal contraflexure point."]],
    ["Diagram verification", "A correct diagram must satisfy equilibrium, load-shear-moment relationships, and support boundary conditions.", ["The area under w gives the shear change; area under V gives the moment change. Check the total reaction equals total applied vertical load and the end moments match support conditions."]],
    ["Applications, limitations, and reading", "Diagrams identify critical sections for beam design and help connect external loads to internal stresses.", ["The diagrams alone do not establish capacity. Follow with bending/shear stress, deflection, stability, connection, and code checks. Read Hibbeler Statics and Gere & Goodno Mechanics of Materials beam chapters."]]
  ],
  "Area moments of inertia": [
    ["Definition and physical meaning", "The second moment of area measures how area is distributed about an axis. It is a geometric property used in bending stiffness and deflection calculations, not a mass moment of inertia.", ["Ixx=∫y²dA and Iyy=∫x²dA. Units are m⁴ or mm⁴. Distance is squared, so area farther from the axis contributes more strongly."]],
    ["Rectangle and triangle properties", "Standard-shape formulas save integration when the axis is specified correctly.", ["Rectangle about centroidal horizontal axis: Ixx=bh³/12. About its base: I=bh³/3. Triangle about centroidal axis parallel to base: I=bh³/36. Check which axis the formula uses."]],
    ["Parallel-axis theorem", "The second moment about an axis parallel to a centroidal axis is I=Ī+Ad², where d is the perpendicular distance between axes.", ["Use Ī through the shape centroid and A for the component area. The theorem applies to parallel axes; do not use it for rotated axes."]],
    ["Composite sections and holes", "For built-up sections, sum component second moments about a common axis. Treat holes as negative areas.", ["I_total=Σ(Īᵢ+Aᵢdᵢ²), with negative contributions for voids. Find the composite centroid first when the target axis is centroidal."]],
    ["Polar second moment and perpendicular-axis theorem", "For a plane area, the polar second moment about a perpendicular z-axis through a point is Jz=∫r²dA=Ixx+Iyy for perpendicular x-y axes through the same point.", ["The perpendicular-axis theorem applies to a plane lamina and mutually perpendicular axes through the same point. It is not the general torsional constant for arbitrary noncircular sections."]],
    ["Product of inertia", "The product of inertia about x and y axes is Ixy=∫xy dA. It can be zero for axes of symmetry but is not generally zero for arbitrary axes.", ["Product of inertia helps transform section properties under rotation and identify principal axes. Its sign depends on the coordinate convention and distribution of area."]],
    ["Radius of gyration", "The radius of gyration k describes the distance at which the entire area could be concentrated to produce the same second moment: I=Ak².", ["k=√(I/A), with units of length. It is used in column slenderness and section comparisons; specify the axis associated with I."]],
    ["Worked example: rectangular section", "A rectangle is 100 mm wide and 200 mm deep. Find its centroidal second moment about the horizontal axis through its center.", ["I=bh³/12=100(200³)/12=66,666,667 mm⁴ ≈ 6.667×10⁷ mm⁴. The depth is cubed, so changing orientation greatly changes bending stiffness."]],
    ["Use in flexure and stability", "For elastic beam bending, flexural rigidity is EI and the flexure formula is σ=My/I under its assumptions. Column buckling resistance also depends on the least relevant second moment of area.", ["Use consistent units for E, I, and M. Identify principal axes and the direction of bending. Real design must consider local buckling, residual stress, imperfections, and code provisions."]],
    ["Common errors and textbook reading", "Typical errors include using the wrong axis, forgetting the parallel-axis term, mixing mm⁴ and m⁴, and confusing area inertia with mass inertia.", ["Read Hibbeler Statics sections on moments of inertia of areas and Gere & Goodno sections on geometric section properties. Verify formulas against the exact edition and axis shown."]]
  ],
  "Principle of virtual work": [
    ["Virtual displacement and equilibrium", "A virtual displacement is an imagined infinitesimal displacement compatible with the system constraints. For equilibrium, the total virtual work of external forces is zero for every admissible virtual displacement.", ["δW=ΣFi·δri+ΣMjδθj=0 for ideal equilibrium conditions. A virtual displacement is a mathematical variation, not necessarily an actual motion."]],
    ["Work of a force", "The work of a force over a displacement is the dot product of force and displacement. For a constant force, W=F·s=Fs cosθ.", ["Work is measured in joules (J). A force perpendicular to displacement does zero work. A force component along displacement contributes positive or negative work according to direction."]],
    ["Virtual work for a particle", "For a particle in equilibrium, the sum of the work contributions from all forces over any admissible virtual displacement is zero.", ["Choose a virtual displacement direction that simplifies the equation. If the particle is constrained to a line, only the displacement component along that line is admissible."]],
    ["Virtual work for rigid bodies", "A small rigid-body virtual motion combines translation and rotation. The virtual work of a force and couple depends on the compatible displacement and rotation.", ["For planar motion, δW=Σ(Fxδx+Fyδy)+ΣMδθ. Ideal pin reactions at a fixed point do no work because the point has zero virtual displacement."]],
    ["Ideal constraints and reactions", "Ideal constraints do no virtual work when their reaction forces act at points with no displacement in the reaction direction. This can eliminate unknown reactions.", ["A fixed support point has zero displacement. A smooth surface reaction is normal to the surface while admissible motion is tangent, so their dot product is zero."]],
    ["Mechanical advantage in mechanisms", "Virtual work can relate input and output forces through compatible virtual displacements in levers, pulleys, and linkages.", ["For an ideal lever, F₁δs₁=F₂δs₂ in magnitude. For a frictionless pulley, account for the number of supporting rope segments and compatible rope displacement."]],
    ["Virtual work and distributed loads", "A distributed load contributes work through the virtual displacement field along the loaded region.", ["δW=∫w(x)δv(x)dx for a transverse load w(x). This idea is foundational in energy methods for beams and structures."]],
    ["Worked example: ideal lever", "An ideal lever has an input arm of 0.60 m and output arm of 0.15 m. If the input force is 50 N perpendicular to the lever, determine the output force required for equilibrium.", ["Moment balance or virtual work gives 50(0.60)=Fout(0.15), so Fout=200 N. The result assumes an ideal rigid lever, frictionless pivot, and perpendicular forces."]],
    ["Limitations and energy methods", "Virtual work is powerful for equilibrium and forms the basis of several structural energy methods. It does not by itself determine stress or strength.", ["For deformable structures, distinguish rigid-body virtual work from virtual work/energy formulations involving internal strain energy. Follow the assumptions of the selected method."]],
    ["Practice and textbook reading", "Practice choosing admissible virtual displacements and identifying which reactions do no work. Compare the result with direct equilibrium when possible.", ["Practice: ideal lever arms 0.4 m and 0.1 m; 30 N input gives 120 N output. Read virtual-work sections in Hibbeler Statics and Beer et al. Statics. Confirm edition-specific chapter numbering."]]
  ]
  }
  const rows = common[topic]
  if (!rows) return null
  return rows.map(([heading, body, detail]) => ({ heading, body, detail, sources: staticsExpansionBooks[topic] }))
}


const dynamicsTextbookLessons = {
  'Kinematics of particles': [
    ['Position, path, and displacement','Kinematics describes motion without asking what causes it. Position is a vector from a chosen origin; displacement is the change in position, while distance is the length of the actual path.','Define a coordinate system before writing motion equations. Displacement may be positive, negative, or vector-valued; distance is nonnegative. For one-dimensional motion, Δx=x₂−x₁. Example: moving from x=2 m to x=−3 m gives Δx=−5 m and distance 5 m if the path is direct.'],
    ['Average and instantaneous velocity','Average velocity is displacement divided by elapsed time. Instantaneous velocity is the time derivative of position and is tangent to the path.','v_avg=Δr/Δt; v=dr/dt. SI unit: m/s. Speed is |v|. A negative 1D velocity indicates motion in the negative coordinate direction, not a negative speed.'],
    ['Acceleration and its components','Acceleration is the time rate of change of velocity. It may change speed, direction, or both.','a_avg=Δv/Δt; a=dv/dt=d²r/dt². SI unit: m/s². In curvilinear motion, acceleration can have tangential and normal components.'],
    ['Rectilinear motion with constant acceleration','For straight-line motion with constant acceleration, velocity and position follow exact algebraic equations.','v=v₀+at; x=x₀+v₀t+½at²; v²=v₀²+2a(x−x₀). These require constant a. Example: v₀=4 m/s, a=2 m/s², t=3 s gives v=10 m/s and Δx=21 m.'],
    ['Motion graphs','Position-time, velocity-time, and acceleration-time graphs provide geometric interpretations of motion.','Slope of x–t is velocity; slope of v–t is acceleration; signed area under v–t is displacement; area under a–t is velocity change. Check axes and units before interpreting a graph.'],
    ['Vertical motion under gravity','Near Earth’s surface, ideal free-fall motion is modeled with constant gravitational acceleration when air resistance is negligible.','Choose upward positive or downward positive and keep the sign of g consistent. Near Earth g≈9.81 m/s² downward. Example: an object released from rest for 2 s falls Δy=½gt²≈19.6 m in the ideal model.'],
    ['Curvilinear motion in Cartesian coordinates','A particle moving along a curved path can be described by perpendicular x and y coordinates.','r=xi+yj; v=ẋi+ẏj; a=ẍi+ÿj. Solve each coordinate using its own initial conditions. Magnitude of velocity is √(ẋ²+ẏ²).'],
    ['Normal and tangential components','Tangential acceleration changes speed; normal acceleration changes direction and points toward the local center of curvature.','a=a_t e_t+a_n e_n, where a_t=dv/dt and a_n=v²/ρ. Here ρ is radius of curvature in metres. Uniform speed on a curve still has normal acceleration.'],
    ['Projectile motion','Ideal projectile motion is planar motion under gravity alone after launch, neglecting aerodynamic drag and lift.','For launch speed v₀ and angle θ: x=v₀cosθ·t; y=y₀+v₀sinθ·t−½gt². Horizontal acceleration is zero; vertical acceleration is −g if upward is positive. Equal launch and landing elevations give range R=v₀²sin(2θ)/g.'],
    ['Relative motion and practice','Relative position and velocity compare two moving particles using a common reference frame.','r_B/A=r_B−r_A and v_B/A=v_B−v_A. Practice: a car accelerates from 5 to 25 m/s in 4 s uniformly; a=(25−5)/4=5 m/s² and distance=(5+25)4/2=60 m. Textbook reading: Hibbeler, Engineering Mechanics: Dynamics, 15th ed., chapters on kinematics of particles; Beer et al., Vector Mechanics for Engineers: Dynamics, 12th ed., particle kinematics.']
  ],
  'Kinetics of particles': [
    ['From motion to its causes','Kinetics relates particle motion to the forces and mass that produce it. A particle model neglects body size and rotation when those effects are unimportant.','Newton’s second law: ΣF=ma. In components, ΣFx=max, ΣFy=may, ΣFz=maz. Use inertial reference frames and draw a free-body diagram separate from the kinetic diagram.'],
    ['Newton’s laws and inertial frames','Newton’s first law defines inertial motion; the second law relates resultant force to acceleration; the third law describes equal and opposite interaction forces on different bodies.','Action-reaction forces act on different bodies and therefore do not cancel on one body’s free-body diagram. Mass is kg, force N, acceleration m/s².'],
    ['Free-body diagrams for particles','A free-body diagram isolates the particle and shows every external force, including weight, contact forces, tension, and applied forces.','Replace supports and contacts with their force actions. Resolve forces into chosen axes. Do not include forces the particle exerts on other bodies. Check that every arrow has a physical source.'],
    ['Rectilinear kinetics','For straight-line motion, the resultant force along the line equals mass times acceleration.','ΣF_x=ma_x. Example: a 10 kg cart pulled by 35 N on a frictionless horizontal surface has a=3.5 m/s². With 5 N opposing resistance, a=(35−5)/10=3.0 m/s².'],
    ['Curvilinear kinetics','For curved motion, apply Newton’s second law along tangential and normal directions.','ΣF_t=ma_t=m dv/dt; ΣF_n=ma_n=mv²/ρ. The normal direction points toward the center of curvature. Do not assume normal acceleration is zero merely because speed is constant.'],
    ['Connected particles and pulleys','Connected-body problems use a separate free-body diagram and equation of motion for each body, together with geometric acceleration constraints.','For an ideal massless rope over a frictionless pulley, tension is uniform along the rope. Rope-length constraints relate accelerations; a movable pulley may produce a displacement ratio. State idealizations explicitly.'],
    ['Inclined-plane dynamics','Resolve weight parallel and perpendicular to the plane, then include normal reaction, friction, and applied forces.','For a block sliding down an incline with kinetic friction, a=g(sinθ−μ_k cosθ) if no other parallel forces act. This sign assumes down-slope positive and N=mgcosθ.'],
    ['Circular motion and radial force','A particle following a circular path requires inward resultant force to produce centripetal acceleration.','a_n=v²/r=ω²r. Thus ΣF_radial=mv²/r toward the center. “Centripetal force” is the net inward force, not an additional force to add to the diagram.'],
    ['Banked curves and vertical circles','Banked-curve and vertical-circle problems combine radial and tangential equations with contact or tension forces.','For an ideal frictionless banked curve, tanθ=v²/(rg). This relation assumes steady speed and no friction. In vertical circular motion, radial force balance changes with position because weight’s radial component changes.'],
    ['Worked checks and textbook reading','Solve kinetics by isolating each body, selecting coordinates, applying ΣF=ma, and checking constraints and units.','Practice: 4 kg block on frictionless table pulled by 12 N has a=3 m/s². If 2 N resistance acts, a=2.5 m/s². Common errors: mixing action-reaction pairs on one diagram, wrong friction direction, and confusing mass with weight. Read Hibbeler, Engineering Mechanics: Dynamics, 15th ed., particle kinetics chapters; Beer et al., Vector Mechanics for Engineers: Dynamics, 12th ed., kinetics of particles.']
  ],
  'Work and energy methods': [
    ['Work of a constant force','Work measures energy transferred by a force through displacement. For a constant force, work is the dot product of force and displacement.','W=F·s=Fs cosθ, in joules (J). Work is positive when the force component aids displacement, negative when it opposes, and zero when perpendicular.'],
    ['Work by a variable force','When force varies with position, work is found by integrating the force component along the path.','W=∫F·dr. In one dimension W=∫(x₁ to x₂)F(x)dx, equal to signed area under the force-position graph.'],
    ['Kinetic energy and work-energy theorem','The net work done on a particle equals its change in kinetic energy.','T=½mv²; U₁→₂=T₂−T₁. Example: a 2 kg particle speeds up from 3 to 7 m/s; net work=½(2)(49−9)=40 J.'],
    ['Gravitational and spring potential energy','Conservative forces can be represented by potential energy, allowing energy accounting between positions.','Near Earth, V_g=mgy relative to a chosen datum. For a linear spring, V_s=½kx², where k is N/m and x is deformation from the unstretched length.'],
    ['Conservation of mechanical energy','When only conservative forces do work, kinetic plus potential energy remains constant.','T₁+V₁=T₂+V₂. With nonconservative work, T₁+V₁+U_nc=T₂+V₂. Identify friction, applied forces, and energy losses rather than assuming conservation automatically.'],
    ['Power and efficiency','Power is the rate of doing work or transferring energy. Efficiency compares useful output to input.','P=dW/dt=F·v; SI unit watt (W). For rotational systems P=τω. Efficiency η=(useful output energy or power)/(input energy or power), often expressed as a percentage.'],
    ['Work of friction and other forces','Friction generally converts mechanical energy into thermal energy; its work depends on the contact motion and friction model.','For constant kinetic friction opposing sliding, W_f=−F_k s=−μ_kNs. Do not apply this formula to static friction without examining the actual contact-point motion.'],
    ['Energy methods for connected systems','For systems of connected particles, sum kinetic and potential energies for all components and account for internal constraints and external work.','Use a consistent system boundary. Ideal massless ropes and frictionless pulleys simplify energy transfer, but rotating pulleys may have rotational kinetic energy if their mass is relevant.'],
    ['Worked energy application','A 5 kg object falls 2 m from rest with negligible air resistance. Its lost gravitational potential energy becomes kinetic energy.','mgh=½mv², so v=√(2gh)=√(2·9.81·2)=6.26 m/s. Mass cancels. This is an ideal result; drag, impact deformation, and rotation are omitted.'],
    ['Practice, limits, and textbook reading','Energy methods are efficient when forces vary with position or when only initial and final speeds are needed. They do not automatically provide time or the full motion history.','Practice: a 100 N force moves an object 4 m at 60° to displacement; W=100·4·cos60°=200 J. Read Hibbeler, Engineering Mechanics: Dynamics, 15th ed., work and energy chapters; Beer et al., Vector Mechanics for Engineers: Dynamics, 12th ed., work-energy sections.']
  ],
  'Impulse and momentum': [
    ['Linear momentum','Linear momentum is the product of mass and velocity and is a vector quantity.','p=mv, unit kg·m/s. Momentum direction follows velocity. For a system, total momentum is the vector sum of each particle’s momentum.'],
    ['Impulse of a force','Impulse is the time integral of force and equals the change in momentum.','J=∫Fdt=Δp. For constant force, J=FΔt. Unit N·s, equivalent to kg·m/s. The area under a force-time graph is impulse.'],
    ['Linear impulse-momentum equation','The impulse-momentum equation relates initial and final velocity without requiring acceleration as a function of time.','m v₁+∫ΣFdt=m v₂. Apply componentwise. Include all external impulses over the time interval and use a clear sign convention.'],
    ['Conservation of linear momentum','If the net external impulse on a system is zero or negligible in a direction, total momentum in that direction is conserved.','Σm v_before=Σm v_after. Internal action-reaction impulses cancel for the system. Conservation is direction-specific when external impulse in other directions is present.'],
    ['Impact and coefficient of restitution','Impact is a short-duration interaction involving large forces. The coefficient of restitution describes relative separation speed along the line of impact.','e=(relative speed of separation)/(relative speed of approach), 0≤e≤1 for common passive impacts. Combine with momentum conservation when external impulse is negligible.'],
    ['Direct central impact','In a one-dimensional impact, velocities are along the line of impact and two equations often determine the final velocities.','For two bodies: m₁u₁+m₂u₂=m₁v₁+m₂v₂ and e=(v₂−v₁)/(u₁−u₂) for an approach with body 1 behind body 2. Confirm signs from the chosen positive axis.'],
    ['Oblique impact','For oblique impact, resolve velocities into normal and tangential components relative to the contact plane.','For smooth spheres, impulse acts along the line of centers; tangential velocity components are unchanged if tangential impulse is negligible. Use restitution only along the impact normal.'],
    ['Systems of particles and center of mass','The motion of a system’s center of mass is governed by the resultant external force.','ΣF_ext=M a_G. Internal forces do not change total system momentum. This is useful for multi-body systems and explosions, provided the system boundary is correctly defined.'],
    ['Variable-mass systems: caution','Rockets and other variable-mass systems require careful momentum accounting for mass crossing the system boundary.','Do not apply the fixed-mass particle equation blindly. Define a control volume or use a consistent variable-mass derivation, including relative exhaust velocity and external forces.'],
    ['Worked example and textbook reading','A 0.20 kg ball moving at 10 m/s is brought to rest in 0.05 s. Average net force magnitude is |Δp|/Δt=0.20·10/0.05=40 N, opposite initial motion.','Practice: a 2 kg body changes velocity from +3 to −1 m/s; impulse=2(−1−3)=−8 N·s. Common errors: ignoring direction, mixing system and body boundaries, and using restitution on tangential velocity. Read Hibbeler Dynamics, 15th ed., impulse-momentum chapters; Beer et al. Dynamics, 12th ed., linear momentum and impact.']
  ],
  'Rigid-body dynamics': [
    ['Rigid-body motion overview','A rigid body is an idealization in which distances between its points remain constant. Planar motion combines translation and rotation.','A rigid body may translate, rotate about a fixed axis, or undergo general plane motion. Select the model based on constraints and geometry.'],
    ['Angular position, velocity, and acceleration','Angular kinematics describes rotation using angular displacement, angular velocity, and angular acceleration.','ω=dθ/dt; α=dω/dt=d²θ/dt². Units: rad, rad/s, rad/s². For constant α: ω=ω₀+αt; θ=θ₀+ω₀t+½αt².'],
    ['Fixed-axis rotation','For rotation about a fixed axis, each point follows a circular path centered on the axis.','v=ω×r and a=α×r+ω×(ω×r). Magnitudes: v=ωr, a_t=αr, a_n=ω²r. Use the perpendicular distance to the axis.'],
    ['General plane motion','General plane motion can be represented as translation of a reference point plus rotation about that point.','v_B=v_A+ω×r_B/A; a_B=a_A+α×r_B/A+ω×(ω×r_B/A). These vector relations apply to points on the same rigid body.'],
    ['Instantaneous center of zero velocity','For planar motion, the instantaneous center is the point with zero velocity at a particular instant, allowing velocity calculations as if the body momentarily rotates about it.','v_P=ωr_P/IC. The instantaneous center may lie outside the body or at infinity for pure translation. It is a velocity tool, not generally a zero-acceleration point.'],
    ['Mass moment of inertia','Mass moment of inertia measures resistance to angular acceleration about an axis and depends on mass distribution.','I=∫r²dm, unit kg·m². For discrete particles I=Σmᵢrᵢ². Do not confuse mass moment of inertia with area moment of inertia, which has units m⁴.'],
    ['Rotational kinetics and equations of motion','The rotational equation about the mass center relates net moment to angular acceleration for planar rigid-body motion.','ΣM_G=I_Gα. Translation: ΣF=ma_G. For fixed-axis rotation, ΣM_O=I_Oα when O is a fixed inertial point or under the applicable fixed-axis formulation.'],
    ['Work, energy, and power of rigid bodies','Rigid-body kinetic energy includes translation of the mass center and rotation about the mass center.','T=½Mv_G²+½I_Gω². Rotational work for a couple is U=∫M dθ; power P=Mω. Account for both translation and rotation where present.'],
    ['Impulse-momentum for rigid bodies','Rigid-body impulse-momentum equations include linear momentum of the mass center and angular momentum about a suitable point.','Linear: Mv_G1+∫ΣFdt=Mv_G2. Angular about G: I_Gω₁+∫ΣM_Gdt=I_Gω₂ for planar rotation with fixed mass distribution.'],
    ['Rolling motion, examples, and reading','For rolling without slipping on a stationary surface, the contact point has zero instantaneous velocity relative to the surface.','v_G=ωR and a_G,t=αR for pure rolling on a straight path. Example: a wheel with R=0.30 m and ω=10 rad/s has center speed 3.0 m/s if rolling without slip. Read Hibbeler Dynamics, 15th ed., planar kinematics and kinetics of rigid bodies; Beer et al. Dynamics, 12th ed., rigid-body motion and kinetics.']
  ]
}

function isMisplacedLessonContent(value) {
  if (typeof value !== 'string') return false
  const text = value.trim()
  return /^(?:worked example|example\s*\d|find distance from|midpoint is|slope ab|practice(?:\s|—|:)|answer key|step\s*\d)/i.test(text)
    || /^(?:distance|midpoint|slope)\s*(?:is|=)/i.test(text)
}

function normalizeTopicLearningContent(module) {
  const detail = Array.isArray(module?.detail) ? module.detail : []
  const sources = Array.isArray(module?.sources) ? module.sources : []
  const existingExamples = (Array.isArray(module?.workedExamples) ? module.workedExamples : [])
    .map((example, index) => typeof example === 'string'
      ? { title: `Worked example ${index + 1}`, problem: example, solution: [] }
      : example)
  const misplacedExamples = [...detail, ...sources]
    .filter(isMisplacedLessonContent)
    .map((content, index) => ({
      title: `Recovered worked example ${index + 1}`,
      problem: content,
      solution: []
    }))
  return {
    ...module,
    detail: detail.filter(item => !isMisplacedLessonContent(item)),
    sources: sources.filter(item => !isMisplacedLessonContent(item)),
    workedExamples: [...existingExamples, ...misplacedExamples]
  }
}

function buildTopicModule(fieldName, subject, topic, lesson, index) {
  if (fieldName === 'Civil Engineering' && formatSubjectTitle(subject[0]) === 'Mechanics of Deformable Bodies 1' && topic === 'Simple Stress') {
    return {
      heading: 'Simple Stress — nine class problems with worked solutions',
      body: 'This lesson follows the class handout titled “Simple Stress” and the handwritten solution pages supplied with it. It covers direct normal stress in tension and compression, equilibrium of cables and trusses, allowable stress, hollow circular sections, composite axial members, cable-supported bars, and force limits. The nine worked problems retain the given loads, dimensions, material limits, and reported results from the supplied material. Figure geometry is described in each problem. Use N and mm consistently when evaluating stress in MPa, because 1 MPa = 1 N/mm².',
      prerequisites: [
        'Resolve forces into horizontal and vertical components and apply ΣFx = 0, ΣFy = 0, and ΣM = 0.',
        'Convert kN to N, m to mm when needed, and kg mass to weight using W = mg.',
        'Recognize tension, compression, allowable stress, and cross-sectional area.'
      ],
      detail: [
        'Normal stress: σ = P/A. Tensile stress acts away from a section; compressive stress acts toward the section.',
        'For an allowable-stress problem, calculate the force capacity for every relevant member and use the smallest permitted load.',
        'For a hollow circular section, A = (π/4)(Do² − Di²). For a tube with thickness t, the exact annular area is A = (π/4)[Do² − (Do − 2t)²].',
        'For an axially loaded assembly, make a free-body diagram at each segment to determine its internal axial force before checking stress.',
        'For a cable, use equilibrium to find cable tension first, then divide by the cable cross-sectional area to obtain stress.'
      ],
      equationNotes: [
        { equation: 'σ = P/A', variables: 'σ = normal stress (MPa or N/mm²); P = axial force (N); A = cross-sectional area (mm²).', assumptions: 'The member is prismatic over the section and the axial force is concentric for the simple direct-stress model.', limitation: 'Does not by itself check buckling, stress concentrations, connection failure, fatigue, or other limit states.' },
        { equation: 'A = πd²/4 (solid round); A = π/4(Do² − Di²) (hollow round)', variables: 'd = solid diameter; Do = outside diameter; Di = inside diameter; all diameters in the same length unit.', assumptions: 'Circular cross-sections are concentric and dimensions are measured consistently.', limitation: 'Use the actual net section and account for holes, corrosion, threads, or other reductions where applicable.' },
        { equation: 'ΣFx = 0; ΣFy = 0; ΣM = 0', variables: 'Force components in N or kN; moments in N·m or kN·m.', assumptions: 'The body or joint is in static equilibrium.', limitation: 'Equilibrium must be applied to a correct free-body diagram; it does not establish material capacity on its own.' },
        { equation: 'Pallow = σallow A', variables: 'Pallow = allowable axial force; σallow = allowable stress; A = effective cross-sectional area.', assumptions: 'The stated allowable stress applies to the material, loading direction, and member condition in the problem.', limitation: 'For compression members, buckling may govern before the simple stress capacity is reached.' }
      ],
      workedExamples: [
        { title: 'Problem 1 — Maximum load carried by two inclined wires', problem: 'Determine the largest W supported at joint A by wires AB and AC. Wire AB is inclined 30° above the horizontal and wire AC is inclined 45° above the horizontal. The allowable stresses are 100 MPa in AB and 150 MPa in AC. Areas: AAB = 400 mm² and AAC = 200 mm².', solution: [
          'At joint A, ΣFx = 0: TAB cos 30° = TAC cos 45°, so TAB = 0.81650 TAC.',
          'ΣFy = 0: TAB sin 30° + TAC sin 45° = W. Substitution gives TAC = 0.89657W and TAB = 0.73205W.',
          'For AB: (0.73205W)/400 ≤ 100 N/mm², giving W ≤ 54.64 kN.',
          'For AC: (0.89657W)/200 ≤ 150 N/mm², giving W ≤ 33.46 kN.',
          'The smaller capacity governs: Wmax = 33.46 kN.'
        ]},
        { title: 'Problem 2 — Stresses in truss members DF, CE, and BD', problem: 'For the truss shown in the handout, calculate stresses in DF, CE, and BD. Each member area is 1,200 mm². Loads are 100 kN downward at C and 200 kN downward at E. Bottom panel lengths are 4 m, 3 m, and 3 m; vertical dimensions are 6 m at B and 4 m at D. Indicate tension or compression.', solution: [
          'Whole-truss moment equilibrium about A: Fv(10) − 100(4) − 200(7) = 0, so Fv = 180 kN upward.',
          'Vertical equilibrium: Av + 180 − 100 − 200 = 0, so Av = 120 kN upward. Horizontal equilibrium gives Ah = 0.',
          'At joint F, DF has a 3–4–5 direction: (4/5)FDF = 180 kN, hence FDF = 225 kN compression.',
          'Using a section through the indicated members and moment equilibrium, the supplied handwritten solution reports FCE = 135 kN tension and FBD = 96.19 kN compression.',
          'Divide by 1,200 mm²: σDF = 187.50 MPa (C); σCE = 112.50 MPa (T); σBD = 80.16 MPa (C).'
        ]},
        { title: 'Problem 3 — Required areas of truss bars BE, BF, and CF', problem: 'Determine the areas of BE, BF, and CF so stress does not exceed 100 MN/m² in tension or 80 MN/m² in compression. The truss has vertical dimensions 8 m above and below C, horizontal dimensions AC = 6 m, CF = 3 m, FG = 3 m, and downward loads of 40 kN at F and 50 kN at G.', solution: [
          'Analyze the whole truss for support reactions, then use a section through BE, BF, and CF. The supplied handwritten solution reports FBE = 62.5 kN tension, FBF = 42.70 kN tension, and FCF = 52.5 kN compression.',
          'BE: ABE = 62,500 N/(100 N/mm²) = 625 mm².',
          'BF: ABF = 42,700/(100) ≈ 427.7 mm².',
          'CF: ACF = 52,500/(80) = 656.25 mm². The lower compressive allowable stress is used as stated to reduce buckling risk.',
          'Reported areas: ABE = 625 mm²; ABF ≈ 427.7 mm²; ACF = 656.25 mm².'
        ]},
        { title: 'Problem 4 — Inside diameter of a hollow cast-iron column', problem: 'A cast-iron column carries 250 kN axial compression. Outside diameter = 200 mm; limiting compressive stress = 50 MPa. Determine the inside diameter.', solution: [
          'Required area: A = P/σ = 250,000/(50) = 5,000 mm².',
          'For a hollow circular section: 5,000 = (π/4)(200² − Di²).',
          'Rearrange: Di² = 40,000 − (4 × 5,000/π) = 33,633.8 mm².',
          'Di = √33,633.8 = 183.4 mm, matching the supplied handwritten result.'
        ]},
        { title: 'Problem 5 — Outside diameter of a hollow steel tube', problem: 'A hollow steel tube carries 500 kN tension at 140 MN/m². Wall thickness is one-tenth of the outside diameter. Determine the outside diameter.', solution: [
          'Let outside diameter be D and thickness t = 0.1D. The supplied handwritten solution uses the thin-wall approximation A ≈ πDt = πD²/10.',
          'Using σ = P/A: 140 N/mm² = 500,000/[πD²/10].',
          'D² = (500,000 × 10)/(140π) = 11,368.2 mm², so D ≈ 106.62 mm.',
          'The reported 106.62 mm follows the thin-wall approximation. Using the exact annular area A = (π/4)[D² − (0.8D)²] gives a different result (about 112.4 mm); therefore, treat the handout answer as approximate, not exact.'
        ]},
        { title: 'Problem 6 — Maximum P in an aluminum–steel–bronze assembly', problem: 'A steel tube is rigidly attached between an aluminum rod and a bronze rod. Areas: aluminum 200 mm², steel 400 mm², bronze 500 mm². Axial loads shown are P at the left end, 3P acting leftward at the aluminum–steel junction, and 2P acting leftward at the steel–bronze junction. Allowable stresses: 80 MPa in aluminum, 150 MPa in steel, 100 MPa in bronze. Find maximum P.', solution: [
          'Aluminum segment force = P. Capacity = 80 × 200 = 16,000 N = 16 kN, so P ≤ 16 kN.',
          'Steel segment force magnitude = 2P. Capacity = 150 × 400 = 60 kN, so 2P ≤ 60 kN and P ≤ 30 kN.',
          'Bronze segment force magnitude = 4P. Capacity = 100 × 500 = 50 kN, so 4P ≤ 50 kN and P ≤ 12.5 kN.',
          'Bronze governs: Pmax = 12.5 kN.'
        ]},
        { title: 'Problem 7 — Stress in a cable supporting a homogeneous bar', problem: 'A homogeneous 150 kg bar AB carries a 2 kN downward force at A. It is pinned at B and supported by a 10 mm diameter cable CD attached at C. The bar is 6 m long; C is 3 m from A and 3 m from B; D is 4 m above B, forming a 3–4–5 cable triangle. Determine cable stress.', solution: [
          'Bar weight: W = mg = 150(9.81) = 1,471.5 N = 1.4715 kN, acting at midpoint C.',
          'Let T be cable tension. Its vertical component is (4/5)T. Moments about B: (4/5)T(3) = 2(6) + 1.4715(3), in kN·m.',
          '2.4T = 16.4145, so T = 6.8394 kN.',
          'Cable area = π(10²)/4 = 78.54 mm².',
          'σCD = 6,839.4/78.54 = 87.08 MPa.'
        ]},
        { title: 'Problem 8 — Largest additional load and its position on a suspended bar', problem: 'A homogeneous 1,000 kg bar AB, 2 m long, is suspended by vertical cables AC and BD. Each cable area is 400 mm². Allowable stress is 100 MPa in AC and 50 MPa in BD. Determine the largest additional downward force P and its distance x from A.', solution: [
          'Bar weight: W = 1,000(9.81) = 9.81 kN, acting 1 m from A.',
          'Cable capacities: TAC = 100 × 400 = 40 kN; TBD = 50 × 400 = 20 kN.',
          'Vertical equilibrium at both cable limits: P + W = TAC + TBD, so P = 40 + 20 − 9.81 = 50.19 kN.',
          'Moments about A: TBD(2) = P(x) + W(1). Thus x = [20(2) − 9.81]/50.19 = 0.601 m.',
          'Reported result: Pmax = 50.19 kN at x ≈ 0.60 m from A.'
        ]},
        { title: 'Problem 9 — Heaviest cylinder supported by a cable and bar', problem: 'A cylinder rests against a vertical wall and a weightless inclined bar AB. The bar is 10 m long, with horizontal projection 6 m and vertical rise 8 m. Cable BC is horizontal, has area 100 mm², and allowable stress 50 MN/m². The cylinder contacts the bar 4 m from A. Determine the heaviest cylinder.', solution: [
          'Maximum cable tension: TBC = σallow A = 50 N/mm² × 100 mm² = 5,000 N = 5 kN.',
          'The 6–8–10 geometry defines the bar direction. Taking moments about A for the weightless bar, the supplied solution obtains contact normal force N = 10 kN.',
          'Resolve the contact force vertically using the 6–8–10 triangle: W = (6/10)N = 0.6(10) = 6 kN.',
          'Reported maximum cylinder weight: Wmax = 6 kN.'
        ]}
      ],
      applications: [
        'Checking tie rods, hangers, cables, and tension members against allowable tensile stress.',
        'Checking columns and hollow members under concentric compression while separately considering buckling.',
        'Sizing bars in trusses and axial assemblies from member forces and allowable stresses.',
        'Determining cable forces and support reactions in suspended bars and simple lifting arrangements.'
      ],
      practiceExercises: [
        'Problem 1: Which wire governs the maximum load, AB or AC, and why?',
        'Problem 2: State the support reactions and classify DF, CE, and BD as tension or compression.',
        'Problem 3: Explain why the compressive allowable stress is lower than the tensile allowable stress in the handout.',
        'Problem 4: Write the annular-area equation and solve for the unknown inside diameter.',
        'Problem 5: Compare the thin-wall approximation with the exact annular-area equation.',
        'Problem 6: Identify the segment that governs the maximum applied P.',
        'Problem 7: Explain why only the vertical component of cable tension contributes to the moment about B.',
        'Problem 8: Determine the load position from moment equilibrium after both cable limits are reached.',
        'Problem 9: Explain how the 6–8–10 geometry is used to resolve the contact force.'
      ],
      answerKey: [
        'AC governs; Wmax = 33.46 kN.',
        'Av = 120 kN; Fv = 180 kN; DF = 187.50 MPa (C), CE = 112.50 MPa (T), BD = 80.16 MPa (C).',
        'ABE = 625 mm²; ABF ≈ 427.7 mm²; ACF = 656.25 mm².',
        'Di ≈ 183.4 mm.',
        'D ≈ 106.62 mm using the supplied thin-wall approximation.',
        'Bronze governs; Pmax = 12.5 kN.',
        'σCD ≈ 87.08 MPa.',
        'Pmax = 50.19 kN; x ≈ 0.60 m from A.',
        'Wmax = 6 kN.'
      ],
      commonMistakes: [
        'Using one member’s allowable stress for every member when materials or areas differ.',
        'Forgetting to resolve an inclined cable force before applying equilibrium.',
        'Mixing N with kN or m with mm in σ = P/A.',
        'Using the outside-circle area instead of the annular area for a hollow member.',
        'Treating a compressive stress check as a complete column design without checking buckling.',
        'Treating Problem 5’s thin-wall approximation as exact; t/Do = 0.1 warrants checking the exact annular area.'
      ],
      sources: [
        'Class handout supplied for the Simple Stress lesson, including the nine problem statements, figures, and handwritten worked solutions (six pages).',
        'Numerical results are transcribed from the supplied handwritten solutions. Problem 5 is flagged because the handwritten thin-wall approximation differs from the exact annular-area calculation.'
      ],
      sectionSummary: 'The nine class problems apply direct stress, allowable stress, equilibrium, truss-member force analysis, hollow-section area, composite axial loading, cable tension, and moment equilibrium. The governing result is checked against every applicable member or material limit.'
    }
  }
  const disciplineBookLesson = getDisciplineFoundationLesson(fieldName, subject[0], topic, index) || getAdditionalEngineeringLesson(fieldName, subject[0], topic, index)
  if (disciplineBookLesson) return disciplineBookLesson
  if (subject[0] === 'Engineering Mathematics 1') {
    const textbookChapter = getEngineeringMathematics1Chapter(topic, index)
    if (textbookChapter) return textbookChapter
  }
  const authoredEngineeringLesson = getAuthoredEngineeringLesson(subject[0], topic, index)
  if (authoredEngineeringLesson) return authoredEngineeringLesson
  const coreAuthoredLesson = getAuthoredCoreLesson(fieldName, subject[0], topic, index)
  if (coreAuthoredLesson) return coreAuthoredLesson
  const authoredLesson = detailedLessonCatalog[`${fieldName}::${subject[0]}::${topic}`]
  if (authoredLesson && authoredLesson[index]) {
    return {
      ...authoredLesson[index],
      sources: [
        'Stewart, James. Calculus: Early Transcendentals. Use the edition assigned by your instructor; consult the sections on functions, models, and graphs.',
        'OpenStax. Precalculus. Sections on functions and their graphs; available as an open educational resource.'
      ]
    }
  }
  const crossDisciplineParts = crossDisciplineTextbookLessons[topic]
  if (crossDisciplineParts && crossDisciplineParts[index]) {
    const [heading, body, detail] = crossDisciplineParts[index]
    return { heading, body, detail, sources: (lesson.sources && lesson.sources.length ? lesson.sources : (engineeringBooks[fieldName] || [])) }
  }
  if (fieldName === 'Civil Engineering' && dynamicsTextbookLessons[topic]) {
    const [heading, body, detail] = dynamicsTextbookLessons[topic][index] || dynamicsTextbookLessons[topic][0]
    return { heading, body, detail: [detail], sources: [
      'Hibbeler, R. C. Engineering Mechanics: Dynamics, 15th ed., Pearson. Relevant chapters on particle kinematics, particle kinetics, work-energy, impulse-momentum, and rigid-body dynamics.',
      'Beer, F. P., Johnston, E. R., Mazurek, D. F., et al. Vector Mechanics for Engineers: Dynamics, 12th ed., McGraw-Hill. Relevant sections on particle and rigid-body dynamics.'
    ] }
  }
  const expanded = fieldName === 'Civil Engineering' ? staticsExpansionLessons(topic) : null
  if (expanded && expanded[index]) return expanded[index]
  const sources = engineeringBooks[fieldName] || []
  if (fieldName === 'Civil Engineering' && subject[0] === 'Engineering Mechanics' && topic === 'Equilibrium of particles') {
    return {
      ...equilibriumParticleLessons[index],
      sources: [
        'Hibbeler, R. C. Engineering Mechanics: Statics, 15th edition (SI Units / Global Edition). Pearson. Chapter 3: Equilibrium of a Particle.',
        'Beer, F. P., Johnston, E. R., Mazurek, D. F., et al. Vector Mechanics for Engineers: Statics, 12th edition. McGraw-Hill. Statics of Particles: equilibrium sections.'
      ]
    }
  }
  if (fieldName === 'Civil Engineering' && subject[0] === 'Engineering Mechanics' && topic === 'Moments and couples') {
    return { ...momentsCouplesLessons[index], sources: [
      'Hibbeler, R. C. Engineering Mechanics: Statics, 15th edition. Pearson. Chapter on Force System Resultants: moments, couples, and equivalent systems.',
      'Beer, F. P., Johnston, E. R., Mazurek, D. F., et al. Vector Mechanics for Engineers: Statics, 12th edition. McGraw-Hill. Sections on moments and couples.'
    ] }
  }
  if (fieldName === 'Civil Engineering' && subject[0] === 'Engineering Mechanics' && topic === 'Force systems and vector resolution') {
    return {
      ...forceSystemsStaticalLessons[index],
      sources: [
        'Hibbeler, R. C. Engineering Mechanics: Statics, 15th edition (SI Units / Global Edition). Pearson. Chapter 2: Force Vectors; follow-on Chapters 3–4 cover particle equilibrium and force-system resultants.',
        'Beer, F. P., Johnston, E. R., Mazurek, D. F., et al. Vector Mechanics for Engineers: Statics, 12th edition. McGraw-Hill. Chapters 1–2: Introduction and Statics of Particles.'
      ]
    }
  }
  // Use the discipline-aware chapter engine for every topic without a fully authored module.
  // Existing hand-authored topic modules above retain priority.
  return buildComprehensiveLesson(fieldName, subject[0], topic, index, engineeringBooks[fieldName] || [])
}
function TopicPracticeCorner({ fieldName, subjectName, topicName, module }) {
  // Practice Corner is a dedicated assessment for this exact topic.
  // Never recycle worked examples, chapter-review questions, or generic lesson text here.
  const authoredExercises = Array.isArray(module?.practiceExercises)
    ? module.practiceExercises.filter(Boolean)
    : []
  const authoredAnswers = Array.isArray(module?.answerKey) ? module.answerKey : []
  const exercises = authoredExercises.map((prompt, index) => ({
    prompt: typeof prompt === 'string'
      ? prompt
      : prompt.prompt || prompt.question || String(prompt),
    answer: authoredAnswers[index] || (typeof prompt === 'object' ? prompt.answer || '' : '')
  })).filter(item => item.prompt)

  const [revealed, setRevealed] = useState({})
  const [attempted, setAttempted] = useState({})
  const completedCount = Object.values(attempted).filter(Boolean).length
  const cornerKey = `${fieldName}::${subjectName}::${topicName}`

  useEffect(() => {
    setRevealed({})
    setAttempted({})
  }, [cornerKey])

  return (
    <section className="mt-5 rounded-xl border border-violet-400/20 bg-violet-400/[0.045] p-5" aria-label={`Practice Corner for ${topicName}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">Dedicated topic assessment</p>
          <h3 className="mt-1 text-lg font-bold text-white">Practice Corner</h3>
          <p className="mt-1 text-sm leading-6 text-slate-400">{subjectName} · {topicName}</p>
          <p className="mt-1 text-sm leading-6 text-slate-400">This practice set belongs only to this topic. It is kept separate from worked examples and chapter review questions.</p>
        </div>
        {exercises.length > 0 && <span className="rounded-full border border-violet-300/20 px-3 py-1.5 text-xs text-violet-200">{completedCount}/{exercises.length} attempted</span>}
      </div>
      {exercises.length > 0 ? <>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-violet-400 transition-all" style={{ width: `${completedCount / exercises.length * 100}%` }} /></div>
        <div className="mt-4 space-y-3">
          {exercises.map((exercise, index) => (
            <article key={`${cornerKey}::practice::${index}`} className="rounded-xl border border-white/10 bg-[#0b1220] p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-400/10 text-xs font-bold text-violet-200">{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-6 text-slate-200">{exercise.prompt}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button onClick={() => setAttempted(previous => ({ ...previous, [index]: !previous[index] }))} className={`rounded-lg border px-3 py-2 text-xs font-medium ${attempted[index] ? 'border-green-400/30 bg-green-400/10 text-green-300' : 'border-white/10 text-slate-300 hover:bg-white/5'}`}>{attempted[index] ? '✓ Attempted' : 'Mark attempted'}</button>
                    {exercise.answer && <button onClick={() => setRevealed(previous => ({ ...previous, [index]: !previous[index] }))} className="rounded-lg border border-violet-300/20 px-3 py-2 text-xs font-medium text-violet-200 hover:bg-violet-400/10">{revealed[index] ? 'Hide answer / solution' : 'Reveal answer / solution'}</button>}
                  </div>
                  {revealed[index] && exercise.answer && <div className="mt-3 rounded-lg border border-violet-300/15 bg-violet-400/[0.06] p-3 text-sm leading-6 text-slate-300"><p className="mb-1 text-xs font-semibold uppercase tracking-wider text-violet-200">Answer / solution</p>{exercise.answer}</div>}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-slate-500">Solve each question independently. Show formulas, reasoning, substitutions, units, and final interpretation where relevant.</p>
      </> : (
        <div className="mt-4 rounded-xl border border-dashed border-violet-300/20 bg-[#0b1220]/70 p-4">
          <p className="text-sm font-medium text-slate-200">A dedicated practice set is not available for this topic yet.</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">This section will contain its own questions and answer solutions when authored. Worked examples and chapter review questions will remain in their separate lesson sections and will not be copied here.</p>
        </div>
      )}
    </section>
  )
}


function SavedLessonsWorkspace({ onOpen }) {
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('engineering-hub-study-saved') || '[]') } catch { return [] }
  })
  const [query, setQuery] = useState('')

  function refreshSaved() {
    try { setSaved(JSON.parse(localStorage.getItem('engineering-hub-study-saved') || '[]')) } catch { setSaved([]) }
  }

  useEffect(() => {
    window.addEventListener('storage', refreshSaved)
    window.addEventListener('engineering-saved-lessons-updated', refreshSaved)
    return () => {
      window.removeEventListener('storage', refreshSaved)
      window.removeEventListener('engineering-saved-lessons-updated', refreshSaved)
    }
  }, [])

  const lessons = saved.map(key => {
    const [field, subject, ...topicParts] = String(key).split('::')
    const topic = topicParts.join('::')
    return { key, field, subject, topic, valid: Boolean(field && subject && topic) }
  }).filter(item => item.valid)
  const filtered = lessons.filter(item => `${item.field} ${item.subject} ${item.topic}`.toLowerCase().includes(query.toLowerCase()))

  function removeLesson(key) {
    const next = saved.filter(item => item !== key)
    setSaved(next)
    localStorage.setItem('engineering-hub-study-saved', JSON.stringify(next))
    window.dispatchEvent(new Event('engineering-saved-lessons-updated'))
  }

  return (
    <section>
      <PageHeading eyebrow="Learning · your personal library" title="Saved Lessons" description="Lessons you bookmark from Areas of Study appear here. Open a saved lesson again or remove it from your list." />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-400">{lessons.length} saved {lessons.length === 1 ? 'lesson' : 'lessons'}</p>
        <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search saved lessons..." className="field-input sm:max-w-xs" />
      </div>
      {filtered.length > 0 ? <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map(item => <article key={item.key} className="rounded-2xl border border-white/10 bg-[#101827] p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">{item.field}</p>
          <h2 className="mt-2 font-semibold text-white">{item.topic}</h2>
          <p className="mt-1 text-sm text-slate-400">{item.subject}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => onOpen({ field: item.field, subject: item.subject, topic: item.topic })} className="rounded-lg bg-cyan-400 px-3 py-2 text-xs font-semibold text-slate-950">Open lesson →</button>
            <button type="button" onClick={() => removeLesson(item.key)} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 hover:border-red-400/30 hover:text-red-300">Remove</button>
          </div>
        </article>)}
      </div> : <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-5 py-12 text-center">
        <BookOpen size={30} className="mx-auto text-slate-500"/>
        <h2 className="mt-3 font-semibold text-white">{saved.length ? 'No matching saved lessons' : 'No saved lessons yet'}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">{saved.length ? 'Try a different search.' : 'Open Engineering Fields → choose a subject and topic → tap Save lesson. Your saved lessons will appear here.'}</p>
      </div>}
    </section>
  )
}

function AreasOfStudyWorkspace({ initialField = 'Civil Engineering', embedded = false, initialSavedLesson = null }) {
  const [fieldName, setFieldName] = useState(initialField)
  const [academicYear, setAcademicYear] = useState('Year 1')
  const [semester, setSemester] = useState('First Semester')
  const [subjectIndex, setSubjectIndex] = useState(0)
  const [topicIndex, setTopicIndex] = useState(0)
  const [subLessonIndex, setSubLessonIndex] = useState(0)
  const [search, setSearch] = useState('')
  const [view, setView] = useState('subjects')
  const [completed, setCompleted] = useState(() => { try { return JSON.parse(localStorage.getItem('engineering-hub-study-completed') || '[]') } catch { return [] } })
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem('engineering-hub-study-saved') || '[]') } catch { return [] } })
  const [savedToast, setSavedToast] = useState(null)
  const [progressUserId, setProgressUserId] = useState(null)
  const [progressLoading, setProgressLoading] = useState(true)
  const [progressError, setProgressError] = useState('')
  const currentField = studyCurriculum.find(item => item.field === fieldName) || studyCurriculum[0]
  const curriculumSubjectNames = getEngineeringSubjects(fieldName, academicYear, semester)
  const geodeticSubjectDescriptions = {
    'GEOE 111 — General Surveying 1': 'Introduces the principles, instruments, measurements, field procedures, and quality practices used to determine relative positions and elevations on the Earth’s surface.',
    'GEOE 112 — Introduction to the Laws on Private and Public Land': 'Examines Philippine land classification, ownership, titling, registration, cadastral records, boundary evidence, and the legal responsibilities that guide land and geodetic practice.',
    'GEOE 113 — General Surveying 2': 'Develops applied surveying methods for differential leveling, traverses, coordinate computation, parcel area determination, topographic surveys, and field adjustment.',
    'GEOE 114 — Cartography': 'Studies the design, compilation, interpretation, and evaluation of maps, including scale, projections, coordinate grids, symbolization, generalization, and digital map production.',
    'GEOE 115 — Principles of Geology': 'Introduces Earth materials and processes relevant to geodetic work, including minerals, rocks, structures, landforms, geologic time, and the interpretation of terrain.',
    'GEOE 121 — Engineering Surveys': 'Covers survey control, route and construction surveys, setting-out, as-built measurements, earthwork quantities, deformation monitoring, and project tolerances.',
    'GEOE 122 — Geometric Geodesy': 'Studies the mathematical geometry of the Earth, reference ellipsoids, geodetic coordinates, datums, ellipsoidal distances, azimuths, and geodesic computations.',
    'GEOE 123 — Theory of Errors and Adjustments': 'Develops statistical methods for evaluating observations and uncertainty, including probability, error propagation, least-squares estimation, residual analysis, and network reliability.',
    'GEOE 124 — Hydrographic Surveying': 'Introduces the planning and execution of surveys in rivers, lakes, coastal waters, and seas, including water-level datums, depth measurement, positioning, bathymetry, and data quality.',
    'GEOE 125 — Physical Geodesy': 'Examines the Earth’s gravity field and its use in geodesy, including gravitational potential, normal gravity, geoid models, height systems, gravity observations, and reductions.',
    'GEOE 126 — Geodetic Engineering Laws, Obligations, Contracts and Ethics': 'Explores the legal framework and professional responsibilities of geodetic engineers, including licensure, obligations, contracts, ethical conduct, and accountability in practice.',
    'GEOE 127 — Satellite Geodesy': 'Studies satellite-based positioning and geodetic observation, with emphasis on GNSS constellations, signals, measurement models, reference frames, precise positioning, and error control.',
    'GEOE 128 — Geodetic Computations and Adjustments': 'Applies numerical and computational techniques to coordinate transformations, projections, traverse and network adjustment, area and volume calculations, and uncertainty reporting.',
    'GEOE 129 — Geodetic Surveying': 'Integrates geodetic control design, horizontal and vertical observations, network establishment, terrestrial and satellite methods, monumentation, adjustment, and technical reporting.'
  }
  const normalizeCurriculumLabel = value => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  const activeSubjects = curriculumSubjectNames
    .map(name => {
      const existing = currentField.subjects.find(subject => normalizeCurriculumLabel(formatSubjectTitle(subject[0])) === normalizeCurriculumLabel(formatSubjectTitle(name)))
      const source = existing || [
        name,
        geodeticSubjectDescriptions[name] || `Core principles, methods, and engineering applications in ${formatSubjectTitle(name)}.`,
        subjectTopicCatalog[name] || subjectTopicCatalog[formatSubjectTitle(name)] || [`Course overview and scope — ${formatSubjectTitle(name)}`]
      ]
      const isConstructionMaterialsSubject = fieldName === 'Civil Engineering'
        && normalizeCurriculumLabel(name) === normalizeCurriculumLabel('CE 123 — Construction Materials and Testing 1')
      const constructionMaterialsTopics = [
        'Types of construction',
        'Twenty basic construction materials',
        'Twenty construction testing methods',
        'Construction testing apparatus and laboratory equipment'
      ]
      const topicSource = isConstructionMaterialsSubject ? constructionMaterialsTopics : (source[2] || [])
      const uniqueTopics = [...new Map(topicSource.filter(Boolean).map(topic => [normalizeCurriculumLabel(topic), topic])).values()]
      return [source[0], source[1], uniqueTopics]
    })
    .filter((subject, index, list) => list.findIndex(item => normalizeCurriculumLabel(formatSubjectTitle(item[0])) === normalizeCurriculumLabel(formatSubjectTitle(subject[0]))) === index)
  const currentSubject = activeSubjects[subjectIndex] || activeSubjects[0] || currentField.subjects[0]
  const currentTopic = currentSubject[2][topicIndex] || currentSubject[2][0]
  const topicKey = `${fieldName}::${currentSubject[0]}::${currentTopic}`
  const lesson = makeLesson(fieldName, currentSubject, currentTopic)
  const topicModule = normalizeTopicLearningContent(buildTopicModule(fieldName, currentSubject, currentTopic, lesson, subLessonIndex))
  const hasAuthoredTopic = Boolean(topicModule?.body)
  const lessonTextParts = [
    topicModule?.body || '',
    ...(topicModule?.detail || []),
    ...(topicModule?.workedExamples || []).flatMap(example => [example.title || '', example.problem || '', ...(example.solution || [])]),
    ...(topicModule?.applications || []),
    ...(topicModule?.prerequisites || []),
    ...(topicModule?.keyTerms || []).flatMap(item => [item.term || '', item.meaning || '']),
    ...(topicModule?.equationNotes || []).flatMap(item => [item.equation || '', item.variables || '', item.assumptions || '', item.limitation || '']),
    ...(topicModule?.derivationSteps || []),
    ...(topicModule?.commonMistakes || []),
    ...(topicModule?.practiceExercises || []),
    ...(topicModule?.answerKey || []),
    ...(topicModule?.reviewQuestions || []),
    topicModule?.sectionSummary || '',
    ...Object.values(topicModule?.engineeringCaseStudy || {})
  ]
  const lessonWordCount = lessonTextParts
    .filter(part => typeof part === 'string')
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  const meetsLessonWordMinimum = lessonWordCount >= 30000
  const authoredMathChapter = currentSubject[0] === 'Engineering Mathematics 1' ? engineeringMathematics1Textbook.chapters[currentTopic] : null
  const disciplineFoundationBook = getDisciplineFoundationBook(fieldName, currentSubject[0]) || getAdditionalEngineeringBook(fieldName, currentSubject[0])
  const disciplineBookPart = disciplineFoundationBook ? Object.entries(disciplineFoundationBook.parts).find(([, chapters]) => chapters.some(chapter => chapter.title === currentTopic)) : null
  const disciplineBookChapter = disciplineBookPart?.[1]?.find(chapter => chapter.title === currentTopic) ?? null
  const authoredEngineeringChapter = getAuthoredEngineeringChapter(currentSubject[0], currentTopic)
  const rawLessonSequence = authoredMathChapter ? authoredMathChapter.sections.map(section => section.heading) : disciplineBookChapter ? disciplineBookChapter.sections.map(section => section.heading) : authoredEngineeringChapter ? authoredEngineeringChapter.map(section => section.heading) : []
  const currentLessonSequence = [...new Map(rawLessonSequence.filter(Boolean).map(heading => [normalizeCurriculumLabel(heading), heading])).values()]
  const subLessonCount = Math.max(1, currentLessonSequence.length)
  const allTopics = [...new Set(studyCurriculum.flatMap(field => field.subjects.flatMap(subject => [...new Map(subject[2].map(topic => [normalizeCurriculumLabel(topic), topic])).values()].map(topic => `${field.field}::${subject[0]}::${topic}`))))]
  const progress = allTopics.length ? Math.round(completed.filter(item => allTopics.includes(item)).length / allTopics.length * 100) : 0
  const filteredSubjects = activeSubjects.filter(subject => `${subject[0]} ${subject[1]} ${subject[2].join(' ')}`.toLowerCase().includes(search.toLowerCase()))
  const totalInSubject = currentSubject[2].length
  const previousTopic = topicIndex > 0 ? currentSubject[2][topicIndex - 1] : null
  const nextTopic = topicIndex < totalInSubject - 1 ? currentSubject[2][topicIndex + 1] : null

  useEffect(() => {
    let active = true

    async function loadLessonProgress() {
      setProgressLoading(true)
      setProgressError('')

      const { data: { user }, error: authError } = await supabase.auth.getUser()
      if (!active) return

      if (authError || !user) {
        setProgressUserId(null)
        setProgressError('Sign in to sync lesson progress across devices. Your current browser progress is still available.')
        setProgressLoading(false)
        return
      }

      setProgressUserId(user.id)

      const { data, error } = await supabase
        .from('engineering_lesson_progress')
        .select('field_name, subject, topic, completed')
        .eq('user_id', user.id)

      if (!active) return

      if (error) {
        // Keep browser progress visible if the cloud table is unavailable or not migrated yet.
        const localFallback = (() => {
          try {
            const value = JSON.parse(localStorage.getItem('engineering-hub-study-completed') || '[]')
            return Array.isArray(value) ? value : []
          } catch {
            return []
          }
        })()
        setCompleted(localFallback)
        setProgressError(`Cloud progress is unavailable: ${error.message}. Showing progress saved on this device until the database migration is applied.`)
        setProgressLoading(false)
        return
      }

      const serverCompleted = (data || [])
        .filter(item => item.completed)
        .map(item => `${item.field_name}::${item.subject}::${item.topic}`)
      const localCompleted = (() => {
        try {
          const value = JSON.parse(localStorage.getItem('engineering-hub-study-completed') || '[]')
          return Array.isArray(value) ? value : []
        } catch {
          return []
        }
      })()
      const mergedCompleted = [...new Set([...serverCompleted, ...localCompleted])]

      // Migrate completed lessons previously saved only in this browser.
      const missingLocalProgress = localCompleted.filter(key => !serverCompleted.includes(key))
      if (missingLocalProgress.length) {
        const rows = missingLocalProgress.map(key => {
          const [field_name, subject, ...topicParts] = key.split('::')
          return {
            user_id: user.id,
            field_name,
            subject,
            topic: topicParts.join('::'),
            completed: true,
            completed_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        }).filter(row => row.field_name && row.subject && row.topic)

        if (rows.length) {
          const { error: migrationError } = await supabase
            .from('engineering_lesson_progress')
            .upsert(rows, { onConflict: 'user_id,field_name,subject,topic' })

          if (!active) return
          if (migrationError) {
            setProgressError(`Progress loaded, but older browser progress could not be synced: ${migrationError.message}`)
          }
        }
      }

      setCompleted(mergedCompleted)
      localStorage.setItem('engineering-hub-study-completed', JSON.stringify(mergedCompleted))
      setProgressLoading(false)
    }

    loadLessonProgress().catch(loadError => { if (active) { setProgressError(loadError.message || 'Unable to load lesson progress. Your local progress remains available.'); setProgressLoading(false) } })
    return () => { active = false }
  }, [])

  function changeField(name) { setFieldName(name); setAcademicYear('Year 1'); setSemester('First Semester'); setSubjectIndex(0); setTopicIndex(0); setSubLessonIndex(0); setView('subjects'); setSearch('') }
  function openSubject(index) { setSubjectIndex(index); setTopicIndex(0); setSubLessonIndex(0); setView('topics') }

  async function saveTopicProgress(key, isCompleted) {
    const [field_name, subject, ...topicParts] = key.split('::')
    const topic = topicParts.join('::')
    if (!field_name || !subject || !topic) return false

    const now = new Date().toISOString()
    if (!progressUserId) {
      setProgressError('Progress is saved in this browser. Sign in to sync it across devices.')
      return true
    }

    try {
      const { error } = await supabase
        .from('engineering_lesson_progress')
        .upsert({
          user_id: progressUserId,
          field_name,
          subject,
          topic,
          completed: isCompleted,
          last_opened_at: now,
          completed_at: isCompleted ? now : null,
          updated_at: now
        }, { onConflict: 'user_id,field_name,subject,topic' })

      if (error) throw error
      setProgressError('')
      return true
    } catch (saveError) {
      setProgressError(`Could not sync lesson progress. Your browser copy is kept: ${saveError.message || 'Connection error'}`)
      return false
    }
  }

  function openTopic(index) {
    const topic = currentSubject[2][index]
    const key = `${fieldName}::${currentSubject[0]}::${topic}`
    setTopicIndex(index)
    setSubLessonIndex(0)
    setView('lesson')
    saveTopicProgress(key, completed.includes(key))
  }

  async function toggleComplete() {
    const wasCompleted = completed.includes(topicKey)
    if (!wasCompleted && !meetsLessonWordMinimum) return
    const next = wasCompleted
      ? completed.filter(item => item !== topicKey)
      : [...completed, topicKey]

    setCompleted(next)
    localStorage.setItem('engineering-hub-study-completed', JSON.stringify(next))

    // Keep the local completion state even when cloud sync fails.
    // The next successful sync can upload this browser copy without losing the student's work.
    await saveTopicProgress(topicKey, !wasCompleted)
  }
  function toggleSaved() {
    const isSaved = saved.includes(topicKey)
    const next = isSaved ? saved.filter(item => item !== topicKey) : [...saved, topicKey]
    setSaved(next)
    localStorage.setItem('engineering-hub-study-saved', JSON.stringify(next))
    window.dispatchEvent(new Event('engineering-saved-lessons-updated'))
    if (!isSaved) setSavedToast({ id: Date.now(), title: currentTopic, message: 'Saved successfully. Find it under Learning → Saved Lessons.' })
    else setSavedToast({ id: Date.now(), title: currentTopic, message: 'Removed from Saved Lessons.' })
  }

  useEffect(() => {
    if (!savedToast) return
    const timer = window.setTimeout(() => setSavedToast(null), 6500)
    return () => window.clearTimeout(timer)
  }, [savedToast])

  useEffect(() => {
    if (!initialSavedLesson || initialSavedLesson.field !== fieldName) return
    const years = engineeringCurricula[fieldName]?.years || {}
    for (const [year, semesters] of Object.entries(years)) {
      for (const semesterName of Object.keys(semesters || {})) {
        const subjects = getEngineeringSubjects(fieldName, year, semesterName)
        if (subjects.some(subject => subject[0] === initialSavedLesson.subject)) {
          setAcademicYear(year)
          setSemester(semesterName)
          return
        }
      }
    }
  }, [initialSavedLesson, fieldName])

  useEffect(() => {
    if (!initialSavedLesson || initialSavedLesson.field !== fieldName) return
    const subjectPosition = activeSubjects.findIndex(subject => subject[0] === initialSavedLesson.subject)
    if (subjectPosition < 0) return
    const topicPosition = activeSubjects[subjectPosition][2].indexOf(initialSavedLesson.topic)
    if (topicPosition < 0) return
    setSubjectIndex(subjectPosition)
    setTopicIndex(topicPosition)
    setSubLessonIndex(0)
    setView('lesson')
  }, [initialSavedLesson, fieldName, academicYear, semester])

  return (
    <section>
      {savedToast && <div role="status" aria-live="polite" className="fixed bottom-6 right-4 z-[100] w-[min(360px,calc(100vw-2rem))] rounded-2xl border border-cyan-300/30 bg-[#101d2d] p-4 shadow-2xl shadow-black/40 animate-in slide-in-from-bottom-3"><div className="flex items-start gap-3"><span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300"><CheckCircle2 size={18}/></span><div className="min-w-0 flex-1"><p className="text-sm font-semibold text-white">{savedToast.title}</p><p className="mt-1 text-xs leading-5 text-slate-300">{savedToast.message}</p><p className="mt-2 text-xs font-semibold text-cyan-300">Learning → Saved Lessons</p></div><button type="button" onClick={() => setSavedToast(null)} aria-label="Dismiss notification" className="text-slate-400 hover:text-white"><X size={16}/></button></div></div>}
      {!embedded && <PageHeading eyebrow="Curriculum · subjects · lessons" title="Areas of Study" description="Explore structured subjects and topic lessons across all 20 engineering disciplines." />}
      <Panel className="mb-5 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs uppercase tracking-wider text-cyan-300">Curriculum progress</p><p className="mt-1 text-2xl font-bold text-white">{completed.filter(item => allTopics.includes(item)).length} / {allTopics.length} topics completed</p></div><p className="text-3xl font-bold text-cyan-300">{progress}%</p></div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-all" style={{ width: `${progress}%` }} /></div>
        <p className="mt-2 text-xs text-slate-500">{progressLoading ? 'Loading your saved progress...' : progressUserId ? 'Your lesson progress is synced to your account across devices.' : 'Progress is saved in this browser. Sign in to sync across devices.'}</p>
        {progressError && <p className="mt-2 text-xs text-amber-300">{progressError}</p>}
      </Panel>
      {!embedded && <div className="mb-5 flex flex-wrap gap-2">{studyCurriculum.map(field => { const Icon = field.icon; return <button key={field.field} onClick={() => changeField(field.field)} className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${fieldName === field.field ? 'border-cyan-400 bg-cyan-400/10 text-cyan-200' : 'border-white/10 bg-[#101827] text-slate-400 hover:border-white/20'}`}><Icon size={15}/>{field.field.replace(' Engineering','')}</button> })}</div>}
      <div className="mb-4 flex flex-col gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-lg font-semibold text-white">{fieldName}</h2><p className="text-sm text-slate-400">{academicYear} · {semester} · {activeSubjects.length} subjects</p></div><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search subjects or topics..." className="field-input sm:max-w-xs" /></div>
        <div className="grid gap-2 sm:grid-cols-2">
          <label className="text-xs text-slate-400">Academic year<select value={academicYear} onChange={event => { setAcademicYear(event.target.value); setSubjectIndex(0); setTopicIndex(0); setView('subjects') }} className="field-input mt-1 w-full">{Object.keys(engineeringCurricula[fieldName]?.years || {}).map(year => <option key={year} value={year}>{year}</option>)}</select></label>
          <label className="text-xs text-slate-400">Semester<select value={semester} onChange={event => { setSemester(event.target.value); setSubjectIndex(0); setTopicIndex(0); setView('subjects') }} className="field-input mt-1 w-full">{Object.keys(engineeringCurricula[fieldName]?.years?.[academicYear] || {}).map(term => <option key={term} value={term}>{term}</option>)}</select></label>
        </div>
      </div>

      {view === 'subjects' && <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{filteredSubjects.map(subject => { const subjectTopics = subject[2].map(topic => `${fieldName}::${subject[0]}::${topic}`); const done = subjectTopics.filter(item => completed.includes(item)).length; return <button key={subject[0]} onClick={() => openSubject(activeSubjects.indexOf(subject))} className="rounded-xl border border-white/10 bg-[#101827] p-5 text-left transition-colors hover:border-cyan-400/30"><div className="flex items-start justify-between gap-3"><BookOpen className="text-cyan-300"/><span className="rounded-full bg-white/5 px-2 py-1 text-xs text-slate-400">{done}/{subject[2].length} done</span></div><h3 className="mt-4 font-semibold text-white">{formatSubjectTitle(subject[0])}</h3><p className="mt-2 min-h-10 text-sm leading-5 text-slate-400">{subject[1]}</p><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-cyan-400" style={{width: `${done / subject[2].length * 100}%`}} /></div><p className="mt-3 text-xs text-cyan-300">Open subject →</p></button> })}</div>}
      {view !== 'subjects' && <div className="grid gap-4 lg:grid-cols-[290px_minmax(0,1fr)]">
        <Panel className="p-4"><button onClick={() => setView('subjects')} className="mb-4 text-sm text-cyan-300">← All {fieldName} subjects</button><div className="mb-3 flex items-center justify-between gap-2"><h3 className="min-w-0 font-semibold text-white">{formatSubjectTitle(currentSubject[0])}</h3><span className="shrink-0 text-xs text-slate-500">{currentSubject[2].length} topics</span></div><div className="max-h-[58vh] space-y-1 overflow-y-auto overscroll-y-contain pr-1 [scrollbar-width:thin]">{currentSubject[2].map((topic, index) => { const key = `${fieldName}::${currentSubject[0]}::${topic}`; return <button key={topic} title={topic} onClick={() => openTopic(index)} className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs leading-5 transition-colors ${topicIndex === index && view === 'lesson' ? 'bg-cyan-400/10 text-cyan-200' : 'bg-white/[0.03] text-slate-400 hover:bg-white/[0.06]'}`}><span className="w-5 shrink-0 text-[10px] tabular-nums text-slate-600">{String(index + 1).padStart(2, '0')}</span><span className="min-w-0 flex-1 line-clamp-2">{topic}</span>{completed.includes(key) && <CheckCircle2 size={14} className="shrink-0 text-green-400"/>}</button> })}</div></Panel>
        <Panel className="p-5 sm:p-6">
          {view === 'topics' ? <><p className="text-xs uppercase tracking-wider text-cyan-300">Subject guide</p><h2 className="mt-2 text-2xl font-bold text-white">Start learning</h2><p className="mt-3 leading-7 text-slate-400">{currentSubject[1]}</p><p className="mt-3 text-sm text-slate-400">{currentSubject[2].length} topics · Choose a topic from the list to open its lesson.</p>
              {fieldName === 'Civil Engineering' && normalizeCurriculumLabel(formatSubjectTitle(currentSubject[0])) === normalizeCurriculumLabel('Geology for Civil Engineers') && <section className="mt-5 rounded-xl border border-sky-400/20 bg-sky-400/[0.04] p-4"><div className="flex items-center gap-2"><BookOpen size={18} className="text-sky-300"/><h3 className="font-semibold text-white">Geology Textbook & Visual Atlas</h3></div><p className="mt-2 text-sm leading-6 text-slate-400">The complete Physical Geology – 2nd Edition textbook is included here for this subject, together with the visual atlas, diagrams, geology branches, and civil-engineering applications.</p><div className="mt-4 flex flex-wrap gap-2"><a href="/reviewers/physical-geology-2nd-edition.html" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950">Open complete textbook <ExternalLink size={15}/></a><a href="/reviewers/geology-visual-atlas.html" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-sky-400/30 px-4 py-2.5 text-sm font-semibold text-sky-200">Open Geology Visual Atlas <ExternalLink size={15}/></a></div></section>}
              {fieldName === 'Civil Engineering' && normalizeCurriculumLabel(formatSubjectTitle(currentSubject[0])) === normalizeCurriculumLabel('Construction Methods & Project Management') && <section className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.04] p-4"><div className="flex items-center gap-2"><BookOpen size={18} className="text-emerald-300"/><h3 className="font-semibold text-white">Materials Engineering & Specializations</h3></div><p className="mt-2 text-sm leading-6 text-slate-400">Open the uploaded interactive course covering materials engineering foundations and specialist areas, including metals, ceramics, polymers, composites, electronic and energy materials, biomaterials, nanomaterials, corrosion, welding, characterization, failure analysis, surface engineering, computational materials, live labs, flashcards, quizzes, and searchable Q&A.</p><a href="/reviewers/material-engineers.html" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950">Open Materials Engineering course <ExternalLink size={15}/></a></section>}{fieldName === 'Civil Engineering' && normalizeCurriculumLabel(formatSubjectTitle(currentSubject[0])) === normalizeCurriculumLabel('Construction Materials and Testing 1') && <section className="mt-5 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] p-4"><div className="flex items-center gap-2"><BookOpen size={18} className="text-cyan-300"/><h3 className="font-semibold text-white">Uploaded Materials Testing Reviewer</h3></div><p className="mt-2 text-sm leading-6 text-slate-400">Study the uploaded construction types, material notes, testing methods, apparatus, photos, flashcards, quizzes, Q&A, and matching activities.</p><a href="/reviewers/materials-testing-reviewer.html" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950">Open interactive reviewer <ExternalLink size={15}/></a></section>}
              {fieldName === 'Civil Engineering' && normalizeCurriculumLabel(formatSubjectTitle(currentSubject[0])) === normalizeCurriculumLabel('Mechanics of Deformable Bodies 1') && <section className="mt-5 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] p-4"><div className="flex items-center gap-2"><BookOpen size={18} className="text-cyan-300"/><h3 className="font-semibold text-white">Uploaded Mechanics Reviewer</h3></div><p className="mt-2 text-sm leading-6 text-slate-400">Open the interactive Simple Stress reviewer with formulas, concept checks, a calculator, and nine answer-checked problems with worked solutions. Topics 2–10 are listed in the source but do not yet include problem sets.</p><a href="/reviewers/mechanics-deformable-bodies-reviewer.html" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950">Open interactive reviewer <ExternalLink size={15}/></a></section>}
              {currentSubject[0] === 'Engineering Mathematics 1' && <div className="mt-6 space-y-5">
                <div><h3 className="text-lg font-semibold text-white">Textbook structure</h3><p className="mt-1 text-sm leading-6 text-slate-400">Study the book in order: Part → Chapter → Section. Open a chapter to read its lessons and worked examples.</p></div>
                {Object.entries(engineeringMathematics1Textbook.parts).map(([partName, part], partIndex) => {
                  const partIntro = engineeringMathematics1Textbook.partContent?.[partName]
                  return <section key={partName} className="overflow-hidden rounded-xl border border-violet-400/20 bg-violet-400/[0.035]">
                    <div className="border-b border-white/10 p-4"><p className="text-xs font-semibold uppercase tracking-wider text-violet-300">PART {String(partIndex + 1).padStart(2, '0')}</p><h4 className="mt-1 text-lg font-bold text-white">{partName.replace(/^Part [IVX]+ — /, '')}</h4><p className="mt-1 text-xs text-slate-400">{part.chapters.length} chapters</p></div>
                    {partIntro && <details className="border-b border-white/10 px-4 py-3"><summary className="cursor-pointer text-sm font-medium text-violet-200">Part introduction and learning guide</summary><div className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-300">{partIntro.body}</div><h5 className="mt-4 font-semibold text-white">Learning outcomes</h5><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-300">{partIntro.learningOutcomes.map(item => <li key={item}>{item}</li>)}</ul><p className="mt-3 text-sm leading-6 text-slate-400">{partIntro.studyMethod}</p></details>}
                    <ol className="divide-y divide-white/5">{part.chapters.map((chapter, chapterIndex) => {
                      const topicPosition = currentSubject[2].indexOf(chapter)
                      return <li key={chapter} className="flex items-center gap-3 p-3 sm:p-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-400/10 text-xs font-bold text-violet-200">{chapterIndex + 1}</span><div className="min-w-0 flex-1"><p className="text-sm font-medium text-slate-200">{chapter}</p><p className="mt-1 text-xs text-slate-500">{topicPosition >= 0 ? 'Chapter lessons and sections' : 'Chapter content not yet linked to this curriculum view'}</p></div><button disabled={topicPosition < 0} onClick={() => openTopic(topicPosition)} className="shrink-0 rounded-lg border border-violet-300/20 px-3 py-2 text-xs font-semibold text-violet-200 hover:bg-violet-400/10 disabled:cursor-not-allowed disabled:opacity-40">{topicPosition >= 0 ? 'Open chapter' : 'Unavailable'}</button></li>
                    })}</ol>
                  </section>
                })}
              </div>}<button onClick={() => openTopic(0)} className="mt-6 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950">Start first lesson →</button></> : <>
            <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs uppercase tracking-wider text-cyan-300">{fieldName} · {formatSubjectTitle(currentSubject[0])} · Topic {topicIndex + 1} of {totalInSubject}</p>{authoredMathChapter && <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-violet-300">{authoredMathChapter.part} · {engineeringMathematics1Textbook.title}</p>}<h2 className="mt-2 text-2xl font-bold text-white">{currentTopic}</h2></div><button onClick={toggleSaved} className="rounded-xl border border-white/10 px-3 py-2 text-sm text-amber-300">{saved.includes(topicKey) ? '★ Saved' : '☆ Save lesson'}</button></div>
            {authoredMathChapter && <div className="mt-5 rounded-xl border border-violet-400/20 bg-violet-400/[0.04] p-4"><h3 className="font-semibold text-violet-200">{authoredMathChapter.part}</h3><p className="mt-1 text-xs leading-5 text-slate-400">{engineeringMathematics1Textbook.subtitle}</p><ol className="mt-3 grid gap-2 sm:grid-cols-2">{engineeringMathematics1Textbook.parts[authoredMathChapter.part].chapters.map((chapterTitle, chapterIndex) => <li key={chapterTitle} className={`rounded-lg px-3 py-2 text-sm ${chapterTitle === currentTopic ? 'bg-violet-400/15 text-violet-100' : 'bg-white/[0.03] text-slate-400'}`}><span className="mr-2 text-xs text-violet-300">{chapterIndex + 1}.</span>{chapterTitle}</li>)}</ol></div>}{disciplineFoundationBook && disciplineBookPart && <div className="mt-5 rounded-xl border border-violet-400/20 bg-violet-400/[0.04] p-4"><h3 className="font-semibold text-violet-200">{disciplineFoundationBook.title}</h3><p className="mt-1 text-sm text-slate-300">{disciplineBookPart[0]}</p><ol className="mt-3 grid gap-2 sm:grid-cols-2">{disciplineBookPart[1].map((chapter, chapterIndex) => <li key={chapter.title} className={`rounded-lg px-3 py-2 text-sm ${chapter.title === currentTopic ? 'bg-violet-400/15 text-violet-100' : 'bg-white/[0.03] text-slate-400'}`}><span className="mr-2 text-xs text-violet-300">{chapterIndex + 1}.</span>{chapter.title}</li>)}</ol></div>}
{currentLessonSequence.length > 0 &&             <div className="mt-5 rounded-xl border border-cyan-400/15 bg-cyan-400/5 p-4"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold text-cyan-200">Chapter contents</h3><span className="text-xs text-cyan-300">Chapter section {subLessonIndex + 1} of {subLessonCount}</span></div><div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">{currentLessonSequence.map((part, index) => <button key={part} onClick={() => setSubLessonIndex(index)} className={`rounded-lg px-2 py-2 text-left text-xs ${subLessonIndex === index ? 'bg-cyan-400 text-slate-950 font-semibold' : 'bg-white/[0.05] text-slate-400 hover:bg-white/10'}`}><span className="block opacity-70">SECTION {index + 1}</span>{part}</button>)}</div></div>}
            <div className="mt-5 rounded-xl border border-white/10 bg-[#0b1220] p-5">{currentTopic.startsWith('Textbook Chapter ') && <section className="mb-5 overflow-hidden rounded-xl border border-cyan-400/20 bg-white"><div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-4 py-3 text-white"><div><p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Original textbook chapter · Full reading</p><h3 className="mt-1 text-base font-bold">{currentTopic.replace('Textbook ', '')}</h3></div><a className="text-sm font-semibold text-cyan-300 underline" href={`/reviewers/geology-chapter-${currentTopic.match(/Chapter (\\d+)/)?.[1]}.html`} target="_blank" rel="noreferrer">Open full chapter in a new tab</a></div><iframe title={`Complete ${currentTopic.replace('Textbook ', '')}`} src={`/reviewers/geology-chapter-${currentTopic.match(/Chapter (\\d+)/)?.[1]}.html`} className="h-[78vh] min-h-[620px] w-full bg-white" loading="lazy"/></section>}<p className="text-xs uppercase tracking-wider text-cyan-300">{authoredMathChapter || disciplineBookChapter ? 'TEXTBOOK SECTION' : 'LESSON PART'} · {currentTopic}</p><h3 className="mt-2 text-xl font-bold text-white">{topicModule.heading}</h3><p className="mt-3 text-sm leading-7 text-slate-300">{topicModule.body}</p>{topicModule.imageGallery?.length > 0 && <section className="mt-5" aria-label="Lesson visual references"><h4 className="mb-3 text-sm font-semibold text-white">Visual references</h4><div className="grid grid-cols-1 gap-3 sm:grid-cols-3">{topicModule.imageGallery.map(image => <figure key={image.src} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"><img src={image.src} alt={image.alt} loading="lazy" referrerPolicy="no-referrer" className="h-48 w-full bg-white p-2 object-contain"/><figcaption className="p-3 text-xs leading-5 text-slate-400">{image.caption}</figcaption></figure>)}</div></section>}{topicModule.prerequisites?.length > 0 && <div className="mt-4 rounded-xl border border-white/10 p-4"><h4 className="font-semibold text-white">Prerequisites</h4><ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">{topicModule.prerequisites.map((item, i) => <li key={i}>{item}</li>)}</ul></div>}<ul className="mt-4 space-y-3">{topicModule.detail.map((item, index) => <li key={index} className="flex gap-3 rounded-xl bg-white/[0.035] p-3 text-sm leading-6 text-slate-300"><span className="font-semibold text-cyan-300">{index + 1}.</span><span>{item}</span></li>)}</ul></div>
            {topicModule.equationNotes?.length > 0 && <section className="mt-5 rounded-xl border border-white/10 bg-[#0b1220] p-5"><h3 className="text-lg font-semibold text-white">Formula reference and engineering conditions</h3><div className="mt-3 space-y-4">{topicModule.equationNotes.map((item, i) => <article key={i} className="border-t border-white/10 pt-3 first:border-0 first:pt-0"><p className="font-semibold text-cyan-200">{item.equation}</p><p className="mt-2 text-sm leading-6 text-slate-300"><strong>Variables and units:</strong> {item.variables}</p><p className="mt-1 text-sm leading-6 text-slate-300"><strong>Assumptions:</strong> {item.assumptions}</p><p className="mt-1 text-sm leading-6 text-slate-300"><strong>Limitations:</strong> {item.limitation}</p></article>)}</div></section>}
            {topicModule.derivationSteps?.length > 0 && <section className="mt-5 rounded-xl border border-white/10 bg-[#0b1220] p-5"><h3 className="text-lg font-semibold text-white">Derivation and solution method</h3><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{topicModule.derivationSteps.map((item, i) => <li key={i}>{item}</li>)}</ol></section>}
            {topicModule.engineeringCaseStudy && <section className="mt-5 rounded-xl border border-white/10 bg-[#0b1220] p-5"><h3 className="text-lg font-semibold text-white">Engineering case-study framework</h3>{Object.entries(topicModule.engineeringCaseStudy).map(([label, value]) => <p key={label} className="mt-3 text-sm leading-6 text-slate-300"><strong className="capitalize text-cyan-200">{label}:</strong> {value}</p>)}</section>}
            {topicModule.commonMistakes?.length > 0 && <section className="mt-5 rounded-xl border border-amber-400/15 bg-amber-400/5 p-5"><h3 className="font-semibold text-amber-200">Common mistakes and checks</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">{topicModule.commonMistakes.map((item, i) => <li key={i}>{item}</li>)}</ul></section>}
            {topicModule.reviewQuestions?.length > 0 && <section className="mt-5 rounded-xl border border-white/10 bg-[#0b1220] p-5"><h3 className="text-lg font-semibold text-white">Chapter review questions</h3><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{topicModule.reviewQuestions.map((item, i) => <li key={i}>{item}</li>)}</ol>{topicModule.sectionSummary && <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-slate-300"><strong className="text-cyan-200">Section summary:</strong> {topicModule.sectionSummary}</p>}</section>}
            {topicModule.workedExamples?.length > 0 && <section className="mt-5 rounded-xl border border-white/10 bg-[#0b1220] p-5"><h3 className="text-lg font-semibold text-white">Worked Examples</h3><p className="mt-1 text-sm text-slate-400">Follow the reasoning, calculations, units, and checks in each solution.</p><div className="mt-4 space-y-5">{topicModule.workedExamples.map((example, index) => <article key={example.title || index} className="border-t border-white/10 pt-4 first:border-0 first:pt-0"><h4 className="font-medium text-cyan-200">{example.title || `Example ${index + 1}`}</h4><p className="mt-2 text-sm leading-6 text-slate-300">{example.problem}</p><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{(example.solution || []).map((step, stepIndex) => <li key={stepIndex}>{step}</li>)}</ol></article>)}</div></section>}
            {topicModule.applications?.length > 0 && <section className="mt-5 rounded-xl border border-white/10 bg-[#0b1220] p-5"><h3 className="text-lg font-semibold text-white">Engineering Applications</h3><ul className="mt-3 list-disc space-y-3 pl-5 text-sm leading-6 text-slate-300">{topicModule.applications.map((item, index) => <li key={index}>{item}</li>)}</ul></section>}
            <TopicPracticeCorner key={topicKey} fieldName={fieldName} subjectName={currentSubject[0]} topicName={currentTopic} module={topicModule} />

            {topicModule.sources?.length > 0 && <section className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-5" aria-labelledby="source-books-heading"><div className="flex items-center gap-2"><BookOpen size={17} className="text-cyan-300" /><h3 id="source-books-heading" className="font-semibold text-white">Recommended source books and references</h3></div><p className="mt-2 text-xs leading-5 text-slate-500">References are listed separately from the lesson content.</p><ol className="mt-3 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-300">{topicModule.sources.map((book, index) => <li key={`${index}-${book}`} className="pl-1">{book}</li>)}</ol></section>}
            <div className="mt-5 rounded-xl border border-amber-400/15 bg-amber-400/5 p-4"><h3 className="font-semibold text-amber-200">Engineering note</h3><p className="mt-2 text-sm leading-6 text-slate-300">This lesson is an educational reference. Real design and construction decisions must use the applicable local codes, standards, project specifications, verified material data, and qualified engineering review. Do not use a simplified lesson example as a final design.</p></div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3"><button onClick={() => setView('topics')} className="rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-300">← Back to topics</button><button onClick={toggleComplete} disabled={false} className={`rounded-xl px-4 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${completed.includes(topicKey) ? 'border border-green-400/30 bg-green-400/10 text-green-300' : 'bg-cyan-400 text-slate-950'}`}>{completed.includes(topicKey) ? '✓ Completed — undo' : 'Mark lesson complete'}</button></div>
            <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between"><button disabled={subLessonIndex === 0} onClick={() => setSubLessonIndex(index => Math.max(0, index - 1))} className="rounded-xl border border-white/10 px-4 py-3 text-left text-sm text-slate-300 disabled:cursor-not-allowed disabled:opacity-30">← Previous part{ subLessonIndex > 0 && <span className="mt-1 block text-xs text-slate-500">{currentLessonSequence[subLessonIndex - 1]}</span>}</button><button disabled={subLessonIndex === subLessonCount - 1} onClick={() => setSubLessonIndex(index => Math.min(subLessonCount - 1, index + 1))} className="rounded-xl bg-violet-400 px-4 py-3 text-left text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-30">Next part →{subLessonIndex < subLessonCount - 1 && <span className="mt-1 block text-xs font-normal text-slate-800">{currentLessonSequence[subLessonIndex + 1]}</span>}</button></div>
            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between"><button disabled={!previousTopic} onClick={() => openTopic(topicIndex - 1)} className="rounded-xl border border-white/10 px-4 py-3 text-left text-sm text-slate-300 disabled:cursor-not-allowed disabled:opacity-30">← Previous lesson{previousTopic && <span className="mt-1 block text-xs text-slate-500">{previousTopic}</span>}</button><button disabled={!nextTopic} onClick={() => openTopic(topicIndex + 1)} className="rounded-xl bg-cyan-400 px-4 py-3 text-left text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-30">Next lesson →{nextTopic && <span className="mt-1 block text-xs font-normal text-slate-800">{nextTopic}</span>}</button></div>
          </>}
        </Panel>
      </div>}
    </section>
  )
}

function MaterialsWorkspace() {
  const [files, setFiles] = useState([])
  const [category, setCategory] = useState('General Engineering')
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All categories')
  const [sortOrder, setSortOrder] = useState('newest')
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [userId, setUserId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [openingId, setOpeningId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const categories = ['General Engineering', ...fields.map(field => field.name)]
  const bucket = 'study-materials'
  const allowed = /\.(pdf|ppt|pptx|doc|docx|xls|xlsx|txt|md|csv)$/i
  const maxFileSize = 20 * 1024 * 1024

  async function loadMaterials(id, isActive = () => true) {
    setLoading(true)
    setError('')
    try {
      const { data, error: loadError } = await supabase
        .from('study_materials')
        .select('id, file_name, storage_path, category, size_bytes, mime_type, created_at')
        .eq('user_id', id)
        .order('created_at', { ascending: false })
      if (!isActive()) return
      if (loadError) setError(loadError.message)
      else setFiles(data || [])
    } catch (loadException) {
      if (isActive()) setError(loadException.message || 'Unable to load your study materials.')
    } finally {
      if (isActive()) setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    async function initialize() {
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      if (!active) return
      if (userError || !user) {
        setError(userError?.message || 'Please sign in again to access your materials.')
        setLoading(false)
        return
      }
      setUserId(user.id)
      await loadMaterials(user.id, () => active)
    }
    initialize().catch(loadError => {
      if (active) {
        setError(loadError.message || 'Unable to initialize your materials workspace.')
        setLoading(false)
      }
    })
    return () => { active = false }
  }, [])

  async function uploadFiles(event) {
    const selectedFiles = Array.from(event.target.files || [])
    event.target.value = ''
    if (!userId || selectedFiles.length === 0) return
    const valid = selectedFiles.filter(file => allowed.test(file.name) && file.size <= maxFileSize)
    const rejected = selectedFiles.length - valid.length
    if (valid.length === 0) {
      setError('No files uploaded. Choose a supported file type under 20 MB.')
      setNotice('')
      return
    }

    setUploading(true)
    setError('')
    setNotice('')
    let uploadedCount = 0
    const uploadErrors = []

    try {
    for (const file of valid) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
      const storagePath = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 9)}-${safeName}`
      const { error: storageError } = await supabase.storage
        .from(bucket)
        .upload(storagePath, file, { contentType: file.type || 'application/octet-stream', upsert: false })

      if (storageError) {
        uploadErrors.push(`${file.name}: ${storageError.message}`)
        continue
      }

      const { data, error: recordError } = await supabase
        .from('study_materials')
        .insert({
          user_id: userId,
          file_name: file.name,
          storage_path: storagePath,
          category,
          size_bytes: file.size,
          mime_type: file.type || 'application/octet-stream'
        })
        .select('id, file_name, storage_path, category, size_bytes, mime_type, created_at')
        .single()

      if (recordError) {
        await supabase.storage.from(bucket).remove([storagePath])
        uploadErrors.push(`${file.name}: ${recordError.message}`)
      } else {
        setFiles(previous => [data, ...previous])
        await recordEngineeringEvent(userId, 'Study material uploaded', `${file.name} was uploaded to ${category}.`, 'Uploaded study material', 'study_material', data.id)
        uploadedCount += 1
      }
    }

    } catch (uploadError) {
      uploadErrors.push(uploadError.message || 'An unexpected upload error occurred.')
    } finally {
      setUploading(false)
    }
    if (uploadedCount) setNotice(`${uploadedCount} file(s) uploaded and saved to your account${rejected ? ` · ${rejected} unsupported or oversized file(s) skipped` : ''}.`)
    if (uploadErrors.length) setError(uploadErrors.join(' | '))
    else if (!uploadedCount && rejected) setError('Files must be PDF, PPT, PPTX, DOC, DOCX, XLS, XLSX, TXT or CSV, and under 20 MB each.')
  }

  async function openFile(file, download = false) {
    setOpeningId(file.id)
    setError('')
    try {
      const options = download ? { download: file.file_name } : { download: false }
      const { data, error: urlError } = await supabase.storage.from(bucket).createSignedUrl(file.storage_path, 60, options)
      if (urlError) throw urlError
      const opened = window.open(data.signedUrl, '_blank', 'noopener,noreferrer')
      if (!opened) setError('Your browser blocked the file window. Allow pop-ups and try again.')
    } catch (openError) {
      setError(openError.message || 'Unable to open this file.')
    } finally {
      setOpeningId(null)
    }
  }

  async function deleteFile(file) {
    if (!window.confirm(`Delete "${file.file_name}" permanently?`)) return
    setDeletingId(file.id)
    setError('')
    setNotice('')
    try {
      // Remove the database record first. If this fails, keep the storage object intact.
      const { error: recordError } = await supabase.from('study_materials')
        .delete()
        .eq('id', file.id)
        .eq('user_id', userId)
      if (recordError) throw recordError

      setFiles(previous => previous.filter(item => item.id !== file.id))
      const { error: storageError } = await supabase.storage.from(bucket).remove([file.storage_path])
      if (storageError) {
        setNotice('The material record was deleted, but its private storage file could not be cleaned up. Contact support if this persists.')
        setError(storageError.message)
      } else {
        setNotice('Material deleted from your account.')
      }
      await recordEngineeringEvent(userId, 'Study material deleted', `${file.file_name} was deleted from your materials.`, 'Deleted study material', 'study_material', file.id)
    } catch (deleteError) {
      setError(deleteError.message || 'Unable to delete this material.')
    } finally {
      setDeletingId(null)
    }
  }

  const filtered = files
    .filter(file => `${file.file_name} ${file.category}`.toLowerCase().includes(search.toLowerCase()))
    .filter(file => categoryFilter === 'All categories' || file.category === categoryFilter)
    .sort((a, b) => {
      if (sortOrder === 'oldest') return new Date(a.created_at) - new Date(b.created_at)
      if (sortOrder === 'name') return a.file_name.localeCompare(b.file_name)
      if (sortOrder === 'largest') return Number(b.size_bytes || 0) - Number(a.size_bytes || 0)
      return new Date(b.created_at) - new Date(a.created_at)
    })
  const formatSize = bytes => bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / (1024 * 1024)).toFixed(2)} MB`

  return (
    <section>
      <PageHeading eyebrow="Learning resources" title="My Materials" description="Upload and manage study files securely across your signed-in devices." />
      <Panel className="mb-5 space-y-4 p-5">
        <div><h2 className="font-semibold text-white">Upload study materials</h2><p className="mt-1 text-xs text-slate-400">Files are stored privately in your account.</p></div>
        <div>
          <label className="mb-2 block text-sm text-slate-400">Engineering category</label>
          <select value={category} onChange={e => setCategory(e.target.value)} className="field-input">
            {categories.map(item => <option key={item}>{item}</option>)}
          </select>
        </div>
        <label className={`flex ${uploading || !userId ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-cyan-400/30 p-8 text-center transition hover:border-cyan-400`}>
          <Upload size={32} className="text-cyan-300" />
          <span className="font-semibold text-white">{uploading ? 'Uploading files...' : 'Choose files to upload'}</span>
          <span className="text-xs text-slate-400">PDF, PPT, PPTX, DOC, DOCX, XLS, XLSX, TXT, CSV · Max 20 MB each</span>
          <input type="file" multiple accept=".pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,.txt,.md,.csv" onChange={uploadFiles} disabled={uploading || !userId} className="hidden" />
        </label>
        {error && <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/5 p-3 text-xs text-red-300">{error}</p>}
        {notice && <p role="status" className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-xs text-cyan-200">{notice}</p>}
        <p className="text-xs leading-5 text-slate-500">Only your signed-in account can access these files. Each file is limited to 20 MB.</p>
      </Panel>

      <Panel className="space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="font-semibold text-white">Your uploaded materials</h2><p className="text-xs text-slate-400">{files.length} cloud file(s)</p></div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search materials..." className="min-w-0 rounded-xl border border-white/10 bg-[#0b1220] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400 sm:w-48" />
            <select aria-label="Filter by category" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="rounded-xl border border-white/10 bg-[#0b1220] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400">
              <option>All categories</option>
              {categories.map(item => <option key={item}>{item}</option>)}
            </select>
            <select aria-label="Sort materials" value={sortOrder} onChange={e => setSortOrder(e.target.value)} className="rounded-xl border border-white/10 bg-[#0b1220] px-3 py-2 text-sm text-white outline-none focus:border-cyan-400">
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="name">Name A–Z</option>
              <option value="largest">Largest file</option>
            </select>
          </div>
        </div>
        {loading ? <p className="py-10 text-center text-sm text-slate-400">Loading your materials...</p> : filtered.length === 0 ? (
          <div className="py-10 text-center">
            <FileText size={34} className="mx-auto mb-3 text-slate-600" />
            <p className="font-medium text-white">No materials found</p>
            <p className="mt-1 text-sm text-slate-500">Upload your first study file to get started.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(file => (
              <div key={file.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-[#0b1220] p-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-xs font-bold text-cyan-300">{file.file_name.split('.').pop().toUpperCase()}</div>
                <div className="min-w-0 flex-1">
                  <p className="break-all text-sm font-medium text-white">{file.file_name}</p>
                  <p className="mt-1 text-xs text-slate-500">{file.category} · {formatSize(file.size_bytes)} · {new Date(file.created_at).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openFile(file)} disabled={openingId === file.id} className="rounded-lg bg-cyan-400/10 px-3 py-2 text-xs text-cyan-300 disabled:opacity-50">{openingId === file.id ? 'Opening...' : 'Preview'}</button>
                  <button onClick={() => openFile(file, true)} disabled={openingId === file.id} className="rounded-lg border border-white/10 p-2 text-slate-300 disabled:opacity-50" title="Download"><Download size={16} /></button>
                  <button onClick={() => deleteFile(file)} disabled={deletingId === file.id} className="rounded-lg border border-red-400/20 p-2 text-red-400 disabled:opacity-50" title="Delete"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>
    </section>
  )
}

function ProjectsWorkspace() {
  const [projects, setProjects] = useState([])
  const [name, setName] = useState('')
  const [discipline, setDiscipline] = useState(fields[0].name)
  const [description, setDescription] = useState('')
  const [projectStatus, setProjectStatus] = useState('Planning')
  const [projectDeadline, setProjectDeadline] = useState('')
  const [archiveFilter, setArchiveFilter] = useState('Active')
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState('All')
  const [projectSearch, setProjectSearch] = useState('')
  const [taskStatusFilter, setTaskStatusFilter] = useState('All')
  const [userId, setUserId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [taskInputs, setTaskInputs] = useState({})
  const [dueDateInputs, setDueDateInputs] = useState({})
  const [priorityInputs, setPriorityInputs] = useState({})
  const [taskSort, setTaskSort] = useState('default')
  const [addingTaskId, setAddingTaskId] = useState(null)
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [editTaskForm, setEditTaskForm] = useState({ name: '', dueDate: '', priority: 'Medium', status: 'To Do', notes: '' })
  const [updatingTaskId, setUpdatingTaskId] = useState(null)
  const [taskNoteInputs, setTaskNoteInputs] = useState({})
  const minimumDueDate = (() => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const year = tomorrow.getFullYear()
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0')
    const day = String(tomorrow.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  })()

  useEffect(() => {
    let mounted = true

    async function loadProjects() {
      setLoading(true)
      setError('')
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      if (!mounted) return
      if (userError || !user) {
        setError(userError?.message || 'Please sign in again to load your projects.')
        setLoading(false)
        return
      }

      setUserId(user.id)
      const { data, error: projectsError } = await supabase
        .from('projects')
        .select('id, name, discipline, description, tasks, status, deadline, archived, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (!mounted) return
      if (projectsError) {
        setError(projectsError.message)
      } else {
        setProjects((data || []).map(project => ({
          ...project,
          status: project.status || 'Planning',
          deadline: project.deadline || '',
          archived: Boolean(project.archived),
          tasks: (Array.isArray(project.tasks) ? project.tasks : []).map(task => ({
            ...task,
            status: task.status || (task.done ? 'Completed' : 'To Do'),
            done: task.status ? task.status === 'Completed' : Boolean(task.done)
          })),
          created: new Date(project.created_at).toLocaleDateString()
        })))
      }
      setLoading(false)
    }

    loadProjects().catch(loadError => { if (mounted) { setError(loadError.message || 'Unable to load projects. Check your connection and try again.'); setLoading(false) } })
    return () => { mounted = false }
  }, [])

  async function addProject(event) {
    event.preventDefault()
    if (!name.trim() || !userId) return
    setSaving(true)
    setError('')
    setNotice('')
    try {
    const { data, error: insertError } = await supabase
      .from('projects')
      .insert({
        user_id: userId,
        name: name.trim(),
        discipline,
        description: description.trim(),
        tasks: [],
        status: projectStatus,
        deadline: projectDeadline || null,
        archived: false
      })
      .select('id, name, discipline, description, tasks, status, deadline, archived, created_at')
      .single()

    if (insertError) {
      setError(insertError.message)
    } else {
      setProjects(previous => [{
        ...data,
        tasks: Array.isArray(data.tasks) ? data.tasks : [],
        status: data.status || 'Planning',
        deadline: data.deadline || '',
        archived: Boolean(data.archived),
        created: new Date(data.created_at).toLocaleDateString()
      }, ...previous])
      setName('')
      setDescription('')
      setProjectStatus('Planning')
      setProjectDeadline('')
      setShowForm(false)
      await recordEngineeringEvent(userId, 'Project created', `You created the project ${name.trim()}.`, 'Created project', 'project', data.id)
      setNotice('Project saved successfully.')
    }
    } catch (saveError) {
      setError(saveError.message || 'Unable to save this project.')
    } finally {
      setSaving(false)
    }
  }

  async function addTask(event, projectId) {
    event.preventDefault()
    const taskName = (taskInputs[projectId] || '').trim()
    const form = event.currentTarget
    const dateInput = form.querySelector('input[type="date"]')
    const selectedDueDate = dateInput?.value || ''

    if (!taskName || !userId) return

    if (selectedDueDate && selectedDueDate < minimumDueDate) {
      setError('Please choose a due date starting tomorrow. Past dates and today are not allowed.')
      setNotice('')
      return
    }

    const project = projects.find(item => item.id === projectId)
    if (!project) return

    setAddingTaskId(projectId)
    setError('')
    setNotice('')
    const updatedTasks = [...project.tasks, {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: taskName,
      done: false,
      status: 'To Do',
      dueDate: selectedDueDate,
      priority: priorityInputs[projectId] || 'Medium',
      notes: (taskNoteInputs[projectId] || '').trim()
    }]
    try {
      const { error: updateError } = await supabase
        .from('projects')
        .update({ tasks: updatedTasks })
        .eq('id', projectId)
        .eq('user_id', userId)
      if (updateError) throw updateError
      setProjects(previous => previous.map(item => item.id === projectId ? { ...item, tasks: updatedTasks } : item))
      setTaskInputs(previous => ({ ...previous, [projectId]: '' }))
      setTaskNoteInputs(previous => ({ ...previous, [projectId]: '' }))
      if (dateInput) dateInput.value = ''
      setDueDateInputs(previous => ({ ...previous, [projectId]: '' }))
      setPriorityInputs(previous => ({ ...previous, [projectId]: 'Medium' }))
      await recordEngineeringEvent(userId, 'Task added', `A task was added to ${project.name}: ${taskName}.`, 'Added project task', 'project', projectId)
      setNotice('Task added and saved.')
    } catch (actionError) {
      setError(actionError.message || 'Unable to add this task.')
    } finally {
      setAddingTaskId(null)
    }
  }

  async function saveTaskChanges(projectId, taskId, changes) {
    const project = projects.find(item => item.id === projectId)
    if (!project) return false

    const updatedTasks = project.tasks.map(task =>
      task.id === taskId
        ? { ...task, ...changes, done: (changes.status ?? task.status ?? (task.done ? 'Completed' : 'To Do')) === 'Completed' }
        : task
    )

    setUpdatingTaskId(taskId)
    setError('')
    setNotice('')
    try {
      const { error: updateError } = await supabase
        .from('projects')
        .update({ tasks: updatedTasks })
        .eq('id', projectId)
        .eq('user_id', userId)
      if (updateError) throw updateError
      setProjects(previous => previous.map(item =>
        item.id === projectId ? { ...item, tasks: updatedTasks } : item
      ))
      return true
    } catch (actionError) {
      setError(actionError.message || 'Unable to save task changes.')
      return false
    } finally {
      setUpdatingTaskId(null)
    }
  }

  async function toggleTask(projectId, taskId) {
    const project = projects.find(item => item.id === projectId)
    const task = project?.tasks.find(item => item.id === taskId)
    if (!task) return
    const nextStatus = (task.status || (task.done ? 'Completed' : 'To Do')) === 'Completed' ? 'To Do' : 'Completed'
    const saved = await saveTaskChanges(projectId, taskId, { status: nextStatus, done: nextStatus === 'Completed' })
    if (saved) { await recordEngineeringEvent(userId, 'Task status updated', `A task in ${project?.name || 'your project'} was marked ${nextStatus.toLowerCase()}.`, 'Updated task status', 'project', projectId); setNotice('Task status updated and saved.') }
  }

  async function changeTaskStatus(projectId, taskId, status) {
    const saved = await saveTaskChanges(projectId, taskId, { status, done: status === 'Completed' })
    if (saved) setNotice('Task category updated and saved.')
  }

  function startEditingTask(task) {
    setEditingTaskId(task.id)
    setEditTaskForm({
      name: task.name || '',
      dueDate: task.dueDate || '',
      priority: task.priority || 'Medium',
      status: task.status || (task.done ? 'Completed' : 'To Do'),
      notes: task.notes || ''
    })
    setError('')
    setNotice('')
  }

  async function submitTaskEdit(event, projectId, taskId) {
    event.preventDefault()
    const cleanName = editTaskForm.name.trim()
    if (!cleanName) {
      setError('Task name cannot be empty.')
      return
    }
    if (editTaskForm.dueDate && editTaskForm.dueDate < minimumDueDate) {
      setError('Please choose a due date starting tomorrow. Past dates and today are not allowed.')
      return
    }

    const saved = await saveTaskChanges(projectId, taskId, {
      name: cleanName,
      dueDate: editTaskForm.dueDate,
      priority: editTaskForm.priority,
      status: editTaskForm.status,
      done: editTaskForm.status === 'Completed',
      notes: editTaskForm.notes.trim()
    })
    if (saved) {
      setEditingTaskId(null)
      await recordEngineeringEvent(userId, 'Task edited', `Task details were updated in ${projects.find(project => project.id === projectId)?.name || 'your project'}.`, 'Edited project task', 'project', projectId)
      setNotice('Task details updated and saved.')
    }
  }

  async function duplicateProject(projectId) {
    const project = projects.find(item => item.id === projectId)
    if (!project || !userId) return

    setError('')
    setNotice('')
    setSaving(true)
    try {
    const { data, error: duplicateError } = await supabase
      .from('projects')
      .insert({
        user_id: userId,
        name: `${project.name} (Copy)`,
        discipline: project.discipline,
        description: project.description || '',
        status: project.status || 'Planning',
        deadline: project.deadline || null,
        archived: false,
        tasks: project.tasks.map(task => ({
          ...task,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        }))
      })
      .select('id, name, discipline, description, tasks, status, deadline, archived, created_at')
      .single()

    if (duplicateError) {
      setError(duplicateError.message)
    } else {
      setProjects(previous => [{
        ...data,
        tasks: (Array.isArray(data.tasks) ? data.tasks : []).map(task => ({
          ...task,
          status: task.status || (task.done ? 'Completed' : 'To Do'),
          done: task.status ? task.status === 'Completed' : Boolean(task.done)
        })),
        status: data.status || 'Planning',
        deadline: data.deadline || '',
        archived: Boolean(data.archived),
        created: new Date(data.created_at).toLocaleDateString()
      }, ...previous])
      await recordEngineeringEvent(userId, 'Project duplicated', `${project.name} was duplicated.`, 'Duplicated project', 'project', data.id)
      setNotice('Project duplicated successfully.')
    }
    } catch (duplicateError) {
      setError(duplicateError.message || 'Unable to duplicate this project.')
    } finally {
      setSaving(false)
    }
  }

  async function removeTask(projectId, taskId) {
    const project = projects.find(item => item.id === projectId)
    if (!project || !window.confirm('Delete this task?')) return

    const updatedTasks = project.tasks.filter(task => task.id !== taskId)
    setError('')
    setNotice('')
    setUpdatingTaskId(taskId)

    try {
      const { error: updateError } = await supabase
        .from('projects')
        .update({ tasks: updatedTasks })
        .eq('id', projectId)
        .eq('user_id', userId)
      if (updateError) throw updateError
      setProjects(previous => previous.map(item =>
        item.id === projectId ? { ...item, tasks: updatedTasks } : item
      ))
      if (editingTaskId === taskId) setEditingTaskId(null)
      await recordEngineeringEvent(userId, 'Task deleted', `A task was deleted from ${project.name}.`, 'Deleted project task', 'project', projectId)
      setNotice('Task deleted.')
    } catch (actionError) {
      setError(actionError.message || 'Unable to delete this task.')
    } finally {
      setUpdatingTaskId(null)
    }
  }

  function exportProjectTasks(project) {
    const escapeCsv = value => `"${String(value ?? '').replace(/"/g, '""')}"`
    const rows = [
      ['Project', 'Discipline', 'Description', 'Task', 'Status', 'Priority', 'Due Date', 'Task Notes'],
      ...project.tasks.map(task => [
        project.name,
        project.discipline,
        project.description || '',
        task.name || '',
        task.status || (task.done ? 'Completed' : 'To Do'),
        task.priority || 'Medium',
        task.dueDate || '',
        task.notes || ''
      ])
    ]
    const csv = rows.map(row => row.map(escapeCsv).join(',')).join('\\r\\n')
    const blob = new Blob([`\\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${project.name.trim().replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'project'}-tasks.csv`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    setNotice(`Exported "${project.name}" tasks as CSV.`)
    setError('')
  }

  async function updateProject(projectId, changes, successMessage) {
    setError('')
    setNotice('')
    try {
      const { error: updateError } = await supabase
        .from('projects')
        .update(changes)
        .eq('id', projectId)
        .eq('user_id', userId)
      if (updateError) throw updateError
      setProjects(previous => previous.map(project =>
        project.id === projectId ? { ...project, ...changes, ...(Object.prototype.hasOwnProperty.call(changes, 'deadline') ? { deadline: changes.deadline || '' } : {}) } : project
      ))
      await recordEngineeringEvent(userId, changes.archived === undefined ? 'Project updated' : (changes.archived ? 'Project archived' : 'Project restored'), successMessage, changes.archived === undefined ? 'Updated project' : (changes.archived ? 'Archived project' : 'Restored project'), 'project', projectId)
      setNotice(successMessage)
    } catch (actionError) {
      setError(actionError.message || 'Unable to update this project.')
    }
  }

  async function toggleProjectArchive(project) {
    const archived = !project.archived
    await updateProject(
      project.id,
      { archived },
      archived ? 'Project moved to archive.' : 'Project restored to active projects.'
    )
  }

  async function removeProject(projectId) {
    if (!window.confirm('Delete this project and its tasks?')) return
    setError('')
    setNotice('')
    try {
      const { error: deleteError } = await supabase
        .from('projects')
        .delete()
        .eq('id', projectId)
        .eq('user_id', userId)
      if (deleteError) throw deleteError
      setProjects(previous => previous.filter(project => project.id !== projectId))
      await recordEngineeringEvent(userId, 'Project deleted', 'A project and its tasks were permanently deleted.', 'Deleted project', 'project', projectId)
      setNotice('Project deleted.')
    } catch (actionError) {
      setError(actionError.message || 'Unable to delete this project.')
    }
  }

  const visible = projects.filter(project => {
    const matchesDiscipline = filter === 'All' || project.discipline === filter
    const matchesArchive = archiveFilter === 'All' || (archiveFilter === 'Archived' ? project.archived : !project.archived)
    const query = projectSearch.trim().toLowerCase()
    const matchesSearch = !query ||
      project.name.toLowerCase().includes(query) ||
      (project.description || '').toLowerCase().includes(query) ||
      project.tasks.some(task => (task.name || '').toLowerCase().includes(query) || (task.notes || '').toLowerCase().includes(query))
    return matchesDiscipline && matchesArchive && matchesSearch
  })

  return (
    <section className="min-w-0">
      <PageHeading eyebrow="Workspace" title="Project Manager" description="Create engineering projects, add tasks and track completion. Your projects are saved to your account." />

      <div className="mb-5 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-sm text-slate-400">{projects.length} saved project(s)</p>
        <button onClick={() => setShowForm(!showForm)} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 sm:w-auto"><Plus size={17} /> New project</button>
      </div>

      {error && <p role="alert" className="mb-4 rounded-xl border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-300">{error}</p>}
      {notice && <p role="status" className="mb-4 rounded-xl border border-green-400/20 bg-green-400/5 p-3 text-sm text-green-300">{notice}</p>}

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {[
          { label: 'Total projects', value: projects.length },
          { label: 'Total tasks', value: projects.reduce((total, project) => total + project.tasks.length, 0) },
          { label: 'Completed tasks', value: projects.reduce((total, project) => total + project.tasks.filter(task => (task.status || (task.done ? 'Completed' : 'To Do')) === 'Completed').length, 0) },
          { label: 'Overdue tasks', value: projects.reduce((total, project) => total + project.tasks.filter(task => task.dueDate && task.dueDate < new Date().toISOString().slice(0, 10) && (task.status || (task.done ? 'Completed' : 'To Do')) !== 'Completed').length, 0) },
          { label: 'Projects due in 7 days', value: projects.filter(project => !project.archived && project.deadline && project.deadline >= new Date().toISOString().slice(0, 10) && project.deadline <= new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10)).length },
          { label: 'Ongoing projects', value: projects.filter(project => !project.archived && project.status === 'Ongoing').length }
        ].map(metric => (
          <Panel key={metric.label} className="p-4">
            <p className="text-xs text-slate-500">{metric.label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
          </Panel>
        ))}
      </div>

      {showForm && (
        <Panel className="mb-5 min-w-0 p-4 sm:p-5">
          <form onSubmit={addProject} className="space-y-4">
            <h2 className="font-semibold text-white">Create a project</h2>
            <div><label className="mb-2 block text-sm text-slate-400">Project name</label><input value={name} onChange={e => setName(e.target.value)} required placeholder="e.g. Bridge design study" className="field-input" /></div>
            <div><label className="mb-2 block text-sm text-slate-400">Discipline</label><select value={discipline} onChange={e => setDiscipline(e.target.value)} className="field-input">{fields.map(field => <option key={field.name}>{field.name}</option>)}</select></div>
            <div><label className="mb-2 block text-sm text-slate-400">Description (optional)</label><textarea value={description} onChange={e => setDescription(e.target.value)} rows="3" placeholder="What is this project about?" className="field-input" /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className="mb-2 block text-sm text-slate-400">Project status</label><select value={projectStatus} onChange={e => setProjectStatus(e.target.value)} className="field-input"><option>Planning</option><option>Ongoing</option><option>On Hold</option><option>Completed</option></select></div>
              <div><label className="mb-2 block text-sm text-slate-400">Project deadline</label><input type="date" min={minimumDueDate} value={projectDeadline} onChange={e => setProjectDeadline(e.target.value)} className="field-input" /></div>
            </div>
            <div className="flex gap-2"><button disabled={saving || !userId} className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-50">{saving ? 'Saving...' : 'Create project'}</button><button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300">Cancel</button></div>
          </form>
        </Panel>
      )}

      <div className="mb-4 grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={projectSearch}
            onChange={event => setProjectSearch(event.target.value)}
            placeholder="Search projects or tasks..."
            aria-label="Search projects or tasks"
            className="field-input !pl-9"
          />
        </div>
        <select value={filter} onChange={e => setFilter(e.target.value)} className="field-input" aria-label="Filter by engineering discipline"><option>All</option>{fields.map(field => <option key={field.name}>{field.name}</option>)}</select>
        <select value={archiveFilter} onChange={event => setArchiveFilter(event.target.value)} className="field-input" aria-label="Filter active and archived projects">
          <option value="Active">Active projects</option><option value="Archived">Archived projects</option><option value="All">All projects</option>
        </select>
        <select value={taskStatusFilter} onChange={event => setTaskStatusFilter(event.target.value)} className="field-input" aria-label="Filter tasks by status">
          <option value="All">Tasks: All statuses</option>
          <option value="To Do">Tasks: To Do</option>
          <option value="In Progress">Tasks: In Progress</option>
          <option value="Completed">Tasks: Completed</option>
        </select>
        <select value={taskSort} onChange={event => setTaskSort(event.target.value)} className="field-input" aria-label="Sort tasks">
          <option value="default">Task order: Default</option>
          <option value="priority">Sort: High priority first</option>
          <option value="deadline">Sort: Earliest deadline</option>
        </select>
      </div>

      {loading ? (
        <Panel className="p-10 text-center"><p className="text-sm text-slate-400">Loading your saved projects...</p></Panel>
      ) : visible.length === 0 ? (
        <Panel className="p-10 text-center">
          <FolderKanban size={36} className="mx-auto mb-3 text-slate-600" />
          <p className="font-semibold text-white">{projects.length ? 'No matching projects' : 'No projects yet'}</p>
          <p className="mt-1 text-sm text-slate-400">{projects.length ? 'Try another search term or filter.' : 'Create your first project to start tracking tasks.'}</p>
        </Panel>
      ) : (
        <div className="grid min-w-0 gap-4 xl:grid-cols-2">
          {visible.map(project => {
            const completed = project.tasks.filter(task => task.done).length
            const progress = project.tasks.length ? Math.round(completed / project.tasks.length * 100) : 0
            return (
              <Panel key={project.id} className="min-w-0 overflow-hidden p-4 sm:p-5">
                <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0"><p className="text-xs text-cyan-300">{project.discipline}</p><h2 className="mt-1 text-lg font-semibold text-white">{project.name}</h2><p className="mt-1 text-xs text-slate-500">Created {project.created}</p></div>
                  <div className="flex flex-wrap items-center gap-1 self-start sm:shrink-0">
                    <button
                      type="button"
                      onClick={() => exportProjectTasks(project)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-cyan-400/10 hover:text-cyan-300"
                      aria-label={`Export tasks for ${project.name}`}
                      title="Export tasks as CSV"
                    ><Download size={16} /></button>
                    <button
                      type="button"
                      onClick={() => duplicateProject(project.id)}
                      disabled={saving}
                      className="rounded-lg p-2 text-slate-400 hover:bg-cyan-400/10 hover:text-cyan-300 disabled:opacity-40"
                      aria-label={`Duplicate ${project.name}`}
                      title="Duplicate project"
                    ><Copy size={16} /></button>
                    <button type="button" onClick={() => toggleProjectArchive(project)} className="rounded-lg p-2 text-slate-400 hover:bg-amber-400/10 hover:text-amber-300" aria-label={`${project.archived ? 'Restore' : 'Archive'} ${project.name}`} title={project.archived ? 'Restore project' : 'Archive project'}>{project.archived ? <FolderKanban size={16} /> : <Layers size={16} />}</button>
                    <button onClick={() => removeProject(project.id)} className="rounded-lg p-2 text-slate-500 hover:bg-red-400/10 hover:text-red-300" aria-label={`Delete ${project.name}`} title="Delete project"><Trash2 size={17} /></button>
                  </div>
                </div>
                {project.description && <p className="mt-3 text-sm text-slate-400">{project.description}</p>}
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <label className="text-xs text-slate-500">Project status
                    <select value={project.status || 'Planning'} onChange={event => updateProject(project.id, { status: event.target.value }, 'Project status updated.')} className="field-input mt-1 w-full">
                      <option>Planning</option><option>Ongoing</option><option>On Hold</option><option>Completed</option>
                    </select>
                  </label>
                  <label className="text-xs text-slate-500">Project deadline
                    <input type="date" min={minimumDueDate} value={project.deadline || ''} onChange={event => {
                      const value = event.target.value
                      if (value && value < minimumDueDate) {
                        setError('Project deadline must be tomorrow or a future date.')
                        return
                      }
                      updateProject(project.id, { deadline: value || null }, 'Project deadline updated.')
                    }} className="field-input mt-1 w-full" />
                  </label>
                </div>
                {project.deadline && (() => {
                  const daysLeft = Math.ceil((new Date(`${project.deadline}T00:00:00`) - new Date(new Date().toDateString())) / 86400000)
                  return <p className={`mt-2 text-xs ${daysLeft < 0 ? 'text-red-300' : daysLeft <= 7 ? 'text-amber-300' : 'text-slate-500'}`}>{daysLeft < 0 ? `Project deadline passed ${Math.abs(daysLeft)} day(s) ago` : daysLeft === 0 ? 'Project deadline is today' : `${daysLeft} day(s) until project deadline`}</p>
                })()}

                <div className="mt-5">
                  <div className="mb-2 flex justify-between text-xs text-slate-400"><span>Task progress</span><span>{progress}% · {completed}/{project.tasks.length}</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10"><div className={`h-full transition-all ${progress === 100 ? "bg-green-400" : "bg-cyan-400"}`} style={{ width: `${progress}%` }} /></div>
                </div>
                <div className="mt-4 space-y-2">
                  {[...project.tasks].filter(task => {
                    const status = task.status || (task.done ? 'Completed' : 'To Do')
                    return taskStatusFilter === 'All' || status === taskStatusFilter
                  }).sort((a, b) => {
                    if (taskSort === 'priority') {
                      const rank = { High: 0, Medium: 1, Low: 2 }
                      return (rank[a.priority || 'Medium'] ?? 1) - (rank[b.priority || 'Medium'] ?? 1)
                    }
                    if (taskSort === 'deadline') {
                      return (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31')
                    }
                    return 0
                  }).map(task => {
                    const status = task.status || (task.done ? 'Completed' : 'To Do')
                    const overdue = task.dueDate && status !== 'Completed' && task.dueDate < new Date().toLocaleDateString('en-CA')
                    const priorityStyle = task.priority === 'High' ? 'text-red-300 bg-red-400/10' : task.priority === 'Low' ? 'text-slate-300 bg-white/5' : 'text-amber-200 bg-amber-400/10'
                    const statusStyle = status === 'Completed' ? 'text-green-300 bg-green-400/10' : status === 'In Progress' ? 'text-cyan-300 bg-cyan-400/10' : 'text-slate-300 bg-white/5'
                    return (
                      <div key={task.id} className="min-w-0 rounded-lg bg-[#0b1220] p-3">
                        {editingTaskId === task.id ? (
                          <form onSubmit={event => submitTaskEdit(event, project.id, task.id)} className="space-y-3">
                            <input
                              value={editTaskForm.name}
                              onChange={event => setEditTaskForm(previous => ({ ...previous, name: event.target.value }))}
                              className="field-input w-full"
                              maxLength={160}
                              required
                              aria-label="Edit task name"
                            />
                            <div className="grid gap-2 sm:grid-cols-2">
                              <div>
                                <label className="mb-1 block text-xs text-slate-500">Due date</label>
                                <input
                                  type="date"
                                  min={minimumDueDate}
                                  value={editTaskForm.dueDate}
                                  onChange={event => setEditTaskForm(previous => ({ ...previous, dueDate: event.target.value }))}
                                  className="field-input w-full"
                                />
                              </div>
                              <div>
                                <label className="mb-1 block text-xs text-slate-500">Priority</label>
                                <select value={editTaskForm.priority} onChange={event => setEditTaskForm(previous => ({ ...previous, priority: event.target.value }))} className="field-input w-full">
                                  <option>Low</option><option>Medium</option><option>High</option>
                                </select>
                              </div>
                              <div>
                                <label className="mb-1 block text-xs text-slate-500">Category</label>
                                <select value={editTaskForm.status} onChange={event => setEditTaskForm(previous => ({ ...previous, status: event.target.value }))} className="field-input w-full">
                                  <option>To Do</option><option>In Progress</option><option>Completed</option>
                                </select>
                              </div>
                            </div>
                            <div><label className="mb-1 block text-xs text-slate-500">Task notes</label><textarea value={editTaskForm.notes} onChange={event => setEditTaskForm(previous => ({ ...previous, notes: event.target.value }))} rows="2" maxLength={1000} placeholder="Add instructions or details..." className="field-input w-full" /></div>
                            <div className="flex flex-wrap gap-2">
                              <button type="submit" disabled={updatingTaskId === task.id} className="flex items-center gap-2 rounded-lg bg-cyan-400 px-3 py-2 text-xs font-semibold text-slate-950 disabled:opacity-50">
                                <Save size={14} /> {updatingTaskId === task.id ? 'Saving...' : 'Save changes'}
                              </button>
                              <button type="button" onClick={() => setEditingTaskId(null)} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300">Cancel</button>
                            </div>
                          </form>
                        ) : (
                          <div className="flex min-w-0 flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                            <button onClick={() => toggleTask(project.id, task.id)} className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm">
                              <span className={status === 'Completed' ? 'text-green-400' : 'text-slate-500'}>{status === 'Completed' ? <CheckCircle2 size={17} /> : <Circle size={17} />}</span>
                              <span className={`min-w-0 break-words ${status === 'Completed' ? 'text-slate-500 line-through' : 'text-slate-300'}`}>{task.name}</span>
                            </button>
                            <span className={`rounded-md px-2 py-1 text-[11px] font-medium ${priorityStyle}`}>{task.priority || 'Medium'}</span>
                            <span className={`rounded-md px-2 py-1 text-[11px] font-medium ${statusStyle}`}>{status}</span>
                            {task.dueDate && <span className={`text-[11px] ${overdue ? 'font-semibold text-red-300' : 'text-slate-500'}`}>{overdue ? 'Overdue · ' : 'Due · '}{task.dueDate}</span>}
                            <select
                              value={status}
                              onChange={event => changeTaskStatus(project.id, task.id, event.target.value)}
                              className="field-input !w-auto min-w-0 py-1 text-xs"
                              aria-label={`Change category for ${task.name}`}
                              disabled={updatingTaskId === task.id}
                            >
                              <option>To Do</option><option>In Progress</option><option>Completed</option>
                            </select>
                            <button type="button" onClick={() => startEditingTask(task)} className="rounded-lg p-2 text-slate-400 hover:bg-cyan-400/10 hover:text-cyan-300" aria-label={`Edit ${task.name}`} title="Edit task">
                              <Pencil size={15} />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeTask(project.id, task.id)}
                              disabled={updatingTaskId === task.id}
                              className="rounded-lg p-2 text-slate-500 hover:bg-red-400/10 hover:text-red-300 disabled:opacity-40"
                              aria-label={`Delete ${task.name}`}
                              title="Delete task"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        )}
                        {editingTaskId !== task.id && task.notes && <p className="mt-2 whitespace-pre-wrap border-t border-white/5 pt-2 text-xs text-slate-500">{task.notes}</p>}
                      </div>
                    )
                  })}
                </div>
                <form onSubmit={event => addTask(event, project.id)} className="mt-4 space-y-2">
                  <input
                    value={taskInputs[project.id] || ''}
                    onChange={event => setTaskInputs(previous => ({ ...previous, [project.id]: event.target.value }))}
                    placeholder="Enter a task..."
                    aria-label={`New task for ${project.name}`}
                    className="field-input w-full"
                    maxLength={160}
                  />
                  <textarea
                    value={taskNoteInputs[project.id] || ''}
                    onChange={event => setTaskNoteInputs(previous => ({ ...previous, [project.id]: event.target.value }))}
                    placeholder="Task notes (optional)..."
                    maxLength={1000}
                    rows="2"
                    className="field-input w-full"
                  />
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
                    <div>
                      <label className="mb-1 block text-xs text-slate-500">Due date</label>
                      <input
                        type="date"
                        defaultValue={dueDateInputs[project.id] || ''}
                        min={minimumDueDate}
                        onChange={() => {
                          setError('')
                          setNotice('')
                        }}
                        className="field-input w-full"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-slate-500">Priority</label>
                      <select value={priorityInputs[project.id] || 'Medium'} onChange={event => setPriorityInputs(previous => ({ ...previous, [project.id]: event.target.value }))} className="field-input w-full">
                        <option>Low</option><option>Medium</option><option>High</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      disabled={!taskInputs[project.id]?.trim() || addingTaskId === project.id}
                      className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus size={16} /> {addingTaskId === project.id ? 'Adding...' : 'Add Task'}
                    </button>
                  </div>
                </form>
              </Panel>
            )
          })}
        </div>
      )}
      <p className="mt-4 text-xs text-slate-500">Projects and task progress are saved to your Supabase account and remain available when you sign in again.</p>
    </section>
  )
}

function AnalysisWorkspace() {
  const [mass, setMass] = useState('10')
  const [acceleration, setAcceleration] = useState('9.81')
  const [force, setForce] = useState('100')
  const [area, setArea] = useState('2')
  const [stressForce, setStressForce] = useState('10000')
  const [stressArea, setStressArea] = useState('0.01')
  const [lengthChange, setLengthChange] = useState('0.002')
  const [originalLength, setOriginalLength] = useState('2')
  const [densityMass, setDensityMass] = useState('50')
  const [volume, setVolume] = useState('0.02')
  const [workForce, setWorkForce] = useState('100')
  const [displacement, setDisplacement] = useState('5')
  const [workAmount, setWorkAmount] = useState('500')
  const [timeTaken, setTimeTaken] = useState('10')

  const forceResult = Number(mass) * Number(acceleration)
  const pressureResult = Number(force) / Number(area)
  const stressResult = Number(stressForce) / Number(stressArea)
  const strainResult = Number(lengthChange) / Number(originalLength)
  const densityResult = Number(densityMass) / Number(volume)
  const workResult = Number(workForce) * Number(displacement)
  const powerResult = Number(workAmount) / Number(timeTaken)

  return (
    <section>
      <PageHeading eyebrow="Technical workspace" title="Engineering Analysis" description="Use these basic educational calculators to explore common engineering relationships." />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><Activity className="text-cyan-300" /><h2 className="font-semibold text-white">Force calculator · F = ma</h2></div>
          <div><label className="mb-2 block text-sm text-slate-400">Mass (kg)</label><input type="number" min="0" value={mass} onChange={e => setMass(e.target.value)} className="field-input" /></div>
          <div><label className="mb-2 block text-sm text-slate-400">Acceleration (m/s²)</label><input type="number" value={acceleration} onChange={e => setAcceleration(e.target.value)} className="field-input" /></div>
          <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">Calculated force</p><p className="mt-1 text-2xl font-bold text-white">{Number.isFinite(forceResult) ? forceResult.toFixed(3) : '—'} N</p></div>
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><Gauge className="text-violet-300" /><h2 className="font-semibold text-white">Average pressure · P = F/A</h2></div>
          <div><label className="mb-2 block text-sm text-slate-400">Force (N)</label><input type="number" value={force} onChange={e => setForce(e.target.value)} className="field-input" /></div>
          <div><label className="mb-2 block text-sm text-slate-400">Area (m²)</label><input type="number" min="0" value={area} onChange={e => setArea(e.target.value)} className="field-input" /></div>
          <div className="rounded-xl bg-violet-400/5 p-4"><p className="text-xs text-violet-300">Calculated pressure</p><p className="mt-1 text-2xl font-bold text-white">{Number(area) > 0 && Number.isFinite(pressureResult) ? pressureResult.toFixed(3) : 'Enter area above zero'} {Number(area) > 0 ? 'Pa' : ''}</p></div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><Layers className="text-cyan-300" /><h2 className="font-semibold text-white">Normal stress · σ = F/A</h2></div>
          <div><label className="mb-2 block text-sm text-slate-400">Applied force (N)</label><input type="number" min="0" value={stressForce} onChange={e => setStressForce(e.target.value)} className="field-input" /></div>
          <div><label className="mb-2 block text-sm text-slate-400">Cross-sectional area (m²)</label><input type="number" min="0" value={stressArea} onChange={e => setStressArea(e.target.value)} className="field-input" /></div>
          <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">Normal stress</p><p className="mt-1 text-2xl font-bold text-white">{Number(stressArea) > 0 && Number.isFinite(stressResult) ? stressResult.toFixed(3) : 'Enter area above zero'} {Number(stressArea) > 0 && Number.isFinite(stressResult) ? 'Pa' : ''}</p></div>
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><ChartNoAxesCombined className="text-violet-300" /><h2 className="font-semibold text-white">Linear strain · ε = ΔL/L</h2></div>
          <div><label className="mb-2 block text-sm text-slate-400">Change in length (m)</label><input type="number" value={lengthChange} onChange={e => setLengthChange(e.target.value)} className="field-input" /></div>
          <div><label className="mb-2 block text-sm text-slate-400">Original length (m)</label><input type="number" min="0" value={originalLength} onChange={e => setOriginalLength(e.target.value)} className="field-input" /></div>
          <div className="rounded-xl bg-violet-400/5 p-4"><p className="text-xs text-violet-300">Linear strain (dimensionless)</p><p className="mt-1 text-2xl font-bold text-white">{Number(originalLength) !== 0 && Number.isFinite(strainResult) ? strainResult.toFixed(6) : 'Enter non-zero length'}</p></div>
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><Gauge className="text-cyan-300" /><h2 className="font-semibold text-white">Density · ρ = m/V</h2></div>
          <div><label className="mb-2 block text-sm text-slate-400">Mass (kg)</label><input type="number" min="0" value={densityMass} onChange={e => setDensityMass(e.target.value)} className="field-input" /></div>
          <div><label className="mb-2 block text-sm text-slate-400">Volume (m³)</label><input type="number" min="0" value={volume} onChange={e => setVolume(e.target.value)} className="field-input" /></div>
          <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">Density</p><p className="mt-1 text-2xl font-bold text-white">{Number(volume) > 0 && Number.isFinite(densityResult) ? densityResult.toFixed(3) : 'Enter volume above zero'} {Number(volume) > 0 && Number.isFinite(densityResult) ? 'kg/m³' : ''}</p></div>
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><Wrench className="text-violet-300" /><h2 className="font-semibold text-white">Work · W = F × d</h2></div>
          <p className="text-xs text-slate-400">Assumes force acts parallel to displacement.</p>
          <div><label className="mb-2 block text-sm text-slate-400">Force (N)</label><input type="number" value={workForce} onChange={e => setWorkForce(e.target.value)} className="field-input" /></div>
          <div><label className="mb-2 block text-sm text-slate-400">Displacement (m)</label><input type="number" value={displacement} onChange={e => setDisplacement(e.target.value)} className="field-input" /></div>
          <div className="rounded-xl bg-violet-400/5 p-4"><p className="text-xs text-violet-300">Mechanical work</p><p className="mt-1 text-2xl font-bold text-white">{Number.isFinite(workResult) ? workResult.toFixed(3) : '—'} J</p></div>
        </Panel>

        <Panel className="space-y-4 p-5 lg:col-span-2">
          <div className="flex items-center gap-2"><Zap className="text-cyan-300" /><h2 className="font-semibold text-white">Average power · P = W/t</h2></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="mb-2 block text-sm text-slate-400">Work (J)</label><input type="number" value={workAmount} onChange={e => setWorkAmount(e.target.value)} className="field-input" /></div>
            <div><label className="mb-2 block text-sm text-slate-400">Time (seconds)</label><input type="number" min="0" value={timeTaken} onChange={e => setTimeTaken(e.target.value)} className="field-input" /></div>
          </div>
          <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">Average power</p><p className="mt-1 text-2xl font-bold text-white">{Number(timeTaken) > 0 && Number.isFinite(powerResult) ? powerResult.toFixed(3) : 'Enter time above zero'} {Number(timeTaken) > 0 && Number.isFinite(powerResult) ? 'W' : ''}</p></div>
        </Panel>
      </div>

      <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs leading-5 text-amber-200">Educational estimates only. Confirm assumptions, units, boundary conditions and applicable engineering standards before using any result in design or construction.</p>
    </section>
  )
}

function SurveyingWorkspace() {
  const [distance, setDistance] = useState('100')
  const [bearing, setBearing] = useState('30')
  const [height, setHeight] = useState('1.5')
  const [angle, setAngle] = useState('5')

  const [x1, setX1] = useState('100')
  const [y1, setY1] = useState('200')
  const [x2, setX2] = useState('160')
  const [y2, setY2] = useState('280')

  const [startE, setStartE] = useState('1000')
  const [startN, setStartN] = useState('1000')
  const [traverseDistance, setTraverseDistance] = useState('100')
  const [traverseBearing, setTraverseBearing] = useState('45')

  const [bs, setBs] = useState('1.425')
  const [fs, setFs] = useState('1.115')
  const [knownRL, setKnownRL] = useState('100.000')

  const [slopeRise, setSlopeRise] = useState('3')
  const [slopeRun, setSlopeRun] = useState('20')

  const [coordinatePairs, setCoordinatePairs] = useState('0,0\n40,0\n40,30\n0,30')

  const radians = Number(bearing) * Math.PI / 180
  const east = Number(distance) * Math.sin(radians)
  const north = Number(distance) * Math.cos(radians)
  const rise = Number(height) * Math.tan(Number(angle) * Math.PI / 180)

  const coordinateDistance = Math.hypot(Number(x2) - Number(x1), Number(y2) - Number(y1))
  const traverseEast = Number(startE) + Number(traverseDistance) * Math.sin(Number(traverseBearing) * Math.PI / 180)
  const traverseNorth = Number(startN) + Number(traverseDistance) * Math.cos(Number(traverseBearing) * Math.PI / 180)
  const heightOfInstrument = Number(knownRL) + Number(bs)
  const calculatedRL = heightOfInstrument - Number(fs)
  const slopePercent = Number(slopeRun) !== 0 ? (Number(slopeRise) / Number(slopeRun)) * 100 : NaN
  const slopeAngle = Math.atan(Number(slopeRise) / Number(slopeRun)) * 180 / Math.PI

  const polygonPoints = coordinatePairs
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => line.split(/[,\s]+/).map(Number))
  const validPolygon = polygonPoints.length >= 3 && polygonPoints.every(pair => pair.length === 2 && pair.every(Number.isFinite))
  const polygonArea = validPolygon
    ? Math.abs(polygonPoints.reduce((sum, point, index) => {
        const next = polygonPoints[(index + 1) % polygonPoints.length]
        return sum + point[0] * next[1] - next[0] * point[1]
      }, 0)) / 2
    : NaN

  const numberField = (label, value, setter, unit = '') => (
    <div>
      <label className="mb-2 block text-sm text-slate-400">{label}{unit ? ` (${unit})` : ''}</label>
      <input type="number" value={value} onChange={event => setter(event.target.value)} className="field-input" />
    </div>
  )

  return (
    <section>
      <PageHeading eyebrow="Field calculations" title="Surveying Tools" description="Interactive field calculations for coordinates, traverses, leveling, slopes and land areas." />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><Ruler className="text-cyan-300" /><h2 className="font-semibold text-white">Bearing to coordinate components</h2></div>
          <p className="text-xs text-slate-400">Bearing is measured clockwise from north, from 0° to 360°.</p>
          {numberField('Horizontal distance', distance, setDistance, 'm')}
          {numberField('Bearing', bearing, setBearing, 'degrees')}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">East component</p><p className="mt-1 text-xl font-bold text-white">{Number.isFinite(east) ? east.toFixed(3) : '—'} m</p></div>
            <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">North component</p><p className="mt-1 text-xl font-bold text-white">{Number.isFinite(north) ? north.toFixed(3) : '—'} m</p></div>
          </div>
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><ChartNoAxesCombined className="text-violet-300" /><h2 className="font-semibold text-white">Slope height difference</h2></div>
          <p className="text-xs text-slate-400">Rise = horizontal distance × tan(vertical angle).</p>
          {numberField('Horizontal distance', height, setHeight, 'm')}
          {numberField('Vertical angle', angle, setAngle, 'degrees')}
          <div className="rounded-xl bg-violet-400/5 p-4"><p className="text-xs text-violet-300">Calculated rise / fall</p><p className="mt-1 text-2xl font-bold text-white">{Number.isFinite(rise) ? rise.toFixed(3) : '—'} m</p></div>
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><Ruler className="text-cyan-300" /><h2 className="font-semibold text-white">1. Distance between coordinates</h2></div>
          <p className="text-xs text-slate-400">Planar distance between two points using their Easting and Northing values.</p>
          <div className="grid grid-cols-2 gap-3">
            {numberField('Point 1 Easting', x1, setX1, 'm')}
            {numberField('Point 1 Northing', y1, setY1, 'm')}
            {numberField('Point 2 Easting', x2, setX2, 'm')}
            {numberField('Point 2 Northing', y2, setY2, 'm')}
          </div>
          <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">Horizontal distance</p><p className="mt-1 text-2xl font-bold text-white">{Number.isFinite(coordinateDistance) ? coordinateDistance.toFixed(3) : '—'} m</p></div>
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><Activity className="text-violet-300" /><h2 className="font-semibold text-white">2. Traverse endpoint coordinates</h2></div>
          <p className="text-xs text-slate-400">Computes the next point from a known start coordinate, distance and whole-circle bearing.</p>
          <div className="grid grid-cols-2 gap-3">
            {numberField('Start Easting', startE, setStartE, 'm')}
            {numberField('Start Northing', startN, setStartN, 'm')}
            {numberField('Traverse distance', traverseDistance, setTraverseDistance, 'm')}
            {numberField('Bearing', traverseBearing, setTraverseBearing, 'degrees')}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-violet-400/5 p-4"><p className="text-xs text-violet-300">End Easting</p><p className="mt-1 text-xl font-bold text-white">{Number.isFinite(traverseEast) ? traverseEast.toFixed(3) : '—'} m</p></div>
            <div className="rounded-xl bg-violet-400/5 p-4"><p className="text-xs text-violet-300">End Northing</p><p className="mt-1 text-xl font-bold text-white">{Number.isFinite(traverseNorth) ? traverseNorth.toFixed(3) : '—'} m</p></div>
          </div>
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><Gauge className="text-cyan-300" /><h2 className="font-semibold text-white">3. Height of instrument leveling</h2></div>
          <p className="text-xs text-slate-400">HI = known RL + backsight; new RL = HI − foresight.</p>
          {numberField('Known reduced level (RL)', knownRL, setKnownRL, 'm')}
          <div className="grid grid-cols-2 gap-3">
            {numberField('Backsight (BS)', bs, setBs, 'm')}
            {numberField('Foresight (FS)', fs, setFs, 'm')}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">Height of instrument</p><p className="mt-1 text-xl font-bold text-white">{Number.isFinite(heightOfInstrument) ? heightOfInstrument.toFixed(3) : '—'} m</p></div>
            <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">New reduced level</p><p className="mt-1 text-xl font-bold text-white">{Number.isFinite(calculatedRL) ? calculatedRL.toFixed(3) : '—'} m</p></div>
          </div>
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><ChartNoAxesCombined className="text-violet-300" /><h2 className="font-semibold text-white">4. Slope percentage and angle</h2></div>
          <p className="text-xs text-slate-400">Slope (%) = rise ÷ horizontal run × 100.</p>
          <div className="grid grid-cols-2 gap-3">
            {numberField('Rise / fall', slopeRise, setSlopeRise, 'm')}
            {numberField('Horizontal run', slopeRun, setSlopeRun, 'm')}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-violet-400/5 p-4"><p className="text-xs text-violet-300">Slope</p><p className="mt-1 text-xl font-bold text-white">{Number(slopeRun) !== 0 && Number.isFinite(slopePercent) ? `${slopePercent.toFixed(3)}%` : '—'}</p></div>
            <div className="rounded-xl bg-violet-400/5 p-4"><p className="text-xs text-violet-300">Slope angle</p><p className="mt-1 text-xl font-bold text-white">{Number(slopeRun) !== 0 && Number.isFinite(slopeAngle) ? `${slopeAngle.toFixed(3)}°` : '—'}</p></div>
          </div>
        </Panel>

        <Panel className="space-y-4 p-5 lg:col-span-2">
          <div className="flex items-center gap-2"><Layers className="text-cyan-300" /><h2 className="font-semibold text-white">5. Land area from coordinates</h2></div>
          <p className="text-xs text-slate-400">Enter one Easting, Northing pair per line. Use at least three vertices in boundary order. The shoelace formula computes planar polygon area.</p>
          <textarea rows={5} value={coordinatePairs} onChange={event => setCoordinatePairs(event.target.value)} className="field-input font-mono text-sm" placeholder={'0,0\n40,0\n40,30\n0,30'} />
          <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">Calculated polygon area</p><p className="mt-1 text-2xl font-bold text-white">{validPolygon && Number.isFinite(polygonArea) ? `${polygonArea.toFixed(3)} m²` : 'Enter at least three valid coordinate pairs'}</p><p className="mt-1 text-xs text-slate-400">{validPolygon ? `${polygonPoints.length} boundary points` : 'Format: Easting, Northing'}</p></div>
        </Panel>
      </div>

      <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs leading-5 text-amber-200">Educational field calculations only. Confirm bearing convention, coordinate reference system, units, instrument and target heights, datum, closure checks and field procedures. Polygon area assumes a planar boundary with vertices entered in order; these tools do not replace a verified survey workflow.</p>
    </section>
  )
}


function StructuralAnalysisWorkspace() {
  const [pointLoad, setPointLoad] = useState('20')
  const [span, setSpan] = useState('6')
  const [loadPosition, setLoadPosition] = useState('2')
  const [sectionPosition, setSectionPosition] = useState('3')
  const [elasticModulus, setElasticModulus] = useState('200')
  const [inertia, setInertia] = useState('0.00008')
  const [axialForce, setAxialForce] = useState('20')
  const [axialArea, setAxialArea] = useState('0.01')
  const [axialLength, setAxialLength] = useState('3')
  const [columnLength, setColumnLength] = useState('3')
  const [effectiveFactor, setEffectiveFactor] = useState('1')

  const P = Number(pointLoad) * 1000
  const L = Number(span)
  const a = Number(loadPosition)
  const x = Number(sectionPosition)
  const E = Number(elasticModulus) * 1e9
  const I = Number(inertia)
  const A = Number(axialArea)
  const axialL = Number(axialLength)
  const colL = Number(columnLength)
  const K = Number(effectiveFactor)
  const validBeam = [P, L, a].every(Number.isFinite) && P >= 0 && L > 0 && a >= 0 && a <= L
  const reactionLeft = validBeam ? P * (L - a) / L : NaN
  const reactionRight = validBeam ? P * a / L : NaN
  const validSection = validBeam && Number.isFinite(x) && x >= 0 && x <= L
  const shear = validSection ? reactionLeft - (x >= a ? P : 0) : NaN
  const moment = validSection ? reactionLeft * x - (x >= a ? P * (x - a) : 0) : NaN
  const validDeflection = Number.isFinite(P) && P >= 0 && L > 0 && E > 0 && I > 0
  const maxDeflection = validDeflection ? (P * Math.pow(L, 3) / (48 * E * I)) * 1000 : NaN
  const axialP = Number(axialForce) * 1000
  const validAxial = Number.isFinite(axialP) && axialP >= 0 && E > 0 && A > 0 && axialL > 0
  const axialDeformation = validAxial ? (axialP * axialL / (A * E)) * 1000 : NaN
  const validBuckling = E > 0 && I > 0 && colL > 0 && K > 0
  const criticalLoad = validBuckling ? (Math.PI ** 2 * E * I / Math.pow(K * colL, 2)) / 1000 : NaN

  const numberField = (label, value, setter, unit, min = '0') => (
    <div>
      <label className="mb-2 block text-sm text-slate-400">{label} ({unit})</label>
      <input type="number" min={min} step="any" value={value} onChange={event => setter(event.target.value)} className="field-input" />
    </div>
  )
  const result = (label, value, unit, tone = 'cyan') => (
    <div className={`rounded-xl ${tone === 'violet' ? 'bg-violet-400/5' : 'bg-cyan-400/5'} p-4`}>
      <p className={`text-xs ${tone === 'violet' ? 'text-violet-300' : 'text-cyan-300'}`}>{label}</p>
      <p className="mt-1 text-2xl font-bold text-white">{Number.isFinite(value) ? `${value.toLocaleString(undefined, { maximumFractionDigits: 4 })} ${unit}` : '—'}</p>
    </div>
  )

  return (
    <section>
      <PageHeading eyebrow="Structural engineering workspace" title="Structural Analysis" description="Explore basic beam actions, elastic deformation and idealized column buckling with interactive calculations." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><Building2 className="text-cyan-300" /><h2 className="font-semibold text-white">1. Simply supported beam reactions</h2></div>
          <p className="text-xs text-slate-400">Single downward point load on a simply supported beam. Load position is measured from the left support.</p>
          <div className="grid grid-cols-2 gap-3">
            {numberField('Point load', pointLoad, setPointLoad, 'kN')}
            {numberField('Beam span', span, setSpan, 'm', '0.000001')}
            {numberField('Load position from left', loadPosition, setLoadPosition, 'm')}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {result('Left reaction (RA)', reactionLeft / 1000, 'kN')}
            {result('Right reaction (RB)', reactionRight / 1000, 'kN', 'violet')}
          </div>
          {validBeam ? (null) : <p className="text-xs text-amber-300">Enter valid values and keep the load position between 0 and the beam span.</p>}
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><Activity className="text-violet-300" /><h2 className="font-semibold text-white">2. Shear force and bending moment</h2></div>
          <p className="text-xs text-slate-400">Calculates internal shear and moment at a selected section for the same single-point-load beam.</p>
          {numberField('Section position from left', sectionPosition, setSectionPosition, 'm')}
          <div className="grid grid-cols-2 gap-3">
            {result('Shear force at section', shear / 1000, 'kN')}
            {result('Bending moment at section', moment / 1000, 'kN·m', 'violet')}
          </div>
          {!validSection && <p className="text-xs text-amber-300">Section position must be between 0 and the beam span.</p>}
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><ChartNoAxesCombined className="text-cyan-300" /><h2 className="font-semibold text-white">3. Midspan point-load deflection</h2></div>
          <p className="text-xs text-slate-400">Maximum elastic deflection for a simply supported prismatic beam with a point load at midspan: δ = PL³ / 48EI.</p>
          <div className="grid grid-cols-2 gap-3">
            {numberField('Elastic modulus', elasticModulus, setElasticModulus, 'GPa', '0.000001')}
            {numberField('Second moment of area', inertia, setInertia, 'm⁴', '0.000000000001')}
          </div>
          {result('Maximum midspan deflection', maxDeflection, 'mm')}
          {!validDeflection && <p className="text-xs text-amber-300">Enter positive span, elastic modulus and second moment of area.</p>}
        </Panel>

        <Panel className="space-y-4 p-5">
          <div className="flex items-center gap-2"><ArrowUpRight className="text-violet-300" /><h2 className="font-semibold text-white">4. Axial member deformation</h2></div>
          <p className="text-xs text-slate-400">Elastic deformation of a uniform prismatic member under a concentric axial load: δ = PL / AE.</p>
          <div className="grid grid-cols-2 gap-3">
            {numberField('Axial load', axialForce, setAxialForce, 'kN')}
            {numberField('Member length', axialLength, setAxialLength, 'm', '0.000001')}
            {numberField('Cross-sectional area', axialArea, setAxialArea, 'm²', '0.000000000001')}
          </div>
          {result('Axial deformation magnitude', axialDeformation, 'mm', 'violet')}
        </Panel>

        <Panel className="space-y-4 p-5 lg:col-span-2">
          <div className="flex items-center gap-2"><Gauge className="text-cyan-300" /><h2 className="font-semibold text-white">5. Euler column buckling load</h2></div>
          <p className="text-xs text-slate-400">Ideal elastic critical load for a straight, slender, prismatic column: Pcr = π²EI / (KL)².</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {numberField('Elastic modulus', elasticModulus, setElasticModulus, 'GPa', '0.000001')}
            {numberField('Second moment of area', inertia, setInertia, 'm⁴', '0.000000000001')}
            {numberField('Unsupported column length', columnLength, setColumnLength, 'm', '0.000001')}
            <div><label className="mb-2 block text-sm text-slate-400">Effective length factor (K)</label><select value={effectiveFactor} onChange={event => setEffectiveFactor(event.target.value)} className="field-input"><option value="0.5">0.5 — fixed-fixed idealization</option><option value="0.7">0.7 — fixed-pinned approximation</option><option value="1">1.0 — pinned-pinned</option><option value="2">2.0 — fixed-free</option></select></div>
          </div>
          {result('Euler critical load', criticalLoad, 'kN', 'violet')}
        </Panel>
      </div>
      <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs leading-5 text-amber-200">Educational calculations only. These simplified models assume ideal supports, linear-elastic material behavior and the stated loading conditions. They do not include load combinations, self-weight unless entered, lateral-torsional buckling, local buckling, imperfections, code requirements or safety factors. Have structural designs checked by a qualified professional.</p>
    </section>
  )
}


function FluidMechanicsWorkspace() {
  const [density, setDensity] = useState('1000')
  const [depth, setDepth] = useState('5')
  const [diameter, setDiameter] = useState('0.2')
  const [velocity, setVelocity] = useState('2')
  const [viscosity, setViscosity] = useState('0.001')
  const [pipeLength, setPipeLength] = useState('50')
  const [friction, setFriction] = useState('0.02')
  const [displacedVolume, setDisplacedVolume] = useState('0.05')

  const rho = Number(density)
  const h = Number(depth)
  const D = Number(diameter)
  const v = Number(velocity)
  const mu = Number(viscosity)
  const L = Number(pipeLength)
  const f = Number(friction)
  const Vd = Number(displacedVolume)
  const g = 9.80665
  const area = Math.PI * D * D / 4
  const validFluid = rho > 0 && h >= 0 && D > 0 && v >= 0 && mu > 0
  const hydrostatic = validFluid ? rho * g * h / 1000 : NaN
  const flow = D > 0 && v >= 0 ? area * v : NaN
  const reynolds = rho > 0 && v >= 0 && D > 0 && mu > 0 ? rho * v * D / mu : NaN
  const headLoss = f >= 0 && L >= 0 && D > 0 && v >= 0 ? f * (L / D) * (v * v / (2 * g)) : NaN
  const buoyancy = rho > 0 && Vd >= 0 ? rho * g * Vd / 1000 : NaN

  const field = (label, value, setter, unit, min = '0') => (
    <label className="block text-sm text-slate-400">{label} ({unit})
      <input type="number" min={min} step="any" value={value} onChange={e => setter(e.target.value)} className="field-input mt-2" />
    </label>
  )
  const output = (label, value, unit, digits = 4) => (
    <div className="rounded-xl bg-cyan-400/5 p-4">
      <p className="text-xs text-cyan-300">{label}</p>
      <p className="mt-1 text-2xl font-bold text-white">{Number.isFinite(value) ? `${value.toLocaleString(undefined, { maximumFractionDigits: digits })} ${unit}` : '—'}</p>
    </div>
  )

  return <section>
    <PageHeading eyebrow="Fluid mechanics workspace" title="Fluid Mechanics" description="Interactive introductory calculations for fluid statics, flow, pipe losses and buoyancy." />
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">1. Hydrostatic pressure</h2>
        <p className="text-xs text-slate-400">Gauge pressure at a depth in a stationary fluid. p = ρgh.</p>
        <div className="grid grid-cols-2 gap-3">{field('Fluid density', density, setDensity, 'kg/m³')}{field('Depth', depth, setDepth, 'm')}</div>
        {output('Gauge pressure', hydrostatic, 'kPa')}
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">2. Flow rate (continuity)</h2>
        <p className="text-xs text-slate-400">Volumetric flow for a full circular pipe. Q = Av.</p>
        <div className="grid grid-cols-2 gap-3">{field('Pipe inside diameter', diameter, setDiameter, 'm', '0.000001')}{field('Average velocity', velocity, setVelocity, 'm/s')}</div>
        {output('Volumetric flow rate', flow, 'm³/s')}
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">3. Reynolds number</h2>
        <p className="text-xs text-slate-400">Re = ρvD/μ. For internal pipe flow, common approximate ranges are laminar below 2,300 and turbulent above 4,000.</p>
        <div className="grid grid-cols-2 gap-3">{field('Density', density, setDensity, 'kg/m³')}{field('Velocity', velocity, setVelocity, 'm/s')}{field('Diameter', diameter, setDiameter, 'm')}{field('Dynamic viscosity', viscosity, setViscosity, 'Pa·s', '0.000000001')}</div>
        {output('Reynolds number', reynolds, 'dimensionless', 0)}
        <p className="text-xs text-slate-400">{Number.isFinite(reynolds) ? (reynolds < 2300 ? 'Approximate laminar range' : reynolds > 4000 ? 'Approximate turbulent range' : 'Approximate transition range') : 'Enter valid positive values.'}</p>
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">4. Darcy–Weisbach head loss</h2>
        <p className="text-xs text-slate-400">hᶠ = f(L/D)(v²/2g). Enter a Darcy friction factor.</p>
        <div className="grid grid-cols-2 gap-3">{field('Friction factor', friction, setFriction, 'dimensionless')}{field('Pipe length', pipeLength, setPipeLength, 'm')}{field('Diameter', diameter, setDiameter, 'm')}{field('Velocity', velocity, setVelocity, 'm/s')}</div>
        {output('Major head loss', headLoss, 'm')}
      </Panel>
      <Panel className="space-y-4 p-5 lg:col-span-2">
        <h2 className="font-semibold text-white">5. Buoyant force</h2>
        <p className="text-xs text-slate-400">Archimedes’ principle: Fᵦ = ρgV, assuming the displaced fluid density is uniform.</p>
        <div className="grid gap-3 sm:grid-cols-2">{field('Fluid density', density, setDensity, 'kg/m³')}{field('Displaced fluid volume', displacedVolume, setDisplacedVolume, 'm³')}</div>
        {output('Buoyant force', buoyancy, 'kN')}
      </Panel>
    </div>
    <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs leading-5 text-amber-200">Educational estimates only. Results assume idealized conditions. Check fluid properties, flow regime, pipe fittings, minor losses, elevation changes, cavitation and applicable design standards for real systems.</p>
  </section>
}

function ThermodynamicsWorkspace() {
  const [moles, setMoles] = useState('1')
  const [temperature, setTemperature] = useState('300')
  const [gasVolume, setGasVolume] = useState('0.025')
  const [mass, setMass] = useState('2')
  const [specificHeat, setSpecificHeat] = useState('4.18')
  const [deltaTemperature, setDeltaTemperature] = useState('25')
  const [hotTemperature, setHotTemperature] = useState('800')
  const [coldTemperature, setColdTemperature] = useState('300')

  const n = Number(moles)
  const T = Number(temperature)
  const V = Number(gasVolume)
  const m = Number(mass)
  const cp = Number(specificHeat)
  const dT = Number(deltaTemperature)
  const Th = Number(hotTemperature)
  const Tc = Number(coldTemperature)
  const gasPressure = n > 0 && T > 0 && V > 0 ? n * 8.314462618 * T / V : NaN
  const heat = m >= 0 && cp >= 0 ? m * cp * dT : NaN
  const carnot = Th > 0 && Tc >= 0 && Tc < Th ? (1 - Tc / Th) * 100 : NaN

  const field = (label, value, setter, unit, min = '0') => (
    <label className="block text-sm text-slate-400">{label} ({unit})
      <input type="number" min={min} step="any" value={value} onChange={e => setter(e.target.value)} className="field-input mt-2" />
    </label>
  )
  const output = (label, value, unit) => (
    <div className="rounded-xl bg-violet-400/5 p-4">
      <p className="text-xs text-violet-300">{label}</p>
      <p className="mt-1 text-2xl font-bold text-white">{Number.isFinite(value) ? `${value.toLocaleString(undefined, { maximumFractionDigits: 4 })} ${unit}` : '—'}</p>
    </div>
  )

  return <section>
    <PageHeading eyebrow="Thermodynamics workspace" title="Thermodynamics" description="Explore ideal-gas behavior, sensible heat transfer and the theoretical Carnot efficiency limit." />
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">6. Ideal gas law</h2>
        <p className="text-xs text-slate-400">P = nRT/V. Uses R = 8.314462618 J/(mol·K), SI units.</p>
        <div className="grid grid-cols-2 gap-3">{field('Amount of gas', moles, setMoles, 'mol')}{field('Absolute temperature', temperature, setTemperature, 'K', '0.000001')}{field('Gas volume', gasVolume, setGasVolume, 'm³', '0.000000001')}</div>
        {output('Absolute pressure', gasPressure / 1000, 'kPa')}
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">7. Sensible heat transfer</h2>
        <p className="text-xs text-slate-400">Q = mcₚΔT, assuming constant specific heat and no phase change.</p>
        <div className="grid grid-cols-2 gap-3">{field('Mass', mass, setMass, 'kg')}{field('Specific heat capacity', specificHeat, setSpecificHeat, 'kJ/(kg·K)')}{field('Temperature change', deltaTemperature, setDeltaTemperature, 'K')}</div>
        {output('Heat transferred', heat, 'kJ')}
      </Panel>
      <Panel className="space-y-4 p-5 lg:col-span-2">
        <h2 className="font-semibold text-white">8. Carnot efficiency</h2>
        <p className="text-xs text-slate-400">η = 1 − T꜀/Tₕ. Temperatures must be absolute (Kelvin), with Tₕ greater than T꜀.</p>
        <div className="grid grid-cols-2 gap-3">{field('Hot reservoir temperature', hotTemperature, setHotTemperature, 'K', '0.000001')}{field('Cold reservoir temperature', coldTemperature, setColdTemperature, 'K')}</div>
        {output('Maximum theoretical efficiency', carnot, '%')}
      </Panel>
    </div>
    <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs leading-5 text-amber-200">Educational calculations only. The ideal gas law assumes ideal-gas behavior; sensible heat assumes constant specific heat and no phase change; Carnot efficiency is a reversible theoretical upper limit, not a practical engine efficiency prediction.</p>
  </section>
}


function ElectricalEngineeringWorkspace() {
  const [voltage, setVoltage] = useState('12')
  const [current, setCurrent] = useState('2')
  const [resistance, setResistance] = useState('6')
  const [r1, setR1] = useState('100')
  const [r2, setR2] = useState('200')
  const [inputVoltage, setInputVoltage] = useState('12')
  const [lineVoltage, setLineVoltage] = useState('400')
  const [lineCurrent, setLineCurrent] = useState('10')
  const [powerFactor, setPowerFactor] = useState('0.85')

  const V = Number(voltage), I = Number(current), R = Number(resistance)
  const validOhm = V >= 0 && I >= 0 && R > 0
  const dcPower = V * I
  const series = Number(r1) + Number(r2)
  const parallel = Number(r1) > 0 && Number(r2) > 0 ? 1 / (1 / Number(r1) + 1 / Number(r2)) : NaN
  const divider = Number(inputVoltage) * Number(r2) / (Number(r1) + Number(r2))
  const threePhase = Math.sqrt(3) * Number(lineVoltage) * Number(lineCurrent) * Number(powerFactor) / 1000
  const field = (label, value, setter, unit, min = '0') => <label className="block text-sm text-slate-400">{label} ({unit})<input type="number" min={min} step="any" value={value} onChange={e => setter(e.target.value)} className="field-input mt-2" /></label>
  const output = (label, value, unit, digits = 4) => <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">{label}</p><p className="mt-1 text-2xl font-bold text-white">{Number.isFinite(value) ? `${value.toLocaleString(undefined, { maximumFractionDigits: digits })} ${unit}` : '—'}</p></div>

  return <section>
    <PageHeading eyebrow="Electrical engineering workspace" title="Electrical Engineering Tools" description="Five interactive tools for DC circuit fundamentals, resistor networks, voltage division and balanced three-phase power." />
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">1. Ohm's Law</h2>
        <p className="text-xs text-slate-400">V = IR. Enter any two values to compare the third; this panel displays consistency and calculated DC power.</p>
        <div className="grid grid-cols-2 gap-3">{field('Voltage', voltage, setVoltage, 'V')}{field('Current', current, setCurrent, 'A')}{field('Resistance', resistance, setResistance, 'Ω', '0.0000001')}</div>
        {output('Calculated voltage from I × R', I * R, 'V')}
        {output('DC power from V × I', dcPower, 'W')}
        {!validOhm && <p className="text-xs text-amber-300">Enter non-negative voltage/current and positive resistance.</p>}
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">2. DC electrical power</h2>
        <p className="text-xs text-slate-400">For a DC circuit, P = VI. Equivalent forms are P = I²R and P = V²/R.</p>
        <div className="grid grid-cols-2 gap-3">{field('Voltage', voltage, setVoltage, 'V')}{field('Current', current, setCurrent, 'A')}{field('Resistance', resistance, setResistance, 'Ω', '0.0000001')}</div>
        {output('Power using VI', dcPower, 'W')}
        {output('Power using I²R', I * I * R, 'W')}
        {output('Power using V²/R', V * V / R, 'W')}
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">3. Series and parallel resistance</h2>
        <p className="text-xs text-slate-400">For two resistors: series adds directly; parallel uses the reciprocal sum.</p>
        <div className="grid grid-cols-2 gap-3">{field('Resistor 1', r1, setR1, 'Ω', '0.0000001')}{field('Resistor 2', r2, setR2, 'Ω', '0.0000001')}</div>
        {output('Series equivalent', series, 'Ω')}
        {output('Parallel equivalent', parallel, 'Ω')}
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">4. Voltage divider</h2>
        <p className="text-xs text-slate-400">Vout = Vin × R₂/(R₁ + R₂), with output measured across R₂ and assuming negligible load.</p>
        <div className="grid grid-cols-2 gap-3">{field('Input voltage', inputVoltage, setInputVoltage, 'V')}{field('R₁', r1, setR1, 'Ω', '0.0000001')}{field('R₂', r2, setR2, 'Ω', '0.0000001')}</div>
        {output('Output voltage', divider, 'V')}
      </Panel>
      <Panel className="space-y-4 p-5 lg:col-span-2">
        <h2 className="font-semibold text-white">5. Balanced three-phase power</h2>
        <p className="text-xs text-slate-400">P = √3 Vₗ Iₗ PF. Calculates real power for a balanced three-phase system using line-to-line voltage and line current.</p>
        <div className="grid grid-cols-2 gap-3">{field('Line voltage', lineVoltage, setLineVoltage, 'V')}{field('Line current', lineCurrent, setLineCurrent, 'A')}{field('Power factor', powerFactor, setPowerFactor, '0–1', '0')}</div>
        {output('Three-phase real power', threePhase, 'kW')}
        {!(Number(powerFactor) <= 1) && <p className="text-xs text-amber-300">Power factor should be between 0 and 1.</p>}
      </Panel>
    </div>
    <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs leading-5 text-amber-200">Educational calculations only. The voltage-divider result assumes no significant load current. Three-phase power assumes a balanced system and a valid power factor. Follow electrical codes and qualified review for real installations.</p>
  </section>
}

function ElectronicsEngineeringWorkspace() {
  const [supply, setSupply] = useState('5')
  const [forwardVoltage, setForwardVoltage] = useState('2')
  const [ledCurrent, setLedCurrent] = useState('0.02')
  const [resistor, setResistor] = useState('10000')
  const [capacitance, setCapacitance] = useState('0.00001')
  const [frequency, setFrequency] = useState('1000')
  const [capacitorVoltage, setCapacitorVoltage] = useState('12')
  const [gainResistor, setGainResistor] = useState('10000')
  const [feedbackResistor, setFeedbackResistor] = useState('100000')

  const Vs = Number(supply), Vf = Number(forwardVoltage), If = Number(ledCurrent)
  const ledR = If > 0 && Vs > Vf ? (Vs - Vf) / If : NaN
  const R = Number(resistor), C = Number(capacitance)
  const tau = R > 0 && C > 0 ? R * C : NaN
  const cutoff = R > 0 && C > 0 ? 1 / (2 * Math.PI * R * C) : NaN
  const energy = 0.5 * C * Number(capacitorVoltage) ** 2
  const gain = Number(gainResistor) > 0 ? -Number(feedbackResistor) / Number(gainResistor) : NaN
  const period = Number(frequency) > 0 ? 1 / Number(frequency) : NaN
  const field = (label, value, setter, unit, min = '0') => <label className="block text-sm text-slate-400">{label} ({unit})<input type="number" min={min} step="any" value={value} onChange={e => setter(e.target.value)} className="field-input mt-2" /></label>
  const output = (label, value, unit, digits = 6) => <div className="rounded-xl bg-violet-400/5 p-4"><p className="text-xs text-violet-300">{label}</p><p className="mt-1 text-2xl font-bold text-white">{Number.isFinite(value) ? `${value.toLocaleString(undefined, { maximumFractionDigits: digits })} ${unit}` : '—'}</p></div>

  return <section>
    <PageHeading eyebrow="Electronics engineering workspace" title="Electronics Engineering Tools" description="Five interactive tools for LED current limiting, RC networks, capacitor energy, signal timing and op-amp gain." />
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">6. LED series resistor estimator</h2>
        <p className="text-xs text-slate-400">R = (Vs − Vf)/If. Assumes one LED and a DC supply; select a standard resistor at or above the calculated value and verify LED ratings.</p>
        <div className="grid grid-cols-2 gap-3">{field('Supply voltage', supply, setSupply, 'V')}{field('LED forward voltage', forwardVoltage, setForwardVoltage, 'V')}{field('Target LED current', ledCurrent, setLedCurrent, 'A', '0.0000001')}</div>
        {output('Calculated series resistance', ledR, 'Ω')}
        {Number.isFinite(ledR) && output('Resistor power dissipation', If * If * ledR, 'W')}
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">7. RC time constant</h2>
        <p className="text-xs text-slate-400">τ = RC. The time constant describes the exponential response of a first-order resistor-capacitor circuit.</p>
        <div className="grid grid-cols-2 gap-3">{field('Resistance', resistor, setResistor, 'Ω', '0.0000001')}{field('Capacitance', capacitance, setCapacitance, 'F', '0.000000000001')}</div>
        {output('Time constant', tau, 's')}
        {output('Approx. 5τ settling time', tau * 5, 's')}
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">8. RC low-pass cutoff frequency</h2>
        <p className="text-xs text-slate-400">fc = 1/(2πRC), for a first-order RC low-pass filter.</p>
        <div className="grid grid-cols-2 gap-3">{field('Resistance', resistor, setResistor, 'Ω', '0.0000001')}{field('Capacitance', capacitance, setCapacitance, 'F', '0.000000000001')}</div>
        {output('Cutoff frequency', cutoff, 'Hz')}
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="font-semibold text-white">9. Capacitor stored energy</h2>
        <p className="text-xs text-slate-400">E = ½CV². Energy stored in an ideal capacitor.</p>
        <div className="grid grid-cols-2 gap-3">{field('Capacitance', capacitance, setCapacitance, 'F', '0.000000000001')}{field('Capacitor voltage', capacitorVoltage, setCapacitorVoltage, 'V')}</div>
        {output('Stored energy', energy, 'J')}
      </Panel>
      <Panel className="space-y-4 p-5 lg:col-span-2">
        <h2 className="font-semibold text-white">10. Inverting op-amp gain</h2>
        <p className="text-xs text-slate-400">Av = −Rf/Rin, assuming an ideal op-amp operating in its linear region with suitable supply rails.</p>
        <div className="grid grid-cols-2 gap-3">{field('Input resistor Rin', gainResistor, setGainResistor, 'Ω', '0.0000001')}{field('Feedback resistor Rf', feedbackResistor, setFeedbackResistor, 'Ω', '0.0000001')}</div>
        {output('Voltage gain', gain, 'V/V')}
        {output('Gain magnitude', Math.abs(gain), 'V/V')}
      </Panel>
    </div>
    <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs leading-5 text-amber-200">Educational estimates only. Check component tolerances, power ratings, LED current limits, capacitor voltage ratings, op-amp bandwidth, input/output limits and actual circuit loading before building hardware.</p>
  </section>
}


function ComputerEngineeringWorkspace() {
  const [decimal, setDecimal] = useState('42')
  const [fileSize, setFileSize] = useState('100')
  const [speed, setSpeed] = useState('50')
  const [instructions, setInstructions] = useState('1000000000')
  const [cpi, setCpi] = useState('2')
  const [clock, setClock] = useState('3')
  const [prefix, setPrefix] = useState('24')
  const [ip, setIp] = useState('192.168.1.10')
  const [gate, setGate] = useState('AND')
  const [bitA, setBitA] = useState('1')
  const [bitB, setBitB] = useState('0')

  const n = Number(decimal)
  const validN = Number.isSafeInteger(n) && n >= 0
  const transferSeconds = Number(fileSize) > 0 && Number(speed) > 0 ? Number(fileSize) * 8 / Number(speed) : NaN
  const cpuSeconds = Number(instructions) >= 0 && Number(cpi) > 0 && Number(clock) > 0 ? Number(instructions) * Number(cpi) / (Number(clock) * 1e9) : NaN
  const prefixNum = Number(prefix)
  const ipParts = ip.split('.').map(Number)
  const validIp = ipParts.length === 4 && ipParts.every((part, i) => /^\d+$/.test(ip.split('.')[i]) && part >= 0 && part <= 255) && Number.isInteger(prefixNum) && prefixNum >= 0 && prefixNum <= 32
  const hostBits = validIp ? 32 - prefixNum : 0
  const totalAddresses = validIp ? 2 ** hostBits : NaN
  const usableHosts = validIp ? (prefixNum >= 31 ? (prefixNum === 31 ? 2 : 1) : Math.max(0, totalAddresses - 2)) : NaN
  const gateResult = gate === 'AND' ? Number(bitA) & Number(bitB) : gate === 'OR' ? Number(bitA) | Number(bitB) : gate === 'XOR' ? Number(bitA) ^ Number(bitB) : gate === 'NAND' ? 1 - (Number(bitA) & Number(bitB)) : gate === 'NOR' ? 1 - (Number(bitA) | Number(bitB)) : 1 - (Number(bitA) ^ Number(bitB))
  const field = (label, value, setter, unit, min = '0') => <label className="block text-sm text-slate-400">{label}{unit ? ` (${unit})` : ''}<input type="number" min={min} step="any" value={value} onChange={e => setter(e.target.value)} className="field-input mt-2" /></label>
  const output = (label, value, unit = '', digits = 6) => <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">{label}</p><p className="mt-1 break-words text-xl font-bold text-white">{typeof value === 'string' ? value : Number.isFinite(value) ? `${value.toLocaleString(undefined, { maximumFractionDigits: digits })}${unit ? ` ${unit}` : ''}` : '—'}</p></div>

  return <section>
    <PageHeading eyebrow="Computer engineering workspace" title="Computer Engineering Tools" description="Interactive tools for number systems, data transfer, processor performance, IP subnetting and digital logic." />
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">1. Number base converter</h2><p className="text-xs text-slate-400">Convert a non-negative whole number from decimal to binary, octal and hexadecimal.</p>{field('Decimal integer', decimal, setDecimal, 'base 10')}<div className="grid grid-cols-2 gap-3">{output('Binary', validN ? n.toString(2) : NaN)}{output('Octal', validN ? n.toString(8) : NaN)}{output('Hexadecimal', validN ? n.toString(16).toUpperCase() : NaN)}{output('Decimal', validN ? n : NaN)}</div>{!validN && <p className="text-xs text-amber-300">Enter a non-negative safe whole number.</p>}</Panel>
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">2. Data transfer time</h2><p className="text-xs text-slate-400">Estimated ideal transfer time, excluding protocol overhead and network congestion. MB is decimal megabytes; Mbps is megabits per second.</p><div className="grid grid-cols-2 gap-3">{field('File size', fileSize, setFileSize, 'MB', '0.000001')}{field('Connection speed', speed, setSpeed, 'Mbps', '0.000001')}</div>{output('Estimated transfer time', transferSeconds, 'seconds')}{output('Estimated time', transferSeconds / 60, 'minutes')}</Panel>
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">3. CPU execution time</h2><p className="text-xs text-slate-400">CPU time = instruction count × CPI ÷ clock rate. Assumes a constant average CPI and clock frequency.</p><div className="grid grid-cols-2 gap-3">{field('Instruction count', instructions, setInstructions, 'instructions')}{field('Average CPI', cpi, setCpi, 'cycles/instruction', '0.000001')}{field('Clock frequency', clock, setClock, 'GHz', '0.000001')}</div>{output('Estimated CPU time', cpuSeconds, 'seconds')}{output('Estimated CPU time', cpuSeconds * 1000, 'milliseconds')}</Panel>
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">4. IPv4 subnet planner</h2><p className="text-xs text-slate-400">Basic CIDR host-capacity estimate. This panel calculates address count, not network and broadcast addresses.</p><div className="grid grid-cols-2 gap-3"><label className="block text-sm text-slate-400">IPv4 address<input value={ip} onChange={e => setIp(e.target.value)} className="field-input mt-2" placeholder="192.168.1.10" /></label>{field('CIDR prefix', prefix, setPrefix, '/0 to /32', '0')}</div>{output('Total addresses', totalAddresses, 'addresses', 0)}{output('Usable host addresses', usableHosts, 'hosts', 0)}{!validIp && <p className="text-xs text-amber-300">Enter a valid IPv4 address and prefix from 0 to 32.</p>}</Panel>
      <Panel className="space-y-4 p-5 lg:col-span-2"><h2 className="font-semibold text-white">5. Digital logic gate calculator</h2><p className="text-xs text-slate-400">Evaluate a two-input logic gate using binary inputs (0 or 1).</p><div className="grid gap-3 sm:grid-cols-3"><label className="block text-sm text-slate-400">Gate<select value={gate} onChange={e => setGate(e.target.value)} className="field-input mt-2">{['AND','OR','XOR','NAND','NOR','XNOR'].map(g => <option key={g} value={g}>{g}</option>)}</select></label><label className="block text-sm text-slate-400">Input A<select value={bitA} onChange={e => setBitA(e.target.value)} className="field-input mt-2"><option value="0">0</option><option value="1">1</option></select></label><label className="block text-sm text-slate-400">Input B<select value={bitB} onChange={e => setBitB(e.target.value)} className="field-input mt-2"><option value="0">0</option><option value="1">1</option></select></label></div>{output('Output', gateResult, '', 0)}</Panel>
    </div>
    <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs leading-5 text-amber-200">Educational tools only. Network host counts are simplified and do not replace a full subnet design. Transfer estimates assume ideal throughput; actual performance varies.</p>
  </section>
}

function ChemicalEngineeringWorkspace() {
  const [moles, setMoles] = useState('0.5')
  const [solutionVolume, setSolutionVolume] = useState('2')
  const [c1, setC1] = useState('2')
  const [v1, setV1] = useState('100')
  const [c2, setC2] = useState('0.5')
  const [gasMoles, setGasMoles] = useState('1')
  const [gasTemp, setGasTemp] = useState('298.15')
  const [gasVolume, setGasVolume] = useState('24.5')
  const [actualYield, setActualYield] = useState('80')
  const [theoreticalYield, setTheoreticalYield] = useState('100')
  const [feed, setFeed] = useState('100')
  const [generation, setGeneration] = useState('5')
  const [consumption, setConsumption] = useState('20')
  const [accumulation, setAccumulation] = useState('0')

  const molarity = Number(solutionVolume) > 0 ? Number(moles) / Number(solutionVolume) : NaN
  const finalVolume = Number(c2) > 0 ? Number(c1) * Number(v1) / Number(c2) : NaN
  const pressure = Number(gasVolume) > 0 && Number(gasTemp) > 0 ? Number(gasMoles) * 8.314462618 * Number(gasTemp) / Number(gasVolume) : NaN
  const yieldPercent = Number(theoreticalYield) > 0 ? Number(actualYield) / Number(theoreticalYield) * 100 : NaN
  const outlet = Number(feed) + Number(generation) - Number(consumption) - Number(accumulation)
  const field = (label, value, setter, unit, min = '0') => <label className="block text-sm text-slate-400">{label} ({unit})<input type="number" min={min} step="any" value={value} onChange={e => setter(e.target.value)} className="field-input mt-2" /></label>
  const output = (label, value, unit = '', digits = 5) => <div className="rounded-xl bg-violet-400/5 p-4"><p className="text-xs text-violet-300">{label}</p><p className="mt-1 text-xl font-bold text-white">{Number.isFinite(value) ? `${value.toLocaleString(undefined, { maximumFractionDigits: digits })}${unit ? ` ${unit}` : ''}` : '—'}</p></div>

  return <section>
    <PageHeading eyebrow="Chemical engineering workspace" title="Chemical Engineering Tools" description="Interactive introductory calculations for solution chemistry, gas behavior, reaction performance and process material balances." />
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">1. Molarity calculator</h2><p className="text-xs text-slate-400">Molarity = moles of solute ÷ final solution volume in liters.</p><div className="grid grid-cols-2 gap-3">{field('Solute amount', moles, setMoles, 'mol')}{field('Solution volume', solutionVolume, setSolutionVolume, 'L', '0.000001')}</div>{output('Molarity', molarity, 'mol/L')}</Panel>
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">2. Dilution calculator</h2><p className="text-xs text-slate-400">C₁V₁ = C₂V₂. Assumes the same concentration units and conserved solute during dilution.</p><div className="grid grid-cols-2 gap-3">{field('Initial concentration C₁', c1, setC1, 'mol/L')}{field('Initial volume V₁', v1, setV1, 'mL')}{field('Target concentration C₂', c2, setC2, 'mol/L', '0.000001')}</div>{output('Required final volume V₂', finalVolume, 'mL')}{output('Solvent to add', finalVolume - Number(v1), 'mL')}</Panel>
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">3. Ideal gas pressure</h2><p className="text-xs text-slate-400">P = nRT/V. Uses R = 8.314 kPa·L/(mol·K), volume in liters and absolute temperature in kelvin.</p><div className="grid grid-cols-2 gap-3">{field('Amount of gas', gasMoles, setGasMoles, 'mol')}{field('Absolute temperature', gasTemp, setGasTemp, 'K', '0.000001')}{field('Gas volume', gasVolume, setGasVolume, 'L', '0.000001')}</div>{output('Absolute pressure', pressure, 'kPa')}</Panel>
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">4. Percent yield</h2><p className="text-xs text-slate-400">Percent yield = actual yield ÷ theoretical yield × 100.</p><div className="grid grid-cols-2 gap-3">{field('Actual yield', actualYield, setActualYield, 'g')}{field('Theoretical yield', theoreticalYield, setTheoreticalYield, 'g', '0.000001')}</div>{output('Percent yield', yieldPercent, '%')}{yieldPercent > 100 && <p className="text-xs text-amber-300">A yield above 100% may indicate impurities, moisture, or measurement error.</p>}</Panel>
      <Panel className="space-y-4 p-5 lg:col-span-2"><h2 className="font-semibold text-white">5. Steady process material balance</h2><p className="text-xs text-slate-400">Outlet = feed + generation − consumption − accumulation. All flow terms must use the same mass or molar units and time basis.</p><div className="grid grid-cols-2 gap-3">{field('Feed input', feed, setFeed, 'kg/h')}{field('Generation', generation, setGeneration, 'kg/h')}{field('Consumption', consumption, setConsumption, 'kg/h')}{field('Accumulation', accumulation, setAccumulation, 'kg/h')}</div>{output('Calculated outlet flow', outlet, 'kg/h')}{outlet < 0 && <p className="text-xs text-amber-300">The calculated outlet is negative; review the entered balance terms and sign convention.</p>}</Panel>
    </div>
    <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs leading-5 text-amber-200">Educational calculations only. The ideal gas law assumes ideal behavior; dilution assumes no solute loss or reaction; the material balance uses the stated sign convention. Real processes may require activity corrections, phase equilibria, reaction stoichiometry and validated safety procedures.</p>
  </section>
}

function IndustrialEngineeringWorkspace() {
  const [outputQty, setOutputQty] = useState('500')
  const [inputQty, setInputQty] = useState('40')
  const [actualOutput, setActualOutput] = useState('420')
  const [standardOutput, setStandardOutput] = useState('500')
  const [availableTime, setAvailableTime] = useState('420')
  const [demand, setDemand] = useState('350')
  const [fixedCost, setFixedCost] = useState('50000')
  const [sellingPrice, setSellingPrice] = useState('250')
  const [variableCost, setVariableCost] = useState('150')
  const [annualDemand, setAnnualDemand] = useState('12000')
  const [orderCost, setOrderCost] = useState('500')
  const [holdingCost, setHoldingCost] = useState('20')

  const productivity = Number(inputQty) > 0 ? Number(outputQty) / Number(inputQty) : NaN
  const efficiency = Number(standardOutput) > 0 ? Number(actualOutput) / Number(standardOutput) * 100 : NaN
  const takt = Number(demand) > 0 ? Number(availableTime) / Number(demand) : NaN
  const contribution = Number(sellingPrice) - Number(variableCost)
  const breakEven = contribution > 0 ? Number(fixedCost) / contribution : NaN
  const eoq = Number(annualDemand) >= 0 && Number(orderCost) > 0 && Number(holdingCost) > 0 ? Math.sqrt(2 * Number(annualDemand) * Number(orderCost) / Number(holdingCost)) : NaN
  const field = (label, value, setter, unit, min = '0') => <label className="block text-sm text-slate-400">{label} ({unit})<input type="number" min={min} step="any" value={value} onChange={e => setter(e.target.value)} className="field-input mt-2" /></label>
  const output = (label, value, unit = '', digits = 4) => <div className="rounded-xl bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">{label}</p><p className="mt-1 text-xl font-bold text-white">{Number.isFinite(value) ? `${value.toLocaleString(undefined, { maximumFractionDigits: digits })}${unit ? ` ${unit}` : ''}` : '—'}</p></div>

  return <section>
    <PageHeading eyebrow="Industrial engineering workspace" title="Industrial Engineering Tools" description="Interactive calculations for productivity, process performance, production pacing, break-even analysis and inventory planning." />
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">1. Productivity calculator</h2><p className="text-xs text-slate-400">Productivity = output quantity ÷ input quantity. Compare values using consistent units and time periods.</p><div className="grid grid-cols-2 gap-3">{field('Output quantity', outputQty, setOutputQty, 'units')}{field('Input quantity', inputQty, setInputQty, 'labor-hours', '0.000001')}</div>{output('Productivity', productivity, 'units per labor-hour')}</Panel>
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">2. Process efficiency</h2><p className="text-xs text-slate-400">Efficiency = actual output ÷ standard or planned output × 100.</p><div className="grid grid-cols-2 gap-3">{field('Actual output', actualOutput, setActualOutput, 'units')}{field('Standard output', standardOutput, setStandardOutput, 'units', '0.000001')}</div>{output('Process efficiency', efficiency, '%')}</Panel>
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">3. Takt time calculator</h2><p className="text-xs text-slate-400">Takt time = available production time ÷ customer demand. Use the same time unit for both.</p><div className="grid grid-cols-2 gap-3">{field('Available production time', availableTime, setAvailableTime, 'minutes')}{field('Customer demand', demand, setDemand, 'units')}</div>{output('Takt time', takt, 'minutes per unit')}{output('Takt time', takt * 60, 'seconds per unit')}</Panel>
      <Panel className="space-y-4 p-5"><h2 className="font-semibold text-white">4. Break-even quantity</h2><p className="text-xs text-slate-400">Break-even units = fixed costs ÷ (selling price per unit − variable cost per unit).</p><div className="grid grid-cols-2 gap-3">{field('Fixed costs', fixedCost, setFixedCost, 'currency')}{field('Selling price per unit', sellingPrice, setSellingPrice, 'currency/unit')}{field('Variable cost per unit', variableCost, setVariableCost, 'currency/unit')}</div>{output('Break-even quantity', breakEven, 'units')}{Number.isFinite(breakEven) && output('Whole units to break even', Math.ceil(breakEven), 'units', 0)}{contribution <= 0 && <p className="text-xs text-amber-300">Selling price must exceed variable cost per unit.</p>}</Panel>
      <Panel className="space-y-4 p-5 lg:col-span-2"><h2 className="font-semibold text-white">5. Economic order quantity (EOQ)</h2><p className="text-xs text-slate-400">EOQ = √(2DS/H), where D is annual demand, S is ordering cost per order, and H is annual holding cost per unit.</p><div className="grid grid-cols-2 gap-3">{field('Annual demand (D)', annualDemand, setAnnualDemand, 'units/year')}{field('Ordering cost (S)', orderCost, setOrderCost, 'currency/order', '0.000001')}{field('Annual holding cost (H)', holdingCost, setHoldingCost, 'currency/unit/year', '0.000001')}</div>{output('Economic order quantity', eoq, 'units')}{output('Suggested whole-unit order', Math.ceil(eoq), 'units', 0)}</Panel>
    </div>
    <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs leading-5 text-amber-200">Educational planning tools only. Productivity and efficiency depend on clearly defined measurement periods and standards. EOQ assumes stable demand, fixed ordering cost and constant holding cost; it excludes quantity discounts, shortages and lead-time variability.</p>
  </section>
}


function SettingsWorkspace({ theme, setTheme, reduceMotion, setReduceMotion, onOpenProfile, onReset, accountEmail }) {
  const [resetLoading, setResetLoading] = useState(false)
  const [resetMessage, setResetMessage] = useState('')
  const [resetError, setResetError] = useState('')

  async function sendPasswordReset() {
    if (!accountEmail) {
      setResetError('Your account email could not be identified. Please sign in again.')
      return
    }
    setResetLoading(true)
    setResetMessage('')
    setResetError('')
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(accountEmail, {
        redirectTo: window.location.origin
      })
      if (error) throw error
      setResetMessage('Password reset instructions have been sent to your account email.')
    } catch (resetError) {
      setResetError(resetError.message || 'Unable to request a password reset. Please try again.')
    } finally {
      setResetLoading(false)
    }
  }

  return (
    <section>
      <PageHeading eyebrow="Workspace preferences" title="Settings" description="Customize how Engineering Hub looks and behaves on your device." />
      <div className="grid max-w-4xl gap-4">
        <Panel className="p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300"><Sun size={20} /></div>
            <div><h2 className="font-semibold text-white">Appearance</h2><p className="text-sm text-slate-400">Choose the theme for your workspace.</p></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => setTheme('dark')} aria-pressed={theme === 'dark'} className={`rounded-xl border p-4 text-left transition ${theme === 'dark' ? 'border-cyan-400 bg-cyan-400/10' : 'border-white/10 hover:border-white/20'}`}>
              <Moon size={20} className="mb-3 text-cyan-300" /><span className="block font-medium text-white">Dark</span><span className="mt-1 block text-xs text-slate-400">Low-light workspace</span>
            </button>
            <button type="button" onClick={() => setTheme('light')} aria-pressed={theme === 'light'} className={`rounded-xl border p-4 text-left transition ${theme === 'light' ? 'border-cyan-400 bg-cyan-400/10' : 'border-white/10 hover:border-white/20'}`}>
              <Sun size={20} className="mb-3 text-cyan-300" /><span className="block font-medium text-white">Light</span><span className="mt-1 block text-xs text-slate-400">Bright workspace</span>
            </button>
          </div>
        </Panel>
        <Panel className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div><h2 className="font-semibold text-white">Reduce motion</h2><p className="mt-1 text-sm text-slate-400">Minimize interface transitions and animations.</p></div>
            <button type="button" role="switch" aria-checked={reduceMotion} onClick={() => setReduceMotion(value => !value)} className={`relative h-7 w-12 shrink-0 rounded-full transition ${reduceMotion ? 'bg-cyan-400' : 'bg-slate-700'}`}>
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${reduceMotion ? 'left-6' : 'left-1'}`} />
            </button>
          </div>
        </Panel>
        <Panel className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><h2 className="font-semibold text-white">Account</h2><p className="mt-1 text-sm text-slate-400">Update your name and engineering discipline.</p></div>
            <button type="button" onClick={onOpenProfile} className="rounded-xl border border-cyan-400/30 px-4 py-2.5 text-sm font-medium text-cyan-300 hover:bg-cyan-400/10">Open profile</button>
          </div>
        </Panel>
        <Panel className="p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300"><ShieldCheck size={20} /></div>
            <div><h2 className="font-semibold text-white">Account security</h2><p className="text-sm text-slate-400">Request a secure password reset link.</p></div>
          </div>
          <p className="mb-3 break-all text-sm text-slate-300">{accountEmail || 'Account email unavailable'}</p>
          {resetMessage && <p role="status" className="mb-3 rounded-xl border border-green-400/20 bg-green-400/5 p-3 text-sm text-green-300">{resetMessage}</p>}
          {resetError && <p role="alert" className="mb-3 rounded-xl border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-300">{resetError}</p>}
          <button type="button" disabled={resetLoading || !accountEmail} onClick={sendPasswordReset} className="min-h-11 w-full rounded-xl border border-cyan-400/30 px-4 py-2.5 text-sm font-medium text-cyan-300 hover:bg-cyan-400/10 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto">{resetLoading ? 'Sending reset link...' : 'Send password reset link'}</button>
        </Panel>
        <Panel className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><h2 className="font-semibold text-white">Reset preferences</h2><p className="mt-1 text-sm text-slate-400">Restore the default dark theme and standard motion.</p></div>
            <button type="button" onClick={onReset} className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:border-red-400/40 hover:text-red-300">Reset settings</button>
          </div>
        </Panel>
      </div>
    </section>
  )
}

function ContactWorkspace() {
  const contacts = [
    {
      name: 'Mariella Arao',
      facebookName: 'Mariella Arao',
      facebook: 'https://www.facebook.com/share/1AC95ptHmG/',
      email: 'araomariella08@gmail.com'
    },
    {
      name: 'Rudy Mier Kilme',
      facebookName: 'Rudy Mier Kilme',
      facebook: 'https://www.facebook.com/share/1aK2ihaR2j/',
      email: 'rudykilme@gmail.com'
    }
  ]

  return (
    <section>
      <PageHeading
        eyebrow="Help and support"
        title="Contact Us"
        description="Have a question, concern, suggestion, or issue while using Engineering Hub? Feel free to contact either of us. We’ll be glad to hear from you."
      />
      <div className="mb-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5 sm:p-6">
        <h2 className="font-semibold text-white">We’re here to help.</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          If you experience any inconvenience, notice something that needs fixing, or simply have feedback about the platform, please reach out through Facebook or email. Choose whichever contact is more convenient for you.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {contacts.map(contact => (
          <Panel key={contact.email} className="space-y-4 p-5 sm:p-6">
            <div>
              <h2 className="text-xl font-semibold text-white">{contact.name}</h2>
            </div>
            <a
              href={contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 p-4 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:bg-cyan-400/5"
            >
              <span className="flex min-w-0 items-center gap-3"><Link2 size={18} className="shrink-0 text-cyan-300" /><span className="truncate">{contact.facebookName}</span></span>
              <ExternalLink size={16} className="shrink-0 text-slate-500" />
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 p-4 text-sm text-slate-200 transition hover:border-cyan-400/40 hover:bg-cyan-400/5"
            >
              <span className="flex min-w-0 items-center gap-3"><Mail size={18} className="shrink-0 text-cyan-300" /><span className="truncate">{contact.email}</span></span>
              <ExternalLink size={16} className="shrink-0 text-slate-500" />
            </a>
          </Panel>
        ))}
      </div>
      <p className="mt-5 text-center text-xs leading-5 text-slate-500">Thank you for helping us improve Engineering Hub. Your feedback and concerns are always welcome.</p>
    </section>
  )
}


function CEBoardExamResourcesWorkspace() {
  const references = [
    ['Engineering Mechanics: Statics', 'R. C. Hibbeler · 15th edition · Single volume'],
    ['Engineering Mechanics: Dynamics', 'R. C. Hibbeler · 15th edition · Single volume'],
    ['Structural Analysis', 'R. C. Hibbeler · 10th edition · Single volume'],
    ['Principles of Geotechnical Engineering', 'Braja M. Das and Khaled Sobhan · 9th edition · Single volume'],
    ['Applied Hydrology', 'Ven Te Chow, David R. Maidment, and Larry W. Mays · Single volume'],
    ['Highway Engineering', 'Nicholas J. Garber and Lester A. Hoel · Single volume'],
    ['National Structural Code of the Philippines', 'Verify the applicable edition and volume/part in the official publication']
  ]
  const refreshers = ['Mathematics, analytical geometry, and probability','Engineering mechanics and strength of materials','Structural theory, reinforced concrete, and steel design','Geotechnical engineering and foundation design','Hydraulics, fluid mechanics, and hydrology','Transportation and highway engineering','Surveying and construction materials','Construction methods, estimating, and project management']
  const formulas = [
    ['Statics', 'ΣFx = 0 · ΣFy = 0 · ΣM = 0'],
    ['Kinematics', 'v = u + at · s = ut + ½at² · v² = u² + 2as'],
    ['Strength of Materials', 'σ = P/A · ε = δ/L · E = σ/ε'],
    ['Fluid Mechanics', 'P = F/A · Q = AV · ρ = m/V'],
    ['Hydraulics', 'Q = VA · H = z + p/γ + V²/2g'],
    ['Surveying', 'D = √(ΔE² + ΔN²) · Slope = Δy/Δx'],
    ['Hydrology', 'Q = CIA (Rational Method; use consistent units)']
  ]
  return (
    <section className="space-y-5">
      <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Civil Engineering · Board Exam Library</p><h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">CE Board Exam Resources</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">A dedicated reference space for Civil Engineering board exam preparation. No curriculum years, semesters, or lesson-progress tracking.</p></div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel className="p-5"><h2 className="font-semibold text-white">01 · CE Reference Books</h2><p className="mt-1 text-xs leading-5 text-slate-400">Edition and volume details are shown where identified. Open each title to check the available publication.</p><div className="mt-4 space-y-3">{references.map(([title, details]) => <div key={title}><a className="inline-flex items-center gap-1 text-sm font-medium text-cyan-200 underline underline-offset-4" href={'https://books.google.com/books?q=' + encodeURIComponent(title)} target="_blank" rel="noopener noreferrer">{title}<ExternalLink size={12}/></a><p className="text-xs text-slate-400">{details}</p></div>)}</div></Panel>
        <Panel className="p-5"><h2 className="font-semibold text-white">02 · CE Refresher Coverage</h2><p className="mt-1 text-xs leading-5 text-slate-400">Core areas to organize your refresher books and review materials.</p><ul className="mt-4 space-y-2">{refreshers.map(item => <li key={item}><a className="text-sm text-cyan-200 underline decoration-cyan-300/30 underline-offset-4" href={'https://www.google.com/search?q=' + encodeURIComponent('civil engineering board exam refresher ' + item)} target="_blank" rel="noopener noreferrer">{item}<ExternalLink size={11} className="ml-1 inline"/></a></li>)}</ul></Panel>
        <Panel className="p-5 xl:col-span-2">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div><h2 className="font-semibold text-white">03 · Board Exam Problem Solving</h2><p className="mt-1 max-w-3xl text-xs leading-5 text-slate-400">Curated CELE practice problems, answer keys, worked explanations, and official examination references. Open the original publisher for the complete material.</p></div>
            <span className="w-fit rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">Source-linked resources</span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3"><p className="text-[10px] uppercase tracking-wider text-slate-500">Structural analysis & design</p><p className="mt-1 text-xl font-bold text-white">35%</p><p className="text-[11px] text-slate-400">Mechanics, strength, theory, RC, prestressed and steel design</p></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3"><p className="text-[10px] uppercase tracking-wider text-slate-500">Applied math & practice areas</p><p className="mt-1 text-xl font-bold text-white">35%</p><p className="text-[11px] text-slate-400">Math, surveying, transportation, highway and construction</p></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3"><p className="text-[10px] uppercase tracking-wider text-slate-500">Hydraulics & geotechnical</p><p className="mt-1 text-xl font-bold text-white">30%</p><p className="text-[11px] text-slate-400">Fluid mechanics, hydraulics and soil mechanics</p></div>
          </div>
          <div className="mt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-semibold text-white">Practice problems by CELE subject</h3><span className="text-[10px] text-slate-500">Free-to-open pages · publisher terms may apply</span></div>
            {[
              {group:'01 · Principles of Structural Analysis and Design',items:[
                ['Engineering Mechanics','https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/engineering-mechanics/','Practice questions with answer explanations'],
                ['Strength of Materials','https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/strength-of-materials/','Practice questions with answer explanations'],
                ['Structural Theory & Analysis','https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/structural-theory-and-analysis/','Practice questions with answer explanations'],
                ['Reinforced & Prestressed Concrete','https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/reinforced-and-prestressed-concrete/','Practice questions with answer explanations'],
                ['Steel & Timber Design','https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/steel-and-timber-design/','Practice questions with answer explanations']
              ]},
              {group:'02 · Applied Mathematics, Surveying, Transportation & Construction',items:[
                ['Engineering Mathematics','https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/engineering-mathematics/','Practice questions with answer explanations'],
                ['Surveying (Geomatics)','https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/surveying-geomatics/','Practice questions with answer explanations'],
                ['Transportation & Highway Engineering','https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/transportation-and-highway-engineering/','Practice questions with answer explanations'],
                ['Construction Management & Methods','https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/construction-management-and-methods/','Practice questions with answer explanations']
              ]},
              {group:'03 · Hydraulics & Principles of Geotechnical Engineering',items:[
                ['Hydraulics & Fluid Mechanics','https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/hydraulics-and-fluid-mechanics/','Practice questions with answer explanations'],
                ['Geotechnical Engineering','https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/geotechnical-engineering/','Practice questions with answer explanations']
              ]}
            ].map(group => <div key={group.group} className="mb-4 rounded-xl border border-white/10 p-3">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-cyan-200">{group.group}</h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {group.items.map(([title,url,description]) => <a key={title} href={url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 rounded-lg bg-white/[0.03] px-3 py-3 transition hover:bg-cyan-400/[0.07]">
                  <span><span className="block text-sm font-medium text-slate-200 group-hover:text-cyan-200">{title}</span><span className="mt-1 block text-[11px] text-slate-500">{description}</span></span><ExternalLink size={14} className="shrink-0 text-cyan-300"/>
                </a>)}
              </div>
            </div>)}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <a href="https://blog.aralbuddy.com/articles/civil-engineering-board-exam-reviewer/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] p-4 hover:bg-cyan-400/[0.08]">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">Free solved-problem article</span><span className="mt-2 flex items-center justify-between gap-2 text-sm font-semibold text-white">15 CELE-style solved problems <ExternalLink size={14}/></span><p className="mt-1 text-xs leading-5 text-slate-400">AralBuddy · structural, applied math/surveying, hydraulics and geotechnical examples with worked calculations. These are board-style practice problems, not verified copies of past PRC exam questions.</p>
            </a>
            <a href="https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.04] p-4 hover:bg-cyan-400/[0.08]">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">Question bank</span><span className="mt-2 flex items-center justify-between gap-2 text-sm font-semibold text-white">Full CELE reviewer index <ExternalLink size={14}/></span><p className="mt-1 text-xs leading-5 text-slate-400">Super Tutor · 11 CELE subject areas, practice questions, answer keys and written explanations. The site lists a 3,671-question bank; access and trial terms are set by the publisher.</p>
            </a>
          </div>
          <div className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/[0.04] p-4">
            <p className="text-xs font-semibold text-amber-200">Important source label</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">The linked practice banks and solved articles are independent review resources, not official PRC past-exam releases. No third-party question is labelled as an actual past-board question unless its original exam source can be verified. Use the official PRC syllabus and exam program below to check coverage.</p>
          </div>
        </Panel>
        <Panel className="p-5"><h2 className="font-semibold text-white">04 · Basic & Complete Formula Library</h2><p className="mt-1 text-xs leading-5 text-slate-400">Starter formulas grouped by subject. This is a quick reference, not a substitute for code-specific design checks.</p><div className="mt-4 space-y-3">{formulas.map(([subject, formula]) => <div key={subject} className="border-b border-white/10 pb-3 last:border-0"><p className="text-sm font-medium text-white">{subject}</p><p className="mt-1 text-sm text-cyan-200">{formula}</p></div>)}</div></Panel>
      </div>
      <Panel className="p-5"><h2 className="font-semibold text-white">Official CELE references</h2><div className="mt-3 flex flex-col gap-2 text-sm"><a className="text-cyan-200 underline underline-offset-4" href="https://prc.gov.ph/sites/default/files/2022-01%20published%20TOS%20Civil%20Engineering.pdf" target="_blank" rel="noopener noreferrer">PRC Revised Table of Specifications for Civil Engineering <ExternalLink size={12} className="inline"/></a><a className="text-cyan-200 underline underline-offset-4" href="https://prc.gov.ph/Pages/PRBv4/CivilEngineering.htm" target="_blank" rel="noopener noreferrer">PRC Professional Regulatory Board of Civil Engineering <ExternalLink size={12} className="inline"/></a><a className="text-cyan-200 underline underline-offset-4" href="https://prc.gov.ph/article/adjustments-order-subjects-be-administered-starting-march-2026-cele" target="_blank" rel="noopener noreferrer">PRC CELE subject order effective March 2026 <ExternalLink size={12} className="inline"/></a></div></Panel>
    </section>
  )
}


const boardResourceProfiles = {
  'Mechanical Engineering': { exam: 'Mechanical Engineer Licensure Examination', regulated: true, coverage: ['Engineering mathematics and applied sciences','Engineering mechanics and strength of materials','Thermodynamics and heat power','Fluid mechanics and hydraulics','Machine design and machine elements','Manufacturing, industrial plant and engineering management'], books: ['Engineering Mechanics: Statics and Dynamics — R. C. Hibbeler','Thermodynamics: An Engineering Approach — Yunus A. Çengel and Michael A. Boles','Fluid Mechanics — Frank M. White','Shigley’s Mechanical Engineering Design — Budynas and Nisbett'], formulas: ['ΣF = 0 · ΣM = 0','PV = mRT','Q = mcΔT','P = Tω','σ = P/A'] },
  'Electrical Engineering': { exam: 'Registered Electrical Engineer Licensure Examination', regulated: true, coverage: ['Mathematics and engineering sciences','Electrical circuits and network analysis','Electromagnetics and electrical machinery','Power generation, transmission and distribution','Electrical installations, codes and safety','Engineering economics and professional practice'], books: ['Engineering Circuit Analysis — Hayt, Kemmerly and Durbin','Electric Machinery Fundamentals — Stephen J. Chapman','Power System Analysis — John J. Grainger and William D. Stevenson','Electrical Engineering: Principles and Applications — Allan R. Hambley'], formulas: ['V = IR','P = VI = I²R = V²/R','XL = 2πfL','XC = 1/(2πfC)','P₃φ = √3 VL IL cosφ'] },
  'Electronics Engineering': { exam: 'Electronics Engineers Licensure Examination', regulated: true, coverage: ['Mathematics and applied sciences','Electronic circuits and devices','Digital and analog communications','Signals, systems and control','Computer fundamentals and programming','Electronics systems and professional practice'], books: ['Microelectronic Circuits — Sedra and Smith','Electronic Devices and Circuit Theory — Boylestad and Nashelsky','Digital Design — M. Morris Mano and Michael D. Ciletti','Communication Systems — Simon Haykin'], formulas: ['V = IR','Av = Vout/Vin','τ = RC','f = 1/T','P = V²/R'] },
  'Chemical Engineering': { exam: 'Chemical Engineer Licensure Examination', regulated: true, coverage: ['Mathematics and engineering sciences','Chemical engineering calculations and material balances','Thermodynamics and energy balances','Transport phenomena: fluid flow, heat and mass transfer','Chemical reaction engineering','Process control, plant design and safety'], books: ['Elementary Principles of Chemical Processes — Felder, Rousseau and Bullard','Transport Processes and Separation Process Principles — Geankoplis','Chemical Engineering Thermodynamics — Smith, Van Ness and Abbott','Chemical Reaction Engineering — Octave Levenspiel'], formulas: ['Input + Generation − Output − Consumption = Accumulation','PV = nRT','Q = mCpΔT','q = −kA(dT/dx)','rA = kCAⁿ'] },
  'Geodetic Engineering': { exam: 'Geodetic Engineer Licensure Examination', regulated: true, coverage: ['Geodesy and reference systems','Plane and higher surveying','Adjustment computations and least squares','Photogrammetry and remote sensing','Cartography, GIS and mapping','Land laws, cadastral surveying and professional practice'], books: ['Elementary Surveying: An Introduction to Geomatics — Ghilani and Wolf','Adjustment Computations: Spatial Data Analysis — Charles D. Ghilani','Geodesy — Wolfgang Torge and Jürgen Müller','Remote Sensing and Image Interpretation — Lillesand, Kiefer and Chipman'], formulas: ['D = √(ΔE² + ΔN²)','Azimuth = atan2(ΔE, ΔN)','HI = RL + BS','RL = HI − FS','σ₀² = vᵀPv/(n−u)'] },
  'Agricultural and Biosystems Engineering': { exam: 'Agricultural and Biosystems Engineer Licensure Examination', regulated: true, coverage: ['Engineering mathematics and sciences','Land and water resources engineering','Irrigation, drainage and hydrology','Agricultural machinery and power','Structures, environment and postharvest systems','Biosystems process engineering and professional practice'], books: ['Design of Agricultural Machinery — R. S. Khurmi / relevant agricultural machinery texts','Irrigation Engineering and Hydraulic Structures — S. K. Garg','Principles of Agricultural Engineering — A. M. Michael and T. P. Ojha','Postharvest Technology of Horticultural Crops — A. A. Kader (ed.)'], formulas: ['Q = AV','Ppump = ρgQH/η','Application efficiency = water stored / water applied × 100%','Field capacity = area covered / time','η = useful output / input'] },
  'Aerospace Engineering': { exam: 'Related PRC pathway: Aeronautical Engineering Licensure Examination. Confirm degree eligibility with PRC.', regulated: true, coverage: ['Aerodynamics and fluid mechanics','Flight mechanics and aircraft performance','Aircraft structures and materials','Propulsion and gas turbines','Stability, control and avionics fundamentals','Aircraft systems, maintenance and safety'], books: ['Introduction to Flight — John D. Anderson Jr.','Fundamentals of Aerodynamics — John D. Anderson Jr.','Aircraft Structures for Engineering Students — T. H. G. Megson','Aircraft Propulsion — Saeed Farokhi'], formulas: ['L = ½ρV²SCL','D = ½ρV²SCD','T/W = thrust / weight','ṁ = ρAV','q∞ = ½ρV²'] },
  'Marine Engineering': { exam: 'Related PRC pathway: Naval Architects Licensure Examination. Marine engineering shipboard credentials may follow separate maritime rules.', regulated: true, coverage: ['Ship construction and naval architecture fundamentals','Marine diesel engines and propulsion','Marine boilers and steam systems','Marine electrical and automation systems','Fluid systems, pumps and auxiliary machinery','Marine safety, stability and environmental compliance'], books: ['Introduction to Naval Architecture — E. C. Tupper','Marine Engineering — Roy L. Harrington (ed.)','Pounder’s Marine Diesel Engines and Gas Turbines — Doug Woodyard','Ship Stability for Masters and Mates — D. R. Derrett and S. Barrass'], formulas: ['P = 2πNT/60','ηth = Wnet/Qin','Q = AV','GM = KM − KG','BP = 2πNT'] },
  'Metallurgical Engineering': { exam: 'Metallurgical Engineer Licensure Examination', regulated: true, coverage: ['Physical and extractive metallurgy','Mineral processing and concentration','Pyrometallurgy, hydrometallurgy and electrometallurgy','Phase diagrams and heat treatment','Mechanical properties, testing and failure','Corrosion, materials selection and professional practice'], books: ['Introduction to Physical Metallurgy — Sidney H. Avner','Physical Metallurgy Principles — Robert E. Reed-Hill and Reza Abbaschian','Principles of Extractive Metallurgy — Fathi Habashi','Wills’ Mineral Processing Technology — Barry A. Wills and James Finch'], formulas: ['Recovery = metal in concentrate / metal in feed × 100%','C = m/V','σ = F/A','ε = ΔL/L₀','Fick: J = −D(dC/dx)'] },
  'Mining Engineering': { exam: 'Mining Engineer Licensure Examination', regulated: true, coverage: ['Mine surveying and geology','Mine development, excavation and methods','Rock mechanics and ground control','Mine ventilation and environmental control','Mineral economics and processing fundamentals','Mine safety, law and professional practice'], books: ['SME Mining Engineering Handbook — Peter Darling (ed.)','Introductory Mining Engineering — Hartman and Mutmansky','Rock Mechanics for Underground Mining — Brady and Brown','Mine Ventilation and Air Conditioning — Howard L. Hartman et al.'], formulas: ['Q = AV','Air quantity continuity: Q₁ = Q₂ (steady incompressible flow)','σ = F/A','G = (mass of valuable mineral)/(mass of ore)','V = (A₁ + A₂)L/2'] },
  'Civil Engineering': { exam: 'Civil Engineer Licensure Examination', regulated: true, coverage: ['Principles of structural analysis and design','Applied mathematics, surveying, transportation and construction','Hydraulics and principles of geotechnical engineering'], books: ['Engineering Mechanics: Statics — R. C. Hibbeler, 15th ed.','Structural Analysis — R. C. Hibbeler, 10th ed.','Principles of Geotechnical Engineering — Das and Sobhan, 9th ed.','Highway Engineering — Garber and Hoel'], formulas: ['ΣFx = 0 · ΣFy = 0 · ΣM = 0','σ = P/A · ε = δ/L','Q = AV · p = γh','q = kiA','V = [(A₁ + A₂)/2]L'] },
  'Computer Engineering': { exam: 'No separate Computer Engineering PRC board title is listed. Review relevant Electronics Engineering eligibility and industry certifications.', regulated: false, coverage: ['Digital logic and computer organization','Microprocessors, microcontrollers and embedded systems','Computer networks and cybersecurity fundamentals','Programming, algorithms and data structures','Operating systems and computer architecture','Electronics, instrumentation and systems integration'], books: ['Computer Organization and Design — Patterson and Hennessy','Digital Design — M. Morris Mano and Michael D. Ciletti','Computer Networking: A Top-Down Approach — Kurose and Ross','The Art of Electronics — Horowitz and Hill'], formulas: ['CPU time = Instruction count × CPI × clock cycle time','Throughput = completed work / time','Data rate = data / time','V = IR','Amdahl speedup = 1/[(1−P)+P/S]'] },
  'Industrial Engineering': { exam: 'No separate Industrial Engineering PRC board title is listed. Focus on professional competency and industry certifications.', regulated: false, coverage: ['Operations research and optimization','Engineering economy and decision analysis','Work measurement and methods engineering','Quality control and reliability','Production planning and inventory systems','Ergonomics, safety and supply chain management'], books: ['Introduction to Operations Research — Hillier and Lieberman','Factory Physics — Hopp and Spearman','Introduction to Work Study — ILO','Operations Management — Heizer, Render and Munson'], formulas: ['Productivity = output/input','EOQ = √(2DS/H)',' takt time = available production time/customer demand','Cp = (USL−LSL)/(6σ)','Break-even Q = fixed cost/(price−variable cost)'] },
  'Biomedical Engineering': { exam: 'No separate Biomedical Engineering PRC board title is listed. Check role-specific health-technology, clinical engineering and vendor credentials.', regulated: false, coverage: ['Human physiology for engineers','Biomechanics and biomaterials','Biomedical instrumentation and sensors','Medical imaging and signal processing','Medical device design and risk management','Clinical engineering, quality systems and regulation'], books: ['Introduction to Biomedical Engineering — Enderle and Bronzino','Medical Instrumentation: Application and Design — John G. Webster','Biomechanics: Mechanical Properties of Living Tissues — Y. C. Fung','Biomaterials Science — Ratner et al.'], formulas: ['σ = F/A','ε = ΔL/L₀','fₛ ≥ 2fmax (Nyquist sampling)','SNR = signal power/noise power','R = V/I'] },
  'Environmental Engineering': { exam: 'No separate Environmental Engineering PRC board title is listed. Related regulated pathways depend on the role; verify current PRC rules.', regulated: false, coverage: ['Water and wastewater treatment','Environmental chemistry and microbiology','Air pollution and emission control','Solid and hazardous waste management','Environmental impact assessment','Water quality, mass balance and environmental regulations'], books: ['Environmental Engineering: Fundamentals, Sustainability, Design — Mihelcic and Zimmerman','Wastewater Engineering — Metcalf & Eddy / AECOM','Introduction to Environmental Engineering — Davis and Masten','Air Pollution Control Engineering — Noel de Nevers'], formulas: ['Mass balance: input−output+generation−consumption=accumulation','DO deficit = DO saturation − DO measured','Removal = (Cin−Cout)/Cin × 100%','Q = VA','C₁V₁ = C₂V₂'] },
  'Geological Engineering': { exam: 'No separate Geological Engineering PRC board title is listed. Geology has a separate PRC licensure pathway; confirm eligibility with PRC.', regulated: false, coverage: ['Engineering geology and site characterization','Mineralogy, petrology and structural geology','Rock mechanics and discontinuities','Slope stability and landslide assessment','Hydrogeology and groundwater','Geohazards, mapping and risk assessment'], books: ['Engineering Geology — F. G. Bell','Engineering Geology: An Environmental Approach — F. G. Bell','Rock Mechanics for Underground Mining — Brady and Brown','Principles of Geotechnical Engineering — Das and Sobhan'], formulas: ['σ = F/A','FS = resisting forces/driving forces','i = Δh/L','Q = kiA','ρ = m/V'] },
  'Sanitary Engineering': { exam: 'Sanitary Engineer Licensure Examination', regulated: true, coverage: ['Water supply engineering and treatment','Wastewater collection and treatment','Hydrology and hydraulics','Public health engineering and microbiology','Solid waste and pollution control','Environmental laws, design and professional practice'], books: ['Water and Wastewater Engineering — Mackenzie L. Davis','Wastewater Engineering — Metcalf & Eddy / AECOM','Water Quality and Treatment — AWWA','Environmental Engineering — Howard S. Peavy, Donald R. Rowe and George Tchobanoglous'], formulas: ['Q = VA','Detention time = tank volume/flow rate','HRT = V/Q','Removal = (Cin−Cout)/Cin × 100%','C₁V₁ = C₂V₂'] },
  'Petroleum Engineering': { exam: 'No separate Petroleum Engineering PRC board title is listed. Industry credentials and employer requirements vary by role.', regulated: false, coverage: ['Petroleum geology and reservoir properties','Fluid properties and phase behavior','Drilling and well design fundamentals','Reservoir engineering and material balance','Production engineering and artificial lift','Well integrity, safety and environmental management'], books: ['Fundamentals of Reservoir Engineering — L. P. Dake','Applied Petroleum Reservoir Engineering — Craft, Hawkins and Terry','Petroleum Production Systems — Michael J. Economides et al.','Drilling Engineering — Bourgoyne et al.'], formulas: ['OOIP = (7758Ahφ(1−Sw))/Boi (field units)','q = PI(Pr−Pwf)','ρ = m/V','Darcy flow: q = −(kA/μ)(dp/dx)','Recovery factor = produced volume/original in-place volume'] },
  'Materials Engineering': { exam: 'No separate Materials Engineering PRC board title is listed. Review materials testing, quality and role-specific certifications.', regulated: false, coverage: ['Atomic structure, bonding and crystal defects','Phase diagrams and transformations','Mechanical behavior and failure analysis','Metals, polymers, ceramics and composites','Corrosion, degradation and protection','Materials characterization, testing and selection'], books: ['Materials Science and Engineering — Callister and Rethwisch','The Science and Engineering of Materials — Donald R. Askeland','Materials Selection in Mechanical Design — Michael F. Ashby','Corrosion Engineering — Mars G. Fontana'], formulas: ['σ = F/A','ε = ΔL/L₀','E = σ/ε','α = ΔL/(L₀ΔT)','ρ = m/V'] },
  'Nuclear Engineering': { exam: 'No separate Nuclear Engineering PRC board title is listed. Radiation-related work may require facility- and regulator-specific authorization.', regulated: false, coverage: ['Atomic and nuclear physics','Radioactive decay and radiation interactions','Reactor theory and neutron balance','Heat transfer and thermal hydraulics','Radiation protection and dosimetry','Nuclear safety, safeguards and waste management'], books: ['Introduction to Nuclear Engineering — John R. Lamarsh and Anthony J. Baratta','Nuclear Reactor Analysis — James J. Duderstadt and Louis J. Hamilton','Nuclear Systems — Neil E. Todreas and Mujid S. Kazimi','Radiation Protection and Dosimetry — Michael G. Stabin'], formulas: ['N = N₀e^(−λt)','t½ = ln(2)/λ','A = λN','E = mc²','P = ṁCpΔT'] }
}

function EngineeringBoardResourcesWorkspace({ onOpenCivil }) {
  const [selectedField, setSelectedField] = useState('')
  const [search, setSearch] = useState('')
  const names = fields.map(field => field.name)
  const visibleNames = names.filter(name => name.toLowerCase().includes(search.toLowerCase()))
  const profile = boardResourceProfiles[selectedField]
  if (selectedField === 'Civil Engineering') return <CEBoardExamResourcesWorkspace />
  return (
    <section className="space-y-5">
      <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Learning · Professional preparation</p><h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{selectedField ? selectedField + ' Review Resources' : 'Engineering Board Exam Resources'}</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">{selectedField ? 'A dedicated review area for this discipline, with its own coverage, references and formula sheet.' : 'Choose a discipline to open its separate review library. PRC licensure status is identified clearly; fields without a separate PRC engineering board title are provided with professional competency review instead.'}</p></div>
      {!selectedField ? <>
        <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search engineering fields..." className="field-input max-w-xl" />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{visibleNames.map(name => { const item = boardResourceProfiles[name]; return <button key={name} onClick={() => setSelectedField(name)} className="rounded-xl border border-white/10 bg-[#101827] p-4 text-left transition hover:border-cyan-400/40"><div className="flex items-start justify-between gap-2"><h2 className="font-semibold text-white">{name}</h2><span className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-semibold uppercase tracking-wide ${item.regulated ? 'bg-emerald-400/10 text-emerald-300' : 'bg-amber-400/10 text-amber-200'}`}>{item.regulated ? 'PRC pathway' : 'Career review'}</span></div><p className="mt-2 text-xs leading-5 text-slate-400">{item.exam}</p><p className="mt-3 text-xs font-medium text-cyan-300">Open review resources →</p></button> })}</div>
      </> : <><button onClick={() => setSelectedField('')} className="text-sm text-cyan-300 hover:text-cyan-200">← All engineering fields</button>
        <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/[0.04] p-4"><p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">Exam / credential pathway</p><p className="mt-2 text-sm font-medium text-white">{profile.exam}</p><p className="mt-2 text-xs leading-5 text-slate-400">{profile.regulated ? 'This discipline has a related PRC-regulated engineering pathway. Always verify current eligibility, exam program, requirements and schedule directly with PRC.' : 'This discipline is not listed as a separate engineering Professional Regulatory Board title on the PRC directory. This page is a subject-competency review guide, not a claim that a separate PRC board examination exists.'}</p><div className="mt-3 flex flex-wrap gap-3 text-xs"><a className="text-cyan-200 underline underline-offset-4" href="https://www.prc.gov.ph/professional-regulatory-boards" target="_blank" rel="noopener noreferrer">PRC Professional Regulatory Boards <ExternalLink size={11} className="inline"/></a><a className="text-cyan-200 underline underline-offset-4" href="https://www.prc.gov.ph/downloads" target="_blank" rel="noopener noreferrer">PRC Board Programs and downloads <ExternalLink size={11} className="inline"/></a><a className="text-cyan-200 underline underline-offset-4" href="https://www.prc.gov.ph/2026-schedule-examination" target="_blank" rel="noopener noreferrer">PRC examination schedule <ExternalLink size={11} className="inline"/></a></div></div>
        <div className="grid gap-4 xl:grid-cols-2">
          <Panel className="p-5"><h2 className="font-semibold text-white">01 · Review coverage</h2><p className="mt-1 text-xs text-slate-500">Discipline-specific areas to organize your review.</p><ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-300">{profile.coverage.map(item => <li key={item}>{item}</li>)}</ol></Panel>
          <Panel className="p-5"><h2 className="font-semibold text-white">02 · Recommended reference books</h2><p className="mt-1 text-xs text-slate-500">Use the edition required by your school, regulator or review provider.</p><div className="mt-4 space-y-3">{profile.books.map(book => <a key={book} className="block text-sm leading-6 text-cyan-200 underline decoration-cyan-300/30 underline-offset-4" href={'https://books.google.com/books?q='+encodeURIComponent(book)} target="_blank" rel="noopener noreferrer">{book}<ExternalLink size={11} className="ml-1 inline"/></a>)}</div></Panel>
          <Panel className="p-5"><h2 className="font-semibold text-white">03 · Formula and technical quick reference</h2><p className="mt-1 text-xs leading-5 text-slate-500">Starter equations for revision. Check assumptions, units and governing standards before applying them.</p><div className="mt-4 space-y-3">{profile.formulas.map((formula,index) => <div key={index} className="rounded-lg border border-white/10 bg-white/[0.025] p-3 font-mono text-sm text-cyan-200">{formula}</div>)}</div></Panel>
          <Panel className="p-5"><h2 className="font-semibold text-white">04 · Practice and problem-solving plan</h2><ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-300"><li>Build a topic checklist from the current official exam program or the competencies expected in your target role.</li><li>Attempt timed conceptual and numerical questions without viewing the solution first.</li><li>For calculations, write Given, Required, diagram, assumptions, governing equation, substitution, units and final interpretation.</li><li>Maintain an error log: concept gap, formula selection, unit conversion, algebra, calculator entry or time management.</li><li>Re-solve missed problems after a delay and verify technical answers against the cited textbook and current standards.</li></ol><p className="mt-4 text-xs leading-5 text-slate-500">Practice links and question banks should be added only when their source and relevance can be checked. This starter library does not label third-party material as actual past PRC examination questions.</p></Panel>
        </div>
        <EngineeringFieldPracticeBank fieldName={selectedField} />
      </>}
    </section>
  )
}

function formatSubjectTitle(subjectName) {
  return String(subjectName || '').replace(/^[A-Z][A-Z0-9]*(?:\s+[A-Z][A-Z0-9]*)*\s+\d+[A-Z]?\s+—\s+/, '')
}

function App({ accountEmail, onSignOut }) {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('engineeringHubTheme') === 'light' ? 'light' : 'dark' }
    catch { return 'dark' }
  })
  const [active, setActive] = useState('Dashboard')
  const [showAccountMenu, setShowAccountMenu] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(() => { try { return localStorage.getItem('engineeringHubReduceMotion') === 'true' } catch { return false } })
  const [selectedField, setSelectedField] = useState(fields[0].name)
  const [savedLessonToOpen, setSavedLessonToOpen] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [fieldSearch, setFieldSearch] = useState('')
  const [profile, setProfile] = useState({ full_name: '', email: '', discipline: '' })
  const [profileLoading, setProfileLoading] = useState(true)
  const [profileSaving, setProfileSaving] = useState(false)
  const [profileMessage, setProfileMessage] = useState('')
  const [profileError, setProfileError] = useState('')
  const [userId, setUserId] = useState(null)
  const [unreadNotifications, setUnreadNotifications] = useState(0)

  useEffect(() => {
    let mounted = true

    async function loadProfile() {
      setProfileLoading(true)
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      if (!mounted) return
      if (userError || !user) {
        setProfileError(userError?.message || 'Unable to identify your signed-in account.')
        setProfileLoading(false)
        return
      }

      setUserId(user.id)
      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, email, discipline')
        .eq('id', user.id)
        .maybeSingle()

      if (!mounted) return
      if (error) {
        setProfileError(error.message)
      } else {
        setProfile({
          full_name: data?.full_name || '',
          email: data?.email || user.email || '',
          discipline: data?.discipline || ''
        })
      }
      setProfileLoading(false)
    }

    loadProfile().catch(loadError => { if (mounted) { setProfileError(loadError.message || 'Unable to load your profile.'); setProfileLoading(false) } })
    return () => { mounted = false }
  }, [])

  async function saveProfile(event) {
    event.preventDefault()
    if (!userId) return
    setProfileSaving(true)
    setProfileMessage('')
    setProfileError('')
    try {
      const { error } = await supabase.from('profiles').upsert({
        id: userId,
        full_name: profile.full_name.trim(),
        email: profile.email.trim(),
        discipline: profile.discipline || null
      }, { onConflict: 'id' })
      if (error) throw error
      setProfileMessage('Your profile has been saved successfully.')
    } catch (saveError) {
      setProfileError(saveError.message || 'Unable to save your profile. Check your connection and try again.')
    } finally {
      setProfileSaving(false)
    }
  }

  useEffect(() => {
    let active = true
    async function loadUnreadCount() {
      try {
        const { data: { user }, error: authError } = await supabase.auth.getUser()
        if (authError || !user) return
        const { count, error } = await supabase
          .from('engineering_notifications')
          .select('id', { count: 'exact', head: true })
          .eq('user_id', user.id)
          .is('read_at', null)
        if (active && !error) setUnreadNotifications(count || 0)
      } catch (loadError) {
        console.error('Unable to refresh notification count:', loadError)
      }
    }
    loadUnreadCount()
    const refresh = () => loadUnreadCount()
    window.addEventListener('engineering-notifications-updated', refresh)
    return () => { active = false; window.removeEventListener('engineering-notifications-updated', refresh) }
  }, [])

  useEffect(() => { try { localStorage.setItem('engineeringHubReduceMotion', String(reduceMotion)) } catch {} }, [reduceMotion])
  useEffect(() => { try { localStorage.setItem('engineeringHubTheme', theme) } catch {} }, [theme])

  const currentField = fields.find(field => field.name === selectedField) || fields[0]
  const filteredFields = useMemo(
    () => fields.filter(field => field.name.toLowerCase().includes(fieldSearch.toLowerCase())),
    [fieldSearch]
  )

  function navigate(page) {
    setActive(page)
    setMobileMenuOpen(false)
    setSearch('')
  }

  function openField(name) {
    setSelectedField(name)
    navigate('Field Workspace')
  }

  const pageTitle = active === 'Field Workspace' ? selectedField : active

  const searchResults = search.trim()
    ? [
        ...fields
          .filter(field => field.name.toLowerCase().includes(search.toLowerCase()))
          .map(field => ({ name: field.name, type: 'Engineering field', action: () => openField(field.name) })),
        ...modules
          .filter(module => module.name.toLowerCase().includes(search.toLowerCase()))
          .map(module => ({ name: module.name, type: 'Platform module', action: () => navigate(module.name) }))
      ]
    : []

  return (
<div data-theme={theme} className={`app-shell min-h-screen w-full overflow-x-hidden text-slate-200 md:flex md:h-screen md:min-h-0 md:overflow-hidden ${theme === "light" ? "theme-light" : "theme-dark"} ${reduceMotion ? "reduce-motion" : ""}`}>      <style>{`
        .reduce-motion *, .reduce-motion *::before, .reduce-motion *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: 0.01ms !important; }\n        .field-input {
          width: 100%;
          border: 1px solid rgba(255,255,255,.1);
          border-radius: .75rem;
          background: #080d18;
          padding: .8rem .9rem;
          color: white;
          outline: none;
        }
        .field-input:focus { border-color: #22d3ee; }
        .field-input option { background: #101827; color: white; }
      `}</style>

      {mobileMenuOpen && (
        <button aria-label="Close menu overlay" onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 z-30 bg-black/60 md:hidden" />
      )}

<aside className={`${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-40 flex h-[100dvh] w-72 flex-col overflow-hidden border-r border-white/10 bg-[#0b1220] p-4 transition-[width,transform] duration-200 md:sticky md:top-0 md:z-30 md:h-screen md:translate-x-0 ${sidebarOpen ? 'md:w-64' : 'md:w-20'}`}>        <div className="mb-8 flex items-center justify-between gap-2 px-2 py-4">
          <div className="flex min-w-0 items-center gap-3">
<div className="rounded-xl bg-cyan-400/15 p-2 text-cyan-300">
  <HardHat size={26} />
</div>            {(sidebarOpen || mobileMenuOpen) && (
              <div className="min-w-0">
                <h1 className="font-bold tracking-widest text-white">ENGINEERING HUB</h1>
                <p className="text-[10px] tracking-widest text-cyan-400">ALL ENGINEERING FIELDS</p>
              </div>
            )}
          </div>
          <button onClick={() => setMobileMenuOpen(false)} className="text-slate-500 md:hidden"><X size={19} /></button>
        </div>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(148,163,184,.35)_transparent]">
          {['Workspace', 'Tools', 'Learning'].map(group => (
            <section key={group} className="space-y-1">
              {(sidebarOpen || mobileMenuOpen) && <p className="sticky top-0 z-10 mb-2 bg-[#0b1220] px-3 py-2 text-[10px] font-semibold uppercase tracking-[.18em] text-slate-500">{group}</p>}
              <nav aria-label={group} className="space-y-1">
                {navigation.filter(item => item.group === group).map(item => {
                  const Icon = item.icon
                  return (
                    <button
                      type="button"
                      key={item.name}
                      onClick={() => navigate(item.name)}
                      onContextMenu={event => event.preventDefault()}
                      title={item.name}
                      aria-label={item.name}
                      aria-current={active === item.name ? 'page' : undefined}
                      style={{ touchAction: 'manipulation', WebkitUserSelect: 'none', userSelect: 'none' }}
                      className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${active === item.name ? 'border border-cyan-400/20 bg-cyan-400/10 text-cyan-300' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
                      <Icon size={19} className="shrink-0" />
                      <span className={sidebarOpen || mobileMenuOpen ? 'min-w-0 flex-1 truncate' : 'hidden'}>{item.name}</span>
                    </button>
                  )
                })}
              </nav>
            </section>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate('Settings')}
          title="Settings"
          aria-label="Open settings"
          className={`mt-3 w-full shrink-0 rounded-xl border border-white/10 p-3 text-left transition hover:border-cyan-400/30 hover:bg-cyan-400/5 ${active === 'Settings' ? 'border-cyan-400/30 bg-cyan-400/5' : ''}`}
        >
          <Settings size={22} className={active === 'Settings' ? 'text-cyan-300' : 'text-slate-400'} />
          {(sidebarOpen || mobileMenuOpen) && <p className="mt-2 text-xs text-slate-500">Engineering workspace</p>}
        </button>
      </aside>

      <main className="min-w-0 flex-1 md:h-screen md:min-h-0 md:overflow-y-auto md:overscroll-y-contain">
        <header className="sticky top-0 z-20 flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#080d18]/95 px-4 py-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => {
              if (window.innerWidth < 768) setMobileMenuOpen(true)
              else setSidebarOpen(!sidebarOpen)
            }} className="text-slate-400 hover:text-cyan-300"><Menu /></button>
            <div>
              <p className="text-xs text-slate-500">Engineering Hub / {pageTitle}</p>
              <h2 className="font-semibold text-white">{pageTitle}</h2>
            </div>
          </div>

          <div className="relative flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <Search size={16} className="text-slate-500" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search platform..." className="w-32 bg-transparent text-sm text-white outline-none placeholder:text-slate-500 sm:w-48" />
              {search && <button onClick={() => setSearch('')} className="text-slate-500"><X size={14} /></button>}
            </div>

            {search.trim() && (
              <div className="absolute right-12 top-12 z-30 w-72 overflow-hidden rounded-xl border border-white/10 bg-[#101827] shadow-2xl">
                {searchResults.length ? searchResults.map(result => (
                  <button key={result.name} onClick={result.action} className="block w-full border-b border-white/5 px-4 py-3 text-left hover:bg-white/5">
                    <p className="text-sm text-white">{result.name}</p>
                    <p className="text-xs text-slate-500">{result.type}</p>
                  </button>
                )) : <p className="p-4 text-sm text-slate-400">No matching pages found.</p>}
              </div>
            )}

            <button aria-label="Notifications" onClick={() => navigate('Notifications')} className="relative rounded-xl border border-white/10 p-2 text-slate-400 hover:text-cyan-300"><Bell size={18} />{unreadNotifications > 0 && <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-cyan-400 px-1 text-[9px] font-bold text-slate-950">{unreadNotifications > 9 ? '9+' : unreadNotifications}</span>}</button>
            <button type="button" onClick={() => setTheme(current => { const next = current === "dark" ? "light" : "dark"; try { localStorage.setItem("engineeringHubTheme", next) } catch {} return next })} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Light mode" : "Dark mode"} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition hover:text-cyan-300">{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
            <div className="relative">
              <button type="button" onClick={() => setShowAccountMenu(open => !open)} aria-label="Account menu" title="Account menu" className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-[#101827] font-semibold text-cyan-300 transition hover:bg-cyan-400/10">
                {accountEmail?.charAt(0).toUpperCase() || 'U'}
              </button>
              {showAccountMenu && (
                <div className="absolute right-0 top-12 z-40 w-64 rounded-xl border border-white/10 bg-[#101827] p-3 shadow-2xl">
                  <p className="break-all border-b border-white/10 px-2 pb-3 text-xs text-slate-400">{accountEmail}</p>
                  <button type="button" onClick={() => { setShowAccountMenu(false); onSignOut?.() }} className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-3 text-sm text-red-300 hover:bg-red-400/10">
                    Sign out
                  </button>
                </div>
              )}
            </div>
            
          </div>
        </header>

        <div className="mx-auto min-h-[calc(100vh-140px)] max-w-7xl p-4 sm:p-6 md:p-8">
          {active === 'Dashboard' && (
            <section className="eh-dashboard">
              <div className="eh-dashboard-hero relative overflow-hidden rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-[#102338] via-[#101827] to-[#17152b] p-6 shadow-xl sm:p-9">
                <div className="relative z-10 max-w-2xl">
                  <p className="mb-3 text-xs font-medium tracking-wide text-cyan-300">One platform. Every engineering field.</p>
                  <h1 className="mb-3 text-2xl font-semibold text-white sm:text-3xl">Think bigger.<br />Engineer anything.</h1>
                  <p className="text-sm leading-6 text-slate-300">Calculations, learning, analysis, and project tools for every engineering discipline.</p>
                  <button onClick={() => navigate('Engineering Fields')} className="mt-6 flex items-center gap-2 rounded-lg border border-cyan-400/30 px-4 py-2.5 text-sm font-medium text-cyan-300 hover:bg-cyan-400/10">Explore engineering fields <ArrowUpRight size={17} /></button>
                </div>
              </div>


              <div className="eh-section-heading"><h2 className="text-xl font-bold text-white">Engineering fields</h2></div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {fields.map(field => {
                  const Icon = field.icon
                  return <button type="button" key={field.name} onClick={() => openField(field.name)} className="eh-dashboard-card group min-h-36 rounded-2xl border border-white/10 bg-[#101827] p-4 text-left transition-colors hover:border-cyan-400/30 hover:bg-[#132033]"><Icon size={25} className="mb-4 text-cyan-300" /><h3 className="font-bold text-white">{field.name}</h3><p className="mt-1.5 text-sm text-slate-500">{field.desc}</p><p className="mt-3 flex items-center gap-2 text-xs text-cyan-300">Open workspace <ArrowUpRight size={14} /></p></button>
                })}
              </div>

              <div className="eh-section-heading"><h2 className="text-xl font-bold text-white">Shared engineering tools</h2></div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {modules.map(module => {
                  const Icon = module.icon
                  return <button
                    type="button"
                    key={module.name}
                    onClick={() => navigate(module.name)}
                    onContextMenu={event => event.preventDefault()}
                    aria-label={`Open ${module.name}`}
                    style={{ touchAction: 'manipulation', WebkitUserSelect: 'none', userSelect: 'none' }}
                    className="eh-dashboard-card group min-h-36 rounded-2xl border border-white/10 bg-[#101827] p-4 text-left transition hover:border-cyan-400/40 hover:bg-[#132033]"
                  ><Icon size={25} className="mb-5 text-cyan-300" /><h3 className="font-bold text-white">{module.name}</h3></button>
                })}
              </div>
            </section>
          )}

          {active === 'Notifications' && <NotificationsWorkspace />}
          {active === 'Activity History' && <ActivityHistoryWorkspace />}
          {active === 'Contact Us' && <ContactWorkspace />}
          {active === 'Settings' && <SettingsWorkspace theme={theme} setTheme={setTheme} reduceMotion={reduceMotion} setReduceMotion={setReduceMotion} accountEmail={accountEmail || profile.email} onOpenProfile={() => navigate('My Profile')} onReset={() => { setTheme('dark'); setReduceMotion(false) }} />}

          {active === 'My Profile' && (
            <section>
              <PageHeading eyebrow="Account settings" title="My Profile" description="Manage your personal details and choose your engineering discipline." />
              <Panel className="max-w-2xl p-5 sm:p-6">
                {profileLoading ? (
                  <p className="text-sm text-slate-400">Loading your profile...</p>
                ) : (
                  <form onSubmit={saveProfile} className="space-y-5">
                    <div>
                      <label className="mb-2 block text-sm text-slate-400">Full name</label>
                      <input value={profile.full_name} onChange={e => setProfile({ ...profile, full_name: e.target.value })} placeholder="Enter your full name" className="field-input" />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm text-slate-400">Email address</label>
                      <input type="email" value={profile.email} readOnly className="field-input cursor-not-allowed opacity-70" />
                      <p className="mt-1 text-xs text-slate-500">Your sign-in email is managed by your account.</p>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm text-slate-400">Engineering discipline</label>
                      <select value={profile.discipline} onChange={e => setProfile({ ...profile, discipline: e.target.value })} className="field-input">
                        <option value="">Select your discipline</option>
                        {fields.map(field => <option key={field.name} value={field.name}>{field.name}</option>)}
                      </select>
                    </div>
                    {profileError && <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-300">{profileError}</p>}
                    {profileMessage && <p role="status" className="rounded-xl border border-green-400/20 bg-green-400/5 p-3 text-sm text-green-300">{profileMessage}</p>}
                    <button disabled={profileSaving} className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-50">{profileSaving ? 'Saving...' : 'Save profile'}</button>
                  </form>
                )}
              </Panel>
            </section>
          )}

          {active === 'Engineering Fields' && (
            <section>
              <PageHeading title="Engineering Fields" />
              <div className="mb-4"><input value={fieldSearch} onChange={e => setFieldSearch(e.target.value)} placeholder="Search engineering disciplines..." className="field-input sm:max-w-md" /></div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredFields.map(field => {
                  const Icon = field.icon
                  return <button key={field.name} onClick={() => openField(field.name)} className="rounded-2xl border border-white/10 bg-[#101827] p-5 text-left hover:border-cyan-400/40"><Icon size={27} className="mb-4 text-cyan-300" /><h2 className="font-semibold text-white">{field.name}</h2><p className="mt-2 text-sm text-slate-400">{field.desc}</p><p className="mt-4 text-xs text-cyan-300">View workspace →</p></button>
                })}
              </div>
              {filteredFields.length === 0 && <p className="text-sm text-slate-400">No matching disciplines.</p>}
            </section>
          )}

          {active === 'Field Workspace' && <FieldWorkspace field={currentField} onBack={() => navigate('Engineering Fields')} onOpenModule={navigate} initialSavedLesson={savedLessonToOpen} />}
          {active === 'Calculators' && <CalculatorWorkspace />}
          {active === 'Computation Center' && <ComputationCenterBoundary />}
          {active === 'Materials Engineering Labs' && <section className="space-y-4"><div><p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Interactive laboratory</p><h1 className="mt-1 text-2xl font-bold text-white">Materials Engineering Labs</h1><p className="mt-2 text-sm leading-6 text-slate-400">The same live simulations available in Year 4 · Second Semester → Construction Methods & Project Management → Materials Engineering & Specializations.</p><a href="/reviewers/material-engineers.html#labs" target="_blank" rel="noreferrer" className="mt-2 inline-flex text-sm font-medium text-cyan-300 underline underline-offset-4">Open labs in a separate tab ↗</a></div><iframe title="Interactive Materials Engineering Labs" src="/reviewers/material-engineers.html#labs" loading="lazy" className="h-[68dvh] min-h-[420px] max-h-[620px] w-full rounded-xl border border-white/10 bg-white" /></section>}
          {active === 'Civil Engineering Workspace' && <CivilEngineeringWorkspace supabase={supabase} userId={userId} />}
          {active === 'Engineering Problem Solver' && <EngineeringProblemSolver />}
          {active === 'StudyHub' && <StudyHubAI supabase={supabase} userId={userId} discipline={profile.discipline || 'General Engineering'} />}
          {active === 'Saved Lessons' && <SavedLessonsWorkspace onOpen={(lesson) => { setSavedLessonToOpen(lesson); setSelectedField(lesson.field); navigate('Field Workspace') }} />}
          {active === 'Math Lab' && <MathLab supabase={supabase} userId={userId} />}
          {active === 'Board Exam Resources' && <EngineeringBoardResourcesWorkspace />}
          {active === 'Civil Engineering Formula Library' && <CELEFormulaLibrary />}
          {active === 'CELE Source Library' && <CELESourceLibrary />}
          {active === 'Board-exam Practice Bank' && <CELEPracticeBank />}
          {active === 'My Materials' && <MaterialsWorkspace />}
          {active === 'Projects' && <ProjectsWorkspace />}
          {active === 'Engineering Analysis' && <AnalysisWorkspace />}
          {active === 'Surveying Tools' && <SurveyingWorkspace />}
          {active === 'Structural Analysis' && <StructuralAnalysisWorkspace />}
          {active === 'Fluid Mechanics' && <FluidMechanicsWorkspace />}
          {active === 'Thermodynamics' && <ThermodynamicsWorkspace />}
          {active === 'Electrical Engineering Tools' && <ElectricalEngineeringWorkspace />}
          {active === 'Electronics Engineering Tools' && <ElectronicsEngineeringWorkspace />}
          {active === 'Computer Engineering Tools' && <ComputerEngineeringWorkspace />}
          {active === 'Chemical Engineering Tools' && <ChemicalEngineeringWorkspace />}
          {active === 'Industrial Engineering Tools' && <IndustrialEngineeringWorkspace />}
          {active === 'Geodetic Engineering Tools' && <DisciplineToolsWorkspace discipline="Geodetic Engineering" />}
          {active === 'Agricultural and Biosystems Engineering Tools' && <DisciplineToolsWorkspace discipline="Agricultural and Biosystems Engineering" />}
          {active === 'Aerospace Engineering Tools' && <DisciplineToolsWorkspace discipline="Aerospace Engineering" />}
          {active === 'Biomedical Engineering Tools' && <DisciplineToolsWorkspace discipline="Biomedical Engineering" />}
          {active === 'Environmental Engineering Tools' && <DisciplineToolsWorkspace discipline="Environmental Engineering" />}
          {active === 'Geological Engineering Tools' && <DisciplineToolsWorkspace discipline="Geological Engineering" />}
          {active === 'Marine Engineering Tools' && <DisciplineToolsWorkspace discipline="Marine Engineering" />}
          {active === 'Mining Engineering Tools' && <DisciplineToolsWorkspace discipline="Mining Engineering" />}
          {active === 'Metallurgical Engineering Tools' && <DisciplineToolsWorkspace discipline="Metallurgical Engineering" />}
          {active === 'Sanitary Engineering Tools' && <DisciplineToolsWorkspace discipline="Sanitary Engineering" />}
          {active === 'Petroleum Engineering Tools' && <DisciplineToolsWorkspace discipline="Petroleum Engineering" />}
          {active === 'Materials Engineering Tools' && <DisciplineToolsWorkspace discipline="Materials Engineering" />}
          {active === 'Nuclear Engineering Tools' && <DisciplineToolsWorkspace discipline="Nuclear Engineering" />}
        </div>

        <footer className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-600">Engineering Hub · Built for every engineering mind</footer>
      </main>
    </div>
  )
}

export default App