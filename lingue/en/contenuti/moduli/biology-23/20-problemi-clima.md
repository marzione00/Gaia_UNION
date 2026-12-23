---
id: m20
titolo: Problems on the greenhouse effect and climate
sottotitolo: Fourteen exercises on the data of {{colonia}}
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: optical depth; Beer–Lambert law; grey atmosphere; greenhouse effect; adiabatic gradient; emission level; albedo; equilibrium temperature; multiple equilibria; climate sensitivity
fonti: notebook of the climate of {{colonia}}; J. F. Kasting, Runaway and moist greenhouse atmospheres and the evolution of Earth and Venus, Icarus, 1988; Book of the galaxy, chapter “Atmospheres, greenhouse effect and climate”, section “Exercises”
c-gr: g/9.81
c-albp: 100*albedo
---

The wreck of the descent module, preserved on the ice where it settled, houses the station of calculation of the programme, and the data of these problems come from the notebook kept there.

## Reference data {#dati}

| Quantity | Symbol | Value |
|---|---|---|
| stellar flux | $S$ | {{S|0}} watts per square metre |
| albedo | $A$ | {{albedo|2}} |
| equilibrium temperature | $T_{eq}$ | {{Teq|2}} kelvins |
| surface temperature | $T_s$ | {{T|2}} kelvins |
| infrared optical depth | $\tau$ | 0.207 |
| gravity | $g$ | {{g|2}} metres per second squared |
| specific heat of the carbon dioxide | $c_p$ | 844 joules per kilogram and kelvin |
| surface pressure | $p$ | {{pPa|0}} pascals |

The first five rows serve the problems on the balance and on the greenhouse effect, the other three those on the vertical structure.

| Relation | Expression |
|---|---|
| equilibrium temperature | $T_{eq}=[(1-A)S/(4\sigma)]^{1/4}$ |
| grey atmosphere | $T_s=T_{eq}(1+3\tau/4)^{1/4}$ |
| law of Beer and Lambert | $I=I_0e^{-\tau}$ |
| dry adiabatic gradient | $g/c_p$ |
| mass per unit of area | $p/g$ |
| greenhouse effect by levels | gradient times altitude of the level of emission |

The six rows cover all the sums of this module, and the notebook of the climate recommends converting the temperatures into kelvins before every power.

## Constants and conversions {#costanti}

| Constant | Value |
|---|---|
| constant of Stefan and Boltzmann | 5.670×10⁻⁸ watts per square metre per kelvin to the fourth |
| specific heat of the ice | 2,000 joules per kilogram and kelvin |
| latent heat of fusion of the ice | 334 kilojoules per kilogram |
| density of the ice | 917 kilograms per cubic metre |

The last three rows serve the problems on the energy of the transition, and the notebook records that the specific heat of the ice depends on the temperature and that the value reported is the mean over the interval from 225 to 273 kelvins.

| Recurrent conversion | Factor |
|---|---|
| from degrees to kelvins | to add 273.15 |
| from local years to terrestrial days | multiply by {{year|1}} |
| from kelvins per kilometre to kelvins per metre | divide by a thousand |
| from joules to kilowatt hours | divide by 3.6 million |

The four rows suffice for all the sums of the module, and the second is the one that the classes forget most often when they compare the times of transition with the history of the planet.

## Warnings {#avvertenze}

| Indication | Content |
|---|---|
| significant figures | three, unless indicated otherwise |
| temperatures | always in kelvins in the calculations, in degrees in the comments |
| comparison with the value measured | reported where available |

The second row is the rule that the notebook of the climate repeats on every page of calculation, because the fourth power of a temperature in degrees has no physical meaning.

## Quantities of comparison {#confronto}

| Planet | Flux in terrestrial units | Albedo | Optical depth | Greenhouse effect |
|---|---|---|---|---|
| Venus | 1.91 | 0.77 | almost 150 | over 500 degrees |
| Earth | 1.00 | 0.29 | 0.84 | 32.7 |
| Mars | 0.43 | 0.25 | about 0.1 | about 5 |
| {{pianeta}} | {{flux|4}} | {{albedo|2}} | 0.207 | 7.99 |

The four rows serve the problems of comparison, and the notebook of the climate recommends verifying them with the formulas instead of assuming them.

| Useful quantity | Value |
|---|---|
| specific heat of the air at constant pressure | 1,005 joules per kilogram and kelvin |
| specific heat of the carbon dioxide | 844 |
| molar mass of the carbon dioxide | 0.044 kilograms per mole |
| gas constant | 8.314 joules per mole and kelvin |

The last two rows serve the calculation of the scale of height, and the notebook records that for {{pianeta}} it gives 3.7 kilometres against the 8.5 terrestrial ones.

## What the problems put to the test {#prova}

| Group of exercises | Quantities involved | Level |
|---|---|---|
| from the first to the fifth | radiative balance and structure of the atmosphere | basic |
| from the sixth to the tenth | inversions of the formulas and comparisons | intermediate |
| from the eleventh to the fourteenth | interpretation and limits of the models | advanced |

The third row comprises the problems that require a result to be explained instead of calculated, and the notebook of the climate records that they are the ones on which the classes spend the most time.

| Recurrent error in the tests | Effect |
|---|---|
| temperatures in degrees in the powers | result devoid of sense |
| optical depth confused with the emissivity | wrong greenhouse effect |
| albedo confused with the fraction absorbed | temperature wrong by deficit |
| scale of height confused with the altitude of the tropopause | wrong profile |

The last row is the most recent error of the list, appeared after the introduction of the soundings, and the notebook records that the two quantities on {{pianeta}} are worth 3.7 and 11.2 kilometres.

## Exercises {#esercizi}

::: esercizio The equilibrium temperature [base]
Calculate the equilibrium temperature of {{pianeta}}.
>>> soluzione
$T_{eq}=[(1-0.56)\cdot1147/(4\cdot5.670\times10^{-8})]^{1/4}=[2.225\times10^{9}]^{1/4}=217.2$ kelvins.
:::

::: esercizio The surface temperature [base]
Calculate the surface temperature from the grey model.
>>> soluzione
$T_s=217.17\cdot(1+0.75\cdot0.207)^{1/4}=217.17\cdot1.0367=225.2$ kelvins.
:::

::: esercizio The transmittance [base]
Which fraction of the radiation of the ground crosses the atmosphere without being absorbed?
>>> soluzione
$e^{-0.207}=0.813$, that is, 81.3 per cent.
:::

::: esercizio The adiabatic gradient [base]
Calculate the dry adiabatic gradient of {{pianeta}}.
>>> soluzione
$g/c_p=11.42/844=0.01354$ kelvins per metre, that is, 13.5 kelvins per kilometre.
:::

::: esercizio The mass of the column [base]
Calculate the atmospheric mass per unit of area.
>>> soluzione
$p/g=1528/11.42=134$ kilograms per square metre.
:::

::: esercizio The optical depth for the point of fusion [medio]
Which optical depth would take the surface to 273.15 kelvins?
>>> soluzione
$1+3\tau/4=(273.15/217.17)^4=2.502$, so $\tau=4(1.502)/3=2.00$, that is, almost ten times the present one.
:::

::: esercizio The altitude of the level of emission [medio]
Obtain the altitude of the level of emission from the gradient and from the greenhouse effect.
>>> soluzione
By dividing the greenhouse effect by the gradient: $7.99/13.5=0.59$ kilometres. The value measured by the soundings is 0.61.
:::

::: esercizio The albedo of the free state [medio]
Calculate the surface temperature with an albedo of 0.22 and the same optical depth.
>>> soluzione
$T_{eq}=[(1-0.22)\cdot1147/(4\sigma)]^{1/4}=250.6$ kelvins, so $T_s=250.6\cdot1.0367=259.8$ kelvins.
:::

::: esercizio The doubling of the carbon dioxide [medio]
With the optical depth growing as the root of the quantity of gas, calculate the surface temperature after a doubling.
>>> soluzione
$\tau=0.207\cdot\sqrt2=0.293$, so $T_s=217.17\cdot(1+0.75\cdot0.293)^{1/4}=228.2$ kelvins: an increase of 3.1 degrees.
:::

::: esercizio The mass for the point of fusion [medio]
How much atmosphere would be needed in order to take the optical depth to 2.00?
>>> soluzione
With $\tau$ proportional to the root of the mass: $m=134\cdot(2.00/0.207)^2=1.25\times10^{4}$ kilograms per square metre, that is, a pressure of 1.43 bar.
:::

::: esercizio The comparison with the Earth [avanzato]
{{pianeta}} has twenty times the terrestrial carbon dioxide in a column and a greenhouse effect four times smaller. Explain the discrepancy and estimate the effect that the same mass would have at one bar of total pressure.
>>> soluzione
The absorption depends on the width of the lines, which grows with the total pressure through the effect of the collisions. At {{pBar|4}} bar the lines stay extremely narrow and the radiation passes in the intervals between the one and the other. On taking the same mass to one bar of total pressure, with an inert gas as a diluent, the width would grow by a factor of sixty-six and the optical depth by about an order of magnitude, up to values around 2: the surface would rise above the point of fusion of the water.
:::

::: esercizio The two states [avanzato]
Verify that at an equal flux two stable states exist and estimate the albedo of the unstable state.
>>> soluzione
With an albedo of 0.56 the surface temperature is worth 225.2 kelvins, low enough for the ice to remain; with an albedo of 0.22 it is worth 259.8 kelvins, high enough for the ice to stay unformed at the low latitudes. Both the states are therefore coherent with themselves. The unstable state is found where the temperature is only just sufficient to maintain the existing cover: the measurements by bands place it at an albedo of 0.38, to which a surface temperature of 245.3 kelvins corresponds.
:::

::: esercizio The energy of the transition [avanzato]
Estimate how much time the fusion of the ice cap would require if the albedo fell to 0.22, with a mass of ice of 2.01×10²⁰ kilograms.
>>> soluzione
Heating the ice from 225.16 to 273.15 kelvins requires about 1.9×10²⁵ joules with a specific heat of 2,000 joules per kilogram and kelvin, and the fusion another 6.7×10²⁵: 8.6×10²⁵ joules in all. The additional energy absorbed with an albedo of 0.22 is worth seventy-seven per cent of 1.5×10²⁵ joules per local year, that is, 1.2×10²⁵. The time comes out at about seven local years, so the transition is abrupt with respect to the geological times.
:::

::: esercizio The grey model and the bands [avanzato]
The grey model gives a sensitivity of 3.4 degrees and the calculation by bands 3.1. Explain the sign of the difference.
>>> soluzione
The grey model treats the atmosphere as if it absorbed at every infrared wavelength, so adding gas increases the opacity everywhere. In reality the carbon dioxide absorbs in bands, and between the one and the other windows remain from which the radiation leaves whatever the quantity of gas: the increase of opacity concerns the bands alone, and there where they are already saturated it produces little. The grey model therefore overestimates the sensitivity, and the discrepancy of 0.3 degrees out of 3.4 would be greater on an atmosphere with several gases, where the bands overlap.
:::
