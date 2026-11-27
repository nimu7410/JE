N(41, {
 "t": "Electric Drives",
 "b": "Rajasthan: Economy, Budget 2026–27 & Welfare Schemes",
 "mock": 41,
 "asked": [
  "Rajasthan JEn 2013/2018 and SSC JE: four-quadrant operation, load-torque types (fan/pump ∝ ω²), braking methods (plugging, dynamic, regenerative), DC drive speed control regions, V/f control",
  "SSC JE: duty classes, heating time constant (63.2 %), equivalent (RMS) torque for motor rating, flywheel/load equalisation, choice of motor for cranes and traction",
  "Rajasthan GK: budget size and presenter, Jan Aadhaar, Chiranjeevi → MAA, Annapurna Rasoi, Palanhar, gig-workers law, Minimum Guaranteed Income Act"
 ],
 "likely": [
  "Power drawn by a fan/pump at reduced speed (cube law)",
  "RMS torque of a duty cycle; KE of a flywheel; P = Tω",
  "Quadrant for hoist lowering / regenerative braking",
  "Budget 2026–27 (₹6.11 lakh crore, Diya Kumari), MAA ₹25 lakh, Lado Protsahan ₹1.5 lakh, Sampark 181"
 ],
 "s": [
  [
   "Electric Drives",
   "Basics and dynamics",
   [
    "★ Drive = **power source → power modulator (converter) → motor → load**, with a **control unit** and sensors. Electric drives: easy speed control, braking, no fuel storage, clean.",
    "★ Group drive (one motor, line shaft) vs **individual drive** (one motor per machine — most used) vs multi-motor drive (rolling mills, cranes).",
    "★ Dynamics: `T_M − T_L = J dω/dt`. Power `P = Tω = 2πNT/60` (50 N·m at 3000 rpm ⇒ **15.7 kW**).",
    "★ Load inertia through gearing (motor a times faster): `J_referred = J_L/a²` (10 kg·m², 10 : 1 ⇒ **0.1 kg·m²**). Flywheel energy `E = ½Jω²` (2 kg·m², 1500 rpm ⇒ **24.7 kJ**).",
    "★ Acceleration time `t = J(ω₂ − ω₁)/(T_M − T_L)` (J 10 kg·m², net 100 N·m, 0 → 1500 rpm ⇒ **15.7 s**). IM starting at no load: rotor copper loss = KE stored `½Jω_s²`; **plugging to rest: 3 × KE**.",
    "★ **Steady-state stability**: stable if `dT_L/dω > dT_M/dω` at the operating point (a speed rise must make load torque exceed motor torque).",
    {
     "fig": "<svg viewBox=\"0 0 880 330\" width=\"880\"><path class=\"s\" d=\"M30 165 L560 165 M300 20 L300 310\"/><text x=\"500\" y=\"186\" class=\"m\">T (torque) →</text><text x=\"306\" y=\"30\" class=\"m\">ω (speed) ↑</text><text x=\"320\" y=\"80\" class=\"b\">I</text><text x=\"320\" y=\"100\" class=\"m\">forward motoring</text><text x=\"320\" y=\"120\" class=\"ac\">T +, ω +, P = Tω +</text><text x=\"40\" y=\"80\" class=\"b\">II</text><text x=\"40\" y=\"100\" class=\"m\">forward braking</text><text x=\"40\" y=\"120\" class=\"rd\">T −, ω + (regeneration)</text><text x=\"40\" y=\"220\" class=\"b\">III</text><text x=\"40\" y=\"240\" class=\"m\">reverse motoring</text><text x=\"40\" y=\"260\" class=\"ac\">T −, ω −, P +</text><text x=\"320\" y=\"220\" class=\"b\">IV</text><text x=\"320\" y=\"240\" class=\"m\">reverse braking</text><text x=\"320\" y=\"260\" class=\"rd\">T +, ω − (hoist lowering)</text><text x=\"600\" y=\"60\" class=\"b\">Four-quadrant operation</text><text x=\"600\" y=\"86\" class=\"m\">motoring: P = Tω &gt; 0 (I, III)</text><text x=\"600\" y=\"108\" class=\"m\">braking: P &lt; 0 (II, IV)</text><text x=\"600\" y=\"130\" class=\"m\">hoist: raise = I, lower = IV</text><text x=\"600\" y=\"152\" class=\"m\">train (forward): I, II</text><text x=\"600\" y=\"196\" class=\"m\">DC from AC, 4 quadrants:</text><text x=\"600\" y=\"218\" class=\"ac\">dual converter</text><text x=\"600\" y=\"240\" class=\"m\">1-φ full converter: I, IV</text><text x=\"600\" y=\"262\" class=\"m\">semiconverter: I only</text></svg>",
     "cap": "Four-quadrant operation (speed–torque plane)."
    },
    {
     "fig": "<svg viewBox=\"0 0 760 300\" width=\"760\"><path class=\"s\" d=\"M60 270 L420 270 M60 270 L60 40\"/><text x=\"380\" y=\"290\" class=\"m\">speed ω →</text><text x=\"66\" y=\"40\" class=\"m\">load torque</text><path class=\"sa\" d=\"M60 160 L68 160 L77 160 L86 160 L94 160 L102 160 L111 160 L120 160 L128 160 L136 160 L145 160 L154 160 L162 160 L170 160 L179 160 L188 160 L196 160 L204 160 L213 160 L222 160 L230 160 L238 160 L247 160 L256 160 L264 160 L272 160 L281 160 L290 160 L298 160 L306 160 L315 160 L324 160 L332 160 L340 160 L349 160 L358 160 L366 160 L374 160 L383 160 L392 160 L400 160\"/><path class=\"sg\" d=\"M60 270 L68 266 L77 261 L86 256 L94 252 L102 248 L111 243 L120 238 L128 234 L136 230 L145 225 L154 220 L162 216 L170 212 L179 207 L188 202 L196 198 L204 194 L213 189 L222 184 L230 180 L238 176 L247 171 L256 166 L264 162 L272 158 L281 153 L290 148 L298 144 L306 140 L315 135 L324 130 L332 126 L340 122 L349 117 L358 112 L366 108 L374 104 L383 99 L392 94 L400 90\"/><path class=\"sr\" d=\"M60 270 L68 270 L77 270 L86 269 L94 268 L102 267 L111 266 L120 264 L128 262 L136 260 L145 258 L154 256 L162 253 L170 250 L179 247 L188 243 L196 240 L204 236 L213 232 L222 227 L230 222 L238 218 L247 213 L256 207 L264 202 L272 196 L281 190 L290 183 L298 177 L306 170 L315 163 L324 156 L332 148 L340 141 L349 133 L358 125 L366 116 L374 107 L383 99 L392 89 L400 80\"/><path class=\"s d\" d=\"M60 70 L66 70 L71 70 L77 70 L83 70 L88 70 L94 70 L100 70 L105 70 L111 70 L117 70 L122 74 L128 90 L134 104 L139 116 L145 126 L151 135 L156 143 L162 150 L168 156 L173 162 L179 167 L185 172 L190 176 L196 180 L202 184 L207 187 L213 190 L219 193 L224 196 L230 198 L236 200 L241 202 L247 205 L253 206 L258 208 L264 210 L270 212 L275 213 L281 215 L287 216 L292 217 L298 219 L304 220 L309 221 L315 222 L321 223 L326 224 L332 225 L338 226 L343 227 L349 228 L355 228 L360 229 L366 230 L372 231 L377 231 L383 232 L389 233 L394 233 L400 234\"/><text x=\"300\" y=\"150\" class=\"ac\">constant</text><text x=\"340\" y=\"105\" class=\"m\">∝ ω</text><text x=\"380\" y=\"70\" class=\"rd\">∝ ω²</text><text x=\"150\" y=\"245\" class=\"m\">∝ 1/ω</text><text x=\"460\" y=\"60\" class=\"b\">Load torque types</text><text x=\"460\" y=\"86\" class=\"ac\">T constant: hoist, conveyor, crane</text><text x=\"460\" y=\"108\" class=\"m\">  P ∝ ω</text><text x=\"460\" y=\"130\" class=\"m\">T ∝ ω: calender, eddy brake</text><text x=\"460\" y=\"152\" class=\"rd\">T ∝ ω²: fan, centrifugal pump</text><text x=\"460\" y=\"174\" class=\"m\">  P ∝ ω³ (80 % speed ⇒ 51 % P)</text><text x=\"460\" y=\"196\" class=\"m\">T ∝ 1/ω (constant power):</text><text x=\"460\" y=\"218\" class=\"m\">  lathe, coiler, rolling mill</text></svg>",
     "cap": "Load torque–speed characteristics."
    },
    "★ **Fan/pump affinity laws**: flow ∝ N, head ∝ N², **power ∝ N³**. 80 % speed ⇒ 0.8³ = **51.2 %** power. Hence VFDs save large energy over throttling valves."
   ]
  ],
  [
   "Electric Drives",
   "Rating, duty and heating",
   [
    {
     "fig": "<svg viewBox=\"0 0 760 290\" width=\"760\"><path class=\"s\" d=\"M60 250 L400 250 M60 250 L60 30\"/><path class=\"s d\" d=\"M60 60 L380 60\"/><text x=\"300\" y=\"54\" class=\"m\">θ_final</text><path class=\"sr\" d=\"M60 250 L68 232 L75 216 L82 201 L90 187 L98 175 L105 164 L112 154 L120 145 L128 137 L135 130 L142 123 L150 117 L158 112 L165 107 L172 102 L180 98 L188 95 L195 91 L202 88 L210 86 L218 83 L225 81 L232 79 L240 77 L248 76 L255 74 L262 73 L270 72 L278 70 L285 69 L292 69 L300 68 L308 67 L315 66 L322 66 L330 65 L338 65 L345 64 L352 64 L360 63\"/><path class=\"sa d\" d=\"M60 60 L68 72 L75 82 L82 92 L90 102 L98 111 L105 119 L112 127 L120 135 L128 142 L135 148 L142 154 L150 160 L158 166 L165 171 L172 176 L180 180 L188 184 L195 188 L202 192 L210 196 L218 199 L225 202 L232 205 L240 208 L248 210 L255 213 L262 215 L270 217 L278 219 L285 221 L292 223 L300 224 L308 226 L315 227 L322 229 L330 230 L338 231 L345 232 L352 233 L360 234\"/><path class=\"sg d\" d=\"M135 250 L135 130 L60 130\"/><text x=\"128\" y=\"268\" class=\"m\">τ</text><text x=\"66\" y=\"124\" class=\"ac\">63.2 %</text><text x=\"300\" y=\"80\" class=\"rd\">heating</text><text x=\"230\" y=\"175\" class=\"ac\">cooling</text><text x=\"380\" y=\"270\" class=\"m\">t →</text><text x=\"66\" y=\"40\" class=\"m\">temperature rise θ</text><text x=\"440\" y=\"60\" class=\"b\">Motor heating and cooling</text><text x=\"440\" y=\"86\" class=\"m\">θ = θ_f (1 − e^(−t/τ))</text><text x=\"440\" y=\"108\" class=\"m\">cooling: θ = θ_i e^(−t/τ′)</text><text x=\"440\" y=\"132\" class=\"ac\">at t = τ: 63.2 %; at 4τ–5τ: ≈ final</text><text x=\"440\" y=\"156\" class=\"m\">τ′ (cooling) &gt; τ for self-ventilated</text><text x=\"440\" y=\"178\" class=\"m\">motors (no fan at rest)</text><text x=\"440\" y=\"202\" class=\"m\">rating set by insulation class</text><text x=\"440\" y=\"224\" class=\"m\">(B 130 °C, F 155 °C, H 180 °C)</text></svg>",
     "cap": "Heating and cooling curves of a motor."
    },
    [
     "Duty (IS/IEC)",
     "Meaning",
     "Example"
    ],
    [
     "**S1**",
     "**continuous** at constant load until thermal equilibrium",
     "pumps, fans, compressors"
    ],
    [
     "S2",
     "short-time (load, then rest to cool fully)",
     "valve actuators, sluice gates"
    ],
    [
     "**S3**",
     "**intermittent periodic** (identical run–rest cycles, starting negligible)",
     "**cranes, hoists**, lifts"
    ],
    [
     "S4/S5",
     "intermittent periodic with starting / with electric braking",
     "frequent-start machines"
    ],
    [
     "S6",
     "continuous periodic (load–no-load, no rest)",
     "machine tools"
    ],
    "★ For a varying load, rate the motor by the **RMS (equivalent) torque/current/power**: `T_rms = √(ΣT²t / Σt)`. 100 N·m for 10 s + 50 N·m for 30 s ⇒ √(175000/40) = **66.1 N·m**.",
    "★ Motor size is decided by **temperature rise** (insulation class), checked against **maximum torque** (overload capacity) and starting needs.",
    "★ **Load equalisation**: a **flywheel** with a motor whose speed **drops with load** (slip-ring IM with slip regulator, or cumulative-compound DC) supplies peak power for punch presses and rolling mills.",
    "Heating: `θ = θ_f(1 − e^(−t/τ))` ⇒ **63.2 % at τ, 86.5 % at 2τ**, ≈ final at 4–5τ. Cooling time constant > heating for self-ventilated motors (no fan when stopped).",
    "Motor efficiency classes (IS 12615 / IEC 60034-30): IE1 standard, IE2 high, **IE3 premium**, IE4 super-premium."
   ]
  ],
  [
   "Electric Drives",
   "Braking",
   [
    [
     "Method",
     "How",
     "Note"
    ],
    [
     "**Plugging** (reverse current)",
     "DC: reverse armature; IM: **swap two supply phases**",
     "quickest stop, most heat; must disconnect at zero speed"
    ],
    [
     "**Dynamic (rheostatic)**",
     "DC: armature disconnected and put across a resistor; IM: **DC injected into stator**",
     "energy dissipated in resistance (DC: braking resistor; IM DC injection: rotor circuit)"
    ],
    [
     "**Regenerative**",
     "machine runs as a generator and returns energy: DC when E_b > V; IM **above synchronous speed (slip negative)**",
     "**most efficient**; on a fixed supply it cannot bring the machine to rest (variable-supply drives can brake to near zero)"
    ],
    "★ Regenerative braking used in **electric trains, lifts, hoists, EVs** (downhill). ! A plain DC series motor cannot regenerate directly — its field must be separately excited or chopper-controlled. Plugging: IM slip becomes **2 − s**; DC current `I_a = (V + E_b)/(R_a + R_b)`. Mechanical brakes are still needed for holding."
   ]
  ],
  [
   "Electric Drives",
   "DC and induction motor drives",
   [
    {
     "fig": "<svg viewBox=\"0 0 760 290\" width=\"760\"><path class=\"s\" d=\"M60 250 L440 250 M60 250 L60 30\"/><path class=\"sr d\" d=\"M230 40 L230 250\"/><text x=\"200\" y=\"268\" class=\"rd\">base speed</text><path class=\"sa\" d=\"M60 90 L230 90 L230 90 L240 99 L250 107 L260 114 L270 120 L280 126 L290 132 L300 137 L310 141 L320 145 L330 149 L340 153 L350 156 L360 159 L370 162 L380 165 L390 168 L400 170 L410 172\"/><path class=\"sg\" d=\"M60 250 L230 90 L410 90\"/><text x=\"80\" y=\"82\" class=\"ac\">torque T (armature I constant)</text><text x=\"330\" y=\"82\" class=\"m\">power P</text><text x=\"350\" y=\"160\" class=\"ac\">T ∝ 1/ω</text><text x=\"80\" y=\"200\" class=\"m\">armature-voltage</text><text x=\"80\" y=\"218\" class=\"m\">control (V ↑)</text><text x=\"250\" y=\"200\" class=\"m\">field weakening</text><text x=\"250\" y=\"218\" class=\"m\">(φ ↓)</text><text x=\"460\" y=\"60\" class=\"b\">Separately excited DC drive</text><text x=\"460\" y=\"86\" class=\"m\">N ∝ (V − I_aR_a)/φ</text><text x=\"460\" y=\"110\" class=\"ac\">below base: constant torque</text><text x=\"460\" y=\"132\" class=\"ac\">above base: constant power</text><text x=\"460\" y=\"156\" class=\"m\">IM equivalent: V/f constant below</text><text x=\"460\" y=\"178\" class=\"m\">base; V fixed, f ↑ above base</text><text x=\"460\" y=\"202\" class=\"m\">(flux weakening)</text></svg>",
     "cap": "Speed-control regions of a separately excited DC drive."
    },
    "★ DC: **below base speed — armature-voltage control (constant torque)**; **above base — field weakening (constant power)**. Ward-Leonard (M-G set) was the classic method; now thyristor converters and choppers.",
    "★ AC-fed DC drives: 1-φ/3-φ semiconverter (quadrant I), full converter (I and IV), **dual converter — all four quadrants**. **Chopper drives**: battery vehicles, **DC traction/metro** with regenerative braking.",
    "★ IM speed control: **V/f (constant flux)** — constant torque below base; above base, V stays at rated and f rises (field weakening, constant power). Pole changing (2 speeds), rotor resistance (slip-ring, wasteful).",
    "★ **Stator voltage control** (AC voltage controller): suits **fans and pumps** (torque ∝ V², poor efficiency at low speed).",
    "★ Slip-power recovery (slip-ring IM): **static Kramer** — **below synchronous speed only** (rectifier–inverter returns slip power); **static Scherbius** — **below and above** synchronous speed (bidirectional converter/cycloconverter).",
    "★ **Vector (field-oriented) control**: controls flux and torque current components separately ⇒ DC-motor-like response. **DTC**: picks inverter states directly from torque and flux errors (hysteresis comparators).",
    "★ **Soft starter** (AC voltage controller): limits only starting current/torque, then bypassed. **VFD** (rectifier + DC link + IGBT PWM inverter): full speed control and energy saving.",
    "Other drives: synchronous motor with load-commutated inverter (large compressors), **BLDC** (fans, EVs, e-bikes), stepper (positioning). Indian Railways **WAG-9/WAP-7**: 3-phase IM traction motors with IGBT converters (Day 43)."
   ]
  ],
  [
   "Electric Drives",
   "Choice of motor",
   [
    [
     "Application",
     "Motor"
    ],
    [
     "Cranes, hoists, lifts",
     "slip-ring IM / DC series (high starting torque); VFD-fed squirrel cage now"
    ],
    [
     "Traction",
     "DC series (old), **3-phase IM with VFD** (modern)"
    ],
    [
     "Fans, pumps, compressors",
     "squirrel-cage IM (VFD for flow control)"
    ],
    [
     "Lathes, machine tools",
     "squirrel-cage IM / DC shunt"
    ],
    [
     "Punch press, shears",
     "slip-ring IM or cumulative-compound DC + flywheel"
    ],
    [
     "Constant speed, pf correction",
     "synchronous motor"
    ],
    [
     "Mixers, vacuum cleaners, tools",
     "universal motor"
    ],
    [
     "Paper/textile mills (precise speed)",
     "DC separately excited / vector-controlled IM"
    ]
   ]
  ],
  [
   "Electric Drives",
   "Questions likely in the exam",
   [
    "Q. Hoist lowering a load with the motor braking: quadrant? → **fourth**",
    "Q. Forward regenerative braking is in quadrant? → **second**",
    "Q. Fan load torque varies as? → **square of speed**",
    "Q. Fan speed reduced to 80 %. Power? → **51.2 %**",
    "Q. Stability condition of a motor–load system? → **dT_L/dω > dT_M/dω**",
    "Q. Most efficient braking? → **regenerative**",
    "Q. Quickest (most severe) braking? → **plugging**",
    "Q. IM regenerates when? → **rotor runs above synchronous speed (negative slip)**",
    "Q. DC drive above base speed uses? → **field weakening (constant power)**",
    "Q. Four-quadrant DC drive from AC needs? → **dual converter**",
    "Q. Slip-power recovery drive working above and below synchronous speed? → **static Scherbius**",
    "Q. Temperature rise after one heating time constant? → **63.2 % of final**",
    "Q. Duty class for cranes and hoists? → **S3 (intermittent periodic)**; S4/S5 if starting/braking losses matter",
    "Q. 100 N·m for 10 s and 50 N·m for 30 s. RMS torque? → **≈ 66.1 N·m**",
    "Q. Flywheel 2 kg·m² at 1500 rpm. KE? → **≈ 24.7 kJ**",
    "Q. 50 N·m at 3000 rpm. Power? → **≈ 15.7 kW**",
    "Q. Load 10 kg·m² through a 10 : 1 reduction gear. Inertia at motor shaft? → **0.1 kg·m²**",
    "Q. Soft starter vs VFD? → **soft starter limits starting current only; VFD controls speed**",
    "Q. IE3 class means? → **premium efficiency**",
    "Q. Fan takes 8 kW at 1200 rpm. Power at 900 rpm? → **3.375 kW**",
    "Q. Final temperature rise 50 °C, τ = 60 min. Rise after 60 min? → **≈ 31.6 °C** (after 120 min ≈ 43.2 °C)",
    "Q. 400 V, 50 Hz IM run at 25 Hz with constant V/f. Voltage? → **200 V**",
    "Q. Flywheel 10 kg·m² slows from 1000 to 900 rpm. Energy released? → **≈ 10.4 kJ**"
   ]
  ],
  [
   "Rajasthan GK",
   "Economy and Budget 2026–27",
   [
    "★ **Budget 2026–27**: presented **11 February 2026** by Deputy CM & Finance Minister **Diya Kumari**. Size about **₹6.11 lakh crore** (₹6,10,956 crore). Fiscal deficit **3.69 % of GSDP** (₹79,493 crore); revenue deficit ₹24,314 crore. Vision: **Viksit Rajasthan 2047**.",
    "Budget 2026–27 highlights: **Rajasthan State Testing Agency (RSTA)** for recruitment exams; **Mukhyamantri Yuva Swarojgar** — interest-free loans up to **₹10 lakh**; recruitment calendar for **1.25 lakh** government posts; continued **Mukhyamantri Jal Swavlamban Abhiyan 2.0** (launched in Budget 2024–25: 5 lakh structures in 20,000 villages, ₹11,200 crore); Lakhpati Didi loan limit ₹1.5 lakh; ≈ ₹29,400 crore power subsidy to keep tariffs unchanged.",
    "★ Previous budget **2025–26** (19 February 2025, Diya Kumari) — ≈ ₹5.37 lakh crore; Rajasthan's **first Green Budget**. A **separate agriculture budget** is presented with the main budget (since 2022).",
    "★ **Economic Review 2025–26**: GSDP ≈ **₹18.75 lakh crore** (current prices); real growth ≈ **8.7 %** (above India); per-capita income ≈ **₹2.02 lakh** (current). GSVA shares: **services ≈ 48 %**, industry ≈ 26.5 %, agriculture ≈ 25.7 %.",
    "★ Rajasthan ranks **1st** in area, **solar power**, mustard/rapeseed, bajra, guar, goat milk, camel population (total milk: **2nd**), and minerals such as zinc-lead, gypsum, marble (Days 7, 9, 11).",
    "Fiscal laws: Rajasthan FRBM Act 2005. State finance body: State Finance Commission (Art. 243I)."
   ]
  ],
  [
   "Rajasthan GK",
   "Welfare schemes",
   [
    [
     "Scheme",
     "Key fact"
    ],
    [
     "**Jan Aadhaar** (2019)",
     "**family-based ID** (replaced **Bhamashah** — launched 2008, relaunched 2014); DBT channel; **10-digit family ID**, 11-digit individual ID"
    ],
    [
     "**MAA Yojana** (Mukhyamantri Ayushman Arogya)",
     "renamed from **Chiranjeevi** (2024); cashless cover **₹25 lakh/family/year**"
    ],
    [
     "Mukhyamantri Nishulk Dawa / Jaanch",
     "free medicines from **2 October 2011**; free tests 2013"
    ],
    [
     "**Shri Annapurna Rasoi** (earlier Indira Rasoi)",
     "meal plate at **₹8**"
    ],
    [
     "**Lado Protsahan** (2024)",
     "**₹1.5 lakh** savings bond for a girl born in a government/JSY-approved institution (from 1 August 2024; raised from ₹1 lakh), in **7 instalments**; replaced **Rajshri**"
    ],
    [
     "**Palanhar**",
     "upbringing of **orphaned and other vulnerable children** by relatives/caregivers (monthly aid)"
    ],
    [
     "**Kali Bai Bhil Medhavi Chhatra Scooty**",
     "scooties for **meritorious girl students**"
    ],
    [
     "Mukhyamantri Kisan Samman Nidhi",
     "state top-up to PM-KISAN ⇒ farmers get **₹9,000/year** (from 2025–26)"
    ],
    [
     "**Gopal Credit Card** (2024)",
     "interest-free short-term loans (up to ₹1 lakh) to **cattle-rearing families**"
    ],
    [
     "Rajasthan Sampark",
     "grievance portal and helpline **181**"
    ],
    [
     "iStart Rajasthan (2017)",
     "start-up platform"
    ],
    [
     "150 Unit Nishulk Bijli, PM Surya Ghar, PM-KUSUM",
     "energy schemes — see Day 11"
    ],
    "★ Laws: **Rajasthan Guaranteed Delivery of Public Services Act 2011**; **Platform-Based Gig Workers Act 2023 (first state)**; **Minimum Guaranteed Income Act 2023** (125 days' work + pension); Right to Health Act (2022 Bill, enacted 2023; Day 38)."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Who presented Rajasthan's Budget 2026–27? → **Diya Kumari**",
    "Q. Size of Budget 2026–27? → **≈ ₹6.11 lakh crore**",
    "Q. Rajasthan's first Green Budget was for? → **2025–26**",
    "Q. MAA Yojana was earlier called? → **Chiranjeevi Swasthya Bima Yojana**",
    "Q. MAA Yojana cover per family per year? → **₹25 lakh**",
    "Q. Annapurna Rasoi plate costs? → **₹8**",
    "Q. Lado Protsahan amount? → **₹1.5 lakh in 7 instalments**",
    "Q. Lado Protsahan replaced? → **Rajshri Yojana**",
    "Q. Jan Aadhaar replaced? → **Bhamashah Yojana**",
    "Q. Rajasthan Sampark helpline? → **181**",
    "Q. First state with a gig-workers welfare law? → **Rajasthan (2023)**",
    "Q. Gopal Credit Card is for? → **cattle-rearing families (interest-free loans)**"
   ]
  ]
 ]
});
