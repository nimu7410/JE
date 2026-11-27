N(8, {
t: "Measurements I: Errors & Indicating Instruments",
b: "Rajasthan: Irrigation & Water Projects",
mock: 8,
asked: [
  "Measurements is the most-asked Part A topic: 12 questions in 2011, 12 in 2013, 3 recalled in 2018",
  "SSC JE every year: PMMC vs MI, shunt/multiplier numericals, voltmeter sensitivity Ω/V, megger, % limiting error at part scale, transfer instrument, damping methods",
  "Raj GK: Indira Gandhi Canal (origin, founder, renaming), Bhakra share, Narmada sprinkler rule"
],
likely: [
  "Shunt for range extension; multiplier for voltmeter",
  "Limiting error at a reading lower than full scale",
  "Which instrument reads RMS / average / works on AC only",
  "IGNP dates, lift canals, PKC-ERCP (Ram Jal Setu) and Yamuna water agreement"
],
s: [
["Measurements", "Characteristics and errors", [
  "★ **Accuracy**: closeness to the true value. **Precision**: closeness of repeated readings to each other (reproducibility). **Resolution**: smallest detectable change. **Sensitivity**: output change per unit input. Dead zone: largest input change with no response.",
  "★ Static error = measured − true; **static correction = true − measured** (102 V read, 100 V true ⇒ correction −2 V).",
  "★ Guaranteed (limiting) error is quoted on **full scale**: at a reading x, % error = (FS error ÷ x) × 100. 0–150 V, ±1 % FS, reading 75 V ⇒ ±1.5 V ⇒ ±2 %. Read near full scale for best accuracy.",
  "★ Errors in combinations: product or quotient ⇒ add % errors; power n ⇒ n × % error. `P = I²R` with ±1 % in I and ±2 % in R ⇒ ±4 %. Sum/difference ⇒ add absolute errors (difference of close quantities gives a large % error).",
  "Types: gross (human blunders), **systematic** (instrumental, environmental, observational e.g. parallax), random (statistical; reduced by averaging). Probable error = 0.6745σ.",
  "Standards: international → primary (national labs, NPL New Delhi) → secondary → working.",
  "Absolute instruments (tangent galvanometer, Rayleigh current balance) need no calibration; secondary instruments are calibrated against them."
]],
["Measurements", "Torques in indicating instruments", [
  "Three torques: deflecting, controlling, damping. Plus friction (unwanted).",
  "★ Controlling torque: **spring control** (most common; `T_c ∝ θ`) or gravity control (`T_c ∝ sin θ`, must be vertical, non-uniform scale). Springs are phosphor bronze (non-magnetic, low α).",
  "★ Damping: **eddy-current damping** (PMMC: aluminium former), **air-friction damping** (moving iron, electrodynamometer — weak field would be disturbed by a damping magnet), fluid-friction (electrostatic instruments). Slightly underdamped is ideal.",
  "Indicating (ammeter, voltmeter), recording (chart recorders), integrating (energy meter, Ah meter)."
]],
["Measurements", "Comparison of instrument types", [
  ["Type", "Use", "Responds to", "Scale", "Damping"],
  ["PMMC", "DC only", "average", "uniform (T ∝ I)", "eddy current"],
  ["Moving iron", "AC and DC", "RMS (T ∝ I²)", "non-uniform, cramped at lower end", "air friction"],
  ["Electrodynamometer", "AC and DC (transfer)", "RMS / I₁I₂cos φ", "non-uniform (ammeter), uniform (wattmeter)", "air friction"],
  ["Electrostatic", "AC and DC, high voltage", "RMS (T ∝ V²)", "non-uniform", "fluid / air"],
  ["Induction", "AC only", "—", "—", "eddy current"],
  ["Thermocouple / hot-wire", "AC (RF) and DC", "RMS (heating)", "square law", "—"],
  ["Rectifier type", "AC", "average × 1.11", "nearly uniform", "eddy current"],
  "★ **PMMC**: `T_d = NBAI`; most accurate and sensitive, lowest power; reads **zero on AC** (only vibrates). Errors: ageing of magnet/spring, temperature (reduced by a **manganin swamping resistance** in series with the copper coil).",
  "★ **Moving iron** (attraction and repulsion types): `T_d = ½I² dL/dθ`; cheap, robust; errors from hysteresis, stray fields, frequency (corrected by a capacitor across the series resistance in voltmeters).",
  "★ **Electrodynamometer** is the **transfer instrument**: calibrated on DC, used on AC with the same accuracy. Used for wattmeters. Low sensitivity (air-cored weak field).",
  "★ **Electrostatic voltmeter**: `T = ½V² dC/dθ`; negligible power, ideal for **high voltage** (attracted-disc, Kelvin multicellular for lower ranges).",
  "★ **Thermocouple ammeter**: best for **radio-frequency** currents (true RMS, frequency-independent).",
  "★ **Induction** instruments work **only on AC** (energy meters).",
  "! A rectifier voltmeter calibrated for sine waves (form factor 1.11) reads wrongly on square, triangular or distorted waves because it responds to the average value."
]],
["Measurements", "Range extension: shunts and multipliers", [
  "★ Ammeter shunt `R_sh = R_m/(m − 1)`, m = I/I_m. (10 Ω, 10 mA FSD, 0–1 A ⇒ m = 100 ⇒ R_sh = 0.101 Ω.) Shunts are of manganin; four-terminal for low resistance.",
  "★ Voltmeter multiplier `R_se = R_m(m − 1) = V/I_m − R_m`. (1 mA, 100 Ω, 100 V ⇒ 99.9 kΩ.)",
  "★ Voltmeter sensitivity (Ω/V) = `1/I_fs` (50 μA ⇒ 20 kΩ/V). Input resistance = sensitivity × range.",
  "★ Loading effect: two 100 kΩ in series on 100 V; voltmeter 10 kΩ/V on 100 V range = 1 MΩ across one ⇒ 100 k ∥ 1 M = 90.9 kΩ ⇒ reading 47.6 V instead of 50 V.",
  "★ Ideal ammeter: zero resistance (series). Ideal voltmeter: infinite resistance (parallel).",
  "Ammeter-voltmeter method: voltmeter across the load (ammeter outside) for **low** resistances; ammeter in series with the load (voltmeter across both) for **high** resistances.",
  "On AC, instrument transformers (CT, PT) extend range (Day 9)."
]],
["Measurements", "Resistance and insulation testing", [
  "★ **Megger**: insulation resistance. Hand/motor-driven DC generator (500 V, 1 kV, 2.5 kV, 5 kV) + **crossed-coil ratiometer** (no controlling spring; pointer rests anywhere when idle). Guard terminal bypasses surface leakage.",
  "Polarisation index = IR(10 min)/IR(1 min) > 2 is good; DAR = IR(60 s)/IR(30 s).",
  "★ Series ohmmeter: **zero ohm at full-scale deflection** (right end), ∞ at left; needs zero adjustment. Shunt ohmmeter: zero at left, used for low resistances.",
  "★ Earth resistance: **earth tester** by the **fall-of-potential** method (potential spike at ≈ 62 % of the current-spike distance). Soil resistivity: **Wenner four-electrode** method, `ρ = 2πaR`.",
  "Classification: low (< 1 Ω: Kelvin double bridge, potentiometer), medium (1 Ω–100 kΩ: Wheatstone, ammeter-voltmeter), high (> 100 kΩ: megger, loss-of-charge method)."
]],
["Measurements", "Galvanometers, digital and clamp meters", [
  "★ **Ballistic galvanometer** measures **charge** (first throw ∝ Q); low damping, large moment of inertia. **Fluxmeter**: ballistic galvanometer with **negligible controlling torque and heavy electromagnetic damping**; measures flux.",
  "Vibration galvanometer: AC null detector tuned to supply frequency (bridges). D'Arsonval galvanometer: DC null detector.",
  "★ Digital meters: **3½ digit ⇒ max count 1999**; resolution on 2 V range = 1 mV. n-digit resolution = 1/10ⁿ. Dual-slope integrating ADC is common in DVMs (good noise rejection, slow); flash ADC is the fastest; successive approximation is in between.",
  "★ **Clamp-on meter (tong tester)**: measures AC current **without breaking the circuit** using the **CT principle** (Hall-effect clamps also read DC).",
  "★ DC potentiometer measures EMF with **no current drawn** at balance (most accurate DC voltage measurement). Standardised against a Weston cadmium standard cell (1.0186 V). AC potentiometers: polar (Drysdale–Tinsley) and coordinate (Gall–Tinsley)."
]],
["Rajasthan GK", "Indira Gandhi Canal (IGNP)", [
  "★ Water from **Harike barrage** at the **Sutlej–Beas confluence** (Punjab); storage at **Pong dam** on the **Beas**.",
  "★ Idea: engineer **Kanwar Sain** (1948). Foundation: **31 March 1958** by Union Home Minister **Govind Ballabh Pant**. First water: 11 Oct 1961 (Naurangdesar distributary). Renamed **Indira Gandhi Canal on 2 November 1984**. Called the 'lifeline of Rajasthan' (Marugaanga).",
  "★ Feeder ≈ 204 km (Harike to Masitanwali head, Hanumangarh; mostly in Punjab–Haryana). Main canal ≈ 445 km from Masitanwali to its tail at **Mohangarh (Jaisalmer)**; total ≈ 649 km.",
  "★ Lift canals (7): **Chaudhary Kumbharam Arya (Sahwa) — longest**, serving Hanumangarh, Churu, Jhunjhunu; Kanwar Sain (Lunkaransar, Bikaner, first); Pannalal Barupal (Gajner); Veer Tejaji (Bangarsar); Dr Karni Singh (Kolayat); Guru Jambheshwar (Phalodi); Jai Narayan Vyas (Pokaran).",
  "Districts served: Sri Ganganagar, Hanumangarh, Bikaner, Jaisalmer, Barmer, Jodhpur, Phalodi, Churu, Jhunjhunu, Nagaur. Not Udaipur or other southern districts.",
  "Problems: waterlogging, salinity, seepage, weed. Lining and drainage programmes address them."
]],
["Rajasthan GK", "Other projects and schemes", [
  "★ **Gang Canal**: first major canal, built **1927** by **Maharaja Ganga Singh** of Bikaner; water from the Sutlej at Hussainiwala (Ferozepur); irrigates Sri Ganganagar.",
  "★ **Bhakra–Nangal** (Sutlej, Himachal; Punjab, Haryana, Rajasthan): Rajasthan share **15.22 %**. Govind Sagar reservoir; Nehru called such dams 'temples of modern India'.",
  "★ **Chambal valley project**: Rajasthan and **MP** (50:50). Gandhi Sagar (MP, 115 MW), Rana Pratap Sagar (172 MW), Jawahar Sagar (99 MW), Kota barrage (irrigation only).",
  "★ **Mahi Bajaj Sagar**: Rajasthan and **Gujarat** (45:55); Banswara; 140 MW hydro.",
  "★ **Narmada canal** (from Sardar Sarovar, Gujarat): enters Rajasthan at Seelu (Sanchore, Jalore); serves Jalore and Barmer; **sprinkler/drip irrigation is compulsory** (first such project).",
  "Others: Jakham (Pratapgarh), Som-Kamla-Amba (Dungarpur), Bisalpur (Tonk), Jawai (Pali), Meja (Bhilwara), Panchana (Karauli), Parwan (Jhalawar), Gambhiri (Chittorgarh), Sidhmukh–Nohar (Hanumangarh, Ravi–Beas surplus water).",
  "★ Main source of irrigation: **wells and tube wells** (≈ 70 %). Largest canal-irrigated district: **Sri Ganganagar**; largest tank-irrigated: **Bhilwara**.",
  "★ **Mukhyamantri Jal Swavlamban Abhiyan**: launched **27 January 2016**; MJSA 2.0 relaunched in 2024. Rajiv Gandhi Jal Sanchay Yojana (2019).",
  "★ **PKC–ERCP** (Parbati–Kalisindh–Chambal with Eastern Rajasthan Canal Project): joint with **Madhya Pradesh**; MoU January 2024; PM laid the foundation at Jaipur on 17 December 2024; renamed **Ram Jal Setu Link Project**; serves ≈ 17 eastern districts (old map).",
  "Yamuna water: Rajasthan–Haryana MoU (February 2024) to bring Hathnikund water by pipeline to Churu, Sikar, Jhunjhunu.",
  "State Water Policy 2010; Rajasthan Farmers' Participation in Management of Irrigation Systems Act 2000 (water users' associations)."
]]
]
});
