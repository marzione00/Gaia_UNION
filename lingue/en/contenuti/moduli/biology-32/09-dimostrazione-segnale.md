---
id: m09
titolo: The transmission signal
sottotitolo: From the atmospheric ring to the variation of the depth
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: minore:affioramento
concetti: atmospheric ring; scale height; average molar mass; transmission spectrum
fonti: register of the occultations of {{colonia}}, notebook of calculation; Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Transmission spectroscopy
c-gr: g/9.81
c-albp: 100*albedo
---

The outcrop of sandstone along the path of the station exposes the stratification of the basin, and the session of calculation on the atmospheric signal is held there.

## The statement {#enunciato}

An atmospheric ring of a thickness equal to one scale height around the disc of a planet changes the depth of the transit by

$$\Delta\delta\approx\frac{2HR_p}{R_s^2},\qquad H=\frac{RT}{\mathcal M g}$$

where $\mathcal M$ is the mean molar mass of the atmosphere and $g$ the gravity of the planet.

## The steps {#passi}

The first step concerns the area of the ring. A ring of inner radius $R_p$ and thickness $H$ has an area equal to the difference between the two circles, that is, $\pi(R_p+H)^2-\pi R_p^2=\pi(2R_pH+H^2)$. Since the scale height is much smaller than the radius of the planet, the second term is neglected and the area is worth about $2\pi R_pH$.

The second step relates the area of the ring to that of the stellar disc. The depth of a transit is the ratio between the area occulted and the area of the disc of the star, so the addition of the ring produces

$$\Delta\delta=\frac{2\pi R_pH}{\pi R_s^2}=\frac{2HR_p}{R_s^2}.$$

The third step introduces the scale height. From the hydrostatic equilibrium and from the law of the gases, as the volume shows elsewhere, the pressure decreases exponentially with the altitude with scale $H=RT/(\mathcal Mg)$, where $R$ is the constant of the gases.

The fourth step justifies the use of the scale height as the effective thickness. The opacity along the line of sight is proportional to the density of the gas, which decreases exponentially with the altitude: the altitude at which the atmosphere stops being opaque therefore moves by one scale height for every factor equal to the base of the natural logarithms of variation of the cross section of absorption. An intense band, with a cross section a hundred times greater than that of the continuum, moves the apparent radius by about four and a half heights.

## What the exponents mean {#esponenti}

| Quantity | It appears as | Consequence |
|---|---|---|
| temperature of the atmosphere | proportional | the warm atmospheres give large signals |
| mean molar mass | inversely proportional | the light atmospheres give large signals |
| gravity of the planet | inversely proportional | the massive planets give small signals |
| radius of the planet | proportional | the large planets give large signals |
| radius of the star | inversely to the square | the small stars amplify the signal |

The five rows together explain the hierarchy of the targets, and the fifth is the only one that concerns the star instead of the planet.

| Target | Product of the factors with respect to the Earth in front of the Sun |
|---|---|
| hot Jupiter with hydrogen | about 770 |
| {{pianeta}} in front of {{stella}} | about 20 |
| Earth in front of a red dwarf of 0.12 solar radii | about 71 |

The third row exceeds the second even though the planet is smaller, because the mean molar mass of an atmosphere of nitrogen is lower than that of one rich in dioxide of carbon and the gravity is lower.

## Where the demonstration halts {#limiti}

| Hypothesis | Reality |
|---|---|
| isothermal atmosphere | the temperature varies with the altitude |
| thickness of the ring equal to one scale height | it depends on the intensity of the band |
| absence of clouds | the clouds cut the base of the bands |
| absence of refraction | the refraction limits the layers that can be probed |
| ring thin with respect to the radius | valid for the planets, it falls for the inflated atmospheres |

The second row is the most important in practice, because the factor between one and five scale heights stays the principal source of uncertainty in the rapid estimates.

## The local verification {#verifica}

| Passage | Value for {{pianeta}} |
|---|---|
| mean molar mass | 40.2 grams per mole |
| temperature | {{T|1}} kelvins |
| gravity | {{g|2}} metres per second squared |
| scale height | 5,106 metres |
| radius of the planet | {{R|0}} kilometres |
| radius of the star | 136,357 kilometres |
| signal of one scale height | 4.4 parts per million |

The calculation requires attention to the units, and the register of the occultations prescribes expressing all the lengths in metres before the final ratio.

## Why the signal is expressed in scale heights {#unita}

The convention of expressing the amplitude of a band in scale heights instead of in parts per million has a practical reason. The number of scale heights depends only on the ratio between the cross section in the band and the one in the continuum, and therefore on molecular physics, while the value in parts per million depends also on the radius of the planet and on that of the star. Two planets with the same atmosphere and different stars produce bands of equal amplitude in scale heights and highly different amplitude in parts per million.

The convention therefore allows two contributions that are confused with ease to be separated. An amplitude of five scale heights describes the chemistry of the atmosphere; the value of one scale height in parts per million describes the geometry of the system. A result expressed in the first way transfers from one system to another, a result expressed in the second does not.

| Quantity | On what it depends | Does it transfer between systems? |
|---|---|---|
| amplitude of the band in scale heights | cross section, profile of temperature | yes |
| value of one scale height in parts per million | radius of the planet, radius of the star | no |
| amplitude of the band in parts per million | both | no |

The third row is the quantity that the instruments measure, and its breakdown into the two preceding factors constitutes the first step of every analysis.

There exists a typical value useful as a reference: the intense molecular bands in the observed spectra reach between two and five scale heights, rarely more. The upper limit derives from the fact that a cross section a hundred times greater than the continuum produces about four and a half heights, and much greater ratios are rare because the continuum itself contains the contribution of the wings of the other bands. When an analysis supplies an amplitude of ten or more scale heights, the first hypothesis to be verified concerns an error in the estimate of the scale height instead of an unexpected chemistry.

| Amplitude measured | Reading |
|---|---|
| up to 2 scale heights | weak band or band partially covered by clouds |
| from 2 to 5 | intense band, ordinary case |
| beyond 5 | verify the scale height assumed |

The last row constitutes a check of coherence that the programme applies to every result, because the scale height depends on the temperature and on the mean molar mass, quantities assumed instead of measured.

## Questions {#esercizi}

::: esercizio The approximation of the ring [base]
Why is the quadratic term in the area of the ring neglected?
>>> soluzione
Because the scale height is much smaller than the radius of the planet: for {{pianeta}} it is worth 5.1 kilometres against {{R|0}}, so the quadratic term weighs less than a thousandth.
:::

::: esercizio The factor of the band [medio]
Why does an intense band move the apparent radius by several scale heights?
>>> soluzione
Because the altitude at which the atmosphere becomes opaque moves by one scale height for every factor e of cross section: a band with a cross section a hundred times greater than the continuum moves the radius by about four and a half heights.
:::

::: esercizio The comparison of the targets [avanzato]
Why does an Earth in front of a red dwarf beat {{pianeta}} in front of its own star?
>>> soluzione
Because three factors out of five act in its favour. The mean molar mass of an atmosphere of nitrogen is worth 28 grams per mole against the local 40.2, so the scale height grows by a factor of 1.44. The terrestrial gravity is worth 9.81 metres per second squared against {{g|2}}, with a gain of 1.26. The stellar radius, 0.12 solar radii against 0.196, produces a gain of 2.67 on the square. Against it act the radius of the planet, 6,371 kilometres against {{R|0}}, and the temperature, 288 kelvins against {{T|1}}. The overall product stays in favour of the Earth in front of the red dwarf by about three and a half times, and shows that the stellar radius dominates over the other factors.
:::

## Sources {#fonti}

Register of the occultations of {{colonia}}, notebook of calculation. Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Transmission spectroscopy.
