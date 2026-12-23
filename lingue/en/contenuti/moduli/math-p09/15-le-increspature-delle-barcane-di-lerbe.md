---
id: m15
titolo: The ripples of the Lerbe barchans
sottotitolo: A bridge between the frequencies of signals and those of images, starting from the ripples that the wind draws on the back of the dunes; the discrete transform in two dimensions, the peaks that show the spacing and the direction of the crests, the harmonics of an asymmetrical profile, the resemblance to the reciprocal lattice of crystals and the compression of photographs
tipo: ponte
livello: applica
minuti: 40
luogo: raro:barcane
concetti: discrete Fourier transform; reciprocal lattice and geometric sums; reconstruction and Parseval's identity; roots of unity and orthogonality; translations, phases and filters
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “Quattro campioni, quattro frequenze”, “La stessa energia in coordinate diverse” and “Il reticolo reciproco e la somma geometrica”; G. K. Wallace, “The JPEG still picture compression standard”, IEEE Transactions on Consumer Electronics 38 (1992); the photographs and the measurements are invented
---
## Dunes that walk {#barcane}

The Lerbe barchans are five crescent-shaped dunes, from 3.0 to 7.7 metres high, with their horns pointing east: the prevailing wind blows from the west. The side exposed to the wind is gentle, the opposite one steep. The small dunes advance more quickly, because the flow of sand over the crest is similar for all of them and a tall dune has to move more sand to advance by one metre: the lowest runs about 2.6 times as fast as the highest. Ernestina Malvezzi, a researcher at the outpost, studies the surface of the dunes, covered with ripples as regular as the waves of a sea in miniature, and takes Gelsomina Rapisarda’s class, which has set out from the colony {{colonia}}, to photograph them.

Gelsomina wants to build a bridge. The frequencies of the path have been useful for signals that change in time; the same ideas hold for images that change in space, and link the ripples of the sand to the gypsum crystals and to the compressed photographs of computers.

## Frequencies in space {#spazio}

A digital photograph is a table of numbers, the brightness of every point. Gelsomina considers a square image of $N\times N$ points, with brightness $x_{m,n}$, and defines the discrete transform in two dimensions,
$$X_{k,\ell}=\sum_{m=0}^{N-1}\sum_{n=0}^{N-1}x_{m,n}\,e^{-2\pi i(km+\ell n)/N}.$$
Every coefficient compares the image with a plane wave, in stripes, which completes $k$ oscillations along one side and $\ell$ along the other. The stripes are perpendicular to the direction $(k,\ell)$, and their distance is $N/\sqrt{k^2+\ell^2}$ points. The orthogonality of the roots of unity holds in each of the two directions, so the transform is inverted exactly and conserves energy, as in one dimension.

## The spacing and the direction of the crests {#creste}

Ernestina photographs from above a stretch of dune with a side of 1.28 metres, with an image of 256 by 256 points, five millimetres per point. Arduino Tamburrini calculates the transform with the fast algorithm, applying it first to the rows and then to the columns. In the image of the moduli of the coefficients there appear, besides the central point that represents the mean brightness, two bright spots symmetrical about the centre, at a distance of about 10.7 units of frequency from the centre, along an almost horizontal direction.

Olindo Ceccarelli translates the spots into measurements. The distance from the centre says how many crests fit into one side of the image: about 10.7 crests in 1.28 metres, that is a spacing of about 12 centimetres. The direction of the spots is perpendicular to the crests, so it shows the direction of the wind that formed them: here from west to east, like the horns of the barchans. The two symmetrical spots are the two opposite frequencies of a real image, which always come in conjugate pairs.

Ernestina compares the results with the measurements by hand, made with a rule along the back of the dune, and finds a spacing of 12 centimetres. The method of frequencies has an advantage, however: it uses all the crests of the image together, instead of a few measured by hand, and gives the direction precisely too. By photographing the same zone every hour, Ernestina can follow the movement of the crests through the change in the phases of the coefficients, which for a translation change without any change in the moduli.

## An asymmetrical profile {#armoniche}

In the image of the frequencies weaker spots also appear, at twice and three times the distance from the centre along the same direction. Gelsomina explains that the profile of the ripples is asymmetrical, like that of the dunes: gentle on the windward side and steep on the other. A periodic curve that is not a sinusoid contains, besides the fundamental frequency, its harmonics, whole multiples of the fundamental. The ratio between the heights of the harmonics and of the fundamental measures how far the profile departs from a sinusoid.

## The same pattern as crystals {#cristalli}

Olindo notes that the spots of the image recall the diffraction directions of the gypsum crystals. Gelsomina confirms that the link is close. The diffractometer measures, for a crystal, the moduli of the spatial frequency components of the density of the electrons, and the reflections fall on the points of the reciprocal lattice. The ripples of the sand are a lattice in a single direction, with a spacing of 12 centimetres instead of a few tenths of a nanometre, and the spots of the transform fall on the multiples of the reciprocal vector, of modulus $2\pi/(12\text{ cm})$. The rule of scales is the same too: a shorter real spacing produces spots further from the centre.

A field of ripples that cross in two directions, as happens where the wind changes, would give spots arranged on a grid, like the spots of a two-dimensional crystal. And as for crystals, the moduli of the coefficients alone lose the phases: the image of the moduli gives the spacing and the direction of the crests, but is silent about where a particular crest is.

## Compressing photographs {#compressione}

Ernestina takes hundreds of photographs a day, and the outpost’s radio link is slow. Arduino explains that the photographs are compressed with a method of the same family as the transform. The JPEG format, adopted as an international standard in the early 1990s, divides the image into blocks of 8 by 8 points, calculates for every block a cosine transform, a real variant of the discrete transform, and keeps precisely the coefficients of the low frequencies, roughly approximating or discarding those of the high frequencies, to which the eye is less sensitive.

Parseval’s identity measures the error of the compression: the energy of the error is proportional to the sum of the squares of the discarded coefficients. For the images of the ripples, with few dominant frequencies, compression is very effective. Gelsomina adds a warning that the path has already met: near sharp outlines, such as the edge of a stone on the sand, the discarded coefficients produce small halos, the two-dimensional version of the Gibbs phenomenon.

## What remains {#bilancio}

The discrete transform in two dimensions reads an image as a sum of plane waves. The spacing and the direction of the ripples appear as spots in the plane of the frequencies, the harmonics say how asymmetrical the profile is, the phases follow the movements. The same calculation describes the reflections of a crystal and allows photographs to be compressed, because in all these cases a few frequencies contain almost all the information.

## Check questions {#controllo}

::: esercizio The spacing from a spot [base]
In an image with a side of 2 metres, the main spot is 25 units of frequency from the centre. What is the spacing of the crests?
>>> soluzione
25 crests in 2 metres: a spacing of 8 centimetres.
:::

::: esercizio The distance of the stripes [base]
In an image of 256 by 256 points, what distance between the stripes, in points, corresponds to the coefficient of indices $(k,\ell)=(3,4)$?
>>> soluzione
$256/\sqrt{3^2+4^2}=256/5\approx51$ points.
:::

::: esercizio A movement of the crests [medio]
In one hour the angle of the main coefficient, with 10.7 crests per side in an image of 1.28 metres, changes by a quarter of a turn. How far have the crests moved?
>>> soluzione
A quarter of a turn of phase corresponds to a quarter of the spacing, that is about 3 centimetres, in the direction perpendicular to the crests.
:::
