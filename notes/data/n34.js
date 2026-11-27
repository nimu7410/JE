N(34, {
 "t": "Control Systems II: Stability & Frequency Response",
 "b": "Rajasthan: Painting Schools",
 "mock": 34,
 "asked": [
  "**Control: 13 questions in 2013** (Rajasthan JEn): Routh, root locus, Bode, Nyquist",
  "SSC JE: pole locations and stability, Routh array range of K, root-locus rules (starts at poles, ends at zeros, asymptotes, breakaway), gain/phase margin, Bode slopes, Nyquist encirclement, lead/lag compensators, state-space basics",
  "Rajasthan GK: Bani Thani (Kishangarh), Mewar (Chawand), Bundi–Kota styles"
 ],
 "likely": [
  "Range of K for stability by Routh",
  "Number of asymptotes / centroid of root locus",
  "GM and PM conditions for stability",
  "Painting school ↔ features/artists: Kishangarh – Bani Thani – Nihal Chand"
 ],
 "s": [
  [
   "Control Systems",
   "Stability and Routh–Hurwitz",
   [
    {
     "fig": "<svg viewBox=\"0 0 840 210\" width=\"840\"><path class=\"fs\" d=\"M40 20 L200 20 L200 190 L40 190 Z\"/><path class=\"fp\" d=\"M200 20 L360 20 L360 190 L200 190 Z\"/><path class=\"s\" d=\"M40 105 L360 105 M200 20 L200 190\"/><text x=\"364\" y=\"109\" class=\"m\">σ</text><text x=\"206\" y=\"30\" class=\"m\">jω</text><text x=\"100\" y=\"42\" text-anchor=\"middle\" class=\"ac b\">stable</text><text x=\"100\" y=\"58\" text-anchor=\"middle\" class=\"m\">left half-plane</text><text x=\"280\" y=\"60\" text-anchor=\"middle\" class=\"rd b\">unstable</text><text x=\"280\" y=\"78\" text-anchor=\"middle\" class=\"m\">right half-plane</text><text x=\"206\" y=\"150\" class=\"m\">on jω axis:</text><text x=\"206\" y=\"166\" class=\"m\">marginal (oscillates)</text><circle class=\"fa\" cx=\"160\" cy=\"135\" r=\"4\"/><circle class=\"fa\" cx=\"160\" cy=\"75\" r=\"4\"/><circle class=\"fr\" cx=\"320\" cy=\"125\" r=\"4\"/><text x=\"400\" y=\"50\" class=\"b\">Routh–Hurwitz</text><text x=\"400\" y=\"72\" class=\"m\">all coefficients present and same sign (necessary)</text><text x=\"400\" y=\"92\" class=\"m\">sign changes in first column = roots in RHP</text><text x=\"400\" y=\"112\" class=\"m\">row of zeros ⇒ symmetric roots (use auxiliary eqn)</text><text x=\"400\" y=\"140\" class=\"ac\">s³ + a s² + b s + c: stable if a, b, c &gt; 0 and ab &gt; c</text><text x=\"400\" y=\"162\" class=\"m\">s³ + 2s² + 3s + K: stable for 0 &lt; K &lt; 6</text></svg>",
     "cap": "Where the closed-loop poles lie decides stability."
    },
    "★ **Stable**: all closed-loop poles in the **left half** of the s-plane. Poles on the jω axis (non-repeated) ⇒ **marginally stable** (sustained oscillation). Any pole in the RHP ⇒ unstable.",
    "★ Routh: number of **sign changes in the first column = number of RHP roots**. A whole row of zeros ⇒ roots symmetric about the origin (find them from the auxiliary equation, e.g. ±jω ⇒ oscillation frequency).",
    "Zero only in the first column ⇒ replace by small ε and continue.",
    "★ `s³ + 3s² + 2s + K`: stable for **0 < K < 6** (oscillates at ω = √2 at K = 6). `s⁴ + 2s³ + 3s² + 4s + 5` ⇒ 2 sign changes ⇒ **2 RHP roots**.",
    "★ `s³ + 2s² + 3s + K`: stable for **0 < K < 6**; at K = 6 it oscillates at ω = √3 rad/s.",
    "BIBO stability: every bounded input gives a bounded output."
   ]
  ],
  [
   "Control Systems",
   "Root locus",
   [
    "★ Locus starts at **open-loop poles (K = 0)** and ends at **open-loop zeros (K = ∞)** or at infinity. Number of branches = number of poles (P).",
    "★ Real-axis segments lie to the **left of an odd number** of poles + zeros. Locus is symmetric about the real axis.",
    "★ Asymptotes: number `= P − Z`; angles `(2k + 1)180°/(P − Z)`; centroid `σ = (Σpoles − Σzeros)/(P − Z)`.",
    "★ Example: `K/(s(s + 2)(s + 4))`: 3 asymptotes at 60°, 180°, 300°; centroid (0 − 2 − 4)/3 = **−2**. With a zero at −1: centroid (−6 + 1)/2 = **−2.5**.",
    "Breakaway points from `dK/ds = 0`; jω-axis crossing from Routh. Rule of thumb: adding an LHP pole pushes the locus right (less stable); adding an **LHP zero** pulls it left (more stable). Angle condition ∠GH = (2k + 1)180°; magnitude K = 1/|G₀H|."
   ]
  ],
  [
   "Control Systems",
   "Frequency response, Bode and Nyquist",
   [
    {
     "fig": "<svg viewBox=\"0 0 760 230\" width=\"760\"><path class=\"s\" d=\"M60 20 L60 210 M60 80 L420 80 M60 160 L420 160\"/><path class=\"sa\" d=\"M60 40 L200 80 L420 150\"/><text x=\"64\" y=\"34\" class=\"ac\">|GH| dB</text><text x=\"426\" y=\"84\" class=\"m\">0 dB</text><path class=\"sr\" d=\"M60 110 Q200 140 300 190 L420 205\"/><text x=\"64\" y=\"104\" class=\"rd\">phase</text><text x=\"426\" y=\"164\" class=\"m\">−180°</text><path class=\"s d\" d=\"M200 80 L200 210\"/><text x=\"196\" y=\"226\" text-anchor=\"middle\" class=\"m\">gain crossover</text><path class=\"s d\" d=\"M276 20 L276 210\"/><text x=\"300\" y=\"226\" class=\"m\">phase crossover</text><path class=\"sg\" d=\"M200 160 L200 140\"/><text x=\"206\" y=\"150\" class=\"ac\">PM</text><path class=\"sg\" d=\"M276 80 L276 104\"/><text x=\"282\" y=\"98\" class=\"ac\">GM</text><text x=\"470\" y=\"50\" class=\"b\">Stability margins</text><text x=\"470\" y=\"74\" class=\"m\">GM = −|GH| (dB) at phase crossover</text><text x=\"470\" y=\"94\" class=\"m\">PM = 180° + ∠GH at gain crossover</text><text x=\"470\" y=\"122\" class=\"ac\">stable: GM &gt; 0 dB and PM &gt; 0°</text><text x=\"470\" y=\"150\" class=\"m\">slopes: each pole −20 dB/dec, each zero +20</text><text x=\"470\" y=\"170\" class=\"m\">pole at origin: −20 dB/dec through all ω</text></svg>",
     "cap": "Gain margin and phase margin on a Bode plot."
    },
    "★ Corner frequencies: each LHP pole adds −20 dB/decade beyond its corner (phase −45° at the corner, → −90°); each LHP zero +20 dB/decade (+45° → +90°). `1/s` ⇒ −20 dB/dec through all ω, crossing 0 dB at ω = 1.",
    "★ GM = 1/|GH| at phase crossover (|GH| = 0.25 ⇒ GM = 4 = **12 dB**). PM ≈ 100ζ (for ζ < 0.7). Transport lag `e^{−sT}`: gain 1, phase −ωT.",
    "★ For a **minimum-phase** system: stable if **GM > 0 dB and PM > 0°**. Typical good design: PM 30–60°, GM 6–10 dB.",
    "★ **Nyquist criterion**: `Z = P − N` (N = anticlockwise encirclements of −1 + j0; P = open-loop RHP poles). For stability Z = 0. If P = 0: the plot must **not encircle −1**.",
    "★ Resonant peak `M_r = 1/(2ζ√(1 − ζ²))` (ζ < 0.707); resonant frequency `ω_r = ω_n√(1 − 2ζ²)`; bandwidth ↑ ⇒ faster response.",
    "★ Corner frequency of `1/(1 + sT)` is **ω = 1/T** (1/(1 + 0.1s) ⇒ **10 rad/s**). A double pole (or `1/s²`) falls at **−40 dB/decade**.",
    "★ **Minimum-phase** system: **no poles or zeros in the right half-plane**. Polar plot of `1/(s(1 + sT))` starts at ∞ along **−90°** (ω → 0) and ends at the origin along −180°.",
    "Polar plot, Nichols chart, M and N circles: other frequency-domain tools."
   ]
  ],
  [
   "Control Systems",
   "Compensators and state space",
   [
    [
     "Compensator",
     "Transfer function",
     "Effect"
    ],
    [
     "**Lead**",
     "(s + z)/(s + p), z < p",
     "adds phase lead; **improves speed and stability margin** (like PD); raises bandwidth; φ_max = sin⁻¹[(1 − α)/(1 + α)] (α = 1/3 ⇒ 30°)"
    ],
    [
     "**Lag**",
     "(s + z)/(s + p), z > p",
     "**improves steady-state accuracy** (like PI); lowers bandwidth"
    ],
    [
     "Lead–lag",
     "both",
     "both effects"
    ],
    "★ State space: `ẋ = Ax + Bu`, `y = Cx + Du`; **TF = C(sI − A)⁻¹B + D**; poles = eigenvalues of A (A = [[0, 1], [−2, −3]] ⇒ −1, −2). State-transition matrix `Φ(t) = e^{At} = L⁻¹[(sI − A)⁻¹]`. Controllability (Kalman) and observability tests: the system is controllable if **rank [B AB … Aⁿ⁻¹B] = n**, observable if rank [C; CA; …] = n."
   ]
  ],
  [
   "Control Systems",
   "Questions likely in the exam",
   [
    "Q. A system is stable when all closed-loop poles are? → **in the left half of the s-plane**",
    "Q. Poles on the jω axis (simple) give? → **marginal stability (sustained oscillation)**",
    "Q. Sign changes in Routh's first column indicate? → **number of RHP roots**",
    "Q. s³ + 2s² + 3s + K = 0 stable for? → **0 < K < 6**",
    "Q. Root locus starts at? → **open-loop poles**; ends at → **open-loop zeros/infinity**",
    "Q. K/(s(s + 2)(s + 4)): number of asymptotes and centroid? → **3, −2**",
    "Q. Adding an LHP zero to GH generally makes the system? → **more stable**",
    "Q. Slope of a Bode plot for a pole at origin? → **−20 dB/decade**",
    "Q. Stable minimum-phase system needs? → **GM > 0 dB and PM > 0°**",
    "Q. Nyquist: P = 0. Stability condition? → **no encirclement of −1 + j0**",
    "Q. Lead compensator improves? → **transient response and stability margin**",
    "Q. Lag compensator improves? → **steady-state accuracy**",
    "Q. TF from state space? → **C(sI − A)⁻¹B + D**",
    "Q. Poles of a state-space system are? → **eigenvalues of A**",
    "Q. Resonant peak becomes 1 (no peak) when ζ ≥ ? → **0.707**",
    "Q. Corner frequency of 1/(1 + 0.1s)? → **10 rad/s**",
    "Q. Minimum-phase system has? → **no poles/zeros in the RHP**"
   ]
  ],
  [
   "Rajasthan GK",
   "Painting schools",
   [
    "Four main schools: **Mewar, Marwar, Dhundhar, Hadoti**.",
    [
     "School / sub-school",
     "Key features",
     "Patron / artist"
    ],
    [
     "**Mewar** (Udaipur)",
     "oldest; bright red-yellow; *Shravak Pratikraman Sutra Churni* (1260, Ahar) is the earliest dated work",
     "Sahibdin (Ragmala, Ramayana) under Jagat Singh I"
    ],
    [
     "Chawand",
     "Mewar sub-school begun in Pratap's time",
     "Nisardin (Ragmala, 1605 — Amar Singh I's reign)"
    ],
    [
     "**Nathdwara**",
     "Shrinathji pichhwai paintings, banana-leaf backgrounds",
     "Pushti marg"
    ],
    [
     "**Kishangarh**",
     "**Bani Thani** ('Mona Lisa of India'), long eyes, curved nose",
     "**Sawant Singh (Nagaridas)**, artist **Nihal Chand**; Eric Dickinson & Karl Khandalavala publicised it"
    ],
    [
     "Marwar (Jodhpur)",
     "bold colours, heroes, yellow tones",
     "Man Singh's era: Nath themes"
    ],
    [
     "Bikaner",
     "Mughal influence; Usta artists (gold work)",
     "Ali Raza, Ruknuddin"
    ],
    [
     "Jaipur (Amer)",
     "Mughal-style portraits, large frescoes",
     "Sawai Pratap Singh's era; Sahibram"
    ],
    [
     "**Bundi**",
     "lush nature, animals, rain scenes (Ragmala); **Chitrashala** murals",
     "Rao Ummed Singh built the Chitrashala"
    ],
    [
     "Kota",
     "**hunting scenes**",
     "—"
    ],
    [
     "Alwar",
     "Mughal + Rajput, Vashli; Baldev, Dalchand",
     "Vinay Singh"
    ],
    "★ Remember: Bani Thani – Kishangarh – Nihal Chand – Sawant Singh; hunting – Kota; Pichhwai – Nathdwara; Phad (scroll) – Shahpura (Bhilwara, Joshi family: **Shrilal Joshi, Padma Shri**).",
    "! **Kangra** is a Pahari (Himachal) school, not Rajasthani. Folk art: **Mandana** (floor/wall designs with chalk and geru), **Sanjhi** (cow-dung/flower motifs made during **Pitru Paksha**). Modern painter: **Ram Gopal Vijayvargiya** (Padma Shri)."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. 'Bani Thani' belongs to which school? → **Kishangarh**",
    "Q. Painter of Bani Thani? → **Nihal Chand**",
    "Q. 'Mona Lisa of India'? → **Bani Thani**",
    "Q. Hunting scenes are typical of? → **Kota school**",
    "Q. Pichhwai paintings are from? → **Nathdwara**",
    "Q. Phad painting centre? → **Shahpura (Bhilwara)**",
    "Q. Earliest dated Mewar painting? → **Shravak Pratikraman Sutra Churni (1260)**",
    "Q. Chawand school began in? → **Maharana Pratap's period (painter Nisardin)**",
    "Q. Pen-name of Kishangarh's Sawant Singh? → **Nagaridas**",
    "Q. Which of these is NOT a Rajasthani school: Bundi, Kota, Kangra, Kishangarh? → **Kangra**"
   ]
  ]
 ]
});
