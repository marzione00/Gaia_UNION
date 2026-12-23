---
id: m02
titolo: The search for radio signals
sottotitolo: Band of the water, noise and signal-to-noise ratio
tipo: capitolo
livello: applica
minuti: 70
luogo: base
concetti: SETI; narrowband signal; water band; system temperature; radiometer equation; signal-to-noise ratio; man-made interference; equivalent isotropic power
fonti: F. Drake, Project Ozma, Physics Today, 1961; register of the observatory of {{colonia}}, manual of observation; Book of the galaxy, chapter “Technosignatures, SETI and the Drake equation”, section The search for radio signals
c-albp: 100*albedo
c-gr: g/9.81
---

The main base beside the dish houses the control room, and the second session of the cycle is held among the monitors of the real-time analysis.

## Why radio {#perche}

| Advantage of radio | Reason |
|---|---|
| it crosses dust and gas | wavelengths much greater than the grains |
| the photons cost little in energy | many photons per unit of energy spent |
| the technology is simple | a technical civilisation develops it early |
| the natural background is low in certain bands | the cosmic noise has a minimum |

The last row identifies the reason that determined the choice of the frequencies, and the minimum to which it refers deserves a description.

The noise that a receiver gathers from the sky comes from two sources with opposite trends in frequency. The synchrotron background of the Galaxy, produced by the electrons that spiral in the magnetic fields, decreases rapidly with the frequency; the lines of absorption of the atmosphere, where an atmosphere exists, and the cosmic microwave background grow with the frequency. The sum of the two has a minimum between one and ten gigahertz, and the band chosen for the searches falls in that interval.

| Frequency | Galactic contribution | Atmospheric and cosmic contribution |
|---|---|---|
| 100 megahertz | extremely high | negligible |
| 1 gigahertz | modest | modest |
| 1.42 gigahertz | minimum | modest |
| 10 gigahertz | negligible | growing |
| 100 gigahertz | negligible | high |

The third row corresponds to the line of neutral hydrogen, and the band that goes from it to the line of the hydroxyl radical at 1.72 gigahertz bears the name of band of the water, because the two species compose the molecule of water.

## The band of the water {#acqua}

The choice of that band has a physical component and a conventional one. The physical component consists in the minimum of the noise, which effectively falls there. The conventional component consists in the argument that a civilisation interested in communicating would choose a recognisable frequency, and the line of hydrogen is the most notable of the radio spectrum: hydrogen constitutes three quarters of the ordinary matter of the universe and its line at twenty-one centimetres is known to anyone who practises radio astronomy.

| Notable frequency | Origin |
|---|---|
| 1,420.406 megahertz | hyperfine transition of neutral hydrogen |
| 1,612 megahertz | line of the hydroxyl radical |
| 1,665 and 1,667 megahertz | other lines of the hydroxyl |
| 1,720 megahertz | fourth line of the hydroxyl |

The conventional argument stays a hypothesis about the behaviour of others, and the programme presents it as such: the recent searches cover much wider bands precisely because that hypothesis cannot be verified.

## The radiometer equation {#radiometro}

The sensitivity of a radio observation is calculated with a relation that links four quantities. The minimum detectable flux density is worth

$$\sigma=\frac{2kT_{\text{sys}}}{A_{\text{eff}}\sqrt{\Delta\nu\,\tau}}$$

where $k$ is the constant of Boltzmann, $T_{\text{sys}}$ the temperature of system, $A_{\text{eff}}$ the effective area of the antenna, $\Delta\nu$ the width of band and $\tau$ the time of integration.

| Quantity | Value for the telescope of {{colonia}} |
|---|---|
| diameter of the dish | 32 metres |
| efficiency of aperture | 0.6 |
| effective area | 483 square metres |
| temperature of system | 25 kelvin |
| width of band of the channels | 1 hertz |
| typical time of integration | 300 seconds |

With these values the minimum flux density is worth 8.3 times ten to the minus twenty-sixth watts per square metre per hertz, that is, 8.3 jansky, and the threshold of detection at five standard deviations corresponds to a flux of 4.1 times ten to the minus twenty-fifth watts per square metre.

## From the threshold to the distance {#distanza}

The distance at which a transmitter stays detectable is obtained by equating the flux that it produces to the threshold. A transmitter with equivalent isotropic power $P$ at a distance $d$ produces a flux equal to $P$ divided by the surface of the sphere of radius $d$, and therefore

$$d=\sqrt{\frac{P}{4\pi S_{\min}}}.$$

| Equivalent isotropic power | Distance of detectability |
|---|---|
| 20 gigawatts, surveillance radar | 6.6 light years |
| 20 terawatts, message of Arecibo | 200 light years |
| 1,000 terawatts, dedicated beacon | 1,400 light years |
| 100,000 terawatts | 14,000 light years |

The last row corresponds to a beacon that employs a power comparable with five thousand times the terrestrial consumption of energy, and its reach would cover a good part of the Galaxy.

## The problem of the interference {#interferenze}

| Source of interference | Character |
|---|---|
| transmitters of the colony | continuous, known frequencies |
| instruments of the observatory itself | harmonics of the local oscillators |
| communications with the craft arriving | intermittent, extremely intense |
| electrostatic discharges in the regolith raised | impulsive, unforeseeable |

The first row describes the problem that the position of the observatory aims to reduce: the dish is behind a rise with respect to the colony, with a measured shielding of seventy decibels on the working frequencies.

The criterion that distinguishes an interference from a celestial signal is the motion. A celestial source stays still with respect to the stars, and therefore crosses the beam of the antenna following the rotation of the planet, while a local interference stays present whatever the pointing. The method of verification therefore consists in pointing alternately at the source and at a nearby position: a signal that appears only in the first position is a candidate, one present in both is interference.

| Evidence | What it establishes |
|---|---|
| alternation between two pointings | the signal comes from the direction declared |
| observation from a second instrument | the signal is not local to one receiver |
| drift in frequency expected | the relative motion produces a calculable shift |
| repetition on a subsequent night | the signal persists |

The third row describes a powerful verification. A transmitter on a planet in rotation and in orbit moves with respect to the receiver, and its signal shows a shift of frequency that changes over time in a calculable way: the presence of that drift constitutes a strong argument in favour of a distant origin, and its absence indicates a local origin.

## What is looked for in the data {#dati}

The analysis of an observation does not consist in looking at a graph, because the volume of the data makes it impossible. A session of five minutes on the band of the water produces three hundred million channels of one hertz, each with a temporal series, and the search for signals proceeds by criteria applied automatically.

| Criterion | What it selects |
|---|---|
| excess of power above the threshold | channels with a signal |
| width of band lower than ten hertz | sources narrower than any natural phenomenon |
| drift in frequency between plausible limits | compatibility with a planetary motion |
| absence in the positions of comparison | provenance from the direction pointed at |
| absence in the catalogue of the known interference | exclusion of the local sources |

The fifth row removes the greater part of the candidates, because the observatory maintains a catalogue of more than four thousand frequencies occupied by known local sources.

| Stage of the analysis | Candidates remaining in one season |
|---|---|
| channels above the threshold | 2,400,000 |
| after the criterion of width | 180,000 |
| after the criterion of drift | 9,400 |
| after the comparison between pointings | 340 |
| after the catalogue of the interference | 12 |
| after the verification with a second observation | 0 |

The last row describes the outcome of all the seasons so far, and Nadia Barsukova considers it the answer to the question that the new arrivals always pose: the candidates appear in abundance and none passes the verification.

## The verification of a candidate {#verifica}

The procedure of verification is fixed before the observation and is not modified afterwards, a precaution that the programme considers necessary. An interesting candidate produces an expectation, and the expectation induces a search for reasons to keep it instead of discarding it: writing the procedure beforehand prevents that drift.

| Step of the verification | Outcome that discards the candidate |
|---|---|
| new observation on the same direction | the signal does not reappear |
| observation with the array of dipoles | the signal appears out of band as well |
| comparison with the register of the activities of the colony | coincidence with a known operation |
| analysis of the shape of the signal | structure typical of a local oscillator |
| request for confirmation from a second observatory | no confirmation |

The fifth step constitutes the practical difficulty of the whole undertaking, because the nearest observatory capable of an independent verification is weeks of communication away.

The question of the independent confirmation has a partial solution adopted in the third season. The array of dipoles and the dish observe from positions three kilometres apart and use entirely separate chains of reception, so a coincidence between the two instruments excludes the interference proper to each. The verification stays internal to the same site, and for a signal that passed all the preceding steps the programme provides for suspending the announcement until the confirmation from outside.

## The gain of an antenna {#guadagno}

The equivalent isotropic power, a quantity that appears in every calculation on the reach, is the product of the power of the transmitter and the gain of the antenna. The gain measures how many times the antenna concentrates the radiation with respect to a source that radiates equally in all directions, and for a dish it is worth

$$G=\frac{4\pi A_{\text{eff}}}{\lambda^2}.$$

| Antenna | Frequency | Gain | In decibels |
|---|---|---|---|
| dish of 32 metres, effective area 483 square metres | 2.38 gigahertz | 382,000 | 55.8 |
| dish of 305 metres, effective area 51,150 square metres | 2.38 | 40,450,000 | 76.1 |
| single dipole | any | 1.6 | 2.1 |

The second row corresponds to the instrument with which the message of Arecibo was transmitted in 1974, and the product of its gain and the 450 kilowatts of the transmitter gives the twenty terawatts of equivalent isotropic power cited in every text on the subject.

The formula shows that the gain grows with the area and falls with the square of the wavelength, so the same antenna concentrates much more at the high frequencies. An antenna that at 1.42 gigahertz has a gain of 136,000 has one of 690,000 at 3.2 gigahertz, that is, five times greater, and this is the reason why the directed transmissions use high frequencies while the wide-field searches prefer the low ones.

| Frequency | Gain of the dish of 32 metres | Width of the beam |
|---|---|---|
| 1.2 gigahertz | 97,000 | 0.46 degrees |
| 1.42 | 136,000 | 0.39 |
| 2.4 | 388,000 | 0.23 |
| 3.2 | 691,000 | 0.17 |

The four rows show that gain and width of the beam are two ways of describing the same property: concentrating the power in one direction means observing a smaller portion of sky.

## Questions {#esercizi}

::: esercizio The band of the water [base]
Why does the band between 1.42 and 1.72 gigahertz bear that name?
>>> soluzione
Because it is bounded by the line of neutral hydrogen and by that of the hydroxyl radical, the two species that compose the molecule of water.
:::

::: esercizio The minimum of the noise [medio]
Why does the noise of the sky have a minimum between one and ten gigahertz?
>>> soluzione
Because it sums two contributions with opposite trends: the galactic synchrotron background decreases with the frequency, while the cosmic microwave background and the atmospheric absorption grow. The sum therefore has a minimum in the intermediate interval.
:::

::: esercizio The verification through drift [avanzato]
Why does the drift in frequency distinguish a distant signal from a local interference?
>>> soluzione
Because a transmitter placed on a planet in rotation and in orbit moves with respect to the receiver with an acceleration that changes over time, and its signal consequently shows a variable shift of frequency, calculable from the orbital parameters hypothesised. An interference produced by the colony or by the instruments stays instead still with respect to the receiver, so its frequency does not drift. The verification is powerful because the drift expected depends on the geometry instead of on the intention of the transmitter, and no local source reproduces it by chance; the programmes of research therefore look for signals with a drift between limits compatible with plausible planetary motions, discarding those at a rigorously constant frequency.
:::

## Sources {#fonti}

F. Drake, Project Ozma, Physics Today, 1961. Register of the observatory of {{colonia}}, manual of observation. Book of the galaxy, chapter “Technosignatures, SETI and the Drake equation”, section The search for radio signals.
