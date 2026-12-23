---
id: m18
titolo: The limits of climate models
sottotitolo: What a model with a single band does not describe
tipo: limiti
livello: approfondisci
minuti: 45
luogo: minore:grotta
concetti: grey atmosphere; optical depth; vertical temperature gradient; convection; multiple equilibria; climate sensitivity; ice and albedo feedback
fonti: J. F. Kasting, Runaway and moist greenhouse atmospheres and the evolution of Earth and Venus, Icarus, 1988; notebook of the climate of {{colonia}}; Book of the galaxy, chapter “Atmospheres, greenhouse effect and climate”, section “A model of the greenhouse effect”
c-gr: g/9.81
c-albp: 100*albedo
---

The cave of ice opened by the retreat of a serac keeps a constant temperature of 219 kelvins, and the programme uses it as an isothermal chamber of reference in order to calibrate the instruments.

## What the model with a single band contains {#contiene}

| Element | Present |
|---|---|
| global radiative balance | yes |
| greenhouse effect as optical depth | yes |
| albedo as a single parameter | yes |
| multiple equilibria | yes |
| variation with the latitude | no |
| meridional transport of heat | no |
| daily and seasonal cycle | no |
| vertical structure | no |

The four negative rows are all relevant on a real planet, and the notebook of the climate records that the first of them is the most serious for a partially frozen planet.

| Correction applied by the programme | Content |
|---|---|
| albedo by bands of latitude | it compensates in part for the fifth gap |
| vertical profile from the soundings | it compensates for the eighth |
| seasonal means | they compensate for the seventh |
| no correction for the meridional transport | gap accepted |

The last row entails a residual discrepancy, and the following section quantifies it.

## The meridional transport {#meridionale}

| Quantity | Value on {{pianeta}} |
|---|---|
| difference of temperature between equator and pole | 47 kelvins |
| difference foreseen with no transport | 68 kelvins |
| difference explained by the transport | 21 kelvins |
| fraction of the flux redistributed | 0.14 |

The last row is modest with respect to the terrestrial value of about 0.35, and the notebook of the climate attributes it to the rarefied atmosphere and to the absence of oceans.

| Planet | Fraction of the flux redistributed | Difference between equator and pole |
|---|---|---|
| {{pianeta}} | 0.14 | 47 kelvins |
| Earth | 0.35 | 45 |
| Mars | 0.10 | 60 |

The second row shows a difference similar to the local one with a transport two and a half times greater, and the reason is that the Earth, being warmer, would have a greater difference with no transport: the transport cancels forty-two kelvins of it against the twenty-one local ones.

## The grey model and the real bands {#bande}

| Characteristic of the real absorption | Consequence |
|---|---|
| bands separated by windows | part of the radiation leaves without being absorbed |
| saturation at the centre of the lines | the effect grows less than in proportion |
| dependence on the temperature | the coefficient varies with the altitude |
| overlap between different gases | on {{pianeta}} absent, a single gas |

The last row is the reason why the grey model works better here than elsewhere, and the notebook of the climate reports it as the advantage of an atmosphere with a single component.

| Quantity | Grey model | Calculation by bands |
|---|---|---|
| effective optical depth | 0.207 | 0.207, by construction |
| surface temperature | 225.16 kelvins | 225.1 |
| sensitivity to the doubling of the carbon dioxide | 3.4 degrees | 3.1 |
| temperature at 5 kilometres | 192.8 kelvins | 190.4 |

The third row shows a discrepancy of nine per cent, and the notebook of the climate records that the grey model overestimates the sensitivity because it ignores the windows, from which the radiation goes on leaving whatever the quantity of gas.

## What would be needed {#servirebbe}

| Element of the model | Available for {{pianeta}} |
|---|---|
| albedo by bands | yes, four bands |
| mean vertical profile | yes, 68 soundings |
| coefficients of absorption by bands | yes, from measurements in the laboratory |
| meridional transport | no, estimated by difference |
| cloud cover | not applicable, no cloud |

The fourth row is the only quantity estimated instead of measured, and the report of the sixth season proposes its determination from measurements of wind.

| Measurement proposed | Quantity that it would supply |
|---|---|
| anemometers at three latitudes | meridional flux of mass |
| tracers released | time of mixing between bands |
| profiles of temperature at different latitudes | meridional gradient at altitude |

The third row would require launches from sites other than the settlement, and Brattvåg records in the notebook of the climate that the programme has a single site of launch.

## The daily cycle neglected {#giornaliero}

| Quantity | Value |
|---|---|
| duration of the day | {{dayH|1}} hours |
| daily excursion of the temperature at the ground | 14 kelvins |
| excursion in the bottom of the penitentes | 23 kelvins |
| depth of penetration of the thermal wave into the ice | 31 centimetres |

The second row is modest with respect to the one of a planet with no air, and the notebook of the climate attributes it to the thermal inertia of the ice instead of to the atmosphere, too rarefied in order to transport heat.

| Effect of the daily cycle on the balance | Extent |
|---|---|
| correction to the mean effective temperature of emission | plus 0.3 kelvins |
| correction to the mean albedo, for the dependence on the angle | plus 0.018 |
| overall correction to the equilibrium temperature | minus 1.9 kelvins |

The last row exceeds the uncertainty of the measurement, and the programme has applied it for two seasons: the model with a single band with no correction would give 219.1 kelvins instead of 217.2.

## What a model by bands adds {#fasce}

| Quantity | Model with a single band | Model with four bands |
|---|---|---|
| albedo | one parameter | four |
| temperature | one | four |
| meridional transport | absent | parametrised |
| position of the unstable state | with an uncertainty of 0.09 | with an uncertainty of 0.03 |
| number of free parameters | two | six |

The last row is the cost of the refinement, and the notebook of the climate records that six free parameters on four measurements of albedo and four of temperature leave little margin of verification.

| Check that is possible | Model with a single band | With four bands |
|---|---|---|
| mean surface temperature | yes | yes |
| difference between equator and pole | no | yes |
| position of the unstable state | yes, with a wide uncertainty | yes |
| vertical profile | no, in both | no |

The second row is the check that the model by bands allows and the other does not, and the programme uses it as a criterion of acceptance: the model has to reproduce the 47 kelvins measured between equator and pole.

## Questions {#esercizi}

::: esercizio The most serious gap [base]
Which gap of the model with a single band weighs most on a partially frozen planet?
>>> soluzione
The absence of the variation with the latitude, because the cover of ice and the albedo change a great deal between equator and poles.
:::

::: esercizio The weak transport [medio]
Why does {{pianeta}} redistribute less flux than the Earth?
>>> soluzione
Because the atmosphere is worth {{pBar|4}} bar against 1.013 and the oceans are missing altogether. Both the vectors of the meridional transport are therefore far weaker, and the fraction redistributed falls from 0.35 to 0.14.
:::

::: esercizio The sensitivity overestimated [avanzato]
Why does the grey model overestimate the climate sensitivity by nine per cent?
>>> soluzione
Because it treats the atmosphere as if it absorbed in the same way at every infrared wavelength. In reality the carbon dioxide absorbs in bands, and between the one and the other windows remain from which the radiation leaves whatever the quantity of gas. On adding carbon dioxide the grey model increases the opacity everywhere, while the calculation by bands increases it only where the gas absorbs, and in the windows nothing changes. The difference is worth 0.3 degrees out of 3.4, and the notebook of the climate records that on an atmosphere with several gases, where the bands overlap, the discrepancy would be greater.
:::
