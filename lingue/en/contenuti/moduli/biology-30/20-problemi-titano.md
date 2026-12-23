---
id: m20
titolo: Problems on Titan
sottotitolo: Atmosphere, balances, kinetics and flight
tipo: problemi
livello: applica
minuti: 65
luogo: sito:relitto
concetti: scale height; density of the atmosphere; Arrhenius law; van 't Hoff law; rotorcraft flight; greenhouse effect
fonti: register of the pools of {{colonia}}, collection of problems; Book of the galaxy, chapter “Titan, chemistry without water”, section Exercises
c-gr: g/9.81
c-albp: 100*albedo
---

The wreck of the first cargo tractor, left on the edge of the plain as a store, houses the sessions of exercises of the programme.

## The data {#dati}

| Quantity | Symbol | Value |
|---|---|---|
| radius of Titan | $R$ | 2,574.7 kilometres |
| mass | $M$ | $1.345\times10^{23}$ kilograms |
| gravity | $g$ | 1.352 metres per second squared |
| temperature at the ground | $T$ | 93.65 kelvins |
| pressure at the ground | $p$ | 1,467 hectopascals |
| molar mass of the nitrogen | $M_m$ | 0.028 kilograms per mole |
| constant of the gases | $R_g$ | 8.314 joules per mole and per kelvin |
| constant of gravitation | $G$ | $6.674\times10^{-11}$ units of the international system |
| solar light received | | about 15 watts per square metre |

The last row serves in the problems on the radiative balance, and the first six in those on the atmosphere.

| Quantity of {{pianeta}} | Value |
|---|---|
| gravity | {{g|2}} metres per second squared |
| pressure at the ground | {{pBar|3}} bars |
| temperature at the ground | {{T|1}} kelvins |
| density of the air | 0.73 kilograms per cubic metre |

The four rows serve in the problems of comparison between the satellite and the planet of the colony.

## Warnings {#avvertenze}

The solutions report two or three significant figures. In the problems of kinetics the law of Arrhenius is used with a pre-exponential factor proportional to the root of the temperature, as in the theory of the collisions. In the problems on flight the ideal power of sustentation is used, which is to be corrected with a figure of merit around 0.6 to obtain the real consumption.

## Problems {#esercizi}

::: esercizio Scale height [base]
Calculate the scale height of the atmosphere of Titan.
>>> soluzione
$H=R_gT/(M_mg)=8.314\cdot 93.65/(0.028\cdot 1.352)=20{,}600$ metres, that is, 20.6 kilometres.
:::

::: esercizio Mass of air [base]
Calculate the mass of atmosphere above every square metre of surface.
>>> soluzione
$p/g=146{,}700/1.352=108{,}500$ kilograms, more than ten times the terrestrial value, which is worth 10,300.
:::

::: esercizio Density of the air [base]
Calculate the density of the atmosphere at the ground.
>>> soluzione
$\rho=pM_m/(R_gT)=146{,}700\cdot 0.028/(8.314\cdot 93.65)=5.3$ kilograms per cubic metre.
:::

::: esercizio Escape velocity [base]
Calculate the escape velocity of Titan.
>>> soluzione
$v_f=\sqrt{2GM/R}=\sqrt{2\cdot 6.674\times10^{-11}\cdot 1.345\times10^{23}/2.5747\times10^{6}}=2640$ metres per second.
:::

::: esercizio Altitude of halving [medio]
At what altitude does the pressure fall to half of the value at the ground?
>>> soluzione
$z=H\ln 2=20.6\cdot 0.693=14.3$ kilometres. On {{pianeta}}, with $H$ equal to 4.56 kilometres, the same altitude is worth 3.16.
:::

::: esercizio Mean density [medio]
Calculate the mean density of Titan and indicate what it suggests.
>>> soluzione
$\rho=M/(\frac43\pi R^3)=1.345\times10^{23}/7.15\times10^{19}=1880$ kilograms per cubic metre, a value intermediate between that of the ice and that of the rock: about half ice and half rock.
:::

::: esercizio Total mass of the atmosphere [medio]
Estimate the overall mass of the atmosphere of Titan.
>>> soluzione
The surface is worth $4\pi R^2=8.33\times10^{13}$ square metres, and multiplying by 108,500 kilograms per square metre one obtains $9.0\times10^{18}$ kilograms, almost twice the $5.1\times10^{18}$ terrestrial ones.
:::

::: esercizio Velocity of the molecules [medio]
Calculate the root mean square velocity of the nitrogen at 93.65 kelvins and compare it with the escape velocity.
>>> soluzione
$v=\sqrt{3R_gT/M_m}=\sqrt{3\cdot 8.314\cdot 93.65/0.028}=289$ metres per second, that is, a ninth of the escape velocity: the thermal escape is negligible.
:::

::: esercizio Equilibrium temperature [medio]
Verify the temperature of equilibrium of a body that receives 15 watts per square metre with an albedo of 0.25.
>>> soluzione
$T=\left[\frac{15(1-0.25)}{4\sigma}\right]^{1/4}$ with $\sigma=5.67\times10^{-8}$ gives 83.9 kelvins, about ten degrees below the temperature measured.
:::

::: esercizio Arrhenius in the cold [avanzato]
Calculate the ratio between the constant of velocity at 93.65 kelvins and the one at 298 kelvins for a barrier of 100 kilojoules per mole.
>>> soluzione
The exponential term is worth $\exp[-(100{,}000/8.314)(1/93.65-1/298)]=\exp(-88.0)$, that is, $6\times10^{-39}$, and the factor with the root of the temperature reduces it to about $3\times10^{-39}$: the reaction is frozen.
:::

::: esercizio Van ’t Hoff [avanzato]
For a reaction with an enthalpy of minus 106 kilojoules per mole, by how much does the logarithm of the constant of equilibrium vary passing from 298 to 98 kelvins?
>>> soluzione
$\ln(K_2/K_1)=-(\Delta_rH/R_g)(1/T_2-1/T_1)$ with $\Delta_rH=-106$ kilojoules per mole, $T_2=98$ and $T_1=298$ kelvins gives $(106{,}000/8.314)(1/98-1/298)=+87.3$, that is, an increase of about 38 orders of magnitude: in the cold the equilibrium favours the products.
:::

::: esercizio Power of flight [avanzato]
Calculate the ratio between the power of sustentation on Titan and the one on the Earth for the same aircraft.
>>> soluzione
$P\propto (mg)^{3/2}/\sqrt{\rho}$, so the ratio is worth $0.138^{3/2}/\sqrt{4.26}=0.0513/2.064=0.025$: on Titan a fortieth of the terrestrial power is needed, and seventy-four times less than on {{pianeta}}.
:::

::: esercizio The time of the methane [avanzato]
If the photochemistry consumes the atmospheric methane in thirty million years, what fraction of the age of the solar system does that represent, and what follows from it?
>>> soluzione
$3\times10^{7}/4.57\times10^{9}=0.0066$, that is, about 0.7 per cent. From this it follows that the methane observed requires a resupply from the interior or a transitory abundance, because otherwise the atmosphere would have been devoid of it for billions of years.
:::

## Sources {#fonti}

Register of the pools of {{colonia}}, collection of problems of the fourth season. Book of the galaxy, chapter “Titan, chemistry without water”, section Exercises.
