---
id: m04
titolo: The reservoir step by step
sottotitolo: Experiment with buckets, taps and a spreadsheet
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:serre
concetti: oxygen reservoir; source and sink; residence time; steady state
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §23.2; Book of the galaxy, chapter “Oxygen, endosymbiosis and complex cells”, section “An experiment: the reservoir step by step”
c-gr: g/9.81
---

The greenhouses of {{colonia}} house the bench on which Rosamunda Beaumont sets up the hydraulic apparatus with which the reservoir is seen instead of being calculated.

## The apparatus {#apparato}

| Element | Counterpart in the model |
|---|---|
| graduated bucket | reservoir $O$ |
| inlet tap of fixed flow | source $S$ |
| hole in the bottom | sink proportional to the content |
| height of the water | quantity in the reservoir |

The third row performs the proportionality: the water leaves a hole with a speed that grows with the head, so the outflow increases with the content, as the respiration increases with the oxygen available.

| Quantity of the apparatus | Value |
|---|---|
| inlet flow | 120 millilitres per minute |
| diameter of the hole | 2.1 millimetres |
| volume of equilibrium measured | 1,480 millilitres |
| residence time that results | 12.3 minutes |

The fourth row follows from the ratio between the third and the first, and the value is checked directly by closing the tap and timing the fall.

## The procedure {#procedura}

| Step | Operation |
|---|---|
| 1 | to open the tap with the bucket empty |
| 2 | to note the level every minute |
| 3 | to continue until the level is constant |
| 4 | to close the tap and follow the emptying |
| 5 | to plot the data on semi-logarithmic paper |

The fourth step measures the residence time independently, and the comparison with the value derived from the equilibrium is the control of the experiment.

## The calculation step by step {#calcolo}

The same course is obtained without solving the equation, by updating the content at discrete intervals:

$$O_{k+1}=O_k+S\,\Delta t-\frac{O_k\,\Delta t}{\tau}$$

| Step $k$ | Value calculated with $\Delta t=\tau/5$ | Exact value |
|---|---|---|
| 1 | 10.0 | 9.06 |
| 2 | 18.0 | 16.48 |
| 3 | 24.4 | 22.56 |
| 5 | 33.6 | 31.61 |
| 10 | 44.6 | 43.23 |
| 15 | 48.2 | 47.51 |

The values are calculated with $S=10$ and $\tau=5$ in arbitrary units, so with equilibrium at 50, and the central column exceeds the one on the right because the method by steps applies the withdrawal of the sink with the content at the beginning of the interval instead of with the mean one.

| Width of the step | Value at $t=\tau$ | Departure from the exact value |
|---|---|---|
| $\tau/5$ | 33.62 | 6.4 per cent |
| $\tau/10$ | 32.57 | 3.0 per cent |
| $\tau/20$ | 32.08 | 1.5 per cent |

The departure halves as the step halves, a behaviour typical of the methods of the first order, and the regularity allows the error to be estimated without knowing the exact solution.

## The results of the apparatus {#risultati}

| Minute | Level measured, millilitres | Prediction of the model |
|---|---|---|
| 2 | 225 | 219 |
| 5 | 505 | 497 |
| 10 | 814 | 822 |
| 20 | 1,180 | 1,193 |
| 40 | 1,420 | 1,435 |
| 60 | 1,470 | 1,478 |

The two columns agree within two per cent over the whole transient, and the greatest departure is recorded in the central part, where the speed of variation is at its highest and a reading error of a few seconds translates into some millilitres.

| Quantity derived | From the equilibrium | From the emptying |
|---|---|---|
| residence time | 12.3 minutes | 12.6 minutes |

The two measurements agree within three per cent, and the register of the cycle reports the experiment as a check of the model instead of as its demonstration.

## Variants {#varianti}

| Variant | Modification | Effect |
|---|---|---|
| second hole opened | sink doubled | equilibrium halved |
| tap opened further | source doubled | equilibrium doubled |
| hole partly obstructed halfway through the trial | sink reduced during the work | new equilibrium higher |
| outlet of fixed flow added | sink independent of the content | threshold below which the bucket stays empty |

The last row reproduces the situation of the Earth before the great oxidation, and Beaumont always carries it out last, because it shows the phenomenon that the chapter has to explain.

## The spreadsheet {#foglio}

The second part of the session repeats the experiment in numerical form, with one column for the time and one for the content.

| Column | Content |
|---|---|
| time | multiples of the step chosen |
| inlet in the interval | $S\,\Delta t$, constant |
| outlet in the interval | $O_k\Delta t/\tau$, variable |
| content updated | algebraic sum of the three preceding ones |

The third row is the only one that changes at every row of the sheet, and reproducing it correctly is the didactic objective of the session.

| Error observed in the sessions | Frequency out of 28 |
|---|---|
| outlet calculated on the updated content | 17 |
| step too large, beyond $\tau$ | 11 |
| sign of the outlet inverted | 6 |

The second row produces a spectacular effect: with a step greater than the residence time the content oscillates and can become negative, and Beaumont lets it happen before explaining the reason for it.

| Step with respect to $\tau$ | Behaviour |
|---|---|
| much smaller | regular convergence |
| equal | the content jumps straight to the equilibrium |
| greater | oscillations of growing amplitude |

The third row shows a numerical instability instead of a physical phenomenon, and the distinction between the two is what the variant means to teach.

## The comparison with the reactors {#reattori}

The session closes by comparing the apparatus with the real system, because the two situations differ in one instructive point.

| Quantity | Apparatus | Modules |
|---|---|---|
| residence time | 12.3 minutes | 18.6 local days |
| ratio with the duration of a lesson | a quarter | many times greater |
| observability of the transient | direct | through historical series |

The third row is the reason why the apparatus exists: no lesson can last as long as the transient of the modules, while the bucket completes it in an hour.

| Quantity that the apparatus does not reproduce | Reason |
|---|---|
| variable biological production | the tap is constant |
| sinks of a different nature | the hole is one alone |
| exchange between compartments | a single vessel |

The last row is the simplification that Beaumont removes in the advanced session, by connecting two buckets with a tube and finding again the two characteristic times of the system.

## Questions {#esercizi}

::: esercizio The hole in the bottom [base]
Why does the hole represent a sink proportional to the content?
>>> soluzione
Because the speed of the outflow grows with the head of water: the fuller the bucket, the more water leaves per unit of time, as the consumption of oxygen grows with the quantity available.
:::

::: esercizio The departure of the method by steps [medio]
Why does the calculation by steps overestimate the exact value?
>>> soluzione
Because it applies the withdrawal of the sink using the content at the beginning of the interval, which is lower than the mean content of the interval: the sink turns out underestimated and the reservoir grows more than it should.
:::

::: esercizio The outlet of fixed flow [avanzato]
What happens if an outlet of fixed flow greater than the source is added?
>>> soluzione
The bucket stays empty. The outlet of fixed flow corresponds to a sink independent of the content, so as long as the source is lower than that outlet all the water coming in leaves with no accumulation. It is the situation of the Earth before the great oxidation, when the geological sinks absorbed all the oxygen produced.
:::
