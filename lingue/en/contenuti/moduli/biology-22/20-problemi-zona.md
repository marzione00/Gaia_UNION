---
id: m20
titolo: Problems on the habitable zone
sottotitolo: Fourteen exercises on the data of {{colonia}}
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: stellar flux; inverse-square law; albedo; equilibrium temperature; Stefan–Boltzmann law; greenhouse effect; emissivity; one-layer model; habitable zone; effective flux
fonti: notebook of the zone of {{colonia}}; J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; Book of the galaxy, chapter “The habitable zone”, section “Exercises”
c-gr: g/9.81
c-fluxp: 100*flux
---

The wreck of the module of descent, kept where it set down, houses the station of calculation of the programme, and the data of these problems come from the notebook kept there.

## Reference data {#dati}

| Quantity | Symbol | Value |
|---|---|---|
| luminosity of {{stella}} | $L$ | {{Lstar|2}} solar luminosities |
| orbital distance of {{pianeta}} | $d$ | {{a|3}} astronomical units |
| albedo of {{pianeta}} | $A$ | {{albedo|4}} |
| solar flux at the Earth | $S_\oplus$ | 1,361 watts per square metre |
| constant of Stefan and Boltzmann | $\sigma$ | 5.670×10⁻⁸ watts per square metre per kelvin to the fourth |
| emissivity of the local atmosphere | $\varepsilon$ | 0.070 |

The first three rows suffice for the problems on the radiative balance, and the last two for those on the greenhouse effect.

| Relation | Expression |
|---|---|
| flux in terrestrial units | $S/S_\oplus=L/d^2$ |
| equilibrium temperature | $T_{eq}=[(1-A)S/(4\sigma)]^{1/4}$ |
| surface temperature at one layer | $T_s=T_{eq}[2/(2-\varepsilon)]^{1/4}$ |
| distance of a limit | $d=\sqrt{L/S_{eff}}$ |
| temperature of the layer | $T_a=T_s/2^{1/4}$ |

The five rows cover all the calculations of this module, and the notebook of the zone recommends checking the units before every numerical substitution.

## Effective fluxes of the limits {#efficaci}

| Limit | Effective flux |
|---|---|
| recent Venus | 1.776 |
| moist greenhouse | 1.107 |
| maximum greenhouse | 0.356 |
| early Mars | 0.320 |

The four rows serve the problems on the limits, and the first two values delimit the inner edge in the two versions, optimistic and conservative.

## Method of resolution {#metodo}

| Step | Content |
|---|---|
| to identify the quantity required | with its unit |
| to convert the temperatures into kelvins | before any power |
| to write the relation in symbolic form | before substituting |
| to check the units | flux and luminosity in particular |
| to substitute and calculate | with four figures for the temperatures |

The second step is the control that the notebook of the zone recommends most insistently, because the fourth power of a temperature in degrees has no physical meaning and the error stays invisible in the result.

| Frequent error | Effect on the result |
|---|---|
| temperature in degrees in the law of Stefan and Boltzmann | result devoid of sense |
| flux in terrestrial units confused with watts per square metre | factor of 1,361 |
| albedo confused with the fraction absorbed | temperature wrong by shortfall |
| forgetting of the four at the denominator | temperature greater by forty per cent |

The last row corresponds to a factor equal to the fourth root of four, that is, 1.414, and it is the error most difficult to identify because the result stays plausible.

## Quantities of comparison {#confronto}

| Planet or body | Flux in terrestrial units | Albedo | Equilibrium temperature |
|---|---|---|---|
| Mercury | 6.67 | 0.088 | 164 degrees |
| Venus | 1.91 | 0.77 | minus 47 |
| Earth | 1.00 | 0.29 | minus 18 |
| Mars | 0.43 | 0.25 | minus 63 |
| {{pianeta}} | {{flux|3}} | {{albedo|4}} | 45 |

The five rows serve the problems of comparison, and the notebook of the zone recommends checking them with the formula instead of assuming them.

| Useful quantity | Value |
|---|---|
| stay on the main sequence of a star of mass $M$ | about $10\cdot M/L$ billion years |
| mass of {{stella}} | 1.88 solar masses |
| radius of {{pianeta}} | {{R|0}} kilometres |
| surface gravity | {{g|2}} metres per second squared |

The last row enters no problem of this module, and the notebook reports it because it serves the calculations on the lithostatic pressure recalled in the module on the limits of the concept.

## Exercises {#esercizi}

::: esercizio The flux at two astronomical units [base]
Calculate the flux that {{stella}} supplies at two astronomical units.
>>> soluzione
$S/S_\oplus=12.30/2^2=3.076$, so $S=3.076\cdot1361=4186$ watts per square metre.
:::

::: esercizio The local equilibrium temperature [base]
Calculate the equilibrium temperature of {{pianeta}} from the flux and from the albedo.
>>> soluzione
$T_{eq}=[(1-0.2396)\cdot3057/(4\cdot5.670\times10^{-8})]^{1/4}=[1.025\times10^{10}]^{1/4}=318.2$ kelvins, that is, 45.0 degrees.
:::

::: esercizio The surface temperature [base]
Calculate the surface temperature with the one-layer model.
>>> soluzione
$T_s=318.2\cdot[2/(2-0.070)]^{1/4}=318.2\cdot1.00895=321.0$ kelvins, that is, 47.9 degrees.
:::

::: esercizio The temperature of the layer [base]
Calculate the temperature of the atmospheric layer.
>>> soluzione
$T_a=T_s/2^{1/4}=321.0/1.1892=269.9$ kelvins, that is, minus 3.2 degrees.
:::

::: esercizio The limit of the moist greenhouse [base]
Calculate the distance of the limit of the moist greenhouse around {{stella}}.
>>> soluzione
$d=\sqrt{L/S_{eff}}=\sqrt{12.30/1.107}=\sqrt{11.11}=3.334$ astronomical units.
:::

::: esercizio The temperature at the inner limit [medio]
Calculate the equilibrium temperature that {{pianeta}} would have at the limit of the moist greenhouse, for an equal albedo.
>>> soluzione
The flux is worth $1.107\cdot1361=1507$ watts per square metre, so $T_{eq}=[(1-0.2396)\cdot1507/(4\sigma)]^{1/4}=266.6$ kelvins, that is, minus 6.5 degrees.
:::

::: esercizio The orbit for the point of fusion [medio]
At what distance from {{stella}} would a planet with the albedo of {{pianeta}} have an equilibrium temperature equal to zero degrees?
>>> soluzione
By imposing $T_{eq}=273.15$ kelvins one obtains $S=4\sigma T^4/(1-A)=1660$ watts per square metre, that is, 1.220 terrestrial fluxes, and $d=\sqrt{12.30/1.220}=3.175$ astronomical units.
:::

::: esercizio The emissivity from the temperature [medio]
Obtain the emissivity of the atmosphere from the two temperatures measured.
>>> soluzione
From the ratio $r=T_s/T_{eq}=321.03/318.19=1.00893$ one obtains $\varepsilon=2-2/r^4=2-2/1.0362=0.070$.
:::

::: esercizio The maximum heating [medio]
Which surface temperature would {{pianeta}} have with an atmosphere completely opaque in the infrared, in the one-layer model?
>>> soluzione
$T_s=318.2\cdot2^{1/4}=318.2\cdot1.1892=378.4$ kelvins, that is, 105.2 degrees.
:::

::: esercizio The comparison with the Earth [medio]
Calculate the equilibrium temperature of the Earth and compare it with that of {{pianeta}}.
>>> soluzione
With $S=1361$ and $A=0.29$: $T_{eq}=[0.71\cdot1361/(4\sigma)]^{1/4}=255.5$ kelvins, that is, minus 17.7 degrees, against the 45.0 of {{pianeta}}, with a difference of 62.7 degrees.
:::

::: esercizio The width of the zone [avanzato]
Calculate the width of the conservative zone around {{stella}} and compare it with the solar one.
>>> soluzione
Around {{stella}} the zone goes from $\sqrt{12.30/1.107}=3.334$ to $\sqrt{12.30/0.356}=5.879$ astronomical units, so it is 2.545 wide. Around the Sun it goes from $\sqrt{1/1.107}=0.950$ to $\sqrt{1/0.356}=1.676$, so 0.726. The ratio between the two widths is worth 3.51, that is, the root of the luminosity, because the zone dilates in proportion to the distance instead of to the amplitude in flux.
:::

::: esercizio The time on the main sequence [avanzato]
Estimate the stay of {{stella}} on the main sequence and compare it with the history of life on the Earth.
>>> soluzione
The time scales as the ratio between mass and luminosity: $t\approx10\cdot(1.88/12.30)=1.53$ billion years. On the Earth the complex cells appeared about 1.8 billion years ago, so the whole stay of {{stella}} on the main sequence is shorter than that interval.
:::

::: esercizio The albedo that does not suffice [avanzato]
Which albedo would take {{pianeta}} to an equilibrium temperature of zero degrees, and why would this not make it habitable?
>>> soluzione
By imposing $T_{eq}=273.15$ one obtains $(1-A)=4\sigma T^4/S=0.413$, that is, $A=0.587$. A permanent cloud cover would be needed, so a dense atmosphere that {{pianeta}} does not have, and the pressure, twenty-two times below the minimum for a stable ocean, and the presence of water would stay unsatisfied in any case.
:::

::: esercizio Column and pressure [avanzato]
{{pianeta}} has 3.06 millibar of carbon dioxide in column against the 0.4 terrestrial ones, and a greenhouse effect of 2.84 degrees against 32.7. Explain the discrepancy.
>>> soluzione
The absorption depends on the quantity of gas and on the width of the lines, which grows with the total pressure. At {{pBar|3}} bar the lines stay narrow and the radiation passes between one and the other; at one bar they broaden until they cover continuous intervals. The resulting emissivity is worth 0.070 against 0.77, and the heating passes from 2.84 to 32.7 degrees.
:::
