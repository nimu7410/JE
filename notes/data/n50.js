N(50, {
 "t": "8085 Microprocessor, Microcontroller & Digital II",
 "b": "GK: Physics & Chemistry",
 "mock": 50,
 "asked": [
  "SSC JE / AVVNL syllabus (microprocessors): 8085 bus widths, registers and flags, interrupts and vectors, T-states, addressing modes, instruction length; memory chips and address lines; PLA/PAL; TTL noise margin and fan-out",
  "General science (part of 12 GK Q): units (1 HP = 746 W), laws (Pascal, Archimedes), light and sound, common chemical names, acids in daily life, gases (CO₂ lime water, H₂S), most electronegative element"
 ],
 "likely": [
  "Address space of 8085; highest-priority interrupt and its vector",
  "T-states of a short program; flags affected by an instruction",
  "Address lines and chips needed for a memory size",
  "Chemical formula/common name match; scientific reason questions (blue sky, mirage)"
 ],
 "s": [
  [
   "Microprocessor",
   "8085 architecture",
   [
    "★ **8-bit** microprocessor (Intel, 1976, NMOS, 40 pins, single **+5 V**), clock 3 MHz (6 MHz crystal ÷ 2). **Data bus 8 bits**; **address bus 16 bits ⇒ 2¹⁶ = 64 KB** memory.",
    {
     "fig": "<svg viewBox=\"0 0 800 230\" width=\"800\"><rect class=\"fp\" x=\"40\" y=\"40\" width=\"120\" height=\"150\"/><text x=\"72\" y=\"70\" class=\"b\">8085</text><text x=\"60\" y=\"110\" class=\"m\">A8–A15</text><text x=\"60\" y=\"150\" class=\"m\">AD0–AD7</text><text x=\"60\" y=\"180\" class=\"m\">ALE</text><path class=\"s\" d=\"M160 105 L600 105\"/><text x=\"610\" y=\"110\" class=\"m\">A8–A15 (high address)</text><path class=\"s\" d=\"M160 145 L260 145\"/><rect class=\"fs\" x=\"260\" y=\"125\" width=\"110\" height=\"45\"/><text x=\"270\" y=\"152\" class=\"m\">latch 74LS373</text><path class=\"s\" d=\"M370 145 L600 145\"/><text x=\"610\" y=\"150\" class=\"m\">A0–A7 (low address)</text><path class=\"sa\" d=\"M220 145 L220 210 L600 210\"/><text x=\"610\" y=\"214\" class=\"ac\">D0–D7 (data)</text><path class=\"sr\" d=\"M160 180 L315 180 L315 170\"/><text x=\"240\" y=\"198\" class=\"rd\">ALE = 1 in T1</text><text x=\"40\" y=\"30\" class=\"m\">16 address lines ⇒ 2¹⁶ = 64 KB; lower byte multiplexed with data</text></svg>",
     "cap": "Demultiplexing the AD0–AD7 bus with ALE."
    },
    "★ Registers: **A (accumulator)**, B, C, D, E, H, L (pairs **BC, DE, HL**; HL is the memory pointer M); **SP and PC are 16-bit**. PC holds the address of the next instruction; SP points to the top of the stack.",
    {
     "fig": "<svg viewBox=\"0 0 800 170\" width=\"800\"><rect class=\"fs\" x=\"40\" y=\"50\" width=\"55\" height=\"40\"/><text x=\"60\" y=\"76\" class=\"b\">S</text><text x=\"58\" y=\"110\" class=\"m\">D7</text><rect class=\"fs\" x=\"95\" y=\"50\" width=\"55\" height=\"40\"/><text x=\"115\" y=\"76\" class=\"b\">Z</text><text x=\"113\" y=\"110\" class=\"m\">D6</text><rect class=\"fp\" x=\"150\" y=\"50\" width=\"55\" height=\"40\"/><text x=\"170\" y=\"76\" class=\"b\">×</text><text x=\"168\" y=\"110\" class=\"m\">D5</text><rect class=\"fs\" x=\"205\" y=\"50\" width=\"55\" height=\"40\"/><text x=\"225\" y=\"76\" class=\"b\">AC</text><text x=\"223\" y=\"110\" class=\"m\">D4</text><rect class=\"fp\" x=\"260\" y=\"50\" width=\"55\" height=\"40\"/><text x=\"280\" y=\"76\" class=\"b\">×</text><text x=\"278\" y=\"110\" class=\"m\">D3</text><rect class=\"fs\" x=\"315\" y=\"50\" width=\"55\" height=\"40\"/><text x=\"335\" y=\"76\" class=\"b\">P</text><text x=\"333\" y=\"110\" class=\"m\">D2</text><rect class=\"fp\" x=\"370\" y=\"50\" width=\"55\" height=\"40\"/><text x=\"390\" y=\"76\" class=\"b\">×</text><text x=\"388\" y=\"110\" class=\"m\">D1</text><rect class=\"fs\" x=\"425\" y=\"50\" width=\"55\" height=\"40\"/><text x=\"445\" y=\"76\" class=\"b\">CY</text><text x=\"443\" y=\"110\" class=\"m\">D0</text><text x=\"40\" y=\"36\" class=\"b\">8085 flag register (5 flags)</text><text x=\"40\" y=\"140\" class=\"m\">S sign (D7 of result) · Z zero · AC auxiliary carry (D3→D4, used by DAA)</text><text x=\"40\" y=\"160\" class=\"m\">P parity (even number of 1s ⇒ P = 1) · CY carry/borrow</text><text x=\"500\" y=\"60\" class=\"ac\">INX/DCX: no flags</text><text x=\"500\" y=\"84\" class=\"ac\">DAD: only CY</text><text x=\"500\" y=\"108\" class=\"rd\">XRA A ⇒ A = 0, CY = 0, Z = 1</text></svg>",
     "cap": "8085 flag register."
    },
    [
     "Interrupt",
     "Type",
     "Vector",
     "Priority"
    ],
    [
     "**TRAP (RST 4.5)**",
     "**non-maskable**, edge + level",
     "**0024H**",
     "**1 (highest)**"
    ],
    [
     "RST 7.5",
     "maskable, rising edge",
     "003CH",
     "2"
    ],
    [
     "RST 6.5",
     "maskable, level",
     "0034H",
     "3"
    ],
    [
     "RST 5.5",
     "maskable, level",
     "002CH",
     "4"
    ],
    [
     "**INTR**",
     "maskable, non-vectored (device supplies RST)",
     "—",
     "**5 (lowest)**"
    ],
    "★ Software interrupt **RST n ⇒ vector n × 8** (RST 5 ⇒ 0028H, RST 7 ⇒ 0038H). **SIM/RIM** set/read masks; EI/DI enable/disable. Reset ⇒ PC = 0000H.",
    "★ Machine cycles: **opcode fetch = 4 T** (6 for some), memory read/write = 3 T, I/O read/write = 3 T. T-states: MOV r,r **4**; MVI **7**; LXI **10**; LDA/STA **13**; PUSH **12**; POP **10**; CALL **18**; RET **10**. Time = T-states × clock period (3 MHz ⇒ 0.333 μs)."
   ]
  ],
  [
   "Microprocessor",
   "Instructions and addressing",
   [
    [
     "Addressing mode",
     "Example"
    ],
    [
     "Immediate",
     "MVI A, 05H; LXI H, 2050H"
    ],
    [
     "Register",
     "MOV A, B; ADD C"
    ],
    [
     "Direct",
     "LDA 2050H; STA 3000H; IN 01H"
    ],
    [
     "Register indirect",
     "MOV A, M; LDAX B"
    ],
    [
     "Implied",
     "CMA; RAL; STC"
    ],
    "★ Instruction length: **1-byte** (MOV, ADD r, INR), **2-byte** (MVI, ADI, IN, OUT), **3-byte** (LDA, STA, LXI, JMP, CALL). 8085 has **74 instructions / 246 opcodes**.",
    "★ Groups: data transfer (MOV, MVI, LDA, STA, LHLD, SHLD, XCHG — no flags affected), arithmetic (ADD, SUB, INR, DCR, **DAA**), logical (ANA sets AC, XRA/ORA clear CY, **CMP**: Z = 1 if equal, CY = 1 if A < operand), branch (JMP, JZ, JNC, CALL, RET, RST), stack/IO/machine control (PUSH, POP, IN, OUT, HLT, NOP).",
    "★ Stack is **LIFO** in RAM; **PUSH decrements SP by 2** (high byte stored first at SP − 1); POP increments SP by 2. CALL pushes the return address.",
    "★ **I/O-mapped I/O**: 8-bit port address ⇒ **256 input + 256 output ports** (IN/OUT). Memory-mapped I/O: devices share the 64 KB space, all memory instructions usable.",
    "8085 pins: IO/M̄, S1, S0 (status), RD̄, WR̄, **HOLD/HLDA (DMA)**, **READY** (slow devices), SID/SOD (serial, via RIM/SIM); 6 general-purpose registers B–L (W, Z temporary). Peripheral chips: **8255** PPI (3 × 8-bit ports, modes 0/1/2), **8253/8254** timer, **8259** interrupt controller, **8251** USART (serial), **8257** DMA, **8279** keyboard/display."
   ]
  ],
  [
   "Microprocessor",
   "Microcontroller and architecture",
   [
    "★ **8051 microcontroller**: 8-bit CPU, **4 KB ROM, 128 bytes RAM, 4 I/O ports (32 lines), 2 timers, 1 serial port, 5 interrupt sources** — everything on one chip ⇒ embedded control (meters, relays, appliances).",
    "★ **Von Neumann**: common memory/bus for program and data (8085). **Harvard**: separate program and data memory (8051, DSPs) ⇒ faster. **RISC** (few simple instructions, one cycle, ARM) vs **CISC** (many complex instructions, x86).",
    "**8086** contrast: 16-bit, **20 address lines ⇒ 1 MB**, 6-byte instruction queue (pipelining). Assembler converts assembly to machine code; compiler converts high-level language. Numerical relays, smart meters and PLCs are microcontroller/processor based."
   ]
  ],
  [
   "Digital Electronics",
   "Memory, PLDs, logic-family numbers",
   [
    "★ Memory of **2ⁿ words needs n address lines**: 4K × 8 ⇒ **12 address**, 8 data lines; 64K ⇒ 16. Chips needed = (total words/chip words) × (word width/chip width): 8K × 8 from 2K × 4 ⇒ 4 × 2 = **8 chips**.",
    [
     "PLD",
     "AND array",
     "OR array"
    ],
    [
     "PROM",
     "fixed (decoder)",
     "**programmable**"
    ],
    [
     "**PAL**",
     "**programmable**",
     "fixed"
    ],
    [
     "**PLA**",
     "**programmable**",
     "**programmable**"
    ],
    "★ CPLD/**FPGA**: large re-programmable logic (look-up tables) — used in protection relays and drives.",
    "★ TTL levels: V_OH 2.4, V_IH 2.0, V_IL 0.8, V_OL 0.4 V ⇒ **noise margins 0.4 V** each. **Fan-out = I_OL/I_IL = 16 mA/1.6 mA = 10**. CMOS: noise margin ≈ 30–45 % of V_DD, fan-out ≈ 50+.",
    "★ Flip-flop timing: **set-up time** (data stable before clock edge), **hold time** (after edge), propagation delay. Max clock of a synchronous counter = 1/(t_pd(FF) + t_pd(gates) + t_setup).",
    "★ Cascaded counters multiply: mod-6 × mod-10 = **mod-60** (seconds/minutes in clocks). **Mealy** output depends on state + input; **Moore** on state only.",
    "Static hazard: momentary glitch from unequal path delays — removed by adding redundant (consensus) terms in the K-map."
   ]
  ],
  [
   "Microprocessor",
   "Questions likely in the exam",
   [
    "Q. Address bus width and memory of 8085? → **16 bits, 64 KB**",
    "Q. 8085 data bus width? → **8 bits**",
    "Q. Highest-priority interrupt of 8085? → **TRAP**",
    "Q. Non-maskable interrupt of 8085? → **TRAP**",
    "Q. Vector address of TRAP? → **0024H**",
    "Q. Vector address of RST 7? → **0038H**",
    "Q. Non-vectored interrupt? → **INTR**",
    "Q. Signal used to demultiplex AD0–AD7? → **ALE**",
    "Q. Number of flags in 8085? → **5**",
    "Q. Flags affected by INX H? → **none**",
    "Q. XRA A makes? → **A = 0, CY = 0, Z = 1**",
    "Q. T-states of MVI A, data? → **7**",
    "Q. Size of LDA 2050H? → **3 bytes**",
    "Q. Addressing mode of MOV A, M? → **register indirect**",
    "Q. On PUSH, SP is? → **decremented by 2**",
    "Q. I/O ports addressable in 8085 (I/O-mapped)? → **256 input + 256 output**",
    "Q. Programmable peripheral interface chip? → **8255**",
    "Q. On-chip ROM and RAM of 8051? → **4 KB and 128 bytes**",
    "Q. Architecture with separate program and data memory? → **Harvard**",
    "Q. Address lines for a 4K × 8 memory? → **12**",
    "Q. 2K × 4 chips needed for 8K × 8? → **8**",
    "Q. PLD with both AND and OR arrays programmable? → **PLA**",
    "Q. Fan-out of standard TTL? → **10**",
    "Q. MVI A, FFH then INR A. A, Z, CY? → **00H, Z = 1, CY unchanged**",
    "Q. A = 9AH, B = 89H, ADD B. A and CY? → **23H, CY = 1**",
    "Q. 2K memory starting at 8000H ends at? → **87FFH**",
    "Q. 6 MHz crystal ⇒ 8085 clock? → **3 MHz**",
    "Q. 12-pulse HVDC converter cancels which AC harmonics? → **5th and 7th**"
   ]
  ],
  [
   "GK",
   "Physics",
   [
    "★ **KE = ½mv²**, PE = mgh; units: **1 HP = 746 W**; 1 kWh = 3.6 MJ; 1 calorie = 4.186 J; 1 atm ≈ 1.013 × 10⁵ Pa; light-year and parsec = **distance**; −40 °C = −40 °F; K = °C + 273. SI base units: 7 (m, kg, s, A, K, mol, cd).",
    [
     "Law / principle",
     "Application"
    ],
    [
     "**Pascal's law** (pressure transmitted equally)",
     "hydraulic press, brakes, jack"
    ],
    [
     "**Archimedes' principle** (buoyancy)",
     "ships float, hydrometer, lactometer"
    ],
    [
     "**Bernoulli's principle**",
     "lift on aeroplane wings, atomiser"
    ],
    [
     "Newton's 1st law (inertia)",
     "passengers jerk when a bus starts/stops"
    ],
    [
     "Newton's 3rd law",
     "rocket propulsion, recoil of a gun"
    ],
    [
     "Hooke's law",
     "spring balance"
    ],
    [
     "Total internal reflection",
     "**mirage**, sparkling diamond, optical fibre"
    ],
    [
     "**Scattering** (Rayleigh)",
     "**blue sky**, red sunrise/sunset, danger signals red"
    ],
    [
     "Dispersion",
     "rainbow; **violet deviates most**, red least"
    ],
    "★ Sound: needs a medium (not in vacuum); speed in air ≈ 332 m/s at 0 °C (≈ 343 at 20 °C), faster in water and solids. **Pitch ↔ frequency**, loudness ↔ amplitude (dB), quality ↔ waveform. Ultrasound > 20 kHz (**SONAR**, bats, medical scans); infrasound < 20 Hz.",
    "★ Heat: **F = 9C/5 + 32**; absolute zero −273.15 °C; water has the **highest specific heat**; water is densest at **4 °C** (anomalous expansion). Modes: conduction, convection, radiation (thermos flask stops all three).",
    "★ Gravity: g ≈ 9.8 m/s², **maximum at the poles**, minimum at the equator; weight on the Moon = 1/6. Escape velocity of Earth **11.2 km/s**. Geostationary orbit ≈ 36,000 km, period 24 h.",
    "★ Eye defects: **myopia** — concave lens; **hypermetropia** — convex lens; presbyopia — bifocal. Nuclear **fission** (reactors, atom bomb) vs **fusion** (Sun, hydrogen bomb); heavy water (D₂O) moderator, cadmium/boron control rods.",
    "Energy converters: microphone (sound → electrical), loudspeaker (electrical → sound), dynamo (mechanical → electrical), motor (electrical → mechanical), solar cell (light → electrical), cell (chemical → electrical). Discoveries: electron — J.J. Thomson, proton — Rutherford, neutron — **Chadwick**, X-rays — Röntgen, radioactivity — Becquerel, relativity — Einstein."
   ]
  ],
  [
   "GK",
   "Chemistry",
   [
    [
     "Common name",
     "Formula"
    ],
    [
     "**Baking soda**",
     "**NaHCO₃** (on heating gives CO₂)"
    ],
    [
     "Washing soda",
     "Na₂CO₃·10H₂O"
    ],
    [
     "Bleaching powder",
     "CaOCl₂"
    ],
    [
     "**Plaster of Paris**",
     "CaSO₄·½H₂O (gypsum = CaSO₄·2H₂O)"
    ],
    [
     "Quicklime / slaked lime",
     "CaO / Ca(OH)₂"
    ],
    [
     "**Limestone, chalk, marble**",
     "**CaCO₃**"
    ],
    [
     "Laughing gas / dry ice / heavy water",
     "N₂O / solid CO₂ / D₂O"
    ],
    [
     "Marsh gas, CNG, biogas",
     "CH₄ (methane)"
    ],
    [
     "Blue vitriol / green vitriol",
     "CuSO₄·5H₂O / FeSO₄·7H₂O"
    ],
    [
     "Caustic soda / caustic potash",
     "NaOH / KOH"
    ],
    "★ Acids in nature: **ant sting — formic**, vinegar — acetic, lemon — citric, milk curd — lactic, tamarind/grapes — tartaric, tomato — oxalic, stomach — **HCl**. pH 7 neutral, < 7 acidic, > 7 basic.",
    "★ Gases: **CO₂ turns lime water milky**; **H₂S smells of rotten eggs**; Zn + dil. HCl ⇒ **H₂**; LPG = butane + propane (smell from **ethyl mercaptan**); Bhopal tragedy — **methyl isocyanate**; ozone layer damaged by **CFCs**; acid rain from SO₂/NOₓ; greenhouse gases CO₂, CH₄, N₂O.",
    "★ Air: **N₂ 78 %**, O₂ 21 %, Ar 0.93 %, CO₂ ≈ 0.04 %. Earth's crust: **O > Si > Al** (aluminium = most abundant metal). Most electronegative: **fluorine**. Modern periodic law (atomic number) — **Moseley**; noble gases in group 18.",
    "★ Metals: mercury — liquid metal; **tungsten** — highest melting point (filaments); **silver** — best conductor; gold — most malleable/ductile, **noble (corrosion-resistant)**; Na and K kept in **kerosene**; white phosphorus in water. Hard water: temporary (bicarbonates) — removed by boiling; permanent (Ca/Mg sulphates, chlorides) — washing soda or ion exchange. Rusting = hydrated iron oxide; **galvanising = zinc coating**.",
    [
     "Alloy",
     "Composition"
    ],
    [
     "**Brass**",
     "Cu + Zn"
    ],
    [
     "**Bronze**",
     "Cu + Sn"
    ],
    [
     "Stainless steel",
     "Fe + Cr + Ni (+ C)"
    ],
    [
     "**Solder**",
     "Pb + Sn"
    ],
    [
     "German silver",
     "Cu + Zn + Ni"
    ],
    [
     "**Nichrome**",
     "Ni + Cr (heating elements)"
    ],
    [
     "Duralumin",
     "Al + Cu + Mg + Mn (aircraft)"
    ],
    "Carbon: **diamond** (hardest, non-conductor), **graphite** (conductor — electrodes, lubricant), fullerene. Polymers: PVC, polythene, **nylon** (first synthetic fibre), **Bakelite** (thermosetting — switches), Teflon (non-stick)."
   ]
  ],
  [
   "GK",
   "Questions likely in the exam",
   [
    "Q. 1 horsepower ≈ ? → **746 W**",
    "Q. Hydraulic brakes work on? → **Pascal's law**",
    "Q. Sky looks blue due to? → **scattering of light**",
    "Q. Colour deviated most by a prism? → **violet**",
    "Q. Pitch of sound depends on? → **frequency**",
    "Q. SONAR uses? → **ultrasonic waves**",
    "Q. Substance with the highest specific heat? → **water**",
    "Q. Myopia is corrected by? → **concave lens**",
    "Q. Neutron was discovered by? → **James Chadwick**",
    "Q. Device that converts sound into electrical signals? → **microphone**",
    "Q. Gas given off when baking soda is heated? → **CO₂**",
    "Q. Gas that turns lime water milky? → **CO₂**",
    "Q. Gas with a rotten-egg smell? → **H₂S**",
    "Q. Acid in an ant sting? → **formic acid**",
    "Q. Formula of limestone? → **CaCO₃**",
    "Q. Most electronegative element? → **fluorine**",
    "Q. Most abundant metal in the Earth's crust? → **aluminium**",
    "Q. Metal with the highest melting point? → **tungsten**",
    "Q. Brass is an alloy of? → **copper and zinc**",
    "Q. Galvanising coats iron with? → **zinc**",
    "Q. Gas in the Bhopal tragedy? → **methyl isocyanate**"
   ]
  ]
 ]
});
