---
id: m09
titolo: Three solubility formulas
sottotitolo: In an abandoned outpost of {{pianeta}}, Sunniva Bakke derives the general formula that links solubility and solubility product, the exact solution of the common ion effect with the limit within which the approximation holds, and the growth in the solubility of a salt of a weak acid when the water becomes acidic
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: solubility product; molar solubility; common-ion effect; solubility and acidity; orders of magnitude
fonti: D. C. Harris, Quantitative Chemical Analysis, 9th edition, Freeman, 2015, chapters 6 and 8; W. Stumm, J. J. Morgan, Aquatic Chemistry, 3rd edition, Wiley, 1996, chapter 7; Book of the galaxy, chapter “Solubility and heterogeneous equilibrium”, sections “From the solubility product to the solubility”, “The common ion effect” and “Solubility and acids”
---
## The outpost’s blackboard {#avamposto}

A dust storm forces Sunniva Bakke and Iker Olabarria to stop for the night in an abandoned outpost, a pressurised cabin used in the colony’s first years for prospecting. A blackboard has been left on one wall. Iker confesses that his students learn the formulas $s^2$ and $4s^3$ by heart without understanding where they come from, and that they get stuck in front of a salt with a different formula. Sunniva picks up the chalk.

## The general formula {#generale}

Consider a salt $\mathrm{A}_x\mathrm{B}_y$, which on dissolving releases $x$ cations and $y$ anions:

$$\mathrm{A}_x\mathrm{B}_y\mathrm{(s)} \rightleftharpoons x\,\mathrm{A} + y\,\mathrm{B} .$$

If $s$ moles per litre of it dissolve in pure water, the concentrations of the ions are $[\mathrm{A}] = xs$ and $[\mathrm{B}] = ys$. The solubility product, by definition, is

$$K_{\mathrm{sp}} = [\mathrm{A}]^x[\mathrm{B}]^y = (xs)^x(ys)^y = x^x\,y^y\,s^{x+y} ,$$

from which

$$s = \left(\frac{K_{\mathrm{sp}}}{x^x\,y^y}\right)^{1/(x+y)} .$$

For silver chloride, $x = y = 1$, the coefficient is 1 and the exponent $1/2$. For calcium fluoride, $x = 1$ and $y = 2$, the coefficient is $1 \cdot 4 = 4$ and the exponent $1/3$. For calcium phosphate, $x = 3$ and $y = 2$, the coefficient is $27 \cdot 4 = 108$ and the exponent $1/5$. The formulas to remember are all cases of the same one.

## The consequence for the comparison {#confronto}

The general formula also explains why the solubility products of different salts are not compared directly. The solubility is the root of order $x + y$ of the solubility product, divided by a coefficient. Two salts with the same $x + y$ are ordered like their solubility products, apart from the coefficient; two salts with a different $x + y$ can reverse the order, because a cube root of a small number is much larger than a square root of the same number.

## The common ion, exactly {#esatto}

In the module on the common ion effect the solubility of silver chloride in a chloride solution $c$ was calculated as $K_{\mathrm{sp}}/c$, neglecting the chloride brought by the salt itself. Sunniva shows the exact calculation. The total chloride is $c + s$, the silver is $s$, and so

$$s\,(c + s) = K_{\mathrm{sp}} , \qquad s = \frac{-c + \sqrt{c^2 + 4K_{\mathrm{sp}}}}{2} .$$

If $c$ is much larger than $s$, the root can be approximated and one finds $s \approx K_{\mathrm{sp}}/c$ again. For $c = 1.0\cdot10^{-3}$ M the two formulas give the same result, $1.77\cdot10^{-7}$, to within one part in a thousand. For $c = 1.0\cdot10^{-5}$ M, on the other hand, of the same order as the solubility in pure water, the approximate formula gives $1.77\cdot10^{-5}$ and the exact one $9.2\cdot10^{-6}$: the approximation is wrong by ninety per cent. The practical rule is that the approximation holds when the concentration of the common ion is at least ten times the solubility found.

## The acid and the fluoride {#acido}

Finally Sunniva shows how acidity changes the solubility of a salt whose anion is the base of a weak acid. Calcium fluoride releases fluoride ions, which partly bind to hydrogen ions to form hydrofluoric acid, with an acidity constant $K_a \approx 6.8\cdot10^{-4}$:

$$\mathrm{HF \rightleftharpoons H^+ + F^-} , \qquad K_a = \frac{[\mathrm{H^+}][\mathrm{F^-}]}{[\mathrm{HF}]} .$$

The total dissolved fluorine is the sum of the free fluoride and of the acid, $[\mathrm{F^-}] + [\mathrm{HF}] = [\mathrm{F^-}](1 + [\mathrm{H^+}]/K_a)$. The balance of the dissolution says that the total fluorine is twice the calcium, $2s$. Therefore $[\mathrm{F^-}] = 2s/(1 + [\mathrm{H^+}]/K_a)$, and substituting in the solubility product,

$$K_{\mathrm{sp}} = s \left(\frac{2s}{1 + [\mathrm{H^+}]/K_a}\right)^2 , \qquad s = \sqrt[3]{\frac{K_{\mathrm{sp}}}{4}\left(1 + \frac{[\mathrm{H^+}]}{K_a}\right)^2} .$$

In neutral water the factor in brackets is almost one, and one finds the solubility in pure water again, $2.05\cdot10^{-4}$. At a pH of 3, the factor is about 2.5, and the solubility almost doubles; at a pH of 2 it is about 16, and the solubility grows more than six times. For silver chloride, whose anion does not bind to hydrogen, the factor stays one at every acidity.

## The separation in a formula {#separazione}

Iker asks for one last formula, the one that says whether two ions can be separated by fractional precipitation. Sunniva takes two anions, X and Y, with initial concentrations $c_X$ and $c_Y$, which form two salts with silver, AgX and $\mathrm{Ag_2Y}$. The first begins to precipitate when $[\mathrm{Ag^+}] = K_X/c_X$; the second when $[\mathrm{Ag^+}]^2 c_Y = K_Y$, that is, when $[\mathrm{Ag^+}] = \sqrt{K_Y/c_Y}$. At that instant, the fraction of the anion X left in solution is

$$f = \frac{[\mathrm{X}]}{c_X} = \frac{K_X}{c_X\,\sqrt{K_Y/c_Y}} .$$

For Mohr’s method, with 0.010 M chloride and 0.0050 M chromate, one obtains $f \approx 1.2\cdot10^{-3}$: when silver chromate begins to colour the solution, a little over a thousandth of the chloride is left in solution. The separation is considered good when $f$ is smaller than a thousandth, that is, when more than 99.9 per cent of the first ion has precipitated before the second begins. The formula also shows how to improve it: when the concentration of the indicator $c_Y$ is increased, the second salt begins earlier, and $f$ grows; when it is decreased, it begins later, and $f$ decreases, but the colour becomes harder to see. Mohr’s method uses a compromise between the two needs, and the blank corrects the error that is left.

## What the proof required {#richiesto}

The three formulas use only the definition of the solubility product, the balance of the moles that dissolve and, for the last, the acidity constant. The approximations are declared: in the common ion the contribution of the salt is neglected, in the acid ion pairs and activities are neglected. Before setting off again, Iker copies the blackboard into his notebook: he will use it to show his students that behind every formula to be learnt there is a single definition.

## Questions {#esercizi}

::: esercizio Calcium phosphate [avanzato]
Calculate the molar solubility of calcium phosphate, $K_{\mathrm{sp}} = 2.07\cdot10^{-33}$, in pure water, neglecting the reaction of phosphate with water.
>>> soluzione
$s = (2.07\cdot10^{-33}/108)^{1/5} \approx 1.1\cdot10^{-7}$ moles per litre.
:::

::: esercizio The exact calculation [avanzato]
Calculate with the exact formula the solubility of silver chloride in a $5.0\cdot10^{-5}$ M solution of sodium chloride, and compare it with the approximate one.
>>> soluzione
$s = (-5.0\cdot10^{-5} + \sqrt{2.5\cdot10^{-9} + 7.08\cdot10^{-10}})/2 \approx 3.3\cdot10^{-6}$ moles per litre; the approximation gives $3.5\cdot10^{-6}$, about seven per cent more.
:::

::: esercizio The separation [avanzato]
With the separation formula, calculate the fraction of chloride left when silver chromate begins, with 0.010 M chloride and 0.0020 M chromate.
>>> soluzione
$f = 1.77\cdot10^{-10}/(0.010 \times \sqrt{1.12\cdot10^{-12}/0.0020}) \approx 1.77\cdot10^{-10}/(0.010 \times 2.37\cdot10^{-5}) \approx 7.5\cdot10^{-4}$: less than a thousandth.
:::
