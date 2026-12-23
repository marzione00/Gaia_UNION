---
id: m18
titolo: What a rate does not say
sottotitolo: Six limits of the method, in order of seriousness
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: mutation rate; mutation; Poisson distribution; error threshold; advantageous mutation
fonti: Report of the programme, sixth season; M. Lynch, Trends in Genetics 26, 345 (2010); Book of the galaxy, chapter “Mutations and the error threshold”, section “Limits of the method”
c-gr: g/9.81
---

The inselberg north of the trench is an isolated relief that stayed standing while the plain around it was lowered, and Ivana Prelec uses it as the image of a datum that remains while its context disappears.

The module lists the limits of the method in the order in which the programme considers them serious.

## First limit: the marker sees little {#marcatore}

A rate measured with a marker detects only the mutations that inactivate it.

| Type of mutation | Detected by the marker |
|---|---|
| nonsense | yes |
| frame shift | yes |
| missense in a critical position | yes |
| missense elsewhere | no |
| synonymous | no |
| in regions outside the gene | no |

The correction requires the mutants to be sequenced and an estimate of what fraction of all the possible mutations is inactivating, an operation that introduces an uncertainty of its own.

| Quantity | Value | Uncertainty |
|---|---|---|
| inactivating fraction estimated | 28% | ±6 points |
| corrected rate | 2.5×10⁻¹¹ | ±0.6×10⁻¹¹ |

The uncertainty of twenty per cent on the absolute rate makes the ratios between measurements comparable and the value in itself unreliable.

## Second limit: the state of the culture {#stato}

A rate measured on dormant cultures and one measured on growing cultures answer different questions.

| State | What is measured |
|---|---|
| dormant | accumulation of damage without complete repair |
| in slow growth | balance between damage, repair and replication |
| in rapid growth | replication errors, damage negligible |

The three rows produce different values for the same strain, and the season report requires every datum to state the state.

## Third limit: the dose is not uniform {#uniforme}

The dose measured by a dosimeter is an average over a volume, while the damage depends on the microscopic distribution of the energy.

| Type of radiation | Energy deposited per micrometre | Effect per unit of dose |
|---|---|---|
| gamma rays | low | reference |
| protons | low | similar |
| heavy particles | high | 1.5-3 times greater |

The third row means that two exposures with the same dose can produce very different effects, and the programme corrects for it by using the track dosimeters to estimate the composition.

## Fourth limit: the advantageous fraction cannot be measured {#vantaggiose}

The method of the marker counts the mutations that inactivate a gene, that is, by construction the harmful ones.

| Category | Measurable with the present method |
|---|---|
| lethal | no, the cells do not grow |
| harmful in the marker | yes |
| neutral | no |
| advantageous | no |

Advantageous mutations are measured only with long-duration evolution experiments, like the one in the mine, which require years.

## Fifth limit: one species alone {#specie}

All the measurements of the programme use one control bacterium and its derivatives.

| Quantity | Varies between species by |
|---|---|
| spontaneous rate | eight orders of magnitude |
| doubling dose | two orders |
| yield of breaks per gray | less than a factor of two |

The third row is the only quantity that is almost universal, because it depends on the physics of the interaction instead of on biology, and the programme uses it as a bridge for extending the results to other organisms.

## Sixth limit: time {#tempo}

An exposure of thirty days measures the effect of a dose accumulated in thirty days, and a real organism would be exposed for centuries.

| Duration | Dose at the surface | Feasible in the shafts |
|---|---|---|
| 30 days | 12.6 mGy | yes |
| 1 local year | 143 mGy | yes |
| 10 local years | 1.43 Gy | with difficulty |
| 100 local years | 14.3 Gy | no |

The fourth row describes the condition that interests astrobiology and that no experiment can reproduce in a useful time, and the season report notes that the only way left is linear extrapolation, justified by the absence of a threshold and of saturation in the range measured.

## The ranking {#graduatoria}

| Limit | Seriousness | Why |
|---|---|---|
| advantageous fraction not measured | greatest | it concerns half of the question |
| time | high | no experiment overcomes it |
| the marker sees little | high | corrected, with an uncertainty of 20% |
| one species alone | medium | mitigated by the universal yield |
| the state of the culture | low | solved by reporting the state |
| the dose is not uniform | low | corrected by the track dosimeters |

The last two rows are classified as low because the programme has solved them with procedures, while the first three remain open.

The notebook of the substitutions notes that the first row was absent from the ranking of the first three seasons, and that it entered it when the experiment in the mine showed how much the adaptation depends on advantageous mutations.

## How the programme lives with the limits {#convivere}

For each of the six limits the report states the procedure adopted, telling correction apart from declaration.

| Limit | Procedure adopted | Type |
|---|---|---|
| the marker sees little | correction for the inactivating fraction | correction |
| the state of the culture | reported beside every datum | declaration |
| the dose is not uniform | composition measured with track dosimeters | correction |
| advantageous fraction | separate long-duration experiments | alternative measurement |
| one species alone | yield per gray as a bridge | partial correction |
| time | linear extrapolation declared | declaration |

The third column is the one that the notebook of the substitutions considers decisive: a limit that is corrected changes the numbers, one that is declared changes only the way of reading them.

| Type of procedure | Effect on the datum published |
|---|---|
| correction | the value changes, the uncertainty grows |
| declaration | the value stays, its meaning narrows |
| alternative measurement | a different datum is added |

The second row describes the most frequent choice, and the notebook defends it with an argument of method: correcting a datum for an effect that has not been measured means replacing a known uncertainty with an unknown one.

| Example | Correction possible | Choice of the programme |
|---|---|---|
| extrapolation to centuries | multiply by a factor of repair | declare the assumption |
| one species alone | apply a conversion factor between species | use the yield per gray |
| state of the culture | normalise to a reference state | report the state |

In the three rows the central column describes what the literature often does, and the third what the programme prefers.

The difference concerns the destination rather than the rigour. A correction serves whoever has to use a number, a declaration whoever has to compare it with his own, and the programme works for the second kind of reader.

## Questions {#esercizi}

::: esercizio The absolute value [base]
Why is the absolute rate less reliable than the ratios between measurements?
>>> soluzione
Because the absolute value depends on the estimate of the fraction of inactivating mutations, uncertain by twenty per cent, while in the ratios between measurements made with the same marker that estimate cancels out.
:::

::: esercizio The universal yield [medio]
Why does the yield of breaks per gray vary little between species?
>>> soluzione
Because it depends on the physical interaction between radiation and DNA, that is, on the quantity of energy deposited per unit of mass and on the structure of the molecule, the same in all organisms. The biological differences concern the repair instead of the production of the damage.
:::

::: esercizio Extrapolation in time [avanzato]
Why does the absence of a threshold and of saturation justify extrapolating to centuries of exposure?
>>> soluzione
Because a linear relation without a threshold implies that the effect depends only on the total dose, instead of on its distribution in time. If a threshold existed, a dose accumulated slowly would always stay below it and would produce no effect, while the same dose concentrated would produce one.
:::
