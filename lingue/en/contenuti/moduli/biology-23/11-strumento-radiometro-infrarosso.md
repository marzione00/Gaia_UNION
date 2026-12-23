---
id: m11
titolo: The band infrared radiometer
sottotitolo: How an optical depth is measured from the ground
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: optical depth; Beer–Lambert law; emissivity; emission level; radiative balance
fonti: manual of the instruments of {{colonia}}; notebook of the climate of {{colonia}}; Book of the galaxy, chapter “Atmospheres, greenhouse effect and climate”, section “Why some gases retain the heat”
c-gr: g/9.81
---

The outpost on the eastern ridge houses the banded infrared radiometer, placed there in order to have a free horizon towards the zenith and towards the ground.

## The principle {#principio}

| Component | Function |
|---|---|
| rotating mirror | it alternates the view between the sky, the ground and a reference black body |
| band filters | they select the interval from 13 to 17 micrometres and the one from 8 to 12 |
| cooled pyroelectric detector | it measures the flux in each band |
| reference black body | it supplies the absolute scale |

The first row is the element that makes the measurement differential, because it compares three sources in the same optical path instead of relying on a stored calibration.

| Band | Interval | What it measures |
|---|---|---|
| band of the carbon dioxide | from 13 to 17 micrometres | emission of the atmosphere |
| window | from 8 to 12 micrometres | emission of the ground |
| ratio between the two | not applicable | optical depth in the band |

The second row is the band in which the local atmosphere is almost transparent, and the comparison with the first separates the atmospheric contribution from the surface one.

## The two measurements {#misure}

| Quantity | Mean value on {{pianeta}} |
|---|---|
| radiance of the sky in the band of the carbon dioxide | 0.37 watts per square metre per steradian |
| radiance of the sky in the window | 0.021 |
| radiance of the ground in the window | 1.82 |
| ratio between sky and ground in the band | 0.187 |

The last row is the quantity that supplies the optical depth, because for an isothermal layer the ratio between the radiance emitted and the one of the ground is worth $1-e^{-\tau}$, which for $\tau=0.207$ gives 0.187 precisely.

| Approximation | Validity | Error on {{pianeta}} |
|---|---|---|
| ratio equal to the optical depth | for $\tau$ much smaller than one | 10 per cent |
| ratio equal to $1-e^{-\tau}$ | always, for an isothermal layer | below 0.5 per cent |
| correction for the temperature of the layer | necessary | included |

The second row is the relation that the manual prescribes, and the third recalls that the layer emits at its own temperature instead of at the one of the ground.

## What falsifies the measurement {#falsa}

| Problem | Effect | Remedy |
|---|---|---|
| thin clouds of ice | they increase the radiance of the sky | exclusion of the profiles with a sky that is not clear |
| dust in suspension | additional emission in the window | check with the band at 11 micrometres |
| frost on the window of the instrument | emission from the instrument itself | heating of the window |
| drift of the reference black body | error of scale | monthly check with the triple point of water |

The third row is the dominant problem on {{pianeta}}, where the temperature of {{Tc|1}} degrees takes the carbon dioxide close to the point of deposition on the cold surfaces.

| Days since the last defrosting | Overestimate of the radiance of the sky |
|---|---|
| 1 | below 1 per cent |
| 3 | 4 |
| 7 | 11 |
| 15 | 26 |

The last row corresponds to an error on the optical depth of twenty-six per cent, and the manual prescribes for this reason the defrosting every two local days.

## Calibration {#taratura}

| Operation | Frequency |
|---|---|
| comparison with the internal black body | at every cycle of the mirror |
| check of the black body with the triple point of water | monthly |
| control of the transmission of the filters | seasonal |
| comparison with the radiometer of the soundings | at every launch |

The first row happens thirty times a minute, and it is what makes the measurement independent of the drift of the detector.

| Drift measured over six seasons | Value |
|---|---|
| sensitivity of the detector | minus 6.2 per cent |
| temperature of the reference black body | unchanged within 0.1 kelvins |
| transmission of the filters | minus 1.4 per cent |
| optical depth measured | unchanged within 3 per cent |

The last row is the reason why the instrument stays reliable: the drift of the detector cancels in the continuous comparison with the black body, and only the one of the filters remains.

## The comparison with the soundings {#sondaggi}

| Quantity | From the radiometer at the ground | From the radiometer of the balloons |
|---|---|---|
| total optical depth | 0.21 | 0.207 |
| radiance of the sky in the band | 0.37 watts per square metre per steradian | not measurable from the balloon |
| cumulated transmittance by altitudes | not measurable from the ground | yes |
| altitude of the level of emission | not measurable from the ground | 0.61 kilometres |

The two columns measure complementary quantities, and the notebook of the climate records that neither of the two suffices on its own in order to check the model.

| Quantity | Supplied from the ground | From the balloon |
|---|---|---|
| total optical depth | yes | yes |
| vertical distribution of the opacity | no | yes |
| continuous series in time | yes, every ten minutes | no, twelve profiles per season |
| independence of the conditions of launch | yes | no |

The third row is the decisive advantage of the measurement from the ground, because it allows rapid variations to be followed that twelve profiles per season would not capture.

## The measurement of the radiance of the ground {#suolo}

| Quantity | Value |
|---|---|
| radiance of the ground in the window | 1.82 watts per square metre per steradian |
| corresponding temperature for a black body | 223.9 kelvins |
| temperature measured by the probes | 225.2 |
| emissivity implied | 0.976 |

The last row follows from the ratio between the two temperatures raised to the fourth, and it agrees with the value in the literature for water ice within two per cent.

| Surface | Emissivity in the infrared |
|---|---|
| water ice | 0.96 |
| fresh snow | 0.99 |
| basalt | 0.94 |
| pale dust | 0.91 |

The four rows differ little, and the notebook of the climate records that the infrared emissivity of the natural surfaces is almost always close to unity: it is the albedo in the visible that varies a great deal.

## Questions {#esercizi}

::: esercizio The two bands [base]
Why does the instrument measure in two bands instead of in one?
>>> soluzione
Because the band from 13 to 17 micrometres measures the emission of the atmosphere and the one from 8 to 12, where the atmosphere is almost transparent, measures the emission of the ground: the ratio between the two supplies the optical depth.
:::

::: esercizio The defrosting [medio]
Why is the window of the instrument to be defrosted every two local days?
>>> soluzione
Because the frost emits in the infrared and adds to the radiance of the sky: after seven days the overestimate reaches eleven per cent and after fifteen twenty-six, that is, far beyond the uncertainty of the measurement.
:::

::: esercizio The drift that cancels out [avanzato]
Why does the optical depth stay reliable despite the drift of the detector?
>>> soluzione
Because the rotating mirror compares sky, ground and reference black body in the same optical path thirty times a minute. A loss of sensitivity of the detector reduces the three signals in the same proportion, so their ratio stays unchanged: over six seasons the sensitivity has fallen by 6.2 per cent and the optical depth measured by 3. The residue comes from the transmission of the filters, which acts on one band alone and does not cancel, and for this reason the manual prescribes its seasonal control.
:::
