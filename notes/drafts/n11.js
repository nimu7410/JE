N(11, {
t: "Measurements III: Bridges, Potentiometer, CRO & Transducers",
b: "Rajasthan: Power Sector (RVUN, RVPN, Discoms, Plants, Renewables)",
mock: 11,
asked: [
  "2025: **Wheatstone bridge**; 2018: **Q-meter**",
  "2011: 6 instrumentation questions (transducers, thermocouple, strain gauge); 2013: Schering and Wien bridges, CRO Lissajous",
  "SSC JE: Maxwell/Hay/Schering/Wien uses, Kelvin double bridge for low R, Lissajous frequency ratio, LVDT, strain gauge numerical, active vs passive transducers",
  "Raj GK: RSEB unbundling (19 July 2000), plants and their districts, Bhadla, solar rank"
],
likely: [
  "Bridge → what it measures (match the pair)",
  "Lissajous frequency or phase from intercepts",
  "Gauge factor numerical",
  "AVVNL headquarters and districts; Suratgarh largest thermal; RAPP with Canada; Mahi Banswara nuclear project"
],
s: [
["Measurements", "DC bridges and resistance ranges", [
  "★ **Wheatstone bridge**: medium resistance (≈ 1 Ω to 100 kΩ); balance `P/Q = R/S`; most sensitive when all four arms are nearly equal.",
  "★ **Kelvin double bridge**: **low resistance** (< 1 Ω); eliminates lead and contact resistance using a second set of ratio arms. Four-terminal resistors.",
  "★ High resistance (cable insulation, > 100 kΩ): **loss-of-charge method**, megger, direct deflection (galvanometer) method with guard ring.",
  "Carey Foster bridge: comparison of two nearly equal resistances. Metre (slide-wire) bridge: Wheatstone with a uniform wire."
]],
["Measurements", "AC bridges", [
  "General balance: `Z₁Z₄ = Z₂Z₃` ⇒ magnitudes multiply and **angles add**: `|Z₁||Z₄| = |Z₂||Z₃|` and `θ₁ + θ₄ = θ₂ + θ₃`.",
  ["Bridge", "Measures", "Note"],
  ["Maxwell inductance", "L by comparison with a standard L", "—"],
  ["Maxwell L–C (Maxwell–Wien)", "L of **medium-Q coils (1 < Q < 10)**", "`L_x = R₂R₃C₄`, `R_x = R₂R₃/R₄`; balance independent of frequency"],
  ["Hay's", "L of **high-Q coils (Q > 10)**", "series R–C arm; `L_x ≈ R₂R₃C₄` for high Q"],
  ["Anderson", "L over a wide range, low-Q coils too", "**modification of Maxwell L–C**; fixed C"],
  ["Owen", "L over a wide range, incremental inductance", "two capacitors"],
  ["Schering", "**capacitance and tan δ** of insulation (high voltage)", "`C_x = C₂R₄/R₃`, `D = ωC₄R₄`"],
  ["Wien", "**frequency**; audio oscillator feedback network", "`f = 1/(2π√(R₁R₂C₁C₂))`, equal R and C ⇒ `1/(2πRC)`"],
  ["De Sauty", "**comparison of two capacitances** (loss-free)", "simplest capacitance bridge"],
  ["Heaviside–Campbell, Campbell", "**mutual inductance**", "—"],
  "★ Maxwell L–C example: R₂ = 1000, R₃ = 500, C₄ = 0.5 μF ⇒ `L = 1000 × 500 × 0.5 × 10⁻⁶ = 0.25 H`.",
  "★ Wien: R = 10 kΩ, C = 0.01 μF ⇒ f = 1/(2π × 10⁴ × 10⁻⁸) ≈ 1.59 kHz.",
  "Detectors: headphones (audio frequency), **vibration galvanometer** (power frequency), tuned amplifier/electronic null detector.",
  "Wagner earth device removes the effect of stray capacitance to earth in AC bridges."
]],
["Measurements", "Potentiometer and Q-meter", [
  "★ DC potentiometer: **null method**, draws **no current from the unknown source at balance** ⇒ measures true EMF. Standardised with a **Weston cadmium cell (≈ 1.0183–1.0186 V)**.",
  "★ `E₁/E₂ = l₁/l₂`: standard 1.0183 V at 509.15 cm, unknown at 600 cm ⇒ 1.2 V.",
  "Uses: calibrate voltmeters (directly), ammeters (with a standard resistor), measure resistance and power. Crompton potentiometer is the laboratory type.",
  "★ **Q-meter** works on **series resonance**: `Q = V_C/V_in` read directly. Self (distributed) capacitance of a coil: `C_d = (C₁ − 4C₂)/3` when resonance is found at f and 2f.",
  "Q-meter also measures L, effective R, self-capacitance and dielectric properties."
]],
["Measurements", "Cathode-ray oscilloscope", [
  "★ CRT: electron gun (cathode, control grid for **intensity**, focusing and accelerating anodes) → deflection plates → phosphor screen. Aquadag coating collects secondary emission electrons.",
  "★ Signal under test on the **vertical (Y) plates**; **sawtooth time-base on the horizontal (X) plates**. Triggering synchronises the sweep with the signal.",
  "Electrostatic deflection `D = Ll_dV_d/(2dV_a)`; deflection sensitivity falls as accelerating voltage V_a rises. Magnetic deflection is used in TV/large CRTs.",
  "★ Lissajous: `f_y/f_x = (number of horizontal tangency points)/(number of vertical tangency points)`. Touches horizontal at 3, vertical at 1, f_x = 100 Hz ⇒ f_y = 300 Hz.",
  "★ Phase from an ellipse (equal frequencies): `sin φ = Y-intercept/Y-maximum` (3/6 ⇒ φ = 30°). Straight line: 0° or 180°; circle (equal amplitudes): 90°.",
  "★ **Dual-trace CRO**: one electron beam switched between channels (**chopped** mode for low frequency, **alternate** for high). Dual-beam CRO: two separate beams/guns.",
  "Digital storage oscilloscope (DSO) stores waveforms; sampling oscilloscope for very high frequencies. Rise time ≈ 0.35/bandwidth. 10:1 probe raises input impedance (compensated with a trimmer).",
  "★ Spectrum analyser: amplitude vs **frequency** (frequency domain). CRO: amplitude vs time. Wave analyser: one harmonic at a time. Distortion analyser: total harmonic distortion. Logic analyser: many digital channels."
]],
["Measurements", "Transducers", [
  "★ **Active (self-generating)**: thermocouple, piezoelectric crystal, photovoltaic (solar) cell, tachogenerator, moving-coil (velocity) pickup. **Passive** (need external supply): strain gauge, RTD, thermistor, LVDT, potentiometer, capacitive, LDR, Hall sensor.",
  "★ Strain gauge: gauge factor `GF = (ΔR/R)/ε = 1 + 2ν + (Δρ/ρ)/ε`; metal foil GF ≈ 2, semiconductor ≈ 100–150 (more sensitive, more temperature-dependent). `ΔR = GF·ε·R`: 120 Ω, GF 2, ε = 500 × 10⁻⁶ ⇒ 0.12 Ω. A dummy gauge in the bridge compensates temperature.",
  "★ **LVDT**: **linear displacement**; one primary, two secondaries in **series opposition**; output zero at null, phase shows direction; linear, frictionless, infinite resolution. RVDT measures angle.",
  "★ **RTD PT100**: platinum, **100 Ω at 0 °C**, α ≈ 0.00385/°C; linear, accurate, −200 to 850 °C. **Thermistor**: semiconductor (metal oxides) with large **negative** temperature coefficient; very sensitive, non-linear.",
  "★ Thermocouple: **Seebeck effect**; needs cold-junction compensation. Types J, K (common, up to ≈ 1250 °C), R/S (Pt–Rh, high temperature). Peltier and Thomson effects are related. Radiation/optical pyrometers for very high temperatures without contact.",
  "★ **Piezoelectric**: only **dynamic** quantities (vibration, shock, acceleration); static charge leaks away. **Hall sensor**: magnetic field and **DC current without contact**. **LDR** (CdS): resistance **falls** as light increases.",
  "Capacitive transducers: displacement, level, humidity, pressure (`C = εA/d`). Optical **shaft encoder**: angular position/speed (incremental or absolute). Stroboscope: speed without contact.",
  "Flow: electromagnetic flowmeter (Faraday's law, conducting liquids), orifice/venturi (differential pressure), turbine, rotameter (variable area), ultrasonic. Pressure: bourdon tube, diaphragm, bellows; vacuum: McLeod, Pirani (thermal conductivity), ionisation gauges.",
  "★ Dual-slope integrating DVM: excellent **noise (mains hum) rejection**, slower. Successive approximation: fast, common in ADC chips. Flash: fastest."
]],
["Rajasthan GK", "Power sector structure", [
  "★ **RSEB** constituted **1 July 1957**. Unbundled on **19 July 2000** under the **Rajasthan Power Sector Reforms Act, 1999** into five companies.",
  ["Company", "Role", "Headquarters"],
  ["RVUN (Rajasthan Rajya Vidyut Utpadan Nigam)", "Generation", "Jaipur"],
  ["RVPN (Rajasthan Rajya Vidyut Prasaran Nigam)", "Transmission", "Jaipur"],
  ["JVVNL", "Distribution, Jaipur zone", "Jaipur"],
  ["AVVNL", "Distribution, Ajmer zone", "Ajmer"],
  ["JdVVNL", "Distribution, Jodhpur zone", "Jodhpur"],
  "★ **AVVNL** circles (pre-2023 map, 11 districts): **Ajmer, Bhilwara, Nagaur, Jhunjhunu, Sikar, Udaipur, Rajsamand, Chittorgarh, Pratapgarh, Banswara, Dungarpur** (+ new Beawar, Didwana-Kuchaman, Salumbar).",
  "JVVNL (12): Jaipur, Dausa, Alwar, Bharatpur, Dholpur, Karauli, Sawai Madhopur, Tonk, Bundi, Kota, Baran, Jhalawar. **JdVVNL** (10): Jodhpur, Bikaner, Churu, Sri Ganganagar, Hanumangarh, Barmer, **Jaisalmer**, Jalore, Pali, Sirohi.",
  "★ **RERC** (regulator) constituted **January 2000**; tariff orders, licences. Electricity Act 2003 now governs the sector.",
  "Rajasthan Urja Vikas (and IT Services) Nigam (RUVNL/RUVITL): bulk power purchase and trading for the discoms. **RREC (Rajasthan Renewable Energy Corporation, 2002)**: state nodal agency for renewables (REDA + RSPCL merged)."
]],
["Rajasthan GK", "Generating stations", [
  ["Station", "District", "Type / note"],
  ["Suratgarh STPS", "Sri Ganganagar", "**Largest thermal** of RVUN (incl. 2 × 660 MW supercritical); 'power hub of Rajasthan'"],
  ["Kota STPS", "Kota", "Coal, on the **Chambal**; first big RVUN thermal (1983)"],
  ["Chhabra TPS", "Baran", "Coal, incl. 2 × 660 MW supercritical"],
  ["Kalisindh TPS", "Jhalawar", "Coal, 2 × 600 MW"],
  ["Giral", "Barmer", "Lignite (RVUN)"],
  ["Barsingsar", "Bikaner", "Lignite (NLC India)"],
  ["Jalipa–Kapurdi", "Barmer", "Lignite, 1,080 MW (JSW, private)"],
  ["Kawai", "Baran", "Coal, 1,320 MW (Adani, private)"],
  ["Ramgarh", "Jaisalmer", "Gas (RVUN)"],
  ["Dholpur CCPP", "Dholpur", "Gas, 330 MW (RVUN)"],
  ["Anta", "Baran", "Gas (NTPC)"],
  ["RAPS Rawatbhata", "Chittorgarh", "Nuclear PHWR, set up with **Canada**; India's 2nd nuclear station (1973); units 7–8 are 700 MW"],
  ["Rana Pratap Sagar / Jawahar Sagar / Mahi", "Chittorgarh / Kota / Banswara", "Hydro, 172 / 99 / 140 MW"],
  "★ **Mahi Banswara Rajasthan Atomic Power Project** (4 × 700 MW, NPCIL–NTPC JV): foundation by the PM in **September 2025** at Banswara.",
  "★ **Bhadla Solar Park** (Phalodi, earlier Jodhpur): ≈ **2,245 MW**, among the world's largest. Other solar parks: Fatehgarh and Nokh (Jaisalmer), Pugal (Bikaner).",
  "★ Rajasthan ranks **first in India in installed solar capacity** and in solar potential; wind mostly in Jaisalmer, Barmer, Jodhpur (first wind farm at Amar Sagar, Jaisalmer, 1999).",
  "765 kV substations: Phagi (Jaipur), Anta (Baran). Green Energy Corridor carries renewable power from western Rajasthan.",
  "Policies: Rajasthan Integrated Clean Energy Policy 2024; Green Hydrogen Policy 2023; PM-KUSUM (farm solar) and PM Surya Ghar (rooftop solar) are implemented through the discoms."
]]
]
});
