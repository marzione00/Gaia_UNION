---
id: m07
titolo: The amino acid that came from the glove
sottotitolo: Contamination, checks and an invalidated experiment
tipo: errore
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: Miller experiment; Strecker synthesis; hydrogen cyanide; aldehydes
fonti: J. L. Bada et al., Science 322, 404 (2008); D. P. Glavin et al., Meteoritics and Planetary Science 41, 889 (2006); Book of the galaxy, chapter “Miller-Urey and prebiotic synthesis”, section “The 1953 experiment”
c-gr: g/9.81
---

The abandoned outpost twelve kilometres from {{colonia}} housed the colony’s first prebiotic chemistry laboratory, and its data have been withdrawn in full.

The register of the pools keeps the story as a reminder, and this module reconstructs it.

## The result that looked good {#sembrava}

The first campaign had measured, in an apparatus fed with the local atmosphere and without buffer, surprisingly high concentrations of amino acids.

| Product | Measurement of the first campaign (µmol/L) | Value expected from the literature |
|---|---|---|
| glycine | 94 | a few µmol/L |
| alanine | 41 | under 1 µmol/L |
| serine | 28 | absent in the experiments |
| glutamic acid | 19 | absent in the experiments |
| leucine | 12 | absent in the experiments |

The last three rows were the problem. Serine, glutamic acid and leucine do not form in Miller-type syntheses with neutral atmospheres, and their presence would have required a new chemistry.

The group of the time interpreted the result as a discovery.

## The check that was missing {#mancava}

The flaw was the absence of a procedural blank, that is, of an identical apparatus run without energy.

When the blank was finally carried out, it gave almost the same values.

| Product | Experiment (µmol/L) | Blank (µmol/L) | Difference |
|---|---|---|---|
| glycine | 94 | 86 | 8 |
| alanine | 41 | 39 | 2 |
| serine | 28 | 29 | −1 |
| glutamic acid | 19 | 18 | 1 |
| leucine | 12 | 13 | −1 |

All the differences are within the uncertainty, so the whole signal came from the contamination.

## Where it came from {#dove}

The investigation lasted seven weeks and identified three sources.

**First source: the gloves.** The latex gloves used at the time release amino acids in hot water, because natural latex contains proteins. The contribution measured, on a glove immersed for an hour in water at ninety degrees, is about one hundred and thirty micromoles per litre of total amino acids.

**Second source: the dust.** The air of the colony contains organic particles from the greenhouses, and an apparatus open for assembly collects some.

**Third source: the water.** The feed water was distilled only once, and contained residual amino acids.

| Source | Estimated contribution (µmol/L) | Signature |
|---|---|---|
| latex gloves | 130 | profile of plant proteins |
| dust in the air | 32 | variable, with sugars |
| feed water | 23 | glycine prevailing |

The column of the signatures is what made it possible to assign the shares: the profile of plant proteins, with abundant serine, glutamic acid and leucine, corresponds exactly to the three anomalous rows of the first table.

## Why the profile gives it away {#profilo}

Biological contamination has a recognisable profile, and comparing it with that of abiotic syntheses is the quickest check.

| Characteristic | Abiotic synthesis | Biological contamination |
|---|---|---|
| amino acids present | many, including non-protein ones | the twenty of proteins |
| relative abundance | decreases with the number of carbon atoms | no regularity |
| structural isomers | all the possible ones | only the alpha ones |
| chirality | racemate | L form |
| amino acids with sulfur | rare, present with sulfide | cysteine and methionine always |

The row on chirality is the definitive check, and the first campaign had not carried it out.

The reanalysis of the preserved samples showed excesses of the L form between seventy and ninety-five per cent on all the amino acids measured, that is, a purely biological profile.

## The protocol that came out of it {#protocollo}

The colony has adopted eight rules, which the register lists in order of importance.

1. A procedural blank, without energy, in every series.
2. Glassware baked at five hundred degrees before every use.
3. Nitrile gloves instead of latex.
4. Water distilled twice and checked.
5. Assembly of the apparatus under a laminar flow hood.
6. Measurement of the chirality on every series.
7. Search for at least one non-protein amino acid as an indicator of true synthesis.
8. Preservation of a third of every sample, never analysed.

The seventh rule is the one that the laboratory considers most useful: the presence of alpha-aminobutyric acid, which terrestrial life does not use in proteins, is the positive proof that the synthesis is taking place.

| Series | Alpha-aminobutyric acid (µmol/L) | Average L excess |
|---|---|---|
| first campaign | below detectability | 70-95% |
| later campaigns | 3-18 | 0-4% |

The two rows are the difference between an experiment that measures itself and one that measures the laboratory.

## Questions {#esercizi}

::: esercizio The blank [base]
What is a procedural blank in a Miller-type experiment, and what does it measure?
>>> soluzione
It is an identical apparatus run without the energy source, with the same gases, the same glassware and the same water. It measures everything that appears without the synthesis taking place, that is, the contamination introduced by the procedure.
:::

::: esercizio The signature of contamination [medio]
Why did the presence of serine and leucine in amounts comparable with glycine indicate a contamination?
>>> soluzione
Because abiotic syntheses produce abundances that decrease with the number of carbon atoms, so glycine should dominate by far, and because serine and leucine require aldehydes that are extremely rare in a neutral atmosphere. A flat profile among molecules of different sizes corresponds instead to the composition of proteins.
:::

::: esercizio The positive check [avanzato]
The seventh rule requires looking for a non-protein amino acid. Explain why this is a stronger check than the blanks, and what limits it has.
>>> soluzione
It is stronger because it supplies a positive proof instead of an exclusion: a clean blank says that the contamination is small in that series, while the presence of an amino acid that no organism puts into proteins demonstrates that the abiotic synthesis is producing something.
:::
