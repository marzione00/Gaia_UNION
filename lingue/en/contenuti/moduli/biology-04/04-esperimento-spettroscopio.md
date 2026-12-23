---
id: m04
titolo: A spectroscope made with a disc
sottotitolo: Building a grating and measuring lines
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: spectral lines; rotational spectroscopy; molecular transitions
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7th edition, Cengage, 2018, chapters 16 and 19; C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, chapters 1 and 4; Book of the galaxy, chapter “Elements and molecules of life in space”, section “An experiment: a spectroscope with a CD”
---

## The principle {#principio}

An optical disc has tracks cut at a regular distance, and works as a diffraction grating.

The light that strikes it is reflected in different directions according to the wavelength, following the grating relation

$$d\sin\theta = m\lambda ,$$

with $d$ the spacing of the tracks, $\theta$ the diffraction angle, $m$ the order and $\lambda$ the wavelength.

For an audio disc the spacing is 1.6 micrometres, for a video disc 0.74.

## The material {#materiale}

An optical disc, a cardboard box, a sheet of black paper, a razor blade or two metal strips to form a narrow slit, adhesive tape, a printed protractor.

As sources: the sodium lamp of the greenhouses, a hydrogen discharge tube from the station, a filament lamp, and the light of the star through a neutral filter.

## The construction {#costruzione}

**First step.** Make a slit of half a millimetre in the box, formed by two parallel strips, on one face.

**Second step.** Fix the disc on the bottom of the box, perpendicular to the ray that comes in through the slit, because the grating relation in the form written above holds for light arriving at right angles.

**Third step.** Make an observation hole beside the slit, with the protractor glued around it so as to read the angle.

**Fourth step.** Line the inside with black paper, to eliminate reflections.

## The measurements {#misure}

The class measures the angles of the lines of three sources.

| Source | Line | Angle measured | λ calculated (nm) | λ from tables (nm) |
|---|---|---|---|---|
| sodium | yellow | 21.5° | 586 | 589.0 and 589.6 |
| hydrogen | red | 24.2° | 656 | 656.3 |
| hydrogen | blue-green | 17.6° | 484 | 486.1 |
| hydrogen | violet | 15.7° | 433 | 434.0 |
| filament | continuous | from 13° to 27° | 360-730 | continuous spectrum |

The wavelength is obtained from $\lambda = d\sin\theta$ at first order, with $d = 1.6$ micrometres.

The difference from the tabulated values stays within 0.6 per cent, which for a cardboard instrument is a remarkable result.

The sodium doublet, two lines separated by 0.6 nanometres, remains unresolved: the resolution of the instrument, limited by the width of the slit and by the number of tracks lit, is about 2 nanometres.

## What the experiment shows {#mostra}

Three conclusions.

The first is that every element emits lines at wavelengths of its own, and the hydrogen lines form a regular succession, which reflects the structure of the atom.

The second is that a hot, dense source, like the filament, emits a continuous spectrum, while a rarefied gas emits lines. The difference depends on the interactions between the atoms, which in a solid broaden the levels until they merge.

The third concerns the resolution. Separating two neighbouring lines requires more tracks lit, according to the relation $R = \lambda/\Delta\lambda = mN$, with $N$ the number of tracks. To resolve the sodium doublet at first order one needs a thousand tracks, that is, 1.6 millimetres of disc lit.

## The link with the clouds {#nubi}

The instrument works in the visible, and the principle is the same as that of radio telescopes.

The difference lies in the wavelengths. The rotational lines of molecules fall in the millimetres, that is, at wavelengths thousands of times greater, so antennas are needed instead of gratings.

The similarity lies in the reasoning. One measures a position in frequency, compares it with a catalogue of values measured in the laboratory, and identifies the species.

The catalogue is the essential part, and the module on the data describes how it is built.

## A check that the classes forget {#controllo}

Dag Sørensen has every measurement repeated with the video disc, which has a spacing of 0.74 micrometres instead of 1.6.

The angles change enormously, because $\sin\theta = \lambda/d$, and the wavelengths calculated stay the same.

The invariance is the check that counts: a result that depends on the instrument is an artefact, and one that stays the same when the instrument changes is a property of the source.

The rule holds for the whole of astronomy, where nobody can touch the object measured.

## The second part: the spectrum of the star {#stella}

The class points the instrument at the star, through a neutral filter that reduces the intensity a thousand times.

The star of {{pianeta}} is a red dwarf with an effective temperature of {{teff|0}} kelvins, so its spectrum peaks in the near infrared and the visible part is faint and red.

| Observation | Result |
|---|---|
| continuum | present, with a maximum towards the red |
| broad absorption lines | numerous, between 600 and 700 nm |
| hydrogen line at 656 nm | very weak |
| dark bands at regular steps | present between 670 and 710 nm |

The bands at regular steps are the feature that distinguishes red dwarfs: they are due to titanium oxide, a molecule that exists only in stellar atmospheres that are cold enough.

Their presence is the criterion for classifying stars of type M, and their number and intensity measure the temperature.

Dag Sørensen points out that the classes observe, with a cardboard instrument, the same criterion that astronomers use to classify stars.

## Why the hydrogen line is weak {#debole}

The question the classes always ask concerns hydrogen: the star is seventy per cent hydrogen, and its line is barely visible.

The answer concerns excitation. The line at 656 nanometres arises from a transition that starts from the second level of the atom, and that level is populated only at high temperatures.

The fraction of hydrogen atoms in the second level, at {{teff|0}} kelvins, is

$$\frac{N_2}{N_1} = 4\,e^{-10.2/(8.617\times10^{-5} \times {{teff|0}})} = 4\,e^{-36.9} = 3.8\times10^{-16} ,$$

so almost no atom is in the right state to absorb.

In a hot star, at 10,000 kelvins, the same fraction is $2.9\times10^{-5}$, that is, eleven orders of magnitude more, and the hydrogen line dominates the spectrum.

The intensity of a line, therefore, measures how many atoms are in the starting state instead of how many atoms there are, and this is an error of reading that the module on the limits takes up again.

## Questions {#esercizi}

::: esercizio The grating relation [base]
Calculate the wavelength of a line diffracted at 24.2° at first order by a grating with a spacing of 1.6 μm.
>>> soluzione
$\lambda = d\sin\theta = 1.6\times10^{-6} \times \sin 24.2° = 1.6\times10^{-6} \times 0.410 = 6.56\times10^{-7}$ metres, that is, 656 nanometres.
:::

::: esercizio Lines or continuum [medio]
Why does a filament give a continuous spectrum and a rarefied gas give lines?
>>> soluzione
Because in a solid the atoms interact strongly and the energy levels broaden until they overlap, giving a continuum. In a rarefied gas the atoms are isolated and the levels stay sharp.
:::

::: esercizio The resolution [avanzato]
How many tracks are needed to resolve the sodium doublet, separated by 0.6 nm at 589 nm, at first order?
>>> soluzione
$R = \lambda/\Delta\lambda = 589/0.6 = 982$, and since $R = mN$ with $m=1$, about a thousand tracks lit are needed, that is, 1.6 millimetres of disc.
:::

::: esercizio The check on the instrument [medio]
Why repeat the measurements with a disc of a different spacing?
>>> soluzione
Because the angles change while the wavelengths calculated stay the same. A result that depended on the instrument would be an artefact; the invariance proves that one is measuring a property of the source.
:::
