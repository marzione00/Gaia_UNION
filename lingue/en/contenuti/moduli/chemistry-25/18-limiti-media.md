---
id: m18
titolo: Where the average misleads
sottotitolo: The limits of average quantities in the description of a polymer
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:sorgente
concetti: number-average molar mass; weight-average molar mass; polydispersity index; degree of polymerisation; crystallinity; Carothers equation
fonti: P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, chapter 8; R. J. Young, P. A. Lovell, Introduction to Polymers, 3rd edition, CRC Press, 2011, chapter 3; G. Odian, Principles of Polymerization, 4th edition, Wiley, 2004, chapter 1; F. W. Billmeyer, Textbook of Polymer Science, 3rd edition, Wiley, 1984, chapter 6; Book of the galaxy, chapter “Polymers and materials”, section “Long chains from almost complete reactions”
---

## The general problem {#generale}

A polymer is described with three numbers, two averages and an index, and the whole chapter has used them.

This module lists the cases in which those three numbers leave out the information that decides the behaviour of the material, and the chain register gathers them because each has cost a mistake.

## First limit: two distributions, the same numbers {#primo}

Two samples can have identical averages and an identical index, and very different distributions.

The case that the register reports concerns a blend.

| Sample | Composition | $\bar{M}_n$ | $\bar{M}_w$ | Index |
|---|---|---|---|---|
| A | continuous distribution | 25,000 | 50,000 | 2.00 |
| B | half at 5,000, half at 95,000 | 9,500 | 50,000 | 5.26 |
| C | blend: 76.9% at 20,000 and 23.1% at 150,000 | 25,000 | 50,000 | 2.00 |

Sample C has averages and an index identical to those of A, although it is a blend of two distinct populations, and it behaves differently. It melts in two intervals, crystallises in two stages and, in processing, shows a dependence of the viscosity on the rate that A does not have.

Sample B shows the opposite effect: its weight average coincides with that of A, its number average is little more than a third and its index is two and a half times greater.

The lesson is that the index measures the width of the distribution, leaving out its shape. A bimodal distribution and a continuous one with the same width give similar indices.

## Second limit: the short tail {#coda}

The number average is dominated by the short chains, and a small fraction of oligomers lowers it a great deal.

The calculation shows it. A sample with $\bar{M}_n$ equal to 50,000, to which two per cent by mass of oligomers of mass 500 is added, has a new number average equal to

$$\bar{M}_n = \frac{1}{0.98/50{,}000 + 0.02/500} = 16{,}800 ,$$

that is, about a third, while the weight average falls just slightly, from 50,000 to 49,010 if the initial index was one.

The two per cent of oligomers, which the mechanical properties hardly notice, reduces the number average to a third. A comparison between batches based on that average confuses the quantity of oligomers with the length of the chains.

## Third limit: the long tail {#lunga}

The symmetrical effect concerns the weight average, which is dominated by the long chains.

The same sample at 50,000, with the addition of 0.5 per cent by mass of chains of a million, has a weight average

$$\bar{M}_w = 0.995 \times 50{,}000 + 0.005 \times 10^6 = 54{,}750 ,$$

that is, nine and a half per cent higher, while the number average stays practically unchanged.

The 0.5 per cent of extremely long chains, invisible to the number average, changes the viscosity of the melt disproportionately, because the viscosity scales with the weight-average mass raised to 3.4.

## Fourth limit: the average does not say where the branches are {#rami}

Two samples with the same average number of branches per chain can have the branches distributed in opposite ways: one with a few branches on all the chains, the other with many branches on a few chains and none on the others.

The first crystallises little and uniformly, the second separates a very crystalline fraction from an almost amorphous one.

The register reports that the distinction cost the department a batch of films, produced with a material that had the correct average composition and the wrong distribution of the comonomer: the zones rich in comonomer formed weak points, and the film tore at low loads.

## Fifth limit: the Carothers equation counts every group consumed as a bond {#carothers}

The module on the proof has listed the hypotheses, and the absence of side reactions is the one most often violated.

The actual case concerns a polycondensation taken to a conversion of ninety-nine per cent, measured on the groups that had disappeared.

With that conversion the Carothers equation would predict a degree of polymerisation of a hundred, and the value measured was forty-two.

The reason is that the conversion added together two different fates: 97.6 per cent of the groups had formed bonds between the chains, and 1.4 per cent had been consumed in a side reaction that lengthens nothing.

## What to measure in addition {#piu}

The register closes with the list of the measurements that fill the gaps, each beside the limit it deals with.

| Limit | Measurement that fills it |
|---|---|
| shape of the distribution | chromatography with the complete curve, instead of the averages alone |
| short tail | cold extraction of the soluble fraction |
| long tail | low-frequency rheology |
| distribution of the branches | fractionation by crystallisation |
| groups lost in side reactions | analysis of the end groups |

Aurora Benedetti notes in the margin the rule she draws from it: averages serve to compare batches of the same material made in the same way, and serve little to compare different materials.

## The value that remains {#valore}

After five limits, the register defends the averages all the same.

They are quick to measure, comparable between laboratories, and for a material produced with a stable process they capture the variation that counts, because the process fixes the shape of the distribution and lets its position vary.

The department’s recommendation is therefore to use the averages as a routine check and to turn to the measurements in the list when a property of the product goes out of specification while the averages are in order.

That disagreement between product and averages is the signal that the missing information counts, and the register reports that in the eleven years of the plant it has happened five times.

## Questions {#esercizi}

::: esercizio The bimodal distribution [medio]
Why does the polydispersity index not distinguish a bimodal distribution from a continuous one?
>>> soluzione
Because it measures the overall width of the distribution, as a ratio between two averages, and two distributions of different shape can have the same width.
:::

::: esercizio The two per cent of oligomers [avanzato]
Calculate the number average of a sample of 50,000 to which two per cent by mass of oligomers of 500 is added.
>>> soluzione
$\bar{M}_n = 1/(0.98/50{,}000 + 0.02/500) = 1/(1.96\times10^{-5} + 4.0\times10^{-5}) = 16{,}800$ approximately, that is, about a third of the initial value.
:::

::: esercizio The long tail and the viscosity [avanzato]
Why does 0.5 per cent of chains of a million change the viscosity disproportionately?
>>> soluzione
Because the viscosity of the melt scales with the weight-average mass raised to 3.4, and those chains raise the weight average by nine and a half per cent, which corresponds to an increase in viscosity of about thirty-six per cent.
:::

::: esercizio The groups that lengthen nothing [avanzato]
Why does a side reaction make the Carothers equation fail?
>>> soluzione
Because the measured conversion also counts the groups consumed without forming a bond between two chains. The equation, applied to that conversion, attributes to them a lengthening that did not happen and overestimates the degree of polymerisation.
:::
