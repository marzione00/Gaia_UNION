---
id: m14
titolo: Below the limit
sottotitolo: Limits discussed in the abandoned tunnels of the Tova mine, where the mineralogist of the base observes under the microscope grains of mineral smaller than a micrometre, to understand that the Rayleigh criterion is a convention, that noise and knowledge of the object decide how much is really seen, and how modern microscopy has gone beyond the diffraction limit by lighting up molecules one at a time
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: Rayleigh criterion; Airy disc; resolution of the eye and of instruments; sampling and pixels
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraphs “The Rayleigh criterion”, “Pixels and sampling” and “Common mistakes”; for super-resolution microscopy, the citation for the 2014 Nobel Prize in chemistry
---
## The microscope in the tunnels {#gallerie}

When the Tova mine was closed, its deepest tunnels, dark, cold and far from vibrations, became the store for the samples of {{colonia}}. Hedda Nyström has also set up an optical microscope there, with which she observes the grains of mineral before analysing them with X-rays. Ettore Valsecchi finds her bent over the eyepiece, in front of a grain of dust that contains extremely thin inclusions. Hedda asks him how small the finest detail that a microscope can show is, and whether there is a way of seeing beyond it.

## The Abbe limit {#abbe}

The microscope too looks through an aperture, the objective, and each point of the sample becomes a small disc in the image. In 1873 the German physicist Ernst Abbe showed that a microscope does not distinguish structures finer than about

$$d \approx \frac{\lambda}{2\,\mathrm{NA}},$$

where NA is the numerical aperture of the objective, the sine of the half-angle of the cone of light gathered multiplied by the index of the medium between sample and objective. With an oil immersion objective, which reaches a numerical aperture of 1.4, and green light of 550 nanometres, the limit is about 200 nanometres. The inclusions in Hedda’s grain, a tenth of a micrometre apart, are beyond the limit: in the eyepiece they form a single blot.

## Rayleigh is a convention {#convenzione}

Ettore remembers the Rayleigh criterion, but Hedda puts him on his guard: it is a practical rule, born for the human eye looking at two peaks separated by a dip of a quarter. Other criteria shift the threshold. The Sparrow criterion considers two stars resolved as long as any dip at all remains between the two peaks, even an extremely small one, and for a circular aperture it places this at about $0.95\lambda/D$, a quarter better than Rayleigh. With a very precise measurement of the intensity, even a blot without a dip reveals that it is double, because it is wider and flatter than the Airy disc of a single source.

## Noise decides {#rumore}

The true limit, Hedda explains, is noise. Light arrives in photons, and an image made of few photons is grainy: to recognise a slightly widened blot many photons are needed, and the more so the closer the two sources are. There are methods of calculation that make images sharper, by inverting mathematically the spreading due to diffraction. They work up to a certain point, and then they amplify the noise more than the signal. Diffraction, in fact, completely wipes out details with a period shorter than about $\lambda/D$: as the sampling theorem teaches, the optics transmits only up to a greatest spatial frequency, and beyond that the information is completely lost, and no calculation gives it back.

## Knowing what one is looking at {#sapere}

There is, however, one case in which it is possible to do much better, and that is when one already knows what one is looking at. If a blot is known to be produced by a single point source, its centre is found with a precision much finer than its width: about the width divided by the square root of the number of photons gathered. With ten thousand photons and a disc two hundred nanometres wide, the centre is located to within a couple of nanometres. Astronomers use the same principle to measure the orbits of close double stars and the positions of stars with precisions of tens of millionths of an arcsecond: the Gaia satellite has measured the positions of more than a billion stars with telescopes that, by diffraction, would resolve only a few tenths of an arcsecond.

## A test for the base {#prova}

Ettore tries to use the idea for the telescope of the base. A star like the Sun, seen from ten parsecs, oscillates because of a planet like Jupiter round a small circle: the Sun turns around the centre of mass with Jupiter at a distance of about five thousandths of an astronomical unit, and from ten parsecs that circle has an angular radius of about half a thousandth of an arcsecond. The telescope of a metre twenty has an Airy disc about a tenth of an arcsecond wide, two hundred times as much. To locate its centre to within half a thousandth of an arcsecond one needs, by the square root rule, about two hundred squared, that is forty thousand photons per exposure, a quantity that a bright star provides in a fraction of a second. The true limit, Hedda concludes, will come from something else: from the stability of the telescope, from the thermal deformation of the mirrors, from knowledge of the positions of the reference stars. The photon count says only that the measurement is not impossible in principle; astrometrists spend years removing all the other errors.

## Lighting one molecule at a time {#nobel}

The microscopy of recent decades has turned this idea into images. In living cells fluorescent molecules that can be switched on and off with light are attached to the structures to be observed. If they are all lit together, their blots overlap and the image is as blurred as ever. If only a small fraction of them is lit at a time, few enough to be well separated, the centre of each is located with a precision of nanometres; they are switched off, another group is lit, and so on for thousands of images. By adding up the positions an image is reconstructed with details of some twenty nanometres, ten times better than the Abbe limit. Another method, called STED, switches off the fluorescence in a ring around the lighted point with a second laser beam, and so narrows the zone that emits light. In 2014 Eric Betzig, Stefan Hell and William Moerner received the Nobel Prize in chemistry for the development of super-resolution fluorescence microscopy.

## Close to the sample {#vicino}

One last way of getting round the limit gives up lenses altogether. If a tip with a hole much smaller than the wavelength is brought to a distance from the sample much less than the wavelength, the light that passes through the hole illuminates only an area as large as the hole, before it has had time to spread. By moving the tip point by point one obtains images with details of a few tens of nanometres. The price is heavy: the tip has to skim the surface, and the method sees only what is in contact.

## Summary {#riassunto}

The Abbe limit sets the resolution of a microscope at about $\lambda/(2\,\mathrm{NA})$, some 200 nm with an oil objective. The Rayleigh criterion is a convention: the Sparrow criterion shifts the threshold to about $0.95\lambda/D$, and with many photons even a blot without a dip is recognised as double. The true limit is noise, and details with a period shorter than $\lambda/D$ are lost. If a blot is known to come from a single source, its centre is located to within the width divided by $\sqrt N$: this is how astrometrists measure the stars, and how super-resolution microscopy, awarded the Nobel Prize in 2014, reconstructs images with details of some twenty nanometres by lighting the molecules a few at a time. A tip extremely close to the sample gets round the limit without lenses.

## Check questions {#controllo}

::: esercizio The limit in blue [base]
What Abbe limit does an objective with a numerical aperture of 1.4 have in blue light of 450 nm?
>>> soluzione
$d \approx 450/(2 \times 1.4) \approx 160$ nm.
:::

::: esercizio Rayleigh and Sparrow [medio]
For the 1.20 m telescope of the base at 550 nm, what are the Rayleigh limit and the Sparrow limit in arcseconds?
>>> soluzione
$\lambda/D = 4.58 \times 10^{-7}$ rad, about $0.094''$; Rayleigh gives $1.22 \times 0.094 \approx 0.115''$, Sparrow $0.95 \times 0.094 \approx 0.090''$.
:::

::: esercizio How many photons [avanzato]
A fluorescent molecule gives a blot 250 nm wide. How many photons have to be gathered to locate its centre to within 5 nm?
>>> soluzione
We need $250/\sqrt N = 5$, that is $\sqrt N = 50$ and $N = 2500$ photons.
:::
