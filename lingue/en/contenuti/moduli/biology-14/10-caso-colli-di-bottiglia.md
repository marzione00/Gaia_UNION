---
id: m10
titolo: The bottlenecks of the mine
sottotitolo: Six years of transfers, and the size that counts
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: bottleneck; harmonic mean; effective population; founder effect; heterozygosity; genetic drift
fonti: Register of the lines of {{colonia}}, seasons 1-6; Book of the galaxy, chapter “Genetic drift”, section “Founders and bottlenecks”
c-gr: g/9.81
---

The sulphate mine that the colony works for its reagents houses, in a side gallery, the air recycling plant: four tanks of two thousand litres each.

The case concerns the difference between the number of cells that those tanks contain and the size that drift sees.

## The plant {#impianto}

| Quantity | Value |
|---|---|
| overall volume | 8,000 L |
| cells per millilitre | 1.2×10⁸ |
| total cells | 9.6×10¹⁴ |
| generations per day | 9.0 |
| transfers between tanks | every 6.3 local days |
| fraction transferred | 1 in 2,000 |

The sixth row is the point of the case: at every transfer one tank is emptied and restarted with four litres taken from another, so the population passes through a periodic bottleneck.

## The naive calculation {#ingenuo}

| Prediction from the census size | Value |
|---|---|
| size | 9.6×10¹⁴ |
| loss of heterozygosity per generation | 5.2×10⁻¹⁶ |
| generations to halve the heterozygosity | 1.3×10¹⁵ |
| 4Nμ, with μ = 1.4×10⁻⁹ | 5.4×10⁶ |
| heterozygosity expected | close to one |

The last row predicts an extremely varied population, with almost every pair of copies different, and the value measured is 0.71.

## The correct calculation {#corretto}

The effective size of a population that varies over time is the harmonic mean of the successive sizes.

::: legge Effective size with variable sizes
$$\frac{1}{N_e} = \frac{1}{t}\sum_{k=1}^{t}\frac{1}{N_k}$$
The harmonic mean is dominated by the smallest values of the series.
:::

| Phase of the cycle | Duration in generations | Size |
|---|---|---|
| immediately after the transfer | 1 | 4.8×10¹¹ |
| growth | 10 | from 10¹² to 10¹⁴ |
| steady state | 46 | 9.6×10¹⁴ |

The cycle lasts fifty-seven generations, and the harmonic mean turns out to be dominated by the first row.

| Calculation | Value |
|---|---|
| mean of the inverses | 5.5×10⁻¹⁴ |
| harmonic mean | 1.8×10¹³ |
| ratio with the maximum size | 1 to 53 |

The result stays much higher than the one estimated from the sequences, equal to 4.4×10⁸, so the bottleneck of the transfers explains only a part of the gap.

## What explains the rest {#resto}

| Factor | Reduction estimated |
|---|---|
| bottlenecks of the transfers | factor 53 |
| variation in the number of descendants | factor 3 |
| spatial structure in the tanks | factor 20 |
| selection at nearby sites | factor 30 |

The product of the four factors is about 95,000, and applied to the census size it gives 1.0×10¹⁰, still twenty-three times higher than the estimate from the sequences.

The register of the lines notes that the residual gap stays unexplained, and that the programme considers it the most important open problem: the effective size of microbial populations turns out systematically much lower than the census one, and the phenomenon is known in the literature without having a complete quantitative explanation.

| Population | Census | Effective | Ratio |
|---|---|---|---|
| air recycling | 9.6×10¹⁴ | 4.4×10⁸ | 2.2×10⁶ |
| laboratory | 10⁹ | 1.1×10⁶ | 9×10² |
| experimental lines | 5.0×10³ | 50 | 100 |

The first row has the largest ratio and the third the smallest, for opposite reasons: in the experimental lines the bottleneck is imposed on purpose and explains everything, in the tank the cause stays partly unknown.

## What the case establishes {#stabilisce}

**First point.** The effective size of a population with periodic bottlenecks is close to the minimum value of the series instead of to the mean.

**Second point.** In microbial cultures the ratio between census and effective size reaches a million, and the known factors explain a part of it.

**Third point.** Every calculation of drift requires the effective size estimated instead of the one counted, and the two differ by orders of magnitude.

The third point is the reason why the programme devotes three independent methods to the estimate of the effective size, described in the module on the tool.

## What the colony has changed {#cambiato}

The case has produced three modifications to the running of the plant, which the register of the lines of {{colonia}} reports with their respective costs.

| Modification | Cost | Effect on the effective size |
|---|---|---|
| transferring 40 litres instead of 4 | 10 times the medium | factor 10 |
| reducing the frequency of the transfers | none, if the tank holds | factor 2 |
| mixing the tanks before the drawing | 20 min per transfer | factor 3 |

The first row has the greatest cost and the greatest effect, and the colony has adopted it only in part, bringing the drawing to sixteen litres.

| Quantity | Before | After |
|---|---|---|
| volume transferred | 4.0 L | 16.0 L |
| cells transferred | 4.8×10¹¹ | 1.9×10¹² |
| effective size estimated | 4.4×10⁸ | 1.1×10⁹ |
| consumption of medium per transfer | 8,000 L | 8,000 L |

The fourth row does not change, because the medium serves to fill the tank instead of to carry the inoculum, and this is the reason why the modification turned out less costly than expected.

| Benefit expected | Value |
|---|---|
| loss of heterozygosity per local year, before | 8.3×10⁻⁵ % |
| after | 3.3×10⁻⁵ % |
| difference in practical terms | negligible |

The last row is the one that the register reports with a note of honesty: the modification improves a parameter that was already irrelevant, and the colony adopted it because the cost was low and because it makes the tank a better control for the programme, instead of for a benefit to the plant.

## The comparison with the experimental lines {#confronto}

The case of the tank is compared with the lines of the programme, where the bottleneck is imposed on purpose.

| Quantity | Recycling tank | Experimental line |
|---|---|---|
| minimum size of the series | 4.8×10¹¹ | 50 |
| maximum size | 9.6×10¹⁴ | 5.0×10³ |
| ratio between the two | 2,000 | 100 |
| effective size estimated | 4.4×10⁸ | 50 |
| ratio with the minimum | 1 to 1,100 | 1 to 1 |

The last row contains the difference: in the lines the effective size coincides with the minimum of the series, in the tank it is a thousand times less so.

The reason is the number of generations between two bottlenecks.

| Generations between two bottlenecks | Effect |
|---|---|
| 6.4, experimental lines | the bottleneck dominates completely |
| 57, tank | the bottleneck dominates in part |
| over 200 | the bottleneck becomes negligible |

The first row explains why the lines behave as populations of fifty: between one transfer and the next few generations pass, so the population stays close to its own minimum for most of the time.

| Quantity | Lines | Tank |
|---|---|---|
| fraction of the time within 10 times the minimum | 0.52 | 0.07 |
| contribution of the bottleneck to the harmonic mean | 94% | 42% |

The second row quantifies the difference, and the register of the lines notes that this comparison was the way in which the programme understood why the formula of the harmonic mean worked well for the lines and badly for the tank.

## Questions {#esercizi}

::: esercizio The harmonic mean [base]
Three generations with sizes 1,000, 10 and 1,000. What effective size?
>>> soluzione
$N_e = 3/(1/1000 + 1/10 + 1/1000) = 3/0.102 = 29$, that is, close to the minimum value instead of to the arithmetic mean of 670.
:::

::: esercizio The bottleneck of the transfers [medio]
Why does a transfer of 1 part in 2,000 reduce the effective size?
>>> soluzione
Because the whole following population descends from the cells transferred, so for one generation the size is that of the sample taken, and the harmonic mean is dominated by that low value.
:::

::: esercizio The residual gap [avanzato]
Why is the product of the four factors not enough to explain the effective size observed?
>>> soluzione
Because the four factors reduce the census size by about ninety-five thousand times, bringing it to ten billion, while the estimate from the sequences gives four hundred and forty million, that is, twenty-three times less. The residual gap requires other mechanisms, and the candidates discussed in the literature are selection at linked sites, which removes the variability in whole regions, and unrecorded demographic fluctuations.
:::
