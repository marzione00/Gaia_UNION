---
id: m15
titolo: Chronicle of series twelve
sottotitolo: Nine local days between collection and the tree deposited
tipo: cronaca
livello: base
minuti: 40
luogo: sito:spedizione
concetti: alignment; branch support; phylogenetic tree; ribosomal RNA; node
fonti: register of the branches of {{colonia}}, series twelve; J. R. Morris et al., Biology: How Life Works, 2nd ed., §22.2; Book of the galaxy, chapter “The universal tree and LUCA”, section “Experience”
c-gr: g/9.81
c-dayh: dayH
---

The camp of the expedition to the high springs is four days’ march from {{colonia}}, and series twelve is the first that the programme has conducted entirely on the spot.

## The programme of the series {#programma}

| Objective | Samples planned |
|---|---|
| mats of the high springs | 30 |
| water of four springs | 12 |
| regolith upstream of the front | 8 |
| blanks of extraction and amplification | 4 |

The fourth row takes the place of four useful samples, and the protocol considers it a priority, because a series without blanks cannot be interpreted.

## The nine days {#giorni}

| Local day | Activity | Outcome |
|---|---|---|
| 1 | arrival and setting up of the extraction tent | completed |
| 2 | collection of the mats, 30 samples | completed |
| 3 | collection of the water and of the regolith | 19 samples out of 20 |
| 4 | extraction, first half | 25 samples |
| 5 | extraction, second half, and amplification | completed |
| 6 | sequencing, first cell | interrupted after 4 hours |
| 7 | sequencing, second cell | completed |
| 8 | repetition of the first cell | completed |
| 9 | analysis and preliminary deposit | completed |

The sixth day carries the only failure of the series: the cell blocked through an air bubble in the chamber, and the protocol provides for discarding it instead of attempting a recovery, because a cell with an irregular flow produces short reads attributed to the wrong sample.

| Consequence of the failure | Extent |
|---|---|
| cells consumed | 3 instead of 2 |
| days added to the expedition | 1 |
| samples lost | none |
| reads of the blocked cell | discarded, 11,200 |

The third row is the reason why the protocol prescribes keeping an aliquot of every amplified sample: the material of the blocked cell was still available, and the repetition required only time.

## The numbers of the series {#numeri}

| Quantity | Value |
|---|---|
| samples sequenced | 49 |
| useful reads | 418,000 |
| reads per sample, median | 7,900 |
| reads attributed to the blanks | 340 |
| groups recognised | 11 |
| sequences of the deep branch | 14 |

The fourth row stays within the expected limits, equal to 0.08 per cent of the total, and the last row has confirmed in the high springs the group found at spring three.

| Distribution of the reads among the samples | Value |
|---|---|
| sample with the most reads | 23,400 |
| sample with the fewest reads | 2,100 |
| ratio between the extremes | 11 |

The last row exceeds the factor of three that the protocol considers acceptable, and the cause was attributed to the quantity of material in the samples of regolith, much lower than that of the mats.

## The tree of the series {#albero}

| Characteristic of the tree deposited | Value |
|---|---|
| sequences included | 312, after grouping at 99% identity |
| nodes | 311 |
| nodes with bootstrap over 95 | 168 |
| nodes collapsed into polytomies | 44 |
| position of the deep branch | confirmed, bootstrap 96 |

The fifth row is the main result of the series: the group found at a single spring appears forty kilometres upstream as well, so its distribution is wide instead of local.

| Deposit | Content |
|---|---|
| alignment | archived with the code of the series |
| tree | three methods, topologies concordant on the solid nodes |
| notes | failure of the cell, imbalance of the reads |

The third row is the part that the register of the branches always requires, and in this series it also comprises the decision to discard the blocked cell instead of using its reads.

## On the return {#ritorno}

On the return the series was reviewed at the station with the computing power of the container, and the reconstruction with maximum likelihood took four hours against the twenty minutes of the distance method used in the field.

| Comparison between the analysis in the field and the analysis at the station | Outcome |
|---|---|
| topology of the solid nodes | identical |
| nodes collapsed | 44 in the field, 31 at the station |
| position of the deep branch | identical |

The second row shows the gain of the heavy calculation: thirteen nodes more resolved, none of which has modified the conclusions of the series.

Pavlović has noted that the analysis in the field serves to decide whether to repeat a collection while the expedition is on the spot, and that its function is this instead of precision.

## The material carried {#materiale}

The expedition carries the whole chain of treatment on its back, and the weight decides what stays at {{colonia}}.

| Element | Mass | Carried |
|---|---|---|
| sequencer and computing unit | 2.4 kg | yes |
| sequencing cells, three | 0.3 kg | yes |
| reagents of extraction and amplification | 4.1 kg | yes |
| portable thermal cycler | 3.8 kg | yes |
| bench centrifuge | 14 kg | no, replaced by a hand-cranked one |
| compressor refrigerator | 22 kg | no, replaced by insulated containers |

The last two rows are the sacrifices that weighed on the series: the hand-cranked centrifuge required four minutes per sample instead of forty seconds, and the insulated containers limited the conservation of the reagents to six days.

| Consequence of the limited conservation | Effect on the series |
|---|---|
| reagents usable by the sixth day | extraction and amplification brought forward |
| margin for one repetition | one only |
| samples kept for the return | 12, in ethanol |

The third row is the reserve that allowed the series to be reviewed at the station: twelve samples were carried back and resequenced with new cells, and the results coincided.

With a gravity of {{g|2}} metres per second squared, equal to {{gr|3}} times the terrestrial one, the load weighs three per cent more here than on Earth, and the team divided it among four people over four days’ march.

## Questions {#esercizi}

::: esercizio The blanks [base]
Why does the protocol consider the four blanks a priority?
>>> soluzione
Because without them it is impossible to tell the sequences of the sample from those introduced by the reagents, so the series stays uninterpretable.
:::

::: esercizio The blocked cell [medio]
Why does a cell with an irregular flow produce reads attributed to the wrong sample?
>>> soluzione
Because the reads turn out short and the identifying label can stay incomplete: a label read badly is assigned to the sample with the most similar sequence, and with labels at a distance of six bases some wrong attribution becomes possible.
:::

::: esercizio Analysis in the field [avanzato]
What justifies a less precise analysis during the expedition?
>>> soluzione
The fact that it serves to take decisions while the collection is still possible: a sample with few reads or a group expected and absent can be repeated only while the team is on the spot. The additional precision of the reconstruction at the station resolved thirteen nodes without changing any conclusion, so its value concerns the deposit instead of the decisions in the field.
:::
