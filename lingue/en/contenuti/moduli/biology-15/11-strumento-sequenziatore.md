---
id: m11
titolo: The sequencer of the outpost
sottotitolo: How a ribosomal RNA sequence is obtained and what can go wrong
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: ribosomal RNA; homologous sequence; alignment; branch support; phylogenetic tree
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §12.5; S. Goodwin et al., Coming of age: ten years of next-generation sequencing, Nature Reviews Genetics, 2016; Book of the galaxy, chapter “The universal tree and LUCA”, section “Domains”
c-gr: g/9.81
---

The outpost upstream of the springs houses the only sequencer of the network of {{pianeta}}, a nanopore apparatus that takes up as much space as a book.

## The course of a sample {#percorso}

| Phase | Operation | Duration |
|---|---|---|
| collection | taking of the mat into a sterile tube | minutes |
| extraction | breaking of the cells and extraction of the nucleic acids | 2 hours |
| amplification | copying of the ribosomal gene with universal primers | 3 hours |
| sequencing | passage of the strands through the nanopores | 6-20 hours |
| analysis | correction, alignment, reconstruction of the tree | variable |

The third phase is the one that decides which organisms will appear in the result, because the primers recognise only the sequences that possess the conserved regions on which they pair.

| Component of the apparatus | Function |
|---|---|
| membrane with nanopores | lets one strand through at a time |
| current amplifier | measures the variation while the bases pass through |
| disposable cell | contains membrane and electrodes |
| computing unit | converts the electrical signal into bases |

The first row carries the principle of the apparatus: every base that passes through the pore modifies the current in a characteristic way, and the sequence is reconstructed from the trace over time.

## What may go wrong {#storto}

| Problem | Sign in the result | Remedy |
|---|---|---|
| contamination from the reagents | sequences of groups absent from the sample | blank controls in every series |
| primer that does not pair | groups missing from the result | alternative primers |
| error in the homopolymeric regions | spurious insertions and deletions | repeated coverage |
| degraded cell | unstable current, short reads | replacement of the cell |

The first row is the most insidious problem with samples poor in cells, because the reagents contain traces of bacterial DNA and, when the sample contains little, those traces dominate the result.

| Control of the protocol | Frequency |
|---|---|
| extraction blank | every series |
| amplification blank | every series |
| sample of known reference | every week |
| comparison with a second cell | on the doubtful samples |

The third row serves to check the error rate of the apparatus, which the station measures in this way and reports in the register of the branches together with the data of the series.

## The error rate {#errore}

| Quantity | Value measured at the outpost |
|---|---|
| error per base, single read | 4% |
| error after fifteen overlapping reads | 0.2% |
| error on the homopolymeric regions | higher, up to 12% |
| coverage required by the protocol | 30 reads |

The second row shows the effect of the repeated coverage: the errors of the nanopore are largely random, so the consensus of many reads eliminates them, with the exception of the third row, where the error is systematic.

| Consequence for phylogeny | Extent |
|---|---|
| residual errors over 1,500 positions | about 3 |
| differences between sequences of the same group | 15-60 |
| differences between different groups | over 200 |

The first row stays well below the second, so the residual errors do not alter the groupings; the register notes, though, that for telling very close strains apart that threshold becomes limiting.

## The consumption {#consumo}

| Material | Consumption per sample | Stock at the outpost |
|---|---|---|
| sequencing cells | 0.1 | 46 |
| amplification reagents | one dose | 820 doses |
| extraction reagents | one dose | 1,100 doses |

The first row indicates that one cell serves for ten samples grouped with different labels, and the residual stock limits the programme to about four hundred samples, which explains the cadence with which the station plans the series.

Kigongo notes in the register that the stock of cells is the quantity that decides how many samples the colony will still be able to sequence, and that every series has to be designed as if it were the penultimate one.

## The labels {#marcature}

Ten samples share one cell because a short identifying sequence is added to each one during the amplification.

| Element of the label | Length | Function |
|---|---|---|
| identifying sequence | 12 bases | assigns the read to the sample |
| adapter | 30 bases | binds the strand to the pore |
| spacer | 6 bases | separates the label from the gene |

The first row has to be chosen with care: two labels that differ in few positions can be exchanged through the effect of the reading errors, and the sample would be attributed to someone it does not belong to.

| Minimum distance between labels | Reads attributed to the wrong sample |
|---|---|
| 2 bases | 1 in 400 |
| 4 bases | 1 in 9,000 |
| 6 bases | below 1 in 100,000 |

The third row is the choice of the protocol, and the cost is a longer label, so a few bases less of useful gene per read.

| Check at the end of the series | Outcome expected |
|---|---|
| reads with no recognisable label | below 5% |
| reads attributed to the blank | a few dozen |
| distribution among the ten samples | within a factor of three |

The last row signals the imbalances of amplification: a sample that receives ten times the reads of another indicates a very different starting quantity, and the register notes the figure because it bears on the comparison between the abundances of the groups.

## Questions {#esercizi}

::: esercizio Universal primers [base]
Why do the universal primers limit what the sequencer can find?
>>> soluzione
Because they pair only on the conserved regions that they know: an organism devoid of those regions is not amplified and stays absent from the result, even if it is present in the sample.
:::

::: esercizio Coverage and consensus [medio]
Why do fifteen overlapping reads reduce the error from 4 to 0.2 per cent?
>>> soluzione
Because the errors of the nanopore are largely random and independent between the reads: at every position the correct base appears in the majority of the reads, and the consensus recovers it. What remain are the systematic errors, such as those in the homopolymeric regions, which repeat identically in all the reads.
:::

::: esercizio Contamination and poor samples [avanzato]
Why does contamination from the reagents weigh more on the samples with few cells?
>>> soluzione
Because the amplification copies all the material present, in proportion to the starting quantity. A rich sample supplies many more copies of its own ribosomal gene than the traces contained in the reagents, and these stay negligible; a sample with few cells supplies a quantity comparable with that of the contamination, and the result reports both without distinguishing them. The blank controls serve precisely to measure the component introduced by the reagents.
:::
