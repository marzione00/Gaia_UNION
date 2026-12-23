---
id: m02
titolo: Allele frequencies and equilibrium
sottotitolo: From the individual to the population, with the Hardy-Weinberg equilibrium
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: allele frequency; Hardy-Weinberg equilibrium; genotype; phenotype; homozygote; heterozygote; genetic drift; effective population
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §21.1-21.2; Register of the generations of {{colonia}}, seasons 3-8; Book of the galaxy, chapter “Heredity and natural selection”, section “Allele frequencies”
c-gr: g/9.81
---

The advanced base beside the second greenhouse module houses the archive of the counts, and the wall carries the table that Mirka Jelínková uses to pass from genotypes to frequencies.

## From the count to the frequency {#frequenze}

A population of diploid individuals carries two copies of each gene, so a population of $N$ individuals contains $2N$ copies.

| Genotype | Individuals counted | Copies of A | Copies of a |
|---|---|---|---|
| AA | 180 | 360 | 0 |
| Aa | 420 | 420 | 420 |
| aa | 400 | 0 | 800 |
| total | 1,000 | 780 | 1,220 |

The allele frequencies are the ratios between these copies and the total of two thousand.

$$p = \frac{780}{2000} = 0.39, \qquad q = \frac{1220}{2000} = 0.61$$

The sum is one by construction, because every copy is of one type or of the other.

| Quantity | Formula | Value |
|---|---|---|
| frequency of A | (2·AA + Aa)/2N | 0.39 |
| frequency of a | (2·aa + Aa)/2N | 0.61 |
| frequency of the genotype AA | AA/N | 0.18 |
| frequency of the genotype Aa | Aa/N | 0.42 |
| frequency of the genotype aa | aa/N | 0.40 |

The last three rows are genotype frequencies, different from the allele ones, and confusing them is the commonest mistake.

## Equilibrium {#equilibrio}

If the individuals mate at random and no other process intervenes, the genotype frequencies of the next generation are obtained from the product of the allele frequencies.

::: legge Hardy-Weinberg equilibrium
$$AA: p^2, \qquad Aa: 2pq, \qquad aa: q^2$$
The allele frequencies stay unchanged from generation to generation, and the genotype ones reach these values after a single generation of random mating.
:::

| Genotype | Expected at equilibrium | Observed |
|---|---|---|
| AA | 0.152 | 0.180 |
| Aa | 0.476 | 0.420 |
| aa | 0.372 | 0.400 |

The departure shows an excess of homozygotes and a deficit of heterozygotes with respect to the expectation, and the chi-squared test gives 13.8 with one degree of freedom, therefore incompatible with the equilibrium.

| Possible cause of the departure | Can be checked |
|---|---|
| self-pollination | yes, it is known for peas |
| selection against the heterozygotes | hardly |
| structure of the population | yes, by comparing the greenhouses |
| error of classification | yes, with the double count |

The first row is the correct explanation in this case: peas pollinate themselves, so the mating is anything but random and the heterozygosity halves at every generation.

| Generation of self-pollination | Frequency of the heterozygotes |
|---|---|
| 0 | 0.500 |
| 1 | 0.250 |
| 2 | 0.125 |
| 3 | 0.0625 |
| 7 | 0.0039 |

The last row explains why seven generations of self-pollination produce practically pure lines, and the register of the generations reports it as the justification of the protocol for producing the lines.

## The conditions of the equilibrium {#condizioni}

| Condition | What happens if it is missing |
|---|---|
| random mating | the genotype frequencies depart, the allele ones do not |
| absence of selection | the allele frequencies change |
| absence of mutation | the allele frequencies change slowly |
| absence of migration | the allele frequencies mix with those from outside |
| infinite population | the allele frequencies fluctuate through drift |

The first row contains an important distinction: non-random mating alters the proportions of the genotypes and leaves the allele frequencies unchanged, while the other four conditions act on the allele frequencies themselves.

The equilibrium therefore serves as a reference: a departure indicates that at least one condition is violated, and establishing which one requires other measurements.

## The drift {#deriva}

In a finite population the frequencies fluctuate through the random sampling of the gametes.

| Size of the population | Standard deviation of the frequency after one generation, with p = 0.5 |
|---|---|
| 10 | 0.112 |
| 100 | 0.035 |
| 1,000 | 0.011 |
| 10,000 | 0.0035 |

The standard deviation is the square root of $pq/2N$, so it decreases as the inverse of the square root of the size.

| Quantity | Formula | Meaning |
|---|---|---|
| deviation per generation | root of pq/2N | amplitude of the fluctuation |
| time to fixation | about 4N generations | duration of the drift |
| loss of heterozygosity | 1/2N per generation | pace of the impoverishment |

The third row has a practical meaning for the greenhouses: a line maintained with few individuals loses variability at a pace that depends only on their number.

| Individuals per line | Loss of heterozygosity per generation | After 7 generations |
|---|---|---|
| 5 | 10% | 52% |
| 20 | 2.5% | 16% |
| 100 | 0.5% | 3.4% |
| 500 | 0.1% | 0.7% |

The register of the generations sets at one hundred the minimum number of individuals for a conserved line, a value that limits the loss to three and a half per cent in seven generations.

Mirka Jelínková notes that the choice is a compromise with the space available in the greenhouses, four hundred square metres, and that conserving twelve lines of one hundred individuals takes up a third of it.

## What an equilibrium that is never observed is for {#serve}

In the greenhouses of {{colonia}} no population satisfies the five conditions, and the equilibrium remains the most used tool of the programme all the same.

| Use of the equilibrium | What it supplies |
|---|---|
| reference for the counts | the value expected in the absence of processes |
| estimate of the allele frequency from a recessive phenotype | the square root of its frequency |
| check of the classification | an enormous departure signals a counting error |
| calculation of the number of carriers | twice the product of the frequencies |

The second row is the most frequent use: a recessive trait is recognised from the phenotype, so the frequency of the recessive homozygotes can be measured, and the square root gives the allele frequency.

| Frequency of the recessive phenotype | Allele frequency q | Heterozygous carriers |
|---|---|---|
| 0.01 | 0.10 | 18% |
| 0.04 | 0.20 | 32% |
| 0.09 | 0.30 | 42% |
| 0.25 | 0.50 | 50% |

The third column surprises whoever meets it for the first time: with a rare recessive phenotype, almost all the copies of the allele are in the heterozygotes instead of in the homozygotes.

| Frequency of the recessive | Copies of the allele in the homozygotes | Copies in the heterozygotes |
|---|---|---|
| 0.01 | 10% | 90% |
| 0.09 | 30% | 70% |
| 0.25 | 50% | 50% |

The first row is the reason why selecting against a recessive trait is extremely slow: eliminating all the individuals that show it removes a tenth of the copies of the allele, and the rest stays hidden in the heterozygotes.

## The effective population {#efficace}

The size that counts for drift is not the number of individuals, but the effective size, which takes into account how they contribute to the next generation.

| Situation | Effect on the effective size |
|---|---|
| unequal reproductive contribution | reduces it |
| unbalanced sex ratio | reduces it |
| size that varies over time | brings it close to the minimum |
| self-pollination | halves it |

The third row has the strongest consequence: the effective size of a population that varies is close to the harmonic mean of the sizes, dominated by the small values.

| Generations with sizes | Arithmetic mean | Harmonic mean |
|---|---|---|
| 1 000, 1 000, 1 000 | 1,000 | 1,000 |
| 1 000, 1 000, 10 | 670 | 29 |
| 1 000, 100, 1 000 | 700 | 250 |

The second row describes the case that the programme met in the fourth season, when a failure of the irrigation system reduced a line to twelve plants: the effective size of the line collapsed, and the variability lost has not come back in the following generations.

| Line | Individuals before the failure | After | Rare alleles lost |
|---|---|---|---|
| barley A | 240 | 12 | 48% |
| barley B | 240 | 180 | below 1% |
| peas C | 310 | 9 | 58% |

The fourth column reports the fraction of alleles with a frequency of three per cent that the bottleneck eliminated, calculated as the probability that none of the copies sampled contains them. The mean heterozygosity fell much less, by a mere four per cent, and the comparison between the two measurements is instructive: a short bottleneck barely touches the mean variability and wipes out most of the rare alleles, that is, precisely those that a programme of selection is looking for.

The register of the generations notes that from that moment every line is conserved in two separate greenhouses.

The register adds a note on the cost of that decision: duplicating the conserved lines has taken up eighty extra square metres of greenhouse, that is, a fifth of the total space, withdrawn from food production. The colony accepted the reduction because a line that is lost takes three seasons to rebuild, while a missed harvest is made good in one.

One organisational consequence closes the module. The programme records for every line the estimated effective size instead of the number of plants, because the two quantities diverge when reproduction is unequal, and a line with two hundred plants of which twenty produce most of the seeds behaves like a much smaller line.

The estimate of the effective size uses the count of the seeds harvested per plant, an operation that the programme carries out anyway for the accounting of the harvest, so it costs no extra work.

## Why the lines of the greenhouses are not populations {#linee}

The lines of the programme of {{colonia}} violate almost all the conditions of the equilibrium, and the register of the generations lists which ones.

| Condition | State in the lines |
|---|---|
| random mating | violated, they pollinate themselves |
| absence of selection | violated, selection is the purpose |
| absence of migration | respected, the lines are isolated |
| absence of mutation | approximately respected |
| infinite population | violated, from 100 to 480 individuals |

The three violations make the equilibrium inapplicable as a description, and leave it useful as a reference.

| Quantity | In the lines | In a natural population |
|---|---|---|
| expected heterozygosity | close to zero | 2pq |
| effect of drift | strong | weak if the population is large |
| direction of the change | imposed by the programme | set by selection and drift |

The first row is the most important difference: a self-pollinating line tends towards complete homozygosity, so the heterozygous genotypes disappear and with them any possibility of an advantage of the heterozygote.

For this reason the programme keeps a set of lines crossed at every generation, where the heterozygosity is maintained and where the effects described by the following chapters can be observed.

## Questions {#esercizi}

::: esercizio The allele frequencies [base]
From 180 AA, 420 Aa and 400 aa, calculate p and q.
>>> soluzione
$p = (360+420)/2000 = 0.39$ and $q = (800+420)/2000 = 0.61$.
:::

::: esercizio Self-pollination [medio]
Why do seven generations of self-pollination produce almost pure lines?
>>> soluzione
Because the heterozygosity halves at every generation: from an initial 0.5 it falls to 0.0039 after seven, so fewer than four individuals in a thousand are left heterozygous.
:::

::: esercizio The minimum size [avanzato]
Why does the programme set one hundred individuals as the minimum for a conserved line?
>>> soluzione
Because the heterozygosity is lost at a pace of one over twice the size per generation, that is, half a per cent with one hundred individuals. In seven generations the overall loss reaches three and a half per cent, a value acceptable for a line meant to be crossed again.
:::
