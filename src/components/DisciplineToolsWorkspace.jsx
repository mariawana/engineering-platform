import { useMemo, useState } from 'react'
import { Activity, Calculator, FlaskConical, Gauge, Layers, Ruler, Zap, Cog, Leaf, Plane, HeartPulse, Mountain, Ship, Pickaxe, Atom } from 'lucide-react'

const toolCatalog = {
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
  const results = useMemo(() => {
    if (!config) return {}
    return Object.fromEntries(config.tools.map(tool => {
      const input = Object.fromEntries(tool.fields.map(([key,,initial]) => [key, Number(values[discipline+'|'+tool.name+'|'+key] ?? initial)]))
      const invalid = Object.values(input).some(value => !Number.isFinite(value)) ||
        tool.fields.some(([key]) => ['time','volume','area','length','run','flow','eff','half','ore','feed','c2','vref','bits','freq','depth','diameter','mass'].includes(key) && input[key] <= 0)
      let result = invalid ? NaN : tool.calc(input)
      return [tool.name, Number.isFinite(result) ? result : NaN]
    }))
  }, [config, discipline, values])

  if (!config) return <p className="text-sm text-slate-400">No tool workspace is configured for this discipline yet.</p>
  const Icon = config.icon
  return (
    <section>
      <div className="mb-6 flex items-start gap-3">
        <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300"><Icon size={25} /></div>
        <div><p className="text-xs uppercase tracking-[0.18em] text-cyan-300">Discipline tools</p><h1 className="text-2xl font-bold text-white">{discipline} Tools</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">{config.description}</p></div>
      </div>
      <div className="mb-5 rounded-xl border border-white/10 bg-[#101827] p-4 text-xs leading-5 text-slate-400">Enter values using the units shown. Results update automatically. These are educational calculators, not certified design, operating or safety determinations.</div>
      <div className="grid gap-4 xl:grid-cols-2">
        {config.tools.map(tool => (
          <article key={tool.name} className="rounded-2xl border border-white/10 bg-[#101827] p-5">
            <div className="mb-4 flex items-center gap-2"><Calculator size={18} className="text-cyan-300" /><h2 className="font-semibold text-white">{tool.name}</h2></div>
            <p className="mb-4 rounded-lg bg-black/20 p-3 font-mono text-sm text-cyan-200">{tool.formula}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {tool.fields.map(([key,label,initial]) => {
                const id = discipline+'|'+tool.name+'|'+key
                return <label key={key} className="text-xs text-slate-400">{label}<input type="number" step="any" value={values[id] ?? String(initial)} onChange={event => setValues(previous => ({...previous,[id]:event.target.value}))} className="field-input mt-1 w-full" /></label>
              })}
            </div>
            <div className="mt-4 rounded-xl border border-cyan-400/15 bg-cyan-400/5 p-4"><p className="text-xs text-cyan-300">Calculated result</p><p className="mt-1 break-words text-2xl font-bold text-white">{Number.isFinite(results[tool.name]) ? results[tool.name].toLocaleString(undefined,{maximumFractionDigits:6})+' '+tool.unit : 'Check your inputs'}</p><p className="mt-2 text-xs leading-5 text-slate-400">{tool.explain}</p></div>
          </article>
        ))}
      </div>
      <p className="mt-5 text-xs leading-5 text-amber-200/80">Verify assumptions, dimensional consistency, applicable codes and professional requirements before using any result in real engineering work.</p>
    </section>
  )
}
