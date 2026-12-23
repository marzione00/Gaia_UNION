---
id: m20
titolo: Problems on balance and regulation
sottotitolo: Fourteen exercises on the albedo, the model and the feedbacks
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: albedo; radiative balance; equilibrium temperature; Daisyworld model; negative feedback; equilibrium point
fonti: notebook of the albedo of {{colonia}}, collection of exercises; Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Exercises”
c-albp: 100*albedo
c-fluxp: 100*flux
---

The wreck of the first cargo vector, dismantled in the western plain, houses the classroom in which the sessions of exercises take place.

## Constants and data {#costanti}

| Quantity | Value |
|---|---|
| constant of Stefan and Boltzmann | $5.670\times10^{-8}$ watts per square metre per kelvin to the fourth |
| flux received by {{pianeta}} | {{S|1}} watts per square metre |
| planetary albedo | {{albedo|4}} |
| equilibrium temperature | {{Teq|2}} kelvins |
| greenhouse effect | {{greenhouse|1}} kelvins |
| parameter of transport of the model | $2.0\times10^{9}$ kelvins to the fourth |
| coefficient of the curve of growth | 0.003265 per degree squared |
| optimal temperature of growth | 14 degrees |

The seventh and the eighth rows define the curve of growth, which vanishes at seventeen and a half degrees from the optimum.

| Albedo of the surfaces | Value |
|---|---|
| bare basalt | 0.11 |
| dark cover | 0.16 |
| intermediate cover | 0.27 |
| pale cover | 0.42 |
| pale crusts | 0.51 |
| frost | 0.66 |

The difference between the second and the fourth rows is the quantity on which the entire model is based.

## Method {#metodo}

| Step | Content |
|---|---|
| to identify the quantity required | with its unit |
| choose the relation | among those of the glossary |
| verify whether the variation is small | below five per cent of $1-A$ |
| use the derivative or else the direct calculation | according to the preceding step |
| to compare with the value measured | where the table reports it |

The third step is the one that the classes skip most often, and the notebook of the albedo records that the derivative errs by three per cent already for variations of albedo of 0.054.

## Recurring mistakes {#errori}

| Error | Effect |
|---|---|
| use the surface albedo in the radiative balance | temperature wrong by almost five degrees |
| forget the factor of four in the equilibrium temperature | result greater by forty per cent |
| sum the albedos instead of weighting them on the areas | result devoid of meaning |
| confuse equilibrium temperature and temperature at the ground | error equal to the greenhouse effect |

The last row is worth {{greenhouse|1}} kelvins on {{pianeta}}, and it is the most frequent error in the tests.

## Exercises {#esercizi}

::: esercizio The equilibrium temperature [base]
Calculate the equilibrium temperature of a planet that receives 1,405.58 watts per square metre with an albedo of 0.36.
>>> soluzione
$T=(1405.58\cdot0.64/(4\cdot5.670\times10^{-8}))^{1/4}=250.96$ kelvins.
:::

::: esercizio The mean albedo [base]
Calculate the surface albedo of a planet covered for twenty per cent by pale cover and for the rest by bare basalt.
>>> soluzione
$A=0.20\cdot0.42+0.80\cdot0.11=0.084+0.088=0.172$.
:::

::: esercizio Sensitivity [base]
Calculate the sensitivity of the equilibrium temperature to the albedo for {{pianeta}}.
>>> soluzione
$dT/dA=-258.371/(4\cdot0.7191)=-89.8$ kelvins per unit of albedo.
:::

::: esercizio The index of vegetation [base]
A surface reflects 0.13 in the red and 0.52 in the near infrared. Calculate the index.
>>> soluzione
$I=(0.52-0.13)/(0.52+0.13)=0.39/0.65=0.60$.
:::

::: esercizio The local temperature [base]
Calculate the local temperature of a cover of albedo 0.27 on {{pianeta}}.
>>> soluzione
$T^4=2.0\times10^{9}\cdot(0.2809-0.27)+258.371^4=2.18\times10^{7}+4.457\times10^{9}=4.479\times10^{9}$, so $T=258.69$ kelvins.
:::

::: esercizio The growth at a given temperature [medio]
Calculate the growth of a cover whose local temperature is worth 9 degrees.
>>> soluzione
$\beta=1-0.003265\cdot(14-9)^2=1-0.003265\cdot25=0.918$.
:::

::: esercizio The doubling of the intermediate cover [medio]
The intermediate cover passes from 0.14 to 0.28. Calculate the effect on the temperature.
>>> soluzione
$\Delta A=0.14\cdot(0.27-0.11)=0.0224$, and since the ratio with $1-A$ is worth three per cent the derivative is used: $\Delta T=-0.0224\cdot89.8=-2.01$ kelvins.
:::

::: esercizio The frost [medio]
The frost passes from 0.06 to 0.14 of area, replacing bare basalt. Calculate the effect on the temperature.
>>> soluzione
$\Delta A=0.08\cdot(0.66-0.11)=0.0440$, and with the direct calculation minus 4.05 kelvins is obtained.
:::

::: esercizio The limit of growth [medio]
At which local temperature does the growth of a cover vanish?
>>> soluzione
When $(14-T)^2=1/0.003265=306.3$, that is, at seventeen and a half degrees from the optimum: at minus 3.5 and at 31.5 degrees.
:::

::: esercizio The difference between the local temperatures [medio]
Calculate by how much the local temperature of the dark cover exceeds the one of the pale cover.
>>> soluzione
$T_{scura}=(2.0\times10^{9}\cdot0.1209+258.371^4)^{1/4}=261.81$ and $T_{pallida}=(2.0\times10^{9}\cdot(-0.1391)+258.371^4)^{1/4}=254.24$ kelvins: the difference is worth 7.57 kelvins.
:::

::: esercizio Why the dark cover prevails in the cold [avanzato]
Why does the dark cover prevail at low temperatures?
>>> soluzione
Because its local temperature exceeds the one of the pale cover by 7.57 kelvins, so at an equal global temperature it is found closer to the optimum of growth of 14 degrees. With a global temperature of {{Tc|2}} degrees the dark cover stands at 13.21 degrees, with a growth of 0.998, and the pale one at 5.64, with a growth of 0.772: the first occupies free soil more rapidly and takes it away from the second. Since the dark cover reflects less than the bare soil, its expansion lowers the albedo and warms the planet, which is the correction required at the low temperatures.
:::

::: esercizio The collapse beyond the limit [avanzato]
Why does the model collapse abruptly beyond the luminosity 1.38?
>>> soluzione
Because the two covers disappear together when both the local temperatures leave the interval of growth. Up to that point the pale cover keeps the planetary albedo at 0.374 and the temperature at twenty degrees, that is, eleven below the upper limit of the growth. As soon as the luminosity exceeds the threshold, the growth of the pale one falls below the rate of disappearance, its area goes to zero and the albedo returns to the value of the bare soil, {{albedo|4}}: the temperature then jumps to 32.45 degrees. The jump of twelve kelvins follows from a variation of luminosity of 3.7 per cent, and the system gives no forewarning because up to the threshold the regulation appears effective.
:::

::: esercizio The correction to be applied to the model [avanzato]
Why are the results of the model to be corrected before referring them to {{pianeta}}?
>>> soluzione
Because the model sets no constraints on the carrying capacity and reaches areas of cover up to 0.70, while on {{pianeta}} the cover observed is worth 0.33 by way of the constraints of soil, nutrients and gradient. The interval of albedo obtainable therefore falls from 0.182 to 0.086 and the one of temperature from 16.52 to 7.74 kelvins, that is, by 2.1 times. The qualitative results stay valid instead: the existence of a negative feedback, the stability of the point of coexistence and the abrupt collapse beyond the limit.
:::

::: esercizio The role of the clouds [avanzato]
Why do the clouds make every estimate of the effect of the cover uncertain?
>>> soluzione
Because their contribution to the planetary albedo is worth 0.0520, almost as much as the effect of the entire vegetation cover, estimated at 0.058, and because that contribution could depend on the cover itself. A more extensive vegetation increases the evaporation and therefore the cloudiness, which would amplify the effect on the albedo; lower and warmer clouds would act instead in the opposite direction by reducing the infrared emission. Neither of the two terms has been measured on {{pianeta}}, so the uncertainty on them is of the same order as the quantity to be determined, and this is the reason why the report of the sixth season asks for instruments in order to measure the evaporation.
:::

## Sources {#fonti}

Notebook of the albedo of {{colonia}}, collection of exercises of the sixth season. Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Exercises”.
