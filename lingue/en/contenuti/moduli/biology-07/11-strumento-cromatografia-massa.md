---
id: m11
titolo: The instrument that reopened the vials
sottotitolo: Liquid chromatography and mass spectrometry in prebiotic chemistry
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: Miller experiment; aminonitrile; aldehydes; hydrogen cyanide
fonti: J. L. Bada et al., Science 322, 404 (2008); D. C. Harris, Quantitative Chemical Analysis, 10th ed., chs. 22, 24; Book of the galaxy, chapter “Miller-Urey and prebiotic synthesis”, section “The re-examination of 2008”
c-gr: g/9.81
---

The analytical outpost of {{colonia}} houses the instrument that makes everything else possible: a liquid chromatography system coupled to a mass spectrometer, mounted in a room with filtered air and a pressure slightly higher than outside.

The module describes what it does and why its arrival changed the discipline.

## The comparison with paper chromatography {#confronto}

Miller worked with paper chromatography, a technique that separates the compounds by making them migrate in a solvent that rises up a sheet.

Identification is made by comparing the position of the spot with that of known samples, and quantification from the intensity of the colour after a colour reaction.

| Characteristic | Paper, 1953 | Liquid chromatography with mass, today |
|---|---|---|
| detection limit | micrograms | picograms |
| compounds separable in one run | 10-20 | hundreds |
| identification | by position | by mass and fragmentation |
| quantification | by intensity of the colour | by area of the peak |
| sample needed | millilitres | microlitres |

The factor of one million on the detection limit is the reason why the re-examination of Miller’s vials found twenty-two amino acids where he had seen five.

The register of the pools notes that Miller had worked correctly, and had seen everything that his instrument allowed him to see.

## How the separation works {#separazione}

The column contains silica particles coated with hydrocarbon chains, and the solvent that flows is a mixture of water and an organic solvent.

The compounds partition between the mobile phase and the coating of the particles, and the more hydrophilic ones come out first.

The pressure needed to push the solvent through particles of two micrometres reaches eight hundred bars, and this is the reason for the name high-performance chromatography.

| Quantity | Value in the colony’s instrument |
|---|---|
| length of the column | 15 cm |
| diameter of the particles | 1.7 µm |
| operating pressure | 620 bar |
| flow rate | 0.3 mL/min |
| duration of a run | 22 min |

The amino acids, very hydrophilic, would all come out together at the start, so they have to be derivatised with a reagent that adds a hydrophobic group.

## How the identification works {#identificazione}

At the outlet of the column the liquid enters an electrospray source, where a strong electric field produces charged droplets that evaporate, leaving ions in the gas phase.

The ions enter the analyser, which separates them by their ratio of mass to charge.

The identification uses two pieces of information.

**The mass of the whole ion**, which gives the formula if the resolution is sufficient.

**The pattern of fragmentation**, obtained by breaking the selected ion and measuring the pieces, which gives the structure.

| Compound | Mass of the derivatised ion | Diagnostic fragment |
|---|---|---|
| glycine | 246 | 171 |
| alanine | 260 | 171 |
| alpha-aminobutyric acid | 274 | 171 |
| serine | 276 | 171 |
| isovaline | 288 | 171 |

The right-hand column shows a useful feature: the fragment that comes from the derivatisation reagent is the same for all, so searching for it finds all the amino acids in one go, including those that nobody was looking for.

This mode is called a precursor scan. The re-examination of 2008 too owes to mass spectrometry the amino acids that nobody was looking for.

## The quantification {#quantificazione}

The area of the peak is proportional to the amount, with a constant that depends on the compound and on the matrix.

The calibration is made with standards of known concentration, and the correction of the losses with an isotopic internal standard, that is, the same compound with heavy carbon atoms.

| Quantification method | Typical uncertainty |
|---|---|
| area against external calibration | 20% |
| with a non-isotopic internal standard | 8% |
| with an isotopic internal standard | 3% |

The isotopic standard works better because it behaves exactly like the analyte in every step, and is distinguishable by its mass.

The cost is the reason why the colony uses it only for the key compounds, that is, glycine, alanine and adenine.

## The limit that remains {#limite}

The instrument measures small and soluble molecules, and everything else escapes it.

The insoluble material, which collects over ninety per cent of the transformed carbon, stays out of the column and is measured only by weight.

| Fraction of the sample | How it is measured | Information obtained |
|---|---|---|
| soluble, small molecules | chromatography with mass | identity and quantity |
| soluble, oligomers | size-exclusion chromatography | distribution of sizes |
| insoluble | weight, elemental analysis, spectroscopy | average composition |

The third row is a real gap: of the main product of every prebiotic synthesis the elemental composition is known, and almost nothing of the structure.

The laboratory has started a programme on that fraction with infrared spectroscopy, which supplies the functional groups present without identifying the molecules.

The first results indicate amino, carboxyl and carbonyl groups in comparable abundance, consistent with a disordered polymer of amino acids and aldehydes.

## The chain of sample preparation {#preparazione}

The instrument measures what reaches it, and what reaches it depends on five steps that the module lists because each introduces losses.

**First step: the sampling.** An aliquot of one or two millilitres, filtered at 0.2 micrometres to remove the particles.

**Second step: the removal of the salts.** The brines of the pools contain up to a hundred grams per litre of salts, which suppress the electrospray signal. An ion-exchange cartridge is used.

**Third step: the concentration.** Evaporation under vacuum at thirty degrees, to reduce the volume by ten or twenty times.

**Fourth step: the derivatisation.** Addition of the reagent that makes the amino acids retainable by the column.

**Fifth step: the injection.** Five microlitres, with a dead volume that has to be subtracted.

| Step | Typical recovery | Variability |
|---|---|---|
| sampling and filtration | 98% | low |
| removal of the salts | 72% | high, depends on the matrix |
| concentration | 91% | medium |
| derivatisation | 84% | medium |
| injection | 99% | low |
| overall | 53% | high |

The second row is the bottleneck, and its variability is the reason why the internal standard has to be added before that step instead of after it.

The overall recovery of fifty-three per cent means that almost half of the sample is lost along the chain, and that without correction all the concentrations would come out almost halved.

The laboratory verifies the recovery once a month with a synthetic sample of known composition, and over the four seasons the value has oscillated between forty-eight and sixty-one per cent.

The oscillation corresponds to the variability of the matrix: the samples from the end of the drying, which are saltier, give the lowest recoveries, and this is precisely the moment of the cycle that matters most.

## Questions {#esercizi}

::: esercizio The precursor scan [base]
Why does searching for a fragment common to all the derivatised amino acids make it possible to find unexpected ones as well?
>>> soluzione
Because the fragment comes from the derivatisation reagent instead of from the amino acid, so it appears in every derivatised compound, including those that were not on the list of the compounds sought.
:::

::: esercizio The isotopic standard [medio]
Why does an isotopic internal standard give a smaller uncertainty than a non-isotopic one?
>>> soluzione
Because it has the same chemical structure as the analyte, so it undergoes exactly the same losses in extraction, derivatisation and injection, and it remains distinguishable by its mass. A different standard behaves in a similar way, short of identical, and the difference enters the uncertainty.
:::

::: esercizio The invisible ninety per cent [avanzato]
Discuss which conclusions of prebiotic chemistry could change if the structure of the insoluble material could be characterised.
>>> soluzione
Three conclusions would be affected. The first concerns the yields: if the insoluble material contained amino acids bound in chains, part of what is today considered waste would in fact be a polymeric product, and the yields would have to be recalculated.
:::
