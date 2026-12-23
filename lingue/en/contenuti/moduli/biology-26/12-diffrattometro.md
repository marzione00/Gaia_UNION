---
id: m12
titolo: The diffractometer that recognised the clays
sottotitolo: Biography of an instrument, from the crystals of von Laue to the laboratory of Curiosity and to the wreck near the colony
tipo: strumento
livello: base
minuti: 30
luogo: sito:relitto
concetti: clays, sulfates and carbonates; sedimentary rocks and water minerals; liquid water and habitability
fonti: W. Friedrich, P. Knipping, M. Laue, Interferenz-Erscheinungen bei Röntgenstrahlen, Sitzungsberichte der Bayerischen Akademie der Wissenschaften (1912) 303-322; W. L. Bragg, The diffraction of short electromagnetic waves by a crystal, Proceedings of the Cambridge Philosophical Society 17 (1913) 43-57; D. L. Bish et al., X-ray diffraction results from Mars Science Laboratory: mineralogy of Rocknest at Gale crater, Science 341 (2013) 1238932; D. T. Vaniman et al., Mineralogy of a mudstone at Yellowknife Bay, Gale crater, Mars, Science 343 (2014) 1243480
c-lam: 1.790
c-d1: 10
c-t1: 2*asin(lam/(2*d1))*180/3.14159265
c-d2: 3.34
c-t2: 2*asin(lam/(2*d2))*180/3.14159265
c-d3: 7.56
c-t3: 2*asin(lam/(2*d3))*180/3.14159265
---
## An instrument in the wreck {#relitto}

In the wreck of a lander crashed a few kilometres from {{colonia}}, the team of recovery found intact a grey box as big as a microwave oven. It is a portable X-ray diffractometer, the instrument that recognises the minerals from the arrangement of their atoms. Jonas Leino has repaired it and uses it in order to analyse the crystals of the basin. Every time he switches it on he reminds his students that that instrument has a history of more than a hundred years.

## Munich, 1912 {#laue}

At the beginning of the twentieth century the physicists knew that X-rays, discovered by Wilhelm Röntgen in 1895, were a penetrating radiation, yet they did not know whether they were waves or particles. In Munich Max von Laue had an idea: if X-rays were waves with a very small wavelength, a crystal, with its atoms arranged in regular rows at distances of a few ten-millionths of a millimetre, should behave for them like a grating of diffraction for light. In 1912 Walter Friedrich and Paul Knipping passed a beam of X-rays through a crystal of sulphate of copper and found on the photographic plate, around the central point, a regular figure of spots. X-rays were waves, and crystals were indeed gratings of atoms. Von Laue received the Nobel prize for physics in 1914.

## Cambridge, 1913 {#bragg}

The following year William Lawrence Bragg, a young physicist of Cambridge, and his father William Henry Bragg transformed the discovery into a method. The son showed that the figure of diffraction could be interpreted as a series of reflections of the X-rays on the planes of atoms of the crystal. Two rays reflected by nearby parallel planes reinforce each other only if the difference of their paths is a whole number of wavelengths. The condition, known as the law of Bragg, is written

$$n\lambda = 2d\,\sin\theta ,$$

where $\lambda$ is the wavelength of the X-rays, $d$ the distance between the planes of atoms, $\theta$ the angle between the beam and the planes, $n$ a whole number. By measuring the angles at which the reflected rays appear the distances between the planes are obtained, and from these the structure of the crystal. Father and son received the Nobel prize for physics together in 1915; the son was twenty-five years old, and he is still today the youngest winner of a Nobel prize for physics.

## The powders {#polveri}

A single crystal, large and perfect, is rare in nature. In 1916 Peter Debye and Paul Scherrer, and the following year, independently, Albert Hull, showed that a fine powder can be used as well, in which millions of small crystals are oriented at random. For every family of planes there is always some crystal with the right orientation, and the reflected rays form cones that on the plate appear as rings. Every mineral produces a characteristic series of rings, a sort of fingerprint. The diffraction of the powders became the standard method of the mineralogists for identifying the minerals of the rocks, and it still is.

## The laboratory of Curiosity {#chemin}

Taking a diffractometer to Mars required two problems to be solved. The instruments of the laboratory are large and heavy, and require a careful preparation of the sample, which has to be a fine powder with the crystals oriented at random. The group of David Blake, at the Ames research centre of NASA, developed for years a compact instrument, called CheMin, in which a small X-ray tube illuminates the sample and an electronic sensor, similar to the one of cameras, records the rings of diffraction. In order to remix the grains of the powder, the cell of the sample is made to vibrate rapidly, like a tuning fork.

CheMin, on board Curiosity, made in October 2012 the first analysis by diffraction of X-rays on another planet, on a sample of sand of the zone called Rocknest. A few months later it analysed the powder drilled in the mud of the bay of Yellowknife and found that about a fifth of the sample was a smectite, a clay. The principal peak of the clay appeared at a distance between the planes of about 10 angstroms, a value that indicates a folded layer of clay, which has lost the water between its sheets. It was the mineralogical proof that the mud had formed in a lake with neutral and little salty water, one of the pillars of the conclusion that the crater Gale had been habitable.

## How Jonas uses it {#uso}

The diffractometer of the wreck uses, like CheMin, a tube of cobalt, which emits X-rays with a wavelength of {{lam|3}} angstroms. With the law of Bragg Jonas calculates at which angle the principal peak of each mineral that he looks for has to appear. For gypsum, with a distance between the planes of {{d3|2}} angstroms, twice the angle of Bragg is worth about {{t3|1}} degrees; for quartz, with {{d2|2}} angstroms, about {{t2|1}} degrees; for a clay with {{d1|0}} angstroms, about {{t1|1}} degrees. The spectrum of the crystals of the basin shows a very strong peak near {{t3|0}} degrees: it is gypsum, as the tests with the fingernail had suggested.

The instrument also has limits. It recognises the crystalline minerals, yet not the amorphous substances, such as volcanic glass or poorly crystallised clays, which produce no sharp rings and appear only as a diffuse hump in the spectrum. In the mud of Yellowknife Bay, an important part of the sample was precisely amorphous material, whose composition was obtained by difference by comparing the data of CheMin with the chemical analyses of the other instruments. No instrument suffices on its own: the diffraction says how the atoms are arranged, the chemical analysis says which atoms are there.

## Check questions {#controllo}

::: esercizio Bragg’s law [base]
With X-rays of a wavelength of 1.54 angstroms, at which angle $\theta$ does the first order of reflection from planes 3.34 angstroms apart appear?
>>> soluzione
$\sin\theta = 1.54/(2 \times 3.34) \approx 0.231$, so $\theta \approx 13.3°$ and twice the angle is worth about 26.7°.
:::

::: esercizio Crystalline or amorphous [medio]
Why does a volcanic glass produce in the spectrum of diffraction a wide hump instead of sharp peaks?
>>> soluzione
In a glass the regular planes of atoms repeated at a fixed distance are lacking; typical distances between neighbouring atoms exist, with an order that extends only to short range. The condition of Bragg is satisfied in a blurred way over an interval of angles, and the intensity distributes itself in a wide hump.
:::
