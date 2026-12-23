---
id: m05
titolo: {{pianeta}} seen from outside
sottotitolo: The four measurements that a distant observer would obtain
tipo: dati
livello: applica
minuti: 55
luogo: sito:osservatorio
concetti: transit depth; transit duration; transit probability; semi-amplitude; contrast
fonti: notebook of the observatory of {{colonia}}, tables of the system; Book of the galaxy, chapter “Discovering exoplanets”, sections Radial velocities and Transits
c-gr: g/9.81
c-albp: 100*albedo
c-dayh: dayH
---

The observatory of the pass, at fourteen kilometres of altitude, keeps the tables of the local system, with the quantities that a distant observer would measure.

## The data of the system {#dati}

| Quantity | Value |
|---|---|
| radius of the star | 136,357 kilometres, equal to 0.196 solar radii |
| mass of the star | 0.162 solar masses |
| effective temperature | {{teff|0}} kelvins |
| luminosity | {{Lstar|4}} times the solar one |
| radius of the orbit | {{a|4}} astronomical units, that is, 3,051,840 kilometres |
| period | {{year|4}} terrestrial days |
| radius of the planet | {{R|0}} kilometres, 1.1 times the terrestrial one |
| mass of the planet | {{MRel|3}} terrestrial masses |

The ratio between the radius of the planet and that of the star is worth 0.0514, that is, a little more than a twentieth, while for the pair Earth and Sun it is worth less than a hundredth.

## The four measurements {#quattro}

| Measurement | Value for {{pianeta}} | Value for the Earth in front of the Sun | Ratio |
|---|---|---|---|
| depth of the transit | 2,641 parts per million | 84 | 31.4 |
| duration of the central transit | 54.1 minutes | about 13 hours | 0.069 |
| probability of alignment | 4.47 per cent | 0.47 | 9.5 |
| semi-amplitude of the radial velocity | 2.07 metres per second | 0.09 | 23.0 |

The first, third and fourth rows favour {{pianeta}}, the second penalises it, and the overall balance stays clearly in favour of the local system.

The short duration deserves attention, because it has practical consequences for the strategy of observation. Fifty-four minutes of transit require a cadence of measurement of one minute or less to sample the ingress and the egress well, while a transit of thirteen hours tolerates a measurement every half hour, as Kepler did. In compensation a period of {{year|4}} days supplies a transit every two and a half days, and therefore tens of transits in a few months, which summed reduce the noise in proportion to the root of their number.

| Quantity | {{pianeta}} | Earth |
|---|---|---|
| transits in a terrestrial year | about 138 | 1 |
| hours of transit in a terrestrial year | about 125 | 13 |
| gain in signal-to-noise ratio by summing a year of data | about 11.8 times | reference |

The last row shows the cumulative advantage: the frequent repetition is worth as much as the greater depth.

## The contrast {#contrasto}

| Quantity | Value |
|---|---|
| ratio between the light reflected by the planet and that of the star | about 3.6 millionths |
| depth of the secondary eclipse in the thermal infrared | about 310 parts per million |
| angular separation seen from ten parsecs | 2.04 thousandths of a second of arc |

The second row indicates a measurement within reach of the current instruments, because a secondary eclipse of three hundred parts per million falls within the capabilities of the infrared photometry from space.

The secondary eclipse happens when the planet passes behind the star, and the fall of light measures the emission of the planet itself. From the comparison between the fall in the infrared and the one foreseen for a body in radiative equilibrium the temperature of the illuminated side is obtained, and from the variation of the light along the orbit the distribution of the temperature between the illuminated side and the one in shadow is obtained, and therefore the efficiency of the transport of heat operated by the atmosphere. For {{pianeta}}, with an atmosphere of {{pBar|2}} bars, the transport would be efficient and the difference between the two sides modest.

## What a distant observer would get wrong {#sbaglierebbe}

| Quantity deduced | Value that it would obtain | True value |
|---|---|---|
| radius of the planet | 1.1 terrestrial radii, with the uncertainty of the stellar radius | 1.1 |
| mass | 1.33 terrestrial masses, if the inclination is known from the transit | {{MRel|3}} |
| mean density | 5.5 grams per cubic centimetre | 5.51 |
| temperature of equilibrium | 342 kelvins, assuming an albedo | {{Teq|1}} |
| surface temperature | unknown with no spectroscopy | {{T|1}} |

The last row separates what is deduced from what is measured: the difference of {{greenhouse|1}} kelvins between the two temperatures depends on the atmosphere, and would stay inaccessible.

Ileana Scordato uses this table in the opening sessions to show that a well characterised system supplies mass, radius, density and temperature of equilibrium, and stays silent on all the rest: the composition of the atmosphere, the presence of clouds, the temperature at the ground, the existence of liquids. A distant observer would classify {{pianeta}} as a hot super-Earth well inside the inner limit of the habitable zone, a description that is correct and devoid of any information on the colony.

## The other two planets of the system {#altri}

The system of {{stella}} contains two other planets known to the programme, both inner with respect to the colony, and their study supplies the observatory with the only case of transits observable with continuity. The first, on an orbit of 0.0118 astronomical units, has a period of 1.16 days and produces a transit 1,180 parts per million deep; the second, at 0.0161 astronomical units, has a period of 1.85 days and a transit of 1,940 parts per million. Both transit, and their existence implies that the plane of the system is seen almost edge-on from the direction in which the observatory is found.

| Planet | Radius of the orbit | Period | Depth | Duration |
|---|---|---|---|---|
| first | 0.0118 astronomical units | 1.16 days | 1,180 parts per million | 41 minutes |
| second | 0.0161 | 1.85 | 1,940 | 48 |
| {{pianeta}} | {{a|4}} | {{year|4}} | 2,641 | 54 |

The third row concerns the colony itself, observable only in theory, because no observer is found in the appropriate direction.

The ratios among the three periods deserve attention. The ratio between the second and the first is worth 1.59, and that between the third and the second is worth 1.43: both fall close to ratios of simple whole numbers, respectively eight to five and seven to five, a condition that suggests an orbital resonance or a proximity to one. The programme has measured for three seasons the exact times of the transits of the two inner planets, seeking the variations that a gravitational interaction would produce, and has measured so far variations compatible with zero within two minutes.

| Pair | Ratio between the periods | Close whole ratio |
|---|---|---|
| second and first | 1.59 | eight to five, equal to 1.60 |
| {{pianeta}} and second | 1.43 | seven to five, equal to 1.40 |

The first row falls very close to the whole ratio, and Ileana Scordato considers the measurement of the variations of the times of transit the most promising route for obtaining the masses of the two inner planets with no spectrograph.

## Questions {#esercizi}

::: esercizio The ratio between the radii [base]
Why is the transit of {{pianeta}} thirty-one times deeper than the terrestrial one?
>>> soluzione
Because the star has a radius of 0.196 solar radii while the planet has 1.1 terrestrial radii: the ratio between the radii is worth 0.0514 against 0.00916, and the depth is its square.
:::

::: esercizio The advantage of the repetition [medio]
Why does the brevity of the period compensate for the brevity of the transit?
>>> soluzione
Because a period of {{year|4}} days supplies about one hundred and thirty-eight transits a year, that is, one hundred and twenty-five hours of transit against the thirteen of an annual planet: by summing the transits the signal-to-noise ratio grows with the root of their number.
:::

::: esercizio What would stay unknown [avanzato]
Which quantities of {{pianeta}} would a distant observer be unable to determine?
>>> soluzione
The composition of the atmosphere, the presence and the altitude of the clouds, the surface temperature and the existence of liquids. The transit and the radial velocities supply radius, mass and density, from which an overall composition compatible with a rocky body; the temperature of equilibrium follows from the flux received once an albedo is assumed, and the albedo itself requires a photometric measurement along the orbit. The difference of {{greenhouse|1}} kelvins between the temperature of equilibrium and the one at the ground depends on the greenhouse effect of the atmosphere, and therefore on its composition and its pressure, and requires spectroscopy during the transit. The following chapter of the volume treats precisely that measurement.
:::

## Sources {#fonti}

Notebook of the observatory of {{colonia}}, tables of the system. Book of the galaxy, chapter “Discovering exoplanets”, sections Radial velocities and Transits.
