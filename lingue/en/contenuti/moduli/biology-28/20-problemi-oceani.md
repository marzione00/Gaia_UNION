---
id: m20
titolo: Problems on ice, tides and pressure
sottotitolo: Fourteen exercises on the quantities of the ocean worlds
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: hydrostatic pressure; heat flow; conduction of heat; tidal heating; density of ice; ice crust
fonti: register of the ice of {{colonia}}, collection of exercises; Book of the galaxy, chapter “Europa and the oceans under the ice”, section Exercises
c-albp: 100*albedo
c-gr: g/9.81
---

The wreck of the first module of surface, readapted as a shelter, houses the room in which the sessions of exercises take place.

## Constants and data {#costanti}

| Quantity | Value |
|---|---|
| density of the ice | 917 kilograms per cubic metre |
| density of fresh water | 1,000 |
| density of terrestrial sea water | 1,025 |
| thermal conductivity of the ice | about 3 watts per metre and per kelvin |
| latent heat of fusion of the ice | 334,000 joules per kilogram |
| velocity of the radar waves in the ice | 168 metres per microsecond |
| threshold of the high-pressure ices | about 210 megapascals |

The last row is the value beyond which the ice becomes denser than the liquid, and it separates the two cases discussed in the chapter on the pressure.

| Body | Gravity | Radius |
|---|---|---|
| Earth | 9.81 metres per second squared | 6,371 kilometres |
| {{pianeta}} | {{g|2}} | {{R|0}} |
| Europa | 1.315 | 1,560.8 |
| Enceladus | 0.113 | 252.1 |

The fourth row is the body with the smaller gravity of the table, and in the exercises it serves to show how much the calculations change.

## Method {#metodo}

| Step | Content |
|---|---|
| to identify the quantity required | with its unit |
| use the gravity of the body in question | never the terrestrial one |
| distinguish thickness of the ice and of the layer of water | they are different quantities |
| choose the relation | hydrostatic, conduction, floating |
| verify the order of magnitude | with an approximate calculation |

The second step is the one that avoids the most common error, and the chapter on the errors quantifies its consequences.

## Recurring mistakes {#errori}

| Error | Effect |
|---|---|
| to use the terrestrial gravity on a moon | factor of eight on Europa, ninety on Enceladus |
| to confuse thickness of the ice and of the layer of water | factor from two to five |
| to treat the crust of ice as water in the calculation of the pressure | plus twelve per cent |
| to forget that the flow and the thickness are inversely proportional | wrong direction of the variation |

The last row produces an inverted conclusion instead of a numerical error, and the register of the ice includes it for this reason.

## The relations to remember {#relazioni}

| Relation | Expression |
|---|---|
| hydrostatic pressure | $p=\rho g h$ |
| flow by conduction | $q=k(T_b-T_s)/d$ |
| equilibrium thickness | $d=k(T_b-T_s)/q$ |
| submerged fraction | ratio between the densities |
| velocity of fusion | flow in excess divided by latent heat and density |
| depth from an echo | half of the time times the velocity |

The fifth row is the one that requires the most attention to the units, because the latent heat is expressed in joules per kilogram and the density in kilograms per cubic metre.

| Quantity | Value of reference |
|---|---|
| pressure of the bottom of the Mariana Trench | about 110 megapascals |
| maximum pressure tolerated by a known organism | about 130 megapascals |
| mean flow of heat of the Earth | about 86 milliwatts per square metre |
| flow of heat of Io | about 2.5 watts per square metre |

The last row is almost thirty times the third, and it serves in the exercises of comparison between bodies with different tidal heating.

## What to check before concluding {#controllare}

| Control | Question |
|---|---|
| units | megapascals or else pascals, metres or else kilometres |
| gravity | that of the right body |
| density | ice or else water, fresh or else salty |
| quantity | thickness of the ice or else of the layer of water |
| direction of the variation | more flow means less ice |

The last row is the control that the register of the ice considers the most useful, because a result with the wrong direction is worse than one with the wrong value.

| Quantity | Order of magnitude to be expected |
|---|---|
| pressure on the bottom of a lunar ocean | tens or hundreds of megapascals |
| flow of heat on an icy satellite | tens of milliwatts per square metre |
| thickness of a crust of ice | kilometres or tens of kilometres |
| velocity of fusion at the base | millimetres a year |

The four rows serve as a rapid verification, and the register prescribes comparing every result with the corresponding row before reporting it.

## Exercises {#esercizi}

::: esercizio The pressure on Europa [base]
Calculate the pressure at 50 kilometres of depth in the ocean of Europa.
>>> soluzione
$p=1000\cdot1.315\cdot50000=6.58\times10^{7}$ pascals, that is, 65.8 megapascals.
:::

::: esercizio The submerged fraction [base]
Calculate the submerged fraction of a block of ice in terrestrial sea water.
>>> soluzione
$917/1025=0.895$, that is, 89.5 per cent of the volume.
:::

::: esercizio The flow by conduction [base]
Calculate the flow through a layer of ice 20 kilometres thick with temperatures of 100 and 270 kelvins.
>>> soluzione
$q=3\cdot170/20000=0.0255$ watts per square metre, that is, 25.5 milliwatts.
:::

::: esercizio The depth from an echo [base]
A radar echo returns after 40 microseconds. Calculate the depth.
>>> soluzione
$h=168\cdot40/2=3360$ metres.
:::

::: esercizio The pressure on Enceladus [base]
Calculate the pressure at 30 kilometres of depth on Enceladus.
>>> soluzione
$p=1000\cdot0.113\cdot30000=3.39\times10^{6}$ pascals, that is, 3.39 megapascals.
:::

::: esercizio The equilibrium thickness [medio]
Calculate the equilibrium thickness on Europa with a flow of 40 milliwatts per square metre.
>>> soluzione
$d=3\cdot170/0.040=12{,}750$ metres, that is, 12.75 kilometres.
:::

::: esercizio The equivalent terrestrial depth [medio]
At what depth on the Earth is the pressure of the bottom of the ocean of Europa reached, 220 megapascals?
>>> soluzione
$h=220\times10^{6}/(1025\cdot9.81)=21.9$ kilometres, that is, double the Mariana Trench.
:::

::: esercizio The velocity of fusion [medio]
A flow in excess of 0.030 watts per square metre melts ice at the base. Calculate the velocity of fusion in millimetres a year.
>>> soluzione
$v=0.030/(334000\cdot917)=9.8\times10^{-11}$ metres per second, that is, 3.1 millimetres a year.
:::

::: esercizio The weight of the crust [medio]
Calculate the pressure at the base of a crust of ice 4 kilometres thick on {{pianeta}}.
>>> soluzione
$p=917\cdot{{g|2}}\cdot4000=4.03\times10^{7}$ pascals, that is, 40.3 megapascals.
:::

::: esercizio The comparison between two moons [medio]
By how much does the pressure at an equal depth differ between Europa and Enceladus?
>>> soluzione
The ratio is the one between the gravities: $1.315/0.113=11.6$ times.
:::

::: esercizio The doubling of the eccentricity [avanzato]
How would the tidal heating of Europa change if the eccentricity doubled?
>>> soluzione
The power dissipated is proportional to the square of the eccentricity, so it would quadruple, passing from an interval of 15-150 to one of 60-600 milliwatts per square metre. The equilibrium thickness of the crust, inversely proportional to the flow, would be reduced by four times, from 3.4-34 kilometres to 0.85-8.5. A double eccentricity would therefore make the crust far thinner and the exchange between surface and ocean far easier, at the price of a greater instability: the greater dissipation would consume the eccentricity more quickly, and a more effective resonance would be needed in order to maintain it.
:::

::: esercizio The limit of the high-pressure ices [avanzato]
Down to what depth does the ocean of a satellite stay free of high-pressure ices?
>>> soluzione
The condition is that the pressure on the bottom stays below about 210 megapascals. With the hydrostatic law and a density of a thousand kilograms per cubic metre, the limiting depth is worth $h=210\times10^{6}/(1000\,g)$. For Europa, with a gravity of 1.315, it gives 160 kilometres, comparable with the maximum thickness estimated for the layer of water: for this reason the high-pressure ices are absent or marginal. For Ganymede the gravity is worth 1.428 and the layer of water is many hundreds of kilometres thick, so the threshold is exceeded and the ocean turns out to be enclosed between two layers of ice. The condition depends on the product of gravity and thickness instead of on the quantity of water alone.
:::

::: esercizio Why the thickness measured is not the equilibrium one [avanzato]
Why do the ice caps measured on {{pianeta}} exceed the equilibrium thickness?
>>> soluzione
Because the balance of conduction describes a stationary state, in which all the heat that arrives from below crosses the ice and nothing is spent in fusion. An ice cap built from above by a rapid accumulation of snow exceeds that thickness, and from that moment the gradient of temperature inside it becomes too gentle to dispose of all the heat: the difference melts ice at the base. In the western ice cap the gradient transports 0.018 watts per square metre against the 0.061 that arrive, and the 0.043 of difference melt 4.4 millimetres of ice a year. The thickness measured is therefore a residue in slow reabsorption, and almost a million years would be needed in order to reach the equilibrium.
:::

::: esercizio Designing a measurement [avanzato]
Which measurement would distinguish a thick crust from a crust with brine, if the radar gave no deep echoes?
>>> soluzione
Reflection seismics, which uses elastic waves instead of electromagnetic ones. The elastic waves are not affected by the electrical conductivity, so the brine does not attenuate them appreciably, while they reflect strongly at the passage from the ice to the water through the contrast of acoustic impedance. On {{pianeta}} the programme already uses it where the radar stops, with an uncertainty of twenty-five metres on the thickness. The limit is practical: it requires sources and receivers in contact with the surface, therefore a lander instead of an orbiter, and this is one of the reasons why a lander on Europa stays in the programmes of study.
:::

## Sources {#fonti}

Register of the ice of {{colonia}}, collection of exercises of the fifth season. Book of the galaxy, chapter “Europa and the oceans under the ice”, section Exercises.
