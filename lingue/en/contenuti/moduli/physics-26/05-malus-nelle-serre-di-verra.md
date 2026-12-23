---
id: m05
titolo: Malus in the Verra greenhouses
sottotitolo: Experiment in the dark room of the abandoned greenhouses of Verra, where a student checks Malus’s law with the screen of a phone, a polarised lens and a second phone that acts as a light meter, compares the light of the screen with that of a lamp and then, through the broken roof, discovers that the planet’s sky is polarised too
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre-abbandonate
concetti: polarisation; Malus's law; intensity and Poynting vector
fonti: Book of the galaxy, chapter “Electromagnetic waves and light pressure”, paragraphs “Polarisation” and “An experiment: Malus’s law with a phone screen”; the measured values are invented
---
## The pump room {#sala}

The Verra greenhouses were abandoned when {{colonia}} built the new greenhouses on the coast. Under the domes, by now opaque with dust, there is a pump room without windows, which can be made completely dark by closing a door. Benedetta Ruggeri takes there an old phone with a liquid crystal screen, a second phone with an application that reads the brightness sensor, a lens from a pair of polarised sunglasses, a paper protractor and a notebook.

## The idea {#idea}

A liquid crystal screen emits linearly polarised light: behind the layer of crystals there is a polariser, and the light that leaves the screen oscillates in a precise direction. A polarised lens, placed in front of the screen and rotated, lets through the component of the field along its own axis. If Malus’s law is right, the transmitted intensity must follow $\cos^2\theta$, where $\theta$ is the angle between the direction of polarisation of the screen and the axis of the lens.

## The procedure {#procedimento}

Benedetta shows on the screen a uniform white image at maximum brightness and stands it upright against a crate. Thirty centimetres away she sets up the second phone, with its light sensor facing the screen, and fixes the lens in front of the sensor with a ring of adhesive tape that lets her rotate it. First she looks by eye for the position in which the screen, seen through the lens, is brightest, and marks it as zero degrees. Then she rotates the lens in steps of fifteen degrees up to ninety, waiting each time for the reading to settle.

She makes three control measurements: with the screen off, for the background due to the light that leaks round the door and to the sensor itself; without the lens, for the total light of the screen; and with the screen replaced by a small incandescent lamp.

## The data {#dati}

The background, with the screen off, is 6 lux. Without the lens the sensor reads 448 lux.

| Angle | Reading (lx) | Reading minus background (lx) | Fraction | $\cos^2\theta$ |
|---|---|---|---|---|
| 0° | 412 | 406 | 1.000 | 1.000 |
| 15° | 386 | 380 | 0.936 | 0.933 |
| 30° | 310 | 304 | 0.749 | 0.750 |
| 45° | 210 | 204 | 0.502 | 0.500 |
| 60° | 110 | 104 | 0.256 | 0.250 |
| 75° | 36 | 30 | 0.074 | 0.067 |
| 90° | 11 | 5 | 0.012 | 0.000 |

The fractions follow Malus’s law to within one hundredth up to sixty degrees. Near ninety degrees the measurements stay a little above the curve: the lens lets through about one per cent of the light even when it is crossed with the screen, because no real polariser stops the field perpendicular to its axis completely.

## The uncertainty in the angle {#incertezza}

Benedetta wonders how much errors in the angle matter. She found the zero by eye, and an error of a few degrees is easy to make. Malus’s law is flat near zero and near ninety degrees and steep halfway: the derivative of $\cos^2\theta$ with respect to the angle is $-\sin 2\theta$, zero at the ends and largest at 45 degrees, where an error of one degree, that is 0.017 radians, changes the fraction by about 0.017. To estimate the zero precisely it is therefore best to look for the minimum, sharper than the maximum, and then to use the measurements at 45 degrees, the most sensitive, to check the alignment. Benedetta repeats the series after shifting the zero by three degrees: the fractions at 30, 45 and 60 degrees change by about five hundredths, much more than the deviations from the law in the first series, and her first choice of zero turns out to be the right one.

## The lens and the lamp {#lampada}

In the best position the lens transmits 406 of the 442 lux that the screen sends to the sensor, net of the background: about 92%. The rest is lost to absorption in the lens, to reflections at its surfaces and to the small part of the screen’s light that is not polarised.

With the incandescent lamp, the reading hardly changes as the lens is rotated, and the light transmitted is about 45% of that without the lens. The lamp emits unpolarised light, of which the lens transmits on average half at every angle; reduced further by the losses of the lens, a little less than half of it arrives. The comparison distinguishes without ambiguity a polarised source from one that is not.

## The sky through the broken roof {#cielo}

Part of the roof of the greenhouses has collapsed, and the sky can be seen from there. Benedetta, without ever looking at the star, points the phone with the lens at a region of sky ninety degrees from the star and rotates the lens. The brightness changes by a factor of almost five between the best position and the worst. The light of the sky is polarised, because the molecules of the air scatter the light of the star by making their electrons oscillate perpendicularly to the direction from which the light arrives, and an oscillating electron does not radiate along its own direction of oscillation. When we look at right angles to the star, the scattered light keeps only the component of the field perpendicular to the plane containing the star, the molecule and the observer.

In the thin air of the planet light that has been scattered several times, which mixes the directions, is less abundant than on Earth, and Benedetta expects a higher degree of polarisation than on Earth. With a ratio of five between the maximum and the minimum, the degree of polarisation $(I_{\max} - I_{\min})/(I_{\max} + I_{\min})$ is about two thirds.

## A surprise with another phone {#sorpresa}

Benedetta also tries with her own, more recent phone. The screen stays bright at every angle of the lens. Joaquín Paredes later explains to her that some manufacturers add over the screen a layer that turns linear polarisation into circular, precisely so that the screen can still be read through sunglasses. Circularly polarised light has a rotating field, and a linear polariser transmits half of it at any angle.

## Summary {#riassunto}

The liquid crystal screen emits polarised light, and the light transmitted by a rotated polarised lens follows Malus’s law to within one hundredth up to sixty degrees; near ninety degrees the lens lets about one per cent leak through. In the best position the lens transmits about 92% of the light of the screen, while of an incandescent lamp it transmits about 45% at every angle. The sky ninety degrees from the star is polarised to about two thirds. Some screens emit circularly polarised light, which a linear polariser halves at every angle.

## Check questions {#controllo}

::: esercizio The prediction at 20° [base]
What reading, net of the background, do you expect at 20°?
>>> soluzione
$406 \times \cos^2 20° = 406 \times 0.883 \approx 358$ lx.
:::

::: esercizio The forgotten background [medio]
If Benedetta had forgotten to subtract the background, what fraction would she have calculated at 60°, and how far would it have strayed from the law?
>>> soluzione
$110/412 \approx 0.267$ instead of 0.250: almost two hundredths too much, a small but systematic error, which near 90° becomes large compared with the measured values.
:::

::: esercizio The degree of the sky [medio]
In another region of the sky the maximum is 300 lx and the minimum 180 lx. What is the degree of polarisation?
>>> soluzione
$(300 - 180)/(300 + 180) = 0.25$.
:::

::: esercizio Extinction [avanzato]
With a lens that transmits 92% of the light along its axis and about 1% of the perpendicular light, what fraction of linearly polarised light should it transmit at 45°?
>>> soluzione
Each of the two components has half the intensity: $0.5 \times 0.92 + 0.5 \times 0.01 \approx 0.465$ of the light without the lens, that is about half of the maximum transmission.
:::

::: esercizio The shifted zero [medio]
If the zero were wrong by 3°, what fraction would Benedetta measure at the position marked as 45°, which is really at 48°?
>>> soluzione
$\cos^2 48° \approx 0.448$ instead of 0.500: about five hundredths less.
:::
