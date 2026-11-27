N(5, {
t: "Transients, Two-port Networks & Filters",
b: "Rajasthan: Soils, Vegetation & Forests",
mock: 5,
asked: [
  "2013: RC/RL time constant, two-port parameters, Laplace of network elements",
  "2025: **ABCD parameters**",
  "SSC JE: 63.2 % after τ, 5τ to settle, initial behaviour of L and C, critical damping R = 2√(L/C), h-parameters for BJT, reciprocity condition AD − BC = 1",
  "Raj GK: state tree Khejri, Khejarli 1730, largest forest district, soil types by region"
],
likely: [
  "Time constant numerical with current at t = τ",
  "Which parameters add in series/parallel/cascade",
  "Cut-off frequency of an RC filter; 20 dB/decade",
  "Forest cover ≈ 4.9 %; Dhok most common tree; gypsum for alkaline soil"
],
s: [
["Network Theory", "First-order transients (RL, RC)", [
  "★ Time constant: RL `τ = L/R`; RC `τ = RC`. (L = 2 H, R = 4 Ω ⇒ 0.5 s; 1 MΩ × 10 μF ⇒ 10 s.)",
  "★ Growth: `x(t) = X_final(1 − e^{−t/τ})`: 63.2 % at t = τ, 86.5 % at 2τ, 95 % at 3τ, 99.3 % at 5τ (practically complete after **5τ**).",
  "★ Decay: `x(t) = X₀e^{−t/τ}`: 36.8 % left after τ. Half value at `t = 0.693τ`.",
  "★ General formula: `x(t) = x(∞) + [x(0⁺) − x(∞)]e^{−t/τ}`, with τ from the Thevenin resistance seen by L or C.",
  "Example: 10 V, R = 5 Ω, L = 1 H ⇒ τ = 0.2 s, i(0.2 s) = 2(1 − e^{−1}) = 1.26 A.",
  "Initial slope of the response = final value/τ (tangent at t = 0 meets the final value at t = τ).",
  "RL current-rise: the inductor voltage starts at V and decays; RC charging: the current starts at V/R and decays."
]],
["Network Theory", "Initial and final conditions", [
  ["Element", "At t = 0⁺ (no initial energy)", "At t = 0⁺ (with initial energy)", "At t = ∞ (DC)"],
  ["Capacitor", "Short circuit", "Voltage source V₀", "Open circuit"],
  ["Inductor", "Open circuit", "Current source I₀", "Short circuit"],
  ["Resistor", "R", "R", "R"],
  "★ Capacitor voltage and inductor current cannot change instantaneously (would need infinite power). Capacitor current and inductor voltage can jump.",
  "! Opening a switch in an inductive circuit causes a high `L di/dt` voltage (arcing); freewheeling diode or snubber is used."
]],
["Network Theory", "Second-order (RLC) transients", [
  "★ Series RLC: damping `α = R/2L`, `ω₀ = 1/√LC`, damping ratio `ζ = (R/2)√(C/L)`.",
  "★ Critical damping when `R = 2√(L/C)` (L = 1 H, C = 1 μF ⇒ R = 2000 Ω). R larger ⇒ overdamped (ζ > 1, no oscillation); smaller (`R² < 4L/C`) ⇒ underdamped (oscillatory, ζ < 1); R = 0 ⇒ undamped, oscillates at ω₀.",
  "Damped frequency `ω_d = √(ω₀² − α²)`.",
  "Parallel RLC: `α = 1/(2RC)`; critical when `R = ½√(L/C)`. Larger R gives less damping in parallel (opposite of series)."
]],
["Network Theory", "Laplace transform in circuits", [
  "★ Element models: R → R; L → `sL` with series source `L·I₀` (or parallel current source `I₀/s`); C → `1/sC` with series source `V₀/s` (or parallel `CV₀`).",
  ["f(t)", "F(s)"],
  ["δ(t) impulse", "1"],
  ["u(t) step", "1/s"],
  ["t (ramp)", "1/s²"],
  ["e^{−at}", "1/(s + a)"],
  ["sin ωt", "ω/(s² + ω²)"],
  ["cos ωt", "s/(s² + ω²)"],
  ["t·e^{−at}", "1/(s + a)²"],
  "★ Initial value theorem: `f(0⁺) = lim_{s→∞} sF(s)`. Final value theorem: `f(∞) = lim_{s→0} sF(s)` (only if poles of sF(s) are in the left half-plane).",
  "Transfer function = Laplace of impulse response (zero initial conditions). Poles: roots of denominator; zeros: roots of numerator."
]],
["Network Theory", "Two-port network parameters", [
  ["Set", "Equations", "Also called", "Reciprocal if", "Symmetrical if"],
  ["Z", "V₁ = Z₁₁I₁ + Z₁₂I₂; V₂ = Z₂₁I₁ + Z₂₂I₂", "open-circuit impedance", "Z₁₂ = Z₂₁", "Z₁₁ = Z₂₂"],
  ["Y", "I₁ = Y₁₁V₁ + Y₁₂V₂; I₂ = Y₂₁V₁ + Y₂₂V₂", "short-circuit admittance", "Y₁₂ = Y₂₁", "Y₁₁ = Y₂₂"],
  ["h", "V₁ = h₁₁I₁ + h₁₂V₂; I₂ = h₂₁I₁ + h₂₂V₂", "hybrid (BJT models)", "h₁₂ = −h₂₁", "Δh = 1"],
  ["ABCD", "V₁ = AV₂ − BI₂; I₁ = CV₂ − DI₂", "transmission (lines)", "AD − BC = 1", "A = D"],
  "★ h₁₁ = input impedance (output shorted, Ω); h₁₂ = reverse voltage gain (input open); **h₂₁ = forward current gain (output shorted)**; h₂₂ = output admittance (input open, S).",
  "★ ABCD units: A and D dimensionless, B in ohm, C in siemens. ABCD is used for transmission lines (asked 2025).",
  "★ Interconnections: **series → Z add; parallel → Y add; series–parallel → h add; parallel–series → g add; cascade → ABCD multiply**.",
  "★ T-network (Z_a at port 1, Z_b at port 2, Z_c shunt): `Z₁₁ = Z_a + Z_c`, `Z₂₂ = Z_b + Z_c`, `Z₁₂ = Z₂₁ = Z_c`. (2, 3, 5 Ω ⇒ Z₁₁ = 7 Ω.)",
  "Conversions: `[Y] = [Z]⁻¹`; `A = Z₁₁/Z₂₁`, `B = ΔZ/Z₂₁`, `C = 1/Z₂₁`, `D = Z₂₂/Z₂₁`.",
  "Characteristic (image) impedance of a symmetrical network `Z₀ = √(Z_oc·Z_sc)`."
]],
["Network Theory", "Filters", [
  "★ First-order RC low-pass: output across C, `f_c = 1/(2πRC)` (1 kΩ, 0.159 μF ⇒ 1 kHz). High-pass: output across R with C in series. RL: `f_c = R/2πL`.",
  "★ At cut-off, output = **0.707** of pass-band value (−3 dB, half power). Roll-off per order: **20 dB/decade = 6 dB/octave**; nth order: 20n dB/decade.",
  "★ Band-stop (notch) filter removes a single frequency such as 50 Hz hum. Band-pass passes a band (tuned circuits).",
  "★ Constant-k filter: `Z₁Z₂ = k² = L/C`, independent of frequency. Low-pass constant-k `f_c = 1/(π√LC)`; high-pass `f_c = 1/(4π√LC)`. Attenuation rises slowly near cut-off; **m-derived** sections (m ≈ 0.6) sharpen it.",
  "Pass band of a symmetric ladder filter: `−1 ≤ Z₁/4Z₂ ≤ 0`.",
  "Butterworth: maximally flat pass band. Chebyshev: ripple in pass band, sharper roll-off. Bessel: linear phase. Active filters use op-amps (gain, no inductors).",
  "1 neper = 8.686 dB. dB for voltage = 20 log(V₂/V₁); for power = 10 log(P₂/P₁)."
]],
["Rajasthan GK", "Soils", [
  ["Soil", "Where", "Crops / notes"],
  ["Sandy (desert) soil", "West: Jaisalmer, Barmer, Bikaner, Jodhpur, Churu", "Largest area; low N and humus; bajra, moth, guar"],
  ["Alluvial (kachhari)", "East: Bharatpur, Alwar, Dholpur, Jaipur, Dausa, Sawai Madhopur, Tonk", "Most fertile; wheat, mustard"],
  ["Black (regur)", "Hadoti: Kota, Bundi, Baran, Jhalawar", "Cotton, soybean, opium; moisture-retentive"],
  ["Red loamy", "Dungarpur, Banswara (south)", "Iron oxide; maize, rice"],
  ["Red-yellow", "Ajmer, Bhilwara, Sirohi, Udaipur, Chittorgarh", "Low fertility"],
  ["Grey-brown (sierozem)", "Pali, Jalore, Nagaur, Sikar, Jhunjhunu", "Semi-arid; on Aravalli's west flank"],
  "★ USDA classes: Aridisols (largest area), Entisols, Inceptisols, Alfisols, Vertisols (black).",
  "★ Alkaline (usar/reh) soil is reclaimed with **gypsum**; saline soil by leaching with good water; acidic soil by lime.",
  "★ Wind erosion is the biggest erosion problem (west). **Gully/ravine erosion: Chambal basin** (Kota, Sawai Madhopur, Karauli, Dholpur).",
  "★ Waterlogging and salinity in the **Indira Gandhi Canal** command area due to over-irrigation and a rising water table.",
  "★ **CAZRI** (Central Arid Zone Research Institute): **Jodhpur** (1959). Soil Health Card scheme was launched by PM at **Suratgarh** (Sri Ganganagar) on 19 Feb 2015."
]],
["Rajasthan GK", "Vegetation and forests", [
  "★ Forest cover ≈ **4.9 %** of state area (ISFR 2021: 4.87 %); recorded forest area ≈ 9.6 %. Most forest by area: **Udaipur**; least: **Churu**.",
  "★ Most common tree: **Dhok** (Anogeissus pendula). Most forest is **tropical dry deciduous**; then tropical thorn (west). The only sub-tropical evergreen forest: **Mount Abu**.",
  "★ State tree **Khejri** (Prosopis cineraria), declared **1983**: 'Kalpavriksha of the Thar'; pods = **sangri** (ker-sangri), leaves = loong fodder.",
  "★ **Khejarli** (Jodhpur), **1730** (Bhadrapad Shukla 10): **Amrita Devi Bishnoi** led 363 Bishnois who died protecting Khejri trees. Amrita Devi Bishnoi award for wildlife protection.",
  "★ State flower **Rohida** (Tecomella undulata), 'Marwar teak', declared 1983.",
  "★ **Sewan grass** (Lasiurus sindicus): **Jaisalmer** (Lathi series); excellent fodder. Dhaman and karad are other desert grasses.",
  "Teak (sagwan): Banswara, Dungarpur, Udaipur, Pratapgarh. Khair (kattha) by Kathodi tribe. **Tendu leaves → bidis**. Mahua flowers used by tribals. Salar, bamboo in south-east.",
  "Arid Forest Research Institute (AFRI): Jodhpur. Rajasthan Forest Act 1953; State Forest Policy 2010; Environment Policy 2010."
]]
]
});
