---
id: m14
titolo: Where rays give up
sottotitolo: Limits discussed in the dark tunnel of the abandoned Ralo mine, where a hole in the door projects the landscape onto the wall like a camera obscura, on the cases in which ray optics stops describing light: the hole that is too small and blurs instead of sharpening, rays far from the axis, thick lenses, the air that trembles above the telescope and the colours of thin films
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:miniera-abbandonata
concetti: aberrations; thin lenses and conjugate points; light gathering and limiting magnitude; refraction and Snell's law
fonti: Book of the galaxy, chapter “Mirrors, lenses and telescopes”, paragraphs “Thin lenses”, “Ever larger mirrors” and “Common mistakes”
c-po: 1.9*sqrt(2*5.5e-7)*1000
---
## The camera obscura {#camera}

The Ralo mine was closed when its seam of salt ran out, and its entrance is barred by a sheet-metal door with a hole where a bolt has gone. When Eitan Mizrahi goes in with Sakura Hayashi, in the dark of the tunnel he sees on the end wall, two metres from the door, an inverted, blurred image of the landscape outside: the sky at the bottom, the distant lagoon, the green of the palms. It is a camera obscura, the oldest of optical machines. Each point of the landscape sends through the hole a thin beam of rays, which draws a small spot on the wall; all the spots together are the image.

## The smaller hole {#foro}

Eitan thinks that a smaller hole would give a sharper image, because each spot would be smaller. Sakura covers the hole with tape and makes holes of different diameters in it. Up to a certain point Eitan is right: with a hole of five millimetres the image is a confused watercolour, with one of two millimetres the houses of the colony appear. But with a hole of half a millimetre, besides being darker, the image is blurred again.

Ray optics does not explain this worsening. Light is a wave, and a wave that passes through a small aperture spreads out by diffraction, with an angle of the order of the wavelength divided by the diameter of the hole. On the wall the spot therefore has two contributions: a geometrical one, equal to the diameter of the hole, which shrinks with the hole; and one due to diffraction, about $2\lambda L/d$ at distance $L$, which grows when the hole is narrowed. The best hole is the one that balances the two, and a practical formula proposed by Lord Rayleigh sets it at about $1.9\sqrt{\lambda L}$. For green light and a wall two metres away, about {{po|1}} millimetres: the very hole with which Eitan had seen the houses.

## Small angles {#angoli}

All the formulas for lenses and mirrors, $1/p + 1/q = 1/f$ included, have been derived with an approximation: small angles, rays close to the axis, for which the sine and the tangent of an angle cannot be told apart from the angle itself. For rays far from the axis, or steeply inclined, the approximation gives way and aberrations appear. Spherical aberration brings the rays at the edge of a spherical lens to a focus closer than the central ones. Coma turns stars away from the centre of the field into little comets, with a tail pointing outwards. Astigmatism brings horizontal and vertical lines to a focus at different distances. Field curvature makes the sharp image of a plane lie on a curved surface. Distortion bends straight lines at the edges of the image. Sakura devotes half of her work on every objective to combining lenses and surfaces so that these defects compensate each other.

## Thick lenses {#spesse}

The thin lens formula treats the lens as if it bent light in a single plane. For a thick lens, or for an objective made of many lenses, distances cannot be measured from a single plane. Two planes are introduced, called principal planes: the distances of objects are measured from the first, those of images from the second, and with this correction the lens equation holds again. For a telephoto lens the principal planes may lie outside the body of the objective, and the focal length turns out to be longer than the objective itself.

## The trembling air {#seeing}

Outside the mine, the air above the lagoon is not uniform. Bubbles of air at different temperatures, with slightly different refractive indices, cross it continuously, and each bubble deflects the rays a little. In a telescope, in place of the point predicted by ideal optics, the image of a star is a blot that dances and spreads to about one arcsecond on good nights, much more on unsettled nights. Astronomers call this effect seeing. Ray optics describes well the deflection produced by a single bubble, but the image of a star through a turbulent atmosphere is understood only by thinking of light as a wave whose front is deformed.

## The colours of thin films {#veli}

On the floor of the tunnel Eitan notices a pool of water covered by a film of machine oil, which shines with coloured bands. Ray optics has nothing to say about those colours. The film is less than a micrometre thick, and the light reflected by its upper surface and that reflected by the lower surface add up as waves: for some colours the crests coincide and the reflection is reinforced, for others they cancel out. The thickness of the film changes from point to point, and with it the reinforced colour. The same principle, used the other way round, makes the anti-reflection coatings of Sakura’s lenses work: a film a quarter of a wavelength thick makes the two reflections cancel, and the glass transmits almost all the light.

## The smallest possible images {#limite}

Sakura ends the visit with a calculation that concerns her telescope. Even with perfect optics and without air, the image of a star is a small disc, because the aperture of the telescope, however large, diffracts light. The angular radius of the disc is about $1.22\lambda/D$: for the thirty-centimetre mirror and green light, about half an arcsecond. Two stars closer than this merge, whatever eyepiece is used. It is this limit, more than magnification, that fixes the finest details a telescope can show, and to go beyond it larger mirrors are needed. Ray optics, which sees images as points, ignores this limit; wave optics calculates it, and it is the subject of the neighbouring planet, which studies diffraction and resolving power.

## Summary {#riassunto}

Ray optics works when apertures are much larger than the wavelength and rays are close to the axis. In a camera obscura too small a hole blurs the image by diffraction, and the best hole measures about $1.9\sqrt{\lambda L}$. Outside the small-angle approximation aberrations appear: spherical aberration, coma, astigmatism, field curvature and distortion. Thick lenses require the principal planes. The turbulence of the air spreads the images of stars to about one arcsecond. The colours of thin films and anti-reflection coatings arise from the interference of waves, which ray optics ignores.

## Check questions {#controllo}

::: esercizio The best hole [base]
What hole gives the sharpest image in a camera obscura 50 cm long, with light of 550 nm?
>>> soluzione
$d \approx 1.9\sqrt{5.5 \times 10^{-7} \times 0.50} \approx 1.0 \times 10^{-3}$ m, about one millimetre.
:::

::: esercizio The two contributions [medio]
With a hole of 0.5 mm and the wall 2 m away, how large are the geometrical contribution and the diffraction contribution to the spot, for light of 550 nm?
>>> soluzione
Geometrical 0.5 mm; diffraction $2 \times 5.5 \times 10^{-7} \times 2/5 \times 10^{-4} \approx 4.4 \times 10^{-3}$ m, about 4 mm: diffraction dominates.
:::

::: esercizio The anti-reflection coating [medio]
How thick must a coating with index 1.38 be to cancel the reflection of light of 550 nm?
>>> soluzione
The thickness is $\lambda/(4n) = 550/(4 \times 1.38) \approx 100$ nm.
:::

::: esercizio The sine and the angle [avanzato]
By what percentage does the sine of 10° differ from the angle in radians? And for 30°?
>>> soluzione
$10° = 0.1745$ rad and $\sin 10° = 0.1736$: 0.5%. $30° = 0.5236$ rad and $\sin 30° = 0.5$: 4.5%. The approximation holds well up to about ten degrees.
:::

::: esercizio The disc of the star [medio]
What is in arcseconds the angular radius $1.22\lambda/D$ of the image of a star in a 30 cm telescope, with light of 550 nm? One radian is 206,265 arcseconds.
>>> soluzione
$1.22 \times 5.5 \times 10^{-7}/0.30 \approx 2.24 \times 10^{-6}$ rad, that is about 0.46 arcseconds.
:::
