import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw, CheckCircle2, XCircle } from 'lucide-react'

const banks = {
  'Mechanical Engineering': [
    { topic:'Engineering mechanics · torque', difficulty:'Easy', prompt:'A 40 N force acts perpendicular to a 0.5 m wrench. What torque is produced about the bolt?', choices:['10 N·m','20 N·m','40 N·m','80 N·m'], answer:1, steps:['Use T = rF sin θ.','The force is perpendicular, so sin 90° = 1.','T = 0.5(40)(1) = 20 N·m.'] },
    { topic:'Thermodynamics · ideal gas', difficulty:'Moderate', prompt:'A fixed amount of ideal gas is at 200 kPa and 0.30 m³. At constant temperature, its volume is reduced to 0.20 m³. What is the final pressure?', choices:['100 kPa','200 kPa','300 kPa','400 kPa'], answer:2, steps:['For an isothermal ideal-gas process, P₁V₁ = P₂V₂.','P₂ = P₁V₁/V₂.','P₂ = 200(0.30)/0.20 = 300 kPa.'] }
  ],
  'Electrical Engineering': [
    { topic:'Circuit analysis · Ohm’s law', difficulty:'Easy', prompt:'A 12 Ω resistor is connected across a 24 V ideal DC source. What current flows through it?', choices:['0.5 A','2 A','12 A','288 A'], answer:1, steps:['Apply Ohm’s law: I = V/R.','Substitute V = 24 V and R = 12 Ω.','I = 24/12 = 2 A.'] },
    { topic:'Three-phase power · balanced load', difficulty:'Moderate', prompt:'A balanced three-phase load draws 10 A from a 400 V line-to-line supply at 0.8 power factor. What is its real input power?', choices:['3.20 kW','4.00 kW','5.54 kW','6.93 kW'], answer:2, steps:['Use P = √3 VL IL cos φ.','P = √3(400)(10)(0.8).','P ≈ 5,542.6 W = 5.54 kW.'] }
  ],
  'Electronics Engineering': [
    { topic:'Analog electronics · voltage divider', difficulty:'Easy', prompt:'A 12 V source is applied across two series resistors, R₁ = 2 kΩ and R₂ = 4 kΩ. What is the voltage across R₂?', choices:['4 V','6 V','8 V','10 V'], answer:2, steps:['Use the divider relation V₂ = Vs[R₂/(R₁ + R₂)].','V₂ = 12[4/(2 + 4)].','V₂ = 8 V.'] },
    { topic:'Digital electronics · binary arithmetic', difficulty:'Moderate', prompt:'What is the decimal value of the binary number 101101₂?', choices:['41','43','45','47'], answer:2, steps:['Expand by powers of two: 1(32) + 0(16) + 1(8) + 1(4) + 0(2) + 1(1).','Add the place values: 32 + 8 + 4 + 1.','The decimal value is 45.'] }
  ],
  'Computer Engineering': [
    { topic:'Computer architecture · CPU time', difficulty:'Moderate', prompt:'A processor executes 2 million instructions at an average CPI of 2.5. Its clock rate is 1 GHz. What is the CPU execution time?', choices:['0.5 ms','2 ms','5 ms','10 ms'], answer:2, steps:['CPU time = instruction count × CPI / clock rate.','T = 2,000,000 × 2.5 / 1,000,000,000 seconds.','T = 0.005 s = 5 ms.'] },
    { topic:'Computer networks · data transfer', difficulty:'Easy', prompt:'How long does it take to transmit 24 megabits over a 6 megabit/s link, ignoring overhead?', choices:['2 s','4 s','6 s','12 s'], answer:1, steps:['Time = data size / data rate.','t = 24 megabits / 6 megabits per second.','t = 4 seconds.'] }
  ],
  'Chemical Engineering': [
    { topic:'Material balances · mass conservation', difficulty:'Easy', prompt:'A steady mixer receives 12 kg/min of stream A and 8 kg/min of stream B. With no reaction or accumulation, what is the outlet mass flow rate?', choices:['4 kg/min','12 kg/min','20 kg/min','96 kg/min'], answer:2, steps:['At steady state with no reaction: total mass in = total mass out.','Add the inlet rates: 12 + 8.','Outlet rate = 20 kg/min.'] },
    { topic:'Reaction engineering · conversion', difficulty:'Moderate', prompt:'A reactor receives 100 mol of reactant A. If 65 mol of A leave unreacted, what is the single-pass conversion of A?', choices:['35%','50%','65%','85%'], answer:0, steps:['Conversion X = (moles reacted / moles fed) × 100%.','Moles reacted = 100 − 65 = 35 mol.','X = (35/100) × 100% = 35%.'] }
  ],
  'Industrial Engineering': [
    { topic:'Work measurement · productivity', difficulty:'Easy', prompt:'A line produces 480 units during 8 labor-hours. What is its labor productivity?', choices:['40 units/labor-hour','50 units/labor-hour','60 units/labor-hour','80 units/labor-hour'], answer:2, steps:['Productivity = output / labor input.','480 units / 8 labor-hours = 60.','Productivity = 60 units per labor-hour.'] },
    { topic:'Production planning · EOQ', difficulty:'Moderate', prompt:'Annual demand is 800 units, ordering cost is ₱50/order, and annual holding cost is ₱2 per unit. Using EOQ = √(2DS/H), what is the approximate EOQ?', choices:['100 units','141 units','200 units','400 units'], answer:1, steps:['Substitute D = 800, S = 50 and H = 2.','EOQ = √[2(800)(50)/2] = √40,000.','EOQ = 200 units.'], explanation:'The correct choice is 200 units.' }
  ],
  'Geodetic Engineering': [
    { topic:'Plane surveying · coordinate distance', difficulty:'Easy', prompt:'Two points have coordinates A(100, 200) m and B(160, 280) m. What is the horizontal distance AB?', choices:['80 m','90 m','100 m','120 m'], answer:2, steps:['ΔE = 160 − 100 = 60 m; ΔN = 280 − 200 = 80 m.','D = √(ΔE² + ΔN²).','D = √(60² + 80²) = √10,000 = 100 m.'] },
    { topic:'Differential leveling · height of instrument', difficulty:'Moderate', prompt:'A benchmark RL is 125.500 m and the backsight is 1.325 m. What is the height of instrument?', choices:['124.175 m','125.500 m','126.825 m','127.150 m'], answer:2, steps:['Use HI = RLbenchmark + BS.','HI = 125.500 + 1.325.','HI = 126.825 m.'] }
  ],
  'Agricultural and Biosystems Engineering': [
    { topic:'Irrigation · discharge', difficulty:'Easy', prompt:'An irrigation channel has a cross-sectional flow area of 0.8 m² and mean velocity of 1.5 m/s. What is its discharge?', choices:['0.53 m³/s','1.2 m³/s','2.3 m³/s','3.0 m³/s'], answer:1, steps:['Use Q = AV.','Q = 0.8 × 1.5.','Q = 1.2 m³/s.'] },
    { topic:'Pump systems · input power', difficulty:'Moderate', prompt:'A pump delivers water at 0.02 m³/s against a 15 m head. If overall efficiency is 75%, what input power is required? Use ρ = 1000 kg/m³ and g = 9.81 m/s².', choices:['2.94 kW','3.92 kW','4.91 kW','5.89 kW'], answer:1, steps:['Hydraulic power = ρgQH.','Input power = hydraulic power / η = 1000(9.81)(0.02)(15)/0.75.','Input power = 3,924 W ≈ 3.92 kW.'] }
  ],
  'Aerospace Engineering': [
    { topic:'Aerodynamics · dynamic pressure', difficulty:'Easy', prompt:'At an air density of 1.2 kg/m³, an aircraft moves at 50 m/s. What is the dynamic pressure?', choices:['750 Pa','1,000 Pa','1,500 Pa','3,000 Pa'], answer:2, steps:['Dynamic pressure q = ½ρV².','q = 0.5(1.2)(50²).','q = 0.6 × 2,500 = 1,500 Pa.'] },
    { topic:'Aircraft performance · lift', difficulty:'Moderate', prompt:'An aircraft wing has area 20 m², lift coefficient 0.5, and dynamic pressure 600 Pa. What lift is produced?', choices:['3,000 N','4,000 N','6,000 N','12,000 N'], answer:2, steps:['Use L = q S CL.','L = 600 × 20 × 0.5.','L = 6,000 N.'] }
  ],
  'Biomedical Engineering': [
    { topic:'Biomedical instrumentation · sampling', difficulty:'Easy', prompt:'A physiological signal contains frequency components up to 150 Hz. What is the minimum ideal sampling frequency under the Nyquist criterion?', choices:['75 Hz','150 Hz','300 Hz','600 Hz'], answer:2, steps:['Nyquist criterion requires sampling frequency greater than twice the highest signal frequency.','fₛ > 2(150 Hz).','The theoretical boundary is 300 samples/s; practical systems use a rate above this and appropriate anti-alias filtering.'] },
    { topic:'Biomechanics · normal stress', difficulty:'Moderate', prompt:'A test specimen carries an axial force of 500 N over a cross-sectional area of 25 mm². What is its average normal stress?', choices:['5 MPa','10 MPa','20 MPa','25 MPa'], answer:2, steps:['Use σ = P/A.','σ = 500 N / 25 mm² = 20 N/mm².','Since 1 N/mm² = 1 MPa, σ = 20 MPa.'] }
  ],
  'Environmental Engineering': [
    { topic:'Water quality · dilution', difficulty:'Moderate', prompt:'A 2 L sample contains 40 mg/L of a conservative pollutant. It is mixed with 6 L of pollutant-free water. What is the final concentration?', choices:['5 mg/L','10 mg/L','20 mg/L','30 mg/L'], answer:1, steps:['Pollutant mass is conserved: M = C₁V₁ = 40 × 2 = 80 mg.','Final volume = 2 + 6 = 8 L.','C₂ = 80/8 = 10 mg/L.'] },
    { topic:'Wastewater · detention time', difficulty:'Easy', prompt:'A treatment tank has a working volume of 900 m³ and receives a flow of 300 m³/day. What is the hydraulic detention time?', choices:['1 day','2 days','3 days','4 days'], answer:2, steps:['Detention time t = tank volume / flow rate.','t = 900 / 300 days.','t = 3 days.'] }
  ],
  'Geological Engineering': [
    { topic:'Rock mechanics · unit weight', difficulty:'Easy', prompt:'A rock specimen weighs 540 N and has a volume of 0.20 m³. What is its unit weight?', choices:['270 N/m³','1,080 N/m³','2,700 N/m³','5,400 N/m³'], answer:2, steps:['Unit weight γ = weight / volume.','γ = 540 / 0.20.','γ = 2,700 N/m³.'] },
    { topic:'Slope geometry · factor of safety concept', difficulty:'Moderate', prompt:'A simplified slope analysis gives resisting shear strength of 90 kPa and driving shear stress of 60 kPa. What is the factor of safety against sliding?', choices:['0.67','1.0','1.5','2.0'], answer:2, steps:['For this simplified definition, FS = resisting shear strength / driving shear stress.','FS = 90/60.','FS = 1.5. Actual slope assessment requires an appropriate failure model and pore-pressure conditions.'] }
  ],
  'Marine Engineering': [
    { topic:'Marine propulsion · shaft power', difficulty:'Moderate', prompt:'A propulsion shaft transmits 500 kW at 250 rpm. What is the torque? Use P = Tω.', choices:['9.55 kN·m','15.9 kN·m','19.1 kN·m','25.0 kN·m'], answer:2, steps:['Convert angular speed: ω = 2πN/60 = 2π(250)/60 ≈ 26.18 rad/s.','T = P/ω = 500,000/26.18.','T ≈ 19,099 N·m = 19.1 kN·m.'] },
    { topic:'Marine systems · hydrostatic pressure', difficulty:'Easy', prompt:'What is the gauge pressure 5 m below the free surface of seawater with specific weight 10.1 kN/m³?', choices:['10.1 kPa','25.25 kPa','50.5 kPa','101 kPa'], answer:2, steps:['Hydrostatic gauge pressure p = γh.','p = 10.1 kN/m³ × 5 m.','p = 50.5 kN/m² = 50.5 kPa.'] }
  ],
  'Mining Engineering': [
    { topic:'Mine ventilation · air quantity', difficulty:'Easy', prompt:'A mine airway has a cross-sectional area of 4 m² and average air velocity of 2.5 m/s. What is the air quantity?', choices:['1.6 m³/s','6.5 m³/s','10 m³/s','16 m³/s'], answer:2, steps:['Use Q = AV.','Q = 4 × 2.5.','Q = 10 m³/s.'] },
    { topic:'Mineral processing · recovery', difficulty:'Moderate', prompt:'A plant feeds 100 tonnes of valuable mineral and recovers 82 tonnes in concentrate. What is the recovery?', choices:['18%','72%','82%','122%'], answer:2, steps:['Recovery = recovered valuable mineral / valuable mineral fed × 100%.','Recovery = 82/100 × 100%.','Recovery = 82%.'] }
  ],
  'Metallurgical Engineering': [
    { topic:'Extractive metallurgy · mass balance', difficulty:'Moderate', prompt:'An ore feed of 500 kg contains 4% copper by mass. If 90% of the copper is recovered, how much copper is recovered?', choices:['9 kg','18 kg','20 kg','45 kg'], answer:1, steps:['Copper in feed = 500 × 0.04 = 20 kg.','Recovered copper = 20 × 0.90.','Recovered copper = 18 kg.'] },
    { topic:'Materials · heat treatment', difficulty:'Easy', prompt:'Which process generally involves heating steel into an appropriate austenitic range and cooling it rapidly to increase hardness?', choices:['Annealing','Normalizing','Quenching','Stress relieving'], answer:2, steps:['Quenching is rapid cooling from a suitable elevated temperature.','For hardenable steels, this can form martensite.','The exact temperature and medium depend on steel composition and section size; tempering is commonly used afterward to improve toughness.'] }
  ],
  'Sanitary Engineering': [
    { topic:'Water supply · flow rate', difficulty:'Easy', prompt:'A water treatment plant supplies 12,000 m³ in 24 hours. What is the average flow rate in m³/h?', choices:['250 m³/h','400 m³/h','500 m³/h','600 m³/h'], answer:2, steps:['Average flow = total volume / time.','Q = 12,000/24.','Q = 500 m³/h.'] },
    { topic:'Disinfection · chlorine dose', difficulty:'Moderate', prompt:'A water flow of 2,000 m³/day requires a chlorine dose of 2 mg/L. What chlorine mass is required per day, before accounting for demand or residual?', choices:['2 kg/day','4 kg/day','8 kg/day','20 kg/day'], answer:1, steps:['1 mg/L equals 1 g/m³, so 2 mg/L = 2 g/m³.','Mass = 2 g/m³ × 2,000 m³/day = 4,000 g/day.','Required applied mass = 4 kg/day. This is a dose calculation, not a residual or demand determination.'] }
  ],
  'Petroleum Engineering': [
    { topic:'Drilling fluids · hydrostatic pressure', difficulty:'Easy', prompt:'A drilling fluid has a density of 1,200 kg/m³. What hydrostatic pressure does it exert at 1,000 m depth? Use g = 9.81 m/s².', choices:['1.18 MPa','9.81 MPa','11.77 MPa','12.00 MPa'], answer:2, steps:['Use p = ρgh.','p = 1,200 × 9.81 × 1,000 Pa.','p = 11,772,000 Pa ≈ 11.77 MPa.'] },
    { topic:'Reservoir engineering · productivity index', difficulty:'Moderate', prompt:'A well produces 600 STB/day at a drawdown of 300 psi. What is its productivity index under the linear definition?', choices:['0.5 STB/day/psi','2 STB/day/psi','200 STB/day/psi','900 STB/day/psi'], answer:1, steps:['Productivity index J = production rate / drawdown.','J = 600/300.','J = 2 STB/day/psi.'] }
  ],
  'Materials Engineering': [
    { topic:'Materials mechanics · elastic strain', difficulty:'Easy', prompt:'A bar 2 m long elongates by 1 mm under load. What is its engineering strain?', choices:['0.00005','0.0005','0.005','0.05'], answer:1, steps:['Engineering strain ε = ΔL/L₀.','Convert 1 mm = 0.001 m.','ε = 0.001/2 = 0.0005 (dimensionless).'] },
    { topic:'Thermal properties · linear expansion', difficulty:'Moderate', prompt:'A 3 m steel member has α = 12 × 10⁻⁶ /°C and its temperature rises by 50°C. What is its free expansion?', choices:['0.18 mm','1.8 mm','18 mm','180 mm'], answer:1, steps:['Use ΔL = αL₀ΔT.','ΔL = (12 × 10⁻⁶)(3)(50) m.','ΔL = 0.0018 m = 1.8 mm.'] }
  ],
  'Nuclear Engineering': [
    { topic:'Nuclear physics · half-life', difficulty:'Easy', prompt:'A radionuclide has a half-life of 8 hours. What fraction of the original quantity remains after 24 hours?', choices:['1/2','1/4','1/8','1/16'], answer:2, steps:['Number of half-lives = 24/8 = 3.','Remaining fraction = (1/2)³.','The remaining fraction is 1/8 (12.5%).'] },
    { topic:'Radiation physics · energy conversion', difficulty:'Moderate', prompt:'A mass defect of 1.0 × 10⁻⁶ kg is converted to energy. Using c = 3.0 × 10⁸ m/s, what energy is released?', choices:['9 × 10⁶ J','9 × 10⁸ J','9 × 10¹⁰ J','9 × 10¹² J'], answer:2, steps:['Use Einstein’s relation E = mc².','E = (1.0 × 10⁻⁶)(3.0 × 10⁸)².','E = 9.0 × 10¹⁰ J.'] }
  ]
}

export default function EngineeringFieldPracticeBank({ fieldName }) {
  const questions = banks[fieldName] || []
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState({})
  const [showAll, setShowAll] = useState(false)
  const list = useMemo(() => questions, [fieldName])
  const current = list[index]
  const correct = list.filter((q, i) => checked[i] && answers[i] === q.answer).length
  const answered = Object.keys(checked).length
  if (!current) return null
  const choose = value => { setAnswers(old => ({ ...old, [index]: value })); setChecked(old => ({ ...old, [index]: false })) }
  const check = () => setChecked(old => ({ ...old, [index]: true }))
  const reset = () => { setIndex(0); setAnswers({}); setChecked({}); setShowAll(false) }
  return <section className="space-y-4 rounded-2xl border border-cyan-300/20 bg-[#101827] p-5">
    <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Original discipline practice</p><h2 className="mt-1 text-xl font-bold text-white">{fieldName} · Practice Bank</h2><p className="mt-2 text-sm leading-6 text-slate-400">Original learning questions with worked solutions. These are not represented as official past licensure examination questions.</p></div><div className="rounded-xl bg-black/20 px-3 py-2 text-right"><p className="text-xs text-slate-400">Score</p><p className="text-lg font-bold text-white">{correct}/{answered}</p></div></div>
    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400"><span>Question {index + 1} of {list.length}</span><span>{current.difficulty} · {current.topic}</span></div>
    <div className="rounded-xl border border-white/10 bg-black/15 p-4">
      <h3 className="text-sm font-semibold leading-6 text-white">{current.prompt}</h3>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{current.choices.map((choice, i) => <button key={choice} type="button" disabled={!!checked[index]} onClick={() => choose(i)} className={'rounded-xl border p-3 text-left text-sm ' + (checked[index] && i === current.answer ? 'border-emerald-300/40 bg-emerald-300/10 text-emerald-100' : answers[index] === i ? 'border-cyan-300/40 bg-cyan-300/10 text-white' : 'border-white/10 bg-white/[0.02] text-slate-300 hover:bg-white/5')}><span className="mr-2 font-semibold">{String.fromCharCode(65 + i)}.</span>{choice}</button>)}</div>
      <div className="mt-4 flex flex-wrap items-center gap-2"><button type="button" onClick={check} disabled={answers[index] === undefined || checked[index]} className="rounded-lg bg-cyan-300 px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-40">Check answer</button>{checked[index] && <span className={'inline-flex items-center gap-1 text-xs font-semibold ' + (answers[index] === current.answer ? 'text-emerald-300' : 'text-rose-300')}>{answers[index] === current.answer ? <CheckCircle2 size={14}/> : <XCircle size={14}/ >}{answers[index] === current.answer ? 'Correct' : 'Not quite'} · Answer {String.fromCharCode(65 + current.answer)}</span>}</div>
      {checked[index] && <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-[#0b1220] p-4"><p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">Worked solution</p><ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{current.steps.map(step => <li key={step}>{step}</li>)}</ol>{current.explanation && <p className="text-xs leading-5 text-amber-200/80">{current.explanation}</p>}</div>}
    </div>
    <div className="flex items-center justify-between gap-2"><button type="button" onClick={() => setIndex(i => Math.max(0, i - 1))} disabled={index === 0} className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 disabled:opacity-30"><ChevronLeft size={14}/>Previous</button><div className="flex gap-1.5">{list.map((q, i) => <button key={q.topic} type="button" aria-label={'Go to question ' + (i + 1)} onClick={() => setIndex(i)} className={'h-2.5 w-2.5 rounded-full ' + (index === i ? 'bg-cyan-300' : checked[i] ? 'bg-emerald-400' : 'bg-slate-600')}/>)}</div><button type="button" onClick={() => setIndex(i => Math.min(list.length - 1, i + 1))} disabled={index === list.length - 1} className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 disabled:opacity-30">Next<ChevronRight size={14}/></button></div>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3"><button type="button" onClick={() => setShowAll(v => !v)} className="text-xs text-cyan-200 hover:underline">{showAll ? 'Hide answer key' : 'View answer key'}</button><button type="button" onClick={reset} className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300"><RotateCcw size={13}/>Reset bank</button></div>
    {showAll && <div className="space-y-2">{list.map((q, i) => <div key={q.topic} className="rounded-lg border border-white/10 p-3 text-xs text-slate-300"><p className="font-semibold text-white">{i + 1}. {q.topic}</p><p className="mt-1">Correct answer: {String.fromCharCode(65 + q.answer)}. {q.choices[q.answer]}</p></div>)}</div>}
    <p className="text-[11px] leading-5 text-slate-500">These questions are independently authored educational exercises based on standard discipline fundamentals. For PRC-regulated pathways, verify the current official Table of Specifications and exam program. For other disciplines, use the relevant professional competency framework and applicable regulator or employer requirements.</p>
  </section>
}
