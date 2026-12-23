---
id: m09
titolo: The allele frequency, derived
sottotitolo: From fitness to the time of replacement
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: fitness; selection coefficient; allele frequency; directional selection; heterozygote advantage
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §21.3; Book of the galaxy, chapter “Heredity and natural selection”, section “Fitness and selection”
c-gr: g/9.81
---

The deposit of gypsum crystals upstream of the greenhouses serves as an outdoor classroom, and Mirka Jelínková gives the demonstration there with the portable blackboard.

## The starting point {#partenza}

Consider a haploid population with two types, of frequencies $p$ and $1-p$, in which the first leaves $1+s$ times the descendants of the second.

| Quantity | Before reproduction | Contribution to the next generation |
|---|---|---|
| favoured type | p | p(1+s) |
| disfavoured type | 1−p | 1−p |
| total | 1 | 1+sp |

The third row is the mean fitness of the population, and it serves to normalise the frequencies.

## The next frequency {#successiva}

Dividing the contribution of the favoured type by the total:

$$p' = \frac{p(1+s)}{1+sp}$$

The variation per generation is obtained by subtracting $p$:

$$\Delta p = \frac{p(1+s) - p(1+sp)}{1+sp} = \frac{sp(1-p)}{1+sp}$$

The numerator contains the product $p(1-p)$, which vanishes at the extremes and is one quarter at the halfway point, so selection is most effective when both types are abundant.

| p | p(1−p) | Δp with s = 0.2 |
|---|---|---|
| 0.01 | 0.0099 | 0.0020 |
| 0.10 | 0.090 | 0.0176 |
| 0.50 | 0.250 | 0.0455 |
| 0.90 | 0.090 | 0.0153 |
| 0.99 | 0.0099 | 0.0017 |

## The passage to the ratio {#rapporto}

The formula becomes much simpler if the ratio between the two frequencies is considered instead of the frequency itself.

$$\frac{p'}{1-p'} = \frac{p(1+s)/(1+sp)}{(1-p)/(1+sp)} = (1+s)\,\frac{p}{1-p}$$

The common denominator cancels, and the ratio is multiplied by $1+s$ at every generation.

::: legge Geometric growth of the ratio
$$\frac{p_t}{1-p_t} = (1+s)^t\,\frac{p_0}{1-p_0}$$
The ratio between the frequencies of the two types grows in geometric progression, with a common ratio equal to one plus the coefficient of selection.
:::

The result turns a non-linear problem into a linear one, because the logarithm of the ratio grows by a constant quantity at every generation.

## The time of replacement {#tempo}

Taking the logarithm and solving for $t$:

$$t = \frac{\ln\dfrac{p_1}{1-p_1} - \ln\dfrac{p_0}{1-p_0}}{\ln(1+s)}$$

| Passage | Numerator | s = 0.5 | s = 0.2 | s = 0.05 |
|---|---|---|---|---|
| 0.01 to 0.99 | 9.19 | 23 | 50 | 188 |
| 0.05 to 0.95 | 5.89 | 15 | 32 | 121 |
| 0.20 to 0.80 | 2.77 | 7 | 15 | 57 |

The numerator depends only on the extremes of the passage, the denominator only on the coefficient, so the table is built with two multiplications.

## The diploid case {#diploide}

In diploids the fitness is assigned to the three genotypes, and the mean fitness is

$$\bar w = p^2 w_{AA} + 2pq\,w_{Aa} + q^2 w_{aa}$$

The next frequency of the allele A is obtained by counting its copies weighted by the fitness:

$$p' = \frac{p^2 w_{AA} + pq\,w_{Aa}}{\bar w}$$

In the case of an advantage of the heterozygote, with fitness $1-s_1$, $1$ and $1-s_2$, the frequency stabilises where the variation vanishes.

Imposing $p' = p$ gives, after simplification,

::: legge Equilibrium with an advantage of the heterozygote
$$q^* = \frac{s_1}{s_1+s_2}$$
:::

| s₁ | s₂ | q* | Numerical check |
|---|---|---|---|
| 0.1 | 0.9 | 0.100 | stable |
| 0.3 | 0.3 | 0.500 | stable |
| 0.6 | 0.2 | 0.750 | stable |

The third column is derived from the formula, and the fourth indicates that the equilibrium is stable: a deviation in one direction produces a variation in the other.

| Initial frequency | After 10 generations, with s₁ = 0.3 and s₂ = 0.3 |
|---|---|
| 0.10 | 0.40 |
| 0.30 | 0.47 |
| 0.70 | 0.53 |
| 0.90 | 0.60 |

The four rows converge towards one half, and the convergence is slower near the equilibrium because the variation vanishes there.

Jelínková closes the demonstration by observing that the equilibrium explains how a population can maintain a harmful allele in homozygosity indefinitely, and that the case of the barley of the sixth season is an example of it in the greenhouses.

## What the derivation assumes {#assunzioni}

The demonstration rests on four assumptions, and each one excludes a real phenomenon.

| Assumption | Phenomenon excluded | Effect of including it |
|---|---|---|
| infinite population | genetic drift | introduces random fluctuations |
| separate generations | overlap between generations | complicates the calculation without changing the outcome |
| constant fitness | dependence on the frequency | can produce equilibria |
| a single locus | interaction between genes | can reverse the direction of selection |

The third row describes a frequent case: when the fitness of a genotype depends on how rare it is, selection maintains both alleles instead of eliminating one of them.

| Type of dependence | Outcome |
|---|---|
| the rare one is favoured | stable polymorphism |
| the common one is favoured | one of the two becomes fixed |
| no dependence | dynamics of the formula |

The first row is observed in the greenhouses with the pathogens absent and in natural populations with the parasites, where a rare genotype escapes recognition.

The fourth row of the list is the most insidious: an allele favourable in one genetic context can turn out harmful in another, so its fitness depends on the rest of the genome.

| Interaction | Effect on selection |
|---|---|
| independent genes | the formula holds for each one |
| genes that interact | the fitness of one allele depends on the other |
| genes associated on the same chromosome | selection acts on the combination |

The third row is the case that the programme met with the colour of the pod and the position of the flowers, and Jelínková notes that in that case the two traits have to be treated as a single trait until a recombinant individual is found.

## Questions {#esercizi}

::: esercizio The maximum variation [base]
At which frequency is the variation per generation largest?
>>> soluzione
Around one half, because the numerator contains the product of the frequency and its complement, largest at 0.5. The denominator shifts the maximum slightly towards smaller values.
:::

::: esercizio The time of replacement [medio]
How many generations to pass from 0.05 to 0.95 with s = 0.2?
>>> soluzione
The numerator is $2\ln 19 = 5.89$, so $t = 5.89/\ln 1.2 = 32$ generations.
:::

::: esercizio The simplification of the ratio [avanzato]
Why does passing to the ratio between the frequencies linearise the problem?
>>> soluzione
Because the normalisation, that is, the division by the mean fitness, is common to the numerator and the denominator of the ratio and cancels. Only the multiplication by the factor of relative fitness is left, so the ratio follows an exact geometric progression instead of a non-linear recurrence.
:::
