import { useMemo, useState } from 'react'
import { BookOpenCheck, Calculator, CheckCircle2, ClipboardList, Lightbulb, RotateCcw } from 'lucide-react'

const make = (title, formula, unit, fields, calc, given, substitution, note) => ({
  title, formula, unit, fields, calc, given, substitution, note
})
const problemBank = {
  'Civil Engineering': [
    make('Normal stress in an axially loaded member','σ = P / A','MPa',[['p','Axial load P (kN)',100],['a','Area A (mm²)',5000]],v=>v.p*1000/v.a,v=>'P = '+v.p+' kN = '+v.p*1000+' N; A = '+v.a+' mm²',v=>'σ = '+(v.p*1000)+' / '+v.a,'N/mm² is numerically equal to MPa.'),
    make('Rectangular concrete volume','V = L × B × H','m³',[['l','Length (m)',5],['b','Width (m)',3],['h','Depth (m)',0.2]],v=>v.l*v.b*v.h,v=>'L = '+v.l+' m; B = '+v.b+' m; H = '+v.h+' m',v=>'V = '+v.l+' × '+v.b+' × '+v.h,'Geometric volume only; account for waste and construction conditions separately.')
  ],
  'Mechanical Engineering': [
    make('Shaft power','P = 2πNT / 60','W',[['n','Speed N (rpm)',1200],['t','Torque T (N·m)',50]],v=>2*Math.PI*v.n*v.t/60,v=>'N = '+v.n+' rpm; T = '+v.t+' N·m',v=>'P = 2π('+v.n+')('+v.t+') / 60','Mechanical power transmitted by a rotating shaft.'),
    make('Heat transfer with constant specific heat','Q = mcΔT','kJ',[['m','Mass m (kg)',5],['c','Specific heat c (kJ/kg·K)',4.18],['dt','Temperature change ΔT (K)',20]],v=>v.m*v.c*v.dt,v=>'m = '+v.m+' kg; c = '+v.c+' kJ/kg·K; ΔT = '+v.dt+' K',v=>'Q = '+v.m+'('+v.c+')('+v.dt+')','Assumes constant specific heat and no phase change.')
  ],
  'Electrical Engineering': [
    make('Ohm’s law','V = IR','V',[['i','Current I (A)',2],['r','Resistance R (Ω)',12]],v=>v.i*v.r,v=>'I = '+v.i+' A; R = '+v.r+' Ω',v=>'V = '+v.i+' × '+v.r,'For a linear resistive element under the stated operating conditions.'),
    make('Single-phase real power','P = VI cos φ','W',[['v','Voltage V (V)',230],['i','Current I (A)',5],['pf','Power factor',0.9]],v=>v.v*v.i*v.pf,v=>'V = '+v.v+' V; I = '+v.i+' A; PF = '+v.pf,v=>'P = '+v.v+'('+v.i+')('+v.pf+')','Use RMS voltage and current for sinusoidal steady-state calculations.')
  ],
  'Electronics Engineering': [
    make('Non-inverting op-amp gain','Av = 1 + Rf / R1','V/V',[['rf','Feedback resistance Rf (kΩ)',10],['r1','Resistance R1 (kΩ)',2]],v=>1+v.rf/v.r1,v=>'Rf = '+v.rf+' kΩ; R1 = '+v.r1+' kΩ',v=>'Av = 1 + '+v.rf+' / '+v.r1,'Assumes an ideal op-amp operating within its supply rails and bandwidth.'),
    make('Capacitive reactance','Xc = 1 / (2πfC)','Ω',[['f','Frequency f (Hz)',60],['c','Capacitance C (µF)',100]],v=>1/(2*Math.PI*v.f*v.c*1e-6),v=>'f = '+v.f+' Hz; C = '+v.c+' µF = '+v.c*1e-6+' F',v=>'Xc = 1 / [2π('+v.f+')('+v.c*1e-6+')]','Reactance magnitude for an ideal capacitor.')
  ],
  'Computer Engineering': [
    make('Binary to decimal conversion','Decimal = Σ(bit × 2position)','decimal',[['bits','Unsigned binary value (enter digits)',101101]],v=>/^[01]+$/.test(String(Math.trunc(v.bits)))?parseInt(String(Math.trunc(v.bits)),2):NaN,v=>'Binary input = '+String(Math.trunc(v.bits)),v=>'Convert the base-2 value to base 10 by summing each bit times its positional power of 2.','Enter only a whole-number binary sequence containing 0 and 1.'),
    make('Nyquist minimum sampling rate','fs ≥ 2fmax','samples/s',[['f','Maximum signal frequency (Hz)',4000]],v=>2*v.f,v=>'fmax = '+v.f+' Hz',v=>'fs ≥ 2('+v.f+')','A practical design needs anti-alias filtering and a sampling margin.')
  ],
  'Chemical Engineering': [
    make('Ideal gas law: pressure','P = nRT / V','kPa',[['n','Amount n (mol)',2],['t','Temperature T (K)',300],['v','Volume V (L)',10]],v=>v.n*8.314462618*v.t/v.v,v=>'n = '+v.n+' mol; T = '+v.t+' K; V = '+v.v+' L',v=>'P = ('+v.n+')(8.314)('+v.t+') / '+v.v,'Assumes ideal-gas behavior. R = 8.314 kPa·L/(mol·K).'),
    make('Mass fraction','wA = mA / mtotal','fraction',[['a','Component A mass (kg)',20],['total','Total mixture mass (kg)',100]],v=>v.a/v.total,v=>'mA = '+v.a+' kg; mtotal = '+v.total+' kg',v=>'wA = '+v.a+' / '+v.total,'Multiply the fraction by 100 to express mass percent.')
  ],
  'Industrial Engineering': [
    make('Production rate','Rate = output / time','units/h',[['q','Units produced',480],['t','Production time (h)',8]],v=>v.q/v.t,v=>'Output = '+v.q+' units; time = '+v.t+' h',v=>'Rate = '+v.q+' / '+v.t,'Average production rate over the entered time interval.'),
    make('Overall equipment effectiveness','OEE = Availability × Performance × Quality','%',[['a','Availability (%)',90],['p','Performance (%)',95],['q','Quality (%)',98]],v=>v.a*v.p*v.q/10000,v=>'Availability = '+v.a+'%; Performance = '+v.p+'%; Quality = '+v.q+'%',v=>'OEE = ('+v.a+'/100)('+v.p+'/100)('+v.q+'/100) × 100%','Each input must be a percentage from 0 to 100.')
  ],
  'Geodetic Engineering': [
    make('Horizontal distance between coordinates','d = √[(E2−E1)² + (N2−N1)²]','m',[['e1','Easting 1 (m)',100],['n1','Northing 1 (m)',200],['e2','Easting 2 (m)',160],['n2','Northing 2 (m)',280]],v=>Math.hypot(v.e2-v.e1,v.n2-v.n1),v=>'ΔE = '+(v.e2-v.e1)+' m; ΔN = '+(v.n2-v.n1)+' m',v=>'d = √[('+(v.e2-v.e1)+')² + ('+(v.n2-v.n1)+')²]','Use coordinates in the same projected coordinate reference system.')
  ],
  'Agricultural and Biosystems Engineering': [
    make('Irrigation discharge','Q = A × v','m³/s',[['a','Flow area A (m²)',0.08],['v','Mean velocity v (m/s)',1.2]],v=>v.a*v.v,v=>'A = '+v.a+' m²; v = '+v.v+' m/s',v=>'Q = '+v.a+' × '+v.v,'Assumes average velocity is representative of the flow section.')
  ],
  'Aerospace Engineering': [
    make('Aerodynamic lift','L = ½ρV²SCᴸ','N',[['rho','Air density (kg/m³)',1.225],['speed','Air speed (m/s)',50],['area','Wing area (m²)',16],['cl','Lift coefficient',0.8]],v=>0.5*v.rho*v.speed*v.speed*v.area*v.cl,v=>'ρ = '+v.rho+' kg/m³; V = '+v.speed+' m/s; S = '+v.area+' m²; CL = '+v.cl,v=>'L = 0.5('+v.rho+')('+v.speed+')²('+v.area+')('+v.cl+')','Use a lift coefficient appropriate to the aircraft configuration and flight condition.')
  ],
  'Biomedical Engineering': [
    make('Minimum sampling frequency','fs ≥ 2fmax','Hz',[['f','Highest signal frequency (Hz)',100]],v=>2*v.f,v=>'fmax = '+v.f+' Hz',v=>'fs ≥ 2('+v.f+')','Theoretical lower bound only, not a complete medical-device design specification.')
  ],
  'Environmental Engineering': [
    make('Pollutant removal efficiency','η = (Cin − Cout) / Cin × 100%','%',[['i','Influent concentration (mg/L)',120],['o','Effluent concentration (mg/L)',20]],v=>(v.i-v.o)/v.i*100,v=>'Cin = '+v.i+' mg/L; Cout = '+v.o+' mg/L',v=>'η = ('+v.i+' − '+v.o+') / '+v.i+' × 100%','Assumes representative influent and effluent samples.')
  ],
  'Geological Engineering': [
    make('Slope angle from rise and run','θ = tan⁻¹(rise / run)','°',[['rise','Vertical rise (m)',3],['run','Horizontal run (m)',10]],v=>Math.atan(v.rise/v.run)*180/Math.PI,v=>'Rise = '+v.rise+' m; run = '+v.run+' m',v=>'θ = tan⁻¹('+v.rise+' / '+v.run+')','Geometric slope angle only; it is not a slope-stability factor of safety.')
  ],
  'Marine Engineering': [
    make('Power transmitted by shaft','P = 2πNT / 60','W',[['n','Rotational speed (rpm)',120],['t','Torque (N·m)',5000]],v=>2*Math.PI*v.n*v.t/60,v=>'N = '+v.n+' rpm; T = '+v.t+' N·m',v=>'P = 2π('+v.n+')('+v.t+') / 60','Mechanical shaft power before drivetrain losses.')
  ],
  'Mining Engineering': [
    make('Mine airway volumetric flow','Q = A × v','m³/s',[['a','Airway area (m²)',8],['v','Air velocity (m/s)',2.5]],v=>v.a*v.v,v=>'A = '+v.a+' m²; v = '+v.v+' m/s',v=>'Q = '+v.a+' × '+v.v,'A basic flow calculation only; ventilation design requires applicable safety standards and network analysis.')
  ],
  'Metallurgical Engineering': [
    make('Metal recovery','R = (product mass × product grade) / (feed mass × feed grade) × 100%','%',[['pm','Product mass (kg)',80],['pg','Product grade (%)',90],['fm','Feed mass (kg)',200],['fg','Feed grade (%)',40]],v=>v.pm*v.pg/(v.fm*v.fg)*100,v=>'Product = '+v.pm+' kg at '+v.pg+'%; feed = '+v.fm+' kg at '+v.fg+'%',v=>'R = ('+v.pm+' × '+v.pg+') / ('+v.fm+' × '+v.fg+') × 100%','Keep product and feed grades on the same basis.')
  ],
  'Sanitary Engineering': [
    make('Hydraulic detention time','t = V / Q','h',[['v','Tank volume (m³)',500],['q','Flow rate (m³/h)',50]],v=>v.v/v.q,v=>'V = '+v.v+' m³; Q = '+v.q+' m³/h',v=>'t = '+v.v+' / '+v.q,'Nominal detention time; actual hydraulics may differ due to short-circuiting and dead zones.')
  ],
  'Petroleum Engineering': [
    make('Hydrostatic pressure in a fluid column','p = ρgh','kPa',[['rho','Fluid density (kg/m³)',1000],['h','True vertical depth (m)',1500]],v=>v.rho*9.80665*v.h/1000,v=>'ρ = '+v.rho+' kg/m³; g = 9.80665 m/s²; h = '+v.h+' m',v=>'p = '+v.rho+'(9.80665)('+v.h+') / 1000','Assumes a static, uniform-density fluid column.')
  ],
  'Materials Engineering': [
    make('Linear thermal expansion','ΔL = αL₀ΔT','m',[['alpha','Expansion coefficient α (1/K)',0.000012],['l','Original length L₀ (m)',2],['dt','Temperature change ΔT (K)',80]],v=>v.alpha*v.l*v.dt,v=>'α = '+v.alpha+' 1/K; L₀ = '+v.l+' m; ΔT = '+v.dt+' K',v=>'ΔL = '+v.alpha+'('+v.l+')('+v.dt+')','Assumes free expansion and a constant coefficient over the temperature interval.')
  ],
  'Nuclear Engineering': [
    make('Radioactive decay remaining quantity','N = N₀(½)^(t / T½)','same as initial quantity',[['n','Initial quantity N₀',1000],['t','Elapsed time',12],['half','Half-life T½ (same time unit)',4]],v=>v.n*Math.pow(0.5,v.t/v.half),v=>'N₀ = '+v.n+'; t = '+v.t+'; T½ = '+v.half,v=>'N = '+v.n+'(½)^('+v.t+' / '+v.half+')','Use consistent time units. This ideal decay equation is not a radiation-safety assessment.')
  ]
}

export default function EngineeringProblemSolver() {
  const disciplines = Object.keys(problemBank)
  const [discipline,setDiscipline] = useState(disciplines[0])
  const [problemIndex,setProblemIndex] = useState(0)
  const [values,setValues] = useState({})
  const [showSteps,setShowSteps] = useState(true)
  const problem = problemBank[discipline][problemIndex]
  const current = useMemo(()=>Object.fromEntries(problem.fields.map(([key,,initial])=>[key,Number(values[discipline+'|'+problem.title+'|'+key] ?? initial)])),[discipline,problem,values])
  const result = problem.calc(current)
  const invalid = Object.values(current).some(value=>!Number.isFinite(value)) || !Number.isFinite(result) || (problem.fields.some(([key])=>['a','r','v','q','run','half','total','fm','fg','i'].includes(key) && current[key]===0))
  function reset(){setValues(old=>{const next={...old};problem.fields.forEach(([key])=>delete next[discipline+'|'+problem.title+'|'+key]);return next})}
  function changeDiscipline(next){setDiscipline(next);setProblemIndex(0)}
  const stepRows = [['Given',problem.given(current)],['Required','Determine '+problem.title+'.'],['Formula',problem.formula],['Substitution',problem.substitution(current)]]
  return <div className="space-y-6">
    <header><p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">All engineering fields</p><h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Engineering Problem Solver</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">Solve selected engineering problems with a clear Given, Required, Formula, Substitution, and Final Answer format.</p></header>
    <div className="grid gap-4 rounded-2xl border border-white/10 bg-[#101827] p-4 sm:grid-cols-2">
      <label className="text-xs font-medium text-slate-400">Engineering discipline<select value={discipline} onChange={e=>changeDiscipline(e.target.value)} className="field-input mt-2 w-full">{disciplines.map(item=><option key={item}>{item}</option>)}</select></label>
      <label className="text-xs font-medium text-slate-400">Problem type<select value={problemIndex} onChange={e=>setProblemIndex(Number(e.target.value))} className="field-input mt-2 w-full">{problemBank[discipline].map((item,index)=><option value={index} key={item.title}>{item.title}</option>)}</select></label>
    </div>
    <div className="grid gap-5 xl:grid-cols-[1.05fr_.95fr]">
      <section className="rounded-2xl border border-white/10 bg-[#101827] p-5">
        <div className="mb-4 flex items-center justify-between gap-3"><div className="flex items-center gap-2"><Calculator className="text-cyan-300" size={19}/><h2 className="font-semibold text-white">Problem inputs</h2></div><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 hover:bg-white/5"><RotateCcw size={14}/>Reset</button></div>
        <h3 className="mb-3 text-base font-semibold text-white">{problem.title}</h3><div className="mb-4 rounded-xl bg-black/20 p-4"><p className="text-xs text-slate-500">Governing equation</p><p className="mt-1 font-mono text-lg text-cyan-200">{problem.formula}</p></div>
        <div className="grid gap-3 sm:grid-cols-2">{problem.fields.map(([key,label,initial])=><label key={key} className="text-xs text-slate-400">{label}<input type="number" step="any" value={values[discipline+'|'+problem.title+'|'+key] ?? initial} onChange={e=>setValues(old=>({...old,[discipline+'|'+problem.title+'|'+key]:e.target.value}))} className="field-input mt-1 w-full"/></label>)}</div>
        <div className="mt-5 flex items-start gap-2 rounded-xl border border-amber-300/10 bg-amber-300/5 p-3 text-xs leading-5 text-amber-100/80"><Lightbulb size={16} className="mt-0.5 shrink-0"/>Check that all values use the units shown. The solver covers selected foundational equations, not complete design procedures.</div>
      </section>
      <section className="space-y-4">
        <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/5 p-5"><div className="flex items-center gap-2 text-cyan-200"><CheckCircle2 size={18}/><h2 className="font-semibold">Final answer</h2></div><p className="mt-4 break-words text-3xl font-bold text-white">{invalid?'Check your inputs':result.toLocaleString(undefined,{maximumFractionDigits:6})+' '+problem.unit}</p><p className="mt-2 text-xs text-slate-400">Calculated from the selected equation and your current inputs.</p></div>
        <div className="rounded-2xl border border-white/10 bg-[#101827] p-5"><button type="button" onClick={()=>setShowSteps(v=>!v)} className="flex w-full items-center justify-between gap-3 text-left"><span className="flex items-center gap-2 font-semibold text-white"><ClipboardList size={18} className="text-cyan-300"/>Step-by-step solution</span><span className="text-xs text-cyan-300">{showSteps?'Hide':'Show'}</span></button>{showSteps&&<div className="mt-4 space-y-4">{stepRows.map(([heading,body],index)=><div key={heading} className="flex gap-3"><div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-300/10 text-xs font-bold text-cyan-200">{index+1}</div><div><p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">{heading}</p><p className="mt-1 break-words text-sm leading-6 text-slate-300">{body}</p></div></div>)}<div className="rounded-xl bg-black/20 p-3"><p className="text-xs font-semibold text-slate-300">Engineering note</p><p className="mt-1 text-xs leading-5 text-slate-400">{problem.note}</p></div></div>}</div>
      </section>
    </div>
    <div className="rounded-xl border border-white/10 p-4 text-xs leading-5 text-slate-500"><BookOpenCheck size={15} className="mr-2 inline text-cyan-300"/>Educational reference only. Confirm assumptions, significant figures, material properties, boundary conditions, local codes, and safety standards before applying results in practice.</div>
  </div>
}
