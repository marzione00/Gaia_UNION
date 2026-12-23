---
id: m11
titolo: The cavity radiometer and the albedometer
sottotitolo: How a flux is measured in absolute value
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: stellar flux; albedo; radiative balance; Stefan–Boltzmann law
fonti: manual of the instruments of {{colonia}}; notebook of the zone of {{colonia}}; Book of the galaxy, chapter “The habitable zone”, section “The flux of a star”
c-gr: g/9.81
---

The outpost on the southern ridge houses the radiometric instruments, placed there to have a free horizon in both directions.

## The cavity radiometer {#cavita}

| Component | Function |
|---|---|
| blackened conical cavity | it absorbs almost all the radiation that enters it |
| electrical reference heater | it reproduces the same heating with a known power |
| differential thermopile | it compares the exposed cavity with the shielded one |
| diaphragm of known aperture | it defines the area of collection |

The second row is the element that makes the measurement absolute, because the flux is obtained from the electrical power necessary in order to produce the same heating instead of from an external calibration.

| Quantity of the instrument in use | Value |
|---|---|
| area of the diaphragm | 50.27 square millimetres |
| absorption of the cavity | 0.9997 |
| uncertainty in absolute value | 2 per cent |
| time of response | 8 seconds |
| interval of measurement | from 10 to 5,000 watts per square metre |

The third row is the uncertainty that the programme considers its own reference, and the manual of the instruments records that it derives above all from the area of the diaphragm and from the thermal losses of the cavity.

## The albedometer {#albedometro}

| Component | Function |
|---|---|
| two sensors facing each other, one upwards and one downwards | they measure incident and reflected |
| domes of quartz | they protect from the dust while letting the visible pass |
| spirit level | it guarantees the horizontality |
| height of mounting | it defines the area of ground observed |

The fourth row is the quantity that decides what the instrument measures, and the manual prescribes a height of two metres, which gathers ninety-seven per cent of the signal from a circle of twelve metres of radius.

| Quantity | Value |
|---|---|
| height of mounting | 2.0 metres |
| radius of the circle that supplies ninety-seven per cent of the signal | 12 metres |
| corresponding surface | 452 square metres |
| uncertainty on the albedo | 4 per cent |

The second row explains why the albedo measured by the outpost differs from that of the planet: the instrument sees the basalt of the plateau instead of the mean among basalt, dust, crusts and ice.

## What falsifies the measurements {#falsa}

| Problem | Effect | Remedy |
|---|---|---|
| dust on the domes | underestimate of the incident | daily cleaning |
| instrument out of level | erroneous ratio | check at every intervention |
| shadow of the operator or of the pole | underestimate | mounting to the north of the path |
| condensation inside the domes | additional scattering | desiccant replaced every season |

The first row is the dominant problem on {{pianeta}}, where the storms deposit pale dust that alters the apparent albedo of the ground as well.

| Days from the cleaning | Underestimate of the incident flux |
|---|---|
| 1 | below one per cent |
| 5 | 3 |
| 15 | 9 |
| 40 | 21 |

The last row corresponds to the interval observed after the second interruption of the series, and the notebook of the zone reports it in order to justify the daily cadence of the cleaning.

## Calibration {#taratura}

| Operation | Frequency |
|---|---|
| comparison between the exposed cavity and the reference heater | at every measurement |
| check of the area of the diaphragm with a microscope | annual |
| comparison between albedometer and radiometer on the incident channel | monthly |
| replacement of the desiccant | seasonal |

The third row is the control that ties the two instruments, because the albedometer measures a ratio and the radiometer an absolute value: the comparison transfers the scale from the one to the other.

| Drift measured in one local year | Value |
|---|---|
| sensitivity of the radiometer | minus 0.4 per cent |
| sensitivity of the sensors of the albedometer | minus 2.1 per cent, equal on the two channels |
| ratio between the two channels | unchanged within 0.3 per cent |

The last row is the reason why the measurement of albedo stays reliable in spite of the drift: the quantity is a ratio, and a drift common to the two sensors cancels out in it.

## The corrections to be applied {#correzioni}

| Correction | Typical extent at midday |
|---|---|
| zenithal angle of the star | up to 4 per cent |
| atmospheric transmission | 1.7 per cent |
| temperature of the cavity | below 0.5 per cent |
| residual dust on the domes | up to 1 per cent after the cleaning |

The first row is the greatest correction and the simplest, because it depends on the cosine alone of the angle between the normal to the instrument and the direction of the star.

| Local hour | Zenithal angle | Cosine | Flux corrected |
|---|---|---|---|
| midday | 2.4 degrees | 0.999 | 3,013 watts per square metre |
| two hours before | 17.6 | 0.953 | 3,010 |
| four hours before | 35.1 | 0.818 | 3,008 |
| six hours before | 53.2 | 0.599 | 3,005 |

The last column stays constant within 0.3 per cent, and this constancy is the check that the angular correction is applied correctly: the flux perpendicular to the rays does not depend on the hour.

## The comparison between the instruments {#confronto}

| Instrument | Quantity | Calibration |
|---|---|---|
| cavity radiometer | absolute flux | internal, with an electrical heater |
| albedometer | ratio | relative, transferred from the radiometer |
| infrared radiometer | flux in the infrared | with a reference black body |
| probes of the ground | temperature | with the triple point of the water |

The fourth row is the most stable calibration of the set, because the triple point of the water is a physical constant reproducible with a sealed cell.

| Chain of calibration | Passages | Uncertainty accumulated |
|---|---|---|
| from the electrical power to the flux | 1 | 2 per cent |
| from the flux to the albedo | 2 | 4 |
| from the albedo to the equilibrium temperature | 3 | 1.1 degrees |

The last row shows the attenuation produced by the fourth root, and the manual of the instruments records that a chain of three passages stays acceptable precisely thanks to that.

## Questions {#esercizi}

::: esercizio The absolute measurement [base]
What makes the measurement of the cavity radiometer absolute?
>>> soluzione
The electrical reference heater: the flux is obtained from the electrical power that produces the same heating of the cavity, so the measurement goes back to electrical quantities instead of to an external calibration.
:::

::: esercizio The dust [medio]
Why is the cleaning of the domes daily?
>>> soluzione
Because the dust deposits rapidly: after five days the underestimate of the incident flux reaches three per cent, that is, one and a half times the uncertainty of the instrument, and after forty days twenty-one per cent.
:::

::: esercizio The drift that cancels out [avanzato]
Why does the albedo stay reliable in spite of the drift of the sensors?
>>> soluzione
Because the albedo is the ratio between two measurements carried out with sensors of the same type. If both lose sensitivity in the same proportion, the ratio stays unchanged: in one local year the two channels fell by 2.1 per cent and their ratio changed by 0.3. The same drift would make an absolute measurement of flux unreliable, and for this reason the incident channel is compared every month with the cavity radiometer, which has a calibration of its own that is internal.
:::
