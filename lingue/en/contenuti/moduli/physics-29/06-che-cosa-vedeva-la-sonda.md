---
id: m06
titolo: What the probe could see
sottotitolo: Estimate made on the rim of the Gisil crater, where the base wants to know whether the old images of the orbiting probe show the tracks of the rovers of the first expedition, to calculate the smallest detail that a telescope in orbit distinguishes on the ground, the speed at which the ground runs by beneath it and the exposure time that does not blur the image, and to turn the problem round by looking at the probe from the telescope of the base
tipo: stima
livello: applica
minuti: 35
luogo: raro:cratere
concetti: Rayleigh criterion; resolution of the eye and of instruments; sampling and pixels
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraphs “The Rayleigh criterion” and “Pixels and sampling”
c-gm: g*(R*1000)^2
c-vo: sqrt(gm/((R+250)*1000))
c-vg: sqrt(gm/((R+250)*1000))*R/(R+250)
c-to: 2*pi*(R+250)*1000/sqrt(gm/((R+250)*1000))/60
c-tx: 0.67/(sqrt(gm/((R+250)*1000))*R/(R+250))*1e6
---
## The Gisil crater {#cratere}

The Gisil crater is a basin three kilometres wide, with a flat floor covered in dark dust, a few hours by rover from {{colonia}}. The logs of the first expedition say that its rovers crossed it several times, and that their wheels left on the floor two pale ruts, a metre eighty apart. Ludovica Ferrandi and Ettore Valsecchi stop on the rim with a question: are the images of the probe that the expedition put into orbit, kept in the archive, sharp enough to show those tracks? Before looking for them among thousands of photographs, it is worth estimating whether they can be there.

## The smallest detail {#dettaglio}

The probe orbited at an altitude of about 250 kilometres, and its camera looked at the ground through a telescope 25 centimetres in diameter. The finest detail that an aperture of diameter $D$ distinguishes is an angle of about $1.22\lambda/D$, and at a distance $h$ it corresponds to a length

$$s \approx 1.22\,\frac{\lambda h}{D} = 1.22 \times \frac{550 \times 10^{-9} \times 2.5 \times 10^{5}}{0.25} \approx 0.67\ \text{m}.$$

Two ruts a metre eighty apart are almost three times further apart than this limit, and the probe’s telescope separated them. Each rut on its own, some thirty centimetres wide, was narrower than the limit; but a thin, pale line on a dark floor stays visible even when its width escapes measurement, and the probe could record the ruts as two lines, without showing their true width. A stationary rover, three metres long, appeared as a patch of four or five resolution elements.

## The camera’s pixels {#pixel}

The telescope separates details of 67 centimetres only if the camera samples them closely enough. According to the Nyquist criterion, each pixel projected onto the ground should cover at most half of $\lambda h/D$, that is about 27 centimetres. The logs say that the probe’s pixels covered 40 centimetres: the image was undersampled, and two lines a metre eighty apart fell in pixels four or five positions apart. The tracks ought to have been visible all the same, with slightly jagged outlines. Ludovica explains to Ettore that the designers’ choice had its reasons. Smaller pixels would have covered, with the same sensor, a narrower strip of ground, and the probe would have taken more orbits to photograph the whole planet; each would also have gathered less light, and there would have been more data to transmit to the ground, along a radio link of limited capacity. Forty centimetres was a compromise between sharpness, coverage and amount of data, and a compromise of this type is found in almost all space cameras.

## The running ground {#corsa}

There remains a problem that diffraction alone ignores. A satellite at an altitude of 250 kilometres goes round the planet at a speed fixed by gravity: with the radius and the gravity of {{pianeta}} the orbital speed is about {{vo|0}} metres per second, and one revolution takes about {{to|0}} minutes. The point of the ground beneath the probe runs by at about {{vg|0}} metres per second. For the image not to be blurred, during the exposure the ground must move by less than one resolution element, 67 centimetres, and the exposure must last less than about {{tx|0}} microseconds. So short a time gathers extremely little light. Orbital cameras solve the problem with scanning sensors, which move the charges gathered along the rows of the sensor at the same speed at which the image of the ground runs by, and so accumulate the light of many rows without blurring.

## The light available {#luce}

The floor of the crater reflects little light, because the dust is dark, and the star, being distant, gives the ground less light than the Sun does on Earth. Ettore estimates that, with a 25-centimetre telescope and an exposure of a hundred microseconds, each pixel gathers about a hundred photons: enough for a good image if the sensor accumulates about a hundred rows. The estimate is rough, and serves only to establish that the search is worthwhile. The next day Ludovica finds in the archive an image of the crater with two thin, parallel lines crossing it from side to side.

## What the eye sees from the rim {#occhio}

Before going back to the base, Ettore tries to answer a simpler question: from the rim of the crater, with the naked eye, would the tracks on the floor be visible? The centre of the crater is a kilometre and a half away. The eye separates in practice about one arcminute, that is $2.9 \times 10^{-4}$ radians, which at a kilometre and a half correspond to about 44 centimetres. The two ruts of a rover, a metre eighty apart, would therefore be separated, as two thin lines. The helmet, though, adds a visor, which scatters light a little, and the floor of the crater is dark: Ettore looks for a long time and sees nothing. With the rover’s binoculars, which magnify ten times, the tracks appear at once, two pale threads on the dust. The same calculation, repeated for the probe, explains why a small telescope in orbit sees details that an eye on the rim of the crater struggles to pick out: the ratio between the diameter and the distance is more favourable.

## The reversed problem {#rovescio}

Ettore wonders what the telescope of the base, with its mirror of a metre twenty, would see when looking at a probe in orbit at 250 kilometres. The Rayleigh limit at 550 nanometres is about $0.115''$, that is $5.6 \times 10^{-7}$ radians; at 250 kilometres this corresponds to about 14 centimetres. A probe two metres long would appear as a figure of some fifteen resolution elements, and its solar panels would be recognisable. On Earth the turbulence of the air makes these images difficult without adaptive optics; on the planet the telescope reaches its limit. The real difficulty would be tracking the probe, which crosses the sky from one horizon to the other in about ten minutes.

## Summary {#riassunto}

A 25 cm telescope in orbit at 250 km distinguishes on the ground details of about $1.22\lambda h/D \approx 0.67$ m: it separates the two ruts of a rover, 1.8 m apart, and records as lines even ruts narrower than the limit. By the Nyquist criterion the pixels should cover about 27 cm, and the probe’s 40 cm undersampled the image a little. With the gravity of the planet the probe runs at thousands of metres per second, and an exposure longer than about a hundred microseconds blurs the image: scanning sensors accumulate light by following the movement. From the ground, the 1.2 m telescope of the base would see a probe at 250 km with details of about 14 cm.

## Check questions {#controllo}

::: esercizio The smaller telescope [base]
What detail would a 10 cm telescope distinguish on the ground, from the same altitude?
>>> soluzione
$s \approx 1.22 \times 550 \times 10^{-9} \times 2.5 \times 10^{5}/0.10 \approx 1.7$ m: the two ruts, 1.8 m apart, could only just be told apart.
:::

::: esercizio In the near infrared [medio]
The probe also had a channel at 1.1 µm with the same telescope. What detail did it distinguish, and what pixels on the ground would have been needed for the Nyquist criterion?
>>> soluzione
$s \approx 1.22 \times 1.1 \times 10^{-6} \times 2.5 \times 10^{5}/0.25 \approx 1.3$ m, and the pixels would have had to cover at most $\lambda h/(2D) = 0.55$ m.
:::

::: esercizio The lower probe [avanzato]
If the probe went down to 125 km, how would the detail on the ground and the longest exposure time change, neglecting the small increase in speed?
>>> soluzione
The detail is halved, to about 0.34 m, and with the same ground speed the longest exposure time is halved too, because the ground must move by less than a resolution element that is now smaller.
:::

::: esercizio The rover’s binoculars [medio]
The rover’s binoculars have 50 mm objectives. What detail do they distinguish, by diffraction, on the floor of the crater at 1.5 km?
>>> soluzione
$1.22 \times 550 \times 10^{-9}/0.050 \approx 1.3 \times 10^{-5}$ rad, which at 1500 m corresponds to about 2 cm: the practical limit is set by the magnification and by the eye, while the optics alone would do much better.
:::
