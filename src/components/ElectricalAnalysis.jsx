import { useState } from 'react'
import { Zap, Calculator, Info } from 'lucide-react'

const fmt=(v,d=5)=>Number(v).toLocaleString(undefined,{maximumFractionDigits:d})
const finite=(v,label)=>{const n=Number(v);if(!Number.isFinite(n))throw new Error(label+' must be a finite number.');return n}
const positive=(v,label)=>{const n=finite(v,label);if(n<=0)throw new Error(label+' must be greater than zero.');return n}

function FormulaDisplay({ value, className = '' }) {
  const tokens = String(value ?? '').split(/(\\s+)/)
  return <span className={`inline-flex flex-wrap items-center gap-x-1 gap-y-1 align-middle ${className}`}>
    {tokens.map((token, index) => {
      if (!token || /^\\s+$/.test(token)) return <span key={index}>{token}</span>
      const parts = token.split('/')
      if (parts.length === 2 && parts[0] && parts[1]) return <math key={index} className="eh-analysis-fraction"><mfrac><mrow><mi mathvariant="normal">{parts[0]}</mi></mrow><mrow><mi mathvariant="normal">{parts[1]}</mi></mrow></mfrac></math>
      return <span key={index}>{token}</span>
    })}
  </span>
}

export default function ElectricalAnalysis(){
 const [mode,setMode]=useState('DC series-parallel equivalent')
 const [v,setV]=useState({V:'24',R1:'100',R2:'220',R3:'330',R:'100',Rload:'1000',Vs:'230',f:'60',L:'0.1',C:'0.0001',P:'10',pf:'0.85',Vll:'400',eta:'90'})
 const [out,setOut]=useState(null),[error,setError]=useState('')
 const field=(k,label,u)=> <label className="block text-xs text-slate-400">{label} ({u})<input type="number" step="any" value={v[k]} onChange={e=>setV(s=>({...s,[k]:e.target.value}))} className="field-input mt-1 w-full"/></label>
 function solve(){setError('');setOut(null);try{let rows=[]
  if(mode==='DC series-parallel equivalent'){const V=positive(v.V,'Source voltage'),R1=positive(v.R1,'R1'),R2=positive(v.R2,'R2'),R3=positive(v.R3,'R3'),Req=R1+1/(1/R2+1/R3),I=V/Req;rows=[['Equivalent resistance',fmt(Req)+' Ω'],['Source current',fmt(I)+' A'],['Voltage across R1',fmt(I*R1)+' V'],['Voltage across parallel branch',fmt(V-I*R1)+' V'],['Power dissipated',fmt(V*I)+' W']]}
  else if(mode==='Voltage divider'){const Vs=positive(v.Vs,'Source voltage'),R=positive(v.R,'Series resistance'),Rl=positive(v.Rload,'Load resistance'),Vout=Vs*Rl/(R+Rl),I=Vs/(R+Rl);rows=[['Loaded output voltage',fmt(Vout)+' V'],['Circuit current',fmt(I)+' A'],['Load power',fmt(Vout*Vout/Rl)+' W'],['Divider ratio',fmt(Vout/Vs)] ]}
  else if(mode==='Series RLC impedance'){const R=positive(v.R,'Resistance'),L=finite(v.L,'Inductance'),C=positive(v.C,'Capacitance'),f=positive(v.f,'Frequency'),Vs=positive(v.Vs,'RMS source voltage');if(L<0)throw Error('Inductance cannot be negative.');const w=2*Math.PI*f,XL=w*L,XC=1/(w*C),X=XL-XC,Z=Math.hypot(R,X),I=Vs/Z,phi=Math.atan2(X,R);rows=[['Inductive reactance',fmt(XL)+' Ω'],['Capacitive reactance',fmt(XC)+' Ω'],['Net reactance',fmt(X)+' Ω'],['Impedance magnitude',fmt(Z)+' Ω'],['RMS current',fmt(I)+' A'],['Power factor',fmt(Math.cos(phi))],['Phase angle',fmt(phi*180/Math.PI)+'°'],['Real power',fmt(I*I*R)+' W']]}
  else {const P=positive(v.P,'Real power'),pf=positive(v.pf,'Power factor'),Vll=positive(v.Vll,'Line voltage'),eta=positive(v.eta,'Efficiency');if(pf>1||eta>100)throw Error('Power factor must be ≤ 1 and efficiency must be ≤ 100%.');const I=P*1000/(Math.sqrt(3)*Vll*pf*(eta/100));rows=[['Line current',fmt(I)+' A'],['Apparent input power',fmt(P/(eta/100)/pf)+' kVA'],['Input real power',fmt(P/(eta/100))+' kW'],['Power factor',fmt(pf)]]}
  setOut(rows)
 }catch(e){setError(e.message)}}
 return <section className="space-y-4"><header className="flex items-center gap-2"><Zap className="text-cyan-300"/><div><h2 className="text-lg font-semibold text-white">Electrical circuit analysis</h2><p className="text-sm text-slate-400">DC networks, loaded voltage dividers, series RLC circuits and three-phase power estimates.</p></div></header><article className="space-y-4 rounded-2xl border border-white/10 bg-[#101827] p-5"><label className="block text-xs text-slate-400">Analysis type<select value={mode} onChange={e=>{setMode(e.target.value);setOut(null);setError('')}} className="field-input mt-1 w-full"><option>DC series-parallel equivalent</option><option>Voltage divider</option><option>Series RLC impedance</option><option>Three-phase motor input current</option></select></label><div className="grid gap-3 sm:grid-cols-2">{mode==='DC series-parallel equivalent'?<>{field('V','Source voltage','V')}{field('R1','Series resistance R1','Ω')}{field('R2','Parallel resistance R2','Ω')}{field('R3','Parallel resistance R3','Ω')}</>:mode==='Voltage divider'?<>{field('Vs','Source voltage','V')}{field('R','Series resistance','Ω')}{field('Rload','Load resistance','Ω')}</>:mode==='Series RLC impedance'?<>{field('Vs','RMS source voltage','V')}{field('f','Frequency','Hz')}{field('R','Resistance','Ω')}{field('L','Inductance','H')}{field('C','Capacitance','F')}</>:<>{field('P','Rated output power','kW')}{field('pf','Power factor','0–1')}{field('Vll','Line-to-line voltage','V')}{field('eta','Motor efficiency','%')}</>}</div><button onClick={solve} className="flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950"><Calculator size={16}/> Calculate electrical result</button>{error&&<p role="alert" className="text-sm text-red-300">{error}</p>}</article>{out&&<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{out.map(([k,val])=><div key={k} className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3"><p className="text-xs text-slate-400">{k}</p><p className="mt-1 break-words font-semibold text-white">{val}</p></div>)}</div>}<p className="flex gap-2 rounded-lg border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-200"><Info size={15} className="shrink-0"/>Educational steady-state calculations. DC model assumes ideal sources and resistors. RLC uses sinusoidal RMS steady state and ideal components. Three-phase current assumes balanced load; input power is output power divided by efficiency. Not a protection, wiring or equipment selection approval.</p></section>
}
