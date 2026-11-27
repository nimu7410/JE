N(15, {
 "t": "DC Machines I: Construction, Windings & DC Generators",
 "b": "Rajasthan: Ancient Civilisations & Janapadas",
 "mock": 15,
 "asked": [
  "DC machines: 7 questions in 2011, 4 in 2013 (Rajasthan JEn)",
  "SSC JE: EMF equation (lap vs wave), parallel paths, voltage build-up conditions, critical resistance/speed, armature reaction remedies, interpoles, series generator as booster, max efficiency condition",
  "Rajasthan GK: Kalibangan, Ahar, Ganeshwar, Bairath (Matsya), Bagor"
 ],
 "likely": [
  "EMF with lap and wave winding",
  "Generated EMF of a shunt generator from terminal data",
  "Which generator for welding / booster",
  "Ploughed field at Kalibangan; Ganeshwar 'mother of copper cultures'; Rairh 'Tatanagar'"
 ],
 "s": [
  [
   "DC Machines",
   "Construction",
   [
    {
     "fig": "<svg viewBox=\"0 0 640 230\" width=\"640\"><circle class=\"fp\" cx=\"150\" cy=\"115\" r=\"100\"/><circle class=\"fs\" cx=\"150\" cy=\"115\" r=\"50\"/><text x=\"150\" y=\"119\" text-anchor=\"middle\" class=\"m\">armature</text><path class=\"fr\" d=\"M110 20 L190 20 L180 55 L120 55 Z\"/><text x=\"150\" y=\"42\" text-anchor=\"middle\" class=\"b\">N</text><path class=\"fa\" d=\"M110 210 L190 210 L180 175 L120 175 Z\"/><text x=\"150\" y=\"198\" text-anchor=\"middle\" class=\"b\">S</text><text x=\"30\" y=\"20\" class=\"m\">yoke</text><text x=\"300\" y=\"36\">yoke: support + flux return path</text><text x=\"300\" y=\"62\">poles: shunt field (thin, many turns)</text><text x=\"300\" y=\"84\">series field (thick, few turns)</text><text x=\"300\" y=\"106\">armature: laminated silicon steel</text><text x=\"300\" y=\"128\">commutator: Cu segments + mica</text><text x=\"300\" y=\"150\">brushes: carbon (≈ 2 V total drop)</text><text x=\"300\" y=\"178\" class=\"ac\">E = PΦZN/60A · lap A = P · wave A = 2</text></svg>",
     "cap": "Main parts of a DC machine."
    },
    "★ **Commutator** = **mechanical rectifier**: turns the AC induced in armature conductors into DC at the brushes (in a motor it acts as an inverter).",
    "★ **Carbon brushes**: self-lubricating; their contact resistance helps commutation. Total brush drop ≈ **2 V**.",
    "★ Armature core laminated (0.35–0.5 mm silicon steel) — laminations cut **eddy** loss, silicon steel cuts **hysteresis** loss. Commutator segments = number of coils."
   ]
  ],
  [
   "DC Machines",
   "Windings",
   [
    "★ Parallel paths: **lap A = P**; **wave A = 2** (any number of poles). Multiplex: lap mP, wave 2m. (6-pole wave ⇒ 2.)",
    "★ **Lap**: low voltage, **high current**; needs **equaliser rings** (unequal pole fluxes cause circulating currents).",
    "★ **Wave**: **high voltage, low current**; two brushes enough; **dummy coils** for mechanical balance.",
    "Frequency of armature current `f = PN/120` (4-pole, 1500 rpm ⇒ 50 Hz)."
   ]
  ],
  [
   "DC Machines",
   "EMF equation and generator types",
   [
    "★ **`E = PΦZN/(60A)`**. 4-pole, Z = 500, Φ = 0.02 Wb, 1200 rpm: lap ⇒ **200 V**, wave ⇒ **400 V**.",
    "★ `E ∝ ΦN`: 220 V at 1000 rpm ⇒ **264 V** at 1200 rpm. 8-pole lap, Z = 960, Φ = 0.04 Wb, 400 rpm ⇒ **256 V**.",
    "Types: separately excited; self-excited — shunt, series, compound (long/short shunt; cumulative/differential; over/flat/under-compounded).",
    "★ Shunt generator: `I_a = I_L + I_sh`, `E = V + I_aR_a` (+ brush drop). 50 A at 230 V, R_sh 115 Ω, R_a 0.1 Ω ⇒ I_a = 52 A, **E = 235.2 V** (237.2 V if 2 V brush drop is added).",
    "Series: `E = V + I(R_a + R_se)`. Long shunt: series field carries I_a; short shunt: carries I_L."
   ]
  ],
  [
   "DC Machines",
   "Voltage build-up",
   [
    {
     "fig": "<svg viewBox=\"0 0 680 210\" width=\"680\"><path class=\"s\" d=\"M60 170 L380 170 M60 25 L60 170\"/><path class=\"sa\" d=\"M60.0,160.0 L63.0,156.5 L66.0,153.0 L69.0,149.5 L72.0,146.0 L75.0,142.6 L78.0,139.2 L81.0,135.7 L84.0,132.4 L87.0,129.0 L90.0,125.7 L93.0,122.4 L96.0,119.2 L99.0,116.0 L102.0,112.9 L105.0,109.8 L108.0,106.8 L111.0,103.8 L114.0,100.9 L117.0,98.1 L120.0,95.3 L123.0,92.6 L126.0,89.9 L129.0,87.3 L132.0,84.8 L135.0,82.4 L138.0,80.0 L141.0,77.6 L144.0,75.4 L147.0,73.2 L150.0,71.1 L153.0,69.0 L156.0,67.0 L159.0,65.1 L162.0,63.3 L165.0,61.5 L168.0,59.7 L171.0,58.0 L174.0,56.4 L177.0,54.9 L180.0,53.4 L183.0,51.9 L186.0,50.5 L189.0,49.2 L192.0,47.9 L195.0,46.7 L198.0,45.5 L201.0,44.4 L204.0,43.3 L207.0,42.2 L210.0,41.2 L213.0,40.3 L216.0,39.4 L219.0,38.5 L222.0,37.6 L225.0,36.8 L228.0,36.1 L231.0,35.3 L234.0,34.6 L237.0,33.9 L240.0,33.3 L243.0,32.7 L246.0,32.1 L249.0,31.5 L252.0,31.0 L255.0,30.5 L258.0,30.0 L261.0,29.5 L264.0,29.0 L267.0,28.6 L270.0,28.2 L273.0,27.8 L276.0,27.4 L279.0,27.1 L282.0,26.8 L285.0,26.4 L288.0,26.1 L291.0,25.8 L294.0,25.6 L297.0,25.3 L300.0,25.0 L303.0,24.8 L306.0,24.6 L309.0,24.3 L312.0,24.1 L315.0,23.9 L318.0,23.7 L321.0,23.6 L324.0,23.4 L327.0,23.2 L330.0,23.1 L333.0,22.9 L336.0,22.8 L339.0,22.7 L342.0,22.5 L345.0,22.4 L348.0,22.3 L351.0,22.2 L354.0,22.1 L357.0,22.0 L360.0,21.9\"/><path class=\"sr d\" d=\"M60 170 L200 30\"/><text x=\"120\" y=\"16\" class=\"rd\">critical resistance line (tangent to OCC)</text><path class=\"sg d\" d=\"M60 170 L360 60\"/><text x=\"365\" y=\"62\" class=\"m\">R_f below critical ⇒ builds up</text><text x=\"54\" y=\"162\" text-anchor=\"end\" class=\"m\">residual</text><text x=\"380\" y=\"186\" text-anchor=\"end\" class=\"m\">field current I_f →</text><text x=\"66\" y=\"30\" class=\"m\">E₀</text><text x=\"420\" y=\"110\" class=\"b\">Build-up needs:</text><text x=\"420\" y=\"130\" class=\"m\">residual magnetism · field aiding</text><text x=\"420\" y=\"148\" class=\"m\">R_f &lt; critical · speed &gt; critical</text></svg>",
     "cap": "Open-circuit characteristic and the critical resistance."
    },
    "★ **Critical field resistance** = slope of the tangent to the OCC; above it a shunt generator will not build up. **Critical speed** = speed at which the actual field resistance becomes critical.",
    "★ Lost residual magnetism ⇒ **flash the field** with a battery. Wrong field connection ⇒ reverse the field terminals.",
    "! A heavy load across a shunt generator stops build-up — it is NOT a condition for build-up. (A series generator needs a load to build up.)"
   ]
  ],
  [
   "DC Machines",
   "Characteristics and uses",
   [
    {
     "fig": "<svg viewBox=\"0 0 720 210\" width=\"720\"><path class=\"s\" d=\"M60 170 L380 170 M60 20 L60 170\"/><path class=\"sg\" d=\"M60.0,55.0 L63.0,54.8 L66.0,54.7 L69.0,54.5 L72.0,54.4 L75.0,54.2 L78.0,54.1 L81.0,54.0 L84.0,53.8 L87.0,53.7 L90.0,53.5 L93.0,53.3 L96.0,53.2 L99.0,53.0 L102.0,52.9 L105.0,52.8 L108.0,52.6 L111.0,52.5 L114.0,52.3 L117.0,52.2 L120.0,52.0 L123.0,51.8 L126.0,51.7 L129.0,51.5 L132.0,51.4 L135.0,51.2 L138.0,51.1 L141.0,51.0 L144.0,50.8 L147.0,50.7 L150.0,50.5 L153.0,50.3 L156.0,50.2 L159.0,50.0 L162.0,49.9 L165.0,49.8 L168.0,49.6 L171.0,49.5 L174.0,49.3 L177.0,49.2 L180.0,49.0 L183.0,48.8 L186.0,48.7 L189.0,48.5 L192.0,48.4 L195.0,48.2 L198.0,48.1 L201.0,48.0 L204.0,47.8 L207.0,47.7 L210.0,47.5 L213.0,47.3 L216.0,47.2 L219.0,47.0 L222.0,46.9 L225.0,46.8 L228.0,46.6 L231.0,46.5 L234.0,46.3 L237.0,46.2 L240.0,46.0 L243.0,45.8 L246.0,45.7 L249.0,45.5 L252.0,45.4 L255.0,45.2 L258.0,45.1 L261.0,45.0 L264.0,44.8 L267.0,44.7 L270.0,44.5 L273.0,44.3 L276.0,44.2 L279.0,44.0 L282.0,43.9 L285.0,43.8 L288.0,43.6 L291.0,43.5 L294.0,43.3 L297.0,43.2 L300.0,43.0 L303.0,42.8 L306.0,42.7 L309.0,42.5 L312.0,42.4 L315.0,42.2 L318.0,42.1 L321.0,41.9 L324.0,41.8 L327.0,41.7 L330.0,41.5 L333.0,41.3 L336.0,41.2 L339.0,41.1 L342.0,40.9 L345.0,40.8 L348.0,40.6 L351.0,40.4 L354.0,40.3 L357.0,40.2 L360.0,40.0\"/><path class=\"sa\" d=\"M60.0,50.0 L63.0,50.2 L66.0,50.3 L69.0,50.5 L72.0,50.6 L75.0,50.8 L78.0,50.9 L81.0,51.0 L84.0,51.2 L87.0,51.3 L90.0,51.5 L93.0,51.7 L96.0,51.8 L99.0,52.0 L102.0,52.1 L105.0,52.2 L108.0,52.4 L111.0,52.5 L114.0,52.7 L117.0,52.8 L120.0,53.0 L123.0,53.2 L126.0,53.3 L129.0,53.5 L132.0,53.6 L135.0,53.8 L138.0,53.9 L141.0,54.0 L144.0,54.2 L147.0,54.3 L150.0,54.5 L153.0,54.7 L156.0,54.8 L159.0,55.0 L162.0,55.1 L165.0,55.2 L168.0,55.4 L171.0,55.5 L174.0,55.7 L177.0,55.8 L180.0,56.0 L183.0,56.2 L186.0,56.3 L189.0,56.5 L192.0,56.6 L195.0,56.8 L198.0,56.9 L201.0,57.0 L204.0,57.2 L207.0,57.3 L210.0,57.5 L213.0,57.7 L216.0,57.8 L219.0,58.0 L222.0,58.1 L225.0,58.2 L228.0,58.4 L231.0,58.5 L234.0,58.7 L237.0,58.8 L240.0,59.0 L243.0,59.2 L246.0,59.3 L249.0,59.5 L252.0,59.6 L255.0,59.8 L258.0,59.9 L261.0,60.0 L264.0,60.2 L267.0,60.3 L270.0,60.5 L273.0,60.7 L276.0,60.8 L279.0,61.0 L282.0,61.1 L285.0,61.2 L288.0,61.4 L291.0,61.5 L294.0,61.7 L297.0,61.8 L300.0,62.0 L303.0,62.2 L306.0,62.3 L309.0,62.5 L312.0,62.6 L315.0,62.8 L318.0,62.9 L321.0,63.0 L324.0,63.2 L327.0,63.3 L330.0,63.5 L333.0,63.7 L336.0,63.8 L339.0,64.0 L342.0,64.1 L345.0,64.2 L348.0,64.4 L351.0,64.5 L354.0,64.7 L357.0,64.8 L360.0,65.0\"/><path class=\"s\" d=\"M60.0,50.0 L63.0,50.3 L66.0,50.5 L69.0,50.8 L72.0,51.1 L75.0,51.3 L78.0,51.6 L81.0,51.9 L84.0,52.3 L87.0,52.6 L90.0,52.9 L93.0,53.2 L96.0,53.6 L99.0,53.9 L102.0,54.3 L105.0,54.7 L108.0,55.0 L111.0,55.4 L114.0,55.8 L117.0,56.2 L120.0,56.6 L123.0,57.0 L126.0,57.4 L129.0,57.9 L132.0,58.3 L135.0,58.8 L138.0,59.2 L141.0,59.7 L144.0,60.1 L147.0,60.6 L150.0,61.1 L153.0,61.6 L156.0,62.1 L159.0,62.6 L162.0,63.1 L165.0,63.7 L168.0,64.2 L171.0,64.7 L174.0,65.3 L177.0,65.8 L180.0,66.4 L183.0,67.0 L186.0,67.6 L189.0,68.1 L192.0,68.7 L195.0,69.3 L198.0,70.0 L201.0,70.6 L204.0,71.2 L207.0,71.9 L210.0,72.5 L213.0,73.2 L216.0,73.8 L219.0,74.5 L222.0,75.2 L225.0,75.8 L228.0,76.5 L231.0,77.2 L234.0,78.0 L237.0,78.7 L240.0,79.4 L243.0,80.1 L246.0,80.9 L249.0,81.6 L252.0,82.4 L255.0,83.2 L258.0,83.9 L261.0,84.7 L264.0,85.5 L267.0,86.3 L270.0,87.1 L273.0,87.9 L276.0,88.7 L279.0,89.6 L282.0,90.4 L285.0,91.2 L288.0,92.1 L291.0,93.0 L294.0,93.8 L297.0,94.7 L300.0,95.6 L303.0,96.5 L306.0,97.4 L309.0,98.3 L312.0,99.2 L315.0,100.2 L318.0,101.1 L321.0,102.0 L324.0,103.0 L327.0,103.9 L330.0,104.9 L333.0,105.9 L336.0,106.9 L339.0,107.8 L342.0,108.8 L345.0,109.8 L348.0,110.9 L351.0,111.9 L354.0,112.9 L357.0,114.0 L360.0,115.0\"/><path class=\"sr\" d=\"M60.0,160.0 L63.0,156.8 L66.0,153.6 L69.0,150.4 L72.0,147.2 L75.0,144.1 L78.0,141.0 L81.0,137.8 L84.0,134.8 L87.0,131.7 L90.0,128.7 L93.0,125.7 L96.0,122.8 L99.0,119.9 L102.0,117.1 L105.0,114.3 L108.0,111.6 L111.0,108.9 L114.0,106.3 L117.0,103.8 L120.0,101.3 L123.0,98.9 L126.0,96.5 L129.0,94.2 L132.0,92.0 L135.0,89.9 L138.0,87.8 L141.0,85.7 L144.0,83.8 L147.0,81.9 L150.0,80.1 L153.0,78.3 L156.0,76.6 L159.0,75.0 L162.0,73.5 L165.0,72.0 L168.0,70.5 L171.0,69.1 L174.0,67.8 L177.0,66.6 L180.0,65.4 L183.0,64.2 L186.0,63.1 L189.0,62.1 L192.0,61.1 L195.0,60.2 L198.0,59.3 L201.0,58.5 L204.0,57.7 L207.0,56.9 L210.0,56.2 L213.0,55.6 L216.0,55.0 L219.0,54.4 L222.0,53.8 L225.0,53.3 L228.0,52.9 L231.0,52.4 L234.0,52.0 L237.0,51.6 L240.0,51.3 L243.0,51.0 L246.0,50.7 L249.0,50.4 L252.0,50.2 L255.0,50.0 L258.0,49.8 L261.0,49.6 L264.0,49.4 L267.0,49.3 L270.0,49.2 L273.0,49.1 L276.0,49.0 L279.0,49.0 L282.0,49.0 L285.0,48.9 L288.0,48.9 L291.0,48.9 L294.0,49.0 L297.0,49.0 L300.0,49.0 L303.0,49.1 L306.0,49.2 L309.0,49.2 L312.0,49.3 L315.0,49.4 L318.0,49.5 L321.0,49.7 L324.0,49.8 L327.0,49.9 L330.0,50.1 L333.0,50.2 L336.0,50.4 L339.0,50.6 L342.0,50.7 L345.0,50.9 L348.0,51.1 L351.0,51.3 L354.0,51.5 L357.0,51.7 L360.0,51.9\"/><path class=\"sr d\" d=\"M60.0,50.0 L63.0,50.0 L66.0,50.0 L69.0,50.1 L72.0,50.2 L75.0,50.3 L78.0,50.4 L81.0,50.6 L84.0,50.8 L87.0,51.0 L90.0,51.2 L93.0,51.5 L96.0,51.7 L99.0,52.0 L102.0,52.4 L105.0,52.7 L108.0,53.1 L111.0,53.5 L114.0,53.9 L117.0,54.3 L120.0,54.8 L123.0,55.3 L126.0,55.8 L129.0,56.3 L132.0,56.9 L135.0,57.5 L138.0,58.1 L141.0,58.7 L144.0,59.4 L147.0,60.1 L150.0,60.8 L153.0,61.5 L156.0,62.3 L159.0,63.1 L162.0,63.9 L165.0,64.7 L168.0,65.6 L171.0,66.4 L174.0,67.3 L177.0,68.3 L180.0,69.2 L183.0,70.2 L186.0,71.2 L189.0,72.2 L192.0,73.2 L195.0,74.3 L198.0,75.4 L201.0,76.5 L204.0,77.6 L207.0,78.8 L210.0,80.0 L213.0,81.2 L216.0,82.4 L219.0,83.7 L222.0,85.0 L225.0,86.3 L228.0,87.6 L231.0,89.0 L234.0,90.4 L237.0,91.8 L240.0,93.2 L243.0,94.7 L246.0,96.1 L249.0,97.6 L252.0,99.2 L255.0,100.7 L258.0,102.3 L261.0,103.9 L264.0,105.5 L267.0,107.1 L270.0,108.8 L273.0,110.5 L276.0,112.2 L279.0,113.9 L282.0,115.7 L285.0,117.5 L288.0,119.3 L291.0,121.1 L294.0,123.0 L297.0,124.9 L300.0,126.8 L303.0,128.7 L306.0,130.7 L309.0,132.7 L312.0,134.7 L315.0,136.7 L318.0,138.8 L321.0,140.8 L324.0,142.9 L327.0,145.1 L330.0,147.2 L333.0,149.4 L336.0,151.6 L339.0,153.8 L342.0,156.0 L345.0,158.3 L348.0,160.6 L351.0,162.9 L354.0,165.2 L357.0,167.6 L360.0,170.0\"/><text x=\"380\" y=\"186\" text-anchor=\"end\" class=\"m\">load current →</text><text x=\"66\" y=\"30\" class=\"m\">V</text><text x=\"400\" y=\"40\" class=\"b\">over-compounded (rises)</text><text x=\"400\" y=\"62\" class=\"ac\">separately excited</text><text x=\"400\" y=\"84\">shunt (droops)</text><text x=\"400\" y=\"106\" class=\"rd\">series (rises: booster)</text><text x=\"400\" y=\"128\" class=\"rd\">differential (falls fast: welding)</text></svg>",
     "cap": "External characteristics (terminal voltage vs load current)."
    },
    "★ **Series generator** — voltage rises with load (until saturation) ⇒ **booster** in DC feeders.",
    "★ **Over-compounded** — full-load voltage > no-load (makes up feeder drop). **Differentially compounded** — falls fast ⇒ **arc welding**.",
    "Shunt: battery charging, excitation. Separately excited: Ward-Leonard, electroplating. Parallel series/compound generators need an **equaliser bar**."
   ]
  ],
  [
   "DC Machines",
   "Armature reaction and commutation",
   [
    "★ Armature reaction **distorts and weakens** the main field and **shifts the neutral axis** — forward (with rotation) in a generator, backward in a motor.",
    "★ **Compensating winding**: in **pole-face slots**, **in series with the armature**; cancels armature reaction under the poles (big machines, heavy load swings).",
    "★ **Interpoles**: small poles **between main poles**, **in series with the armature**; cancel the **reactance voltage** ⇒ sparkless commutation. Polarity: generator — same as the **next** main pole (in rotation direction); motor — same as the **previous** pole.",
    "★ Sparking cause: **reactance voltage** (`L di/dt` of the coil being commutated). Without interpoles shift brushes **forward in a generator, backward in a motor**.",
    "Demagnetising AT/pole = `Z·I_c·θ/360`; cross-magnetising AT/pole = `Z·I_c(1/2P − θ/360)` (θ = mechanical brush shift)."
   ]
  ],
  [
   "DC Machines",
   "Losses and efficiency",
   [
    "★ Losses: copper (armature, field, brush), iron (armature), mechanical. **Constant losses = iron + mechanical + shunt-field copper**.",
    "★ **Max efficiency when armature copper loss = constant losses** ⇒ `I = √(W_c/R_a)` (400 W, 0.25 Ω ⇒ **40 A**). 10 kW out, 1 kW loss ⇒ **90.9 %**.",
    "Generator regulation = (V_no-load − V_full-load)/V_full-load. Brushes: lap = P, wave = 2 (minimum). Commutator insulation: micanite."
   ]
  ],
  [
   "DC Machines",
   "Questions likely in the exam",
   [
    "Q. 4-pole lap, Z = 500, Φ = 0.02 Wb, 1200 rpm. EMF? → **200 V**",
    "Q. Same machine wave-wound? → **400 V**",
    "Q. Lap winding suits? → **low voltage, high current**",
    "Q. Commutator in a generator? → **converts armature AC to DC at the brushes**",
    "Q. Why carbon brushes? → **self-lubricating, contact resistance aids commutation**",
    "Q. Shunt field winding has? → **many turns of thin wire**",
    "Q. Shunt gen 50 A at 230 V, R_sh 115 Ω, R_a 0.1 Ω. E? → **235.2 V**",
    "Q. Critical field resistance is? → **resistance above which the generator will not build up**",
    "Q. NOT a build-up condition? → **a heavy load across the terminals**",
    "Q. Armature reaction in a generator shifts the MNA? → **in the direction of rotation**",
    "Q. Compensating winding is placed? → **in pole-face slots, in series with armature**",
    "Q. Interpoles are connected? → **in series with the armature**",
    "Q. Main cause of sparking? → **reactance voltage**",
    "Q. Series generator is used as? → **booster**",
    "Q. Generator for arc welding? → **differentially compounded**",
    "Q. Max efficiency when? → **armature copper loss = constant losses**",
    "Q. Equaliser rings are used in? → **lap windings**",
    "Q. Parallel paths in a 6-pole wave winding? → **2**",
    "Q. Total brush drop with carbon brushes? → **≈ 2 V**",
    "Q. Residual magnetism lost. Remedy? → **flash the field from a battery**"
   ]
  ],
  [
   "Rajasthan GK",
   "Harappan and Chalcolithic sites",
   [
    [
     "Site",
     "District / river",
     "Key facts"
    ],
    [
     "**Kalibangan**",
     "Hanumangarh / Ghaggar",
     "noted by Tessitori (1917–18), identified as Harappan by **Amalanand Ghosh (1952)**; dug by B.B. Lal, B.K. Thapar; 'black bangles'; **earliest ploughed field** (pre-Harappan level); fire altars"
    ],
    [
     "**Ahar** (Tambavati)",
     "Udaipur / Ahar (Ayad), tributary of the Berach",
     "copper culture; Dhulkot mound; black-and-red ware"
    ],
    [
     "**Ganeshwar**",
     "Neem ka Thana tehsil, Sikar / Kantli",
     "**'mother of copper cultures'**; copper to Harappans"
    ],
    [
     "**Bagor**",
     "Bhilwara / Kothari",
     "Mesolithic; **early evidence of animal domestication**"
    ],
    [
     "Balathal",
     "Udaipur",
     "Chalcolithic; ≈ 4,000-year-old leprosy skeleton"
    ],
    [
     "Gilund",
     "Rajsamand / Banas",
     "Chalcolithic"
    ],
    [
     "**Rairh**",
     "Tonk",
     "**'Tatanagar of ancient India'** (iron); ≈ 3,000 **punch-marked coins**"
    ],
    [
     "**Rangmahal**",
     "Sri Ganganagar (Suratgarh)",
     "Kushan era; Swedish team of **Hanna Rydh**"
    ],
    [
     "**Bairath (Viratnagar)**",
     "Kotputli-Behror (earlier Jaipur)",
     "capital of **Matsya**; Ashoka's **Bhabru edict**; Bijak ki Pahadi chaitya; dug by Dayaram Sahni (1935–36)"
    ],
    [
     "**Nagari (Madhyamika)**",
     "Chittorgarh",
     "**Shivi** janapada"
    ],
    "★ Remember: Kalibangan – ploughed field; Ganeshwar – copper mother; Ahar – Tambavati; Bagor – animal domestication; Rairh – Tatanagar; Bairath – Matsya, Bhabru edict."
   ]
  ],
  [
   "Rajasthan GK",
   "Janapadas",
   [
    [
     "Janapada",
     "Region",
     "Capital"
    ],
    [
     "**Matsya**",
     "Jaipur–Alwar–Bharatpur",
     "**Viratnagar**"
    ],
    [
     "**Shurasena**",
     "Bharatpur, Dholpur, Karauli",
     "**Mathura**"
    ],
    [
     "Kuru",
     "north Alwar",
     "Indraprastha"
    ],
    [
     "**Shivi**",
     "Chittorgarh",
     "**Madhyamika (Nagari)**"
    ],
    [
     "**Jangal Desh**",
     "Bikaner–Jodhpur",
     "**Ahichhatrapur (Nagaur)**"
    ],
    [
     "**Yaudheya** (republic)",
     "Ganganagar–Hanumangarh",
     "—"
    ],
    [
     "Malava",
     "Jaipur–Tonk",
     "Malav Nagar"
    ],
    "★ Samudragupta's Prayag pillar records the submission of the Malavas, Yaudheyas and Arjunayanas (Alwar–Bharatpur).",
    "★ **Bhinmal (Jalore)**: mathematician **Brahmagupta** and poet **Magha**. Hiuen Tsang visited Bairath and Bhinmal.",
    "Inscriptions: **Barli** (Ajmer) — oldest in Rajasthan; **Ghosundi** (Chittorgarh) — Bhagavata worship.",
    "Ancient regional names: Medpat (Mewar), Maru (Marwar), Jangal (Bikaner), Dhundhar (Jaipur), Mewat (Alwar), Vagad (Dungarpur–Banswara)."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Kalibangan is in? → **Hanumangarh**",
    "Q. Kalibangan was identified (1952) by? → **Amalanand Ghosh**",
    "Q. 'Kalibangan' means? → **black bangles**",
    "Q. Earliest ploughed field found at? → **Kalibangan**",
    "Q. Ahar ('Tambavati') is near? → **Udaipur**",
    "Q. 'Mother of copper cultures'? → **Ganeshwar (Sikar)**",
    "Q. Bairath was the capital of? → **Matsya**",
    "Q. Bhabru edict was found at? → **Bairath**",
    "Q. Bagor (animal domestication) is in? → **Bhilwara**",
    "Q. 'Tatanagar of ancient India'? → **Rairh (Tonk)**",
    "Q. Capital of Jangal Desh? → **Ahichhatrapur (Nagaur)**",
    "Q. Nagari (Madhyamika) belonged to? → **Shivi janapada**"
   ]
  ]
 ]
});
