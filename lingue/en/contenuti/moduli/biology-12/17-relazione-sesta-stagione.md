---
id: m17
titolo: Report on the rates measured in the shafts
sottotitolo: Data of six seasons, with the recommendations
tipo: relazione
livello: approfondisci
minuti: 45
luogo: sito:sonda
concetti: mutation rate; double-strand break; Poisson distribution; mutation
fonti: Report of the programme, sixth season; Book of the galaxy, chapter “Mutations and the error threshold”, section “Results of the programme”
c-gr: g/9.81
---

The fixed probe installed beside the first shaft records the surface dose continuously, and its series covers six seasons without interruption.

This module gives the final report as it was filed.

## Purpose {#oggetto}

To establish the relation between absorbed dose and mutation rate for the control strain, and to measure the doubling dose for four strains with different capacities for repair.

## Data {#dati}

| Strain | Doubling dose | Relative spontaneous rate |
|---|---|---|
| control | 1.96 mGy | 1.0 |
| without mismatch repair | 0.41 mGy | 58 |
| without base excision | 0.88 mGy | 7.4 |
| without nucleotide excision | 1.71 mGy | 1.8 |
| with enhanced repair | 94 mGy | 0.31 |

The two columns are correlated and not proportional, and the departure from proportionality contains the information.

| Strain | Product of doubling dose and spontaneous rate |
|---|---|
| control | 2.0 |
| without mismatch repair | 23.8 |
| without base excision | 6.5 |
| without nucleotide excision | 3.1 |
| with enhanced repair | 29.1 |

If the two effects depended on the same mechanism, the product would be constant. The variation of fifteen times shows that the repair systems act differently on spontaneous damage and on the damage induced by the radiation.

| System | Spontaneous damage | Damage from radiation |
|---|---|---|
| mismatch repair | very effective | of little relevance |
| base excision | effective | effective |
| nucleotide excision | of little relevance | of little relevance |
| homologous recombination | of little relevance | very effective |

The fourth row explains the anomalous value of the enhanced strain, which has a more efficient recombination: its doubling dose is forty-eight times that of the control, while the spontaneous rate improves only by three times.

## Analysis {#analisi}

The relation between dose and number of events stays linear over the whole range explored.

| Range of dose | Coefficient k measured |
|---|---|
| from 0.2 to 2 mGy | 0.128 per mGy |
| from 2 to 6 mGy | 0.131 |
| from 6 to 13 mGy | 0.130 |

The three values coincide within the uncertainty, so no threshold and no saturation appear.

The absence of a threshold is consistent with the mechanism: a single particle can produce a break, so there is no minimum dose below which the effect is null.

| Model | Prediction | Compatible with the data |
|---|---|---|
| linear without threshold | effect proportional to the dose | yes |
| linear with threshold | no effect below a minimum dose | no |
| quadratic | effect proportional to the square | no |
| with saturation | effect that flattens at high doses | no, within the range |

The fourth row remains open beyond thirteen milligrays, a dose that the shafts do not reach in thirty days.

## The comparison with the literature {#letteratura}

| Quantity | Value of the programme | Value in the literature |
|---|---|---|
| yield of breaks per gray | 0.04 per genome | 0.035-0.045 |
| doubling dose of the control | 1.96 mGy | 1.5-3 mGy |
| ratio between the enhanced strain and the control | 48 | 30-100 |

The three values agree, and the report points this out as a check of the chain of measurement rather than as a new result.

## Recommendations {#raccomandazioni}

**First.** Extend the exposure to ninety days in the deep shafts, where thirty days produce too few events for a precise estimate.

**Second.** Increase the parallel cultures to eighty in the shallow shafts, where the uncertainty on $m$ grows.

**Third.** Add a strain without homologous recombination, because the data indicate that this system dominates the response to the radiation and no strain isolates it.

**Fourth.** Record the dose continuously in all the shafts instead of only at the surface, after the episode of the fracture in the ninth shaft.

The third recommendation is the one on which the report insists, because it concerns the only system whose importance has been deduced instead of measured.

## What remains to be checked {#verificare}

The report lists the questions that the present data leave open, with the experiment that would close them.

| Open question | Experiment needed |
|---|---|
| whether saturation exists beyond 13 mGy | exposure of ninety days in the shallow shafts |
| whether recombination dominates the response | strain without recombination |
| whether the rate changes with temperature | series at three temperatures |
| whether the secondaries alter the spectrum at depth | track dosimeters in all the shafts |

The first row is the easiest to carry out and the least interesting, because the literature indicates that saturation appears at doses a thousand times greater.

The second is the most important and requires a strain that the colony does not possess, and therefore a supply run.

| Question | Feasible with the present resources |
|---|---|
| saturation | yes |
| recombination | no, a strain is needed |
| temperature | yes, with three thermostatted chambers |
| secondaries | yes, with additional dosimeters |

Three out of four are within reach, and the report proposes carrying them out simultaneously in the seventh season.

| Experiment | Chambers required | Duration |
|---|---|---|
| saturation | 8 | 90 days |
| temperature | 12 | 30 days |
| secondaries | 0, dosimeters only | 30 days |

The total of twenty chambers leaves the remaining twenty free for the ordinary series, so the seventh season can carry out everything without interrupting the reference measurement.

The report closes by observing that the continuity of the reference series is worth more than any new experiment, because six seasons of comparable data are the only element that makes the departures interpretable.

## Questions {#esercizi}

::: esercizio The product that is not constant [base]
What does the variation of the product of doubling dose and spontaneous rate show?
>>> soluzione
That the repair systems act differently on spontaneous damage and on damage from radiation, so the two effects do not depend on the same mechanism.
:::

::: esercizio The absence of a threshold [medio]
Why does the relation between dose and effect have no threshold?
>>> soluzione
Because a single particle can produce a double-strand break, so even the lowest dose carries a probability of damage different from zero. A threshold would require a mechanism that cancels the effect completely below a certain value.
:::

::: esercizio The enhanced strain [avanzato]
Why does the strain with enhanced repair improve by forty-eight times under radiation and only by three in spontaneous conditions?
>>> soluzione
Because its advantage lies in homologous recombination, which repairs double-strand breaks. That damage is produced in abundance by ionising radiation and very rarely by spontaneous processes, where depurination, deamination and oxidation dominate instead, repaired by different systems.
:::
