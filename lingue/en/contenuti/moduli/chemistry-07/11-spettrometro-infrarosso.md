---
id: m11
titolo: The infrared spectrometer
sottotitolo: How the instrument at the observatory of {{pianeta}} recognises the bonds of a molecule from their vibrations, and how it keeps watch over the ageing of the plastic panels of the domes
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: Morse function and molecular vibration; multiple bonds and bond order; polar covalent bond and dipole moment; orders of magnitude
fonti: P. R. Griffiths, J. A. de Haseth, Fourier Transform Infrared Spectrometry, 2nd edition, Wiley, 2007, chapters 1 and 2; R. M. Silverstein, F. X. Webster, D. J. Kiemle, Spectrometric Identification of Organic Compounds, 7th edition, Wiley, 2005, chapter 2; J. V. Gulmine et al., Degradation profile of polyethylene after artificial accelerated weathering, Polymer Degradation and Stability 79 (2003) 385-397; Book of the galaxy, chapter “Covalent bonding and bond energy”, box “The Morse function”
---
## What it is for {#scopo}

At the observatory of {{pianeta}}, beside the instruments for the star, Kaisa Lindholm uses every day a Fourier transform infrared spectrometer, an instrument as large as a suitcase. She uses it to recognise the substances that arrive from the colony: an unknown residue found in a filter, a solvent whose label has been lost, a fragment of a dome panel. In a few seconds the instrument records which frequencies of infrared light the sample absorbs, and those frequencies say which bonds the molecule contains.

## Why bonds absorb the infrared {#principio}

Near the bottom of its energy well a bond behaves like a spring joining two masses. Its vibration frequency depends on the stiffness of the spring, that is, on the force constant $k$, and on the reduced mass $m_r$ of the two atoms:

$$\tilde\nu = \frac{1}{2\pi c}\sqrt{\frac{k}{m_r}}.$$

The vibrations of bonds fall in the infrared, between a few hundred and a few thousand wavenumbers. A vibration absorbs light only if, as it vibrates, the dipole moment of the molecule changes: polar bonds, such as those between carbon and oxygen or between oxygen and hydrogen, absorb intensely, while the bond of nitrogen or that of chlorine, between two identical atoms, remain invisible.

The formula explains the positions of the main bands. A bond between carbon and hydrogen, with a constant of about 500 newtons per metre and a small reduced mass, vibrates at around 3000 per centimetre; the same bond with deuterium, which is heavier, at around 2200. A double bond between carbon and oxygen, with a constant of about 1200, vibrates at around 1720; the corresponding single bond, which is weaker, at around 1100. Triple bonds between carbon and nitrogen fall around 2250.

## The bands to recognise {#bande}

| Bond | Wavenumber (cm⁻¹) | Appearance of the band |
|---|---|---|
| O–H | 3200-3600 | broad and intense |
| N–H | 3300-3500 | medium, sometimes double |
| C–H | 2850-3000 | intense, narrow |
| C≡N | 2210-2260 | medium, narrow |
| C=O | 1650-1750 | very intense |
| C=C | 1620-1680 | weak to medium |
| C–O | 1000-1300 | intense |

Below 1500 per centimetre complex molecules show a crowded set of bands due to vibrations that involve many atoms together: it is the fingerprint region, different for every molecule, which is compared with libraries of spectra.

## How it is made {#struttura}

The source is a small rod of silicon carbide heated to over a thousand degrees, which emits a broad infrared spectrum. The light passes through a Michelson interferometer: a semi-reflecting mirror divides it into two beams, one of which travels a path of variable length thanks to a moving mirror, and then the two beams recombine. The detector records the intensity as a function of the position of the mirror, a signal called an interferogram. A mathematical calculation, the Fourier transform, translates it into the spectrum, that is, into the intensity as a function of wavenumber. The advantage over older instruments, which separated the frequencies with a prism or a grating and measured them one at a time, is that all the frequencies are measured together, in one second.

The sample is rested on a small diamond crystal. The light enters the crystal and is reflected on its inner surface, penetrating into the sample for a few micrometres. The method, called attenuated total reflectance, makes it possible to analyse liquids, powders and solid fragments without any preparation.

## The panels of the domes {#pannelli}

The most frequent use of the instrument, at the observatory, is checking the transparent plastic panels of the greenhouses and corridors. Every month Kaisa takes a fragment from a sample panel exposed to the light of the star. The spectrum of a new polymer shows the bands of the bonds between carbon and hydrogen and almost nothing around 1715. As the months pass, and above all after flares, a band grows right there: it is the sign that carbonyl groups are forming, double bonds between carbon and oxygen born from the reaction of the polymer with oxygen, set off by ultraviolet light. The ratio between the area of the carbonyl band and that of a reference band of the polymer, called the carbonyl index, measures how much the material has aged. When it passes a set threshold, the panel has to be replaced before it becomes brittle.

## A spectrum as an account of the bonds {#contabilita}

Kaisa also uses the spectrometer for a check that links the instrument to the chemistry of the oxygen plant. The plant’s diary records the purity of the water condensed from the ilmenite furnace, which must be free of organic compounds before entering the electrolysis cell. A drop of water on the diamond crystal gives a spectrum dominated by the very broad band of the bonds between oxygen and hydrogen, around 3400, and by a bending band at about 1640. Any contamination with pump oils would appear as a group of narrow bands around 2900, where pure water is almost transparent. The spectrum, in other words, is an inventory of the types of bond present in the sample: every band counts one family of bonds, and its intensity indicates, with a calibration, their quantity.

## Cautions {#cautele}

The spectrum also records what lies between the source and the detector. In the domes the air contains water vapour and some carbon dioxide, which add crowded lines around 3700 and 1600 per centimetre and a band at 2350. To remove them one first records the background spectrum, without a sample, and subtracts it. The diamond crystal must be carefully cleaned between one measurement and the next, because a trace of the previous sample would appear in the following spectrum. Finally, the instrument recognises groups of atoms with certainty, and only sometimes the whole molecule; to identify an unknown substance it is best to compare the spectrum with a library and, if necessary, complete the analysis with other techniques.

## Questions {#esercizi}

::: esercizio An unknown band [base]
The spectrum of an unlabelled solvent shows a very intense band at 1715 per centimetre, bands at 2950 and no broad band above 3200. Which bonds does the molecule contain, and which are missing?
>>> soluzione
It contains a double bond between carbon and oxygen and bonds between carbon and hydrogen; the O–H and N–H groups are missing. It could be a ketone, such as acetone.
:::

::: esercizio The reduced mass [medio]
Use the formula in the module to estimate the vibration wavenumber of the bond between oxygen and hydrogen, with a force constant of about 770 newtons per metre.
>>> soluzione
The reduced mass is $16 \times 1/17 \approx 0.941$ atomic mass units, that is, $1.56\cdot10^{-27}$ kilograms; $\tilde\nu = \sqrt{770/1.56\cdot10^{-27}}/(2\pi \times 3\cdot10^{10}) \approx 3730$ per centimetre.
:::
