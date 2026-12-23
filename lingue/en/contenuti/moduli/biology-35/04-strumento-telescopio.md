---
id: m04
titolo: The telescope and the array of dipoles
sottotitolo: Two instruments for two bands
tipo: strumento
livello: applica
minuti: 55
luogo: sito:osservatorio
concetti: system temperature; radiometer equation; narrowband signal; man-made interference
fonti: register of the observatory of {{colonia}}, manual of the instruments; Book of the galaxy, chapter “Technosignatures, SETI and the Drake equation”, section The search for radio signals
c-gr: g/9.81
c-dayh: dayH
---

The main observatory occupies a basin behind the rise that separates it from the colony, and the technical visit begins from the base of the dish.

## The dish of thirty-two metres {#parabola}

| Characteristic | Value |
|---|---|
| diameter | 32 metres |
| efficiency of aperture | 0.6 |
| effective area | 483 square metres |
| interval of frequency | from 1.2 to 3.2 gigahertz |
| temperature of system | 25 kelvin |
| width of the beam at 1.42 gigahertz | 0.39 degrees |
| precision of pointing | 0.02 degrees |

The sixth row defines the portion of sky that the instrument observes at a time, and the seventh shows that the pointing stays precise to within a twentieth of the beam.

The width of the beam is obtained from the ratio between wavelength and diameter, multiplied by a factor that depends on the illumination of the reflector. At 1.42 gigahertz the wavelength is worth twenty-one centimetres, the ratio with thirty-two metres gives 0.0066 radians, and the factor 1.02 gives a beam of 0.39 degrees: a little less than the apparent diameter of the star seen from the planet.

| Frequency | Wavelength | Width of the beam |
|---|---|---|
| 1.2 gigahertz | 25 centimetres | 0.46 degrees |
| 1.42 | 21 | 0.39 |
| 2.4 | 12.5 | 0.23 |
| 3.2 | 9.4 | 0.17 |

The four rows show that the beam narrows with the frequency, so the observations at a high frequency cover less sky for the same time.

## The temperature of system {#tsys}

| Contribution | Value | Origin |
|---|---|---|
| amplifier of the first stage | 12 kelvin | electronic noise, with cooling to 20 kelvin |
| emission of the sky | 4 | galactic background plus cosmic background |
| spillover beyond the edge | 5 | surface of the planet at {{T|1}} kelvin |
| losses in the passive components | 4 | waveguides and windows |
| total | 25 | sum of the contributions |

The third row contains the local advantage, because on a terrestrial site the same contribution is worth about twenty kelvin: the surface at minus eighty-seven degrees radiates much less than one at fifteen.

Tomás Arriaga explains the weight of that contribution with a direct calculation. A temperature of system of twenty-five kelvin instead of forty improves the sensitivity by a factor of 1.6, and since the distance of detectability grows with the root of the inverse of the sensitivity, the reach increases by a factor of 1.26: in terms of volume of space observed the gain is worth a factor of two.

## The array of dipoles {#dipoli}

| Characteristic | Value |
|---|---|
| number of elements | 256 crossed dipoles |
| arrangement | spiral over an area of 400 metres of diameter |
| interval of frequency | from 0.5 to 30 megahertz |
| width of the beam synthesised at 10 megahertz | 4.3 degrees |
| formation of the beams | numerical, up to eight directions together |
| distance from the dish | 3 kilometres |

The third row describes the reason why the colony exists, because the interval comprises frequencies unreachable from the surface of any planet with an ionosphere.

The numerical formation of the beams deserves an explanation, because the array has no moving parts. Every dipole receives the signal with a delay that depends on the direction of arrival and on its position, and by combining the signals with chosen delays one direction is reinforced and the others are cancelled: changing the delays means pointing elsewhere, an operation that requires a calculation instead of a movement. The array can therefore observe eight directions together, a limit set by the capacity of calculation instead of by the optics.

| Advantage of the array | Consequence |
|---|---|
| no moving part | no mechanical failure, no time of displacement |
| multiple beams | several sources observed together |
| band inaccessible elsewhere | observations with no competition |
| simple construction | the dipoles are tubes and cables |

The last row explains why the array was built before the optical programmes: its cost, with a gravity of {{gr|2}} times that of the Earth, stays much lower than that of a second dish.

## The two instruments together {#insieme}

| Function | Dish | Array |
|---|---|---|
| search in the band of the water | yes | no, out of the interval |
| search below nine megahertz | no | yes |
| crossed verification of a candidate | yes, if the frequency falls within | yes, in its bands |
| time of stay on a source | up to 15 hours for the day of {{dayh|1}} hours | unlimited within the visible hemisphere |

The last row describes an advantage of the slow rotation: a source stays above the horizon for half of the local day, that is, more than fifteen hours, against the twelve of a planet with a terrestrial rotation.

## The chain of reception {#catena}

The path of the signal from the dish to the data deserves a description, because every stage introduces noise and its position in the chain determines the weight of it. The principle that governs the design affirms that the noise of the first stage dominates, because the subsequent stages amplify the signal and the noise already present together.

| Stage | Function | Contribution to the noise |
|---|---|---|
| feed at the focus | it gathers the reflected field | losses of coupling, 2 kelvin |
| low-noise amplifier | it amplifies by 35 decibels | 12 kelvin, dominant |
| conversion of frequency | it brings the signal to treatable frequencies | negligible, after the amplification |
| filter of band | it eliminates the frequencies out of the interval | negligible |
| analogue-to-digital converter | it samples at 8 giga samples per second | negligible |
| transform of Fourier | it separates the channels of one hertz | no noise added |

The second row carries the greater contribution, and for this reason the amplifier is cooled to twenty kelvin with a refrigerator on a closed cycle: with no cooling its noise would rise to about eighty kelvin and the temperature of system would reach ninety-four, almost quadrupling.

The cooling constitutes the most delicate part of the installation, and its maintenance occupies a relevant fraction of the work. The refrigerator uses compressed helium in a cycle of two stages, the first of which reaches seventy kelvin and the second twenty, and a failure of the compressor interrupts the observations until the chain comes back to temperature, an operation that requires twelve hours.

| Failure | Time of restoration | Occurrences in four seasons |
|---|---|---|
| compressor of the helium | 12 hours | 7 |
| loss of helium from the circuit | 3 days | 2 |
| amplifier to be replaced | 2 days | 1 |
| electronics of conversion | 4 hours | 14 |

The last row comprises the most frequent and least serious failures, and Tomás Arriaga notes that their effect on the observations stays smaller than that of the interruptions programmed for the maintenance.

The transform of Fourier of the last row of the first table deserves an observation about the scale of the calculation. Separating a band of three hundred megahertz into channels of one hertz requires transforms on three hundred million points, repeated every second, and the computer of the observatory devotes the greater part of its own capacity to them. The choice of channels of one hertz instead of ten multiplies the load of calculation by ten and improves the sensitivity by a factor equal to the root of ten, that is, 3.16: the compromise adopted favours the sensitivity, because the capacity of calculation is updated more easily than the antenna.

## Questions {#esercizi}

::: esercizio The width of the beam [base]
On what does the width of the beam of a dish depend?
>>> soluzione
On the ratio between wavelength and diameter, multiplied by a factor that depends on the illumination of the reflector: for the same diameter the beam narrows as the frequency grows.
:::

::: esercizio The gain of the cold [medio]
What advantage does a temperature of system of twenty-five kelvin instead of forty bring?
>>> soluzione
The sensitivity improves by a factor of 1.6, the reach grows with the root of that factor, that is, by 1.26, and the volume of observable space grows with the cube of the reach, that is, by a factor of two.
:::

::: esercizio The numerical formation of the beams [avanzato]
How does the array point with no moving parts?
>>> soluzione
Because the pointing consists in the choice of the delays with which the signals of the dipoles are combined. A wave that arrives from one direction reaches the dipoles at different instants, with a phase shift that depends on the position of each and on the direction of arrival; by summing the signals after applying the delays corresponding to a chosen direction, the contributions from that direction sum in phase and those from the others cancel. Changing direction means changing the delays, an operation carried out by the computer, so the array can form several beams together by repeating the sum with different delays on the same data: the limit to the number of beams is set by the capacity of calculation instead of by the structure.
:::

## Sources {#fonti}

Register of the observatory of {{colonia}}, manual of the instruments. Book of the galaxy, chapter “Technosignatures, SETI and the Drake equation”, section The search for radio signals.
