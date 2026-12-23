---
id: m05
titolo: The support values of five seasons
sottotitolo: Data on the bootstrap of the trees deposited in the register of the branches
tipo: dati
livello: applica
minuti: 40
luogo: sito:stazione
concetti: branch support; node; phylogenetic tree; alignment; maximum likelihood
fonti: J. Felsenstein, Confidence limits on phylogenies, Evolution, 1985; Book of the galaxy, chapter “The universal tree and LUCA”, section “Building a tree”
c-gr: g/9.81
---

The station keeps the support values of all the trees deposited, and the table that follows sums them up by season.

## The numbers {#numeri}

| Season | Trees deposited | Total nodes | Nodes over 70 | Nodes below 50 |
|---|---|---|---|---|
| first | 41 | 712 | 418 | 164 |
| second | 58 | 1,043 | 659 | 191 |
| third | 67 | 1,258 | 854 | 182 |
| fourth | 74 | 1,401 | 1,008 | 157 |
| fifth | 78 | 1,492 | 1,118 | 140 |

The fourth column grows from 59 to 75 per cent of the nodes, and the fifth falls from 23 to 9 per cent, so the trees have become more resolved over the course of the seasons.

| Cause of the improvement | Contribution estimated |
|---|---|
| longer sequences, from 600 to 1,500 positions | about half |
| more samples per group | about a third |
| passage to maximum likelihood | the rest |

The first row weighs more than the other two together, and the figure justifies the choice of sequencing the whole ribosomal gene instead of a region of it.

## The distribution {#distribuzione}

| Interval of bootstrap | Nodes of the fifth season | Fraction |
|---|---|---|
| below 50 | 140 | 9.4% |
| 50-70 | 234 | 15.7% |
| 70-95 | 411 | 27.5% |
| over 95 | 707 | 47.4% |

The last row gathers almost half of the nodes, and they are the ones that separate known groups, where the outcome was predictable; the interesting nodes are in the two central rows.

| Position of the node in the tree | Median bootstrap |
|---|---|
| close to the tips | 97 |
| intermediate | 81 |
| deep, close to the root | 62 |

The third row is the main regularity of these data: the deep nodes are the least supported, because they correspond to ancient separations, where saturation has erased part of the signal.

## The checks {#verifiche}

| Control | Trees submitted | Topology reproduced |
|---|---|---|
| reconstruction by a second operator | 41 | 38 |
| reconstruction with a different method | 112 | 104 |
| reconstruction after a year | 23 | 23 |

The third row concerns trees redone on the same archived alignments, and the perfect result is expected, because it checks the conservation of the data instead of the robustness of the method.

| Discordance | Cases | Bootstrap of the discordant node |
|---|---|---|
| between operators | 3 | below 50 in all three |
| between methods | 8 | below 70 in seven cases out of eight |

The remaining case of the second row concerned a node with bootstrap 88 and turned out to be an alignment error in a repeated region, after the correction of which the methods agreed.

| Quantity | Value |
|---|---|
| trees deposited in total | 318 |
| overall nodes | 5,906 |
| nodes collapsed into polytomies | 834 |
| fraction collapsed | 14.1% |

The last row is the measure of how far the protocol gives up concluding: one node in seven stays unresolved in the figures of the programme, and the register considers this fraction an index of honesty instead of of failure.

## The cost of the bootstrap {#costo}

The resampling requires the tree to be reconstructed many times, and the station measures how much it costs.

| Number of replicates | Time of calculation per tree | Typical variation of the values |
|---|---|---|
| 100 | 40 seconds | ±4 |
| 500 | 3 minutes | ±2 |
| 1,000 | 7 minutes | ±1 |
| 10,000 | 70 minutes | below 1 |

The second row is the compromise that the protocol adopts for routine work, and the fourth is reserved for the trees destined for the reports, where a value close to the threshold of seventy has to be resolved without ambiguity.

| Quantity that affects the time | Effect |
|---|---|
| number of sequences | grows more than linearly |
| length of the alignment | grows linearly |
| method of reconstruction | from distance to likelihood, a factor of one hundred |

The third row explains why the station reconstructs the base tree with likelihood and calculates the bootstrap on a faster method, reporting both choices in the register.

## What the bootstrap does not measure {#limiti}

| Source of error | Detected by the bootstrap |
|---|---|
| insufficient sample of columns | yes |
| wrong alignment | no |
| inadequate model of substitution | no |
| paralogues included by mistake | no |
| long-branch attraction | no, on the contrary it confirms it |

The last row is the most insidious case: a systematic error present in all the columns appears in all the replicates, so the wrong node receives a high support, and for this reason the register prescribes always setting the comparison between different methods alongside the bootstrap.

## The follow-up of the weak nodes {#seguito}

The station keeps track of the collapsed nodes to see how many are resolved with new material.

| Outcome after two seasons | Nodes out of 834 collapsed |
|---|---|
| resolved with longer sequences | 291 |
| resolved with new samples of the same group | 178 |
| still unresolved | 365 |

The third row stays the most numerous, and the programme interprets it as the limit of the material available instead of of the method, because the nodes that belong to it separate groups whose divergence is too ancient for the ribosomal gene alone.

| Remedy foreseen for the unresolved nodes | State |
|---|---|
| sequencing other informational genes | started on 40 samples |
| concatenating several genes in the same alignment | foreseen |
| sequencing complete genomes | outside the possibilities of the colony |

The last row closes the list with a practical limitation, and the register of the branches reports it without comment, as a fact of the station.

## The comparison between the thresholds {#soglie}

The protocol uses the thresholds of fifty and seventy, and the station has measured their effect on the conclusions deposited.

| Threshold adopted | Nodes reported as branchings | Nodes collapsed |
|---|---|---|
| none | 5,906 | 0 |
| 50 | 5,072 | 834 |
| 70 | 4,020 | 1,886 |
| 95 | 2,946 | 2,960 |

The last row would halve the branchings reported, and the register of the branches discarded that choice because many branchings between known groups and independently confirmed fall between 70 and 95.

| Consequence of the threshold at 95 | Assessment |
|---|---|
| loss of branchings confirmed by other characters | serious |
| reduction of the wrong conclusions | none in the data examined |
| lengthening of the reports | moderate |

The second row is the figure that decided: several correct conclusions of the last three years depended on nodes between 70 and 95 and neither of the two wrong conclusions had a node above 70, so the stricter threshold would have removed information without removing errors.

## Questions {#esercizi}

::: esercizio Reading the growth [base]
By how much has the fraction of nodes with bootstrap over 70 grown between the first and the fifth season?
>>> soluzione
From 59 per cent (418 out of 712) to 75 per cent (1,118 out of 1,492), so by sixteen percentage points.
:::

::: esercizio Deep nodes [medio]
Why do the deep nodes have a lower median bootstrap?
>>> soluzione
Because they separate lines that have been divergent for a long time: saturation has erased part of the differences accumulated, so the columns of the alignment that support those nodes are few, and the resampling of the bootstrap leaves them out often.
:::

::: esercizio The anomalous case [avanzato]
Why did a discordance on a node with bootstrap 88 require the alignment to be reviewed?
>>> soluzione
Because the bootstrap measures how far the data support a node, and it assumes that the data are correct: it resamples the columns of the alignment, so a systematic error present in all the replicates produces a high value for a wrong node. A high bootstrap with discordant methods then indicates a problem upstream, in the alignment, instead of an uncertain branching.
:::
