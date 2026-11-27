import { useMemo, useState } from 'react'
import { Activity, Calculator, FlaskConical, Gauge, Layers, Ruler, Zap, Cog, Leaf, Plane, HeartPulse, Mountain, Ship, Pickaxe, Atom, Search, RotateCcw } from 'lucide-react'

const toolCatalog = {
  'Civil Engineering': {
    description: 'Preliminary quantities, structural mechanics and construction-material calculations.',
    icon: Layers,
    tools: [
      { name:'Earthwork · average end-area volume', formula:'V = L(A₁ + A₂) / 2', fields:[['length','Section spacing L (m)',20],['area1','End area A₁ (m²)',12],['area2','End area A₂ (m²)',18]], calc:v=>v.length*(v.area1+v.area2)/2, unit:'m³', explain:'Average end-area estimate between two cross-sections. For curved or rapidly varying terrain, use additional sections or a prismoidal method.', validate:v=>v.length>0&&v.area1>=0&&v.area2>=0 },
      { name:'Reinforcing bar · estimated mass', formula:'m = 0.006165 d² L', fields:[['diameter','Nominal bar diameter d (mm)',16],['length','Total bar length L (m)',120]], calc:v=>0.006165*v.diameter**2*v.length, unit:'kg', explain:'Theoretical mass estimate using steel density near 7,850 kg/m³. Does not include hooks, laps, wastage, couplers or supplier tolerances.', validate:v=>v.diameter>0&&v.length>0 },
      { name:'Simply supported beam · full-span UDL', formula:'Mmax = wL² / 8; R = wL / 2', fields:[['load','Uniform load w (kN/m)',12],['length','Span L (m)',6]], calc:v=>v.load*v.length**2/8, unit:'kN·m maximum moment', explain:'Elastic beam statics for a simply supported span under a full-span uniform load. Output is maximum positive bending moment; does not check deflection, shear capacity or design code requirements.', validate:v=>v.load>=0&&v.length>0 }
    ]
  },
  'Mechanical Engineering': {
    description: 'Machine elements, rotating equipment and introductory thermofluid calculations.',
    icon: Cog,
    tools: [
      { name:'Rotating shaft · mechanical power', formula:'P = 2πNT / 60', fields:[['rpm','Rotational speed N (rpm)',1200],['torque','Shaft torque T (N·m)',80]], calc:v=>2*Math.PI*v.rpm*v.torque/60, unit:'W', explain:'Power transmitted by a rotating shaft. Assumes torque and speed are measured at the same shaft.', validate:v=>v.rpm>=0&&v.torque>=0 },
      { name:'Mechanical efficiency', formula:'η = Pout / Pin × 100%', fields:[['output','Useful output power (kW)',8],['input','Input power (kW)',10]], calc:v=>v.output/v.input*100, unit:'%', explain:'Energy-conversion efficiency based on measured input and useful output power.', validate:v=>v.input>0&&v.output>=0&&v.output<=v.input },
      { name:'Thermal expansion · free bar', formula:'ΔL = αL₀ΔT', fields:[['alpha','Linear expansion coefficient α (1/K)',0.000012],['length','Original length L₀ (m)',5],['delta','Temperature change ΔT (K)',60]], calc:v=>v.alpha*v.length*v.delta, unit:'m change in length', explain:'Free, uniform linear thermal expansion using a constant coefficient. Restraint stresses and temperature gradients are excluded.', validate:v=>v.alpha>=0&&v.length>0&&Number.isFinite(v.delta) }
    ]
  },
  'Electrical Engineering': {
    description: 'Circuit fundamentals, AC power and balanced three-phase electrical calculations.',
    icon: Zap,
    tools: [
      { name:'Ohm’s law · current', formula:'I = V / R', fields:[['voltage','Voltage V (V)',24],['resistance','Resistance R (Ω)',12]], calc:v=>v.voltage/v.resistance, unit:'A', explain:'Steady-state current through an ideal ohmic resistance.', validate:v=>v.voltage>=0&&v.resistance>0 },
      { name:'Single-phase AC · real power', formula:'P = VI cos φ', fields:[['voltage','RMS voltage V (V)',230],['current','RMS current I (A)',8],['pf','Power factor cos φ',0.9]], calc:v=>v.voltage*v.current*v.pf, unit:'W', explain:'Single-phase real power using RMS voltage and current. Confirm power factor sign and load convention.', validate:v=>v.voltage>0&&v.current>=0&&v.pf>=0&&v.pf<=1 },
      { name:'Balanced three-phase · real power', formula:'P = √3 Vᴸ Iᴸ PF', fields:[['voltage','Line-to-line RMS voltage (V)',400],['current','Line current (A)',12],['pf','Power factor (0–1)',0.88]], calc:v=>Math.sqrt(3)*v.voltage*v.current*v.pf, unit:'W', explain:'Balanced three-phase system using line-to-line voltage and line current RMS values.', validate:v=>v.voltage>0&&v.current>=0&&v.pf>=0&&v.pf<=1 }
    ]
  },
  'Electronics Engineering': {
    description: 'Analog circuit gain, passive components and basic signal timing.',
    icon: Activity,
    tools: [
      { name:'Non-inverting op-amp · ideal voltage gain', formula:'Av = 1 + Rf / Rg', fields:[['rf','Feedback resistance Rf (kΩ)',90],['rg','Ground resistance Rg (kΩ)',10]], calc:v=>1+v.rf/v.rg, unit:'V/V gain', explain:'Ideal non-inverting amplifier closed-loop gain. Assumes negative feedback, operation within supply rails and adequate bandwidth.', validate:v=>v.rf>=0&&v.rg>0 },
      { name:'RC circuit · time constant', formula:'τ = RC', fields:[['resistance','Resistance R (kΩ)',10],['capacitance','Capacitance C (µF)',47]], calc:v=>v.resistance*v.capacitance/1000, unit:'ms', explain:'First-order ideal RC time constant. At one time constant, a charging capacitor reaches about 63.2% of its final step value.', validate:v=>v.resistance>=0&&v.capacitance>=0 },
      { name:'LED · series resistor estimate', formula:'R = (Vs − Vf) / I', fields:[['supply','Supply voltage Vs (V)',5],['forward','LED forward voltage Vf (V)',2],['current','Target current I (mA)',15]], calc:v=>(v.supply-v.forward)/(v.current/1000), unit:'Ω calculated resistance', explain:'Choose a suitable standard resistor at or above the calculated value, then verify LED current and resistor power ratings.', validate:v=>v.supply>v.forward&&v.current>0 }
    ]
  },
  'Computer Engineering': {
    description: 'Digital systems, data transfer and computer-performance calculations.',
    icon: Calculator,
    tools: [
      { name:'Data transfer · ideal transmission time', formula:'t = 8D / B', fields:[['data','Data size (MB)',750],['bandwidth','Link rate (Mbit/s)',100]], calc:v=>8*v.data/v.bandwidth, unit:'s ideal transfer time', explain:'Decimal megabytes and megabits per second. Excludes protocol overhead, congestion, retransmissions and storage bottlenecks.', validate:v=>v.data>=0&&v.bandwidth>0 },
      { name:'CPU utilization', formula:'U = busy time / elapsed time × 100%', fields:[['busy','CPU busy time (s)',72],['elapsed','Elapsed observation time (s)',100]], calc:v=>v.busy/v.elapsed*100, unit:'%', explain:'Utilization over the same observation interval. Busy time must not exceed elapsed time.', validate:v=>v.busy>=0&&v.elapsed>0&&v.busy<=v.elapsed },
      { name:'Ideal ADC quantization step', formula:'q = Vref / 2ⁿ', fields:[['reference','ADC reference voltage (V)',3.3],['bits','ADC resolution (bits)',12]], calc:v=>v.reference/Math.pow(2,v.bits), unit:'V/LSB', explain:'Ideal unipolar ADC step size. Actual accuracy also depends on offset, gain, noise, linearity and reference quality.', validate:v=>v.reference>0&&Number.isInteger(v.bits)&&v.bits>=1&&v.bits<=32 }
    ]
  },
  'Chemical Engineering': {
    description: 'Material balance, solution preparation and ideal-gas process calculations.',
    icon: FlaskConical,
    tools: [
      { name:'Solution · molarity', formula:'M = n / V', fields:[['moles','Solute amount n (mol)',0.5],['volume','Final solution volume V (L)',2]], calc:v=>v.moles/v.volume, unit:'mol/L', explain:'Molar concentration based on final solution volume, not solvent volume.', validate:v=>v.moles>=0&&v.volume>0 },
      { name:'Dilution · final volume', formula:'V₂ = C₁V₁ / C₂', fields:[['initial','Initial concentration C₁',1000],['initialVolume','Initial volume V₁ (mL)',100],['target','Target concentration C₂',100]], calc:v=>v.initial*v.initialVolume/v.target, unit:'mL final solution', explain:'Ideal dilution with conserved solute and compatible concentration units.', validate:v=>v.initial>0&&v.initialVolume>=0&&v.target>0 },
      { name:'Ideal gas · amount of substance', formula:'n = PV / RT', fields:[['pressure','Absolute pressure P (kPa)',101.325],['volume','Gas volume V (L)',24.465],['temperature','Absolute temperature T (K)',298.15]], calc:v=>v.pressure*v.volume/(8.314462618*v.temperature), unit:'mol', explain:'Ideal-gas estimate. kPa·L is numerically equal to J; real-gas effects may be significant at high pressure or near condensation.', validate:v=>v.pressure>0&&v.volume>0&&v.temperature>0 }
    ]
  },
  'Industrial Engineering': {
    description: 'Production planning, inventory control and operations-management calculations.',
    icon: Gauge,
    tools: [
      { name:'Production · takt time', formula:'Takt = available production time / customer demand', fields:[['time','Available production time (min)',420],['demand','Required units per shift',140]], calc:v=>v.time/v.demand, unit:'min/unit', explain:'Required production pace to meet demand. Excludes unplanned downtime unless already removed from available time.', validate:v=>v.time>0&&v.demand>0 },
      { name:'Inventory · economic order quantity', formula:'EOQ = √(2DS / H)', fields:[['demand','Annual demand D (units/year)',12000],['ordering','Ordering cost S (currency/order)',250],['holding','Annual holding cost H (currency/unit/year)',20]], calc:v=>Math.sqrt(2*v.demand*v.ordering/v.holding), unit:'units/order', explain:'Classical EOQ assuming stable demand, fixed ordering and holding costs, instantaneous replenishment and no quantity discounts.', validate:v=>v.demand>0&&v.ordering>0&&v.holding>0 },
      { name:'Break-even · unit volume', formula:'Q = Fixed cost / (Price − Variable cost)', fields:[['fixed','Fixed cost (currency)',50000],['price','Selling price per unit',250],['variable','Variable cost per unit',150]], calc:v=>v.fixed/(v.price-v.variable), unit:'units', explain:'Contribution-margin break-even quantity. Round up to the next whole unit for an operational target.', validate:v=>v.fixed>=0&&v.price>v.variable }
    ]
  },
  'Geodetic Engineering': {
    description: 'Coordinate geometry, surveying computations and geospatial measurement utilities.',
    icon: Ruler,
    tools: [
      { name: 'Coordinate distance', formula: 'd = √[(E₂ − E₁)² + (N₂ − N₁)²]', fields: [['e1','East coordinate 1 (m)',0],['n1','North coordinate 1 (m)',0],['e2','East coordinate 2 (m)',100],['n2','North coordinate 2 (m)',100]], calc: v => Math.hypot(v.e2-v.e1,v.n2-v.n1), unit: 'm', explain: 'Planar grid distance between two projected coordinates.' },
      { name: 'Azimuth from coordinates', formula: 'Azimuth = atan2(ΔE, ΔN)', fields: [['e1','East coordinate 1 (m)',0],['n1','North coordinate 1 (m)',0],['e2','East coordinate 2 (m)',100],['n2','North coordinate 2 (m)',100]], calc: v => (Math.atan2(v.e2-v.e1,v.n2-v.n1)*180/Math.PI+360)%360, unit: '°', explain: 'Clockwise azimuth measured from grid north, 0° to 360°.' },
      { name: 'Leveling reduced level', formula: 'RL₂ = RL₁ + BS − FS', fields: [['rl','Known RL (m)',100],['bs','Backsight (m)',1.5],['fs','Foresight (m)',1.2]], calc: v => v.rl+v.bs-v.fs, unit: 'm', explain: 'Height of instrument method for one setup.' }
    ]
  },
  'Agricultural and Biosystems Engineering': {
    description: 'Irrigation, pump sizing and agricultural machinery calculations.',
    icon: Leaf,
    tools: [
      { name: 'Irrigation discharge', formula: 'Q = A × v', fields: [['area','Flow area (m²)',0.08],['velocity','Mean velocity (m/s)',1.2]], calc: v => v.area*v.velocity, unit: 'm³/s', explain: 'Volumetric flow through a channel or pipe section.' },
      { name: 'Hydraulic pump power', formula: 'P = ρgQH / η', fields: [['flow','Flow rate (m³/s)',0.02],['head','Total head (m)',15],['eff','Pump efficiency (%)',70]], calc: v => 1000*9.80665*v.flow*v.head/(v.eff/100), unit: 'W', explain: 'Water hydraulic input power estimate; excludes motor and transmission losses.' },
      { name: 'Theoretical field capacity', formula: 'TFC = width × speed / 10', fields: [['width','Implement width (m)',3],['speed','Operating speed (km/h)',5]], calc: v => v.width*v.speed/10, unit: 'ha/h', explain: 'Theoretical capacity before field efficiency and turning losses.' }
    ]
  },
  'Aerospace Engineering': {
    description: 'Introductory aerodynamics and flight-performance calculations.',
    icon: Plane,
    tools: [
      { name: 'Lift force', formula: 'L = ½ρV²SCᴸ', fields: [['rho','Air density (kg/m³)',1.225],['speed','Air speed (m/s)',50],['area','Wing area (m²)',16],['cl','Lift coefficient',0.8]], calc: v => 0.5*v.rho*v.speed**2*v.area*v.cl, unit: 'N', explain: 'Steady-flow lift estimate using the selected lift coefficient.' },
      { name: 'Thrust-to-weight ratio', formula: 'T/W = thrust / (m g)', fields: [['thrust','Total thrust (N)',12000],['mass','Aircraft mass (kg)',900]], calc: v => v.thrust/(v.mass*9.80665), unit: 'ratio', explain: 'Dimensionless thrust-to-weight ratio at the entered mass.' },
      { name: 'Dynamic pressure', formula: 'q = ½ρV²', fields: [['rho','Air density (kg/m³)',1.225],['speed','Air speed (m/s)',50]], calc: v => 0.5*v.rho*v.speed**2, unit: 'Pa', explain: 'Freestream dynamic pressure; not the same as static pressure.' }
    ]
  },
  'Biomedical Engineering': {
    description: 'Biomedical instrumentation and signal-processing calculations for learning and prototyping.',
    icon: HeartPulse,
    tools: [
      { name: 'Nyquist minimum sampling rate', formula: 'fₛ ≥ 2 fmax', fields: [['freq','Highest signal frequency (Hz)',100]], calc: v => 2*v.freq, unit: 'samples/s', explain: 'Ideal minimum sampling rate; practical systems use a margin and anti-aliasing filter.' },
      { name: 'ADC voltage resolution', formula: 'Resolution = Vref / 2ⁿ', fields: [['vref','Reference voltage (V)',5],['bits','ADC bits',12]], calc: v => v.vref/Math.pow(2,Math.round(v.bits)), unit: 'V/step', explain: 'Approximate voltage represented by one least-significant bit.' },
      { name: 'Signal period', formula: 'T = 1 / f', fields: [['freq','Signal frequency (Hz)',60]], calc: v => 1/v.freq, unit: 's', explain: 'Period of a periodic signal; frequency must be greater than zero.' }
    ]
  },
  'Environmental Engineering': {
    description: 'Water and environmental process calculations for preliminary study.',
    icon: Leaf,
    tools: [
      { name: 'Dilution volume', formula: 'V₂ = C₁V₁ / C₂', fields: [['c1','Initial concentration',1000],['v1','Initial volume (L)',2],['c2','Target concentration',100]], calc: v => v.c1*v.v1/v.c2, unit: 'L', explain: 'Final total volume for ideal dilution with no solute loss.' },
      { name: 'Volumetric flow rate', formula: 'Q = V / t', fields: [['volume','Collected volume (m³)',2],['time','Collection time (s)',30]], calc: v => v.volume/v.time, unit: 'm³/s', explain: 'Average flow rate over the collection interval.' },
      { name: 'Pollutant removal efficiency', formula: 'η = (Cᵢ − Cₑ) / Cᵢ × 100%', fields: [['inlet','Influent concentration (mg/L)',120],['outlet','Effluent concentration (mg/L)',20]], calc: v => (v.inlet-v.outlet)/v.inlet*100, unit: '%', explain: 'Concentration-based removal; assumes comparable sampling and flow conditions.' }
    ]
  },
  'Geological Engineering': {
    description: 'Basic rock, soil and slope-related engineering calculations.',
    icon: Mountain,
    tools: [
      { name: 'Slope angle', formula: 'θ = tan⁻¹(rise / run)', fields: [['rise','Vertical rise (m)',3],['run','Horizontal run (m)',10]], calc: v => Math.atan(v.rise/v.run)*180/Math.PI, unit: '°', explain: 'Angle of a straight slope measured from the horizontal.' },
      { name: 'Bulk density', formula: 'ρ = mass / total volume', fields: [['mass','Total mass (kg)',180],['volume','Total volume (m³)',0.1]], calc: v => v.mass/v.volume, unit: 'kg/m³', explain: 'Bulk density based on total specimen volume, including voids.' },
      { name: 'Hydraulic gradient', formula: 'i = Δh / L', fields: [['head','Head loss (m)',2],['length','Flow length (m)',40]], calc: v => v.head/v.length, unit: 'm/m', explain: 'Dimensionless head-loss gradient along the flow path.' }
    ]
  },
  'Marine Engineering': {
    description: 'Marine machinery, shaft power and basic fluid-system calculations.',
    icon: Ship,
    tools: [
      { name: 'Shaft power', formula: 'P = 2πNT / 60', fields: [['torque','Shaft torque (N·m)',5000],['rpm','Rotational speed (rpm)',120]], calc: v => 2*Math.PI*v.rpm*v.torque/60, unit: 'W', explain: 'Mechanical power transmitted by a rotating shaft.' },
      { name: 'Fuel consumption rate', formula: 'ṁ = fuel used / time', fields: [['fuel','Fuel consumed (L)',80],['time','Operating time (h)',4]], calc: v => v.fuel/v.time, unit: 'L/h', explain: 'Volumetric fuel consumption rate; not a mass-specific fuel consumption.' },
      { name: 'Hydrostatic pressure', formula: 'p = ρgh', fields: [['density','Fluid density (kg/m³)',1025],['depth','Depth (m)',10]], calc: v => v.density*9.80665*v.depth, unit: 'Pa', explain: 'Gauge pressure due to a static fluid column.' }
    ]
  },
  'Mining Engineering': {
    description: 'Mine ventilation, excavation volume and ore-grade calculations.',
    icon: Pickaxe,
    tools: [
      { name: 'Ventilation airflow', formula: 'Q = A × v', fields: [['area','Airway area (m²)',8],['velocity','Air velocity (m/s)',2.5]], calc: v => v.area*v.velocity, unit: 'm³/s', explain: 'Air volume flow through a mine airway section.' },
      { name: 'Ore grade', formula: 'Grade = contained mineral / ore mass × 100%', fields: [['mineral','Contained mineral mass (kg)',25],['ore','Total ore mass (kg)',1000]], calc: v => v.mineral/v.ore*100, unit: '%', explain: 'Mass percentage grade; actual reporting may use different units such as g/t.' },
      { name: 'Excavation volume', formula: 'V = length × width × height', fields: [['length','Length (m)',20],['width','Width (m)',5],['height','Height (m)',3]], calc: v => v.length*v.width*v.height, unit: 'm³', explain: 'Rectangular-prism estimate before swell, bulking or irregular geometry.' }
    ]
  },
  'Metallurgical Engineering': {
    description: 'Material processing, thermal calculations and recovery estimates.',
    icon: FlaskConical,
    tools: [
      { name: 'Thermal energy', formula: 'Q = mcΔT', fields: [['mass','Mass (kg)',10],['cp','Specific heat (kJ/kg·K)',0.5],['delta','Temperature change (K)',100]], calc: v => v.mass*v.cp*v.delta, unit: 'kJ', explain: 'Sensible heat estimate with constant specific heat.' },
      { name: 'Metal concentration', formula: 'C = solute mass / solution volume', fields: [['mass','Solute mass (g)',5],['volume','Solution volume (L)',2]], calc: v => v.mass/v.volume, unit: 'g/L', explain: 'Mass concentration of solute in solution.' },
      { name: 'Metal recovery', formula: 'R = (product mass × product grade) / (feed mass × feed grade) × 100%', fields: [['product','Product mass (kg)',80],['pgrade','Product grade (%)',90],['feed','Feed mass (kg)',200],['fgrade','Feed grade (%)',40]], calc: v => v.product*v.pgrade/(v.feed*v.fgrade)*100, unit: '%', explain: 'Simple contained-metal recovery estimate; use consistent grade basis.' }
    ]
  },
  'Sanitary Engineering': {
    description: 'Water supply, wastewater and treatment-process calculations.',
    icon: FlaskConical,
    tools: [
      { name: 'Detention time', formula: 't = V / Q', fields: [['volume','Tank volume (m³)',500],['flow','Flow rate (m³/h)',50]], calc: v => v.volume/v.flow, unit: 'h', explain: 'Nominal hydraulic detention time assuming effective tank volume.' },
      { name: 'Pipe flow rate', formula: 'Q = A × v = πD²v / 4', fields: [['diameter','Internal diameter (m)',0.2],['velocity','Mean velocity (m/s)',1]], calc: v => Math.PI*v.diameter**2*v.velocity/4, unit: 'm³/s', explain: 'Full circular pipe cross-section; does not calculate friction or capacity limits.' },
      { name: 'Chemical dose concentration', formula: 'Dose = mass / water volume', fields: [['mass','Chemical mass (g)',50],['volume','Water volume (m³)',10]], calc: v => v.mass/v.volume, unit: 'mg/L', explain: 'Numerically g/m³ equals mg/L for dilute water solutions.' }
    ]
  },
  'Petroleum Engineering': {
    description: 'Introductory well-pressure and reservoir-performance calculations.',
    icon: Gauge,
    tools: [
      { name: 'Hydrostatic well pressure', formula: 'p = ρgh', fields: [['density','Fluid density (kg/m³)',1000],['depth','True vertical depth (m)',1500]], calc: v => v.density*9.80665*v.depth, unit: 'Pa', explain: 'Static pressure estimate for a uniform-density fluid column.' },
      { name: 'Productivity index', formula: 'J = q / (pᵣ − pᵥᵥf)', fields: [['rate','Production rate (m³/day)',120],['reservoir','Average reservoir pressure (kPa)',18000],['bottom','Bottom-hole flowing pressure (kPa)',15000]], calc: v => v.rate/(v.reservoir-v.bottom), unit: 'm³/day/kPa', explain: 'Simple steady-state productivity index; field models require additional assumptions.' },
      { name: 'Pressure gradient', formula: 'Gradient = Δp / depth', fields: [['pressure','Pressure difference (kPa)',15000],['depth','Vertical depth (m)',1500]], calc: v => v.pressure/v.depth, unit: 'kPa/m', explain: 'Average pressure change per unit vertical depth.' }
    ]
  },
  'Materials Engineering': {
    description: 'Mechanical and thermal properties of engineering materials.',
    icon: Layers,
    tools: [
      { name: 'Normal stress', formula: 'σ = F / A', fields: [['force','Axial force (N)',10000],['area','Cross-sectional area (mm²)',100]], calc: v => v.force/v.area, unit: 'MPa', explain: 'N/mm² is numerically equal to MPa.' },
      { name: 'Linear thermal expansion', formula: 'ΔL = αL₀ΔT', fields: [['alpha','Expansion coefficient (1/K)',0.000012],['length','Original length (m)',2],['delta','Temperature change (K)',80]], calc: v => v.alpha*v.length*v.delta, unit: 'm', explain: 'Free expansion estimate assuming constant coefficient and uniform temperature.' },
      { name: 'Material density', formula: 'ρ = m / V', fields: [['mass','Mass (kg)',7.85],['volume','Volume (m³)',0.001]], calc: v => v.mass/v.volume, unit: 'kg/m³', explain: 'Mass divided by measured specimen volume.' }
    ]
  },
  'Nuclear Engineering': {
    description: 'Basic radioactive-decay and nuclear-energy learning calculators.',
    icon: Atom,
    tools: [
      { name: 'Radioactive remaining quantity', formula: 'N = N₀(½)^(t / T½)', fields: [['initial','Initial quantity',1000],['time','Elapsed time',12],['half','Half-life (same time unit)',4]], calc: v => v.initial*Math.pow(0.5,v.time/v.half), unit: 'same as initial', explain: 'Ideal exponential decay; use consistent time units and a positive half-life.' },
      { name: 'Decay constant', formula: 'λ = ln(2) / T½', fields: [['half','Half-life (s)',3600]], calc: v => Math.LN2/v.half, unit: 's⁻¹', explain: 'Probability-rate parameter for a single radionuclide decay model.' },
      { name: 'Mass-energy equivalence', formula: 'E = mc²', fields: [['mass','Mass converted (kg)',0.001]], calc: v => v.mass*299792458**2, unit: 'J', explain: 'Total rest energy equivalent; not the practical energy released in ordinary nuclear reactions.' }
    ]
  }
}

export default function DisciplineToolsWorkspace({ discipline }) {
  const config = toolCatalog[discipline]
  const [values, setValues] = useState({})
  const [search, setSearch] = useState('')
  const results = useMemo(() => {
    if (!config) return {}
    return Object.fromEntries(config.tools.map(tool => {
      const raw = Object.fromEntries(tool.fields.map(([key,,initial]) => [key, values[discipline+'|'+tool.name+'|'+key] ?? String(initial)]))
      const input = Object.fromEntries(Object.entries(raw).map(([key,value]) => [key, Number(value)]))
      let error = ''
      if (Object.values(raw).some(value => String(value).trim() === '') || Object.values(input).some(value => !Number.isFinite(value))) {
        error = 'Enter a valid number in every field.'
      } else if (tool.validate && !tool.validate(input)) {
        error = 'Check the input values and required limits.'
      } else {
        const signedFields = new Set(['delta','rise','force','e1','n1','e2','n2','rl','bs','fs','voltage','pressure'])
        const negative = tool.fields.find(([key]) => !signedFields.has(key) && input[key] < 0)
        if (negative) error = negative[1] + ' cannot be negative.'
        const positiveFields = new Set(['length','volume','flow','run','eff','half','ore','feed','target','vref','reference','bits','freq','depth','diameter','mass','area','resistance','rg','input','temperature','bandwidth','elapsed','demand','holding','time','initial','pressure','density','width','speed','head','current','torque','capacitance','ordering','price'])
        const zero = tool.fields.find(([key]) => positiveFields.has(key) && input[key] <= 0)
        if (!error && zero) error = zero[1] + ' must be greater than zero.'
        if (!error && ['ADC voltage resolution','Ideal ADC quantization step'].includes(tool.name) && (!Number.isInteger(input.bits) || input.bits < 1 || input.bits > 32)) error = 'ADC resolution must be a whole number from 1 to 32 bits.'
        if (!error && tool.name === 'ADC voltage resolution' && (!Number.isInteger(input.bits) || input.bits < 1 || input.bits > 32)) error = 'ADC resolution must be a whole number from 1 to 32 bits.'
        if (!error && ['Hydraulic pump power'].includes(tool.name) && (input.eff <= 0 || input.eff > 100)) error = 'Pump efficiency must be greater than 0% and no more than 100%.'
        if (!error && ['Metal recovery'].includes(tool.name) && (input.pgrade > 100 || input.fgrade > 100 || input.fgrade <= 0)) error = 'Grades must be valid percentages; feed grade must be greater than zero.'
        if (!error && ['Radioactive remaining quantity'].includes(tool.name) && input.time < 0) error = 'Elapsed time cannot be negative.'
      }
      const value = error ? NaN : tool.calc(input)
      return [tool.name, {value:Number.isFinite(value) ? value : NaN,error:error || (!Number.isFinite(value) ? 'The calculation is outside the valid numeric range.' : '')}]
    }))
  }, [config, discipline, values])

  if (!config) return <p className="text-sm text-slate-400">No tool workspace is configured for this discipline yet.</p>
  const Icon = config.icon
  const visibleTools = config.tools.filter(tool => (tool.name+' '+tool.formula+' '+tool.explain).toLowerCase().includes(search.toLowerCase().trim()))
  function resetTool(tool) {
    setValues(previous => {
      const next = {...previous}
      tool.fields.forEach(([key]) => delete next[discipline+'|'+tool.name+'|'+key])
      return next
    })
  }
  return (
    <section className="eh-discipline-workspace">
      <div className="eh-discipline-header mb-3 flex items-start gap-3">
        <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300"><Icon size={25} /></div>
        <div><p className="text-xs uppercase tracking-[0.18em] text-cyan-300">Discipline tools</p><h1 className="text-2xl font-bold text-white">{discipline} Tools</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">{config.description}</p></div>
      </div>
      <div className="eh-discipline-note mb-3 rounded-xl border border-white/10 bg-[#101827] p-3 text-xs leading-5 text-slate-400">Enter values using the units shown. Results update automatically. These are educational calculators, not certified design, operating or safety determinations.</div>
      <label className="eh-discipline-search mb-3 flex items-center gap-2 rounded-xl border border-white/10 bg-[#101827] px-3 py-2.5 text-slate-400">
        <Search size={17} className="shrink-0 text-cyan-300" />
        <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search this discipline's calculators..." className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-500" />
        {search && <button type="button" onClick={() => setSearch('')} className="text-xs text-cyan-300">Clear</button>}
      </label>
      <div className="eh-discipline-grid grid gap-3 xl:grid-cols-2">
        {visibleTools.map(tool => (
          <article key={tool.name} className="eh-discipline-card rounded-2xl border border-white/10 bg-[#101827] p-4">
            <div className="mb-3 flex items-start justify-between gap-2"><div className="flex min-w-0 items-center gap-2"><Calculator size={18} className="shrink-0 text-cyan-300" /><h2 className="font-semibold text-white">{tool.name}</h2></div><button type="button" onClick={() => resetTool(tool)} className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 px-2 py-1.5 text-xs text-slate-400 hover:border-cyan-400/40 hover:text-cyan-300"><RotateCcw size={13} /> Reset</button></div>
            <p className="eh-discipline-formula mb-3 overflow-x-auto rounded-lg bg-black/20 p-2.5 font-mono text-sm text-cyan-200">{tool.formula}</p>
            <div className="grid min-w-0 gap-2.5 sm:grid-cols-2">
              {tool.fields.map(([key,label,initial]) => {
                const id = discipline+'|'+tool.name+'|'+key
                return <label key={key} className="text-xs text-slate-400">{label}<input type="number" step="any" value={values[id] ?? String(initial)} onChange={event => setValues(previous => ({...previous,[id]:event.target.value}))} className="field-input mt-1 w-full" /></label>
              })}
            </div>
            <div className="eh-discipline-result mt-3 rounded-xl border border-cyan-400/15 bg-cyan-400/5 p-3"><p className="text-xs text-cyan-300">Calculated result</p><p className="mt-1 break-words text-2xl font-bold text-white">{Number.isFinite(results[tool.name]?.value) ? results[tool.name].value.toLocaleString(undefined,{maximumFractionDigits:6})+' '+tool.unit : 'Check your inputs'}</p><p className="mt-2 text-xs leading-5 text-slate-400">{results[tool.name]?.error || tool.explain}</p></div>
          </article>
        ))}
        {visibleTools.length === 0 && <p className="rounded-xl border border-white/10 p-5 text-sm text-slate-400">No calculators match “{search}”. Try another keyword.</p>}
      </div>
      <p className="mt-3 text-xs leading-5 text-amber-200/80">Verify assumptions, dimensional consistency, applicable codes and professional requirements before using any result in real engineering work.</p>
    </section>
  )
}
