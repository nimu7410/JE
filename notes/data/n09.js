N(9, {
 "t": "Measurements II: Power, Energy & Instrument Transformers",
 "b": "Rajasthan: Minerals, Mining, Oil & Gas",
 "mock": 9,
 "asked": [
  "2011/2013 (Rajasthan JEn): wattmeter errors, energy-meter creep and constant, CT secondary never open",
  "SSC JE: meter-constant revolutions, energy-meter % error, LPF wattmeter use, CT/PT standard secondaries, Blondel's theorem, Frahm frequency meter, synchroscope",
  "Rajasthan GK 2013: Bhagyam oil field; often: Zawar, Rampura-Agucha, Khetri, Makrana"
 ],
 "likely": [
  "Electronic meter imp/kWh → load in kW",
  "Wattmeter reading through a CT and a PT",
  "Smart meter / net meter / trivector / MDI (discom practice)",
  "Rajasthan-only minerals (wollastonite, lead-zinc, gypsum), Mangala oil, HPCL refinery at Pachpadra"
 ],
 "s": [
  [
   "Measurements",
   "Wattmeters",
   [
    {
     "fig": "<svg viewBox=\"0 0 700 200\" width=\"700\"><path class=\"s\" d=\"M30 50 L120 50 M200 50 L420 50 M30 160 L420 160\"/><text x=\"22\" y=\"54\" text-anchor=\"end\" class=\"b\">L</text><text x=\"22\" y=\"164\" text-anchor=\"end\" class=\"b\">N</text><rect class=\"fs\" x=\"120\" y=\"38\" width=\"80\" height=\"24\" rx=\"4\"/><text x=\"160\" y=\"55\" text-anchor=\"middle\">CC (fixed)</text><path class=\"sa\" d=\"M220 50 L220 80 M220 140 L220 160\"/><rect class=\"fp\" x=\"214.0\" y=\"80.0\" width=\"12\" height=\"24\" rx=\"2\"/><rect class=\"fs\" x=\"190\" y=\"108\" width=\"60\" height=\"24\" rx=\"4\"/><text x=\"220\" y=\"125\" text-anchor=\"middle\" class=\"m\">PC</text><text x=\"235\" y=\"96\" class=\"m\">high R</text><rect class=\"fp\" x=\"420\" y=\"40\" width=\"90\" height=\"130\" rx=\"6\"/><text x=\"465\" y=\"110\" text-anchor=\"middle\">load</text><text x=\"530\" y=\"70\">CC: series,</text><text x=\"530\" y=\"88\">carries load current</text><text x=\"530\" y=\"118\">PC: across supply,</text><text x=\"530\" y=\"136\">moving coil</text><text x=\"225\" y=\"192\" text-anchor=\"middle\" class=\"ac\">reading = VI cos φ</text></svg>",
     "cap": "Electrodynamometer wattmeter connection."
    },
    "★ Reading `VI cos φ` (230 V, 10 A, pf 0.8 ⇒ **1840 W**).",
    "★ Pressure-coil inductance makes it **read high at lagging pf**. **Compensating coil** cancels the error from the **pressure coil's own power**.",
    "★ **Low power factor (LPF) wattmeter**: used in the **open-circuit test of a transformer**.",
    "★ **Blondel's theorem**: n-wire system ⇒ **n − 1** wattmeters. Two-wattmeter method is correct for any 3-wire load.",
    "Wattmeter ratings are in V, A and W; the current coil can overheat at low pf even when the reading is small."
   ]
  ],
  [
   "Measurements",
   "Energy meters",
   [
    {
     "fig": "<svg viewBox=\"0 0 640 210\" width=\"640\"><rect class=\"fs\" x=\"60\" y=\"20\" width=\"160\" height=\"50\" rx=\"6\"/><text x=\"140\" y=\"42\" text-anchor=\"middle\" class=\"b\">shunt magnet</text><text x=\"140\" y=\"60\" text-anchor=\"middle\" class=\"m\">pressure coil (across V)</text><rect class=\"fp\" x=\"40\" y=\"96\" width=\"200\" height=\"12\" rx=\"6\"/><text x=\"140\" y=\"92\" text-anchor=\"middle\" class=\"m\">aluminium disc</text><rect class=\"fs\" x=\"60\" y=\"134\" width=\"160\" height=\"50\" rx=\"6\"/><text x=\"140\" y=\"156\" text-anchor=\"middle\" class=\"b\">series magnet</text><text x=\"140\" y=\"174\" text-anchor=\"middle\" class=\"m\">current coil (load I)</text><rect class=\"fr\" x=\"255\" y=\"88\" width=\"50\" height=\"28\" rx=\"4\"/><text x=\"280\" y=\"134\" text-anchor=\"middle\" class=\"m\">brake magnet</text><text x=\"340\" y=\"36\">driving torque ∝ VI cos φ</text><text x=\"340\" y=\"58\">braking torque ∝ speed (eddy)</text><text x=\"340\" y=\"80\" class=\"ac\">⇒ speed ∝ power, revolutions ∝ energy</text><text x=\"340\" y=\"112\" class=\"m\">lag adjustment: shunt flux 90° behind V</text><text x=\"340\" y=\"132\" class=\"m\">light-load (friction) adjustment</text><text x=\"340\" y=\"152\" class=\"m\">creep: two holes in the disc</text><text x=\"340\" y=\"172\" class=\"m\">meter constant K = rev per kWh</text></svg>",
     "cap": "Induction (Ferraris) energy meter."
    },
    "★ **Braking torque: permanent magnet**; moving the brake magnet adjusts the meter speed (full-load adjustment). Creep causes: over-voltage, over-compensation for friction, vibration. (eddy currents in the Al disc). **Creeping** = slow rotation with **no load current**; cured by two holes in the disc.",
    "★ **Lag adjustment** makes the shunt-magnet flux lag V by exactly **90°**.",
    "★ Revolutions = K × kWh. 1200 rev/kWh, 1.5 kW for 30 min ⇒ **900 rev**.",
    "★ % error = 100 × (registered − true)/true. 600 rev/kWh, 610 rev for a true 1 kWh ⇒ **+1.67 %** (runs fast).",
    "★ Electronic meter: `P (kW) = pulses × 3600/(imp/kWh × seconds)`. 3200 imp/kWh, 64 pulses in 60 s ⇒ **1.2 kW**.",
    "★ Accuracy class 1.0 ⇒ error within **±1 %** at reference conditions. CEA: direct LT meters class 1.0; CT-operated LT and up to 33 kV class **0.5S**; above 33 kV **0.2S**.",
    "★ **Trivector meter**: kWh, kVArh, kVAh. **Maximum demand indicator**: highest **average** demand over the demand interval (15/30 min).",
    "★ **Smart meter (AMI)**: two-way communication, remote reading/disconnection, prepaid, time-of-day tariff, tamper alerts. **Net meter**: records **import and export** (rooftop solar).",
    "3-phase meters: 2-element for 3-wire, 3-element for 4-wire. Phantom loading tests a meter at low energy."
   ]
  ],
  [
   "Measurements",
   "Instrument transformers",
   [
    "★ Uses: extend meter/relay range on AC, **isolate** them from HV, standardise at 5 A/1 A and 110 V.",
    {
     "fig": "<svg viewBox=\"0 0 740 180\" width=\"740\"><path class=\"s\" d=\"M20 50 L300 50\"/><text x=\"20\" y=\"80\" class=\"m\">line = primary</text><circle class=\"sa\" cx=\"160\" cy=\"50\" r=\"26\"/><text x=\"160\" y=\"20\" text-anchor=\"middle\" class=\"b\">CT</text><path class=\"s\" d=\"M140 72 L140 130 L180 130 L180 72\"/><circle class=\"fs\" cx=\"160\" cy=\"130\" r=\"16\"/><text x=\"160\" y=\"135\" text-anchor=\"middle\" class=\"b\">A</text><text x=\"160\" y=\"168\" text-anchor=\"middle\" class=\"m\">secondary 1 A or 5 A</text><text x=\"330\" y=\"44\" class=\"rd b\">Never open the CT secondary on load:</text><text x=\"330\" y=\"66\" class=\"m\">no back-MMF ⇒ core saturates ⇒ very high voltage,</text><text x=\"330\" y=\"84\" class=\"m\">overheating, insulation failure, residual magnetism</text><text x=\"330\" y=\"112\" class=\"ac\">short it before removing the ammeter</text><text x=\"330\" y=\"140\">PT: secondary 110 V; never short it</text></svg>",
     "cap": "The single most asked CT fact."
    },
    "★ CT 100/5, ammeter 4 A ⇒ primary **80 A**. Wattmeter via 100/5 CT and 11000/110 PT reading 500 W ⇒ 500 × 20 × 100 = **1 MW**.",
    "★ PT secondary **110 V** (line). EHV uses a **capacitive voltage transformer (CVT)**, also used to couple PLCC.",
    "★ **Ratio and phase-angle errors** come mainly from the **exciting (magnetising + core-loss) current** (in PTs also winding drops). **Burden is in VA**.",
    "CT terminals: primary P1–P2, secondary S1–S2 (polarity). PT primary has fuses. CT turns compensation (one turn less on secondary) corrects ratio error.",
    "Metering CT (0.2, 0.5, 1) should saturate on faults to protect meters (instrument security factor). Protection CT (5P10, 10P20) must not saturate up to 10–20 × rating."
   ]
  ],
  [
   "Measurements",
   "Other AC meters",
   [
    "★ Dynamometer **power-factor meter**: crossed coils, **no controlling torque** (pointer stays where it was).",
    "★ **Frahm (vibrating-reed) frequency meter**: **mechanical resonance**.",
    "★ **Synchroscope**: shows **phase and frequency difference** between incoming alternator and busbars; close the breaker as the pointer slowly passes 12 o'clock.",
    "★ Rotating-type **phase-sequence indicator**: **rotating magnetic field** (like an induction motor). Static type: one capacitor and two lamps; sequence runs capacitor phase → bright lamp → dim lamp.",
    "★ pf from readings: 1 kW, 250 V, 5 A ⇒ pf = 1000/1250 = **0.8**. One wattmeter (CC in R, PC across Y–B) reading W ⇒ total Q = **√3 W**.",
    "Varmeter: wattmeter with its pressure voltage shifted 90°."
   ]
  ],
  [
   "Measurements",
   "Questions likely in the exam",
   [
    "Q. In a dynamometer wattmeter the moving coil is? → **pressure coil**",
    "Q. 230 V, 10 A, pf 0.8. Wattmeter reads? → **1840 W**",
    "Q. LPF wattmeter is used in? → **open-circuit test of a transformer**",
    "Q. Compensating coil compensates for? → **power taken by the pressure coil**",
    "Q. Braking torque in an energy meter? → **permanent magnet**",
    "Q. Creeping is? → **disc rotating with no load current**",
    "Q. 1200 rev/kWh, 1.5 kW for 30 min. Revolutions? → **900**",
    "Q. 3200 imp/kWh, 64 blinks in a minute. Load? → **1.2 kW**",
    "Q. Trivector meter records? → **kWh, kVArh, kVAh**",
    "Q. Why must a CT secondary never be open? → **dangerously high voltage and core saturation**",
    "Q. 100/5 CT, ammeter 4 A. Primary current? → **80 A**",
    "Q. Standard PT secondary voltage? → **110 V**",
    "Q. Ratio error in instrument transformers is due to? → **exciting current**",
    "Q. Burden of an instrument transformer is in? → **VA**",
    "Q. Minimum wattmeters for 3-phase 4-wire? → **3**",
    "Q. Frahm frequency meter works on? → **mechanical resonance**",
    "Q. Disc of an energy meter is made of? → **aluminium**",
    "Q. 750 rev/kWh, 75 rev in 6 min. Load? → **1 kW**",
    "Q. 200/5 CT, ammeter 3.5 A. Primary current? → **140 A**",
    "Q. Energy-meter speed is adjusted by? → **moving the brake magnet**"
   ]
  ],
  [
   "Rajasthan GK",
   "Minerals at a glance",
   [
    {
     "fig": "<svg viewBox=\"0 0 920 380\" width=\"920\"><g transform=\"translate(240,20)\"><path class=\"fp\" d=\"M215 40 L330 95 L395 175 L300 290 L235 255 L95 190 L60 140 Z\"/><circle class=\"fa\" cx=\"275\" cy=\"95\" r=\"5\"/><path class=\"s\" d=\"M281 95 L420 30\"/><text x=\"424\" y=\"34\" class=\"m\">Khetri (Jhunjhunu) · copper</text><circle class=\"fa\" cx=\"250\" cy=\"150\" r=\"5\"/><path class=\"s\" d=\"M256 150 L420 75\"/><text x=\"424\" y=\"79\" class=\"m\">Makrana · white marble</text><circle class=\"fa\" cx=\"230\" cy=\"135\" r=\"5\"/><path class=\"s\" d=\"M236 135 L420 120\"/><text x=\"424\" y=\"124\" class=\"m\">Degana (Nagaur) · tungsten</text><circle class=\"fa\" cx=\"285\" cy=\"205\" r=\"5\"/><path class=\"s\" d=\"M291 205 L420 165\"/><text x=\"424\" y=\"169\" class=\"m\">Rampura-Agucha (Bhilwara) · zinc</text><circle class=\"fa\" cx=\"230\" cy=\"230\" r=\"5\"/><path class=\"s\" d=\"M236 230 L420 210\"/><text x=\"424\" y=\"214\" class=\"m\">Zawar (Udaipur) · zinc-lead</text><circle class=\"fa\" cx=\"245\" cy=\"245\" r=\"5\"/><path class=\"s\" d=\"M251 245 L420 255\"/><text x=\"424\" y=\"259\" class=\"m\">Jhamarkotra (Udaipur) · rock phosphate</text><circle class=\"fa\" cx=\"255\" cy=\"268\" r=\"5\"/><path class=\"s\" d=\"M261 268 L420 300\"/><text x=\"424\" y=\"304\" class=\"m\">Mando ki Pal (Dungarpur) · fluorspar</text><circle class=\"fr\" cx=\"120\" cy=\"180\" r=\"5\"/><path class=\"s\" d=\"M114 180 L-20 200\"/><text x=\"-24\" y=\"204\" text-anchor=\"end\" class=\"m\">Mangala, Bhagyam (Barmer) · oil</text><circle class=\"fr\" cx=\"90\" cy=\"145\" r=\"5\"/><path class=\"s\" d=\"M84 145 L-20 140\"/><text x=\"-24\" y=\"144\" text-anchor=\"end\" class=\"m\">Jaisalmer basin · gas</text><circle class=\"fr\" cx=\"150\" cy=\"190\" r=\"5\"/><path class=\"s\" d=\"M144 190 L-20 250\"/><text x=\"-24\" y=\"254\" text-anchor=\"end\" class=\"m\">Pachpadra · HPCL refinery</text><circle class=\"fg\" cx=\"160\" cy=\"95\" r=\"5\"/><path class=\"s\" d=\"M154 95 L-20 80\"/><text x=\"-24\" y=\"84\" text-anchor=\"end\" class=\"m\">Palana (Bikaner) · lignite</text><circle class=\"fg\" cx=\"200\" cy=\"240\" r=\"5\"/><path class=\"s\" d=\"M194 240 L-20 300\"/><text x=\"-24\" y=\"304\" text-anchor=\"end\" class=\"m\">Sirohi · wollastonite</text></g><text x=\"460\" y=\"370\" text-anchor=\"middle\" class=\"m\">blue = metals and stones · red = oil and gas · green = lignite/other · schematic</text></svg>",
     "cap": "Main mineral and fuel sites."
    },
    "★ 'Museum of minerals': **82 minerals found, 57 mined** (Economic Review 2025–26). Near-monopoly in **lead-zinc, wollastonite, jasper, calcite, gypsum**; leading in **silver** (by-product of lead–zinc smelting), rock phosphate, marble, sandstone, soapstone.",
    "★ **Zawar (Udaipur)**: zinc-lead mined for ≈ 2,500 years. **Rampura-Agucha (Bhilwara)**: among the world's largest zinc mines. Rajpura-Dariba (Rajsamand). Smelters: Chanderiya (Chittorgarh), Debari (Udaipur) — Hindustan Zinc.",
    "Hindustan Zinc HQ: Udaipur. Gold: Bhukia–Jagpura (Banswara).",
    "★ Copper: **Khetri (Jhunjhunu)** — Hindustan Copper. Tungsten: **Degana (Nagaur)**. Manganese: Banswara. Iron ore: Morija-Banol (Jaipur), Neemla-Raisela (Jaipur–Dausa belt)."
   ]
  ],
  [
   "Rajasthan GK",
   "Non-metallic minerals and stones",
   [
    "★ **Wollastonite**: Rajasthan is India's only producer — **Sirohi (Belka Pahar), Dungarpur**.",
    "★ **Rock phosphate: Jhamarkotra (Udaipur)** — RSMML. **Gypsum**: Bikaner (Jamsar), Nagaur, Barmer, Jaisalmer. **Mica: Bhilwara**. **Fluorspar: Mando ki Pal (Dungarpur)**. Soapstone: Bhilwara, Udaipur. Garnet: Rajmahal (Tonk). Emerald: Kaliguman (Rajsamand). Bentonite, fuller's earth: Barmer.",
    "★ **Makrana marble**: **Taj Mahal**, Victoria Memorial. **Green marble: Rishabhdev (Udaipur), Dungarpur**. **Black marble: Bhainslana** (Kotputli-Behror). **Kishangarh**: Asia's largest marble market.",
    "★ **Kota stone: Ramganj Mandi**. Sandstone: Jodhpur (chittar), **Bansi Paharpur (Bharatpur)** — pink stone of the Ayodhya Ram temple, Dholpur red stone. **Granite: Jalore** ('granite city')."
   ]
  ],
  [
   "Rajasthan GK",
   "Fuels: lignite, oil, gas",
   [
    "★ **Lignite**: Palana, Barsingsar, Gurha (Bikaner); Giral, Kapurdi, Jalipa (Barmer); Kasnau-Matasukh (Nagaur).",
    "★ Oil: **Barmer–Sanchore basin** — **Mangala (found 2004, Cairn/Vedanta)**, **Bhagyam**, Aishwarya, Raageshwari (gas). Production from 29 August 2009.",
    "★ **Natural gas**: today mostly from the **Barmer–Sanchore basin** (Raageshwari); the **Jaisalmer basin** (Tanot, Manihari Tibba, Dandewala) is the older gas area.",
    "★ **HPCL Rajasthan Refinery (HRRL)**: **Pachpadra (Balotra)**; HPCL 74 % + Rajasthan government 26 %; 9 MMTPA refinery + 2.4 MMTPA petrochemicals; **dedicated to the nation by the PM on 4 July 2026** — India's first greenfield integrated refinery-cum-petrochemical complex.",
    "RSMML (corporate office Udaipur, registered office Jaipur) and the Directorate of Mines and Geology (**Udaipur**). Rajasthan Mineral Policy 2024; M-Sand Policy 2024. Potash found in the Nagaur–Ganganagar basin."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Why is Rajasthan called the 'museum of minerals'? → **very large variety of minerals**",
    "Q. Ancient zinc–lead mines of Zawar are in? → **Udaipur**",
    "Q. Rampura-Agucha zinc mine is in? → **Bhilwara**",
    "Q. Khetri copper complex is in? → **Jhunjhunu**",
    "Q. Marble of the Taj Mahal came from? → **Makrana**",
    "Q. Green marble is found near? → **Rishabhdev (Udaipur) and Dungarpur**",
    "Q. Rajasthan is practically the only producer of? → **wollastonite**",
    "Q. Rock phosphate at Jhamarkotra is in? → **Udaipur**",
    "Q. Tungsten is found at? → **Degana (Nagaur)**",
    "Q. Mangala oil field (2004) is in? → **Barmer**",
    "Q. HPCL Rajasthan refinery is at? → **Pachpadra (Balotra)**",
    "Q. Traditional gas area of Rajasthan? → **Jaisalmer basin** (most output now from Barmer)",
    "Q. HPCL Rajasthan Refinery was dedicated on? → **4 July 2026**",
    "Q. Kota stone is quarried at? → **Ramganj Mandi**",
    "Q. Fluorspar at Mando ki Pal is in? → **Dungarpur**",
    "Q. Black marble comes from? → **Bhainslana**"
   ]
  ]
 ]
});
