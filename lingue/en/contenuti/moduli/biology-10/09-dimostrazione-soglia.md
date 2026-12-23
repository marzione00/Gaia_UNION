---
id: m09
titolo: The error threshold, derived
sottotitolo: From the selective advantage to the maximum length, step by step
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: error threshold; copying accuracy; geometric growth; polymerase ribozyme
fonti: M. Eigen, Naturwissenschaften 58, 465 (1971); M. Eigen, P. Schuster, The Hypercycle, 1979; Book of the galaxy, chapter “The RNA world”, section “Ribozymes that copy RNA”
c-gr: g/9.81
---

The deposit of sulfate crystals on the polygonal plain is the place where Lena Vogt works through the demonstration, because those crystals grow through cycles of freezing and thawing and the classes have seen them form.

The derivation takes half a page and its consequences are the core of the whole chapter.

## The starting point {#partenza}

Consider a population with two types of molecule: the functional sequence and all the defective variants.

The functional sequence has an advantage $s$ in multiplication: in each cycle it produces $s$ times as many copies as a variant.

Its copies, however, are only partly functional. If the accuracy per nucleotide is $q$ and the length is $L$, the fraction of exact copies is

$$Q = q^L .$$

The other copies end up among the variants.

## The balance {#bilancio}

The number of functional molecules, in relation to that of the variants, changes from cycle to cycle according to

$$N_{n+1} = s \, Q \, N_n ,$$

because each produces $s$ copies and only the fraction $Q$ of them is still functional.

The sequence is maintained in the population when that factor exceeds one:

$$s \, Q > 1 \quad \Longleftrightarrow \quad s \, q^L > 1$$

## The passage to logarithms {#logaritmi}

Taking the logarithm of both sides:

$$\ln s + L \ln q > 0$$

Since $q$ is smaller than one, its logarithm is negative, so when dividing by it the inequality is reversed:

$$L < \frac{\ln s}{-\ln q}$$

For an accuracy close to one it is best to approximate the denominator:

$$-\ln q = -\ln(1 - (1-q)) \simeq 1 - q$$

::: legge Eigen’s error threshold
$$L < \frac{\ln s}{1 - q}$$
The maximum length that can be conserved grows as the logarithm of the selective advantage and as the inverse of the error rate.
:::

## What the formula says {#dice}

The two dependences have very different weights, and this is the point that the demonstration serves to establish.

| Change | Effect on the maximum length |
|---|---|
| doubling the selective advantage, from 10 to 20 | adds 30% of the length |
| multiplying the advantage by ten | doubles the length, from s = 10 to s = 100 |
| halving the error rate | doubles the length |
| reducing the error rate ten times | multiplies the length by ten |

The last two rows are proportional, the first two logarithmic, so improving the accuracy pays much more than increasing the advantage.

| q | Error rate | Maximum L with s = 10 |
|---|---|---|
| 0.90 | 0.10 | 23 |
| 0.95 | 0.05 | 46 |
| 0.99 | 0.01 | 230 |
| 0.995 | 0.005 | 461 |
| 0.999 | 0.001 | 2,303 |
| 0.9999 | 0.0001 | 23,026 |

The last row corresponds to the accuracy of a DNA polymerase without proofreading, and the length of twenty-three thousand nucleotides is of the order of a viral genome.

With proofreading and repair the accuracy of the cell reaches $10^{-9}$ or $10^{-10}$ per nucleotide, and the length that can be conserved reaches billions.

## The paradox {#paradosso}

The formula poses a circular problem, which Eigen himself identified.

To conserve a long genome a high accuracy is needed; to have a high accuracy correcting enzymes are needed; to encode those enzymes a long genome is needed.

| Requirement | Requires |
|---|---|
| long genome | high accuracy |
| high accuracy | complex enzymes |
| complex enzymes | long genome |

The circle closes, and the solution that Eigen developed from 1977 with Peter Schuster is the **hypercycle**: a set of short molecules, each below the threshold, that help one another in a ring of catalysis.

Each molecule remains short enough to be conserved, and the whole carries more information than each.

The model has a known flaw: a hypercycle is vulnerable to parasites, that is, to molecules that receive help without giving any, and its stability requires compartments.

## The check on the laboratory data {#verifica}

The demonstration closes by comparing the formula with the measurements of the programme.

| System | q measured | s estimated | L predicted | L observed |
|---|---|---|---|---|
| copying on a template in solution | 0.89 | 5 | 14 | 5 |
| copying on a template in ice | 0.975 | 5 | 64 | 28 |
| polymerase ribozyme, literature | 0.989 | 10 | 208 | 206 |

The first two rows have observed lengths smaller than those predicted, and the reason is that the threshold sets an upper limit: the actual length also depends on processivity, that is, on how many nucleotides the copying manages to add before it stops.

The third row coincides, and this coincidence is remarkable: the polymerase ribozyme of 2013 copies exactly the length that the threshold allows, as if selection in a test tube had brought it to the limit.

Vogt closes the demonstration with a warning: the coincidence depends on the estimated advantage, and with an advantage of 5 the predicted length would drop to 145 nucleotides. The comparison therefore indicates only that the threshold is near.

## Questions {#esercizi}

::: esercizio The maximum length [base]
With accuracy 0.97 and advantage 20, what is the maximum length?
>>> soluzione
$L < \ln 20/(1-0.97) = 3.00/0.03 = 100$ nucleotides.
:::

::: esercizio Accuracy against advantage [medio]
Does it pay more to double the selective advantage or to halve the error rate?
>>> soluzione
Halving the error rate, because it doubles the maximum length, while doubling the advantage increases it only by the ratio of the logarithms, that is, by thirty per cent when going from ten to twenty.
:::

::: esercizio The paradox and the hypercycle [avanzato]
Explain Eigen’s paradox and why the hypercycle solves it only in part.
>>> soluzione
The paradox is circular: a long genome requires a high accuracy, the high accuracy requires correcting enzymes, and those enzymes require a long genome in order to be encoded. The hypercycle breaks the circle by distributing the information over several short molecules, each below its own threshold, which catalyse one another in a ring: the whole carries more information than any single molecule, without any of them violating the threshold. The solution is partial because the ring is vulnerable to parasites, that is, to molecules that receive help without giving any, and it holds only if each set is enclosed in a compartment.
:::
