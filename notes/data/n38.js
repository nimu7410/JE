N(38, {
 "t": "Power Electronics I: Devices, Triggering, Commutation & Protection",
 "b": "Rajasthan: Judiciary, RPSC & State Bodies",
 "mock": 38,
 "asked": [
  "2025 (Rajasthan JEn): **TRIAC**; 2018 recall: **SCR triggering**; power electronics ≈ 4 (2011) and ≈ 12 (2013) questions",
  "SSC JE: SCR structure and turn-on methods, latching vs holding current, dv/dt and di/dt protection (snubber), TRIAC modes, DIAC, GTO, IGBT vs MOSFET, UJT triggering, commutation classes",
  "Rajasthan GK: High Court (Jodhpur, 1949), RPSC (Ajmer), Lokayukta, SEC, SHRC"
 ],
 "likely": [
  "Which device for which job (TRIAC in fan regulators, IGBT in inverters, MOSFET at high frequency)",
  "Latching vs holding current",
  "Snubber purpose",
  "Establishment dates/places of High Court and RPSC; first chairpersons"
 ],
 "s": [
  [
   "Power Electronics",
   "Thyristor (SCR)",
   [
    {
     "fig": "<svg viewBox=\"0 0 880 220\" width=\"880\"><path class=\"s\" d=\"M200 120 L520 120 M370 20 L370 210\"/><path class=\"sa\" d=\"M370 120 L478 114 L392 74 L398 20\"/><path class=\"s d\" d=\"M478 120 L478 114\"/><text x=\"478\" y=\"136\" text-anchor=\"middle\" class=\"m\">V_BO</text><path class=\"s\" d=\"M392 74 L330 74\"/><text x=\"326\" y=\"78\" text-anchor=\"end\" class=\"ac\">holding current I_H</text><text x=\"404\" y=\"30\" class=\"ac\">ON state (≈ 1–2 V drop)</text><path class=\"sa\" d=\"M370 120 L260 124 L252 200\"/><text x=\"246\" y=\"196\" text-anchor=\"end\" class=\"rd\">reverse breakdown</text><text x=\"276\" y=\"112\" class=\"m\">reverse blocking</text><text x=\"400\" y=\"150\" class=\"m\">forward blocking</text><text x=\"600\" y=\"40\" class=\"b\">SCR (thyristor)</text><text x=\"600\" y=\"62\" class=\"m\">4 layers PNPN, 3 junctions</text><text x=\"600\" y=\"82\" class=\"m\">anode, cathode, gate</text><text x=\"600\" y=\"106\" class=\"m\">ON: gate pulse (best), V &gt; V_BO,</text><text x=\"600\" y=\"122\" class=\"m\">dv/dt, temperature, light</text><text x=\"600\" y=\"146\" class=\"m\">OFF: current below I_H for t ≥ t_q</text><text x=\"600\" y=\"170\" class=\"ac\">latching current I_L &gt; I_H</text><text x=\"600\" y=\"190\" class=\"ac\">more gate current ⇒ lower V_BO</text></svg>",
     "cap": "SCR V–I characteristic."
    },
    "★ **Latching current I_L**: minimum anode current needed to stay ON just after the gate pulse is removed. **Holding current I_H**: minimum current to stay ON afterwards. **I_L > I_H** (≈ 2–3 ×).",
    "★ Turn-on methods: **gate triggering (most used)**, forward voltage > V_BO, **dv/dt** (unwanted), temperature, light (LASCR).",
    "★ Turn-off: anode current must fall below I_H and the device must recover (usually under reverse bias) for longer than its **turn-off time t_q** before forward voltage returns; circuit turn-off time t_c must exceed t_q.",
    "★ SCR is a **current-controlled, unidirectional** PNPN device; once ON, the gate loses control. **Two-transistor model** (PNP + NPN): turns on when **α₁ + α₂ → 1**.",
    "★ dv/dt turn-on: charging current `i = C_j dv/dt` — C_j = 25 pF, 5 mA trigger ⇒ max dv/dt = **200 V/μs**. Protect with an **RC snubber** (dv/dt) and **series inductor** (di/dt); MOV for over-voltage.",
    {
     "fig": "<svg viewBox=\"0 0 760 150\" width=\"760\"><rect class=\"fs\" x=\"80\" y=\"50\" width=\"80\" height=\"40\" rx=\"6\"/><text x=\"120\" y=\"75\" text-anchor=\"middle\" class=\"b\">SCR</text><path class=\"s\" d=\"M30 70 L80 70 M160 70 L230 70 M50 70 L50 120 L80 120 M120 120 L140 120 M180 120 L210 120 L210 70\"/><rect class=\"fp\" x=\"80\" y=\"112\" width=\"40\" height=\"16\" rx=\"2\"/><text x=\"100\" y=\"146\" text-anchor=\"middle\" class=\"m\">R</text><path class=\"s\" d=\"M140 108 L140 132 M150 108 L150 132\"/><path class=\"s\" d=\"M150 120 L180 120\"/><text x=\"146\" y=\"146\" text-anchor=\"middle\" class=\"m\">C</text><rect class=\"fr\" x=\"0\" y=\"62\" width=\"30\" height=\"16\" rx=\"2\"/><text x=\"15\" y=\"96\" text-anchor=\"middle\" class=\"rd\">L</text><text x=\"270\" y=\"50\" class=\"b\">Protection</text><text x=\"270\" y=\"72\" class=\"m\">RC snubber across SCR ⇒ limits dv/dt</text><text x=\"270\" y=\"92\" class=\"m\">series inductor ⇒ limits di/dt</text><text x=\"270\" y=\"112\" class=\"m\">fuse / fast fuse ⇒ over-current (I²t)</text><text x=\"270\" y=\"132\" class=\"m\">MOV ⇒ over-voltage; heat sink ⇒ temperature</text></svg>",
     "cap": "Protection of a thyristor."
    },
    "**Series** strings: shunt resistors (static) and RC networks (dynamic) equalise voltage. **Parallel** strings: matched devices, symmetrical layout, series resistors/reactors for current sharing. Forward blocking: J₁, J₃ forward, **J₂ reverse** biased. Simple R triggering fires only up to 90°. UJT `η = R_B1/(R_B1 + R_B2)`. **String efficiency = string rating ÷ (n × unit rating)**: three 1000 V SCRs for 2400 V ⇒ **80 %**; derating factor = 1 − string efficiency."
   ]
  ],
  [
   "Power Electronics",
   "Other devices",
   [
    [
     "Device",
     "Control",
     "Key fact",
     "Typical use"
    ],
    [
     "**TRIAC**",
     "gate, **bidirectional**",
     "= two SCRs in anti-parallel with one gate; 4 trigger modes (I+ most, III+ least sensitive)",
     "**fan regulators, light dimmers**, AC switches"
    ],
    [
     "**DIAC**",
     "no gate, bidirectional",
     "breaks over at ≈ 30 V either polarity",
     "**triggers TRIACs**"
    ],
    [
     "**GTO**",
     "gate turns it ON and **OFF** (negative pulse)",
     "turn-off gain = I_A/I_G ≈ 4–5 (1000 A, gain 5 ⇒ 200 A gate pulse)",
     "high-power inverters, traction"
    ],
    [
     "Power BJT",
     "base current",
     "second breakdown problem",
     "older drives"
    ],
    [
     "**Power MOSFET**",
     "**gate voltage**",
     "**fastest switching**, positive temp. coefficient (easy paralleling)",
     "SMPS, high-frequency, low voltage"
    ],
    [
     "**IGBT**",
     "gate voltage",
     "MOSFET input + BJT output; low on-state loss",
     "**inverters, VFDs, EVs, UPS** (medium frequency, high power)"
    ],
    [
     "UJT",
     "emitter",
     "negative-resistance; `V_P = ηV_BB + V_D`",
     "**relaxation oscillator for SCR firing**"
    ],
    "★ Switching speed: MOSFET > IGBT > BJT > GTO > SCR. Power handling: SCR highest."
   ]
  ],
  [
   "Power Electronics",
   "Triggering and commutation",
   [
    "★ Gate triggering circuits: R, RC (firing angle up to ≈ 180°), **UJT relaxation oscillator** (`f ≈ 1/(RC ln(1/(1 − η)))`), digital/IC firing. Isolation by **pulse transformer** or **opto-coupler**.",
    "★ **Natural (line) commutation**: in AC circuits current falls to zero by itself (phase-controlled rectifiers, AC regulators, cycloconverters).",
    "★ **Forced commutation** (DC circuits — choppers, inverters): Class A (load/self), B (resonant pulse), C (complementary), D (auxiliary/impulse), E (external pulse); **Class F = natural/line commutation** (AC circuits).",
    "UJT firing: η = 0.5, R = 20 kΩ, C = 0.1 μF ⇒ `T = RC ln(1/(1 − η))` = **1.39 ms**. Fast semiconductor fuses chosen by I²t rating."
   ]
  ],
  [
   "Power Electronics",
   "Questions likely in the exam",
   [
    "Q. Number of layers and junctions in an SCR? → **4 layers, 3 junctions**",
    "Q. Most reliable SCR turn-on method? → **gate triggering**",
    "Q. Latching current vs holding current? → **latching is larger**",
    "Q. SCR turns off when anode current falls below? → **holding current**",
    "Q. RC snubber protects an SCR against? → **high dv/dt**",
    "Q. Series inductor protects against? → **high di/dt**",
    "Q. Device used in fan regulators and dimmers? → **TRIAC**",
    "Q. TRIAC is equivalent to? → **two SCRs in anti-parallel**",
    "Q. Device that triggers a TRIAC? → **DIAC**",
    "Q. Device turned off by a negative gate pulse? → **GTO**",
    "Q. Fastest switching power device? → **MOSFET**",
    "Q. IGBT combines? → **MOSFET input and BJT output**",
    "Q. UJT is used for? → **relaxation oscillator to fire SCRs**",
    "Q. Commutation in AC phase-controlled rectifiers? → **natural (line) commutation**",
    "Q. Resonant-pulse commutation is class? → **B**",
    "Q. Higher gate current makes the breakover voltage? → **lower**",
    "Q. I_L = 40 mA, I_H = 20 mA; gate removed when anode current is 30 mA. SCR? → **turns off (below I_L)**",
    "Q. C_j = 25 pF, trigger current 5 mA. Maximum dv/dt? → **200 V/μs**",
    "Q. Three 1000 V SCRs in series for 2400 V. String efficiency? → **80 %**",
    "Q. GTO turning off 1000 A, turn-off gain 5. Gate current? → **200 A**",
    "Q. Line commutation is class? → **F**"
   ]
  ],
  [
   "Rajasthan GK",
   "High Court and RPSC",
   [
    "★ **Rajasthan High Court**: inaugurated **29 August 1949** (by Rajpramukh Sawai Man Singh II); principal seat **Jodhpur**; **Jaipur bench** (re-established 1977). First Chief Justice: **Kamala Kant Verma**.",
    "★ **RPSC** (Rajasthan Public Service Commission): set up **22 December 1949** at Jaipur; shifted to **Ajmer** (1958). First chairman **S.K. Ghosh**. Members appointed by the Governor, removed only by the President (Art. 316–317).",
    "Discoms (JVVNL, AVVNL, JdVVNL) and generation/transmission companies were incorporated on 19 June 2000 and took over on **19 July 2000** when RSEB was unbundled (Rajasthan Power Sector Reforms Act 1999). District **Collector** is also District Magistrate and **District Election Officer**.",
    "Rights laws: **Right to Hearing Act 2012** (Jan Sunwai), Right to Guaranteed Delivery of Public Services Act 2011, **Right to Health Act** (2022 Bill, enacted 2023; first state).",
    "Rajasthan Staff Selection Board (RSSB, earlier RSMSSB): Jaipur. Board of Revenue: Ajmer (1949). Advocate General: Art. 165."
   ]
  ],
  [
   "Rajasthan GK",
   "Other state bodies",
   [
    [
     "Body",
     "Set up",
     "Note"
    ],
    [
     "**Lokayukta**",
     "1973 (Rajasthan Lokayukta Act)",
     "first Lokayukta I.D. Dua"
    ],
    [
     "**State Election Commission**",
     "1994 (Art. 243K)",
     "conducts panchayat and municipal elections"
    ],
    [
     "**State Human Rights Commission**",
     "1999",
     "first chair Kanta Bhatnagar"
    ],
    [
     "**State Information Commission**",
     "2006 (RTI Act 2005)",
     "—"
    ],
    [
     "**State Women's Commission**",
     "1999",
     "—"
    ],
    [
     "**RERC**",
     "2000",
     "power tariff regulator"
    ],
    [
     "State Finance Commission",
     "every 5 years (Art. 243I, 243Y)",
     "**recommends** sharing of state revenue with local bodies"
    ],
    "★ Remember: High Court — Jodhpur (1949); RPSC — Ajmer; Board of Revenue — Ajmer; Lokayukta — 1973; SHRC — 1999."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Principal seat of the Rajasthan High Court? → **Jodhpur**",
    "Q. Rajasthan High Court was inaugurated on? → **29 August 1949**",
    "Q. RPSC headquarters? → **Ajmer**",
    "Q. Who removes an RPSC member? → **the President**",
    "Q. Rajasthan Lokayukta Act year? → **1973**",
    "Q. First chair of the Rajasthan SHRC? → **Kanta Bhatnagar**",
    "Q. Article for the State Election Commission? → **243K**",
    "Q. Board of Revenue is at? → **Ajmer**",
    "Q. RSEB was unbundled into discoms on? → **19 July 2000**",
    "Q. First state to pass a Right to Health Act? → **Rajasthan (2023)**"
   ]
  ]
 ]
});
