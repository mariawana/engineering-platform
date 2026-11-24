import { useState } from 'react'
import { MapPinned, Ruler, FileDown } from 'lucide-react'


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

export default function SurveyingAnalysis() {
  const [startE,setStartE]=useState('500000')
  const [startN,setStartN]=useState('1000000')
  const [rows,setRows]=useState('100, 45\n80, 135\n100, 225\n80, 315')
  const [result,setResult]=useState(null)
  const [error,setError]=useState('')
  function adjust() {
    setError(''); setResult(null)
    try {
      const E=Number(startE),N=Number(startN)
      const legs=rows.trim().split(/\n+/).map((line,i)=>{
        const values=line.trim().split(/[ ,;]+/).map(Number)
        if(values.length!==2||values.some(v=>!Number.isFinite(v))||values[0]<=0) throw new Error('Leg '+(i+1)+': enter a positive length and a finite azimuth in degrees.')
        return {length:values[0],azimuth:((values[1]%360)+360)%360}
      })
      if(!Number.isFinite(E)||!Number.isFinite(N)||legs.length<2) throw new Error('Enter valid starting coordinates and at least two traverse legs.')
      const perimeter=legs.reduce((sum,leg)=>sum+leg.length,0)
      const raw=legs.map(leg=>({ ...leg, departure:leg.length*Math.sin(leg.azimuth*Math.PI/180), latitude:leg.length*Math.cos(leg.azimuth*Math.PI/180) }))
      const sumDep=raw.reduce((sum,leg)=>sum+leg.departure,0),sumLat=raw.reduce((sum,leg)=>sum+leg.latitude,0)
      const misclosure=Math.hypot(sumDep,sumLat),relative=misclosure===0?'Perfect closure':`1:${(perimeter/misclosure).toLocaleString(undefined,{maximumFractionDigits:0})}`
      let east=E,north=N
      const adjusted=raw.map(leg=>{
        const corrDep=-sumDep*leg.length/perimeter,corrLat=-sumLat*leg.length/perimeter
        const adjDep=leg.departure+corrDep,adjLat=leg.latitude+corrLat
        east+=adjDep;north+=adjLat
        return {...leg,corrDep,corrLat,adjDep,adjLat,east,north}
      })
      const polygon=[{east:E,north:N},...adjusted.map(leg=>({east:leg.east,north:leg.north}))];const area=Math.abs(polygon.slice(0,-1).reduce((sum,p,i)=>sum+p.east*polygon[i+1].north-polygon[i+1].east*p.north,0))/2;const adjustedClosure=Math.hypot(east-E,north-N);setResult({legs:adjusted,perimeter,sumDep,sumLat,misclosure,relative,unadjustedE:E+sumDep,unadjustedN:N+sumLat,adjustedE:east,adjustedN:north,area,adjustedClosure,startE:E,startN:N})
    } catch(e) { setError(e.message) }
  }
  function exportCsv(){if(!result)return;const rows=[['Leg','Distance_m','Azimuth_deg','Departure_m','Latitude_m','Correction_Departure_m','Correction_Latitude_m','Adjusted_Easting_m','Adjusted_Northing_m'],...result.legs.map((leg,i)=>[i+1,leg.length,leg.azimuth,leg.departure,leg.latitude,leg.corrDep,leg.corrLat,leg.east,leg.north])];const csv=rows.map(row=>row.map(v=>`\"${String(v).replaceAll('\\\"','\\\"\\\"')}\"`).join(',')).join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='adjusted-traverse.csv';a.click();URL.revokeObjectURL(url)}
  return <section className="space-y-4">
    <header className="flex items-center gap-2"><MapPinned className="text-cyan-300"/><div><h2 className="text-lg font-semibold text-white">Traverse computation and Bowditch adjustment</h2><p className="text-sm text-slate-400">Compute departures, latitudes, linear misclosure and length-proportional corrections.</p><div className="mt-3 rounded-xl border border-white/10 bg-black/20 p-3 text-base leading-8 text-cyan-200"><FormulaDisplay value="Departure = L sin θ · Latitude = L cos θ · Correction = −(misclosure × leg length)/perimeter"/></div></div></header>
    <article className="space-y-4 rounded-2xl border border-white/10 bg-[#101827] p-5">
      <div className="grid gap-3 sm:grid-cols-2"><label className="text-xs text-slate-400">Starting Easting (m)<input type="number" value={startE} onChange={e=>setStartE(e.target.value)} className="field-input mt-1 w-full"/></label><label className="text-xs text-slate-400">Starting Northing (m)<input type="number" value={startN} onChange={e=>setStartN(e.target.value)} className="field-input mt-1 w-full"/></label></div>
      <label className="block text-xs text-slate-400">Traverse legs — one per line: distance (m), azimuth (degrees clockwise from north)<textarea rows={6} value={rows} onChange={e=>setRows(e.target.value)} className="field-input mt-1 w-full font-mono"/></label>
      <button onClick={adjust} className="flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950"><Ruler size={16}/> Compute and adjust traverse</button>
      {error&&<p role="alert" className="rounded-lg border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-300">{error}</p>}
    </article>
    {result&&<>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[['Linear misclosure',result.misclosure.toFixed(5)+' m'],['Relative precision',result.relative],['Total traverse length',result.perimeter.toFixed(3)+' m'],['Unadjusted endpoint',result.unadjustedE.toFixed(3)+', '+result.unadjustedN.toFixed(3)],['Adjusted polygon area',result.area.toFixed(3)+' m²'],['Adjusted closure residual',result.adjustedClosure.toExponential(2)+' m']].map(([label,value])=><div key={label} className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3"><p className="text-xs text-slate-400">{label}</p><p className="mt-1 break-words text-lg font-semibold leading-relaxed text-white">{value}</p></div>)}
      </div>
      <div className="flex justify-end"><button onClick={exportCsv} className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-cyan-200"><FileDown size={14}/> Export traverse CSV</button></div><div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#101827]"><table className="w-full min-w-[900px] text-left text-xs"><thead className="bg-white/5 text-slate-400"><tr>{['Leg','Distance','Azimuth','Departure','Latitude','Corr. dep.','Corr. lat.','Adjusted E','Adjusted N'].map(h=><th key={h} className="px-3 py-3">{h}</th>)}</tr></thead><tbody>{result.legs.map((leg,i)=><tr key={i} className="border-t border-white/5 text-slate-200"><td className="px-3 py-3">{i+1}</td>{[leg.length,leg.azimuth,leg.departure,leg.latitude,leg.corrDep,leg.corrLat,leg.east,leg.north].map((v,j)=><td key={j} className="px-3 py-3 tabular-nums">{v.toFixed(4)}</td>)}</tr>)}</tbody></table></div>
      <p className="rounded-lg border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-200">Bowditch (compass) rule distributes closure error in proportion to leg length. The reported area is the shoelace area of the adjusted traverse coordinates. It is appropriate only when the method's assumptions suit the survey. Check angular closure, observations, instrument calibration, control quality and applicable survey specifications before accepting adjusted coordinates.</p>
    </>}
  </section>
}
