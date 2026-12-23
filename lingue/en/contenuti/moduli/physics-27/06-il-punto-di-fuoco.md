---
id: m06
titolo: The burning point
sottotitolo: Estimate made in the shade of the Quasil boulder with a magnifying glass and a dark stone, to calculate how large the image of the star is at the focus of a lens, how much power is concentrated there and by how many times the intensity grows, and to discover that no lens can heat a point more than the surface of the star, which from here looks smaller than the Sun seen from Earth but brighter
tipo: stima
livello: applica
minuti: 30
luogo: raro:masso
concetti: thin lenses and conjugate points; light gathering and limiting magnitude; magnification; the eye as an optical instrument
fonti: Book of the galaxy, chapter “Mirrors, lenses and telescopes”, paragraphs “Thin lenses” and “Gathering light”
c-ig: flux*1361*0.85
c-th: 2*sqrt(flux*1361/(5.67e-8*7760^4))*180/pi
c-im: 100*2*sqrt(flux*1361/(5.67e-8*7760^4))
c-pw: ig*pi*0.025^2
c-cc: (50/im)^2
c-ir: ig*cc/1e6
c-cm: 1/(flux*1361/(5.67e-8*7760^4))/1000
c-ey: 17*2*sqrt(flux*1361/(5.67e-8*7760^4))*1000
---
## The lens and the stone {#lente}

The Quasil boulder is an isolated block of black basalt on the outer beach of the atoll, an hour by boat from {{colonia}}. Lorenzo Gatti takes Eitan Mizrahi there with a magnifying glass five centimetres in diameter and ten in focal length, and an iron rule: never look at the star, with the naked eye or through the lens. Eitan holds the lens above a dark stone, in the shade of the boulder, and moves it until an extremely small bright spot appears on the stone. After a few seconds a thread of smoke rises from the spot: a grain of salt and dry seaweed is burning. Lorenzo asks Eitan to estimate how large that spot is and how hot the light arriving there is.

## How large the image is {#immagine}

The bright spot is the image of the star formed by the lens. The star is so far away that its rays arrive parallel, and its image forms at the focus, ten centimetres from the lens. The star, though, is a disc, which seen from the planet subtends an angle of about {{th|2}} degrees, a little more than half that of the Sun seen from Earth. The angle is obtained from the temperature of the star’s surface, about 7760 kelvin, and from the flux that arrives at the planet: the star emits $\sigma T^4$ per unit area, and the fraction that reaches us depends on the square of its apparent radius.

At the focus an angle $\theta$ corresponds to a size $f\theta$. With a focal length of ten centimetres the image of the star is a small disc of about {{im|2}} millimetres. In the human eye, with a focal length of about seventeen millimetres, the image of the star on the retina would be about {{ey|0}} micrometres wide: this is why looking at the star burns a point of the retina in a few seconds.

## How much light is concentrated {#concentra}

At the ground, with the star high, about {{ig|0}} watts per square metre arrive. The lens, with an area of about twenty square centimetres, gathers about {{pw|1}} watts of it and concentrates them in the small disc. The ratio between the area of the lens and that of the disc, $(50\ \text{mm}/d)^2$, is about {{cc|0}}: the intensity at the burning point is about {{ir|0}} million watts per square metre. A dark stone absorbs almost all this power over a minute surface, and its surface heats up by hundreds of degrees in a few seconds, until conduction towards the inside of the stone and cooling by the air balance the heating.

## The limit of the lens {#limite}

Eitan asks whether a larger lens, or a more powerful one, could heat the spot as much as one likes. Lorenzo answers with an argument that has the force of a law of nature. A lens cannot concentrate light more than the star itself concentrates it at its surface. The reason is geometrical: the image of the star cannot be smaller than is allowed by the angle under which the star is seen, and even the largest lens with the shortest focal length gathers light in a cone that, at most, reaches the point from all the directions of the half-space. The greatest concentration factor, for an ideal optical system that gathers light in all the directions of the half-space, is the inverse of the square of the sine of the angular radius of the star: about {{cm|0}} thousand times. With that concentration the intensity at the focus would be equal to that at the surface of the star, and a black body placed at the focus would reach at most the temperature of the star.

It is a consequence of the second law of thermodynamics. If a mirror or a lens could heat a body more than the surface of the star, heat would pass spontaneously from a colder body, the star, to a hotter one, the burning point, without work. No combination of mirrors and lenses allows this.

## Drops on leaves {#gocce}

Eitan asks whether, then, dewdrops too can burn leaves in the morning sun, as people say. Lorenzo recalls a study of 2010 in which a group of Hungarian physicists tested just this, with drops of water on leaves of various plants exposed to the Sun. Drops resting on smooth leaves, almost hemispherical, have their focus well beyond the leaf, and the concentrated light passes through it too spread out to burn it; burns appeared only in particular cases, with the light low on the horizon or with drops held above the leaf by the hairs of some plants, which keep them at the right distance. On a smooth leaf a drop of water is a lens too thick and too close to do any damage. The advice not to water plants in full sun has other reasons.

## The planet and Earth {#confronto}

The planet’s star, seen from the planet, has an apparent diameter a little more than half that of the Sun seen from Earth, but the planet receives almost the same flux from it. The same energy arrives from a smaller disc: each square degree of the star’s surface is about three times as bright as a square degree of the Sun, because the star is hotter. This is why the greatest possible concentration is higher than on Earth, and the thermodynamic limit, the temperature of the star’s surface, is higher too: about 7760 kelvin against the Sun’s 5770 or so.

## The safety rule {#sicurezza}

Returning to the colony, Lorenzo reminds Eitan why the rule of not looking at the star is absolute. The retina has no pain receptors: a burn from concentrated light is not felt while it is happening, and the damage appears hours later, as a blind spot at the centre of vision. The filters for observing eclipses, which the observatory distributes to the settlers, let through less than a hundred-thousandth of the light, and must be used whole, without scratches, never together with binoculars or a telescope without a filter mounted in front of the objective.

## Summary {#riassunto}

The lens forms at its focus the image of the disc of the star, of width $f\theta$: with $f = 10$ cm and an apparent diameter of about {{th|2}} degrees, a small disc of about {{im|2}} mm. The five-centimetre lens concentrates about {{pw|1}} W there, with an intensity about {{cc|0}} times that of the direct light. In the eye the image of the star would be a spot of less than a tenth of a millimetre, and this is why one must not look at the star. No optical system can concentrate light more than about the inverse of the square of the star’s angular radius, or heat a body beyond the temperature of the star’s surface: the second law forbids it.

## Check questions {#controllo}

::: esercizio The Sun in the lens [base]
The Sun, seen from Earth, has an apparent diameter of about 0.53°, that is 0.0093 rad. How large is its image at the focus of a 10 cm lens?
>>> soluzione
$d = f\theta = 100 \times 0.0093 \approx 0.93$ mm.
:::

::: esercizio The larger lens [medio]
With a lens 10 cm in diameter and the same focal length, how much power is concentrated at the point, and by how much does the intensity grow?
>>> soluzione
The diameter doubles and the area quadruples: four times the power and, with the same small disc, four times the intensity.
:::

::: esercizio The greatest concentration of the Sun [medio]
Calculate the greatest possible concentration for sunlight on Earth, with an angular radius of 0.00465 rad.
>>> soluzione
$1/\sin^2(0.00465) \approx 1/(2.16 \times 10^{-5}) \approx 46{,}000$.
:::

::: esercizio The retina [avanzato]
The eye has a pupil of about 3 mm in daylight. By how many times does the intensity on the retina, in the image of the star, exceed that of the light arriving at the eye?
>>> soluzione
It is the ratio between the area of the pupil and that of the image: $(3\ \text{mm}/0.087\ \text{mm})^2 \approx 1200$ times, reduced a little by absorption in the eye.
:::
