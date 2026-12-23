---
id: m18
titolo: The limits of the curve model
sottotitolo: What the light response curve does not describe
tipo: limiti
livello: approfondisci
minuti: 45
luogo: minore:grotta
concetti: light-response curve; light saturation; compensation point; photoinhibition; quantum yield; dark reactions
fonti: H. Lambers et al., Plant Physiological Ecology, 3rd ed., chapter 2; notebook of the light of {{colonia}}; Book of the galaxy, chapter “Photosynthesis and the light of other stars”, section “Limits”
c-gr: g/9.81
---

The cave of volcanic origin below the plateau houses the control crops in the dark, and the comparison with those allows the respiration that appears in the curve to be measured.

## What the model contains {#contiene}

| Element | Present in the model |
|---|---|
| progressive saturation with the irradiance | yes |
| respiration as a constant term | yes |
| point of compensation as a consequence | yes |
| photoinhibition | no |
| dependence on the wavelength | no |
| dependence on the temperature | no |
| dependence on the carbon dioxide | no |
| history of exposure of the plant | no |

The five negative rows measure the extent of the problem, and the notebook of the light records that the model stays useful because the quantities absent can be treated separately.

| Form of the model | Expression |
|---|---|
| rectangular hyperbola | $A=A_{max}I/(K+I)-R_d$ |
| saturating exponential | $A=A_{max}(1-e^{-\alpha I/A_{max}})-R_d$ |
| non-rectangular hyperbola | solution of an equation of the second degree |

The third row describes the form most used in the literature, because it introduces a parameter of curvature that the first does not have, and the programme uses the first all the same for simplicity of calibration.

## The photoinhibition absent {#fotoinibizione}

| Prediction of the model | Observation |
|---|---|
| assimilation growing up to the asymptote | assimilation decreasing beyond 2,600 micromoles |
| no damage at high irradiance | cumulative damage |
| behaviour independent of the time of exposure | dependent |

The second row is the discrepancy that counts in the greenhouses, and the notebook of the light reports the values measured beside those predicted.

| Irradiance | Assimilation predicted | Measured |
|---|---|---|
| 1,000 micromoles | 14.7 | 14.5 |
| 2,000 | 16.2 | 15.9 |
| 2,600 | 16.6 | 15.8 |
| 3,400 | 16.9 | 14.2 |

The last row differs by sixteen per cent, and the difference grows with the time of exposure instead of staying constant, so it is not corrected with a simple calibration of the parameters.

## The wavelength absent {#lunghezza}

| Light | Irradiance | Assimilation measured |
|---|---|---|
| complete white | 1,000 micromoles | 14.5 |
| red at 660 nanometres | 1,000 | 15.1 |
| blue at 450 nanometres | 1,000 | 13.6 |
| green at 550 nanometres | 1,000 | 11.8 |

The four rows share the same number of photons and give results that differ by twenty-eight per cent, while the model predicts the same value for all of them.

| Explanation | Content |
|---|---|
| absorption different at the different wavelengths | the green penetrates and in part crosses the leaf |
| distribution between the two photosystems | the red excites the photosystem I preferentially |
| consequence for the model | a spectrum of action is needed instead of one curve alone |

The last row indicates the correction necessary, and the notebook of the light records that on {{pianeta}} the question weighs more than on Earth, because the spectrum of {{stella}} is shifted towards the blue.

## The time absent {#tempo}

| Temporal scale | Phenomenon | In the model |
|---|---|---|
| seconds | opening of the stomata | no |
| minutes | regulated thermal dissipation | no |
| hours | photoinhibition and recovery | no |
| days | acclimation of the pigments | no |
| weeks | morphology of the leaf | no |

None of the five rows appears in the model, which describes a stationary state, and the notebook of the light records that a measurement carried out during a transient gives values devoid of meaning.

| Quantity | Value at the stationary state | First two minutes after the switching on |
|---|---|---|
| assimilation at 1,000 micromoles | 14.5 | from 3 to 11 |
| stomatal conductance | full | opening |
| time to reach the regime | not applicable | from 8 to 15 minutes |

The third row fixes the time of waiting before every measurement, and the protocol of the greenhouses establishes it as fifteen minutes.

## When the model suffices {#basta}

| Use | Adequate |
|---|---|
| calculation of the point of compensation | yes |
| comparison between crops at equal conditions | yes |
| sizing of the screening | with the correction for the photoinhibition |
| prediction of the seasonal yield | no, a model of growth is needed |
| comparison between lights of different colour | no |

The third row describes the current use in the greenhouses, where the model supplies the value of saturation and the empirical correction supplies the rest.

| Procedure adopted | Content |
|---|---|
| curve measured with white light at fixed temperature and carbon dioxide | yes |
| correction for photoinhibition from an empirical table | yes |
| recalibration every season | yes |
| use outside the interval measured | excluded |

The last row is the rule that the notebook of the light repeats: a model calibrated between 0 and 3,400 micromoles says nothing beyond that limit, and the extrapolation is the commonest form of error in the registers of the first seasons.

## The temperature absent {#temperatura}

| Temperature in the greenhouse | Assimilation measured at 1,000 micromoles |
|---|---|
| 12 degrees | 8.9 |
| 18 | 12.4 |
| 24 | 14.5 |
| 30 | 14.1 |
| 36 | 10.7 |

The five rows describe a maximum around the twenty-four degrees, and the model of the curve does not contain it, because it treats the parameters as constants.

| Parameter | Dependence on the temperature |
|---|---|
| maximum assimilation | marked, with a maximum around 24 degrees |
| constant of half saturation | weak |
| respiration in the dark | growing, it doubles every ten degrees |

The last row has the effect that is simplest to treat, because the respiration follows a known exponential law, and the programme corrects it directly instead of recalibrating the whole curve.

## Questions {#esercizi}

::: esercizio The greater discrepancy [base]
At which irradiance does the model err most?
>>> soluzione
At 3,400 micromoles, where it predicts 16.9 and the measurement gives 14.2, with a difference of sixteen per cent due to the photoinhibition.
:::

::: esercizio The same number of photons [medio]
Why do lights of different colour with the same photon flux density give different assimilations?
>>> soluzione
Because the model presupposes that every photon is absorbed in the same way, while the absorption depends on the wavelength: the green in part crosses the leaf and the red and the blue excite the two photosystems in different proportions.
:::

::: esercizio The steady state [avanzato]
Why does a model of a stationary state make the measurements in the first minutes unusable?
>>> soluzione
Because it describes the regime reached when stomata, enzymes and mechanisms of dissipation have completed their response. In the first minutes the stomatal conductance is still increasing and the enzymatic apparatus is not activated, so the assimilation measured is lower than the value of the regime by a factor of up to five. Comparing that value with the curve means attributing to the model an error that comes from the protocol of measurement.
:::
