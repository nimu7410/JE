N(45, {
 "t": "Estimation, Costing & Wiring",
 "b": "Maths II: Class XII (algebra, trigonometry, mensuration, calculus, probability, matrices, statistics) + mixed Rajasthan GK",
 "mock": 45,
 "asked": [
  "SSC JE (every year 2–4 Q): types of wiring and their comparison, points per sub-circuit, rating assumptions, conduit space factor, MCB types, staircase/godown wiring, tests of an installation, estimate of energy and poles",
  "AVVNL Maths 8 Q: Class XII level — derivatives/integrals, probability, trigonometry values, mensuration, matrices/determinants, statistics, P&C",
  "Mixed Rajasthan GK in mocks: Census share, Guru Shikhar, Gogunda coronation, Pratapgarh 2008, Dausa 1991"
 ],
 "likely": [
  "Cheapest/costliest/safest wiring; max points and load of a lighting sub-circuit",
  "Energy bill of a house; number of poles on a line; cost with labour % and contingency",
  "x + 1/x identities, Heron's formula, cone/cylinder volumes, d/dx and ∫ basics, dice/card probability"
 ],
 "s": [
  [
   "Estimation & Wiring",
   "Wiring systems",
   [
    [
     "System",
     "Feature",
     "Use"
    ],
    [
     "**Cleat**",
     "**cheapest**, quick, open — poor look and protection",
     "**temporary** (functions, construction sites)"
    ],
    [
     "Wooden casing–capping",
     "old, fire risk",
     "obsolete"
    ],
    [
     "**Batten (CTS/TRS)**",
     "PVC/tough-rubber sheathed cable on wooden batten; cheap, neat",
     "domestic, offices (old practice)"
    ],
    [
     "Lead-sheathed / armoured",
     "mechanical protection, damp-proof",
     "damp places, underground runs"
    ],
    [
     "**Conduit (surface / concealed)**",
     "**safest, longest life, costliest** (concealed best looking); steel conduit also earth path",
     "modern buildings, workshops"
    ],
    "★ Cost order: **cleat < batten < casing–capping < lead-sheathed < surface conduit < concealed conduit**.",
    "★ **Conduit space factor ≤ 40 %** (cable area ÷ conduit area). PVC conduit needs a separate earth wire; steel conduit must be electrically continuous and earthed.",
    "★ Special circuits: **staircase** (two 2-way switches), **godown wiring** (each lamp ahead switches on as the one behind goes off — one lamp at a time); **tunnel wiring** (keeps at least two lamps lit), master switch, hostel wiring.",
    {
     "fig": "<svg viewBox=\"0 0 800 210\" width=\"800\"><text x=\"20\" y=\"54\" class=\"m\">L</text><path class=\"s\" d=\"M40 50 L120 50\"/><circle class=\"fi\" cx=\"120\" cy=\"50\" r=\"4\"/><path class=\"sa\" d=\"M120 50 L170 35\"/><circle class=\"fi\" cx=\"180\" cy=\"30\" r=\"4\"/><circle class=\"fi\" cx=\"180\" cy=\"80\" r=\"4\"/><path class=\"s\" d=\"M184 30 L420 30 M184 80 L420 80\"/><circle class=\"fi\" cx=\"424\" cy=\"30\" r=\"4\"/><circle class=\"fi\" cx=\"424\" cy=\"80\" r=\"4\"/><path class=\"sa\" d=\"M484 50 L432 34\"/><circle class=\"fi\" cx=\"484\" cy=\"50\" r=\"4\"/><path class=\"s\" d=\"M484 50 L560 50 L560 110\"/><circle class=\"fs\" cx=\"560\" cy=\"130\" r=\"20\"/><path class=\"s\" d=\"M546 116 L574 144 M574 116 L546 144\"/><path class=\"s\" d=\"M560 150 L560 180 L40 180\"/><text x=\"20\" y=\"184\" class=\"m\">N</text><text x=\"120\" y=\"110\" class=\"m\">2-way switch S1</text><text x=\"120\" y=\"128\" class=\"m\">(ground floor)</text><text x=\"400\" y=\"110\" class=\"m\">2-way switch S2</text><text x=\"400\" y=\"128\" class=\"m\">(first floor)</text><text x=\"600\" y=\"60\" class=\"b\">Staircase wiring</text><text x=\"600\" y=\"86\" class=\"m\">lamp ON when both</text><text x=\"600\" y=\"104\" class=\"m\">switches on same wire</text><text x=\"600\" y=\"128\" class=\"ac\">= XNOR logic</text><text x=\"600\" y=\"152\" class=\"m\">two strap wires</text><text x=\"600\" y=\"170\" class=\"m\">between switches</text></svg>",
     "cap": "Staircase wiring (two-way control)."
    },
    "Wire sizes (copper): **1.5 mm²** for lighting, **2.5 mm²** for 6/16 A socket circuits, **4 mm²** and above for heavy power (AC, geyser). Earth continuity conductor sized per IS 3043."
   ]
  ],
  [
   "Estimation & Wiring",
   "Rules for installation (IS 732 / NEC practice)",
   [
    {
     "fig": "<svg viewBox=\"0 0 860 260\" width=\"860\"><text x=\"10\" y=\"60\" class=\"m\">pole</text><path class=\"s\" d=\"M40 70 L60 70\"/><rect class=\"fp\" x=\"60\" y=\"50\" width=\"90\" height=\"40\" rx=\"4\"/><text x=\"105.0\" y=\"75\" text-anchor=\"middle\" class=\"m\">cut-out</text><path class=\"s\" d=\"M150 70 L170 70\"/><rect class=\"fs\" x=\"170\" y=\"50\" width=\"90\" height=\"40\" rx=\"4\"/><text x=\"215.0\" y=\"75\" text-anchor=\"middle\" class=\"m\">kWh meter</text><path class=\"s\" d=\"M260 70 L280 70\"/><rect class=\"fp\" x=\"280\" y=\"50\" width=\"110\" height=\"40\" rx=\"4\"/><text x=\"335.0\" y=\"75\" text-anchor=\"middle\" class=\"m\">main DP MCB</text><path class=\"s\" d=\"M390 70 L410 70\"/><rect class=\"fs\" x=\"410\" y=\"50\" width=\"100\" height=\"40\" rx=\"4\"/><text x=\"460.0\" y=\"75\" text-anchor=\"middle\" class=\"m\">RCCB 30 mA</text><path class=\"s\" d=\"M510 70 L530 70\"/><rect class=\"fp\" x=\"530\" y=\"50\" width=\"90\" height=\"40\" rx=\"4\"/><text x=\"575.0\" y=\"75\" text-anchor=\"middle\" class=\"m\">DB</text><path class=\"s\" d=\"M575 90 L575 120 M620 70 L660 70 L660 175 M575 120 L700 120\"/><rect class=\"fp\" x=\"700\" y=\"100\" width=\"150\" height=\"40\" rx=\"4\"/><text x=\"775.0\" y=\"125\" text-anchor=\"middle\" class=\"m\">lighting ≤ 10 pts</text><path class=\"s\" d=\"M660 160 L700 160\"/><rect class=\"fp\" x=\"700\" y=\"155\" width=\"150\" height=\"40\" rx=\"4\"/><text x=\"775.0\" y=\"180\" text-anchor=\"middle\" class=\"m\">power ≤ 2 outlets</text><path class=\"sg\" d=\"M330 90 L330 200 M560 90 L560 200 M300 200 L600 200\"/><path class=\"sg\" d=\"M440 200 L440 220 M425 220 L455 220 M430 226 L450 226\"/><text x=\"465\" y=\"228\" class=\"ac\">earth electrode (2 pits)</text><text x=\"60\" y=\"130\" class=\"b\">Domestic installation</text><text x=\"60\" y=\"154\" class=\"m\">supplier: cut-out + meter (sealed)</text><text x=\"60\" y=\"176\" class=\"m\">consumer: main switch → RCCB → DB</text><text x=\"60\" y=\"198\" class=\"m\">sub-circuits each with its MCB</text></svg>",
     "cap": "Single-line layout of a domestic installation."
    },
    "★ **Lighting sub-circuit** (classic exam rule): max **10 points** (lights + fans + 6 A sockets) **and 800 W**. **Power sub-circuit**: max **2 outlets (16 A) and 3000 W**. (CPWD 2023 allows up to 20 light/fan points per 800 W circuit.) Fuse and switches always in the **phase**, never the neutral alone; protection rule **I_b ≤ I_n ≤ I_z**. Separate circuits for lighting and power.",
    "★ Assumed loads when not known: **light point 60 W, fan 60 W, 6 A socket 100 W**; 16 A socket 1000 W.",
    "★ Heights: switchboards ≈ **1.3 m** above floor; **ceiling fan blades ≥ 2.4 m** above floor; brackets ≈ 2–2.5 m. Switches always in the **phase (live) wire** (polarity).",
    "★ **MCB curves**: **B** (trips 3–5 × I_n) — lighting/resistive; **C** (5–10 ×) — motors, inductive; **D** (10–20 ×) — transformers, high inrush. **RCCB** detects leakage (30 mA) but gives **no overload protection**; **RCBO** = RCCB + MCB.",
    "★ Tests before energising: **insulation resistance** (between conductors and to earth, 500 V DC megger; ≥ 1 MΩ), **polarity**, **earth continuity**, **earth electrode resistance**.",
    "No. of lighting sub-circuits = larger of (load ÷ 800 W) and (points ÷ 10), rounded up. Codes: **IS 732** (wiring), **IS 3043** (earthing), IS 694 (PVC cables). Voltage drop from supply terminals to any point: older rule 2 % + 1 V; current practice ≈ 3 % (lighting). Service connection: overhead (GI bearer wire) or underground cable to the cut-out and meter."
   ]
  ],
  [
   "Estimation & Wiring",
   "Estimating and costing",
   [
    "★ Steps: **(1)** layout and quantities (wire length from the plan + **10–15 % wastage**) → **(2)** material cost at schedule of rates → **(3)** labour (≈ 10–25 % of material or per point) → **(4)** contingencies ≈ **5 %** → **(5)** overheads/profit. Abstract of cost = total.",
    "★ Worked: material ₹40,000, labour 20 % ⇒ ₹48,000; contingency 5 % ⇒ **₹50,400**.",
    "★ **Number of poles** = ceil(route length ÷ span) **+ 1** (1 km at 50 m span ⇒ **21**). Typical spans: LT ≈ 40–60 m, 11 kV ≈ 60–100 m.",
    "★ Energy: 5 tubes × 40 W × 6 h + 3 fans × 60 W × 10 h = 3 kWh/day ⇒ **90 kWh** in a 30-day month. 3 kW at 230 V, unity pf ⇒ **13 A** ⇒ 2.5 mm² Cu on a 16 A circuit.",
    "Line materials: poles (PCC/steel tubular/rail), cross-arms, pin/disc insulators, ACSR conductor (sag allowance ≈ 1–2 %), stays with stay insulators, guarding at crossings, earthing, LA, DO fuse."
   ]
  ],
  [
   "Estimation & Wiring",
   "Questions likely in the exam",
   [
    "Q. Cheapest wiring for temporary use? → **cleat wiring**",
    "Q. Safest and costliest wiring? → **concealed conduit**",
    "Q. Space factor of a conduit should not exceed? → **40 %**",
    "Q. Max points on a lighting sub-circuit? → **10 (or 800 W)**",
    "Q. Max load on a power sub-circuit? → **3000 W (2 outlets)**",
    "Q. Rating assumed for a fan point? → **60 W**",
    "Q. Minimum height of fan blades above floor? → **2.4 m**",
    "Q. Switch should be placed in? → **phase (live) wire**",
    "Q. Two-way control of a lamp from two places? → **staircase wiring**",
    "Q. MCB for motor circuits? → **C-curve**",
    "Q. Device that gives no overload protection? → **RCCB**",
    "Q. 1 km LT line at 50 m span. Poles? → **21**",
    "Q. 5 × 40 W tubes for 6 h and 3 × 60 W fans for 10 h daily. Monthly energy? → **90 kWh**",
    "Q. Material ₹40,000 + 20 % labour + 5 % contingency? → **₹50,400**",
    "Q. Test to check that switches are in the phase wire? → **polarity test**"
   ]
  ],
  [
   "Maths",
   "Algebra and numbers",
   [
    "★ `x + 1/x = a` ⇒ `x² + 1/x² = a² − 2`, `x³ + 1/x³ = a³ − 3a` (a = 4 ⇒ 14, 52). `(a + b)² = a² + 2ab + b²`; `a³ + b³ = (a + b)(a² − ab + b²)`; if a + b + c = 0 then a³ + b³ + c³ = 3abc.",
    "★ Quadratic `ax² + bx + c = 0`: sum of roots −b/a, product c/a; real equal roots if b² = 4ac.",
    "★ Logs: log(ab) = log a + log b; log aⁿ = n log a; log_a a = 1; log 1 = 0. Complex: i² = −1, i⁴ = 1.",
    "★ AP: `Tₙ = a + (n − 1)d`, `Sₙ = n/2 (2a + (n − 1)d)`. GP: `Tₙ = arⁿ⁻¹`, `Sₙ = a(1 − rⁿ)/(1 − r)`, `S∞ = a/(1 − r)` for |r| < 1. **Σn = n(n + 1)/2**, Σn² = n(n + 1)(2n + 1)/6, Σn³ = [n(n + 1)/2]²."
   ]
  ],
  [
   "Maths",
   "Trigonometry",
   [
    [
     "θ",
     "0°",
     "30°",
     "45°",
     "60°",
     "90°"
    ],
    [
     "sin",
     "0",
     "1/2",
     "1/√2",
     "√3/2",
     "1"
    ],
    [
     "cos",
     "1",
     "√3/2",
     "1/√2",
     "1/2",
     "0"
    ],
    [
     "tan",
     "0",
     "1/√3",
     "1",
     "√3",
     "undefined (∞)"
    ],
    "★ `sin²θ + cos²θ = 1`; `sec²θ − tan²θ = 1`; `cosec²θ − cot²θ = 1`. sin(90° − θ) = cos θ. **sin 2A = 2 sin A cos A**; **cos 2A = cos²A − sin²A = 2cos²A − 1** (cos A = 4/5 ⇒ cos 2A = 7/25). sin 45° × cos 45° = **1/2**.",
    "Heights and distances: tan θ = height ÷ base (angle of elevation 45° ⇒ height = distance; 60° ⇒ h = √3 × d)."
   ]
  ],
  [
   "Maths",
   "Mensuration",
   [
    [
     "2-D figure",
     "Area",
     "Perimeter"
    ],
    [
     "Rectangle",
     "lb (diagonal √(l² + b²))",
     "2(l + b)"
    ],
    [
     "Square",
     "a² = d²/2",
     "4a"
    ],
    [
     "Triangle",
     "½bh; Heron `√(s(s−a)(s−b)(s−c))`",
     "a + b + c"
    ],
    [
     "Equilateral triangle",
     "**(√3/4)a²** (a = 4 ⇒ 4√3)",
     "3a"
    ],
    [
     "Circle / semicircle",
     "πr² / πr²/2",
     "2πr / πr + 2r"
    ],
    [
     "Rhombus / trapezium",
     "½d₁d₂ / ½(a + b)h",
     "—"
    ],
    "Solids:",
    [
     "3-D solid",
     "Volume",
     "Curved / total surface"
    ],
    [
     "Cube / cuboid",
     "a³ / lbh",
     "6a² / 2(lb + bh + hl)"
    ],
    [
     "Cylinder",
     "πr²h",
     "2πrh / 2πr(r + h)"
    ],
    [
     "Cone",
     "⅓πr²h",
     "πrl (l = √(r² + h²)) / πr(l + r)"
    ],
    [
     "Sphere / hemisphere",
     "⁴⁄₃πr³ / ⅔πr³",
     "4πr² / 3πr²"
    ],
    "★ Triangle 13, 14, 15 ⇒ s = 21 ⇒ area **84**. Cone r = 7, h = 24 ⇒ l = 25, CSA **550**, volume **1232** (π = 22/7)."
   ]
  ],
  [
   "Maths",
   "Calculus",
   [
    [
     "f(x)",
     "d/dx",
     "∫ f dx"
    ],
    [
     "xⁿ",
     "nxⁿ⁻¹",
     "xⁿ⁺¹/(n + 1) + C (n ≠ −1)"
    ],
    [
     "1/x",
     "**−1/x²**",
     "ln|x|"
    ],
    [
     "eˣ",
     "eˣ",
     "eˣ"
    ],
    [
     "sin x",
     "cos x",
     "−cos x"
    ],
    [
     "cos x",
     "−sin x",
     "sin x"
    ],
    [
     "tan x",
     "sec²x",
     "ln|sec x|"
    ],
    [
     "ln x",
     "1/x",
     "x ln x − x"
    ],
    "★ Product rule `(uv)′ = u′v + uv′` (d/dx x²eˣ = eˣ(x² + 2x)); chain rule. lim_{x→0} sin x / x = **1**. ∫₀^{π/2} cos x dx = **1**; ∫₀¹ (2x + 3) dx = **4**; ∫ 1/(1 + x²) dx = tan⁻¹x + C (add + C to every indefinite integral); ∫ x eˣ dx = (x − 1)eˣ + C (by parts); ∫ e^(2x) dx = e^(2x)/2 + C.",
    "★ Maxima/minima: f′(x) = 0 gives critical points (x³ − 3x ⇒ **x = ±1**); f″ < 0 ⇒ maximum, f″ > 0 ⇒ minimum. Slope of tangent = f′(x).",
    "Differential equations: **order** = highest derivative; **degree** = power of that derivative (after removing radicals). Variable separable; linear `dy/dx + Py = Q` with integrating factor e^{∫P dx}."
   ]
  ],
  [
   "Maths",
   "Probability, P&C, matrices, statistics",
   [
    "★ P(E) = favourable/total (equally likely outcomes). Conditional `P(A|B) = P(A∩B)/P(B)`. Not getting a 6 on a die = **5/6**. Two dice: 36 outcomes; sum 7 in 6 ways ⇒ 1/6. Cards: 52, 4 suits, 12 face cards, 4 aces.",
    "★ P(at least one) = 1 − P(none). Independent: P(A∩B) = P(A)P(B). Without replacement: 5 red + 3 green, two red ⇒ (5/8)(4/7) = **5/14**. Leap year with 53 Sundays = **2/7**. Two aces without replacement = (4/52)(3/51) = **1/221**. P(king or heart) = (4 + 13 − 1)/52 = **4/13**. Mutually exclusive: P(A or B) = P(A) + P(B).",
    "★ **nPr = n!/(n − r)!**, **nCr = n!/(r!(n − r)!)**. Repeated letters: BANANA = 6!/(3!2!) = **60**. Circular arrangements (n − 1)! (necklace/garland (n − 1)!/2). Diagonals of n-gon n(n − 3)/2.",
    "★ Matrices: (m × n)(n × p) = m × p. 2 × 2 inverse = (1/|A|)[[d, −b], [−c, a]] (needs |A| ≠ 0). **|kA| = kⁿ|A|** (2 × 2, |A| = 2 ⇒ |3A| = 18); |adj A| = |A|ⁿ⁻¹; singular ⇔ |A| = 0; triangular determinant = product of diagonal; **symmetric Aᵀ = A**, **skew-symmetric Aᵀ = −A** (diagonal zero).",
    "★ Mean, median (middle), mode (most frequent); **mode ≈ 3 median − 2 mean**. Variance of 1, 2, 3, 4, 5 = **2**. Adding k to every value shifts the mean by k; multiplying by k scales the mean by k, SD by |k|, variance by k². Mean of 10, 20, 30, 40, x = 30 ⇒ x = **50**."
   ]
  ],
  [
   "Maths",
   "Questions likely in the exam",
   [
    "Q. x + 1/x = 4. x² + 1/x²? → **14**",
    "Q. Area of a triangle with sides 13, 14, 15? → **84**",
    "Q. Area of an equilateral triangle of side 4 cm? → **4√3 cm²**",
    "Q. Volume of a cone, r = 7, h = 24? → **1232 cm³**",
    "Q. sin 45° × cos 45°? → **1/2**",
    "Q. cos A = 4/5. cos 2A? → **7/25**",
    "Q. d/dx (1/x)? → **−1/x²**",
    "Q. ∫₀^{π/2} cos x dx? → **1**",
    "Q. Critical points of x³ − 3x? → **x = ±1**",
    "Q. Two red balls without replacement from 5 red, 3 green? → **5/14**",
    "Q. Arrangements of BANANA? → **60**",
    "Q. 2 × 2 matrix, |A| = 2. |3A|? → **18**",
    "Q. Mean of 10, 20, 30, 40, x is 30. x? → **50**",
    "Q. Sum of first 20 natural numbers? → **210**"
   ]
  ],
  [
   "Revision",
   "Mixed technical box",
   [
    "★ Ammeter of 0.1 Ω in a 10 V, 10 Ω circuit ⇒ I = 10/10.1 = 0.990 A ⇒ **≈ −1 %** error.",
    "★ Transformer at **higher f, same V** ⇒ B falls ⇒ hysteresis loss falls, eddy loss unchanged ⇒ **core loss decreases**.",
    "★ DC shunt motor, supply (field and armature) halved, constant-torque load ⇒ φ halves, I_a doubles, **speed ≈ unchanged** (neglecting I_aR_a and saturation).",
    "★ I₁ = I₂ = I₀ ⇒ **single line-to-ground fault**. Simplex lap winding: conductor current = I_a/A (4-pole, 100 A ⇒ **25 A**).",
    "★ 2 lamps 100 W, 200 V in series on 200 V ⇒ **50 W** total; LED efficacy ≈ 80–150 lm/W."
   ]
  ],
  [
   "Rajasthan GK",
   "Mixed revision box",
   [
    "★ Census 2011: Rajasthan **5.66 %** of India's population (8th), largest area (10.41 %). Thar = **Great Indian Desert**.",
    "★ **Guru Shikhar** (1722 m, Mount Abu) is named after **Guru Dattatreya**. **Ranthambore fort** stands where the **Aravalli and Vindhya** ranges meet.",
    "★ **Maharana Pratap** crowned at **Gogunda (1572)**. **Pratapgarh** became the **33rd district (2008)**; **Dausa** carved from Jaipur (**1991**); RAPP Unit-1, Rawatbhata (**1973**).",
    "★ **Kota** — coaching capital; **Banswara** — city of a hundred islands; **Jhalawar** — Nagpur of Rajasthan; **Mathania** — red chillies; **Nagaur** — kasuri methi; **Sojat** — mehendi; **Bikaneri bhujia** — GI tag.",
    "★ **Luni** rises from the **Naga hills (Ajmer)**; **Mendha** flows into **Sambhar** lake. **Keoladeo** was a **duck-shooting reserve of the Bharatpur Maharajas**."
   ]
  ]
 ]
});
