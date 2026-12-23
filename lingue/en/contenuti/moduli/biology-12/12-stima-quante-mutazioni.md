---
id: m12
titolo: How many mutations in a colony
sottotitolo: Four estimates, from the cell to the planet
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: mutation rate; mutation; Drake's regularity; advantageous mutation
fonti: Surveys of the programme, seasons 3-6; J. W. Drake, PNAS 88, 7160 (1991); Book of the galaxy, chapter “Mutations and the error threshold”, section “Estimates”
c-gr: g/9.81
---

The fragment of iron meteorite in front of the outpost weighs two hundred and forty kilograms and served as a reference for calibrating the colony’s balance, so everybody knows its mass.

Siv Hovland uses it as a unit of comparison in the estimates that follow.

## First estimate: the mutations in a culture {#coltura}

| Quantity | Value |
|---|---|
| cells in a saturated culture | 2.0×10⁸ |
| mutations per genome per generation | 0.003 |
| generations to reach saturation | 28 |
| total mutations that appeared in the culture | 1.7×10⁷ |

The last row is obtained by observing that the number of divisions in a culture that reaches $N$ cells is about $N$, so the mutations that appeared are the product of $N$ and the rate per genome.

$$2.0\times10^{8} \times 0.003 = 6.0\times10^{5}$$

The correct value is therefore six hundred thousand instead of seventeen million, and the difference shows the commonest mistake: counting the generations instead of the divisions.

| Method of counting | Result | Correct |
|---|---|---|
| final cells times the rate | 6.0×10⁵ | yes |
| generations times the rate times the cells | 1.7×10⁷ | no |

The second row counts the same divisions several times, because in the first generations the cells are few.

## Second estimate: the advantageous mutations {#vantaggiose}

| Quantity | Value |
|---|---|
| mutations that appeared in a culture | 6.0×10⁵ |
| advantageous fraction, cautious estimate | 10⁻⁴ |
| advantageous mutations expected | 60 |
| fraction that becomes fixed, through drift | about 1 in 50 |
| fixations expected | 1.2 |

The last row explains the observation of the case of the mine: in a culture that grows to saturation about one fixed advantageous mutation is to be expected, that is, one adaptation per passage.

## Third estimate: the whole colony {#colonia}

The colony cultures microorganisms for the recycling of air and waste, and the overall mass is known.

| Quantity | Value |
|---|---|
| mass of culture in the plants | 4,200 kg |
| cells per kilogram | 10¹³ |
| total cells | 4.2×10¹⁶ |
| generations a day | 1.2 |
| new mutations a day | 1.5×10¹⁴ |

The last row is obtained by multiplying the cells by the rate per genome and by the daily generations.

| Comparison | Value |
|---|---|
| new mutations a day in the plants | 1.5×10¹⁴ |
| positions in the reference genome | 4.6×10⁶ |
| times each position mutates in a day | 3.3×10⁷ |

The last row is the number that the notebook of the substitutions quotes to anybody who proposes to eliminate an unwanted trait by selecting against it: every position of the genome mutates tens of millions of times a day in the plants, so any possible variant is permanently present.

## Fourth estimate: the mass of mutated DNA {#massa}

| Quantity | Value |
|---|---|
| mass of a bacterial genome | 5.0×10⁻¹⁵ g |
| genomes in the plants | 4.2×10¹⁶ |
| total mass of DNA | 210 g |
| mass of the reference meteorite | 240 kg |
| ratio | 1 to 1,140 |

The last row closes the comparison: all the DNA of the colony’s plants weighs two hundred and ten grams, that is, one thousandth of the meteorite at the entrance.

The contrast between the smallness of the mass and the largeness of the number of mutations is the point that Hovland wants to establish, and the notebook reports it in the form she uses in class: a biological system explores the space of sequences with a negligible quantity of matter, because the information lies in the order instead of in the amount.

## Fifth estimate: the time for sterilisation {#sterilizzazione}

One estimate that the programme carries out on behalf of the colony concerns decontamination: how long an object must stay at the surface for its microbial load to drop below a threshold.

| Quantity | Value |
|---|---|
| initial load on a dirty surface | 10⁶ cells per cm² |
| threshold required for the laboratories | 1 cell per cm² |
| reduction needed | 6 orders of magnitude |
| dose to reduce by one order, average strain | 0.25 kGy |
| dose needed | 1.5 kGy |

The last row is converted into time by dividing by the daily dose.

$$t = \frac{1500\ \text{Gy}}{4.2\times10^{-4}\ \text{Gy/day}} = 3.6\times10^{6}\ \text{days}$$

that is, nine thousand seven hundred terrestrial years, a time that makes the method unusable.

| Method of decontamination | Time for 6 orders of magnitude |
|---|---|
| exposure at the surface | 9,700 years |
| concentrated ultraviolet light | 40 min |
| heat at 160 °C | 2 h |
| peroxide in the vapour phase | 30 min |

The first row is four orders of magnitude worse than the others, and the notebook of the substitutions reports it because the proposal to use the surface as a natural steriliser comes back every two or three seasons.

The reason for the ineffectiveness is quantitative: the daily dose of four tenths of a milligray is sixty-four times the terrestrial one and remains almost eight orders of magnitude below the doses used in sterilisation, which are measured in kilograys.

| Comparison | Dose |
|---|---|
| one day at the surface | 0.42 mGy |
| one session of industrial sterilisation | 25 kGy |
| ratio | 6×10⁷ |

The last row closes the question, and the notebook notes that the surface of this planet is dangerous for an organism exposed for millennia and entirely harmless on the scale of days.

## Questions {#esercizi}

::: esercizio The correct count [base]
How many mutations appear in a culture that reaches 2.0×10⁸ cells, with 0.003 mutations per genome per generation?
>>> soluzione
$2.0\times10^{8} \times 0.003 = 6.0\times10^{5}$, because the number of divisions is about the number of final cells.
:::

::: esercizio The expected fixations [medio]
With 60 advantageous mutations expected and a probability of fixation of 1 in 50, how many become fixed?
>>> soluzione
About 1.2 fixations per culture, that is, one adaptation per passage.
:::

::: esercizio The mistake of counting by generations [avanzato]
Why does multiplying the rate by the number of generations and by the final cells overestimate the mutations?
>>> soluzione
Because it attributes to all the generations the number of cells of the last one. In a culture that doubles, the final generation contains half of all the cells that ever existed, the one before it a quarter, and so on: the sum of all the divisions is about the number of final cells instead of the product of that number and the generations.
:::
