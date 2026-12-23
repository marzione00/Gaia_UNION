---
id: m10
titolo: The cultures of the mine
sottotitolo: Six years at four metres, and a population that stopped changing
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: mutation rate; mutation; double-strand break; advantageous mutation; Poisson distribution
fonti: Long-duration series of the programme, seasons 1-6; Book of the galaxy, chapter “Mutations and the error threshold”, section “Long-duration experiments”
c-gr: g/9.81
---

The sulfide mine six kilometres from {{colonia}} supplies metals to the colony and, in its worked-out branch, houses the longest experiment of the programme.

The case concerns twelve cultures left at four metres of depth for six local years.

## The plant {#impianto}

| Parameter | Value |
|---|---|
| depth | 4.0 m |
| daily dose | 1.6 µGy |
| dose in six local years | 3.3 mGy |
| temperature | −3 °C, stable within one degree |
| cultures | 12, in slow growth |
| generations completed | 1,840 |

The fifth row sets this experiment apart from those in the shafts: the cultures grow instead of staying dormant, so they repair the damage and accumulate mutations per replication.

The sixth row is the datum that makes the experiment valuable, because eighteen hundred generations are enough to observe adaptation.

## What was expected {#attese}

| Prediction | Basis |
|---|---|
| accumulation of about 5 mutations per genome | 0.003 per generation times 1,840 |
| appearance of variants adapted to the cold | selection in non-optimal conditions |
| no effect of the radiation | dose a hundred times below the doubling one |

The first row is derived from Drake’s regularity, the third from the comparison with the doubling dose measured in the shafts.

## What was found {#trovato}

| Culture | Mutations accumulated | Variants adapted to the cold |
|---|---|---|
| 1-4 | 4, 6, 5, 5 | yes in all |
| 5-8 | 7, 4, 5, 6 | yes in all |
| 9 | 310 | yes |
| 10 | 5 | yes |
| 11 | 290 | yes |
| 12 | 6 | yes |

Cultures nine and eleven have accumulated fifty times more mutations than the others, and the difference called for an explanation.

| Check | Result |
|---|---|
| dose received by cultures 9 and 11 | identical to the others |
| position in the branch of the mine | adjacent to the others |
| temperature recorded | identical |
| sequence of the repair genes | mutated in both |

The last row identifies the cause: both cultures had lost the function of a gene of mismatch repair, becoming hypermutators.

## Why hypermutators appear {#ipermutatori}

A strain with defective repair mutates a hundred times more than the normal one, so it produces more adapted variants and also accumulates more harmful mutations.

| Quantity | Normal strain | Hypermutator |
|---|---|---|
| relative rate | 1 | 50-200 |
| mutations per genome per generation, measured here | 0.003 | 0.19 |
| advantageous variants per generation in 10⁸ cells | 300 | 3×10⁴ |
| load of harmful mutations | low | high |

The third row explains why a hypermutator establishes itself in a population that has to adapt: it produces a hundred times more useful variants, and in the first hundreds of generations the advantage prevails over the load.

| Phase of the experiment | Fraction of hypermutators |
|---|---|
| generation 0 | 0 |
| generation 200 | 2 cultures out of 12 |
| generation 900 | 2 out of 12 |
| generation 1,840 | 2 out of 12 |

The fraction stays constant after generation two hundred, and the notebook of the substitutions notes that this is the expected outcome: the hypermutator pays as long as the adaptation is under way, and once it is complete the load of harmful mutations prevents its further spread without eliminating it.

## What the case establishes {#stabilisce}

**First point.** Drake’s regularity describes the ten normal cultures well, with an average of five and a half mutations against the five and a half predicted.

**Second point.** Hypermutators appear spontaneously and establish themselves in a fraction of the population when the adaptation is under way.

**Third point.** The radiation at four metres has no measurable effect, as predicted by the comparison with the doubling dose.

The third point is a useful negative result, because it confirms that the long-duration experiment measures spontaneous mutation and not the induced one, so it supplies the reference against which the shallow shafts are to be compared.

## The cost of a hypermutator {#costo}

The experiment has made it possible to measure the load that a hypermutator carries, by comparing the growth rate of the cultures.

| Culture | Type | Generations per day |
|---|---|---|
| 1-8, 10, 12 | normal | 0.90 |
| 9 | hypermutator | 0.85 |
| 11 | hypermutator | 0.83 |

The disadvantage is about six per cent, measurable because the experiment is long.

| Quantity | Normal strain | Hypermutator |
|---|---|---|
| harmful mutations per generation | 0.0008 | 0.048 |
| average reduction of efficiency per harmful mutation | 1% | 1% |
| loss expected per generation | 0.0008% | 0.048% |
| loss observed | reference | 6% |

The fourth row exceeds the third by a long way, and the explanation lies in the accumulation: after sixteen hundred generations a hypermutator has accumulated almost eighty harmful mutations, each with a small effect, and their product reduces the overall efficiency.

| Generations | Harmful mutations accumulated | Relative efficiency predicted |
|---|---|---|
| 0 | 0 | 1.00 |
| 500 | 24 | 0.79 |
| 1,000 | 48 | 0.62 |
| 1,640 | 78 | 0.46 |

The prediction of the fourth row is much worse than the observation, which is 94 per cent, and the discrepancy indicates that most of the mutations accumulated have an effect far below the one per cent assumed.

The notebook of the substitutions notes that this is the most useful measurement to emerge from the experiment: the load observed makes it possible to estimate the average effect of a harmful mutation, which turns out to be of the order of eight hundredths of a percentage point instead of the one per cent used in the estimates in the literature.

## Questions {#esercizi}

::: esercizio Drake’s prediction [base]
With 0.003 mutations per genome per generation and 1,840 generations, how many mutations are expected?
>>> soluzione
$0.003 \times 1840 = 5.5$ mutations per genome.
:::

::: esercizio The hypermutators [medio]
Why had cultures 9 and 11 accumulated fifty times more mutations?
>>> soluzione
Because they had lost the function of a gene of mismatch repair, becoming hypermutators. Their rate was sixty times higher, and the number accumulated is affected in proportion.
:::

::: esercizio The constant fraction [avanzato]
Why does the fraction of hypermutators stay at two cultures out of twelve instead of growing?
>>> soluzione
Because the advantage of a high rate runs out with the adaptation. In the first generations the population is far from the optimal conditions and every useful variant is rewarded, so a strain that produces a hundred times more of them spreads. Once the main advantageous variants have become fixed, the further mutations are almost all neutral or harmful, and the hypermutator carries a load proportional to its own rate.
:::
