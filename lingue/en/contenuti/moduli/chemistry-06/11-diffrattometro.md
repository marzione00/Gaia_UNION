---
id: m11
titolo: The diffractometer
sottotitolo: How the instrument at the observatory on {{pianeta}} measures the distances between the planes of ions of a crystal with X-rays, and how in a few minutes it tells rock salt from sylvite
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: crystal lattice and unit cell; density from the unit cell; charge and radius of ions; orders of magnitude
fonti: W. H. Bragg, W. L. Bragg, The reflection of X-rays by crystals, Proceedings of the Royal Society A 88 (1913) 428-438; B. D. Cullity, S. R. Stock, Elements of X-Ray Diffraction, 3rd edition, Prentice Hall, 2001, chapters 3 and 9; International Centre for Diffraction Data, reference cards for sodium chloride and potassium chloride; Book of the galaxy, chapter “Ionic bonding and electrostatic interactions”, section “The ionic crystal”
---
## What it is for {#scopo}

In the laboratory of the observatory on {{pianeta}}, beside the instruments for the star, there is a shielded case as large as a wardrobe: the X-ray diffractometer. Ilinca Dobre uses it to recognise the minerals that arrive from the saltworks and the mine. A very finely ground sample is spread on a slide, the instrument works for some twenty minutes, and the result is a graph with a series of peaks: the fingerprint of the crystal. From the position of the peaks one obtains the distances between the planes of ions, and from these the unit cell; from the height, an estimate of the quantities.

## X-rays and crystals {#storia}

In 1912 Max von Laue and his collaborators showed that a crystal diffracts X-rays, because the distances between the atoms are of the same order as their wavelength, about a tenth of a nanometre. The following year William Henry Bragg and his son William Lawrence found a simple way of interpreting the phenomenon and used it to solve the first structures, beginning with rock salt. In 1915 father and son together received the Nobel Prize in Physics; William Lawrence was twenty-five, and is still today the youngest winner of a Nobel Prize in a scientific discipline.

## Bragg’s law {#bragg}

The Braggs’ idea is to treat the crystal as a stack of parallel planes of ions, each of which reflects a small part of the beam. Rays reflected by adjacent planes travel different paths: the one that goes deeper covers an extra stretch, equal to $2d\sin\theta$, where $d$ is the distance between the planes and $\theta$ the angle between the beam and the planes. The rays reinforce one another only if that stretch is a whole number of wavelengths:

$$n\lambda = 2d\sin\theta.$$

For every family of planes, then, there is a precise angle at which the crystal reflects X-rays strongly. By measuring that angle and knowing the wavelength one obtains the distance between the planes.

## How it is made {#struttura}

The observatory’s X-ray tube has a copper anode, bombarded by electrons accelerated to a few tens of thousands of volts. The copper emits its $\mathrm{K}\alpha$ line, with a wavelength of 154.06 picometres, the same line that Moseley’s law links to the atomic number of copper. A thin nickel filter absorbs almost all of the more energetic $\mathrm{K}\beta$ line, and lets the $\mathrm{K}\alpha$ through. The beam strikes the powdered sample, in which millions of tiny crystals are oriented in every direction: for each family of planes, some of them are always at the right angle. The detector rotates around the sample on a goniometer, and records the intensity of the scattered rays as a function of the angle $2\theta$ between the incident beam and the scattered one.

## Reading a diffraction pattern {#lettura}

For a cubic crystal of side $a$ the distances between the planes are given by

$$d = \frac{a}{\sqrt{h^2 + k^2 + l^2}},$$

where $h$, $k$ and $l$ are three integers, the Miller indices, which identify the family of planes. For rock salt, with $a = 564.0$ picometres, the planes parallel to the faces of the cube have indices $(200)$ and distance 282.0 picometres, which corresponds to a peak at $2\theta = 31.70$ degrees; the $(220)$ planes, with distance 199.4, give a peak at 45.45 degrees. For sylvite, with $a = 629.2$, the same planes fall at 28.35 and 40.52 degrees. In a diffraction pattern the two minerals can be told apart at a glance, even though to the eye they are identical.

The calculation can be done backwards. From the most intense peak of a sample from the plain, measured at 31.70 degrees, Bragg’s law gives a distance of 282.0 picometres, that is, the cell side of pure rock salt. A sample with a peak at 31.55 degrees would indicate a slightly larger cell, a sign that some potassium has replaced sodium in the lattice.

## A sample from the mine {#miniera}

The observatory notebook gives the analysis of a sample of sylvinite from the old mine. The diffraction pattern shows two series of peaks: that of rock salt, with the main peak at 31.7 degrees, and that of sylvite, with the main peak at 28.35. The ratio between the areas of the main peaks, corrected with factors obtained from mixtures of known composition, indicates about twenty-six per cent potassium chloride. A third group of weak peaks, at 11.6 and 20.7 degrees, belongs to gypsum, present in small quantity. In twenty minutes, without dissolving anything, Ilinca has answered the question that the case of separating sylvite puts to the saltworks.

## What is really measured {#precisione}

The diffractometer measures angles, and the angles translate into distances with surprising precision. An error of a hundredth of a degree on a peak at thirty degrees corresponds to less than a tenth of a picometre on the distance between the planes, that is, to a few parts in ten thousand. To reach this precision Ilinca mixes with the sample a small quantity of powdered silicon, whose cell side is known to many figures: the peaks of silicon serve as an internal ruler and correct the errors in the position of the sample and of the instrument. With this precaution the cell side of the rock salt of the plain comes out as 564.02 picometres, with an uncertainty of five hundredths: the same value that the report on the Avogadro constant uses to count the formula units in a mole.

## Cautions {#cautele}

The instrument has some limits. It sees only crystalline substances: a glass, a gel or an amorphous salt give at most a broad hump. Rock salt crystals, which cleave into little cubes, tend to lie on the slide with a flat face down, and artificially strengthen the peak of the planes parallel to the faces: this is preferred orientation, which is reduced by grinding for a long time and preparing the sample with care. Finally, X-rays are an ionising radiation, and the shielded case, with its interlocked doors that switch off the tube when they are opened, protects those who work in the laboratory.

## Questions {#esercizi}

::: esercizio The sylvite peak [base]
Calculate with Bragg’s law, for $n = 1$, the distance between the planes that produces the sylvite peak at 28.35 degrees in $2\theta$, with copper radiation at 154.06 picometres.
>>> soluzione
$\theta = 14.175$ degrees, $\sin\theta \approx 0.2449$; $d = 154.06/(2 \times 0.2449) \approx 314.6$ picometres, half the cell side of sylvite.
:::

::: esercizio An unknown salt [medio]
A cubic salt with the rock salt structure gives the $(200)$ peak at 33.5 degrees in $2\theta$. Calculate the side of the cell and propose a compatible salt among sodium chloride, potassium fluoride and sodium bromide, with sides 564, 535 and 597 picometres.
>>> soluzione
$d = 154.06/(2\sin 16.75°) \approx 267.3$ picometres, hence $a \approx 535$ picometres: potassium fluoride.
:::
