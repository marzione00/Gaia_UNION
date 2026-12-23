---
id: m16
titolo: Glossary of planetary climate
sottotitolo: The words of the notebook of the climate, with the values of {{pianeta}}
tipo: glossario
livello: base
minuti: 35
luogo: minore:attrezzatura
concetti: atmospheric pressure; atmospheric composition; optical depth; Beer–Lambert law; grey atmosphere; greenhouse effect; emissivity; vertical temperature gradient; adiabatic gradient; emission level; convection; ice and albedo feedback; water-vapour feedback; climate sensitivity; multiple equilibria; carbonate-silicate cycle; albedo
fonti: notebook of the climate of {{colonia}}; J. F. Kasting, Runaway and moist greenhouse atmospheres and the evolution of Earth and Venus, Icarus, 1988; Book of the galaxy, chapter “Atmospheres, greenhouse effect and climate”, section “Glossary”
c-gr: g/9.81
c-albp: 100*albedo
c-co2p: 100*co2
---

The store of the atmospheric equipment preserves the instruments cited in these entries, and the glossary reports for each one the value measured on {{pianeta}}.

## The quantities of the atmosphere {#atmosfera}

| Term | Definition | Local value |
|---|---|---|
| surface pressure | weight of the column per unit of area | {{pBar|4}} bar |
| mass per unit of area | pressure divided by the gravity | 134 kilograms per square metre |
| composition | fraction in volume of the components | {{co2p|1}} per cent of carbon dioxide |
| scale of height | altitude in which the pressure falls by a factor of e | 3.7 kilometres |

The last row follows from the mean temperature, from the gravity and from the molar mass, and the notebook of the climate compares it with the 8.5 terrestrial kilometres.

| Term | Definition |
|---|---|
| optical depth | dimensionless quantity that measures the opacity of a layer |
| law of Beer and Lambert | the intensity transmitted falls as the exponential of the optical depth |
| coefficient of absorption | optical depth per unit of mass and of path |
| grey atmosphere | which absorbs in the same way at every infrared wavelength |

The last row is the idealisation on which the formula of Eddington rests, and on {{pianeta}} the approximation holds better than on the Earth because the atmosphere contains a single absorbing gas.

## The thermal quantities {#termiche}

| Term | Definition | Local value |
|---|---|---|
| equilibrium temperature | the one that balances absorption and emission | {{Teq|2}} kelvins |
| surface temperature | the one measured at the ground | {{T|2}} kelvins |
| greenhouse effect | difference between the two | 7.99 degrees |
| vertical thermal gradient | decrease of the temperature with the altitude | 11.8 kelvins per kilometre |
| dry adiabatic gradient | $g/c_p$ | 13.5 kelvins per kilometre |
| level of emission | altitude from which the planet radiates towards space | 0.61 kilometres |

The fourth row and the fifth differ by thirteen per cent, and the ratio between the two measures how much the convection contributes to the vertical transport.

## The feedbacks {#retroazioni}

| Term | Sign | Active on {{pianeta}} |
|---|---|---|
| feedback of the ice and of the albedo | positive | yes, dominant |
| feedback of the water vapour | positive | no, atmosphere too cold |
| feedback of the clouds | uncertain | no, no cloud |
| emission of a black body | negative | yes |
| cycle of the carbonates and of the silicates | negative | no, liquid water is missing |

The fourth row is the only negative feedback that is active, and on its own it stabilises the climate without taking it back above the point of fusion.

| Term | Definition | Local value |
|---|---|---|
| climate sensitivity | variation of temperature for a doubling of the carbon dioxide | 3.4 degrees |
| factor of amplification | ratio between sensitivity with and without feedbacks | 1.1 |
| multiple equilibria | several stable states at equal external conditions | two, with an unstable one between them |
| hysteresis | dependence of the state on the history | interval from 1,035 to 2,484 watts per square metre |

The last row comprises the present flux of {{S|0}} watts per square metre, and the notebook of the climate reports it as the operational definition of a planet with two states.

## The quantities of the balance {#bilancio}

| Term | Definition | Local value |
|---|---|---|
| albedo | fraction of the flux reflected without being absorbed | {{albp|0}} per cent |
| stellar flux | power per unit of surface perpendicular to the rays | {{S|0}} watts per square metre |
| emissivity | fraction of the emission of a black body radiated | 0.96 for the ice |
| radiative balance | equality between energy absorbed and emitted | verified within 1 per cent |

The third row concerns the surface instead of the atmosphere, and the notebook of the climate recommends not confusing it with the optical depth, which describes the path through the gas.

| Term | Definition |
|---|---|
| convection | transport of heat by movement of mass |
| troposphere | region in which the convection contributes to the transport |
| stratosphere | region in radiative equilibrium, almost isothermal |
| tropopause | altitude of passage between the two |

The last row on {{pianeta}} lies at 11.2 kilometres, and the notebook records that its definition is less sharp than on the Earth because the local convection is weak.

## The instruments cited {#strumenti}

| Instrument | Quantity | Uncertainty |
|---|---|---|
| capacitance barometer | surface pressure | 1.2 per cent |
| mass spectrometer | composition | 0.8 per cent |
| banded infrared radiometer | optical depth | 7 per cent |
| albedometer | local albedo | 4 per cent |
| network of probes in the ice | surface temperature | 0.2 degrees |
| radiosondes on a balloon | vertical profile | 0.4 kelvins |
| radar from the ground and orbital | thickness of the ice cap | 20 per cent |

The last row has the greatest uncertainty of the set, and the notebook of the climate records that it derives from the density of the ice, poorly known because it contains dust in a variable proportion.

| Derived quantity | Instruments | Resulting uncertainty |
|---|---|---|
| equilibrium temperature | radiometer and albedometer | 1.4 kelvins |
| greenhouse effect | probes and the preceding quantity | 0.5 kelvins |
| vertical gradient | radiosondes | 0.6 kelvins per kilometre |
| position of the unstable state | albedo by bands and model | 0.03 in albedo |

The last row is the most elaborate determination of the list, because it requires both the measurements of albedo by bands and a climatic model that connects them.

## The principal relations {#relazioni}

| Relation | Expression | Where it is used |
|---|---|---|
| law of Beer and Lambert | $I=I_0e^{-\tau}$ | attenuation along a path |
| grey atmosphere | $T_s=T_{eq}(1+3\tau/4)^{1/4}$ | surface temperature |
| dry adiabatic gradient | $g/c_p$ | vertical structure |
| scale of height | $RT/(Mg)$ | profile of pressure |
| mass per unit of area | $p/g$ | quantity of gas in a column |
| greenhouse effect by levels | gradient times altitude of the level | alternative reading |

The six rows compose the minimum set that the notebook of the climate requires of whoever works on the data, and the second is the only one that presupposes a model instead of a physical law.

| Relation | Hypotheses that are necessary |
|---|---|
| law of Beer and Lambert | absorption proportional to the path |
| grey atmosphere | absorption equal at every wavelength, radiative equilibrium |
| adiabatic gradient | expansion with no exchanges of heat |
| scale of height | isothermal atmosphere |

The last row is a hypothesis that no real atmosphere satisfies, and the notebook records that the scale of height is therefore to be understood as a local value instead of as a constant of the planet.

## Questions {#esercizi}

::: esercizio Optical depth and emissivity [base]
What is the difference between optical depth and emissivity?
>>> soluzione
The optical depth describes the opacity of a path through the gas; the emissivity describes how much of the emission of a black body a surface radiates.
:::

::: esercizio The two gradients [medio]
What does the ratio between the gradient measured and the adiabatic gradient measure?
>>> soluzione
How much the convection contributes to the vertical transport: on {{pianeta}} it is worth 0.874, so the gradient stays below the adiabatic one and the convection intervenes without dominating.
:::

::: esercizio The hysteresis as a definition [avanzato]
Why does the interval of hysteresis define a planet with two states?
>>> soluzione
Because a planet has two stable states exactly when the flux that it receives falls inside that interval. Above the upper limit only the state free of ice is stable, because the ice cap would melt in any case; below the lower limit only the frozen state is, because the ice cap would form in any case. Inside the interval both resist, and which one is realised depends on the history. On {{pianeta}} the interval goes from 1,035 to 2,484 watts per square metre and the present flux is worth {{S|0}}, so the planet is found in the condition in which the orbital position does not determine the climate.
:::
