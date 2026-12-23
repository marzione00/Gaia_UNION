---
id: m05
titolo: Mutants against dose
sottotitolo: Ten shafts, forty cultures each, one curve
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: mutation rate; mutation; double-strand break; Poisson distribution
fonti: Exposure series of the programme, seasons 2-6; A. M. Shaw, Astrochemistry, §9.2; Book of the galaxy, chapter “Mutations and the error threshold”, section “Dose and mutations”
c-gr: g/9.81
---

The analysis station occupies the second arm of the trench and receives every ten days the cultures exposed in the shafts.

The series reported here is the one of the fifth season, the first conducted with all ten shafts active.

## The protocol {#protocollo}

| Parameter | Value |
|---|---|
| strain used | control bacterium with an inactivatable marker |
| parallel cultures per shaft | 40 |
| duration of the exposure | 30 local days |
| temperature during the exposure | from −6 to −2 °C, stabilised |
| state of the cultures | dormant, reduced metabolism |
| count after recovery | growth on a selective medium |

The fifth row is the choice that defines the experiment: dormant cultures repair little, so the damage accumulates and the relation between dose and effect stays linear.

## The series {#serie}

| Shaft | Dose in 30 days | Cultures without mutants out of 40 | m estimated | Relative rate |
|---|---|---|---|---|
| 10 | 0.19 µGy | 31 | 0.255 | 1.00 |
| 9 | 3.1 µGy | 31 | 0.255 | 1.00 |
| 8 | 49 µGy | 30 | 0.288 | 1.13 |
| 7 | 0.20 mGy | 29 | 0.322 | 1.26 |
| 6 | 0.79 mGy | 27 | 0.393 | 1.54 |
| 5 | 1.58 mGy | 25 | 0.470 | 1.84 |
| 4 | 3.15 mGy | 21 | 0.644 | 2.52 |
| 3 | 6.30 mGy | 15 | 0.981 | 3.84 |
| 2 | 9.55 mGy | 9 | 1.492 | 5.84 |
| 1 | 12.6 mGy | 6 | 1.897 | 7.43 |

The third column is converted into a number of events per culture with the relation $m = -\ln(P_0)$, and the fifth refers every value to the one of the control shaft.

The first two rows coincide, as expected: at doses a thousand times lower than the background of spontaneous mutation the effect of the radiation is invisible.

## The fit {#adattamento}

The expected relation between dose and number of events is linear with a constant term:

$$m(D) = m_0 + kD$$

where $m_0$ is the spontaneous contribution and $k$ the yield per unit of dose.

| Quantity derived | Value |
|---|---|
| spontaneous contribution m₀ | 0.255 |
| yield k | 0.130 per mGy |
| dose that doubles the rate | 1.96 mGy |
| root mean square of the residuals | 0.018 |

The third row is the quantity that the programme uses to compare different strains: the doubling dose measures how much an organism is affected by radiation.

| Strain | Doubling dose |
|---|---|
| control bacterium | 1.96 mGy |
| strain without mismatch repair | 0.41 mGy |
| strain without base excision | 0.88 mGy |
| Deinococcus-type strain | 94 mGy |

The last row differs from the first by a factor of forty-eight, and it measures the effectiveness of genome reconstruction.

## The comparison with the model {#confronto}

| Shaft | m observed | m predicted | Residual |
|---|---|---|---|
| 7 | 0.322 | 0.281 | +0.041 |
| 6 | 0.393 | 0.358 | +0.035 |
| 5 | 0.470 | 0.460 | +0.010 |
| 4 | 0.644 | 0.664 | −0.020 |
| 3 | 0.981 | 1.074 | −0.093 |
| 2 | 1.492 | 1.497 | −0.005 |
| 1 | 1.897 | 1.893 | +0.004 |

The residuals stay within half of the statistical uncertainty of each point, and the largest, in the fifth row, is a little under half of the one on that value. The programme attributes it to a fluctuation: with forty cultures, the uncertainty on a fraction of fifteen out of forty is about three cultures, that is, a wide interval on $m$.

| Cultures without mutants | m | Uncertainty on m |
|---|---|---|
| 31 su 40 | 0.255 | ±0.09 |
| 15 su 40 | 0.981 | ±0.20 |
| 6 su 40 | 1.897 | ±0.38 |

The uncertainty grows with $m$, so the shallow shafts require more parallel cultures for the same precision, and the season report points this out as a change to adopt.

## What the series establishes {#stabilisce}

**First point.** The relation between dose and number of mutational events is linear within the range explored, with no apparent threshold.

**Second point.** The spontaneous contribution dominates up to about one milligray in thirty days, that is, up to shaft number six.

**Third point.** The doubling dose of the control strain is two milligrays, so the surface of the planet doubles the mutation rate of a dormant population in about five days.

The third point is the result that the season report gives first, because it sets the time scale of the whole programme.

## The control of the deficient strains {#deficitari}

Beside the control strain the series includes three strains lacking one repair system, exposed in the same shafts.

| Shaft | Control | Without mismatch repair | Without base excision |
|---|---|---|---|
| 10 | 0.255 | 14.8 | 1.89 |
| 6 | 0.393 | 16.7 | 2.46 |
| 4 | 0.644 | 20.1 | 3.52 |
| 2 | 1.492 | 31.8 | 7.04 |
| 1 | 1.897 | 38.2 | 9.01 |

The first row shows the spontaneous rates, very different from one another, and the rows that follow the effect of the dose.

The right comparison is not between the absolute values, but between the increments with respect to the control shaft.

| Strain | Increment from shaft 10 to shaft 1 | Relative increment |
|---|---|---|
| control | +1.64 | +644% |
| without mismatch repair | +23.4 | +158% |
| without base excision | +7.12 | +377% |

The second column in absolute value favours the strain without mismatch repair, the third in relative value the control, and the two readings answer different questions.

| Question | Column to use |
|---|---|
| how many extra mutations the radiation produces | absolute |
| how much the radiation weighs with respect to the background | relative |
| which strain is most affected by the radiation | absolute, divided by the dose |

The third row defines the quantity that the season report adopts, that is, the yield per unit of dose, and the programme reports it in all the tables precisely in order to avoid the ambiguity between the first two.

| Strain | Yield per milligray |
|---|---|
| control | 0.130 |
| without mismatch repair | 1.86 |
| without base excision | 0.565 |

The second row is fourteen times the first, and it measures how much mismatch repair contributes to the correction of radiation damage too, although its main role concerns replication errors.

## Questions {#esercizi}

::: esercizio Da P₀ a m [base]
With 15 cultures out of 40 without mutants, what number of events per culture?
>>> soluzione
$P_0 = 15/40 = 0.375$, so $m = -\ln 0.375 = 0.98$.
:::

::: esercizio The doubling dose [medio]
With m₀ = 0.255 and k = 0.130 per mGy, what dose doubles the number of events?
>>> soluzione
What is needed is $kD = m_0$, that is, $D = 0.255/0.130 = 1.96$ mGy.
:::

::: esercizio The growing uncertainty [avanzato]
Why does the uncertainty on m grow when the cultures without mutants decrease?
>>> soluzione
Because $m$ depends on the logarithm of the fraction of cultures without mutants, and the derivative of the logarithm grows as the argument decreases. With thirty-one cultures out of forty an error of one culture in the count moves $m$ by three hundredths, while with six out of forty it moves it by seventeen.
:::
