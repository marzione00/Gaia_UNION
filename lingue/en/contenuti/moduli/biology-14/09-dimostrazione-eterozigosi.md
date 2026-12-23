---
id: m09
titolo: The decay of heterozygosity, derived
sottotitolo: From the probability of coincidence to the equilibrium with mutation
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: heterozygosity; loss of heterozygosity; effective population; coalescence; neutral mutation; genetic drift
fonti: M. Kimura, T. Ohta, Genetics 61, 763 (1969); Book of the galaxy, chapter “Genetic drift”, section “The loss of variability”
c-gr: g/9.81
---

The deposit of sulphate crystals in the secondary branch of the tube serves as a classroom, and Eila Rantanen gives the demonstration there with the portable blackboard.

## The starting point {#partenza}

The heterozygosity is defined as the probability that two copies taken at random in the population are of different alleles.

| Equivalent definition | Formulation |
|---|---|
| probability of difference | 1 minus the probability of identity |
| for two alleles | 2pq |
| for many alleles | 1 minus the sum of the squares of the frequencies |

The first row is the one that the demonstration uses, because the probability of identity is calculated directly.

## The probability of identity {#identita}

Two copies of the next generation can come from the same parental copy or from different copies.

| Case | Probability | Identity |
|---|---|---|
| same parental copy | 1/2N | certain |
| different parental copies | 1−1/2N | equal to the identity of the previous generation |

Calling $F$ the probability of identity, that is, one minus the heterozygosity, one obtains

$$F_{t+1} = \frac{1}{2N} + \left(1-\frac{1}{2N}\right)F_t$$

Subtracting both sides from one:

$$1 - F_{t+1} = \left(1-\frac{1}{2N}\right)(1-F_t)$$

that is, in terms of heterozygosity,

::: legge Decay of the heterozygosity
$$H_{t+1} = \left(1-\frac{1}{2N}\right)H_t \qquad \Longrightarrow \qquad H_t = H_0\left(1-\frac{1}{2N}\right)^t$$
:::

For large sizes the exponential approximation is convenient, because the logarithm of one minus a small number is about the opposite of that number:

$$H_t \simeq H_0\,\mathrm e^{-t/2N}$$

| t/2N | Exact factor, N = 50 | Approximated |
|---|---|---|
| 0.25 | 0.778 | 0.779 |
| 0.5 | 0.605 | 0.607 |
| 1 | 0.366 | 0.368 |
| 2 | 0.134 | 0.135 |
| 4 | 0.018 | 0.018 |

The two columns coincide to three figures, so the approximation is adequate already for fifty individuals.

## The equilibrium with mutation {#equilibrio}

Introducing mutation, two copies are identical only if they descend from the same copy without either of the two having mutated.

With a rate $\mu$ per copy per generation, the probability that neither of the two mutates is about $1-2\mu$, so

$$F_{t+1} = \left[\frac{1}{2N} + \left(1-\frac{1}{2N}\right)F_t\right](1-2\mu)$$

At equilibrium $F_{t+1}=F_t=F$, and solving one obtains

$$F \simeq \frac{1}{1+4N\mu}$$

::: legge Heterozygosity at equilibrium
$$H = 1 - F \simeq \frac{4N\mu}{1+4N\mu}$$
:::

The product $4N\mu$ is the only parameter, and it measures the ratio between the pace at which mutation produces variability and that at which drift destroys it.

| 4Nμ | H | Interpretation |
|---|---|---|
| 0.01 | 0.0099 | drift dominates, population almost homogeneous |
| 0.1 | 0.091 | drift dominates |
| 1 | 0.500 | the two processes balance each other |
| 10 | 0.909 | mutation dominates, population very varied |

## The connection with coalescence {#coalescenza}

The same formula is derived by looking backwards, and the comparison between the two paths clarifies the meaning of the parameter.

Two copies coalesce after a mean time of $2N$ generations, and along the two branches they accumulate mutations at a pace $2\mu$ per overall generation.

| Quantity | Expected value |
|---|---|
| coalescence time | 2N |
| mutations accumulated on the two branches | 2μ per generation |
| differences expected between two copies | 4Nμ |

The third row coincides with the numerator of the formula of the heterozygosity, and the coincidence is the content of the theorem: the number of differences expected between two copies is the product of four times the size and the rate of mutation.

The complete formula, with the denominator, takes into account the fact that a probability stays below one: when the differences expected become many, the heterozygosity saturates instead of growing.

Rantanen closes the demonstration by observing that the two paths, forwards and backwards, give the same result with very different labour, and that the second is the one used in practice because it starts from the data available instead of from the history.

## From the result to the data {#dati}

The formula is applied to the data of the programme of {{colonia}} in two ways, and the comparison between them is a control.

| Use | Quantity known | Quantity derived |
|---|---|---|
| prediction | size and time | heterozygosity expected |
| estimate | heterozygosity and time | effective size |

The second row is the one used in practice, and it requires the initial heterozygosity to be known.

| Quantity | Value in the lines |
|---|---|
| initial heterozygosity | 0.500 |
| heterozygosity after 200 generations | 0.067 |
| ratio | 0.134 |
| logarithm of the ratio | −2.010 |
| size derived | 49.8 |

The last row is obtained by dividing the number of generations by twice the absolute value of the logarithm, that is, two hundred divided by four point zero two.

| Source of error in the estimate | Contribution |
|---|---|
| uncertainty on the initial heterozygosity | ±2% |
| uncertainty on the later measurements | ±3% |
| number of generations | ±1% |
| mutation neglected | ±0.1% |

The sum in quadrature is three point seven per cent, so the estimate is forty-nine point eight plus or minus two, and it is the most precise of the three that the programme possesses.

Rantanen notes in the register of the lines that the precision depends on having many intermediate measurements instead of the extremes alone: using the whole series the uncertainty falls to four per cent, while with the comparison between beginning and end alone it would stay at seven.

## Questions {#esercizi}

::: esercizio The probability of coincidence [base]
Why do two copies have probability 1/2N of coming from the same parental copy?
>>> soluzione
Because the first comes from any one of the $2N$ parental copies, and the second has probability one in $2N$ of coming from that very one.
:::

::: esercizio The exponential approximation [medio]
Why is the power approximated with an exponential?
>>> soluzione
Because the logarithm of $1-1/2N$ is about $-1/2N$ when the size is large, so raising to the $t$ amounts to multiplying the exponent by $t$, and one obtains the exponential of minus $t$ divided by $2N$.
:::

::: esercizio The two paths [avanzato]
Why is the backward calculation preferable in practice?
>>> soluzione
Because it starts from what is measured, that is, the differences between present copies, instead of from an unknown initial condition. The forward calculation requires the starting heterozygosity and the number of generations elapsed to be known, information that for a natural population is almost always missing.
:::
