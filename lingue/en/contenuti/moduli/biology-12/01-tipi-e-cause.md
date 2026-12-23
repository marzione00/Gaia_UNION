---
id: m01
titolo: What changes in a mutation
sottotitolo: Types, causes and repair systems
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: mutation; substitution; transition; transversion; synonymous mutation; missense mutation; nonsense mutation; insertion; deletion; reading frame; depurination; deamination; thymine dimer; double-strand break; base excision repair; mismatch repair; photolyase
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §12.3-12.4; T. Lindahl, Nature 362, 709 (1993); Book of the galaxy, chapter “Mutations and the error threshold”, sections “What changes in a mutation”, “The causes of mutations” and “The repair of DNA”
c-gr: g/9.81
c-albp: 100*albedo
---

The laboratory of {{colonia}} occupies the third arm of the trench, and the notebook of the substitutions opens with the classification that Ivana Prelec requires before any count.

## The types of change {#tipi}

The simplest mutation replaces one base with another.

| Type of substitution | What changes | Relative frequency |
|---|---|---|
| transition | purine with purine, pyrimidine with pyrimidine | 2 in 3 |
| transversion | purine with pyrimidine or the reverse | 1 in 3 |

Transitions prevail because the bases involved have similar shapes, so the mismatches that produce them cost less in distortion of the helix.

The effect on the protein depends on where the substitution falls.

| Effect | Name | Outcome for the protein |
|---|---|---|
| the codon changes, the amino acid does not | synonymous | identical |
| the amino acid changes | missense | from nothing to serious |
| a stop codon appears | nonsense | truncated |
| a stop codon disappears | read-through | lengthened |

The first row is frequent because the code is degenerate in the third base, and the second covers the whole range of possible effects.

Insertions and deletions add or remove bases, and when the number is not a multiple of three they shift the reading frame, altering all the codons that follow.

| Type | Number of bases | Effect |
|---|---|---|
| insertion or deletion | multiple of 3 | one amino acid more or less |
| insertion or deletion | not a multiple of 3 | frame shifted, protein useless |
| duplication of a gene | variable | one copy free to change function |
| insertion of a transposon | thousands | gene interrupted or regulation altered |

The third row is the one with the most important evolutionary role: one copy keeps the original function while the other accumulates mutations, and sometimes acquires a new one.

::: figura libro-tipi
{"w":760,"h":320,"items":[{"t":"text","p":[150,46],"s":"original","c":"force2","size":12,"a":"end"},{"t":"rect","p":[170,26,80,28],"c":"body","r":4},{"t":"poly","pts":[[170,26],[250,26],[250,54],[170,54]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[210,44],"s":"AUG","c":"force2","size":13},{"t":"text","p":[210,70],"s":"Met","c":"force2","size":11},{"t":"rect","p":[280,26,80,28],"c":"body","r":4},{"t":"poly","pts":[[280,26],[360,26],[360,54],[280,54]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[320,44],"s":"GAG","c":"force2","size":13},{"t":"text","p":[320,70],"s":"Glu","c":"force2","size":11},{"t":"rect","p":[390,26,80,28],"c":"body","r":4},{"t":"poly","pts":[[390,26],[470,26],[470,54],[390,54]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[430,44],"s":"AAA","c":"force2","size":13},{"t":"text","p":[430,70],"s":"Lys","c":"force2","size":11},{"t":"rect","p":[500,26,80,28],"c":"body","r":4},{"t":"poly","pts":[[500,26],[580,26],[580,54],[500,54]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[540,44],"s":"UGG","c":"force2","size":13},{"t":"text","p":[540,70],"s":"Trp","c":"force2","size":11},{"t":"text","p":[150,104],"s":"synonymous","c":"force3","size":12,"a":"end"},{"t":"rect","p":[170,84,80,28],"c":"body","r":4},{"t":"poly","pts":[[170,84],[250,84],[250,112],[170,112]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[210,102],"s":"AUG","c":"force2","size":13},{"t":"text","p":[210,128],"s":"Met","c":"force2","size":11},{"t":"rect","p":[280,84,80,28],"c":"body","r":4},{"t":"poly","pts":[[280,84],[360,84],[360,112],[280,112]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[320,102],"s":"GAA","c":"force3","size":13},{"t":"text","p":[320,128],"s":"Glu","c":"force3","size":11},{"t":"rect","p":[390,84,80,28],"c":"body","r":4},{"t":"poly","pts":[[390,84],[470,84],[470,112],[390,112]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[430,102],"s":"AAA","c":"force2","size":13},{"t":"text","p":[430,128],"s":"Lys","c":"force2","size":11},{"t":"rect","p":[500,84,80,28],"c":"body","r":4},{"t":"poly","pts":[[500,84],[580,84],[580,112],[500,112]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[540,102],"s":"UGG","c":"force2","size":13},{"t":"text","p":[540,128],"s":"Trp","c":"force2","size":11},{"t":"text","p":[150,162],"s":"missense","c":"force4","size":12,"a":"end"},{"t":"rect","p":[170,142,80,28],"c":"body","r":4},{"t":"poly","pts":[[170,142],[250,142],[250,170],[170,170]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[210,160],"s":"AUG","c":"force2","size":13},{"t":"text","p":[210,186],"s":"Met","c":"force2","size":11},{"t":"rect","p":[280,142,80,28],"c":"body","r":4},{"t":"poly","pts":[[280,142],[360,142],[360,170],[280,170]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[320,160],"s":"GUG","c":"force4","size":13},{"t":"text","p":[320,186],"s":"Val","c":"force4","size":11},{"t":"rect","p":[390,142,80,28],"c":"body","r":4},{"t":"poly","pts":[[390,142],[470,142],[470,170],[390,170]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[430,160],"s":"AAA","c":"force2","size":13},{"t":"text","p":[430,186],"s":"Lys","c":"force2","size":11},{"t":"rect","p":[500,142,80,28],"c":"body","r":4},{"t":"poly","pts":[[500,142],[580,142],[580,170],[500,170]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[540,160],"s":"UGG","c":"force2","size":13},{"t":"text","p":[540,186],"s":"Trp","c":"force2","size":11},{"t":"text","p":[150,220],"s":"nonsense","c":"force","size":12,"a":"end"},{"t":"rect","p":[170,200,80,28],"c":"body","r":4},{"t":"poly","pts":[[170,200],[250,200],[250,228],[170,228]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[210,218],"s":"AUG","c":"force2","size":13},{"t":"text","p":[210,244],"s":"Met","c":"force2","size":11},{"t":"rect","p":[280,200,80,28],"c":"body","r":4},{"t":"poly","pts":[[280,200],[360,200],[360,228],[280,228]],"close":true,"c":"force","w":1.6},{"t":"text","p":[320,218],"s":"UAG","c":"force","size":13},{"t":"text","p":[320,244],"s":"Stop","c":"force","size":11},{"t":"text","p":[150,278],"s":"insertion","c":"force","size":12,"a":"end"},{"t":"rect","p":[170,258,80,28],"c":"body","r":4},{"t":"poly","pts":[[170,258],[250,258],[250,286],[170,286]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[210,276],"s":"AUG","c":"force2","size":13},{"t":"text","p":[210,302],"s":"Met","c":"force2","size":11},{"t":"rect","p":[280,258,80,28],"c":"body","r":4},{"t":"poly","pts":[[280,258],[360,258],[360,286],[280,286]],"close":true,"c":"force","w":1.6},{"t":"text","p":[320,276],"s":"CGA","c":"force","size":13},{"t":"text","p":[320,302],"s":"Arg","c":"force","size":11},{"t":"rect","p":[390,258,80,28],"c":"body","r":4},{"t":"poly","pts":[[390,258],[470,258],[470,286],[390,286]],"close":true,"c":"force","w":1.6},{"t":"text","p":[430,276],"s":"GAA","c":"force","size":13},{"t":"text","p":[430,302],"s":"Glu","c":"force","size":11},{"t":"rect","p":[500,258,80,28],"c":"body","r":4},{"t":"poly","pts":[[500,258],[580,258],[580,286],[500,286]],"close":true,"c":"force","w":1.6},{"t":"text","p":[540,276],"s":"AUG","c":"force","size":13},{"t":"text","p":[540,302],"s":"Met","c":"force","size":11},{"t":"text","p":[610,278],"s":"… the frame is shifted","c":"muted","size":11,"a":"start"}]}
---
Effects of a mutation on a short stretch of gene. A substitution in the third base may leave the amino acid unchanged; a substitution in another position may change it or create a stop codon; the insertion of a base shifts the reading frame and changes all the following codons.
:::

## The causes {#cause}

Mutations have three sources, with different weights.

| Source | Mechanism |
|---|---|
| replication errors | wrong nucleotide, or slippage on repeated sequences |
| spontaneous chemical damage | loss of a base, deamination, oxidation |
| external agents | ultraviolet light, ionising radiation, reactive substances |

The second row is less intuitive than the first and just as important.

| Spontaneous damage | Events per day per human cell | Outcome if not repaired |
|---|---|---|
| depurination | 10,000 | the position is left empty |
| deamination of cytosine | 100-500 | uracil, read as thymine |
| oxidation of guanine | 2,000 | mispairing with adenine |
| single-strand break | 10,000-50,000 | replication blocked |
| double-strand break | 10-50 | loss of the fragment |

The last row is the least frequent and the most serious, because it removes the template that the repair would need.

External agents are the reason why the programme works on this planet.

| Agent | Damage produced | Present at the surface here |
|---|---|---|
| ultraviolet light between 260 and 320 nm | thymine dimers | yes, with no screen at all |
| particles of the stellar wind | surface ionisations | yes |
| galactic cosmic rays | double-strand breaks | yes |
| secondary radiation from the regolith | breaks and ionisations | yes, down to 60 cm |

The fourth row describes an effect that complicates the measurements: the primary particles strike the ground and produce a shower of secondary particles, so the dose does not fall monotonically with depth in the first few decimetres.

## The repair {#riparazione}

Cells have distinct systems for distinct kinds of damage.

| System | Recognises | Replaces |
|---|---|---|
| proofreading | a mismatch just formed | the last nucleotide |
| mismatch repair | a mismatch after the fork has passed | a stretch of the new chain |
| base excision | a damaged or misplaced base | one nucleotide |
| nucleotide excision | deformations of the helix | a dozen nucleotides |
| photolyase | pyrimidine dimers | nothing, it breaks them directly |
| homologous recombination | double-strand breaks | the missing stretch, from a copy |

The fifth row describes the only system that restores the original bond instead of replacing material, and it uses the energy of blue light to do so.

The last row requires a second copy of the broken stretch, so it works well in cells that have just replicated their DNA and badly in the others.

| System | Accuracy reached |
|---|---|
| selection of the nucleotide alone | 10⁻⁴-10⁻⁵ |
| with proofreading | 10⁻⁶-10⁻⁷ |
| with mismatch repair | 10⁻⁹-10⁻¹⁰ |

The three checks act in series and their error frequencies multiply, so the overall gain is the product of the three.

::: figura libro-correzione
{"w":720,"h":290,"items":[{"t":"rect","p":[120,151,90,99],"c":"force4","r":3},{"t":"text","p":[165,141],"s":"10⁻⁴–10⁻⁵","c":"force4","size":12},{"t":"text","p":[165,272],"s":"selection of the nucleotide","c":"ax","size":11},{"t":"rect","p":[310,107,90,143],"c":"force2","r":3},{"t":"text","p":[355,97],"s":"10⁻⁶–10⁻⁷","c":"force2","size":12},{"t":"text","p":[355,272],"s":"proofreading","c":"ax","size":11},{"t":"rect","p":[500,41,90,209],"c":"force3","r":3},{"t":"text","p":[545,31],"s":"10⁻⁹–10⁻¹⁰","c":"force3","size":12},{"t":"text","p":[545,272],"s":"mismatch repair","c":"ax","size":11},{"t":"arrow","p":[80,250,80,20],"c":"ax","w":1.6,"head":9},{"t":"text","p":[88,24],"s":"errors per nucleotide (higher up, fewer errors)","c":"ax","size":11,"a":"start"},{"t":"line","p":[75,250,80,250],"c":"ax","w":1},{"t":"text","p":[70,254],"s":"1","c":"muted","size":10,"a":"end"},{"t":"line","p":[75,206,80,206],"c":"ax","w":1},{"t":"text","p":[70,210],"s":"10⁻²","c":"muted","size":10,"a":"end"},{"t":"line","p":[75,162,80,162],"c":"ax","w":1},{"t":"text","p":[70,166],"s":"10⁻⁴","c":"muted","size":10,"a":"end"},{"t":"line","p":[75,118,80,118],"c":"ax","w":1},{"t":"text","p":[70,122],"s":"10⁻⁶","c":"muted","size":10,"a":"end"},{"t":"line","p":[75,74,80,74],"c":"ax","w":1},{"t":"text","p":[70,78],"s":"10⁻⁸","c":"muted","size":10,"a":"end"},{"t":"line","p":[75,30,80,30],"c":"ax","w":1},{"t":"text","p":[70,34],"s":"10⁻¹⁰","c":"muted","size":10,"a":"end"},{"t":"line","p":[80,250,700,250],"c":"ax","w":1.2}]}
---
The three checks on the accuracy of replication, with the error frequency per nucleotide after each step, on a logarithmic scale. The values are typical orders of magnitude for bacteria and for eukaryotic cells.
:::

## When repair is missing {#manca}

| Case | Consequence |
|---|---|
| defects in the genes of mismatch repair | predisposition to some cancers of the colon |
| defects in nucleotide excision | xeroderma pigmentosum, skin cancers |
| very efficient repair | Deinococcus radiodurans withstands thousands of grays |

The last row is the one that the programme studies: a bacterium able to rebuild in a few hours a genome broken into hundreds of pieces sets the upper limit of what repair can do.

| Dose absorbed | Effect on Escherichia coli | Effect on Deinococcus |
|---|---|---|
| 0.2 kGy | survival around 10% | no measurable effect |
| 1 kGy | no survivors | survival above 90% |
| 5 kGy | no survivors | survival around 30% |
| 15 kGy | no survivors | survival below 1% |

For the same survival the dose tolerated differs by almost forty times, and the difference depends on the ability to rebuild the genome instead of on any protection of the DNA.

## What it means on this planet {#qui}

| Quantity measured at the surface | Value |
|---|---|
| dose absorbed | 0.42 mGy a day |
| dose in one local year | 143 mGy |
| years to accumulate 1 kGy | 6,500 terrestrial years |
| years to accumulate 10 kGy | 65,000 terrestrial years |
| depth that halves the dose | 50 cm of regolith |

The third row is the number that guides the programme: a dormant organism at the surface, unable to repair, would exceed in six thousand five hundred years the dose that kills any terrestrial bacterium except the most resistant ones.

The fifth row is the instrument of the laboratory: a series of shafts at increasing depths supplies scaled doses without any artificial source, and the module on the case describes its use.

## The dose and the damage {#dose}

Converting an absorbed dose into a number of breaks requires a measured conversion factor.

| Quantity | Value per bacterial cell |
|---|---|
| single-strand breaks per gray | 0.7 |
| double-strand breaks per gray | 0.04 |
| damage to the bases per gray | 1.4 |
| reference genome | 4.6×10⁶ pairs |

The second row is the one that counts, because double-strand breaks are the damage that decides survival.

| Dose | Double-strand breaks per genome |
|---|---|
| 1 mGy | 4×10⁻⁵ |
| 100 mGy | 4×10⁻³ |
| 1 Gy | 0.04 |
| 1 kGy | 40 |

The last row corresponds to a genome broken into some forty fragments, that is, to the condition from which Deinococcus manages to rebuild itself.

The calculation applies to the surface of this planet.

| Interval of exposure | Dose | Breaks per genome |
|---|---|---|
| one day | 0.42 mGy | 1.7×10⁻⁵ |
| one local year | 143 mGy | 5.7×10⁻³ |
| one local century | 14.3 Gy | 0.57 |
| one local millennium | 143 Gy | 5.7 |

The last row has a direct meaning: an organism at the surface suffers on average almost six double-strand breaks per local millennium, a number that an active cell repairs without difficulty and that a dormant cell accumulates.

The distinction between an active and a dormant cell is the knot of the whole programme, because it decides whether the dose is to be compared with the capacity for repair or added up over time.

| State of the cell | Relevant damage |
|---|---|
| active, growing | rate of damage against rate of repair |
| dormant, with minimal metabolism | slow repair, partial accumulation |
| dormant, without metabolism | integral accumulation of the dose |

Abebe Tesfaye notes in the notebook of the substitutions that the third row is a theoretical limiting condition, because even a spore keeps some enzymatic activity, and that the programme measures precisely where a real population lies between the second row and the third.

## The field of shafts {#pozzi}

The programme has ten shafts dug in the regolith at increasing depths, used as exposure chambers.

| Shaft | Depth | Daily dose | Fraction of the surface value |
|---|---|---|---|
| 1 | 0 cm | 0.42 mGy | 100% |
| 2 | 20 cm | 0.32 mGy | 76% |
| 3 | 50 cm | 0.21 mGy | 50% |
| 4 | 1.0 m | 0.105 mGy | 25% |
| 5 | 1.5 m | 0.053 mGy | 13% |
| 6 | 2.0 m | 0.026 mGy | 6.2% |
| 7 | 3.0 m | 6.6 µGy | 1.6% |
| 8 | 4.0 m | 1.6 µGy | 0.39% |
| 9 | 6.0 m | 0.10 µGy | 0.024% |
| 10 | 8.0 m | 6.0 nGy | 0.0015% |

The fourth column halves every fifty centimetres, and the series therefore covers five orders of magnitude of dose with a single geometry.

The deepest shaft supplies the control, because its dose is more than sixty thousand times lower than the one at the surface and turns out comparable with the natural background of a terrestrial laboratory.

| Comparison | Daily dose |
|---|---|
| surface of this planet | 0.42 mGy |
| surface of Mars, measured by Curiosity | 0.21 mGy |
| terrestrial surface, average | 0.0066 mGy |
| shaft 10 of this programme | 6.0×10⁻⁶ mGy |

The second row shows the effect of the Martian atmosphere, which although thin halves the dose with respect to a surface without air.

The third row is the value to which the whole scale is to be referred: the surface of this planet exposes an organism to sixty-four times the natural terrestrial dose.

## Questions {#esercizi}

::: esercizio Transitions and transversions [base]
Why are transitions more frequent?
>>> soluzione
Because they involve bases of similar shape, purine with purine or pyrimidine with pyrimidine, so the mismatch that produces them distorts the helix less and is easier to form.
:::

::: esercizio The reading frame [medio]
Why is a deletion of two bases more harmful than one of three?
>>> soluzione
Because two is not a multiple of three, so it shifts the reading frame and alters all the codons that follow. A deletion of three bases removes one amino acid and leaves the rest of the protein intact.
:::

::: esercizio The accumulated dose [avanzato]
With 0.42 mGy a day, how long does it take to accumulate the lethal dose for Deinococcus, about 15 kGy?
>>> soluzione
It takes $15{,}000/4.2\times10^{-4} = 3.6\times10^{7}$ days, that is, about ninety-eight thousand terrestrial years. The calculation assumes that the damage accumulates without repair, that is, a dormant organism, and that the dose stays constant.
:::
