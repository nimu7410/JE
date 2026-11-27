N(37, {
 "t": "Digital Electronics",
 "b": "Rajasthan: Governor, Chief Minister & Legislature",
 "mock": 37,
 "asked": [
  "2025 (Rajasthan JEn): **EX-OR gate**; digital: 3 (2011) + 4 (2013) questions",
  "SSC JE: base conversions, 2's complement, BCD/Gray/excess-3, Boolean laws and De Morgan, K-map minimisation, universal gates, half/full adder, MUX, flip-flops (race-around), counters (mod-N, ring, Johnson), ADC/DAC resolution, logic families",
  "Rajasthan GK: first CM, Vidhan Sabha seats, current Governor/CM"
 ],
 "likely": [
  "EX-OR properties and gate count from NAND/NOR",
  "Flip-flops needed for a mod-N counter; Johnson counter states",
  "Binary/hex/BCD conversion",
  "Current Governor and CM; first elected CM; seats 200 / 25 / 10"
 ],
 "s": [
  [
   "Digital Electronics",
   "Number systems and codes",
   [
    "★ (25)₁₀ = (11001)₂ = (31)₈ = (19)₁₆. (1011.101)₂ = 11.625. Hex digit = 4 bits; octal digit = 3 bits.",
    "★ **2's complement** = 1's complement + 1; n bits hold −2ⁿ⁻¹ to +(2ⁿ⁻¹ − 1) (8 bits: −128 to +127). −5 in 8 bits = 11111011.",
    "★ **BCD**: each decimal digit in 4 bits (25 = 0010 0101); codes 1010–1111 invalid. **Excess-3** = each digit's BCD + 0011 (25 ⇒ 0101 1000; self-complementing). BCD addition: add **0110** when a digit sum > 1001 or gives a carry. **Gray code**: only one bit changes between successive values (binary 1011 → Gray 1110); used in encoders and K-maps.",
    "ASCII 7-bit (A = 65); parity bit detects single-bit errors; Hamming code corrects them."
   ]
  ],
  [
   "Digital Electronics",
   "Boolean algebra and gates",
   [
    {
     "fig": "<svg viewBox=\"0 0 800 110\" width=\"800\"><path class=\"fs\" d=\"M40 32 L62 32 A18 18 0 0 1 62 68 L40 68 Z\"/><text x=\"60\" y=\"90\" text-anchor=\"middle\" class=\"b\">AND</text><path class=\"fs\" d=\"M150 32 Q180 32 194 50 Q180 68 150 68 Q162 50 150 32 Z\"/><text x=\"170\" y=\"90\" text-anchor=\"middle\" class=\"b\">OR</text><path class=\"fs\" d=\"M260 32 Q290 32 304 50 Q290 68 260 68 Q272 50 260 32 Z\"/><path class=\"s\" d=\"M254 32 Q266 50 254 68\"/><text x=\"280\" y=\"90\" text-anchor=\"middle\" class=\"b\">XOR</text><text x=\"400\" y=\"50\" class=\"ac\">XOR = AB′ + A′B (1 when inputs differ)</text><text x=\"400\" y=\"74\" class=\"m\">NAND and NOR are universal gates</text></svg>",
     "cap": "Basic gates."
    },
    [
     "A B",
     "AND",
     "OR",
     "NAND",
     "NOR",
     "XOR",
     "XNOR"
    ],
    [
     "0 0",
     "0",
     "0",
     "1",
     "1",
     "0",
     "1"
    ],
    [
     "0 1",
     "0",
     "1",
     "1",
     "0",
     "1",
     "0"
    ],
    [
     "1 0",
     "0",
     "1",
     "1",
     "0",
     "1",
     "0"
    ],
    [
     "1 1",
     "1",
     "1",
     "0",
     "0",
     "0",
     "1"
    ],
    "★ **De Morgan**: `(A + B)′ = A′B′`, `(AB)′ = A′ + B′`. Absorption `A + AB = A`; `A + A′B = A + B`; consensus theorem.",
    "★ **XOR** (asked 2025): `A ⊕ A = 0`, `A ⊕ 0 = A`, `A ⊕ 1 = A′`; output 1 for an **odd number of 1s** ⇒ parity generator/checker, comparator, controlled inverter, half-adder sum.",
    "★ Universal gates: **NAND, NOR**. XOR needs **4 NAND** or **5 NOR** gates; NOT = 1 NAND; AND = 2 NAND; OR = 3 NAND.",
    {
     "fig": "<svg viewBox=\"0 0 760 200\" width=\"760\"><rect class=\"fp\" x=\"80\" y=\"40\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"130\" y=\"40\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"180\" y=\"40\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"230\" y=\"40\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"80\" y=\"75\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"130\" y=\"75\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"180\" y=\"75\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"230\" y=\"75\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"80\" y=\"110\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"130\" y=\"110\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"180\" y=\"110\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"230\" y=\"110\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"80\" y=\"145\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"130\" y=\"145\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"180\" y=\"145\" width=\"50\" height=\"35\"/><rect class=\"fp\" x=\"230\" y=\"145\" width=\"50\" height=\"35\"/><text x=\"105\" y=\"32\" text-anchor=\"middle\" class=\"m\">00</text><text x=\"155\" y=\"32\" text-anchor=\"middle\" class=\"m\">01</text><text x=\"205\" y=\"32\" text-anchor=\"middle\" class=\"m\">11</text><text x=\"255\" y=\"32\" text-anchor=\"middle\" class=\"m\">10</text><text x=\"70\" y=\"62\" text-anchor=\"end\" class=\"m\">00</text><text x=\"70\" y=\"97\" text-anchor=\"end\" class=\"m\">01</text><text x=\"70\" y=\"132\" text-anchor=\"end\" class=\"m\">11</text><text x=\"70\" y=\"167\" text-anchor=\"end\" class=\"m\">10</text><text x=\"155\" y=\"97\" text-anchor=\"middle\" class=\"b\">1</text><text x=\"54\" y=\"24\" class=\"m\">AB\\CD</text><text x=\"155\" y=\"132\" text-anchor=\"middle\" class=\"b\">1</text><text x=\"54\" y=\"24\" class=\"m\">AB\\CD</text><text x=\"205\" y=\"97\" text-anchor=\"middle\" class=\"b\">1</text><text x=\"54\" y=\"24\" class=\"m\">AB\\CD</text><text x=\"205\" y=\"132\" text-anchor=\"middle\" class=\"b\">1</text><rect class=\"sa\" x=\"132\" y=\"77\" width=\"96\" height=\"66\" rx=\"10\"/><text x=\"320\" y=\"50\" class=\"b\">K-map rules</text><text x=\"320\" y=\"72\" class=\"m\">order 00, 01, 11, 10 (Gray code)</text><text x=\"320\" y=\"92\" class=\"m\">group 1, 2, 4, 8 adjacent 1s (wrap edges)</text><text x=\"320\" y=\"112\" class=\"m\">bigger groups ⇒ fewer literals</text><text x=\"320\" y=\"132\" class=\"m\">don't-cares (X) may be used</text><text x=\"320\" y=\"156\" class=\"ac\">blue quad (cells 5, 7, 13, 15) = BD</text></svg>",
     "cap": "Four-variable Karnaugh map."
    },
    "★ SOP (minterms) and POS (maxterms); n variables ⇒ 2ⁿ minterms. A K-map group of 2ᵏ cells removes k variables."
   ]
  ],
  [
   "Digital Electronics",
   "Combinational circuits",
   [
    "★ **Half adder**: S = A ⊕ B, C = AB. **Full adder**: S = A ⊕ B ⊕ Cᵢₙ, C = AB + Cᵢₙ(A ⊕ B); = 2 half adders + 1 OR gate.",
    "★ **Multiplexer**: 2ⁿ inputs, n select lines (8:1 needs 3); a MUX can realise any Boolean function (universal). **Demultiplexer**: 1 input → 2ⁿ outputs.",
    "★ **Decoder** n → 2ⁿ (3-to-8); **encoder** 2ⁿ → n; **priority encoder** gives the highest active input. Half subtractor: D = A ⊕ B, borrow = A′B.",
    "Magnitude comparator, code converters, BCD-to-7-segment decoder (7447)."
   ]
  ],
  [
   "Digital Electronics",
   "Flip-flops, counters, registers",
   [
    [
     "Flip-flop",
     "Inputs → next state",
     "Note"
    ],
    [
     "SR",
     "NOR latch: S = R = 1 forbidden (NAND latch: S̄ = R̄ = 0 forbidden)",
     "basic latch"
    ],
    [
     "**JK**",
     "J = K = 1 ⇒ toggle",
     "**race-around** in level-triggered JK when pulse width > delay; cured by **master–slave** or edge triggering"
    ],
    [
     "**D**",
     "Q⁺ = D",
     "delay/data latch; registers"
    ],
    [
     "**T**",
     "T = 1 ⇒ toggle",
     "counters (divide by 2)"
    ],
    "★ JK with J = K = T ⇒ T flip-flop (J = K = 1 ⇒ continuous toggle); JK with K = J′ ⇒ D flip-flop. Characteristic equations: JK `Q⁺ = JQ′ + K′Q`; T `Q⁺ = T ⊕ Q`. Ring counter needs one-hot preset.",
    "★ **Mod-N counter needs n flip-flops with 2ⁿ ≥ N** (mod-10 ⇒ 4). A toggling flip-flop divides its clock by 2 (ripple stages give f/2, f/4, …).",
    "★ **Ripple (asynchronous)** counters: delays add up (slow). **Synchronous**: all flip-flops clocked together (fast).",
    "★ **Ring counter**: n flip-flops ⇒ **n states**. **Johnson (twisted-ring)**: n flip-flops ⇒ **2n states**.",
    "Shift registers: SISO, SIPO, PISO, PIPO; a left shift multiplies by 2."
   ]
  ],
  [
   "Digital Electronics",
   "ADC, DAC, logic families",
   [
    "★ DAC resolution = V_FS/(2ⁿ − 1) (step size); 8-bit, 10 V ⇒ ≈ 39 mV. Types: **weighted-resistor** (needs many resistor values) and **R–2R ladder** (only two values — preferred).",
    "★ ADC: **flash** — fastest, needs 2ⁿ − 1 comparators; **successive approximation** — n clock cycles, common; **dual-slope** — slow, best noise rejection (DVMs); counter type — slow (up to 2ⁿ clocks); dual-slope is the slowest overall.",
    [
     "Family",
     "Supply",
     "Key point"
    ],
    [
     "TTL",
     "5 V",
     "fan-out 10, ≈ 10 ns, ≈ 10 mW per gate"
    ],
    [
     "**ECL**",
     "−5.2 V",
     "**fastest** (non-saturating), high power"
    ],
    [
     "**CMOS**",
     "3–18 V (4000B), 2–6 V (74HC)",
     "**lowest power**, best noise margin, high fan-out"
    ],
    "Figure of merit: **speed–power product** (lower is better). Totem-pole output in TTL; open-collector for wired-AND. ! A **floating TTL input acts as HIGH**. **Tri-state** output: 0, 1 or high-impedance (bus sharing).",
    "Memories: ROM (mask), PROM (once), **EPROM (UV-erased)**, EEPROM/Flash (electrically erased); **SRAM** (flip-flops, fast, cache) vs **DRAM** (capacitor, **needs refresh**, dense).",
    "★ **Microprocessor** = CPU on a chip (memory and I/O outside, e.g. 8085). **Microcontroller** = CPU + RAM + ROM + I/O + timers on one chip (8051) — for embedded control (meters, appliances). 8085: 8-bit data, **16-bit address bus ⇒ 64 KB**; **TRAP** = highest-priority, non-maskable interrupt (full detail: Day 50).",
    "★ **PLC** (programmable logic controller): industrial computer for sequence control; programmed mostly in **ladder logic** (rungs of contacts and coils); scan cycle = read inputs → execute → update outputs. Used in substation automation, pumps, conveyors."
   ]
  ],
  [
   "Digital Electronics",
   "Questions likely in the exam",
   [
    "Q. EX-OR output when both inputs are 1? → **0**",
    "Q. A ⊕ 1 = ? → **A′**",
    "Q. Gate used as a parity checker? → **EX-OR**",
    "Q. Minimum NAND gates for an EX-OR? → **4**",
    "Q. Minimum NOR gates for an EX-OR? → **5**",
    "Q. Universal gates? → **NAND and NOR**",
    "Q. (25)₁₀ in binary? → **11001**",
    "Q. Range of 8-bit 2's complement? → **−128 to +127**",
    "Q. Code where only one bit changes between steps? → **Gray code**",
    "Q. Sum of a half adder? → **A ⊕ B**",
    "Q. Select lines for an 8:1 MUX? → **3**",
    "Q. Race-around occurs in? → **JK flip-flop (level triggered)**",
    "Q. Flip-flops needed for a mod-10 counter? → **4**",
    "Q. States of a 4-bit Johnson counter? → **8**",
    "Q. Fastest ADC? → **flash**",
    "Q. Fastest logic family? → **ECL**",
    "Q. Lowest-power logic family? → **CMOS**",
    "Q. Preferred DAC network? → **R–2R ladder**",
    "Q. (1101.101)₂ in decimal? → **13.625**",
    "Q. Gray code of binary 0111? → **0100**",
    "Q. Simplify F = Σm(0, 2, 8, 10). → **B′D′**",
    "Q. 4-bit ripple counter, t_pd 10 ns per flip-flop. f_max? → **25 MHz**",
    "Q. Address space of the 8085 (16 address lines)? → **64 KB**",
    "Q. Common PLC programming language? → **ladder logic**"
   ]
  ],
  [
   "Rajasthan GK",
   "Governor and Chief Minister",
   [
    "★ Now (October 2026): **Governor Haribhau Bagde** (since July 2024); **CM Bhajan Lal Sharma** (since 15 December 2023); Deputy CMs **Diya Kumari** and **Prem Chand Bairwa**; **Speaker Vasudev Devnani**; Leader of Opposition **Tika Ram Jully**.",
    "★ First CM: **Hiralal Shastri** (7 April 1949, nominated). First elected CM: **Tika Ram Paliwal** (1952). Longest-serving: **Mohanlal Sukhadia** (≈ 17 years). First woman CM: **Vasundhara Raje** (2003).",
    "★ Rajpramukh (1949–56): **Sawai Man Singh II**. First Governor (1 November 1956): **Gurumukh Nihal Singh**. First woman Governor: **Pratibha Patil** (2004).",
    "President's rule in Rajasthan: 1967 (first), 1977, 1980, 1992."
   ]
  ],
  [
   "Rajasthan GK",
   "Legislature",
   [
    "★ **Unicameral** — Vidhan Sabha of **200** members (since 1977; 160 in 1952). Reserved: **SC 34, ST 25**. Assembly resolution for a Legislative Council passed **18 April 2012**; the **Rajasthan Legislative Council Bill, 2013** is pending in Parliament.",
    "★ Lok Sabha seats **25** (SC **4**: Sri Ganganagar, Bikaner, Bharatpur, Karauli–Dholpur; ST **3**: **Udaipur, Banswara, Dausa**); Rajya Sabha **10**.",
    "Constitution: Art. 153–157 Governor (appointed by the President, minimum age **35**, 5-year term at the President's pleasure); 159 oath by the High Court Chief Justice; **164** CM appointed by the Governor; ministers ≤ **15 %** of the House, minimum 12 (91st Amendment) ⇒ max **30** in Rajasthan (including the CM); 165 Advocate General. Pro-tem Speaker 2023: Kalicharan Saraf.",
    "First Vidhan Sabha: 1952; first Speaker **Narottam Lal Joshi**. Vidhan Sabha building: Jaipur (Jyoti Nagar).",
    "Governor appoints the CM, dissolves the House on the CM's advice, can reserve bills for the President (Art. 200–201), issues ordinances (Art. 213)."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. Present Governor of Rajasthan? → **Haribhau Bagde**",
    "Q. Present Chief Minister? → **Bhajan Lal Sharma**",
    "Q. Speaker of the Vidhan Sabha? → **Vasudev Devnani**",
    "Q. First CM of Rajasthan? → **Hiralal Shastri**",
    "Q. First elected CM (1952)? → **Tika Ram Paliwal**",
    "Q. First Governor of Rajasthan? → **Gurumukh Nihal Singh**",
    "Q. First woman CM? → **Vasundhara Raje**",
    "Q. Seats in the Vidhan Sabha? → **200**",
    "Q. Lok Sabha seats from Rajasthan? → **25**",
    "Q. First Speaker? → **Narottam Lal Joshi**",
    "Q. Longest-serving CM? → **Mohanlal Sukhadia**",
    "Q. ST-reserved Lok Sabha seats in Rajasthan? → **3 (Udaipur, Banswara, Dausa)**",
    "Q. Maximum size of Rajasthan's council of ministers? → **30 (15 % of 200)**"
   ]
  ]
 ]
});
