---
id: m10
titolo: The coil that senses rotation
sottotitolo: Instrument described at the Mois station, where the fibre-optic gyroscopes are calibrated that guide the rovers over the plain without a compass and without satellites, to understand how two beams of light travelling round the same coil in opposite directions build up a path difference when the coil rotates, how large that difference is for the slow rotation of the planet and how it is measured with fringes
tipo: strumento
livello: applica
minuti: 35
luogo: sito:stazione
concetti: Michelson interferometer; path difference; superposition and phase; length measurements with light; coherence
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraphs “Phase, path and coherence” and “The Michelson interferometer”
c-om: 2*pi/(dayH*3600)
c-om6: 2*pi/(dayH*3600)*1e6
c-ph: 8*pi*25*om/(1.55e-6*3e8)*1e6
c-rl: 4*1*(2*pi/(dayH*3600))/(633e-9*4)
---
## Without a compass {#bussola}

On the plain around {{colonia}} the rovers travel for tens of kilometres between the telescopes of the interferometer, the mine and the fields of panels, often at night. The planet has no magnetic field of any use for a compass, and the colony does not yet have a network of navigation satellites. The rovers find their way with a fibre-optic gyroscope, a box the size of a book that measures the rotations of the vehicle and, when it is still, the rotation of the planet too. At the Mois station Galina Petrova calibrates them before every season, and she shows Nicolò Arena what the inside is like.

## Two beams in the same coil {#bobina}

Inside the box there is a coil wound with a kilometre of optical fibre as thin as a hair, on a cylinder ten centimetres in diameter. A laser at 1550 nanometres sends its light into a splitter that divides it into two beams, fed into the two ends of the fibre: one beam travels round the coil clockwise, the other anticlockwise. On leaving, the two beams recombine at the same splitter and reach a detector. Since they travel through exactly the same fibre, their paths are equal, and if the coil is still they arrive in phase.

## The Sagnac effect {#sagnac}

If the coil rotates, the symmetry is broken. While the light goes round once, the arrival point of the fibre has moved a little in the direction of the rotation. The beam that goes round the same way as the coil has to chase it and travels a little further; the one that goes the opposite way moves towards it and travels a little less. The time difference between the two, for a ring that encloses an area $A$ and rotates with angular velocity $\Omega$, is

$$\Delta t = \frac{4A\Omega}{c^2},$$

and the corresponding phase difference, for light of wavelength $\lambda$,

$$\Delta\varphi = \frac{8\pi A\Omega}{\lambda c}.$$

With many turns the effective area is the sum of the areas of all the turns, and the effect is multiplied. The French physicist Georges Sagnac demonstrated it in 1913 with an interferometer on a rotating platform.

## How large the effect is {#quanto}

Galina’s coil has about three thousand turns ten centimetres in diameter, with a total effective area of about twenty-five square metres. The planet rotates with an angular velocity of about {{om6|0}} millionths of a radian per second. A coil at rest on the ground, with its axis parallel to the axis of the planet, builds up through the rotation of the planet alone a phase difference of about {{ph|0}} millionths of a radian: a minute fraction of a fringe, less than a ten-thousandth. The electronics of the gyroscope modulate the phase of the beams and compare the two outputs with a sensitivity of a ten-millionth of a radian, and measure the rotation of the planet without difficulty.

A rover turning slowly, at one degree per second, rotates more than a hundred times faster than the planet, and produces a proportionally larger phase difference.

## Finding north {#nord}

The rotation of the planet also serves for orientation. With the rover at rest, the gyroscope measures the rotation of the planet along its own axis; by turning the box, or by using three gyroscopes on three perpendicular axes, the computer finds the direction in which the measured rotation is greatest, which is the direction of the planet’s axis, and from there geographical north. It is a compass that works without magnets, exploiting the geometry of light and the rotation of the world. Once north has been found, the gyroscope follows every turn of the rover and, combined with the odometer on the wheels, works out its route.

## The ring of light {#anello}

Beside the coil, Galina keeps a second type of gyroscope, older and still used on aircraft: the ring laser gyroscope. Here light goes round a ring closed by mirrors, a triangle or a square, which contains the active medium of a laser. The laser oscillates in both directions at once, and each wave must fit a whole number of wavelengths into the circuit. When the ring rotates, the circuit is a little longer for the wave that follows the rotation and a little shorter for the other, and the two waves oscillate at slightly different frequencies. The difference is

$$\Delta f = \frac{4A\Omega}{\lambda P},$$

where $P$ is the perimeter of the ring. If a little light is let out and the two waves are superimposed, fringes are obtained that run by at the frequency $\Delta f$, and to count them is to measure the rotation.

A square ring one metre on a side, with light of 633 nanometres, at rest at the pole of the planet, would count about {{rl|0}} fringes per second. On Earth the square ring four metres on a side at the geodetic observatory of Wettzell, in Germany, counts about 348 per second for Earth’s rotation, and records its small variations. Small rings have a defect: at slow rotations the light scattered by the mirrors couples the two waves, which end up oscillating at the same frequency, and the ring goes blind. On aircraft this is avoided by making the ring vibrate continually back and forth, so that the apparent rotation always stays outside the blind zone.

## Earth’s rotation measured with light {#terra}

In 1925 Albert Michelson, with Henry Gale and Fred Pearson, built in Illinois an enormous Sagnac interferometer: a rectangle of vacuum pipes more than six hundred metres long and more than three hundred wide, in which two beams of light went round in opposite directions. The shift of the fringes due to Earth’s rotation, about a quarter of a fringe, was measured and matched the prediction. Today ring laser and fibre-optic gyroscopes guide aircraft, ships, submarines and spacecraft, and the large laser rings buried in geophysical observatories measure the small variations of Earth’s rotation and the rotations of the ground during earthquakes.

## The calibration {#taratura}

Galina calibrates the colony’s gyroscopes by mounting them on a turntable that rotates at known speeds, measured with an optical encoder, and comparing the measured phase difference with the one predicted by the formula. The Mois station is the right place: its floor rests on the rock and is far from the vibrations of the village. The most insidious error is the slow drift of the reading with the coil at rest, due to variations in the temperature of the fibre, which lengthen differently the parts of the coil travelled by the two beams at different moments: this is why the coils are wound in symmetrical patterns and enclosed in containers kept at constant temperature.

## Summary {#riassunto}

A fibre-optic gyroscope sends two beams of light in opposite directions through the same coil and recombines them. If the coil rotates, the beam that follows the rotation travels further than the opposite one, with a time difference $4A\Omega/c^2$ and a phase difference $8\pi A\Omega/(\lambda c)$, multiplied by the number of turns: it is the Sagnac effect, of 1913. With twenty-five square metres of effective area, the rotation of the planet alone gives about {{ph|0}} µrad, measurable with modern electronics. The gyroscope finds north by looking for the direction of greatest rotation and follows the turns of the rovers. In 1925 Michelson measured Earth’s rotation with a Sagnac interferometer more than six hundred metres long.

## Check questions {#controllo}

::: esercizio The area of the coil [base]
A kilometre of fibre wound on a cylinder 10 cm in diameter: how many turns are obtained and what is the effective area?
>>> soluzione
Each turn is $\pi \times 0.10 \approx 0.314$ m long, so there are about 3180 turns; each encloses $\pi \times 0.05^2 \approx 7.9 \times 10^{-3}$ m², in all about 25 m².
:::

::: esercizio The turn of the rover [medio]
What phase difference does the 25 m² coil produce with light of 1550 nm, if the rover turns at one degree per second?
>>> soluzione
$\Omega = 0.0175$ rad/s and $\Delta\varphi = 8\pi \times 25 \times 0.0175/(1.55 \times 10^{-6} \times 3.00 \times 10^{8}) \approx 0.024$ rad.
:::

::: esercizio The time difference [medio]
For a single ring of 1 m² rotating at Earth’s angular velocity, $7.3 \times 10^{-5}$ rad/s, what is the time difference between the two beams?
>>> soluzione
$\Delta t = 4 \times 1 \times 7.3 \times 10^{-5}/(3.00 \times 10^{8})^2 \approx 3.2 \times 10^{-21}$ s.
:::
