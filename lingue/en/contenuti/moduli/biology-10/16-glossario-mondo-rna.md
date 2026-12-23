---
id: m16
titolo: Glossary of the RNA world
sottotitolo: Twenty-three terms, with the distinctions that count
tipo: glossario
livello: base
minuti: 30
luogo: minore:attrezzatura
concetti: ribozyme; aptamer; sequence space; error threshold; activated nucleotides
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., glossary; G. F. Joyce, Nature 418, 214 (2002); Book of the galaxy, chapter “The RNA world”, section “Glossary”
c-gr: g/9.81
---

The equipment cupboard in the corridor of the laboratory has on its door the list of the terms that the programme uses, written so that every newcomer reads it before entering the room.

The module reproduces it with the full definitions.

## Molecules {#molecole}

**Nucleotide.** Unit made of a sugar with five carbon atoms, a nitrogenous base and at least one phosphate group. In RNA the sugar is ribose.

**Activated nucleotide.** Nucleotide whose phosphate carries a leaving group that makes the formation of the bond spontaneous. In laboratories imidazolides are used, in prebiotic chemistry cyclic phosphates are assumed.

**Oligonucleotide.** Short chain, by convention up to about fifty units.

**Template.** Strand whose sequence determines that of the strand being formed.

**Complementary strand.** Strand with the sequence paired to the template, therefore different from it and sufficient to reconstruct it.

**Ribozyme.** RNA molecule with catalytic activity. The term requires turnover of the substrate, so an RNA that reacts once on itself is called self-splicing or self-cleaving and is not a ribozyme in the strict sense.

**Aptamer.** Molecule of RNA or DNA selected to bind a target. It binds without catalysing.

**TNA.** Threose nucleic acid, with threose in place of ribose. It pairs with RNA, and since 2021 a few catalysts made of it are known, which cut or join chains of RNA.

**PNA.** Peptide nucleic acid, with an uncharged peptide backbone. Stable and able to pair with RNA, without catalytic activity.

## Processes {#processi}

**Copying on a template.** Formation of a complementary strand guided by the pairing of the bases.

**Replication.** Two successive copyings, which lead back to the starting sequence.

**Self-replication.** Replication catalysed by the very molecule that is replicated. No RNA system achieves it.

**Exponential growth.** Increase proportional to the quantity present, with a constant doubling time.

**Parabolic growth.** Increase proportional to the square root of the quantity, typical of replicators whose products stay paired. It does not allow selection.

**Product inhibition.** Slowing down due to the fact that the product stays bound to the template.

**In vitro selection.** Procedure that isolates from a random library the molecules with a given function, and amplifies them.

## Quantities {#grandezze}

| Term | Definition | Typical value |
|---|---|---|
| accuracy per nucleotide | probability of inserting the correct nucleotide | 0.95-0.99 |
| fraction of exact copies | accuracy raised to the length | variable |
| error threshold | maximum length that can be conserved | logarithm of the advantage divided by the error rate |
| processivity | nucleotides added before detachment | 10-200 |
| space of sequences | set of the possible sequences | 4 raised to the length |
| frequency of the functional ones | fraction of sequences with the function | about 10⁻¹³ |
| selective advantage | ratio between the multiplication rates | 2-100 |

The third row deserves attention because the threshold is expressed in nucleotides, so comparing it with a length is immediate.

## Distinctions that cause confusion {#distinzioni}

| Pair | Difference |
|---|---|
| ribozyme and aptamer | the first catalyses, the second only binds |
| replication and copying | the first requires two copyings |
| accuracy and exact fraction | the first is per nucleotide, the second per molecule |
| parabolic and exponential | the first rules out selection |
| autocatalysis and self-replication | the first concerns a reaction, the second the whole molecule |
| error threshold and processivity | the first is a limit of information, the second a mechanical one |

The last row is the one that the register of the copies points out most often as a source of mistakes in the reports: a copying can stop long before the threshold for purely mechanical reasons, so the observed length is as a rule smaller than the one allowed.

## Terms used improperly {#impropri}

| Term | Incorrect use | Correct use |
|---|---|---|
| RNA world | the whole origin of life | the phase in which RNA was gene and enzyme |
| self-replicating | any system that multiplies | system that catalyses its own copying |
| test-tube evolution | any selection | repeated cycles of variation and selection |
| polymerase ribozyme | any ribozyme that lengthens chains | ribozyme that copies a template |

The first row is the most widespread mistake in popular writing, and the module on wrong ideas treats it at length.

## Questions {#esercizi}

::: esercizio Ribozyme and aptamer [base]
What is the difference between the two?
>>> soluzione
A ribozyme catalyses a reaction and is regenerated, an aptamer only binds a target without transforming it.
:::

::: esercizio Threshold and processivity [medio]
Why is the length copied as a rule smaller than the error threshold?
>>> soluzione
Because the threshold sets how much information can be conserved, while processivity sets how many nucleotides the copying adds before it stops. The mechanical limit comes into play first.
:::

::: esercizio Autocatalysis [medio]
Why can an autocatalytic system fail to be self-replicating?
>>> soluzione
Because autocatalysis requires only that the product speeds up its own formation, while self-replication requires the molecule to catalyse the copying of its own whole sequence.
:::
