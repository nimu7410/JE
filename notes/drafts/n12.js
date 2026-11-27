N(12, {
t: "Transformer I: Principle, EMF Equation & Equivalent Circuit",
b: "Rajasthan: Industries & Industrial Development",
mock: 12,
asked: [
  "Transformers: 8 questions in 2011, 2 in 2013, 2 recalled in 2018 — the most-asked machine",
  "SSC JE: EMF equation numerical, turns ratio and currents, referred impedance, no-load current components, V/f and flux, transformer on DC, Buchholz/conservator/breather",
  "Raj GK: RIICO 1969, first cement factory Lakheri, textile city Bhilwara, Neemrana Japanese zone"
],
likely: [
  "`E = 4.44fNΦ_m` with B and area",
  "Impedance seen at primary `(N₁/N₂)²Z`",
  "Effect of frequency change at constant voltage",
  "Rising Rajasthan summit (Dec 2024) MoUs; RIPS 2024 and new policies"
],
s: [
["Transformers", "Principle and construction", [
  "★ Works on **mutual induction** (Faraday's law); static device; changes voltage and current, **not frequency**. Power (VA) is the same on both sides (ideal).",
  "★ On **DC**: no change of flux ⇒ no back EMF ⇒ primary current limited only by winding resistance ⇒ **very large current, burns out**.",
  "★ Ideal transformer: no losses, no leakage flux, infinite core permeability (zero magnetising current), zero winding resistance.",
  "★ Core type: windings surround the core limbs (two limbs). **Shell type**: core surrounds the windings; windings on the **central limb**; better for low voltage, high current.",
  "★ Stepped (cruciform) cores reduce mean length of turn and copper for a given core area (circular coils fit better). CRGO laminations 0.25–0.35 mm, insulated by varnish/oxide.",
  "LV winding is placed next to the core (less insulation needed), HV outside. Concentric (core type) and sandwich/interleaved (shell type) windings.",
  "Distribution transformers: core type, ONAN cooled; Indian standard star ratings (BEE) for energy efficiency.",
  "Isolation (1:1) transformer: electrical isolation for safety and noise; no voltage change."
]],
["Transformers", "EMF equation and ratios", [
  "★ `E = 4.44 f N Φ_m = 4.44 f N B_m A`. 500 turns, 0.01 Wb, 50 Hz ⇒ 1110 V. EMF per turn `= 4.44 f B_m A` (0.025 m², 1.2 T ⇒ 6.66 V).",
  "★ `E₁/E₂ = N₁/N₂ = V₁/V₂ = I₂/I₁ = K⁻¹` (transformation ratio K = N₂/N₁). 2200/220 V with 1000 turns ⇒ 100 secondary turns.",
  "★ Full-load current `I = VA/V`: 10 kVA, 2200/220 V ⇒ 4.55 A and 45.5 A.",
  "★ Flux `Φ_m ∝ V/f`. Same V at lower frequency (50 → 40 Hz) ⇒ flux ↑ 25 % ⇒ saturation, large magnetising current, more core loss. V and f both +10 % ⇒ flux unchanged.",
  "★ Mutual flux stays practically constant from no load to full load (set by V/f), so core loss is constant.",
  "Form factor 1.11 × 4 = 4.44 comes from the average rate of change of flux over a half cycle."
]],
["Transformers", "No-load operation", [
  "★ No-load current I₀ ≈ **2–5 %** of full-load current (distribution transformers can be higher), at very low pf (≈ 0.1–0.3 lagging).",
  "★ Components: magnetising `I_μ = I₀ sin φ₀` (produces flux, lags V by 90°) and core-loss `I_w = I₀ cos φ₀`. 1 A at 0.2 pf ⇒ I_μ = 0.98 A, I_w = 0.2 A.",
  "★ Because of saturation the magnetising current is non-sinusoidal, rich in the **3rd harmonic**.",
  "★ **Inrush current**: largest when switched on at **voltage zero** (flux can reach ≈ 2Φ_m + residual). Can be 6–10 × rated; contains 2nd harmonic (used to block differential relays).",
  "Hum: magnetostriction at twice supply frequency (100 Hz)."
]],
["Transformers", "Equivalent circuit and referring", [
  "★ Referring to primary: `R₂' = R₂(N₁/N₂)²`, `X₂' = X₂(N₁/N₂)²`. N₁/N₂ = 10: 0.02 Ω on secondary ⇒ 2 Ω referred to primary.",
  "★ `R₀₁ = R₁ + R₂(N₁/N₂)²` (0.5 + 0.005 × 100 = 1.0 Ω). Same for X₀₁ and Z₀₁.",
  "★ Load impedance seen from primary `Z' = (N₁/N₂)²Z_L` (8 Ω speaker, 10:1 ⇒ 800 Ω): impedance matching.",
  "★ Approximate equivalent circuit: shunt branch R₀ (core loss) ∥ X₀ (magnetising) moved to the supply terminals; series R₀₁ + jX₀₁.",
  "★ **Leakage reactance** is due to flux that links only one winding. Reduced by interleaving/sandwich windings and keeping windings close.",
  "Per-unit impedance of a transformer is the same referred to either side."
]],
["Transformers", "Losses and rating", [
  "★ **Core (iron) loss** = hysteresis + eddy: practically **constant** at all loads (depends on V and f). **Copper loss** `∝ I²` (variable, depends on load).",
  "★ Rated in **kVA**, not kW: copper loss depends on current and core loss on voltage, **independent of load power factor**.",
  "★ Efficiency 95–99 %: **no rotating parts** (no friction and windage losses).",
  "Stray loss: eddy currents in tank and structures due to leakage flux. Dielectric loss in insulation (small)."
]],
["Transformers", "Accessories", [
  "★ **Conservator**: accommodates oil expansion/contraction and limits oil–air contact. **Breather** with **silica gel** absorbs moisture of air entering the conservator (blue when dry, pink when saturated; orange/colourless in newer gels).",
  "★ **Buchholz relay**: gas-actuated relay in the pipe between tank and conservator; protects **oil-immersed transformers with conservators** (usually > 500 kVA) from **internal incipient faults**; upper float → alarm, lower float → trip.",
  "★ **Explosion vent / pressure relief device**: releases excessive internal pressure during severe faults.",
  "Other fittings: tap changer, OTI/WTI (oil and winding temperature indicators), bushings, radiators, magnetic oil gauge."
]],
["Rajasthan GK", "Industrial institutions and policies", [
  "★ **RIICO** (Rajasthan State Industrial Development and Investment Corporation): **1969**; develops industrial areas. **RFC** (Rajasthan Financial Corporation): **1955**; loans to MSMEs. RAJSICO (1961): small industries marketing.",
  "★ Japanese Investment Zone (with JETRO): **Neemrana** (Kotputli-Behror). Ghiloth (Neemrana) second Japanese zone. Korean zone: Ghiloth.",
  "★ **Mahindra World City SEZ: Jaipur**. **Sitapura** (Jaipur): gems and jewellery SEZ. Boranada (Jodhpur): handicrafts SEZ. Bhiwadi (near **Haryana** border) and Neemrana: NCR industrial belt.",
  "★ **Rising Rajasthan Global Investment Summit**: Jaipur, **9–11 December 2024** (MoUs worth about ₹35 lakh crore). Earlier summits: Resurgent Rajasthan (2015), Invest Rajasthan (2022).",
  "★ Single-window law: **Rajasthan Enterprises Single Window Enabling and Clearance Act, 2011**. Rajasthan MSME (Facilitation of Establishment and Operation) Act 2019: no approvals needed for 3 years.",
  "New policies (2024): Rajasthan Investment Promotion Scheme (RIPS) 2024, Integrated Clean Energy Policy, MSME Policy, Export Promotion Policy, Mineral Policy, One District One Product (ODOP) Policy 2024, AVGC-XR policy.",
  "Delhi–Mumbai Industrial Corridor (DMIC): ≈ 39 % of its length passes through Rajasthan; nodes at Khushkhera–Bhiwadi–Neemrana and Jodhpur–Pali–Marwar."
]],
["Rajasthan GK", "Industries by place", [
  "★ First **cement** factory: **Lakheri (Bundi), 1915–17**. Rajasthan ranks **first in India in cement** production (Chittorgarh, Nimbahera, Beawar, Sirohi, Udaipur, Jaipur; Chittorgarh = 'cement city').",
  "★ First textile mill: **Krishna Mills, Beawar, 1889** (Seth Damodar Das Rathi). **Bhilwara: 'Textile City' / Manchester of Rajasthan** (synthetic suiting). **Balotra**: textile processing and printing. Pali: dyeing.",
  "★ **Kishangarh** (Ajmer): **Asia's largest marble mandi**. Makrana: marble. Jaipur: gems (emerald cutting), blue pottery.",
  "★ **Chambal Fertilisers and Chemicals: Gadepan (Kota)**. Shriram Fertilisers (Kota). Kota: instrumentation, chemicals, coaching hub.",
  "★ **Debari** (Udaipur) and **Chanderiya** (Chittorgarh) zinc smelters (Hindustan Zinc). Khetri (Jhunjhunu): copper. Hindustan Machine Tools (HMT): Ajmer. Instrumentation Ltd: Kota.",
  "★ **Kota Doria (Masuria) saris: Kaithoon (Kota)**, GI tag. Sanganer and Bagru (Jaipur): hand-block printing. Sambhar Salts Ltd: JV of Rajasthan govt and **Hindustan Salts Ltd**.",
  "Sugar: Sri Ganganagar (state-owned), Keshoraipatan (Bundi, co-operative). Glass: Dholpur. Woollen: Bikaner (largest wool market of Asia).",
  "★ Bikaner: bhujia (GI), wool. Bikaneri bhujia, Makrana marble, Kota doria, Sanganeri print, Molela clay work, Pokaran pottery and Thewa art have GI tags."
]]
]
});
