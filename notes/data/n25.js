N(25, {
 "t": "Overhead Lines: Sag, Insulators & Corona",
 "b": "Rajasthan: Integration of Rajasthan (1948–1956)",
 "mock": 25,
 "asked": [
  "Sag and corona (Rajasthan JEn recall)",
  "SSC JE: sag formula and factors, string efficiency, why the bottom disc has most voltage, guard ring, corona conditions and reduction, pin vs suspension insulators, puncture vs flashover",
  "Rajasthan GK: seven stages of integration, Rajpramukh, Matsya Union, 1 November 1956"
 ],
 "likely": [
  "Sag numerical (level span)",
  "String efficiency of a 3-disc string",
  "Factors increasing corona; bundled conductors",
  "Stage dates and capitals; who were Rajpramukh / Maharajpramukh / first PM"
 ],
 "s": [
  [
   "Transmission",
   "Sag",
   [
    {
     "fig": "<svg viewBox=\"0 0 760 200\" width=\"760\"><path class=\"s\" d=\"M60 40 L60 180 M380 40 L380 180\" stroke-width=\"4\"/><path class=\"sa\" d=\"M60 50 Q220 160 380 50\" stroke-width=\"2.5\"/><path class=\"sr d\" d=\"M60 50 L380 50 M220 50 L220 105\"/><text x=\"226\" y=\"84\" class=\"rd\">sag S</text><text x=\"220\" y=\"40\" text-anchor=\"middle\">span L</text><text x=\"220\" y=\"196\" text-anchor=\"middle\" class=\"m\">level supports</text><text x=\"430\" y=\"50\" class=\"ac b\">S = wL²/(8T)</text><text x=\"430\" y=\"74\" class=\"m\">w = weight per metre, T = tension</text><text x=\"430\" y=\"98\" class=\"m\">with ice and wind: w = √((w + w_ice)² + w_wind²)</text><text x=\"430\" y=\"122\" class=\"m\">sag ∝ L² · more sag in summer</text><text x=\"430\" y=\"146\" class=\"m\">unequal supports: x = L/2 − Th/(wL)</text><text x=\"430\" y=\"170\" class=\"m\">Stockbridge dampers stop vibration</text></svg>",
     "cap": "Sag of a conductor between level supports."
    },
    "★ **`S = wL²/(8T)`** (level supports; T = horizontal tension at the lowest point; small-sag parabola). Conductor length ≈ L + 8S²/(3L); tension is least at the lowest point. w = 10 N/m, L = 200 m, T = 20 kN ⇒ **2.5 m**.",
    "★ Sag rises with span² and weight; falls with tension. **Summer ⇒ more sag** (expansion); winter ⇒ less sag, more tension.",
    "★ Ice and wind: effective weight `√((w + w_ice)² + w_wind²)` (0.6 kgf/m + wind 0.8 kgf/m ⇒ **1 kgf/m**). Working tension = breaking strength ÷ factor of safety (often 2). With wind the sag lies in an inclined plane; vertical sag = S cos θ.",
    "Unequal supports: lowest point at `x₁ = L/2 − Th/(wL)` from the lower support; sag from lower support `= w x₁²/2T` (300 m span, 10 m difference, w 5 N/m, T 10 kN ⇒ x₁ ≈ 83 m, **≈ 1.74 m**).",
    "**Sag template**: used to spot tower positions on the profile. Stringing chart: sag and tension vs temperature. **Stockbridge dampers** suppress aeolian vibration; galloping happens with ice and wind.",
    "Earth (shield) wire on top of towers protects against lightning (shield angle ≈ 30°)."
   ]
  ],
  [
   "Transmission",
   "Insulators",
   [
    [
     "Type",
     "Use"
    ],
    [
     "**Pin**",
     "up to **33 kV** (distribution)"
    ],
    [
     "**Suspension (disc)**",
     "**above 33 kV**; one disc ≈ 11 kV; flexible, easy to replace"
    ],
    [
     "**Strain**",
     "dead ends, sharp turns, river crossings"
    ],
    [
     "Shackle",
     "LT lines, low voltage"
    ],
    [
     "Post",
     "substations, busbar supports"
    ],
    [
     "**Stay (egg)**",
     "guy wires, placed ≥ 3 m above ground"
    ],
    "★ Disc counts (approx.): 33 kV – 3, 66 kV – 5, 132 kV – 8–9, 220 kV – 13–14, 400 kV – 23.",
    "★ Materials: **porcelain** (common), **toughened glass** (faulty discs shatter — easy to spot), **polymer/composite** (light, good in pollution).",
    "★ **Flashover**: arc through air over the surface (insulator usually survives). **Puncture**: breakdown through the body (permanent). Safety factor = puncture ÷ flashover voltage (puncture strength must well exceed flashover). Ideal string efficiency 100 %; capacitance grading puts larger discs (more capacitance) near the line end.",
    {
     "fig": "<svg viewBox=\"0 0 760 230\" width=\"760\"><path class=\"s\" d=\"M80 20 L80 40 M60 20 L200 20\" stroke-width=\"4\"/><text x=\"206\" y=\"24\" class=\"m\">cross-arm (earthed)</text><ellipse class=\"fs\" cx=\"80\" cy=\"60\" rx=\"30\" ry=\"9\"/><path class=\"s\" d=\"M80 69 L80 96\"/><text x=\"124\" y=\"64\">V1</text><ellipse class=\"fs\" cx=\"80\" cy=\"105\" rx=\"30\" ry=\"9\"/><path class=\"s\" d=\"M80 114 L80 141\"/><text x=\"124\" y=\"109\">V2</text><ellipse class=\"fs\" cx=\"80\" cy=\"150\" rx=\"30\" ry=\"9\"/><path class=\"s\" d=\"M80 159 L80 186\"/><text x=\"124\" y=\"154\">V3</text><path class=\"s\" d=\"M80 150 L80 200 M40 200 L200 200\" stroke-width=\"3\"/><text x=\"206\" y=\"204\" class=\"m\">line conductor</text><text x=\"160\" y=\"154\" class=\"rd\">← largest (nearest line)</text><text x=\"420\" y=\"40\" class=\"b\">String efficiency</text><text x=\"420\" y=\"62\" class=\"ac\">η = V / (n × V_n)</text><text x=\"420\" y=\"88\" class=\"m\">k = shunt C ÷ self C</text><text x=\"420\" y=\"108\" class=\"m\">V₂ = V₁(1 + k), V₃ = V₁(1 + 3k + k²)</text><text x=\"420\" y=\"128\" class=\"m\">k = 0.1, 3 discs ⇒ η ≈ 86.8 %</text><text x=\"420\" y=\"156\" class=\"b\">Improve by:</text><text x=\"420\" y=\"176\" class=\"m\">longer cross-arms (smaller k)</text><text x=\"420\" y=\"194\" class=\"m\">capacitance grading</text><text x=\"420\" y=\"212\" class=\"m\">guard (grading) ring</text></svg>",
     "cap": "Voltage across discs of a suspension string."
    },
    "★ Voltage is **unequal** because of the **shunt capacitance from each joint to the earthed tower**; the **disc nearest the line** carries the most.",
    "★ **String efficiency = V/(n × V_disc nearest line)**; 3 discs with k = 0.1 ⇒ **86.8 %**."
   ]
  ],
  [
   "Transmission",
   "Corona",
   [
    "★ Corona = **ionisation of air** around a conductor when the surface gradient exceeds the air strength (**30 kV/cm peak, 21.1 kV/cm RMS**). Signs: **violet glow, hissing, ozone smell**, power loss, radio interference.",
    "★ More corona with: **higher voltage, smaller conductor diameter, smaller spacing, rough/dirty surface, rain/fog, low air density (hills)**.",
    "★ Critical disruptive voltage `V_d = g₀ m₀ δ r ln(D/r)` (RMS phase-to-neutral kV, g₀ ≈ 21.1 kV/cm, r and D in cm); air density factor `δ = 3.92b/(273 + t)` (76 cm Hg, 25 °C ⇒ δ ≈ 1). Visual critical voltage V_v > V_d.",
    "★ Peek's loss formula: loss ∝ `(f + 25)(V − V_d)²`.",
    "★ Reduce corona by **larger-diameter conductors (ACSR, hollow), bundled conductors, more spacing**.",
    "Corona does **not** change the conductor's resistance; it only adds a loss.",
    "Good side: corona softens steep lightning surges. Bad: loss, radio noise, ozone corrodes conductors."
   ]
  ],
  [
   "Transmission",
   "Questions likely in the exam",
   [
    "Q. Sag formula for level supports? → **wL²/(8T)**",
    "Q. Span doubled. Sag? → **4 times**",
    "Q. Sag is more in? → **summer**",
    "Q. Weight 0.6 kgf/m, wind load 0.8 kgf/m. Effective loading? → **1 kgf/m**",
    "Q. Pin insulators are used up to? → **33 kV**",
    "Q. Insulators at dead ends and sharp turns? → **strain insulators**",
    "Q. Disc carrying the highest voltage? → **the one nearest the line conductor**",
    "Q. Unequal voltage across discs is due to? → **shunt capacitance to the tower**",
    "Q. 3 discs, k = 0.1. String efficiency? → **≈ 86.8 %**",
    "Q. String efficiency is improved by? → **guard ring, grading, longer cross-arms**",
    "Q. Breakdown through the body of an insulator? → **puncture**",
    "Q. Corona starts at a gradient of? → **30 kV/cm peak (21.1 kV/cm RMS)**",
    "Q. Corona increases in? → **rain/fog and at high altitude**",
    "Q. Bundled conductors make the critical disruptive voltage? → **higher**",
    "Q. Corona loss formula is by? → **Peek**",
    "Q. Device that suppresses aeolian vibration? → **Stockbridge damper**",
    "Q. Approximate number of discs for 400 kV? → **≈ 23**"
   ]
  ],
  [
   "Rajasthan GK",
   "Seven stages of integration",
   [
    "★ **19 princely states + 3 chiefships (thikanas: Kushalgarh, Lawa, Neemrana) + Ajmer-Merwara** — completed in 7 stages (18 March 1948 to 1 November 1956).",
    [
     "Stage",
     "Date",
     "Joined",
     "Capital / heads"
    ],
    [
     "1. **Matsya Union**",
     "**18 Mar 1948**",
     "Alwar, Bharatpur, Dholpur, Karauli + Neemrana",
     "Alwar; Rajpramukh Udaybhan Singh (Dholpur); PM Shobharam Kumawat; name by K.M. Munshi"
    ],
    [
     "2. **Rajasthan Union** (Purva Rajasthan)",
     "**25 Mar 1948**",
     "Kota, Bundi, Jhalawar, Tonk, Banswara, Dungarpur, Kishangarh, Pratapgarh, Shahpura + Kushalgarh",
     "Kota; Rajpramukh Bhim Singh (Kota); PM Gokul Lal Asawa; inaugurated by N.V. Gadgil"
    ],
    [
     "3. **United State of Rajasthan**",
     "**18 Apr 1948**",
     "+ Udaipur (Mewar)",
     "Udaipur; Rajpramukh Bhupal Singh; PM **Manikyalal Verma**; inaugurated by Nehru"
    ],
    [
     "4. **Greater Rajasthan**",
     "**30 Mar 1949**",
     "+ Jaipur, Jodhpur, Bikaner, Jaisalmer (+ Lawa)",
     "**Jaipur**; Rajpramukh **Man Singh II**, Maharajpramukh **Bhupal Singh**; PM **Hiralal Shastri**; inaugurated by **Sardar Patel** — formation date of Rajasthan (Rajasthan Diwas is now observed on Chaitra Shukla Pratipada; 19 March in 2026)"
    ],
    [
     "5. United Greater Rajasthan",
     "**15 May 1949**",
     "+ Matsya Union (on Shankar Rao Deo Committee advice)",
     "—"
    ],
    [
     "6. Rajasthan",
     "**26 Jan 1950**",
     "+ Sirohi (except Abu–Delwara)",
     "name 'Rajasthan' made official"
    ],
    [
     "7. Reorganisation",
     "**1 Nov 1956**",
     "+ **Ajmer State, Abu Road taluka (Bombay), Sunel Tappa (Madhya Bharat)**; Sironj (Kota) to MP",
     "Rajpramukh post ended; first Governor **Gurumukh Nihal Singh**"
    ],
    "★ Integration took **8 years 7 months 14 days**. Rajasthan High Court at Jodhpur (1949).",
    "Banswara's ruler, on signing, said he was signing his 'death warrant'. Jodhpur's Hanwant Singh had flirted with joining Pakistan before acceding.",
    "★ First CM: **Hiralal Shastri** (1949, nominated). First elected CM: **Tika Ram Paliwal (1952)**. Longest-serving CM: **Mohan Lal Sukhadia**."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. First stage of integration (18 March 1948)? → **Matsya Union**",
    "Q. Capital of the Matsya Union? → **Alwar**",
    "Q. Who suggested the name 'Matsya'? → **K.M. Munshi**",
    "Q. Rajpramukh of the Rajasthan Union (25 March 1948)? → **Bhim Singh of Kota**",
    "Q. PM of the United State of Rajasthan? → **Manikyalal Verma**",
    "Q. Greater Rajasthan was inaugurated on 30 March 1949 by? → **Sardar Patel**",
    "Q. Rajpramukh of Greater Rajasthan? → **Sawai Man Singh II**",
    "Q. Matsya merged on whose advice? → **Shankar Rao Deo Committee**",
    "Q. Abu–Delwara and Ajmer-Merwara joined on? → **1 November 1956**",
    "Q. How many stages? → **7**",
    "Q. Three chiefships that merged? → **Kushalgarh, Lawa, Neemrana**",
    "Q. Who inaugurated the Matsya Union? → **N.V. Gadgil**",
    "Q. Chairman of the States Reorganisation Commission (1956 stage)? → **Fazl Ali**",
    "Q. First elected CM? → **Tika Ram Paliwal**"
   ]
  ]
 ]
});
