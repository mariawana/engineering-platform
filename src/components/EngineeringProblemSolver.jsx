import EngineeringMath from './EngineeringMath'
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


const additionalProblems = {
  'Civil Engineering': [
    make('Maximum moment: simply supported beam with central point load','Mmax = PL / 4','kN·m',[['p','Central point load P (kN)',40],['l','Beam span L (m)',6]],v=>v.p*v.l/4,v=>'P = '+v.p+' kN; L = '+v.l+' m',v=>'Mmax = ('+v.p+')('+v.l+') / 4','Applies to a simply supported beam with one concentrated load at midspan.'),
    make('Average shear stress in a rectangular section','τavg = V / A','MPa',[['v','Shear force V (kN)',60],['a','Area A (mm²)',12000]],v=>v.v*1000/v.a,v=>'V = '+v.v+' kN = '+v.v*1000+' N; A = '+v.a+' mm²',v=>'τavg = '+(v.v*1000)+' / '+v.a,'Average shear stress only; actual distribution in a rectangular beam is nonuniform.')
  ],
  'Mechanical Engineering': [
    make('Hydrostatic pressure at depth','p = ρgh','kPa',[['rho','Fluid density ρ (kg/m³)',1000],['h','Depth h (m)',4]],v=>v.rho*9.80665*v.h/1000,v=>'ρ = '+v.rho+' kg/m³; g = 9.80665 m/s²; h = '+v.h+' m',v=>'p = '+v.rho+'(9.80665)('+v.h+') / 1000','Gauge pressure for a static fluid of uniform density.'),
    make('Thermal efficiency of a heat engine','η = (Qin − Qout) / Qin × 100%','%',[['qin','Heat input Qin (kJ)',800],['qout','Heat rejected Qout (kJ)',500]],v=>(v.qin-v.qout)/v.qin*100,v=>'Qin = '+v.qin+' kJ; Qout = '+v.qout+' kJ',v=>'η = ('+v.qin+' − '+v.qout+') / '+v.qin+' × 100%','Energy efficiency based on heat input and rejected heat; assumes no other energy terms.')
  ],
  'Electrical Engineering': [
    make('Equivalent resistance of series resistors','Req = R1 + R2 + R3','Ω',[['r1','Resistance R1 (Ω)',10],['r2','Resistance R2 (Ω)',20],['r3','Resistance R3 (Ω)',30]],v=>v.r1+v.r2+v.r3,v=>'R1 = '+v.r1+' Ω; R2 = '+v.r2+' Ω; R3 = '+v.r3+' Ω',v=>'Req = '+v.r1+' + '+v.r2+' + '+v.r3,'Valid for resistors connected in one series path.'),
    make('Three-phase real power','P = √3 VL IL PF','kW',[['v','Line voltage VL (V)',400],['i','Line current IL (A)',20],['pf','Power factor',0.85]],v=>Math.sqrt(3)*v.v*v.i*v.pf/1000,v=>'VL = '+v.v+' V; IL = '+v.i+' A; PF = '+v.pf,v=>'P = √3('+v.v+')('+v.i+')('+v.pf+') / 1000','Balanced three-phase system using line-to-line RMS voltage and line current.')
  ],
  'Electronics Engineering': [
    make('RC circuit time constant','τ = RC','ms',[['r','Resistance R (kΩ)',10],['c','Capacitance C (µF)',22]],v=>v.r*v.c,v=>'R = '+v.r+' kΩ; C = '+v.c+' µF',v=>'τ = ('+v.r+')('+v.c+') ms','For a first-order ideal RC circuit; kΩ multiplied by µF gives milliseconds.'),
    make('Voltage divider output','Vout = Vin × R2 / (R1 + R2)','V',[['vin','Input voltage Vin (V)',12],['r1','Upper resistance R1 (kΩ)',4],['r2','Lower resistance R2 (kΩ)',2]],v=>v.vin*v.r2/(v.r1+v.r2),v=>'Vin = '+v.vin+' V; R1 = '+v.r1+' kΩ; R2 = '+v.r2+' kΩ',v=>'Vout = '+v.vin+' × '+v.r2+' / ('+v.r1+' + '+v.r2+')','Assumes the output is unloaded or the load resistance is much larger than R2.')
  ],
  'Computer Engineering': [
    make('CPU execution time','T = IC × CPI / f','s',[['ic','Instruction count (million)',50],['cpi','Average cycles per instruction',2],['f','Clock frequency (GHz)',2.5]],v=>v.ic*1e6*v.cpi/(v.f*1e9),v=>'IC = '+v.ic+' million; CPI = '+v.cpi+'; f = '+v.f+' GHz',v=>'T = ('+v.ic+' × 10⁶)('+v.cpi+') / ('+v.f+' × 10⁹)','Simplified CPU performance model; ignores stalls and other system overhead unless reflected in CPI.'),
    make('Data transfer time','t = data size / transfer rate','s',[['size','Data size (MB)',250],['rate','Transfer rate (MB/s)',50]],v=>v.size/v.rate,v=>'Data = '+v.size+' MB; rate = '+v.rate+' MB/s',v=>'t = '+v.size+' / '+v.rate,'Uses matching decimal MB units for both data size and transfer rate.')
  ],
  'Chemical Engineering': [
    make('Molarity of a solution','M = n / V','mol/L',[['n','Solute amount n (mol)',0.5],['v','Solution volume V (L)',2]],v=>v.n/v.v,v=>'n = '+v.n+' mol; V = '+v.v+' L',v=>'M = '+v.n+' / '+v.v,'Molarity uses final solution volume, not solvent volume.'),
    make('Half-life of a first-order reaction','t½ = 0.693 / k','s',[['k','Rate constant k (s⁻¹)',0.035]],v=>0.69314718056/v.k,v=>'k = '+v.k+' s⁻¹',v=>'t½ = 0.693 / '+v.k,'Applies to a first-order reaction with a constant rate coefficient.')
  ],
  'Industrial Engineering': [
    make('Economic order quantity','EOQ = √(2DS / H)','units',[['d','Annual demand D (units/year)',12000],['s','Ordering cost S (currency/order)',250],['h','Annual holding cost H (currency/unit/year)',20]],v=>Math.sqrt(2*v.d*v.s/v.h),v=>'D = '+v.d+' units/year; S = '+v.s+' per order; H = '+v.h+' per unit-year',v=>'EOQ = √[2('+v.d+')('+v.s+') / '+v.h+']','Basic EOQ assumptions include steady demand, fixed ordering cost, and no quantity discounts.'),
    make('Takt time','Takt = available production time / customer demand','min/unit',[['time','Available time (min/shift)',450],['demand','Required units per shift',300]],v=>v.time/v.demand,v=>'Available time = '+v.time+' min; demand = '+v.demand+' units',v=>'Takt = '+v.time+' / '+v.demand,'Available time should exclude planned breaks and downtime according to the chosen production definition.')
  ],
  'Geodetic Engineering': [
    make('Azimuth from coordinate differences','Azimuth = atan2(ΔE, ΔN)','°',[['de','Easting difference ΔE (m)',100],['dn','Northing difference ΔN (m)',100]],v=>(Math.atan2(v.de,v.dn)*180/Math.PI+360)%360,v=>'ΔE = '+v.de+' m; ΔN = '+v.dn+' m',v=>'Azimuth = atan2('+v.de+', '+v.dn+'), converted to 0°–360° clockwise from north','Grid azimuth from northing/easting differences; apply grid-to-ground and datum considerations where required.'),
    make('Trapezoidal area from offsets','A = d[(O1 + On)/2 + ΣOintermediate]','m²',[['d','Equal interval d (m)',10],['o1','First offset O1 (m)',2],['om','Sum of intermediate offsets (m)',18],['on','Last offset On (m)',4]],v=>v.d*(v.o1/2+v.om+v.on/2),v=>'d = '+v.d+' m; first offset = '+v.o1+' m; sum of intermediate offsets = '+v.om+' m; last offset = '+v.on+' m',v=>'A = '+v.d+'[('+v.o1+' + '+v.on+')/2 + '+v.om+']','Trapezoidal rule with equally spaced offsets along the baseline.')
  ],
  'Agricultural and Biosystems Engineering': [
    make('Hydraulic power delivered by a pump','Ph = ρgQH','W',[['rho','Water density ρ (kg/m³)',1000],['q','Discharge Q (m³/s)',0.02],['h','Total head H (m)',15]],v=>v.rho*9.80665*v.q*v.h,v=>'ρ = '+v.rho+' kg/m³; Q = '+v.q+' m³/s; H = '+v.h+' m',v=>'Ph = '+v.rho+'(9.80665)('+v.q+')('+v.h+')','Hydraulic output power only; required shaft input is higher when pump efficiency is below 100%.'),
    make('Irrigation water volume','V = depth × field area','m³',[['d','Applied water depth (mm)',50],['a','Field area (ha)',2]],v=>v.d/1000*v.a*10000,v=>'Depth = '+v.d+' mm = '+v.d/1000+' m; area = '+v.a+' ha = '+v.a*10000+' m²',v=>'V = '+(v.d/1000)+' × '+(v.a*10000),'Gross field volume; application efficiency and conveyance losses are not included.')
  ],
  'Aerospace Engineering': [
    make('Dynamic pressure','q = ½ρV²','Pa',[['rho','Air density ρ (kg/m³)',1.225],['speed','Air speed V (m/s)',70]],v=>0.5*v.rho*v.speed*v.speed,v=>'ρ = '+v.rho+' kg/m³; V = '+v.speed+' m/s',v=>'q = 0.5('+v.rho+')('+v.speed+')²','Incompressible-flow dynamic pressure; high-speed compressibility effects may require additional analysis.'),
    make('Mach number','M = V / a','dimensionless',[['v','Flight speed V (m/s)',250],['a','Local speed of sound a (m/s)',340]],v=>v.v/v.a,v=>'V = '+v.v+' m/s; a = '+v.a+' m/s',v=>'M = '+v.v+' / '+v.a,'Mach number is the ratio of flow speed to local speed of sound.')
  ],
  'Biomedical Engineering': [
    make('Blood-flow rate from pressure difference','Q = ΔP / R','mL/s',[['dp','Pressure difference ΔP (mmHg)',40],['r','Flow resistance R (mmHg·s/mL)',2]],v=>v.dp/v.r,v=>'ΔP = '+v.dp+' mmHg; R = '+v.r+' mmHg·s/mL',v=>'Q = '+v.dp+' / '+v.r,'Lumped-parameter analogy for teaching; real cardiovascular flow is pulsatile and more complex.'),
    make('Signal-to-noise ratio','SNR = 10 log10(Psignal / Pnoise)','dB',[['ps','Signal power',100],['pn','Noise power',2]],v=>10*Math.log10(v.ps/v.pn),v=>'Signal power = '+v.ps+'; noise power = '+v.pn,v=>'SNR = 10 log10('+v.ps+' / '+v.pn+')','Signal and noise power values must use the same units and measurement bandwidth.')
  ],
  'Environmental Engineering': [
    make('Biochemical oxygen demand removal','η = (BODin − BODout) / BODin × 100%','%',[['i','Influent BOD (mg/L)',220],['o','Effluent BOD (mg/L)',25]],v=>(v.i-v.o)/v.i*100,v=>'BODin = '+v.i+' mg/L; BODout = '+v.o+' mg/L',v=>'η = ('+v.i+' − '+v.o+') / '+v.i+' × 100%','Compare representative samples on the same analytical basis and sampling period.'),
    make('Pollutant mass loading','Load = concentration × flow','kg/day',[['c','Concentration (mg/L)',30],['q','Flow (m³/day)',1500]],v=>v.c*v.q/1000,v=>'C = '+v.c+' mg/L; Q = '+v.q+' m³/day',v=>'Load = '+v.c+' × '+v.q+' / 1000','Conversion uses 1 mg/L × 1 m³ = 1 g; divide by 1000 for kg.')
  ],
  'Geological Engineering': [
    make('Bulk density','ρbulk = mass / total volume','kg/m³',[['m','Sample mass (kg)',48],['v','Total sample volume (m³)',0.02]],v=>v.m/v.v,v=>'Mass = '+v.m+' kg; total volume = '+v.v+' m³',v=>'ρbulk = '+v.m+' / '+v.v,'Use total specimen volume, including void spaces.'),
    make('Porosity','n = Vvoid / Vtotal × 100%','%',[['void','Void volume (cm³)',35],['total','Total volume (cm³)',100]],v=>v.void/v.total*100,v=>'Void volume = '+v.void+' cm³; total volume = '+v.total+' cm³',v=>'n = '+v.void+' / '+v.total+' × 100%','Void volume cannot exceed total volume; distinguish total porosity from effective porosity.')
  ],
  'Marine Engineering': [
    make('Displacement mass','m = ρV','tonnes',[['rho','Water density (kg/m³)',1025],['v','Displaced volume (m³)',800]],v=>v.rho*v.v/1000,v=>'ρ = '+v.rho+' kg/m³; displaced volume = '+v.v+' m³',v=>'m = '+v.rho+' × '+v.v+' / 1000','Mass of displaced water; seawater density varies with temperature and salinity.'),
    make('Propeller advance ratio','J = VA / (nD)','dimensionless',[['va','Vessel advance speed (m/s)',5],['n','Propeller rotation rate (rev/s)',3],['d','Propeller diameter (m)',2]],v=>v.va/(v.n*v.d),v=>'VA = '+v.va+' m/s; n = '+v.n+' rev/s; D = '+v.d+' m',v=>'J = '+v.va+' / ('+v.n+' × '+v.d+')','Use consistent SI units and propeller rate in revolutions per second.')
  ],
  'Mining Engineering': [
    make('Ore tonnage from volume and density','T = Vρ','tonnes',[['v','Ore volume (m³)',2500],['rho','Bulk density (t/m³)',2.7]],v=>v.v*v.rho,v=>'V = '+v.v+' m³; bulk density = '+v.rho+' t/m³',v=>'T = '+v.v+' × '+v.rho,'In-situ tonnage estimate; account for density variation and dilution.'),
    make('Stripping ratio','SR = waste volume / ore volume','ratio',[['w','Waste volume (m³)',60000],['o','Ore volume (m³)',20000]],v=>v.w/v.o,v=>'Waste = '+v.w+' m³; ore = '+v.o+' m³',v=>'SR = '+v.w+' / '+v.o,'Volume basis is used for both quantities; do not mix volume and mass bases.')
  ],
  'Metallurgical Engineering': [
    make('Concentration ratio','CR = feed mass / concentrate mass','ratio',[['f','Feed mass (t)',1000],['c','Concentrate mass (t)',80]],v=>v.f/v.c,v=>'Feed = '+v.f+' t; concentrate = '+v.c+' t',v=>'CR = '+v.f+' / '+v.c,'Mass-based concentration ratio for a simplified beneficiation balance.'),
    make('Mass of contained metal','Metal mass = ore mass × grade','tonnes',[['m','Ore mass (t)',500],['g','Metal grade (%)',2.5]],v=>v.m*v.g/100,v=>'Ore mass = '+v.m+' t; grade = '+v.g+'%',v=>'Contained metal = '+v.m+' × '+v.g+' / 100','Contained metal before recovery losses.')
  ],
  'Sanitary Engineering': [
    make('Manning flow in a full circular pipe','Q = (1/n) A R^(2/3) S^(1/2)','m³/s',[['n','Manning roughness n',0.013],['d','Pipe internal diameter (m)',0.3],['s','Hydraulic slope S (m/m)',0.001]],v=>{const a=Math.PI*v.d*v.d/4;const r=v.d/4;return (1/v.n)*a*Math.pow(r,2/3)*Math.sqrt(v.s)},v=>'n = '+v.n+'; D = '+v.d+' m; S = '+v.s+'; A = πD²/4; R = D/4',v=>'Q = (1/'+v.n+') [π('+v.d+')²/4] [('+v.d+')/4]^(2/3) ('+v.s+')^(1/2)','Manning equation for steady uniform flow in a full circular conduit; verify applicable design criteria.'),
    make('Chemical mass required for a target dose','Mass = dose × water volume','kg',[['dose','Required dose (mg/L)',3],['vol','Water volume (m³)',500]],v=>v.dose*v.vol/1000,v=>'Dose = '+v.dose+' mg/L; water volume = '+v.vol+' m³',v=>'Mass = '+v.dose+' × '+v.vol+' / 1000','Theoretical active chemical mass; adjust for product strength and process demand.')
  ],
  'Petroleum Engineering': [
    make('API gravity from specific gravity','°API = 141.5 / SG − 131.5','°API',[['sg','Specific gravity at reference temperature',0.85]],v=>141.5/v.sg-131.5,v=>'Specific gravity = '+v.sg,v=>'°API = 141.5 / '+v.sg+' − 131.5','Specific gravity must be measured at the reference temperature specified by the applicable standard.'),
    make('Formation volume factor','Bo = reservoir oil volume / stock-tank oil volume','RB/STB',[['reservoir','Reservoir oil volume (m³)',1.2],['stock','Stock-tank oil volume (m³)',1]],v=>v.reservoir/v.stock,v=>'Reservoir volume = '+v.reservoir+' m³; stock-tank volume = '+v.stock+' m³',v=>'Bo = '+v.reservoir+' / '+v.stock,'Simplified ratio definition; actual PVT analysis requires representative fluid data.')
  ],
  'Materials Engineering': [
    make('Elastic normal strain','ε = ΔL / L₀','dimensionless',[['dl','Change in length ΔL (mm)',0.5],['l','Original length L₀ (mm)',250]],v=>v.dl/v.l,v=>'ΔL = '+v.dl+' mm; L₀ = '+v.l+' mm',v=>'ε = '+v.dl+' / '+v.l,'Engineering strain under the original-length definition.'),
    make('Young’s modulus from stress and strain','E = σ / ε','GPa',[['s','Normal stress σ (MPa)',150],['e','Elastic strain ε',0.00075]],v=>v.s/v.e/1000,v=>'σ = '+v.s+' MPa; ε = '+v.e,v=>'E = '+v.s+' / '+v.e+' MPa = '+(v.s/v.e/1000)+' GPa','Applies in the linear-elastic range; strain must be dimensionless.')
  ],
  'Nuclear Engineering': [
    make('Radioactive decay constant','λ = 0.693 / T½','1/time',[['half','Half-life T½ (hours)',6]],v=>0.69314718056/v.half,v=>'T½ = '+v.half+' hours',v=>'λ = 0.693 / '+v.half,'The time unit of λ is the reciprocal of the time unit used for half-life.'),
    make('Activity from number of radioactive atoms','A = λN','Bq',[['lambda','Decay constant λ (s⁻¹)',0.0001],['n','Number of radioactive atoms',5e12]],v=>v.lambda*v.n,v=>'λ = '+v.lambda+' s⁻¹; N = '+v.n+' atoms',v=>'A = '+v.lambda+' × '+v.n,'Activity in becquerels (decays per second); this is not a dose or safety calculation.')
  ]
}
Object.entries(additionalProblems).forEach(([discipline, problems]) => problemBank[discipline].push(...problems))

function FormulaSolver() {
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
        <h3 className="mb-3 text-base font-semibold text-white">{problem.title}</h3><div className="mb-4 rounded-xl bg-black/20 p-4"><p className="text-xs text-slate-500">Governing equation</p><div className="mt-2 overflow-x-auto text-lg text-cyan-100"><EngineeringMath value={problem.formula} display /></div></div>
        <div className="grid gap-3 sm:grid-cols-2">{problem.fields.map(([key,label,initial])=><label key={key} className="text-xs text-slate-400">{label}<input type="number" step="any" value={values[discipline+'|'+problem.title+'|'+key] ?? initial} onChange={e=>setValues(old=>({...old,[discipline+'|'+problem.title+'|'+key]:e.target.value}))} className="field-input mt-1 w-full"/></label>)}</div>
        <div className="mt-5 flex items-start gap-2 rounded-xl border border-amber-300/10 bg-amber-300/5 p-3 text-xs leading-5 text-amber-100/80"><Lightbulb size={16} className="mt-0.5 shrink-0"/>Check that all values use the units shown. The solver covers selected foundational equations, not complete design procedures.</div>
      </section>
      <section className="space-y-4">
        <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/5 p-5"><div className="flex items-center gap-2 text-cyan-200"><CheckCircle2 size={18}/><h2 className="font-semibold">Final answer</h2></div><p className="mt-4 break-words text-3xl font-bold text-white">{invalid?'Check your inputs':result.toLocaleString(undefined,{maximumFractionDigits:6})+' '+problem.unit}</p><p className="mt-2 text-xs text-slate-400">Calculated from the selected equation and your current inputs.</p></div>
        <div className="rounded-2xl border border-white/10 bg-[#101827] p-5"><button type="button" onClick={()=>setShowSteps(v=>!v)} className="flex w-full items-center justify-between gap-3 text-left"><span className="flex items-center gap-2 font-semibold text-white"><ClipboardList size={18} className="text-cyan-300"/>Step-by-step solution</span><span className="text-xs text-cyan-300">{showSteps?'Hide':'Show'}</span></button>{showSteps&&<div className="mt-4 space-y-4">{stepRows.map(([heading,body],index)=><div key={heading} className="flex gap-3"><div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-300/10 text-xs font-bold text-cyan-200">{index+1}</div><div><p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">{heading}</p>{heading==='Formula'||heading==='Substitution'?<div className="mt-2 overflow-x-auto rounded-lg bg-black/20 px-3 py-2 text-base leading-8 text-slate-100"><EngineeringMath value={body} display /></div>:<p className="mt-1 break-words text-sm leading-6 text-slate-300">{body}</p>}</div></div>)}<div className="rounded-xl bg-black/20 p-3"><p className="text-xs font-semibold text-slate-300">Engineering note</p><p className="mt-1 text-xs leading-5 text-slate-400">{problem.note}</p></div></div>}</div>
      </section>
    </div>
    <div className="rounded-xl border border-white/10 p-4 text-xs leading-5 text-slate-500"><BookOpenCheck size={15} className="mr-2 inline text-cyan-300"/>Educational reference only. Confirm assumptions, significant figures, material properties, boundary conditions, local codes, and safety standards before applying results in practice.</div>
  </div>
}


function solveLinearSystem(matrix,rhs){
 const a=matrix.map((r,i)=>[...r,rhs[i]]),n=rhs.length;
 for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(a[i][k])>Math.abs(a[p][k]))p=i;if(Math.abs(a[p][k])<1e-10)throw new Error('The model is unstable, redundant, or not statically determinate. Check geometry, supports, and connectivity.');[a[k],a[p]]=[a[p],a[k]];const d=a[k][k];for(let j=k;j<=n;j++)a[k][j]/=d;for(let i=0;i<n;i++)if(i!==k){const q=a[i][k];for(let j=k;j<=n;j++)a[i][j]-=q*a[k][j]}}
 return a.map(r=>r[n])
}
function parseRows(text,count,label){const rows=text.split(/\\n+/).map(s=>s.trim()).filter(Boolean).map(s=>s.split(/[,;\\s]+/));if(rows.some(r=>r.length!==count))throw new Error(label+' rows must each contain '+count+' comma-separated values.');return rows}
function analyzeGeneralTruss(nodesText,membersText,supportsText,loadsText,ft,fc){
 const nr=parseRows(nodesText,3,'Joint'),mr=parseRows(membersText,3,'Member'),sr=parseRows(supportsText,2,'Support'),lr=parseRows(loadsText,3,'Load');
 const nodes=nr.map(([id,x,y])=>({id,x:Number(x),y:Number(y)}));
 if(nodes.length<2||nodes.some(n=>!n.id||!Number.isFinite(n.x)||!Number.isFinite(n.y)))throw new Error('Enter valid joint IDs and numeric x,y coordinates.');
 const ids=new Set(nodes.map(n=>n.id));if(ids.size!==nodes.length)throw new Error('Joint IDs must be unique.');
 const members=mr.map(([id,a,b])=>({id,a,b}));if(!members.length||members.some(m=>!m.id||!ids.has(m.a)||!ids.has(m.b)||m.a===m.b))throw new Error('Each member must have a unique name and connect two different existing joints.');
 if(new Set(members.map(m=>m.id)).size!==members.length)throw new Error('Member names must be unique.');
 const supports=sr.map(([node,type])=>({node,type:type.toLowerCase()}));const reactions=[];
 supports.forEach(s=>{if(!ids.has(s.node))throw new Error('Support references unknown joint '+s.node);if(s.type==='pin')reactions.push({node:s.node,axis:'x',name:'R'+s.node+'x'},{node:s.node,axis:'y',name:'R'+s.node+'y'});else if(s.type==='roller-x')reactions.push({node:s.node,axis:'x',name:'R'+s.node+'x'});else if(s.type==='roller-y')reactions.push({node:s.node,axis:'y',name:'R'+s.node+'y'});else throw new Error('Support type must be pin, roller-x, or roller-y.')});
 const loads=lr.map(([node,fx,fy])=>({node,fx:Number(fx),fy:Number(fy)}));if(loads.some(l=>!ids.has(l.node)||!Number.isFinite(l.fx)||!Number.isFinite(l.fy)))throw new Error('Loads must reference existing joints and have numeric Fx,Fy in kN.');
 const unknowns=[...members.map(m=>m.id),...reactions.map(r=>r.name)],eqCount=2*nodes.length;
 if(unknowns.length!==eqCount)throw new Error('For this direct equilibrium solver, the model must be statically determinate: members + reaction components must equal 2 × joints ('+eqCount+'). Current unknowns: '+unknowns.length+'.');
 const equations=nodes.flatMap(node=>['x','y'].map(axis=>{const row=Array(unknowns.length).fill(0);members.forEach((m,i)=>{if(node.id!==m.a&&node.id!==m.b)return;const a=nodes.find(n=>n.id===m.a),b=nodes.find(n=>n.id===m.b),dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy);if(L<1e-10)throw new Error('Member '+m.id+' has zero length.');const v=(axis==='x'?dx:dy)/L;row[i]=node.id===m.a?v:-v});reactions.forEach((r,i)=>{if(r.node===node.id&&r.axis===axis)row[members.length+i]=1});const load=loads.filter(l=>l.node===node.id).reduce((sum,l)=>sum+(axis==='x'?l.fx:l.fy),0);return {row,rhs:-load}}));
 const values=solveLinearSystem(equations.map(e=>e.row),equations.map(e=>e.rhs));
 const forces=members.map((m,i)=>({name:m.id,force:values[i],area:Math.abs(values[i])*1000/(values[i]>=0?ft:fc)}));
 return {reactions:reactions.map((r,i)=>({name:r.name,value:values[members.length+i]})),forces}
}
export function TrussSolver(){
 const sample={nodes:'A,0,0\nB,4,3\nC,8,0',members:'AB,A,B\nBC,B,C\nAC,A,C',supports:'A,pin\nC,roller-y',loads:'B,0,-20'};
 const [nodes,setNodes]=useState(sample.nodes),[members,setMembers]=useState(sample.members),[supports,setSupports]=useState(sample.supports),[loads,setLoads]=useState(sample.loads);
 const [tension,setTension]=useState('150'),[compression,setCompression]=useState('120'),[showSteps,setShowSteps]=useState(false),[result,setResult]=useState(null),[error,setError]=useState('');
 const liveModel=useMemo(()=>{
  const parse=text=>text.split(/\r?\n/).map(line=>line.split(',').map(v=>v.trim())).filter(row=>row.some(Boolean));
  const ns=parse(nodes).map(([id,x,y])=>({id,x:Number(x),y:Number(y)})).filter(n=>n.id&&Number.isFinite(n.x)&&Number.isFinite(n.y));
  const ms=parse(members).map(([id,a,b])=>({id,a,b})).filter(m=>m.id&&ns.some(n=>n.id===m.a)&&ns.some(n=>n.id===m.b));
  const ss=parse(supports).map(([joint,type])=>({joint,type:(type||'').toLowerCase()})).filter(s=>ns.some(n=>n.id===s.joint));
  const ls=parse(loads).map(([joint,fx,fy])=>({joint,fx:Number(fx),fy:Number(fy)})).filter(l=>ns.some(n=>n.id===l.joint)&&Number.isFinite(l.fx)&&Number.isFinite(l.fy));
  if(!ns.length)return null;
  const xs=ns.map(n=>n.x),ys=ns.map(n=>n.y),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys),spanX=maxX-minX||1,spanY=maxY-minY||1,scale=Math.min(620/(spanX*1.18),330/(spanY*1.35));
  const px=x=>65+(x-minX)*scale+(620-spanX*scale)/2,py=y=>390-(y-minY)*scale-(330-spanY*scale)/2;
  return {ns,ms,ss,ls,px,py};
 },[nodes,members,supports,loads]);
 function calculate(){setError('');setResult(null);try{const ft=Number(tension),fc=Number(compression);if(!(ft>0&&fc>0&&Number.isFinite(ft)&&Number.isFinite(fc)))throw new Error('Allowable tensile and compressive stresses must be positive MPa values.');setResult(analyzeGeneralTruss(nodes,members,supports,loads,ft,fc))}catch(e){setError(e.message)}}
 function loadSample(){setNodes(sample.nodes);setMembers(sample.members);setSupports(sample.supports);setLoads(sample.loads);setResult(null);setError('')}
 const area=result?.forces||[];
 return <div className="space-y-5 min-w-0">
 <header><p className="text-xs font-semibold uppercase tracking-[.2em] text-cyan-300">Civil & structural engineering</p><h2 className="mt-2 text-2xl font-bold text-white">General 2D Truss Solver</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">Edit joint coordinates, members, supports, and loads. The structural sketch updates as you type; analyze the model to calculate reactions, member forces, and preliminary areas.</p></header>
 <section className="overflow-hidden rounded-2xl border border-cyan-300/20 bg-[#0b1422] p-3 sm:p-4">
  <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="font-semibold text-white">Live structure preview</h3><p className="text-xs text-slate-400">Updates automatically from your entries</p></div><span className="rounded-full border border-cyan-300/20 px-2.5 py-1 text-[11px] text-cyan-200">LIVE MODEL</span></div>
  <div className="mt-3 overflow-x-auto rounded-xl bg-[#080f1b]"><svg viewBox="0 0 750 440" role="img" aria-label="Live truss structure drawing" className="block h-auto w-full min-w-[320px]">
   <defs><marker id="truss-load-arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#fb7185"/></marker></defs>
   {liveModel&&<g>
    {liveModel.ms.map(m=>{const a=liveModel.ns.find(n=>n.id===m.a),b=liveModel.ns.find(n=>n.id===m.b);return <g key={m.id}><line x1={liveModel.px(a.x)} y1={liveModel.py(a.y)} x2={liveModel.px(b.x)} y2={liveModel.py(b.y)} stroke="#67e8f9" strokeWidth="4" strokeLinecap="round"/><text x={(liveModel.px(a.x)+liveModel.px(b.x))/2} y={(liveModel.py(a.y)+liveModel.py(b.y))/2-10} fill="#a5f3fc" fontSize="13" textAnchor="middle">{m.id}</text></g>})}
    {liveModel.ss.map((s,i)=>{const n=liveModel.ns.find(v=>v.id===s.joint),x=liveModel.px(n.x),y=liveModel.py(n.y);let d='M '+x+' '+(y+9)+' l -13 20 h 26 z';if(s.type==='roller-y')d='M '+(x-13)+' '+(y+12)+' l 13 16 l 13 -16 z';if(s.type==='roller-x')d='M '+(x-25)+' '+(y-12)+' l 16 12 l -16 12 z';return <g key={i} stroke="#fbbf24" strokeWidth="2" fill="none"><path d={d}/><text x={x+17} y={y+34} stroke="none" fill="#fbbf24" fontSize="11">{s.type}</text></g>})}
    {liveModel.ls.map((l,i)=>{const n=liveModel.ns.find(v=>v.id===l.joint),x=liveModel.px(n.x),y=liveModel.py(n.y),dx=l.fx*2,dy=-l.fy*2;return <g key={i}><line x1={x-dx} y1={y-dy} x2={x} y2={y} stroke="#fb7185" strokeWidth="3" markerEnd="url(#truss-load-arrow)"/><text x={x-dx-8} y={y-dy-8} textAnchor="end" fill="#fda4af" fontSize="12">{l.fx},{l.fy} kN</text></g>})}
    {liveModel.ns.map(n=><g key={n.id}><circle cx={liveModel.px(n.x)} cy={liveModel.py(n.y)} r="7" fill="#e2e8f0" stroke="#0891b2" strokeWidth="3"/><text x={liveModel.px(n.x)+11} y={liveModel.py(n.y)-12} fill="#f8fafc" fontSize="14" fontWeight="600">{n.id}</text></g>)}
   </g>}
   {!liveModel&&<text x="375" y="220" textAnchor="middle" fill="#94a3b8" fontSize="15">Enter valid joint coordinates to preview the structure</text>}
  </svg></div>
  <div className="mt-2 flex flex-wrap gap-4 text-[11px] text-slate-400"><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-cyan-300"/>Members</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-amber-300"/>Supports</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-rose-400"/>Applied loads</span></div>
 </section>
 <div className="grid min-w-0 gap-4 lg:grid-cols-2">
 {[[nodes,setNodes,'Joints','One per line: ID, x, y (m)','A,0,0'],[members,setMembers,'Members','One per line: member ID, start joint, end joint','AB,A,B'],[supports,setSupports,'Supports','One per line: joint, pin / roller-x / roller-y','A,pin'],[loads,setLoads,'Applied loads','One per line: joint, Fx, Fy (kN)','B,0,-20']].map(([value,setter,label,hint,placeholder])=><label key={label} className="block min-w-0 rounded-xl border border-white/10 bg-[#101827] p-4 text-xs text-slate-300"><span className="font-semibold text-white">{label}</span><span className="mt-1 block text-slate-500">{hint}</span><textarea value={value} onChange={e=>{setter(e.target.value);setResult(null)}} rows={4} placeholder={placeholder} className="field-input mt-3 block min-h-28 w-full max-w-full resize-y font-mono text-sm"/></label>)}
 </div>
 <div className="grid gap-3 sm:grid-cols-2"><label className="min-w-0 text-xs text-slate-400">Allowable tensile stress (MPa)<input type="number" min="0" step="any" value={tension} onChange={e=>{setTension(e.target.value);setResult(null)}} className="field-input mt-2 min-h-12 w-full"/></label><label className="min-w-0 text-xs text-slate-400">Allowable compressive stress (MPa)<input type="number" min="0" step="any" value={compression} onChange={e=>{setCompression(e.target.value);setResult(null)}} className="field-input mt-2 min-h-12 w-full"/></label></div>
 <div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><button type="button" onClick={calculate} className="min-h-12 w-full rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 active:scale-[.99]">Analyze truss</button><button type="button" onClick={loadSample} className="min-h-12 w-full rounded-xl border border-white/15 bg-[#101827] px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10 active:scale-[.99]">Load sample model</button></div>
 {error&&<p role="alert" className="rounded-lg border border-rose-400/20 bg-rose-400/5 p-3 text-sm text-rose-300">{error}</p>}
 {result&&<div className="grid min-w-0 gap-4 lg:grid-cols-2"><section className="rounded-xl border border-cyan-300/20 bg-cyan-300/5 p-4"><h3 className="font-semibold text-white">Support reactions (kN)</h3>{result.reactions.map(r=><p key={r.name} className="mt-2 text-sm text-slate-200">{r.name}: <strong>{r.value.toFixed(4)}</strong></p>)}</section><section className="min-w-0 rounded-xl border border-white/10 bg-[#101827] p-4"><h3 className="font-semibold text-white">Member forces & preliminary areas</h3><div className="mt-3 overflow-x-auto"><table className="w-full min-w-[420px] text-left text-xs"><thead className="text-slate-400"><tr><th className="py-2">Member</th><th>Force (kN)</th><th>Type</th><th>Area (mm²)</th></tr></thead><tbody>{area.map(m=><tr key={m.name} className="border-t border-white/10 text-slate-200"><td className="py-2">{m.name}</td><td>{Math.abs(m.force).toFixed(4)}</td><td>{Math.abs(m.force)<1e-8?'Zero':m.force>0?'Tension':'Compression'}</td><td>{m.area.toFixed(2)}</td></tr>)}</tbody></table></div></section></div>}
 <section className="rounded-xl border border-white/10 bg-[#101827] p-4"><button type="button" onClick={()=>setShowSteps(v=>!v)} aria-expanded={showSteps} className="flex min-h-10 w-full items-center justify-between gap-3 text-left font-semibold text-white"><span>Method, assumptions & limitations</span><span className="shrink-0 text-xs text-cyan-300">{showSteps?'Hide':'Show'}</span></button>{showSteps&&<div className="mt-3 space-y-2 text-sm leading-6 text-slate-300"><p>Uses joint equilibrium: ΣFx = 0 and ΣFy = 0 at every joint, solved as a simultaneous linear system.</p><p>Positive axial force indicates tension; negative indicates compression. Preliminary area is A = |P| / σallow, using the tensile or compressive allowable stress selected above.</p><p>Assumes a planar, pin-jointed, statically determinate truss with straight two-force members and loads applied at joints. Compression sizing does not check Euler buckling, slenderness, connection capacity, serviceability, or code-specific resistance factors.</p><p>Coordinates are interpreted in metres and forces in kN. This direct solver requires member count plus reaction components = twice the joint count.</p></div>}</section>
 </div>
}
export default function EngineeringProblemSolver(){
  const [mode,setMode]=useState('formula')
  return <div className="space-y-5">
    <div className="flex flex-wrap gap-2"><button type="button" onClick={()=>setMode('formula')} className={`rounded-lg px-4 py-2 text-sm font-semibold ${mode==='formula'?'bg-cyan-300 text-slate-950':'border border-white/10 text-slate-300'}`}>Formula problem solver</button><button type="button" onClick={()=>setMode('truss')} className={`rounded-lg px-4 py-2 text-sm font-semibold ${mode==='truss'?'bg-cyan-300 text-slate-950':'border border-white/10 text-slate-300'}`}>2D truss solver</button></div>
    {mode==='truss'?<TrussSolver/>:<FormulaSolver/>}
  </div>
}
