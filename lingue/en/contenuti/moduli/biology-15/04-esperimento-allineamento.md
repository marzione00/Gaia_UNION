---
id: m04
titolo: Six sequences, three methods
sottotitolo: Experiment of reconstruction on a short alignment
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:serre
concetti: alignment; distance method; maximum parsimony; evolutionary distance; branch support
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §22.2; Book of the galaxy, chapter “The universal tree and LUCA”, section “Building a tree”
c-gr: g/9.81
---

The greenhouses of the colony house the teaching station where Clemente Vasarri has trees reconstructed with no computer, on six sequences of twenty bases.

## Material and purpose {#materiale}

| Element | Quantity |
|---|---|
| cards with the aligned sequences | 6 |
| grid for the matrix of the distances | 1 |
| table of conversion from $p$ to $d$ | 1 |
| sheets for the trees | 3 |

The purpose is to reconstruct the same tree three times, once per method, and to compare the topologies before opening the envelope that contains the true tree.

| Sequence | Origin declared |
|---|---|
| S1, S2 | mat of the lower terrace |
| S3, S4 | mat of the upper terrace |
| S5 | water of the spring |
| S6 | reference strain of the colony |

The sequences come from a simulation with a known tree, so the outcome can be checked, and the origins declared serve only to make the task less abstract.

## Procedure {#procedura}

| Step | Operation |
|---|---|
| 1 | count the positions that differ for every pair |
| 2 | divide by 20 and convert into a distance with the table |
| 3 | join the two closest sequences first |
| 4 | recalculate the distances of the group as means |
| 5 | repeat until the sequences are exhausted |
| 6 | count the changes required by the alternative topologies |

The first five steps carry out the distance method, the sixth the criterion of parsimony, and the comparison between the two results is the point of the exercise.

| Pair | Positions that differ out of 20 | $p$ | $d$ |
|---|---|---|---|
| S1-S2 | 2 | 0.10 | 0.107 |
| S1-S3 | 7 | 0.35 | 0.475 |
| S3-S4 | 3 | 0.15 | 0.167 |
| S1-S5 | 9 | 0.45 | 0.689 |
| S1-S6 | 11 | 0.55 | 0.993 |

The first row gives the closest pair, so the first grouping joins S1 and S2, and the last shows that the reference strain is the most distant from all of them.

## Results {#risultati}

| Method | Topology obtained |
|---|---|
| distance | ((S1,S2),(S3,S4)),S5),S6 |
| parsimony | ((S1,S2),(S3,S4)),S5),S6 |
| parsimony, second solution | ((S1,S2),S5),(S3,S4)),S6 |

The first two rows agree, the third requires a single change more, so the criterion of parsimony leaves two almost equivalent trees in this case.

| Topology | Changes required |
|---|---|
| the one agreed on | 24 |
| second solution | 25 |
| grouping of S6 with S1 and S2 | 31 |

The difference of a single change between the first two rows is the reason why the exercise prescribes reconstructing the tree more than once: data of twenty positions support the topology weakly.

| Comparison with the true tree | Outcome |
|---|---|
| grouping of S1 with S2 | correct |
| grouping of S3 with S4 | correct |
| position of S5 | correct in the first solution |
| position of S6 at the root | correct |

Three nodes out of four turn out correct in both solutions, and the fourth tells the two apart, so the exercise shows how the quantity of data limits the resolution instead of the method.

## Variants {#varianti}

| Variant | Modification | Effect observed |
|---|---|---|
| lengthening the sequences to 60 bases | three cards joined | the second solution disappears |
| adding a seventh intermediate sequence | one card more | the position of S5 stabilises |
| omitting the correction of the distances | skip step 2 | S6 moves closer to the group S3-S4 |

The last row reproduces long-branch attraction: the branch of the reference strain, long and devoid of correction, is attracted by the most divergent group among the others.

Vasarri closes the session by having the tree reconstructed with the correction restored, because a mistake seen and then removed stays in the memory better than a mistake only described.

## Aligning by hand {#amano}

Before counting the differences the six sequences have to be aligned, and the station supplies the cards already aligned only in the basic version of the exercise.

| Version of the exercise | Cards supplied | Mean time |
|---|---|---|
| basic | sequences already aligned | 25 minutes |
| intermediate | sequences to be aligned, same length | 40 minutes |
| advanced | sequences with insertions and deletions | 70 minutes |

The third row takes up almost three times the time of the first, and the difference measures the weight of the alignment with respect to the rest of the procedure.

| Difficulty met in the advanced version | Frequency out of 34 sessions |
|---|---|
| gap placed in the wrong column | 29 |
| two alignments equivalent in score | 21 |
| repeated region aligned by force | 17 |

The first row corrects itself when whoever is working counts the differences and finds values inconsistent with the matrix, while the second requires an explicit decision, which has to be noted together with the result.

In the advanced sessions the final topology differs from the true tree in one case out of four, against one case out of twelve in the versions with cards already aligned, and the figure is the teaching point of the whole station.

## What is left after the session {#dopo}

Every session leaves the station the matrix of the distances filled in by hand and the three sheets with the trees, which are compared with those of the previous sessions.

| Material archived | Sessions | Later use |
|---|---|---|
| matrices filled in | 34 | checking of the counting errors |
| trees drawn | 102 | comparison between topologies |
| notes on the decisions of alignment | 21 | discussion in the advanced sessions |

The third row exists only for the advanced versions, and the programme considers it the most instructive part of the archive, because it records choices instead of results.

Vasarri also keeps the matrices with counting errors, twenty-six out of thirty-four sessions, and uses them at the beginning of the following cycle: whoever has seen a wrong matrix produce a plausible tree learns to check the counts before trusting the figure.

## The version with simulated sequences {#simulate}

The station has ten series of sequences generated by known trees, with different parameters.

| Series | Maximum distance in the true tree | Topology reconstructed correctly |
|---|---|---|
| from 1 to 3 | 0.15 | 34 sessions out of 34 |
| 4 to 6 | 0.45 | 29 su 34 |
| 7 to 8 | 0.90 | 18 su 34 |
| 9 to 10 | 1.60 | 7 su 34 |

The last row corresponds to sequences close to saturation, and the result is the one expected: with differences close to three quarters the topology becomes irrecoverable from twenty positions.

| Series | Effect of the correction of the distances |
|---|---|
| from 1 to 3 | none |
| from 4 to 6 | two correct topologies more |
| from 7 to 8 | five more |
| from 9 to 10 | two more |

The fourth row shows the limit of the correction: beyond a certain level of divergence the data contain too little information for the model to recover it, and the correction gives back values that are large and imprecise.

## Questions {#esercizi}

::: esercizio First grouping [base]
Which pair does the distance method join first, and why?
>>> soluzione
The pair S1-S2, because it has the smallest distance, 0.107 substitutions per position against 0.167 of the next pair.
:::

::: esercizio A difference of one change [medio]
Why do two topologies that differ by a single change both have to be considered?
>>> soluzione
Because with twenty positions a single change falls within the variability expected by chance: one position different more or less is enough to reverse the order between the two solutions, so the data tell the topologies apart only in appearance.
:::

::: esercizio Long branches [avanzato]
Why does omitting the correction move the reference strain closer to the most divergent group?
>>> soluzione
Because without the correction the large distances are underestimated more than the small ones, and the underestimate is the greater the more distant the pair is. The two longest branches of the tree thus turn out artificially close to each other, and the distance method groups them together, although they belong to different parts of the true tree.
:::
