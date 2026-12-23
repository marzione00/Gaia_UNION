---
id: m11
titolo: The mass spectrometer
sottotitolo: How the molecules of a sample are weighed
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: contamination of samples; amino acids in meteorites; deuterium-to-hydrogen ratio; carbonaceous chondrites
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7th edition, Cengage, 2018, chapters 11 and 20; D. P. Glavin et al., The Origin and Evolution of Organic Matter in Carbonaceous Chondrites, in Primitive Meteorites and Asteroids, Elsevier, 2018, chapter 3; S. Pizzarello, G. W. Cooper, G. J. Flynn, The Nature and Distribution of the Organic Material in Carbonaceous Chondrites, in Meteorites and the Early Solar System II, University of Arizona Press, 2006, 625-651; Book of the galaxy, chapter “Meteorites, comets and asteroid samples”, section “The Murchison meteorite”
---

## The principle {#principio}

A mass spectrometer ionises the molecules of a sample, accelerates them in an electric field and separates them according to their mass-to-charge ratio.

The simplest separator is a magnetic sector. An ion of mass $m$ and charge $q$, accelerated through a potential difference $V$, enters a perpendicular magnetic field $B$ and travels along a circle of radius

$$r = \frac{1}{B}\sqrt{\frac{2mV}{q}} .$$

By varying the field, ions of increasing mass are made to pass through a slit at a fixed radius, and the detector counts.

## The four parts {#parti}

Every spectrometer has four components, and their combination determines the performance.

**The ion source.** By electron impact, chemical ionisation, electrospray, or laser ablation. The choice determines which molecules can be analysed and how much they fragment.

**The analyser.** Magnetic sector, quadrupole, ion trap, time of flight, cyclotron resonance. The choice determines the resolution.

**The detector.** An electron multiplier or a Faraday cup.

**The inlet system.** Direct, or coupled to a chromatograph that separates the components before the measurement.

| Analyser | Resolution | Mass range | Speed |
|---|---|---|---|
| quadrupole | 10³ | 2-4,000 | high |
| time of flight | 10⁴ | unlimited | very high |
| magnetic sector | 10⁵ | 2-2,000 | low |
| cyclotron resonance | 10⁶ | 50-10,000 | low |

## Why resolution counts {#risoluzione}

Two molecules with the same nominal mass can have different exact masses, because the masses of the atoms are not whole numbers.

The classic case is carbon monoxide against molecular nitrogen, both with a nominal mass of 28.

| Species | Composition | Exact mass |
|---|---|---|
| molecular nitrogen | N₂ | 28.0061 |
| carbon monoxide | CO | 27.9949 |
| ethene | C₂H₄ | 28.0313 |

The difference between the first two is 0.0112 units, that is, four parts in ten thousand: a resolution of at least 2,500 is needed to separate them.

For large organic molecules coincidences are extremely frequent, and the resolution needed rises.

The instrument that identified fourteen thousand compositions in Murchison worked at a resolution above 400,000.

## The outpost’s instrument {#avamposto}

The outpost has a quadrupole instrument coupled to a gas chromatograph.

| Characteristic | Value |
|---|---|
| resolution | 1,400 |
| mass range | 2-650 |
| sensitivity | 50 pg per compound |
| time of an analysis | 45 minutes |
| chromatographic column | capillary, 30 m |

The modest resolution is compensated by the chromatographic separation: two compounds with the same mass leave the column at different times, so they do not interfere.

The combination of separation in time and separation in mass is what makes the instrument useful in spite of its limits.

## The isotopic measurement {#isotopica}

Measuring an isotopic ratio requires a different instrument, because precision is needed instead of resolution.

The isotope-ratio mass spectrometer measures two or three masses simultaneously with separate detectors, and compares the sample with a standard by alternating them several times.

The precision reached is 0.1 parts per thousand, that is, one part in ten thousand, obtained by alternating sample and standard and subtracting the drifts.

The outpost has one for carbon and nitrogen, and none for hydrogen, which requires a different configuration.

The measurements of the deuterium-to-hydrogen ratio quoted in the chapter were carried out with the instrument of the orbital station, on samples sent into orbit.

## What the instrument does not say {#tace}

Four limits, listed in the register of the falls.

**It does not distinguish isomers.** Two molecules with the same formula and a different structure have the same mass, and are separated only with chromatography.

**It does not see what is not ionised.** The ionisation efficiency varies by orders of magnitude between classes of compounds, so the intensity of a signal is not proportional to the concentration without calibration.

**It does not analyse solids directly.** The sample has to be extracted with solvents, and extraction is selective.

**It destroys the sample.** Every analysis uses up material.

The second limit is the one that requires most work: for every compound to be quantified a standard of known concentration is needed, and the outpost’s laboratory keeps forty-one of them.

## A complete analysis, step by step {#passo}

It is worth following an analysis of amino acids from beginning to end, because it shows how much work lies behind a number.

**First step: extraction.** One gram of powdered meteorite is heated in water at 100 degrees for 24 hours, in a sealed ampoule. The water extracts the free amino acids and those bound in hydrolysable forms.

**Second step: hydrolysis.** One part of the extract is treated with hydrochloric acid at 150 degrees for three hours, which frees the amino acids bound in peptides or in precursors.

The two parts give the free amino acids and the total ones, and the difference is informative.

**Third step: purification.** The extract passes through an ion-exchange resin that retains the amino acids and lets salts and other things through.

**Fourth step: derivatisation.** Amino acids are not volatile, so they do not pass through a gas chromatograph. They are made to react with a reagent that makes them volatile, by adding groups to the amino and carboxyl groups.

**Fifth step: separation and measurement.** The derivatised extract enters the gas chromatograph, the compounds come out separated in time, and the spectrometer identifies them.

**Sixth step: quantification.** The area of each peak is compared with that of an internal standard added in a known quantity at the beginning.

The total time, from the powder to the result, is five days.

## Where material is lost {#perdite}

Every step loses a fraction, and the overall recovery has to be measured.

| Step | Typical recovery |
|---|---|
| extraction | 85-95% |
| hydrolysis | 90% |
| purification | 70-85% |
| derivatisation | 60-90% |
| injection | 95% |
| overall recovery | 30-60% |

The variability of the recovery is the main reason for the internal standard: by adding at the beginning a known quantity of a similar compound absent from the sample, the losses are measured and corrected.

The internal standard must be an amino acid that does not appear in meteorites, and the laboratory uses a synthetic one with an unusual chain.

Without that correction, a recovery of thirty per cent instead of sixty would make one underestimate the concentrations by half.

## Questions {#esercizi}

::: esercizio The radius in the magnetic sector [avanzato]
Why do ions of different mass travel along different radii?
>>> soluzione
Because the radius is $r = \sqrt{2mV/q}/B$, so it grows with the square root of the mass at equal charge, potential and field.
:::

::: esercizio The resolution needed [avanzato]
What resolution is needed to separate molecular nitrogen and carbon monoxide?
>>> soluzione
The exact masses are 28.0061 and 27.9949, with a difference of 0.0112. The resolution required is $28.00/0.0112 = 2500$, so about 2,500.
:::

::: esercizio Two separations [medio]
Why is a quadrupole of modest resolution useful if coupled to a chromatograph?
>>> soluzione
Because the column separates the compounds in time, so two species with the same mass reach the spectrometer at different moments and do not interfere.
:::

::: esercizio The ionisation efficiency [medio]
Why is the intensity of a signal not proportional to the concentration?
>>> soluzione
Because the efficiency with which a molecule is ionised varies by orders of magnitude between classes of compounds. A standard of known concentration is needed for each compound to be quantified.
:::
