import { useMemo, useState } from 'react'
import { Activity, Calculator, ChevronDown, FlaskConical, Gauge, Grid3X3, Ruler, Sigma, Zap } from 'lucide-react'
import NumericalMethodsSuite from './NumericalMethodsSuite'
import BeamAnalysis from './BeamAnalysis'
import SurveyingAnalysis from './SurveyingAnalysis'
import AdvancedAnalysisSuite from './AdvancedAnalysisSuite'
import HydraulicAnalysis from './HydraulicAnalysis'
import GeodeticCoordinates from './GeodeticCoordinates'
import ElectricalAnalysis from './ElectricalAnalysis'
import GNSSBaseline from './GNSSBaseline'
import EngineeringMath from './EngineeringMath'

const groups = [
  { name: 'Civil & Structural', tools: [
    { name: 'Concrete volume', formula: 'V = L × B × H', fields: [['L','Length (m)',5],['B','Width (m)',3],['H','Thickness/depth (m)',0.2],['w','Waste allowance (%)',5]], calculate: v => ({value:v.L*v.B*v.H*(1+v.w/100),unit:'m³',steps:[`Gross volume = ${v.L} × ${v.B} × ${v.H} = ${v.L*v.B*v.H} m³`,`Including waste = gross × (1 + ${v.w}/100)`],note:'Geometric estimate only. Confirm dimensions, placement losses and project specifications.'}) },
    { name: 'Normal stress', formula: 'σ = P / A', fields: [['P','Axial load (kN)',100],['A','Area (mm²)',5000]], calculate:v=>({value:v.P*1000/v.A,unit:'MPa',steps:[`Convert load: P = ${v.P} × 1000 = ${v.P*1000} N`,`σ = ${v.P*1000} / ${v.A} = ${v.P*1000/v.A} N/mm²`],note:'N/mm² is numerically equal to MPa. This is average direct stress, not a complete member design check.'}) },
    { name: 'Simply supported beam · central point load', formula: 'RA = RB = P/2; Mmax = PL/4', fields: [['P','Central point load (kN)',20],['L','Span (m)',6]], calculate:v=>({value:v.P*v.L/4,unit:'kN·m maximum moment',steps:[`RA = RB = ${v.P}/2 = ${v.P/2} kN`,`Maximum moment at midspan = PL/4 = ${v.P} × ${v.L}/4`],note:`Support reactions are ${v.P/2} kN each. Ideal simply supported beam, single central point load, linear elastic behavior.`}) },
    { name: 'Simply supported beam · full-span UDL', formula: 'RA = RB = wL/2; Mmax = wL²/8', fields: [['w','Uniform load (kN/m)',8],['L','Span (m)',6]], calculate:v=>({value:v.w*v.L**2/8,unit:'kN·m maximum moment',steps:[`Total load = wL = ${v.w*v.L} kN`,`Each reaction = wL/2 = ${v.w*v.L/2} kN`,`Maximum moment = wL²/8`],note:'Ideal simply supported beam with a uniform load over the full span.'}) },
    { name: 'Soil bearing pressure', formula: 'q = P / (B × L)', fields: [['P','Vertical service load (kN)',500],['B','Footing width (m)',2],['L','Footing length (m)',2]], calculate:v=>({value:v.P/(v.B*v.L),unit:'kPa',steps:[`Footing area = ${v.B} × ${v.L} = ${v.B*v.L} m²`,`Average pressure = ${v.P} / ${v.B*v.L}`],note:'Average gross pressure only. Does not establish allowable bearing capacity, settlement, eccentricity or code compliance.'}) },
    { name: 'Slope geometry', formula: 'θ = tan⁻¹(rise/run)', fields: [['rise','Vertical rise (m)',3],['run','Horizontal run (m)',10]], calculate:v=>({value:Math.atan(v.rise/v.run)*180/Math.PI,unit:'degrees',steps:[`Slope ratio = ${v.rise}/${v.run} = ${v.rise/v.run}`, 'Angle measured from horizontal using inverse tangent.'],note:'Geometric angle only; not a slope stability assessment.'}) },
    { name: '2D truss joint · two-member equilibrium', formula: 'ΣFx = 0; ΣFy = 0', fields: [['Fx','External joint force in x (kN)',0],['Fy','External joint force in y (kN)',-20],['angle1','Member 1 angle from +x (degrees)',45],['angle2','Member 2 angle from +x (degrees)',135]], calculate:v=>{const a=v.angle1*Math.PI/180,b=v.angle2*Math.PI/180,det=Math.cos(a)*Math.sin(b)-Math.cos(b)*Math.sin(a);if(Math.abs(det)<1e-10)throw new Error('Member axes are parallel or nearly parallel; joint equilibrium is indeterminate.');const f1=(-v.Fx*Math.sin(b)+v.Fy*Math.cos(b))/det,f2=(-v.Fy*Math.cos(a)+v.Fx*Math.sin(a))/det;return {value:f1,unit:'kN in member 1 (positive = tension)',steps:[`Member 1 force = ${f1.toFixed(5)} kN`,`Member 2 force = ${f2.toFixed(5)} kN`,'Assume both member forces act away from the joint; a negative result indicates compression.'],note:'Solves one 2D joint with exactly two non-parallel unknown member forces. It does not analyze a complete truss, support reactions, redundant members, buckling or code capacity.'}} },
    { name: 'Axial strain', formula: 'ε = ΔL / L₀', fields: [['dL','Change in length (mm)',0.5],['L','Original length (mm)',2000]], calculate:v=>({value:v.dL/v.L,unit:'dimensionless strain',steps:[`ε = ${v.dL}/${v.L} = ${v.dL/v.L}`],note:'Engineering strain based on original length; use consistent length units.'}) },
    { name: 'Elastic modulus from test data', formula: 'E = σ / ε', fields: [['P','Axial load (kN)',50],['A','Cross-sectional area (mm²)',2500],['dL','Extension (mm)',0.4],['L','Gauge length (mm)',2000]], calculate:v=>({value:(v.P*1000/v.A)/(v.dL/v.L)/1000,unit:'GPa',steps:[`Stress = ${v.P*1000/v.A} MPa`,`Strain = ${v.dL/v.L}`, 'E = stress / strain; convert MPa to GPa.'],note:'Elastic modulus estimate from a linear elastic test point; use the appropriate initial straight-line region.'}) },
    { name: 'RC rectangular section · nominal flexural strength', formula: 'a = As fy / (0.85 f′c b); Mn = As fy(d − a/2)', fields: [['As','Tension steel area (mm²)',1500],['fy','Steel yield strength (MPa)',415],['fc','Concrete compressive strength (MPa)',28],['b','Section width (mm)',300],['d','Effective depth (mm)',500]], calculate:v=>{if([v.As,v.fy,v.fc,v.b,v.d].some(x=>x<=0))throw new Error('All section and material values must be greater than zero.');const beta1=Math.max(0.65,Math.min(0.85,0.85-0.05*Math.max(0,v.fc-28)/7));const a=v.As*v.fy/(0.85*v.fc*v.b),c=a/beta1,epsT=0.003*(v.d-c)/c,epsY=v.fy/200000;if(a>=v.d||c<=0)throw new Error('Invalid compression block or neutral-axis depth. Check section inputs.');const phi=epsT>=0.005?0.9:epsT<=epsY?0.65:0.65+0.25*(epsT-epsY)/(0.005-epsY),Mn=v.As*v.fy*(v.d-a/2)/1e6;return {value:Mn,unit:'kN·m nominal Mn',steps:[`β₁ = ${beta1.toFixed(4)}; a = As fy/(0.85 f′c b) = ${a.toFixed(3)} mm`,`c = a/β₁ = ${c.toFixed(3)} mm`,`εt = 0.003(d − c)/c = ${epsT.toFixed(6)}; εy = fy/200,000 = ${epsY.toFixed(6)}`,`φ = ${phi.toFixed(4)} using the stated strain transition`,`Mn = ${Mn.toFixed(4)} kN·m; φMn = ${(phi*Mn).toFixed(4)} kN·m`],note:'Simplified singly reinforced rectangular-section estimate. Uses a conventional ACI-style β₁ and strain-based φ transition with Es = 200 GPa; confirm the adopted code edition, material limits and applicable φ provisions. Does not check minimum/maximum reinforcement, shear, development, bar spacing, confinement, serviceability, seismic detailing or code compliance.'}} },
  ]},
    { name: 'RC rectangular section · shear strength estimate', formula: 'Vc = 0.17 λ√f′c bw d; Vs = Av fy d / s', fields: [['fc','Concrete compressive strength (MPa)',28],['lambda','Concrete density factor λ (user/code selected)',1],['bw','Web width (mm)',300],['d','Effective depth (mm)',500],['Av','Shear reinforcement area per spacing (mm²)',157],['fy','Shear reinforcement yield strength (MPa)',415],['s','Stirrup spacing (mm)',150]], calculate:v=>{if([v.fc,v.lambda,v.bw,v.d,v.Av,v.fy,v.s].some(x=>x<=0))throw new Error('All material, section and reinforcement values must be greater than zero.');if(v.lambda>1)throw new Error('For this simplified estimate, λ must not exceed 1.0. Select the applicable code value for the concrete type.');const Vc=0.17*v.lambda*Math.sqrt(v.fc)*v.bw*v.d/1000,Vs=v.Av*v.fy*v.d/v.s/1000,Vn=Vc+Vs,phi=0.75;return {value:phi*Vn,unit:'kN · simplified φVn',steps:[`Vc = 0.17 λ√f′c bw d = 0.17 × ${v.lambda} × √${v.fc} × ${v.bw} × ${v.d}/1000 = ${Vc.toFixed(3)} kN`,`Vs = Av fy d/s = ${v.Av} × ${v.fy} × ${v.d}/${v.s}/1000 = ${Vs.toFixed(3)} kN`,`Vn = Vc + Vs = ${Vn.toFixed(3)} kN`,`φVn = 0.75 × Vn = ${(phi*Vn).toFixed(3)} kN`],note:'Preliminary ACI-style estimate for a nonprestressed member using the simplified concrete shear expression. λ is an explicit user-selected concrete density factor; choose it from the governing code for the actual concrete. This is not a complete code check: verify the adopted edition, size-effect factor, axial load effects, minimum reinforcement, maximum permitted Vs/Vn, spacing and detailing limits, and applicable strength-reduction factor. Confirm that Av is the total area of stirrup legs within one spacing.'}} },
  { name: 'Geotechnical & Foundation', tools: [
    { name:'Normally consolidated clay · primary consolidation settlement', formula:'Sₚ = [Cc H / (1 + e₀)] log₁₀[(σ′₀ + Δσ′) / σ′₀]', fields:[['Cc','Compression index Cc (dimensionless)',0.28],['e0','Initial void ratio e₀',0.9],['H','Compressible layer thickness (m)',4],['sigma0','Initial effective vertical stress σ′₀ (kPa)',100],['deltaSigma','Stress increase Δσ′ (kPa)',50]], calculate:v=>{const settlement=v.Cc*v.H/(1+v.e0)*Math.log10((v.sigma0+v.deltaSigma)/v.sigma0);return {value:settlement*1000,unit:'mm primary settlement',steps:[`Stress ratio = (σ′₀ + Δσ′)/σ′₀ = ${((v.sigma0+v.deltaSigma)/v.sigma0).toFixed(4)}`,`Sₚ = [${v.Cc} × ${v.H}/(1+${v.e0})] log₁₀(ratio)`,`Primary consolidation settlement = ${settlement.toFixed(6)} m = ${(settlement*1000).toFixed(3)} mm`],note:'One-dimensional primary consolidation estimate for a normally consolidated layer using constant Cc and a uniform stress increase. Determine effective stresses and Δσ′ from a defensible soil profile and stress-distribution analysis. Excludes overconsolidation/recompression, secondary compression, staged loading, drainage-time analysis, layer subdivision and differential settlement.'}} },
    { name:'Rankine active earth pressure · level backfill', formula:'Ka = tan²(45° − φ/2); Pa = ½ Ka γ H²', fields:[['phi','Soil friction angle φ (degrees)',30],['gamma','Soil unit weight γ (kN/m³)',18],['H','Retained height H (m)',4]], calculate:v=>{const Ka=Math.tan((45-v.phi/2)*Math.PI/180)**2,base=Ka*v.gamma*v.H,resultant=0.5*Ka*v.gamma*v.H**2;return {value:resultant,unit:'kN/m wall · active resultant',steps:[`Ka = tan²(45° − φ/2) = ${Ka.toFixed(5)}`,`Base lateral pressure = Ka γ H = ${base.toFixed(3)} kPa`,`Triangular resultant Pa = ½ Ka γ H² = ${resultant.toFixed(3)} kN/m`,`Resultant acts H/3 = ${(v.H/3).toFixed(3)} m above the base for the ideal triangular distribution.`],note:'Rankine active pressure for homogeneous cohesionless soil, vertical smooth wall and level backfill; assumes sufficient wall movement to mobilize active conditions. Excludes surcharge, water, cohesion, sloping backfill, seismic loads, wall friction, layered soils, compaction effects and overall wall stability.'}} },
  ]},
  { name:'Transportation & Highway', tools:[
    { name:'Stopping sight distance · grade-adjusted', formula:'SSD = 0.278 V t + V² / [254(f + G)]', fields:[['V','Design speed V (km/h)',80],['t','Perception-reaction time t (s)',2.5],['f','Longitudinal friction factor f',0.35],['G','Signed grade G (decimal; + uphill, − downhill)',0]], calculate:v=>{const effectiveResistance=v.f+v.G;if(effectiveResistance<=0)throw new Error('The friction-plus-grade term must be greater than zero. Check friction and signed grade.');const reaction=0.278*v.V*v.t,braking=v.V**2/(254*effectiveResistance);return {value:reaction+braking,unit:'m stopping sight distance',steps:[`Reaction distance = 0.278 Vt = ${reaction.toFixed(3)} m`,`Effective braking term = f + G = ${effectiveResistance.toFixed(5)}`,`Braking distance = V²/[254(f + G)] = ${braking.toFixed(3)} m`,`SSD = ${(reaction+braking).toFixed(3)} m`],note:'Grade-adjusted metric stopping-distance estimate. G is signed: positive for upgrade and negative for downgrade. Uses the supplied friction factor and perception-reaction time; verify the governing road-design standard, adopted friction values, grade conventions and required design rounding.'}} },
    { name:'Horizontal curve · minimum radius estimate', formula:'R = V² / [127(e + f)]', fields:[['V','Design speed V (km/h)',60],['e','Superelevation rate e (decimal)',0.06],['f','Side-friction factor f',0.15]], calculate:v=>{const R=v.V**2/(127*(v.e+v.f));return {value:R,unit:'m estimated radius',steps:[`e + f = ${(v.e+v.f).toFixed(4)}`,`R = V²/[127(e+f)] = ${R.toFixed(3)} m`],note:'Metric horizontal-curve relationship using speed in km/h, e as a decimal and the supplied side-friction factor. Verify the adopted design standard, maximum superelevation, side-friction limits, transition curves, widening, sight distance and terrain constraints.'}} },
  ]},
  { name:'Water Resources & Hydraulics', tools:[
    { name:'Circular pipe · Manning full-flow capacity', formula:'Q = (1/n) A Rₕ^(2/3) S^(1/2)', fields:[['D','Internal pipe diameter D (m)',0.3],['n','Manning roughness n',0.013],['S','Energy slope S (m/m)',0.005]], calculate:v=>{const A=Math.PI*v.D**2/4,Rh=v.D/4,Q=(1/v.n)*A*Rh**(2/3)*Math.sqrt(v.S);return {value:Q,unit:'m³/s full-flow capacity',steps:[`Area A = πD²/4 = ${A.toFixed(5)} m²`,`Hydraulic radius Rh = D/4 = ${Rh.toFixed(5)} m`,`Manning Q = (1/n) A Rh^(2/3) S^(1/2) = ${Q.toFixed(6)} m³/s`,`Equivalent flow = ${(Q*1000).toFixed(3)} L/s`],note:'Steady uniform full-pipe flow estimate using Manning equation and SI units. Confirm actual internal diameter, roughness, hydraulic grade line, entrance/exit and minor losses, partial-flow behavior, air management, velocity limits and governing water/sewer design criteria.'}} },
  ]},
  { name: 'Geodetic & Surveying', tools: [
    { name:'Coordinate distance',formula:'D = √[(E₂−E₁)² + (N₂−N₁)²]',fields:[['E1','Easting 1 (m)',0],['N1','Northing 1 (m)',0],['E2','Easting 2 (m)',100],['N2','Northing 2 (m)',100]],calculate:v=>({value:Math.hypot(v.E2-v.E1,v.N2-v.N1),unit:'m',steps:[`ΔE = ${v.E2-v.E1} m; ΔN = ${v.N2-v.N1} m`,'D = √(ΔE² + ΔN²)'],note:'Planar grid distance. Use an appropriate projected coordinate system and account for scale factors where required.'}) },
    { name:'Azimuth from coordinates',formula:'Az = atan2(ΔE, ΔN)',fields:[['E1','Easting 1 (m)',0],['N1','Northing 1 (m)',0],['E2','Easting 2 (m)',100],['N2','Northing 2 (m)',100]],calculate:v=>({value:(Math.atan2(v.E2-v.E1,v.N2-v.N1)*180/Math.PI+360)%360,unit:'° clockwise from grid north',steps:[`ΔE = ${v.E2-v.E1}; ΔN = ${v.N2-v.N1}`,'Azimuth = atan2(ΔE, ΔN), normalized to 0°–360°.'],note:'Grid azimuth, not automatically a true or geodetic azimuth.'}) },
    { name:'Leveling reduced level',formula:'RL₂ = RL₁ + BS − FS',fields:[['RL','Known reduced level (m)',100],['BS','Backsight (m)',1.5],['FS','Foresight (m)',1.2]],calculate:v=>({value:v.RL+v.BS-v.FS,unit:'m RL',steps:[`Height of instrument = RL₁ + BS = ${v.RL+v.BS} m`,`RL₂ = HI − FS = ${v.RL+v.BS} − ${v.FS}`],note:'One instrument setup only. Apply closing checks and appropriate misclosure distribution to a full leveling run.'}) },
    { name:'Circular curve · tangent length',formula:'T = R tan(Δ/2)',fields:[['R','Curve radius (m)',150],['D','Intersection/central angle Δ (degrees)',30]],calculate:v=>({value:v.R*Math.tan(v.D*Math.PI/360),unit:'m',steps:[`Half angle = ${v.D/2}°`,'T = R tan(Δ/2)'],note:'Simple circular curve with equal tangents and angle in degrees.'}) },
  ]},
  { name:'Mechanical & Thermal',tools:[
    {name:'Shaft power',formula:'P = 2πNT / 60',fields:[['N','Rotational speed (rpm)',1200],['T','Torque (N·m)',50]],calculate:v=>({value:2*Math.PI*v.N*v.T/60,unit:'W',steps:[`ω = 2πN/60 = ${2*Math.PI*v.N/60} rad/s`,'P = Tω'],note:'Mechanical power at the shaft; does not include drivetrain losses.'})},
    {name:'Kinetic energy',formula:'KE = ½mv²',fields:[['m','Mass (kg)',10],['v','Speed (m/s)',5]],calculate:v=>({value:0.5*v.m*v.v**2,unit:'J',steps:[`KE = 0.5 × ${v.m} × ${v.v}²`],note:'Classical kinetic energy at speeds much lower than the speed of light.'})},
    {name:'Sensible heat',formula:'Q = mcΔT',fields:[['m','Mass (kg)',5],['c','Specific heat (kJ/kg·K)',4.18],['dT','Temperature change (K)',20]],calculate:v=>({value:v.m*v.c*v.dT,unit:'kJ',steps:[`Q = ${v.m} × ${v.c} × ${v.dT}`],note:'Assumes constant specific heat and no phase change.'})},
    {name:'Ideal gas state',formula:'P₂ = P₁T₂/T₁ at constant volume',fields:[['P1','Initial absolute pressure (kPa)',100],['T1','Initial temperature (K)',300],['T2','Final temperature (K)',350]],calculate:v=>({value:v.P1*v.T2/v.T1,unit:'kPa absolute',steps:[`P₂ = ${v.P1} × ${v.T2}/${v.T1}`],note:'Fixed mass and volume; temperatures must be absolute (kelvin). Real gases may deviate.'})},
  ]},
  {name:'Electrical & Electronics',tools:[
    {name:'Ohm’s law · solve voltage',formula:'V = IR',fields:[['I','Current (A)',2],['R','Resistance (Ω)',12]],calculate:v=>({value:v.I*v.R,unit:'V',steps:[`V = ${v.I} × ${v.R}`],note:'Linear resistive element under stated operating conditions.'})},
    {name:'Three-phase real power',formula:'P = √3 Vᴸ Iᴸ PF',fields:[['V','Line voltage (V)',400],['I','Line current (A)',10],['PF','Power factor (0–1)',0.9]],calculate:v=>({value:Math.sqrt(3)*v.V*v.I*v.PF,unit:'W',steps:[`P = √3 × ${v.V} × ${v.I} × ${v.PF}`],note:'Balanced three-phase system using RMS line quantities.'})},
    {name:'RC time constant',formula:'τ = RC',fields:[['R','Resistance (kΩ)',10],['C','Capacitance (µF)',100]],calculate:v=>({value:v.R*v.C/1000,unit:'ms',steps:[`τ = (${v.R} × 1000 Ω)(${v.C} × 10⁻⁶ F)`],note:'First-order ideal RC circuit time constant.'})},
    {name:'LED series resistor',formula:'R = (Vs − Vf) / I',fields:[['Vs','Supply voltage (V)',5],['Vf','LED forward voltage (V)',2],['I','Target current (mA)',20]],calculate:v=>({value:(v.Vs-v.Vf)/(v.I/1000),unit:'Ω minimum calculated',steps:[`R = (${v.Vs} − ${v.Vf}) / ${v.I/1000}`],note:'Select a suitable standard resistor at or above the calculated value and verify LED and resistor power ratings.'})},
  ]},
  {name:'Chemical & Process',tools:[
    {name:'Molarity',formula:'M = n / V',fields:[['n','Solute amount (mol)',0.5],['V','Final solution volume (L)',2]],calculate:v=>({value:v.n/v.V,unit:'mol/L',steps:[`M = ${v.n} / ${v.V}`],note:'Use final solution volume, not solvent volume.'})},
    {name:'Dilution',formula:'C₁V₁ = C₂V₂',fields:[['C1','Initial concentration',1000],['V1','Initial volume (mL)',100],['C2','Target concentration',100]],calculate:v=>({value:v.C1*v.V1/v.C2,unit:'mL final volume',steps:[`V₂ = C₁V₁/C₂ = ${v.C1} × ${v.V1}/${v.C2}`],note:'Assumes conserved solute and compatible concentration units.'})},
    {name:'Ideal gas amount',formula:'n = PV / RT',fields:[['P','Absolute pressure (kPa)',101.325],['V','Volume (L)',24.465],['T','Temperature (K)',298.15]],calculate:v=>({value:v.P*v.V/(8.314462618*v.T),unit:'mol',steps:[`Convert volume: ${v.V} L = ${v.V/1000} m³`,'Use R = 8.314 kPa·L/(mol·K)'],note:'Ideal gas assumption; use absolute pressure and kelvin.'})},
    {name:'Percent yield',formula:'% yield = actual / theoretical × 100',fields:[['actual','Actual product mass (g)',85],['theoretical','Theoretical product mass (g)',100]],calculate:v=>({value:v.actual/v.theoretical*100,unit:'%',steps:[`Yield = ${v.actual}/${v.theoretical} × 100`],note:'Actual and theoretical yields must use the same product basis and units.'})},
  ]},
  {name:'Industrial & Operations',tools:[
    {name:'Takt time',formula:'Takt = available production time / demand',fields:[['time','Available time (min/shift)',450],['demand','Required units per shift',150]],calculate:v=>({value:v.time/v.demand,unit:'min/unit',steps:[`Takt = ${v.time}/${v.demand}`],note:'Available net production time should exclude planned breaks and downtime as defined by the operation.'})},
    {name:'Break-even quantity',formula:'Q = Fixed cost / (Price − variable cost)',fields:[['fixed','Fixed cost (₱)',50000],['price','Selling price per unit (₱)',500],['variable','Variable cost per unit (₱)',300]],calculate:v=>({value:v.fixed/(v.price-v.variable),unit:'units',steps:[`Contribution per unit = ₱${v.price-v.variable}`,'Break-even quantity = fixed cost / contribution'],note:'Requires selling price greater than variable cost; result is theoretical units before whole-unit rounding.'})},
    {name:'Economic order quantity',formula:'EOQ = √(2DS/H)',fields:[['D','Annual demand (units/year)',12000],['S','Order cost (₱/order)',250],['H','Annual holding cost (₱/unit/year)',20]],calculate:v=>({value:Math.sqrt(2*v.D*v.S/v.H),unit:'units/order',steps:[`EOQ = √(2 × ${v.D} × ${v.S} / ${v.H})`],note:'Basic EOQ assumptions: steady demand, fixed order and holding costs, and no quantity discounts or stockouts.'})},
  ]},
  {name:'Environmental, Water & Sanitary',tools:[
    {name:'Volumetric flow',formula:'Q = A × v',fields:[['A','Flow area (m²)',0.08],['v','Mean velocity (m/s)',1.2]],calculate:v=>({value:v.A*v.v,unit:'m³/s',steps:[`Q = ${v.A} × ${v.v}`],note:'Mean velocity over the wetted flow area.'})},
    {name:'Tank detention time',formula:'t = V / Q',fields:[['V','Effective tank volume (m³)',500],['Q','Flow rate (m³/h)',50]],calculate:v=>({value:v.V/v.Q,unit:'h',steps:[`t = ${v.V}/${v.Q}`],note:'Nominal hydraulic detention time; short-circuiting and effective volume can change actual performance.'})},
    {name:'Pollutant removal efficiency',formula:'η = (Cin − Cout) / Cin × 100%',fields:[['Cin','Influent concentration (mg/L)',120],['Cout','Effluent concentration (mg/L)',20]],calculate:v=>({value:(v.Cin-v.Cout)/v.Cin*100,unit:'%',steps:[`η = (${v.Cin} − ${v.Cout})/${v.Cin} × 100`],note:'Requires comparable sampling and a positive influent concentration.'})},
  ]},
  {name:'Specialized Engineering',tools:[
    {name:'Aerodynamic lift',formula:'L = ½ρV²SCᴸ',fields:[['rho','Air density (kg/m³)',1.225],['V','Air speed (m/s)',50],['S','Reference area (m²)',16],['CL','Lift coefficient',0.8]],calculate:v=>({value:0.5*v.rho*v.V**2*v.S*v.CL,unit:'N',steps:['L = 0.5ρV²SCᴸ'],note:'Steady incompressible-flow estimate using a supplied lift coefficient.'})},
    {name:'Nyquist minimum sampling rate',formula:'fs ≥ 2fmax',fields:[['f','Highest signal frequency (Hz)',100]],calculate:v=>({value:2*v.f,unit:'samples/s minimum',steps:[`fs ≥ 2 × ${v.f}`],note:'Practical systems require anti-alias filtering and a suitable sampling margin.'})},
    {name:'Mine ventilation airflow',formula:'Q = A × v',fields:[['A','Airway area (m²)',8],['v','Air velocity (m/s)',2.5]],calculate:v=>({value:v.A*v.v,unit:'m³/s',steps:[`Q = ${v.A} × ${v.v}`],note:'Cross-sectional average estimate; does not verify statutory ventilation requirements or contaminant limits.'})},
    {name:'Metal recovery',formula:'R = (product mass × product grade)/(feed mass × feed grade) × 100%',fields:[['Mp','Product mass (kg)',80],['Gp','Product grade (%)',90],['Mf','Feed mass (kg)',200],['Gf','Feed grade (%)',40]],calculate:v=>({value:v.Mp*v.Gp/(v.Mf*v.Gf)*100,unit:'%',steps:['Use the same grade basis for feed and product.'],note:'Contained-metal recovery estimate; ensure consistent dry/wet mass basis.'})},
    {name:'Hydrostatic pressure',formula:'p = ρgh',fields:[['rho','Fluid density (kg/m³)',1000],['g','Gravity (m/s²)',9.80665],['h','Fluid depth (m)',10]],calculate:v=>({value:v.rho*v.g*v.h/1000,unit:'kPa gauge',steps:[`p = ${v.rho} × ${v.g} × ${v.h}`,'Divide pascals by 1000 to obtain kPa.'],note:'Static gauge pressure for a uniform-density fluid.'})},
    {name:'Thermal expansion',formula:'ΔL = αL₀ΔT',fields:[['alpha','Expansion coefficient (1/K)',0.000012],['L','Original length (m)',2],['dT','Temperature change (K)',80]],calculate:v=>({value:v.alpha*v.L*v.dT,unit:'m',steps:[`ΔL = ${v.alpha} × ${v.L} × ${v.dT}`],note:'Free linear expansion with constant coefficient and uniform temperature.'})},
    {name:'Radioactive half-life',formula:'N = N₀(½)^(t/T½)',fields:[['N0','Initial quantity',1000],['t','Elapsed time',12],['T','Half-life (same time unit)',4]],calculate:v=>({value:v.N0*Math.pow(0.5,v.t/v.T),unit:'same as initial quantity',steps:[`Number of half-lives = ${v.t}/${v.T} = ${v.t/v.T}`],note:'Ideal exponential decay. Use consistent time units; educational calculation only.'})},
  ]}
]

const unitGroups = {
  Length:{m:1,km:1000,cm:0.01,mm:0.001,ft:0.3048,in:0.0254,mi:1609.344},
  Area:{'m²':1,'km²':1e6,'cm²':1e-4,'mm²':1e-6,ha:10000,acre:4046.8564224,'ft²':0.09290304},
  Volume:{'m³':1,L:0.001,mL:1e-6,'cm³':1e-6,'ft³':0.0283168466,gal:0.0037854118},
  Mass:{kg:1,g:0.001,mg:1e-6,t:1000,lb:0.45359237},
  Force:{N:1,kN:1000,MN:1e6,lbf:4.4482216153},
  Pressure:{Pa:1,kPa:1000,MPa:1e6,GPa:1e9,bar:100000,psi:6894.757293,atm:101325},
  Energy:{J:1,kJ:1000,MJ:1e6,Wh:3600,kWh:3600000,cal:4.184},
  Power:{W:1,kW:1000,MW:1e6,hp:745.699872},
  Time:{s:1,min:60,h:3600,day:86400},
  Speed:{'m/s':1,'km/h':1/3.6,mph:0.44704},
  Density:{'kg/m³':1,'g/cm³':1000,'g/mL':1000,'lb/ft³':16.018463},
  Flow:{'m³/s':1,'m³/h':1/3600,'L/s':0.001,'L/min':1/60000,'L/h':1/3600000},
  Angle:{rad:1,deg:Math.PI/180,gon:Math.PI/200}
}
function toBaseTemp(x,u){return u==='°C'?x+273.15:u==='°F'?(x-32)*5/9+273.15:x}
function fromBaseTemp(x,u){return u==='°C'?x-273.15:u==='°F'?(x-273.15)*9/5+32:x}
function parseExpression(source, xValue) {
  const tokens = source.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[a-zA-Z]+|[()+\-*/^]/gi) || []
  if (tokens.join('').toLowerCase() !== source.replace(/\s+/g,'').toLowerCase()) throw new Error('Use a supported expression with explicit multiplication, such as x^2 + 3*x - 4.')
  let i=0
  const peek=()=>tokens[i]
  const take=()=>tokens[i++]
  function primary(){
    const t=take()
    if(t===undefined) throw new Error('Incomplete expression.')
    if(t==='+' ) return primary()
    if(t==='-') return -primary()
    if(t==='('){const v=expression();if(take()!==')')throw new Error('Missing closing parenthesis.');return v}
    if(/^\d/.test(t)||/^\./.test(t)) return Number(t)
    if(t.toLowerCase()==='x') return xValue
    if(t.toLowerCase()==='pi') return Math.PI
    if(t.toLowerCase()==='e') return Math.E
    const fn={sin:Math.sin,cos:Math.cos,tan:Math.tan,sqrt:Math.sqrt,abs:Math.abs,exp:Math.exp,ln:Math.log,log:Math.log10}
    const f=fn[t.toLowerCase()]
    if(f){if(take()!=='(')throw new Error('Function must be followed by parentheses.');const v=expression();if(take()!==')')throw new Error('Missing function parenthesis.');return f(v)}
    throw new Error('Unknown symbol: '+t)
  }
  function power(){let v=primary();if(peek()==='^'){take();v=v**power()}return v}
  function term(){let v=power();while(peek()==='*'||peek()==='/'){const op=take(),r=power();v=op==='*'?v*r:v/r}return v}
  function expression(){let v=term();while(peek()==='+'||peek()==='-'){const op=take(),r=term();v=op==='+'?v+r:v-r}return v}
  const value=expression()
  if(i!==tokens.length||!Number.isFinite(value)) throw new Error('Expression is undefined or not finite at this x value.')
  return value
}
function solveRoot(method, fn, a, b, tolerance, limit) {
  let x=a, history=[]
  if(method==='Bisection'||method==='False Position'){
    let fa=fn(a),fb=fn(b)
    if(fa*fb>0)throw new Error('The interval endpoints must have opposite signs (or one endpoint must be a root).')
    for(let k=1;k<=limit;k++){
      x=method==='Bisection'?(a+b)/2:(a*fb-b*fa)/(fb-fa)
      const fx=fn(x);history.push({iteration:k,x,fx})
      if(Math.abs(fx)<=tolerance||Math.abs(b-a)<=tolerance)return {x,history}
      if(fa*fx<0){b=x;fb=fx}else{a=x;fa=fx}
    }
  } else if(method==='Secant'){
    let x0=a,x1=b
    for(let k=1;k<=limit;k++){const f0=fn(x0),f1=fn(x1);if(Math.abs(f1-f0)<1e-15)throw new Error('Secant slope is too small. Choose different starting values.');x=x1-f1*(x1-x0)/(f1-f0);const fx=fn(x);history.push({iteration:k,x,fx});if(Math.abs(fx)<=tolerance)return{x,history};x0=x1;x1=x}
  } else {
    x=a
    for(let k=1;k<=limit;k++){const fx=fn(x),h=1e-6*Math.max(1,Math.abs(x)),d=(fn(x+h)-fn(x-h))/(2*h);if(Math.abs(d)<1e-14)throw new Error('Derivative is near zero. Choose another initial guess.');const next=x-fx/d;history.push({iteration:k,x:next,fx:fn(next)});if(!Number.isFinite(next))throw new Error('Iteration diverged.');if(Math.abs(next-x)<=tolerance||Math.abs(fn(next))<=tolerance)return{x:next,history};x=next}
  }
  throw new Error('Maximum iterations reached. Try a different interval or initial guess.')
}


function FormulaDisplay({ value, className = '' }) {
  return <EngineeringMath value={value} className={className} />
}

export default function ComputationCenter() {
  const [section,setSection]=useState('Engineering Calculators')
  const [group,setGroup]=useState(groups[0].name)
  const [selected,setSelected]=useState(groups[0].tools[0].name)
  const [values,setValues]=useState({})
  const [result,setResult]=useState(null)
  const [error,setError]=useState('')
  const activeGroup=groups.find(g=>g.name===group)||groups[0]
  const tool=activeGroup.tools.find(t=>t.name===selected)||activeGroup.tools[0]
  const [unitCategory,setUnitCategory]=useState('Length')
  const [unitValue,setUnitValue]=useState('1')
  const [unitFrom,setUnitFrom]=useState('m')
  const [unitTo,setUnitTo]=useState('km')
  const units=unitGroups[unitCategory]||unitGroups.Length
  const unitResult=unitCategory==='Temperature'?fromBaseTemp(toBaseTemp(Number(unitValue),unitFrom),unitTo):Number(unitValue)*units[unitFrom]/units[unitTo]
  const [expression,setExpression]=useState('x^2 - 9')
  const [method,setMethod]=useState('Bisection')
  const [integrationMethod,setIntegrationMethod]=useState('Trapezoidal')
  const [lower,setLower]=useState('0')
  const [upper,setUpper]=useState('5')
  const [tolerance,setTolerance]=useState('0.000001')
  const [iterations,setIterations]=useState('100')
  const [root,setRoot]=useState(null)
  const [matrix,setMatrix]=useState('2,1,-1,8\n-3,-1,2,-11\n-2,1,2,-3')
  const [matrixResult,setMatrixResult]=useState(null)
  const [integrand,setIntegrand]=useState('x^2')
  const [intA,setIntA]=useState('0')
  const [intB,setIntB]=useState('1')
  const [intervals,setIntervals]=useState('100')
  const [integralResult,setIntegralResult]=useState(null)
  const [significantFigures,setSignificantFigures]=useState('6')
  const [history,setHistory]=useState(()=>{try{return JSON.parse(localStorage.getItem('engineeringHubCalculationHistory')||'[]')}catch{return []}})
  const [formulaQuery,setFormulaQuery]=useState('')
  function recordCalculation(entry){setHistory(old=>{const next=[{...entry,id:Date.now(),createdAt:new Date().toISOString()},...old].slice(0,50);try{localStorage.setItem('engineeringHubCalculationHistory',JSON.stringify(next))}catch{}return next})}
  function exportHistory(){const rows=[['Date','Calculator','Formula','Result','Unit'],...history.map(h=>[h.createdAt,h.name,h.formula,h.value,h.unit])];const csv=rows.map(row=>row.map(value=>'"'+String(value??'').replace(/"/g,'""')+'"').join(',')).join('\\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='engineering-calculation-history.csv';a.click();URL.revokeObjectURL(url)}

  function calculateTool(){
    setError('');setResult(null)
    try{
      const v=Object.fromEntries(tool.fields.map(([key])=>[key,Number(values[group+'|'+tool.name+'|'+key]??tool.fields.find(f=>f[0]===key)[2])]))
      if(Object.values(v).some(n=>!Number.isFinite(n)))throw new Error('Enter valid finite numbers in every field.')
      const requirePositive=(keys)=>keys.forEach(key=>{if(v[key]<=0)throw new Error(key+' must be greater than zero.')})
      const requireNonnegative=(keys)=>keys.forEach(key=>{if(v[key]<0)throw new Error(key+' cannot be negative.')})
      const rules={
        'Concrete volume':()=>{requirePositive(['L','B','H']);requireNonnegative(['w'])},
        'Normal stress':()=>requirePositive(['A']),
        'Simply supported beam · central point load':()=>requirePositive(['P','L']),
        'Simply supported beam · full-span UDL':()=>requireNonnegative(['w']),
        'Soil bearing pressure':()=>{requireNonnegative(['P']);requirePositive(['B','L'])},
        'Slope geometry':()=>requirePositive(['run']),
        '2D truss joint · two-member equilibrium':()=>{if(Math.abs(Math.sin((v.angle2-v.angle1)*Math.PI/180))<1e-8)throw new Error('Member angles must not be parallel; the joint equilibrium equations would be singular.')},
        'Axial strain':()=>requirePositive(['L']),
        'Elastic modulus from test data':()=>requirePositive(['A','L']),
        'RC rectangular section · nominal flexural strength':()=>requirePositive(['As','fy','fc','b','d']),
        'RC rectangular section · shear strength estimate':()=>requirePositive(['fc','bw','d','fy','s']),
        'Normally consolidated clay · primary consolidation settlement':()=>{requirePositive(['Cc','H','sigma0']);requireNonnegative(['deltaSigma','e0'])},
        'Rankine active earth pressure · level backfill':()=>{requirePositive(['gamma','H']);if(v.phi<0||v.phi>=90)throw new Error('Friction angle must be at least 0° and less than 90°.')},
        'Stopping sight distance · grade-adjusted':()=>{requirePositive(['V','t','f']);if(v.f+v.G<=0)throw new Error('The friction-plus-grade term must be greater than zero.')},
        'Horizontal curve · minimum radius estimate':()=>{requirePositive(['V']);requireNonnegative(['e','f']);if(v.e+v.f<=0)throw new Error('Superelevation plus side-friction factor must be greater than zero.')},
        'Circular pipe · Manning full-flow capacity':()=>requirePositive(['D','n','S']),
        'Coordinate distance':()=>{},
        'Azimuth from coordinates':()=>{if(v.E1===v.E2&&v.N1===v.N2)throw new Error('Azimuth is undefined when both coordinates are identical.')},
        'Leveling reduced level':()=>requireNonnegative(['BS','FS']),
        'Circular curve · tangent length':()=>{requirePositive(['R']);if(v.D<=0||v.D>=180)throw new Error('Use a central angle greater than 0° and less than 180°.')},
        'Shaft power':()=>requirePositive(['N','T']),
        'Kinetic energy':()=>requireNonnegative(['m','v']),
        'Sensible heat':()=>requirePositive(['m','c']),
        'Ideal gas state':()=>requirePositive(['P1','T1','T2']),
        'Ohm’s law · solve voltage':()=>requireNonnegative(['R']),
        'Three-phase real power':()=>{requirePositive(['V','I']);if(v.PF<=0||v.PF>1)throw new Error('Power factor must be greater than 0 and no greater than 1.')},
        'RC time constant':()=>requireNonnegative(['R','C']),
        'LED series resistor':()=>{requireNonnegative(['I']);if(v.Vs<=v.Vf||v.I===0)throw new Error('Supply voltage must exceed LED forward voltage and target current must be positive.')},
        'Molarity':()=>{requireNonnegative(['n']);requirePositive(['V'])},
        'Dilution':()=>{requirePositive(['C1','C2']);requireNonnegative(['V1'])},
        'Ideal gas amount':()=>requirePositive(['P','V','T']),
        'Percent yield':()=>{requireNonnegative(['actual']);requirePositive(['theoretical'])},
        'Takt time':()=>requirePositive(['time','demand']),
        'Break-even quantity':()=>{requireNonnegative(['fixed']);if(v.price<=v.variable)throw new Error('Selling price must exceed variable cost per unit.')},
        'Economic order quantity':()=>requirePositive(['D','S','H']),
        'Volumetric flow':()=>requireNonnegative(['A','v']),
        'Tank detention time':()=>{requireNonnegative(['V']);requirePositive(['Q'])},
        'Pollutant removal efficiency':()=>{requirePositive(['Cin']);requireNonnegative(['Cout']);if(v.Cout>v.Cin)throw new Error('Effluent concentration cannot exceed influent concentration for a positive removal result.')},
        'Aerodynamic lift':()=>requirePositive(['rho','V','S']),
        'Nyquist minimum sampling rate':()=>requirePositive(['f']),
        'Mine ventilation airflow':()=>requireNonnegative(['A','v']),
        'Metal recovery':()=>{requirePositive(['Mp','Mf','Gp','Gf']);if(v.Gp>100||v.Gf>100)throw new Error('Feed and product grades must not exceed 100%.')},
        'Hydrostatic pressure':()=>{requirePositive(['rho','g']);requireNonnegative(['h'])},
        'Thermal expansion':()=>requirePositive(['L']),
        'Radioactive half-life':()=>{requireNonnegative(['N0','t']);requirePositive(['T'])}
      }
      rules[tool.name]?.()
      const out=tool.calculate(v)
      if(!Number.isFinite(out.value))throw new Error('Calculation did not produce a finite result. Check the inputs.')
      setResult(out)
      recordCalculation({name:tool.name,formula:tool.formula,value:out.value,unit:out.unit,inputs:v})
    }catch(e){setError(e.message||'Unable to calculate.')}
  }
  function calculateRoot(){
    setError('');setRoot(null)
    try{const a=Number(lower),b=Number(upper),tol=Number(tolerance),max=Number(iterations);if(!expression.trim()||![a,b,tol,max].every(Number.isFinite)||tol<=0||!Number.isInteger(max)||max<1||max>1000)throw new Error('Check the expression, interval, tolerance and iteration limit.');const fn=x=>parseExpression(expression,x);const out=solveRoot(method,fn,a,b,tol,max);setRoot(out);recordCalculation({name:'Root finding · '+method,formula:expression,value:out.x,unit:'x',inputs:{a,b,tolerance:tol},residual:fn(out.x)})}catch(e){setError(e.message)}
  }
  function solveMatrix(){
    setError('');setMatrixResult(null)
    try{const rows=matrix.trim().split(/\n+/).map(line=>line.trim().split(/[ ,;]+/).map(Number));const n=rows.length;if(!n||rows.some(r=>r.length!==n+1)||rows.some(r=>r.some(v=>!Number.isFinite(v))))throw new Error('Enter an n × (n+1) augmented matrix, one row per line.');for(let k=0;k<n;k++){let p=k;for(let r=k+1;r<n;r++)if(Math.abs(rows[r][k])>Math.abs(rows[p][k]))p=r;if(Math.abs(rows[p][k])<1e-12)throw new Error('Matrix is singular or poorly conditioned.');[rows[k],rows[p]]=[rows[p],rows[k]];const pivot=rows[k][k];for(let j=k;j<=n;j++)rows[k][j]/=pivot;for(let r=0;r<n;r++){if(r===k)continue;const factor=rows[r][k];for(let j=k;j<=n;j++)rows[r][j]-=factor*rows[k][j]}}setMatrixResult(rows.map(r=>r[n]));recordCalculation({name:'Gaussian elimination',formula:'Ax = b',value:rows.map(r=>r[n]).join('; '),unit:'solution vector',inputs:{matrix}})}catch(e){setError(e.message)}
  }
  function integrate(){
    setError('');setIntegralResult(null)
    try{const a=Number(intA),b=Number(intB),n=Number(intervals);if(![a,b,n].every(Number.isFinite)||!Number.isInteger(n)||n<2||n>100000)throw new Error('Use finite bounds and 2–100,000 intervals.');if(integrationMethod==='Simpson'&&n%2)throw new Error('Simpson’s 1/3 rule requires an even number of intervals.');const fn=x=>parseExpression(integrand,x),h=(b-a)/n;let sum=fn(a)+fn(b);for(let i=1;i<n;i++)sum+=(integrationMethod==='Simpson'?(i%2?4:2):2)*fn(a+i*h);const value=integrationMethod==='Simpson'?sum*h/3:sum*h/2;if(!Number.isFinite(value))throw new Error('Integral is not finite.');const refinedN=n*2,refinedH=(b-a)/refinedN;let refinedSum=fn(a)+fn(b);for(let i=1;i<refinedN;i++)refinedSum+=(integrationMethod==='Simpson'?(i%2?4:2):2)*fn(a+i*refinedH);const refined=integrationMethod==='Simpson'?refinedSum*refinedH/3:refinedSum*refinedH/2;const errorEstimate=Math.abs(refined-value)/(integrationMethod==='Simpson'?15:3);setIntegralResult({value:refined,errorEstimate});recordCalculation({name:'Numerical integration · '+integrationMethod,formula:integrand,value:refined,unit:'integral',inputs:{a,b,intervals:refinedN},errorEstimate})}catch(e){setError(e.message)}
  }
  const nav=['Engineering Calculators','Formula Reference','Numerical Methods','Advanced Analysis','Unit Converter','Engineering Analysis','Beam Analysis','Surveying Analysis','Geodetic Coordinates','GNSS Baseline','Hydraulic Analysis','Electrical Analysis','History']
  return <section className="space-y-5">
    <header><p className="text-xs uppercase tracking-[.18em] text-cyan-300">Engineering tools</p><h1 className="mt-1 text-2xl font-bold text-white">Computation Center</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">A unified workspace for engineering formulas, numerical computation, unit conversion and preliminary analysis. Every result includes its governing relationship and important assumptions.</p></header>
    <div className="flex flex-wrap gap-2">{nav.map(item=><button key={item} onClick={()=>{setSection(item);setError('')}} className={`rounded-xl px-4 py-2 text-sm ${section===item?'bg-cyan-400 font-semibold text-slate-950':'border border-white/10 bg-[#101827] text-slate-300'}`}>{item}</button>)}</div>
    {section==='Engineering Calculators'&&<div className="space-y-4">
      <div className="flex flex-wrap gap-2">{groups.map(g=><button key={g.name} onClick={()=>{setGroup(g.name);setSelected(g.tools[0].name);setResult(null);setError('')}} className={`rounded-lg px-3 py-2 text-xs ${group===g.name?'bg-cyan-400/15 text-cyan-200 border border-cyan-400/30':'bg-[#101827] text-slate-400 border border-white/10'}`}>{g.name}</button>)}</div>
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]"><aside className="space-y-2 rounded-2xl border border-white/10 bg-[#101827] p-3">{activeGroup.tools.map(t=><button key={t.name} onClick={()=>{setSelected(t.name);setResult(null);setError('')}} className={`w-full rounded-lg px-3 py-3 text-left text-sm ${selected===t.name?'bg-cyan-400/10 text-cyan-200':'text-slate-300 hover:bg-white/5'}`}>{t.name}</button>)}</aside>
        <article className="rounded-2xl border border-white/10 bg-[#101827] p-5"><div className="flex items-center gap-2"><Calculator className="text-cyan-300" size={20}/><h2 className="font-semibold text-white">{tool.name}</h2></div><div className="mt-3 min-h-14 rounded-lg bg-black/25 p-3 text-lg font-semibold leading-relaxed text-cyan-200 sm:text-xl"><FormulaDisplay value={tool.formula}/></div><div className="mt-4 grid gap-3 sm:grid-cols-2">{tool.fields.map(([key,label,initial])=><label key={key} className="text-xs text-slate-400">{label}<input type="number" step="any" value={values[group+'|'+tool.name+'|'+key]??String(initial)} onChange={e=>setValues(old=>({...old,[group+'|'+tool.name+'|'+key]:e.target.value}))} className="field-input mt-1 w-full"/></label>)}</div><div className="mt-4 flex flex-wrap items-end gap-3"><label className="text-xs text-slate-400">Significant figures<select value={significantFigures} onChange={e=>setSignificantFigures(e.target.value)} className="field-input mt-1"><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="8">8</option><option value="10">10</option></select></label><button onClick={calculateTool} className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950">Calculate result</button></div>
          {error&&<p className="mt-4 rounded-lg border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-300">{error}</p>}
          {result&&<div className="mt-4 space-y-3 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4"><p className="text-xs text-cyan-200">Calculated result</p><p className="break-words text-2xl font-bold text-white">{Number(result.value).toPrecision(Number(significantFigures))} <span className="text-base font-medium text-cyan-200">{result.unit}</span></p><div className="space-y-1 text-sm text-slate-300"><p className="font-semibold text-white">Calculation</p>{result.steps.map((step,i)=><p key={i} className="text-base leading-7 sm:text-[17px]"><FormulaDisplay value={`${i+1}. ${step}`}/></p>)}</div><p className="text-xs leading-5 text-slate-400">{result.note}</p><div className="flex flex-wrap gap-2"><button onClick={()=>navigator.clipboard?.writeText(`${tool.name}: ${result.value} ${result.unit} | ${tool.formula}`)} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-cyan-200">Copy result</button><button onClick={()=>{const text=[tool.name,tool.formula,...result.steps,`Result: ${result.value} ${result.unit}`,result.note].join('\\n');const blob=new Blob([text],{type:'text/plain'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='engineering-calculation.txt';a.click();URL.revokeObjectURL(url)}} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-cyan-200">Export solution</button></div></div>}
        </article></div></div>}
    {section==='Formula Reference'&&<article className="space-y-3 rounded-2xl border border-white/10 bg-[#101827] p-5"><div><h2 className="font-semibold text-white">Formula reference and input-unit audit</h2><p className="mt-1 text-xs leading-5 text-slate-400">Each calculator lists its governing relationship, input units and limitations. Enter values in the units shown beside each field; conversions to coherent SI units are performed explicitly where required. This is a learning reference, not a substitute for the governing design standard.</p></div><input value={formulaQuery} onChange={e=>setFormulaQuery(e.target.value)} placeholder="Search formula, calculator or discipline..." className="field-input w-full"/>{groups.map(g=>{const items=g.tools.filter(t=>(g.name+' '+t.name+' '+t.formula+' '+t.fields.map(f=>f[1]).join(' ')).toLowerCase().includes(formulaQuery.toLowerCase()));return items.length?<section key={g.name} className="space-y-2"><h3 className="text-sm font-semibold text-cyan-200">{g.name}</h3>{items.map(t=><div key={t.name} className="rounded-xl border border-white/10 p-3"><p className="font-medium text-white">{t.name}</p><div className="mt-2 text-base font-semibold leading-relaxed text-cyan-200"><FormulaDisplay value={t.formula}/></div><p className="mt-1 text-xs text-slate-400">Inputs: {t.fields.map(f=>f[1]).join('; ')}</p><p className="mt-1 text-xs text-slate-500">{t.calculate(Object.fromEntries(t.fields.map(f=>[f[0],f[2]]))).note}</p></div>)}</section>:null})}</article>}
    {section==='Advanced Analysis'&&<AdvancedAnalysisSuite />}
    {section==='Numerical Methods'&&<div className="grid gap-4 xl:grid-cols-2">
      <article className="space-y-4 rounded-2xl border border-white/10 bg-[#101827] p-5"><div className="flex items-center gap-2"><Sigma className="text-cyan-300"/><h2 className="font-semibold text-white">Root finding</h2></div><p className="text-xs leading-5 text-slate-400">Supported expression syntax: x, numbers, + − × ÷, powers, parentheses, sin, cos, tan, sqrt, abs, exp, ln, log, pi and e. Use explicit multiplication.</p><label className="block text-xs text-slate-400">f(x)<input value={expression} onChange={e=>setExpression(e.target.value)} className="field-input mt-1 w-full"/></label><label className="block text-xs text-slate-400">Method<select value={method} onChange={e=>setMethod(e.target.value)} className="field-input mt-1 w-full">{['Bisection','False Position','Newton-Raphson','Secant'].map(x=><option key={x}>{x}</option>)}</select></label><div className="grid grid-cols-2 gap-3"><label className="text-xs text-slate-400">{method==='Newton-Raphson'?'Initial guess':'Lower / first value'}<input type="number" value={lower} onChange={e=>setLower(e.target.value)} className="field-input mt-1 w-full"/></label><label className="text-xs text-slate-400">{method==='Newton-Raphson'?'(unused)':'Upper / second value'}<input type="number" value={upper} onChange={e=>setUpper(e.target.value)} className="field-input mt-1 w-full"/></label><label className="text-xs text-slate-400">Tolerance<input type="number" step="any" value={tolerance} onChange={e=>setTolerance(e.target.value)} className="field-input mt-1 w-full"/></label><label className="text-xs text-slate-400">Maximum iterations<input type="number" value={iterations} onChange={e=>setIterations(e.target.value)} className="field-input mt-1 w-full"/></label></div><button onClick={calculateRoot} className="rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950">Find root</button>{root&&<div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4"><p className="text-xs text-cyan-200">Approximate root</p><p className="text-2xl font-bold text-white">x = {root.x.toPrecision(10)}</p><p className="text-xs text-slate-400">Iterations: {root.history.length} · Residual: {parseExpression(expression,root.x).toExponential(4)}</p><div className="mt-3 max-h-48 overflow-auto text-xs text-slate-300">{root.history.map(row=><p key={row.iteration}>Iteration {row.iteration}: x = {row.x.toPrecision(8)}, f(x) = {row.fx.toExponential(3)}</p>)}</div></div>}</article>
      <article className="space-y-3 rounded-2xl border border-white/10 bg-[#101827] p-5"><div className="flex items-center gap-2"><Grid3X3 className="text-cyan-300"/><h2 className="font-semibold text-white">Gaussian elimination · partial pivoting</h2></div><p className="text-xs text-slate-400">Enter an augmented matrix. Each row contains the coefficients followed by the right-hand-side value. Example: 2,1,-1,8</p><textarea value={matrix} onChange={e=>setMatrix(e.target.value)} rows={6} className="field-input w-full font-mono text-sm"/><button onClick={solveMatrix} className="rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950">Solve linear system</button>{matrixResult&&<div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4"><p className="font-semibold text-white">Solution vector</p>{matrixResult.map((x,i)=><p key={i} className="text-sm text-cyan-200">x{i+1} = {x.toPrecision(10)}</p>)}</div>}<p className="text-xs text-slate-500">A near-singular matrix may produce unstable results; assess conditioning before relying on the solution.</p></article>
      <article className="space-y-3 rounded-2xl border border-white/10 bg-[#101827] p-5 xl:col-span-2"><h2 className="font-semibold text-white">Numerical integration</h2><div className="grid gap-3 sm:grid-cols-2"><label className="text-xs text-slate-400">Integrand f(x)<input value={integrand} onChange={e=>setIntegrand(e.target.value)} className="field-input mt-1 w-full"/></label><label className="text-xs text-slate-400">Method<select value={integrationMethod} onChange={e=>setIntegrationMethod(e.target.value)} className="field-input mt-1 w-full"><option>Trapezoidal</option><option>Simpson</option></select></label><label className="text-xs text-slate-400">Lower bound<input type="number" value={intA} onChange={e=>setIntA(e.target.value)} className="field-input mt-1 w-full"/></label><label className="text-xs text-slate-400">Upper bound<input type="number" value={intB} onChange={e=>setIntB(e.target.value)} className="field-input mt-1 w-full"/></label><label className="text-xs text-slate-400">Intervals (Simpson requires even)<input type="number" value={intervals} onChange={e=>setIntervals(e.target.value)} className="field-input mt-1 w-full"/></label></div><button onClick={integrate} className="rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950">Integrate numerically</button>{integralResult!==null&&<div className="rounded-lg bg-cyan-400/5 p-3"><p className="text-xl font-bold text-cyan-200">Approximate integral = {integralResult.value.toPrecision(12)}</p><p className="mt-1 text-xs text-slate-400">Estimated discretization error ≈ {integralResult.errorEstimate.toExponential(3)} (refined-grid Richardson estimate)</p></div>}</article>
    </div>}
    {section==='Numerical Methods'&&<NumericalMethodsSuite />}
    {section==='Unit Converter'&&<article className="grid gap-4 rounded-2xl border border-white/10 bg-[#101827] p-5 lg:grid-cols-2"><div className="space-y-3"><h2 className="font-semibold text-white">Engineering unit conversion</h2><label className="block text-xs text-slate-400">Measurement category<select value={unitCategory} onChange={e=>{const c=e.target.value;setUnitCategory(c);const keys=c==='Temperature'?['°C','°F','K']:Object.keys(unitGroups[c]);setUnitFrom(keys[0]);setUnitTo(keys[1])}} className="field-input mt-1 w-full">{[...Object.keys(unitGroups),'Temperature'].map(x=><option key={x}>{x}</option>)}</select></label><label className="block text-xs text-slate-400">Value<input type="number" value={unitValue} onChange={e=>setUnitValue(e.target.value)} className="field-input mt-1 w-full"/></label><div className="grid grid-cols-2 gap-3"><label className="text-xs text-slate-400">From<select value={unitFrom} onChange={e=>setUnitFrom(e.target.value)} className="field-input mt-1 w-full">{(unitCategory==='Temperature'?['°C','°F','K']:Object.keys(units)).map(x=><option key={x}>{x}</option>)}</select></label><label className="text-xs text-slate-400">To<select value={unitTo} onChange={e=>setUnitTo(e.target.value)} className="field-input mt-1 w-full">{(unitCategory==='Temperature'?['°C','°F','K']:Object.keys(units)).map(x=><option key={x}>{x}</option>)}</select></label></div></div><div className="flex flex-col justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5"><p className="text-sm text-cyan-200">Converted value</p><p className="mt-2 break-all text-3xl font-bold text-white">{Number.isFinite(unitResult)?unitResult.toLocaleString(undefined,{maximumFractionDigits:10}):'Enter a valid value'}</p><p className="text-sm text-slate-400">{unitTo}</p><p className="mt-4 text-xs leading-5 text-slate-500">Includes length, area, volume, mass, force, pressure, energy, power, time, speed, density, flow, angle and temperature.</p></div></article>}
    {section==='Beam Analysis'&&<BeamAnalysis />}
    {section==='Surveying Analysis'&&<SurveyingAnalysis />}
    {section==='Geodetic Coordinates'&&<GeodeticCoordinates />}
    {section==='GNSS Baseline'&&<GNSSBaseline />}
    {section==='Hydraulic Analysis'&&<HydraulicAnalysis />}
    {section==='Electrical Analysis'&&<ElectricalAnalysis />}
    {section==='History'&&<article className="space-y-3 rounded-2xl border border-white/10 bg-[#101827] p-5"><div className="flex flex-wrap items-center justify-between gap-2"><div><h2 className="font-semibold text-white">Calculation history</h2><p className="text-xs text-slate-400">Saved on this device in this browser. Up to 50 recent calculations.</p></div><div className="flex gap-2"><button onClick={exportHistory} disabled={!history.length} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-cyan-200 disabled:opacity-40">Export CSV</button><button onClick={()=>{setHistory([]);localStorage.removeItem('engineeringHubCalculationHistory')}} disabled={!history.length} className="rounded-lg border border-red-400/20 px-3 py-2 text-xs text-red-300 disabled:opacity-40">Clear</button></div></div>{history.length?history.map(item=><div key={item.id} className="rounded-xl border border-white/10 p-3"><div className="flex flex-wrap justify-between gap-2"><p className="font-medium text-white">{item.name}</p><p className="text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</p></div><p className="mt-1 text-sm text-cyan-200">{String(item.value)} {item.unit}</p><div className="mt-1 text-sm leading-relaxed text-slate-500"><FormulaDisplay value={item.formula}/></div></div>):<p className="rounded-lg border border-dashed border-white/10 p-6 text-center text-sm text-slate-500">No calculations saved yet. Your completed calculations will appear here.</p>}</article>}
    {section==='Engineering Analysis'&&<div className="grid gap-4 md:grid-cols-2"><article className="rounded-2xl border border-white/10 bg-[#101827] p-5"><Activity className="mb-3 text-cyan-300"/><h2 className="font-semibold text-white">Beam analysis</h2><p className="mt-2 text-sm text-slate-400">Use the Civil & Structural calculators for simply supported beams with a central point load or a full-span uniformly distributed load. Results include support reactions and maximum bending moment.</p><p className="mt-3 text-xs text-slate-500">Dedicated beam cases, shear and moment diagrams, deflection, continuous beam estimates and structural analysis are available in the Beam Analysis and Advanced Analysis workspaces.</p></article><article className="rounded-2xl border border-white/10 bg-[#101827] p-5"><Ruler className="mb-3 text-cyan-300"/><h2 className="font-semibold text-white">Surveying analysis</h2><p className="mt-2 text-sm text-slate-400">Coordinate distance, grid azimuth, reduced level and simple circular-curve tangent calculations are available under Geodetic & Surveying.</p></article><article className="rounded-2xl border border-white/10 bg-[#101827] p-5"><Zap className="mb-3 text-cyan-300"/><h2 className="font-semibold text-white">Electrical analysis</h2><p className="mt-2 text-sm text-slate-400">Ohm’s law, balanced three-phase real power, RC time constant and LED resistor estimation are available under Electrical & Electronics.</p></article><article className="rounded-2xl border border-white/10 bg-[#101827] p-5"><Gauge className="mb-3 text-cyan-300"/><h2 className="font-semibold text-white">Fluid and process analysis</h2><p className="mt-2 text-sm text-slate-400">Flow rate, detention time, pollutant removal, hydrostatic pressure, gas state and concentration calculations are grouped by discipline.</p></article></div>}
    <p className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-200">Educational computation tools only. Verify assumptions, units, applicable Philippine regulations and current engineering standards. Do not use these outputs as the sole basis for construction, clinical, operational, radiation-safety or other regulated decisions.</p>
  </section>
}
