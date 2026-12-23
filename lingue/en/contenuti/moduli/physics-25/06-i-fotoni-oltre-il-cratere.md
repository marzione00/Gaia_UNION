---
id: m06
titolo: The photons beyond the crater
sottotitolo: Estimate made on the rim of a crater twelve kilometres wide, where a student and an engineer count with a recovered detector the photons arriving from the lamp of a signal on the opposite rim, calculate how many enter the eye, how far away the lamp would remain visible and how many photons a small laser emits every second
tipo: stima
livello: applica
minuti: 30
luogo: raro:cratere
concetti: energy and momentum of the photon; black-body radiation and Planck's hypothesis; wave function and probability
fonti: Book of the galaxy, chapter “Photons and quantised energy”, paragraph “The crisis of classical physics and the birth of quanta”, with the section “Photoelectric effect: the discrete energy of radiation”, and paragraph “Scales and parameters that choose the model”
c-hp: pPa/100
c-bu: 12000^2/(8*R*1000)
---
## The lamp on the opposite rim {#lampada}

The Terqua crater is about twelve kilometres wide, and its rims rise a few hundred metres above the floor. On the eastern rim {{colonia}} has planted a signal for vehicles crossing the plain: an amber lamp on a post, which emits in all directions about half a watt of light at 590 nanometres. On the western rim, in the long night of the planet, Ottavia Carrara and Hye-jin Yoon set up a single-photon detector recovered from an old instrument of the observatory. In front of the detector they put a lens two and a half centimetres in diameter and a filter that lets through only light close to 590 nanometres. Ottavia’s question is simple: how many photons from the lamp get this far every second?

## How many photons the lamp emits {#emessi}

A photon of 590 nanometres carries an energy

$$E = \frac{hc}{\lambda} = \frac{1240\ \text{eV·nm}}{590\ \text{nm}} \approx 2.10\ \text{eV} \approx 3.4 \times 10^{-19}\ \text{J}.$$

Half a watt is half a joule per second, and so the lamp emits about

$$N = \frac{0.5\ \text{J/s}}{3.4 \times 10^{-19}\ \text{J}} \approx 1.5 \times 10^{18}$$

photons per second. The number is enormous, and explains why in everyday life light seems a continuous flow: the single packets are too small and too numerous to be noticed.

## How many reach the detector {#arrivati}

At twelve kilometres, the photons emitted in all directions are spread over a sphere with a surface of $4\pi r^2 \approx 1.8 \times 10^{9}$ square metres. Each square metre receives about $8 \times 10^{8}$ of them per second. The lens, with a surface of about $5 \times 10^{-4}$ square metres, gathers about $4 \times 10^{5}$ of them per second.

The air of the planet, at about {{hp|0}} hectopascals, is so thin that along twelve kilometres it scatters only a few per cent of them. The filter, however, lets through about half, and the detector records about half of the photons that hit it. Ottavia therefore expects about a hundred thousand counts per second, and the counter does indeed show a number of that order.

The curvature of the planet is irrelevant here. Along the chord of twelve kilometres between the two rims, the ground of the floor rises at the centre by about {{bu|1}} metres relative to a flat surface, a negligible amount compared with the height of the rims.

## Light that crumbles {#sbriciola}

Hye-jin suggests reducing the light by covering the lens with a sheet that has a hole of one millimetre in it. The collecting surface goes down by a factor of about six hundred, and the expected counts go down to a little over a hundred per second. The counter, connected to a loudspeaker, now gives out a series of irregular clicks. The intervals between one click and the next are random: sometimes two clicks almost together, sometimes a long pause. This is how photons arrive when they are few, one at a time, at instants that can be predicted only on average.

The detector also produces a few hundred counts per second in complete darkness, because of the thermal agitation of its electrons. Covering and uncovering the hole, Ottavia sees the number of clicks change only a little: the signal from the lamp is by now comparable to the noise, and to pick it out she would have to count for several seconds and subtract the average of the dark.

## The noise of the counts {#rumore}

Ottavia decides to count instead of listening. With the hole uncovered the counter shows about 4600 counts in ten seconds; with the hole covered, about 3000. When events arrive at random and independently of each other, their number in an interval fluctuates around the mean by about its square root: for 3000 counts the typical fluctuation is about fifty, for 4600 about seventy. The difference between the two measurements, about 1600 counts, is almost twenty times their combined uncertainty, and the lamp is detected beyond doubt. What the ear struggles to distinguish, a counter settles in a few seconds.

The square-root rule holds for every photon detector, from film to the sensor of a camera. To measure an intensity with a relative error of one per cent at least ten thousand photons are needed, and this is why telescopes that study faint objects collect light for hours. Mireille Fontaine, at the observatory, often repeats that an astronomical image is a count, and that its quality is measured in photons collected.

## How many enter the eye {#occhio}

The pupil of an eye adapted to the dark has a diameter of about seven millimetres, that is a surface of about $4 \times 10^{-5}$ square metres. From the lamp twelve kilometres away about thirty thousand photons enter the eye every second. A star just visible to the naked eye, of the sixth magnitude, brings to the eye about a thousand or a few thousand per second. The lamp is therefore clearly visible, and would remain so up to a distance three or four times as great, that is up to forty kilometres, provided that no high ground came in between.

Only some of the photons that enter the pupil are really absorbed by the retina: many are reflected or absorbed before they get there, and only a fraction hits a visual pigment. The eye, sensitive as it is, remains a less efficient detector than Ottavia’s.

## The photons of a laser {#laser}

Hye-jin has with her the green pointer that she uses to align instruments, a one-milliwatt laser at 532 nanometres. Its photons have an energy of about 2.33 electronvolts, that is $3.7 \times 10^{-19}$ joules, and the laser emits about $2.7 \times 10^{15}$ of them per second. It is less than one five-hundredth of the photons of the lamp, but concentrated in a beam of a few millimetres instead of spread over all directions. This is why the laser, weak as it is, is dangerous for the eye if one looks straight into it.

## Summary {#riassunto}

A lamp that emits half a watt of amber light produces about $1.5 \times 10^{18}$ photons per second. At twelve kilometres a lens of two and a half centimetres gathers hundreds of thousands of them per second, and a single-photon detector counts about a hundred thousand. When the aperture is reduced, the photons arrive one at a time at random instants, until the signal merges with the thermal counts of the detector. Thirty thousand photons per second enter the eye, many more than the thousand or so of a star just visible, and the lamp would remain visible up to about forty kilometres. A one-milliwatt laser emits fewer photons than the lamp, but all in the same narrow beam.

## Check questions {#controllo}

::: esercizio The red photons [base]
How many photons per second does a lamp that produces half a watt of red light at 650 nm emit?
>>> soluzione
$E = 1240/650 \approx 1.91$ eV $= 3.06 \times 10^{-19}$ J, and $N = 0.5/3.06 \times 10^{-19} \approx 1.6 \times 10^{18}$ per second: a little more than with amber light, because each red photon carries less energy.
:::

::: esercizio Twice the distance [base]
How many counts per second would the whole lens give if the lamp were 24 km away?
>>> soluzione
The flux goes down as $1/r^2$, so to a quarter: about twenty-five thousand counts per second.
:::

::: esercizio The limit of visibility [medio]
Assuming that a point source is visible when it brings at least three thousand photons per second into the pupil, at what distance does the lamp stop being visible?
>>> soluzione
The photons in the pupil go down as $1/r^2$: from thirty thousand to three thousand takes a distance $\sqrt{10} \approx 3.2$ times as great, that is about 38 km.
:::

::: esercizio The distant pointer [avanzato]
The beam of the green laser widens by an angle of about one milliradian. At twelve kilometres, how many photons per second would enter the pupil of someone looking at it from the other rim?
>>> soluzione
The beam has a diameter of about 12 m, that is a surface of about 113 m². Into the pupil of $4 \times 10^{-5}$ m² there enter about $2.7 \times 10^{15} \times 4 \times 10^{-5}/113 \approx 10^{9}$ photons per second, tens of thousands of times more than from the lamp.
:::
