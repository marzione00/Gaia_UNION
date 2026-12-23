---
id: m05
titolo: Measuring the response of a gene
sottotitolo: Data from the control station, with the fit of the model
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: messenger RNA; transcription; lactose operon; gene regulation; response time
fonti: Control series of the laboratory of {{colonia}}, seasons 3-5; J. R. Morris et al., Biology: How Life Works, 2nd ed., §12.1; Book of the galaxy, chapter “DNA, genetic code and expression”, section “How much messenger RNA?”
c-gr: g/9.81
---

The control station is the room in which the laboratory checks its own chain of analysis, and the series reported here is the one it repeats at the beginning of every season.

The measurement follows the level of the messenger of the lactose genes after the addition of the sugar.

## The protocol {#protocollo}

| Parameter of the measurement | Value |
|---|---|
| strain used | control bacterium with working lactose genes |
| culture temperature | 30 °C |
| moment of the addition | time zero |
| interval between the samplings | 1 min in the first 10, then 5 min |
| total duration | 40 min |
| repetitions | 3 |

The temperature is lower than the usual thirty-seven degrees because the colony’s culture chamber works at thirty, and the difference slows all the times down by about a third.

## The series {#serie}

| Minutes from the addition | Copies per cell, mean | Spread between the repetitions |
|---|---|---|
| 0 | 0.04 | 0.02 |
| 1 | 8.6 | 1.1 |
| 2 | 15.7 | 1.4 |
| 3 | 21.2 | 1.3 |
| 4 | 26.0 | 1.8 |
| 6 | 32.1 | 2.0 |
| 8 | 36.5 | 2.2 |
| 10 | 38.8 | 2.4 |
| 20 | 42.7 | 2.9 |
| 40 | 43.2 | 3.1 |

The first row shows the level in the absence of the sugar, that is, four hundredths of a copy per cell: one cell in twenty-five contains one.

The ratio between the last row and the first is one thousand and eighty, in agreement with the expected switching-on factor.

## The fit {#adattamento}

The model predicts

$$m(t) = \frac{\alpha}{\delta}\left(1 - \mathrm e^{-\delta t}\right)$$

and contains two parameters. The steady-state level, read from the last rows, gives the ratio between them.

$$\frac{\alpha}{\delta} = 43.3\ \text{copies}$$

The time needed to reach half of the steady-state level, that is, 21.7 copies, is read between the third and the fourth minute.

$$t_{1/2} = 3.0\ \text{min} \quad \Longrightarrow \quad \delta = \frac{\ln 2}{3.0} = 0.231\ \text{min}^{-1}$$

Hence the production rate:

$$\alpha = 43.3 \times 0.231 = 10.0\ \text{transcripts per minute}$$

| Quantity derived | Value |
|---|---|
| steady-state level | 43.3 copies per cell |
| degradation constant | 0.231 per minute |
| half-life of the messenger | 3.0 min |
| production rate | 10.0 transcripts per minute |
| time to reach 90% of the level | 10.0 min |

## The comparison with the model {#confronto}

| Minutes | Observed | Predicted by the model | Deviation |
|---|---|---|---|
| 1 | 8.6 | 8.9 | −0.3 |
| 2 | 15.7 | 16.0 | −0.3 |
| 3 | 21.2 | 21.6 | −0.4 |
| 4 | 26.0 | 26.1 | −0.1 |
| 6 | 32.1 | 32.5 | −0.4 |
| 8 | 36.5 | 36.5 | 0.0 |
| 10 | 38.8 | 39.0 | −0.2 |
| 20 | 42.7 | 42.9 | −0.2 |

The deviations are all within the spread between the repetitions, so the two-parameter model describes the series without additional terms.

The regularity of the deviations, all negative in the first minutes, suggests however an initial delay of a few tens of seconds, compatible with the time that the signal takes to enter the cell and to detach the repressor.

## What the series checks {#verifica}

| Element of the chain of analysis | Checked by |
|---|---|
| extraction of the RNA | the signal at time zero stays low |
| quantification | the steady-state level is reproducible three seasons apart |
| sampling times | the curve rises as predicted |
| contamination between samples | the value at time zero stays below 0.1 |

The last row is the check that the register of the letters considers most important: a high value at time zero would signal that the samples contaminate one another during processing, and it would invalidate every later analysis.

| Season | Steady-state level measured | Half-life |
|---|---|---|
| third | 42.8 | 3.1 min |
| fourth | 44.1 | 2.9 min |
| fifth | 43.2 | 3.0 min |

The constancy over three seasons is the reason why the series is used as a reference.

## What a failed control looks like {#fallito}

The reference series serves to recognise failures, and the register of the letters preserves four anomalous series collected in five seasons.

| Anomaly observed | Cause ascertained |
|---|---|
| value at time zero equal to 3.1 copies | contamination between samples |
| steady-state level at 12 copies | expired quantification reagent |
| curve that rises and then falls | culture short of nutrients |
| no signal at any time | failed extraction |

The third row is the most instructive anomaly, because the model predicts no descent.

| Minutes | Anomalous series of the fourth season | Reference series |
|---|---|---|
| 0 | 0.05 | 0.04 |
| 3 | 20.8 | 21.2 |
| 6 | 31.4 | 32.1 |
| 10 | 34.0 | 38.8 |
| 20 | 22.1 | 42.7 |
| 40 | 6.4 | 43.2 |

The first three rows coincide with the reference, so the chain of analysis was working; the later descent indicates that production had been interrupted, that is, that the cells had stopped transcribing.

The check was immediate: the density of the culture had exceeded the value at which the medium runs out, and the repetition with a less dense culture reproduced the reference series.

| Initial density of the culture | Level at 40 min |
|---|---|
| 2×10⁷ cells per mL | 43.1 |
| 8×10⁷ | 41.8 |
| 3×10⁸ | 22.6 |
| 9×10⁸ | 6.2 |

The procedure now sets the initial density below fifty million cells per millilitre, and the protocol requires it to be measured before every series.

Marguerite Dulac notes in the register that the episode served to establish a more general rule: a series that departs from the reference only in its final part indicates a problem in the culture, while one that departs from the beginning indicates a problem in the chain of analysis.

## Questions {#esercizi}

::: esercizio The steady-state level [base]
From the data, what steady-state level and what half-life?
>>> soluzione
The steady-state level is 43.3 copies per cell and the half-life three minutes, read at the point where the curve reaches 21.7 copies.
:::

::: esercizio The production rate [medio]
Derive the production rate from the two previous values.
>>> soluzione
From $\alpha/\delta = 43.3$ and $\delta = \ln 2/3.0 = 0.231$ per minute it follows that $\alpha = 43.3 \times 0.231 = 10.0$ transcripts per minute.
:::

::: esercizio The systematic deviations [avanzato]
The deviations in the first minutes are all negative. What does this indicate, and how could it be checked?
>>> soluzione
It indicates a delay between the addition of the sugar and the actual start of transcription, that is, the time that the signal takes to enter the cell, to be converted into the form that binds the repressor and to detach it from the promoter. It could be checked by using an analogue of the sugar that binds the repressor directly: without the conversion the delay should become shorter.
:::
