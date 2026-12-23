---
id: m04
titolo: The bean hunt
sottotitolo: Selection on a sheet, in six generations
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: fitness; selection coefficient; directional selection; allele frequency; artificial selection
fonti: Teaching procedure of {{colonia}}, sheet 3; J. R. Morris et al., Biology: How Life Works, 2nd ed., §21.3; Book of the galaxy, chapter “Heredity and natural selection”, section “An experiment”
c-gr: g/9.81
---

The fourth greenhouse module has the largest floor in the colony, and Pancrazio Lettieri spreads out there the green sheet on which the class runs the experiment.

The experiment takes forty minutes and produces a curve that is compared with the formula.

## What is needed {#materiali}

| Material | Quantity | Role |
|---|---|---|
| green sheet of three metres by two | 1 | environment |
| green beans | 200 | camouflaged prey |
| white beans | 200 | visible prey |
| stopwatch | 1 | limits every round |
| containers | 2 | collection by colour |

The second and the third row differ only in the colour, so the experiment isolates the effect of visibility.

## The procedure {#procedura}

1. The four hundred beans are spread evenly over the sheet.
2. Four students collect for fifteen seconds, one at a time and without looking where the others have already taken from.
3. The beans left are counted by colour.
4. Beans of the same colour as those left are added, back up to four hundred, doubling the proportions observed.
5. The whole thing is repeated for six rounds.

The fourth operation is the one that makes the experiment a model of selection: the survivors reproduce in proportion to their own frequency, so the composition changes from generation to generation.

## The results {#risultati}

| Generation | Green beans | White beans | Frequency of the green ones |
|---|---|---|---|
| 0 | 200 | 200 | 0.500 |
| 1 | 243 | 157 | 0.608 |
| 2 | 284 | 116 | 0.710 |
| 3 | 318 | 82 | 0.795 |
| 4 | 345 | 55 | 0.863 |
| 5 | 364 | 36 | 0.910 |
| 6 | 377 | 23 | 0.943 |

The frequency of the green beans grows and slows down as it approaches one, as the formula predicts.

## The fit {#adattamento}

The ratio between the frequencies is multiplied by a constant factor at every generation, so the coefficient of selection is derived from the logarithm.

| Generation | Ratio of green to white | Ratio with the previous one |
|---|---|---|
| 0 | 1.00 | |
| 1 | 1.55 | 1.55 |
| 2 | 2.45 | 1.58 |
| 3 | 3.88 | 1.58 |
| 4 | 6.27 | 1.62 |
| 5 | 10.1 | 1.61 |
| 6 | 16.4 | 1.62 |

The third column is constant within five per cent, so the model describes the data, and its mean value gives

$$1 + s = 1.59 \quad \Longrightarrow \quad s = 0.59$$

The coefficient is high because the difference in visibility on the green sheet is sharp.

| Colour of the sheet | Coefficient measured |
|---|---|
| green | 0.59 |
| white | −0.52 |
| mottled grey | 0.11 |
| black | 0.04 |

The second row shows the reversal: on a white sheet the white beans are favoured, and the coefficient changes sign.

The fourth row is the one that Lettieri uses to introduce the notion of environment: on the black neither of the two colours is camouflaged, so selection almost disappears.

## The comparison with the prediction {#confronto}

| Generation | Frequency observed | Predicted with s = 0.59 |
|---|---|---|
| 1 | 0.608 | 0.614 |
| 2 | 0.710 | 0.717 |
| 3 | 0.795 | 0.801 |
| 4 | 0.863 | 0.865 |
| 5 | 0.910 | 0.911 |
| 6 | 0.943 | 0.942 |

The two columns coincide within one percentage point, and the register of the generations notes that the coincidence depends on the coefficient having been derived from the same data: the real check consists in predicting the seventh generation before running it.

| Generation 7 | Prediction | Observed |
|---|---|---|
| frequency of the green ones | 0.963 | 0.958 |

The departure of half a point is the only genuinely predictive comparison of the experiment, and Lettieri always carries it out in front of the class.

## The variants {#varianti}

| Variant | What it adds |
|---|---|
| sheet of a different colour | shows that the fitness depends on the environment |
| collectors wearing dark glasses | reduces the coefficient, shows the role of the predator |
| three colours instead of two | shows selection on several alleles |
| very unbalanced initial frequency | shows the slowness at the extremes |

The last row is the most instructive, because starting from twenty green beans out of four hundred the initial growth is extremely slow in absolute value and extremely fast in proportion.

## What the experiment does not reproduce {#limiti}

Lettieri always closes the activity by listing the differences between the sheet and a real population, because the class tends to consider the analogy complete.

| Element | In the game | In a population |
|---|---|---|
| reproduction | manual addition in proportion | multiplication of the individuals |
| new variation | absent | mutations at every generation |
| genotype | the colour itself | alleles that determine the colour |
| dominance | absent | often present |
| environment | fixed | variable over time |

The third row is the main simplification: in the game the phenotype is the genotype, so there are no heterozygotes and selection acts directly on the allele frequencies.

| Variant of the game | What it adds |
|---|---|
| beans with two faces, one green and one white | heterozygotes, with the visible face as the phenotype |
| addition of a few beans of a new colour | mutation |
| change of the sheet halfway through the experiment | variable environment |

The first row is the one that the internal course of {{colonia}} uses in the following lesson: the two-coloured beans land with one face at random, so half of the heterozygotes look green and half white, and the selection on the allele frequencies turns out slower because part of the white alleles is protected.

| Initial composition | Generations to bring the green ones to 90% |
|---|---|
| homozygotes only | 6 |
| half heterozygotes | 9 |
| all heterozygotes at the start | 12 |

The third row shows the effect of the protection: an allele hidden in heterozygosity escapes selection until it finds itself in homozygosity, and the dynamics slow down.

## Questions {#esercizi}

::: esercizio The coefficient [base]
From a ratio that goes from 1.00 to 1.59 in one generation, what coefficient of selection?
>>> soluzione
The ratio is multiplied by $1+s$, so $s = 0.59$.
:::

::: esercizio The inversion [medio]
Why does the coefficient change sign on a white sheet?
>>> soluzione
Because the fitness depends on the contrast with the environment: on white the white beans are camouflaged and the green ones visible, so the advantage passes to the opposite colour. The fitness is a property of the combination of genotype and environment instead of the genotype alone.
:::

::: esercizio The predictive check [avanzato]
Why is the comparison with the seventh generation worth more than the previous ones?
>>> soluzione
Because the coefficient of selection was derived from the first six generations, so the agreement between observed and predicted on those is guaranteed by the fitting method instead of by the correctness of the model. A wrong model with one free parameter can reproduce any rising curve.
:::
