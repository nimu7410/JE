N(16, {
t: "DC Machines II: Motors, Starting, Speed Control, Braking & Testing",
b: "Rajasthan: Gurjara-Pratiharas & Chauhans",
mock: 16,
asked: [
  "2011: series motor never started on no load, Swinburne's test, back EMF",
  "SSC JE: back EMF and speed numerical, torque ∝ I_a² for series motor, starter resistance, 3-point vs 4-point starter, field control above base speed, Hopkinson/Field/retardation tests, Ward-Leonard, plugging/regenerative braking",
  "Raj GK: Tarain battles, Vigraharaj IV, Prithviraj Raso, Hammir and Ranthambore 1301"
],
likely: [
  "Speed of a series motor at a new current",
  "Starting resistance to limit current",
  "Which test for which machine",
  "Founders of Ajmer, Bundi; Chand Bardai and Jayanak; Adhai Din ka Jhonpra"
],
s: [
["DC Machines", "Back EMF, torque and power", [
  "★ `E_b = V − I_aR_a` (220 V, 0.5 Ω, 20 A ⇒ 210 V). Back EMF makes the motor self-regulating: more load ⇒ slower ⇒ lower E_b ⇒ more I_a.",
  "★ Speed `N ∝ E_b/Φ`. 1000 rpm at E_b 210 V ⇒ 952 rpm at 200 V (same flux).",
  "★ Torque `T = 0.159·ΦZI_a·(P/A)` N·m `= 9.55 E_bI_a/N`. Shaft torque `T_sh = 9.55 P_out/N` (10 kW at 1000 rpm ⇒ 95.5 N·m).",
  "★ Mechanical power developed `= E_bI_a`; **maximum when E_b = V/2** (efficiency then below 50 % — never used in practice).",
  "★ Efficiency: 220 V × 50 A = 11 kW input, 9.5 kW out ⇒ 86.4 %. Speed regulation `= (N₀ − N_FL)/N_FL` (1050/1000 ⇒ 5 %).",
  "★ Shunt motor at constant flux: `T ∝ I_a` — load torque doubled ⇒ armature current doubled."
]],
["DC Machines", "Motor characteristics and uses", [
  ["Motor", "Torque vs I_a", "Speed vs load", "Uses"],
  ["Shunt", "T ∝ I_a", "nearly constant (5–15 % drop)", "lathes, machine tools, fans, centrifugal pumps, conveyors"],
  ["Series", "T ∝ I_a² (unsaturated), ∝ I_a (saturated)", "falls steeply; N ∝ 1/I_a", "traction, cranes, hoists, trolleys — very high starting torque"],
  ["Cumulative compound", "between the two", "drops more than shunt", "presses, shears, punching (with flywheel), elevators, rolling mills"],
  ["Differential compound", "—", "may rise with load (unstable)", "rarely used"],
  "★ **Never start a series motor on no load** (or use a belt drive): flux is tiny ⇒ **dangerous runaway speed**.",
  "★ Series motor works on AC (**universal motor**) because field and armature currents reverse together, so torque direction stays the same.",
  "★ Series motor 230 V, total R 0.5 Ω, 1000 rpm at 20 A; at 40 A (Φ ∝ I): `N₂ = 1000 × (210/220) × (20/40) ≈ 477 rpm`.",
  "★ Shunt field opens while running light ⇒ motor races to dangerous speed (only residual flux). Under heavy load it may stall and draw huge current.",
  "★ Reverse rotation by reversing **either** armature **or** field connections (not both).",
  "Armature reaction in a motor shifts the neutral axis **against** the direction of rotation."
]],
["DC Machines", "Starters", [
  "★ At start `E_b = 0` ⇒ `I_st = V/R_a` (huge). Starter resistance `R = V/I_allowed − R_a` (220 V, 0.5 Ω, 40 A ⇒ 5 Ω).",
  "★ **Three-point starter**: **no-volt (hold-on) coil in series with the shunt field**; overload release coil in series with the line. Drawback: field weakening for speed control may release the NVC and stop the motor.",
  "★ **Four-point starter**: NVC connected **across the supply** through a resistor (independent of field current) ⇒ preferred when **wide speed control by field weakening** is needed.",
  "Two-point starter: series motors (no-load release). Modern drives use thyristor/chopper soft starting."
]],
["DC Machines", "Speed control", [
  "★ **Field (flux) control** (shunt motor): weakening the field gives speeds **above base speed**, constant-power region; available torque at rated current falls. Efficient, simple.",
  "★ **Armature resistance control**: speeds **below rated**; wastes power in the resistor; poor speed regulation.",
  "★ **Armature voltage control — Ward-Leonard system**: motor armature fed from a **separately excited generator driven by a prime mover (M-G set)**; smooth, wide-range speed control in both directions; costly, low efficiency. Modern equivalent: thyristor converters and choppers.",
  "Series motor: field diverter (shunt across the field ⇒ higher speed), armature diverter (lower speed), tapped field, **series–parallel control** (traction: two motors in series for low speed, parallel for high speed)."
]],
["DC Machines", "Braking", [
  "★ **Plugging**: reverse the armature supply polarity (with a resistance); fastest stop; large current, motor must be disconnected at zero speed.",
  "★ **Dynamic (rheostatic)**: disconnect armature from supply and connect it to a resistor; machine acts as a generator and dissipates energy.",
  "★ **Regenerative**: when **E_b > V** (load drives the motor faster, e.g. train going downhill, crane lowering), power is **fed back to the supply**. Most efficient; not possible down to standstill."
]],
["DC Machines", "Testing", [
  "★ **Swinburne's (no-load) test**: efficiency of **shunt and compound** (constant-flux) machines from no-load losses; cheap; not for series motors; ignores stray-load loss and temperature rise.",
  "★ **Hopkinson's (back-to-back) test**: **two identical shunt machines** mechanically coupled, one as motor, one as generator — **regenerative**; supply provides only the losses; full-load test with temperature rise.",
  "★ **Field's test**: **two identical series motors** (mechanically coupled, fields in series).",
  "★ **Retardation (running-down) test**: finds **stray (rotational) losses** from the rate of speed fall after disconnection.",
  "Brake test: direct loading for small motors. Separation of iron and mechanical losses by running at different speeds and excitations."
]],
["Rajasthan GK", "Gurjara-Pratiharas", [
  "★ Much of Rajasthan was called **Gurjaratra** in this period. Agnikula legend (*Prithviraj Raso*): Pratihara, Parmar, Chalukya and Chauhan born from a fire-pit at Mount Abu (sage Vashishtha).",
  "Mandore branch founded by Harishchandra (Rohilladdhi) in the 6th c.; the imperial line ruled from Jalore/Avanti and later **Kannauj**.",
  "★ **Nagabhata I** (8th c.) **checked the Arab invasions**. Vatsaraja began the **tripartite struggle** for Kannauj between **Pratiharas, Palas and Rashtrakutas**. Nagabhata II captured Kannauj (c. 816).",
  "★ **Mihir Bhoj** (836–885): greatest Pratihara; titles **'Adivaraha'** and 'Prabhas'; praised by Arab traveller Sulaiman. Mahendrapala I's court poet **Rajashekhar** (*Karpuramanjari*, *Kavyamimamsa*).",
  "★ **Osian temples** (Jodhpur): 'Bhubaneswar of Rajasthan', built mainly in the Pratihara period (Mahavira temple, Sachiya Mata). **Abhaneri Chand Baori** (Dausa) belongs to the same era (Raja Chand)."
]],
["Rajasthan GK", "Chauhans", [
  "★ Chauhans of **Shakambhari (Sambhar)** founded by **Vasudev** (tradition; Bijolia inscription). Early capital Ahichhatrapur (Nagaur).",
  "★ **Ajayraj** founded **Ajmer (Ajayameru)** in the early 12th century. Arnoraj built Anasagar.",
  "★ **Vigraharaj IV (Visaldev)**: took Delhi from the Tomars; built a Sanskrit college later converted into the **'Adhai Din ka Jhonpra'** (by Qutbuddin Aibak); wrote **'Harikeli Natak'**; court poet Somdev (*Lalitvigraharaj*); called 'Kavibandhu'.",
  "★ **Prithviraj III (Rai Pithora)**: **First Battle of Tarain 1191 — defeated Muhammad Ghori**; **Second Battle 1192 — lost**, opening north India to Turkish rule. Battle with the Chandela Parmardideva (Alha–Udal). **'Prithviraj Raso' — Chand Bardai**; **'Prithviraj Vijay' — Jayanak** (Sanskrit).",
  "★ Ranthambore: founded by Govindraj (son of Prithviraj III). **Hammir Dev** sheltered Mongol rebels; **Alauddin Khalji** took the fort in **1301** (jauhar of Rangdevi). Works: *Hammir Mahakavya* (Nayachandra Suri), *Hammir Raso* (Jodhraj).",
  "★ **Jalore** (Songara Chauhans): founded by Kirtipal (Kitu); **Kanhadadev** fought **Alauddin Khalji** (fall 1311); *Kanhadade Prabandh* by Padmanabh. Siwana fort fell in 1308 (Sataldev).",
  "★ **Sirohi**: **Deora** Chauhans (Rao Lumba, 1311). **Bundi**: **Hada** Chauhans, founded **1342 by Rao Deva** (from the Meenas). Kota separated from Bundi in 1631 (Madho Singh, by Shah Jahan). Nadol: Chauhans under Lakshman."
]]
]
});
