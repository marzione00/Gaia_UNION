---
id: m13
titolo: The companions of the network
sottotitolo: Case of the Line greenhouses, on whose roof a camera that watches for meteor showers recorded beside every bright star four faint companions, announced for a few days as a discovery, reconstructed with the steel mesh that protects the objective and behaves like a grating, with the clues that unmasked it and with the unintended gratings of the most famous telescopes
tipo: caso
livello: applica
minuti: 35
luogo: sito:serre
concetti: diffraction gratings; Airy disc; sampling and pixels; coronagraphs and extrasolar planets
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraphs “Diffraction gratings”, “Pixels and sampling” and “Switching off the star: coronagraphs and planets”; the camera, names and measurements of the case are invented
c-ang: 550e-9/1e-3*206265
---
## The discovery {#scoperta}

On the roof of the Line greenhouses, a few kilometres from {{colonia}}, a camera with a ten-centimetre objective watches the sky during meteor showers, to predict the most dangerous impacts. In front of the objective a steel mesh with square holes is mounted, to protect it from splinters. Ottone Mairani, the technician who looks after the camera, noticed one morning, as he examined the images of the night, that beside a bright star there were four faint little stars, arranged in a cross about two arcminutes away. He looked for them in the catalogues and did not find them, and for a few days the bulletin of the base announced the discovery of a quintuple star system.

## The first doubt {#dubbio}

Ludovica Ferrandi read the bulletin and wrote Mairani a single question: do the other bright stars have companions? Mairani checked. They all did, four each, at the same distance and in the same directions, and the fainter the main star, the fainter its companions. A set of quintuple systems all identical and all oriented the same way in the sky was impossible. The companions had to be arising in the instrument.

## The clue of the colours {#colori}

The second clue came from the shape of the companions. Enlarged on the screen, they looked slightly elongated in the radial direction, with a light blue inner edge and a reddish outer one. A true star, even a faint one, has the round image of the camera. An elongated patch with the colours in order from blue to red, pointing away from the main star, is a spectrum. Ludovica recognised the signature of a grating: each colour is diffracted at an angle proportional to its wavelength, and the light of a white star opens into a small rainbow.

## The mesh as a grating {#rete}

The mesh in front of the objective has thin wires, a tenth of a millimetre thick, at a spacing of one millimetre, in two perpendicular directions. For the light of the stars it is a two-dimensional grating, and it produces for each star a main image, the zero order, and secondary images both ways along each direction of the wires: four first orders arranged in a cross. The angle of the first order is $\sin\theta = \lambda/d$, and for light of 550 nanometres and a spacing of one millimetre

$$\theta \approx \frac{550 \times 10^{-9}}{1 \times 10^{-3}} = 5.5 \times 10^{-4}\ \text{rad},$$

that is about {{ang|0}} arcseconds, a little less than two arcminutes: the distance of the companions. Blue, at 450 nanometres, falls at about $93''$, red, at 650 nanometres, at about $134''$: the spectrum of each companion is some forty arcseconds long, enough to look elongated in the image.

## How faint they are {#deboli}

The brightness of the first orders depends on the fraction of the mesh taken up by the wires. For a grating made of slits of width $a$ with spacing $d$, the intensity of the first order relative to the zero order is

$$\frac{I_1}{I_0} = \left(\frac{\sin(\pi a/d)}{\pi a/d}\right)^2.$$

With wires of a tenth of a millimetre at a spacing of one millimetre, the openings are nine tenths of the spacing, and the ratio is about 0.012: each companion has about 1.2 per cent of the light of the star, almost five magnitudes less. For faint stars the companions fall below the limit of the camera, and this is why Mairani had seen them only beside the bright stars.

## The decisive test {#prova}

To remove all doubt, Mairani turned the camera by thirty degrees about its axis, leaving the mesh fixed to the objective. In the images that followed the crosses of companions were turned by thirty degrees too, relative to the stars: they followed the instrument instead of the sky. Then he removed the mesh for a night without meteor showers, and the companions disappeared. The bulletin published a correction, with the explanation and with thanks to Ludovica.

## Unintended gratings {#involontari}

The Line case has illustrious precedents. In reflecting telescopes the secondary mirror is supported by thin metal arms that cross the beam, and each arm diffracts light into a strip perpendicular to itself: these are the bright crosses that appear around bright stars in astronomical photographs. The Hubble space telescope, with four arms, produces four-pointed crosses; the James Webb, with a mirror made of hexagonal segments and three supports, produces stars with six large points and two smaller ones. Astronomers recognise them at once and remove them by calculation, but every year some image with non-existent “objects” passes for a few hours as a discovery.

For those who look for true faint companions, such as the planets around other stars, these effects are a serious enemy. Coronagraphs block the light of the star and its diffraction, and astronomers design the mirror supports and the pupil masks so as to move the diffracted light away from the zones in which they look for planets.

## The deliberate grating {#voluto}

After the correction, Ludovica suggested to Mairani that he use the mesh on purpose. A grating in front of the objective of a camera turns every star into a small spectrum, and a single exposure records together the spectra of all the bright stars in the field. It is an old method: at the end of the nineteenth century astronomers used to put a thin prism in front of the objective to gather on one plate the spectra of hundreds of stars, and on those plates the classification of stars by spectral type was born. The Line mesh, with a spacing of one millimetre, gives short spectra poor in detail, but sufficient to distinguish blue-white stars from orange stars. Mairani mounted a second, finer mesh, turned by forty-five degrees, and the meteor camera also became, on quiet nights, a small spectrograph for the catalogue of the base.

## Summary {#riassunto}

The camera of the Line greenhouses recorded beside every bright star four faint companions in a cross, about two arcminutes away. Three clues unmasked them: all the bright stars had them, in the same position; they were small spectra, light blue on the inside and red on the outside; they turned together with the camera. They were the first orders of the protective mesh, with a spacing of 1 mm, which diffracts at $\lambda/d \approx 113''$ and sends into each first order about 1.2 per cent of the light. The supports of telescopes’ secondary mirrors diffract too, and produce the crosses around stars; coronagraphs have to eliminate them in order to see planets.

## Check questions {#controllo}

::: esercizio The finer mesh [base]
At what angle, in arcseconds, would the first order at 550 nm fall with a mesh of spacing 0.5 mm?
>>> soluzione
$\theta \approx 550 \times 10^{-9}/5 \times 10^{-4} = 1.1 \times 10^{-3}$ rad, about $227''$.
:::

::: esercizio Thicker wires [medio]
With wires 0.2 mm thick at the same spacing of 1 mm, how much light goes into each first order, relative to the zero order?
>>> soluzione
The openings are 0.8 of the spacing, and $(\sin 0.8\pi/0.8\pi)^2 \approx (0.588/2.51)^2 \approx 0.055$, about 5.5 per cent.
:::

::: esercizio In pixels [avanzato]
The camera has a focal length of 500 mm and pixels of 5 µm. How many pixels from the star does the green companion fall, and how many pixels long is its spectrum between 450 and 650 nm?
>>> soluzione
A pixel covers $5 \times 10^{-6}/0.5 = 10^{-5}$ rad, about $2.06''$. The green companion falls at $113''/2.06 \approx 55$ pixels, and the spectrum goes from $93''$ to $134''$, that is about 20 pixels.
:::

::: esercizio The magnitude of the companion [medio]
With wires of 0.1 mm at a spacing of 1 mm, each first order has about 1.2% of the light of the star. By how many magnitudes is it fainter?
>>> soluzione
$\Delta m = 2.5\log_{10}(1/0.012) \approx 2.5 \times 1.92 \approx 4.8$ magnitudes.
:::
