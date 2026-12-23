---
id: m19
titolo: Summary of the chapter
sottotitolo: From the tips to the root, and the numbers that the chapter introduces
tipo: sintesi
livello: base
minuti: 40
luogo: minore:affioramento
concetti: phylogenetic tree; node; root; tip; sister group; saturation; Jukes-Cantor model; evolutionary distance; ribosomal RNA; domain; archaea; bacteria; eukaryotes; rooting with duplicated genes; horizontal gene transfer; LUCA; molecular clock; branch support
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §22.1-22.5; Book of the galaxy, chapter “The universal tree and LUCA”, section “Synthesis”
c-gr: g/9.81
c-co2p: 100*co2
c-fluxp: 100*flux
---

The outcrop on the ridge to the east exposes the substrate on which the terraces formed, and the synthesis of the chapter is read there, because from that point the whole front can be seen.

## What a tree represents {#rappresenta}

| Element | Meaning | Corresponding error |
|---|---|---|
| tip | organism studied, a present one | taking it for an ancestor |
| node | ancestral population | taking it for an individual |
| root | common ancestor of the whole tree | taking it as known with no rooting |
| branch | descent between two nodes | reading its length as time |
| order of the tips | arbitrary | reading kinship into it |

The last row gathers the most frequent error, and the check that unmasks it is the rotation of a branch around its own node, which leaves the tree unchanged.

## How one builds it {#costruisce}

| Step | Tool |
|---|---|
| checking the orthology | comparison with the known gene families |
| aligning | correspondence of the homologous positions |
| correcting the distances | model of substitution |
| reconstructing | distance, parsimony or likelihood |
| measuring the support | bootstrap or posterior probability |

The third step is the one that the chapter deals with at length, because the difference observed between two sequences always underestimates the number of substitutions that have happened.

| Fundamental relation | Formula |
|---|---|
| difference expected as a function of the distance | $p=\frac34\left(1-\mathrm e^{-4d/3}\right)$ |
| distance as a function of the difference | $d=-\frac34\ln\left(1-\frac{4p}{3}\right)$ |
| value of saturation | $p=3/4$ |

The third row sets the limit beyond which the two formulas lose their meaning, because two sequences with no kinship differ in three quarters of the positions.

## How one roots it {#radica}

| Method | Applicable to the universal tree |
|---|---|
| outgroup | no, no organism is external to all living things |
| molecular clock | no, the rates vary among the branches |
| genes duplicated before the root | yes |

The third row is the method that has placed the root on the branch of the bacteria, using pairs such as the elongation factors Tu and G and the subunits of ATP synthase.

| Domain | Distinctive characters |
|---|---|
| bacteria | ester membrane, wall of peptidoglycan |
| archaea | ether membrane, transcription similar to the eukaryotic one |
| eukaryotes | nucleus, organelles, genome partly of bacterial origin |

The second row explains the question of the two domains: the archaea resemble the bacteria in appearance and the eukaryotes in the informational machinery, and the position of the eukaryotes depends on the contested node of the tree.

::: figura libro-radice
{"w":680,"h":310,"items":[{"t":"text","p":[30,160],"s":"ancestral gene","c":"ax","size":11,"a":"start"},{"t":"line","p":[30,170,70,170],"c":"ax","w":2.4},{"t":"circle","p":[70,170,6],"c":"force4"},{"t":"text","p":[78,196],"s":"duplication","c":"force4","size":11,"a":"start"},{"t":"text","p":[78,210],"s":"before LUCA","c":"force4","size":11,"a":"start"},{"t":"line","p":[70,170,70,95],"c":"force2","w":2.4},{"t":"line","p":[70,95,150,95],"c":"force2","w":2.4},{"t":"line","p":[150,95,150,40],"c":"force2","w":2.4},{"t":"line","p":[150,40,520,40],"c":"force2","w":2.4},{"t":"line","p":[150,95,150,120],"c":"force2","w":2.4},{"t":"line","p":[150,120,300,120],"c":"force2","w":2.4},{"t":"line","p":[300,120,300,100],"c":"force2","w":2.4},{"t":"line","p":[300,100,520,100],"c":"force2","w":2.4},{"t":"line","p":[300,120,300,140],"c":"force2","w":2.4},{"t":"line","p":[300,140,520,140],"c":"force2","w":2.4},{"t":"text","p":[526,44],"s":"Bacteria α","c":"force2","size":12,"a":"start"},{"t":"text","p":[526,104],"s":"Archaea α","c":"force2","size":12,"a":"start"},{"t":"text","p":[526,144],"s":"Eukaryotes α","c":"force2","size":12,"a":"start"},{"t":"circle","p":[150,95,5],"c":"force2"},{"t":"line","p":[70,170,70,245],"c":"force","w":2.4},{"t":"line","p":[70,245,150,245],"c":"force","w":2.4},{"t":"line","p":[150,245,150,190],"c":"force","w":2.4},{"t":"line","p":[150,190,520,190],"c":"force","w":2.4},{"t":"line","p":[150,245,150,270],"c":"force","w":2.4},{"t":"line","p":[150,270,300,270],"c":"force","w":2.4},{"t":"line","p":[300,270,300,250],"c":"force","w":2.4},{"t":"line","p":[300,250,520,250],"c":"force","w":2.4},{"t":"line","p":[300,270,300,290],"c":"force","w":2.4},{"t":"line","p":[300,290,520,290],"c":"force","w":2.4},{"t":"text","p":[526,194],"s":"Bacteria β","c":"force","size":12,"a":"start"},{"t":"text","p":[526,254],"s":"Archaea β","c":"force","size":12,"a":"start"},{"t":"text","p":[526,294],"s":"Eukaryotes β","c":"force","size":12,"a":"start"},{"t":"circle","p":[150,245,5],"c":"force"},{"t":"text","p":[156,80],"s":"LUCA (copy α)","c":"force2","size":10,"a":"start"},{"t":"text","p":[156,230],"s":"LUCA (copy β)","c":"force","size":10,"a":"start"}]}
---
How the universal tree is rooted with genes duplicated before LUCA. An ancestral gene is duplicated into the copies $\alpha$ and $\beta$; both are passed on to all the domains. In the complete tree the $\beta$ copies act as an outgroup for the $\alpha$ copies, and vice versa, and the root lies on the branch that separates the Bacteria from the other domains.
:::

## The numbers of the chapter {#numeri}

| Quantity | Value |
|---|---|
| value of saturation of the difference observed | 0.75 |
| distance corresponding to a difference of 0.40 | 0.572 |
| rooted topologies possible with 10 tips | 3.4×10⁷ |
| year of the division of the prokaryotes into two domains | 1977 |
| organisms compared in that work | 13 |
| estimates of the age of LUCA | 3.5-4.5 billion years |

The second row is the number that sums up the correction: a difference of forty per cent corresponds to almost sixty substitutions every hundred positions, so three substitutions out of ten among those that have happened stay invisible.

| Quantity of {{pianeta}} recalled in the chapter | Value |
|---|---|
| gravity at the surface | {{g|2}} metres per second squared |
| atmospheric pressure | {{pBar|3}} bar |
| carbon dioxide | {{co2p|1}} per cent |
| stellar flux received | {{fluxp|0}} per cent of the terrestrial one |
| length of the year | {{year|1}} terrestrial days |

The last row serves the estimate of module twelve: a strain dispersed from the colony would require about sixteen million local years to accumulate two recognisable differences in the ribosomal gene.

## What the chapter leaves open {#aperto}

| Question | State |
|---|---|
| position of the eukaryotes | contested, two domains in the reference tree |
| membrane and replication of LUCA | attribution uncertain |
| age of the root | discordant estimates |
| nature of the local deep branch | metagenome to be obtained |

The fourth row is the only question of the list that depends on local work, and the report of the fifth season assigns it the highest priority for the following season.

Pavlović closes the reading of the synthesis with the sentence that the register of the branches reports at its opening: a tree is a hypothesis about the history, and the difficult part of the craft consists in measuring how solid it is.

## The notions in order of dependence {#dipendenza}

The synthesis reorders the notions according to what each one presupposes, because the order of exposition of the chapter follows the history of the discipline instead of the logical dependence.

| Notion | Presupposes |
|---|---|
| homology | common descent |
| alignment | homology |
| distance observed | alignment |
| saturation | distance observed and a finite number of bases |
| correction of the distances | a model of substitution |
| topology | corrected distances, or the count of the changes |
| rooting | topology and an external piece of information |
| dating | rooting and a calibration |

The last row closes the chain at the point where the programme of {{colonia}} stops: the calibration is missing, so everything that precedes stays available and the dating does not.

| Level of the chain | What can be stated |
|---|---|
| up to the topology | which groups are sisters |
| up to the rooting | which group separates first |
| up to the dating | when the separations happened |

The second row is the level at which the universal tree stands, and the third the one that requires the fossils, the isotopic signatures and a calibrated clock, with the uncertainty that the chapter has quantified.

## The habits that the chapter prescribes {#abitudini}

| Habit | Reason |
|---|---|
| reporting the support values in every figure | to tell the solid nodes from the unresolved ones |
| collapsing the nodes below fifty | to avoid branchings that are not supported |
| reconstructing with several methods | to identify the nodes sensitive to the method |
| archiving the alignment together with the tree | to allow the check |
| declaring the sensitivity behind every negative outcome | to measure how much has been looked for |

The last row is the habit that the programme adopted last, after the case of the withdrawn report, and it is the one that concerns most directly the task assigned to the colony.

The five rows cost every report a few tables more, and the register of the branches justifies their cost with a simple calculation: in five seasons they have produced the withdrawal of one report and the correction of four figures, while their absence in the first two seasons had let both of the errors through.

## Questions {#esercizi}

::: esercizio The value of saturation [base]
Which value does the difference observed between two sequences with no kinship reach?
>>> soluzione
Three quarters of the positions, because with four equiprobable bases two independent sequences coincide by chance in a quarter of the cases.
:::

::: esercizio Rooting the universal tree [medio]
Why is the outgroup of no use for the universal tree?
>>> soluzione
Because the tree comprises all living things: by definition no organism is external to the group studied, so the root has to be identified with the genes duplicated before the last common ancestor.
:::

::: esercizio The invisible substitutions [avanzato]
Why does a difference of forty per cent correspond to a loss of about a third of the substitutions?
>>> soluzione
Because the Jukes-Cantor formula gives $d=0.572$ for $p=0.40$: over a hundred positions about 57 substitutions have happened and 40 are observed, so 17 stay invisible, equal to thirty per cent of the total that has happened. The cause is the multiple substitutions at the same position, which bring the base back to the initial one or mask a previous change.
:::
