N(26, {
 "t": "Underground Cables & Distribution Systems",
 "b": "Rajasthan: Forts & Palaces",
 "mock": 26,
 "asked": [
  "Cables: recalled from Rajasthan JEn 2018",
  "SSC JE: cable capacitance and insulation resistance, maximum stress, economical core size, grading, belted vs screened, Murray loop, radial vs ring main, uniformly loaded distributor drop",
  "Rajasthan GK: fort–district matching (JE 2021), UNESCO hill forts, Gagron water fort"
 ],
 "likely": [
  "Insulation resistance or capacitance of a cable",
  "Maximum dielectric stress and where it occurs",
  "Voltage drop in a uniformly loaded distributor",
  "Forts by type (jal, giri, dhanva), builders; Hawa Mahal; Umaid Bhawan"
 ],
 "s": [
  [
   "Cables & Distribution",
   "Cable construction and types",
   [
    {
     "fig": "<svg viewBox=\"0 0 760 210\" width=\"760\"><circle class=\"fp\" cx=\"120\" cy=\"105\" r=\"90\"/><circle class=\"fs\" cx=\"120\" cy=\"105\" r=\"78\"/><circle class=\"fp\" cx=\"120\" cy=\"105\" r=\"66\"/><circle class=\"fs\" cx=\"120\" cy=\"105\" r=\"54\"/><circle class=\"fp\" cx=\"120\" cy=\"105\" r=\"40\"/><circle class=\"fi\" cx=\"120\" cy=\"105\" r=\"18\"/><path class=\"s\" d=\"M129 105 L300 40\"/><text x=\"306\" y=\"44\">conductor (Cu/Al)</text><path class=\"s\" d=\"M150 105 L300 64\"/><text x=\"306\" y=\"68\">insulation (XLPE/PVC/paper)</text><path class=\"s\" d=\"M168 105 L300 88\"/><text x=\"306\" y=\"92\">metallic sheath / screen</text><path class=\"s\" d=\"M180 105 L300 112\"/><text x=\"306\" y=\"116\">bedding</text><path class=\"s\" d=\"M192 105 L300 136\"/><text x=\"306\" y=\"140\">armour (steel; Al for single-core AC)</text><path class=\"s\" d=\"M205 105 L300 160\"/><text x=\"306\" y=\"164\">serving (outer sheath)</text><text x=\"540\" y=\"50\" class=\"ac b\">C = 2πε₀εᵣ/ln(R/r) per m</text><text x=\"540\" y=\"74\" class=\"m\">IR = (ρ/2πl) ln(R/r)</text><text x=\"540\" y=\"98\" class=\"m\">IR ∝ 1/length</text><text x=\"540\" y=\"128\" class=\"rd\">g_max = V/(r ln(R/r))</text><text x=\"540\" y=\"150\" class=\"m\">at the conductor surface</text><text x=\"540\" y=\"174\" class=\"m\">economical: R/r = e (2.718)</text></svg>",
     "cap": "Layers of an underground cable."
    },
    "★ Insulation: **XLPE** (90 °C normal, 250 °C short-circuit; now standard for 11–220 kV), **PVC** (70 °C, LT), oil-impregnated paper (old HT), EPR.",
    [
     "Type",
     "Voltage",
     "Key feature"
    ],
    [
     "Belted",
     "up to **11 kV** (rarely 22 kV)",
     "tangential stress ⇒ not used at higher voltages"
    ],
    [
     "Screened (H-type / SL)",
     "22–66 kV",
     "metal screen on each core ⇒ only radial stress"
    ],
    [
     "Pressure (oil-filled, gas)",
     "66 kV and above",
     "removes voids, stops ionisation"
    ],
    "★ Cables vs overhead lines: cables cost 5–10 ×, fewer faults, used in cities; **low inductance, high capacitance**; surge impedance ≈ 40–60 Ω; large charging current limits the length of AC cables (reactive compensation needed; HVDC for long submarine links). Pressure (oil/gas-filled) cables above 66 kV."
   ]
  ],
  [
   "Cables & Distribution",
   "Cable formulas",
   [
    "★ **Insulation resistance** `R_i = (ρ/2πl) ln(R/r)` — **inversely proportional to length** (length tripled ⇒ IR one-third).",
    "★ **Capacitance** `C = 2πε₀εᵣl/ln(R/r)` (proportional to length).",
    "★ Dielectric stress at radius x: `g = V/(x ln(R/r))` ⇒ **maximum at the conductor surface**, minimum at the sheath.",
    "★ **Most economical core size**: `R/r = e = 2.718`, giving `r = V/g_max` (r = 1 cm, R = e cm, 20 kV core-to-sheath ⇒ g_max = **20 kV/cm**). `g_max/g_min = R/r`. Belted 3-core: `C_ph = C_s + 3C_c`.",
    "Charging current `I_c = V_ph ωC`: 11 kV cable, 0.5 μF/phase ⇒ ≈ **1 A**.",
    "★ **Grading** (even out stress): **capacitance grading** (layers of different εᵣ, highest εᵣ next to the core; equal max stress when ε₁r₁ = ε₂r₂) or **intersheath grading** (metal sheaths at intermediate voltages).",
    "Dielectric loss `V²ωC tan δ`; current rating limited by conductor temperature and soil thermal resistance."
   ]
  ],
  [
   "Cables & Distribution",
   "Cable faults and laying",
   [
    "★ Faults: open circuit, short circuit (core–core), earth fault (core–sheath).",
    "★ Location: **Murray loop** (earth and short-circuit faults), **Varley loop**, and **time-domain reflectometer (TDR)** for opens, shorts and impedance changes (arc-reflection for high-resistance faults). Murray loop needs a sound core looped with the faulty one at the far end.",
    "Armour gives mechanical protection; sheath cross-bonding (EHV) cuts circulating sheath currents and loss.",
    "Laying: direct burial (cheap), draw-in ducts (easy replacement), solid system. Joints and terminations: heat-shrink, cold-shrink.",
    "Discom practice: LT **aerial bunched cable (ABC)** cuts theft and faults; underground cabling in cities."
   ]
  ],
  [
   "Cables & Distribution",
   "Distribution systems",
   [
    {
     "fig": "<svg viewBox=\"0 0 760 200\" width=\"760\"><text x=\"160\" y=\"18\" text-anchor=\"middle\" class=\"b\">Radial</text><circle class=\"fs\" cx=\"40\" cy=\"100\" r=\"16\"/><text x=\"40\" y=\"104\" text-anchor=\"middle\" class=\"m\">SS</text><path class=\"s\" d=\"M56 100 L290 100\"/><path class=\"s\" d=\"M90 100 L90 130\"/><rect class=\"fp\" x=\"80\" y=\"130\" width=\"20\" height=\"14\"/><path class=\"s\" d=\"M140 100 L140 130\"/><rect class=\"fp\" x=\"130\" y=\"130\" width=\"20\" height=\"14\"/><path class=\"s\" d=\"M190 100 L190 130\"/><rect class=\"fp\" x=\"180\" y=\"130\" width=\"20\" height=\"14\"/><path class=\"s\" d=\"M240 100 L240 130\"/><rect class=\"fp\" x=\"230\" y=\"130\" width=\"20\" height=\"14\"/><text x=\"160\" y=\"176\" text-anchor=\"middle\" class=\"m\">cheap, simple; one fault cuts all beyond it</text><text x=\"540\" y=\"18\" text-anchor=\"middle\" class=\"b\">Ring main</text><circle class=\"fs\" cx=\"420\" cy=\"100\" r=\"16\"/><text x=\"420\" y=\"104\" text-anchor=\"middle\" class=\"m\">SS</text><path class=\"s\" d=\"M436 100 L470 100 L470 50 L650 50 L650 150 L470 150 L470 100\"/><rect class=\"fp\" x=\"500\" y=\"40\" width=\"20\" height=\"20\"/><rect class=\"fp\" x=\"500\" y=\"140\" width=\"20\" height=\"20\"/><rect class=\"fp\" x=\"545\" y=\"40\" width=\"20\" height=\"20\"/><rect class=\"fp\" x=\"545\" y=\"140\" width=\"20\" height=\"20\"/><rect class=\"fp\" x=\"590\" y=\"40\" width=\"20\" height=\"20\"/><rect class=\"fp\" x=\"590\" y=\"140\" width=\"20\" height=\"20\"/><text x=\"560\" y=\"186\" text-anchor=\"middle\" class=\"m\">two paths to every load ⇒ more reliable</text></svg>",
     "cap": "Radial and ring-main distribution."
    },
    "★ **Feeder**: no tappings, designed for **current capacity**. **Distributor**: tapped all along, designed for **voltage drop**. Service mains: distributor to consumer.",
    "★ Primary distribution 11/33 kV; secondary **400/230 V** nominal (older books: 415/240 V) 3-phase 4-wire; DT secondary 433 V at no load.",
    "★ Uniformly loaded distributor fed at one end: drop `= irL²/2 = IR/2` (half of what the total load at the far end would cause). Fed at both ends with equal voltages: max drop at the middle `= irL²/8 = IR/8`.",
    "DC 3-wire system needs **5/16** of the copper of a 2-wire system (same power, consumer voltage and loss; balanced load; neutral half the outer's area — **3/8** if the neutral equals the outers).",
    "★ Voltage drop `≈ (PR + QX)/V`. Concentrated loads: add section by section — 50, 30, 20 A at 100, 200, 300 m, 0.1 Ω/km (per conductor length) ⇒ 100 A × 0.01 + 50 A × 0.01 + 20 A × 0.01 = **1.7 V per conductor (3.4 V for go-and-return)**.",
    "Shunt capacitors on 11 kV feeders cut reactive current, loss and voltage drop.",
    "★ **Kelvin's law (Day 24) is NOT applied to distributors**; it suits feeders/transmission; distributors are sized by their allowed voltage drop (consumer voltage must stay within ±6 % at LT)."
   ]
  ],
  [
   "Cables & Distribution",
   "Discom practice",
   [
    "★ **AT&C loss = 1 − (billing efficiency × collection efficiency)** (80 % × 95 % ⇒ **24 %** loss). Technical loss (I²R, transformer losses) + commercial loss (theft, meter faults, unpaid bills).",
    "★ **HVDS** (high-voltage distribution system): many small 11 kV/LT transformers near consumers ⇒ short LT lines, less loss and theft.",
    "Feeder segregation: separate agricultural and rural domestic 11 kV feeders. Field gear: ring main units (RMU — load-break switches + a breaker/fuse for the transformer tee-off), drop-out (DO) fuses, AB switches; transformers placed at the load centre.",
    "★ **RDSS** (Revamped Distribution Sector Scheme, 2021): prepaid **smart meters**, loss-reduction works; AT&C target 12–15 % and ACS–ARR gap to zero (scheme period extended to March 2028). Earlier: UDAY (2015), IPDS, DDUGJY, **Saubhagya (2017, household electrification)**."
   ]
  ],
  [
   "Cables & Distribution",
   "Questions likely in the exam",
   [
    "Q. Insulation resistance of a cable as length doubles? → **halves**",
    "Q. Maximum dielectric stress in a cable occurs at? → **conductor surface**",
    "Q. Most economical cable: R/r = ? → **e (2.718)**",
    "Q. Belted cables are used up to? → **11 kV**",
    "Q. Purpose of grading? → **uniform dielectric stress**",
    "Q. Capacitance grading puts the highest εᵣ? → **next to the conductor**",
    "Q. Murray loop test locates? → **earth and short-circuit faults**",
    "Q. Most common modern HT cable insulation? → **XLPE**",
    "Q. Compared with overhead lines, cables have? → **lower inductance, higher capacitance**",
    "Q. Surge impedance of a cable? → **≈ 40–60 Ω**",
    "Q. Feeders are designed for? → **current capacity**; distributors → **voltage drop**",
    "Q. Uniformly loaded distributor fed at one end: drop? → **IR/2**",
    "Q. Most reliable distribution system? → **interconnected** (ring main is more reliable than radial)",
    "Q. AT&C loss formula? → **1 − billing eff. × collection eff.**",
    "Q. HVDS reduces? → **LT losses and theft**",
    "Q. Cable length tripled. Insulation resistance? → **one-third**",
    "Q. Billing efficiency 80 %, collection 95 %. AT&C loss? → **24 %**",
    "Q. Kelvin's law does not apply to? → **distributors**",
    "Q. Copper in a 3-wire DC system vs 2-wire? → **5/16**"
   ]
  ],
  [
   "Rajasthan GK",
   "Forts",
   [
    "Types (Shukra Niti): **jal** (water), **giri** (hill), **dhanva** (desert), **van** (forest), **erin** (rugged approach), **parikh** (moat), **parigh** (high walls), **sainya** (troops), **sahay** (allies) — nine types.",
    [
     "Fort",
     "District",
     "Builder / fact"
    ],
    [
     "**Chittorgarh**",
     "Chittorgarh",
     "Chitrangad Maurya (tradition); on the **Mesa** plateau; Gambhiri–Berach; 3 sakas; Vijay and Kirti Stambh; 'garh to Chittorgarh'"
    ],
    [
     "**Kumbhalgarh**",
     "Rajsamand",
     "**Rana Kumbha**, architect **Mandan**; ≈ 36 km wall ('Great Wall of India'); highest point **Katargarh**; Pratap's birthplace"
    ],
    [
     "**Ranthambore**",
     "Sawai Madhopur",
     "Chauhans; Hammir (1301); Abul Fazl: 'other forts are naked, this one is armoured'; Trinetra Ganesh"
    ],
    [
     "**Gagron**",
     "Jhalawar",
     "**water fort** at the **Ahu–Kali Sindh** confluence; Khinchi Chauhans; saka 1423"
    ],
    [
     "**Amer**",
     "Jaipur",
     "Man Singh I; Sheesh Mahal, Shila Devi temple; Maota lake"
    ],
    [
     "**Sonar Qila**",
     "Jaisalmer",
     "**Rawal Jaisal, 1155/1156**; Trikuta hill; 99 bastions; yellow sandstone; a 'living fort'"
    ],
    [
     "**Mehrangarh**",
     "Jodhpur",
     "**Rao Jodha, 1459**; Chidiyatunk hill; also called Mayurdhwaj / Garh Chintamani; Chamunda temple"
    ],
    [
     "**Junagarh**",
     "Bikaner",
     "**Rai Singh** (minister Karmachand); built on plain land"
    ],
    [
     "**Taragarh**",
     "Ajmer",
     "**Ajayraj** ('Garh Beetli')"
    ],
    [
     "Taragarh",
     "Bundi",
     "Rao Barsingh (1354); 'star fort'; Garbh Gunjan cannon"
    ],
    [
     "**Lohagarh**",
     "Bharatpur",
     "**Suraj Mal (1733)**; mud walls and moat; defied Lord Lake (1805)"
    ],
    [
     "**Jaigarh / Nahargarh**",
     "Jaipur",
     "Jai Singh II; **Jaivana** — largest cannon on wheels / Nahargarh (Sudarshangarh, 1734)"
    ],
    [
     "**Bhatner**",
     "Hanumangarh",
     "on the **Ghaggar**; Timur captured it (1398); repeatedly attacked northern frontier fort"
    ],
    [
     "Bhainsrorgarh",
     "Chittorgarh",
     "water fort, Chambal–Bamani confluence"
    ],
    [
     "Siwana",
     "Balotra",
     "saka of 1308 (Sataldev) against Alauddin Khalji"
    ],
    [
     "Jalore (Suvarnagiri / Sonagir)",
     "Jalore",
     "Kanhadadev; 1311"
    ],
    [
     "Achalgarh",
     "Sirohi (Mount Abu)",
     "rebuilt by Kumbha"
    ],
    "★ UNESCO Hill Forts (2013): **Chittorgarh, Kumbhalgarh, Ranthambore, Gagron, Amer, Jaisalmer**."
   ]
  ],
  [
   "Rajasthan GK",
   "Palaces",
   [
    [
     "Palace",
     "Place",
     "Fact"
    ],
    [
     "**Hawa Mahal**",
     "Jaipur",
     "**Pratap Singh (1799)**, architect **Lalchand Ustad**; 953 windows; 5 storeys"
    ],
    [
     "City Palace",
     "Jaipur",
     "Chandra Mahal, Mubarak Mahal"
    ],
    [
     "City Palace",
     "Udaipur",
     "largest palace complex of Rajasthan, on Pichola"
    ],
    [
     "**Umaid Bhawan**",
     "Jodhpur",
     "**Umaid Singh (1929–43)**, famine relief; architect Henry Lanchester"
    ],
    [
     "**Lalgarh**",
     "Bikaner",
     "**Ganga Singh**; architect Swinton Jacob"
    ],
    [
     "**Albert Hall**",
     "Jaipur",
     "Swinton Jacob; opened 1887; first museum of Rajasthan"
    ],
    [
     "Jal Mahal",
     "Jaipur",
     "in Man Sagar lake"
    ],
    [
     "Sajjangarh (Monsoon Palace)",
     "Udaipur",
     "Sajjan Singh"
    ],
    [
     "Deeg palaces",
     "Deeg",
     "Jat water palaces (Gopal Bhawan) of Suraj Mal"
    ],
    [
     "Jag Mandir, Lake Palace",
     "Udaipur",
     "islands in Pichola"
    ]
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Water fort at the Ahu–Kali Sindh confluence? → **Gagron (Jhalawar)**",
    "Q. Kumbhalgarh's architect? → **Mandan**",
    "Q. Jaisalmer fort was built by? → **Rawal Jaisal (1155/1156)**",
    "Q. Mehrangarh stands on? → **Chidiyatunk hill**",
    "Q. Junagarh fort was built by? → **Rai Singh**",
    "Q. Lohagarh fort was built by? → **Suraj Mal**",
    "Q. Bhatner fort is on the bank of? → **Ghaggar**",
    "Q. Jaivana cannon is in? → **Jaigarh**",
    "Q. Hawa Mahal was built by? → **Sawai Pratap Singh (1799)**",
    "Q. Umaid Bhawan was built as? → **famine relief work (1929–43)**",
    "Q. Lalgarh palace is in? → **Bikaner**",
    "Q. Which is NOT a UNESCO hill fort: Gagron, Amer, Mehrangarh, Kumbhalgarh? → **Mehrangarh**"
   ]
  ]
 ]
});
