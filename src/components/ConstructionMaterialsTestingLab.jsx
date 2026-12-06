import { useMemo, useState } from 'react'

const tests = [
  {id:'sieve',name:'Sieve Analysis',formula:'% retained = (mass retained / total mass) × 100',fields:[['data','Sieve data (opening mm, retained mass g)','4.75, 25\n2.36, 80\n1.18, 150\n0.6, 220\n0.3, 180\n0.15, 100\n0.075, 35\n0, 10']],kind:'sieve'},
  {id:'gravity',name:'Aggregate Specific Gravity & Absorption',formula:'Bulk SG(OD) = A / (B − C); Absorption = [(B − A) / A] × 100',fields:[['A','Oven-dry mass A (g)','2000'],['B','SSD mass B (g)','2040'],['C','Submerged mass C (g)','1250']],kind:'gravity'},
  {id:'unit',name:'Aggregate Unit Weight & Voids',formula:'Unit weight = net aggregate mass / measure volume',fields:[['empty','Empty measure mass (kg)','3.2'],['full','Measure + aggregate mass (kg)','18.5'],['volume','Measure volume (L)','10'],['sg','Bulk specific gravity (SSD, optional)','2.65']],kind:'unit'},
  {id:'cement',name:'Cement Fineness by Sieve',formula:'Fineness residue (%) = retained cement mass / original sample mass × 100',fields:[['sample','Original cement sample mass (g)','100'],['retained','Mass retained on specified sieve (g)','4.5']],kind:'cement'},
  {id:'wood',name:'Wood Moisture Content',formula:'MC (%) = [(wet mass − oven-dry mass) / oven-dry mass] × 100',fields:[['wet','Initial / wet mass (g)','125'],['dry','Oven-dry mass (g)','100']],kind:'wood'},
  {id:'setting',name:'Cement Setting Time Tracker',formula:'Elapsed setting time = observation time − time of water addition',fields:[['start','Time of water addition (HH:MM)','09:00'],['initial','Initial-set observation time (HH:MM)','13:15'],['final','Final-set observation time (HH:MM, optional)','15:30']],kind:'setting'},
  {id:'slump',name:'Concrete Slump Test',formula:'Slump = original cone height − height of slumped concrete',fields:[['cone','Cone height (mm)','300'],['height','Concrete height after lifting cone (mm)','220'],['shape','Observed slump shape (true / shear / collapse)','true']],kind:'slump'},
  {id:'compression',name:'Concrete Compressive Strength',formula:'fᶜ = P / A; cylinder area A = πd² / 4',fields:[['load','Maximum load (kN)','650'],['diameter','Specimen diameter (mm)','150'],['count','Number of specimens in group (for average)','1']],kind:'compression'}
]

function solve(test,v){
 const n=k=>Number(v[k])
 if(test.kind==='sieve'){
  const rows=v.data.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map(x=>x.split(/[,;\s]+/).map(Number))
  if(rows.length<2||rows.some(r=>r.length!==2||!r.every(Number.isFinite)||r[0]<0||r[1]<0))throw Error('Enter at least two rows as sieve opening (mm), retained mass (g), using nonnegative values.')
  const total=rows.reduce((s,r)=>s+r[1],0);if(total<=0)throw Error('Total retained mass must be greater than zero.')
  let cumulative=0;const table=rows.map(([opening,mass])=>{const pct=mass/total*100;cumulative+=pct;return {opening,mass,pct,cumulative,passing:100-cumulative}})
  const fm=table.filter(r=>r.opening>=0.15).reduce((s,r)=>s+r.cumulative,0)/100
  return {headline:total.toFixed(2)+' g total recovered',unit:'Sieve analysis results',rows:table,steps:['Total mass = '+total.toFixed(3)+' g','Percentage retained = individual retained mass / total recovered mass × 100','Cumulative retained and percentage passing are calculated from the entered sieve order.','Estimated fineness modulus (sieves entered at or above 0.15 mm): '+fm.toFixed(3)],note:'Enter sieves from largest to smallest opening and include the pan as opening 0. Check mass loss against the original sample mass. Fineness modulus is only meaningful when the prescribed standard sieve series is used; this display uses the entered rows.'}
 }
 if(test.kind==='gravity'){
  const [A,B,C]=['A','B','C'].map(n);if(A<=0||B<=C||C<=0||B<A)throw Error('Check masses: A must be positive, B must be at least A, and B must exceed C.')
  return {headline:'Bulk SG (OD): '+(A/(B-C)).toFixed(3),unit:'Specific gravity and absorption',steps:['Bulk specific gravity (OD) = A / (B − C) = '+(A/(B-C)).toFixed(4),'Bulk specific gravity (SSD) = B / (B − C) = '+(B/(B-C)).toFixed(4),'Apparent specific gravity = A / (A − C) = '+(A/(A-C)).toFixed(4),'Water absorption = [(B − A) / A] × 100 = '+((B-A)/A*100).toFixed(3)+'%'],note:'Uses the saturated-surface-dry basket method mass definitions: A = oven-dry mass in air, B = SSD mass in air, C = apparent mass in water. Use the correct aggregate-specific test method and conditioning procedure.'}
 }
 if(test.kind==='unit'){
  const net=n('full')-n('empty'),vol=n('volume');if(net<=0||vol<=0)throw Error('Net aggregate mass and measure volume must be positive.')
  const uw=net/(vol/1000),sg=n('sg'),voids=sg>0?(1-uw/(sg*1000))*100:null
  return {headline:uw.toFixed(2)+' kg/m³',unit:'Aggregate unit weight',steps:['Net aggregate mass = '+net.toFixed(3)+' kg','Unit weight = '+net.toFixed(3)+' / '+(vol/1000).toFixed(5)+' = '+uw.toFixed(2)+' kg/m³',...(voids===null?[]:['Voids = [1 − unit weight / (SG × water density)] × 100 = '+voids.toFixed(2)+'%'])],note:'Use a calibrated measure and the specified rodding, jigging, or shoveling procedure. Void content is an estimate and requires a compatible bulk specific gravity and moisture basis.'}
 }
 if(test.kind==='cement'){
  if(n('sample')<=0||n('retained')<0||n('retained')>n('sample'))throw Error('Sample mass must be positive and retained mass must be between zero and sample mass.')
  const p=n('retained')/n('sample')*100;return {headline:p.toFixed(2)+'% retained',unit:'Cement sieve residue',steps:['Residue = '+n('retained')+' / '+n('sample')+' × 100 = '+p.toFixed(3)+'%','Percentage passing = '+(100-p).toFixed(3)+'%'],note:'This is a mass-based sieve residue calculation only. Identify the specified sieve, sample preparation, air-jet or manual procedure, and acceptance limit from the governing cement test standard.'}
 }
 if(test.kind==='wood'){
  if(n('dry')<=0||n('wet')<n('dry'))throw Error('Oven-dry mass must be positive and initial mass cannot be less than oven-dry mass.')
  const mc=(n('wet')-n('dry'))/n('dry')*100;return {headline:mc.toFixed(2)+'% moisture content',unit:'Wood moisture content',steps:['Mass of water = '+(n('wet')-n('dry')).toFixed(3)+' g','MC = [('+n('wet')+' − '+n('dry')+') / '+n('dry')+'] × 100 = '+mc.toFixed(3)+'%'],note:'Oven-dry basis. Follow the applicable wood moisture test method for oven temperature, drying intervals, specimen preparation, and constant-mass criteria.'}
 }
 if(test.kind==='setting'){
  const parse=t=>{if(!/^([01]?\d|2[0-3]):[0-5]\d$/.test(t))throw Error('Enter times using 24-hour HH:MM format.');const [h,m]=t.split(':').map(Number);return h*60+m}
  const start=parse(v.start),initial=parse(v.initial),diff=(a,b)=>(a-b+1440)%1440,init=diff(initial,start),final=v.final.trim()?diff(parse(v.final),start):null
  if(init===0||(final!==null&&final<init))throw Error('Initial set must be after water addition; final set must not precede initial set.')
  return {headline:init+' minutes to initial set',unit:'Setting time observations',steps:['Initial setting time = '+init+' min ('+(init/60).toFixed(2)+' h) after water addition',...(final===null?[]:['Final setting time = '+final+' min ('+(final/60).toFixed(2)+' h) after water addition'])],note:'This is an elapsed-time tracker, not an automatic Vicat penetration determination. Record the actual penetration observations and apply the exact initial/final set criteria in the governing standard. Times crossing midnight are supported.'}
 }
 if(test.kind==='slump'){
  if(n('cone')<=0||n('height')<0||n('height')>n('cone'))throw Error('Enter a positive cone height and a measured concrete height between zero and cone height.')
  const slump=n('cone')-n('height');return {headline:slump.toFixed(1)+' mm slump',unit:'Concrete consistency observation',steps:['Slump = '+n('cone')+' − '+n('height')+' = '+slump.toFixed(1)+' mm','Observed shape: '+v.shape],note:'Report the measured slump and observed shape. A shear or collapse result may indicate an invalid/nonrepresentative test and should be handled according to the applicable method. Slump is not a direct strength measurement.'}
 }
 if(test.kind==='compression'){
  if(n('load')<=0||n('diameter')<=0||!Number.isInteger(n('count'))||n('count')<1)throw Error('Load and diameter must be positive; specimen count must be a positive whole number.')
  const area=Math.PI*n('diameter')**2/4,stress=n('load')*1000/area
  return {headline:stress.toFixed(2)+' MPa',unit:'Compressive strength',steps:['Cross-sectional area = π × '+n('diameter')+'² / 4 = '+area.toFixed(2)+' mm²','Maximum load = '+n('load')+' kN = '+(n('load')*1000).toFixed(2)+' N','Compressive strength = P / A = '+stress.toFixed(3)+' MPa','Specimens entered for group average: '+n('count')],note:'Single-specimen result based on a circular cylinder and its measured diameter. Enter each specimen separately to calculate a group average; apply the correct cylinder/cube geometry, loading rate, end preparation, age, and acceptance criteria from the specified test method.'}
 }
}

export default function ConstructionMaterialsTestingLab(){
 const [active,setActive]=useState('sieve')
 const [values,setValues]=useState(()=>Object.fromEntries(tests.flatMap(t=>t.fields.map(([k,,v])=>[t.id+'|'+k,v]))))
 const [result,setResult]=useState(null),[error,setError]=useState('')
 const test=tests.find(t=>t.id===active)
 const current=useMemo(()=>Object.fromEntries(test.fields.map(([k])=>[k,values[test.id+'|'+k]??''])),[test,values])
 function calculate(){try{setError('');setResult(solve(test,current))}catch(e){setResult(null);setError(e.message)}}
 function exportReport(){if(!result)return;const lines=[test.name,test.formula,...result.steps,result.note];const blob=new Blob([lines.join('\n')],{type:'text/plain'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=test.id+'-laboratory-result.txt';a.click();URL.revokeObjectURL(url)}
 return <div className="space-y-5 min-w-0">
  <header><p className="text-xs font-semibold uppercase tracking-[.18em] text-cyan-300">Construction Materials and Testing 1</p><h2 className="mt-1 text-2xl font-bold text-white">Materials Testing · Phase 1</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">Interactive calculation worksheets for aggregate, cement, wood, and concrete tests. Enter your measured laboratory data to calculate results with formulas, units, and method notes.</p></header>
  <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">{tests.map(t=><button key={t.id} onClick={()=>{setActive(t.id);setResult(null);setError('')}} className={'min-h-14 rounded-xl border px-3 py-3 text-left text-sm font-medium transition '+(active===t.id?'border-cyan-300/40 bg-cyan-300/10 text-cyan-100':'border-white/10 bg-[#101827] text-slate-300 hover:bg-white/5')}>{t.name}</button>)}</div>
  <div className="grid min-w-0 gap-4 lg:grid-cols-2">
   <section className="min-w-0 rounded-2xl border border-white/10 bg-[#101827] p-4 sm:p-5"><div className="flex items-center justify-between gap-2"><h3 className="font-semibold text-white">{test.name}</h3><button onClick={()=>{setValues(old=>({...old,...Object.fromEntries(test.fields.map(([k,,v])=>[test.id+'|'+k,v]))}));setResult(null);setError('')}} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300">Reset</button></div><div className="mt-3 rounded-xl bg-black/20 p-3"><p className="text-[11px] uppercase tracking-wide text-slate-500">Governing relationship</p><p className="mt-1 break-words font-mono text-sm leading-6 text-cyan-200">{test.formula}</p></div>
    <div className="mt-4 space-y-3">{test.fields.map(([key,label])=><label key={key} className="block min-w-0 text-xs text-slate-400">{label}{key==='data'?<textarea rows={8} value={current[key]} onChange={e=>setValues(old=>({...old,[test.id+'|'+key]:e.target.value}))} className="field-input mt-1 w-full resize-y font-mono text-sm"/>:<input type={key==='start'||key==='initial'||key==='final'?'text':'number'} step="any" value={current[key]} onChange={e=>setValues(old=>({...old,[test.id+'|'+key]:e.target.value}))} className="field-input mt-1 w-full"/>}</label>)}
    {test.kind==='slump'&&<label className="block text-xs text-slate-400">Slump shape<select value={current.shape} onChange={e=>setValues(old=>({...old,[test.id+'|shape']:e.target.value}))} className="field-input mt-1 w-full"><option value="true">True slump</option><option value="shear">Shear slump</option><option value="collapse">Collapse slump</option></select></label>}
    <button onClick={calculate} className="min-h-12 w-full rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300">Calculate laboratory result</button>
    {error&&<p role="alert" className="rounded-lg border border-rose-400/20 bg-rose-400/5 p-3 text-sm text-rose-300">{error}</p>}
   </section>
   <section className="min-w-0 space-y-4"><div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/5 p-5"><p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">Calculated result</p>{result?<><p className="mt-3 break-words text-2xl font-bold text-white">{result.headline}</p><p className="mt-1 text-xs text-slate-400">{result.unit}</p></>:<p className="mt-3 text-sm text-slate-400">Enter your measurements and calculate to see the laboratory result.</p>}</div>
    {result&&<div className="rounded-2xl border border-white/10 bg-[#101827] p-4"><h3 className="font-semibold text-white">Calculation and interpretation</h3><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{result.steps.map((s,i)=><li key={i}>{s}</li>)}</ol>{result.rows&&<div className="mt-4 overflow-x-auto"><table className="w-full min-w-[540px] text-xs"><thead className="text-left text-slate-400"><tr>{['Opening (mm)','Retained (g)','% retained','Cumulative %','% passing'].map(x=><th key={x} className="px-2 py-2">{x}</th>)}</tr></thead><tbody>{result.rows.map((r,i)=><tr key={i} className="border-t border-white/10 text-slate-200"><td className="px-2 py-2">{r.opening}</td><td className="px-2 py-2">{r.mass.toFixed(2)}</td><td className="px-2 py-2">{r.pct.toFixed(2)}</td><td className="px-2 py-2">{r.cumulative.toFixed(2)}</td><td className="px-2 py-2">{r.passing.toFixed(2)}</td></tr>)}</tbody></table></div>}<p className="mt-4 rounded-lg bg-amber-300/5 p-3 text-xs leading-5 text-amber-100/80">{result.note}</p><button onClick={exportReport} className="mt-3 min-h-10 rounded-lg border border-white/10 px-3 py-2 text-xs text-cyan-200">Export result report</button></div>}
   </section>
  </div>
  <p className="rounded-xl border border-amber-300/15 bg-amber-300/5 p-3 text-xs leading-5 text-amber-100/70">Educational laboratory aid only. These worksheets do not replace the prescribed ASTM, AASHTO, PNS, or DPWH test method. Confirm the applicable standard and edition, specimen conditioning, equipment calibration, reporting precision, and acceptance criteria before interpreting results.</p>
 </div>
}
