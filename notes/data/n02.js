N(2, {
 "t": "Network Analysis & Theorems",
 "b": "Rajasthan: Physiography (Aravalli, Desert, Plains, Plateau)",
 "mock": 2,
 "asked": [
  "2011 and 2013 (Rajasthan JEn): Thevenin equivalent, maximum power transfer, why superposition fails for power",
  "SSC JE: Thevenin ↔ Norton, Millman with two batteries, nodal numerical, which theorem needs linearity/bilateral, Tellegen, duality (L ↔ C), twigs and links",
  "Rajasthan GK 2013: highest Aravalli peak (Guru Shikhar)"
 ],
 "likely": [
  "Find V_th, R_th, then P_max",
  "AC max power: conjugate match, or R_L = |Z_th| when only R_L varies",
  "Thevenin resistance with a dependent source (test-source method)",
  "Node voltage with a supernode, or mesh current with a supermesh",
  "Graph: number of twigs, links, trees; size of matrices",
  "Aravalli peaks by region, Uriya plateau, Dang / Chhappan / Vagad, dune types, division with largest area"
 ],
 "s": [
  [
   "Network Theory",
   "Which theorem needs what",
   [
    [
     "Theorem",
     "Works only for",
     "Gives"
    ],
    [
     "Superposition",
     "linear networks; used when there are several sources",
     "currents and voltages, **not power**"
    ],
    [
     "Thevenin / Norton",
     "linear network (the load may be non-linear)",
     "simple equivalent at two terminals"
    ],
    [
     "Maximum power transfer",
     "linear network",
     "best load"
    ],
    [
     "Reciprocity",
     "linear, **bilateral**, one independent source, no dependent sources",
     "same reading after swapping"
    ],
    [
     "Millman",
     "parallel sources",
     "one equivalent source"
    ],
    [
     "Tellegen",
     "**any** lumped network (only KCL + KVL needed)",
     "Σ v·i = 0"
    ],
    [
     "Substitution",
     "any network",
     "branch replaced by its V or I"
    ],
    "★ Linear = obeys **homogeneity** (scale input ⇒ output scales) and **additivity**. Bilateral = same behaviour in both directions.",
    "★ Homogeneity: if 10 V gives 2 A, then 25 V gives **5 A**; all sources doubled ⇒ every current doubles.",
    "Dependent-source gains: VCVS and CCCS no unit; VCCS in siemens; **CCVS in ohm**."
   ]
  ],
  [
   "Network Theory",
   "Nodal and mesh analysis",
   [
    "★ **Nodal**: pick a reference node, write KCL at each other node (`n − 1` equations). **Mesh**: write KVL round each mesh (`b − n + 1` equations; planar circuits only). Choose the method with **fewer equations**.",
    "Worked nodal: 10 V with 2 Ω feeds node A; a 2 A source also feeds A; 3 Ω from A to ground. `(V − 10)/2 + V/3 = 2` ⇒ V = 8.4 V ⇒ current in 3 Ω = **2.8 A**.",
    {
     "fig": "<svg viewBox=\"0 0 620 210\" width=\"620\"><text x=\"150\" y=\"16\" text-anchor=\"middle\" class=\"b\">Supernode</text><circle class=\"fi\" cx=\"80\" cy=\"70\" r=\"4\"/><circle class=\"fi\" cx=\"220\" cy=\"70\" r=\"4\"/><text x=\"72\" y=\"36\" text-anchor=\"middle\">V₁</text><text x=\"228\" y=\"36\" text-anchor=\"middle\">V₂</text><circle class=\"fp\" cx=\"150\" cy=\"70\" r=\"12\"/><text x=\"150\" y=\"67\" text-anchor=\"middle\" class=\"m\">+</text><text x=\"150\" y=\"79\" text-anchor=\"middle\" class=\"m\">−</text><text x=\"130\" y=\"74\" text-anchor=\"end\"></text><path class=\"s\" d=\"M80 70 L138 70 M162 70 L220 70\"/><path class=\"s\" d=\"M80 70 L80 115 M80 145 L80 170 M220 70 L220 115 M220 145 L220 170 M60 170 L240 170\"/><rect class=\"fp\" x=\"74.0\" y=\"115.0\" width=\"12\" height=\"30\" rx=\"2\"/><rect class=\"fp\" x=\"214.0\" y=\"115.0\" width=\"12\" height=\"30\" rx=\"2\"/><ellipse class=\"sa d\" cx=\"150\" cy=\"72\" rx=\"95\" ry=\"30\"/><text x=\"150\" y=\"196\" text-anchor=\"middle\" class=\"m\">one KCL for the whole ellipse + V₁ − V₂ = V_s</text><text x=\"460\" y=\"16\" text-anchor=\"middle\" class=\"b\">Supermesh</text><path class=\"s\" d=\"M340 40 L580 40 L580 160 L340 160 Z M460 40 L460 86 M460 114 L460 160\"/><circle class=\"fp\" cx=\"460\" cy=\"100\" r=\"13\"/><path class=\"s\" d=\"M460 108 L460 92\"/><path class=\"fi\" d=\"M456 96 L460 90 L464 96Z\"/><text x=\"440\" y=\"104\" text-anchor=\"end\"></text><text x=\"400\" y=\"104\" text-anchor=\"middle\">I₁</text><text x=\"520\" y=\"104\" text-anchor=\"middle\">I₂</text><path class=\"sa d\" d=\"M330 30 L590 30 L590 170 L330 170 Z\"/><text x=\"460\" y=\"196\" text-anchor=\"middle\" class=\"m\">one KVL round the outer loop + I₂ − I₁ = I_s</text></svg>",
     "cap": "Supernode: a voltage source between two non-reference nodes. Supermesh: a current source shared by two meshes."
    },
    "★ **Supernode** = voltage source between two non-reference nodes: one KCL for both nodes together + the source equation.",
    "★ **Supermesh** = current source common to two meshes: one KVL round the outer loop + the source equation.",
    "Current source in an outer branch fixes that mesh current directly; voltage source to the reference node fixes that node voltage directly.",
    "★ **Current divider**: `I₁ = I × R₂/(R₁ + R₂)`. 10 V into 2 Ω + (3 ∥ 6): I = 10/4 = 2.5 A ⇒ in 6 Ω: 2.5 × 3/9 = **0.83 A**.",
    "★ **Source transformation**: current source I ∥ R ⇔ voltage source `V = I·R` in series with the same R (10 A ∥ 5 Ω ⇔ 50 V + 5 Ω).",
    "Star–delta, balanced bridge and ideal-source rules are on Day 1 — revise them with this day."
   ]
  ],
  [
   "Network Theory",
   "Superposition",
   [
    "★ Take one independent source at a time, **kill the others**, add the results.",
    {
     "fig": "<svg viewBox=\"0 0 520 150\" width=\"520\"><circle class=\"fp\" cx=\"70\" cy=\"50\" r=\"14\"/><text x=\"70\" y=\"47\" text-anchor=\"middle\" class=\"m\">+</text><text x=\"70\" y=\"59\" text-anchor=\"middle\" class=\"m\">−</text><text x=\"50\" y=\"54\" text-anchor=\"end\"></text><path class=\"s\" d=\"M70 20 L70 36 M70 64 L70 80\"/><path class=\"sa\" d=\"M105 50 L145 50\"/><path class=\"fa\" d=\"M145 45 L155 50 L145 55Z\"/><path class=\"s\" d=\"M190 20 L190 80\"/><text x=\"190\" y=\"104\" text-anchor=\"middle\">short circuit</text><text x=\"70\" y=\"104\" text-anchor=\"middle\">voltage source</text><circle class=\"fp\" cx=\"330\" cy=\"50\" r=\"14\"/><path class=\"s\" d=\"M330 58 L330 42\"/><path class=\"fi\" d=\"M326 46 L330 40 L334 46Z\"/><text x=\"310\" y=\"54\" text-anchor=\"end\"></text><path class=\"s\" d=\"M330 20 L330 36 M330 64 L330 80\"/><path class=\"sa\" d=\"M365 50 L405 50\"/><path class=\"fa\" d=\"M405 45 L415 50 L405 55Z\"/><path class=\"s\" d=\"M450 20 L450 42 M450 58 L450 80\"/><text x=\"450\" y=\"104\" text-anchor=\"middle\">open circuit</text><text x=\"330\" y=\"104\" text-anchor=\"middle\">current source</text><text x=\"260\" y=\"128\" text-anchor=\"middle\" class=\"m\">Kill only independent sources; keep their internal resistance;</text><text x=\"260\" y=\"144\" text-anchor=\"middle\" class=\"m\">never kill dependent sources</text></svg>",
     "cap": "How to kill a source."
    },
    "Example: 12 V with 6 Ω feeds a node; 3 Ω from node to ground; a 2 A source also feeds the node. Due to 12 V: 12/9 = 1.33 A in 3 Ω. Due to 2 A: 2 × 6/9 = 1.33 A. Total **2.67 A**.",
    "! **Power cannot be superposed**: `P = I²R` is not linear. Find the total current first, then the power."
   ]
  ],
  [
   "Network Theory",
   "Thevenin and Norton",
   [
    {
     "fig": "<svg viewBox=\"0 0 600 190\" width=\"600\"><rect class=\"fs\" x=\"10\" y=\"45\" width=\"110\" height=\"90\" rx=\"8\"/><text x=\"65\" y=\"85\" text-anchor=\"middle\" class=\"b\">Linear</text><text x=\"65\" y=\"103\" text-anchor=\"middle\" class=\"b\">network</text><path class=\"s\" d=\"M120 65 L150 65 M120 115 L150 115\"/><circle class=\"fa\" cx=\"150\" cy=\"65\" r=\"4\"/><circle class=\"fa\" cx=\"150\" cy=\"115\" r=\"4\"/><text x=\"158\" y=\"69\">a</text><text x=\"158\" y=\"119\">b</text><text x=\"180\" y=\"95\" text-anchor=\"middle\" class=\"b\">=</text><circle class=\"fp\" cx=\"260\" cy=\"90\" r=\"14\"/><text x=\"260\" y=\"87\" text-anchor=\"middle\" class=\"m\">+</text><text x=\"260\" y=\"99\" text-anchor=\"middle\" class=\"m\">−</text><text x=\"240\" y=\"94\" text-anchor=\"end\">V_th</text><path class=\"s\" d=\"M260 76 L260 50 L290 50\"/><rect class=\"fp\" x=\"290.0\" y=\"44.0\" width=\"30\" height=\"12\" rx=\"2\"/><text x=\"305\" y=\"36\" text-anchor=\"middle\">R_th</text><path class=\"s\" d=\"M320 50 L345 50 M260 104 L260 130 L345 130\"/><circle class=\"fa\" cx=\"345\" cy=\"50\" r=\"4\"/><circle class=\"fa\" cx=\"345\" cy=\"130\" r=\"4\"/><text x=\"390\" y=\"95\" text-anchor=\"middle\" class=\"b\">=</text><circle class=\"fp\" cx=\"450\" cy=\"90\" r=\"14\"/><path class=\"s\" d=\"M450 98 L450 82\"/><path class=\"fi\" d=\"M446 86 L450 80 L454 86Z\"/><text x=\"430\" y=\"94\" text-anchor=\"end\">I_N</text><path class=\"s\" d=\"M450 76 L450 50 L560 50 M450 104 L450 130 L560 130 M515 50 L515 75 M515 105 L515 130\"/><rect class=\"fp\" x=\"509.0\" y=\"75.0\" width=\"12\" height=\"30\" rx=\"2\"/><text x=\"527\" y=\"94\">R_N</text><circle class=\"fa\" cx=\"560\" cy=\"50\" r=\"4\"/><circle class=\"fa\" cx=\"560\" cy=\"130\" r=\"4\"/><text x=\"300\" y=\"165\" text-anchor=\"middle\">V_th = open-circuit voltage at a–b · I_N = short-circuit current</text><text x=\"300\" y=\"184\" text-anchor=\"middle\" class=\"ac b\">R_th = R_N = V_th / I_N</text></svg>",
     "cap": "Any linear two-terminal network can be replaced by either equivalent."
    },
    "Use `V_th/I_N` only when both are non-zero; with only dependent sources use a test source.",
    "★ R_th, three ways: (1) only independent sources ⇒ kill them and find R seen from a–b; (2) `R_th = V_oc/I_sc`; (3) dependent sources present ⇒ kill independent sources, apply a test source: `R_th = V_test/I_test`.",
    "★ Example: 12 V with 4 Ω series and 12 Ω across a–b ⇒ `V_th = 12 × 12/16 = 9 V`, `R_th = 4 ∥ 12 = 3 Ω`.",
    "★ Dependent-source example: 2 Ω in series with a CCVS `3I` (I = current entering a; + terminal of the source towards a). Test: `V = 2I + 3I` ⇒ **R_th = 5 Ω**. If the source were `−3I`, R_th = −1 Ω — **negative R_th is possible** only with dependent sources.",
    "Thevenin 20 V, 4 Ω ⇔ Norton **5 A ∥ 4 Ω**. Norton 4 A ∥ 3 Ω into 9 Ω ⇒ load current 4 × 3/12 = **1 A**.",
    "A network with only dependent sources has V_th = 0 and I_N = 0; it is just a resistance."
   ]
  ],
  [
   "Network Theory",
   "Maximum power transfer",
   [
    "★ DC: `R_L = R_th`, **P_max = V_th²/4R_th**, efficiency 50 %. (24 V, 6 Ω ⇒ 24 W; 100 V, 25 Ω ⇒ 100 W.) Norton form: `I_N²R_N/4`.",
    "At max power the load voltage = `V_th/2`, and the source gives `2P_max` (half is lost inside).",
    [
     "AC case: what can change",
     "Condition",
     "Power"
    ],
    [
     "both R_L and X_L",
     "**Z_L = Z_th*** (conjugate)",
     "|V_th|²/4R_th"
    ],
    [
     "only R_L (pure resistor)",
     "**R_L = |Z_th|**",
     "|V_th|²R_L/[(R_th + R_L)² + X_th²]"
    ],
    [
     "R_L, with X_L fixed (rare)",
     "R_L = √(R_th² + (X_th + X_L)²)",
     "—"
    ],
    [
     "|Z_L| at fixed angle",
     "|Z_L| = |Z_th|",
     "—"
    ],
    "! When only R_L varies and X_th ≠ 0, do **not** use `V²/4R`. Use RMS values throughout.",
    "DC load not matched: with `k = R_L/R_th`, `P/P_max = 4k/(1 + k)²` (k = 10 ⇒ 33 %).",
    "If R_L is fixed and the source resistance can change: best is **R_s = 0**.",
    "Power systems avoid this condition (50 % efficiency); electronics and communication use it (impedance matching)."
   ]
  ],
  [
   "Network Theory",
   "Other theorems in one line each",
   [
    "★ **Reciprocity**: swap a voltage source and an ammeter (or a current source and a voltmeter) — the reading stays the same. In two-port terms `z₁₂ = z₂₁`.",
    "★ **Millman**: parallel sources ⇒ `V = Σ(E/R)/Σ(1/R)`. 10 V/2 Ω ∥ 20 V/4 Ω ⇒ (5 + 5)/(0.5 + 0.25) = **13.33 V**. Current form: `I = ΣI`, `G = ΣG`. A battery connected the other way round enters with **negative E**.",
    "★ **Tellegen**: sum of `v × i` over all branches = 0 (energy balance). If three branches absorb 10, 6 and −20 W, the fourth absorbs **4 W**.",
    "**Compensation**: when a branch impedance changes by ΔZ, the change in currents = response to a source `I_old·ΔZ` (opposing) in series with Z + ΔZ, other independent sources killed.",
    "**Substitution**: a branch with known V and I can be replaced by a source of that V or I."
   ]
  ],
  [
   "Network Theory",
   "Duality",
   [
    [
     "Quantity",
     "Dual"
    ],
    [
     "voltage, series, KVL, mesh",
     "current, parallel, KCL, node"
    ],
    [
     "R (ohm)",
     "G (siemens)"
    ],
    [
     "L (henry)",
     "C (farad)"
    ],
    [
     "short circuit",
     "open circuit"
    ],
    [
     "Thevenin",
     "Norton"
    ],
    "★ Series RLC driven by e(t) ⇔ parallel GCL driven by i(t) with the same numbers (R = 2 Ω ⇒ G = 2 S; L = 3 H ⇒ C = 3 F).",
    "Only **planar** networks have duals."
   ]
  ],
  [
   "Network Theory",
   "Network graph (topology)",
   [
    {
     "fig": "<svg viewBox=\"0 0 600 200\" width=\"600\"><circle class=\"fi\" cx=\"60\" cy=\"40\" r=\"5\"/><circle class=\"fi\" cx=\"200\" cy=\"40\" r=\"5\"/><circle class=\"fi\" cx=\"200\" cy=\"160\" r=\"5\"/><circle class=\"fi\" cx=\"60\" cy=\"160\" r=\"5\"/><text x=\"48\" y=\"34\" text-anchor=\"end\">1</text><text x=\"212\" y=\"34\">2</text><text x=\"212\" y=\"170\">3</text><text x=\"48\" y=\"170\" text-anchor=\"end\">4</text><path class=\"sa\" d=\"M60 40 L200 40 M200 40 L200 160 M200 160 L60 160\" stroke-width=\"3\"/><path class=\"s d\" d=\"M60 160 L60 40 M60 40 L200 160 M200 40 L60 160\"/><text x=\"290\" y=\"40\" class=\"b\">n = 4 nodes, b = 6 branches</text><path class=\"sa\" d=\"M290 64 L330 64\" stroke-width=\"3\"/><text x=\"340\" y=\"68\">twigs (tree) = n − 1 = 3</text><path class=\"s d\" d=\"M290 92 L330 92\"/><text x=\"340\" y=\"96\">links = b − n + 1 = 3</text><text x=\"290\" y=\"128\">fundamental loops = links = 3</text><text x=\"290\" y=\"150\">fundamental cut-sets = twigs = 3</text><text x=\"290\" y=\"172\">trees of complete graph = n^(n−2) = 16</text></svg>",
     "cap": "Solid blue = tree (twigs). Dashed = links. Each link added to the tree closes one loop."
    },
    "★ Tree: connects all nodes, **no closed loop**, has `n − 1` twigs. Links = `b − n + 1` = fundamental loops. Fundamental cut-sets = twigs = `n − 1`.",
    [
     "Matrix",
     "Size",
     "Law"
    ],
    [
     "Incidence A (complete)",
     "n × b",
     "each column has one +1 and one −1"
    ],
    [
     "Reduced incidence",
     "(n − 1) × b",
     "KCL: A·I = 0"
    ],
    [
     "Tie-set (loop) B",
     "(b − n + 1) × b",
     "KVL: B·V = 0"
    ],
    [
     "Cut-set Q",
     "(n − 1) × b",
     "KCL: Q·I = 0"
    ],
    "★ Complete graph of n nodes: `n(n − 1)/2` branches and `n^(n − 2)` trees (4 nodes ⇒ 16 trees). Number of trees of any graph = `det(A·Aᵀ)` with reduced A.",
    "Example: 5 nodes, 8 branches ⇒ 4 twigs, 4 links."
   ]
  ],
  [
   "Rajasthan GK",
   "Four physiographic divisions",
   [
    {
     "fig": "<svg viewBox=\"0 0 560 370\" width=\"560\"><g transform=\"translate(70,20)\"><path class=\"fp\" d=\"M215 40 L330 95 L395 175 L300 290 L235 255 L95 190 L60 140 Z\"/><path class=\"fs\" d=\"M60 140 L215 40 L265 64 L150 230 L95 190 Z\"/><path class=\"sg\" d=\"M265 64 L150 230 L185 248 L300 82 Z\"/><path class=\"sr d\" d=\"M248 255 L300 210 L352 223\"/><text x=\"135\" y=\"150\" text-anchor=\"middle\" class=\"b\">Thar desert</text><text x=\"135\" y=\"167\" text-anchor=\"middle\" class=\"m\">61 % area · 40 % people</text><text x=\"330\" y=\"160\" text-anchor=\"middle\" class=\"b\">Eastern plains</text><text x=\"330\" y=\"177\" text-anchor=\"middle\" class=\"m\">23 % · 39 %</text><text x=\"315\" y=\"252\" text-anchor=\"middle\" class=\"b\">Hadoti</text><text x=\"315\" y=\"268\" text-anchor=\"middle\" class=\"m\">7 % · 11 %</text><path class=\"sg\" d=\"M283 74 L330 30\"/><text x=\"335\" y=\"28\" class=\"b\">Aravalli hills</text><text x=\"335\" y=\"44\" class=\"m\">9 % · 10 %</text><circle class=\"fr\" cx=\"170\" cy=\"236\" r=\"5\"/><text x=\"160\" y=\"262\" text-anchor=\"end\" class=\"b\">Guru Shikhar 1,722 m</text><text x=\"160\" y=\"278\" text-anchor=\"end\" class=\"m\">Sirohi (south Aravalli)</text><circle class=\"fr\" cx=\"275\" cy=\"80\" r=\"4\"/><path class=\"s\" d=\"M271 76 L240 12\"/><text x=\"236\" y=\"10\" text-anchor=\"end\" class=\"m\">Raghunathgarh, Sikar (north)</text><circle class=\"fr\" cx=\"222\" cy=\"150\" r=\"4\"/><path class=\"s\" d=\"M226 146 L318 118\"/><text x=\"322\" y=\"120\" class=\"m\">Goramji, Beawar (centre)</text></g><text x=\"280\" y=\"330\" text-anchor=\"middle\" class=\"m\">Aravalli runs SW → NE, Palanpur (Gujarat) to Delhi: ≈ 692 km, ≈ 550 km in Rajasthan</text><text x=\"280\" y=\"350\" text-anchor=\"middle\" class=\"m\">50 cm isohyet ≈ along the Aravalli · schematic, not to scale</text></svg>",
     "cap": "Area % · population % of each division."
    },
    "★ Largest area **and** largest population share: **north-western desert**. Highest density: eastern plains.",
    "★ **Hadoti plateau** = Kota, Bundi, Baran, Jhalawar. **Tonk is not Hadoti.**",
    "★ **50 cm isohyet** runs roughly along the Aravalli: dry west, wetter east. **25 cm isohyet** splits the desert: arid **Marusthali** (west) and semi-arid **Bagar** (east).",
    "The % shares are still the exam figures; district counts for each division (e.g. desert in 12 districts) are pre-2023."
   ]
  ],
  [
   "Rajasthan GK",
   "Aravalli range",
   [
    "★ **Oldest fold mountains** of India (**Precambrian / Proterozoic**). Run **south-west to north-east**, Palanpur (Gujarat) to Raisina Hill (Delhi), ≈ 692 km; **≈ 550 km (≈ 80 %) in Rajasthan**.",
    [
     "Peak",
     "Height",
     "District"
    ],
    [
     "**Guru Shikhar** (highest)",
     "1,722 m",
     "Sirohi (Mount Abu)"
    ],
    [
     "Ser",
     "1,597 m",
     "Sirohi"
    ],
    [
     "Delwara",
     "1,442 m",
     "Sirohi"
    ],
    [
     "Jarga",
     "1,431 m",
     "Udaipur"
    ],
    [
     "Achalgarh",
     "1,380 m",
     "Sirohi"
    ],
    [
     "Kumbhalgarh",
     "1,224 m",
     "Rajsamand"
    ],
    [
     "**Raghunathgarh** (highest in north)",
     "1,055 m",
     "Sikar"
    ],
    [
     "**Goramji (Todgarh)** (highest in centre)",
     "934 m",
     "Beawar"
    ],
    [
     "Taragarh",
     "≈ 873 m",
     "Ajmer"
    ],
    "Other peaks asked by district: Khoh (Jaipur), Bhairach (Alwar), Bilali (Kotputli-Behror), Babai (Jhunjhunu), Kamalnath and Sajjangarh (Udaipur), Rishikesh (Sirohi).",
    "★ Col. Tod called Guru Shikhar 'Santon ka Shikhar'. Southern Aravalli is the highest part.",
    "★ Aravalli plateaus: **Uriya** (≈ 1,360 m, below Guru Shikhar) — **highest plateau**; Abu plateau; **Bhorat** (≈ 1,225 m, between Kumbhalgarh and Gogunda); **Lasadiya** (Salumbar, earlier Udaipur).",
    "★ South-eastern plateaus: **Mesa** (Chittorgarh fort stands on it), **Uparmal** (Bijolia–Bhainsrorgarh). Jarga (1,431 m) is the highest peak of the Mewar hills.",
    "★ Aravalli is the main **water divide**: east → Bay of Bengal (Chambal, Banas), west → Arabian Sea (Luni, Sabarmati). Exception: the **Mahi** (south) also goes to the Arabian Sea.",
    "★ Aravalli lies **parallel** to the Arabian Sea monsoon branch, so it does not stop it ⇒ west Rajasthan stays dry.",
    "Passes (nal): Desuri nal, Haathi Gudha ki nal (near Kumbhalgarh), Jilwara nal, Someshwar ki nal; Pipli, Kachwali, Barr (Beawar–Pali).",
    "Local names: **Girwa** – saucer-shaped hills around **Udaipur**; **Bhakar** – rugged hills of east Sirohi; **Bhomat** – tribal hills of Udaipur; **Magra** – hilly Ajmer–Rajsamand–Bhilwara belt; **Merwara** – Ajmer hills; **Nag Pahar** (Ajmer) – source of the Luni."
   ]
  ],
  [
   "Rajasthan GK",
   "Thar desert",
   [
    {
     "fig": "<svg viewBox=\"0 0 700 175\" width=\"700\"><path class=\"sa\" d=\"M20 20 L670 20\"/><path class=\"fa\" d=\"M670 15 L680 20 L670 25Z\"/><text x=\"350\" y=\"14\" text-anchor=\"middle\" class=\"ac\">wind direction (from SW)</text><path class=\"fs\" d=\"M40 50 Q100 40 110 95 Q90 70 60 75 Q80 95 75 120 Q40 100 40 50Z\"/><text x=\"75\" y=\"145\" text-anchor=\"middle\" class=\"b\">Barchan</text><text x=\"75\" y=\"162\" text-anchor=\"middle\" class=\"m\">horns downwind</text><path class=\"fs\" d=\"M165 50 L275 58 L165 66Z\"/><path class=\"fs\" d=\"M165 80 L275 88 L165 96Z\"/><path class=\"fs\" d=\"M165 110 L275 118 L165 126Z\"/><text x=\"220\" y=\"145\" text-anchor=\"middle\" class=\"b\">Longitudinal</text><text x=\"220\" y=\"162\" text-anchor=\"middle\" class=\"m\">along the wind</text><path class=\"fs\" d=\"M320 45 Q332 85 320 125 L332 125 Q344 85 332 45Z\"/><path class=\"fs\" d=\"M365 45 Q377 85 365 125 L377 125 Q389 85 377 45Z\"/><text x=\"355\" y=\"145\" text-anchor=\"middle\" class=\"b\">Transverse</text><text x=\"355\" y=\"162\" text-anchor=\"middle\" class=\"m\">across the wind</text><path class=\"fs\" d=\"M430 50 Q480 50 480 85 Q480 120 430 120 L430 108 Q466 108 466 85 Q466 62 430 62 Z\"/><text x=\"460\" y=\"145\" text-anchor=\"middle\" class=\"b\">Parabolic</text><text x=\"460\" y=\"162\" text-anchor=\"middle\" class=\"m\">arms upwind</text><path class=\"fs\" d=\"M600 45 L610 75 L640 82 L612 92 L620 125 L600 100 L580 125 L588 92 L560 82 L590 75Z\"/><text x=\"600\" y=\"145\" text-anchor=\"middle\" class=\"b\">Star</text><text x=\"600\" y=\"162\" text-anchor=\"middle\" class=\"m\">many wind directions</text></svg>",
     "cap": "Dune shapes and the wind."
    },
    [
     "Dune",
     "Shape",
     "Where"
    ],
    [
     "Barchan",
     "crescent, horns downwind",
     "Churu, Sikar, Bikaner, Jaisalmer, Barmer"
    ],
    [
     "Longitudinal (seif)",
     "parallel to wind",
     "Jaisalmer, Barmer, Jodhpur"
    ],
    [
     "Transverse",
     "across the wind",
     "Bikaner, Churu, Hanumangarh, Sri Ganganagar"
    ],
    [
     "Parabolic",
     "U-shape",
     "found in all desert districts"
    ],
    [
     "Star",
     "many arms",
     "Mohangarh, Pokaran (Jaisalmer), Suratgarh (Sri Ganganagar)"
    ],
    "★ **Lathi series**: underground freshwater belt, Pokaran → Mohangarh (Jaisalmer); famous for **Sewan grass**.",
    "Terms: **Dhora** – dunes; **Dhrian** – shifting dunes; **Tat/Rann** – salt depressions (Kanod, Bap, Pokaran, Lunkaransar, Thob, Bharusari); **Khadin** – farmed rain-water hollow (Jaisalmer, Paliwal Brahmins); **Nali** – Ghaggar flood plain (Hanumangarh); **Rohi** – fertile tract in the desert; **Oran** – sacred grove; **Beed** – grassland.",
    "★ **Shekhawati** = Jhunjhunu, Sikar, Churu (inland drainage; johad, naada).",
    "The Thar is the 'Great Indian Desert'; western Rajasthan has old marine (Tethys-era) rocks, but today's desert formed much later by dry, windy climate. Akal Wood Fossil Park (Jaisalmer): Jurassic tree fossils."
   ]
  ],
  [
   "Rajasthan GK",
   "Plains and plateau names",
   [
    [
     "Name",
     "Area"
    ],
    [
     "**Dang**",
     "Chambal ravines: Dholpur, Karauli, Sawai Madhopur"
    ],
    [
     "**Chhappan ka Maidan**",
     "56-village plain between **Pratapgarh and Banswara**"
    ],
    [
     "**Vagad (Bagad)**",
     "Dungarpur and Banswara"
    ],
    [
     "**Kanthal**",
     "Mahi-side tract of Pratapgarh"
    ],
    [
     "**Mewal**",
     "between Dungarpur and Banswara"
    ],
    [
     "**Hadoti**",
     "Kota, Bundi, Baran, Jhalawar"
    ],
    [
     "**Mewat**",
     "Alwar, Bharatpur (Deeg)"
    ],
    [
     "**Dhundhar**",
     "Jaipur region"
    ],
    [
     "**Marwar**",
     "Jodhpur region"
    ],
    [
     "**Godwar**",
     "Luni basin in Pali–Jalore"
    ],
    "Eastern plain: Banas–Banganga basin (largest part), Chambal basin, Mahi (Chhappan) basin; alluvial soil, most fertile, densest population.",
    "Hadoti is part of the **Malwa plateau**: Vindhyan scarplands plus Deccan lava (trap) on the Jhalawar side. Rivers flow north to the Chambal; Mukundara hills (Kota) border it."
   ]
  ],
  [
   "Network Theory",
   "Questions likely in the exam",
   [
    "Q. 12 V with 4 Ω series, 12 Ω across the terminals. Thevenin equivalent? → **9 V, 3 Ω**",
    "Q. 10 V source with 5 Ω internal resistance. Maximum power to a load? → **5 W**",
    "Q. Efficiency at maximum power transfer (DC)? → **50 %**",
    "Q. AC source Z_s = R + jX; both R and X of load variable. Load for max power? → **Z_s*** (complex conjugate)",
    "Q. Superposition cannot directly find? → **power**",
    "Q. Reciprocity theorem applies to? → **linear bilateral networks**",
    "Q. Tellegen's theorem is valid for? → **any lumped network obeying KCL and KVL**",
    "Q. 7 branches, 4 nodes. Independent mesh equations? → **4**",
    "Q. Supernode is formed when? → **a voltage source lies between two non-reference nodes**",
    "Q. Unit of the gain of a CCVS? → **ohm**",
    "Q. Dual of an inductance? → **capacitance**",
    "Q. 10 V/2 Ω and 20 V/4 Ω batteries in parallel (like polarity). Open-circuit voltage? → **13.33 V**"
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Physiographic division with the largest area? → **north-western desert**",
    "Q. Highest peak of Rajasthan and its district? → **Guru Shikhar, Sirohi**",
    "Q. Age of the Aravalli? → **Precambrian (Proterozoic)**",
    "Q. Highest plateau of Rajasthan? → **Uriya**",
    "Q. Girwa is the ring of hills around? → **Udaipur**",
    "Q. Chhappan ka Maidan lies between? → **Pratapgarh and Banswara**",
    "Q. Which district is NOT in Hadoti: Kota, Bundi, Tonk, Baran? → **Tonk**",
    "Q. Isohyet that roughly follows the Aravalli? → **50 cm**",
    "Q. Barchan dunes are shaped like? → **a crescent**",
    "Q. Chittorgarh fort stands on which plateau? → **Mesa**"
   ]
  ]
 ]
});
