---
id: m17
titolo: Report on the two hundred generations
sottotitolo: Overall data, with the recommendations
tipo: relazione
livello: approfondisci
minuti: 45
luogo: sito:sonda
concetti: genetic drift; effective population; heterozygosity; fixation; parallel lines; neutral theory; substitution rate
fonti: Report of the programme of {{colonia}}, sixth season; Book of the galaxy, chapter “Genetic drift”, section “Results of the programme”
c-gr: g/9.81
---

The environmental probe installed in the main gallery records temperature and humidity continuously, and its series covers six seasons.

The concluding report of the season follows, given without modifications.

## Purpose {#oggetto}

To check the predictions of the theory of drift on one hundred parallel lines followed for two hundred generations, and to estimate the effective size with three independent methods.

## Results {#risultati}

| Prediction | Value expected | Observed | Departure |
|---|---|---|---|
| heterozygosity at 200 generations | 0.067 | 0.067 | 0% |
| lines fixed or lost at 200 generations | 77 | 77 | 0% |
| mean final frequency | 0.500 | 0.508 | +1.6% |
| final dispersion | 0.465 | 0.465 | 0% |

The rows with a null departure depend on the effective size fitted on the same series, while the third is an independent check.

| Independent check | Prediction | Observed |
|---|---|---|
| mean frequency over all the lines | 0.500 | 0.508 |
| ratio between lines fixed and lost | 1.00 | 1.03 |
| rate of substitution | 1.4×10⁻⁹ | 1.5×10⁻⁹ |

The three rows are the only predictions that depend on no fitted parameter, and they agree within ten per cent.

## The three estimates of the size {#stime}

| Method | Estimate | Uncertainty |
|---|---|---|
| variance between lines | 64 | ±9 |
| decay of the heterozygosity | 49.8 | ±2.1 |
| direct count | 50 | ±4 |

The first value exceeds the other two by two uncertainties, and the report discusses the cause.

| Possible cause of the departure | Check |
|---|---|
| residual contamination between lines | cross-checks, negative after the exclusion |
| correlation between neighbouring lines | non-consecutive order of transfer, adopted |
| statistical fluctuation | compatible, with one hundred lines |

The third row is the explanation that the report adopts, and it recommends increasing the number of lines to reduce the uncertainty of this method.

## Analysis {#analisi}

| Quantity | Value | Meaning |
|---|---|---|
| effective size adopted | 50 | mean of the two concordant estimates |
| ratio with the census size | 1 to 100 | dominated by the bottleneck |
| threshold of neutrality | 0.5% | wide, drift dominates |
| heterozygosity at equilibrium | 2.8×10⁻⁷ | negligible |

The third row has the most important consequence for the interpretation: in the lines of the programme any allele with a coefficient below half a per cent behaves as neutral, so the trajectories observed are compatible with pure drift even in the presence of small differences of fitness.

| Coefficient | Effect expected on the trajectories |
|---|---|
| 0 | pure drift |
| 0.001 | indistinguishable from drift |
| 0.01 | slight excess of fixations |
| 0.05 | evident excess |

The ratio observed between lines fixed and lost, equal to 1.03, rules out coefficients above one per cent at all six sites.

## Recommendations {#raccomandazioni}

**First.** To increase the number of lines from one hundred to two hundred, to reduce the uncertainty of the method of the variance from fourteen to ten per cent.

**Second.** To extend the programme to twelve sites chosen at random instead of for their polymorphism, accepting that a part will turn out monomorphic.

**Third.** To set up a second set of lines with an effective size of five hundred, to check the dependence on the size directly.

**Fourth.** To continue the series beyond the two hundred generations until complete fixation, to measure the mean time of fixation.

The third recommendation is the one on which the report insists, because the dependence on the size is the central prediction of the theory and the programme checks it so far only by comparing populations with different histories.

## The uncertainty budget {#incertezze}

The report gives the sources of uncertainty on the quantities measured, ordered by weight.

| Source | Contribution |
|---|---|
| finite number of lines | ±14% on the variance, ±4% on the heterozygosity |
| error in the counting of the colonies | ±2% |
| uncertainty on the number of generations | ±1.5% |
| residual contamination not detected | estimated below 1% |

The first row dominates and is reducible only by increasing the number of lines, because the uncertainty scales as the root of their number.

| Number of lines | Uncertainty on the variance | Hours of counting per cycle |
|---|---|---|
| 50 | 20% | 11 |
| 100 | 14% | 22 |
| 200 | 10% | 44 |
| 400 | 7% | 88 |

The third column grows linearly, the second as the root, so the gain in precision is paid for at an ever higher price.

| Quantity | Value with uncertainty |
|---|---|
| effective size | 50 ± 2 |
| heterozygosity at 200 generations | 0.067 ± 0.003 |
| mean final frequency | 0.508 ± 0.048 |
| rate of substitution | 1.5×10⁻⁹ ± 0.2×10⁻⁹ |

The third row contains the most direct check of neutrality: the value expected is 0.500, and the departure observed of eight thousandths stays within one uncertainty.

The report notes that this is the only prediction of the programme that depends on no fitted parameter, so the comparison has the value of an independent check.

## Questions {#esercizi}

::: esercizio The independent checks [base]
Which predictions depend on no fitted parameter?
>>> soluzione
The mean frequency over all the lines, the ratio between lines fixed and lost, and the rate of substitution: none of the three requires the effective size to be known.
:::

::: esercizio The departure of the first method [medio]
Why does the estimate from the variance exceed the other two?
>>> soluzione
Through statistical fluctuation: with one hundred lines the uncertainty of the method is fourteen per cent, so a departure of twenty-eight per cent corresponds to two uncertainties and is plausible.
:::

::: esercizio The wide threshold [avanzato]
Why does a threshold of neutrality of 0.5 per cent complicate the interpretation?
>>> soluzione
Because it makes all the differences of fitness below that value, which are the majority, indistinguishable from pure drift. The programme can therefore state that the trajectories are compatible with drift, without being able to rule out selection, because a coefficient of a few thousandths would produce trajectories identical to those observed.
:::
