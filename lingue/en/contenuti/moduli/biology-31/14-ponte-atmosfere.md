---
id: m14
titolo: From discovery to characterisation
sottotitolo: Which planets allow an atmosphere to be measured
tipo: ponte
livello: approfondisci
minuti: 55
luogo: minore:affioramento
concetti: transit depth; contrast; biases of a method; habitable zone
fonti: notebook of the observatory of {{colonia}}, notes of connection; Book of the galaxy, chapter “Discovering exoplanets”, section Next steps
c-albp: 100*albedo
c-gr: g/9.81
---

The outcrop of columnar basalt on the path of the observatory marks the passage between the zone of the clouds and that of the open sky, and the programme holds the session of connection there.

## What the chapter has established {#stabilito}

| Result | Content |
|---|---|
| the planets are found with indirect methods | the contrast makes the direct observation impracticable for the small planets |
| the radial velocities give minimum mass and period | with a relation that favours light stars and tight orbits |
| the transits give radius, period and inclination | with a geometrical probability that favours the tight orbits |
| together they give the mean density | and therefore an overall composition |
| the catalogues reflect the methods | the statistics require an explicit correction |

The five rows compose the picture from which the following chapter starts, because the characterisation of an atmosphere requires a planet already discovered and well measured.

## The conditions for measuring an atmosphere {#condizioni}

| Condition | Reason |
|---|---|
| the planet has to transit | the stellar light crosses the atmosphere only during the transit |
| the star has to be bright | the photon noise limits the precision |
| the star has to be small | the atmospheric signal grows as the stellar radius diminishes |
| the atmosphere has to be extended | a large scale height produces a greater signal |
| the transits have to be numerous | the summing reduces the noise |

The third and fourth conditions explain why the red dwarfs are the privileged targets, and why the planets with light and warm atmospheres give the best signals.

The atmospheric signal has a calculable size. During the transit the atmosphere adds to the disc of the planet a ring of a thickness equal to some scale heights, so the depth increases by a quantity proportional to the product of the radius of the planet by the scale height, divided by the square of the stellar radius. For {{pianeta}}, with a scale height of 9.8 kilometres, the ring of five scale heights would add about 36.9 parts per million to the depth of 2,641, that is, a variation of 1.4 per cent of the signal of transit, measurable only by summing many transits.

| Quantity | Value for {{pianeta}} |
|---|---|
| scale height of the atmosphere | 9.8 kilometres |
| thickness of the ring, five scale heights | 49 kilometres |
| variation of the depth | about 36.9 parts per million |
| fraction of the depth of transit | 1.4 per cent |

The last row shows why the dense and cold atmospheres are difficult targets: the small scale height reduces the signal.

## The comparison among targets {#bersagli}

| Planet | Scale height | Stellar radius | Relative atmospheric signal |
|---|---|---|---|
| hot Jupiter around a star similar to the Sun | hundreds of kilometres | 1 solar radius | high |
| {{pianeta}} around {{stella}} | 9.8 kilometres | 0.196 | modest |
| Earth around the Sun | 8.4 | 1 | minimal |

The first row describes the targets on which the technique has been developed, because a warm and light atmosphere of a large planet produces signals of hundreds of parts per million.

## What changes in the kind of work {#lavoro}

The discovery of a planet requires the survey of many stars and the statistical analysis of many weak signals; the characterisation of an atmosphere requires the repeated observation of a single object with the largest instrument available. The first work rewards the coverage, the second the depth, and the two use different telescopes: the wide-field photometers for the first, the space telescopes with spectrographs for the second.

| Activity | Critical resource |
|---|---|
| discovery | time of survey on many stars |
| confirmation | time on spectrographs of precision |
| atmospheric characterisation | time on large telescopes, many transits |

The third row describes the most contested resource, because every spectrum of transmission requires tens of hours of observation on a single planet.

Ileana Scordato observes that the passage also changes the criterion of choice of the targets. For the discovery it is convenient to observe as many stars as possible, with no selection; for the characterisation it is convenient to choose a few systems with bright stars and favourable planets, and the selection precedes the observation. The recent missions reflect this logic, because TESS surveys nearby and bright stars precisely in order to supply targets suitable for the subsequent studies.

## Why the following chapter changes instrument {#strumento}

The discovery of a planet is made with wide-field photometers and with spectrographs of precision; the measurement of an atmosphere requires a spectrograph on board a large telescope, because the signal to be measured is the variation of the depth of the transit as a function of the wavelength. The measurement consists in comparing the spectrum of the star during the transit with the one outside the transit, and the ratio between the two supplies the depth in each band: where the atmosphere of the planet absorbs, the planet appears larger and the depth increases.

| Quantity | Order of magnitude |
|---|---|
| depth of the transit of a hot Jupiter | one per cent |
| variation due to the atmosphere | hundreds of parts per million |
| depth of the transit of {{pianeta}} | 2,641 parts per million |
| variation due to its atmosphere | about 37 parts per million |

The second and fourth rows differ by an order of magnitude, and this difference decides which targets are practicable.

The technique moreover requires a particular instrumental stability. The variation to be measured concerns the comparison between different spectral bands observed at the same time, so the errors common to all the bands cancel out, while those dependent on the wavelength remain: the response of the detector, the transmission of the optics and, from the ground, the absorption of the terrestrial atmosphere. From here the decisive advantage of the space instruments, which eliminate the last contribution.

| Source of error | Does it cancel out in the comparison between bands? |
|---|---|
| variations of the stellar luminosity | yes, if simultaneous in all the bands |
| spots on the stellar surface | no, because they have a colour different from the photosphere |
| response of the detector | no, it is to be calibrated |
| terrestrial atmosphere | no, it varies with the wavelength |

The second row constitutes today the principal limit for the red dwarfs, because their spots are extensive and the fraction of surface covered varies over time.

## Questions {#esercizi}

::: esercizio Why the transit serves [base]
Why does the measurement of an atmosphere require a planet that transits?
>>> soluzione
Because only during the transit does the light of the star cross the atmosphere of the planet, imprinting on it the lines of absorption of its components.
:::

::: esercizio The scale height [medio]
Why does an extended atmosphere produce a greater signal?
>>> soluzione
Because the atmospheric ring that is added to the disc of the planet has a thickness equal to some scale heights: a warm and light atmosphere, with a large scale height, adds more area and therefore more depth to the transit.
:::

::: esercizio The signal of {{pianeta}} [avanzato]
Why would the atmosphere of {{pianeta}} be difficult to measure despite the deep transit?
>>> soluzione
Because the atmospheric signal depends on the scale height instead of on the radius of the planet. The local atmosphere is cold with respect to its own mean molecular weight and subjected to a gravity of {{g|2}} metres per second squared, so its scale height is worth 9.8 kilometres: a ring of five scale heights measures 49 kilometres on a radius of {{R|0}}, and adds to the depth of the transit about 36.9 parts per million out of 2,641, that is, 1.4 per cent of the signal. Measuring a variation of that order requires the summing of many tens of transits with a space instrument, while a hot Jupiter, with a scale height of hundreds of kilometres, produces signals more than an order of magnitude greater.
:::

## Sources {#fonti}

Notebook of the observatory of {{colonia}}, notes of connection. Book of the galaxy, chapter “Discovering exoplanets”, section Next steps.
