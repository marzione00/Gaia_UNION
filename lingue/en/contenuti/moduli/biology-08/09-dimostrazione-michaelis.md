---
id: m09
titolo: Deriving the Michaelis-Menten equation
sottotitolo: From the scheme with three constants to the curve, step by step
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: Michaelis-Menten equation; turnover number; catalytic efficiency; enzyme
fonti: L. Michaelis, M. L. Menten, Biochemische Zeitschrift 49, 333 (1913); G. E. Briggs, J. B. S. Haldane, Biochemical Journal 19, 338 (1925); Book of the galaxy, chapter “Energy, enzymes and catalysis”, section “The kinetics of Michaelis and Menten”
c-gr: g/9.81
---

The crystal deposit west of {{colonia}} is the place where Nadiya Kovalenko gives the demonstration, because the classes arrive tired from the walk and stand still to listen.

The derivation takes up a page and deserves to be followed in full, because its hypotheses come back in every application.

## The scheme {#schema}

The enzyme binds the substrate and forms a complex, which can come apart or turn into the product.

$$\mathrm{E} + \mathrm{S} \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} \mathrm{ES} \overset{k_2}{\longrightarrow} \mathrm{E} + \mathrm{P}$$

Three constants govern the system: association, dissociation and catalysis.

The quantity to be calculated is the initial rate, that is, the rate of formation of the product when the product is still absent and the substrate is still at its initial concentration.

$$v = k_2 [\mathrm{ES}]$$

The problem is that the concentration of the complex is unknown.

## The steady-state hypothesis {#stazionario}

Michaelis and Menten assumed a rapid equilibrium between enzyme and substrate; in 1925 George Briggs and John Haldane showed that a weaker hypothesis is enough, the steady state.

The concentration of the complex stays constant during the measurement, because its formation and its disappearance balance.

$$\frac{d[\mathrm{ES}]}{dt} = k_1 [\mathrm{E}][\mathrm{S}] - k_{-1}[\mathrm{ES}] - k_2[\mathrm{ES}] = 0$$

The hypothesis holds when the concentration of enzyme is much smaller than that of substrate, which is always the case in the experiments.

## The calculation {#conto}

From the steady-state condition:

$$k_1 [\mathrm{E}][\mathrm{S}] = (k_{-1} + k_2)[\mathrm{ES}]$$

$$[\mathrm{ES}] = \frac{k_1 [\mathrm{E}][\mathrm{S}]}{k_{-1} + k_2} = \frac{[\mathrm{E}][\mathrm{S}]}{K_m} ,$$

where the **Michaelis constant** has been defined as

$$K_m = \frac{k_{-1} + k_2}{k_1} .$$

The concentration of free enzyme follows from the mass balance, because the total enzyme is divided between free and bound.

$$[\mathrm{E}]_{\text{tot}} = [\mathrm{E}] + [\mathrm{ES}] \quad \Longrightarrow \quad [\mathrm{E}] = [\mathrm{E}]_{\text{tot}} - [\mathrm{ES}]$$

Substituting:

$$[\mathrm{ES}] = \frac{([\mathrm{E}]_{\text{tot}} - [\mathrm{ES}])[\mathrm{S}]}{K_m}$$

$$K_m [\mathrm{ES}] + [\mathrm{ES}][\mathrm{S}] = [\mathrm{E}]_{\text{tot}}[\mathrm{S}]$$

$$[\mathrm{ES}] = \frac{[\mathrm{E}]_{\text{tot}}[\mathrm{S}]}{K_m + [\mathrm{S}]}$$

Multiplying by the catalytic constant one obtains the rate:

$$v = \frac{k_2 [\mathrm{E}]_{\text{tot}}[\mathrm{S}]}{K_m + [\mathrm{S}]} = \frac{V_{\max}[\mathrm{S}]}{K_m + [\mathrm{S}]} ,$$

with $V_{\max} = k_2 [\mathrm{E}]_{\text{tot}}$.

The derivation is finished, and it is worth rereading its hypotheses.

## What the hypotheses exclude {#ipotesi}

| Hypothesis | When it fails | Consequence |
|---|---|---|
| enzyme much less concentrated than the substrate | abundant enzymes, such as rubisco in vivo | the steady state does not hold |
| product absent | prolonged measurement | the product inhibits or the reverse reaction counts |
| a single substrate | almost all real enzymes | two-substrate equations are needed |
| a single active site per molecule | allosteric enzymes | the curve becomes sigmoid |
| no cooperativity | haemoglobin, regulated enzymes | the Hill equation is needed |

The fourth and the fifth row describe the most important case in biology: an enzyme with several sites that influence one another gives an S-shaped curve instead of a hyperbola, and the slope of that curve is what makes fine regulation possible.

## The two meanings of the constant {#significati}

The Michaelis constant has two interpretations, and confusing them is a common mistake.

**First meaning, always valid.** It is the concentration of substrate at which the rate is half of the maximum.

**Second meaning, valid only in a particular case.** It is the dissociation constant of the complex, that is, a measure of the affinity.

The second meaning holds only when catalysis is slow compared with dissociation, that is, when $k_2 \ll k_{-1}$, because then the constant reduces to the ratio between dissociation and association.

| Regime | Km equals | Interpretation |
|---|---|---|
| k₂ much smaller than k₋₁ | k₋₁/k₁ | true affinity |
| k₂ comparable with k₋₁ | (k₋₁+k₂)/k₁ | no simple interpretation |
| k₂ much larger than k₋₁ | k₂/k₁ | depends on the catalysis instead of on the affinity |

The last row describes the almost perfect enzymes, where almost every complex formed proceeds to catalysis: for them the Michaelis constant measures the rate of association instead of the affinity.

Kovalenko closes the demonstration with this point, because it is the one that distinguishes those who have understood the derivation from those who have learned the formula.

## The curve seen in the reciprocals {#reciproci}

The hyperbolic form makes it difficult to estimate the two parameters by eye, and for a century the practice was to linearise.

Taking the reciprocals of both sides:

$$\frac{1}{v} = \frac{K_m}{V_{\max}} \cdot \frac{1}{[\mathrm{S}]} + \frac{1}{V_{\max}}$$

The relation is a straight line in the reciprocal variables, with an intercept equal to the reciprocal of the maximum and a slope equal to the ratio between constant and maximum.

| Quantity | How it is read |
|---|---|
| Vmax | reciprocal of the intercept on the vertical axis |
| Km | reciprocal of the intercept on the horizontal axis, with the sign changed |
| Km/Vmax | slope |

The second row deserves attention: the intercept on the horizontal axis is minus one divided by the constant, so the line cuts the axis to the left of the origin.

The main usefulness of the representation concerns inhibitors, because the two types produce families of lines that can be told apart at sight.

| Type of inhibition | Behaviour of the lines |
|---|---|
| competitive | same vertical intercept, different slopes |
| non-competitive | same horizontal intercept, different slopes and vertical intercepts |
| uncompetitive | parallel lines |

The third row introduces a case that the chapter leaves aside. An uncompetitive inhibitor binds only to the enzyme-substrate complex, so it lowers the maximum and the constant together, leaving their ratio unchanged.

The statistical flaw of the linearisation is known and serious: the reciprocal of a small rate is large, and so is its error, so the points at low concentration, already the least accurate, dominate the fit of the line.

| Point | measured v | Error on v | 1/v | Error on 1/v |
|---|---|---|---|---|
| low concentration | 1.0 ± 0.1 | 10% | 1.00 | 0.10 |
| high concentration | 9.0 ± 0.1 | 1.1% | 0.111 | 0.0012 |

The error on the reciprocal of the first point is eighty times that of the second, so a line fitted without weights is determined almost by that point alone.

Current practice fits the curve directly to the data with a numerical method, and uses the reciprocals only for the visual diagnosis of the type of inhibition.

## Questions {#esercizi}

::: esercizio The definition of the constant [base]
Write the Michaelis constant as a function of the three rate constants.
>>> soluzione
$K_m = (k_{-1} + k_2)/k_1$, that is, the sum of the two constants of disappearance of the complex divided by that of formation.
:::

::: esercizio When the constant measures the affinity [medio]
In which regime does the Michaelis constant coincide with the dissociation constant of the complex?
>>> soluzione
When the catalytic constant is much smaller than that of dissociation, because then the sum in the numerator reduces to the dissociation alone and the constant becomes the ratio between dissociation and association, that is, the dissociation constant of the complex.
:::

::: esercizio The limit of the steady state [avanzato]
What happens to the derivation when the concentration of enzyme is comparable with that of substrate, and how is it corrected?
>>> soluzione
The steady-state hypothesis fails, because an appreciable fraction of the substrate is bound to the enzyme instead of free, so the concentration of free substrate differs from the total one and the mass balance has to be written for the substrate as well.
:::
