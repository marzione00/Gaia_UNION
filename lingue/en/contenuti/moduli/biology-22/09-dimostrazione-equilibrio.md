---
id: m09
titolo: From the Stefan–Boltzmann law to equilibrium temperature
sottotitolo: Derivation of the formula and of the one-layer model
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:arco
concetti: Stefan–Boltzmann law; equilibrium temperature; radiative balance; albedo; one-layer model; emissivity
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 11th ed., chapter 7; notebook of the zone of {{colonia}}; Book of the galaxy, chapter “The habitable zone”, section “The equilibrium temperature”
c-gr: g/9.81
---

The rock arch on the edge of the crater offers the point from which the whole plateau is observed, and the programme holds the exercises of calculation there in a suit.

## The starting point {#partenza}

| Element | Content |
|---|---|
| law of Stefan and Boltzmann | $j=\sigma T^4$ for a black body |
| constant | $\sigma=5.670\times10^{-8}$ watts per square metre per kelvin to the fourth |
| form for a grey body | $j=\varepsilon\sigma T^4$ |
| hypothesis of the calculation | the planet emits like a black body in the infrared |

The fourth row is the approximation that the module on the experiment checks on the plates, where the paints have an emissivity close to unity and the polished aluminium does not.

## The radiative equilibrium {#equilibrio}

| Step | Result |
|---|---|
| energy intercepted per second | $\pi R^2 S$ |
| fraction absorbed | $(1-A)$ |
| energy absorbed | $\pi R^2(1-A)S$ |
| energy emitted | $4\pi R^2\sigma T^4$ |
| equality | $\pi R^2(1-A)S=4\pi R^2\sigma T^4$ |
| simplification | $(1-A)S=4\sigma T^4$ |
| solution | $T_{eq}=[(1-A)S/(4\sigma)]^{1/4}$ |

The sixth row contains the notable property of the derivation: the radius disappears, so the result holds for a planet of any dimension.

| Dimensional check | Content |
|---|---|
| first member | watts per square metre |
| second member | watts per square metre per kelvin to the fourth, by kelvins to the fourth |
| outcome | the two parts have the same units |

The third row closes the control, and the notebook of the zone prescribes carrying it out before every numerical substitution.

## The one-layer model {#strato}

| Hypothesis | Content |
|---|---|
| isothermal layer at temperature $T_a$ | simplification |
| transparent in the visible | it lets the stellar flux pass |
| emissivity $\varepsilon$ in the infrared | it absorbs and emits the same fraction |
| emission upwards and downwards equal | consequence of the isotropy |

The fourth row is the ingredient that produces the greenhouse effect, and the rest of the derivation puts it into an equation.

| Balance | Equation |
|---|---|
| at the layer | $\varepsilon\sigma T_s^4=2\varepsilon\sigma T_a^4$ |
| whence | $T_a^4=T_s^4/2$ |
| at the ground | $\sigma T_s^4=(1-A)S/4+\varepsilon\sigma T_a^4$ |
| substituting | $\sigma T_s^4=\sigma T_{eq}^4+\varepsilon\sigma T_s^4/2$ |
| collecting | $\sigma T_s^4(1-\varepsilon/2)=\sigma T_{eq}^4$ |
| solution | $T_s=T_{eq}[2/(2-\varepsilon)]^{1/4}$ |

The second row contains the result that makes the layer colder than the ground by a factor equal to the fourth root of two, and this difference of temperature is what allows the transfer of energy downwards.

## The borderline cases {#limiti}

| Emissivity | Factor | Surface temperature |
|---|---|---|
| 0 | 1.000 | equal to the equilibrium one |
| 0.070, like {{pianeta}} | 1.00893 | 321.03 kelvins |
| 0.5 | 1.0746 | 341.9 |
| 1 | 1.1892 | 378.4 |

The last row is the maximum allowed by the model, and the notebook of the zone signals it as the limit beyond which a calculation with several layers is required.

| Generalisation to several opaque layers | Factor |
|---|---|
| one layer | $2^{1/4}=1.189$ |
| two layers | $3^{1/4}=1.316$ |
| $n$ layers | $(n+1)^{1/4}$ |

The last row shows that the heating grows slowly with the number of layers, and in order to double the temperature fifteen of them would be needed, because the fourth root of sixteen is worth two.

## Check on the data of {{colonia}} {#verifica}

| Quantity | Value calculated | Value measured |
|---|---|---|
| equilibrium temperature | 318.19 kelvins | 318.2 from the outgoing radiation |
| surface temperature with an emissivity of 0.070 | 321.03 | 321.0 from the network of probes |
| mean descending radiation | 21.1 watts per square metre | 21 |
| temperature of the atmospheric layer | 269.9 kelvins | 271 from the radiometric sounding |

The last row is the most stringent check, because the temperature of the layer follows from the relation $T_a=T_s/2^{1/4}$ and no measurement entered its calculation.

| Discrepancy | Value |
|---|---|
| on the surface temperature | 0.03 kelvins |
| on the descending radiation | 0.5 per cent |
| on the temperature of the layer | 1.1 kelvins |

The last row falls within the uncertainty of the sounding, which is worth two kelvins, and Baldracchi records in the notebook of the zone that the agreement holds because the local atmosphere is truly thin and almost isothermal.

## The comparison with the experiment of the plates {#lastre}

| Configuration | Ratio between emitting and intercepting area | Factor on the temperature |
|---|---|---|
| sphere | 4 | 1.000 |
| plate with an insulated back | 1 | 1.414 |
| plate with two faces | 2 | 1.189 |

The second row describes the configuration of the experiment, and it explains why the plates reach temperatures much higher than the equilibrium temperature of the planet for an equal flux.

| Quantity | Black plate of the experiment | {{pianeta}} |
|---|---|---|
| flux | 1,000 watts per square metre | 3,057 |
| albedo | 0.06 | {{albedo|4}} |
| emissivity | 0.96 | 1, by hypothesis |
| geometrical ratio | 1 | 4 |
| equilibrium temperature | 89 degrees | 45 |

The last row shows that the plate is hotter than the planet in spite of a flux three times smaller, and the cause lies entirely in the geometrical ratio.

## The hypothesis of uniform temperature {#uniforme}

| Hypothesis | Content |
|---|---|
| the planet has a single temperature | simplification |
| in reality it varies with the latitude and with the hour | on {{pianeta}} by 71 degrees in one day |
| the emission depends on the fourth power | a mean of temperatures does not give the mean of the emissions |
| consequence | the equilibrium temperature overestimates the effective mean |

The third row contains the mathematical problem: the mean of the fourth power exceeds the fourth power of the mean, so a planet with strong excursions radiates more than its mean temperature suggests.

| Case | Mean temperature | Effective temperature of emission |
|---|---|---|
| uniform at 321 kelvins | 321 | 321 |
| half at 357 and half at 286 kelvins | 321 | 327 |
| half at 393 and half at 250 | 321 | 343 |

The last row shows a discrepancy of twenty-two kelvins for an equal mean, and the notebook of the zone records that on {{pianeta}}, with an excursion of 71 degrees, the correction is worth about six kelvins, a little beyond the uncertainty of the calculation, so recorded and not applied.

## Questions {#esercizi}

::: esercizio The radius that disappears [base]
Why does the equilibrium temperature not depend on the radius of the planet?
>>> soluzione
Because the radius appears squared in both the members of the balance, in the area of the disc that intercepts and in that of the sphere that emits, so it is simplified.
:::

::: esercizio The colder layer [medio]
Why is the atmospheric layer colder than the ground by a factor equal to the fourth root of two?
>>> soluzione
Because it absorbs the radiation of the ground once alone and re-emits it twice, upwards and downwards: the balance gives $T_a^4=T_s^4/2$, so $T_a=T_s/2^{1/4}$, that is, 16 per cent less in absolute temperature.
:::

::: esercizio The independent check [avanzato]
Why is the temperature of the layer the most stringent check?
>>> soluzione
Because it is the only quantity of the model that does not enter its calibration. The emissivity was obtained from the equilibrium and surface temperatures, and checked with the ratio between descending and ascending radiation: two roads that use the same quantities. The temperature of the layer follows instead from the relation $T_a=T_s/2^{1/4}$ alone, that is, from a prediction of the model, and the radiometric sounding measures it independently. The agreement within 1.1 kelvins on an uncertainty of two therefore confirms the structure of the model instead of its parameters.
:::
