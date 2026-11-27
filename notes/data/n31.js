N(31, {
 "t": "Protection I: Relays",
 "b": "Rajasthan: Fairs & Festivals",
 "mock": 31,
 "asked": [
  "Protection: 2 questions in 2013 (Rajasthan JEn)",
  "SSC JE: relay qualities, PSM/TMS and IDMT time, induction-disc relays AC only, differential (Merz-Price) protection, distance relay types (mho for long lines, reactance for short), Buchholz, negative-sequence and reverse-power relays",
  "Rajasthan GK: Baneshwar, Marwar and Mount Abu festivals (2013), Pushkar, Ramdevra"
 ],
 "likely": [
  "PSM and operating time of an IDMT relay",
  "Which distance relay for which line",
  "Why percentage (biased) differential relays",
  "Fairs and their months/places: Pushkar (Kartik), Baneshwar (Magh), Gogamedi, Kaila Devi, Mahavirji"
 ],
 "s": [
  [
   "Protection",
   "Basics",
   [
    "★ Qualities of protection: **selectivity (discrimination), speed, sensitivity, reliability, stability**, simplicity, economy.",
    "★ Protective zones **overlap around circuit breakers** so no part is left unprotected. **Primary** protection acts first; **back-up** acts with a delay if it fails.",
    "Terms: pick-up value, reset/drop-off (reset ratio < 1 for over-current, > 1 for under-voltage relays), operating time, **burden (VA)**, reach (distance relays).",
    "ANSI device numbers: 21 distance, 27 under-voltage, 32 directional/reverse power, 46 negative sequence, 50 instantaneous and 51 time (IDMT) overcurrent, 50N/51N earth fault, 59 over-voltage, 67 directional overcurrent, 81 frequency, 86 lock-out, 87 differential.",
    [
     "Relay type",
     "Works on",
     "Note"
    ],
    [
     "Electromagnetic attraction (plunger, hinged armature)",
     "AC and DC",
     "instantaneous"
    ],
    [
     "**Induction disc/cup**",
     "**AC only**",
     "IDMT overcurrent, directional"
    ],
    [
     "Static",
     "electronic circuits",
     "fast, low burden"
    ],
    [
     "**Numerical**",
     "microprocessor",
     "multifunction, self-check, disturbance records (COMTRADE); IEC 61850 substation communication"
    ]
   ]
  ],
  [
   "Protection",
   "Overcurrent and earth-fault relays",
   [
    "Types: instantaneous, definite time, **IDMT** (inverse definite minimum time), very inverse, extremely inverse.",
    "★ **Instantaneous** relay: no intentional delay (typically < 0.1 s; high-set element). **Definite-time** relay: fixed delay whatever the current, once pick-up is exceeded. **IDMT**: inverse at low PSM, nearly definite at high PSM (iron saturation).",
    {
     "fig": "<svg viewBox=\"0 0 760 210\" width=\"760\"><path class=\"s\" d=\"M60 170 L330 170 M60 20 L60 170\"/><path class=\"sa\" d=\"M72.1,20.0 L75.8,20.0 L79.4,20.0 L82.8,20.0 L86.1,20.0 L89.2,20.0 L92.3,20.0 L95.2,20.0 L98.1,20.0 L100.8,20.0 L103.5,20.0 L106.1,20.0 L108.6,20.0 L111.1,22.0 L113.4,28.6 L115.8,34.5 L118.0,39.9 L120.2,44.6 L122.4,49.0 L124.4,52.9 L126.5,56.6 L128.5,59.9 L130.4,63.0 L132.3,65.8 L134.2,68.5 L136.0,70.9 L137.8,73.2 L139.6,75.4 L141.3,77.4 L143.0,79.3 L144.6,81.1 L146.3,82.8 L147.9,84.4 L149.4,85.9 L151.0,87.3 L152.5,88.7 L154.0,90.0 L155.4,91.2 L156.9,92.4 L158.3,93.5 L159.7,94.6 L161.0,95.6 L162.4,96.6 L163.7,97.6 L165.0,98.5 L166.3,99.4 L167.6,100.2 L168.8,101.0 L170.0,101.8 L171.3,102.6 L172.5,103.3 L173.6,104.0 L174.8,104.7 L176.0,105.3 L177.1,106.0 L178.2,106.6 L179.3,107.2 L180.4,107.8 L181.5,108.3 L182.6,108.9 L183.6,109.4 L184.6,109.9 L185.7,110.4 L186.7,110.9 L187.7,111.4 L188.7,111.8 L189.7,112.3 L190.6,112.7 L191.6,113.1 L192.6,113.5 L193.5,113.9 L194.4,114.3 L195.3,114.7 L196.2,115.1 L197.1,115.5 L198.0,115.8 L198.9,116.2 L199.8,116.5 L200.7,116.8 L201.5,117.2 L202.4,117.5 L203.2,117.8 L204.0,118.1 L204.9,118.4 L205.7,118.7 L206.5,119.0 L207.3,119.3 L208.1,119.5 L208.9,119.8 L209.6,120.1 L210.4,120.3 L211.2,120.6 L211.9,120.8 L212.7,121.1 L213.4,121.3 L214.2,121.6 L214.9,121.8 L215.6,122.0 L216.4,122.3 L217.1,122.5 L217.8,122.7 L218.5,122.9 L219.2,123.1 L219.9,123.3 L220.6,123.5 L221.2,123.7 L221.9,123.9 L222.6,124.1 L223.2,124.3 L223.9,124.5 L224.6,124.7 L225.2,124.9 L225.9,125.0 L226.5,125.2 L227.1,125.4 L227.8,125.6 L228.4,125.7 L229.0,125.9 L229.6,126.1 L230.3,126.2 L230.9,126.4 L231.5,126.5 L232.1,126.7 L232.7,126.9 L233.3,127.0 L233.8,127.2 L234.4,127.3 L235.0,127.4 L235.6,127.6 L236.2,127.7 L236.7,127.9 L237.3,128.0 L237.9,128.1 L238.4,128.3 L239.0,128.4 L239.5,128.5 L240.1,128.7 L240.6,128.8 L241.2,128.9 L241.7,129.0 L242.2,129.2 L242.8,129.3 L243.3,129.4 L243.8,129.5 L244.3,129.6 L244.9,129.8 L245.4,129.9 L245.9,130.0 L246.4,130.1 L246.9,130.2 L247.4,130.3 L247.9,130.4 L248.4,130.5 L248.9,130.6 L249.4,130.7 L249.9,130.8 L250.4,130.9 L250.8,131.0 L251.3,131.1 L251.8,131.2 L252.3,131.3 L252.8,131.4 L253.2,131.5 L253.7,131.6 L254.2,131.7 L254.6,131.8 L255.1,131.9 L255.5,132.0 L256.0,132.1 L256.5,132.2 L256.9,132.3 L257.4,132.4 L257.8,132.4 L258.2,132.5 L258.7,132.6 L259.1,132.7 L259.6,132.8 L260.0,132.9 L260.4,132.9 L260.9,133.0\"/><path class=\"sr\" d=\"M72.1,20.0 L75.8,20.0 L79.4,20.0 L82.8,20.0 L86.1,20.0 L89.2,20.0 L92.3,20.0 L95.2,20.0 L98.1,20.0 L100.8,20.0 L103.5,20.0 L106.1,20.0 L108.6,20.0 L111.1,20.0 L113.4,20.0 L115.8,20.0 L118.0,20.0 L120.2,20.0 L122.4,20.0 L124.4,20.0 L126.5,23.3 L128.5,29.4 L130.4,35.0 L132.3,40.2 L134.2,45.0 L136.0,49.5 L137.8,53.6 L139.6,57.5 L141.3,61.1 L143.0,64.5 L144.6,67.7 L146.3,70.7 L147.9,73.6 L149.4,76.2 L151.0,78.8 L152.5,81.2 L154.0,83.5 L155.4,85.6 L156.9,87.7 L158.3,89.6 L159.7,91.5 L161.0,93.3 L162.4,95.0 L163.7,96.6 L165.0,98.2 L166.3,99.7 L167.6,101.1 L168.8,102.5 L170.0,103.8 L171.3,105.1 L172.5,106.3 L173.6,107.5 L174.8,108.6 L176.0,109.7 L177.1,110.8 L178.2,111.8 L179.3,112.8 L180.4,113.8 L181.5,114.7 L182.6,115.6 L183.6,116.4 L184.6,117.3 L185.7,118.1 L186.7,118.9 L187.7,119.6 L188.7,120.4 L189.7,121.1 L190.6,121.8 L191.6,122.5 L192.6,123.1 L193.5,123.8 L194.4,124.4 L195.3,125.0 L196.2,125.6 L197.1,126.2 L198.0,126.7 L198.9,127.3 L199.8,127.8 L200.7,128.3 L201.5,128.8 L202.4,129.3 L203.2,129.8 L204.0,130.3 L204.9,130.8 L205.7,131.2 L206.5,131.6 L207.3,132.1 L208.1,132.5 L208.9,132.9 L209.6,133.3 L210.4,133.7 L211.2,134.1 L211.9,134.5 L212.7,134.8 L213.4,135.2 L214.2,135.6 L214.9,135.9 L215.6,136.2 L216.4,136.6 L217.1,136.9 L217.8,137.2 L218.5,137.5 L219.2,137.9 L219.9,138.2 L220.6,138.5 L221.2,138.8 L221.9,139.0 L222.6,139.3 L223.2,139.6 L223.9,139.9 L224.6,140.1 L225.2,140.4 L225.9,140.7 L226.5,140.9 L227.1,141.2 L227.8,141.4 L228.4,141.6 L229.0,141.9 L229.6,142.1 L230.3,142.3 L230.9,142.6 L231.5,142.8 L232.1,143.0 L232.7,143.2 L233.3,143.4 L233.8,143.6 L234.4,143.8 L235.0,144.0 L235.6,144.2 L236.2,144.4 L236.7,144.6 L237.3,144.8 L237.9,145.0 L238.4,145.2 L239.0,145.4 L239.5,145.5 L240.1,145.7 L240.6,145.9 L241.2,146.1 L241.7,146.2 L242.2,146.4 L242.8,146.6 L243.3,146.7 L243.8,146.9 L244.3,147.0 L244.9,147.2 L245.4,147.3 L245.9,147.5 L246.4,147.6 L246.9,147.8 L247.4,147.9 L247.9,148.1 L248.4,148.2 L248.9,148.4 L249.4,148.5 L249.9,148.6 L250.4,148.8 L250.8,148.9 L251.3,149.0 L251.8,149.2 L252.3,149.3 L252.8,149.4 L253.2,149.5 L253.7,149.7 L254.2,149.8 L254.6,149.9 L255.1,150.0 L255.5,150.1 L256.0,150.3 L256.5,150.4 L256.9,150.5 L257.4,150.6 L257.8,150.7 L258.2,150.8 L258.7,150.9 L259.1,151.0 L259.6,151.1 L260.0,151.2 L260.4,151.4 L260.9,151.5\"/><path class=\"sg\" d=\"M72.1,20.0 L75.8,20.0 L79.4,20.0 L82.8,20.0 L86.1,20.0 L89.2,20.0 L92.3,20.0 L95.2,20.0 L98.1,20.0 L100.8,20.0 L103.5,20.0 L106.1,20.0 L108.6,20.0 L111.1,20.0 L113.4,20.0 L115.8,20.0 L118.0,20.0 L120.2,20.0 L122.4,20.0 L124.4,20.0 L126.5,20.0 L128.5,20.0 L130.4,20.0 L132.3,20.0 L134.2,20.0 L136.0,20.0 L137.8,20.0 L139.6,20.0 L141.3,20.0 L143.0,20.0 L144.6,20.0 L146.3,20.0 L147.9,20.0 L149.4,23.8 L151.0,29.6 L152.5,35.0 L154.0,40.2 L155.4,45.0 L156.9,49.6 L158.3,53.9 L159.7,57.9 L161.0,61.8 L162.4,65.4 L163.7,68.9 L165.0,72.2 L166.3,75.3 L167.6,78.3 L168.8,81.1 L170.0,83.8 L171.3,86.4 L172.5,88.8 L173.6,91.2 L174.8,93.4 L176.0,95.6 L177.1,97.7 L178.2,99.6 L179.3,101.5 L180.4,103.3 L181.5,105.1 L182.6,106.7 L183.6,108.4 L184.6,109.9 L185.7,111.4 L186.7,112.8 L187.7,114.2 L188.7,115.5 L189.7,116.8 L190.6,118.1 L191.6,119.2 L192.6,120.4 L193.5,121.5 L194.4,122.6 L195.3,123.6 L196.2,124.6 L197.1,125.6 L198.0,126.5 L198.9,127.5 L199.8,128.3 L200.7,129.2 L201.5,130.0 L202.4,130.8 L203.2,131.6 L204.0,132.4 L204.9,133.1 L205.7,133.8 L206.5,134.5 L207.3,135.2 L208.1,135.8 L208.9,136.4 L209.6,137.1 L210.4,137.7 L211.2,138.2 L211.9,138.8 L212.7,139.4 L213.4,139.9 L214.2,140.4 L214.9,140.9 L215.6,141.4 L216.4,141.9 L217.1,142.4 L217.8,142.8 L218.5,143.3 L219.2,143.7 L219.9,144.2 L220.6,144.6 L221.2,145.0 L221.9,145.4 L222.6,145.8 L223.2,146.1 L223.9,146.5 L224.6,146.9 L225.2,147.2 L225.9,147.6 L226.5,147.9 L227.1,148.2 L227.8,148.5 L228.4,148.9 L229.0,149.2 L229.6,149.5 L230.3,149.8 L230.9,150.0 L231.5,150.3 L232.1,150.6 L232.7,150.9 L233.3,151.1 L233.8,151.4 L234.4,151.7 L235.0,151.9 L235.6,152.1 L236.2,152.4 L236.7,152.6 L237.3,152.8 L237.9,153.1 L238.4,153.3 L239.0,153.5 L239.5,153.7 L240.1,153.9 L240.6,154.1 L241.2,154.3 L241.7,154.5 L242.2,154.7 L242.8,154.9 L243.3,155.1 L243.8,155.3 L244.3,155.4 L244.9,155.6 L245.4,155.8 L245.9,156.0 L246.4,156.1 L246.9,156.3 L247.4,156.5 L247.9,156.6 L248.4,156.8 L248.9,156.9 L249.4,157.1 L249.9,157.2 L250.4,157.4 L250.8,157.5 L251.3,157.6 L251.8,157.8 L252.3,157.9 L252.8,158.0 L253.2,158.2 L253.7,158.3 L254.2,158.4 L254.6,158.6 L255.1,158.7 L255.5,158.8 L256.0,158.9 L256.5,159.0 L256.9,159.1 L257.4,159.3 L257.8,159.4 L258.2,159.5 L258.7,159.6 L259.1,159.7 L259.6,159.8 L260.0,159.9 L260.4,160.0 L260.9,160.1\"/><text x=\"60\" y=\"188\" class=\"m\">PSM 1</text><text x=\"260\" y=\"188\" text-anchor=\"middle\" class=\"m\">10</text><text x=\"330\" y=\"188\" text-anchor=\"end\" class=\"m\">20</text><text x=\"54\" y=\"30\" text-anchor=\"end\" class=\"m\">t (s)</text><text x=\"380\" y=\"40\" class=\"ac\">normal inverse: t = 0.14 × TMS/(PSM^0.02 − 1)</text><text x=\"380\" y=\"62\" class=\"rd\">very inverse: 13.5 × TMS/(PSM − 1)</text><text x=\"380\" y=\"84\" class=\"b\">extremely inverse: 80 × TMS/(PSM² − 1)</text><text x=\"380\" y=\"114\" class=\"m\">normal inverse at PSM 10, TMS 1 ⇒ ≈ 3 s</text><text x=\"380\" y=\"134\" class=\"m\">PSM = relay current ÷ (plug setting × CT secondary)</text><text x=\"380\" y=\"154\" class=\"m\">TMS scales the time (0.1–1)</text></svg>",
     "cap": "IDMT relay characteristics (IEC)."
    },
    "★ **PSM = fault current on relay side ÷ (plug setting × CT secondary rating)**. CT 400/5, setting 125 % (6.25 A), fault 4000 A ⇒ relay current 50 A ⇒ **PSM 8**.",
    "★ Actual time = time from curve (at TMS 1) × TMS. Normal inverse at PSM 10 ⇒ ≈ 3 s; with TMS 0.4 ⇒ ≈ 1.19 s. 200/1 CT, plug 100 %, fault 2000 A ⇒ PSM 10.",
    "★ Grading of a radial feeder: margin 0.3–0.5 s; the relay **nearest the source has the longest time**.",
    "★ Earth-fault relay is connected in the **residual circuit** of three line CTs (sum of currents = 3I₀; zero for balanced load). **Under-voltage release (no-volt coil)** trips a breaker/starter when supply fails, so motors do not restart by themselves.",
    "★ Earth-fault relays use a low setting (≈ 20–40 %). **Directional overcurrent relays** are needed on **ring mains and parallel feeders**.",
    "★ Thermal overload relay (bimetal) protects motors. Under-frequency relays carry out **load shedding**."
   ]
  ],
  [
   "Protection",
   "Differential protection",
   [
    {
     "fig": "<svg viewBox=\"0 0 760 170\" width=\"760\"><rect class=\"fs\" x=\"300\" y=\"40\" width=\"160\" height=\"60\" rx=\"6\"/><text x=\"380\" y=\"75\" text-anchor=\"middle\" class=\"b\">protected zone</text><path class=\"s\" d=\"M80 70 L300 70 M460 70 L680 70\"/><circle class=\"sa\" cx=\"200\" cy=\"70\" r=\"14\"/><circle class=\"sa\" cx=\"560\" cy=\"70\" r=\"14\"/><text x=\"200\" y=\"45\" text-anchor=\"middle\" class=\"m\">CT₁</text><text x=\"560\" y=\"45\" text-anchor=\"middle\" class=\"m\">CT₂</text><path class=\"s d\" d=\"M200 84 L200 140 L560 140 L560 84\"/><rect class=\"fr\" x=\"365\" y=\"130\" width=\"30\" height=\"20\"/><text x=\"380\" y=\"166\" text-anchor=\"middle\" class=\"rd\">relay (operates on I₁ − I₂)</text><text x=\"80\" y=\"110\" class=\"m\">through-fault: currents balance ⇒ no trip</text><text x=\"470\" y=\"125\" class=\"m\">internal fault ⇒ trip</text></svg>",
     "cap": "Merz-Price circulating-current principle."
    },
    "★ **Differential relay operates on the difference** of currents entering and leaving the zone; through-faults do not trip.",
    "★ **Percentage (biased) differential** relays avoid false trips from CT mismatch, tap changing and CT saturation.",
    "★ For a **Δ–Y transformer**: CTs on the **star side are connected in delta**, CTs on the **delta side in star** (corrects the 30° shift and blocks zero sequence) — conventional practice; numerical relays use star CTs on both sides with internal compensation.",
    "Biased differential: operating `I_d = |I₁ − I₂|`, restraint `I_r = (|I₁| + |I₂|)/2`. Negative-sequence current induces **2f rotor currents**; generator withstand `I₂²t = K`. Buchholz: slow gas ⇒ **alarm** (upper float), oil surge ⇒ **trip** (lower float).",
    "★ **2nd-harmonic restraint** stops tripping on **magnetising inrush**.",
    "Used for: transformers (CEA: ≥ 10 MVA; textbooks > 5 MVA), generators, bus-bars, short cables. **Restricted earth fault (REF)** protects the star winding against earth faults."
   ]
  ],
  [
   "Protection",
   "Distance and special relays",
   [
    {
     "fig": "<svg viewBox=\"0 0 760 190\" width=\"760\"><path class=\"s\" d=\"M40 100 L200 100 M120 20 L120 180\"/><circle class=\"sa\" cx=\"120\" cy=\"100\" r=\"55\"/><text x=\"120\" y=\"186\" text-anchor=\"middle\" class=\"b\">Impedance</text><text x=\"186\" y=\"40\" class=\"m\">non-directional</text><path class=\"s\" d=\"M260 100 L420 100 M340 20 L340 180\"/><path class=\"sr\" d=\"M260 60 L420 60\"/><text x=\"340\" y=\"186\" text-anchor=\"middle\" class=\"b\">Reactance</text><text x=\"350\" y=\"52\" class=\"m\">X = const</text><path class=\"s\" d=\"M480 100 L640 100 M560 20 L560 180\"/><circle class=\"sg\" cx=\"580\" cy=\"72\" r=\"35\"/><text x=\"560\" y=\"186\" text-anchor=\"middle\" class=\"b\">Mho (admittance)</text><text x=\"618\" y=\"40\" class=\"m\">circle through origin</text><text x=\"660\" y=\"100\" class=\"m\">directional;</text><text x=\"660\" y=\"116\" class=\"m\">long lines,</text><text x=\"660\" y=\"132\" class=\"m\">power swings</text><text x=\"270\" y=\"140\" class=\"m\">short lines,</text><text x=\"270\" y=\"156\" class=\"m\">arc resistance</text></svg>",
     "cap": "Distance relay characteristics on the R–X diagram."
    },
    "★ **Impedance** relay: non-directional (needs a directional unit). **Reactance** relay: best for **short lines** (not affected by arc resistance). **Mho** relay: inherently directional, best for **long lines** (least affected by **power swings**).",
    "★ Impedance seen by the relay `Z_relay = Z_line × (CT ratio/PT ratio)`: 20 Ω, CT 600/1, PT 220 kV/110 V ⇒ **6 Ω**. Arc resistance makes an impedance relay **under-reach**.",
    "★ Zones: Zone 1 ≈ **80–90 %** of the line, instantaneous; Zone 2 ≈ 120 %, 0.3–0.5 s; Zone 3 back-up ≈ 150–200 %, ≈ 1 s.",
    "★ **Buchholz relay**: **incipient internal faults** of oil-filled transformers with conservators (gas operated).",
    "★ **Negative-sequence relay**: generator **unbalanced loading** (rotor heating). **Reverse-power relay**: stops a generator **motoring**. Loss-of-field relay for generators.",
    "Discom practice: 11 kV feeders — IDMT overcurrent + earth fault with high-set instantaneous elements; 33/11 kV transformers — Buchholz, OTI/WTI, REF, differential for larger units.",
    "Pilot-wire (Translay) protection for short feeders; **carrier-current (PLCC)** protection for long EHV lines."
   ]
  ],
  [
   "Protection",
   "Questions likely in the exam",
   [
    "Q. Ability to trip only the faulty section? → **selectivity (discrimination)**",
    "Q. Why do protective zones overlap? → **no part should be left unprotected**",
    "Q. Induction-disc relays work on? → **AC only**",
    "Q. CT 400/5, setting 125 %, fault 4000 A. PSM? → **8**",
    "Q. Normal-inverse time at PSM 10, TMS 1? → **≈ 3 s**",
    "Q. Relay whose time does not change with current magnitude? → **definite-time relay**",
    "Q. If the curve gives 3 s and TMS is 0.2, operating time? → **0.6 s**",
    "Q. Radial feeder: relay with the longest time setting? → **the one nearest the source**",
    "Q. Z_line 20 Ω, CT 600/1, PT 220 kV/110 V. Relay impedance? → **6 Ω**",
    "Q. Relay needed on ring mains and parallel feeders? → **directional overcurrent**",
    "Q. Merz-Price protection is a type of? → **differential protection**",
    "Q. Why percentage differential? → **avoid false trips from CT mismatch and tap changing**",
    "Q. CTs on the star side of a Δ–Y transformer are connected in? → **delta**",
    "Q. Differential relays are prevented from tripping on inrush by? → **2nd-harmonic restraint**",
    "Q. Distance relay best for long lines? → **mho**",
    "Q. Distance relay best for short lines? → **reactance**",
    "Q. Zone 1 of a distance relay covers? → **80–90 % of the line, instantaneous**",
    "Q. Buchholz relay protects against? → **incipient internal faults in oil-filled transformers**",
    "Q. Generator protection against unbalanced loads? → **negative-sequence relay**",
    "Q. Relay that prevents generator motoring? → **reverse-power relay**"
   ]
  ],
  [
   "Rajasthan GK",
   "Fairs",
   [
    [
     "Fair",
     "Place",
     "Time / fact"
    ],
    [
     "**Pushkar**",
     "Ajmer",
     "**Kartik Purnima**; camel and cattle fair; Brahma temple"
    ],
    [
     "**Beneshwar (Baneshwar)**",
     "Dungarpur",
     "**Magh Purnima**; 'Kumbh of the tribals'; Som–Mahi–Jakham"
    ],
    [
     "**Ramdevra**",
     "Jaisalmer (Pokaran)",
     "Bhadrapad Shukla 2–11"
    ],
    [
     "**Gogamedi**",
     "Hanumangarh",
     "Bhadrapad Krishna 9 (Goga Navami)"
    ],
    [
     "**Tejaji**",
     "Parbatsar",
     "Bhadrapad Shukla 10 (Teja Dashami)"
    ],
    [
     "**Kaila Devi** (Lakkhi mela)",
     "Karauli",
     "Chaitra"
    ],
    [
     "**Mahavirji**",
     "Karauli",
     "from Chaitra Shukla 13 (Mahavir Jayanti); rath yatra Vaishakh Krishna 1"
    ],
    [
     "**Kolayat**",
     "Bikaner",
     "Kartik Purnima; Kapil Muni"
    ],
    [
     "**Sitabari**",
     "Kelwara (Baran)",
     "Jyeshtha; 'Kumbh of the Sahariyas'"
    ],
    [
     "Mallinath",
     "Tilwara (Balotra)",
     "Chaitra; cattle"
    ],
    [
     "Chandrabhaga",
     "Jhalrapatan",
     "Kartik Purnima; cattle"
    ],
    [
     "Sheetla Mata",
     "Chaksu (Jaipur)",
     "Chaitra Krishna 8 (Basoda)"
    ],
    [
     "Trinetra Ganesh",
     "Ranthambore",
     "Bhadrapad Shukla 4"
    ],
    [
     "Dhinga Gavar (Bentmar)",
     "Jodhpur",
     "women's fair after Gangaur"
    ],
    [
     "Mukam",
     "Bikaner",
     "Bishnoi fair"
    ],
    [
     "Urs",
     "Ajmer",
     "1–6 Rajab"
    ],
    [
     "Machkund",
     "Dholpur",
     "Rishi Panchami; **'Teerthon ka Bhanja'**"
    ],
    [
     "Bhartrihari",
     "Alwar",
     "Bhadrapad Shukla 8; Nath sect"
    ],
    [
     "Khatu Shyamji",
     "Sikar",
     "**Phalgun** (Shukla 11–12)"
    ],
    [
     "Karni Mata",
     "Deshnok (Bikaner)",
     "**Chaitra and Ashwin Navratri**"
    ],
    [
     "Ramdeo cattle fair",
     "Manasar, **Nagaur**",
     "**Magh**; Nagauri bullocks"
    ],
    [
     "Dussehra fair",
     "**Kota**",
     "on the Chambal; giant Ravana effigies"
    ],
    [
     "Gotmeshwar",
     "**Pratapgarh**",
     "'Haridwar of the tribals'"
    ],
    [
     "Ghotia Amba",
     "**Banswara**",
     "Bhil fair"
    ],
    [
     "Rani Bhatiyani",
     "**Jasol** (Balotra)",
     "folk goddess"
    ],
    [
     "Galiakot",
     "Dungarpur",
     "**Dawoodi Bohra** shrine"
    ]
   ]
  ],
  [
   "Rajasthan GK",
   "Festivals",
   [
    "★ **Gangaur**: Chaitra Shukla 3; Shiva–Parvati (Isar–Gangaur); famous in Jaipur and Udaipur.",
    "★ **Teej**: Shravan Shukla 3 (Jaipur); **Kajli (Badi) Teej**: Bhadrapad Krishna 3 (Bundi). Saying: 'Teej tyohara bavdi le doobi Gangaur' — festivals begin with Teej and end with Gangaur.",
    "Akha Beej–Akha Teej (Vaishakh Shukla 2–3): Bikaner foundation day, kite flying. Basoda (Sheetla Ashtami): stale food. Holi: Braj region's Lathmar Holi (Bharatpur), Dolchi Holi (Bikaner).",
    "★ Tourism festivals: **Mount Abu Winter Festival — last week of December (29–31)**; **Summer Festival — Buddha Purnima**; **RIFF (Rajasthan International Folk Festival) — Mehrangarh, Jodhpur, around Sharad Purnima**; **Matsya Festival — Alwar (November)**; **Brij Festival — Bharatpur** (before Holi, Raslila).",
    "★ **Marwar Festival** (Jodhpur): **Sharad (Ashwin) Purnima**. **Mewar Festival** (Udaipur): with Gangaur — boat procession on **Lake Pichola**.",
    "Tourism festivals (Desert — Jaisalmer, Camel — Bikaner, Marwar — Jodhpur, Summer/Winter — Mount Abu, Kite — Jaipur): Day 13."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Pushkar fair is held in? → **Kartik (Purnima)**",
    "Q. 'Kumbh of the tribals'? → **Beneshwar fair (Dungarpur)**",
    "Q. Beneshwar fair is on? → **Magh Purnima**",
    "Q. Lakkhi mela is held at? → **Kaila Devi (Karauli)**",
    "Q. 'Kumbh of the Sahariyas'? → **Sitabari (Baran)**",
    "Q. Kapil Muni fair is at? → **Kolayat (Bikaner)**",
    "Q. Gangaur is celebrated in? → **Chaitra**",
    "Q. Kajli Teej is famous at? → **Bundi**",
    "Q. Urs of Ajmer is held in which month? → **Rajab**",
    "Q. Teja Dashami fair is at? → **Parbatsar**",
    "Q. 'Teerthon ka Bhanja' is? → **Machkund (Dholpur)**",
    "Q. Marwar Festival is held on? → **Sharad Purnima**"
   ]
  ]
 ]
});
