---
id: m01
titolo: Reading a phylogenetic tree
sottotitolo: Tips, nodes, root, sister groups and branch lengths
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: phylogenetic tree; tip; node; root; sister group; branch length; homologous sequence
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §22.1-22.2; C. Darwin, On the Origin of Species, 1859, chapter IV; Book of the galaxy, chapter “The universal tree and LUCA”, section “Reading a tree”
c-gr: g/9.81
---

The laboratory of {{colonia}} occupies the underground room beside the sample store, and the register of the branches opens with the figure that Clemente Vasarri draws in the first lesson of every internal course.

## The parts of a tree {#parti}

| Element | What it represents |
|---|---|
| tip | an organism or a gene studied, usually a present one |
| internal node | the common ancestor of the groups that separate from it |
| root | the common ancestor of all the organisms of the tree |
| branch | the descent between two nodes |
| sister group | one of the two groups that separate from the same node |

The fifth row defines the relation that the tree states: two sister groups are more closely related to each other than to any other group of the tree.

The length of the branches may carry information or not, and telling the two cases apart is the first check to make.

| Type of tree | What the lengths say |
|---|---|
| cladogram | nothing, only the order of the branchings |
| phylogram | the number of changes accumulated |
| chronogram | the time elapsed |

The programme of {{colonia}} uses phylograms for routine work and chronograms only when it has an independent calibration.

::: figura libro-albero
{"w":680,"h":330,"items":[{"t":"text","p":[574,54],"s":"species A","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,104],"s":"species B","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,164],"s":"species C","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,224],"s":"species D","c":"ax","size":12,"a":"start"},{"t":"text","p":[574,284],"s":"species E","c":"ax","size":12,"a":"start"},{"t":"line","p":[420,75,420,50],"c":"force2","w":2.4},{"t":"line","p":[420,50,560,50],"c":"force2","w":2.4},{"t":"line","p":[420,75,420,100],"c":"force2","w":2.4},{"t":"line","p":[420,100,560,100],"c":"force2","w":2.4},{"t":"line","p":[320,117,320,75],"c":"force2","w":2.4},{"t":"line","p":[320,75,420,75],"c":"force2","w":2.4},{"t":"line","p":[320,117,320,160],"c":"force2","w":2.4},{"t":"line","p":[320,160,560,160],"c":"force2","w":2.4},{"t":"line","p":[380,250,380,220],"c":"force2","w":2.4},{"t":"line","p":[380,220,560,220],"c":"force2","w":2.4},{"t":"line","p":[380,250,380,280],"c":"force2","w":2.4},{"t":"line","p":[380,280,560,280],"c":"force2","w":2.4},{"t":"line","p":[140,183,140,117],"c":"force2","w":2.4},{"t":"line","p":[140,117,320,117],"c":"force2","w":2.4},{"t":"line","p":[140,183,140,250],"c":"force2","w":2.4},{"t":"line","p":[140,250,380,250],"c":"force2","w":2.4},{"t":"line","p":[100,183,140,183],"c":"force2","w":2.4},{"t":"circle","p":[420,75,5],"c":"force"},{"t":"circle","p":[320,117,5],"c":"force"},{"t":"circle","p":[380,250,5],"c":"force"},{"t":"circle","p":[140,183,6],"c":"force4"},{"t":"text","p":[130,205],"s":"root","c":"force4","size":12,"a":"end"},{"t":"text","p":[310,142],"s":"node: common ancestor","c":"force","size":11,"a":"end"},{"t":"line","p":[470,45,470,105],"c":"force3","w":1.2,"dash":true},{"t":"text","p":[466,128],"s":"sister groups","c":"force3","size":11,"a":"end"},{"t":"arrow","p":[200,300,540,300],"c":"muted","w":1.2,"head":8},{"t":"text","p":[370,318],"s":"time, or number of changes","c":"muted","size":11}]}
---
The parts of a rooted phylogenetic tree. The tips are present-day organisms, the nodes the common ancestors, the root the ancestor of all; two groups that separate from the same node are sister groups. The length of the branches can indicate the number of changes accumulated.
:::

## What a tree does not say {#nondice}

The order of the tips along the margin is arbitrary: by rotating a branch around its own node the tree stays the same.

| Tree | Order of the tips | It is the same tree |
|---|---|---|
| A, B, C, D | as drawn | yes |
| B, A, C, D | first branch rotated | yes |
| A, B, D, C | last branch rotated | yes |
| A, C, B, D | branches reassigned | no, a different tree |

The first three rows describe the same tree, the fourth a tree with a different topology, and the register of the branches notes that confusing the two things is the most frequent mistake among those who read trees for the first time.

A second point concerns the present species. All the tips have behind them the same time elapsed from the root, so none of them is the ancestor of another.

| Statement | State |
|---|---|
| bacteria are more ancient than animals | the line of the bacteria is as ancient as that of the animals |
| human beings descend from chimpanzees | both descend from a common ancestor |
| a species that separates early is primitive | it has evolved for the same time as the others |
| the tips represent present organisms | true, except where fossils are included |

The first three rows are the incorrect formulations that Vasarri corrects in every course, and the fourth the only exact statement of the list.

## Homologous sequences {#omologhe}

A molecular tree compares sequences derived from a common ancestral sequence.

| Type of relation | Definition |
|---|---|
| homologous | derived from a common ancestral sequence |
| orthologous | homologous, separated by a speciation event |
| paralogous | homologous, separated by a gene duplication |
| xenologous | homologous, arrived through horizontal transfer |

The second row describes the sequences suited to reconstructing the history of the species, the third those that tell the history of the genes, and confusing the two produces trees that correspond to no history.

| Comparison | Tree obtained |
|---|---|
| orthologues of many species | the tree of the species |
| paralogues of the same species | the tree of the duplications |
| a mixture of the two | a tree devoid of meaning |

The register of the branches reports that the programme devotes more time to checking orthology than to building the tree itself.

## The samples of the colony {#campioni}

| Origin of the sample | Sequences obtained | Placing in the tree |
|---|---|---|
| mats of the terraces | 1,840 | inside the bacteria, in seven known groups |
| water of the springs | 610 | inside bacteria and archaea |
| dry regolith | 94 | inside the bacteria, close to the strains of the colony |
| interior of the colony | 2,200 | identical to the strains brought |

The third row is the one that the programme considers with most attention: sequences found in the open and close to those of the colony indicate dispersal from the inhabited site instead of local life.

| Distance from the sequences of the colony | Samples |
|---|---|
| below 0.001 | 61 |
| between 0.001 and 0.01 | 33 |
| over 0.01 | 0 |

All the sequences of the regolith fall in the first two rows, so none of them is different enough to come from an independent line.

Ousmane Kigongo notes in the register of the branches that the result is expected and that the value of the work lies in having measured it: without a tree, a sequence found in the regolith would be only a sequence, and nobody could say where it came from.

## Rooted and unrooted trees {#radicati}

A tree built from the sequences alone is devoid of a root. The distances say how much the groups differ from one another, and they say nothing about which point of the tree is the most ancient.

| Type of tree | Number of topologies with 4 tips | With 6 tips | With 10 tips |
|---|---|---|---|
| unrooted | 3 | 105 | 2,027,025 |
| rooted | 15 | 945 | 34,459,425 |

The second row exceeds the first by a factor equal to the number of branches on which the root can fall, and the growth of both explains why the search for the best tree is a difficult problem.

| Number of tips | Rooted topologies possible |
|---|---|
| 4 | 15 |
| 6 | 945 |
| 10 | 3.4×10⁷ |
| 20 | 8.2×10²¹ |
| 55 | 3.2×10⁸⁶ |

The last row exceeds the number of atoms of the observable universe, so no method can examine all the possible trees and all of them proceed by guided search.

Rooting a tree requires external information, and the ways are three.

| Method of rooting | Requirement |
|---|---|
| outgroup | an organism that is known to be outside the group studied |
| molecular clock | similar rates of substitution in all the branches |
| genes duplicated before the root | two copies of the same gene present in all the groups |

The first row is the usual method and requires a part of the history to be known already, so it does not apply to the universal tree, where by definition no outgroup exists.

The third method is the one that has allowed the tree of the three domains to be rooted, and the module on rooting describes its reasoning.

## How solid a tree is {#sostegno}

A tree is a hypothesis, and each of its nodes has a degree of support that has to be measured.

| Measure of support | How it is obtained | Interval |
|---|---|---|
| bootstrap | the tree is reconstructed from many resampled alignments | from 0 to 100 |
| posterior probability | from the Bayesian reconstruction | from 0 to 1 |
| approximate branch support | from a likelihood test on every node | from 0 to 1 |

The first row is the most used: the columns of the alignment are drawn at random with replacement, the tree is reconstructed, and one counts in which fraction of the replicates each node appears.

| Bootstrap value | Interpretation in the programme |
|---|---|
| below 50 | node to be considered unresolved |
| between 50 and 70 | weak node, to be left out of a conclusion |
| between 70 and 95 | plausible node |
| over 95 | solid node |

The first row is frequent in the trees that the programme builds from short sequences, and the register of the branches prescribes collapsing those nodes into polytomies instead of reporting them as branchings.

| Length of the alignment | Nodes with bootstrap over 70, out of 23 nodes |
|---|---|
| 300 positions | 9 |
| 600 | 14 |
| 1,200 | 18 |
| 1,500, whole ribosomal RNA | 20 |

The growth slows down, because the nodes that stay unresolved correspond to branchings close together in time, where no quantity of additional sequence helps.

Esteri Niemelä notes in the register that a tree without support values is a drawing instead of a result, and that the programme rejects every figure that does not report them.

The register of the branches also reports the graphical convention that the programme adopts: the nodes with support below fifty are drawn as polytomies, those between fifty and seventy with a dashed line, the others with a solid line, so that the solidity of each branching is legible from the figure instead of from a separate table. The convention costs a few minutes more for every figure and has avoided, in three seasons, two conclusions based on nodes that the bootstrap did not support.

A second convention concerns the tips. Every tip carries the code of the sample, the site of collection and the date, because a tree built today is read again seasons later and a label that reports only the name of the group leaves the material it comes from untraceable. The practice costs space in the figure and saves, according to the register, an hour of searching in the archives every time a tree is taken up again.

## Questions {#esercizi}

::: esercizio Sister groups [base]
What does the sister group relation state?
>>> soluzione
That the two groups separate from the same node, so they are more closely related to each other than to any other group of the tree.
:::

::: esercizio Rotating a branch [medio]
Why is the order of the tips along the margin arbitrary?
>>> soluzione
Because a tree represents the order of the branchings: by rotating a branch around its own node the positions of the tips are exchanged without changing which node separates which groups, so the tree stays the same.
:::

::: esercizio Orthologues and paralogues [avanzato]
Why does mixing orthologous and paralogous sequences produce a tree devoid of meaning?
>>> soluzione
Because the two types record different events. Orthologues separate with the species, so their tree is the tree of the species; paralogues separate with the duplications, which can precede the speciations by a long time. In a mixture some nodes would be speciations and others duplications, and the resulting tree would describe a history that does not exist.
:::
