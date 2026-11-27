N(5, {
 "t": "Transients, Two-port Networks & Filters",
 "b": "Rajasthan: Soils, Vegetation & Forests",
 "mock": 5,
 "asked": [
  "2013 (Rajasthan JEn): time constant, two-port parameters, Laplace models of L and C",
  "2025 (Rajasthan JEn): **ABCD parameters**",
  "SSC JE: 63.2 % after τ, 5τ to settle, L and C at t = 0⁺, critical damping R = 2√(L/C), h-parameters for BJT, reciprocity AD − BC = 1",
  "Rajasthan GK: state tree Khejri, Khejarli 1730, largest forest district, soils by region"
 ],
 "likely": [
  "Time constant and value at t = τ",
  "Which parameters add for series/parallel/cascade connection",
  "Cut-off frequency of an RC filter; 20 dB/decade",
  "Forest cover ≈ 4.9 %, Dhok most common tree, gypsum for alkaline soil, Sewan grass in Jaisalmer"
 ],
 "s": [
  [
   "Network Theory",
   "First-order transients (RC, RL)",
   [
    {
     "fig": "<svg viewBox=\"0 0 620 215\" width=\"620\"><text x=\"175\" y=\"18\" text-anchor=\"middle\" class=\"b\">Charging (growth)</text><path class=\"s\" d=\"M50 170 L310 170 M50 30 L50 170\"/><path class=\"sa\" d=\"M50.0,170.0 L52.1,164.1 L54.2,158.4 L56.3,153.0 L58.4,147.9 L60.5,142.9 L62.6,138.3 L64.7,133.8 L66.8,129.5 L68.9,125.4 L71.0,121.5 L73.1,117.8 L75.2,114.3 L77.3,110.9 L79.4,107.6 L81.5,104.6 L83.6,101.6 L85.7,98.8 L87.8,96.1 L89.9,93.6 L92.0,91.1 L94.1,88.8 L96.2,86.6 L98.3,84.4 L100.4,82.4 L102.5,80.5 L104.6,78.6 L106.7,76.9 L108.8,75.2 L110.9,73.6 L113.0,72.1 L115.1,70.6 L117.2,69.2 L119.3,67.9 L121.4,66.6 L123.5,65.4 L125.6,64.2 L127.7,63.1 L129.8,62.1 L131.9,61.1 L134.0,60.1 L136.1,59.2 L138.2,58.3 L140.3,57.5 L142.4,56.7 L144.5,55.9 L146.6,55.2 L148.7,54.5 L150.8,53.8 L152.9,53.2 L155.0,52.6 L157.1,52.0 L159.2,51.5 L161.3,51.0 L163.4,50.5 L165.5,50.0 L167.6,49.5 L169.7,49.1 L171.8,48.7 L173.9,48.3 L176.0,47.9 L178.1,47.5 L180.2,47.2 L182.3,46.9 L184.4,46.6 L186.5,46.3 L188.6,46.0 L190.7,45.7 L192.8,45.4 L194.9,45.2 L197.0,45.0 L199.1,44.7 L201.2,44.5 L203.3,44.3 L205.4,44.1 L207.5,43.9 L209.6,43.7 L211.7,43.6 L213.8,43.4 L215.9,43.3 L218.0,43.1 L220.1,43.0 L222.2,42.8 L224.3,42.7 L226.4,42.6 L228.5,42.5 L230.6,42.3 L232.7,42.2 L234.8,42.1 L236.9,42.0 L239.0,41.9 L241.1,41.9 L243.2,41.8 L245.3,41.7 L247.4,41.6 L249.5,41.5 L251.6,41.5 L253.7,41.4 L255.8,41.3 L257.9,41.3 L260.0,41.2 L262.1,41.2 L264.2,41.1 L266.3,41.1 L268.4,41.0 L270.5,41.0 L272.6,40.9 L274.7,40.9 L276.8,40.8 L278.9,40.8 L281.0,40.8 L283.1,40.7 L285.2,40.7 L287.3,40.7 L289.4,40.6 L291.5,40.6 L293.6,40.6 L295.7,40.6 L297.8,40.5 L299.9,40.5 L302.0,40.5\"/><path class=\"sr d\" d=\"M95 170 L95 87.8 L50 87.8\"/><text x=\"99\" y=\"84\" class=\"m\">63.2 % at t = τ</text><path class=\"sg d\" d=\"M275 170 L275 41\"/><text x=\"275\" y=\"186\" text-anchor=\"middle\" class=\"m\">5τ ≈ 99 %</text><text x=\"95\" y=\"186\" text-anchor=\"middle\" class=\"m\">τ</text><text x=\"44\" y=\"44\" text-anchor=\"end\" class=\"m\">final</text><text x=\"490\" y=\"18\" text-anchor=\"middle\" class=\"b\">Discharging (decay)</text><path class=\"s\" d=\"M350 170 L590 170 M350 30 L350 170\"/><path class=\"sa\" d=\"M350.0,40.0 L351.8,46.3 L353.5,52.4 L355.2,58.1 L357.0,63.6 L358.8,68.8 L360.5,73.7 L362.2,78.4 L364.0,82.9 L365.8,87.1 L367.5,91.2 L369.2,95.0 L371.0,98.7 L372.8,102.1 L374.5,105.4 L376.2,108.6 L378.0,111.6 L379.8,114.4 L381.5,117.1 L383.2,119.7 L385.0,122.2 L386.8,124.5 L388.5,126.7 L390.2,128.8 L392.0,130.8 L393.8,132.8 L395.5,134.6 L397.2,136.3 L399.0,137.9 L400.8,139.5 L402.5,141.0 L404.2,142.4 L406.0,143.8 L407.8,145.0 L409.5,146.3 L411.2,147.4 L413.0,148.5 L414.8,149.6 L416.5,150.6 L418.2,151.5 L420.0,152.4 L421.8,153.3 L423.5,154.1 L425.2,154.9 L427.0,155.6 L428.8,156.3 L430.5,157.0 L432.2,157.6 L434.0,158.2 L435.8,158.8 L437.5,159.3 L439.2,159.8 L441.0,160.3 L442.8,160.8 L444.5,161.3 L446.2,161.7 L448.0,162.1 L449.8,162.5 L451.5,162.8 L453.2,163.2 L455.0,163.5 L456.8,163.8 L458.5,164.1 L460.2,164.4 L462.0,164.7 L463.8,165.0 L465.5,165.2 L467.2,165.4 L469.0,165.7 L470.8,165.9 L472.5,166.1 L474.2,166.3 L476.0,166.4 L477.8,166.6 L479.5,166.8 L481.2,166.9 L483.0,167.1 L484.8,167.2 L486.5,167.4 L488.2,167.5 L490.0,167.6 L491.8,167.7 L493.5,167.8 L495.2,168.0 L497.0,168.1 L498.8,168.1 L500.5,168.2 L502.2,168.3 L504.0,168.4 L505.8,168.5 L507.5,168.6 L509.2,168.6 L511.0,168.7 L512.8,168.8 L514.5,168.8 L516.2,168.9 L518.0,168.9 L519.8,169.0 L521.5,169.0 L523.2,169.1 L525.0,169.1 L526.8,169.2 L528.5,169.2 L530.2,169.2 L532.0,169.3 L533.8,169.3 L535.5,169.4 L537.2,169.4 L539.0,169.4 L540.8,169.4 L542.5,169.5 L544.2,169.5 L546.0,169.5 L547.8,169.5 L549.5,169.6 L551.2,169.6 L553.0,169.6 L554.8,169.6 L556.5,169.6 L558.2,169.7 L560.0,169.7\"/><path class=\"sr d\" d=\"M385 170 L385 122.2 L350 122.2\"/><text x=\"390\" y=\"116\" class=\"m\">36.8 % left at τ</text><text x=\"385\" y=\"186\" text-anchor=\"middle\" class=\"m\">τ</text><text x=\"310\" y=\"208\" text-anchor=\"middle\" class=\"ac\">τ = RC (capacitor) or L/R (inductor)</text></svg>",
     "cap": "Every first-order response is one of these two curves."
    },
    "★ `τ = RC` or `τ = L/R`. (L = 2 H, R = 4 Ω ⇒ 0.5 s. 1 MΩ × 10 μF ⇒ 10 s.)",
    "★ Growth `x = X(1 − e^{−t/τ})`: **63.2 % at τ**, 86.5 % at 2τ, 95 % at 3τ, **≈ 99 % at 5τ** (taken as complete).",
    "★ Decay `x = X₀e^{−t/τ}`: **36.8 % left at τ**. Half value at `t = 0.693τ`.",
    "★ General rule: `x(t) = x(∞) + [x(0⁺) − x(∞)]e^{−t/τ}`; τ uses the Thevenin R seen by L or C.",
    "Example: 10 V, R = 5 Ω, L = 1 H ⇒ τ = 0.2 s; i(0.2 s) = 2(1 − e⁻¹) = **1.26 A**.",
    "Charging current `i = (V/R)e^{−t/τ}` (starts at V/R, falls to 0).",
    "RC **integrator**: output across C with τ ≫ T. RC **differentiator**: output across R with τ ≪ T.",
    "★ Charging an **uncharged** capacitor from a DC source: energy stored = ½CV² and the **same ½CV² is lost in R** ⇒ efficiency 50 %, whatever R is.",
    "Damped frequency `ω_d = √(ω₀² − α²)`. For τ, find R_th with independent sources killed (keep dependent sources)."
   ]
  ],
  [
   "Network Theory",
   "Switching rules (t = 0⁺ and t = ∞)",
   [
    [
     "Element",
     "t = 0⁺, no stored energy",
     "t = 0⁺, stored energy",
     "t = ∞ (DC)"
    ],
    [
     "Capacitor",
     "short circuit",
     "voltage source V₀",
     "open circuit"
    ],
    [
     "Inductor",
     "open circuit",
     "current source I₀",
     "short circuit"
    ],
    "★ **Capacitor voltage and inductor current cannot change suddenly**. Capacitor current and inductor voltage can jump.",
    "! Opening a switch in an inductive circuit gives a big `L di/dt` spark; a freewheeling diode or snubber prevents it."
   ]
  ],
  [
   "Network Theory",
   "Second-order (RLC) transients",
   [
    {
     "fig": "<svg viewBox=\"0 0 640 200\" width=\"640\"><path class=\"s\" d=\"M50 170 L470 170 M50 30 L50 170\"/><path class=\"s d\" d=\"M50 70 L470 70\"/><path class=\"sr\" d=\"M50.0,170.0 L52.0,169.5 L54.0,168.1 L56.0,165.7 L58.0,162.6 L60.0,158.7 L62.0,154.1 L64.0,149.0 L66.0,143.3 L68.0,137.2 L70.0,130.7 L72.0,124.0 L74.0,117.0 L76.0,109.9 L78.0,102.8 L80.0,95.7 L82.0,88.8 L84.0,81.9 L86.0,75.3 L88.0,69.0 L90.0,62.9 L92.0,57.3 L94.0,52.0 L96.0,47.2 L98.0,42.8 L100.0,38.9 L102.0,35.5 L104.0,32.6 L106.0,30.2 L108.0,28.3 L110.0,26.9 L112.0,26.0 L114.0,25.6 L116.0,25.6 L118.0,26.1 L120.0,26.9 L122.0,28.2 L124.0,29.8 L126.0,31.7 L128.0,33.9 L130.0,36.3 L132.0,38.9 L134.0,41.7 L136.0,44.7 L138.0,47.7 L140.0,50.8 L142.0,54.0 L144.0,57.2 L146.0,60.3 L148.0,63.4 L150.0,66.3 L152.0,69.2 L154.0,72.0 L156.0,74.6 L158.0,77.0 L160.0,79.2 L162.0,81.2 L164.0,83.1 L166.0,84.7 L168.0,86.1 L170.0,87.2 L172.0,88.2 L174.0,88.9 L176.0,89.4 L178.0,89.7 L180.0,89.7 L182.0,89.6 L184.0,89.3 L186.0,88.8 L188.0,88.2 L190.0,87.4 L192.0,86.5 L194.0,85.5 L196.0,84.3 L198.0,83.1 L200.0,81.8 L202.0,80.5 L204.0,79.1 L206.0,77.7 L208.0,76.3 L210.0,74.9 L212.0,73.6 L214.0,72.2 L216.0,70.9 L218.0,69.7 L220.0,68.5 L222.0,67.4 L224.0,66.3 L226.0,65.4 L228.0,64.5 L230.0,63.8 L232.0,63.1 L234.0,62.6 L236.0,62.1 L238.0,61.7 L240.0,61.5 L242.0,61.3 L244.0,61.2 L246.0,61.2 L248.0,61.3 L250.0,61.5 L252.0,61.8 L254.0,62.1 L256.0,62.5 L258.0,62.9 L260.0,63.4 L262.0,63.9 L264.0,64.5 L266.0,65.1 L268.0,65.7 L270.0,66.3 L272.0,66.9 L274.0,67.5 L276.0,68.1 L278.0,68.8 L280.0,69.3 L282.0,69.9 L284.0,70.4 L286.0,71.0 L288.0,71.4 L290.0,71.9 L292.0,72.3 L294.0,72.6 L296.0,72.9 L298.0,73.2 L300.0,73.4 L302.0,73.6 L304.0,73.7 L306.0,73.8 L308.0,73.9 L310.0,73.9 L312.0,73.9 L314.0,73.8 L316.0,73.7 L318.0,73.6 L320.0,73.4 L322.0,73.2 L324.0,73.0 L326.0,72.8 L328.0,72.6 L330.0,72.3 L332.0,72.0 L334.0,71.8 L336.0,71.5 L338.0,71.2 L340.0,70.9 L342.0,70.7 L344.0,70.4 L346.0,70.2 L348.0,69.9 L350.0,69.7 L352.0,69.5 L354.0,69.3 L356.0,69.1 L358.0,68.9 L360.0,68.8 L362.0,68.6 L364.0,68.5 L366.0,68.4 L368.0,68.4 L370.0,68.3 L372.0,68.3 L374.0,68.3 L376.0,68.3 L378.0,68.3 L380.0,68.3 L382.0,68.4 L384.0,68.4 L386.0,68.5 L388.0,68.6 L390.0,68.7 L392.0,68.8 L394.0,68.9 L396.0,69.0 L398.0,69.2 L400.0,69.3 L402.0,69.4 L404.0,69.5 L406.0,69.6 L408.0,69.8 L410.0,69.9 L412.0,70.0 L414.0,70.1 L416.0,70.2 L418.0,70.3 L420.0,70.4 L422.0,70.5 L424.0,70.5 L426.0,70.6 L428.0,70.6 L430.0,70.7 L432.0,70.7 L434.0,70.7 L436.0,70.8 L438.0,70.8 L440.0,70.8 L442.0,70.8 L444.0,70.7 L446.0,70.7 L448.0,70.7 L450.0,70.7\"/><path class=\"sa\" d=\"M50.0,170.0 L52.0,169.5 L54.0,168.2 L56.0,166.3 L58.0,163.8 L60.0,161.0 L62.0,157.8 L64.0,154.4 L66.0,150.9 L68.0,147.2 L70.0,143.6 L72.0,139.9 L74.0,136.3 L76.0,132.7 L78.0,129.2 L80.0,125.8 L82.0,122.5 L84.0,119.3 L86.0,116.3 L88.0,113.4 L90.0,110.6 L92.0,108.0 L94.0,105.5 L96.0,103.1 L98.0,100.8 L100.0,98.7 L102.0,96.7 L104.0,94.9 L106.0,93.1 L108.0,91.5 L110.0,89.9 L112.0,88.5 L114.0,87.1 L116.0,85.9 L118.0,84.7 L120.0,83.6 L122.0,82.6 L124.0,81.6 L126.0,80.7 L128.0,79.9 L130.0,79.2 L132.0,78.5 L134.0,77.8 L136.0,77.2 L138.0,76.6 L140.0,76.1 L142.0,75.6 L144.0,75.2 L146.0,74.8 L148.0,74.4 L150.0,74.0 L152.0,73.7 L154.0,73.4 L156.0,73.1 L158.0,72.9 L160.0,72.7 L162.0,72.4 L164.0,72.2 L166.0,72.1 L168.0,71.9 L170.0,71.7 L172.0,71.6 L174.0,71.5 L176.0,71.3 L178.0,71.2 L180.0,71.1 L182.0,71.0 L184.0,70.9 L186.0,70.9 L188.0,70.8 L190.0,70.7 L192.0,70.7 L194.0,70.6 L196.0,70.6 L198.0,70.5 L200.0,70.5 L202.0,70.4 L204.0,70.4 L206.0,70.4 L208.0,70.3 L210.0,70.3 L212.0,70.3 L214.0,70.3 L216.0,70.2 L218.0,70.2 L220.0,70.2 L222.0,70.2 L224.0,70.2 L226.0,70.1 L228.0,70.1 L230.0,70.1 L232.0,70.1 L234.0,70.1 L236.0,70.1 L238.0,70.1 L240.0,70.1 L242.0,70.1 L244.0,70.1 L246.0,70.1 L248.0,70.1 L250.0,70.0 L252.0,70.0 L254.0,70.0 L256.0,70.0 L258.0,70.0 L260.0,70.0 L262.0,70.0 L264.0,70.0 L266.0,70.0 L268.0,70.0 L270.0,70.0 L272.0,70.0 L274.0,70.0 L276.0,70.0 L278.0,70.0 L280.0,70.0 L282.0,70.0 L284.0,70.0 L286.0,70.0 L288.0,70.0 L290.0,70.0 L292.0,70.0 L294.0,70.0 L296.0,70.0 L298.0,70.0 L300.0,70.0 L302.0,70.0 L304.0,70.0 L306.0,70.0 L308.0,70.0 L310.0,70.0 L312.0,70.0 L314.0,70.0 L316.0,70.0 L318.0,70.0 L320.0,70.0 L322.0,70.0 L324.0,70.0 L326.0,70.0 L328.0,70.0 L330.0,70.0 L332.0,70.0 L334.0,70.0 L336.0,70.0 L338.0,70.0 L340.0,70.0 L342.0,70.0 L344.0,70.0 L346.0,70.0 L348.0,70.0 L350.0,70.0 L352.0,70.0 L354.0,70.0 L356.0,70.0 L358.0,70.0 L360.0,70.0 L362.0,70.0 L364.0,70.0 L366.0,70.0 L368.0,70.0 L370.0,70.0 L372.0,70.0 L374.0,70.0 L376.0,70.0 L378.0,70.0 L380.0,70.0 L382.0,70.0 L384.0,70.0 L386.0,70.0 L388.0,70.0 L390.0,70.0 L392.0,70.0 L394.0,70.0 L396.0,70.0 L398.0,70.0 L400.0,70.0 L402.0,70.0 L404.0,70.0 L406.0,70.0 L408.0,70.0 L410.0,70.0 L412.0,70.0 L414.0,70.0 L416.0,70.0 L418.0,70.0 L420.0,70.0 L422.0,70.0 L424.0,70.0 L426.0,70.0 L428.0,70.0 L430.0,70.0 L432.0,70.0 L434.0,70.0 L436.0,70.0 L438.0,70.0 L440.0,70.0 L442.0,70.0 L444.0,70.0 L446.0,70.0 L448.0,70.0 L450.0,70.0\"/><path class=\"sg\" d=\"M50.0,170.0 L52.0,169.6 L54.0,168.5 L56.0,167.1 L58.0,165.5 L60.0,163.8 L62.0,162.0 L64.0,160.2 L66.0,158.4 L68.0,156.6 L70.0,154.8 L72.0,153.1 L74.0,151.4 L76.0,149.7 L78.0,148.1 L80.0,146.4 L82.0,144.9 L84.0,143.3 L86.0,141.8 L88.0,140.3 L90.0,138.9 L92.0,137.5 L94.0,136.1 L96.0,134.7 L98.0,133.4 L100.0,132.0 L102.0,130.8 L104.0,129.5 L106.0,128.3 L108.0,127.1 L110.0,125.9 L112.0,124.7 L114.0,123.6 L116.0,122.5 L118.0,121.4 L120.0,120.4 L122.0,119.3 L124.0,118.3 L126.0,117.3 L128.0,116.3 L130.0,115.4 L132.0,114.4 L134.0,113.5 L136.0,112.6 L138.0,111.7 L140.0,110.9 L142.0,110.0 L144.0,109.2 L146.0,108.4 L148.0,107.6 L150.0,106.8 L152.0,106.1 L154.0,105.3 L156.0,104.6 L158.0,103.9 L160.0,103.2 L162.0,102.5 L164.0,101.8 L166.0,101.2 L168.0,100.5 L170.0,99.9 L172.0,99.3 L174.0,98.7 L176.0,98.1 L178.0,97.5 L180.0,96.9 L182.0,96.4 L184.0,95.8 L186.0,95.3 L188.0,94.8 L190.0,94.3 L192.0,93.8 L194.0,93.3 L196.0,92.8 L198.0,92.3 L200.0,91.9 L202.0,91.4 L204.0,91.0 L206.0,90.5 L208.0,90.1 L210.0,89.7 L212.0,89.3 L214.0,88.9 L216.0,88.5 L218.0,88.1 L220.0,87.7 L222.0,87.4 L224.0,87.0 L226.0,86.7 L228.0,86.3 L230.0,86.0 L232.0,85.6 L234.0,85.3 L236.0,85.0 L238.0,84.7 L240.0,84.4 L242.0,84.1 L244.0,83.8 L246.0,83.5 L248.0,83.2 L250.0,83.0 L252.0,82.7 L254.0,82.4 L256.0,82.2 L258.0,81.9 L260.0,81.7 L262.0,81.4 L264.0,81.2 L266.0,81.0 L268.0,80.7 L270.0,80.5 L272.0,80.3 L274.0,80.1 L276.0,79.9 L278.0,79.7 L280.0,79.5 L282.0,79.3 L284.0,79.1 L286.0,78.9 L288.0,78.7 L290.0,78.5 L292.0,78.4 L294.0,78.2 L296.0,78.0 L298.0,77.9 L300.0,77.7 L302.0,77.5 L304.0,77.4 L306.0,77.2 L308.0,77.1 L310.0,76.9 L312.0,76.8 L314.0,76.7 L316.0,76.5 L318.0,76.4 L320.0,76.2 L322.0,76.1 L324.0,76.0 L326.0,75.9 L328.0,75.7 L330.0,75.6 L332.0,75.5 L334.0,75.4 L336.0,75.3 L338.0,75.2 L340.0,75.1 L342.0,75.0 L344.0,74.9 L346.0,74.8 L348.0,74.7 L350.0,74.6 L352.0,74.5 L354.0,74.4 L356.0,74.3 L358.0,74.2 L360.0,74.1 L362.0,74.0 L364.0,73.9 L366.0,73.9 L368.0,73.8 L370.0,73.7 L372.0,73.6 L374.0,73.6 L376.0,73.5 L378.0,73.4 L380.0,73.3 L382.0,73.3 L384.0,73.2 L386.0,73.1 L388.0,73.1 L390.0,73.0 L392.0,72.9 L394.0,72.9 L396.0,72.8 L398.0,72.8 L400.0,72.7 L402.0,72.7 L404.0,72.6 L406.0,72.5 L408.0,72.5 L410.0,72.4 L412.0,72.4 L414.0,72.3 L416.0,72.3 L418.0,72.2 L420.0,72.2 L422.0,72.2 L424.0,72.1 L426.0,72.1 L428.0,72.0 L430.0,72.0 L432.0,71.9 L434.0,71.9 L436.0,71.9 L438.0,71.8 L440.0,71.8 L442.0,71.7 L444.0,71.7 L446.0,71.7 L448.0,71.6 L450.0,71.6\"/><path class=\"sr\" d=\"M480 50 L505 50\"/><text x=\"510\" y=\"54\">under-damped</text><text x=\"510\" y=\"70\" class=\"m\">R &lt; 2√(L/C)</text><path class=\"sa\" d=\"M480 100 L505 100\"/><text x=\"510\" y=\"104\">critical</text><text x=\"510\" y=\"120\" class=\"m\">R = 2√(L/C)</text><path class=\"sg\" d=\"M480 150 L505 150\"/><text x=\"510\" y=\"154\">over-damped</text><text x=\"510\" y=\"170\" class=\"m\">R &gt; 2√(L/C)</text><text x=\"260\" y=\"192\" text-anchor=\"middle\" class=\"m\">step response of series RLC (capacitor voltage)</text></svg>",
     "cap": "How R decides the shape of the RLC step response."
    },
    "★ Series RLC: `ω₀ = 1/√LC`, `α = R/2L`, damping ratio **`ζ = (R/2)√(C/L)`**.",
    "★ **Critical damping at `R = 2√(L/C)`** (L = 1 H, C = 1 μF ⇒ 2000 Ω). Bigger R ⇒ over-damped (no oscillation). Smaller ⇒ under-damped (oscillates). R = 0 ⇒ undamped.",
    "Parallel RLC: critical at `R = ½√(L/C)`; a larger R gives less damping there (opposite of series)."
   ]
  ],
  [
   "Network Theory",
   "Laplace transform",
   [
    [
     "f(t)",
     "F(s)"
    ],
    [
     "impulse δ(t)",
     "1"
    ],
    [
     "step u(t)",
     "1/s"
    ],
    [
     "ramp t",
     "1/s²"
    ],
    [
     "e^{−at}",
     "1/(s + a)"
    ],
    [
     "sin ωt",
     "ω/(s² + ω²)"
    ],
    [
     "cos ωt",
     "s/(s² + ω²)"
    ],
    [
     "t e^{−at}",
     "1/(s + a)²"
    ],
    "★ s-domain models: R → R; **L → sL with a series source L·I₀** opposing the current (`V = sL·I − L·I₀`); **C → 1/sC with a series source V₀/s**.",
    "Derivative rule: `L{f′(t)} = sF(s) − f(0)`.",
    "★ Initial value `f(0⁺) = lim_{s→∞} sF(s)`. Final value `f(∞) = lim_{s→0} sF(s)` (only if all poles of sF(s) are in the left half-plane).",
    "Transfer function = Laplace of the impulse response (zero initial conditions). Poles: roots of the denominator; zeros: of the numerator."
   ]
  ],
  [
   "Network Theory",
   "Two-port parameters",
   [
    {
     "fig": "<svg viewBox=\"0 0 560 150\" width=\"560\"><rect class=\"fs\" x=\"200\" y=\"30\" width=\"160\" height=\"90\" rx=\"6\"/><text x=\"280\" y=\"80\" text-anchor=\"middle\" class=\"b\">Two-port</text><path class=\"s\" d=\"M100 50 L200 50 M100 100 L200 100 M360 50 L460 50 M360 100 L460 100\"/><circle class=\"fa\" cx=\"100\" cy=\"50\" r=\"4\"/><circle class=\"fa\" cx=\"100\" cy=\"100\" r=\"4\"/><circle class=\"fa\" cx=\"460\" cy=\"50\" r=\"4\"/><circle class=\"fa\" cx=\"460\" cy=\"100\" r=\"4\"/><path class=\"sr\" d=\"M130 42 L170 42\"/><path class=\"fr\" d=\"M170 38 L178 42 L170 46Z\"/><text x=\"150\" y=\"34\" text-anchor=\"middle\">I₁</text><path class=\"sr\" d=\"M430 42 L390 42\"/><path class=\"fr\" d=\"M390 38 L382 42 L390 46Z\"/><text x=\"410\" y=\"34\" text-anchor=\"middle\">I₂</text><text x=\"88\" y=\"80\" text-anchor=\"end\">V₁</text><text x=\"472\" y=\"80\">V₂</text><text x=\"280\" y=\"142\" text-anchor=\"middle\" class=\"m\">both currents drawn INTO the network (ABCD uses −I₂)</text></svg>",
     "cap": "Standard sign convention for two-port networks."
    },
    [
     "Set",
     "Also called",
     "Reciprocal if",
     "Symmetrical if",
     "Used for"
    ],
    [
     "Z",
     "open-circuit impedance",
     "Z₁₂ = Z₂₁",
     "Z₁₁ = Z₂₂",
     "series-connected networks"
    ],
    [
     "Y",
     "short-circuit admittance",
     "Y₁₂ = Y₂₁",
     "Y₁₁ = Y₂₂",
     "parallel-connected networks"
    ],
    [
     "h",
     "hybrid",
     "h₁₂ = −h₂₁",
     "Δh = 1",
     "**BJT** models"
    ],
    [
     "g",
     "inverse hybrid",
     "g₁₂ = −g₂₁",
     "Δg = 1",
     "rarely used"
    ],
    [
     "ABCD",
     "transmission",
     "**AD − BC = 1**",
     "**A = D**",
     "**transmission lines, cascades**"
    ],
    "★ ABCD: `V₁ = AV₂ − BI₂`, `I₁ = CV₂ − DI₂`. A, D no unit; **B in ohm; C in siemens**.",
    "★ Combining networks: **series → Z add; parallel → Y add; inputs in series + outputs in parallel → h add; inputs in parallel + outputs in series → g add; cascade → ABCD multiply**.",
    "★ ABCD of a series impedance Z: `[1 Z; 0 1]`; of a shunt admittance Y: `[1 0; Y 1]`. Multiply them for a ladder.",
    "★ h-parameters: h₁₁ input impedance (output shorted); h₁₂ reverse voltage ratio (input open); **h₂₁ forward current gain (output shorted)**; h₂₂ output admittance (input open).",
    "★ T-network (Z_a, Z_b series arms, Z_c shunt): `Z₁₁ = Z_a + Z_c`, `Z₂₂ = Z_b + Z_c`, `Z₁₂ = Z_c`. (2, 3, 5 Ω ⇒ Z₁₁ = 7 Ω.)",
    "Conversions: `A = Z₁₁/Z₂₁`, `B = ΔZ/Z₂₁`, `C = 1/Z₂₁`, `D = Z₂₂/Z₂₁`; `[Y] = [Z]⁻¹`.",
    "! Z-parameters do not exist for a single series element; Y-parameters do not exist for a single shunt element. Ideal transformer N₁:N₂ = n:1 ⇒ A = n, D = 1/n, B = C = 0.",
    "Characteristic impedance of a symmetrical network `Z₀ = √(Z_oc·Z_sc)`.",
    "Graph theory (tree, twigs, cut-sets) is on Day 2."
   ]
  ],
  [
   "Network Theory",
   "Filters",
   [
    {
     "fig": "<svg viewBox=\"0 0 600 235\" width=\"600\"><path class=\"s\" d=\"M60 40 L410 40 M60 30 L60 190\"/><path class=\"sa\" d=\"M60.0,40.0 L61.7,40.0 L63.5,40.0 L65.2,40.0 L67.0,40.0 L68.8,40.0 L70.5,40.0 L72.2,40.0 L74.0,40.0 L75.8,40.0 L77.5,40.0 L79.2,40.0 L81.0,40.0 L82.8,40.0 L84.5,40.0 L86.2,40.0 L88.0,40.0 L89.8,40.0 L91.5,40.0 L93.2,40.0 L95.0,40.0 L96.8,40.0 L98.5,40.0 L100.2,40.0 L102.0,40.0 L103.8,40.0 L105.5,40.0 L107.2,40.0 L109.0,40.0 L110.8,40.0 L112.5,40.0 L114.2,40.0 L116.0,40.0 L117.8,40.0 L119.5,40.0 L121.2,40.1 L123.0,40.1 L124.8,40.1 L126.5,40.1 L128.2,40.1 L130.0,40.1 L131.8,40.1 L133.5,40.1 L135.2,40.1 L137.0,40.2 L138.8,40.2 L140.5,40.2 L142.2,40.2 L144.0,40.2 L145.8,40.3 L147.5,40.3 L149.2,40.3 L151.0,40.4 L152.8,40.4 L154.5,40.5 L156.2,40.5 L158.0,40.6 L159.8,40.7 L161.5,40.7 L163.2,40.8 L165.0,40.9 L166.8,41.0 L168.5,41.1 L170.2,41.3 L172.0,41.4 L173.8,41.6 L175.5,41.7 L177.2,41.9 L179.0,42.1 L180.8,42.4 L182.5,42.6 L184.2,42.9 L186.0,43.2 L187.8,43.5 L189.5,43.9 L191.2,44.3 L193.0,44.7 L194.8,45.1 L196.5,45.6 L198.2,46.1 L200.0,46.6 L201.8,47.2 L203.5,47.8 L205.2,48.4 L207.0,49.1 L208.8,49.8 L210.5,50.5 L212.2,51.2 L214.0,52.0 L215.8,52.8 L217.5,53.6 L219.2,54.5 L221.0,55.3 L222.8,56.2 L224.5,57.1 L226.2,58.1 L228.0,59.0 L229.8,60.0 L231.5,60.9 L233.2,61.9 L235.0,62.9 L236.8,63.9 L238.5,64.9 L240.2,66.0 L242.0,67.0 L243.8,68.0 L245.5,69.1 L247.2,70.1 L249.0,71.2 L250.8,72.2 L252.5,73.3 L254.2,74.4 L256.0,75.4 L257.8,76.5 L259.5,77.6 L261.2,78.7 L263.0,79.8 L264.8,80.8 L266.5,81.9 L268.2,83.0 L270.0,84.1 L271.8,85.2 L273.5,86.3 L275.2,87.4 L277.0,88.5 L278.8,89.6 L280.5,90.6 L282.2,91.7 L284.0,92.8 L285.8,93.9 L287.5,95.0 L289.2,96.1 L291.0,97.2 L292.8,98.3 L294.5,99.4 L296.2,100.5 L298.0,101.6 L299.8,102.7 L301.5,103.8 L303.2,104.9 L305.0,106.0 L306.8,107.1 L308.5,108.2 L310.2,109.3 L312.0,110.4 L313.8,111.5 L315.5,112.6 L317.2,113.7 L319.0,114.8 L320.8,115.9 L322.5,117.0 L324.2,118.1 L326.0,119.2 L327.8,120.3 L329.5,121.4 L331.2,122.5 L333.0,123.6 L334.8,124.7 L336.5,125.8 L338.2,126.9 L340.0,128.0 L341.8,129.1 L343.5,130.2 L345.2,131.3 L347.0,132.4 L348.8,133.5 L350.5,134.6 L352.2,135.7 L354.0,136.8 L355.8,137.9 L357.5,139.0 L359.2,140.1 L361.0,141.2 L362.8,142.3 L364.5,143.4 L366.2,144.5 L368.0,145.6 L369.8,146.7 L371.5,147.8 L373.2,148.9 L375.0,150.0 L376.8,151.1 L378.5,152.2 L380.2,153.3 L382.0,154.4 L383.8,155.5 L385.5,156.6 L387.2,157.7 L389.0,158.8 L390.8,159.9 L392.5,161.0 L394.2,162.1 L396.0,163.2 L397.8,164.3 L399.5,165.4 L401.2,166.5 L403.0,167.6 L404.8,168.7 L406.5,169.8 L408.2,170.9 L410.0,172.0\"/><path class=\"sr\" d=\"M60.0,128.0 L61.7,126.9 L63.5,125.8 L65.2,124.7 L67.0,123.6 L68.8,122.5 L70.5,121.4 L72.2,120.3 L74.0,119.2 L75.8,118.1 L77.5,117.0 L79.2,115.9 L81.0,114.8 L82.8,113.7 L84.5,112.6 L86.2,111.5 L88.0,110.4 L89.8,109.3 L91.5,108.2 L93.2,107.1 L95.0,106.0 L96.8,104.9 L98.5,103.8 L100.2,102.7 L102.0,101.6 L103.8,100.5 L105.5,99.4 L107.2,98.3 L109.0,97.2 L110.8,96.1 L112.5,95.0 L114.2,93.9 L116.0,92.8 L117.8,91.7 L119.5,90.6 L121.2,89.6 L123.0,88.5 L124.8,87.4 L126.5,86.3 L128.2,85.2 L130.0,84.1 L131.8,83.0 L133.5,81.9 L135.2,80.8 L137.0,79.8 L138.8,78.7 L140.5,77.6 L142.2,76.5 L144.0,75.4 L145.8,74.4 L147.5,73.3 L149.2,72.2 L151.0,71.2 L152.8,70.1 L154.5,69.1 L156.2,68.0 L158.0,67.0 L159.8,66.0 L161.5,64.9 L163.2,63.9 L165.0,62.9 L166.8,61.9 L168.5,60.9 L170.2,60.0 L172.0,59.0 L173.8,58.1 L175.5,57.1 L177.2,56.2 L179.0,55.3 L180.8,54.5 L182.5,53.6 L184.2,52.8 L186.0,52.0 L187.8,51.2 L189.5,50.5 L191.2,49.8 L193.0,49.1 L194.8,48.4 L196.5,47.8 L198.2,47.2 L200.0,46.6 L201.8,46.1 L203.5,45.6 L205.2,45.1 L207.0,44.7 L208.8,44.3 L210.5,43.9 L212.2,43.5 L214.0,43.2 L215.8,42.9 L217.5,42.6 L219.2,42.4 L221.0,42.1 L222.8,41.9 L224.5,41.7 L226.2,41.6 L228.0,41.4 L229.8,41.3 L231.5,41.1 L233.2,41.0 L235.0,40.9 L236.8,40.8 L238.5,40.7 L240.2,40.7 L242.0,40.6 L243.8,40.5 L245.5,40.5 L247.2,40.4 L249.0,40.4 L250.8,40.3 L252.5,40.3 L254.2,40.3 L256.0,40.2 L257.8,40.2 L259.5,40.2 L261.2,40.2 L263.0,40.2 L264.8,40.1 L266.5,40.1 L268.2,40.1 L270.0,40.1 L271.8,40.1 L273.5,40.1 L275.2,40.1 L277.0,40.1 L278.8,40.1 L280.5,40.0 L282.2,40.0 L284.0,40.0 L285.8,40.0 L287.5,40.0 L289.2,40.0 L291.0,40.0 L292.8,40.0 L294.5,40.0 L296.2,40.0 L298.0,40.0 L299.8,40.0 L301.5,40.0 L303.2,40.0 L305.0,40.0 L306.8,40.0 L308.5,40.0 L310.2,40.0 L312.0,40.0 L313.8,40.0 L315.5,40.0 L317.2,40.0 L319.0,40.0 L320.8,40.0 L322.5,40.0 L324.2,40.0 L326.0,40.0 L327.8,40.0 L329.5,40.0 L331.2,40.0 L333.0,40.0 L334.8,40.0 L336.5,40.0 L338.2,40.0 L340.0,40.0 L341.8,40.0 L343.5,40.0 L345.2,40.0 L347.0,40.0 L348.8,40.0 L350.5,40.0 L352.2,40.0 L354.0,40.0 L355.8,40.0 L357.5,40.0 L359.2,40.0 L361.0,40.0 L362.8,40.0 L364.5,40.0 L366.2,40.0 L368.0,40.0 L369.8,40.0 L371.5,40.0 L373.2,40.0 L375.0,40.0 L376.8,40.0 L378.5,40.0 L380.2,40.0 L382.0,40.0 L383.8,40.0 L385.5,40.0 L387.2,40.0 L389.0,40.0 L390.8,40.0 L392.5,40.0 L394.2,40.0 L396.0,40.0 L397.8,40.0 L399.5,40.0 L401.2,40.0 L403.0,40.0 L404.8,40.0 L406.5,40.0 L408.2,40.0 L410.0,40.0\"/><path class=\"sg d\" d=\"M200 30 L200 190\"/><text x=\"200\" y=\"205\" text-anchor=\"middle\">f_c</text><path class=\"s d\" d=\"M60 46.6 L240 46.6\"/><text x=\"245\" y=\"52\" class=\"m\">−3 dB (0.707)</text><text x=\"54\" y=\"44\" text-anchor=\"end\" class=\"m\">0 dB</text><text x=\"430\" y=\"60\" class=\"ac\">low-pass</text><text x=\"430\" y=\"78\" class=\"m\">output across C</text><text x=\"430\" y=\"110\" class=\"rd\">high-pass</text><text x=\"430\" y=\"128\" class=\"m\">output across R</text><text x=\"430\" y=\"160\" class=\"m\">slope 20 dB/decade</text><text x=\"430\" y=\"176\" class=\"m\">(6 dB/octave)</text><text x=\"230\" y=\"228\" text-anchor=\"middle\" class=\"m\">f (log scale) · f_c = 1/(2πRC)</text></svg>",
     "cap": "Gain against frequency for first-order RC filters."
    },
    "★ RC low-pass: output across **C**; high-pass: output across **R**. `f_c = 1/(2πRC)` (1 kΩ, 0.159 μF ⇒ **1 kHz**). RL: `f_c = R/2πL`.",
    "★ At cut-off: output **0.707** of pass-band (−3 dB, half power). Slope **20 dB/decade** (6 dB/octave) per order.",
    "★ **Band-stop** rejects a band; a **notch** is a narrow band-stop, e.g. for 50 Hz hum. Band-pass passes a band.",
    "★ **Constant-k** filter: `Z₁Z₂ = k² = L/C` (independent of frequency; k = √(L/C) = design impedance R₀). LPF `f_c = 1/(π√LC)`; HPF `f_c = 1/(4π√LC)`. Its attenuation rises slowly near f_c; **m-derived** sections give a sharp cut-off (m ≈ 0.6 used for matching end half-sections).",
    "Butterworth: flattest pass band. Chebyshev: ripple but sharper. Active filters use op-amps (no inductors, can give gain).",
    "dB: voltage `20 log(V₂/V₁)`, power `10 log(P₂/P₁)`. 1 neper = 8.686 dB."
   ]
  ],
  [
   "Network Theory",
   "Questions likely in the exam",
   [
    "Q. L = 2 H, R = 4 Ω. Time constant? → **0.5 s**",
    "Q. After one time constant, a charging capacitor reaches? → **63.2 %**",
    "Q. Charging is taken as complete after? → **5τ**",
    "Q. Uncharged capacitor at t = 0⁺ behaves as? → **short circuit**",
    "Q. Inductor with no current at t = 0⁺ behaves as? → **open circuit**",
    "Q. Which cannot change instantly: inductor current or inductor voltage? → **inductor current**",
    "Q. Critical-damping R for series RLC, L = 1 H, C = 1 μF? → **2000 Ω**",
    "Q. Z-parameters are also called? → **open-circuit impedance parameters**",
    "Q. Parameters used for BJTs? → **h-parameters**",
    "Q. Cascaded two-ports: multiply which matrices? → **ABCD**",
    "Q. Reciprocity condition in ABCD? → **AD − BC = 1**",
    "Q. Two-ports in parallel: which parameters add? → **Y**",
    "Q. Cut-off of RC LPF with 1 kΩ, 0.159 μF? → **≈ 1 kHz**",
    "Q. Filter to remove 50 Hz hum? → **band-stop (notch)**",
    "Q. Roll-off of a first-order filter? → **20 dB/decade**",
    "Q. Time for a discharging capacitor to fall to half? → **0.693 RC**"
   ]
  ],
  [
   "Rajasthan GK",
   "Soils",
   [
    {
     "fig": "<svg viewBox=\"0 0 600 330\" width=\"600\"><g transform=\"translate(90,10)\"><path class=\"fp\" d=\"M215 40 L330 95 L395 175 L300 290 L235 255 L95 190 L60 140 Z\"/><path class=\"fs\" d=\"M60 140 L215 40 L240 52 L150 230 L95 190 Z\"/><text x=\"150\" y=\"130\" text-anchor=\"middle\" class=\"b\">Sandy (desert)</text><text x=\"150\" y=\"146\" text-anchor=\"middle\" class=\"m\">largest area</text><text x=\"300\" y=\"140\" text-anchor=\"middle\" class=\"b\">Alluvial</text><text x=\"300\" y=\"156\" text-anchor=\"middle\" class=\"m\">east · most fertile</text><text x=\"330\" y=\"232\" text-anchor=\"middle\" class=\"b\">Black</text><text x=\"330\" y=\"248\" text-anchor=\"middle\" class=\"m\">Hadoti · cotton, soybean</text><text x=\"246\" y=\"266\" text-anchor=\"end\" class=\"b\">Red loamy</text><text x=\"246\" y=\"282\" text-anchor=\"end\" class=\"m\">Dungarpur, Banswara · maize</text><text x=\"225\" y=\"196\" text-anchor=\"middle\" class=\"m\">red-yellow,</text><text x=\"225\" y=\"210\" text-anchor=\"middle\" class=\"m\">grey-brown</text></g><text x=\"300\" y=\"322\" text-anchor=\"middle\" class=\"m\">schematic, not to scale</text></svg>",
     "cap": "Soil belts from west to east."
    },
    [
     "Soil",
     "Where",
     "Crops / notes"
    ],
    [
     "Sandy (desert)",
     "west: Jaisalmer, Barmer, Bikaner, Jodhpur, Churu",
     "**largest area**; rich in calcium, poor in N and humus; bajra, moth, guar"
    ],
    [
     "Alluvial",
     "east: Bharatpur, Alwar, Dholpur, Jaipur, Dausa, Sawai Madhopur, Tonk",
     "**most fertile**; wheat, mustard"
    ],
    [
     "Black (regur)",
     "**Hadoti**: Kota, Bundi, Baran, Jhalawar",
     "cotton, soybean; holds moisture"
    ],
    [
     "Red loamy",
     "**Dungarpur, Banswara**",
     "iron oxide; maize, rice"
    ],
    [
     "Red-yellow",
     "Ajmer, Bhilwara, Sirohi, Udaipur, Chittorgarh",
     "low fertility"
    ],
    [
     "Grey-brown",
     "Pali, Jalore, Nagaur, Sikar, Jhunjhunu",
     "semi-arid belt"
    ],
    "★ USDA classes: **Entisols** (largest area), Aridisols, Inceptisols, Alfisols, Vertisols (black).",
    "★ Saline/alkaline soil = **reh, kallar, usar**. **Alkaline (sodic)** soil: **gypsum** + leaching; **saline** soil: leaching with drainage; acidic: lime.",
    "★ Soil erosion ('creeping death'): **wind erosion** in the west is the biggest problem; **gully/ravine erosion in the Chambal basin**.",
    "★ Waterlogging and salinity in the **Indira Gandhi Canal** area (over-irrigation, rising water table).",
    "★ **CAZRI** (Central Arid Zone Research Institute): **Jodhpur** (1959). Soil Health Card scheme launched at **Suratgarh** (Sri Ganganagar), 19 February 2015."
   ]
  ],
  [
   "Rajasthan GK",
   "Vegetation and forests",
   [
    "★ Forest cover **4.84 %** (16,548 km², ISFR 2023); recorded forest area ≈ 9.6 %. Most forest: **Udaipur**; least: **Churu**.",
    "★ Most common tree: **Dhok**. Most forest is **tropical dry deciduous**; west has thorn forest. Sub-tropical (semi-)evergreen hill forest only at **Mount Abu**.",
    "★ State tree **Khejri** (1983): 'Kalpavriksha of the Thar'; pods = **sangri** (ker-sangri).",
    "★ **Khejarli (Jodhpur), 1730**: **363 Bishnois, led by Amrita Devi Bishnoi** (with her three daughters), died saving Khejri trees. Amrita Devi Bishnoi award honours wildlife protection.",
    "★ State flower **Rohida**: 'Marwar teak' (1983).",
    "★ **Sewan grass**: **Jaisalmer** (Lathi series), best fodder. Desert shrubs: phog, ker, aak.",
    "Teak: Banswara, Dungarpur, Udaipur, Pratapgarh. Khair (kattha) by the Kathodi tribe. **Tendu leaves → bidis**. Mahua flowers for tribals.",
    "Bamboo and salar forests: south-east (Banswara, Chittorgarh, Udaipur, Baran). Khejarli fair: Bhadrapad Shukla 10. State Forest Policy 2023.",
    "**Orans**: sacred groves (dev-ban) protected by villages. AFRI (Arid Forest Research Institute): Jodhpur."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Soil covering the largest area of Rajasthan? → **sandy (desert) soil**",
    "Q. Black soil is mainly in? → **Hadoti**",
    "Q. Red loamy soil (maize) is mainly in? → **Dungarpur and Banswara**",
    "Q. Alkaline soil is reclaimed with? → **gypsum**",
    "Q. Gully erosion is worst in? → **Chambal basin**",
    "Q. CAZRI is at? → **Jodhpur**",
    "Q. State tree (1983)? → **Khejri**",
    "Q. Khejarli sacrifice (1730) was led by? → **Amrita Devi Bishnoi**",
    "Q. 'Marwar teak' state flower? → **Rohida**",
    "Q. Most common tree in Rajasthan's forests? → **Dhok**",
    "Q. District with largest forest area? → **Udaipur**; least → **Churu**",
    "Q. Sewan grass grows mainly in? → **Jaisalmer**",
    "Q. Tendu leaves are used for? → **bidis**"
   ]
  ]
 ]
});
