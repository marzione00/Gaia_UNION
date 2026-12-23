---
id: m09
titolo: The threshold and the conserved fraction, derived
sottotitolo: From the balance of a population to the length limit
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: error threshold; error catastrophe; mutation rate; Poisson distribution
fonti: M. Eigen, Naturwissenschaften 58, 465 (1971); M. Eigen, P. Schuster, The Hypercycle, 1979; Book of the galaxy, chapter “Mutations and the error threshold”, section “The error threshold”
c-gr: g/9.81
---

The deposit of olivine crystals exposed north of the trench serves as a meeting point for the lessons outside, and Siv Hovland works through the demonstration there with the portable blackboard.

## The hypotheses {#ipotesi}

**First assumption.** A functional sequence produces $\sigma$ times more descendants than the defective variants.

**Second assumption.** Every position mutates independently with probability $\mu$ per replication.

**Third assumption.** A defective variant does not become functional again, because the functional sequences are a minimal fraction of all of them.

The third assumption is the one that simplifies the calculation, and it holds as long as the length is large enough to make back mutation negligible.

## The fraction of exact copies {#frazione}

The probability that none of the $L$ positions mutates is

$$Q = (1-\mu)^L$$

For small $\mu$ the exponential approximation is convenient:

$$Q = \mathrm e^{L\ln(1-\mu)} \simeq \mathrm e^{-\mu L}$$

because the logarithm of one minus $\mu$ is about minus $\mu$.

| μL | Exact Q with μ = 10⁻³ | Approximate Q |
|---|---|---|
| 0.1 | 0.9048 | 0.9048 |
| 0.5 | 0.6063 | 0.6065 |
| 1.0 | 0.3677 | 0.3679 |
| 2.0 | 0.1352 | 0.1353 |
| 3.0 | 0.0497 | 0.0498 |

The two columns coincide to three figures, so the approximation is adequate.

## The balance {#bilancio}

Let $N$ be the number of functional sequences and $M$ that of the variants. At every generation:

$$N' = \sigma Q N, \qquad M' = M + \sigma(1-Q)N$$

The first relation says that the functional sequences are multiplied by the advantage and by the exact fraction; the second that the mutated copies are added to the variants.

The functional sequence is maintained when its own growth factor exceeds that of the population, and in the limiting case in which the variants are multiplied by one one obtains

$$\sigma Q > 1$$

## The threshold {#soglia}

Substituting the expression of $Q$:

$$\sigma\,\mathrm e^{-\mu L} > 1 \quad \Longrightarrow \quad \mathrm e^{-\mu L} > \frac{1}{\sigma}$$

Taking the logarithm of both sides and changing the sign:

::: legge Error threshold
$$\mu L < \ln\sigma \qquad \text{that is} \qquad L < \frac{\ln\sigma}{\mu}$$
The product of mutation rate and length must stay below the logarithm of the selective advantage.
:::

## The fraction at equilibrium {#equilibrio}

Below the threshold the population reaches an equilibrium in which the functional fraction is

$$x = \frac{\sigma Q - 1}{\sigma - 1}$$

The formula is obtained by requiring that the fraction stay constant from generation to generation, that is, that the growth factor of the functional part equal that of the whole population.

| σ | μL | Q | x |
|---|---|---|---|
| 2 | 0.2 | 0.819 | 0.637 |
| 2 | 0.5 | 0.607 | 0.213 |
| 2 | 0.693 | 0.500 | 0 |
| 10 | 1.0 | 0.368 | 0.298 |
| 10 | 2.0 | 0.135 | 0.039 |
| 100 | 3.0 | 0.050 | 0.040 |

The rows with zero mark the threshold, and the comparison between the second and the fifth shows that the conserved fraction collapses long before the threshold is reached.

| Distance from the threshold | Functional fraction with σ = 10 |
|---|---|
| μL = 0.5 ln σ | 0.240 |
| μL = 0.8 ln σ | 0.065 |
| μL = 0.9 ln σ | 0.029 |
| μL = 0.95 ln σ | 0.014 |
| μL = ln σ | 0 |

The pattern explains why the error catastrophe is perceived as a sudden collapse. Half way to the threshold only a quarter of the population is left in functional form, and at eighty per cent of the distance a fifteenth of it is left: most of the information is lost long before the limit is reached.

## The two readings of the formula {#letture}

| Quantity fixed | Quantity limited | Reading |
|---|---|---|
| rate and advantage | length | how much genome can be conserved |
| length and advantage | rate | how much can be got wrong |
| length and rate | advantage | how much better one has to be |

The third row is the least used and the most useful in the programme of this colony: given the length of the genome and the rate measured in the shafts, the formula says what selective advantage is needed for the population to conserve its own sequence.

Hovland closes the demonstration by observing that the formula contains three quantities and that fixing two of them to derive the third is the only way of using it on real data, because no experiment measures all of them together.

## What the formula does not contain {#assenze}

The derivation rests on three assumptions, and each one excludes a real phenomenon.

| Assumption | Phenomenon excluded | Effect of including it |
|---|---|---|
| no back mutation | return of a variant to the functional form | raises the threshold slightly |
| all the variants equivalent | gradation of the effects | moves the threshold, one way or the other |
| infinite population | genetic drift | introduces Muller’s ratchet |

The second row is the strongest simplification: in the formula a sequence is either functional or defective, while in reality a continuum of efficiencies exists.

| Model | Prediction about the transition |
|---|---|
| two classes, as in the derivation | the functional fraction vanishes at the threshold |
| many classes of efficiency | the transition widens and softens |
| with back mutations | a small functional fraction always remains |

The third row has a practical consequence for the experiments of lethal mutagenesis: the population never goes entirely extinct through the threshold alone, and the extinction observed also depends on the finite size of the population.

| Size of the population | Outcome beyond the threshold |
|---|---|
| infinite, in the model | functional fraction null, population present |
| 10¹² | extinction in a few dozen generations |
| 10⁶ | extinction in a few generations |

The two final rows explain why the therapy works: beyond the threshold the population loses the functional sequence and, being finite, goes extinct instead of surviving in a degraded form.

Hovland closes the demonstration with this clarification, because the notebook of the substitutions reports a mistake of the second season in which a population that survived beyond the predicted threshold was interpreted as a failure of the model, while it depended on back mutations on a short genome.

## Questions {#esercizi}

::: esercizio The exponential approximation [base]
Why is $(1-\mu)^L$ approximated by $\mathrm e^{-\mu L}$?
>>> soluzione
Because the logarithm of $1-\mu$ is about $-\mu$ when $\mu$ is small, so $L\ln(1-\mu) \simeq -\mu L$ and the exponential of that quantity approximates the power.
:::

::: esercizio The conserved fraction [medio]
With σ = 2 and μL = 0.5, what functional fraction at equilibrium?
>>> soluzione
$Q = \mathrm e^{-0.5} = 0.607$, so $x = (2 \times 0.607 - 1)/1 = 0.213$, that is, twenty-one per cent.
:::

::: esercizio The third reading [avanzato]
A genome of 5,000 nucleotides has a rate of 2×10⁻⁴ per nucleotide. What selective advantage is needed?
>>> soluzione
The product is $\mu L = 5000 \times 2\times10^{-4} = 1.0$, so what is needed is $\ln\sigma > 1$, that is, $\sigma > 2.72$. The population must produce at least two point seven times more descendants than the defective variants in order to conserve its own sequence.
:::
