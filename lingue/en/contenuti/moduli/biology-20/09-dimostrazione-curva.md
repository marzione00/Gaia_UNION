---
id: m09
titolo: Where the response curve comes from
sottotitolo: Demonstration of the hyperbolic shape and of the point of compensation
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: light-response curve; compensation point; light saturation; quantum yield; photon
fonti: H. Lambers et al., Plant Physiological Ecology, 3rd ed., chapter 2; J. R. Morris et al., Biology: How Life Works, 2nd ed., §26.2; Book of the galaxy, chapter “Photosynthesis and the light of other stars”, section “The light response curve”
c-gr: g/9.81
---

The rock arch on the ridge to the west offers shade for the whole local morning, and the derivation that follows was written there during a survey.

## The model {#modello}

| Hypothesis | Content |
|---|---|
| the centres of reaction are finite in number | yes |
| every centre processes one photon at a time | yes |
| after the processing the centre stays occupied for a fixed time | yes |
| the respiration is independent of the light | approximation |

The third row introduces the dead time, which is the physical origin of the saturation: an occupied centre gathers no further photons, and with a great deal of light almost all the centres turn out to be occupied.

| Quantity | Symbol |
|---|---|
| number of centres per unit of surface | $N$ |
| time of processing | $\tau$ |
| irradiance | $I$ |
| cross-section of capture | $\sigma$ |

The fourth row describes the effectiveness with which a centre intercepts the photons, and its product with the irradiance gives the frequency of capture of a free centre.

## The fraction occupied {#frazione}

| Passage | Result |
|---|---|
| frequency of capture of a free centre | $\sigma I$ |
| fraction of free centres at equilibrium | $1/(1+\sigma I\tau)$ |
| speed of processing per unit of surface | $N\sigma I/(1+\sigma I\tau)$ |

The third row is already the shape sought, and dividing numerator and denominator by $\sigma\tau$ one obtains

$$A_\text{gross}=\frac{(N/\tau)\,I}{1/(\sigma\tau)+I}$$

| Correspondence with the formula used | Quantity |
|---|---|
| $A_\text{max}=N/\tau$ | maximum gross assimilation |
| $K=1/(\sigma\tau)$ | irradiance of half saturation |

The first row has a direct meaning: the maximum depends on the number of centres divided by the time of processing, so a plant increases its own maximum by multiplying the centres or by speeding them up.

## The net assimilation {#netta}

Subtracting the respiration one obtains the formula of the chapter:

$$A=\frac{A_\text{max}\,I}{K+I}-R_d$$

| Behaviour | Region of the curve |
|---|---|
| $I\ll K$ | almost linear course, slope $A_\text{max}/K$ |
| $I\approx K$ | half of the gross maximum |
| $I\gg K$ | saturation, $A\to A_\text{max}-R_d$ |

The first row defines the apparent quantum yield: the initial slope is the number of molecules fixed per photon, and it is the quantity that the comparison between different spectra brings into play.

| Quantity | Value for the legume |
|---|---|
| initial slope | 0.100 |
| slope in the blue | 0.072 |
| ratio | 0.72 |

The last row coincides with the ratio between the quantum efficiencies measured, and the demonstration shows why: the initial slope is precisely the quantum efficiency, so a different spectrum modifies it directly.

## The compensation point {#compensazione}

Setting the net assimilation to zero one obtains

$$I_c=\frac{K\,R_d}{A_\text{max}-R_d}$$

| Passage | Result |
|---|---|
| $A_\text{max}I/(K+I)=R_d$ | condition of compensation |
| resolution for $I$ | $I_c=KR_d/(A_\text{max}-R_d)$ |
| approximation for $R_d\ll A_\text{max}$ | $I_c\approx KR_d/A_\text{max}$ |

The third row is the form that the notebook of the light uses in the rapid calculations, and its error stays below five per cent as long as the respiration is below a twentieth of the maximum assimilation.

| Crop | Exact value | Approximation | Error |
|---|---|---|---|
| cereal | 26.7 | 24.0 | 10 per cent |
| legume | 22.2 | 20.0 | 10 |
| leaf vegetable | 19.4 | 17.1 | 11 |

The third column systematically underestimates, because the approximation neglects the respiration in the denominator, and the notebook records that the error goes in the same direction in all the cases.

## What the model does not describe {#nondescrive}

| Phenomenon absent | Real effect |
|---|---|
| photoinhibition | the curve would descend at very high irradiance |
| limitation by carbon dioxide | it lowers $A_\text{max}$ |
| closure of the stomata | it lowers $A_\text{max}$ in conditions of stress |
| variation of the respiration with the light | the respiration falls in the light |

The first row is the limit that counts on {{pianeta}}: the formula predicts a flat saturation, while the measurements with no screen show a fall beyond the two thousand five hundred micromoles.

| Irradiance | Prediction of the formula | Measurement |
|---|---|---|
| 1,800 | 16.0 | 15.8 |
| 2,500 | 16.6 | 15.1 |
| 3,400 | 16.9 | 11.4 |

The last row shows a discrepancy of thirty-two per cent, and for this reason the notebook of the light prescribes not extrapolating the curve beyond the interval in which it was measured.

Lindblad records that the formula stays useful precisely because its failure is informative: the departure between prediction and measurement quantifies the photoinhibition with no requirement of a measurement of fluorescence.

## How a curve is measured {#misura}

| Step | Operation | Duration |
|---|---|---|
| 1 | selection of a mature and exposed leaf | 10 minutes |
| 2 | housing in the chamber of the instrument | 10 minutes |
| 3 | wait for the stabilisation at high light | 30 minutes |
| 4 | measurements at decreasing irradiance, eight levels | 4 hours |
| 5 | measurement in the dark for the respiration | 30 minutes |
| 6 | fitting of the curve to the points | 30 minutes |

The fourth step proceeds from high light to low light instead of in the opposite direction, because the opening of the stomata responds slowly and an increasing sequence would leave the stomata closed in the first points.

| Sequence | Assimilation at 400 micromoles |
|---|---|
| decreasing, after high light | 11.3 |
| increasing, from the dark | 7.9 |

The second row underestimates by thirty per cent, and the notebook of the light reports the comparison because the error was present in the curves of the first season, measured in an increasing sequence.

## Numerical verification {#verifica}

| Irradiance | Value calculated | Value measured | Discrepancy |
|---|---|---|---|
| 150 micromoles | 6.57 | 6.4 | 0.17 |
| 400 | 11.33 | 11.1 | 0.23 |
| 1,200 | 15.14 | 15.0 | 0.14 |
| 2,800 | 16.67 | 15.6 | 1.07 |

The last row contains a discrepancy five times greater than the others, and the demonstration indicates it as the upper limit of the interval in which the model is usable.

| Interval | Mean discrepancy | Judgement |
|---|---|---|
| from 0 to 1,800 micromoles | 0.18 | model adequate |
| from 1,800 to 2,600 | 0.41 | still usable |
| beyond 2,600 | 1.07 and growing | correction necessary |

The last row establishes the threshold beyond which the programme applies the empirical table of photoinhibition instead of the curve alone.

## Questions {#esercizi}

::: esercizio The origin of the saturation [base]
What causes the saturation in the model?
>>> soluzione
The time of processing: an occupied centre of reaction gathers no further photons, so with a great deal of light almost all the centres turn out to be occupied and the overall speed stops at the value $N/\tau$.
:::

::: esercizio The initial slope [medio]
Why is the initial slope of the curve the quantum efficiency?
>>> soluzione
Because at low irradiance almost all the centres are free and every photon absorbed is processed: the ratio between assimilation and irradiance is then the number of molecules fixed per photon, which is the definition of quantum efficiency.
:::

::: esercizio Why the formula fails [avanzato]
Why does the formula overestimate the assimilation at high irradiance?
>>> soluzione
Because it contains no photoinhibition. The model assumes that an occupied centre returns free after a fixed time, while in high light a fraction of the centres is damaged and requires repair, which lasts much longer than the time of processing. The real curve descends instead of flattening, and the discrepancy between prediction and measurement, equal to thirty-two per cent at 3,400 micromoles, measures precisely the fraction of centres inactivated.
:::
