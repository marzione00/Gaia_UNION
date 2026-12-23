---
id: m12
titolo: How many transits are needed
sottotitolo: From the expected signal to the telescope time
tipo: stima
livello: applica
minuti: 55
luogo: minore:grotta
concetti: signal-to-noise ratio; transmission spectrum; secondary eclipse
fonti: register of the occultations of {{colonia}}, notebook of calculation; Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Transmission spectroscopy
c-gr: g/9.81
c-albp: 100*albedo
---

The cave under the station houses the sessions of calculation, where the constant temperature allows the portable terminals to be used with no drifts.

## The scheme {#schema}

| Step | Operation |
|---|---|
| 1 | calculate the expected signal, in parts per million |
| 2 | estimate the noise per single transit, from the luminosity of the star |
| 3 | divide the signal by the noise to obtain the ratio over one transit |
| 4 | square the ratio wanted divided by the one obtained, to have the number of transits |

The fourth step derives from the dependence of the noise on the root of the number of photons, and therefore on the root of the number of transits.

The noise per single transit depends on the number of photons gathered during the transit itself, and therefore on the apparent luminosity of the star in the infrared, on the area of the mirror, on the efficiency of the instrument and on the duration of the transit. For a nearby and bright star observed with a mirror of six and a half metres, the noise in a wide band reaches a few tens of parts per million per transit.

## The numbers {#numeri}

| Target | Expected signal | Noise per transit | Transits for five standard deviations |
|---|---|---|---|
| hot Jupiter, band of the water | 500 parts per million | 30 | less than one |
| sub-Neptune with a light atmosphere | 150 | 40 | 2 |
| rocky planet with an atmosphere of nitrogen | 20 | 30 | 57 |
| {{pianeta}} seen from outside, saturated band | 22 | 30 | 47 |

The last row assumes a signal of five scale heights, that is, 22 parts per million, and a noise of thirty: forty-seven transits would be needed for a detection at five standard deviations.

| Quantity | Value for {{pianeta}} |
|---|---|
| duration of a transit | 112 minutes |
| period | {{year|4}} days |
| transits observable in a terrestrial year | about 15 |
| time of observation for forty-seven transits | about 88 hours, distributed over more than three years |

The last row shows the real obstacle: the calendar time exceeds the telescope time, because the transits repeat every twenty-three and a half days.

## The comparison with the eclipse {#eclissi}

| Method | Signal | Noise per event | Events necessary |
|---|---|---|---|
| transmission, five scale heights | 22 parts per million | 30 | 47 |
| eclipse at fifteen micrometres, difference between atmosphere and bare rock | 32 | 25 | 16 |

The second row requires a third of the events, and for this reason the programmes dedicated to the rocky planets measure the eclipses instead of the spectra of transmission.

The difference between the two methods deserves a note of principle. In transmission a variation of the depth with the wavelength is sought, so the signal is the difference between two bands of the same spectrum and many common errors cancel out. In emission an absolute depth at one wavelength is sought instead, to be compared with a prediction: the comparison depends on the model of the star and on the albedo assumed for the planet, so the result has a systematic uncertainty that no number of events reduces.

## The choice of the targets {#bersagli}

| Factor | Effect on the number of transits necessary |
|---|---|
| luminosity of the star | the noise decreases as the root of the flux |
| radius of the star | the signal grows with its inverse squared |
| mean molar mass of the atmosphere | the signal decreases in proportion |
| orbital period | it fixes how many transits are obtained per year |
| duration of the transit | it fixes the photons gathered per event |

The five rows enter the metrics used to order the targets, such as the one proposed in 2018 by Eliza Kempton and collaborators, proportional to the signal of one scale height and to the luminosity of the star in the infrared.

The programme of {{colonia}} applies the same scheme to its own measurements, with one difference that simplifies the calculation: the source is the star of the system, observed through the limb, so the flux is enormous and the photon noise negligible. The local limit comes instead from the stability of the instrument and from the variability of the atmosphere along the sunset, and the register of the occultations reports for each measurement which of the two dominates.

## What the calculation neglects {#trascura}

The scheme in four steps supplies an order of magnitude and neglects three elements that in practice increase the time required. The first is the time of observation outside the transit, necessary to establish the level of reference and to characterise the instrumental drifts: it roughly doubles the time per event. The second is the fraction of observations lost for technical reasons or for overlap with other constraints of pointing, estimated at around ten per cent. The third is the exclusion of the first minutes of every series, by virtue of the persistence of the detectors.

| Element neglected | Effect on the time required |
|---|---|
| observation outside the transit | about double |
| observations lost | plus ten per cent |
| exclusion of the first minutes | plus some per cent |
| overlap with other programmes | variable |

The product of the first three factors brings the eighty-eight hours estimated for {{pianeta}} to about two hundred effective hours, a value that changes the evaluation of feasibility of a programme.

The calculation moreover neglects an element of opposite sign: the possibility of measuring several bands in the same observation. An instrument that covers simultaneously from one to five micrometres supplies in a single transit the bands of the water, of the methane and of the dioxide of carbon, so the time is divided among several objectives instead of being summed. The choice of the observational mode, that is, which interval to cover with which resolution, therefore becomes part of the sizing.

| Choice | Advantage | Disadvantage |
|---|---|---|
| wide interval, low resolution | more bands per transit | fine structures not resolved |
| narrow interval, high resolution | form of the bands | one band per programme |
| two instruments in separate observations | complete coverage | double time |

The third row describes the strategy adopted for the most important targets, and explains why some planets have required tens of hours each.

The programme of {{colonia}} applies the same reasoning to its own campaigns, where the constraint is the number of useful sunsets per season instead of the hours of telescope. One sunset supplies eleven minutes of measurement, and the season of observation offers about one hundred and twenty of them: the choice between covering many bands with low resolution or few bands with high resolution presents itself identically, and the register documents it for every campaign.

## Questions {#esercizi}

::: esercizio The root of the number [base]
Why does the number of transits grow with the square of the signal-to-noise ratio wanted?
>>> soluzione
Because the noise decreases as the root of the number of photons, and therefore as the root of the number of transits: to improve by a factor of five twenty-five times more transits are needed.
:::

::: esercizio The calendar time [medio]
Why for {{pianeta}} does the calendar time greatly exceed the telescope time?
>>> soluzione
Because every transit lasts 112 minutes and repeats every {{year|4}} days: forty-seven transits require about eighty-eight hours of observation distributed over more than three years.
:::

::: esercizio The systematic error of the emission [avanzato]
Why does the measurement in emission have an uncertainty that the number of events does not reduce?
>>> soluzione
Because the result consists in the comparison between a depth measured and a prediction, and the prediction depends on assumed quantities. The depth of the eclipse contains the ratio between the radiances of the planet and of the star, so it requires a model of the stellar spectrum, which for a red dwarf departs from a black body in the middle infrared. It requires moreover an albedo assumed for the planet, because the temperature of the daytime hemisphere depends on how much radiation is absorbed. Summing several eclipses reduces the statistical noise and leaves these systematic contributions intact, which are to be treated with independent measurements of the stellar spectrum and with observations at several wavelengths. In transmission the problem is attenuated, because the measurement is a difference between bands of the same spectrum and the common errors cancel out.
:::

## Sources {#fonti}

Register of the occultations of {{colonia}}, notebook of calculation. Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Transmission spectroscopy.
