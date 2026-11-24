import { useMemo, useState } from 'react'
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react'

const groups = ['All formula groups','Principles of Structural Analysis and Design','Applied Mathematics, Surveying, Transportation and Construction','Hydraulics and Principles of Geotechnical Engineering']
function renderFormulaLine(value) {
  const pieces = value.split(/(;| = | \\+ )/);
  return pieces.map((piece, index) => {
    if (piece === ';' || piece === ' = ' || piece === ' + ') {
      return <span key={index} className="formula-operator">{piece}</span>;
    }

    const slashCount = (piece.match(/\\//g) || []).length;
    if (slashCount !== 1) {
      return <span key={index}>{piece}</span>;
    }

    const [numerator, denominator] = piece.split('/');
    return (
      <math key={index} className="formula-fraction" aria-label={numerator.trim() + ' divided by ' + denominator.trim()}>
        <mfrac>
          <mrow><mtext>{numerator.trim()}</mtext></mrow>
          <mrow><mtext>{denominator.trim()}</mtext></mrow>
        </mfrac>
      </math>
    );
  });
}

const formulas = [
{id:'S1',group:groups[1],topic:'Statics · equilibrium',name:'Force equilibrium',formula:'ΣFx = 0   ;   ΣFy = 0   ;   ΣM = 0',vars:'ΣFx, ΣFy = sum of force components (N or kN); ΣM = sum of moments about a point (N·m or kN·m).',rearrange:'Resolve each force into components before summing. For a 2D rigid body, use three independent equilibrium equations.',note:'Equilibrium is necessary but does not by itself prove stability or geometric adequacy.'},
{id:'S2',group:groups[1],topic:'Strength of materials · axial stress',name:'Average normal stress',formula:'σ = P / A',vars:'σ = normal stress (Pa, MPa); P = axial force (N); A = cross-sectional area (m² or mm²).',rearrange:'P = σA   ;   A = P/σ',note:'Use consistent units. This is an average stress; local stress concentrations may be higher.'},
{id:'S3',group:groups[1],topic:'Strength of materials · axial deformation',name:'Axial deformation',formula:'δ = PL / AE',vars:'δ = elongation or shortening (mm or m); P = axial force (N); L = member length (mm or m); A = area; E = Young’s modulus (same force/area units as stress).',rearrange:'P = δAE/L   ;   E = PL/(Aδ)   ;   A = PL/(Eδ)',note:'Assumes a prismatic member, concentric axial load, linear elasticity, and constant E.'},
{id:'S4',group:groups[1],topic:'Beam theory · flexure',name:'Elastic flexure formula',formula:'σ = My / I',vars:'σ = bending stress; M = internal bending moment (N·mm); y = distance from neutral axis (mm); I = second moment of area (mm⁴).',rearrange:'M = σI/y   ;   I = My/σ',note:'Applies to linear-elastic beam theory under the relevant slender-beam and material assumptions.'},
{id:'S5',group:groups[1],topic:'Beam theory · shear stress',name:'Beam shear stress',formula:'τ = VQ / It',vars:'τ = shear stress; V = internal shear force; Q = first moment of area about the neutral axis; I = second moment of area; t = width at the location considered.',rearrange:'Keep units consistent; Q and I depend on the selected cross-section and location.',note:'Do not confuse this beam formula with average direct shear τ = V/A.'},
{id:'S6',group:groups[1],topic:'Beam theory · deflection',name:'Simply supported beam · central point load',formula:'δmax = PL³ / 48EI',vars:'δmax = maximum midspan deflection; P = central point load; L = span; E = Young’s modulus; I = second moment of area.',rearrange:'P = 48EIδmax/L³',note:'Prismatic, simply supported beam; central point load; small deflection and linear-elastic behavior.'},
{id:'S7',group:groups[1],topic:'Beam theory · deflection',name:'Simply supported beam · full-span UDL',formula:'δmax = 5wL⁴ / 384EI',vars:'δmax = maximum midspan deflection; w = uniformly distributed load per length; L = span; E = Young’s modulus; I = second moment of area.',rearrange:'w = 384EIδmax / 5L⁴',note:'Uniform load over the entire span; prismatic beam; simple supports; linear-elastic small-deflection theory.'},
{id:'S8',group:groups[1],topic:'Structural analysis · beam actions',name:'Simply supported beam · central point load',formula:'RA = RB = P/2   ;   Mmax = PL/4',vars:'RA, RB = vertical support reactions; P = central point load; L = span; Mmax = maximum bending moment.',rearrange:'P = 2RA   ;   P = 4Mmax/L',note:'Only for a single point load located exactly at midspan and simple supports.'},
{id:'S9',group:groups[1],topic:'Structural analysis · beam actions',name:'Simply supported beam · full-span UDL',formula:'RA = RB = wL/2   ;   Mmax = wL²/8',vars:'RA, RB = support reactions; w = uniform load per unit length; L = span; Mmax = maximum sagging moment.',rearrange:'w = 2RA/L   ;   w = 8Mmax/L²',note:'Uniformly distributed load covers the full span; maximum moment occurs at midspan.'},
{id:'S10',group:groups[1],topic:'Concrete materials · flexural design',name:'Modulus of rupture · normal-weight concrete estimate',formula:'fr = 0.62√f′c  (MPa)',vars:'fr = estimated modulus of rupture (MPa); f′c = specified concrete compressive strength (MPa).',rearrange:'f′c = (fr/0.62)²',note:'Empirical estimate used in common ACI provisions for normal-weight concrete; verify the governing code edition and concrete type.'},
{id:'M1',group:groups[2],topic:'Engineering mathematics · quadratic equation',name:'Quadratic formula',formula:'x = [−b ± √(b² − 4ac)] / 2a',vars:'a, b, c = coefficients in ax² + bx + c = 0; x = root.',rearrange:'Discriminant D = b² − 4ac. D>0: two real roots; D=0: repeated real root; D<0: complex conjugate roots.',note:'Requires a ≠ 0.'},
{id:'M2',group:groups[2],topic:'Engineering mathematics · trigonometry',name:'Sine rule',formula:'a/sin A = b/sin B = c/sin C',vars:'a, b, c = side lengths opposite angles A, B, C.',rearrange:'a = k sin A; b = k sin B; c = k sin C, where k is the common ratio.',note:'Use angle and side opposite-pair correspondence carefully; ambiguous SSA cases may have two possible triangles.'},
{id:'M3',group:groups[2],topic:'Engineering mathematics · geometry',name:'Circle area and circumference',formula:'A = πr²   ;   C = 2πr',vars:'A = area; C = circumference; r = radius.',rearrange:'r = √(A/π)   ;   r = C/(2π)',note:'Use the radius, not the diameter. If diameter d is known, r = d/2.'},
{id:'M4',group:groups[2],topic:'Surveying · leveling',name:'Height of instrument method',formula:'HI = RLBM + BS   ;   RLpoint = HI − FS',vars:'HI = height of instrument; RL = reduced level; BS = backsight; FS = foresight. All are in metres or feet.',rearrange:'RLpoint = RLBM + BS − FS',note:'Use readings from the same instrument setup. Apply arithmetic checks across all setups in a leveling run.'},
{id:'M5',group:groups[2],topic:'Surveying · stadia',name:'Horizontal stadia distance',formula:'D = Ks + C',vars:'D = horizontal distance; K = multiplying constant; s = staff intercept; C = additive constant.',rearrange:'s = (D − C)/K   ;   K = (D − C)/s',note:'For a horizontal line of sight. Inclined sights require the appropriate slope-distance and vertical-angle corrections.'},
{id:'M6',group:groups[2],topic:'Surveying · circular curves',name:'Simple circular curve tangent length',formula:'T = R tan(Δ/2)',vars:'T = tangent length; R = curve radius; Δ = intersection/central angle.',rearrange:'R = T/tan(Δ/2)',note:'Use a consistent angular unit; calculator mode must match the angle unit.'},
{id:'M7',group:groups[2],topic:'Surveying · circular curves',name:'Simple circular curve length',formula:'Lc = πRΔ / 180°',vars:'Lc = curve arc length; R = radius; Δ = central angle in degrees.',rearrange:'R = 180Lc/(πΔ)   ;   Δ = 180Lc/(πR)',note:'This degree form assumes Δ is entered in degrees. For radians, Lc = RΔ.'},
{id:'M8',group:groups[2],topic:'Transportation · horizontal curves',name:'Superelevation and side friction',formula:'e + f = V² / (127R)',vars:'e = superelevation rate (decimal); f = side-friction factor; V = speed (km/h); R = radius (m).',rearrange:'e = V²/(127R) − f   ;   R = V²/[127(e+f)]',note:'Simplified metric highway relation. Apply the current road-authority design standards, limits, and rounding rules.'},
{id:'M9',group:groups[2],topic:'Construction · earthwork',name:'Average end-area volume',formula:'V = [(A₁ + A₂)/2]L',vars:'V = volume; A₁, A₂ = end cross-sectional areas; L = distance between sections.',rearrange:'L = 2V/(A₁ + A₂)',note:'Approximation assumes area changes approximately linearly between sections; prismoidal formula may be more accurate for curved variation.'},
{id:'M10',group:groups[2],topic:'Construction · materials',name:'Concrete volume',formula:'V = L × B × H',vars:'V = volume; L = length; B = width; H = thickness/depth. Use consistent length units.',rearrange:'L = V/(BH)   ;   B = V/(LH)   ;   H = V/(LB)',note:'Geometric quantity only. Add appropriate allowances for waste, overbreak, placement, and project specifications separately.'},
{id:'H1',group:groups[3],topic:'Fluid mechanics · hydrostatics',name:'Hydrostatic pressure',formula:'p = ρgh = γh',vars:'p = gauge pressure (Pa); ρ = fluid density (kg/m³); g = gravitational acceleration (m/s²); h = depth (m); γ = specific weight (N/m³).',rearrange:'h = p/(ρg)   ;   ρ = p/(gh)',note:'For a fluid at rest with constant density. Absolute pressure = gauge pressure + local atmospheric pressure.'},
{id:'H2',group:groups[3],topic:'Fluid mechanics · continuity',name:'Continuity equation · incompressible flow',formula:'A₁V₁ = A₂V₂ = Q',vars:'A = cross-sectional area (m²); V = average velocity (m/s); Q = discharge (m³/s).',rearrange:'Q = AV   ;   V = Q/A   ;   A₂ = A₁V₁/V₂',note:'For steady incompressible flow with no leakage between sections.'},
{id:'H3',group:groups[3],topic:'Fluid mechanics · energy equation',name:'Bernoulli equation · ideal flow',formula:'p/γ + V²/(2g) + z = constant',vars:'p = pressure (Pa); γ = specific weight (N/m³); V = velocity (m/s); g = gravitational acceleration; z = elevation head (m).',rearrange:'Each term is a head in metres. For real systems, include head loss and pump/turbine terms using the extended energy equation.',note:'Ideal Bernoulli form assumes steady, incompressible, inviscid flow along a streamline with no shaft work or losses.'},
{id:'H4',group:groups[3],topic:'Fluid mechanics · pipe flow',name:'Darcy–Weisbach head loss',formula:'hf = fD (L/D) (V²/2g)',vars:'hf = head loss (m); fD = Darcy friction factor (dimensionless); L = pipe length (m); D = inside diameter (m); V = mean velocity (m/s).',rearrange:'hf = fD(L/D)(V²/2g). Determine fD from the applicable flow regime and relative roughness.',note:'Do not confuse the Darcy friction factor with the Fanning friction factor; Darcy is four times Fanning.'},
{id:'H5',group:groups[3],topic:'Fluid mechanics · open channels',name:'Manning equation',formula:'V = (1/n) R^(2/3) S^(1/2)   ;   Q = AV',vars:'V = mean velocity (m/s); n = Manning roughness; R = hydraulic radius (m); S = energy/friction slope (m/m); A = flow area (m²); Q = discharge (m³/s).',rearrange:'R = A/Pw, where Pw is wetted perimeter. Q = AV.',note:'SI form. Use an appropriate roughness coefficient and check uniform-flow assumptions.'},
{id:'H6',group:groups[3],topic:'Soil mechanics · phase relationships',name:'Void ratio and porosity',formula:'n = e/(1 + e)   ;   e = n/(1 − n)',vars:'n = porosity (decimal or %); e = void ratio (dimensionless).',rearrange:'Convert percentage porosity to decimal before substitution.',note:'Void ratio is Vv/Vs; porosity is Vv/Vt.'},
{id:'H7',group:groups[3],topic:'Soil mechanics · effective stress',name:'Terzaghi effective stress',formula:'σ′ = σ − u',vars:'σ′ = effective stress; σ = total stress; u = pore-water pressure. Use consistent stress units such as kPa.',rearrange:'σ = σ′ + u   ;   u = σ − σ′',note:'For saturated soil under the conventional effective-stress principle; evaluate pore pressure at the same point and condition.'},
{id:'H8',group:groups[3],topic:'Soil mechanics · compaction',name:'Dry density',formula:'ρd = ρ / (1 + w)',vars:'ρd = dry density; ρ = moist/bulk density; w = water content as a decimal.',rearrange:'ρ = ρd(1 + w)   ;   w = ρ/ρd − 1',note:'Use water content as a decimal, not a percentage number. Example: 12% = 0.12.'},
{id:'H9',group:groups[3],topic:'Soil mechanics · seepage',name:'Darcy law',formula:'Q = kiA',vars:'Q = discharge (m³/s); k = hydraulic conductivity (m/s); i = hydraulic gradient (dimensionless); A = cross-sectional area normal to flow (m²).',rearrange:'i = Q/(kA)   ;   k = Q/(iA)   ;   A = Q/(ki)',note:'Applies to laminar seepage through soil under Darcy-flow conditions.'},
{id:'H10',group:groups[3],topic:'Soil mechanics · shear strength',name:'Mohr–Coulomb shear strength',formula:'τf = c′ + σ′ tan φ′',vars:'τf = shear strength at failure; c′ = effective cohesion; σ′ = effective normal stress; φ′ = effective friction angle.',rearrange:'c′ = τf − σ′tanφ′   ;   φ′ = arctan[(τf − c′)/σ′]',note:'Use effective-stress parameters with effective normal stress. Total-stress analysis uses a different parameter set.'}
]

export default function CELEFormulaLibrary(){
 const [group,setGroup]=useState(groups[0])
 const [query,setQuery]=useState('')
 const [expanded,setExpanded]=useState('S1')
 const filtered=useMemo(()=>formulas.filter(f=>(group===groups[0]||f.group===group)&&[f.name,f.topic,f.formula,f.vars].join(' ').toLowerCase().includes(query.toLowerCase())),[group,query])
 return <>
  
<style>{`
.formula-library .formula-display {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.55rem;
  min-height: 2.75rem;
  font-family: "Cambria Math", Cambria, Georgia, serif;
  font-size: clamp(1.2rem, 2.6vw, 1.55rem);
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.formula-library .formula-fraction {
  display: inline-block;
  vertical-align: middle;
  font-size: 1.12em;
  line-height: 1.1;
}
.formula-library .formula-fraction mfrac {
  padding: 0 0.16em;
}
.formula-library .formula-fraction mtext {
  font-family: "Cambria Math", Cambria, Georgia, serif;
  padding: 0 0.12em;
}
.formula-library .formula-operator {
  white-space: pre-wrap;
}
.formula-library .formula-support {
  font-family: "Cambria Math", Cambria, Georgia, serif;
  font-size: 1rem;
}
`}</style>
<section className="formula-library space-y-4 rounded-2xl border border-violet-300/20 bg-[#101827] p-5">
  <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">CELE reference · formula handbook</p><h2 className="mt-1 text-xl font-bold text-white">Civil Engineering Formula Library</h2><p className="mt-2 text-sm leading-6 text-slate-400">A categorized quick-reference collection with symbol meanings, units, rearranged forms, and conditions of use. Formulas are study references, not substitutes for the governing design code.</p></div>
  <div className="grid gap-3 sm:grid-cols-[1fr_1.2fr]"><label className="text-xs text-slate-400">Formula category<select value={group} onChange={e=>setGroup(e.target.value)} className="field-input mt-1 w-full">{groups.map(g=><option key={g}>{g}</option>)}</select></label><label className="text-xs text-slate-400">Search formulas<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search topic, formula, or symbol..." className="field-input mt-1 w-full"/></label></div>
  <div className="flex items-center justify-between text-xs text-slate-400"><span>{filtered.length} formulas shown</span><span>{formulas.length} total entries</span></div>
  <div className="space-y-2">{filtered.map(f=><article key={f.id} className="overflow-hidden rounded-xl border border-white/10 bg-black/15"><button type="button" aria-expanded={expanded===f.id} aria-controls={`formula-details-${f.id}`} onClick={()=>setExpanded(expanded===f.id?'':f.id)} className="flex w-full items-start justify-between gap-3 p-3 text-left transition-colors hover:bg-white/[0.03]"><span className="min-w-0"><span className="block text-[10px] font-semibold uppercase tracking-wider text-violet-200">{f.topic}</span><span className="mt-1 block text-sm font-semibold text-white">{f.name}</span><span className="formula-display mt-3 block text-cyan-100">{renderFormulaLine(f.formula)}</span></span><span className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-violet-300/20 bg-violet-300/10 px-2.5 py-1.5 text-[11px] font-semibold text-violet-100">{expanded===f.id?'Hide details':'View details'}{expanded===f.id?<ChevronUp size={14}/>:<ChevronDown size={14}/>}</span></button>{expanded===f.id&&<div id={`formula-details-${f.id}`} className="space-y-3 border-t border-white/10 p-3"><div><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Symbols and units</p><p className="mt-1 text-xs leading-5 text-slate-300">{f.vars}</p></div><div><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Rearranged forms / use</p><p className="formula-support mt-2 text-sm leading-7 text-slate-300">{renderFormulaLine(f.rearrange)}</p></div><p className="rounded-lg bg-amber-300/5 p-3 text-xs leading-5 text-amber-100/80">{f.note}</p></div>}</article>)}</div>
  {filtered.length===0&&<p className="rounded-xl border border-white/10 p-4 text-sm text-slate-400">No matching formula. Try another keyword or subject group.</p>}
  <div className="flex items-start gap-2 rounded-xl border border-white/10 p-3 text-xs leading-5 text-slate-400"><BookOpen size={15} className="mt-0.5 shrink-0 text-violet-300"/>Coverage follows the three CELE subject groups in the PRC examination programme. Check the latest PRC TOS, applicable DPWH/NSCP/ACI provisions, and the code edition required by your course or project.</div>
 </section>
 </>
}
