---
id: m03
titolo: Test-tube evolution and polymerase ribozymes
sottotitolo: Selection, aptamers, RNA copiers, error threshold and open problems
tipo: capitolo
livello: approfondisci
minuti: 65
luogo: base
concetti: test-tube evolution; aptamer; class I ligase; polymerase ribozyme; error threshold; copying accuracy; TNA; PNA
fonti: S. Spiegelman, Quarterly Reviews of Biophysics 4, 213 (1971); D. P. Bartel, J. W. Szostak, Science 261, 1411 (1993); N. Papastavrou et al., PNAS 121, e2321592121 (2024); Book of the galaxy, chapter “The RNA world”, sections “Evolution in a test tube”, “Ribozymes that copy RNA”, “Where does RNA come from?” and “From RNA to proteins and DNA”
c-gr: g/9.81
---

Yevgenia Sorokina keeps the laboratory of test-tube evolution in the second base, and she measures work in cycles, with days as an afterthought: one cycle of selection and amplification takes twelve hours, and an experiment counts between ten and fifty of them.

## The first evolution in a test tube {#spiegelman}

In 1967 Sol Spiegelman put the RNA of a bacteriophage, more than four thousand nucleotides long, in a solution with the enzyme that copies it and the nucleotides.

After a short interval he transferred a drop to a fresh test tube, and so on.

In those conditions only the speed of copying counts: at the seventy-fourth transfer the dominant molecule had lost more than four fifths of the original sequence, keeping the parts recognised by the enzyme.

| Quantity | Value |
|---|---|
| initial length | 4,220 nucleotides |
| final length | about 550 nucleotides |
| transfers | 74 |
| increase in the copying speed | about 15 times |

The experiment showed that a population of molecules evolves by selection in the absence of any cell, and that evolution optimises what the environment rewards, in this case speed alone.

## The modern technique {#tecnica}

In the nineteen nineties the idea became a laboratory technique, in vitro selection.

1. It starts from an enormous mixture of RNAs with random sequences, produced by chemical synthesis of DNA and transcription.
2. The mixture is subjected to a functional test, for example binding a target fixed on a column.
3. The few molecules that pass it are kept.
4. They are multiplied, introducing a few errors on purpose.
5. The procedure is repeated.

After a few dozen cycles the mixture is dominated by molecules that are efficient in the required function.

In 1990 the groups of Larry Gold and Jack Szostak obtained in this way the first **aptamers**, RNAs that bind a target molecule specifically.

| Functional test | Product obtained |
|---|---|
| binding to a dye | aptamer, 1990 |
| binding to an amino acid | aptamer selective for the enantiomer |
| joining of two chains of RNA | ligase, 1993 |
| cutting of a peptide bond | protease ribozyme |
| formation of a carbon-carbon bond | Diels-Alder ribozyme |
| addition of nucleotides on a template | polymerase, from 2001 |

::: figura libro-selezione
{"w":680,"h":240,"items":[{"t":"rect","p":[30,30,220,46],"c":"body","r":4},{"t":"poly","pts":[[30,30],[250,30],[250,76],[30,76]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[140,50],"s":"mixture of 10¹⁵","c":"force2","size":11},{"t":"text","p":[140,64],"s":"random sequences","c":"force2","size":11},{"t":"rect","p":[430,30,220,46],"c":"body","r":4},{"t":"poly","pts":[[430,30],[650,30],[650,76],[430,76]],"close":true,"c":"force","w":1.6},{"t":"text","p":[540,50],"s":"functional test:","c":"force","size":11},{"t":"text","p":[540,64],"s":"binding or reaction","c":"force","size":11},{"t":"rect","p":[430,170,220,46],"c":"body","r":4},{"t":"poly","pts":[[430,170],[650,170],[650,216],[430,216]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[540,190],"s":"the successful","c":"force4","size":11},{"t":"text","p":[540,204],"s":"molecules are kept","c":"force4","size":11},{"t":"rect","p":[30,170,220,46],"c":"body","r":4},{"t":"poly","pts":[[30,170],[250,170],[250,216],[30,216]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[140,190],"s":"multiplication","c":"force3","size":11},{"t":"text","p":[140,204],"s":"with a few errors","c":"force3","size":11},{"t":"arrow","p":[252,53,428,53],"c":"ax","w":1.8,"head":9},{"t":"arrow","p":[540,78,540,168],"c":"ax","w":1.8,"head":9},{"t":"arrow","p":[428,193,252,193],"c":"ax","w":1.8,"head":9},{"t":"arrow","p":[140,168,140,78],"c":"ax","w":1.8,"head":9},{"t":"text","p":[340,118],"s":"repeated for","c":"muted","size":11},{"t":"text","p":[340,134],"s":"about ten cycles","c":"muted","size":11}]}
---
The cycle of evolution in a test tube. A mixture of random sequences is subjected to a functional test; the molecules that pass it are multiplied with a few errors, which introduce new variants, and the enriched mixture is tested again. Variation, selection and heredity are the same ingredients as in natural evolution.
:::

## The class I ligase {#ligasi}

In 1993 David Bartel and Jack Szostak searched, in a mixture of about $10^{15}$ different molecules with two hundred and twenty random nucleotides, for RNAs able to join two chains with a phosphodiester bond.

They found several families, and the most active, the class I ligase, accelerates the reaction millions of times with respect to the uncatalysed one.

Its catalytic core counts about ninety nucleotides, that is, a complex structure that emerged from random sequences in about ten cycles.

The count on the space of sequences makes the result remarkable: the possible sequences of two hundred and twenty nucleotides are $4^{220} = 3\times10^{132}$, and the mixture contained an inconceivably small fraction of them.

If the search succeeded in spite of this, the molecules with a given function must be relatively frequent in the space of sequences, and the module on the estimate develops the calculation.

## The polymerase ribozymes {#polimerasi}

The heart of the hypothesis is a molecule never found in nature: a ribozyme able to copy any RNA, itself included.

| Year | Group | Result | Length copied |
|---|---|---|---|
| 2001 | Bartel | polymerase from the class I ligase | 14 nucleotides |
| 2011 | Holliger | improved polymerase | 95 nucleotides |
| 2013 | Holliger | evolution in ice | 206 nucleotides |
| 2016 | Joyce and Horning | amplification of the two strands | cyclic |
| 2024 | Papastavrou and Joyce | evolution of a ribozyme catalysed by RNA | 8 cycles |

The 2001 row contains the problem in its crude form: the ribozyme was about two hundred nucleotides long and copied fourteen of them.

The accuracy was high: of the 1,100 nucleotides added and sequenced in one experiment, 1,088 matched the template, that is, an accuracy of 98.9 per cent.

The 2013 row concerns this planet in a special way, because the polymerase was made to evolve in ice, in the brine veins between the crystals, the same conditions that the local polygonal plains offer.

The 2024 result is the closest to the goal: a polymerase with improved accuracy repeatedly copied a hammerhead ribozyme and its complement, the copies were selected for their ability to cut a target, and in eight cycles of evolution catalysed only by RNA there appeared variants that were easier to copy and still active.

With a less accurate polymerase, in the same experiment, the sequences accumulated errors and lost the function.

No known ribozyme copies in full a molecule as long as itself.

::: figura libro-tappe
{"w":760,"h":340,"items":[{"t":"arrow","p":[40,170,735,170],"c":"ax","w":1.6,"head":8},{"t":"line","p":[112,166,112,174],"c":"muted","w":1.2},{"t":"line","p":[216,166,216,174],"c":"muted","w":1.2},{"t":"line","p":[320,166,320,174],"c":"muted","w":1.2},{"t":"line","p":[424,166,424,174],"c":"muted","w":1.2},{"t":"line","p":[528,166,528,174],"c":"muted","w":1.2},{"t":"line","p":[632,166,632,174],"c":"muted","w":1.2},{"t":"line","p":[80.8,170,80.8,130],"c":"force2","w":1.2},{"t":"circle","p":[80.8,170,4],"c":"force2"},{"t":"text","p":[80.8,94],"s":"1967","c":"force2","size":11},{"t":"text","p":[80.8,108],"s":"Spiegelman:","c":"ax","size":10},{"t":"text","p":[80.8,122],"s":"evolution in a test tube","c":"ax","size":10},{"t":"line","p":[91.2,170,91.2,210],"c":"force2","w":1.2},{"t":"circle","p":[91.2,170,4],"c":"force2"},{"t":"text","p":[91.2,226],"s":"1968","c":"force2","size":11},{"t":"text","p":[91.2,240],"s":"Crick and Orgel:","c":"ax","size":10},{"t":"text","p":[91.2,254],"s":"RNA first","c":"ax","size":10},{"t":"line","p":[236.8,170,236.8,130],"c":"force","w":1.2},{"t":"circle","p":[236.8,170,4],"c":"force"},{"t":"text","p":[236.8,94],"s":"1982","c":"force","size":11},{"t":"text","p":[236.8,108],"s":"Cech and Altman:","c":"ax","size":10},{"t":"text","p":[236.8,122],"s":"ribozymes","c":"ax","size":10},{"t":"line","p":[278.4,170,278.4,210],"c":"force","w":1.2},{"t":"circle","p":[278.4,170,4],"c":"force"},{"t":"text","p":[278.4,226],"s":"1986","c":"force","size":11},{"t":"text","p":[278.4,240],"s":"Gilbert: “RNA","c":"ax","size":10},{"t":"text","p":[278.4,254],"s":"world”","c":"ax","size":10},{"t":"line","p":[351.2,170,351.2,78],"c":"force2","w":1.2},{"t":"circle","p":[351.2,170,4],"c":"force2"},{"t":"text","p":[351.2,42],"s":"1993","c":"force2","size":11},{"t":"text","p":[351.2,56],"s":"ligases from random","c":"ax","size":10},{"t":"text","p":[351.2,70],"s":"sequences","c":"ax","size":10},{"t":"line","p":[424,170,424,262],"c":"force","w":1.2},{"t":"circle","p":[424,170,4],"c":"force"},{"t":"text","p":[424,278],"s":"2000","c":"force","size":11},{"t":"text","p":[424,292],"s":"the ribosome","c":"ax","size":10},{"t":"text","p":[424,306],"s":"is a ribozyme","c":"ax","size":10},{"t":"line","p":[434.4,170,434.4,130],"c":"force3","w":1.2},{"t":"circle","p":[434.4,170,4],"c":"force3"},{"t":"text","p":[434.4,94],"s":"2001","c":"force3","size":11},{"t":"text","p":[434.4,108],"s":"polymerases:","c":"ax","size":10},{"t":"text","p":[434.4,122],"s":"14 nucleotides","c":"ax","size":10},{"t":"line","p":[517.6,170,517.6,210],"c":"force4","w":1.2},{"t":"circle","p":[517.6,170,4],"c":"force4"},{"t":"text","p":[517.6,226],"s":"2009","c":"force4","size":11},{"t":"text","p":[517.6,240],"s":"self-sustained","c":"ax","size":10},{"t":"text","p":[517.6,254],"s":"replication","c":"ax","size":10},{"t":"line","p":[559.2,170,559.2,78],"c":"force3","w":1.2},{"t":"circle","p":[559.2,170,4],"c":"force3"},{"t":"text","p":[559.2,42],"s":"2013","c":"force3","size":11},{"t":"text","p":[559.2,56],"s":"in ice:","c":"ax","size":10},{"t":"text","p":[559.2,70],"s":"206 nucleotides","c":"ax","size":10},{"t":"line","p":[673.6,170,673.6,262],"c":"force4","w":1.2},{"t":"circle","p":[673.6,170,4],"c":"force4"},{"t":"text","p":[673.6,278],"s":"2024","c":"force4","size":11},{"t":"text","p":[673.6,292],"s":"evolution","c":"ax","size":10},{"t":"text","p":[673.6,306],"s":"catalysed by RNA","c":"ax","size":10}]}
---
Some stages of the research on the RNA world, from the first evolution in a test tube of 1967 to the evolution of a ribozyme catalysed only by RNA, in 2024. The dates refer to the publication of the results.
:::

## The error threshold {#soglia}

Why accuracy counts so much can be seen with a calculation.

If the correct copies of a functional ribozyme have an advantage $s$ in multiplication with respect to the defective variants, the sequence is maintained in the population when the advantage makes up for the losses through error, that is, when $sQ > 1$ with $Q = q^L$.

Taking logarithms:

$$L < \frac{\ln s}{-\ln q} \simeq \frac{\ln s}{1 - q} ,$$

valid for an accuracy close to one.

| Accuracy q | Advantage s | Maximum length |
|---|---|---|
| 0.99 | 10 | 229 |
| 0.99 | 100 | 458 |
| 0.999 | 10 | 2,301 |
| 0.95 | 10 | 45 |
| 0.90 | 10 | 22 |

Manfred Eigen formulated this relation in 1971; it ties the accuracy of copying to the amount of information that can be conserved.

The first row is the trap of the hypothesis: with the accuracy of the best ribozymes, about 0.99, the length that can be conserved is two hundred and thirty nucleotides, and a polymerase ribozyme requires at least as many.

The system is therefore at the limit, and the 2024 result shows that improving the accuracy moves the limit in the right direction.

## Where RNA comes from {#origine}

The hypothesis moves the problem of the origin further back instead of solving it.

| Difficulty | State |
|---|---|
| ribose forms together with dozens of sugars and decomposes | reduced, routes that avoid it |
| nucleotides require base, sugar and phosphate to join | reduced, Sutherland’s synthesis |
| nucleotides of a single mirror form are needed | unsolved |
| the chains must exceed a few dozen nucleotides | partial, clays and cycles |
| a primordial polymerase is needed | unsolved |

Gerald Joyce and Leslie Orgel called the primordial polymerase ribozyme “the molecular biologist’s dream”, because its existence is required and its appearance from a prebiotic mixture remains unexplained.

An alternative is that RNA was preceded by a simpler polymer, able to pair with it and to pass the information on to it.

| Candidate | Difference from RNA | Evidence |
|---|---|---|
| TNA | threose, a sugar with four carbons, instead of ribose | forms double helices with RNA, evolves aptamers and a few catalysts |
| PNA | peptide backbone instead of sugars and phosphates | forms double helices with RNA |
| GNA | glycerol instead of ribose | forms double helices with itself |

No trace of these polymers survives in cells, so their past existence remains a hypothesis without witnesses.

## The passage to proteins and to DNA {#transizione}

If the RNA world existed, it was superseded, and the passage would have left two traces: the ribosome, still made largely of RNA, and the genetic code, which uses transfer RNAs to associate triplets with amino acids.

One proposal is that amino acids entered the RNA world as cofactors: molecules similar to transfer RNAs, charged with an amino acid, would have helped the ribozymes, and two amino acids held close together on a template could have joined.

Short peptides able to stabilise the ribozymes would have been favoured, and in time the chains of amino acids, more versatile, would have replaced RNA as the catalyst.

The passage to DNA has evident advantages.

**First advantage.** Without the hydroxyl in the two prime position the chain is much more stable, so long genomes become possible.

**Second advantage.** Thymine in place of uracil allows a frequent kind of damage to be repaired: cytosine spontaneously loses an amino group and becomes uracil, and in a DNA genome every uracil can be recognised as an error, which is impossible in an RNA genome.

The enzymes that produce DNA from RNA, such as the reverse transcriptase of retroviruses, show that the passage is chemically possible, and the synthesis of deoxyribonucleotides from ribonucleotides is probably its memory.

## The descent of the ligase {#discendenza}

The RNA polymerase ribozymes all have the same origin, the class I ligase obtained in 1993 from a random library, and they derive from it through a succession of documented changes.

| Step | Intervention | Result |
|---|---|---|
| class I ligase, 1993 | selection from a random library | joins two paired fragments |
| addition of a second domain, 2001 | design and selection | extends along a template of 14 nucleotides |
| selection of variants, 2007 | mutation and selection | 20 nucleotides |
| selection on microbeads, 2011 | new selection method | 95 nucleotides |
| selection in ice, 2013 | change of the selection environment | 206 nucleotides |

The last row deserves attention because the intervention concerns the environment and leaves the molecule to selection: by selecting in eutectic ice, where the reagents concentrate and degradation slows down, variants emerged that would never have established themselves in solution.

The fact that a change of environment more than doubled the length copied is the result that has guided the programme of this colony.

| Quantity | 1993 ligase | 2013 polymerase |
|---|---|---|
| length | 186 nucleotides | about 200 |
| changes with respect to the origin | none | one more domain and about ten substitutions |
| nucleotides copied | 0 | 206 |
| accuracy | not applicable | 0.989 |

The second row is the surprising one: an accessory domain and about ten substitutions separate a ligase that joins two fragments from a polymerase that copies two hundred nucleotides.

The closeness, in the space of sequences, of two such different functions supports the image of functional islands connected by ridges, discussed in the module on the estimate, and indicates that the evolution of a primordial polymerase did not require crossing a desert of inactive molecules.

Habib Rahimi points out, however, that the starting ligase had been selected from a library of $10^{15}$ molecules, that is, with resources that no primordial pond would have had, and that the passage therefore remains plausible without being demonstrated.

## Questions {#esercizi}

::: esercizio The maximum length [base]
With accuracy 0.98 and advantage 10, what is the maximum length that can be conserved?
>>> soluzione
$L < \ln 10/(1 - 0.98) = 2.303/0.02 = 115$ nucleotides.
:::

::: esercizio The 2001 problem [medio]
Why is a ribozyme of 200 nucleotides that copies 14 of them far from the goal?
>>> soluzione
Because to copy itself it would have to synthesise at least two hundred nucleotides, that is, fourteen times what it manages to do. The gap between its own length and the length copied is the measure of the distance from self-replication.
:::

::: esercizio The trap of the threshold [avanzato]
The error threshold poses a circular problem to the hypothesis of the RNA world. Explain it and state the proposed ways out.
>>> soluzione
The problem is that a polymerase ribozyme accurate enough to conserve its own sequence must be long, because accuracy requires a complex structure, and a long molecule requires a high accuracy in order to be conserved: the threshold ties the two quantities in a circle.
:::
