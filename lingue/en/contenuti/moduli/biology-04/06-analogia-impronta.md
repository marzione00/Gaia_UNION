---
id: m06
titolo: The spectrum as a fingerprint
sottotitolo: A useful analogy and the point where it lets us down
tipo: analogia
livello: base
minuti: 40
luogo: raro:barcane
concetti: spectral lines; rotational spectroscopy; molecular transitions; census of interstellar molecules
fonti: C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, chapters 1 and 4; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, chapters 4 and 10; B. A. McGuire, 2021 Census of Interstellar Molecules, Astrophysical Journal Supplement 259 (2022) 30; Book of the galaxy, chapter “Elements and molecules of life in space”, section “Recognising molecules from a distance”
---

## The image {#immagine}

Dag Sørensen introduces spectroscopy by saying that every molecule has a fingerprint, and the image works well up to a certain point.

**The similarity.** A fingerprint identifies a person because it is unique and because there is an archive to compare it with. A spectrum identifies a molecule in the same way.

**The archive.** For fingerprints there is a criminal records office; for molecules there are the spectroscopic catalogues, built by measuring the frequencies of every species in the laboratory.

**Partial evidence.** A fragment of a fingerprint can be enough if it contains enough characteristic points. One line alone is not enough, and three or four lines in the right positions are.

## Where the analogy is precise {#precisa}

The closest point concerns the logic of identification.

Nobody compares a fingerprint with all the existing ones: one looks for matches on a subset of features, and assesses the probability that a match is due to chance.

Spectroscopy does the same. One looks for the lines predicted for a species, counts those found, and calculates how probable it is that as many lines of another species fall by chance in the same positions.

The current criterion requires at least four lines coinciding within the measurement uncertainty, with relative intensities compatible with the temperature of the cloud.

The second condition is the one that often unmasks hasty identifications: the relative intensities are fixed by physics, so a coincidence of positions with the wrong intensities is evidence against.

## Where the analogy breaks {#rompe}

Three differences, and the third is the most important.

**There are far fewer molecules than people.** There are a few hundred identified species and a few thousand plausible candidates, against billions of people. The archive is therefore much smaller, and a chance coincidence is less probable.

**Spectra overlap.** Two fingerprints do not mix, while the spectrum of a cloud is the sum of all the species present. In rich regions the lines are so dense that they form a forest, and isolating one of them requires models.

**The spectrum depends on the conditions.** A fingerprint is the same at any temperature; a spectrum changes, because the relative intensities of the lines depend on temperature and on density.

The third difference is at once a problem and a resource: from the relative intensities one obtains the temperature and the density of the region observed, information that a fingerprint would never give.

## The barchans {#barcane}

Mira Kovač takes the classes to the field of crescent dunes for a second-level analogy.

A barchan has a recognisable shape, with its horns pointing downwind, and its geometry depends on the speed of the wind, on the quantity of sand and on the roughness of the ground.

Those who can read it obtain from the shape the conditions that produced it, as those who read a spectrum obtain temperature and density.

The difference is the response time. A dune takes years to reorganise itself, so it records an average; a spectrum responds in fractions of a second, so it records the present state.

Mira has the classes measure the angle between the horns and the width of the dune, and from the ratio they estimate the mean speed of the wind: $18 \pm 4$ metres per second, against the 16 that the probe measures as an annual average.

## An alternative analogy {#alternativa}

The notebook of lines proposes a second image, which Dag considers more honest.

A spectrum resembles a musical score more than a fingerprint.

The lines are notes at precise frequencies, their intensity is the volume, and their width tells of the movement, because the Doppler effect broadens the lines in proportion to the dispersion of velocities.

From a spectrum one therefore reads what is there, how much of it there is, how hot it is and how it moves, that is, four pieces of information instead of one.

A fingerprint identifies, and a score is performed.

## An identification exercise {#esercizio-id}

Dag Sørensen gives the classes an exercise that reproduces the real work.

Five observed lines are provided, with frequency, intensity and width, and three partial catalogues of candidate molecules.

| Line | Frequency (GHz) | Intensity (mK) | Width (kHz) |
|---|---|---|---|
| A | 96.741 | 142 | 310 |
| B | 145.103 | 198 | 308 |
| C | 193.454 | 171 | 315 |
| D | 241.791 | 96 | 312 |
| E | 150.498 | 240 | 90 |

The first step is to look at the widths: four lines have about 310 kilohertz, the fifth ninety.

Line E therefore has a different origin, and the module with the chronicle explains what to suspect.

The second step is to look at the frequencies of the four that remain: 96.741, 145.103, 193.454, 241.791.

The differences are 48.362, 48.351 and 48.337 gigahertz, that is, constant within 0.05 per cent.

We are therefore dealing with a rotational succession with $2cB = 48.35$ gigahertz, from which the moment of inertia is:

$$I = \frac{h}{4\pi^2 \times 48.35\times10^{9}} = 3.47\times10^{-46} \ \text{kg} \cdot \text{m}^2 .$$

The third step is to compare with the catalogues, and the four frequencies correspond to methanol, whose main transitions form an almost regular succession.

The fourth step is the check on the intensities: a rotational succession has its greatest intensity at the most populated level, and here the maximum falls on the second line, compatible with a temperature of about twenty kelvins.

## What the exercise teaches {#insegna-id}

Three things, which the notebook of lines lists.

**The widths are looked at first.** They separate signals of different origin before any other analysis.

**The differences count more than the positions.** A regular succession identifies the moment of inertia without any need for the catalogue, which then serves to assign the name.

**The intensities close the check.** Their distribution must be compatible with a single temperature, and the value obtained must be reasonable for the region.

Dag adds that an identification made in this order is hard to get wrong, and that almost all the historical errors arise from starting from the catalogue instead of from the data.

## Questions {#esercizi}

::: esercizio The criterion of the four lines [medio]
Why is more than one line needed to identify a molecule?
>>> soluzione
Because a single coincidence of frequency can be due to chance, given the number of candidate species. Four lines in the predicted positions, with compatible relative intensities, make a chance coincidence extremely improbable.
:::

::: esercizio The relative intensities [avanzato]
Why do the relative intensities unmask hasty identifications?
>>> soluzione
Because they are fixed by physics, that is, by the population of the levels at the temperature of the cloud. A coincidence of positions with incompatible intensities indicates that the lines belong to different species.
:::

::: esercizio The forest of lines [medio]
Why is the spectrum of a rich region difficult to interpret?
>>> soluzione
Because it is the sum of the spectra of all the species present, and in rich regions the lines are so dense that they overlap. Isolating the contribution of one species requires a model of the whole.
:::

::: esercizio Four pieces of information [base]
What does one read from a spectrum, apart from the identity of the molecules?
>>> soluzione
The quantity, from the absolute intensity; the temperature, from the relative intensities of the lines; the velocity and its dispersion, from the position and the width of the lines through the Doppler effect.
:::
