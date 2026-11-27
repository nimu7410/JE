N(51, {
 "t": "Numerical Drill 1: Circuits & Measurements",
 "b": "GK: Biology & Computer",
 "mock": 51,
 "asked": [
  "Every AVVNL/SSC JE paper: 6–10 numericals from DC circuits, AC/3-phase, resonance, network theorems and meters (shunt/multiplier, energy-meter constant, CT/PT, two-wattmeter)",
  "General science: blood, vitamins and deficiency diseases, glands, viral vs bacterial diseases; computer full forms, memory units, input/output devices"
 ],
 "likely": [
  "Series/parallel bulbs; power at reduced voltage",
  "Two-wattmeter pf; capacitor kVAr for pf correction",
  "Energy meter pulses → load; shunt/multiplier design",
  "Vitamin–deficiency matches; computer abbreviations"
 ],
 "s": [
  [
   "Numerical Drill",
   "How to use this day",
   [
    "Cover the answer, solve in under 60 seconds, then tap to check. Each answer shows the one-line method. Wrong twice ⇒ re-read that day's notes (Day 1–7 circuits, Days 8–11 measurements).",
    "★ Speed rules: series bulbs ⇒ the **lower-wattage bulb glows brighter**; power ∝ V² at fixed R; stretching a wire n times ⇒ R × n²; parallel of equal R = R/n."
   ]
  ],
  [
   "Numerical Drill",
   "DC circuits",
   [
    "Q. 2 Ω, 3 Ω and 6 Ω in parallel? → **1 Ω** (1/2 + 1/3 + 1/6 = 1)",
    "Q. A wire is stretched to twice its length. New resistance? → **4R** (l doubles, A halves)",
    "Q. 100 W, 220 V bulb: resistance, and power at 110 V? → **484 Ω; 25 W** (P ∝ V²)",
    "Q. 60 W and 100 W (220 V) bulbs in series on 220 V. Total power and brighter bulb? → **37.5 W; the 60 W bulb** (806.7 + 484 Ω)",
    "Q. 1 kW, 230 V heater coil cut to half length. Power? → **2 kW** (R halves)",
    "Q. 12 V across 4 Ω and 8 Ω in series. Voltage across 8 Ω? → **8 V** (divider)",
    "Q. 6 A divides between 3 Ω and 6 Ω in parallel. Current in 3 Ω? → **4 A** (I × other R / sum)",
    "Q. 10 V source, 5 Ω series, 5 Ω across the output. Thevenin V and R; max load power? → **5 V, 2.5 Ω; 2.5 W** (V²/4R)",
    "Q. 24 V source with 8 Ω internal resistance. Maximum power to a load? → **18 W** (24²/32)",
    "Q. Node joined by 10 Ω each to 10 V, 20 V and ground. Node voltage? → **10 V** ((10 + 20)/3)",
    "Q. Three 9 Ω resistors in delta. Equivalent star? → **3 Ω each** (R/3); unequal: `R_a = R_ab R_ca/(R_ab + R_bc + R_ca)`",
    "Q. Network with 6 branches and 4 nodes. Independent loops? → **3** (b − n + 1)",
    "Q. 12 V battery, 1 Ω internal, two 6 Ω in parallel. Terminal voltage? → **9 V** (I = 12/4 = 3 A)",
    "Q. 10 kΩ, 100 μF charged from 10 V. Time constant and voltage after 1 τ? → **1 s; 6.32 V**",
    "Q. Energy in 100 μF at 100 V; in 2 H carrying 3 A? → **0.5 J; 9 J** (½CV², ½LI²)",
    "Q. RL circuit, L = 2 H, R = 10 Ω. Time constant? → **0.2 s** (L/R)",
    "Q. 2 kW for 5 h daily, 30 days at ₹6/kWh. Bill? → **₹1800** (300 kWh)"
   ]
  ],
  [
   "Numerical Drill",
   "AC and three-phase",
   [
    "Q. v = 100 sin 314t. RMS value and frequency? → **70.7 V; 50 Hz**",
    "Q. RMS of i = 10 sin ωt + 10 cos ωt? → **10 A** (amplitude 10√2)",
    "Q. RMS of v = 50 + 100 sin 314t? → **86.6 V** (√(50² + 100²/2))",
    "Q. Series R = 6 Ω, X_L = 8 Ω on 100 V. Z, I, pf, P, Q? → **10 Ω, 10 A, 0.6 lag, 600 W, 800 VAr**",
    "Q. R = 8, X_L = 10, X_C = 4 Ω. pf? → **0.8 lagging** (X = 6, Z = 10)",
    "Q. L = 0.1 H, C = 100 μF series. Resonant frequency? → **≈ 50.3 Hz**",
    "Q. R = 10 Ω, L = 0.1 H, C = 10 μF. f₀, Q, bandwidth? → **159 Hz, 10, 15.9 Hz** (Q = (1/R)√(L/C))",
    "Q. Same L, C, R as a tank circuit. Dynamic impedance? → **1 kΩ** (L/CR)",
    "Q. At series resonance, current is? → **maximum (Z = R)**; parallel resonance ⇒ **minimum line current**",
    "Q. Star load 20 Ω/phase, 400 V. Line current and power? → **11.55 A; 8 kW**",
    "Q. Same resistors in delta. Line current and power? → **34.6 A; 24 kW** (3 × star)",
    "Q. Delta load (10 + j10) Ω on 400 V. Phase current? → **28.3 A** (400/14.14)",
    "Q. Two-wattmeter: W₁ = 3 kW, W₂ = 1 kW. Power and pf? → **4 kW; 0.756** (tan φ = √3(W₁ − W₂)/(W₁ + W₂))",
    "Q. Two-wattmeter: one reads zero; readings equal; one negative; equal and opposite? → **pf 0.5; pf 1; pf < 0.5; pf 0**",
    "Q. 500 kW at 0.75 lag to unity pf. Capacitor? → **≈ 441 kVAr** (P tan φ)",
    "Q. 100 kW, 0.8 → 0.95 lag. Capacitor? → **≈ 42 kVAr** (100(0.75 − 0.329))",
    "Q. 3-φ, 400 V, 10 A, unity pf. Power? → **6.93 kW** (√3 VI)",
    "Q. Two conductors 1 m apart, 1 A each. Force per metre? → **2 × 10⁻⁷ N**"
   ]
  ],
  [
   "Numerical Drill",
   "Measurements",
   [
    "Q. PMMC 50 Ω, 1 mA full scale as a 0–10 V voltmeter. Series R? → **9950 Ω** (V/I − R_m)",
    "Q. Meter 10 Ω, 10 mA full scale to read 1 A. Shunt? → **0.101 Ω** (I_mR_m/(I − I_m))",
    "Q. Voltmeter 20 kΩ/V on the 50 V range. Resistance? → **1 MΩ**",
    "Q. 20 V across two 10 kΩ in series; 10 kΩ voltmeter across one. Reading? → **6.67 V** (loading; true 10 V)",
    "Q. 0–150 V, ±1 % FS, reading 75 V. Error in reading? → **±2 %** (±1.5 V)",
    "Q. P = I²R, I ±1 %, R ±2 %. Error in P? → **±4 %**",
    "Q. Wheatstone P = 10, Q = 100, S = 50 Ω. Unknown R? → **5 Ω** ((P/Q)S)",
    "Q. Energy meter 1600 imp/kWh gives 40 pulses in 30 s. Load? → **3 kW**",
    "Q. Meter constant 600 rev/kWh, 10 rev in 30 s. Load? → **2 kW**",
    "Q. Meter registers 102 kWh when true energy is 100 kWh. Error? → **+2 %** (fast)",
    "Q. CT 200/5, ammeter reads 3 A. Line current? → **120 A**",
    "Q. CT 15 VA, 5 A secondary. Maximum burden impedance? → **0.6 Ω** (VA/I²)",
    "Q. PT 11 kV/110 V, CT 100/5; wattmeter reads 500 W. Actual power? → **1 MW** (× 100 × 20)",
    "Q. 3½-digit DMM, 2 V range. Resolution? → **1 mV**",
    "Q. CRO 5 V/div, trace 4 div peak-to-peak (sine). RMS? → **7.07 V**",
    "Q. Time base 1 ms/div, one cycle = 5 div. Frequency? → **200 Hz**",
    "Q. Lissajous, 3 horizontal and 1 vertical tangency, f_x = 100 Hz. f_y? → **300 Hz**",
    "Q. Strain gauge 120 Ω, GF 2, strain 500 μ. ΔR? → **0.12 Ω**",
    "Q. Pt100 at 100 °C? → **138.5 Ω**",
    "Q. Relay plug 0.8 A on a 600/1 CT; fault 6000 A. PSM? → **12.5** (6000/600/0.8)"
   ]
  ],
  [
   "GK",
   "Biology",
   [
    [
     "Topic",
     "Key facts"
    ],
    [
     "Cell",
     "**mitochondria** — powerhouse; **ribosomes** — protein synthesis; lysosome — 'suicide bag'; nucleus — control; longest cell — **neuron**"
    ],
    [
     "Blood",
     "RBC (haemoglobin, O₂), **WBC (fight infection)**, platelets (clotting); universal donor **O−**, recipient **AB+**; pH ≈ 7.4; BP ≈ 120/80 by **sphygmomanometer**"
    ],
    [
     "Glands",
     "**pituitary** — master gland; **adrenal** — 'emergency gland' (adrenaline); **thyroid** — needs **iodine** (goitre); pancreas — **insulin** (diabetes); liver — largest gland, stores **glycogen** (also muscles)"
    ],
    [
     "Brain",
     "**medulla oblongata** — breathing, heartbeat; cerebellum — balance; cerebrum — thinking, memory"
    ],
    [
     "Body numbers",
     "206 bones (smallest **stapes**, longest **femur**); RBC life ≈ 120 days; blood ≈ 5 L; insulin from β-cells of the islets of Langerhans; 32 teeth; 37 °C (98.6 °F); heart ≈ 72 beats/min, 4 chambers; largest organ — **skin**"
    ],
    [
     "Eye",
     "**cornea** most transplanted; retina has rods (dim light) and cones (colour)"
    ],
    "★ Vitamins: **fat-soluble A, D, E, K**; water-soluble B, C. Deficiency: A — **night blindness**; B1 — beriberi; B12 — anaemia; C — **scurvy**; D — **rickets**; K — poor clotting. Iron — anaemia; iodine — goitre; calcium — weak bones.",
    [
     "Disease",
     "Cause"
    ],
    [
     "**Polio**, measles, mumps, rabies, AIDS, COVID-19, dengue, chickenpox, hepatitis",
     "**virus**"
    ],
    [
     "TB, cholera, **typhoid**, tetanus, diphtheria, plague, leprosy",
     "**bacteria**"
    ],
    [
     "**Malaria** (female Anopheles), kala-azar",
     "protozoa (Plasmodium, Leishmania)"
    ],
    [
     "Ringworm, athlete's foot",
     "fungi"
    ],
    "★ Discoveries: **penicillin — Fleming**; smallpox vaccine — **Jenner**; rabies vaccine/pasteurisation — **Pasteur**; DNA double helix — **Watson & Crick**; genetics — **Mendel**; blood groups — Landsteiner; binomial nomenclature — Linnaeus. BCG vaccine — TB.",
    "★ Plants: photosynthesis (chlorophyll; CO₂ + H₂O + light ⇒ glucose + O₂); **xylem** carries water, **phloem** food; nitrogen fixation — **Rhizobium** in legume nodules. Humans: 46 chromosomes (23 pairs); child's sex decided by the **father's** X/Y chromosome."
   ]
  ],
  [
   "GK",
   "Computer",
   [
    [
     "Abbreviation",
     "Full form"
    ],
    [
     "CPU / ALU",
     "Central Processing Unit / Arithmetic Logic Unit"
    ],
    [
     "**RAM** / ROM",
     "**Random Access Memory** (volatile) / Read Only Memory (non-volatile)"
    ],
    [
     "BIOS",
     "Basic Input Output System"
    ],
    [
     "URL / HTTP(S) / HTML",
     "Uniform Resource Locator / HyperText Transfer Protocol (Secure) / HyperText Markup Language"
    ],
    [
     "WWW",
     "World Wide Web — **Tim Berners-Lee** (1989)"
    ],
    [
     "LAN / MAN / WAN",
     "local / metropolitan / wide area network"
    ],
    [
     "IP / DNS / ISP",
     "Internet Protocol / Domain Name System / Internet Service Provider"
    ],
    [
     "USB / GUI / OS",
     "Universal Serial Bus / Graphical User Interface / Operating System"
    ],
    [
     "MICR / OCR / OMR",
     "Magnetic Ink Character Recognition (**cheques**) / Optical Character Recognition / Optical Mark Recognition (answer sheets)"
    ],
    [
     "SMTP / POP3 / FTP",
     "send mail / receive mail / file transfer"
    ],
    [
     "ASCII",
     "American Standard Code for Information Interchange (7-bit)"
    ],
    "★ Units: bit → **nibble (4 bits)** → **byte (8 bits)** → KB (1024 B) → MB → GB → TB → PB. Memory speed: registers > cache > RAM > SSD > HDD. **IPv4 32-bit, IPv6 128-bit**.",
    "★ Compiler translates the whole program at once, interpreter line by line. **Modem** — modulates/demodulates digital ↔ analog (telephone line); **router** — forwards packets between networks; switch — within a LAN. Input: keyboard, mouse, scanner, microphone; output: monitor, printer, speaker.",
    "★ Father of the computer — **Charles Babbage**; first electronic computer — **ENIAC**; generations: vacuum tubes → transistors → ICs → microprocessors → AI. Indian supercomputer series **PARAM (C-DAC)**.",
    "★ Shortcuts: Ctrl + C copy, Ctrl + V paste, Ctrl + X cut, Ctrl + Z undo, Ctrl + S save, Ctrl + P print, Alt + F4 close. Excel cell address = column letter + row number (B3); formulas start with '='.",
    "★ Threats: virus (attaches to files), worm (self-spreads), trojan (disguised), **ransomware** (encrypts, demands payment), **phishing** (fake emails/sites for passwords). Firewall blocks unauthorised traffic. **BCC** hides recipients.",
    "Digital India: **UPI** (NPCI, 2016), DigiLocker, Aadhaar (UIDAI). Rajasthan: **e-Mitra**, Jan Aadhaar, RajNet, Rajasthan Sampark (181)."
   ]
  ],
  [
   "Rajasthan GK",
   "Regional states and royal titles",
   [
    [
     "State / town",
     "Founder / fact"
    ],
    [
     "Shekhawati (Jhunjhunu, Fatehpur)",
     "**Kayamkhani Nawabs**; last Nawab of Jhunjhunu **Ruhela Khan**, ousted by **Sardul Singh Shekhawat (1730)**; Shekhawats are a branch of the **Kachhwahas**"
    ],
    [
     "Dungarpur / Banswara",
     "**Rawal Dungar Singh** (14th c.); after Udai Singh of Vagad fell at Khanwa (1527), Banswara went to **Jagmal Singh**"
    ],
    [
     "Pratapgarh (Kanthal)",
     "**Maharawat Pratap Singh, 1698**"
    ],
    [
     "Jhalawar",
     "first ruler **Madan Singh** (1838)"
    ],
    [
     "Bharatpur",
     "**Suraj Mal, 1733** (Jat); Dholpur rulers also **Jats**"
    ],
    [
     "Karauli",
     "**Arjun Pal, 1348** (Jadon Rajputs)"
    ],
    [
     "Jalore (Songara Chauhans)",
     "**Kirtipal**"
    ],
    [
     "Sirohi (Deora Chauhans)",
     "**Rao Sahastramal (Sesmal), 1425**"
    ],
    [
     "Mewar",
     "early Guhil capital **Nagda**"
    ],
    "★ Titles: **Kumbha** — 'Abhinav Bharatacharya', 'Hal Guru'; **Rana Sanga** — 'a fragment of a soldier' (≈ 80 wounds); **Jai Singh II** got 'Sawai' from **Aurangzeb**; **Pratap** — 'Kika' (Bhils); **Maldev** — 'Hashmat wala Raja'; Rana Hammir — 'Vishama Ghati Panchanan'."
   ]
  ],
  [
   "Hindi",
   "वाच्य",
   [
    "★ **कर्तृवाच्य** (कर्ता प्रधान): मोहन पत्र लिखता है। **कर्मवाच्य** (कर्म प्रधान, 'द्वारा/से'): **मोहन द्वारा पत्र लिखा जाता है।** **भाववाच्य** (अकर्मक क्रिया, भाव प्रधान, प्रायः निषेध): **बच्चे से रोया नहीं जाता।**",
    "★ शुद्ध: 'सीता ने गीत **गाया**' ('ने' होने पर क्रिया कर्म के लिंग-वचन से). Biology: **kidney** — main osmoregulator. English: suffering **from** fever. Maths: `dy/dx = ky` ⇒ `y = y₀e^(kx)`."
   ]
  ],
  [
   "GK",
   "Questions likely in the exam",
   [
    "Q. Protein synthesis takes place in? → **ribosomes**",
    "Q. 'Emergency gland'? → **adrenal**",
    "Q. Breathing and heartbeat are controlled by? → **medulla oblongata**",
    "Q. Blood pressure is measured by? → **sphygmomanometer**",
    "Q. Cells that fight infection? → **white blood cells**",
    "Q. Element needed for thyroid hormones? → **iodine**",
    "Q. Glycogen is stored in? → **liver and muscles**",
    "Q. Fat-soluble vitamin among A, B, C? → **A**",
    "Q. Scurvy is caused by lack of? → **vitamin C**",
    "Q. Polio is caused by a? → **virus**",
    "Q. Malaria is spread by? → **female Anopheles mosquito**",
    "Q. Penicillin was discovered by? → **Alexander Fleming**",
    "Q. Most commonly transplanted eye part? → **cornea**",
    "Q. Smallest bone of the body? → **stapes**",
    "Q. RAM stands for? → **Random Access Memory**",
    "Q. Device that converts digital to analog signals for telephone lines? → **modem**",
    "Q. 1 byte = ? → **8 bits**",
    "Q. Technology used to read cheques? → **MICR**",
    "Q. WWW was invented by? → **Tim Berners-Lee**",
    "Q. Protocol for sending email? → **SMTP**",
    "Q. Address size of IPv6? → **128 bits**",
    "Q. Malware that encrypts files and demands payment? → **ransomware**"
   ]
  ]
 ]
});
