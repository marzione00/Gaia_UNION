---
id: m14
titolo: The pushes the formula forgets
sottotitolo: Limits discussed in the cool tunnels of the abandoned Sear mine, where an engineer tests the samples of the sail sheltered from sudden changes of temperature, on the effects that escape the simple pressure of light: the re-emitted heat that pushes in its turn, the light that slows down dust in orbit, the grains smaller than the wavelength, the wind of particles from the star and the closeness to an extended source
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:miniera-abbandonata
concetti: radiation pressure; ratio of light pressure to gravity; solar sails; inverse-square law; momentum of light
fonti: Book of the galaxy, chapter “Electromagnetic waves and light pressure”, paragraphs “Light pushes: radiation pressure”, “Dust, comets and the ratio between light and gravity”, “Solar sails” and “Common mistakes”
c-ab: 0.1*flux*1361
c-ps: 1.9*flux*1361/3e8*1e6
c-th: 2/3*0.55/0.65*ab/3e8*1e6
c-rq: th/ps*100
---
## The cool tunnel {#galleria}

The Sear mine was closed when its seam ran out, and its tunnels, dug deep under the hills west of {{colonia}}, have an almost constant temperature all year round. Tomasz Wiśniewski has taken a test bench for the samples of the sail there, because the most delicate measurements are not disturbed by the changes of temperature of the Seto shed. Benedetta Ruggeri asks him why such accurate measurements are needed, if the formula for the pressure of light is so simple. Tomasz answers that the formula is simple because it forgets a good many things, and that a sail that has to travel for years cannot afford to forget them.

## Heat that pushes {#calore}

The formula $p = 2I/c$ holds for a perfect mirror. The colony’s sail reflects about ninety per cent of the light and absorbs the rest, about {{ab|0}} watts per square metre at the distance of the planet. The energy absorbed heats the sail, which re-emits it as infrared radiation from its two faces. The face turned towards the star is aluminium, which emits little; the back one is covered with a dark layer that emits a lot, precisely in order to cool the sail. The sail therefore radiates more heat backwards than forwards, and the recoil of this emission pushes it forwards.

Tomasz has done the calculation. With the emissivities of the two faces, the push of the re-emitted heat is about {{th|2}} micropascals, against about {{ps|1}} micropascals for the pressure of light on a sail that reflects ninety per cent: about {{rq|0}}% more. It is little, but in a month it shifts the sail by tens of thousands of kilometres, and in a year by millions: it has to be calculated.

## The anomaly of the probes {#pioneer}

This effect has an instructive history. The probes Pioneer 10 and 11, launched at the beginning of the 1970s towards Jupiter and Saturn and then towards the outside of the solar system, showed for decades a small unexplained acceleration towards the Sun, of almost a billionth of a metre per second squared. It went as far as proposals for a modification of gravity. In 2012 an accurate analysis of the on-board data and a detailed thermal model of the probes showed that the cause was the heat emitted unevenly by the generators and the instruments: part of it bounced off the aerial, which was turned towards Earth, and the resulting push was enough to explain everything. New physics was not needed.

## Asteroids that drift {#yarkovsky}

The same thermal recoil acts on asteroids. A rotating asteroid is heated by day and re-emits the heat with a delay, when the heated surface has already turned towards the afternoon. The emission is not symmetrical, and it produces a small push that, depending on the direction of rotation, widens or narrows the orbit. It is the Yarkovsky effect, from the name of the Russian engineer who proposed it around 1900. For an asteroid a few hundred metres across it changes the semi-major axis of the orbit by a hundred or a few hundred metres a year, and it was measured for the first time by radar in 2003, for the asteroid Golevka. The same effect, acting on the rotation, can make small asteroids spin faster and faster.

## Light that slows down {#frena}

A grain of dust in orbit around the star absorbs the light arriving from the star and re-emits it in all directions. Because of its orbital motion, the light absorbed reaches it slightly slanted from the front, like rain on someone who is running, and takes a little angular momentum from it at every instant. The grain slowly spirals towards the star: this is the Poynting-Robertson effect. The simple formula for the pressure, which considers only the radial push, ignores it completely, and it is this very effect that gradually clears the space between the planets of the dust that is not expelled.

## Grains smaller than light {#piccoli}

The formula $p = I/c$ assumes that the grain intercepts all the light that falls on its geometrical cross-section. For grains much smaller than the wavelength, below a tenth of a micrometre, light largely goes round them, and the efficiency of the interaction collapses. The ratio between the push of light and gravity, which for large grains grows as the radius decreases, thus reaches a maximum for radii of a few tenths of a micrometre and then falls. The smallest grains of all stay bound to the star, and their physics is that of the scattering of waves, more than that of bouncing balls.

## The wind of the star {#vento}

Besides light, the Sun emits a wind of charged particles, protons and electrons, which blows outwards at hundreds of kilometres per second; the wind of the planet’s star is less well known, and the weather station monitors it with a particle detector. For a neutral grain of dust its push is much smaller than that of light. For ions, instead, the wind and the magnetic field that it drags along dominate: the gas tails of comets point straight away from the star because the wind drags them, while the dust tails, pushed by light, curve. For an aluminium sail the wind counts for little, but its gusts during flares charge the surface electrically, and this too has to be allowed for.

## Close to an extended source {#vicino}

The inverse-square law holds for a source seen from a distance much greater than its size. In the Seto chamber the sample is half a metre from a lamp twenty centimetres wide, and there the flux falls much more slowly than $1/r^2$, because the different parts of the lamp are at different distances. For a sail extremely close to a star, at a few stellar radii, the flux still follows the inverse square, but the light arrives from a fan of directions across the disc of the star, and the push on a flat sail is a little smaller than that calculated for a point source.

## Summary {#riassunto}

The pressure $p = I/c$ or $2I/c$ describes well an absorber or a mirror far from a point source, but it neglects several effects. The heat re-emitted unevenly by the two faces pushes the sail a few per cent harder, and in 2012 it explained the anomaly of the Pioneer probes. The thermal recoil of rotating asteroids, the Yarkovsky effect, shifts their orbits. The aberration of the light absorbed slows down dust in orbit, with the Poynting-Robertson effect. For grains smaller than the wavelength the efficiency collapses. The wind of particles dominates for ions. Close to an extended source the inverse square no longer holds.

## Check questions {#controllo}

::: esercizio Light absorbed [base]
How much power does a sail of 100 m² that reflects 90% of a light of 980 W/m² absorb?
>>> soluzione
10%, that is $0.1 \times 980 \times 100 = 9800$ W.
:::

::: esercizio The push of a real sail [medio]
Calculate the pressure on a perpendicular sail that reflects the fraction $r$ of the light and absorbs the rest, and apply it to $r = 0.9$ with 980 W/m².
>>> soluzione
The light absorbed gives $(1 - r)I/c$ and the light reflected $2rI/c$, in all $(1 + r)I/c$. With $r = 0.9$: $1.9 \times 980/(3.00 \times 10^{8}) \approx 6.2 \times 10^{-6}$ Pa.
:::

::: esercizio The drift of a year [medio]
A constant acceleration of $10^{-9}$ m/s² acts on a probe for a year. How far does it shift it, starting from rest relative to the expected trajectory?
>>> soluzione
$s = \tfrac12at^2 = 0.5 \times 10^{-9} \times (3.16 \times 10^{7})^2 \approx 5 \times 10^{5}$ m, about 500 km.
:::

::: esercizio The nearby lamp [avanzato]
A lamp is a luminous sphere of radius $R$ that emits uniformly. Does the flux at distance $r$ from the centre follow $1/r^2$ even when $r$ is only slightly greater than $R$?
>>> soluzione
Yes: for a sphere that emits uniformly in all directions the total flux crosses every concentric sphere, and $F = L/(4\pi r^2)$ holds for every $r > R$. The departure from the inverse square concerns sources of other shapes, such as a flat lamp, or a surface that does not emit uniformly.
:::
