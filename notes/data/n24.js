N(24, {
 "t": "Transmission Lines: Parameters & Performance",
 "b": "Rajasthan: Praja Mandals & Freedom Fighters",
 "mock": 24,
 "asked": [
  "Transmission: asked in every Rajasthan JEn paper (2011, 2013, 2018 recalls)",
  "SSC JE: GMR 0.7788r, inductance/capacitance formulas, effect of bundling, short/medium/long line classes, ABCD of short line, Ferranti effect, surge impedance and SIL, Kelvin's law, reason for high transmission voltage",
  "Rajasthan GK: first Praja Mandal, Marwar Lok Parishad, Sagarmal Gopa, Birbal Singh"
 ],
 "likely": [
  "SIL of a 400 kV line",
  "Effect of bundled conductors",
  "Ferranti effect cause and remedy",
  "Founders/years of Praja Mandals; Jai Narayan Vyas; Shahpura first responsible government"
 ],
 "s": [
  [
   "Transmission",
   "Line parameters",
   [
    "★ **GMR of a solid round conductor = 0.7788 r**. GMD of 3-phase line = `∛(D_ab D_bc D_ca)`.",
    "★ Inductance per phase (3-phase, symmetric) **`L = 2 × 10⁻⁷ ln(D/r′)` H/m** (= 0.2 ln(D/r′) mH/km). Single-phase loop: `4 × 10⁻⁷ ln(D/r′)` H/m.",
    "★ D = 1 m, r = 1 cm ⇒ L = 0.2 ln(100/0.7788) ≈ **0.97 mH/km**.",
    "★ Capacitance to neutral **`C = 2πε₀/ln(D/r)` F/m** (= 0.0556/ln(D/r) μF/km). Single-phase line-to-line `πε₀/ln(D/r)`.",
    "★ Spacing D ↑ ⇒ L ↑, C ↓. Radius ↑ ⇒ L ↓, C ↑. Effect of earth: slightly raises line capacitance.",
    "★ Charging current `I_c = V_ph ωC` (132 kV line, 1 μF/phase ⇒ ≈ **24 A**).",
    "★ **Transposition** balances the inductance/capacitance of the three phases on unsymmetrical lines.",
    "★ **Bundled conductors**: bigger GMR ⇒ **less L, more C, higher SIL**, **less corona** and radio interference.",
    "AC resistance > DC resistance: **skin effect** (rises with f and conductor size) and proximity effect. Litz wire (insulated, transposed strands) and hollow/ACSR construction reduce skin-effect loss."
   ]
  ],
  [
   "Transmission",
   "Performance of lines",
   [
    "Line classes are approximate: short < 80 km, medium 80–240/250 km, long beyond.",
    {
     "fig": "<svg viewBox=\"0 0 760 200\" width=\"760\"><text x=\"190\" y=\"20\" text-anchor=\"middle\" class=\"b\">Nominal-π (medium line)</text><path class=\"s\" d=\"M40 60 L150 60 M230 60 L340 60 M40 150 L340 150 M90 60 L90 92 M90 118 L90 150 M290 60 L290 92 M290 118 L290 150\"/><rect class=\"fp\" x=\"150.0\" y=\"54.0\" width=\"80\" height=\"12\" rx=\"2\"/><text x=\"190\" y=\"48\" text-anchor=\"middle\">Z = R + jX</text><path class=\"s\" d=\"M80 92 L100 92 M80 100 L100 100 M80 118 L100 118 M80 110 L100 110\"/><text x=\"62\" y=\"108\" text-anchor=\"end\" class=\"m\">Y/2</text><path class=\"s\" d=\"M280 92 L300 92 M280 100 L300 100 M280 118 L300 118 M280 110 L300 110\"/><text x=\"308\" y=\"108\" class=\"m\">Y/2</text><text x=\"40\" y=\"176\" class=\"m\">V_s</text><text x=\"340\" y=\"176\" text-anchor=\"end\" class=\"m\">V_r</text><text x=\"400\" y=\"40\" class=\"b\">Line length classes</text><text x=\"400\" y=\"62\">short &lt; 80 km: only R, L (C ignored)</text><text x=\"400\" y=\"84\">medium 80–250 km: nominal π or T</text><text x=\"400\" y=\"106\">long &gt; 250 km: distributed, cosh/sinh</text><text x=\"400\" y=\"136\" class=\"ac\">short: A = D = 1, B = Z, C = 0</text><text x=\"400\" y=\"158\" class=\"ac\">π: A = D = 1 + YZ/2, B = Z</text></svg>",
     "cap": "Medium-line model and line classes."
    },
    "★ Short line: `V_s ≈ V_r + I(R cos φ + X sin φ)` (+ for lagging). Regulation = `(V_r,NL − V_r,FL)/V_r,FL` (11.5 kV no-load, 11 kV full-load ⇒ **4.55 %**). Zero regulation (approx.) at leading pf with tan φ = R/X.",
    "Nominal-T: `A = D = 1 + YZ/2`, `B = Z(1 + YZ/4)`, `C = Y`. Nominal-π: `C = Y(1 + YZ/4)`. Any **reciprocal (passive, linear, bilateral)** line: **AD − BC = 1**; symmetrical ⇒ A = D.",
    "★ Long line: `γ = √(zy)`, `Z_c = √(z/y) ≈ √(L/C)`; `A = cosh γl`, `B = Z_c sinh γl`, `C = sinh γl / Z_c`.",
    "★ **Surge (characteristic) impedance**: overhead lines ≈ **400 Ω**, cables ≈ 40–60 Ω (independent of length).",
    "★ **SIL = V_L²/Z_c**: 400 kV, 400 Ω ⇒ **400 MW**. At SIL: flat voltage profile, line vars generated = absorbed. Below SIL voltage rises; above it falls.",
    {
     "fig": "<svg viewBox=\"0 0 760 190\" width=\"760\"><path class=\"sa\" d=\"M60 140 L340 140\"/><path class=\"fa\" d=\"M334 135 L344 140 L334 145Z\"/><text x=\"300\" y=\"160\" class=\"ac\">V_r</text><path class=\"sr\" d=\"M60 140 L60 90\"/><path class=\"fr\" d=\"M55 96 L60 86 L65 96Z\"/><text x=\"68\" y=\"92\" class=\"rd\">I_c (leads 90°)</text><path class=\"s\" d=\"M340 140 L290 140 L290 132\" stroke-width=\"3\"/><text x=\"300\" y=\"126\" class=\"m\">I_cX, I_cR</text><path class=\"sg\" d=\"M60 140 L290 132\"/><text x=\"160\" y=\"126\">V_s (shorter)</text><text x=\"420\" y=\"40\" class=\"b\">Ferranti effect</text><text x=\"420\" y=\"62\" class=\"m\">long line on no or light load</text><text x=\"420\" y=\"82\" class=\"m\">charging current I_c leads V by 90°</text><text x=\"420\" y=\"102\" class=\"m\">its drop I_cX opposes V ⇒ V_r &gt; V_s</text><text x=\"420\" y=\"130\" class=\"ac\">cure: shunt reactors</text><text x=\"420\" y=\"152\" class=\"m\">worse for longer lines, higher voltage, cables</text></svg>",
     "cap": "Why the receiving-end voltage can exceed the sending-end voltage."
    },
    "★ Active power depends mainly on **δ**; reactive power on the **difference in |V|**. Surges travel at about the speed of light on overhead lines.",
    "★ Power transfer (lossless short line) `P = V_sV_r sin δ / X` (line voltages ⇒ total 3-φ power); max at δ = 90°. **Series capacitors** cut X ⇒ more power and stability. **Shunt reactors** at light load; shunt capacitors at heavy load."
   ]
  ],
  [
   "Transmission",
   "Economics and voltage choice",
   [
    "★ **Kelvin's law**: most economical conductor size when **annual interest + depreciation on conductor cost = annual cost of energy lost**.",
    "★ Higher transmission voltage ⇒ for the same power and loss, **loss ∝ 1/V²** (same conductor) and **conductor volume ∝ 1/V²** (same permitted loss); better efficiency and regulation.",
    "Still's formula (economic voltage): `V = 5.5√(L/1.6 + P/100)` kV (L in km, so L/1.6 ≈ 0.62L in miles; P = power to be transmitted in kW/kVA).",
    "Indian standard voltages: 765, 400, 220, 132, 66, 33, 11 kV AC; HVDC ±500, ±800 kV. RVPN runs 132–765 kV; discoms like AVVNL run 33 kV and below.",
    "★ Permitted voltage variation (classic rule): LT ±6 %, HT +6/−9 %, EHT +10/−12.5 %.",
    "★ ACSR code names: Squirrel/Weasel/Rabbit (LT, 11 kV), **Dog** (11–33 kV), **Panther** (66–132 kV), **Zebra** (220 kV), **Moose** (400 kV). Aerial bunched cable (ABC) for theft-prone LT; HTLS conductors uprate lines."
   ]
  ],
  [
   "Transmission",
   "Questions likely in the exam",
   [
    "Q. GMR of a solid conductor of radius r? → **0.7788 r**",
    "Q. Inductance per phase of a 3-phase line? → **2 × 10⁻⁷ ln(D/r′) H/m**",
    "Q. Spacing increased. L and C? → **L increases, C decreases**",
    "Q. Bundled conductors reduce? → **inductance and corona (raise SIL)**",
    "Q. Why transpose a line? → **balance the phase parameters**",
    "Q. Short line length? → **below 80 km**",
    "Q. Medium line model? → **nominal π or T**",
    "Q. ABCD of a short line? → **A = D = 1, B = Z, C = 0**",
    "Q. Surge impedance of an overhead line? → **≈ 400 Ω**",
    "Q. SIL of a 400 kV line with Z_c = 400 Ω? → **400 MW**",
    "Q. Ferranti effect is? → **receiving-end voltage > sending-end at light load**",
    "Q. Ferranti effect is controlled by? → **shunt reactors**",
    "Q. Kelvin's law gives? → **most economical conductor size**",
    "Q. Doubling transmission voltage changes line loss (same power) by? → **¼**",
    "Q. Skin effect increases with? → **frequency and conductor diameter**",
    "Q. Series capacitors in a line? → **reduce X, raise power transfer and stability**",
    "Q. D = 1 m, r = 1 cm. L per phase? → **≈ 0.97 mH/km**",
    "Q. ACSR conductor for 220 kV lines? → **Zebra**",
    "Q. For a passive reciprocal line AD − BC = ? → **1**"
   ]
  ],
  [
   "Rajasthan GK",
   "Praja Mandals",
   [
    "★ Aim: **responsible government** in princely states. All India States People's Conference: 1927. Haripura Congress (1938) backed them.",
    [
     "Praja Mandal / body",
     "Year",
     "Founder / leader"
    ],
    [
     "**Jaipur Praja Mandal** (first)",
     "1931 (re-formed 1936)",
     "Kapoor Chand Patni; Jamnalal Bajaj, Hiralal Shastri"
    ],
    [
     "Hadoti / Kota Praja Mandal",
     "1934 / 1939",
     "Naina Ram Sharma, Abhinna Hari"
    ],
    [
     "Marwar (Marudhar) Hitkarini Sabha; **Marwar Lok Parishad**",
     "1918 (revived 1923 under Jai Narayan Vyas); **1938**",
     "Chandmal Surana; **Jai Narayan Vyas**"
    ],
    [
     "**Mewar Praja Mandal**",
     "**1938**",
     "**Manikyalal Verma** (Balwant Singh Mehta president)"
    ],
    [
     "**Bikaner Praja Mandal**",
     "1936 (Calcutta)",
     "**Vaidya Maghraram**; Raghuvar Dayal Goyal (Praja Parishad 1942)"
    ],
    [
     "Alwar / Bharatpur / Karauli",
     "1938",
     "Harinarayan Sharma / Kishanlal Joshi / Trilokchand Mathur"
    ],
    [
     "Dungarpur",
     "1944",
     "Bhogilal Pandya"
    ],
    [
     "**Jaisalmer**",
     "1945",
     "Meetha Lal Vyas; martyr **Sagarmal Gopa** (burnt in jail, 1946)"
    ],
    "★ **Birbal Singh**: martyr of Raisinghnagar (Bikaner), **1 July 1946**. Sirohi Praja Mandal: 1939 (Gokulbhai Bhatt). **Shahpura** got the first responsible government in Rajasthan (1947)."
   ]
  ],
  [
   "Rajasthan GK",
   "Freedom fighters",
   [
    "★ **Arjunlal Sethi** (Jaipur): Vardhaman Vidyalaya, revolutionary training. **Kesari Singh Barhath** (Shahpura): 'Chetavani ra Chungatya'; son **Pratap Singh Barhath** died in Bareilly jail.",
    "★ **Vijay Singh Pathik** (real name **Bhup Singh**; Bijolia): Rajasthan Seva Sangh, newspapers 'Rajasthan Kesari', 'Navin Rajasthan'. **Rao Gopal Singh Kharwa**: revolutionary of 1915.",
    "★ **Jai Narayan Vyas**: 'Loknayak', 'Sher-e-Rajasthan'. **Rajasthan Seva Sangh** (1919, Wardha → Ajmer). **Jamnalal Bajaj**: Gandhi's 'fifth son'. **Gokul Bhai Bhatt**: 'Gandhi of Rajasthan'. Balmukund Bissa (Jodhpur): died 19 June 1942 after a hunger strike in jail.",
    "★ **Manikyalal Verma**: Mewar; first PM of United State of Rajasthan (1948). **Hiralal Shastri**: first CM of Rajasthan (1949); Vanasthali Vidyapith.",
    "**Zorawar Singh Barhath**: bomb on Viceroy Hardinge (Delhi, 1912). **Damodar Das Rathi** (Beawar), **Haribhau Upadhyay** (Ajmer), **Jamnalal Bajaj** (Sikar-born; Jaipur Praja Mandal)."
   ]
  ],
  [
   "Rajasthan GK",
   "Questions likely in the exam",
   [
    "Q. First Praja Mandal of Rajasthan? → **Jaipur (1931)**",
    "Q. Marwar Lok Parishad (1938) leader? → **Jai Narayan Vyas**",
    "Q. Mewar Praja Mandal (1938) founder? → **Manikyalal Verma**",
    "Q. Bikaner Praja Mandal was founded at? → **Calcutta (1936)**",
    "Q. Sagarmal Gopa belonged to? → **Jaisalmer**",
    "Q. Birbal Singh was martyred at? → **Raisinghnagar (1946)**",
    "Q. 'Loknayak' of Marwar? → **Jai Narayan Vyas**",
    "Q. Vardhaman Vidyalaya was run by? → **Arjunlal Sethi**",
    "Q. First state with responsible government? → **Shahpura (1947)**",
    "Q. 'Rajasthan Kesari' newspaper? → **Vijay Singh Pathik**"
   ]
  ]
 ]
});
