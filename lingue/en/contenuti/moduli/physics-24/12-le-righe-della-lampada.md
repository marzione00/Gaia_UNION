---
id: m12
titolo: The lines of the lamp
sottotitolo: Data from the laboratory notebook kept at the camp of the first expedition, with the angles at which a diffraction grating disperses the coloured lines of a mercury vapour lamp, and an analysis of the wavelengths obtained from them, of the second order that confirms the measurement and of the pair of yellow lines that the grating manages to separate
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: interference and diffraction; electromagnetic waves; reflection, refraction and Fermat's principle
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraph “Physical optics: interference, coherence and diffraction” and activity “Diffraction and measurement of the wavelength”; the data of the notebook are invented, the reference wavelengths of mercury are those of the spectroscopic tables
---
## The spectroscope notebook {#quaderno}

At the camp of the first expedition, in the hut that serves as an archive, there is the spectroscope that the first settlers used to analyse the light of the star and that of the greenhouse lamps. It is a graduated circle with a rotating telescope, a tube that brings the light through a narrow slit and, at the centre, a diffraction grating: a small glass plate on which 600 parallel lines per millimetre are engraved. Before every campaign of measurements the expedition calibrated the instrument with a mercury vapour lamp, whose coloured lines have wavelengths known with great precision. Tommaso Rizzi has found the notebook of one of those calibrations and wants to repeat the analysis.

## The grating {#reticolo}

Each line engraved on the glass behaves like a source of waves. In a direction that makes the angle $\theta$ with the direction in which the light arrives, the waves from two neighbouring lines, a distance $d$ apart, cover paths that differ by $d\sin\theta$. When that difference is a whole number of wavelengths, the waves from all the lines arrive in phase and reinforce each other: in that direction a bright line appears. The condition is

$$d\sin\theta = m\lambda, \qquad m = 1, 2, 3, \dots$$

and $m$ is called the order. Each colour has its own direction: the grating separates light into its components like a prism, but at an angle that can be calculated exactly. With 600 lines per millimetre, $d = 1/600$ mm $\approx 1.667$ µm.

## The data {#dati}

| Line | Colour | Angle in the first order |
|---|---|---|
| 1 | violet | 14.05° |
| 2 | blue | 15.15° |
| 3 | green | 19.15° |
| 4 | yellow | 20.25° |
| 5 | yellow | 20.35° |

In the second order the green line appears at 40.95°.

## The wavelengths {#lunghezze}

From the grating condition, $\lambda = d\sin\theta$ in the first order. For the green line, $\lambda = 1.667\ \mu\text{m} \cdot \sin 19.15° \approx 546.7$ nm. Repeating the sum for all the lines, Tommaso finds about 404.6, 435.6, 546.7, 576.9 and 579.6 nanometres. The tables give for mercury 404.7, 435.8, 546.1, 577.0 and 579.1 nanometres. The differences are a few tenths of a nanometre, and correspond to the reading uncertainty of the graduated circle, five hundredths of a degree: at those angles an error of 0.05° shifts the wavelength by about 1.4 nm.

The second order offers an independent check. For the green line, $\lambda = d\sin\theta/2 = 1.667\ \mu\text{m} \cdot \sin 40.95°/2 \approx 546.2$ nm, closer to the value in the tables. In the second order the angles are larger and change more rapidly with the wavelength, and the same reading error weighs less than half as much: for precise measurements the highest orders are used, as long as there is enough light.

## The two yellow lines {#doppietto}

Lines 4 and 5 are separated by only 2.1 nanometres, and yet in the telescope they appear distinct. The ability of a grating to separate two neighbouring wavelengths, its resolving power, is equal to the product of the order and the number of lines illuminated:

$$\frac{\lambda}{\Delta\lambda} = mN.$$

To separate the two yellow lines in the first order $N \geq 578/2.1 \approx 275$ lines are needed. The slit of the spectroscope lights up on the grating a strip about three millimetres wide, that is 1800 lines: enough to separate the two lines with a wide margin. With a beam a third of a millimetre wide, 200 lines, the two yellow lines would merge into one.

The physical reason is that the direction in which the waves reinforce each other becomes the more precise the more numerous the sources that contribute: with many lines a small deviation from the exact angle is enough for the waves from distant lines to arrive out of phase and cancel. The same principle sets the resolution limit of a telescope, linked to the diameter of its objective.

## The light of the grow lamps {#coltivazione}

Tommaso repeats the measurement with a bar of diodes from the greenhouses of {{colonia}}. The spectrum of the diodes is different from that of mercury, made of thin lines: each diode gives a coloured band about twenty nanometres wide. In the first order the red band occupies the angles between about 22.9° and 23.6°, which correspond to wavelengths between about 648 and 667 nanometres; the blue one the angles between about 15.4° and 16.1°, between about 442 and 462 nanometres. The two bands fall where chlorophyll absorbs most, at the two ends of the visible spectrum, while green, which plants reflect, is almost absent: this is why the greenhouses, seen from outside, glow with a purplish light. With the spectroscope the biologists check every year that ageing diodes do not shift their bands.

::: esercizio The red band [base]
What wavelength corresponds to an angle of 23.2° in the first order of the grating with 600 lines per millimetre?
>>> soluzione
$\lambda = 1.667\ \mu\text{m} \cdot \sin 23.2° \approx 657$ nm.
:::

## What the expedition did {#spedizione}

With the instrument calibrated, the first expedition recorded the spectrum of the light of the star, crossed by dark lines where the elements of its atmosphere absorb light, and chose for the greenhouses lamps with lines in the bands of light that the plants of the planet absorb best. The notebook also contains the spectrum of an aurora observed from the camp: an intense green line and an intense red one, which the settlers provisionally attributed to gases of the upper atmosphere excited by the particles of the star, pending more accurate analyses.

## Lines and waves {#onde}

Tommaso notes that the grating is the most direct proof that light is a wave: no model of particles travelling in straight lines would explain why light of different colours leaves the grating at different angles, by a law that contains the wavelength and the distance between the lines. The same measurement, though, says something more. The lines of mercury are thin and well separated: the atoms of the gas emit only certain wavelengths, one for each jump between energy levels. It is a clue that light and matter exchange energy in packets, and it will be the starting point of the path on photons.

## Summary {#riassunto}

In a grating with spacing $d$ the waves coming from the lines reinforce each other in the directions in which $d\sin\theta = m\lambda$. The angles measured for the mercury vapour lamp give wavelengths within a few tenths of a nanometre of the values in the tables, compatible with the reading uncertainty; the second order gives a more precise measurement. The resolving power of the grating, $mN$, makes it possible to separate the pair of yellow lines 2.1 nm apart provided that at least 275 lines are illuminated.

## Check questions {#controllo}

::: esercizio The red line [base]
A red line appears in the first order at 23.0° with the same grating. What is its wavelength?
>>> soluzione
$\lambda = 1.667\ \mu\text{m} \cdot \sin 23.0° \approx 651$ nm.
:::

::: esercizio The highest order [medio]
Up to what order can the green line at 546 nm be observed with this grating?
>>> soluzione
We need $\sin\theta = m\lambda/d \leq 1$, that is $m \leq 1667/546 \approx 3.05$: we get as far as the third order.
:::

::: esercizio The finer grating [medio]
With a grating of 1200 lines per millimetre, at what angle does the green line appear in the first order?
>>> soluzione
$d = 0.833$ µm and $\sin\theta = 0.546/0.833 \approx 0.655$: $\theta \approx 40.9°$, the same angle as the second order of the grating with 600 lines.
:::
