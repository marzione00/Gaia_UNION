---
id: m04
titolo: The urn of Wright and Fisher
sottotitolo: Twenty urns, fifty drawings, twenty trajectories
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: genetic drift; Wright-Fisher urn; variance of the frequency; fixation; loss of an allele; parallel lines
fonti: Teaching procedure of {{colonia}}, sheet 2; J. R. Morris et al., Biology: How Life Works, 2nd ed., §21.5; Book of the galaxy, chapter “Genetic drift”, section “An experiment”
c-gr: g/9.81
---

The greenhouses of the colony occupy the widest niche of the tube, and Ansovino Ferraguti runs the experiment there because it needs a long table and twenty people seated.

The experiment takes fifty minutes and produces twenty independent trajectories.

## What is needed {#materiali}

| Material | Quantity per urn |
|---|---|
| opaque container | 1 |
| red marbles | 10 |
| blue marbles | 10 |
| gridded recording sheet | 1 |

The urns are twenty, so four hundred marbles are needed in all, and the colony has printed them in its own laboratory.

## The procedure {#procedura}

1. Every urn contains ten red marbles and ten blue ones, that is, an initial frequency of one half with twenty copies, corresponding to ten diploid individuals.
2. One marble is drawn without looking, its colour is recorded and it is put back into the urn.
3. The operation is repeated twenty times, recording the sequence of the colours.
4. The urn is emptied and refilled according to the colours recorded.
5. The second operation onwards is repeated for twenty generations.

The fourth operation is the passage that many get wrong. The new urn has to contain exactly the colours drawn, with no readjustment towards the starting proportions.

## The results {#risultati}

| Generation | Urns with 8-12 red | Urns fixed | Urns with the allele lost |
|---|---|---|---|
| 0 | 20 | 0 | 0 |
| 3 | 9 | 0 | 0 |
| 6 | 7 | 1 | 0 |
| 10 | 5 | 2 | 2 |
| 15 | 3 | 4 | 4 |
| 20 | 2 | 6 | 5 |

The third and the fourth column grow almost together, and the second empties: after twenty generations more than half of the urns has lost its polymorphism.

| Quantity | Prediction | Observed |
|---|---|---|
| dispersion of the frequencies at generation 1 | 0.112 | 0.118 |
| urns fixed or lost at generation 20 | 10.0 | 11 |
| mean frequency over all the urns | 0.500 | 0.508 |

The three rows agree, and the third is the most important check: the mean stays at one half, so drift has shifted the single urns without favouring either colour.

## The trajectories {#traiettorie}

| Urn | Generation 5 | 10 | 15 | 20 |
|---|---|---|---|---|
| 3 | 0.60 | 0.45 | 0.70 | 0.85 |
| 7 | 0.40 | 0.25 | 0.10 | 0.00 |
| 11 | 0.55 | 0.80 | 1.00 | 1.00 |
| 16 | 0.50 | 0.55 | 0.45 | 0.50 |

The four rows show different paths from the same start, and Ferraguti projects them side by side to show that a single trajectory contains no information about the process.

The first row rises again after having fallen, the second falls without rising again, the third becomes fixed, the fourth stays still: all four are typical outcomes of the same mechanism.

## The variants {#varianti}

| Variant | What it adds |
|---|---|
| urns of 40 marbles | shows the dependence on the size |
| initial frequency 0.2 | shows that the probability of fixation equals it |
| addition of a green marble every five generations | shows the equilibrium with mutation |
| drawing 10 instead of 20 | shows a bottleneck |

The first variant is the one that the internal course carries out in the following lesson, with ten urns of twenty marbles and ten of forty.

| Size of the urn | Urns fixed or lost at generation 20 |
|---|---|
| 20 marbles | 11 out of 20 |
| 40 marbles | 4 out of 20 |

The comparison shows the halving of the pace when the size doubles, as the formula predicts.

| Quantity | Urns of 20 | Urns of 40 |
|---|---|---|
| dispersion per generation | 0.112 | 0.079 |
| generations to halve the heterozygosity | 14 | 28 |
| loss of heterozygosity expected at 20 generations | 64% | 40% |

The third row explains the difference observed in the urns fixed: the small urns have lost almost two thirds of the initial heterozygosity against the two fifths of the large ones, and a greater part of them has already reached an extreme. The register of the lines reports that this variant convinces the students more than any formula.

## What the urn does not reproduce {#limiti}

Ferraguti always closes the activity by listing the differences between the urn and a real population, because the class tends to consider the model complete.

| Element | In the urn | In a population |
|---|---|---|
| size | fixed by construction | variable |
| mutation | absent | present |
| selection | absent | present |
| migration | absent | often present |
| generations | separate | often overlapping |

The second row is the simplification that changes the long-term outcome most: without mutation all the urns end up fixed, while with it an equilibrium is reached.

| Variant with mutation | Procedure |
|---|---|
| rare mutation | one marble is replaced with one of a new colour every ten generations |
| frequent mutation | every generation |
| reversible mutation | a marble is drawn and its colour is changed with a die |

The first row is the one that the internal course of {{colonia}} uses, and it produces a heterozygosity that oscillates around a low value instead of vanishing.

| Generations | Polymorphic urns without mutation | With rare mutation |
|---|---|---|
| 20 | 9 | 11 |
| 40 | 4 | 8 |
| 60 | 1 | 7 |
| 80 | 0 | 6 |

The two columns diverge after forty generations, and the second stabilises around six urns out of twenty, that is, at the value of equilibrium predicted by the formula with the mutation rate imposed.

Ferraguti points out that the variant requires thirty extra minutes and shows the only mechanism that keeps drift from consuming all the variability.

## Questions {#esercizi}

::: esercizio The rule of the refilling [base]
Why does the new urn have to contain exactly the colours drawn?
>>> soluzione
Because the model represents the random sampling of the gametes: the next generation is composed of the copies effectively transmitted, with no readjustment towards the starting proportions.
:::

::: esercizio The constant mean [medio]
Why does the mean frequency over all the urns stay at one half?
>>> soluzione
Because drift leaves the expected value unchanged: every urn shifts at random in one direction or the other, and the mean over the twenty urns stays close to the initial value, with a departure that decreases as the number of urns grows.
:::

::: esercizio The comparison between the sizes [avanzato]
Why does doubling the marbles halve the pace of the loss of polymorphism?
>>> soluzione
Because the loss of heterozygosity per generation is one divided by the number of copies, that is, one in twenty for an urn of twenty marbles and one in forty for one of forty. The characteristic time doubles, so after twenty generations the small urn has lost the fraction corresponding to a whole characteristic time while the large one has lost half of it.
:::
