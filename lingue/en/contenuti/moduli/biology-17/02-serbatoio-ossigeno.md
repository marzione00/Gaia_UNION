---
id: m02
titolo: The oxygen reservoir
sottotitolo: Sources, sinks, residence time and steady state
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: oxygen reservoir; source and sink; residence time; steady state; great oxidation; oxygenic photosynthesis
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §23.2; H. D. Holland, The oxygenation of the atmosphere and oceans, Philosophical Transactions B, 2006; Book of the galaxy, chapter “Oxygen, endosymbiosis and complex cells”, section “The oxygen reservoir”
c-gr: g/9.81
c-dayh: dayH
---

The control base of the reactors occupies module four, and the register of the cycle reports there every local day the three quantities of the balance.

## The balance {#bilancio}

| Quantity | Meaning |
|---|---|
| source $S$ | oxygen produced per unit of time |
| sink | oxygen consumed per unit of time |
| reservoir $O$ | oxygen present |
| residence time $\tau$ | mean time that a molecule stays in the reservoir |

The fourth row ties the other three: if the consumption is proportional to the quantity present, the sink is worth $O/\tau$, and the residence time measures how rapidly the reservoir empties in the absence of a source.

The equation of the balance is

$$\frac{\mathrm dO}{\mathrm dt}=S-\frac O\tau$$

and its solution with the reservoir initially empty is

$$O(t)=S\tau\left(1-\mathrm e^{-t/\tau}\right)$$

| Time elapsed | Fraction of the final value |
|---|---|
| $0.5\,\tau$ | 0.39 |
| $\tau$ | 0.63 |
| $2\,\tau$ | 0.86 |
| $3\,\tau$ | 0.95 |
| $5\,\tau$ | 0.99 |

The third row is the practical reference: after two residence times the reservoir has reached eighty-six per cent of its own value of equilibrium, and the fifth is already indistinguishable from the limit.

## The steady state {#stazionario}

| Condition | Consequence |
|---|---|
| $\mathrm dO/\mathrm dt=0$ | the reservoir stays constant |
| source equal to the sink | $S=O/\tau$ |
| value of equilibrium | $O_\infty=S\tau$ |

The third row contains the principal result of the model: the quantity of oxygen at equilibrium depends on the product of the source and the residence time, so doubling the source or doubling the residence time produces the same effect.

| Variation | Effect on the reservoir at equilibrium |
|---|---|
| source doubled | it doubles |
| residence time halved | it halves |
| source doubled and residence halved | unchanged |

The third row is the case that the chapter uses to explain the delay of the great oxidation: the production could grow with no increase in the reservoir, as long as the sinks grew to the same extent.

## The sinks that delayed the accumulation {#pozzi}

When a part of the consumption does not depend on the quantity present, the balance becomes

$$\frac{\mathrm dO}{\mathrm dt}=S-R-\frac O\tau$$

with $R$ the sink independent of the reservoir.

| Relation between $S$ and $R$ | Outcome |
|---|---|
| $S<R$ | no accumulation, the reservoir stays empty |
| $S=R$ | threshold |
| $S>R$ | accumulation up to $O_\infty=(S-R)\tau$ |

The first row describes the situation of the Earth before 2.45 billion years ago: the production existed and was absorbed entirely by the geological sinks, so the reservoir stayed below a thousandth of the present value.

| Sink | Quantity that feeds it |
|---|---|
| iron dissolved in the oceans | initial reserve, finite |
| reduced volcanic gases | activity of the mantle, in slow decline |
| reduced rocks exposed | emerged surface, variable |

The first row is the one that runs out: a finite reserve is consumed and does not renew itself, so the accumulation begins when that sink closes.

## The numbers of the terrestrial reservoir {#numeri}

| Quantity | Present value |
|---|---|
| oxygen in the atmosphere | 1.2×10¹⁸ kilograms |
| net photosynthetic production | 3×10¹⁴ kilograms per year |
| residence time that results | about 4,000 years |
| burial of organic carbon | 1×10¹¹ kilograms per year |

The third row follows from the ratio between the first two, and the value is short with respect to geological times: the oxygen of the atmosphere is renewed many times over the course of a million years.

| Consequence | Content |
|---|---|
| the reservoir is in a steady state | yes, over geological times |
| its stability requires a balance between flows | yes |
| a variation of the flows is reflected within a few millennia | yes |

The third row is the point that the chapter stresses: a reservoir with a short residence time keeps no memory of the remote past, and its present composition describes the present flows.

## The reservoir of the modules {#moduli}

| Quantity of {{colonia}} | Value |
|---|---|
| oxygen in the air of the nine modules | 312 kilograms |
| production of the reactors | 18 kilograms per local day |
| overall consumption | 16.8 kilograms per local day |
| residence time | 18.6 local days |

The fourth row follows from the ratio between the first and the third, and its value has an operational consequence: a failure of the reactors shows up in days instead of hours, and the settlement has that margin in which to intervene.

| Comparison | Residence time |
|---|---|
| terrestrial atmosphere | 4,000 years |
| modules of {{colonia}} | 18.6 local days |
| ratio | about 80,000 |

The last row measures how much more verifiable the model is here: an experiment that on Earth would require millennia takes place in the modules in a few weeks, and the register of the cycle keeps four years of measurements of it.

Ljungberg records that the didactic value of the reactors lies in this scale of times, because the students can see the reservoir reach its own equilibrium instead of deducing it from a formula.

## The measurement of the residence time {#misura}

The residence time is measured in two ways, and the register of the cycle reports both of them.

| Method | Procedure | Result |
|---|---|---|
| ratio between reservoir and flow | to divide the oxygen present by the consumption | 18.6 local days |
| decay with the source switched off | to stop the reactors and follow the fall | 18.2 local days |

The second row was carried out once alone, during a scheduled maintenance, and for six hours instead of for the whole transient, extrapolating the curve afterwards.

| Quantity of the trial | Value |
|---|---|
| duration of the trial | 6 hours |
| fall observed | 1.4 per cent of the reservoir |
| residence time extrapolated | 18.2 local days |
| departure from the first method | 2 per cent |

The last row is the control that the register considers sufficient: two independent methods agree within two per cent, so the model with a single reservoir describes the settlement adequately.

## When one reservoir alone is not enough {#duecompartimenti}

| Situation | Model required |
|---|---|
| air of the modules well mixed | one reservoir |
| modules isolable with the hatches closed | several connected reservoirs |
| oxygen dissolved in the cultures | additional reservoir |
| oxygen in the cylinders | separate reservoir, manual exchange |

The second row is the situation that arises during the maintenances, and in that case the balance is to be written for each module with the flows between the one and the other.

| Quantity in the two compartments | Value |
|---|---|
| oxygen in the inhabited modules | 198 kilograms |
| oxygen in the technical modules | 114 kilograms |
| flow of recirculation between the two | 41 kilograms per local day |
| time of equilibration | 3.5 local days |

The last row is short with respect to the overall residence time, so the model with a single reservoir stays valid for the predictions on scales of weeks, and the register passes to the two compartments only for the manoeuvres of emergency.

## The transient of the great oxidation {#transitorio}

The model allows an estimate of how long the transition lasted, once the sink of the iron had closed.

| Quantity | Estimated value |
|---|---|
| net source after the closure of the sink | 10¹¹ kilograms per year |
| residence time of the epoch | between 10³ and 10⁴ years |
| corresponding reservoir of equilibrium | between 10¹⁴ and 10¹⁵ kilograms |
| fraction of the present oxygen | between 0.01 and 0.1 per cent |

The fourth row agrees with the values derived from the geological indicators for the period immediately following the great oxidation, and the concordance between a simple model and the evidence in the rocks is what the chapter means to show.

| Duration of the transient | Value |
|---|---|
| in residence times | 3-5 |
| in years | from a few thousand to fifty thousand |
| with respect to the geological scale | instantaneous |

The third row contains the point: a transition that requires a few tens of thousands of years turns out instantaneous in a geological record with a resolution of millions of years, and for this reason the rocks show it as a jump instead of as a ramp.

## What the model does not describe {#limiti}

| Simplification of the model | Effect |
|---|---|
| sink proportional to the reservoir | true for the respiration, false for the oxidation of the iron |
| constant source | the production depends on nutrients and light |
| single mixed reservoir | the oceans stratify |
| no delay in the flows | the burial of the carbon has times of its own |

The third row is the most serious simplification in the planetary case: the deep oceans and the surface ones had different compositions for a billion years, and a model with a single reservoir cannot represent them.

The register of the cycle reports the model as a first instrument instead of as a complete description: it supplies the orders of magnitude and indicates which flows are to be measured, and its insufficiency becomes evident as soon as the data suffice to distinguish two compartments. In the modules that moment arrived in the third season, when the separate measurements in the two groups of modules showed stable differences of concentration, equal to three per cent between the inhabited modules and the technical ones. Since then the daily balance has been written for the two groups separately, and the overall value stays as a control.

## Questions {#esercizi}

::: esercizio The value of equilibrium [base]
On what does the quantity of oxygen at equilibrium depend?
>>> soluzione
On the product of the source and the residence time, $O_\infty=S\tau$: doubling the one or the other produces the same effect.
:::

::: esercizio Production with no accumulation [medio]
How can the production grow with no increase in the reservoir?
>>> soluzione
If the sinks grow to the same extent: with an independent sink $R$ that equals the source, all the oxygen produced is consumed and the reservoir stays empty, as on Earth before 2.45 billion years ago.
:::

::: esercizio Short memory [avanzato]
Why does a residence time of four thousand years imply that the atmosphere keeps no memory of the remote past?
>>> soluzione
Because the reservoir re-equilibrates within a few residence times: after five, that is, twenty thousand years, the composition depends for ninety-nine per cent on the flows of that moment. On a geological scale the atmosphere therefore describes the present flows, and to reconstruct the ancient ones the rocks are needed instead of the air.
:::
