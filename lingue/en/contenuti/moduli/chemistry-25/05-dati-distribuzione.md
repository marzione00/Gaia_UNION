---
id: m05
titolo: The distribution of molar masses
sottotitolo: Reading a gel permeation chromatogram
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: number-average molar mass; weight-average molar mass; polydispersity index; degree of polymerisation; polymer
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7th edition, Cengage, 2018, chapter 28; R. J. Young, P. A. Lovell, Introduction to Polymers, 3rd edition, CRC Press, 2011, chapter 4; P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, chapter 7; Book of the galaxy, chapter “Polymers and materials”, section “The average molar mass”
---

## Where the data come from {#provenienza}

Gel permeation chromatography separates molecules by size: the column contains a porous gel, and the large molecules, which do not enter the pores, come out before the small ones.

The detector measures the concentration at the outlet, and the curve that results is the distribution of the molar masses of the sample, once the column has been calibrated with standards of known mass.

Zainab Osei carries it out on every batch produced by the plant. The table gives the data of three batches of polyethylene, divided into eight classes of mass.

| Molar mass | Batch 1 (% by mass) | Batch 2 | Batch 3 |
|---|---|---|---|
| 5,000 | 2 | 11 | 1 |
| 15,000 | 8 | 18 | 4 |
| 40,000 | 21 | 20 | 13 |
| 80,000 | 32 | 17 | 28 |
| 150,000 | 24 | 14 | 31 |
| 300,000 | 10 | 11 | 17 |
| 600,000 | 3 | 6 | 5 |
| 1 200,000 | 0 | 3 | 1 |

The three batches have the same destination and come from different lines, and the comparison serves to show what the averages hide.

## First observation: the averages {#medie}

From the percentages by mass one calculates the two averages.

| Batch | $\bar{M}_n$ | $\bar{M}_w$ | Index |
|---|---|---|---|
| 1 | 48,600 | 119,300 | 2.45 |
| 2 | 23,500 | 150,900 | 6.42 |
| 3 | 70,700 | 167,800 | 2.37 |

Batch 2 has the lowest number average, because it contains many short chains, and a polydispersity index almost three times that of the other two.

The comparison between batches 1 and 3 shows instead two distributions of similar shape, with almost equal indices, shifted with respect to each other.

## Second observation: the calculation {#calcolo}

Passing from the percentages by mass to the averages requires attention, and the chain register gives the procedure in full.

The percentages by mass, indicated by $w_i$, give the weight average directly:

$$\bar{M}_w = \sum_i w_i M_i ,$$

with the weights normalised to one.

For the number average one has to pass to the number of molecules, which is obtained by dividing the mass by the molar mass:

$$\bar{M}_n = \frac{1}{\sum_i w_i/M_i} .$$

For batch 1: $\bar{M}_w = 0.02 \times 5000 + 0.08 \times 15{,}000 + \ldots = 1.193\times10^{5}$.

And $\sum w_i/M_i = 0.02/5000 + 0.08/15{,}000 + \ldots = 2.057\times10^{-5}$, from which $\bar{M}_n = 4.86\times10^{4}$.

The most frequent mistake consists in applying the formula of the number average to the percentages by mass without converting them, and what comes out is the weight average under another name.

## Third observation: what the averages hide {#nascondono}

Batch 2 has a weight average twenty-six per cent higher than batch 1, and a lower mechanical strength.

The explanation lies in the tails. Batch 2 has eleven per cent of its mass in chains of 5,000, which correspond to a degree of polymerisation of 180: too short to entangle effectively with their neighbours. Those chains behave as a plasticiser, reducing the strength, and in addition constitute weak points.

The high weight average comes from the other tail, the three per cent of mass in chains of 1,200,000, which raises the viscosity of the melt, making the material difficult to extrude.

Batch 2 is therefore both brittle and difficult to work, which is exactly the combination that a polydispersity index of 6.4 predicts.

## Fourth observation: the diagnosis {#diagnosi}

Zainab reconstructed the cause by comparing the process parameters of the three batches.

Batch 2 had been produced in the autoclave with a reactor temperature twelve degrees higher, because of a fault in the control.

The higher temperature has two opposite effects on the distribution. It speeds up the decomposition of the initiator, so it starts more chains and shortens them; and it speeds up the reactions of chain transfer to the polymer, which produce branches and very long chains.

The two effects together widen the distribution on both sides, which is exactly what the table shows.

## Fifth observation: what is missing {#manca}

Zainab closes with the list of what the measurement does not say.

The branches. Chromatography separates by size in solution, and a branched chain is more compact than a linear one of the same mass: it is therefore attributed to a mass lower than the true one. The correction requires a light-scattering detector coupled to the column, which the outpost does not have.

The composition. For a copolymer the distribution of the masses says nothing about how the composition is distributed among the chains, and two chains of the same mass may have different compositions.

The end structure. The groups at the ends of the chains determine the thermal stability, and chromatography does not see them.

Ingmar uses the first point in class to discuss what calibrating an instrument means: the column is calibrated with linear standards, and applying it to a branched polymer means using a calibration outside its field of validity.

## What the three batches teach about the process {#processo}

The comparison between the three curves closes the discussion with an observation on the reactor instead of on the product.

The batch with index 6.42 came from the autoclave, where the fault in the control had left zones at different temperatures. Each zone produces chains of its own length: the overall distribution is the sum of different distributions, and is therefore wide.

The batches with indices 2.45 and 2.37 came from the metallocene line, with a single type of active site.

Between the two only the reaction temperature changes, which shifts the average and leaves the distribution narrow.

The practical lesson that the department drew from it is that the polydispersity index works as a warning light for the reactor even before it does as a specification of the product. An index that moves away from the usual value for that line signals that something in the reactor has changed, and the chain register reports that in the eleven years of the plant that warning light has anticipated four failures.

## Questions {#esercizi}

::: esercizio The two formulas [medio]
Why is the number average calculated as the inverse of the sum of the ratios $w_i/M_i$?
>>> soluzione
Because $w_i/M_i$ is proportional to the number of molecules in class $i$, and the number average is the total mass divided by the total number of molecules. When the masses are normalised to one, the denominator becomes that sum.
:::

::: esercizio The two tails [medio]
Why is batch 2 both brittle and difficult to work?
>>> soluzione
Because it contains both tails: the chains of 5,000, too short to entangle, reduce the strength; the chains of 1,200,000 raise the viscosity of the melt.
:::

::: esercizio The cause [avanzato]
Why does a higher temperature widen the distribution on both sides?
>>> soluzione
Because it speeds up the decomposition of the initiator, starting more chains and shortening them, and at the same time speeds up chain transfer to the polymer, which produces branches and very long chains. The two effects act on the two tails.
:::

::: esercizio The calibration out of its field [avanzato]
Why does gel permeation chromatography underestimate the mass of a branched polymer?
>>> soluzione
Because it separates by size in solution, and a branched chain occupies a smaller volume than a linear one of the same mass. The column, calibrated with linear standards, therefore attributes it to a lower mass.
:::
