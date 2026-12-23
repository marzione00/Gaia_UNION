---
id: m05
titolo: The discs of Ripa
sottotitolo: Experiment in the shed of the abandoned greenhouses of Ripa, where a student uses as gratings the old optical discs from the archive of the first expedition, measures with a red laser pointer the spacing of their tracks and then, with a disc of known spacing, obtains the wavelength of a violet laser whose characteristics nobody remembered
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre-abbandonate
concetti: diffraction gratings; resolving power of a grating
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraphs “Diffraction gratings” and “An experiment: a CD as a grating”; the measurements of the experiment are invented
---
## The discs of the archive {#archivio}

When {{colonia}} moved its crops into new modules, the Ripa greenhouses were emptied, and their tool shed became a store. Among the crates is the archive of the first expedition: hundreds of optical discs, CDs and DVDs onto which the data of the first measurements had been copied. Many can no longer be read, and Ludovica Ferrandi suggests to Ettore Valsecchi that they use them in another way. The spiral track on which the data of a disc are recorded has a constant spacing: neighbouring turns form, over every small stretch, a series of parallel, equally spaced grooves. An optical disc is a reflection grating.

## Setting up {#montaggio}

Ettore fixes a disc upright, with the readable face towards the laser, and points a red 650-nanometre laser perpendicularly at the surface, near the edge, so that the reflection goes back onto the laser. In front of the disc, parallel to it, he sets up a white cardboard screen with a hole at the centre, through which the beam passes. At the sides of the hole two bright spots appear, the first orders, and with the CD two spots further out, the second orders. Ettore measures with a rule the distance $L$ between the disc and the screen and the distance $x$ between the hole and the centre of a spot. The diffraction angle is obtained from $\tan\theta = x/L$, and the spacing of the track from the grating equation,

$$d = \frac{m\lambda}{\sin\theta}.$$

He works in half-light, with a class 2 pointer, and observes only the spots on the screen, never the beam or its direct reflections.

## The measurements {#misure}

| Disc | Laser (nm) | Order | $L$ (cm) | $x$ (cm) | $\theta$ | $d$ (nm) |
|---|---|---|---|---|---|---|
| CD | 650 | 1 | 25.0 | 11.2 | 24.1° | 1590 |
| CD | 650 | 2 | 25.0 | 35.4 | 54.8° | 1591 |
| DVD | 650 | 1 | 10.0 | 18.4 | 61.5° | 740 |
| DVD | 532 | 1 | 10.0 | 10.35 | 46.0° | 740 |

The CD has a spacing of about 1.59 micrometres, the DVD one of about 0.74 micrometres, in agreement with the standard values of the two formats, 1.6 and 0.74 micrometres. The first and the second order of the CD give the same spacing, good proof that the two spots really are orders of the same grating. With the DVD the red laser gives only the first order: the second would require $\sin\theta = 2 \times 650/740 > 1$, and is missing. The green laser, with a shorter wavelength, falls at a smaller angle, and confirms the spacing found with the red one.

## The laser without a label {#viola}

In the crate there is also a small violet laser, without a label. Ettore uses it with the DVD, whose spacing he now knows, and turns the method round: from the position of the first order he obtains the wavelength. With the screen at 10.0 centimetres the violet spot falls 6.55 centimetres from the hole, at an angle of about 33.2 degrees, and

$$\lambda = d\sin\theta = 740 \times \sin 33.2° \approx 405\ \text{nm}.$$

It is the wavelength of the lasers of Blu-ray players. Ettore also tries a Blu-ray disc from the archive, and the screen stays dark at the sides of the hole, both with the red and with the violet: its track has a spacing of about 0.32 micrometres, shorter than both wavelengths, and the grating equation has no solutions with $m = 1$.

## The uncertainty {#incertezza}

Ettore assesses the uncertainty of his measurements. The distances $x$ and $L$ are read to a millimetre. The effect of that error on the spacing depends on the angle: the relative change in $\sin\theta$ is $\cos^2\theta\,(\Delta x/x - \Delta L/L)$, and the factor $\cos^2\theta$ becomes small for large angles. In the measurement of the CD in the first order, with an angle of 24 degrees, a millimetre in each distance weighs at most about 1.1 per cent; in the measurement of the DVD with the red laser, at 61 degrees, only 0.35 per cent. Large angles therefore give more precise measurements, as long as the distance of the hole from the centre of the spot is measured well. For the violet laser, at 33 degrees, the uncertainty reaches about 1.8 per cent, because the distance $x$ is small: the wavelength is $405 \pm 7$ nanometres.

## A poor man’s grating {#potere}

An optical disc is a modest grating. The laser beam, a couple of millimetres wide, lights about 2700 turns on the DVD: in the first order the resolving power is about 2700, and it would separate two wavelengths a quarter of a nanometre apart around 650. It is enough to distinguish the two yellow lines of sodium, but it is a very long way from the gratings of spectrographs. By widening the beam with a lens Ettore could light more turns and increase the resolving power, but the track of a disc is a spiral, and over a wide stretch the turns stop being parallel.

Finally Ettore observes the CD in the white light of a lamp. The surface lights up with coloured strips that change when he tilts the disc: each colour is diffracted at a different angle, and the disc is a pocket spectroscope.

## Summary {#riassunto}

The spiral track of an optical disc is a reflection grating. By measuring with a laser of known wavelength the position of the orders on a screen parallel to the disc, with $\tan\theta = x/L$ and $d = m\lambda/\sin\theta$, Ettore finds a spacing of 1.59 µm for the CD and of 0.74 µm for the DVD. With the DVD as a reference he obtains the wavelength of an unknown violet laser, $405 \pm 7$ nm. A Blu-ray disc, with a spacing of 0.32 µm, has no first orders with these wavelengths. Large angles reduce the effect of reading errors. With a two-millimetre beam the resolving power of the disc is a few thousand.

## Check questions {#controllo}

::: esercizio The CD with green [base]
At what angle does the first order of the CD, of spacing 1.59 µm, fall with the green laser of 532 nm?
>>> soluzione
$\sin\theta = 532/1590 \approx 0.335$, so $\theta \approx 19.5°$.
:::

::: esercizio How many orders [medio]
How many orders, on each side, does the CD give with the violet laser of 405 nm?
>>> soluzione
We need $m \le d/\lambda = 1590/405 \approx 3.9$, so three orders on each side.
:::

::: esercizio The widened beam [avanzato]
Ettore widens the red beam to 6 mm on the CD. What resolving power does he obtain in the second order, and what difference in wavelength does it distinguish around 650 nm?
>>> soluzione
The beam lights about $6/1.59 \times 10^{-3} \approx 3800$ turns, and in the second order $R = 2 \times 3800 \approx 7500$, so $\Delta\lambda \approx 650/7500 \approx 0.09$ nm.
:::

::: esercizio The DVD with violet [medio]
At what angle does the first order of the DVD, of spacing 0.74 µm, fall with the violet laser of 405 nm, and at what distance from the hole on a screen at 10.0 cm?
>>> soluzione
$\sin\theta = 405/740 \approx 0.547$, $\theta \approx 33.2°$, and $x = 10.0 \times \tan 33.2° \approx 6.5$ cm, as in Ettore’s measurement.
:::
