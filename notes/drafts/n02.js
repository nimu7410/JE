N(2, {
t: "Network Analysis & Theorems",
b: "Rajasthan: Physiography (Aravalli, Desert, Plains, Plateau)",
mock: 2,
asked: [
  "2011/2013: Thevenin equivalent, maximum power transfer, superposition limitation (power)",
  "SSC JE: Norton ↔ Thevenin conversion, Millman's theorem with two batteries, mesh count b − n + 1, Tellegen/reciprocity applicability, duality (L ↔ C)",
  "Raj GK 2013: highest Aravalli peak (Guru Shikhar)"
],
likely: [
  "Max power to a load from a given V_th, R_th (`V²/4R`)",
  "AC max power: `Z_L = Z_s*`; only R variable ⇒ `R_L = |Z_s|`",
  "Which theorem needs linearity / bilateral elements",
  "Physiographic division with largest area/population; Aravalli highest peaks by region; Dang, Vagad, Chhappan terms"
],
s: [
["Network Theory", "Classification of networks", [
  "★ Linear: obeys superposition (homogeneity + additivity). Bilateral: same V–I relation both directions. Passive: absorbs energy.",
  "Lumped vs distributed (transmission lines are distributed). Time-invariant vs time-varying.",
  "★ Units of dependent-source gains: VCVS and CCCS dimensionless; VCCS in siemens (transconductance); CCVS in ohm (transresistance)."
]],
["Network Theory", "Superposition theorem", [
  "★ In a linear network with several independent sources, any response = sum of responses due to each source acting alone.",
  "★ Killing sources: ideal voltage source → short circuit; ideal current source → open circuit. Keep internal resistances. Dependent sources are never killed.",
  "★ Not applicable to power (P ∝ I², non-linear) or to non-linear networks. Can be used for currents and voltages only.",
  "Homogeneity: if all independent sources are multiplied by k, every response is multiplied by k."
]],
["Network Theory", "Thevenin and Norton theorems", [
  "★ Thevenin: any linear two-terminal network = `V_th` (open-circuit voltage) in series with `R_th` (resistance seen with independent sources killed).",
  "★ Norton: `I_N` (short-circuit current) in parallel with `R_N = R_th`. Conversion: `V_th = I_N·R_th`. (20 V, 4 Ω ⇔ 5 A ∥ 4 Ω.)",
  "★ With dependent sources: `R_th = V_oc/I_sc`, or kill independent sources and apply a test source: `R_th = V_test/I_test`. R_th can come out negative with dependent sources.",
  "The network replaced must be linear; the load may be non-linear.",
  "Example: 12 V with 4 Ω series, 12 Ω across terminals ⇒ `V_th = 12 × 12/16 = 9 V`, `R_th = 4 ∥ 12 = 3 Ω`.",
  "If network has only dependent sources (no independent source): `V_th = 0`, `I_N = 0`; only R_th exists."
]],
["Network Theory", "Maximum power transfer", [
  "★ DC: `R_L = R_th`, `P_max = V_th²/4R_th`, efficiency 50 %. (24 V, 6 Ω ⇒ 24 W; 100 V, 25 Ω ⇒ 100 W.) For a Norton source: `P_max = I_N²R_N/4`.",
  "★ AC, both R and X of load variable: `Z_L = Z_th*` (complex conjugate), `P_max = |V_th|²/4R_th`.",
  "★ AC, only load resistance variable (pure R load): `R_L = |Z_th| = √(R_th² + X_th²)`.",
  "If load R_L is fixed and source resistance is variable: max power when `R_s = 0`.",
  "Power systems are not run at max power transfer (50 % efficiency is wasteful); communication/electronic circuits use it (impedance matching).",
  "Transformer matching: `R_L' = (N₁/N₂)²R_L`; choose turns ratio `N₁/N₂ = √(R_s/R_L)`."
]],
["Network Theory", "Other theorems", [
  "★ Reciprocity: linear, bilateral, time-invariant network with a single source. Ratio of excitation to response stays the same when source and response positions are interchanged. Not valid with dependent sources in general.",
  "★ Millman's: parallel voltage sources `V = Σ(E_k/R_k)/Σ(1/R_k)`, `R = 1/Σ(1/R_k)`. 10 V/2 Ω ∥ 20 V/4 Ω ⇒ (5 + 5)/(0.5 + 0.25) = 13.33 V.",
  "★ Tellegen's: `Σ v_k i_k = 0` for all branches; valid for any lumped network obeying KCL and KVL (linear, non-linear, time-varying). Basis: conservation of energy.",
  "Compensation: a change ΔZ in a branch carrying I can be replaced by a voltage source `I·ΔZ` opposing the current; used to find changes in currents.",
  "Substitution: any branch with known V and I can be replaced by a source of that V (or I) without changing the rest of the network.",
  "Maximum power transfer, Thevenin, Norton, superposition, reciprocity need linearity; Tellegen, KCL, KVL, substitution do not."
]],
["Network Theory", "Duality", [
  "★ Dual pairs: voltage ↔ current, series ↔ parallel, R ↔ G, L ↔ C, KVL ↔ KCL, mesh ↔ node, short ↔ open, Thevenin ↔ Norton, impedance ↔ admittance.",
  "Only planar networks have duals. Number of meshes in a network = number of non-reference nodes in its dual."
]],
["Network Theory", "Network topology (graph theory)", [
  "★ Tree of a connected graph with n nodes has `n − 1` branches (twigs). Links (co-tree) = `b − n + 1` = number of fundamental loops (tie-sets).",
  "★ Fundamental cut-sets = `n − 1` (one per twig). Independent node equations `n − 1`, independent loop equations `b − n + 1`. (7 branches, 4 nodes ⇒ 4 loops.)",
  "Complete graph of n nodes: branches `n(n − 1)/2`, number of possible trees `n^(n − 2)`.",
  "Incidence matrix: n × b, entries +1, −1, 0; each column has exactly one +1 and one −1. Reduced incidence matrix: (n − 1) × b. Number of trees = `det(A·Aᵀ)` of reduced incidence matrix A."
]],
["Network Theory", "Useful shortcuts", [
  "★ Balanced bridge: ignore the middle branch. Upper arms 2, 4 and lower arms 3, 6 with a 5 Ω bridge: 2/4 = 3/6 balanced ⇒ `R = (2 + 4) ∥ (3 + 6) = 3.6 Ω`.",
  "★ Δ → Y with R_AB = 10, R_BC = 20, R_CA = 30: `R_A = 10 × 30/60 = 5 Ω`.",
  "Current source 10 A ∥ 5 Ω ⇔ 50 V in series with 5 Ω.",
  "! Two unequal ideal current sources cannot be in series; two unequal ideal voltage sources cannot be in parallel.",
  "Symmetrical networks: points at the same potential can be joined or a branch between them removed (no current)."
]],
["Rajasthan GK", "Physiographic divisions", [
  ["Division", "Share of area", "Share of population", "Key facts"],
  ["North-western sandy desert (Thar)", "≈ 61 %", "≈ 40 %", "West of Aravalli; arid west of the 25 cm isohyet, semi-arid Bagar east of it"],
  ["Aravalli hill region", "≈ 9 %", "≈ 10 %", "SW–NE; water divide"],
  ["Eastern plains", "≈ 23 %", "≈ 39 %", "Banas–Banganga, Chambal, Mahi (Chhappan) basins; most fertile, most densely populated"],
  ["South-eastern plateau (Hadoti)", "≈ 7 %", "≈ 11 %", "Kota, Bundi, Baran, Jhalawar (Tonk is NOT Hadoti); Vindhyan/Deccan lava"],
  "★ Largest area and population: desert. Densest population: eastern plains."
]],
["Rajasthan GK", "Aravalli range", [
  "★ Oldest fold mountains of India, formed in the **Precambrian (Proterozoic)**. Run **south-west to north-east** from Palanpur (Gujarat) to Raisina Hill, Delhi: ≈ 692 km, of which ≈ **550 km (about 80 %) in Rajasthan**.",
  "★ Highest peak **Guru Shikhar 1,722 m** (Mount Abu, **Sirohi**); Col. Tod called it 'Santon ka Shikhar'. Next: Ser 1,597 m, Delwara 1,442 m, Jarga 1,431 m (Udaipur), Achalgarh 1,380 m, Kumbhalgarh 1,224 m.",
  "★ Highest peak of north Aravalli: **Raghunathgarh** (Sikar, ≈ 1,055 m). Central Aravalli: **Taragarh** (Ajmer, ≈ 870 m). South Aravalli is highest overall.",
  "★ Highest plateau: **Uriya plateau** (≈ 1,360 m, below Guru Shikhar). Bhorat plateau: between Kumbhalgarh and Gogunda (Udaipur). Lasadiya plateau (Udaipur). Mesa plateau: Chittorgarh fort. Uparmal: Bijolia–Bhainsrorgarh (Bhilwara–Chittorgarh).",
  "★ Aravalli is the main water divide: rivers to its east drain to the Bay of Bengal (Chambal, Banas → Yamuna), to its west to the Arabian Sea (Luni, Mahi, Sabarmati, West Banas).",
  "★ The **50 cm isohyet** roughly follows the Aravalli and divides the state into dry west and humid east.",
  "Aravalli lies across the SW monsoon direction (parallel to it), so it fails to stop the Arabian Sea branch; hence western Rajasthan stays dry.",
  "Gaps/passes (nal): Desuri nal, Haathi gudha ki nal, Jilwara nal, Kamli ghat, Sarupghat. Girwa: saucer-shaped ring of hills around **Udaipur**. Bhakar: rugged hills of east Sirohi. Mewal: region between Dungarpur and Banswara."
]],
["Rajasthan GK", "Desert terms and sand dunes", [
  "★ **Barchan**: crescent-shaped dunes, horns pointing downwind (common in Shekhawati and western desert). **Longitudinal (seif)**: parallel to wind (Jaisalmer, Barmer, Jodhpur). **Transverse**: perpendicular to wind (Bikaner, Churu, Hanumangarh, Sri Ganganagar). **Parabolic**: U-shaped, most common. **Star dunes**: Mohangarh/Pokaran (Jaisalmer).",
  "★ The **25 cm isohyet** divides the desert into arid **Marusthali** (west) and semi-arid **Rajasthan Bagar** (east). Ghaggar plain, Luni basin (Godwar), Shekhawati inland drainage and Nagri (Nagaur) upland are parts of the semi-arid belt.",
  "Rann/Tat: salt marshy depressions (Kanod, Bharusari, Thob). Khadin: low ground where rainwater collects and crops grow (Jaisalmer, Paliwal Brahmins). Dhrian: shifting dunes. Nali: Ghaggar floodplain (Hanumangarh).",
  "★ **Lathi series**: underground freshwater belt from Pokaran to Mohangarh (Jaisalmer), famous for **Sewan grass**.",
  "Akal Wood Fossil Park (Jaisalmer): Jurassic tree fossils. Thar desert is the most densely populated desert in the world.",
  "Shekhawati region = **Jhunjhunu, Sikar, Churu** (inland drainage; johad/naada water structures)."
]],
["Rajasthan GK", "Plains and plateau terms", [
  "★ **Dang**: ravine-cut lands along the Chambal in **Dholpur, Karauli, Sawai Madhopur** (gullies; dacoity-prone historically).",
  "★ **Chhappan ka Maidan**: plain of 56 villages between **Pratapgarh and Banswara** (Mahi basin).",
  "★ **Vagad (Bagad)**: Dungarpur and Banswara. **Kantha**: land along the Mahi. **Mewar**: Udaipur–Chittorgarh–Rajsamand–Bhilwara. **Marwar**: Jodhpur region. **Dhundhar**: Jaipur region. **Mewat**: Alwar–Bharatpur (Deeg). **Hadoti**: Kota, Bundi, Baran, Jhalawar.",
  "Hadoti plateau rivers flow north towards the Chambal (Kali Sindh, Parvati, Parwan); Mukundara hills form the border of the Kota plateau.",
  "Eastern plain soil: alluvial; most fertile; the Banas plain is the largest part of the eastern plain."
]]
]
});
