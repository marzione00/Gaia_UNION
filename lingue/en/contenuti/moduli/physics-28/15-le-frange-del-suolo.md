---
id: m15
titolo: The fringes of the ground
sottotitolo: Bridge between physics and Earth sciences beside the remains of the Para probe, which before it fell photographed the planet with radar, where a geophysicist compares two images taken from the same orbit months apart and obtains from them a fringe map of the millimetres by which the ground has sunk, to follow radar interferometry from the satellites around Earth to volcanoes, earthquakes and sinking cities
tipo: ponte
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: length measurements with light; path difference; superposition and phase; coherence
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraphs “Phase, path and coherence” and “The Michelson interferometer”; for the interferogram of the Landers earthquake, the article by Massonnet and colleagues in Nature in 1993; the probe, its images and the measurements of the planet are invented
c-fr: 10/2
---
## The Para probe {#sonda}

The Para probe was put into orbit by the first expedition to map the planet before the settlers arrived. For three years it flew over it with a synthetic aperture radar, which lights the ground with pulses of microwaves ten centimetres in wavelength and records their echoes; then, when its propellant was used up, it fell on the plain where its remains can be seen today. The colony of {{colonia}} has recovered its memory, and Galina Petrova, the station’s geophysicist, has found a treasure in it: hundreds of radar images of the same region, taken from the same orbit months apart.

## An image that contains the phase {#fase}

A radar image differs from a photograph on one essential point. The radar emits a coherent wave and records its echo with its amplitude and with its phase, that is with the exact position of the crest of the wave on its return. The phase depends on the distance between the aerial and the point on the ground: a round trip of length $2r$ contains $2r/\lambda$ wavelengths, and the fraction left over is the measured phase. On its own, the phase of one image is meaningless noise, because each patch of ground contains many small reflectors that add up their echoes at random. But if the probe passes again through the same point of the orbit and the ground has stayed the same, that random sum is repeated identically.

## The interferogram {#interferogramma}

Galina subtracts, point by point, the phase of the second image from that of the first. The random contribution of the reflectors cancels out, and the difference between the two distances remains. If a point on the ground has moved closer to the probe or further from it by $\Delta r$, the phase has changed by

$$\Delta\varphi = \frac{4\pi\,\Delta r}{\lambda},$$

because the change is counted twice, on the way out and on the way back. The result, shown with one cycle of colours for each turn of the phase, is an interferogram: a fringe map in which each fringe corresponds to a displacement of half a wavelength in the direction of the probe, {{fr|0}} centimetres for the Para radar. The fringes are the lines of equal displacement, like the contour lines of a topographic map.

## What Galina found {#trovato}

The interferogram of the plain around the Duora mine shows four concentric fringes, centred above the deepest tunnels: in fourteen months the ground, at the centre, moved about twenty centimetres further from the probe as it sank, while a few kilometres away it stayed still to within a centimetre. The rock above the tunnels is settling slowly, and the map shows where not to build the new telescopes of the colony’s interferometer. Another area, near the Alton crater, shows a single elongated fringe along a fault: a movement of five centimetres, perhaps linked to the tides of the star.

## The Landers earthquake {#landers}

The first map of this type to go round the world concerned Earth. In 1992 an earthquake of magnitude 7.3 struck the Landers desert, in California. Didier Massonnet and his colleagues compared two images from the European satellite ERS-1, taken before and after the shock, and in 1993 they published in Nature the interferogram of the deformation: dozens of coloured fringes drew around the fault the field of the displacements of the ground, in agreement with the models built by seismologists with measurements on the ground. Since then satellite radar interferometry has become an ordinary tool of the Earth sciences.

## Volcanoes, glaciers and cities {#applicazioni}

A volcano that swells because magma is rising beneath it produces concentric fringes like those of Duora, with the opposite sign, and radar interferometry has shown swellings of centimetres in volcanoes thought to be extinct. Flowing glaciers produce closely packed fringes along their tongues, and allow their speed to be measured. Many cities built on sediments are sinking because of the extraction of water from underground, in some cases by tens of centimetres a year, and radar maps follow them building by building. By combining many images and choosing the most stable points, such as the corners of buildings and bare rocks, it is possible to measure speeds of a few millimetres a year. The European Sentinel-1 satellites, in orbit since 2014, repeat these measurements over all the land surface and make the data public.

## Topography {#topografia}

If the two images are taken from slightly different positions, the shape of the ground produces fringes too, because a higher point and a lower one have distances that change differently on passing from one aerial to the other. To measure displacements this contribution has to be subtracted with a model of the relief; but the same effect, used on purpose, serves to build the model. In 2000 the SRTM mission of the Space Shuttle carried two radar aerials, one in the cargo bay and one at the end of a sixty-metre mast, and in eleven days it measured the relief of most of the land surface.

## What disturbs the fringes {#disturbi}

On Earth the main disturbance is the atmosphere. Water vapour slows microwaves down by an amount that varies from one day to the next, and adds to the maps false displacements of a few centimetres. On a planet without air this problem is absent, and the maps of the Para probe are cleaner than those of Earth. The second disturbance is the loss of coherence: if the surface changes between the two images, through growing vegetation, snow or ploughing, the random sum of the reflectors is no longer repeated and the fringes dissolve into noise. On the planet the same happens where a shower of meteorites has stirred up the dust of the surface, and the points hit appear in the interferograms as patches of noise.

## Summary {#riassunto}

A synthetic aperture radar records the echo of the ground with its phase. Two images taken from the same orbit at different times, subtracted point by point, give an interferogram in which each fringe is half a wavelength of displacement along the line to the satellite, five centimetres with the Para radar. The fringes show the settling of the ground above the Duora mine and, on Earth, the deformation of the Landers earthquake of 1992, the swelling of volcanoes, the speed of glaciers and the sinking of cities. The same principle, with two aerials, measures relief. The fringes are lost if the surface changes, and on Earth water vapour adds errors of a few centimetres.

## Check questions {#controllo}

::: esercizio The fringes of Duora [base]
Four fringes with the Para radar: how far has the ground moved in the direction of the probe?
>>> soluzione
Each fringe is $\lambda/2 = 5$ cm, so four fringes correspond to about 20 cm.
:::

::: esercizio A shorter radar [medio]
A satellite around Earth uses microwaves of 5.6 cm. How many fringes would the same sinking of 20 cm produce?
>>> soluzione
Each fringe is 2.8 cm, so $20/2.8 \approx 7$ fringes.
:::

::: esercizio The phase of a millimetre [avanzato]
With the 5.6 cm radar, what change of phase does a displacement of 1 mm towards the satellite produce? Why is this precision reached only by combining many images?
>>> soluzione
$\Delta\varphi = 4\pi \times 0.001/0.056 \approx 0.22$ rad, about 13°. The phase noise of a single pair of images, due to water vapour and to the loss of coherence, is of the same order or larger, and it is reduced by averaging many pairs and choosing the most stable points.
:::
