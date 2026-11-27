N(14, {
t: "Transformer III: Three-phase, Parallel, Auto & Special Transformers",
b: "Rajasthan: Population (Census 2011) & Tribes",
mock: 14,
asked: [
  "2025: **auto-transformer**; 2018: auto-transformer recalled",
  "SSC JE: copper saving in autotransformer, open-delta capacity 57.7 %, parallel-operation conditions, load sharing by % impedance, vector groups (Dyn11), Scott-T, ONAN, tertiary winding",
  "Raj GK: population 6.85 crore, sex ratio 928, literacy 66.1 %, Sahariya PVTG, Banswara highest ST share"
],
likely: [
  "Autotransformer: copper saved and power conducted",
  "Load sharing of two transformers with unequal % impedance",
  "Line currents of an 11 kV/433 V distribution transformer",
  "District extremes of Census 2011; Census 2027 timeline"
],
s: [
["Transformers", "Parallel operation", [
  "★ Essential: same **polarity**; for 3-phase also same **phase sequence** and same **phase displacement (vector group)**. Desirable: equal voltage ratio, equal **% impedance**, equal X/R ratio. **Equal kVA rating is NOT required.**",
  "★ Unequal voltage ratios ⇒ **circulating current even at no load**. Wrong polarity ⇒ dead short circuit.",
  "★ Load sharing: `S₁ = S·Z₂/(Z₁ + Z₂)` (ohmic or % impedances on a common base). Two 500 kVA at 4 % and 5 % sharing 900 kVA ⇒ 500 and 400 kVA (the lower-impedance unit takes more and may be overloaded).",
  "With % impedances on their own ratings, the loads divide in proportion to `kVA_rated/%Z`."
]],
["Transformers", "Three-phase connections and vector groups", [
  ["Group", "Phase shift (LV w.r.t. HV)", "Examples"],
  ["1", "0°", "Yy0, Dd0, Dz0"],
  ["2", "180°", "Yy6, Dd6, Dz6"],
  ["3", "−30° (LV lags)", "Yd1, Dy1, Yz1"],
  ["4", "+30° (LV leads)", "Yd11, Dy11, Yz11"],
  "★ Clock notation: HV at 12 o'clock, each hour = 30° lag of LV. **Dyn11 ⇒ LV leads HV by 30°**; Yd1 ⇒ LV lags by 30°. Yd1 and Yd11 cannot be paralleled directly (60° apart) — only within the same group (or 3 and 4 with phase relabelling).",
  "★ **Delta–star (Dyn11) for 11 kV/433 V distribution**: star LV gives a **neutral for 3-phase 4-wire** supply (and earthing); delta HV gives a path for third-harmonic currents and handles unbalanced loads.",
  "★ Generator step-up transformers: **delta–star** (LV delta, HV star — neutral earthed, less insulation). Star–delta at the **receiving (step-down) end** of transmission lines.",
  "Star–star: cheapest for HV (phase voltage is V_L/√3), neutral on both sides, but third-harmonic and unbalance problems ⇒ needs a **tertiary delta**.",
  "★ **Tertiary (delta) winding**: path for third-harmonic currents, stabilises the neutral under unbalanced loads, can supply auxiliaries or connect capacitors/reactors; rated ≈ ⅓ of main rating.",
  "★ **Open delta (V–V)**: if one of three Δ-connected units is removed, the bank supplies **57.7 % (1/√3)** of the original 3-unit rating. Three 100 kVA in Δ–Δ ⇒ 173.2 kVA in V–V. Utilisation of the two units = 86.6 %.",
  "★ **Scott-T**: **three-phase to two-phase** (main and teaser transformers; teaser tap at 86.6 %). Used for two-phase furnaces and traction. Le Blanc connection does the same.",
  "★ 11 kV/433 V Δ–Y: phase turns ratio = 11000/(433/√3) ≈ **44**. 100 kVA: HV line current = 100000/(√3 × 11000) ≈ **5.25 A**; LV ≈ 133 A. Standard LV no-load voltage **433 V** (250 V phase).",
  "★ 3-phase unit vs bank of three 1-phase units: unit is **cheaper, lighter, smaller, more efficient**; bank needs only one spare unit (cheaper spare) and is easier to transport."
]],
["Transformers", "Autotransformer", [
  "★ One winding, part common to primary and secondary; `K = V_LV/V_HV` (< 1).",
  "★ Copper used = **(1 − K)** of a two-winding transformer ⇒ **copper saved = K** × copper of two-winding transformer. K = 0.5 ⇒ 50 % saved. Most economical when K is close to 1.",
  "★ Power transferred **conductively = K × S**; inductively (transformed) = (1 − K) × S. 10 kVA, 400/300 V (K = 0.75) ⇒ 7.5 kVA conductively, 2.5 kVA by induction.",
  "★ Main disadvantage: **no electrical isolation**; an open common winding puts full primary voltage on the load; lower impedance ⇒ larger fault currents.",
  "Advantages: less copper, smaller, lower losses ⇒ higher efficiency, better regulation, lower magnetising current.",
  "★ Uses: **starting induction/synchronous motors** (auto-transformer starter), **variac/dimmerstat**, feeder voltage boosters, **interconnecting EHV systems** (400/220 kV ICTs), railway traction, lab supplies."
]],
["Transformers", "Tap changers and cooling", [
  "★ Taps on the **HV winding**: it carries lower current (easier switching) and has more turns (finer steps).",
  "★ Distribution transformers: **off-circuit (off-load) tap changer**, typically ±5 % in 2.5 % steps (some +2.5 % to −7.5 %). Power transformers: **on-load tap changer (OLTC)** with transition resistors (high-speed resistor type) or reactors, controlled by an AVR relay.",
  ["Code", "Meaning", "Use"],
  ["ONAN", "Oil Natural, Air Natural", "distribution and small power transformers"],
  ["ONAF", "Oil Natural, Air Forced (fans)", "medium power"],
  ["OFAF / ODAF", "Oil Forced (Directed), Air Forced", "large power"],
  ["OFWF", "Oil Forced, Water Forced", "very large, hydro stations"],
  ["AN / AF", "dry type (air)", "indoor, fire-prone areas (cast resin)"],
  "Letters: first two = internal coolant and how it circulates; last two = external coolant and how it circulates."
]],
["Transformers", "Special transformers", [
  "★ **Welding transformer**: high leakage reactance ⇒ **drooping characteristic**, low voltage, high current.",
  "★ **Pulse transformer**: isolation and triggering of **thyristor gates**; fast rise, low leakage.",
  "★ **Zig-zag (grounding) transformer**: creates an **artificial neutral** for earthing an ungrounded (delta) system; offers low zero-sequence impedance.",
  "★ **Phase-shifting transformer**: controls **active power flow** between interconnected networks.",
  "★ **CSP (completely self-protected)** distribution transformer: built-in HV fuse links, LV circuit breaker and lightning arresters.",
  "Others: furnace (very high current), rectifier/converter (HVDC), constant-voltage (ferro-resonant), isolation (1:1), amorphous-core energy-efficient DTs.",
  "★ Inrush current is rich in the **second harmonic** (differential relays use 2nd-harmonic restraint); over-excitation produces 5th harmonic.",
  "Standard 3-phase DT ratings (IS 1180): 25, 63, 100, 160, 200, 250, 315, 400, 500, 630 kVA. Rajasthan discoms also use small single-phase DTs for rural feeders."
]],
["Rajasthan GK", "Census 2011 at a glance", [
  "★ Population **6.85 crore** (6,85,48,437) = **5.66 %** of India; **8th** by population. Decadal growth (2001–11) **21.3 %**.",
  "★ Density **200 per km²** (India 382). Sex ratio **928** (India 943). Child sex ratio (0–6) **888**. Literacy **66.1 %** (male 79.2 %, female 52.1 %).",
  "Urban population ≈ 24.9 %. SC ≈ 17.8 %, ST ≈ 13.5 % of the state population.",
  ["Indicator", "Highest", "Lowest"],
  ["Population", "Jaipur", "Jaisalmer"],
  ["Density", "Jaipur (≈ 595)", "Jaisalmer (17)"],
  ["Sex ratio", "Dungarpur (994)", "Dholpur (846)"],
  ["Child sex ratio", "Banswara", "Jhunjhunu"],
  ["Literacy", "Kota (76.6 %)", "Jalore (54.9 %)"],
  ["Decadal growth", "Barmer (32.5 %)", "Sri Ganganagar"],
  ["Urban share", "Kota", "Dungarpur"],
  ["SC share", "Sri Ganganagar", "Dungarpur"],
  ["ST share", "Banswara (≈ 76 %)", "Bikaner/Nagaur (negligible)"],
  "Next census (Census 2027): house-listing phase in 2026, population enumeration with reference date 1 March 2027 (snow-bound areas October 2026); first digital census and includes caste enumeration."
]],
["Rajasthan GK", "Tribes", [
  "★ Largest tribe: **Meena** (Jaipur, Dausa, Sawai Madhopur, Karauli, Udaipur); second: **Bhil** (Banswara, Dungarpur, Udaipur, Pratapgarh).",
  "★ **Sahariya**: the only **PVTG** of Rajasthan; **Baran** (Shahabad, Kishanganj). Sitabari fair (Kelwara, Baran) is called the Kumbh of the Sahariyas.",
  "★ **Garasia**: **Sirohi** (Abu Road, Pindwara), Udaipur, Pali. **Kathodi**: Udaipur; traditionally made **katha from khair**. **Damor**: Dungarpur (Simalwara), Banswara.",
  "Bhil customs: village = pal, head = gameti/palvi; huts = ku/tapra; Gavri dance-drama; Govind Guru's Bhagat movement and Mangarh (Banswara) massacre 1913 (Day 23).",
  "Others: Kalbeliya (snake charmers; Kalbeliya dance on UNESCO list 2010), Gadia Lohar (nomadic blacksmiths), Banjara, Rebari/Raika (camel herders), Sansi, Kanjar, Mev (Mewat).",
  "★ Tribal Sub-Plan (TSP) area: Banswara, Dungarpur, Pratapgarh fully; parts of Udaipur, Sirohi, Rajsamand, Chittorgarh, Pali (Fifth Schedule area). PM attended 'Mangarh Dham ki Gaurav Gatha' at Mangarh (Banswara) on 1 November 2022."
]]
]
});
