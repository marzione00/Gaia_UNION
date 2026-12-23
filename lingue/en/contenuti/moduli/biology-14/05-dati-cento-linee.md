---
id: m05
titolo: A hundred lines for two hundred generations
sottotitolo: Data of the programme, with the comparison point by point
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: genetic drift; variance of the frequency; heterozygosity; fixation; parallel lines; effective population
fonti: Register of the lines of {{colonia}}, seasons 2-6; Book of the galaxy, chapter “Genetic drift”, section “The experimental data”
c-gr: g/9.81
---

The counting station is the niche in which the programme examines the plates, and the series reported here covers two hundred generations of one hundred parallel lines.

## The protocol {#protocollo}

| Parameter | Value |
|---|---|
| strain | reference bacterium, six biallelic sites |
| parallel lines | 100 |
| effective size per line | 50 |
| transfer | every 21 h, 60 cells taken |
| generations between two transfers | 6.4 |
| overall duration | 200 generations, 34 local days |

The fourth row is the point that sets the effective size: by taking sixty cells at every transfer, the population passes through a periodic bottleneck that dominates the calculation.

## The series {#serie}

| Generation | Dispersion of the frequencies | Mean heterozygosity | Lines fixed or lost |
|---|---|---|---|
| 0 | 0.000 | 0.500 | 0 |
| 10 | 0.155 | 0.452 | 0 |
| 25 | 0.236 | 0.389 | 3 |
| 50 | 0.314 | 0.303 | 17 |
| 100 | 0.398 | 0.183 | 43 |
| 150 | 0.441 | 0.111 | 60 |
| 200 | 0.465 | 0.067 | 77 |

The second column grows and flattens, the third decays exponentially, the fourth grows towards one hundred.

## The comparison with the prediction {#confronto}

| Generation | Heterozygosity observed | Predicted | Departure |
|---|---|---|---|
| 10 | 0.452 | 0.452 | 0.000 |
| 25 | 0.389 | 0.389 | 0.000 |
| 50 | 0.303 | 0.303 | 0.000 |
| 100 | 0.183 | 0.183 | 0.000 |
| 150 | 0.111 | 0.111 | 0.000 |
| 200 | 0.067 | 0.067 | 0.000 |

The coincidence is perfect because the effective size was derived from this very series: the value fifty is the one that minimises the departures, and it coincides with the number of cells transferred.

| Effective size fitted | Root mean square departure |
|---|---|
| 40 | 0.018 |
| 45 | 0.009 |
| 50 | 0.002 |
| 55 | 0.008 |
| 60 | 0.016 |

The minimum falls at fifty, and the coincidence with the direct count of the cells transferred is the main check of the protocol.

## Spread {#dispersione}

The dispersion grows as the square root of the time only at the beginning, then it saturates.

| Generation | Dispersion observed | Predicted by the cumulative formula | Maximum possible |
|---|---|---|---|
| 10 | 0.155 | 0.158 | 0.500 |
| 25 | 0.236 | 0.250 | 0.500 |
| 50 | 0.314 | 0.354 | 0.500 |
| 100 | 0.398 | 0.500 | 0.500 |
| 200 | 0.465 | 0.707 | 0.500 |

The third column exceeds the fourth after one hundred generations, so the cumulative formula ceases to hold, and the value observed tends to 0.5 from below because the lines pile up at the extremes.

| Quantity | Asymptotic value |
|---|---|
| dispersion with all the lines fixed or lost | 0.500 |
| heterozygosity | 0 |
| fraction of polymorphic lines | 0 |

The first row is the limit towards which the second column of the series converges, and the register of the lines notes that confusing the dispersion with the cumulative deviation is the most frequent mistake in the internal reports.

## The lines lost {#perdute}

| Cause | Lines |
|---|---|
| contamination between wells | 4 |
| failure to grow after a transfer | 2 |
| recording error | 1 |

The seven lines were excluded from the analysis, and the data reported therefore refer to ninety-three lines even where the table indicates one hundred.

The register of the lines notes that contamination is recognised from the simultaneous appearance of the same genotype in two adjacent wells, and that the control is carried out at every counting by comparing the neighbouring lines.

## The complete distribution {#distribuzione}

The dispersion sums up the distribution with a single number, while the complete shape contains more information.

| Interval of frequency | Lines at generation 50 | At 100 | At 200 |
|---|---|---|---|
| 0 | 8 | 21 | 38 |
| 0.01 to 0.20 | 14 | 11 | 4 |
| 0.21 to 0.40 | 13 | 7 | 3 |
| 0.41 to 0.60 | 21 | 9 | 3 |
| 0.61 to 0.80 | 15 | 9 | 4 |
| 0.81 to 0.99 | 13 | 14 | 2 |
| 1 | 9 | 22 | 39 |

The extreme rows grow, the central ones empty, and the shape passes from a bell to two peaks.

| Generation | Shape | Comparison with Wright’s prediction |
|---|---|---|
| 50 | wide bell | compatible |
| 100 | almost flat between the extremes | compatible |
| 200 | two dominant peaks | compatible |

Wright’s prediction describes the complete distribution as a function of the time, and the comparison with the data of the programme of {{colonia}} was carried out with a test that compares the frequencies observed with those expected in six intervals.

| Generation | Chi-squared | Degrees of freedom | Conclusion |
|---|---|---|---|
| 50 | 4.1 | 5 | compatible |
| 100 | 6.8 | 5 | compatible |
| 200 | 3.4 | 5 | compatible |

The three values stay below the critical value of 11.07, so the distribution observed is compatible with the prediction at all three times.

The register of the lines notes that this comparison is more stringent than the one on the heterozygosity alone, because it uses the whole shape instead of a summary of it, and that it requires at least one hundred lines to have sufficient counts in every interval.

## Questions {#esercizi}

::: esercizio The effective size [base]
Why does the effective size of the lines coincide with the number of cells transferred?
>>> soluzione
Because the transfer imposes a periodic bottleneck: the population grows between one passage and the next, and all the progeny comes from the sixty cells taken, of which fifty-two viable, which set the effective size.
:::

::: esercizio The decay of the heterozygosity [medio]
With N = 50, what heterozygosity expected after 150 generations starting from 0.5?
>>> soluzione
$H = 0.5 \times (1-1/100)^{150} = 0.5 \times 0.221 = 0.111$.
:::

::: esercizio The saturation of the dispersion [avanzato]
Why does the formula of the cumulative dispersion cease to hold after one hundred generations?
>>> soluzione
Because it predicts an unlimited growth as the root of the time, while a frequency stays between zero and one. When the dispersion predicted approaches one half, most of the lines has already reached an extreme and cannot move further away from it.
:::
