---
id: m11
titolo: Estimating the effective size
sottotitolo: Three methods, three assumptions, three results to be compared
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: effective population; variance of the frequency; heterozygosity; parallel lines; genetic drift; bottleneck
fonti: Procedure of the programme of {{colonia}}, sheets 4-8; Book of the galaxy, chapter “Genetic drift”, section “Tools”
c-gr: g/9.81
---

The outpost at the mouth of the side gallery houses the sampling equipment, and the module describes the three methods that the programme uses to estimate the effective size.

## First method: the variance between parallel lines {#varianza}

| Step | Operation |
|---|---|
| 1 | many lines are set up from the same population |
| 2 | they are allowed to proceed for a known number of generations |
| 3 | the frequency of an allele is measured in each one |
| 4 | the variance between lines is calculated |
| 5 | the size is derived from the formula of the cumulative variance |

The inverse formula is

$$N_e = \frac{t\,p_0(1-p_0)}{2\operatorname{Var}(p)}$$

| Measured quantity | Value |
|---|---|
| generations elapsed | 25 |
| initial frequency | 0.500 |
| variance between the lines | 0.0489 |
| size derived | 64 |

The value exceeds the fifty expected by twenty-eight per cent, and the departure falls within the uncertainty of the method, which with one hundred lines is about fifteen per cent.

| Number of lines | Relative uncertainty on the size |
|---|---|
| 20 | 32% |
| 50 | 20% |
| 100 | 14% |
| 400 | 7% |

## Second method: the decay of the heterozygosity {#decadimento}

| Step | Operation |
|---|---|
| 1 | the mean heterozygosity is measured at several times |
| 2 | its logarithm is plotted against the time |
| 3 | the slope is minus one divided by twice the size |

| Time | Mean heterozygosity | Logarithm |
|---|---|---|
| 0 | 0.500 | −0.693 |
| 50 | 0.303 | −1.194 |
| 100 | 0.183 | −1.698 |
| 150 | 0.111 | −2.198 |
| 200 | 0.067 | −2.703 |

The slope is −0.01004 per generation, so the size turns out to be 49.8.

The method requires many generations and supplies the most precise estimate, because it uses the whole series instead of a single time.

## Third method: the direct count {#conteggio}

| Step | Operation |
|---|---|
| 1 | the number of cells transferred is counted |
| 2 | it is corrected for the viable fraction |
| 3 | it is corrected for the variation in the number of descendants |

| Quantity | Value |
|---|---|
| cells taken | 60 |
| viable fraction | 0.86 |
| viable cells | 52 |
| correction for the variance of the descendants | ×0.96 |
| size estimated | 50 |

The method is the most rapid and depends on a strong assumption: that the bottleneck of the transfer dominates the calculation completely.

## The comparison {#confronto}

| Method | Estimate | Main assumption |
|---|---|---|
| variance between lines | 64 | the lines are independent |
| decay of the heterozygosity | 49.8 | the mutation rate is negligible |
| direct count | 50 | the bottleneck dominates |

The three estimates agree within thirty per cent, and their agreement is the control that the programme considers essential.

| Discordance observed | What it would indicate |
|---|---|
| variance much larger than the others | contamination between lines |
| decay much slower | mutation not negligible |
| count much larger | bottleneck not dominant |

The first row is the one that the programme met in the third season, when four contaminated lines had inflated the variance by forty per cent.

Mahmoud Chalabi notes in the register of the lines that none of the three methods is reliable by itself, and that the value of the protocol lies entirely in their comparison: a single estimate has no way of signalling that the assumption it rests on is violated.

## When the three methods disagree {#discordanza}

The register of the lines of {{colonia}} keeps the cases of discordance observed in six seasons, with the cause established.

| Season | Discordance | Cause |
|---|---|---|
| 1 | variance triple the other estimates | lines not independent, set up in sequence |
| 3 | variance larger by 40% | contamination of four lines |
| 4 | decay slower by 25% | error in the count of the sites |
| 6 | variance larger by 28% | statistical fluctuation |

The first row describes a procedural error of the first season: the lines had been set up by drawing in succession from the same culture, so they shared a part of their own history and were not independent.

| Procedure of setting up | Independence |
|---|---|
| successive drawings from the same culture | partial |
| simultaneous drawings after mixing | good |
| separate cultures from the same origin | complete |

The programme uses the second row, because the third would require one hundred intermediate cultures to be set up.

| Quantity | Value |
|---|---|
| time of setting up, successive drawings | 2 h |
| with preliminary mixing | 2 h 30 |
| with separate cultures | 14 h |

The third row was ruled out for its cost, and the register notes that the difference between the second and the third procedure was checked a single time, in the fifth season, by comparing twenty lines set up in the two ways: the estimates of effective size differed by six per cent, within the uncertainty.

## The consumable material {#consumo}

The programme has a cost in material that the register of the lines reports per season.

| Item | Quantity per season |
|---|---|
| culture medium | 420 L |
| plates | 1,860 |
| pipette tips | 12,400 |
| reagents for the reading of the sites | 3,600 reactions |
| film for the sealing | 180 m |

The third row has grown twelve times after the modification of the procedure, and the colony produces it internally with the printing laboratory.

| Item | Produced in the colony | Imported |
|---|---|---|
| medium | yes, from local substrates | no |
| plates | yes, washed and resterilised | no |
| tips | yes, printed | no |
| reagents | no | yes |
| film | no | yes |

The final two rows describe the dependence of the programme on supplies, and the register notes that the stock of reagents is enough for two seasons.

| Scenario of supply | Consequence for the programme |
|---|---|
| regular supply | six sites, one hundred lines |
| no supply for two seasons | three sites, one hundred lines |
| no supply for four seasons | programme suspended |

The second row is the contingency plan adopted from the sixth season, and it halves the precision of the estimates while conserving the experiment.

## Questions {#esercizi}

::: esercizio The inverse formula [base]
With 25 generations, an initial frequency of 0.5 and a variance of 0.0489, what effective size?
>>> soluzione
$N_e = 25 \times 0.25/(2 \times 0.0489) = 6.25/0.0978 = 64$.
:::

::: esercizio The slope [medio]
From the logarithms of the heterozygosity, how is the size derived?
>>> soluzione
The slope of the line is minus one divided by twice the size, so the size is obtained by dividing one by twice the absolute value of the slope: with −0.01004 one obtains 49.8.
:::

::: esercizio Why three methods [avanzato]
Why does the programme use three methods instead of the most precise one?
>>> soluzione
Because each one rests on a different assumption, and a single estimate has no way of signalling that its own assumption is violated. The method of the variance assumes independent lines, and a contamination inflates it; the one of the decay assumes negligible mutation, and a high rate slows it down; the direct count assumes that the bottleneck dominates, and an additional spatial structure invalidates it.
:::
