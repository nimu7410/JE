N(9, {
t: "Measurements II: Power, Energy & Instrument Transformers",
b: "Rajasthan: Minerals, Mining, Oil & Gas",
mock: 9,
asked: [
  "2011/2013: wattmeter errors, energy meter creep and constant, CT secondary never open",
  "SSC JE: meter constant revolutions numerical, % error of energy meter, LPF wattmeter use, CT/PT standard secondaries, Blondel's theorem, Frahm frequency meter",
  "Raj GK 2013: Bhagyam oil field; repeatedly: Zawar, Rampura-Agucha, Khetri, Makrana"
],
likely: [
  "Electronic meter imp/kWh to load kW",
  "Wattmeter reading through CT and PT",
  "Smart meter / net meter / trivector / MDI concepts (discom practice)",
  "Rajasthan monopoly minerals (wollastonite, lead-zinc, gypsum), HPCL refinery at Pachpadra"
],
s: [
["Measurements", "Wattmeters", [
  "★ Electrodynamometer wattmeter: **current coil fixed, in series** with the load; **pressure coil moving, across the supply** with a high non-inductive series resistance. Reads `VI cos φ` (230 V, 10 A, 0.8 ⇒ 1840 W). Same deflection on AC and DC.",
  "★ Errors: pressure-coil inductance (reads **high on lagging** pf; correction factor `cos φ/[cos β·cos(φ − β)]`, β = tan⁻¹(ωL/R)); power loss in whichever coil is on the load side; stray fields; eddy currents.",
  "★ **Compensating coil** (in series with the pressure coil, wound with the current coil) cancels the error due to the **pressure coil's own power consumption**.",
  "★ **Low power factor (LPF) wattmeter**: used in the **open-circuit test of a transformer** (pf ≈ 0.1–0.3); has compensation, low-resistance pressure coil, weak control springs.",
  "★ **Blondel's theorem**: an n-wire system needs **n − 1** wattmeters (3-phase 3-wire: 2; 3-phase 4-wire: 3). The two-wattmeter method is correct for any 3-wire load, balanced or unbalanced.",
  "Induction wattmeters: AC only. Wattmeter rating is stated in current, voltage and power; current coil can overheat even with low reading at low pf."
]],
["Measurements", "Energy meters", [
  "★ Induction (Ferraris) energy meter: shunt magnet (pressure coil, highly inductive), series magnet (current coil), **aluminium disc**, **permanent braking magnet** (eddy-current braking torque ∝ speed), register (counter).",
  "★ **Lag adjustment**: makes the shunt-magnet flux lag the supply voltage by exactly **90°** (copper shading band/lag coil). **Light-load (friction) adjustment**: shading vane. **Creep adjustment**: two diametrically opposite holes in the disc or an iron hook on the spindle.",
  "★ **Creeping** = slow continuous rotation with **no load current** (pressure coil energised); caused by over-compensation for friction or overvoltage.",
  "★ Meter constant K (rev/kWh): revolutions = K × kWh. 1200 rev/kWh, 1.5 kW for 30 min ⇒ 900 rev.",
  "★ Error % = (registered − true)/true × 100. 600 rev/kWh, 610 rev for 1 kWh ⇒ +1.67 % (meter runs fast).",
  "★ Electronic meter (imp/kWh): `P (kW) = pulses × 3600/(K × t s)`. 3200 imp/kWh, 64 pulses in 60 s ⇒ 1.2 kW.",
  "★ Accuracy class 1.0 ⇒ error within ±1 % at reference conditions. Domestic meters class 1.0/2.0; HT/CT-operated class 0.5S or 0.2S.",
  "★ **Trivector meter**: kWh, kVArh and kVAh (and MD). **Maximum demand indicator**: highest **average** demand over a demand interval (15 or 30 min). Used for HT/industrial billing on kVA demand.",
  "★ **Smart meter (AMI)**: two-way communication with the utility, remote reading and connect/disconnect, prepaid operation, ToD tariffs, tamper alerts. **Net meter**: records **import and export** (rooftop solar); consumer billed for the net.",
  "Three-phase meters: 2-element for 3-wire, 3-element for 4-wire. Tamper cases: missing neutral, magnet near meter, reverse connection (modern meters register forward always).",
  "Testing: phantom (fictitious) loading uses separate low-voltage current circuit and pressure circuit so that test energy is small; rotating substandard (RSS) method."
]],
["Measurements", "Instrument transformers", [
  "★ Uses: extend range of meters and relays on AC, **isolate** them from high voltage, standardise instruments (5 A/1 A, 110 V).",
  "★ **CT**: primary few turns in series with the line; secondary standard **1 A or 5 A**. **Never open the secondary** while primary carries current: all primary AT become magnetising ⇒ flux saturates, **very high voltage** across secondary, overheating, insulation damage, residual magnetism. Short it before removing an instrument.",
  "★ 100/5 A CT, ammeter 4 A ⇒ primary 80 A. Wattmeter through 100/5 CT and 11000/110 PT reading 500 W ⇒ 500 × 20 × 100 = **1 MW**.",
  "★ **PT/VT**: standard secondary **110 V** (line), 110/√3 V phase. Must never be short-circuited (fuse on primary). Works like a small step-down transformer at nearly no load. EHV: **capacitive voltage transformer (CVT)**, also used for PLCC coupling.",
  "★ **Ratio error and phase-angle error** are caused by the **exciting (magnetising + core-loss) current**. Low-loss, high-μ core and low burden reduce them. Burden expressed in **VA** at rated secondary current/voltage.",
  "Ratio correction factor = actual ratio ÷ nominal ratio. Turns compensation (one less secondary turn) corrects ratio error in CTs.",
  "Metering CT classes 0.1, 0.2, 0.5, 1 (should saturate on faults: instrument security factor). Protection CT 5P10, 10P20 (accuracy limit factor: must **not** saturate up to 10–20 × rated current)."
]],
["Measurements", "Power-factor, frequency and synchronising instruments", [
  "★ Dynamometer power-factor meter: crossed moving coils, **no controlling torque** — pointer stays where it was when de-energised (like a megger).",
  "★ **Frahm (vibrating-reed) frequency meter**: steel reeds tuned to slightly different frequencies; works on **mechanical resonance**. Other types: Weston, ratiometer, electrical resonance, digital counters.",
  "★ **Synchroscope**: shows **phase difference and frequency (speed) difference** between incoming alternator and busbars. Pointer rotating 'fast' ⇒ incoming machine too fast. Close the breaker when the pointer moves slowly and reaches 12 o'clock.",
  "★ Rotating-type **phase sequence indicator** works on a **rotating magnetic field** (like an induction motor). Static type uses two lamps and a capacitor (brighter lamp shows sequence).",
  "Varmeter: wattmeter with its pressure-coil voltage shifted 90°. Tong tester: CT principle. Power analyser: digital, shows harmonics."
]],
["Rajasthan GK", "Metallic minerals", [
  "★ Rajasthan is the **'museum of minerals'**: about 80 minerals found, ≈ 57 mined. Near-monopoly in **lead-zinc, wollastonite, jasper, calcite, gypsum**; leader in **silver** (by-product of zinc-lead smelting), rock phosphate, marble, sandstone, soapstone.",
  "★ Lead-zinc: **Zawar (Udaipur)** — mined for ≈ 2,500 years (Mochia Magra, Balaria, Baroi); **Rampura-Agucha (Bhilwara)** — among the world's largest zinc mines; Rajpura-Dariba and Sindesar Khurd (Rajsamand); Kayad (Ajmer). Hindustan Zinc smelters: Chanderiya (Chittorgarh), Debari (Udaipur), Dariba.",
  "★ Copper: **Khetri–Singhana (Jhunjhunu)**, Khetri Copper Complex of Hindustan Copper (1967); Kho-Dariba (Alwar), Delwara-Kirovali (Udaipur).",
  "★ **Tungsten: Degana (Nagaur, Rewat hill)**; also Balda (Sirohi). Manganese: Banswara (Lilwani, Talwara). Iron ore: Morija-Banol (Jaipur), Nimla-Raisela (Dausa), Dabla (Jhunjhunu), Nathra ki Pal (Udaipur)."
]],
["Rajasthan GK", "Non-metallic minerals and stones", [
  "★ **Wollastonite**: Rajasthan is practically India's **only** producer — **Sirohi (Belka Pahar)** and **Dungarpur**, also Udaipur, Ajmer.",
  "★ **Rock phosphate: Jhamarkotra (Udaipur)** of RSMML; also Birmania (Jaisalmer).",
  "★ **Gypsum**: Rajasthan produces most of India's gypsum — Bikaner (Jamsar), Nagaur, Barmer, Jaisalmer, Hanumangarh.",
  "★ **Mica: Bhilwara** ('mica city'). Soapstone/talc: Bhilwara, Udaipur, Dausa. **Fluorspar: Mando ki Pal (Dungarpur)**. Asbestos: Rishabhdev (Udaipur), Dungarpur. Garnet: Rajmahal (Tonk), Sarwar (Ajmer). Emerald: Kaliguman (Rajsamand). Feldspar and quartz: Ajmer, Beawar. Bentonite and fuller's earth (multani mitti): Barmer, Bikaner. Limestone: Chittorgarh, Nimbahera (cement), Sanu (Jaisalmer, steel-grade).",
  "★ **Makrana marble** (Didwana-Kuchaman): white marble of the **Taj Mahal** and Victoria Memorial. **Green marble: Rishabhdev (Kesariyaji, Udaipur) and Dungarpur**. Black: Bhainslana. Pink: Babarmal (Udaipur). Yellow stone: Jaisalmer. **Kishangarh (Ajmer)**: largest marble market in Asia.",
  "★ **Kota stone: Ramganj Mandi (Kota)** and Jhalawar (flooring). Sandstone: Jodhpur (chittar), **Bansi Paharpur (Bharatpur)** pink sandstone used in the Ayodhya Ram temple, Dholpur red stone, Karauli. **Granite: Jalore** ('granite city'), Barmer, Sirohi."
]],
["Rajasthan GK", "Fuel minerals: lignite, oil, gas", [
  "★ **Lignite**: Palana, Barsingsar, Gurha (Bikaner); **Giral**, Kapurdi, Jalipa (Barmer); Kasnau-Matasukh (Nagaur). Lignite power: Giral (RVUN), Barsingsar (NLC), Jalipa-Kapurdi (JSW, 1,080 MW), Gurha.",
  "★ Petroleum: **Barmer–Sanchore basin** — **Mangala (discovered 2004, Cairn, now Vedanta)**, **Bhagyam**, Aishwarya, Saraswati, Raageshwari. Production began 29 August 2009; Mangala is among India's largest onshore fields.",
  "★ **Natural gas: Jaisalmer basin** — Tanot, Manihari Tibba, Dandewala (ONGC, Oil India). Ramgarh gas power station (Jaisalmer, RVUN). Bikaner–Nagaur basin: heavy oil (Baghewala).",
  "★ **HPCL Rajasthan Refinery Ltd (HRRL)**: **Pachpadra (Balotra)**; JV of HPCL (74 %) and Rajasthan government (26 %); 9 MMTPA refinery-cum-petrochemical complex; work started January 2018.",
  "RSMML (Rajasthan State Mines and Minerals Ltd): Udaipur. Directorate of Mines and Geology: Udaipur. Rajasthan Mineral Policy 2024 and M-Sand Policy 2024. Potash deposits found in the Nagaur–Ganganagar basin."
]]
]
});
