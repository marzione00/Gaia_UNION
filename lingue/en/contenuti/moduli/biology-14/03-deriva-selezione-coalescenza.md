---
id: m03
titolo: Drift against selection, and coalescence
sottotitolo: The product of population and coefficient, and the backward look
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: genetic drift; fixation probability; product of population and coefficient; coalescence; most recent common ancestor; nearly neutral allele; neutral theory; molecular clock; substitution rate
fonti: M. Kimura, Nature 217, 624 (1968); J. F. C. Kingman, Stochastic Processes and their Applications 13, 235 (1982); Book of the galaxy, chapter “Genetic drift”, sections “Drift and selection”, “Coalescence” and “The neutral theory”
c-gr: g/9.81
---

The same incubator room houses the second table, which Eila Rantanen calls the table of the comparison, and this module derives its rows.

## When selection prevails {#prevale}

The probability that an allele with coefficient $s$ becomes fixed starting from a single copy is

$$u \simeq \frac{1 - \mathrm e^{-2s}}{1 - \mathrm e^{-4Ns}}$$

The ratio between this probability and that of a neutral allele, equal to $1/2N$, depends only on the product $S = 4Ns$.

$$\frac{u}{1/2N} \simeq \frac{S}{1-\mathrm e^{-S}}$$

| S = 4Ns | Ratio with respect to the neutral case | Interpretation |
|---|---|---|
| −10 | 4.5×10⁻⁴ | eliminated almost always |
| −1 | 0.58 | slightly disfavoured |
| 0 | 1.00 | neutral |
| 1 | 1.58 | slightly favoured |
| 10 | 10.0 | selection dominant |
| 100 | 100 | selection dominant |

The central rows define the interval in which drift and selection compete, that is, when the product is of the order of unity.

::: legge Criterion of prevalence
An allele behaves as neutral when the product of four times the effective size and the coefficient of selection is much smaller than one, and as selected when it is much larger.
:::

| Effective size | Coefficient below which the allele is almost neutral |
|---|---|
| 50 | 0.005 |
| 10³ | 2.5×10⁻⁴ |
| 10⁶ | 2.5×10⁻⁷ |
| 10⁹ | 2.5×10⁻¹⁰ |

The first row has a practical consequence: in the experimental lines of the programme any allele with a coefficient below half a per cent behaves as neutral, so drift dominates over a wide band of effects.

| Population of the colony | Threshold of neutrality |
|---|---|
| parallel lines, N = 50 | 0.5% |
| laboratory cultures, N = 10⁶ | 2.5×10⁻⁵ % |
| air recycling, N = 10⁹ | 2.5×10⁻⁸ % |

The third row shows a population in which even minimal differences of fitness are visible to selection, and the comparison with the first is the experimental content of the programme.

## Coalescence {#coalescenza}

The same process is described by looking backwards, from the present copies towards their common ancestor.

| Quantity | Expected value |
|---|---|
| time at which two copies coalesce | 2N generations |
| time at which all the copies of a sample coalesce | about 4N |
| time at which two copies of a large sample coalesce | 2N |

The first row has an immediate demonstration: two copies have probability $1/2N$ of coalescing at every generation, so the expected time is the inverse of that probability.

| Effective size | Coalescence time of two copies |
|---|---|
| 50 | 100 generations |
| 10³ | 2,000 |
| 10⁶ | 2×10⁶ |
| 10⁴, human population | 2×10⁴ generations, about 500,000 years |

The last row is the value estimated for the common ancestor of two human copies taken at random, and it corresponds to a time much greater than the age of our species, because the coalescence of a single site precedes the formation of the species.

| Sample | Total coalescence time expected |
|---|---|
| 2 copies | 2N |
| 10 copies | 3.6 N |
| 100 copies | 3.96 N |
| infinite copies | 4 N |

The fourth row shows the saturation: doubling the sample adds very little to the total time, because the recent coalescences are rapid and the ancient ones concern few lines.

## The neutral theory {#neutrale}

If most of the substitutions are neutral, the rate at which they accumulate has a notable form.

The neutral mutations that appear per generation are $2N\mu$, and each one becomes fixed with probability $1/2N$, so

$$k = 2N\mu \cdot \frac{1}{2N} = \mu$$

::: legge Neutral rate of substitution
The rate of substitution equals the rate of mutation, independently of the size of the population.
:::

The result is the basis of the molecular clock: the divergence between two lines separated by a time $t$ is

$$d = 2\mu t$$

because the substitutions accumulate in both lines.

| Time of separation | Divergence expected, μ = 10⁻⁹ |
|---|---|
| 10⁶ years | 2.0×10⁻³ |
| 10⁷ years | 2.0×10⁻² |
| 10⁸ years | 0.20 |
| 10⁹ years | saturation |

The last row signals the limit of the method: beyond a divergence of a few tenths, multiple substitutions at the same site hide a part of the events, and the linear relation fails.

::: figura libro-orologio
{"w":730,"h":135,"items":[{"t":"rect","p":[20,30,200,56],"c":"body","r":4},{"t":"poly","pts":[[20,30],[220,30],[220,86],[20,86]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[120,55],"s":"new mutations","c":"force2","size":12},{"t":"text","p":[120,69],"s":"per generation: 2Nμ","c":"force2","size":12},{"t":"text","p":[250,64],"s":"×","c":"ax","size":20},{"t":"rect","p":[280,30,200,56],"c":"body","r":4},{"t":"poly","pts":[[280,30],[480,30],[480,86],[280,86]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[380,55],"s":"probability of","c":"force4","size":12},{"t":"text","p":[380,69],"s":"fixation: 1/(2N)","c":"force4","size":12},{"t":"text","p":[510,64],"s":"=","c":"ax","size":20},{"t":"rect","p":[540,30,170,56],"c":"body","r":4},{"t":"poly","pts":[[540,30],[710,30],[710,86],[540,86]],"close":true,"c":"force","w":1.6},{"t":"text","p":[625,55],"s":"substitutions per","c":"force","size":12},{"t":"text","p":[625,69],"s":"generation: μ","c":"force","size":12},{"t":"text","p":[365,120],"s":"large populations produce more mutations, but each is fixed more rarely","c":"muted","size":11}]}
---
Why the rate of neutral substitution is equal to the mutation rate. In a population of $N$ individuals $2N\mu$ new mutations appear per generation, each with probability $1/(2N)$ of being fixed: the product is $\mu$, whatever $N$ is.
:::

## The comparison in the cultures {#colture}

| Culture | Rate of substitution expected | Measured |
|---|---|---|
| parallel lines, N = 50 | 1.4×10⁻⁹ | 1.5×10⁻⁹ |
| laboratory, N = 10⁶ | 1.4×10⁻⁹ | 1.3×10⁻⁹ |
| air recycling, N = 10⁹ | 1.4×10⁻⁹ | 0.9×10⁻⁹ |

The first two rows confirm the independence from the size, and the third shows a departure of thirty-five per cent downwards.

The explanation is selection: in a population of a billion even slightly harmful mutations are eliminated, so a part of the substitutions expected does not happen and the rate observed falls below the rate of mutation.

| Population | Fraction of the mutations that behaves as neutral |
|---|---|
| N = 50 | over 99% |
| N = 10⁶ | 93% |
| N = 10⁹ | 64% |

The third row is consistent with the departure observed, and the register of the lines reports it as the most direct check of the nearly neutral theory, according to which the fraction of mutations that are effectively neutral depends on the size of the population.

## What coalescence allows one to estimate {#stimare}

Looking backwards has a practical advantage: it allows the effective size to be derived from a present sample, without knowing the history of the population.

| Measurable quantity | Relation with the size |
|---|---|
| number of differences between two sequences | 4Nμ |
| number of polymorphic sites in a sample | grows with the logarithm of the sample |
| mean heterozygosity | 4Nμ/(1+4Nμ) |
| distribution of the allele frequencies | predicted by the neutral theory |

The first row is the most used method: by counting the differences between two sequences and knowing the rate of mutation one derives the product of size and rate, and hence the size.

| Culture | Heterozygosity per site measured | 4Nμ derived | Effective size estimated |
|---|---|---|---|
| air recycling | 0.71 | 2.45 | 4.4×10⁸ |
| laboratory | 0.0061 | 6.1×10⁻³ | 1.1×10⁶ |
| parallel lines | 0.019 | distorted sample | not estimable |

The third row shows the limit of the method: the six sites followed were chosen because they are polymorphic, so their heterozygosity overestimates the mean of the genome by five orders of magnitude, and the formula applied to that value would give a size devoid of sense.

| Method of estimating the effective size | Applicable to |
|---|---|
| differences between sequences | large populations |
| decay of the heterozygosity over time | lines followed for many generations |
| variance of the frequencies between parallel lines | sets of lines |
| direct count of the cells transferred | laboratory cultures |

Rows two and three are the ones that the programme uses for the small lines, and the fourth supplies an independent control.

| Line | Size from the count | From the variance of the frequencies | From the decay of H |
|---|---|---|---|
| group A | 50 | 47 | 52 |
| group B | 50 | 44 | 49 |
| group C | 200 | 171 | 183 |

The three columns agree within fifteen per cent, and the downward departures of the last two are expected, because the effective size is always smaller than the census one when the number of descendants varies between individuals.

Rantanen notes in the register of the lines that the agreement between three independent methods is the methodological result that the programme is proudest of, because each one depends on different assumptions and an error in a single one of them would be visible.

The register of the lines adds that the effective size estimated from the sequences is about two times lower than the census one in the recycling culture, and that the gap is explained by the transfers: every passage of culture takes a sample, so it imposes a periodic bottleneck, and the module on the bottlenecks shows how the harmonic mean takes it into account.

## Drift at the origin of life {#origine}

The theory has an application that the chapter on the origin of life takes up: in a very small population of replicators, even a clearly superior variant is lost almost always.

| Size of the population of replicators | Coefficient below which the variant is neutral |
|---|---|
| 10 | 0.025 |
| 100 | 0.0025 |
| 10³ | 2.5×10⁻⁴ |

The first row describes a primordial compartment with a few dozen molecules, where only an advantage greater than two and a half per cent would be visible to selection.

| Quantity of a primordial compartment | Value estimated |
|---|---|
| volume of a vesicle | 10⁻¹⁵ L |
| concentration of RNA | 10⁻⁶ mol/L |
| molecules per vesicle | 600 |
| copies of a given sequence | from 1 to 10 |

The last row is the number that counts: with few copies per compartment drift dominates over any internal selection, and the effective selection acts between compartments instead of between molecules.

| Level | Effective size | Dominant process |
|---|---|---|
| molecules in a vesicle | 1-10 | drift |
| vesicles in a pond | 10¹² | selection |

The comparison between the two rows is the main argument in favour of compartmentation. It retains the advantage of a variant and at the same time moves selection to a level at which the population is numerous enough to make it effective.

Eila Rantanen notes in the register that this is the only point at which the programme of the colony touches the origin of life, and that the contribution is theoretical instead of experimental, because no culture reproduces a population of ten individuals.

## Why the criterion uses the product {#prodotto}

The criterion of prevalence compares two shifts of a different nature, and the product arises from that comparison.

| Process | Shift per generation |
|---|---|
| selection | proportional to s, that is, sp(1−p) |
| drift | proportional to the root of p(1−p)/2N |

The ratio between the two, calculated at an intermediate frequency, is

$$\frac{s\,p(1-p)}{\sqrt{p(1-p)/2N}} = s\sqrt{2N\,p(1-p)}$$

which for a frequency close to one half is of the order of $s\sqrt{N}$, and the comparison with unity gives a threshold that scales as the inverse of the root of the size instead of as its inverse.

| Criterion | Threshold |
|---|---|
| comparison between shifts in one generation | proportional to 1/√N |
| comparison between overall outcomes | proportional to 1/N |

The second row is the correct one, and the difference between the two explains a recurrent mistake.

| Reason for the difference | Explanation |
|---|---|
| the shifts from drift accumulate as a root | over many generations the variances add |
| the shifts from selection accumulate linearly | every generation adds the same quantity |
| over a path whose duration is proportional to N | the ratio gains another factor root of N |

The third row completes the calculation: the path from the initial frequency to fixation lasts a time proportional to the size, so selection accumulates an effect proportional to $sN$ while drift accumulates one proportional to the root of $N$ multiplied by the root of the time, that is, $\sqrt{N}\sqrt{N}$.

The result is that the correct comparison concerns the product of size and coefficient, and the register of the lines notes that the intuitive derivation based on a single generation gives the wrong answer by a factor root of N.

## Questions {#esercizi}

::: esercizio The criterion of prevalence [base]
In a population of 50 effective individuals, below which coefficient does an allele behave as neutral?
>>> soluzione
Below $1/4N = 0.005$, that is, half a per cent.
:::

::: esercizio The neutral rate [medio]
Why does the neutral rate of substitution not depend on the size of the population?
>>> soluzione
Because the mutations that appear per generation grow in proportion to the size, while the probability that each one becomes fixed decreases in the same proportion: the two factors cancel and only the rate of mutation is left.
:::

::: esercizio The departure in large populations [avanzato]
Why is the rate measured in the population of a billion lower than the rate of mutation?
>>> soluzione
Because in a very large population the threshold of neutrality is extremely low, equal to a quarter of the inverse of the size, so only the mutations with an effect smaller than two tenths of a billionth behave as neutral. All the others, although their effects are minute, are eliminated by selection and contribute no substitutions.
:::
