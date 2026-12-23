---
id: m01
titolo: Albedo and radiative balance
sottotitolo: How much the surface reflects and what follows from it for the temperature
tipo: capitolo
livello: base
minuti: 90
luogo: colonia
concetti: albedo; radiative balance; equilibrium temperature; greenhouse effect
fonti: notebook of the albedo of {{colonia}}, series of six seasons; G. L. Stephens et al., The albedo of Earth, Reviews of Geophysics, 2015; Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Opening”
c-gr: g/9.81
c-albp: 100*albedo
c-fluxp: 100*flux
c-co2p: 100*co2
c-dayh: dayH
---

{{colonia}} stands on a basaltic plateau at half the height between the plain and the cultivated slopes, and the reason for its position is that from there bare soil and vegetation are seen in a single field.

## The balance of a planet {#bilancio}

A planet receives energy from its own star and emits it as a warm body. At equilibrium the two quantities equal each other, and the temperature that results depends on three quantities alone: the flux received, the fraction reflected and the capacity of the atmosphere to retain the outgoing radiation.

| Quantity | Symbol | Value on {{pianeta}} |
|---|---|---|
| flux received at the top of the atmosphere | $S$ | {{S|1}} watts per square metre |
| fraction reflected | $A$ | {{albedo|4}} |
| equilibrium temperature | $T_{eq}$ | {{Teq|2}} kelvins |
| contribution of the greenhouse effect | not applicable | {{greenhouse|1}} kelvins |
| mean temperature at the ground | $T$ | {{T|2}} kelvins, that is, {{Tc|2}} degrees |

The second row is the quantity with which this chapter is concerned, because it is the only one of the five on which life has a direct and measurable effect.

The relation between the first three is

$$T_{eq}=\left(\frac{S(1-A)}{4\sigma}\right)^{1/4}$$

where $\sigma$ is worth $5.670\times10^{-8}$ watts per square metre per kelvin to the fourth. The factor of four in the denominator takes account of the fact that the planet intercepts the radiation over a disc and re-emits it from a sphere, whose surface is four times greater.

| Step of the calculation for {{pianeta}} | Value |
|---|---|
| flux absorbed, $S(1-A)$ | 1,010.75 watts per square metre |
| divided by $4\sigma$ | $4.457\times10^{9}$ kelvins to the fourth |
| fourth root | {{Teq|2}} kelvins |
| plus the greenhouse effect | {{T|2}} kelvins |

The last row is the temperature that the instruments measure, and the agreement between calculation and measurement is the control that the programme repeats every season.

## What albedo means {#albedo}

| Term | Definition |
|---|---|
| surface albedo | fraction reflected by a material, measured at the ground |
| planetary albedo | fraction reflected by the whole planet, clouds included |
| Bond albedo | integrated over all the wavelengths and all the directions |
| geometric albedo | referred to the backward reflection alone |

The third row is the quantity that enters the radiative balance, and the notebook of the albedo specifies that the other three are used for different purposes and are not to be substituted for it.

| Surface on {{pianeta}} | Albedo measured |
|---|---|
| bare dry basalt | 0.11 |
| bare wet basalt | 0.07 |
| dark vegetation cover | 0.16 |
| intermediate vegetation cover | 0.27 |
| pale vegetation cover | 0.42 |
| pale mineral crusts | 0.51 |
| seasonal frost | 0.66 |

The difference between the third and the fifth rows is the object of the entire programme, because two living covers differ between themselves more than the bare soil differs from either of them.

## The mean that counts {#media}

The planetary albedo is a mean weighted on the areas instead of an arithmetic mean of the materials. A surface that covers five per cent of the planet contributes five per cent of its own reflectance, and this makes the cover a quantity as important as the reflectance.

| Contribution to the global albedo | Area | Albedo | Product |
|---|---|---|---|
| bare soil | 0.54 | 0.11 | 0.0594 |
| dark vegetation | 0.09 | 0.16 | 0.0144 |
| intermediate vegetation | 0.14 | 0.27 | 0.0378 |
| pale vegetation | 0.10 | 0.42 | 0.0420 |
| pale crusts | 0.07 | 0.51 | 0.0357 |
| frost | 0.06 | 0.66 | 0.0396 |
| sum | 1.00 | not applicable | 0.2289 |

The last row gives the surface albedo, and the difference with respect to the {{albp|2}} per cent measured from the orbit is due to the clouds, which reflect on their own account.

| Contribution | Value |
|---|---|
| surface albedo | 0.2289 |
| contribution of the clouds | 0.0520 |
| planetary albedo | {{albedo|4}} |

The second row is the most variable of the three, and the notebook of the albedo records that the cloud cover on {{pianeta}} oscillates between nineteen and twenty-seven per cent in the course of the long year.

## The sensitivity of the temperature {#sensibilita}

On differentiating the relation of the balance with respect to the albedo one obtains

$$\frac{dT_{eq}}{dA}=-\frac{T_{eq}}{4(1-A)}$$

which on {{pianeta}} is worth minus 89.8 kelvins per unit of albedo, that is, 0.898 kelvins for every hundredth.

| Variation of albedo | Variation of equilibrium temperature |
|---|---|
| plus 0.01 | minus 0.90 kelvins |
| plus 0.05 | minus 4.61 |
| minus 0.05 | plus 4.38 |
| plus 0.10 | minus 9.49 |

The variations are not symmetrical because the relation is not linear, and the notebook of the albedo reports for this reason the values calculated instead of multiplying the derivative.

| Albedo | Equilibrium temperature | Temperature at the ground |
|---|---|---|
| 0.16 | 268.61 kelvins | 20.01 degrees |
| 0.20 | 265.35 | 16.75 |
| {{albedo|4}} | {{Teq|2}} | {{Tc|2}} |
| 0.32 | 254.79 | 6.19 |
| 0.36 | 250.96 | 2.35 |
| 0.42 | 244.86 | minus 3.75 |

The first and the last rows correspond to the albedos of the two extreme living covers: if either of the two covered the entire planet, the mean temperature would differ by twenty-three degrees between the two cases.

## Why life enters the balance {#vita}

| Route of action of life on the albedo | Example |
|---|---|
| direct cover of the soil | vegetation in place of bare rock |
| modification of the surface roughness | absorption through multiple reflections |
| production of nuclei of condensation | variation of the cloud cover |
| retention of snow or frost | shading that delays the melting |

The first row is the one that the programme measures, because it is the only one in which the relation between cause and effect is direct and quantifiable with the instruments available.

| Route of action | Effect estimated on the global albedo of {{pianeta}} |
|---|---|
| direct cover | 0.027 between seasonal minimum and maximum |
| roughness | about 0.004 |
| nuclei of condensation | not measured |
| retention of frost | about 0.01 |

The third row is the gap that Sandvik signals in every report, because an effect that is not measured is not an absent effect.

## The seasons of {{pianeta}} {#stagioni}

The year lasts {{year|1}} terrestrial days and the inclination of the axis is worth {{tilt|1}} degrees, so the seasons are weak yet very long: each one exceeds four hundred terrestrial days, and the vegetation has time to extend and withdraw a great deal.

| Local season | Total vegetation cover | Surface albedo |
|---|---|---|
| maximum of growth | 0.33 | 0.2289 |
| decline | 0.27 | 0.2159 |
| minimum | 0.14 | 0.2019 |
| recovery | 0.23 | 0.2131 |

The difference between the first and the third rows is worth 0.027 of albedo in the opposite direction to the one that would be expected, because the withdrawal of the vegetation lays bare dark basalt: the albedo falls and the equilibrium temperature rises by 2.39 kelvins.

## The measurement from the orbit and from the ground {#misure}

The two measurements of the albedo are obtained with different instruments and answer different questions. The orbital photometer integrates over the whole illuminated disc and supplies the planetary albedo, the one that enters the balance. The albedometers at the ground measure the ratio between reflected and incident radiation on a surface of a few square metres, and serve to build the weighted mean.

| Comparison | Orbital photometer | Albedometer at the ground |
|---|---|---|
| area integrated | the entire disc | a few square metres |
| it comprises the clouds | yes | no |
| cadence | one measurement per rotation | continuous |
| uncertainty | 0.006 | 0.004 |

The second row is the difference that counts, because the clouds contribute 0.0520 to the planetary albedo and no albedometer at the ground sees them.

| Station at the ground | Prevalent surface | Mean albedo over the season |
|---|---|---|
| plateau of the colony | bare basalt | 0.112 |
| eastern slope | intermediate vegetation | 0.268 |
| northern basin | pale vegetation | 0.417 |
| terraces of the village | crops | 0.243 |
| western plain | pale crusts | 0.509 |
| high valley | seasonal frost | 0.651 |

The fourth row comes from the stations placed with the consent of the village, and the notebook of the albedo records that the crops of the terraces have a reflectance intermediate between the dark vegetation and the pale one.

## The control of closure {#chiusura}

Every season the programme verifies that the weighted mean of the measurements at the ground, summed with the contribution of the clouds, reproduces the albedo measured from the orbit. A disagreement indicates an error in one of the two series or else a surface not represented by the stations.

| Season | Albedo from the orbit | Weighted mean plus clouds | Difference |
|---|---|---|---|
| first | 0.2764 | 0.2731 | 0.0033 |
| second | 0.2802 | 0.2818 | minus 0.0016 |
| third | 0.2851 | 0.2795 | 0.0056 |
| fourth | 0.2787 | 0.2802 | minus 0.0015 |
| fifth | 0.2824 | 0.2836 | minus 0.0012 |
| sixth | {{albedo|4}} | 0.2809 | none |

The third row grazes the combined uncertainty of 0.0072 without exceeding it, and the investigation attributed the difference to a flowering of pale crusts in the western plain that no station covered at the time.

| Consequence of the investigation | Provision |
|---|---|
| insufficient cover of the pale crusts | two stations added in the plain |
| no station on the shaded slopes | one station added |
| cadence of the images too sparse | taken to one every ten days |

The last row made it possible to follow the seasonal withdrawal of the vegetation instead of interpolating it, and since then the difference between the two series stays below 0.002.

## Sources of the data {#dati}

| Series | Period covered | Instrument |
|---|---|---|
| planetary albedo | six local seasons | orbital photometer |
| surface albedo | six seasons | albedometers at the ground, twelve stations |
| vegetation cover | six seasons | images in three bands |
| seasons of growth | many generations | count kept at {{villaggio}} |

The last row covers a far longer period than the other three, and the programme cites it as the only control available on the variations prior to the arrival of the instruments.

## Questions {#esercizi}

::: esercizio The equilibrium temperature [base]
Calculate the equilibrium temperature of {{pianeta}} from the data of the chapter.
>>> soluzione
$T_{eq}=(1405.58\cdot(1-0.2809)/(4\cdot5.670\times10^{-8}))^{1/4}=(4.457\times10^{9})^{1/4}={{Teq|2}}$ kelvins.
:::

::: esercizio The surface albedo [medio]
Verify the weighted sum of the surface albedo with the data of the table of the areas.
>>> soluzione
$0.54\cdot0.11+0.09\cdot0.16+0.14\cdot0.27+0.10\cdot0.42+0.07\cdot0.51+0.06\cdot0.66=0.2289$.
:::

::: esercizio The seasonal variation [avanzato]
Why does the seasonal variation of the cover produce a measurable effect on the temperature, while the variation of the roughness does not?
>>> soluzione
Because the effects are compared with the sensitivity of 0.898 kelvins per hundredth of albedo. The cover varies by 0.19 in area between maximum and minimum, and since the covers differ from the bare soil by about 0.15 in mean reflectance, the global albedo shifts by 0.027, that is, by 2.39 kelvins. The roughness shifts the albedo by 0.004, that is, by 0.36 kelvins, which stays below the uncertainty of 0.5 kelvins on the mean temperature. The first effect comes out of the noise, the second stays inside it.
:::

## Sources {#fonti}

Notebook of the albedo of {{colonia}}, series of six local seasons. G. L. Stephens et al., The albedo of Earth, Reviews of Geophysics, 2015. Count of the seasons of growth kept at {{villaggio}}, used with the consent of the village. Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Opening”.
