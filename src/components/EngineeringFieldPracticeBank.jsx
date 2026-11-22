import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw, CheckCircle2, XCircle } from 'lucide-react'


function createElectricalPracticeQuestions() {
  const questions = []
  const difficultyAt = i => i < 50 ? 'Easy' : i < 150 ? 'Moderate' : 'Difficult'
  const fmt = n => Number(n.toFixed(2)).toLocaleString('en-PH', { maximumFractionDigits: 2 })
  const add = (topic, prompt, value, unit, steps, i, explanation = '') => {
    const raw = [value, value * 0.75, value * 1.25, value * 1.5]
    const unique = [...new Set(raw.map(n => Number(n.toFixed(2))))]
    while (unique.length < 4) unique.push(Number((value * (1.1 + unique.length * 0.13)).toFixed(2)))
    const shift = (i * 3) % 4
    const choices = unique.slice(0, 4).map(n => fmt(n) + ' ' + unit)
    const correct = choices.findIndex(choice => choice === fmt(value) + ' ' + unit)
    const rotated = choices.map((_, j) => choices[(j + shift) % 4])
    const answer = rotated.findIndex(choice => choice === fmt(value) + ' ' + unit)
    questions.push({ topic, difficulty: difficultyAt(i), prompt, choices: rotated, answer, steps,
      explanation: explanation || ('The result is ' + fmt(value) + ' ' + unit + '. Check that substituted quantities use consistent units.') })
  }
  const values = Array.from({length:20}, (_,i)=>i)
  values.forEach(i => {
    const V = 12 + i * 6, R = 2 + (i % 10) * 2, I = V / R
    add('DC circuits · Ohm’s law', 'A ' + V + ' V DC source is connected across a ' + R + ' Ω resistor. What current flows?', I, 'A',
      ['Use Ohm’s law: I = V/R.','Substitute I = ' + V + ' V / ' + R + ' Ω.','I = ' + fmt(I) + ' A.'], i)
  })
  values.forEach(i => {
    const V = 10 + i * 5, I = 1 + (i % 8) * 0.5, P = V * I
    add('DC circuits · electrical power', 'A DC device operates at ' + V + ' V and draws ' + I + ' A. What electrical power does it consume?', P, 'W',
      ['Use P = VI.','P = ' + V + ' V × ' + I + ' A.','P = ' + fmt(P) + ' W.'], 20+i)
  })
  values.forEach(i => {
    const R1 = 2 + i, R2 = 3 + (i % 7) * 2, R3 = 4 + (i % 5) * 3, Rt = R1 + R2 + R3
    add('DC circuits · series resistance', 'Three resistors of ' + R1 + ' Ω, ' + R2 + ' Ω, and ' + R3 + ' Ω are connected in series. Find the equivalent resistance.', Rt, 'Ω',
      ['For series resistors, Rₜ = R₁ + R₂ + R₃.','Rₜ = ' + R1 + ' + ' + R2 + ' + ' + R3 + ' Ω.','Rₜ = ' + fmt(Rt) + ' Ω.'], 40+i)
  })
  values.forEach(i => {
    const R1 = 4 + i * 2, R2 = 6 + (i % 9) * 3, Rt = (R1 * R2) / (R1 + R2)
    add('DC circuits · parallel resistance', 'Two resistors, ' + R1 + ' Ω and ' + R2 + ' Ω, are connected in parallel. What is their equivalent resistance?', Rt, 'Ω',
      ['For two parallel resistors, Rₜ = (R₁R₂)/(R₁ + R₂).','Rₜ = (' + R1 + ' × ' + R2 + ')/(' + R1 + ' + ' + R2 + ').','Rₜ = ' + fmt(Rt) + ' Ω, less than either branch resistance.'], 60+i)
  })
  values.forEach(i => {
    const Vs = 12 + i * 3, R1 = 1 + (i % 6), R2 = 2 + (i % 8) * 2, V2 = Vs * R2 / (R1 + R2)
    add('DC circuits · voltage divider', 'A ' + Vs + ' V source feeds series resistors R₁ = ' + R1 + ' kΩ and R₂ = ' + R2 + ' kΩ. Find the voltage across R₂.', V2, 'V',
      ['Use V₂ = Vₛ[R₂/(R₁ + R₂)].','V₂ = ' + Vs + '[' + R2 + '/(' + R1 + ' + ' + R2 + ')].','V₂ = ' + fmt(V2) + ' V.'], 80+i)
  })
  values.forEach(i => {
    const incoming = 3 + i * 1.5, out1 = 0.5 + (i % 5) * 0.5, out2 = 0.25 + (i % 4) * 0.5, unknown = incoming - out1 - out2
    add('Circuit laws · Kirchhoff current law', 'At a node, ' + incoming + ' A enters while ' + out1 + ' A and ' + out2 + ' A leave through two branches. What current must leave through a third branch?', unknown, 'A',
      ['Kirchhoff’s current law: total current entering equals total current leaving.','I₃ = Iin − I₁ − I₂ = ' + incoming + ' − ' + out1 + ' − ' + out2 + '.','I₃ = ' + fmt(unknown) + ' A.'], 100+i)
  })
  values.forEach(i => {
    const C = 100 + i * 50, V = 5 + (i % 10) * 2, E = 0.5 * C * 1e-6 * V * V
    add('Capacitance · stored energy', 'A ' + C + ' μF capacitor is charged to ' + V + ' V. How much energy is stored?', E * 1000, 'mJ',
      ['Use E = ½CV². Convert C = ' + C + ' × 10⁻⁶ F.','E = ½(' + C + ' × 10⁻⁶)(' + V + ')² J.','E = ' + fmt(E*1000) + ' mJ.'], 120+i,
      'Capacitor energy is proportional to capacitance and to the square of voltage.')
  })
  values.forEach(i => {
    const L = 10 + i * 5, I = 1 + (i % 10) * 0.5, E = 0.5 * L * 1e-3 * I * I
    add('Inductance · stored magnetic energy', 'An inductor of ' + L + ' mH carries a steady current of ' + I + ' A. Find its stored magnetic energy.', E * 1000, 'mJ',
      ['Use E = ½LI². Convert L = ' + L + ' × 10⁻³ H.','E = ½(' + L + ' × 10⁻³)(' + I + ')² J.','E = ' + fmt(E*1000) + ' mJ.'], 140+i,
      'The energy is stored in the inductor’s magnetic field; this ideal expression neglects losses and saturation.')
  })
  values.forEach(i => {
    const R = 10 + i * 3, L = 20 + (i % 10) * 10, f = 50 + (i % 4) * 10
    const XL = 2 * Math.PI * f * L / 1000, Z = Math.sqrt(R*R + XL*XL)
    add('AC circuits · series RL impedance', 'A series RL circuit has R = ' + R + ' Ω and L = ' + L + ' mH at ' + f + ' Hz. What is the impedance magnitude?', Z, 'Ω',
      ['Xₗ = 2πfL, with L in henries.','Xₗ = 2π(' + f + ')(' + L + '/1000) = ' + fmt(XL) + ' Ω.','|Z| = √(R² + Xₗ²) = √(' + R + '² + ' + fmt(XL) + '²) = ' + fmt(Z) + ' Ω.'], 160+i)
  })
  values.forEach(i => {
    const Vp = 120 + i * 10, Np = 400 + (i % 8) * 100, Ns = 100 + (i % 10) * 50, Vs = Vp * Ns / Np
    add('Transformers · ideal turns ratio', 'An ideal transformer has ' + Np + ' primary turns and ' + Ns + ' secondary turns. If the primary voltage is ' + Vp + ' V, find the secondary voltage magnitude.', Vs, 'V',
      ['For an ideal transformer, Vs/Vp = Ns/Np.','Vs = Vp(Ns/Np) = ' + Vp + '(' + Ns + '/' + Np + ').','Vs = ' + fmt(Vs) + ' V.'], 180+i,
      'This is the ideal voltage ratio. Winding resistance, leakage reactance, losses, and load affect real terminal voltage.')
  })
  return questions
}


function createElectronicsPracticeQuestions() {
  const questions = []
  const difficulty = i => i < 50 ? 'Easy' : i < 150 ? 'Moderate' : 'Difficult'
  const fmt = n => Number(n.toFixed(3)).toLocaleString('en-PH', { maximumFractionDigits: 3 })
  const add = (topic, prompt, value, unit, steps, i, explanation = '') => {
    const delta = Math.max(Math.abs(value) * 0.2, 0.25)
    const candidates = [value, value + delta, value - delta, value + 2 * delta]
    const nums = []
    candidates.forEach(n => { const rounded = Number(n.toFixed(3)); if (!nums.includes(rounded)) nums.push(rounded) })
    let k = 1
    while (nums.length < 4) { const n = Number((value + delta * (k + 2)).toFixed(3)); if (!nums.includes(n)) nums.push(n); k++ }
    const shift = (i * 3) % 4
    const options = nums.slice(0,4).map(n => fmt(n) + ' ' + unit)
    const rotated = options.map((_,j) => options[(j + shift) % 4])
    const answer = rotated.findIndex(s => s === fmt(value) + ' ' + unit)
    questions.push({ topic, difficulty: difficulty(i), prompt, choices: rotated, answer, steps,
      explanation: explanation || ('The calculated value is ' + fmt(value) + ' ' + unit + '. Keep units consistent and check the result against the circuit conditions.') })
  }
  const n = Array.from({length:20},(_,i)=>i)
  n.forEach(i => {
    const Vs=5+i*0.5, Vf=0.65+(i%4)*0.05, R=220+(i%10)*100, I=(Vs-Vf)/R*1000
    add('Semiconductor devices · diode current', 'A silicon diode with forward drop ' + Vf.toFixed(2) + ' V is in series with a ' + R + ' Ω resistor and a ' + Vs.toFixed(1) + ' V source. Assuming the diode is forward biased, find the current.', I, 'mA',
      ['Apply KVL: Vs = Vf + IR.','I = (Vs − Vf)/R = (' + Vs.toFixed(1) + ' − ' + Vf.toFixed(2) + ')/' + R + ' A.','I = ' + fmt(I) + ' mA.'], i)
  })
  n.forEach(i => {
    const Vm=10+i*2, Vdc=Vm/Math.PI
    add('Rectifiers · half-wave average output', 'An ideal half-wave rectifier is supplied by a sinusoid with peak voltage ' + Vm + ' V. What is the average output voltage over a complete cycle?', Vdc, 'V',
      ['For an ideal half-wave rectifier, VDC = Vm/π.','VDC = ' + Vm + '/π.','VDC = ' + fmt(Vdc) + ' V.'], 20+i,
      'This is the ideal average output without diode forward drop or transformer/source resistance.')
  })
  n.forEach(i => {
    const Vm=12+i*2, Vdc=2*Vm/Math.PI
    add('Rectifiers · full-wave average output', 'An ideal full-wave rectifier has a sinusoidal input peak of ' + Vm + ' V. Find its average output voltage over a complete cycle.', Vdc, 'V',
      ['For an ideal full-wave rectified sine wave, VDC = 2Vm/π.','VDC = 2(' + Vm + ')/π.','VDC = ' + fmt(Vdc) + ' V.'], 40+i,
      'The expression assumes ideal diodes. A bridge has two conducting diode drops in each half-cycle in a practical circuit.')
  })
  n.forEach(i => {
    const Vcc=5+i, Vbe=0.7, Rb=10000+(i%10)*5000, Ib=(Vcc-Vbe)/Rb*1e6
    add('BJT circuits · base current', 'A silicon NPN transistor has VCC = ' + Vcc + ' V, base-emitter voltage 0.70 V, and base resistor ' + (Rb/1000) + ' kΩ. Find the base current using the fixed-bias approximation.', Ib, 'μA',
      ['Use IB = (VCC − VBE)/RB.','IB = (' + Vcc + ' − 0.70)/' + Rb + ' A.','IB = ' + fmt(Ib) + ' μA.'], 60+i,
      'This simplified calculation assumes the emitter is grounded and ignores source resistance and transistor loading.')
  })
  n.forEach(i => {
    const beta=40+i*5, Ib=20+(i%10)*5, Ic=beta*Ib/1000
    add('BJT circuits · collector current', 'A transistor operates in its forward-active region with current gain β = ' + beta + ' and base current ' + Ib + ' μA. Estimate collector current.', Ic, 'mA',
      ['In the forward-active region, IC ≈ βIB.','IC = ' + beta + ' × ' + Ib + ' μA.','IC = ' + fmt(Ic) + ' mA.'], 80+i,
      'The β relation applies only in the forward-active region; collector current is limited by the load and supply in saturation.')
  })
  n.forEach(i => {
    const Rin=2+(i%8), Rf=10+i*2, Vin=0.2+(i%10)*0.1, Vout=-(Rf/Rin)*Vin
    add('Operational amplifiers · inverting amplifier', 'An ideal inverting op-amp has Rin = ' + Rin + ' kΩ, Rf = ' + Rf + ' kΩ, and input ' + Vin.toFixed(1) + ' V. Find the output voltage.', Vout, 'V',
      ['For an ideal inverting amplifier, Vout = −(Rf/Rin)Vin.','Vout = −(' + Rf + '/' + Rin + ')(' + Vin.toFixed(1) + ') V.','Vout = ' + fmt(Vout) + ' V.'], 100+i,
      'The output is inverted. Confirm that the result is within the op-amp supply rails; otherwise the real output clips.')
  })
  n.forEach(i => {
    const R1=2+(i%6), Rf=4+i*2, Vin=0.2+(i%8)*0.1, Vout=(1+Rf/R1)*Vin
    add('Operational amplifiers · non-inverting amplifier', 'An ideal non-inverting op-amp has R1 = ' + R1 + ' kΩ from the inverting input to ground, Rf = ' + Rf + ' kΩ in feedback, and Vin = ' + Vin.toFixed(1) + ' V. Find Vout.', Vout, 'V',
      ['For a non-inverting amplifier, Av = 1 + Rf/R1.','Vout = [1 + ' + Rf + '/' + R1 + '](' + Vin.toFixed(1) + ') V.','Vout = ' + fmt(Vout) + ' V.'], 120+i,
      'The ideal result assumes negative feedback and operation within the output swing limits.')
  })
  n.forEach(i => {
    const R=1000+(i%10)*1000, C=(0.01+(i%10)*0.01)*1e-6, fc=1/(2*Math.PI*R*C)
    add('Analog filters · RC cutoff frequency', 'A first-order RC low-pass filter has R = ' + (R/1000) + ' kΩ and C = ' + (C*1e6).toFixed(2) + ' μF. Find its cutoff frequency.', fc, 'Hz',
      ['Use fc = 1/(2πRC).','fc = 1/[2π(' + R + ')(' + C.toExponential(2) + ')].','fc = ' + fmt(fc) + ' Hz.'], 140+i,
      'At cutoff, the magnitude is 1/√2 of the passband value (−3.01 dB) for a first-order RC filter.')
  })
  n.forEach(i => {
    const Vref=2.5+(i%6)*0.5, bits=8+(i%5), lsb=Vref/(2**bits)
    add('Data converters · ADC resolution', 'An ideal unipolar ' + bits + '-bit ADC has a reference span of ' + Vref.toFixed(1) + ' V. What is the ideal voltage step size Vref/2ⁿ?', lsb*1000, 'mV',
      ['For an n-bit converter, there are 2ⁿ quantization intervals in this ideal step-size model.','LSB = Vref/2ⁿ = ' + Vref.toFixed(1) + '/' + (2**bits) + ' V.','LSB = ' + fmt(lsb*1000) + ' mV.'], 160+i,
      'Some ADC data sheets define code width and endpoint scaling with slightly different conventions; this question uses Vref/2ⁿ.')
  })
  n.forEach(i => {
    const Amax=2+i*0.25, Amin=0.2+(i%8)*0.1, m=(Amax-Amin)/(Amax+Amin)
    add('Communication systems · AM modulation index', 'An AM signal has envelope maximum ' + Amax.toFixed(2) + ' V and minimum ' + Amin.toFixed(2) + ' V. Find its modulation index as a percentage.', m*100, '%',
      ['Use m = (Amax − Amin)/(Amax + Amin).','m = (' + Amax.toFixed(2) + ' − ' + Amin.toFixed(2) + ')/(' + Amax.toFixed(2) + ' + ' + Amin.toFixed(2) + ').','m = ' + fmt(m*100) + '%.'], 180+i,
      'For conventional AM without overmodulation, 0 ≤ m ≤ 1 (0% to 100%).')
  })
  return questions
}


function createComputerPracticeQuestions() {
  const questions = []
  const difficulty = i => i < 50 ? 'Easy' : i < 150 ? 'Moderate' : 'Difficult'
  const fmt = n => Number(n.toFixed(3)).toLocaleString('en-PH', { maximumFractionDigits: 3 })
  const add = (topic, prompt, value, unit, steps, i, note = '') => {
    const delta = Math.max(Math.abs(value) * 0.2, 0.5)
    const candidates = [value, value + delta, value - delta, value + 2 * delta]
    const nums = []
    candidates.forEach(n => { const rounded = Number(n.toFixed(3)); if (!nums.includes(rounded)) nums.push(rounded) })
    let k = 1
    while (nums.length < 4) { const n = Number((value + delta * (k + 2)).toFixed(3)); if (!nums.includes(n)) nums.push(n); k++ }
    const shift = (i * 3) % 4
    const options = nums.slice(0,4).map(n => fmt(n) + ' ' + unit)
    const rotated = options.map((_,j) => options[(j + shift) % 4])
    const answer = rotated.findIndex(s => s === fmt(value) + ' ' + unit)
    questions.push({ topic, difficulty: difficulty(i), prompt, choices: rotated, answer,
      steps, explanation: note || ('The computed result is ' + fmt(value) + ' ' + unit + '. Check the units and the assumptions stated in the problem.') })
  }
  Array.from({length:20},(_,i)=>i).forEach(i => {
    const ic=1+(i%10)*0.5, cpi=1.2+(i%8)*0.25, mhz=400+i*100, ms=ic*1e6*cpi/(mhz*1e6)*1000
    add('Processor architecture · CPU execution time', 'A processor executes ' + ic.toFixed(1) + ' million instructions at an average CPI of ' + cpi.toFixed(2) + '. Its clock rate is ' + mhz + ' MHz. Find CPU execution time.', ms, 'ms',
      ['CPU time = instruction count × CPI / clock rate.','T = (' + ic.toFixed(1) + ' × 10⁶)(' + cpi.toFixed(2) + ')/(' + mhz + ' × 10⁶) seconds.','T = ' + fmt(ms) + ' ms.'], i)
  })
  Array.from({length:20},(_,i)=>i).forEach(i => {
    const instr=(20+i*5)*1e6, sec=0.04+(i%10)*0.02, mips=instr/sec/1e6
    add('Processor performance · MIPS rating', 'A processor completes ' + (instr/1e6) + ' million instructions in ' + sec.toFixed(2) + ' seconds. Calculate its average instruction rate in MIPS.', mips, 'MIPS',
      ['MIPS = instruction count / execution time / 10⁶.','MIPS = ' + (instr/1e6) + '/' + sec.toFixed(2) + '.','MIPS = ' + fmt(mips) + '.'], 20+i,
      'MIPS is an instruction-rate measure and does not by itself compare different instruction sets or workloads fairly.')
  })
  Array.from({length:20},(_,i)=>i).forEach(i => {
    const hit=1+(i%5), miss=[0.02,0.04,0.05,0.08,0.1][i%5], penalty=20+i*5, amat=hit+miss*penalty
    add('Memory hierarchy · average memory access time', 'A cache has a hit time of ' + hit + ' ns, a miss rate of ' + (miss*100) + '%, and a miss penalty of ' + penalty + ' ns. Find average memory access time.', amat, 'ns',
      ['AMAT = hit time + (miss rate × miss penalty).','AMAT = ' + hit + ' + (' + miss + ' × ' + penalty + ') ns.','AMAT = ' + fmt(amat) + ' ns.'], 40+i,
      'The simple AMAT model assumes one cache level and a miss penalty measured in addition to the hit time.')
  })
  Array.from({length:20},(_,i)=>i).forEach(i => {
    const bits=16+(i%9)*2, bytes=2**bits, mib=bytes/(1024**2)
    add('Memory systems · addressable capacity', 'A byte-addressable system uses ' + bits + '-bit addresses. What is its total addressable capacity in MiB?', mib, 'MiB',
      ['A n-bit address identifies 2ⁿ distinct byte locations.','Capacity = 2^' + bits + ' bytes = ' + bytes.toLocaleString('en-PH') + ' bytes.','Capacity = ' + fmt(mib) + ' MiB (using 1 MiB = 2²⁰ bytes).'], 60+i,
      'This assumes every unique address selects one byte and the full address space is implemented.')
  })
  Array.from({length:20},(_,i)=>i).forEach(i => {
    const width=8*(1+(i%8)), mhz=50+i*25, transfers=1+(i%3), mbps=width/8*mhz*transfers
    add('Memory systems · theoretical bus bandwidth', 'A memory bus is ' + width + ' bits wide, runs at ' + mhz + ' MHz, and transfers data ' + transfers + ' time(s) per clock cycle. Find theoretical bandwidth.', mbps, 'MB/s',
      ['Bandwidth = (bus width / 8) × clock frequency × transfers per cycle.','B = (' + width + '/8) × ' + mhz + ' × ' + transfers + ' MB/s.','B = ' + fmt(mbps) + ' MB/s.'], 80+i,
      'This is theoretical peak bandwidth; real throughput is lower due to protocol, refresh, wait states, and access patterns.')
  })
  Array.from({length:20},(_,i)=>i).forEach(i => {
    const mb=10+(i*7), sec=2+(i%9), mbps=mb*8/sec
    add('Computer networks · data throughput', 'A file transfer moves ' + mb + ' MB of payload in ' + sec + ' seconds. Using decimal MB, calculate the average data rate in Mbps.', mbps, 'Mbps',
      ['Convert megabytes to megabits: data = ' + mb + ' × 8 = ' + (mb*8) + ' megabits.','Rate = data / time = ' + (mb*8) + '/' + sec + '.','Rate = ' + fmt(mbps) + ' Mbps.'], 100+i,
      'The calculation uses decimal networking units (1 MB = 10⁶ bytes) and ignores protocol overhead.')
  })
  Array.from({length:20},(_,i)=>i).forEach(i => {
    const hostBits=4+(i%9), hosts=2**hostBits-2
    add('IP networking · IPv4 usable host addresses', 'An IPv4 subnet has ' + hostBits + ' host bits. Under the conventional subnet rule reserving network and broadcast addresses, how many usable host addresses are available?', hosts, 'hosts',
      ['Usable hosts = 2ʰ − 2, where h is the number of host bits.','Usable hosts = 2^' + hostBits + ' − 2.','Usable hosts = ' + hosts + '.'], 120+i,
      'The −2 rule applies to ordinary IPv4 subnets; /31 point-to-point links and /32 host routes are special cases.')
  })
  Array.from({length:20},(_,i)=>i).forEach(i => {
    const dataBits=8+(i*7), r=1
    let parity=r
    while (2**parity < dataBits+parity+1) parity++
    add('Digital systems · Hamming parity-bit count', 'A single-error-correcting Hamming code protects ' + dataBits + ' data bits. What is the minimum number of parity bits required?', parity, 'bits',
      ['Choose the smallest r satisfying 2ʳ ≥ m + r + 1.','For m = ' + dataBits + ', test r = ' + parity + ': 2^' + parity + ' = ' + (2**parity) + ' and m + r + 1 = ' + (dataBits+parity+1) + '.','The minimum parity-bit count is ' + parity + '.'], 140+i,
      'This is the standard Hamming bound for locating and correcting one erroneous bit; an additional overall parity bit is used for SECDED.')
  })
  Array.from({length:20},(_,i)=>i).forEach(i => {
    const seek=3+(i%8)*0.5, rpm=3600+(i%5)*600, rot=30000/rpm, transfer=0.2+(i%6)*0.1, total=seek+rot+transfer
    add('Storage systems · average disk access time', 'A magnetic disk has average seek time ' + seek.toFixed(1) + ' ms, rotational speed ' + rpm + ' rpm, and transfer time ' + transfer.toFixed(1) + ' ms. Estimate average access time using half a revolution as average rotational latency.', total, 'ms',
      ['Average rotational latency = (60,000/rpm)/2 milliseconds = 30,000/rpm.','Latency = 30,000/' + rpm + ' = ' + fmt(rot) + ' ms.','Access time = seek + rotational latency + transfer = ' + seek.toFixed(1) + ' + ' + fmt(rot) + ' + ' + transfer.toFixed(1) + ' = ' + fmt(total) + ' ms.'], 160+i,
      'This simplified model excludes controller overhead, queueing, caching, and track-to-track effects.')
  })
  Array.from({length:20},(_,i)=>i).forEach(i => {
    const vref=3.3+(i%5)*0.5, bits=8+(i%7), lsb=vref/(2**bits)*1000
    add('Embedded systems · ADC quantization step', 'An ideal unipolar ' + bits + '-bit ADC has a reference span of ' + vref.toFixed(1) + ' V. Using step size Vref/2ⁿ, calculate one LSB in millivolts.', lsb, 'mV',
      ['LSB = Vref/2ⁿ.','LSB = ' + vref.toFixed(1) + '/' + (2**bits) + ' V.','LSB = ' + fmt(lsb) + ' mV.'], 180+i,
      'The calculation uses the ideal Vref/2ⁿ step-size convention; actual converter specifications may define endpoint scaling differently.')
  })
  return questions
}


function createChemicalPracticeQuestions() {
  const questions = []
  const fmt = n => Number(n.toFixed(2)).toLocaleString('en-PH', { maximumFractionDigits: 2 })
  const add = (topic, prompt, value, unit, steps, i, note = '') => {
    const delta = Math.max(Math.abs(value) * 0.2, 0.1)
    const candidates = [value, value + delta, Math.max(0, value - delta), value + 2 * delta]
    const nums = []
    candidates.forEach(n => { const rounded = Number(n.toFixed(2)); if (!nums.includes(rounded)) nums.push(rounded) })
    let k = 1
    while (nums.length < 4) { const n = Number((value + delta * (k + 2)).toFixed(2)); if (!nums.includes(n)) nums.push(n); k++ }
    const shift = (i * 3) % 4
    const options = nums.slice(0, 4).map(n => fmt(n) + ' ' + unit)
    const rotated = options.map((_, j) => options[(j + shift) % 4])
    const answer = rotated.findIndex(option => option === fmt(value) + ' ' + unit)
    questions.push({ topic, difficulty: i < 50 ? 'Easy' : i < 150 ? 'Moderate' : 'Difficult', prompt, choices: rotated, answer, steps,
      explanation: note || ('The calculated result is ' + fmt(value) + ' ' + unit + '. Keep a consistent basis and check dimensional consistency.') })
  }
  const n = Array.from({ length: 20 }, (_, i) => i)
  n.forEach(i => {
    const a = 10 + i * 2, b = 5 + (i % 8) * 1.5, total = a + b
    add('Material balances · mass conservation', 'A steady mixer receives ' + a + ' kg/h of stream A and ' + b + ' kg/h of stream B. With no reaction or accumulation, find the outlet mass flow rate.', total, 'kg/h',
      ['For a steady, nonreacting mixer: total mass in = total mass out.','mout = ' + a + ' + ' + b + ' kg/h.','mout = ' + fmt(total) + ' kg/h.'], i)
  })
  n.forEach(i => {
    const feed = 100 + i * 10, unreacted = 20 + (i % 10) * 5, conversion = (feed - unreacted) / feed * 100
    add('Reaction engineering · fractional conversion', 'A reactor is fed ' + feed + ' mol/h of A. The outlet contains ' + unreacted + ' mol/h of unreacted A. Find the single-pass conversion of A.', conversion, '%',
      ['Conversion X = (moles of A reacted / moles of A fed) × 100%.','A reacted = ' + feed + ' − ' + unreacted + ' = ' + (feed-unreacted) + ' mol/h.','X = [' + (feed-unreacted) + '/' + feed + '] × 100% = ' + fmt(conversion) + '%.'], 20+i)
  })
  n.forEach(i => {
    const h2 = 2 + i * 0.5, o2 = h2 / 2, actual = o2 * (1.1 + (i % 5) * 0.1)
    add('Stoichiometry · limiting reactant requirement', 'For 2H₂ + O₂ → 2H₂O, ' + h2 + ' kmol/h of H₂ reacts completely. What stoichiometric O₂ feed is required?', o2, 'kmol/h',
      ['From the balanced equation, 2 mol H₂ require 1 mol O₂.','nO₂ = nH₂ × (1/2) = ' + h2 + ' × 0.5.','Required O₂ = ' + fmt(o2) + ' kmol/h.'], 40+i,
      'This is the stoichiometric requirement for complete reaction; excess oxygen would be added separately if specified.')
  })
  n.forEach(i => {
    const p1 = 100 + i * 10, v1 = 2 + (i % 6) * 0.5, t1 = 300 + (i % 5) * 10, p2 = 150, t2 = t1 * p2 * v1 / (p1 * (2 + (i % 6) * 0.5))
    const v2 = v1 * (p1 / p2) * (t1 / t1)
    add('Gas laws · Boyle law at constant temperature', 'An ideal gas occupies ' + v1.toFixed(1) + ' m³ at ' + p1 + ' kPa. At constant temperature, what volume will it occupy at ' + p2 + ' kPa?', v1 * p1 / p2, 'm³',
      ['At constant temperature, Boyle’s law gives P₁V₁ = P₂V₂.','V₂ = P₁V₁/P₂ = (' + p1 + ')(' + v1.toFixed(1) + ')/' + p2 + '.','V₂ = ' + fmt(v1*p1/p2) + ' m³.'], 60+i)
  })
  n.forEach(i => {
    const p = 100 + i * 5, mw = 28 + (i % 5) * 2, t = 300 + (i % 8) * 10, rho = (p * 1000 * (mw / 1000)) / (8.314 * t)
    add('Thermodynamics · ideal-gas density', 'An ideal gas has pressure ' + p + ' kPa, molar mass ' + mw + ' kg/kmol, and temperature ' + t + ' K. Using R = 8.314 kPa·m³/(kmol·K), find its density.', rho, 'kg/m³',
      ['Use the ideal-gas density relation ρ = PM/(RT).','ρ = (' + p + ')(' + mw + ')/[8.314(' + t + ')].','ρ = ' + fmt(rho) + ' kg/m³.'], 80+i,
      'The ideal-gas model is an approximation; real-gas deviations become important at high pressure or near condensation.')
  })
  n.forEach(i => {
    const rho = 900 + i * 10, g = 9.81, h = 1 + (i % 8) * 0.5, pressure = rho*g*h/1000
    add('Fluid mechanics · hydrostatic pressure', 'A liquid of density ' + rho + ' kg/m³ has a point ' + h.toFixed(1) + ' m below its free surface. Find the gauge pressure at that point using g = 9.81 m/s².', pressure, 'kPa',
      ['For a static liquid, gauge pressure p = ρgh.','p = (' + rho + ')(9.81)(' + h.toFixed(1) + ') Pa.','p = ' + fmt(pressure) + ' kPa.'], 100+i,
      'Gauge pressure is measured relative to the local atmospheric pressure; this excludes atmospheric pressure.')
  })
  n.forEach(i => {
    const v1 = 1 + i * 0.25, d1 = 0.2, d2 = 0.1 + (i % 5) * 0.02, v2 = v1*(d1*d1)/(d2*d2)
    add('Fluid mechanics · continuity equation', 'An incompressible fluid flows through a pipe that contracts from diameter ' + d1.toFixed(2) + ' m to ' + d2.toFixed(2) + ' m. If the upstream velocity is ' + v1.toFixed(2) + ' m/s, find the downstream velocity.', v2, 'm/s',
      ['For steady incompressible flow, A₁v₁ = A₂v₂.','Because A ∝ D², v₂ = v₁(D₁/D₂)².','v₂ = ' + v1.toFixed(2) + '(' + d1.toFixed(2) + '/' + d2.toFixed(2) + ')² = ' + fmt(v2) + ' m/s.'], 120+i,
      'Assumes steady incompressible flow and a full circular pipe; losses do not change the continuity relation.')
  })
  n.forEach(i => {
    const m = 2 + i * 0.5, cp = 4.18, dt = 5 + (i % 10) * 2, q = m*cp*dt
    add('Heat transfer · sensible heating', 'A process heats ' + m.toFixed(1) + ' kg of water by ' + dt + ' °C. Using cp = 4.18 kJ/(kg·K), calculate the heat required.', q, 'kJ',
      ['For sensible heating with constant heat capacity, Q = mcpΔT.','Q = (' + m.toFixed(1) + ')(4.18)(' + dt + ') kJ.','Q = ' + fmt(q) + ' kJ.'], 140+i,
      'Assumes no phase change, negligible heat loss, and constant specific heat over the temperature interval.')
  })
  n.forEach(i => {
    const m = 1 + i * 0.25, cp = 2 + (i % 5) * 0.2, dt = 20 + (i % 8) * 5, q = m*cp*dt
    add('Energy balances · steady heating duty', 'A steady process heats ' + m.toFixed(2) + ' kg/s of a liquid with cp = ' + cp.toFixed(1) + ' kJ/(kg·K) through ' + dt + ' K. Find the ideal heating duty.', q, 'kW',
      ['For steady sensible heating, Q̇ = ṁcpΔT.','Q̇ = (' + m.toFixed(2) + ')(' + cp.toFixed(1) + ')(' + dt + ') kJ/s.','Q̇ = ' + fmt(q) + ' kW.'], 160+i,
      'This is the ideal heat duty for the specified stream; actual utility duty may include heat losses and equipment inefficiency.')
  })
  n.forEach(i => {
    const xf = 0.1 + (i % 8) * 0.05, xd = 0.8 + (i % 4) * 0.03, xb = 0.02 + (i % 5) * 0.01
    const feed = 100 + i * 5, dist = feed*(xf-xb)/(xd-xb)
    add('Separation processes · binary material balance', 'A binary feed of ' + feed + ' kmol/h has light-component mole fraction ' + xf.toFixed(2) + '. Distillate and bottoms mole fractions are ' + xd.toFixed(2) + ' and ' + xb.toFixed(2) + '. Using the component balance, find the distillate flow rate.', dist, 'kmol/h',
      ['Overall balance: F = D + B. Light-component balance: FzF = DxD + BxB.','Eliminate B to obtain D = F(zF − xB)/(xD − xB).','D = ' + feed + '(' + xf.toFixed(2) + ' − ' + xb.toFixed(2) + ')/(' + xd.toFixed(2) + ' − ' + xb.toFixed(2) + ') = ' + fmt(dist) + ' kmol/h.'], 180+i,
      'Assumes a steady binary separation with no reaction or accumulation and uses specified stream compositions on the same mole basis.')
  })
  return questions
}


function createGeneratedDisciplineQuestions(specs) {
  const questions = []
  const fmt = n => Number(n.toFixed(2)).toLocaleString('en-PH', { maximumFractionDigits: 2 })
  specs.forEach((spec, topicIndex) => {
    for (let i = 0; i < 20; i++) {
      const item = spec.make(i)
      const value = Number(item.value)
      const delta = Math.max(Math.abs(value) * 0.2, 0.1)
      const raw = [value, value + delta, Math.max(0, value - delta), value + 2 * delta]
      const nums = []
      raw.forEach(n => { const rounded = Number(n.toFixed(2)); if (!nums.includes(rounded)) nums.push(rounded) })
      let step = 3
      while (nums.length < 4) { const n = Number((value + delta * step++).toFixed(2)); if (!nums.includes(n)) nums.push(n) }
      const base = nums.slice(0, 4).map(n => fmt(n) + ' ' + item.unit)
      const shift = (topicIndex * 2 + i) % 4
      const choices = base.map((_, j) => base[(j + shift) % 4])
      const answer = choices.indexOf(fmt(value) + ' ' + item.unit)
      questions.push({
        topic: spec.topic,
        difficulty: questions.length < 50 ? 'Easy' : questions.length < 150 ? 'Moderate' : 'Difficult',
        prompt: item.prompt,
        choices,
        answer,
        steps: item.steps,
        explanation: item.explanation || ('The computed result is ' + fmt(value) + ' ' + item.unit + '. Check the stated assumptions and units before applying the result.')
      })
    }
  })
  return questions
}

function createIndustrialPracticeQuestions() {
  return createGeneratedDisciplineQuestions([
    { topic:'Work study · labor productivity', make:i=>{const out=240+i*24,h=4+(i%8);const v=out/h;return{prompt:'A production cell completes '+out+' units in '+h+' labor-hours. Calculate labor productivity.',value:v,unit:'units/labor-hour',steps:['Productivity = output / labor input.','P = '+out+' / '+h+'.','P = '+fmtIndustrial(v)+' units/labor-hour.']}} },
    { topic:'Production planning · takt time', make:i=>{const mins=360+i*10,demand=120+i*8;const v=mins/demand;return{prompt:'Net available production time is '+mins+' minutes per shift and customer demand is '+demand+' units per shift. Find takt time.',value:v,unit:'min/unit',steps:['Takt time = available production time / customer demand.','T = '+mins+' / '+demand+'.','T = '+fmtIndustrial(v)+' min/unit.']}} },
    { topic:'Inventory · economic order quantity', make:i=>{const d=1000+i*100,s=40+(i%6)*10,h=2+(i%5);const v=Math.sqrt(2*d*s/h);return{prompt:'Annual demand is '+d+' units, ordering cost is ₱'+s+' per order, and annual holding cost is ₱'+h+' per unit. Calculate EOQ.',value:v,unit:'units',steps:['EOQ = √(2DS/H).','EOQ = √[2('+d+')('+s+')/'+h+'].','EOQ = '+fmtIndustrial(v)+' units.']}} },
    { topic:'Inventory control · reorder point', make:i=>{const daily=20+i*2,lead=3+(i%7),safety=10+i*3;const v=daily*lead+safety;return{prompt:'Average demand is '+daily+' units/day, lead time is '+lead+' days, and safety stock is '+safety+' units. Find the reorder point.',value:v,unit:'units',steps:['ROP = demand during lead time + safety stock.','ROP = dL + SS = '+daily+'('+lead+') + '+safety+'.','ROP = '+fmtIndustrial(v)+' units.']}} },
    { topic:'Operations management · utilization', make:i=>{const actual=60+i*4,design=100+i*5;const v=actual/design*100;return{prompt:'A facility produces '+actual+' units while its design capacity is '+design+' units for the same period. Calculate utilization.',value:v,unit:'%',steps:['Utilization = actual output / design capacity × 100%.','U = '+actual+' / '+design+' × 100%.','U = '+fmtIndustrial(v)+'%.']}} },
    { topic:'Operations management · efficiency', make:i=>{const actual=70+i*3, effective=90+i*4;const v=actual/effective*100;return{prompt:'Actual output is '+actual+' units and effective capacity is '+effective+' units. Find capacity efficiency.',value:v,unit:'%',steps:['Efficiency = actual output / effective capacity × 100%.','E = '+actual+' / '+effective+' × 100%.','E = '+fmtIndustrial(v)+'%.']}} },
    { topic:'Engineering economy · break-even quantity', make:i=>{const fixed=10000+i*1000,price=120+(i%5)*10,variable=60+(i%4)*5;const v=fixed/(price-variable);return{prompt:'Fixed cost is ₱'+fixed+', selling price is ₱'+price+'/unit, and variable cost is ₱'+variable+'/unit. Calculate the break-even quantity.',value:v,unit:'units',steps:['Break-even quantity Q = fixed cost / (selling price − variable cost).','Q = '+fixed+' / ('+price+' − '+variable+').','Q = '+fmtIndustrial(v)+' units.']}} },
    { topic:'Quality control · upper control limit', make:i=>{const mean=20+i, sigma=1+(i%5)*0.5;const v=mean+3*sigma;return{prompt:'A process mean is '+mean+' units and the estimated standard deviation is '+sigma.toFixed(1)+' units. Using a three-sigma upper limit, calculate UCL.',value:v,unit:'units',steps:['For an individuals chart under the stated three-sigma model, UCL = mean + 3σ.','UCL = '+mean+' + 3('+sigma.toFixed(1)+').','UCL = '+fmtIndustrial(v)+' units.']}} },
    { topic:'Project management · PERT expected time', make:i=>{const a=2+(i%5),m=4+i%7,b=m+4+(i%6);const v=(a+4*m+b)/6;return{prompt:'A project activity has optimistic time '+a+' days, most likely time '+m+' days, and pessimistic time '+b+' days. Find the PERT expected duration.',value:v,unit:'days',steps:['PERT expected time te = (a + 4m + b)/6.','te = ('+a+' + 4('+m+') + '+b+')/6.','te = '+fmtIndustrial(v)+' days.']}} },
    { topic:'Facility planning · line balancing', make:i=>{const work=180+i*10,cycle=30+(i%6)*5;const v=work/cycle;return{prompt:'Total task time is '+work+' seconds and required cycle time is '+cycle+' seconds. Calculate the theoretical minimum number of workstations.',value:Math.ceil(v),unit:'workstations',steps:['Theoretical minimum stations N = total task time / cycle time.','N = '+work+' / '+cycle+' = '+fmtIndustrial(v)+'.','Round up to a whole station: '+Math.ceil(v)+' workstations.']}} }
  ])
}
function fmtIndustrial(n) { return Number(n.toFixed(2)).toLocaleString('en-PH',{maximumFractionDigits:2}) }

function createGeodeticPracticeQuestions() {
  return createGeneratedDisciplineQuestions([
    {topic:'Plane surveying · coordinate distance',make:i=>{const e=30+i*5,n=40+(i%7)*6,v=Math.hypot(e,n);return{prompt:'Two survey points differ by ΔE = '+e+' m and ΔN = '+n+' m. Calculate horizontal distance.',value:v,unit:'m',steps:['Horizontal distance D = √(ΔE² + ΔN²).','D = √('+e+'² + '+n+'²).','D = '+fmtIndustrial(v)+' m.']}}},
    {topic:'Plane surveying · bearing azimuth',make:i=>{const e=20+i*3,n=80+(i%6)*7,v=Math.atan2(e,n)*180/Math.PI;return{prompt:'A line has coordinate differences ΔE = '+e+' m east and ΔN = '+n+' m north. Find its whole-circle azimuth from north clockwise.',value:v,unit:'°',steps:['For a northeast line, azimuth = tan⁻¹(ΔE/ΔN).','Azimuth = tan⁻¹('+e+'/'+n+').','Azimuth = '+fmtIndustrial(v)+'° clockwise from north.']}}},
    {topic:'Differential leveling · height of instrument',make:i=>{const rl=100+i*2.5,bs=1.2+(i%8)*0.15,v=rl+bs;return{prompt:'A benchmark has RL '+rl.toFixed(3)+' m and backsight '+bs.toFixed(3)+' m. Calculate height of instrument.',value:v,unit:'m',steps:['HI = benchmark RL + backsight.','HI = '+rl.toFixed(3)+' + '+bs.toFixed(3)+'.','HI = '+fmtIndustrial(v)+' m.']}}},
    {topic:'Differential leveling · reduced level',make:i=>{const hi=105+i*2,fs=0.8+(i%9)*0.2,v=hi-fs;return{prompt:'Height of instrument is '+hi.toFixed(3)+' m and foresight is '+fs.toFixed(3)+' m. Find the point reduced level.',value:v,unit:'m',steps:['RL = HI − foresight.','RL = '+hi.toFixed(3)+' − '+fs.toFixed(3)+'.','RL = '+fmtIndustrial(v)+' m.']}}},
    {topic:'Stadia surveying · horizontal distance',make:i=>{const k=100,c=0,s=0.5+(i%10)*0.1,v=k*s+c;return{prompt:'A horizontal stadia sight has multiplying constant k = 100, additive constant c = 0, and staff intercept s = '+s.toFixed(2)+' m. Find horizontal distance.',value:v,unit:'m',steps:['For horizontal sight, D = ks + c.','D = 100('+s.toFixed(2)+') + 0.','D = '+fmtIndustrial(v)+' m.']}}},
    {topic:'Surveying · slope percentage',make:i=>{const rise=2+i*0.4,run=50+i*3,v=rise/run*100;return{prompt:'A surveyed line rises '+rise.toFixed(2)+' m over a horizontal run of '+run+' m. Calculate slope in percent.',value:v,unit:'%',steps:['Slope (%) = rise / horizontal run × 100.','Slope = '+rise.toFixed(2)+' / '+run+' × 100.','Slope = '+fmtIndustrial(v)+'%.']}}},
    {topic:'Plane surveying · trapezoidal area',make:i=>{const a=20+i*2,b=30+i*2.5,h=10+i%6*2,v=(a+b)*h/2;return{prompt:'Adjacent parallel offsets are '+a+' m and '+b+' m, separated by '+h+' m. Calculate area using the trapezoidal rule.',value:v,unit:'m²',steps:['Trapezoidal area A = (a + b)h/2.','A = ('+a+' + '+b+')('+h+')/2.','A = '+fmtIndustrial(v)+' m².']}}},
    {topic:'Earthwork · average end area',make:i=>{const a=80+i*8,b=100+i*9,l=15+i%7*5,v=(a+b)/2*l;return{prompt:'End areas are '+a+' m² and '+b+' m², with a distance of '+l+' m between sections. Find earthwork volume by average end area.',value:v,unit:'m³',steps:['V = (A₁ + A₂)L/2.','V = ('+a+' + '+b+')('+l+')/2.','V = '+fmtIndustrial(v)+' m³.']}}},
    {topic:'Map projections · representative fraction',make:i=>{const cm=2+i%8,ground=100+i*25,v=ground*100/cm;return{prompt:'A map distance of '+cm+' cm represents '+ground+' m on the ground. Express the representative fraction as 1:N.',value:v,unit:'',steps:['Convert ground distance to centimeters: '+ground+' m = '+(ground*100)+' cm.','N = ground distance / map distance = '+(ground*100)+' / '+cm+'.','Scale = 1:'+fmtIndustrial(v)+'.']}}},
    {topic:'Traverse surveying · linear misclosure',make:i=>{const de=0.02+i*0.005,dn=0.03+i%6*0.006,v=Math.hypot(de,dn);return{prompt:'A closed traverse has coordinate misclosures ΔE = '+de.toFixed(3)+' m and ΔN = '+dn.toFixed(3)+' m. Calculate linear misclosure.',value:v,unit:'m',steps:['Linear misclosure e = √[(ΣΔE)² + (ΣΔN)²].','e = √('+de.toFixed(3)+'² + '+dn.toFixed(3)+'²).','e = '+fmtIndustrial(v)+' m.']}}}
  ])
}

function createAgriculturalPracticeQuestions() {
  return createGeneratedDisciplineQuestions([
    {topic:'Irrigation engineering · channel discharge',make:i=>{const a=0.5+i*0.08,v=1+i%7*0.2,q=a*v;return{prompt:'An irrigation channel has flow area '+a.toFixed(2)+' m² and mean velocity '+v.toFixed(2)+' m/s. Calculate discharge.',value:q,unit:'m³/s',steps:['Continuity gives Q = AV.','Q = '+a.toFixed(2)+' × '+v.toFixed(2)+'.','Q = '+fmtIndustrial(q)+' m³/s.']}}},
    {topic:'Hydraulic machinery · pump input power',make:i=>{const q=0.01+i*0.002,h=10+i%8*2,eta=0.6+i%5*0.05,v=1000*9.81*q*h/eta/1000;return{prompt:'A water pump delivers '+q.toFixed(3)+' m³/s against '+h+' m head at overall efficiency '+(eta*100).toFixed(0)+'%. Find input power. Use ρ = 1000 kg/m³ and g = 9.81 m/s².',value:v,unit:'kW',steps:['Hydraulic power = ρgQH.','Input power = ρgQH/η = 1000(9.81)('+q.toFixed(3)+')('+h+')/'+eta.toFixed(2)+'.','Input power = '+fmtIndustrial(v)+' kW.']}}},
    {topic:'Irrigation scheduling · gross water depth',make:i=>{const net=20+i*2,eff=0.5+i%6*0.07,v=net/eff;return{prompt:'Net irrigation requirement is '+net+' mm and application efficiency is '+(eff*100).toFixed(0)+'%. Calculate gross depth to apply.',value:v,unit:'mm',steps:['Gross depth = net depth / application efficiency.','dg = '+net+' / '+eff.toFixed(2)+'.','dg = '+fmtIndustrial(v)+' mm.']}}},
    {topic:'Soil-water relations · gravimetric moisture',make:i=>{const wet=120+i*5,dry=100+i*4,v=(wet-dry)/dry*100;return{prompt:'A soil sample weighs '+wet+' g moist and '+dry+' g oven-dry. Find gravimetric water content.',value:v,unit:'%',steps:['Gravimetric water content w = (moist mass − dry mass)/dry mass × 100%.','w = ('+wet+' − '+dry+')/'+dry+' × 100%.','w = '+fmtIndustrial(v)+'%.']}}},
    {topic:'Crop water requirement · evapotranspiration',make:i=>{const et=3+i*0.15,k=0.7+i%6*0.05,v=et*k;return{prompt:'Reference evapotranspiration is '+et.toFixed(2)+' mm/day and crop coefficient Kc is '+k.toFixed(2)+'. Estimate crop evapotranspiration.',value:v,unit:'mm/day',steps:['Crop evapotranspiration ETc = Kc × ETo.','ETc = '+k.toFixed(2)+' × '+et.toFixed(2)+'.','ETc = '+fmtIndustrial(v)+' mm/day.']}}},
    {topic:'Farm machinery · drawbar power',make:i=>{const f=2+i*0.3,v=3+i%7*0.5,p=f*v;return{prompt:'A tractor pulls an implement with draft force '+f.toFixed(2)+' kN at '+v.toFixed(2)+' m/s. Calculate drawbar power.',value:p,unit:'kW',steps:['Power = force × velocity.','P = '+f.toFixed(2)+' kN × '+v.toFixed(2)+' m/s.','P = '+fmtIndustrial(p)+' kW.']}}},
    {topic:'Postharvest engineering · drying air heat',make:i=>{const m=0.5+i*0.1,cp=1.005,dt=10+i%8*3,v=m*cp*dt;return{prompt:'Drying air flows at '+m.toFixed(2)+' kg/s and is heated by '+dt+' K. Using cp = 1.005 kJ/(kg·K), calculate sensible heating rate.',value:v,unit:'kW',steps:['Sensible heat rate Q̇ = ṁcpΔT.','Q̇ = '+m.toFixed(2)+' × 1.005 × '+dt+'.','Q̇ = '+fmtIndustrial(v)+' kW.']}}},
    {topic:'Renewable energy · photovoltaic output',make:i=>{const area=10+i*2,g=700+i%6*50,eta=0.12+i%5*0.03,v=area*g*eta/1000;return{prompt:'A solar array has active area '+area+' m², irradiance '+g+' W/m², and module efficiency '+(eta*100).toFixed(0)+'%. Estimate DC power output.',value:v,unit:'kW',steps:['PV output P = area × irradiance × efficiency.','P = '+area+' × '+g+' × '+eta.toFixed(2)+' W.','P = '+fmtIndustrial(v)+' kW.']}}},
    {topic:'Bioprocess engineering · biomass energy',make:i=>{const m=50+i*10,h=12+i%6*1.5,eta=0.2+i%5*0.05,v=m*h*eta;return{prompt:'A biomass unit processes '+m+' kg/h with heating value '+h.toFixed(1)+' MJ/kg and conversion efficiency '+(eta*100).toFixed(0)+'%. Estimate useful energy rate.',value:v,unit:'MJ/h',steps:['Useful energy rate = mass rate × heating value × efficiency.','Ė = '+m+' × '+h.toFixed(1)+' × '+eta.toFixed(2)+'.','Ė = '+fmtIndustrial(v)+' MJ/h.']}}},
    {topic:'Ventilation · air-change rate',make:i=>{const vol=100+i*20,flow=300+i*50,v=flow/vol;return{prompt:'A farm building has air volume '+vol+' m³ and ventilation flow '+flow+' m³/h. Calculate air changes per hour.',value:v,unit:'h⁻¹',steps:['Air changes per hour ACH = volumetric flow / room volume.','ACH = '+flow+' / '+vol+'.','ACH = '+fmtIndustrial(v)+' h⁻¹.']}}}
  ])
}

function createAerospacePracticeQuestions() {
  return createGeneratedDisciplineQuestions([
    {topic:'Aerodynamics · dynamic pressure',make:i=>{const rho=1+i*0.025,v=40+i*2,q=0.5*rho*v*v;return{prompt:'Air density is '+rho.toFixed(3)+' kg/m³ and flight speed is '+v+' m/s. Calculate dynamic pressure.',value:q,unit:'Pa',steps:['Dynamic pressure q = ½ρV².','q = 0.5('+rho.toFixed(3)+')('+v+')².','q = '+fmtIndustrial(q)+' Pa.']}}},
    {topic:'Aerodynamics · lift force',make:i=>{const q=400+i*30,s=15+i%8*2,cl=0.3+i%6*0.1,l=q*s*cl;return{prompt:'Dynamic pressure is '+q+' Pa, wing reference area is '+s+' m², and lift coefficient is '+cl.toFixed(2)+'. Find lift.',value:l,unit:'N',steps:['Lift equation L = qSCL.','L = '+q+' × '+s+' × '+cl.toFixed(2)+'.','L = '+fmtIndustrial(l)+' N.']}}},
    {topic:'Aerodynamics · drag force',make:i=>{const q=300+i*25,s=12+i%7*2,cd=0.02+i%6*0.01,d=q*s*cd;return{prompt:'Dynamic pressure is '+q+' Pa, reference area is '+s+' m², and drag coefficient is '+cd.toFixed(2)+'. Calculate drag.',value:d,unit:'N',steps:['Drag equation D = qSCD.','D = '+q+' × '+s+' × '+cd.toFixed(2)+'.','D = '+fmtIndustrial(d)+' N.']}}},
    {topic:'Compressible flow · Mach number',make:i=>{const v=180+i*10,a=300+i%5*5,m=v/a;return{prompt:'An aircraft travels at '+v+' m/s where local speed of sound is '+a+' m/s. Calculate Mach number.',value:m,unit:'Mach',steps:['Mach number M = flight speed / local speed of sound.','M = '+v+' / '+a+'.','M = '+fmtIndustrial(m)+' Mach.']}}},
    {topic:'Fluid mechanics · Reynolds number',make:i=>{const rho=1.2, v=30+i*2, l=1+i%5*0.2, mu=1.8e-5, re=rho*v*l/mu;return{prompt:'Air has density 1.20 kg/m³ and dynamic viscosity 1.8 × 10⁻⁵ Pa·s. Flow speed is '+v+' m/s over characteristic length '+l.toFixed(2)+' m. Calculate Reynolds number.',value:re,unit:'',steps:['Re = ρVL/μ.','Re = 1.20('+v+')('+l.toFixed(2)+')/(1.8 × 10⁻⁵).','Re = '+fmtIndustrial(re)+'.']}}},
    {topic:'Propulsion · thrust',make:i=>{const md=10+i*2,ve=500+i*25,v0=100+i*5,t=md*(ve-v0);return{prompt:'A jet engine has mass flow '+md+' kg/s, exhaust speed '+ve+' m/s, and flight speed '+v0+' m/s. Neglect pressure thrust. Calculate net thrust.',value:t,unit:'N',steps:['Simplified thrust T = ṁ(Ve − V0).','T = '+md+'('+ve+' − '+v0+').','T = '+fmtIndustrial(t)+' N.']}}},
    {topic:'Aircraft performance · wing loading',make:i=>{const w=30000+i*2500,s=20+i*2,v=w/s;return{prompt:'Aircraft weight is '+w+' N and wing planform area is '+s+' m². Calculate wing loading.',value:v,unit:'N/m²',steps:['Wing loading = aircraft weight / wing area.','W/S = '+w+' / '+s+'.','W/S = '+fmtIndustrial(v)+' N/m².']}}},
    {topic:'Flight mechanics · coordinated turn radius',make:i=>{const v=80+i*5,bank=20+i%6*5,g=9.81,r=v*v/(g*Math.tan(bank*Math.PI/180));return{prompt:'An aircraft flies at '+v+' m/s in a level coordinated turn with bank angle '+bank+'°. Using g = 9.81 m/s², calculate turn radius.',value:r,unit:'m',steps:['For a level coordinated turn, R = V²/[g tan(φ)].','R = '+v+'²/[9.81 tan('+bank+'°)].','R = '+fmtIndustrial(r)+' m.']}}},
    {topic:'Aircraft performance · glide ratio',make:i=>{const h=500+i*50,range=3000+i*250,v=range/h;return{prompt:'An aircraft descends '+h+' m vertically while covering '+range+' m horizontally in still air. Calculate glide ratio (horizontal distance / altitude loss).',value:v,unit:':1',steps:['Glide ratio = horizontal distance / vertical altitude loss.','G = '+range+' / '+h+'.','Glide ratio = '+fmtIndustrial(v)+':1.']}}},
    {topic:'Propulsion · specific fuel consumption',make:i=>{const mf=0.4+i*0.05,t=4000+i*250,v=mf/(t/1000);return{prompt:'An engine consumes fuel at '+mf.toFixed(2)+' kg/s and produces '+t+' N thrust. Calculate thrust-specific fuel consumption in kg/(N·s) × 10⁻⁴.',value:v*1e4,unit:'×10⁻⁴ kg/(N·s)',steps:['TSFC = fuel mass flow / thrust.','TSFC = '+mf.toFixed(2)+' / '+t+'.','TSFC = '+fmtIndustrial(v*1e4)+' × 10⁻⁴ kg/(N·s).']}}}
  ])
}

function createBiomedicalPracticeQuestions() {
  return createGeneratedDisciplineQuestions([
    {topic:'Biomedical signals · Nyquist sampling',make:i=>{const f=50+i*10,v=2*f;return{prompt:'A biomedical signal contains frequency components up to '+f+' Hz. What is the Nyquist minimum sampling frequency (theoretical boundary)?',value:v,unit:'samples/s',steps:['Nyquist boundary fs = 2fmax.','fs = 2('+f+').','The theoretical boundary is '+fmtIndustrial(v)+' samples/s; practical sampling should be higher with anti-alias filtering.']}}},
    {topic:'Medical instrumentation · ADC resolution',make:i=>{const ref=3.3,bits=8+i%5,v=ref/(2**bits)*1000;return{prompt:'An ideal ADC has reference range '+ref.toFixed(1)+' V and '+bits+' bits. Using step size Vref/2ⁿ, calculate one LSB in mV.',value:v,unit:'mV/LSB',steps:['LSB = Vref / 2ⁿ.','LSB = 3.3 / 2^'+bits+' V.','LSB = '+fmtIndustrial(v)+' mV/LSB.']}}},
    {topic:'Biomedical instrumentation · amplifier gain',make:i=>{const r1=10+i*2,r2=20+i*3,v=r2/r1;return{prompt:'A non-inverting amplifier has feedback resistance Rf = '+r2+' kΩ and ground resistance Rg = '+r1+' kΩ. Calculate ideal voltage gain.',value:1+v,unit:'V/V',steps:['Non-inverting gain Av = 1 + Rf/Rg.','Av = 1 + '+r2+'/'+r1+'.','Av = '+fmtIndustrial(1+v)+' V/V.']}}},
    {topic:'Biomechanics · axial normal stress',make:i=>{const f=500+i*100,a=20+i*2,v=f/a;return{prompt:'A biomedical implant specimen carries axial force '+f+' N over cross-sectional area '+a+' mm². Find average normal stress.',value:v,unit:'MPa',steps:['Average normal stress σ = F/A.','σ = '+f+' / '+a+' N/mm².','σ = '+fmtIndustrial(v)+' MPa because 1 N/mm² = 1 MPa.']}}},
    {topic:'Hemodynamics · volumetric flow rate',make:i=>{const area=2+i*0.2,vel=0.1+i%6*0.05,v=area*vel;return{prompt:'A vessel cross-section is '+area.toFixed(2)+' cm² and mean blood velocity is '+vel.toFixed(2)+' m/s. Calculate flow rate in mL/s.',value:v*100,unit:'mL/s',steps:['Q = Av. Convert area: '+area.toFixed(2)+' cm² = '+(area*1e-4).toExponential(3)+' m².','Q = '+(area*1e-4).toExponential(3)+' × '+vel.toFixed(2)+' m³/s.','Q = '+fmtIndustrial(v*100)+' mL/s.']}}},
    {topic:'Hemodynamics · Poiseuille flow resistance',make:i=>{const mu=0.003,l=0.2+i*0.02,r=0.002+i%5*0.0002,v=8*mu*l/(Math.PI*r**4);return{prompt:'For laminar flow in a cylindrical vessel, use R = 8μL/(πr⁴). With viscosity 0.003 Pa·s, length '+l.toFixed(2)+' m, and radius '+(r*1000).toFixed(2)+' mm, calculate hydraulic resistance.',value:v,unit:'Pa·s/m³',steps:['Poiseuille resistance R = 8μL/(πr⁴).','R = 8(0.003)('+l.toFixed(2) + ')/[π('+r.toFixed(4)+')⁴].','R = '+fmtIndustrial(v)+' Pa·s/m³.']}}},
    {topic:'Clinical chemistry · dilution',make:i=>{const c1=10+i*2,v1=2+i%5, v2=10+i%7*2, v=c1*v1/v2;return{prompt:'A stock solution concentration is '+c1+' mg/mL. What concentration results when '+v1+' mL is diluted to a final volume of '+v2+' mL?',value:v,unit:'mg/mL',steps:['Use conservation of solute: C1V1 = C2V2.','C2 = C1V1/V2 = '+c1+'('+v1+')/'+v2+'.','C2 = '+fmtIndustrial(v)+' mg/mL.']}}},
    {topic:'Medical sensors · calibration slope',make:i=>{const y1=0.5+i*0.1,y2=2+i*0.2,x1=10+i,x2=30+i*2,v=(y2-y1)/(x2-x1);return{prompt:'A sensor output changes from '+y1.toFixed(2)+' V at '+x1+' units to '+y2.toFixed(2)+' V at '+x2+' units. Calculate calibration sensitivity (slope).',value:v,unit:'V/unit',steps:['Sensitivity = change in output / change in measurand.','S = ('+y2.toFixed(2)+' − '+y1.toFixed(2)+')/('+x2+' − '+x1+').','S = '+fmtIndustrial(v)+' V/unit.']}}},
    {topic:'Medical imaging · spatial resolution',make:i=>{const f=2+i*0.5, v=1/(2*f);return{prompt:'An imaging system has limiting spatial frequency '+f.toFixed(1)+' line pairs/mm. Using the half-period relation, estimate line width resolution.',value:v,unit:'mm',steps:['Line width resolution Δx = 1/(2f).','Δx = 1/[2('+f.toFixed(1)+')].','Δx = '+fmtIndustrial(v)+' mm.']}}},
    {topic:'Medical instrumentation · common-mode rejection',make:i=>{const ad=80+i*5,ac=0.02+i%5*0.01,v=20*Math.log10(ad/ac);return{prompt:'An instrumentation amplifier has differential gain '+ad+' and common-mode gain '+ac.toFixed(2)+'. Calculate CMRR in dB.',value:v,unit:'dB',steps:['CMRR = Ad/Acm. In decibels, CMRR(dB) = 20 log10(Ad/Acm).','CMRR = 20 log10('+ad+'/'+ac.toFixed(2)+').','CMRR = '+fmtIndustrial(v)+' dB.']}}}
  ])
}


function createEnvironmentalPracticeQuestions() {
  return createGeneratedDisciplineQuestions([
    {topic:'Water quality · dilution mixing',make:i=>{const q1=20+i*2,q2=10+i, c1=80+i*4,c2=20+i*2,v=(q1*c1+q2*c2)/(q1+q2);return{prompt:'Two water streams are mixed: '+q1+' L/s at '+c1+' mg/L and '+q2+' L/s at '+c2+' mg/L. Find the mixed concentration assuming conservative mixing.',value:v,unit:'mg/L',steps:['Mass rate balance: Cmix = (Q₁C₁ + Q₂C₂)/(Q₁ + Q₂).','Cmix = [('+q1+')('+c1+') + ('+q2+')('+c2+')]/('+q1+' + '+q2+').','Cmix = '+fmtIndustrial(v)+' mg/L.']}}},
    {topic:'Water treatment · sedimentation surface loading',make:i=>{const q=500+i*50,a=100+i*10,v=q/a;return{prompt:'A sedimentation basin treats '+q+' m³/day and has plan area '+a+' m². Calculate surface overflow rate.',value:v,unit:'m³/(m²·day)',steps:['Surface overflow rate = flow rate / plan surface area.','SOR = '+q+' / '+a+'.','SOR = '+fmtIndustrial(v)+' m³/(m²·day).']}}},
    {topic:'Wastewater · BOD removal efficiency',make:i=>{const inb=180+i*10,outb=30+i*2,v=(inb-outb)/inb*100;return{prompt:'Wastewater BOD decreases from '+inb+' mg/L to '+outb+' mg/L through treatment. Calculate percentage BOD removal.',value:v,unit:'%',steps:['Removal efficiency = (influent − effluent)/influent × 100%.','η = ('+inb+' − '+outb+')/'+inb+' × 100%.','η = '+fmtIndustrial(v)+'%.']}}},
    {topic:'Air pollution · particulate collection efficiency',make:i=>{const cin=100+i*10,cout=10+i*2,v=(cin-cout)/cin*100;return{prompt:'A particulate control device receives '+cin+' mg/m³ and discharges '+cout+' mg/m³. Find collection efficiency.',value:v,unit:'%',steps:['Collection efficiency = (Cin − Cout)/Cin × 100%.','η = ('+cin+' − '+cout+')/'+cin+' × 100%.','η = '+fmtIndustrial(v)+'%.']}}},
    {topic:'Air quality · Gaussian plume dilution ratio',make:i=>{const c=80+i*5,bg=10+i,v=c/bg;return{prompt:'A measured pollutant concentration is '+c+' µg/m³ and background concentration is '+bg+' µg/m³. Calculate the ratio of measured concentration to background.',value:v,unit:'ratio',steps:['Concentration ratio = measured concentration / background concentration.','R = '+c+' / '+bg+'.','R = '+fmtIndustrial(v)+'.']}}},
    {topic:'Solid waste · landfill volume',make:i=>{const mass=1000+i*100,density=500+i*20,v=mass/density;return{prompt:'A landfill receives '+mass+' tonnes of compacted waste. Use in-place density '+density+' kg/m³. Calculate waste volume, converting tonnes to kilograms.',value:v*1000,unit:'m³',steps:['Volume = mass / density. Convert mass: '+mass+' tonnes = '+(mass*1000)+' kg.','V = '+(mass*1000)+' / '+density+'.','V = '+fmtIndustrial(v*1000)+' m³.']}}},
    {topic:'Environmental chemistry · first-order decay',make:i=>{const c0=100+i*5,k=0.1+i*0.01,t=2+i%6,v=c0*Math.exp(-k*t);return{prompt:'A pollutant follows first-order decay with initial concentration '+c0+' mg/L and decay constant '+k.toFixed(2)+' day⁻¹. Find concentration after '+t+' days.',value:v,unit:'mg/L',steps:['First-order decay: C = C₀e^(−kt).','C = '+c0+'e^[−('+k.toFixed(2)+')('+t+')].','C = '+fmtIndustrial(v)+' mg/L.']}}},
    {topic:'Hydrology · rational method runoff',make:i=>{const c=0.4+i%5*0.1, intensity=30+i*2, area=2+i%6*0.5,v=0.00278*c*intensity*area;return{prompt:'A catchment has runoff coefficient '+c.toFixed(2)+', rainfall intensity '+intensity+' mm/h, and area '+area.toFixed(1)+' ha. Estimate peak runoff using Q = 0.00278CIA.',value:v,unit:'m³/s',steps:['Rational method: Q = 0.00278CIA for I in mm/h and A in ha.','Q = 0.00278('+c.toFixed(2)+')('+intensity+')('+area.toFixed(1)+').','Q = '+fmtIndustrial(v)+' m³/s.']}}},
    {topic:'Noise control · sound level difference',make:i=>{const l1=90+i*2,l2=70+i;const v=l1-l2;return{prompt:'Sound level at a receiver is reduced from '+l1+' dB to '+l2+' dB after mitigation. Calculate the reduction in sound level.',value:v,unit:'dB',steps:['Sound-level reduction is the arithmetic difference of the stated decibel levels.','ΔL = '+l1+' − '+l2+'.','ΔL = '+fmtIndustrial(v)+' dB.']}}},
    {topic:'Environmental engineering economy · annualized cost',make:i=>{const cap=100000+i*10000,years=10,rate=0.05+i%5*0.01,crf=rate*Math.pow(1+rate,years)/(Math.pow(1+rate,years)-1),v=cap*crf;return{prompt:'An environmental control system costs ₱'+cap+' and has a '+years+'-year life. At annual interest rate '+(rate*100).toFixed(0)+'%, estimate annual capital recovery using the capital recovery factor.',value:v,unit:'₱/year',steps:['CRF = i(1+i)ⁿ/[(1+i)ⁿ − 1].','Annual capital recovery = P × CRF = '+cap+' × '+fmtIndustrial(crf)+'.','Annualized capital cost = ₱'+fmtIndustrial(v)+' per year.']}}}
  ])
}

function createGeologicalPracticeQuestions() {
  return createGeneratedDisciplineQuestions([
    {topic:'Structural geology · true dip from apparent dip',make:i=>{const app=10+i*2,angle=30+i%5*8,v=Math.atan(Math.tan(app*Math.PI/180)/Math.cos(angle*Math.PI/180))*180/Math.PI;return{prompt:'An apparent dip is '+app+'° in a vertical section making angle '+angle+'° with strike. Calculate true dip using tan(apparent dip) = tan(true dip) cos(section angle).',value:v,unit:'°',steps:['Rearrange: tan(true dip) = tan(apparent dip)/cos(section angle).','True dip = tan⁻¹[tan('+app+'°)/cos('+angle+'°)].','True dip = '+fmtIndustrial(v)+'°.']}}},
    {topic:'Geophysics · seismic travel time',make:i=>{const d=2+i*0.5,v=4+i%6*0.25,t=d/v;return{prompt:'A seismic wave travels a path length of '+d.toFixed(1)+' km at average velocity '+v.toFixed(2)+' km/s. Calculate travel time.',value:t,unit:'s',steps:['Travel time t = distance / velocity.','t = '+d.toFixed(1)+' / '+v.toFixed(2)+'.','t = '+fmtIndustrial(t)+' s.']}}},
    {topic:'Mineralogy · mineral density',make:i=>{const m=50+i*5,v=20+i*2,r=m/v;return{prompt:'A mineral specimen has mass '+m+' g and volume '+v+' cm³. Calculate density.',value:r,unit:'g/cm³',steps:['Density ρ = mass / volume.','ρ = '+m+' / '+v+'.','ρ = '+fmtIndustrial(r)+' g/cm³.']}}},
    {topic:'Petrology · modal percentage',make:i=>{const mineral=25+i*2,total=100+i*5,v=mineral/total*100;return{prompt:'A rock thin-section contains '+mineral+' counted points of a mineral out of '+total+' total points. Estimate modal percentage.',value:v,unit:'%',steps:['Modal percentage = mineral point count / total point count × 100%.','P = '+mineral+' / '+total+' × 100%.','P = '+fmtIndustrial(v)+'%.']}}},
    {topic:'Geochemistry · concentration conversion',make:i=>{const mg=2+i*0.5,v=mg/1000;return{prompt:'A water sample contains '+mg.toFixed(1)+' mg/L of a dissolved constituent. Convert this concentration to g/L.',value:v,unit:'g/L',steps:['1 g = 1000 mg. Divide mg/L by 1000.','C = '+mg.toFixed(1)+' / 1000 g/L.','C = '+fmtIndustrial(v)+' g/L.']}}},
    {topic:'Hydrogeology · Darcy discharge',make:i=>{const k=1e-4*(1+i*0.1),a=10+i*2,dh=2+i%6*0.5,l=20+i*2,v=k*a*dh/l;return{prompt:'A porous formation has hydraulic conductivity '+k.toExponential(2)+' m/s, cross-sectional area '+a+' m², head loss '+dh.toFixed(1)+' m over length '+l+' m. Calculate Darcy discharge.',value:v,unit:'m³/s',steps:['Darcy law Q = KiA, where hydraulic gradient i = Δh/L.','Q = k(Δh/L)A = '+k.toExponential(2)+'('+dh.toFixed(1)+'/'+l+')('+a+').','Q = '+fmtIndustrial(v)+' m³/s.']}}},
    {topic:'Geologic mapping · map scale distance',make:i=>{const map=3+i*0.5,scale=25000+i*5000,v=map*scale/100;return{prompt:'A map has representative fraction 1:'+scale+'. A mapped line measures '+map.toFixed(1)+' cm. Calculate corresponding ground distance in meters.',value:v,unit:'m',steps:['Ground distance = map distance × scale denominator.','D = '+map.toFixed(1)+' cm × '+scale+' = '+(map*scale)+' cm.','Convert to meters: D = '+fmtIndustrial(v)+' m.']}}},
    {topic:'Engineering geology · factor of safety',make:i=>{const strength=150+i*10,stress=50+i*5,v=strength/stress;return{prompt:'Available shear strength on a potential failure plane is '+strength+' kPa and mobilized shear stress is '+stress+' kPa. Calculate factor of safety.',value:v,unit:'',steps:['Factor of safety FS = available shear strength / mobilized shear stress.','FS = '+strength+' / '+stress+'.','FS = '+fmtIndustrial(v)+'.']}}},
    {topic:'Geotechnical geology · porosity',make:i=>{const voidVolume=20+i*2,total=80+i*4,v=voidVolume/total*100;return{prompt:'A rock sample has void volume '+voidVolume+' cm³ and total volume '+total+' cm³. Calculate porosity.',value:v,unit:'%',steps:['Porosity n = void volume / total volume × 100%.','n = '+voidVolume+' / '+total+' × 100%.','n = '+fmtIndustrial(v)+'%.']}}},
    {topic:'Geochronology · radioactive half-life',make:i=>{const n=2+i%5,t=5730*(Math.log(100/n)/Math.log(2));return{prompt:'A radioactive isotope has half-life 5,730 years. A sample has '+n+'% of its original parent isotope remaining. Estimate elapsed time using N/N₀ = (1/2)^(t/T½).',value:t,unit:'years',steps:['Solve t = T½ × log₂(N₀/N). Here N/N₀ = '+(n/100).toFixed(2)+'.','t = 5730 × log₂(1/'+(n/100).toFixed(2)+').','t = '+fmtIndustrial(t)+' years.']}}}
  ])
}

function createMarinePracticeQuestions() {
  return createGeneratedDisciplineQuestions([
    {topic:'Naval architecture · displacement mass',make:i=>{const vol=100+i*10,rho=1025,v=vol*rho/1000;return{prompt:'A vessel displaces '+vol+' m³ of seawater with density 1,025 kg/m³. Calculate displaced mass in tonnes.',value:v,unit:'tonnes',steps:['Displaced mass = density × displaced volume.','m = 1025 × '+vol+' = '+(1025*vol)+' kg.','m = '+fmtIndustrial(v)+' tonnes.']}}},
    {topic:'Ship stability · metacentric height',make:i=>{const kb=1.5+i*0.1,bm=2.5+i*0.15,kg=2.8+i*0.1,v=kb+bm-kg;return{prompt:'A vessel has KB = '+kb.toFixed(2)+' m, BM = '+bm.toFixed(2)+' m, and KG = '+kg.toFixed(2)+' m. Calculate initial metacentric height GM = KB + BM − KG.',value:v,unit:'m',steps:['GM = KB + BM − KG.','GM = '+kb.toFixed(2)+' + '+bm.toFixed(2)+' − '+kg.toFixed(2)+'.','GM = '+fmtIndustrial(v)+' m.']}}},
    {topic:'Ship resistance · effective power',make:i=>{const r=100+i*20,v=5+i*0.5,p=r*v/1000;return{prompt:'A ship experiences total resistance '+r+' kN at speed '+v.toFixed(1)+' m/s. Calculate effective power.',value:p,unit:'kW',steps:['Effective power Pe = resistance × speed.','Pe = '+r+' kN × '+v.toFixed(1)+' m/s.','Pe = '+fmtIndustrial(p)+' kW.']}}},
    {topic:'Marine propulsion · propeller advance ratio',make:i=>{const speed=5+i*0.4,n=2+i*0.1,d=1.5+i*0.1,j=speed/(n*d);return{prompt:'A propeller operates at ship speed '+speed.toFixed(1)+' m/s, rotation rate '+n.toFixed(1)+' rev/s, and diameter '+d.toFixed(1)+' m. Calculate advance coefficient J = Va/(nD).',value:j,unit:'',steps:['Advance coefficient J = Va/(nD).','J = '+speed.toFixed(1)+' / ['+n.toFixed(1)+'('+d.toFixed(1)+')].','J = '+fmtIndustrial(j)+'.']}}},
    {topic:'Marine engineering · pump hydraulic power',make:i=>{const q=0.02+i*0.005,h=8+i%7*2,v=1025*9.81*q*h/1000;return{prompt:'A seawater pump delivers '+q.toFixed(3)+' m³/s against head '+h+' m. Using density 1,025 kg/m³ and g = 9.81 m/s², calculate hydraulic power.',value:v,unit:'kW',steps:['Hydraulic power Ph = ρgQH.','Ph = 1025(9.81)('+q.toFixed(3)+')('+h+') W.','Ph = '+fmtIndustrial(v)+' kW.']}}},
    {topic:'Marine hydrodynamics · Froude number',make:i=>{const v=4+i*0.3,l=20+i*2,f=v/Math.sqrt(9.81*l);return{prompt:'A vessel speed is '+v.toFixed(1)+' m/s and characteristic waterline length is '+l+' m. Calculate Froude number.',value:f,unit:'',steps:['Froude number Fn = V/√(gL).','Fn = '+v.toFixed(1)+'/√[9.81('+l+')].','Fn = '+fmtIndustrial(f)+'.']}}},
    {topic:'Marine structures · hydrostatic pressure',make:i=>{const rho=1025,h=2+i*0.5,p=rho*9.81*h/1000;return{prompt:'A hull point is '+h.toFixed(1)+' m below seawater surface. Calculate gauge pressure using density 1,025 kg/m³.',value:p,unit:'kPa',steps:['Gauge pressure p = ρgh.','p = 1025(9.81)('+h.toFixed(1)+') Pa.','p = '+fmtIndustrial(p)+' kPa.']}}},
    {topic:'Ship operations · fuel consumption',make:i=>{const rate=0.2+i*0.03,t=8+i%8,v=rate*t;return{prompt:'A marine engine consumes fuel at '+rate.toFixed(2)+' tonnes/hour for '+t+' hours. Calculate total fuel consumed.',value:v,unit:'tonnes',steps:['Fuel consumed = hourly consumption × operating time.','m = '+rate.toFixed(2)+' × '+t+'.','m = '+fmtIndustrial(v)+' tonnes.']}}},
    {topic:'Marine engineering economy · propulsive efficiency',make:i=>{const pe=500+i*50,pd=700+i*60,v=pe/pd*100;return{prompt:'Effective power is '+pe+' kW and delivered propeller power is '+pd+' kW. Calculate propulsive efficiency.',value:v,unit:'%',steps:['Propulsive efficiency = effective power / delivered power × 100%.','η = '+pe+' / '+pd+' × 100%.','η = '+fmtIndustrial(v)+'%.']}}},
    {topic:'Marine electrical systems · three-phase power',make:i=>{const v=440,cur=20+i*2,pf=0.75+i%4*0.05,p=Math.sqrt(3)*v*cur*pf/1000;return{prompt:'A balanced three-phase shipboard load operates at line voltage 440 V, line current '+cur+' A, and power factor '+pf.toFixed(2)+'. Calculate real power.',value:p,unit:'kW',steps:['Three-phase real power P = √3 VLL IL cosφ.','P = √3(440)('+cur+')('+pf.toFixed(2)+') W.','P = '+fmtIndustrial(p)+' kW.']}}}
  ])
}

function createMiningPracticeQuestions() {
  return createGeneratedDisciplineQuestions([
    {topic:'Mine surveying · slope distance to horizontal',make:i=>{const s=100+i*10,ang=10+i%7*5,v=s*Math.cos(ang*Math.PI/180);return{prompt:'A mine survey line has slope distance '+s+' m and inclination '+ang+'° from horizontal. Calculate horizontal distance.',value:v,unit:'m',steps:['Horizontal distance H = slope distance × cos(inclination).','H = '+s+' cos('+ang+'°).','H = '+fmtIndustrial(v)+' m.']}}},
    {topic:'Rock mechanics · uniaxial compressive strength',make:i=>{const f=100+i*20,a=25+i*3,v=f/a;return{prompt:'A rock core fails under axial load '+f+' kN and has cross-sectional area '+a+' cm². Calculate UCS in MPa.',value:v*10,unit:'MPa',steps:['UCS = failure load / cross-sectional area.','σ = ('+f+' × 1000 N)/('+a+' × 100 mm²).','UCS = '+fmtIndustrial(v*10)+' MPa.']}}},
    {topic:'Drilling engineering · penetration rate',make:i=>{const depth=2+i*0.5,time=0.5+i%5*0.25,v=depth/time;return{prompt:'A drill advances '+depth.toFixed(1)+' m in '+time.toFixed(2)+' hours. Calculate rate of penetration.',value:v,unit:'m/h',steps:['Rate of penetration = drilled length / drilling time.','ROP = '+depth.toFixed(1)+' / '+time.toFixed(2)+'.','ROP = '+fmtIndustrial(v)+' m/h.']}}},
    {topic:'Mineral processing · mass yield',make:i=>{const feed=100+i*10,conc=20+i*2,v=conc/feed*100;return{prompt:'A processing plant receives '+feed+' tonnes of ore and produces '+conc+' tonnes of concentrate. Calculate mass yield.',value:v,unit:'%',steps:['Mass yield = concentrate mass / feed mass × 100%.','Y = '+conc+' / '+feed+' × 100%.','Y = '+fmtIndustrial(v)+'%.']}}},
    {topic:'Mineral processing · concentration ratio',make:i=>{const feed=100+i*10,conc=10+i*1.5,v=feed/conc;return{prompt:'A plant treats '+feed+' tonnes of ore and produces '+conc.toFixed(1)+' tonnes of concentrate. Calculate concentration ratio (feed/concentrate).',value:v,unit:':1',steps:['Concentration ratio = feed mass / concentrate mass.','CR = '+feed+' / '+conc.toFixed(1)+'.','CR = '+fmtIndustrial(v)+':1.']}}},
    {topic:'Mine ventilation · air quantity',make:i=>{const area=8+i*0.5,vel=1.5+i%6*0.25,v=area*vel;return{prompt:'A mine airway has cross-sectional area '+area.toFixed(1)+' m² and average air velocity '+vel.toFixed(2)+' m/s. Calculate volumetric airflow.',value:v,unit:'m³/s',steps:['Air quantity Q = area × average velocity.','Q = '+area.toFixed(1)+' × '+vel.toFixed(2)+'.','Q = '+fmtIndustrial(v)+' m³/s.']}}},
    {topic:'Mine ventilation · Atkinson pressure loss',make:i=>{const r=0.01+i*0.002,q=20+i*2,v=r*q*q;return{prompt:'An airway has resistance R = '+r.toFixed(3)+' Ns²/m⁸ and airflow Q = '+q+' m³/s. Using ΔP = RQ², calculate pressure loss.',value:v,unit:'Pa',steps:['Atkinson equation ΔP = RQ².','ΔP = '+r.toFixed(3)+'('+q+')².','ΔP = '+fmtIndustrial(v)+' Pa.']}}},
    {topic:'Open-pit mining · stripping ratio',make:i=>{const waste=200+i*25,ore=100+i*10,v=waste/ore;return{prompt:'An open pit must remove '+waste+' tonnes of waste to mine '+ore+' tonnes of ore. Calculate stripping ratio (waste/ore).',value:v,unit:':1',steps:['Stripping ratio = waste quantity / ore quantity.','SR = '+waste+' / '+ore+'.','SR = '+fmtIndustrial(v)+':1.']}}},
    {topic:'Rock fragmentation · powder factor',make:i=>{const exp=20+i*3,rock=400+i*50,v=exp/rock;return{prompt:'A blast uses '+exp+' kg of explosive to break '+rock+' m³ of rock. Calculate powder factor in kg/m³.',value:v,unit:'kg/m³',steps:['Powder factor = explosive mass / rock volume.','PF = '+exp+' / '+rock+'.','PF = '+fmtIndustrial(v)+' kg/m³.']}}},
    {topic:'Mine economics · equipment availability',make:i=>{const run=18+i%5,down=6+i%4,v=run/(run+down)*100;return{prompt:'A mining machine operates for '+run+' hours and is down for '+down+' hours in a scheduled period. Calculate mechanical availability.',value:v,unit:'%',steps:['Availability = operating time / (operating time + downtime) × 100%.','A = '+run+' / ('+run+' + '+down+') × 100%.','A = '+fmtIndustrial(v)+'%.']}}}
  ])
}

function createMetallurgicalPracticeQuestions() {
  return createGeneratedDisciplineQuestions([
    {topic:'Extractive metallurgy · theoretical yield',make:i=>{const feed=100+i*10,grade=0.2+i%6*0.05,recovery=0.7+i%5*0.05,v=feed*grade*recovery;return{prompt:'A plant processes '+feed+' tonnes of ore grading '+(grade*100).toFixed(0)+'% metal and achieves '+(recovery*100).toFixed(0)+'% recovery. Calculate recovered metal mass.',value:v,unit:'tonnes',steps:['Recovered metal = ore feed × grade × recovery.','m = '+feed+' × '+grade.toFixed(2)+' × '+recovery.toFixed(2)+'.','Recovered metal = '+fmtIndustrial(v)+' tonnes.']}}},
    {topic:'Extractive metallurgy · recovery percentage',make:i=>{const feed=100+i*10,grade=0.1+i%5*0.04,product=feed*grade*(0.6+i%4*0.1),v=product/(feed*grade)*100;return{prompt:'Feed contains '+(feed*grade).toFixed(1)+' tonnes of valuable metal and recovered product contains '+product.toFixed(1)+' tonnes. Calculate metallurgical recovery.',value:v,unit:'%',steps:['Recovery = metal in product / metal in feed × 100%.','R = '+product.toFixed(1)+' / '+(feed*grade).toFixed(1)+' × 100%.','R = '+fmtIndustrial(v)+'%.']}}},
    {topic:'Pyrometallurgy · sensible heating duty',make:i=>{const m=100+i*20,cp=0.8+i%5*0.1,dt=200+i*20,v=m*cp*dt/1000;return{prompt:'A '+m+' kg metal charge is heated by '+dt+' K. Use average heat capacity '+cp.toFixed(1)+' kJ/(kg·K). Calculate sensible heat in MJ.',value:v,unit:'MJ',steps:['Sensible heat Q = mcpΔT.','Q = '+m+'('+cp.toFixed(1)+')('+dt+') kJ.','Q = '+fmtIndustrial(v)+' MJ.']}}},
    {topic:'Thermodynamics · thermal efficiency',make:i=>{const input=500+i*50,out=150+i*20,v=out/input*100;return{prompt:'A furnace receives '+input+' MJ of energy and transfers '+out+' MJ usefully to the process. Calculate thermal efficiency.',value:v,unit:'%',steps:['Thermal efficiency = useful energy output / energy input × 100%.','η = '+out+' / '+input+' × 100%.','η = '+fmtIndustrial(v)+'%.']}}},
    {topic:'Physical metallurgy · carbon content',make:i=>{const carbon=0.2+i*0.05,total=1000+i*100,v=carbon/100*total;return{prompt:'A steel batch of '+total+' kg contains '+carbon.toFixed(2)+' mass percent carbon. Calculate carbon mass.',value:v,unit:'kg',steps:['Carbon mass = mass fraction × total mass.','mC = ('+carbon.toFixed(2)+'/100)('+total+').','mC = '+fmtIndustrial(v)+' kg.']}}},
    {topic:'Materials testing · Brinell hardness number',make:i=>{const p=3000+i*100,d=10,impression=4+i%6*0.4,v=2*p/(Math.PI*d*(d-Math.sqrt(d*d-impression*impression)));return{prompt:'A Brinell test uses load '+p+' kgf, ball diameter 10 mm, and indentation diameter '+impression.toFixed(1)+' mm. Calculate Brinell hardness number HB.',value:v,unit:'HB',steps:['HB = 2P/[πD(D − √(D² − d²))].','Substitute P = '+p+', D = 10 mm, d = '+impression.toFixed(1)+' mm.','HB = '+fmtIndustrial(v)+' HB.']}}},
    {topic:'Corrosion engineering · corrosion rate',make:i=>{const loss=0.2+i*0.03,density=7.85,area=20+i*2,time=1000+i*100,v=87.6*loss/(density*area*time);return{prompt:'A steel coupon loses '+loss.toFixed(2)+' g over '+time+' hours with exposed area '+area+' cm² and density 7.85 g/cm³. Estimate corrosion rate in mm/year using CR = 87.6W/(ρAt).',value:v,unit:'mm/year',steps:['Use CR = 87.6W/(ρAt), with W in mg, ρ in g/cm³, A in cm², t in hours.','W = '+(loss*1000).toFixed(0)+' mg. Substitute into the equation.','CR = '+fmtIndustrial(v)+' mm/year.']}}},
    {topic:'Heat treatment · cooling rate',make:i=>{const t1=800+i*10,t2=200+i*5,time=20+i*2,v=(t1-t2)/time;return{prompt:'A metal cools from '+t1+' °C to '+t2+' °C over '+time+' seconds. Calculate average cooling rate magnitude.',value:v,unit:'°C/s',steps:['Average cooling rate magnitude = temperature drop / elapsed time.','Rate = ('+t1+' − '+t2+')/'+time+'.','Rate = '+fmtIndustrial(v)+' °C/s.']}}},
    {topic:'Phase diagrams · lever rule phase fraction',make:i=>{const c0=30+i*2,ca=10+i,cb=70+i*2,v=(cb-c0)/(cb-ca)*100;return{prompt:'At a specified temperature, alloy composition is '+c0+' wt% B. Tie-line phase compositions are Cα = '+ca+' wt% B and Cβ = '+cb+' wt% B. Calculate α phase fraction using the lever rule.',value:v,unit:'%',steps:['Lever rule: Wα = (Cβ − C0)/(Cβ − Cα) × 100%.','Wα = ('+cb+' − '+c0+')/('+cb+' − '+ca+') × 100%.','Wα = '+fmtIndustrial(v)+'%.']}}},
    {topic:'Mechanical metallurgy · true strain',make:i=>{const l0=50+i*2,lf=60+i*2.5,v=Math.log(lf/l0);return{prompt:'A tensile specimen length changes from '+l0+' mm to '+lf.toFixed(1)+' mm. Calculate true strain assuming uniform deformation.',value:v,unit:'',steps:['True strain εtrue = ln(Lf/L0).','εtrue = ln('+lf.toFixed(1)+'/'+l0+').','εtrue = '+fmtIndustrial(v)+'.']}}}
  ])
}

const banks = {
  'Mechanical Engineering': [
    { topic:'Statics · moment equilibrium', difficulty:'Easy', prompt:'A 100 N downward force acts 2 m to the right of a pivot. What is the magnitude of its moment about the pivot?', choices:['50 N·m','100 N·m','200 N·m','400 N·m'], answer:2, steps:['Moment magnitude M = Fd for a perpendicular force.','M = 100(2).','M = 200 N·m.'] },
    { topic:'Dynamics · constant acceleration', difficulty:'Easy', prompt:'A cart starts from rest and accelerates uniformly at 3 m/s² for 4 s. What is its final speed?', choices:['7 m/s','12 m/s','16 m/s','24 m/s'], answer:1, steps:['Use v = u + at.','u = 0, a = 3 m/s², t = 4 s.','v = 0 + 3(4) = 12 m/s.'] },
    { topic:'Work and energy · kinetic energy', difficulty:'Easy', prompt:'What is the kinetic energy of a 5 kg object moving at 4 m/s?', choices:['10 J','20 J','40 J','80 J'], answer:2, steps:['Use KE = ½mv².','KE = ½(5)(4²).','KE = 40 J.'] },
    { topic:'Fluid mechanics · hydrostatic pressure', difficulty:'Easy', prompt:'What is the gauge pressure 3 m below the surface of water? Use γ = 9.81 kN/m³.', choices:['9.81 kPa','19.62 kPa','29.43 kPa','39.24 kPa'], answer:2, steps:['Use p = γh.','p = 9.81(3) kN/m².','p = 29.43 kPa.'] },
    { topic:'Thermodynamics · first law', difficulty:'Moderate', prompt:'A closed system receives 500 kJ of heat and does 180 kJ of work. What is its change in internal energy?', choices:['−680 kJ','−320 kJ','320 kJ','680 kJ'], answer:2, steps:['For a closed system, ΔU = Q − W, with work done by the system positive.','ΔU = 500 − 180 kJ.','ΔU = 320 kJ.'] },
    { topic:'Thermodynamics · ideal gas equation', difficulty:'Moderate', prompt:'An ideal gas has mass 2 kg, gas constant 0.287 kJ/(kg·K), and temperature 300 K. What volume does it occupy at 100 kPa?', choices:['0.861 m³','1.722 m³','2.870 m³','5.740 m³'], answer:1, steps:['Use PV = mRT.','V = mRT/P = 2(0.287)(300)/100.','V = 1.722 m³.'] },
    { topic:'Strength of materials · axial stress', difficulty:'Easy', prompt:'A tensile load of 30 kN acts on a bar with cross-sectional area 600 mm². What is the average normal stress?', choices:['20 MPa','30 MPa','50 MPa','60 MPa'], answer:2, steps:['Use σ = P/A.','σ = 30,000 N / 600 mm² = 50 N/mm².','Since 1 N/mm² = 1 MPa, σ = 50 MPa.'] },
    { topic:'Strength of materials · Hooke law', difficulty:'Moderate', prompt:'A material has Young’s modulus 200 GPa and experiences an elastic normal stress of 100 MPa. What is its normal strain?', choices:['0.00005','0.0005','0.005','0.05'], answer:1, steps:['For linear elasticity, ε = σ/E.','ε = 100 MPa / 200,000 MPa.','ε = 0.0005, dimensionless.'] },
    { topic:'Machine design · power and speed', difficulty:'Moderate', prompt:'A rotating shaft transmits 10 kW at 1,000 rpm. What torque does it transmit? Use P = T(2πN/60).', choices:['47.7 N·m','95.5 N·m','159.2 N·m','191.0 N·m'], answer:1, steps:['Convert speed: ω = 2π(1000)/60 = 104.72 rad/s.','T = P/ω = 10,000/104.72.','T ≈ 95.5 N·m.'] },
    { topic:'Heat transfer · conduction', difficulty:'Moderate', prompt:'A plane wall has k = 0.8 W/(m·K), area 10 m², thickness 0.2 m, and temperature difference 20 K. What is the steady heat-transfer rate?', choices:['80 W','160 W','800 W','1,600 W'], answer:2, steps:['Use Fourier conduction magnitude Q̇ = kAΔT/L.','Q̇ = 0.8(10)(20)/0.2.','Q̇ = 800 W.'], explanation:'Correct calculation: 0.8 × 10 × 20 ÷ 0.2 = 800 W; select 800 W.' },
    { topic:'Fluid mechanics · continuity', difficulty:'Easy', prompt:'Water flows through a pipe at 2 m/s with cross-sectional area 0.015 m². What is the volume flow rate?', choices:['0.0075 m³/s','0.015 m³/s','0.030 m³/s','0.060 m³/s'], answer:2, steps:['Use Q = AV.','Q = 0.015(2).','Q = 0.030 m³/s.'] },
    { topic:'Fluid mechanics · Reynolds number', difficulty:'Moderate', prompt:'Water flows at 1 m/s through a 0.05 m diameter pipe. If ν = 1.0 × 10⁻⁶ m²/s, what is the Reynolds number?', choices:['5,000','25,000','50,000','100,000'], answer:2, steps:['Use Re = VD/ν.','Re = 1(0.05)/(1.0 × 10⁻⁶).','Re = 50,000, indicating turbulent pipe flow under the usual circular-pipe criterion.'] },
    { topic:'Vibrations · natural frequency', difficulty:'Moderate', prompt:'A spring-mass system has stiffness 200 N/m and mass 2 kg. What is its undamped natural angular frequency?', choices:['5 rad/s','10 rad/s','20 rad/s','100 rad/s'], answer:1, steps:['Use ωn = √(k/m).','ωn = √(200/2) = √100.','ωn = 10 rad/s.'] },
    { topic:'Engineering materials · density', difficulty:'Easy', prompt:'A metal block has mass 7.8 kg and volume 0.001 m³. What is its density?', choices:['780 kg/m³','3,900 kg/m³','7,800 kg/m³','78,000 kg/m³'], answer:2, steps:['Density ρ = m/V.','ρ = 7.8/0.001.','ρ = 7,800 kg/m³.'] },
    { topic:'Thermodynamics · thermal efficiency', difficulty:'Moderate', prompt:'A heat engine receives 800 kJ and produces 240 kJ of net work. What is its thermal efficiency?', choices:['20%','25%','30%','33.3%'], answer:2, steps:['Thermal efficiency η = Wnet/Qin.','η = 240/800.','η = 0.30 = 30%.'] },
    { topic:'Mechanics · friction', difficulty:'Moderate', prompt:'A 50 kg block rests on a horizontal surface with coefficient of kinetic friction 0.20. What kinetic friction force acts while it slides? Use g = 9.81 m/s².', choices:['49.1 N','98.1 N','196.2 N','490.5 N'], answer:1, steps:['On a horizontal surface, N = mg = 50(9.81) = 490.5 N.','Fk = μkN = 0.20(490.5).','Fk = 98.1 N.'] },
    { topic:'Heat transfer · convection', difficulty:'Moderate', prompt:'A surface of area 2 m² is 30 K hotter than the surrounding fluid. If h = 15 W/(m²·K), what is the convective heat-transfer rate?', choices:['225 W','450 W','900 W','1,350 W'], answer:2, steps:['Use Q̇ = hAΔT.','Q̇ = 15(2)(30).','Q̇ = 900 W.'] },
    { topic:'Thermodynamics · polytropic work', difficulty:'Difficult', prompt:'A gas expands according to PV^1.2 = constant from 200 kPa and 0.10 m³ to 0.20 m³. What is the boundary work? Use W = (P₂V₂ − P₁V₁)/(1 − n).', choices:['10.0 kJ','12.95 kJ','15.9 kJ','20.0 kJ'], answer:1, steps:['Find P₂ = P₁(V₁/V₂)^n = 200(0.5)^1.2 ≈ 87.06 kPa.','W = [P₂V₂ − P₁V₁]/(1 − 1.2).','W ≈ [17.41 − 20.00]/(−0.2) = 12.95 kJ.'] },
    { topic:'Engineering economy · present worth', difficulty:'Moderate', prompt:'What is the present worth of ₱10,000 received exactly one year from now at an annual interest rate of 5%?', choices:['₱9,000.00','₱9,523.81','₱10,500.00','₱10,000.00'], answer:1, steps:['Use P = F/(1+i)^n.','P = 10,000/(1.05)^1.','P ≈ ₱9,523.81.'] },
    { topic:'Machine elements · factor of safety', difficulty:'Easy', prompt:'A component has an ultimate strength of 400 MPa and is designed for an allowable stress of 100 MPa. What factor of safety is implied by these values?', choices:['2','3','4','5'], answer:2, steps:['For this simple strength-to-allowable-stress definition, n = strength/allowable stress.','n = 400/100.','n = 4. Actual design criteria depend on material behavior, failure mode, codes, and load factors.'] }
  ],
  'Electrical Engineering': createElectricalPracticeQuestions(),
  'Electronics Engineering': createElectronicsPracticeQuestions(),
  'Computer Engineering': createComputerPracticeQuestions(),
  'Chemical Engineering': createChemicalPracticeQuestions(),
  'Industrial Engineering': createIndustrialPracticeQuestions(),
  'Geodetic Engineering': createGeodeticPracticeQuestions(),
  'Agricultural and Biosystems Engineering': createAgriculturalPracticeQuestions(),
  'Aerospace Engineering': createAerospacePracticeQuestions(),
  'Biomedical Engineering': createBiomedicalPracticeQuestions(),
  'Environmental Engineering': createEnvironmentalPracticeQuestions(),
  'Geological Engineering': createGeologicalPracticeQuestions(),
  'Marine Engineering': createMarinePracticeQuestions(),
  'Mining Engineering': createMiningPracticeQuestions(),
  'Metallurgical Engineering': createMetallurgicalPracticeQuestions(),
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
  const [difficulty, setDifficulty] = useState('')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState({})
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    setDifficulty('')
    setIndex(0)
    setAnswers({})
    setChecked({})
    setShowAll(false)
  }, [fieldName])

  const list = useMemo(
    () => difficulty ? questions.filter(question => question.difficulty === difficulty) : [],
    [fieldName, difficulty]
  )
  const current = list[index]
  const correct = list.filter((q, i) => checked[i] && answers[i] === q.answer).length
  const answered = Object.keys(checked).filter(key => checked[key]).length

  const chooseDifficulty = value => {
    setDifficulty(value)
    setIndex(0)
    setAnswers({})
    setChecked({})
    setShowAll(false)
  }
  const choose = value => {
    setAnswers(old => ({ ...old, [index]: value }))
    setChecked(old => ({ ...old, [index]: false }))
  }
  const check = () => setChecked(old => ({ ...old, [index]: true }))
  const reset = () => {
    setIndex(0)
    setAnswers({})
    setChecked({})
    setShowAll(false)
  }

  return <section className="min-w-0 space-y-4 overflow-hidden rounded-2xl border border-cyan-300/20 bg-[#101827] p-4 sm:p-5">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Original discipline practice</p>
        <h2 className="mt-1 text-xl font-bold text-white">{fieldName} · Practice Bank</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">Choose your own difficulty before starting. Questions include worked solutions and are not represented as official past licensure examination questions.</p>
      </div>
      {difficulty && <div className="rounded-xl bg-black/20 px-3 py-2 text-right">
        <p className="text-xs text-slate-400">Score</p>
        <p className="text-lg font-bold text-white">{correct}/{answered}</p>
      </div>}
    </div>

    <div className="space-y-2 rounded-xl border border-white/10 bg-black/15 p-3 sm:p-4">
      <div>
        <p className="text-sm font-semibold text-white">Choose difficulty</p>
        <p className="mt-1 text-xs text-slate-400">You decide which level you want to practice.</p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Easy', style: 'border-emerald-300/30 text-emerald-200' },
          { label: 'Moderate', style: 'border-amber-300/30 text-amber-200' },
          { label: 'Difficult', style: 'border-rose-300/30 text-rose-200' }
        ].map(option => <button key={option.label} type="button" onClick={() => chooseDifficulty(option.label)}
          aria-pressed={difficulty === option.label}
          className={'min-w-0 rounded-lg border px-2 py-3 text-xs font-semibold transition ' + option.style + (difficulty === option.label ? ' bg-cyan-300/15 ring-2 ring-cyan-300' : ' bg-white/[0.02] hover:bg-white/[0.06]')}>
          {option.label}
        </button>)}
      </div>
      {difficulty && <p className="text-xs text-cyan-200">Selected: {difficulty} · {list.length} questions</p>}
    </div>

    {!difficulty ? <div className="rounded-xl border border-dashed border-white/15 p-6 text-center">
      <p className="font-semibold text-white">Choose a difficulty to begin</p>
      <p className="mt-1 text-sm text-slate-400">The question bank will show only the level you select.</p>
    </div> : !current ? <p className="rounded-xl border border-white/10 p-4 text-sm text-slate-400">There are no questions at this difficulty yet.</p> : <>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <span>Question {index + 1} of {list.length}</span>
        <span className="text-right">{current.difficulty} · {current.topic}</span>
      </div>
      <div className="rounded-xl border border-white/10 bg-black/15 p-4">
        <h3 className="text-sm font-semibold leading-6 text-white">{current.prompt}</h3>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {current.choices.map((choice, i) => <button key={choice} type="button" disabled={!!checked[index]} onClick={() => choose(i)}
            className={'min-w-0 rounded-xl border p-3 text-left text-sm ' + (checked[index] && i === current.answer ? 'border-emerald-300/40 bg-emerald-300/10 text-emerald-100' : answers[index] === i ? 'border-cyan-300/40 bg-cyan-300/10 text-white' : 'border-white/10 bg-white/[0.02] text-slate-300 hover:bg-white/5')}>
            <span className="mr-2 font-semibold">{String.fromCharCode(65 + i)}.</span>{choice}
          </button>)}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button type="button" onClick={check} disabled={answers[index] === undefined || checked[index]} className="rounded-lg bg-cyan-300 px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-40">Check answer</button>
          {checked[index] && <span className={'inline-flex items-center gap-1 text-xs font-semibold ' + (answers[index] === current.answer ? 'text-emerald-300' : 'text-rose-300')}>
            {answers[index] === current.answer ? <CheckCircle2 size={14}/> : <XCircle size={14}/>}
            {answers[index] === current.answer ? 'Correct' : 'Not quite'} · Answer {String.fromCharCode(65 + current.answer)}
          </span>}
        </div>
        {checked[index] && <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-[#0b1220] p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">Worked solution</p>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{current.steps.map((step, stepIndex) => <li key={stepIndex}>{step}</li>)}</ol>
          {current.explanation && <p className="text-xs leading-5 text-amber-200/80">{current.explanation}</p>}
        </div>}
      </div>

      <div className="flex min-w-0 items-center gap-2">
        <button type="button" onClick={() => setIndex(i => Math.max(0, i - 1))} disabled={index === 0}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 disabled:opacity-30"><ChevronLeft size={14}/>Previous</button>
        <div className="min-w-0 flex-1 overflow-x-auto overscroll-x-contain py-2 [scrollbar-width:thin]">
          <div className="flex w-max min-w-full items-center justify-center gap-1.5 px-1">
            {list.map((q, i) => <button key={i} type="button" aria-label={'Go to question ' + (i + 1)} aria-current={index === i ? 'step' : undefined}
              onClick={() => setIndex(i)}
              className={'h-2.5 w-2.5 shrink-0 rounded-full ' + (index === i ? 'bg-cyan-300 ring-2 ring-cyan-300/30' : checked[i] ? 'bg-emerald-400' : 'bg-slate-600')}/>)}
          </div>
        </div>
        <button type="button" onClick={() => setIndex(i => Math.min(list.length - 1, i + 1))} disabled={index === list.length - 1}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 disabled:opacity-30">Next<ChevronRight size={14}/></button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
        <button type="button" onClick={() => setShowAll(v => !v)} className="text-xs text-cyan-200 hover:underline">{showAll ? 'Hide answer key' : 'View answer key'}</button>
        <button type="button" onClick={reset} className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300"><RotateCcw size={13}/>Reset questions</button>
      </div>
      {showAll && <div className="max-h-96 space-y-2 overflow-y-auto">{list.map((q, i) => <div key={i} className="rounded-lg border border-white/10 p-3 text-xs text-slate-300">
        <p className="font-semibold text-white">{i + 1}. {q.topic}</p>
        <p className="mt-1">Correct answer: {String.fromCharCode(65 + q.answer)}. {q.choices[q.answer]}</p>
      </div>)}</div>}
    </>}

    <p className="text-[11px] leading-5 text-slate-500">These questions are independently authored educational exercises based on standard discipline fundamentals. For PRC-regulated pathways, verify the current official Table of Specifications and exam program. For other disciplines, use the relevant professional competency framework and applicable regulator or employer requirements.</p>
  </section>
}
