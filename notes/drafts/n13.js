N(13, {
t: "Transformer II: Tests, Regulation & Efficiency",
b: "Rajasthan: Transport & Tourism",
mock: 13,
asked: [
  "2011: OC/SC test, efficiency, all-day efficiency",
  "SSC JE every year: maximum efficiency condition and load fraction √(P_i/P_cu), regulation `ε_r cos φ ± ε_x sin φ`, negative regulation at leading pf, SC-test R/X numerical, Sumpner's test",
  "Raj GK 2013: Ghat ki Guni tunnel, Bikaner–Agra highway; UNESCO sites"
],
likely: [
  "Efficiency at a fractional load and given pf",
  "Load at which efficiency is maximum",
  "Separation of hysteresis and eddy loss from two frequencies",
  "Hill Forts list (Mehrangarh is not in it), first railway 1874, Delhi–Mumbai Expressway"
],
s: [
["Transformers", "Open-circuit and short-circuit tests", [
  "★ **OC (no-load) test**: on the **LV side at rated voltage**, HV open. Wattmeter reads **core (iron) loss**. Gives R₀, X₀ (shunt branch). Done on LV because rated LV is easier and safer to supply; needs an **LPF wattmeter**.",
  "★ OC calculation: `cos φ₀ = P₀/(V₁I₀)`, `I_w = I₀ cos φ₀`, `I_μ = I₀ sin φ₀`, `R₀ = V₁/I_w = V₁²/P₀`, `X₀ = V₁/I_μ`. (220 V, 1 A, 50 W ⇒ R₀ = 968 Ω.)",
  "★ **SC test**: on the **HV side** with LV shorted, **reduced voltage (5–10 % of rated)** to circulate **rated current**. Wattmeter reads **full-load copper loss**; gives `Z₀₁ = V_sc/I_sc`, `R₀₁ = P_sc/I_sc²`, `X₀₁ = √(Z² − R²)` referred to HV.",
  "★ Core loss is negligible in the SC test because the applied voltage, and hence flux, is very low. (100 V, 10 A, 600 W ⇒ Z = 10, R = 6, X = 8 Ω.)",
  "★ **Sumpner's (back-to-back) test**: two identical transformers; gives core loss, copper loss and **temperature rise (heat run)** at full load without actually loading them.",
  "★ **Polarity test** (additive/subtractive) is needed before **parallel operation** or forming three-phase banks.",
  "Other tests: ratio test, vector-group test, insulation resistance (megger, PI), **impulse test** (lightning 1.2/50 μs and switching surges), induced-overvoltage test at double frequency (avoids saturation), separate-source power-frequency withstand, tan δ, oil BDV, **dissolved gas analysis (DGA)** for incipient faults, furan analysis for paper ageing.",
  "Separation of core losses at constant B_m: `P = Af + Bf²`. 400 W at 50 Hz, 1000 W at 100 Hz ⇒ hysteresis 300 W, eddy 100 W at 50 Hz."
]],
["Transformers", "Efficiency", [
  "★ `η = xS cos φ/(xS cos φ + P_i + x²P_cu,fl)`, x = fraction of full load. Copper loss ∝ x²: 1600 W at full load ⇒ 900 W at 75 % load.",
  "★ **Maximum efficiency when copper loss = iron loss**, at load fraction `x = √(P_i/P_cu,fl)`. (1600 W, 900 W ⇒ x = 0.75.)",
  "★ 10 kVA, P_i 100 W, P_cu 200 W, unity pf, full load ⇒ 10000/10300 = 97.1 %. Same transformer with P_cu 400 W at half load, unity pf ⇒ 5000/5200 = 96.2 %.",
  "★ For a given kVA, efficiency is **highest at unity pf**; the load fraction for maximum efficiency does not depend on pf.",
  "★ **All-day (energy) efficiency** = kWh output ÷ kWh input over 24 h. Distribution transformers stay energised 24 h with varying load ⇒ designed with **low iron loss** and maximum efficiency at about 50–70 % load. Power transformers are designed for maximum efficiency near full load.",
  "All-day example: 100 kVA, P_i = 1 kW, P_cu = 2 kW; full load 8 h at unity pf, no load rest of the day ⇒ output 800 kWh, losses 24 + 16 = 40 kWh ⇒ η_allday = 800/840 = 95.2 %.",
  "★ **BEE star labelling** of distribution transformers is based on **total losses at 50 % and 100 % load** (IS 1180). More stars = lower losses."
]],
["Transformers", "Voltage regulation", [
  "★ Regulation = change in secondary terminal voltage from no load to full load, as % of no-load voltage (`(V_NL − V_FL)/V_NL`, most Indian texts). Some books use V_FL in the denominator ('regulation up').",
  "★ Approximate: `% reg = ε_r cos φ ± ε_x sin φ` (+ lagging, − leading). 2 % R, 4 % X at 0.8 lagging ⇒ 1.6 + 2.4 = 4 %.",
  "★ **Negative regulation** possible only at **leading** pf (terminal voltage rises on load: Ferranti-like). **Zero regulation** at leading pf with `tan φ = ε_r/ε_x`, i.e. `cos φ = X/Z`.",
  "★ **Maximum regulation** when the load pf angle equals the impedance angle (φ = θ_z = tan⁻¹ X/R), value = ε_z. At unity pf regulation ≈ **% resistance**.",
  "★ Short-circuit current with rated voltage = rated current ÷ Z(pu): 5 % impedance ⇒ **20 ×** rated current.",
  "Good regulation (small value) is wanted for distribution transformers; power transformers have higher impedance to limit fault current."
]],
["Rajasthan GK", "Transport", [
  "★ First railway: **Agra Fort–Bandikui (Dausa), April 1874**. **North Western Railway zone HQ: Jaipur** (2002); divisions Jaipur, Ajmer, Jodhpur, Bikaner. **Kota division** is in the **West Central Railway** (HQ Jabalpur).",
  "★ **Jaipur Metro**: commercial operation **June 2015** (Mansarovar–Chandpole).",
  "★ **Palace on Wheels**: started **26 January 1982** (RTDC with Indian Railways). Royal Rajasthan on Wheels: 2009.",
  "★ **NH-48** (Delhi–Mumbai, Golden Quadrilateral) passes **Jaipur, Ajmer, Udaipur**. **Delhi–Mumbai Expressway**: first stretch **Sohna–Dausa** opened **12 February 2023**; longest share of the expressway is in Rajasthan.",
  "Amritsar–Jamnagar Economic Corridor runs through Hanumangarh, Bikaner, Jodhpur, Barmer, Jalore. Ghat ki Guni tunnel: Jaipur–Agra road (asked 2013).",
  "RSRTC (roadways): 1 October 1964. Airports: Jaipur (Sanganer, international), Udaipur (**Maharana Pratap, Dabok**), Jodhpur, Jaisalmer, Bikaner (Nal), **Kishangarh (Ajmer region, 2017)**, Uttarlai (Barmer). New greenfield airport planned at Kota."
]],
["Rajasthan GK", "Tourism", [
  "★ Tourism declared an **industry in 1989**. RTDC (Rajasthan Tourism Development Corporation): 1979. Rajasthan Tourism Policy 2020; Tourism Trade (Facilitation and Regulation) Act 2010.",
  "★ **Desert Triangle: Jodhpur–Jaisalmer–Bikaner**. **Golden Triangle: Delhi–Agra–Jaipur**.",
  ["UNESCO World Heritage Site", "Year", "Type"],
  ["Keoladeo National Park, Bharatpur", "1985", "Natural"],
  ["Jantar Mantar, Jaipur", "2010", "Cultural"],
  ["Hill Forts: Chittorgarh, Kumbhalgarh, Ranthambore, Gagron, Amer, Jaisalmer", "2013", "Cultural (serial)"],
  ["Jaipur walled city", "2019", "Cultural"],
  "! **Mehrangarh, Junagarh, Taragarh, Nahargarh are NOT** in the Hill Forts listing.",
  "★ Festivals by RTDC: **Desert Festival – Jaisalmer** (Magh Purnima), **International Camel Festival – Bikaner** (January), Marwar Festival – Jodhpur (Sharad Purnima), Mewar Festival – Udaipur (Gangaur), Summer Festival – Mount Abu (Buddha Purnima), Winter Festival – Mount Abu (December), Kite Festival – Jaipur (Makar Sankranti), Elephant Festival – Jaipur (Holi), Kajli Teej – Bundi, Brij Festival – Bharatpur, Matsya Festival – Alwar.",
  "★ **Shekhawati**: 'open-air art gallery' because of painted **havelis with frescoes** (Mandawa, Nawalgarh, Fatehpur, Ramgarh).",
  "Heritage hotels concept started in Rajasthan; paying-guest scheme for tourists. Kumbhalgarh wall: second-longest wall in the world after the Great Wall of China."
]]
]
});
