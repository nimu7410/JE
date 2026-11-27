N(47, {
 "t": "Signals & Systems II (Sampling, Z-transform, DFT) & Communication",
 "b": "Hindi II: पर्यायवाची, विलोम, तत्सम-तद्भव, अनेकार्थी, एक शब्द, वाक्य शुद्धि, मुहावरे-लोकोक्ति (+ mixed Rajasthan GK)",
 "mock": 47,
 "asked": [
  "SSC JE-level signals: Nyquist rate, aliasing, z-transform of aⁿu[n], ROC and stability (unit circle), FIR vs IIR, FFT saving",
  "Communication basics in AVVNL scope: AM index and power, FM bandwidth (Carson), PCM bit rate, TDM/FDM, PLCC line trap, optical fibre, SCADA",
  "Hindi: पर्यायवाची, विलोम, मुहावरा, एक शब्द appear in every mock (देह, पूर्णिमा, टेढ़ी खीर, निरक्षर)"
 ],
 "likely": [
  "AM: total power for given m; m from V_max and V_min",
  "Carson bandwidth for commercial FM; PCM bit rate for n bits",
  "Pole location for a stable causal discrete system",
  "Odd-one-out in पर्यायवाची; मुहावरे/लोकोक्ति meanings"
 ],
 "s": [
  [
   "Signals & Systems",
   "Sampling",
   [
    "★ **Sampling theorem**: a signal band-limited to f_m is fully recovered if **f_s ≥ 2f_m** (**Nyquist rate**); Nyquist interval = 1/(2f_m). 2 sin 400πt (200 Hz) ⇒ 400 Hz.",
    {
     "fig": "<svg viewBox=\"0 0 800 330\" width=\"800\"><text x=\"20\" y=\"30\" class=\"b\">f_s &gt; 2f_m: copies separate</text><path class=\"s\" d=\"M20 150 L620 150\"/><path class=\"sa\" d=\"M80 150 L120 70 L160 150\"/><path class=\"sg\" d=\"M220 150 L260 70 L300 150\"/><path class=\"sg\" d=\"M360 150 L400 70 L440 150\"/><path class=\"sg\" d=\"M500 150 L540 70 L580 150\"/><text x=\"110\" y=\"168\" class=\"m\">0</text><text x=\"250\" y=\"168\" class=\"m\">f_s</text><text x=\"388\" y=\"168\" class=\"m\">2f_s</text><path class=\"rd d s\" d=\"M170 60 L170 155\"/><text x=\"150\" y=\"56\" class=\"ac\">LPF recovers</text><text x=\"20\" y=\"200\" class=\"b\">f_s &lt; 2f_m: copies overlap ⇒ aliasing</text><path class=\"s\" d=\"M20 310 L620 310\"/><path class=\"sa\" d=\"M60 310 L120 230 L180 310\"/><path class=\"sr\" d=\"M140 310 L200 230 L260 310\"/><path class=\"sr\" d=\"M220 310 L280 230 L340 310\"/><path class=\"fr\" d=\"M140 310 L160 283.3 L180 310 Z\" opacity=\"0.5\"/><text x=\"640\" y=\"80\" class=\"m\">Nyquist rate = 2 f_m</text><text x=\"640\" y=\"104\" class=\"m\">speech 4 kHz ⇒ 8 kHz</text><text x=\"640\" y=\"250\" class=\"rd\">fix: anti-aliasing</text><text x=\"640\" y=\"272\" class=\"rd\">LPF before sampler</text></svg>",
     "cap": "Spectrum of a sampled signal: separate copies vs aliasing."
    },
    "★ Sampling below the Nyquist rate ⇒ **aliasing** (high frequencies fold into low ones). Remedy: **anti-aliasing low-pass filter** before the sampler, or oversample. Reconstruction: ideal LPF with cut-off between f_m and f_s − f_m.",
    "Types: ideal (impulse), natural (top follows signal), **flat-top** (sample-and-hold) — flat-top causes **aperture effect** (high-frequency droop), corrected by an equaliser."
   ]
  ],
  [
   "Signals & Systems",
   "Z-transform, DFT and digital filters",
   [
    "★ `X(z) = Σ x[n] z⁻ⁿ`. Pairs: δ[n] ↔ **1**; **u[n] ↔ z/(z − 1)**, |z| > 1; **aⁿu[n] ↔ z/(z − a)**, |z| > |a|; −aⁿu[−n − 1] ↔ z/(z − a), |z| < |a| (same X(z), different ROC!). n·u[n] ↔ z/(z − 1)². Shift x[n − k] ↔ z⁻ᵏX(z); convolution ↔ product. Initial value x[0] = lim_{z→∞} X(z); final value = lim_{z→1} (z − 1)X(z).",
    "★ ROC never contains poles. Right-sided ⇒ outside the outermost pole; **causal and stable ⇔ all poles inside the unit circle** (ROC includes |z| = 1). FIR ⇒ ROC = whole z-plane (except maybe z = 0).",
    "★ Mapping `z = e^(sT)`: s-plane **LHP → inside unit circle**, jω axis → unit circle, RHP → outside.",
    "★ y[n] = x[n] + 0.5y[n − 1] ⇒ `H(z) = 1/(1 − 0.5z⁻¹)`, pole at 0.5 ⇒ **stable** (h[n] = 0.5ⁿu[n]).",
    "★ **DTFT** is periodic with period 2π. **N-point DFT** `X[k] = Σ x[n]e^(−j2πkn/N)`; resolution = f_s/N. DFT of {1, 1, 1, 1} = **{4, 0, 0, 0}**; DFT of δ[n] = **1 for all k**. DFT implies **circular** convolution; zero-padding interpolates the spectrum but does not improve true resolution.",
    "★ **FFT** (radix-2): (N/2) log₂N complex multiplications vs N² direct — N = 1024 ⇒ 5120 vs ≈ 10⁶.",
    [
     "Filter",
     "Structure",
     "Key point"
    ],
    [
     "**FIR**",
     "non-recursive (no feedback)",
     "**always stable**, can have **exact linear phase**, needs more taps"
    ],
    [
     "**IIR**",
     "recursive (feedback)",
     "fewer coefficients, can be unstable, non-linear phase (Butterworth, Chebyshev designs)"
    ]
   ]
  ],
  [
   "Communication",
   "Analog modulation",
   [
    "★ Why modulate: practical **antenna length (≈ λ/4)** — 1 MHz ⇒ λ = 300 m ⇒ 75 m; multiplexing; less noise and interference.",
    {
     "fig": "<svg viewBox=\"0 0 800 250\" width=\"800\"><path class=\"s\" d=\"M40 120 L410 120\"/><path class=\"sa\" d=\"M40 120.0 L41 82.5 L42 55.1 L43 45.1 L44 55.3 L45 82.7 L46 120.0 L47 157.1 L48 184.1 L49 193.8 L50 183.6 L51 156.6 L52 120.0 L53 83.8 L54 57.6 L55 48.3 L56 58.3 L57 84.6 L58 120.0 L59 154.9 L60 179.9 L61 188.6 L62 178.9 L63 153.7 L64 120.0 L65 87.0 L66 63.4 L67 55.3 L68 64.6 L69 88.4 L70 120.0 L71 150.9 L72 172.8 L73 180.2 L74 171.4 L75 149.3 L76 120.0 L77 91.6 L78 71.5 L79 64.8 L80 72.9 L81 93.3 L82 120.0 L83 145.9 L84 164.1 L85 170.0 L86 162.5 L87 144.1 L88 120.0 L89 96.7 L90 80.5 L91 75.2 L92 81.9 L93 98.4 L94 120.0 L95 140.7 L96 155.2 L97 159.8 L98 153.8 L99 139.1 L100 120.0 L101 101.6 L102 88.8 L103 84.7 L104 90.0 L105 103.0 L106 120.0 L107 136.3 L108 147.7 L109 151.4 L110 146.7 L111 135.1 L112 120.0 L113 105.4 L114 95.1 L115 91.7 L116 95.8 L117 106.2 L118 120.0 L119 133.4 L120 143.0 L121 146.2 L122 142.5 L123 132.9 L124 120.0 L125 107.3 L126 98.1 L127 94.9 L128 98.3 L129 107.5 L130 120.0 L131 132.5 L132 141.7 L133 145.1 L134 141.9 L135 132.7 L136 120.0 L137 107.1 L138 97.5 L139 93.8 L140 97.0 L141 106.6 L142 120.0 L143 133.8 L144 144.2 L145 148.3 L146 144.9 L147 134.6 L148 120.0 L149 104.9 L150 93.3 L151 88.6 L152 92.3 L153 103.7 L154 120.0 L155 137.0 L156 150.0 L157 155.3 L158 151.2 L159 138.4 L160 120.0 L161 100.9 L162 86.2 L163 80.2 L164 84.8 L165 99.3 L166 120.0 L167 141.6 L168 158.1 L169 164.8 L170 159.5 L171 143.3 L172 120.0 L173 95.9 L174 77.5 L175 70.0 L176 75.9 L177 94.1 L178 120.0 L179 146.7 L180 167.1 L181 175.2 L182 168.5 L183 148.4 L184 120.0 L185 90.7 L186 68.6 L187 59.8 L188 67.2 L189 89.1 L190 120.0 L191 151.6 L192 175.4 L193 184.7 L194 176.6 L195 153.0 L196 120.0 L197 86.3 L198 61.1 L199 51.4 L200 60.1 L201 85.1 L202 120.0 L203 155.4 L204 181.7 L205 191.7 L206 182.4 L207 156.2 L208 120.0 L209 83.4 L210 56.4 L211 46.2 L212 55.9 L213 82.9 L214 120.0 L215 157.3 L216 184.7 L217 194.9 L218 184.9 L219 157.5 L220 120.0 L221 82.5 L222 55.1 L223 45.1 L224 55.3 L225 82.7 L226 120.0 L227 157.1 L228 184.1 L229 193.8 L230 183.6 L231 156.6 L232 120.0 L233 83.8 L234 57.6 L235 48.3 L236 58.3 L237 84.6 L238 120.0 L239 154.9 L240 179.9 L241 188.6 L242 178.9 L243 153.7 L244 120.0 L245 87.0 L246 63.4 L247 55.3 L248 64.6 L249 88.4 L250 120.0 L251 150.9 L252 172.8 L253 180.2 L254 171.4 L255 149.3 L256 120.0 L257 91.6 L258 71.5 L259 64.8 L260 72.9 L261 93.3 L262 120.0 L263 145.9 L264 164.1 L265 170.0 L266 162.5 L267 144.1 L268 120.0 L269 96.7 L270 80.5 L271 75.2 L272 81.9 L273 98.4 L274 120.0 L275 140.7 L276 155.2 L277 159.8 L278 153.8 L279 139.1 L280 120.0 L281 101.6 L282 88.8 L283 84.7 L284 90.0 L285 103.0 L286 120.0 L287 136.3 L288 147.7 L289 151.4 L290 146.7 L291 135.1 L292 120.0 L293 105.4 L294 95.1 L295 91.7 L296 95.8 L297 106.2 L298 120.0 L299 133.4 L300 143.0 L301 146.2 L302 142.5 L303 132.9 L304 120.0 L305 107.3 L306 98.1 L307 94.9 L308 98.3 L309 107.5 L310 120.0 L311 132.5 L312 141.7 L313 145.1 L314 141.9 L315 132.7 L316 120.0 L317 107.1 L318 97.5 L319 93.8 L320 97.0 L321 106.6 L322 120.0 L323 133.8 L324 144.2 L325 148.3 L326 144.9 L327 134.6 L328 120.0 L329 104.9 L330 93.3 L331 88.6 L332 92.3 L333 103.7 L334 120.0 L335 137.0 L336 150.0 L337 155.3 L338 151.2 L339 138.4 L340 120.0 L341 100.9 L342 86.2 L343 80.2 L344 84.8 L345 99.3 L346 120.0 L347 141.6 L348 158.1 L349 164.8 L350 159.5 L351 143.3 L352 120.0 L353 95.9 L354 77.5 L355 70.0 L356 75.9 L357 94.1 L358 120.0 L359 146.7 L360 167.1 L361 175.2 L362 168.5 L363 148.4 L364 120.0 L365 90.7 L366 68.6 L367 59.8 L368 67.2 L369 89.1 L370 120.0 L371 151.6 L372 175.4 L373 184.7 L374 176.6 L375 153.0 L376 120.0 L377 86.3 L378 61.1 L379 51.4 L380 60.1 L381 85.1 L382 120.0 L383 155.4 L384 181.7 L385 191.7 L386 182.4 L387 156.2 L388 120.0 L389 83.4 L390 56.4 L391 46.2 L392 55.9 L393 82.9 L394 120.0 L395 157.3 L396 184.7 L397 194.9 L398 184.9 L399 157.5\" stroke-width=\"1.2\"/><path class=\"sr d\" d=\"M40 45.0 L44 45.2 L48 46.0 L52 47.2 L56 48.8 L60 50.8 L64 53.3 L68 56.0 L72 59.0 L76 62.3 L80 65.7 L84 69.1 L88 72.6 L92 76.0 L96 79.4 L100 82.5 L104 85.4 L108 88.0 L112 90.2 L116 92.1 L120 93.5 L124 94.5 L128 94.9 L132 94.9 L136 94.5 L140 93.5 L144 92.1 L148 90.2 L152 88.0 L156 85.4 L160 82.5 L164 79.4 L168 76.0 L172 72.6 L176 69.1 L180 65.7 L184 62.3 L188 59.0 L192 56.0 L196 53.3 L200 50.8 L204 48.8 L208 47.2 L212 46.0 L216 45.2 L220 45.0 L224 45.2 L228 46.0 L232 47.2 L236 48.8 L240 50.8 L244 53.3 L248 56.0 L252 59.0 L256 62.3 L260 65.7 L264 69.1 L268 72.6 L272 76.0 L276 79.4 L280 82.5 L284 85.4 L288 88.0 L292 90.2 L296 92.1 L300 93.5 L304 94.5 L308 94.9 L312 94.9 L316 94.5 L320 93.5 L324 92.1 L328 90.2 L332 88.0 L336 85.4 L340 82.5 L344 79.4 L348 76.0 L352 72.6 L356 69.1 L360 65.7 L364 62.3 L368 59.0 L372 56.0 L376 53.3 L380 50.8 L384 48.8 L388 47.2 L392 46.0 L396 45.2\"/><path class=\"sr d\" d=\"M40 195.0 L44 194.8 L48 194.0 L52 192.8 L56 191.2 L60 189.2 L64 186.7 L68 184.0 L72 181.0 L76 177.7 L80 174.3 L84 170.9 L88 167.4 L92 164.0 L96 160.6 L100 157.5 L104 154.6 L108 152.0 L112 149.8 L116 147.9 L120 146.5 L124 145.5 L128 145.1 L132 145.1 L136 145.5 L140 146.5 L144 147.9 L148 149.8 L152 152.0 L156 154.6 L160 157.5 L164 160.6 L168 164.0 L172 167.4 L176 170.9 L180 174.3 L184 177.7 L188 181.0 L192 184.0 L196 186.7 L200 189.2 L204 191.2 L208 192.8 L212 194.0 L216 194.8 L220 195.0 L224 194.8 L228 194.0 L232 192.8 L236 191.2 L240 189.2 L244 186.7 L248 184.0 L252 181.0 L256 177.7 L260 174.3 L264 170.9 L268 167.4 L272 164.0 L276 160.6 L280 157.5 L284 154.6 L288 152.0 L292 149.8 L296 147.9 L300 146.5 L304 145.5 L308 145.1 L312 145.1 L316 145.5 L320 146.5 L324 147.9 L328 149.8 L332 152.0 L336 154.6 L340 157.5 L344 160.6 L348 164.0 L352 167.4 L356 170.9 L360 174.3 L364 177.7 L368 181.0 L372 184.0 L376 186.7 L380 189.2 L384 191.2 L388 192.8 L392 194.0 L396 194.8\"/><path class=\"sg\" d=\"M30 45 L30 195\"/><text x=\"4\" y=\"40\" class=\"m\">V_max (pk-pk)</text><path class=\"sg\" d=\"M130 95 L130 145\" stroke-width=\"3\"/><text x=\"100\" y=\"240\" class=\"m\">V_min (pk-pk) at the envelope dip</text><text x=\"440\" y=\"40\" class=\"b\">Amplitude modulation</text><text x=\"440\" y=\"66\" class=\"m\">m = A_m/A_c = (V_max − V_min)/(V_max + V_min)</text><text x=\"440\" y=\"90\" class=\"ac\">P_t = P_c (1 + m²/2)</text><text x=\"440\" y=\"114\" class=\"m\">m = 1 ⇒ P_t = 1.5 P_c; sidebands = 33 %</text><text x=\"440\" y=\"138\" class=\"m\">BW = 2 f_m (DSB); SSB = f_m</text><text x=\"440\" y=\"162\" class=\"rd\">m &gt; 1 ⇒ over-modulation, distortion</text><text x=\"440\" y=\"186\" class=\"m\">dashed red = envelope (message)</text><text x=\"440\" y=\"210\" class=\"m\">picture: m = 0.5</text></svg>",
     "cap": "AM wave and its envelope."
    },
    "★ **AM**: `s(t) = A_c[1 + m cos ω_mt] cos ω_ct`, m = A_m/A_c = (V_max − V_min)/(V_max + V_min) (10 and 2 ⇒ 0.67). **P_t = P_c(1 + m²/2)**: P_c = 100 W, m = 0.5 ⇒ 112.5 W; m = 1 ⇒ 150 W (max efficiency 33.3 %). Current `I_t = I_c√(1 + m²/2)`; each sideband = P_c m²/4 (m = 1: 50 W of 150 W in sidebands). BW = **2f_m**. m > 1 ⇒ over-modulation ⇒ **envelope distortion, splatter**. Audio range **20 Hz–20 kHz**.",
    "★ Bands: MF 0.3–3 MHz (ground wave, AM), **HF 3–30 MHz (sky wave — ionospheric reflection)**, VHF 30–300 MHz (FM, TV), UHF 0.3–3 GHz (line of sight, mobile).",
    "★ DSB-SC (no carrier), **SSB** (BW = f_m, saves power and bandwidth), VSB (TV picture). Envelope (diode) detector for AM: `1/f_c ≪ RC ≪ 1/f_m`.",
    "★ **Superheterodyne receiver**: IF **455 kHz (AM)**, **10.7 MHz (FM)**; local oscillator f_s + IF; **image frequency = f_s + 2 IF** (1000 kHz ⇒ 1910 kHz). Broadcast AM 535–1605 kHz (MF); FM 88–108 MHz (VHF).",
    "★ **FM**: modulation index **β = Δf/f_m**; **Carson's rule BW = 2(Δf + f_m)** — commercial FM Δf 75 kHz, f_m 15 kHz ⇒ β = 5, **BW = 180 kHz** (200 kHz channels). FM: constant amplitude, **better noise immunity**, capture effect, pre-emphasis/de-emphasis, wider BW. PM: **phase** deviation ∝ m(t) (its frequency deviation ∝ dm/dt); FM: frequency deviation ∝ m(t). Narrowband FM (β < 1): BW ≈ 2f_m."
   ]
  ],
  [
   "Communication",
   "Digital communication, multiplexing, media",
   [
    "★ Pulse modulation: PAM, PWM (PDM), PPM (analog pulse); **PCM** (digital): sample → quantise (2ⁿ levels) → encode. **Bit rate = n × f_s**: telephone 8 bits × 8 kHz = **64 kbps**. SQNR ≈ **6.02n + 1.76 dB** — each extra bit adds ≈ 6 dB (8 bits ⇒ ≈ 50 dB). Companding: **A-law (India/Europe, A = 87.6)**, μ-law (USA, μ = 255).",
    "★ **Delta modulation**: 1 bit/sample; **slope-overload** (step too small) and granular noise (step too large); adaptive DM cures both.",
    "★ **FDM** (analog, guard bands), **TDM** (digital/PCM; E1 India = 32 slots × 64 kbps = **2.048 Mbps**; T1 = 24 channels, 1.544 Mbps), **WDM** (optical).",
    "★ Digital modulation: ASK, FSK, **BPSK** (best noise performance among binary), **QPSK** (2 bits/symbol ⇒ half the bandwidth of BPSK), QAM (amplitude + phase; 16-QAM = 4 bits/symbol).",
    "★ **Shannon capacity** `C = B log₂(1 + S/N)`: 3 kHz, S/N 1000 (30 dB) ⇒ **≈ 29.9 kbps**. Thermal noise power **kTB** (290 K, 1 MHz ⇒ 4 × 10⁻¹⁵ W). Noise figure F = SNR_in/SNR_out (≥ 1); first stage dominates (Friis).",
    "★ **Optical fibre**: **total internal reflection**, core n₁ > cladding n₂; `NA = √(n₁² − n₂²)` (1.5, 1.48 ⇒ 0.24). Low-loss windows 850, 1310, **1550 nm (lowest, ≈ 0.2 dB/km)**. Single-mode (long distance, laser) vs multimode (LED, short). Immune to EMI ⇒ **OPGW** (optical fibre in the earth wire) on transmission lines."
   ]
  ],
  [
   "Communication",
   "Communication in power systems",
   [
    {
     "fig": "<svg viewBox=\"0 0 800 220\" width=\"800\"><path class=\"s\" d=\"M20 60 L120 60\"/><text x=\"20\" y=\"50\" class=\"m\">substation bus</text><rect class=\"fs\" x=\"120\" y=\"45\" width=\"80\" height=\"30\"/><text x=\"128\" y=\"66\" class=\"m\">line trap</text><path class=\"s\" d=\"M200 60 L620 60\"/><text x=\"420\" y=\"50\" class=\"m\">HV line (carries 50 Hz + carrier)</text><path class=\"s\" d=\"M240 60 L240 100 M224 100 L256 100 M224 108 L256 108 M240 108 L240 140\"/><text x=\"262\" y=\"110\" class=\"m\">coupling capacitor</text><rect class=\"fp\" x=\"200\" y=\"140\" width=\"80\" height=\"30\"/><text x=\"208\" y=\"160\" class=\"m\">LMU</text><path class=\"s\" d=\"M280 155 L340 155\"/><rect class=\"fp\" x=\"340\" y=\"140\" width=\"120\" height=\"30\"/><text x=\"350\" y=\"160\" class=\"m\">PLCC terminal</text><text x=\"500\" y=\"110\" class=\"b\">PLCC</text><text x=\"500\" y=\"134\" class=\"m\">carrier 50–500 kHz on the line</text><text x=\"500\" y=\"156\" class=\"ac\">line (wave) trap: parallel LC —</text><text x=\"500\" y=\"176\" class=\"ac\">blocks carrier, passes 50 Hz</text><text x=\"500\" y=\"198\" class=\"m\">coupling C: passes carrier, blocks 50 Hz</text></svg>",
     "cap": "Power-line carrier coupling."
    },
    "★ **PLCC**: carrier (≈ 50–500 kHz) sent over HV lines for speech, protection signalling (carrier-aided distance protection) and telemetry. **Line (wave) trap** = parallel LC tuned to the carrier — **blocks carrier from the bus, passes 50 Hz**; **coupling capacitor** passes carrier, blocks power frequency.",
    "★ **SCADA**: RTUs at substations send data to the control centre (SLDC/ALDC) over PLCC/fibre/radio; supervisory control (CB open/close), alarms, sequence-of-events; protocols **IEC 60870-5-101/104, DNP3, IEC 61850** (GOOSE in substations). EMS (state estimation, AGC) at grid level, DMS for discoms. **PMU/WAMS**: GPS-time-synchronised phasors. **AMR/AMI**: smart meters via RF mesh, GPRS/4G or PLC (Day 9).",
    "Load despatch: **RLDC/NLDC (Grid-India)**, **SLDC Rajasthan** at Heerapura, Jaipur (RVPN)."
   ]
  ],
  [
   "Communication",
   "Questions likely in the exam",
   [
    "Q. Signal band-limited to 4 kHz. Minimum sampling rate? → **8 kHz**",
    "Q. Device used before the sampler to prevent aliasing? → **low-pass (anti-aliasing) filter**",
    "Q. Z-transform of aⁿu[n]? → **z/(z − a), |z| > |a|**",
    "Q. Causal discrete system is stable if poles are? → **inside the unit circle**",
    "Q. Which digital filter is always stable? → **FIR**",
    "Q. DFT of {1, 1, 1, 1}? → **{4, 0, 0, 0}**",
    "Q. Multiplications in a 1024-point radix-2 FFT? → **5120**",
    "Q. AM, P_c 100 W, m = 0.5. Total power? → **112.5 W**",
    "Q. Maximum AM transmission efficiency (m = 1)? → **33.3 %**",
    "Q. V_max = 10 V, V_min = 2 V. Modulation index? → **0.67**",
    "Q. Bandwidth of AM for 5 kHz audio? → **10 kHz**",
    "Q. Image frequency for 1000 kHz with IF 455 kHz? → **1910 kHz**",
    "Q. FM Δf = 75 kHz, f_m = 15 kHz. Carson BW? → **180 kHz**",
    "Q. PCM, 8 bits, 8 kHz sampling. Bit rate? → **64 kbps**",
    "Q. Each extra PCM bit improves SQNR by? → **≈ 6 dB**",
    "Q. E1 line rate? → **2.048 Mbps**",
    "Q. Shannon capacity, 3 kHz, S/N = 1000? → **≈ 30 kbps**",
    "Q. Principle of optical fibre? → **total internal reflection**",
    "Q. Lowest-loss fibre window? → **1550 nm**",
    "Q. Wave trap in PLCC blocks? → **carrier frequency (passes 50 Hz)**",
    "Q. Quarter-wave antenna for 1 MHz? → **75 m**",
    "Q. x(t) = 2 cos 400πt + 3 sin 1000πt. Nyquist rate? → **1 kHz**",
    "Q. 8-point DFT: direct vs FFT multiplications? → **64 vs 12**",
    "Q. n₁ = 1.5, n₂ = 1.45. Numerical aperture? → **≈ 0.38**",
    "Q. Companding law used in India? → **A-law**"
   ]
  ],
  [
   "Hindi",
   "पर्यायवाची",
   [
    [
     "शब्द",
     "पर्यायवाची"
    ],
    [
     "अग्नि",
     "आग, **अनल**, पावक, वह्नि, कृशानु (! **अनिल** = हवा)"
    ],
    [
     "जल",
     "नीर, वारि, अंबु, तोय, सलिल, **पय**"
    ],
    [
     "सूर्य",
     "रवि, दिनकर, भास्कर, दिवाकर, सविता, भानु, आदित्य"
    ],
    [
     "चंद्रमा",
     "शशि, इंदु, राकेश, सुधांशु, हिमांशु, निशाकर, मयंक"
    ],
    [
     "पृथ्वी",
     "धरा, वसुधा, भू, अवनि, मही, वसुंधरा, उर्वी"
    ],
    [
     "आकाश",
     "गगन, नभ, **अंबर**, व्योम, अंतरिक्ष"
    ],
    [
     "हवा",
     "पवन, **समीर**, वायु, अनिल, मारुत, बयार"
    ],
    [
     "कमल",
     "जलज, पंकज, नीरज, सरोज, राजीव, अरविंद, शतदल"
    ],
    [
     "पर्वत",
     "गिरि, अचल, शैल, भूधर, नग"
    ],
    [
     "शरीर",
     "**देह**, तन, काया, गात"
    ],
    [
     "रात",
     "रात्रि, निशा, रजनी, यामिनी, विभावरी"
    ],
    [
     "गंगा",
     "**भागीरथी**, जाह्नवी, मंदाकिनी, सुरसरि, देवनदी"
    ],
    [
     "हाथी",
     "गज, हस्ती, कुंजर, द्विप, करी"
    ],
    [
     "घोड़ा",
     "अश्व, तुरंग, हय, घोटक, बाजि"
    ],
    [
     "समुद्र",
     "सागर, जलधि, रत्नाकर, उदधि, पयोधि"
    ],
    [
     "आँख",
     "नेत्र, लोचन, नयन, चक्षु, दृग"
    ],
    [
     "सोना",
     "स्वर्ण, कनक, कंचन, हेम"
    ],
    [
     "बादल",
     "मेघ, जलद, घन, वारिद, पयोद, नीरद (! नीरधि/वारिधि/जलधि = समुद्र)"
    ],
    [
     "अमृत",
     "सुधा, पीयूष, अमी, सोम"
    ],
    [
     "मित्र",
     "**सखा**, सुहृद, मीत"
    ],
    [
     "दिन",
     "**दिवस**, वार, दिवा"
    ]
   ]
  ],
  [
   "Hindi",
   "विलोम, तत्सम-तद्भव, अनेकार्थी",
   [
    [
     "शब्द",
     "विलोम",
     "शब्द",
     "विलोम"
    ],
    [
     "उत्तीर्ण",
     "अनुत्तीर्ण",
     "कृपण",
     "**दानी/उदार**"
    ],
    [
     "अमावस्या",
     "**पूर्णिमा**",
     "सुकर्म",
     "कुकर्म"
    ],
    [
     "सामान्य",
     "**विशिष्ट**",
     "प्रश्न",
     "उत्तर"
    ],
    [
     "आस्तिक",
     "नास्तिक",
     "उन्नति",
     "अवनति"
    ],
    [
     "आय",
     "व्यय",
     "आयात",
     "निर्यात"
    ],
    [
     "सगुण",
     "निर्गुण",
     "साकार",
     "निराकार"
    ],
    [
     "उत्कर्ष",
     "अपकर्ष",
     "अनुराग",
     "विराग"
    ],
    [
     "स्थूल",
     "सूक्ष्म",
     "संयोग",
     "वियोग"
    ],
    [
     "प्राचीन",
     "अर्वाचीन/नवीन",
     "क्रय",
     "विक्रय"
    ],
    [
     "सृष्टि",
     "प्रलय/संहार",
     "आर्द्र",
     "शुष्क"
    ],
    [
     "मौखिक",
     "लिखित",
     "निंदा",
     "स्तुति/प्रशंसा"
    ],
    [
     "सुलभ",
     "दुर्लभ",
     "अनुकूल",
     "**प्रतिकूल**"
    ],
    [
     "लौकिक",
     "अलौकिक",
     "स्वाधीन",
     "पराधीन"
    ],
    [
     "कृतज्ञ",
     "कृतघ्न",
     "मितव्ययी",
     "अपव्ययी"
    ],
    [
     "उच्च",
     "**निम्न**",
     "सत्य",
     "**असत्य**"
    ],
    [
     "आदर",
     "अनादर",
     "साकार",
     "**निराकार**"
    ],
    [
     "अनुज",
     "अग्रज",
     "जंगम",
     "स्थावर"
    ],
    [
     "अथ",
     "इति",
     "आविर्भाव",
     "तिरोभाव"
    ],
    "★ **तत्सम → तद्भव**: अग्नि–आग, कर्म–काम, हस्त–हाथ, दुग्ध–दूध, दधि–दही, कर्ण–कान, सर्प–साँप, ग्राम–गाँव, चंद्र–चाँद, अक्षि–आँख, क्षेत्र–खेत, अश्रु–आँसू, उष्ट्र–ऊँट, घृत–घी, पुष्प–फूल, रात्रि–रात, शत–सौ, स्वर्ण–सोना, मयूर–मोर, कपोत–कबूतर, आम्र–आम, ओष्ठ–होंठ, कुंभकार–कुम्हार.",
    [
     "अनेकार्थी शब्द",
     "अर्थ"
    ],
    [
     "अंबर",
     "आकाश, वस्त्र"
    ],
    [
     "कर",
     "हाथ, टैक्स, किरण, सूँड़"
    ],
    [
     "काल",
     "समय, मृत्यु, यमराज"
    ],
    [
     "गुरु",
     "शिक्षक, भारी, बृहस्पति"
    ],
    [
     "घन",
     "बादल, हथौड़ा, घना"
    ],
    [
     "पय",
     "दूध, जल"
    ],
    [
     "वर",
     "दूल्हा, वरदान, श्रेष्ठ"
    ],
    [
     "हरि",
     "विष्णु, सिंह, बंदर, इंद्र"
    ],
    [
     "तीर",
     "किनारा, बाण"
    ],
    [
     "द्विज",
     "ब्राह्मण, पक्षी, दाँत"
    ],
    [
     "कनक",
     "सोना, धतूरा"
    ],
    [
     "वर्ण",
     "अक्षर, रंग, जाति"
    ],
    [
     "अंक",
     "गोद, संख्या"
    ],
    "★ **वर्तनी** (अशुद्ध → शुद्ध): श्रृंगार → **शृंगार**; उज्जवल → **उज्ज्वल**; कवियत्री → **कवयित्री**; उपरोक्त → **उपर्युक्त**; अत्याधिक → **अत्यधिक**; पूज्यनीय → **पूजनीय**; श्रीमति → **श्रीमती**; प्रदर्शिनी → **प्रदर्शनी**; सौंदर्यता → **सौंदर्य**; आधीन → **अधीन**; इतिहासिक → **ऐतिहासिक**; सन्यासी → **संन्यासी**."
   ]
  ],
  [
   "Hindi",
   "वाक्यांश के लिए एक शब्द, वाक्य शुद्धि",
   [
    [
     "वाक्यांश",
     "एक शब्द"
    ],
    [
     "जो पढ़ा-लिखा न हो",
     "**निरक्षर**"
    ],
    [
     "जो दूसरों के अधीन हो",
     "**पराधीन**"
    ],
    [
     "जो इस लोक का न हो",
     "**अलौकिक**"
    ],
    [
     "जिसका कोई शत्रु न हो",
     "अजातशत्रु"
    ],
    [
     "जो कम बोलता हो",
     "मितभाषी"
    ],
    [
     "जो सब कुछ जानता हो",
     "सर्वज्ञ"
    ],
    [
     "जिसे जीता न जा सके",
     "अजेय"
    ],
    [
     "उपकार मानने वाला / न मानने वाला",
     "कृतज्ञ / कृतघ्न"
    ],
    [
     "जिसके आर-पार देखा जा सके",
     "पारदर्शी"
    ],
    [
     "जो नष्ट होने वाला हो",
     "नश्वर"
    ],
    [
     "जानने की इच्छा",
     "जिज्ञासा"
    ],
    [
     "दिन-रात",
     "अहर्निश"
    ],
    [
     "जिसका वर्णन न हो सके",
     "अवर्णनीय"
    ],
    [
     "ईश्वर में विश्वास रखने वाला",
     "आस्तिक"
    ],
    "★ **वाक्य शुद्धि** (common errors):",
    [
     "अशुद्ध",
     "शुद्ध",
     "नियम"
    ],
    [
     "मैंने घर जाना है",
     "**मुझे** घर जाना है",
     "कर्ता-विभक्ति"
    ],
    [
     "सीता ने गाना गाई",
     "सीता ने गाना **गाया**",
     "'ने' के साथ क्रिया कर्म के अनुसार"
    ],
    [
     "प्रत्येक लड़कों को इनाम मिला",
     "प्रत्येक **लड़के** को इनाम मिला",
     "प्रत्येक + एकवचन"
    ],
    [
     "अनेकों लोग आए",
     "**अनेक** लोग आए",
     "अनेक पहले से बहुवचन"
    ],
    [
     "कृपया करके बैठिए",
     "**कृपया** बैठिए",
     "पुनरुक्ति"
    ],
    [
     "उसने गोपनीय रहस्य बताया",
     "उसने **रहस्य** बताया",
     "पुनरुक्ति"
    ],
    [
     "मेरे को पुस्तक दो",
     "**मुझे** पुस्तक दो",
     "सर्वनाम रूप"
    ],
    [
     "उसका होश उड़ गया",
     "**उसके होश उड़ गए**",
     "'होश' बहुवचन"
    ],
    [
     "मैं आपका दर्शन करने आया",
     "मैं आपके **दर्शन** करने आया",
     "'दर्शन' बहुवचन"
    ]
   ]
  ],
  [
   "Hindi",
   "मुहावरे और लोकोक्तियाँ",
   [
    [
     "मुहावरा",
     "अर्थ"
    ],
    [
     "**आग बबूला होना**",
     "अत्यधिक क्रोधित होना"
    ],
    [
     "**हाथ मलना**",
     "पछताना"
    ],
    [
     "**टेढ़ी खीर होना**",
     "बहुत कठिन कार्य"
    ],
    [
     "आँखों का तारा",
     "बहुत प्यारा"
    ],
    [
     "ईद का चाँद होना",
     "बहुत दिनों बाद दिखाई देना"
    ],
    [
     "दाँत खट्टे करना / छक्के छुड़ाना",
     "बुरी तरह हराना"
    ],
    [
     "नौ दो ग्यारह होना",
     "भाग जाना"
    ],
    [
     "अंगूठा दिखाना",
     "साफ़ मना कर देना"
    ],
    [
     "गागर में सागर भरना",
     "थोड़े शब्दों में बहुत कहना"
    ],
    [
     "लोहे के चने चबाना",
     "बहुत कठिन संघर्ष करना"
    ],
    [
     "हाथ पीले करना",
     "विवाह करना"
    ],
    [
     "कान भरना",
     "चुगली करना"
    ],
    [
     "घी के दीए जलाना",
     "खुशियाँ मनाना"
    ],
    [
     "तिल का ताड़ बनाना",
     "छोटी बात को बहुत बढ़ाना"
    ],
    [
     "अक्ल पर पत्थर पड़ना",
     "बुद्धि भ्रष्ट होना"
    ],
    [
     "**आँख का काँटा होना**",
     "बहुत खटकने वाला (अप्रिय) व्यक्ति"
    ],
    [
     "**खून-पसीना एक करना**",
     "कठोर परिश्रम करना"
    ],
    [
     "दाँतों तले उँगली दबाना",
     "आश्चर्य करना"
    ],
    [
     "नाक में दम करना",
     "बहुत परेशान करना"
    ],
    [
     "लोकोक्ति",
     "अर्थ"
    ],
    [
     "अधजल गगरी छलकत जाय",
     "कम ज्ञानी अधिक दिखावा करता है"
    ],
    [
     "आम के आम गुठलियों के दाम",
     "दोहरा लाभ"
    ],
    [
     "नाच न जाने आँगन टेढ़ा",
     "अपनी कमी दूसरों पर डालना"
    ],
    [
     "जिसकी लाठी उसकी भैंस",
     "बलवान की ही जीत"
    ],
    [
     "अब पछताए होत क्या जब चिड़िया चुग गई खेत",
     "समय निकलने पर पछताना व्यर्थ"
    ],
    [
     "ऊँट के मुँह में जीरा",
     "आवश्यकता से बहुत कम"
    ],
    [
     "एक अनार सौ बीमार",
     "वस्तु कम, चाहने वाले अधिक"
    ],
    [
     "घर का भेदी लंका ढाए",
     "आपसी भेद से विनाश"
    ],
    [
     "थोथा चना बाजे घना",
     "गुणहीन अधिक दिखावा करता है"
    ],
    [
     "बंदर क्या जाने अदरक का स्वाद",
     "मूर्ख गुण की कद्र नहीं जानता"
    ],
    [
     "जल में रहकर मगर से बैर",
     "आश्रयदाता से शत्रुता"
    ],
    [
     "ऊँची दुकान फीका पकवान",
     "दिखावा अधिक, गुण कम"
    ],
    [
     "उल्टा चोर कोतवाल को डाँटे",
     "दोषी ही उलटे दोष दे"
    ],
    [
     "का वर्षा जब कृषी सुखानी",
     "अवसर बीत जाने पर सहायता व्यर्थ"
    ],
    "! **मुहावरा** वाक्यांश होता है (वाक्य में प्रयोग), **लोकोक्ति** पूर्ण वाक्य होती है (स्वतंत्र प्रयोग)."
   ]
  ],
  [
   "Hindi",
   "सर्वनाम, काल, पारिभाषिक शब्द",
   [
    "★ **सर्वनाम** (6 भेद): पुरुषवाचक (मैं, तुम, वह), निश्चयवाचक (यह, वह), **अनिश्चयवाचक (कोई, कुछ)** — 'कोई आ रहा है', संबंधवाचक (जो–सो), प्रश्नवाचक (कौन, क्या), निजवाचक (आप, स्वयं).",
    "★ **काल**: भूतकाल के 6 भेद — सामान्य (उसने लिखा), आसन्न (उसने लिखा है), **पूर्ण (उसने लिखा था / वह लिख चुका था)**, अपूर्ण (वह लिख रहा था), संदिग्ध (उसने लिखा होगा), हेतुहेतुमद् (वह पढ़ता तो पास होता). वर्तमान और भविष्यत् के भी भेद.",
    [
     "English (प्रशासनिक)",
     "हिंदी पर्याय"
    ],
    [
     "Allowance",
     "**भत्ता**"
    ],
    [
     "Memorandum",
     "**ज्ञापन**"
    ],
    [
     "Notification / Gazette",
     "अधिसूचना / राजपत्र"
    ],
    [
     "Circular / Deputation",
     "परिपत्र / प्रतिनियुक्ति"
    ],
    [
     "Tender / Quotation",
     "निविदा / दर-पत्र"
    ],
    [
     "Ex-officio / Ad hoc",
     "पदेन / तदर्थ"
    ],
    [
     "Probation / Officiating",
     "परिवीक्षा / स्थानापन्न"
    ],
    "! प्रत्यय: लिखावट = लिख + **आवट**."
   ]
  ],
  [
   "Hindi",
   "Questions likely in the exam",
   [
    "Q. 'शरीर' का पर्यायवाची? → **देह**",
    "Q. 'अग्नि' का पर्यायवाची नहीं: अनल, पावक, अनिल, वह्नि? → **अनिल**",
    "Q. 'गंगा' का पर्यायवाची? → **भागीरथी**",
    "Q. 'अमावस्या' का विलोम? → **पूर्णिमा**",
    "Q. 'कृपण' का विलोम? → **दानी**",
    "Q. 'सामान्य' का विलोम? → **विशिष्ट**",
    "Q. 'दुग्ध' का तद्भव? → **दूध**",
    "Q. 'कर' का अर्थ नहीं: हाथ, किरण, टैक्स, पैर? → **पैर**",
    "Q. 'जो पढ़ा-लिखा न हो'? → **निरक्षर**",
    "Q. 'जो इस लोक का न हो'? → **अलौकिक**",
    "Q. शुद्ध वाक्य: 'मैंने जाना है' / 'मुझे जाना है'? → **मुझे जाना है**",
    "Q. 'टेढ़ी खीर होना' का अर्थ? → **बहुत कठिन कार्य**",
    "Q. 'हाथ मलना' का अर्थ? → **पछताना**",
    "Q. 'ऊँट के मुँह में जीरा' का अर्थ? → **आवश्यकता से बहुत कम**",
    "Q. 'अधोगति' का संधि-विच्छेद? → **अधः + गति (विसर्ग)**"
   ]
  ],
  [
   "Revision",
   "Mixed technical box",
   [
    "★ **Earthing switch** (interlocked with the line isolator) discharges trapped charge and earths the line before maintenance. Alternator on an infinite bus: more mechanical input (same excitation) ⇒ **P and δ rise**; excitation alone changes only kVAr. Chain rule: d/dx sin x² = **2x cos x²**.",
    "★ Simplex lap winding: commutator pitch **y_c = 1**. Root locus is always **symmetrical about the real axis**. Demand charge on **kVA** (not kW) makes consumers improve pf.",
    "★ Max power from 24 V with 8 Ω internal ⇒ 24²/(4 × 8) = **18 W**; Wien bridge R = 1 kΩ, C = 1 μF ⇒ **159 Hz**; transformer η_max at √(P_i/P_cu) = √(400/900) = **67 %** load; rotor frequency at 3 % slip on 50 Hz = **1.5 Hz**."
   ]
  ],
  [
   "Rajasthan GK",
   "Mixed revision box",
   [
    "★ **Dholpur** — red sandstone; **Jaipur Foot** (artificial limb) — **Dr P.K. Sethi** (with Ram Chandra Sharma), SMS Hospital. **Kailash Sankhla** (Jodhpur) — 'Tiger Man of India', first director of Project Tiger.",
    "★ **Samrat Yantra** at **Jantar Mantar, Jaipur** — world's largest stone sundial (UNESCO site, Sawai Jai Singh II). **Mount Abu Infrared Observatory** (Gurushikhar) — **PRL, Ahmedabad**. Pokaran nuclear tests — **18 May 1974** and **11 & 13 May 1998**.",
    "★ **Vishwas Swaroopam** — giant Shiva statue (≈ 369 ft) at **Nathdwara**. **Harshat Mata temple** beside **Chand Baori, Abhaneri (Dausa)**. **Menal** (Bhilwara) — waterfall and Shiva temples.",
    "★ Scientific names: **Khejri — Prosopis cineraria**; **Rohida — Tecomella undulata**. **Khejarli** (1730 Bishnoi sacrifice) — **Jodhpur**; largest protected area — **Desert National Park**.",
    "★ **Hadi Rani** — wife of Rawat Ratan Singh Chundawat of **Salumber**; sent her head as a 'token'. Lake Palace (Jag Niwas, Jagat Singh II) — heritage hotel. Longest river by total length — **Chambal** (longest wholly within the state — **Banas**); Gogamedi fair — **Bhadrapad**; Sam dunes — **Jaisalmer**."
   ]
  ]
 ]
});
