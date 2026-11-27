N(46, {
 "t": "Signals & Systems I: Signals, LTI Systems, Convolution, Fourier",
 "b": "Hindi I: संधि, समास, उपसर्ग-प्रत्यय, कारक (+ mixed Rajasthan GK)",
 "mock": 46,
 "asked": [
  "AVVNL syllabus lists Signals & Systems; SSC JE-level questions: energy/power of a signal, periodicity, system properties (linear, time-invariant, causal, stable), convolution, Fourier series symmetry, Fourier/Laplace pairs",
  "Hindi (8 Q in AVVNL): संधि-विच्छेद and समास appear in every mock (नायक, भवन, सन्मार्ग, परोपकार, पुस्तकालय, त्रिफला, प्रत्यक्ष)"
 ],
 "likely": [
  "Energy of e^(−at)u(t); power of A cos ωt",
  "Which system is non-linear / time-variant / non-causal",
  "Discrete convolution of two short sequences; u ∗ u",
  "संधि type (दीर्घ, गुण, वृद्धि, यण्, अयादि); समास of a given word; करण vs अपादान"
 ],
 "s": [
  [
   "Signals & Systems",
   "Classification of signals",
   [
    "★ **Energy** `E = ∫|x(t)|²dt` (finite, P = 0) vs **power** `P = lim (1/T)∫|x|²dt` (finite, E = ∞). **e^(−t)u(t)**: E = ∫e^(−2t)dt = **1/2** (energy signal). **A cos ωt**: P = **A²/2** (5 cos ⇒ 12.5). **u(t)**: P = 1/2. Ramp t·u(t): neither.",
    "★ **Periodic**: x(t + T) = x(t). Sum of two periodic signals is periodic only if **T₁/T₂ is rational**; period = LCM (cos 2t + sin 3t: π and 2π/3 ⇒ **2π**). cos t + cos √2t ⇒ **not periodic**.",
    "★ Discrete `cos(ω₀n)` is periodic only if **ω₀/2π is rational**: cos(πn/4) ⇒ N = 8; cos(0.25n) ⇒ not periodic.",
    "★ Even `x(−t) = x(t)` (cos), odd `x(−t) = −x(t)` (sin). Any signal = even part `[x(t) + x(−t)]/2` + odd part `[x(t) − x(−t)]/2`. Even × odd = odd.",
    "★ Impulse: `∫x(t)δ(t − t₀)dt = x(t₀)` (**sifting**; ∫t²δ(t − 3)dt = 9); `x(t)δ(t − t₀) = x(t₀)δ(t − t₀)`; **δ(at) = δ(t)/|a|**; δ = du/dt, u = dr/dt.",
    "Operations: shift x(t − t₀) (delay if t₀ > 0), scale x(at) (compress if a > 1), reversal x(−t). For x(2t − 4): shift first by 4, then compress by 2 ⇒ same as x(2(t − 2))."
   ]
  ],
  [
   "Signals & Systems",
   "System properties",
   [
    [
     "System",
     "Linear?",
     "Time-invariant?",
     "Causal?",
     "Note"
    ],
    [
     "y(t) = x(t − 2)",
     "yes",
     "yes",
     "yes",
     "pure delay"
    ],
    [
     "y(t) = x(t + 2)",
     "yes",
     "yes",
     "**no**",
     "needs future input"
    ],
    [
     "y(t) = **x(2t)**",
     "yes",
     "**no**",
     "no",
     "time scaling"
    ],
    [
     "y(t) = **t·x(t)**",
     "yes",
     "**no**",
     "yes",
     "time-varying gain"
    ],
    [
     "y(t) = **x²(t)**",
     "**no**",
     "yes",
     "yes",
     "memoryless"
    ],
    [
     "y(t) = **2x(t) + 3**",
     "**no** (zero in ≠ zero out)",
     "yes",
     "yes",
     "incrementally linear"
    ],
    [
     "y(t) = ∫₋∞ᵗ x dτ",
     "yes",
     "yes",
     "yes",
     "**BIBO unstable** (step ⇒ ramp)"
    ],
    [
     "y(n) = x(−n)",
     "yes",
     "no",
     "no",
     "reversal"
    ],
    "★ **Linear** = additivity + homogeneity (superposition). **Time-invariant**: delayed input ⇒ equally delayed output. **Causal**: output depends on present and past input only. **Memoryless**: present input only. **BIBO stable**: bounded input ⇒ bounded output.",
    "★ **LTI** system is completely described by **h(t)**: causal ⇔ **h(t) = 0 for t < 0**; stable ⇔ **∫|h(t)|dt < ∞** (h = e^(−2t)u(t) stable; h = u(t) or e^(2t)u(t) unstable). Step response s(t) = ∫h; h = ds/dt."
   ]
  ],
  [
   "Signals & Systems",
   "Convolution",
   [
    "★ `y(t) = x(t) ∗ h(t) = ∫x(τ)h(t − τ)dτ`; discrete `y[n] = Σx[k]h[n − k]`. Commutative, associative, distributive.",
    "★ `x ∗ δ(t) = x(t)`; `x ∗ δ(t − t₀) = x(t − t₀)`; **u(t) ∗ u(t) = t·u(t) (ramp)**; `e^(−at)u ∗ e^(−bt)u = [e^(−at) − e^(−bt)]u/(b − a)`.",
    {
     "fig": "<svg viewBox=\"0 0 800 200\" width=\"800\"><path class=\"s\" d=\"M20 150 L200 150\"/><path class=\"sa\" d=\"M60 150 L60 90 L120 90 L120 150\" stroke-width=\"2.5\"/><text x=\"56\" y=\"168\" class=\"m\">0</text><text x=\"116\" y=\"168\" class=\"m\">1</text><text x=\"30\" y=\"60\" class=\"b\">x(t) = rect, 0–1</text><text x=\"210\" y=\"125\" class=\"b\">∗</text><path class=\"s\" d=\"M240 150 L420 150\"/><path class=\"sa\" d=\"M280 150 L280 90 L340 90 L340 150\" stroke-width=\"2.5\"/><text x=\"276\" y=\"168\" class=\"m\">0</text><text x=\"336\" y=\"168\" class=\"m\">1</text><text x=\"250\" y=\"60\" class=\"b\">h(t) = same</text><text x=\"430\" y=\"125\" class=\"b\">=</text><path class=\"s\" d=\"M460 150 L700 150\"/><path class=\"sr\" d=\"M500 150 L560 90 L620 150\" stroke-width=\"2.5\"/><text x=\"496\" y=\"168\" class=\"m\">0</text><text x=\"556\" y=\"168\" class=\"m\">1</text><text x=\"616\" y=\"168\" class=\"m\">2</text><text x=\"470\" y=\"60\" class=\"b\">y(t) = triangle, 0–2</text><text x=\"460\" y=\"194\" class=\"ac\">widths add: 1 + 1 = 2</text></svg>",
     "cap": "Convolution of two unit rectangles gives a triangle."
    },
    "★ Width/length rule: continuous widths add; discrete lengths **N₁ + N₂ − 1**. {1, 2, 3} ∗ {1, 1} = **{1, 3, 5, 3}**. Check: sum of y = (sum x)(sum h) = 6 × 2 = 12."
   ]
  ],
  [
   "Signals & Systems",
   "Fourier series and transform",
   [
    "★ **Fourier series** (periodic signals): `x(t) = a₀ + Σ(aₙ cos nω₀t + bₙ sin nω₀t)`; a₀ = average value. **Dirichlet conditions**: absolutely integrable over a period, finite maxima/minima and finite discontinuities.",
    [
     "Symmetry",
     "Terms present"
    ],
    [
     "**Even** x(−t) = x(t)",
     "a₀ + **cosine terms only**"
    ],
    [
     "**Odd** x(−t) = −x(t)",
     "**sine terms only** (a₀ = 0)"
    ],
    [
     "**Half-wave** x(t ± T/2) = −x(t)",
     "**odd harmonics only**"
    ],
    "★ Square wave (odd, half-wave): `(4A/π)[sin ω₀t + (1/3)sin 3ω₀t + …]` — harmonics ∝ **1/n**; triangle wave ∝ **1/n²** (smoother ⇒ faster fall). **Gibbs phenomenon**: ≈ **9 % overshoot** at jumps, however many terms. Parseval: P = a₀² + Σ(aₙ² + bₙ²)/2.",
    {
     "fig": "<svg viewBox=\"0 0 800 235\" width=\"800\"><path class=\"s\" d=\"M30 170 L330 170 M180 170 L180 30\"/><path class=\"sa\" d=\"M40 170 L130 170 L130 70 L230 70 L230 170 L320 170\" stroke-width=\"2.5\"/><text x=\"120\" y=\"190\" class=\"m\">−T/2</text><text x=\"220\" y=\"190\" class=\"m\">T/2</text><text x=\"186\" y=\"64\" class=\"m\">A</text><text x=\"60\" y=\"40\" class=\"b\">rect pulse x(t)</text><path class=\"s\" d=\"M360 150 L760 150 M560 170 L560 30\"/><path class=\"sr\" d=\"M370 144 L374 145 L378 147 L382 149 L386 151 L390 153 L394 155 L398 157 L402 158 L406 159 L410 159 L414 158 L418 156 L422 154 L426 152 L430 149 L434 145 L438 143 L442 140 L446 138 L450 137 L454 137 L458 138 L462 141 L466 144 L470 148 L474 152 L478 157 L482 162 L486 166 L490 169 L494 171 L498 172 L502 170 L506 167 L510 162 L514 154 L518 145 L522 135 L526 123 L530 111 L534 98 L538 86 L542 75 L546 66 L550 58 L554 53 L558 50 L562 50 L566 53 L570 58 L574 66 L578 75 L582 86 L586 98 L590 111 L594 123 L598 135 L602 145 L606 154 L610 162 L614 167 L618 170 L622 172 L626 171 L630 169 L634 166 L638 162 L642 157 L646 152 L650 148 L654 144 L658 141 L662 138 L666 137 L670 137 L674 138 L678 140 L682 143 L686 145 L690 149 L694 152 L698 154 L702 156 L706 158 L710 159 L714 159 L718 158 L722 157 L726 155 L730 153 L734 151 L738 149 L742 147 L746 145 L750 144\" stroke-width=\"2\"/><text x=\"566\" y=\"44\" class=\"m\">AT</text><path class=\"s d\" d=\"M604 150 L604 196 M516 150 L516 196\"/><text x=\"590\" y=\"210\" class=\"m\">2π/T</text><text x=\"490\" y=\"210\" class=\"m\">−2π/T</text><text x=\"380\" y=\"40\" class=\"b\">X(ω) = AT sinc(ωT/2)</text><text x=\"660\" y=\"210\" class=\"ac\">narrow pulse ⇔ wide</text><text x=\"660\" y=\"226\" class=\"ac\">spectrum</text></svg>",
     "cap": "Rectangular pulse and its sinc spectrum."
    },
    [
     "x(t)",
     "X(ω)"
    ],
    [
     "δ(t)",
     "**1**"
    ],
    [
     "1 (DC)",
     "**2πδ(ω)**"
    ],
    [
     "e^(−at)u(t), a > 0",
     "**1/(a + jω)**"
    ],
    [
     "rect (width T, height A)",
     "**AT sinc(ωT/2)**"
    ],
    [
     "cos ω₀t",
     "π[δ(ω − ω₀) + δ(ω + ω₀)]"
    ],
    [
     "sgn(t) / u(t)",
     "2/jω / πδ(ω) + 1/jω"
    ],
    "★ Properties: shift `x(t − t₀) ↔ e^(−jωt₀)X(ω)` (magnitude unchanged); **scaling `x(at) ↔ X(ω/a)/|a|`** (compress in time ⇒ expand in frequency); **modulation** `x(t)cos ω₀t ↔ ½[X(ω − ω₀) + X(ω + ω₀)]`; differentiation ↔ jωX; **convolution ↔ multiplication**; duality (rect ↔ sinc both ways); Parseval `E = (1/2π)∫|X|²dω`. **Distortionless system**: `H(ω) = K e^(−jωt₀)` (constant gain, linear phase).",
    "★ Laplace: X(jω) = X(s) at s = jω when the ROC includes the jω axis. Causal signal ⇒ ROC to the right of the rightmost pole; causal + stable ⇒ all poles in LHP. **Initial value** x(0⁺) = lim_{s→∞} sX(s); **final value** = lim_{s→0} sX(s) **only if poles of sX(s) are in the LHP**. X(s) = (s + 2)/(s(s + 1)) ⇒ final **2**, initial **1**."
   ]
  ],
  [
   "Signals & Systems",
   "Questions likely in the exam",
   [
    "Q. Energy of e^(−t)u(t)? → **1/2**",
    "Q. Power of 5 cos(100t + 30°)? → **12.5**",
    "Q. A sinusoid is an energy or power signal? → **power signal**",
    "Q. Period of cos 2t + sin 3t? → **2π**",
    "Q. Is cos t + cos √2t periodic? → **no** (ratio irrational)",
    "Q. Period of cos(πn/4)? → **8**",
    "Q. ∫ t² δ(t − 3) dt? → **9**",
    "Q. δ(2t) = ? → **δ(t)/2**",
    "Q. y(t) = x(2t) is? → **linear, time-variant**",
    "Q. y(t) = 2x(t) + 3 is? → **non-linear**",
    "Q. y(t) = x(t + 1) is? → **non-causal**",
    "Q. LTI system causal if? → **h(t) = 0 for t < 0**",
    "Q. LTI system BIBO stable if? → **∫|h(t)|dt finite**",
    "Q. u(t) ∗ u(t) = ? → **t·u(t)**",
    "Q. {1, 2, 3} ∗ {1, 1} = ? → **{1, 3, 5, 3}**",
    "Q. Fourier series of an even signal has? → **DC and cosine terms only**",
    "Q. Half-wave symmetric signal has? → **only odd harmonics**",
    "Q. FT of δ(t)? → **1**",
    "Q. FT of e^(−2t)u(t)? → **1/(2 + jω)**",
    "Q. Compressing a signal in time by 2 makes its bandwidth? → **double**",
    "Q. Gibbs overshoot is about? → **9 %**",
    "Q. Final value of x(t) for X(s) = (s + 2)/(s(s + 1))? → **2**"
   ]
  ],
  [
   "Hindi",
   "संधि",
   [
    "★ **स्वर संधि** (5 भेद):",
    [
     "भेद",
     "नियम",
     "उदाहरण"
    ],
    [
     "**दीर्घ**",
     "अ/आ + अ/आ = आ; इ/ई + इ/ई = ई; उ/ऊ + उ/ऊ = ऊ",
     "विद्या + आलय = विद्यालय; **गिरि + ईश = गिरीश**; रवि + इन्द्र = रवीन्द्र; भानु + उदय = भानूदय"
    ],
    [
     "**गुण**",
     "अ/आ + इ/ई = ए; अ/आ + उ/ऊ = ओ; अ/आ + ऋ = अर्",
     "देव + इन्द्र = देवेन्द्र; **पर + उपकार = परोपकार**; महा + ऋषि = महर्षि"
    ],
    [
     "**वृद्धि**",
     "अ/आ + ए/ऐ = ऐ; अ/आ + ओ/औ = औ",
     "**सदा + एव = सदैव**; एक + एक = एकैक; वन + औषधि = वनौषधि"
    ],
    [
     "**यण्**",
     "इ/ई + असमान स्वर = य्; उ/ऊ + असमान = व्; ऋ + असमान = र्",
     "इति + आदि = इत्यादि; यदि + अपि = यद्यपि; सु + आगत = स्वागत; अनु + एषण = अन्वेषण; प्रति + एक = प्रत्येक"
    ],
    [
     "**अयादि**",
     "ए + अ = अय; ऐ + अ = आय; ओ + अ = अव; औ + अ = आव",
     "ने + अन = नयन; **नै + अक = नायक**; **भो + अन = भवन**; पो + अन = पवन; पौ + अक = पावक"
    ],
    "★ **व्यंजन संधि**: वाक् + ईश = वागीश; दिक् + अम्बर = दिगम्बर; **सत् + मार्ग = सन्मार्ग**; जगत् + नाथ = जगन्नाथ; उत् + लास = उल्लास; सम् + कल्प = संकल्प; सत् + चित् = सच्चित्; उत् + हार = उद्धार; परि + छेद = परिच्छेद; अभि + सेक = अभिषेक.",
    "★ **विसर्ग संधि**: मनः + अनुकूल = मनोनुकूल; मनः + योग = मनोयोग; निः + चल = निश्चल; दुः + कर्म = दुष्कर्म; निः + धन = निर्धन; **निः + रोग = नीरोग**; नमः + ते = नमस्ते; पुरः + कार = पुरस्कार.",
    "★ More: गण + ईश = गणेश, सूर्य + उदय = सूर्योदय, महा + उत्सव = महोत्सव (गुण); **तथा + एव = तथैव** (वृद्धि); **हिम + आलय = हिमालय**, विद्या + अर्थी = विद्यार्थी (दीर्घ); अति + अधिक = अत्यधिक (यण्); उत् + ज्वल = उज्ज्वल, षट् + आनन = षडानन (व्यंजन); तपः + वन = तपोवन, **अधः + गति = अधोगति** (विसर्ग).",
    "★ व्यंजन संधि नियम: वर्ग का पहला वर्ण + स्वर/घोष ⇒ तीसरा (दिक् + गज = दिग्गज); + नासिक्य ⇒ पाँचवाँ (वाक् + मय = **वाङ्मय**); त् + ल ⇒ ल्ल (उल्लास). संधि के 3 मुख्य भेद; स्वर संधि 5; समास 6.",
    "! **अयादि** के शब्द पहचानें: नायक, गायक, भवन, पवन, नयन, पावक, शयन — इनका विच्छेद 'ऐ/ए/ओ/औ + अ' में होता है."
   ]
  ],
  [
   "Hindi",
   "समास",
   [
    [
     "समास",
     "पहचान",
     "उदाहरण"
    ],
    [
     "**अव्ययीभाव**",
     "पहला पद अव्यय और प्रधान",
     "**प्रत्यक्ष**, यथाशक्ति, प्रतिदिन, आजन्म, भरपेट, बेखटके, हाथोंहाथ"
    ],
    [
     "**तत्पुरुष**",
     "दूसरा पद प्रधान; कारक-चिह्न लुप्त",
     "**पुस्तकालय** (पुस्तकों का आलय), राजपुत्र, रसोईघर (के लिए), देशनिकाला (से), गगनचुंबी (को), जलमग्न (में)"
    ],
    [
     "**कर्मधारय**",
     "विशेषण–विशेष्य या उपमान–उपमेय",
     "नीलकमल, **नीलगगन**, महात्मा, चंद्रमुख, कमलनयन, परमेश्वर"
    ],
    [
     "**द्विगु**",
     "पहला पद संख्यावाचक",
     "**त्रिफला**, चौराहा, नवरात्र, सप्ताह, त्रिलोक, पंचवटी, शताब्दी"
    ],
    [
     "**द्वंद्व**",
     "दोनों पद प्रधान ('और/या')",
     "माता-पिता, राम-लक्ष्मण, पाप-पुण्य, दाल-रोटी, सुख-दुःख"
    ],
    [
     "**बहुव्रीहि**",
     "कोई तीसरा अर्थ प्रधान",
     "दशानन (रावण), लंबोदर (गणेश), नीलकंठ (शिव), चक्रपाणि (विष्णु), पीतांबर (कृष्ण), गजानन"
    ],
    "! Number-words that are **बहुव्रीहि**, not द्विगु, when they mean a deity: **त्रिलोचन, चतुर्भुज, चतुरानन, पंचानन, दशानन**.",
    "! **नीलकंठ, पीतांबर, चक्रपाणि**: विग्रह 'नीला है जो कंठ' ⇒ कर्मधारय; 'नीला है कंठ जिसका (शिव)' ⇒ **बहुव्रीहि** — परीक्षा में विशेष अर्थ होने पर बहुव्रीहि चुनें."
   ]
  ],
  [
   "Hindi",
   "उपसर्ग, प्रत्यय, कारक",
   [
    "★ **उपसर्ग** (शब्द के आरंभ में): संस्कृत के **22** — अति (अत्यधिक), अधि (अधिकार), अपि (अपितु), दुस् (दुस्साहस), निस् (निष्काम), अनु (अनुज), अप (अपमान), अभि (अभिमान), अव (अवगुण), आ (आजन्म), उत् (उत्थान), उप (उपकार), दुर् (दुर्जन), नि (निबंध), निर् (निर्धन), परा (पराजय), परि (परिक्रमा), प्र (प्रगति), प्रति (प्रतिदिन), वि (विज्ञान), सम् (संयोग), सु (सुपुत्र). हिंदी: अ, अन (अनपढ़), अध (अधमरा), उन (उन्नीस), कु (कुपुत्र), भर (भरपेट). उर्दू: बे, ला, ना, गैर, बद, हम, कम, खुश.",
    "★ **प्रत्यय** (शब्द के अंत में): **कृत्** — धातु के बाद (पढ़ + आई = पढ़ाई, लिख + आवट = लिखावट, **तैर + आक = तैराक**, भूल + अक्कड़ = भुलक्कड़); **तद्धित** — संज्ञा/विशेषण के बाद (मानव + ता = मानवता, लड़का + पन = लड़कपन, मीठा + आस = मिठास, धन + वान = धनवान, समाज + इक = सामाजिक, भारत + ईय = भारतीय).",
    [
     "कारक",
     "विभक्ति",
     "उदाहरण"
    ],
    [
     "कर्ता",
     "ने",
     "**राम ने** पत्र लिखा"
    ],
    [
     "कर्म",
     "को",
     "मोहन **को** बुलाओ"
    ],
    [
     "**करण**",
     "से, के द्वारा (साधन)",
     "**कलम से** लिखता है"
    ],
    [
     "सम्प्रदान",
     "को, के लिए (देना)",
     "**गरीबों को** दान दो"
    ],
    [
     "**अपादान**",
     "से (अलग होना, तुलना, डर)",
     "**पेड़ से** पत्ता गिरा; गंगा हिमालय **से** निकलती है"
    ],
    [
     "संबंध",
     "का, के, की, रा, रे, री",
     "राम **का** घर"
    ],
    [
     "अधिकरण",
     "में, पर",
     "छत **पर**, घर **में**"
    ],
    [
     "संबोधन",
     "हे, अरे, ओ",
     "**हे** प्रभु!"
    ],
    "! 'से' दो कारकों में: **साधन** ⇒ करण; **अलगाव** ⇒ अपादान. कारक **8** होते हैं."
   ]
  ],
  [
   "Hindi",
   "Questions likely in the exam",
   [
    "Q. 'नायक' का संधि-विच्छेद? → **नै + अक (अयादि)**",
    "Q. 'भवन' का संधि-विच्छेद? → **भो + अन**",
    "Q. 'सदैव' का संधि-विच्छेद? → **सदा + एव (वृद्धि)**",
    "Q. 'परोपकार' का संधि-विच्छेद? → **पर + उपकार (गुण)**",
    "Q. 'गिरीश' का संधि-विच्छेद? → **गिरि + ईश (दीर्घ)**",
    "Q. 'सन्मार्ग' का संधि-विच्छेद? → **सत् + मार्ग (व्यंजन)**",
    "Q. 'इत्यादि' में कौन-सी संधि? → **यण्**",
    "Q. 'निश्चल' में कौन-सी संधि? → **विसर्ग**",
    "Q. 'पुस्तकालय' में समास? → **तत्पुरुष**",
    "Q. 'त्रिफला' में समास? → **द्विगु**",
    "Q. 'प्रत्यक्ष' में समास? → **अव्ययीभाव**",
    "Q. 'दशानन' में समास? → **बहुव्रीहि**",
    "Q. 'माता-पिता' में समास? → **द्वंद्व**",
    "Q. 'नीलकमल' में समास? → **कर्मधारय**",
    "Q. 'अत्यधिक' में उपसर्ग? → **अति**",
    "Q. 'सामाजिक' में प्रत्यय? → **इक (तद्धित)**",
    "Q. 'पेड़ से पत्ता गिरा' — कारक? → **अपादान**",
    "Q. 'कलम से लिखता है' — कारक? → **करण**",
    "Q. हिंदी में कारक कितने हैं? → **8**"
   ]
  ],
  [
   "Rajasthan GK",
   "Mixed revision box",
   [
    "★ **Gaurishankar Hirachand Ojha** — historian of Rajputana (*Rajputana ka Itihas*, *Bharatiya Prachin Lipimala*). **Shekhawati** is named after **Rao Shekha** (Kachhwaha).",
    "★ **Rana Kumbha** built **32 of Mewar's 84 forts** (Kumbhalgarh the chief). **Taragarh (Ajmer)** — 'Gibraltar of the East'.",
    "★ **Gangajali**: two giant silver urns made for **Sawai Madho Singh II's 1902 England trip** — **City Palace, Jaipur**. Albert Hall Museum — **Samuel Swinton Jacob**; Jal Mahal — **Man Sagar lake**.",
    "★ Rajasthan is **1st in wool**; **Jaipur** is a world centre for **emerald** cutting; **Hindustan Zinc** HQ **Udaipur**; Sambhar salt by **solar evaporation** of brine. **Rajasthan Royals** won the **first IPL (2008)**.",
    "Chambal dams in order: Gandhi Sagar (MP) → **Rana Pratap Sagar** → **Jawahar Sagar** → **Kota Barrage** (irrigation canals). Bhil village = **pal**; Pabuji's main temple — **Kolu (Phalodi)**; Sunehri Kothi — **Tonk**.",
    "Revision (technical): higher PWM switching frequency ⇒ harmonics move up (easier filtering) but **switching losses rise**; zone 3 of distance relay = remote back-up; interrupting capacitive current is hard (restrike)."
   ]
  ]
 ]
});
