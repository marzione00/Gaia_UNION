---
id: m09
titolo: The decay of methane
sottotitolo: From the lifetime to the prediction of a uniform concentration
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: methane; lifetime of a gas; false positive
fonti: register of the traces of {{colonia}}, notes of modelling; Book of the galaxy, chapter “Searching for life on Mars”, section Methane
c-albp: 100*albedo
---

The arch of rock on the rim of the crater shelters the platform of the sessions of calculation from the solar wind, and the behaviour of a gas with no sources is derived there.

## What is demonstrated {#enunciato}

| Element | Content |
|---|---|
| hypothesis | the velocity of destruction is proportional to the concentration |
| thesis | the concentration decreases in an exponential way |
| consequence | with a lifetime of 300 years the methane is almost uniform and almost constant |
| use | to compare the prediction with the measurements |

The third row is the prediction that the measurements contradict, and the contradiction is what makes the demonstration useful.

## The steps {#passi}

If the velocity of destruction is proportional to the concentration,

$$\frac{\mathrm dc}{\mathrm dt}=-\frac{c}{\tau}$$

where $\tau$ is the lifetime. Separating the variables and integrating one obtains

$$c(t)=c_0\,\mathrm e^{-t/\tau}$$

that is, an exponential decrease.

| Step | Content |
|---|---|
| 1 | the destruction happens by photolysis and oxidation, proportional to the concentration |
| 2 | separation of the variables, $\mathrm dc/c=-\mathrm dt/\tau$ |
| 3 | integration, $\ln(c/c_0)=-t/\tau$ |
| 4 | exponentiation, $c=c_0\mathrm e^{-t/\tau}$ |

The first step is the physical hypothesis, and the other three are mathematical passages that add no assumptions.

| Quantity derived | Expression | Value with $\tau=300$ years |
|---|---|---|
| residual fraction after $\tau$ | $1/\mathrm e$ | 0.368 |
| time of halving | $\tau\ln2$ | 208 years |
| fraction lost in a year | $1-\mathrm e^{-1/\tau}$ | 0.0033 |

The last row is the decisive number, because a loss of 0.33 per cent a year makes the methane an almost stable gas over the times of an observation.

## The prediction {#previsione}

| Quantity | Value | Consequence |
|---|---|---|
| lifetime | 300 years | the gas persists for centuries |
| time of global mixing | months | the gas distributes itself over the whole planet |
| ratio between the two | about 1,000 | the concentration is almost uniform |

The last row is the prediction: a gas that lives a thousand times longer than the time of mixing should have the same concentration everywhere.

| Initial concentration | After 300 years | After 1,000 years |
|---|---|---|
| 10 parts per billion | 3.68 | 0.36 |
| 21 | 7.73 | 0.75 |
| 0.41 | 0.151 | 0.015 |

The second row starts from the peak measured in June 2019, and shows that after three centuries more of it than the present background would still remain.

## The comparison with the measurements {#confronto}

| Observation | Compatible with the prediction |
|---|---|
| background of 0.41 parts per billion at Gale | yes, if a source exists that maintains it |
| limit of 0.02 from orbit | no, it contradicts the background measured |
| seasonal variation repeated | no, it requires a variable source or sink |
| peaks that disappear in weeks | no, it requires a far more rapid sink |

The last three rows are incompatible with the model, and the register of the traces notes that the demonstration serves precisely to make the extent of the contradiction measurable.

| Quantity required in order to explain the disappearance of a peak | Value |
|---|---|
| apparent lifetime | a few weeks |
| ratio with the atmospheric lifetime | about 1 to 3,000 |
| consequence | an unknown sink, at least a thousand times more rapid |

The last row is the requirement that no known mechanism satisfies, and the demonstration quantifies it starting from the hypothesis of proportionality alone.

## Where the demonstration halts {#limiti}

| Fact | Consequence |
|---|---|
| it assumes a destruction proportional to the concentration | a reaction of a different order would give another law |
| it assumes rapid mixing | it does not hold in the nocturnal boundary layer |
| it does not describe the sources | the background requires a continuous source |
| it does not explain the stratification | a model of the boundary layer is needed |

The second row is the limitation that the explanation proposed in 2021 exploits, because at night the air near the ground does not mix with the rest of the atmosphere.

| Regime | Mixing | Validity of the model |
|---|---|---|
| free atmosphere | rapid, months | good |
| nocturnal boundary layer | absent | null |
| transition at dawn | rapid, hours | partial |

The last row describes the moment at which the Trace Gas Orbiter measures, and the register of the traces notes that precisely that coincidence makes the two sets of measurements difficult to compare.

## The balance with a source {#sorgente}

If besides the destruction a constant source $S$ exists, the equation becomes

$$\frac{\mathrm dc}{\mathrm dt}=S-\frac{c}{\tau}$$

and the concentration tends to a stationary value $c_\infty=S\tau$ instead of vanishing.

| Quantity | Expression | Meaning |
|---|---|---|
| stationary value | $S\tau$ | concentration of equilibrium |
| time to approach it | some $\tau$ | centuries, on Mars |
| effect of doubling the source | it doubles $c_\infty$ | direct proportionality |
| effect of halving the lifetime | it halves $c_\infty$ | the same |

The second row is the reason why a source switched on recently would not yet produce the stationary value, and the register of the traces uses it in order to discuss the hypothesis of the peaks.

| Source | Stationary value with $\tau=300$ years |
|---|---|
| 12 tonnes a year | 0.41 parts per billion |
| 24 | 0.82 |
| 6 | 0.21 |
| 120 | 4.1 |

The first row is the case measured at Gale, and the last shows that a background ten times greater would require a source ten times larger, still modest in absolute terms.

## The case of an intermittent source {#intermittente}

| Situation | Behaviour foreseen |
|---|---|
| source switched on for a year, then switched off | peak that decays with $\tau$, that is, centuries |
| annual periodic source | oscillation of an amplitude reduced by the ratio between the period and $\tau$ |
| periodic source with a period equal to $\tau$ | wide oscillation |

The second row is the prediction that contradicts the measurements, because with a period of one Martian year and a lifetime of three hundred years the oscillation expected is worth less than one per cent of the mean value.

| Quantity | Value foreseen | Value observed |
|---|---|---|
| relative amplitude of the annual oscillation | below one per cent | about a hundred and seventy per cent |
| ratio between the two | not applicable | more than a hundred |

The last row quantifies the contradiction, and the register of the traces notes that it holds whatever the nature of the source: it depends only on the lifetime and on the period.

| Way out | Content |
|---|---|
| lifetime much smaller than 300 years | it requires an unknown sink |
| concentration not representative of the atmosphere | it requires a stratification of a factor of twenty |
| measurements affected by an instrumental effect | it requires a seasonal systematic error |

The three rows are the only logical alternatives, and none of the three has been demonstrated.

## A numerical check {#controllo}

| Time | Concentration calculated | Residual fraction |
|---|---|---|
| 0 | 10.00 parts per billion | 1.000 |
| 100 years | 7.17 | 0.717 |
| 208 | 5.00 | 0.500 |
| 300 | 3.68 | 0.368 |
| 600 | 1.35 | 0.135 |
| 1,000 | 0.36 | 0.036 |

The third row is the time of halving, and the fourth the lifetime: the two quantities differ by a factor of 1.44 and confusing them is the most common error in the exercises.

| Quantity | Expression | Value |
|---|---|---|
| ratio between lifetime and time of halving | $1/\ln2$ | 1.443 |
| residual fraction after two lifetimes | $\mathrm e^{-2}$ | 0.135 |
| residual fraction after three | $\mathrm e^{-3}$ | 0.050 |

The last row shows that after three lifetimes five per cent remains, and the register of the traces uses this rule in order to estimate rapidly when a source that has been switched off becomes undetectable.

## Questions {#esercizi}

::: esercizio The residual fraction [base]
Calculate the fraction of methane that remains after a time equal to the lifetime.
>>> soluzione
$c/c_0=\mathrm e^{-1}=0.368$, that is, about 37 per cent.
:::

::: esercizio The peak of 2019 [medio]
Calculate how much would remain of the peak of 21 parts per billion after three hundred years.
>>> soluzione
$21\cdot\mathrm e^{-1}=7.73$ parts per billion, that is, still nineteen times the background measured.
:::

::: esercizio The unknown sink [avanzato]
How rapid would a sink have to be that makes a peak disappear in a few weeks?
>>> soluzione
If a peak falls by a factor e in about three weeks, the apparent lifetime is worth about 0.06 years, against the 300 years of the known atmospheric chemistry: the ratio is about 1 to 5,000. The sink would therefore have to be thousands of times more rapid than the photolysis and the oxidation, act only near the ground, otherwise the background itself could not maintain itself, and leave the other species measured intact, otherwise its effects on the balance of the gases would be seen. No mechanism with these three properties has been reproduced in the laboratory, and this is the reason why part of the community considers the peaks a problem of measurement instead of an atmospheric phenomenon.
:::

## Sources {#fonti}

Register of the traces of {{colonia}}, notes of modelling of the fifth season. C. R. Webster et al., Day-night differences in Mars methane suggest nighttime containment at Gale crater, Astronomy and Astrophysics, 2021. Book of the galaxy, chapter “Searching for life on Mars”, section Methane.
