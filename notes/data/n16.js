N(16, {
 "t": "DC Machines II: Motors, Starting, Speed Control, Braking & Testing",
 "b": "Rajasthan: Gurjara-Pratiharas & Chauhans",
 "mock": 16,
 "asked": [
  "2011 (Rajasthan JEn): series motor never started on no load, Swinburne's test, back EMF",
  "SSC JE: back EMF and speed, T ∝ I_a² (series), starter resistance, 3-point vs 4-point starter, field control above base speed, Hopkinson/Field/retardation tests, Ward-Leonard, plugging/regenerative braking",
  "Rajasthan GK: Tarain battles, Vigraharaj IV, Prithviraj Raso, Ranthambore 1301"
 ],
 "likely": [
  "Speed of a series motor at a new current",
  "Starting resistance to limit current",
  "Which test suits which machine",
  "Founders of Ajmer and Bundi; Chand Bardai vs Jayanak; Adhai Din ka Jhonpra"
 ],
 "s": [
  [
   "DC Machines",
   "Back EMF, torque and power",
   [
    "★ **`E_b = V − I_aR_a`** (220 V, 0.5 Ω, 20 A ⇒ **210 V**). Back EMF makes the motor self-regulating.",
    "★ **`N ∝ E_b/Φ`**. 1000 rpm at 210 V ⇒ **952 rpm** at 200 V (same flux).",
    "★ `T = 0.159ΦZI_a(P/A) = 9.55 E_bI_a/N`. Shaft torque `9.55 P/N` (10 kW at 1000 rpm ⇒ **95.5 N·m**).",
    "★ Mechanical power `E_bI_a` is **maximum when E_b = V/2** (armature efficiency then only 50 %, so never used).",
    "★ `N ∝ (V − I_aR_a)/Φ`: flux cut by 10 % at the same E_b ⇒ speed rises ≈ **11 %**.",
    "Efficiency: 220 V × 50 A in, 9.5 kW out ⇒ **86.4 %**. Speed regulation `(N₀ − N_FL)/N_FL` (1050/1000 ⇒ 5 %).",
    "★ Shunt motor (constant flux): **`T ∝ I_a`** — (developed) torque doubled ⇒ I_a doubled (ignoring rotational losses)."
   ]
  ],
  [
   "DC Machines",
   "Motor characteristics",
   [
    {
     "fig": "<svg viewBox=\"0 0 700 200\" width=\"700\"><path class=\"s\" d=\"M60 170 L380 170 M60 20 L60 170\"/><path class=\"sa\" d=\"M60.0,50.0 L63.0,50.1 L66.0,50.2 L69.0,50.4 L72.0,50.5 L75.0,50.6 L78.0,50.7 L81.0,50.8 L84.0,51.0 L87.0,51.1 L90.0,51.2 L93.0,51.3 L96.0,51.4 L99.0,51.6 L102.0,51.7 L105.0,51.8 L108.0,51.9 L111.0,52.0 L114.0,52.2 L117.0,52.3 L120.0,52.4 L123.0,52.5 L126.0,52.6 L129.0,52.8 L132.0,52.9 L135.0,53.0 L138.0,53.1 L141.0,53.2 L144.0,53.4 L147.0,53.5 L150.0,53.6 L153.0,53.7 L156.0,53.8 L159.0,54.0 L162.0,54.1 L165.0,54.2 L168.0,54.3 L171.0,54.4 L174.0,54.6 L177.0,54.7 L180.0,54.8 L183.0,54.9 L186.0,55.0 L189.0,55.2 L192.0,55.3 L195.0,55.4 L198.0,55.5 L201.0,55.6 L204.0,55.8 L207.0,55.9 L210.0,56.0 L213.0,56.1 L216.0,56.2 L219.0,56.4 L222.0,56.5 L225.0,56.6 L228.0,56.7 L231.0,56.8 L234.0,57.0 L237.0,57.1 L240.0,57.2 L243.0,57.3 L246.0,57.4 L249.0,57.6 L252.0,57.7 L255.0,57.8 L258.0,57.9 L261.0,58.0 L264.0,58.2 L267.0,58.3 L270.0,58.4 L273.0,58.5 L276.0,58.6 L279.0,58.8 L282.0,58.9 L285.0,59.0 L288.0,59.1 L291.0,59.2 L294.0,59.4 L297.0,59.5 L300.0,59.6 L303.0,59.7 L306.0,59.8 L309.0,60.0 L312.0,60.1 L315.0,60.2 L318.0,60.3 L321.0,60.4 L324.0,60.6 L327.0,60.7 L330.0,60.8 L333.0,60.9 L336.0,61.0 L339.0,61.2 L342.0,61.3 L345.0,61.4 L348.0,61.5 L351.0,61.6 L354.0,61.8 L357.0,61.9 L360.0,62.0\"/><path class=\"sr\" d=\"M75.0,69.2 L78.0,77.1 L81.0,84.0 L84.0,90.0 L87.0,95.3 L90.0,100.0 L93.0,104.2 L96.0,108.0 L99.0,111.4 L102.0,114.5 L105.0,117.4 L108.0,120.0 L111.0,122.4 L114.0,124.6 L117.0,126.7 L120.0,128.6 L123.0,130.3 L126.0,132.0 L129.0,133.5 L132.0,135.0 L135.0,136.4 L138.0,137.6 L141.0,138.9 L144.0,140.0 L147.0,141.1 L150.0,142.1 L153.0,143.1 L156.0,144.0 L159.0,144.9 L162.0,145.7 L165.0,146.5 L168.0,147.3 L171.0,148.0 L174.0,148.7 L177.0,149.4 L180.0,150.0 L183.0,150.6 L186.0,151.2 L189.0,151.8 L192.0,152.3 L195.0,152.8 L198.0,153.3 L201.0,153.8 L204.0,154.3 L207.0,154.7 L210.0,155.2 L213.0,155.6 L216.0,156.0 L219.0,156.4 L222.0,156.8 L225.0,157.1 L228.0,157.5 L231.0,157.8 L234.0,158.2 L237.0,158.5 L240.0,158.8 L243.0,159.1 L246.0,159.4 L249.0,159.7 L252.0,160.0 L255.0,160.3 L258.0,160.5 L261.0,160.8 L264.0,161.1 L267.0,161.3 L270.0,161.5 L273.0,161.8 L276.0,162.0 L279.0,162.2 L282.0,162.4 L285.0,162.7 L288.0,162.9 L291.0,163.1 L294.0,163.3 L297.0,163.4 L300.0,163.6 L303.0,163.8 L306.0,164.0 L309.0,164.2 L312.0,164.3 L315.0,164.5 L318.0,164.7 L321.0,164.8 L324.0,165.0 L327.0,165.2 L330.0,165.3 L333.0,165.5 L336.0,165.6 L339.0,165.7 L342.0,165.9 L345.0,166.0 L348.0,166.2 L351.0,166.3 L354.0,166.4 L357.0,166.5 L360.0,166.7\"/><path class=\"sg\" d=\"M60.0,45.0 L63.0,45.5 L66.0,46.1 L69.0,46.6 L72.0,47.2 L75.0,47.7 L78.0,48.2 L81.0,48.8 L84.0,49.3 L87.0,49.8 L90.0,50.3 L93.0,50.8 L96.0,51.3 L99.0,51.8 L102.0,52.3 L105.0,52.8 L108.0,53.3 L111.0,53.8 L114.0,54.3 L117.0,54.7 L120.0,55.2 L123.0,55.7 L126.0,56.1 L129.0,56.6 L132.0,57.0 L135.0,57.5 L138.0,57.9 L141.0,58.4 L144.0,58.8 L147.0,59.3 L150.0,59.7 L153.0,60.1 L156.0,60.6 L159.0,61.0 L162.0,61.4 L165.0,61.8 L168.0,62.2 L171.0,62.6 L174.0,63.0 L177.0,63.4 L180.0,63.8 L183.0,64.2 L186.0,64.6 L189.0,65.0 L192.0,65.3 L195.0,65.7 L198.0,66.1 L201.0,66.4 L204.0,66.8 L207.0,67.1 L210.0,67.5 L213.0,67.8 L216.0,68.2 L219.0,68.5 L222.0,68.9 L225.0,69.2 L228.0,69.5 L231.0,69.9 L234.0,70.2 L237.0,70.5 L240.0,70.8 L243.0,71.1 L246.0,71.4 L249.0,71.7 L252.0,72.0 L255.0,72.3 L258.0,72.6 L261.0,72.9 L264.0,73.2 L267.0,73.4 L270.0,73.7 L273.0,74.0 L276.0,74.2 L279.0,74.5 L282.0,74.7 L285.0,75.0 L288.0,75.2 L291.0,75.5 L294.0,75.7 L297.0,76.0 L300.0,76.2 L303.0,76.4 L306.0,76.7 L309.0,76.9 L312.0,77.1 L315.0,77.3 L318.0,77.5 L321.0,77.7 L324.0,77.9 L327.0,78.1 L330.0,78.3 L333.0,78.5 L336.0,78.7 L339.0,78.9 L342.0,79.0 L345.0,79.2 L348.0,79.4 L351.0,79.5 L354.0,79.7 L357.0,79.8 L360.0,80.0\"/><text x=\"380\" y=\"186\" text-anchor=\"end\" class=\"m\">torque (load) →</text><text x=\"66\" y=\"30\" class=\"m\">speed</text><text x=\"400\" y=\"50\" class=\"ac\">shunt: almost constant speed</text><text x=\"400\" y=\"74\" class=\"rd\">series: speed falls steeply;</text><text x=\"400\" y=\"92\" class=\"rd\">runs away at no load</text><text x=\"400\" y=\"118\" class=\"b\">cumulative compound: in between</text></svg>",
     "cap": "Speed against load torque."
    },
    [
     "Motor",
     "Torque",
     "Uses"
    ],
    [
     "Shunt",
     "T ∝ I_a",
     "lathes, machine tools, fans, centrifugal pumps, conveyors (constant speed)"
    ],
    [
     "**Series**",
     "**T ∝ I_a²** (unsaturated), ∝ I_a (saturated)",
     "**traction, cranes, hoists** (very high starting torque)"
    ],
    [
     "Cumulative compound",
     "between",
     "**presses, shears, punching** (with flywheel), elevators"
    ],
    "★ Series motor, current doubled: torque **4×** (unsaturated), **2×** (saturated).",
    "★ **Never start a series motor on no load** (or with a belt) — flux tiny ⇒ **dangerous runaway speed**.",
    "★ Field and armature currents of a series motor reverse together, so torque keeps its direction on AC — the **universal motor** is a series motor **specially built for AC/DC** (laminated field and yoke, fewer field turns, compensating winding); an ordinary DC series motor works poorly on AC.",
    "★ Series motor 230 V, **R_a + R_se = 0.5 Ω**, 1000 rpm at 20 A ⇒ at 40 A (Φ ∝ I): N = 1000 × (210/220) × (20/40) ≈ **477 rpm**.",
    "★ Shunt field opens while running light ⇒ **dangerously high speed**.",
    "★ Reverse rotation: reverse **either** armature **or** field (not both). Motor armature reaction shifts the neutral axis **against** rotation."
   ]
  ],
  [
   "DC Machines",
   "Starters",
   [
    "★ At start E_b = 0 ⇒ `I = V/R_a` (huge). Starter resistance `R = V/I_allowed − R_a` (220 V, 0.5 Ω, 40 A ⇒ **5 Ω**).",
    "★ **3-point starter**: **no-volt coil in series with the shunt field**; overload release in the line. Field weakening can drop out the no-volt coil.",
    "★ **4-point starter**: no-volt coil **across the supply** ⇒ used when **wide field-weakening speed control** is needed; ! it gives **no protection against field failure** (the 3-point starter does).",
    "2-point starter: series motors. Modern drives use thyristor/chopper soft start."
   ]
  ],
  [
   "DC Machines",
   "Speed control",
   [
    {
     "fig": "<svg viewBox=\"0 0 740 200\" width=\"740\"><path class=\"s\" d=\"M60 170 L460 170 M60 20 L60 170\"/><path class=\"s d\" d=\"M240 30 L240 170\"/><text x=\"240\" y=\"186\" text-anchor=\"middle\" class=\"b\">base speed</text><path class=\"sa\" d=\"M60 60 L240 60 Q330 90 450 130\"/><text x=\"100\" y=\"52\" class=\"ac\">torque</text><path class=\"sr\" d=\"M60 150 L240 60 L450 60\"/><text x=\"300\" y=\"52\" class=\"rd\">power</text><text x=\"150\" y=\"110\" text-anchor=\"middle\" class=\"m\">armature voltage control</text><text x=\"150\" y=\"126\" text-anchor=\"middle\" class=\"m\">(constant torque)</text><text x=\"345\" y=\"110\" text-anchor=\"middle\" class=\"m\">field weakening</text><text x=\"345\" y=\"126\" text-anchor=\"middle\" class=\"m\">(constant power)</text><text x=\"470\" y=\"40\">below base: armature V or R</text><text x=\"470\" y=\"62\">above base: weaken field</text><text x=\"470\" y=\"90\" class=\"m\">N ∝ (V − I_aR_a)/Φ</text></svg>",
     "cap": "Two regions of DC motor speed control."
    },
    "★ **Field (flux) control**: speeds **above base**; constant power; efficient.",
    "★ **Armature resistance control**: speeds **below rated**; wastes power; poor regulation.",
    "Ward-Leonard–Ilgner: adds a flywheel for fluctuating loads (rolling mills).",
    "★ **Ward-Leonard**: motor armature fed from a **separately excited generator driven by a prime mover**; smooth, wide, both directions; costly. Today: thyristor converters and choppers.",
    "Series motor: field diverter (faster), armature diverter (slower), tapped field, **series–parallel** (traction)."
   ]
  ],
  [
   "DC Machines",
   "Braking and testing",
   [
    "★ **Plugging**: reverse armature polarity — quickest stop, big current. **Dynamic (rheostatic)**: armature off supply onto a resistor. **Regenerative**: **E_b > V** (downhill train, lowering crane) — energy returned to supply.",
    [
     "Test",
     "For",
     "Key point"
    ],
    [
     "**Swinburne's**",
     "**shunt and compound** (constant flux)",
     "no-load test; not for series motors; cannot check full-load heating/commutation (Hopkinson's can)"
    ],
    [
     "**Hopkinson's**",
     "**two identical shunt machines**",
     "**regenerative**; supply gives only the losses"
    ],
    [
     "**Field's**",
     "**two identical series motors**",
     "fields in series; **non-regenerative** (generator output wasted in a load resistor)"
    ],
    [
     "**Retardation**",
     "shunt / separately excited (field kept constant)",
     "finds **stray (rotational) losses**"
    ],
    [
     "Brake test",
     "small motors",
     "direct loading; η = output (from brake torque) ÷ VI"
    ]
   ]
  ],
  [
   "DC Machines",
   "Questions likely in the exam",
   [
    "Q. 220 V, R_a 0.5 Ω, I_a 20 A. Back EMF? → **210 V**",
    "Q. E_b falls 210 → 200 V at the same flux, 1000 rpm. New speed? → **≈ 952 rpm**",
    "Q. Torque of a series motor before saturation? → **∝ I_a²**",
    "Q. Why not start a series motor on no load? → **dangerous high speed**",
    "Q. Motor for traction and cranes? → **DC series**",
    "Q. Motor for lathes (constant speed)? → **DC shunt**",
    "Q. Motor for presses and shears with flywheel? → **cumulative compound**",
    "Q. 220 V, R_a 0.5 Ω, limit 40 A. Starting resistance? → **5 Ω**",
    "Q. In a 3-point starter the no-volt coil is? → **in series with the shunt field**",
    "Q. 4-point starter is preferred when? → **wide speed control by field weakening**",
    "Q. Field control gives speeds? → **above base speed**",
    "Q. Ward-Leonard controls speed by? → **varying armature voltage from a separate generator**",
    "Q. Shunt field opens on a lightly loaded motor? → **runs at dangerously high speed**",
    "Q. Reverse a DC shunt motor by? → **reversing armature or field (one only)**",
    "Q. Swinburne's test suits? → **shunt and compound machines**",
    "Q. Hopkinson's test is? → **regenerative test on two identical machines**",
    "Q. Field's test is for? → **two identical series motors**",
    "Q. Retardation test finds? → **stray losses**",
    "Q. Regenerative braking happens when? → **E_b > V**",
    "Q. 10 kW at 1000 rpm. Shaft torque? → **95.5 N·m**",
    "Q. Max mechanical power when E_b = ? → **V/2**"
   ]
  ],
  [
   "Rajasthan GK",
   "Gurjara-Pratiharas",
   [
    "★ Region called **Gurjaratra**. Agnikula legend (*Prithviraj Raso*): Pratihara, Parmar, Chalukya, Chauhan born from a fire-pit at Mount Abu.",
    "★ **Nagabhata I** stopped the **Arab invasions** (8th c.). **Tripartite struggle** for Kannauj: **Pratiharas, Palas, Rashtrakutas**. Later capital **Kannauj**. Founder of the Mandore Pratiharas: **Harishchandra**; Bhinmal/Kannauj line: **Nagabhata I**.",
    "★ **Mihir Bhoj**: greatest Pratihara; title **'Adivaraha'**. Court poet of Mahendrapala I: Rajashekhar (*Karpuramanjari*).",
    "★ **Osian temples** (Jodhpur), 'Bhubaneswar of Rajasthan', are of the Pratihara period. Abhaneri Chand Baori (Dausa) is of the same era."
   ]
  ],
  [
   "Rajasthan GK",
   "Chauhans",
   [
    "★ Chauhans of **Shakambhari (Sambhar)**: founder **Vasudev**. **Ajayraj (Ajayaraja II)** founded **Ajmer (Ajayameru)** in the early 12th c.; fort **Taragarh ('Garh Beetli')** is also credited to him (some sources: Ajayaraja I). Arnoraj built Anasagar.",
    "★ **Vigraharaj IV (Visaldev)**: took Delhi from the Tomars; built a Sanskrit college later turned into the **Adhai Din ka Jhonpra**; wrote **'Harikeli Natak'**; his court poet **Somadeva** wrote *Lalita-Vigraharaja Natak*.",
    "★ **Prithviraj III**: **Tarain I (1191) — defeated Muhammad Ghori**; **Tarain II (1192) — lost** (Tarain is in Karnal, Haryana). His mother Karpuradevi was regent; minister Kadambavas. **'Prithviraj Raso' — Chand Bardai**; **'Prithviraj Vijay' — Jayanak**.",
    "★ Ranthambore (Chauhan branch set up by Govindraj): **Hammir Dev** lost to **Alauddin Khalji in 1301** (Alauddin's general Nusrat Khan died in the siege; exam convention: Rajasthan's first saka; some textbooks date Jaisalmer's first saka to 1295). *Hammir Mahakavya* — Nayachandra Suri.",
    "★ **Jalore** (Songara): **Kanhadadev** fought **Alauddin Khalji** (1311); *Kanhadade Prabandh* — Padmanabh. Siwana fell 1308.",
    "★ **Gagron** (Jhalawar, Khinchi Chauhans): saka of **1423** under **Achaldas Khinchi** against Hoshang Shah of Malwa.",
    "★ **Sirohi: Deora** Chauhans. **Bundi: Hada** Chauhans, founded **1342 by Rao Deva**. Kota separated from Bundi in 1631."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Pratihara ruler who checked the Arabs? → **Nagabhata I**",
    "Q. Greatest Pratihara with title 'Adivaraha'? → **Mihir Bhoj**",
    "Q. Tripartite struggle was over? → **Kannauj** (Pratiharas, Palas, Rashtrakutas)",
    "Q. Osian temples are called? → **Bhubaneswar of Rajasthan**",
    "Q. Founder of the Chauhans of Shakambhari? → **Vasudev**",
    "Q. Ajmer was founded by? → **Ajayraj**",
    "Q. Adhai Din ka Jhonpra was originally built by? → **Vigraharaj IV**",
    "Q. 'Harikeli Natak' was written by? → **Vigraharaj IV**",
    "Q. First Battle of Tarain (1191) result? → **Prithviraj defeated Ghori**",
    "Q. 'Prithviraj Raso' was written by? → **Chand Bardai**",
    "Q. Alauddin took Ranthambore from Hammir in? → **1301**",
    "Q. Bundi was founded in 1342 by? → **Rao Deva (Hada)**"
   ]
  ]
 ]
});
