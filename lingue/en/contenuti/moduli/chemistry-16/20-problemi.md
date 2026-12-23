---
id: m20
titolo: Problems
sottotitolo: Seventeen problems on three levels, from specific heat to measurements with the two calorimeters, from Hess’s law to the enthalpies of formation and of bonds, from heating values to changes of state, with the numbers of the plants of {{colonia}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: heat capacity and specific heat; heat and work; expansion work; first law of thermodynamics; enthalpy and enthalpy change; constant-pressure calorimeter; bomb calorimeter; Hess's law; standard enthalpies of formation; calorific value of fuels; enthalpy of phase changes; orders of magnitude
fonti: original problems written for this planet; enthalpies of formation from M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998; Book of the galaxy, chapter “Thermochemistry and calorimetry”, exercises
c-rt: 8.314*T/1000
---
## The data {#dati}

Standard enthalpies of formation in kilojoules per mole: $\mathrm{CO_2}$ gas $-393.5$; $\mathrm{H_2O}$ liquid $-285.8$; $\mathrm{H_2O}$ gas $-241.8$; $\mathrm{CO}$ gas $-110.5$; $\mathrm{CH_4}$ gas $-74.6$; $\mathrm{C_2H_5OH}$ liquid $-277.6$; $\mathrm{CaO}$ solid $-635.1$; $\mathrm{Ca(OH)_2}$ solid $-985.2$; $\mathrm{Fe_2O_3}$ solid $-824.2$. Specific heat of water 4.186 joules per gram per kelvin; enthalpy of fusion of ice 334 kilojoules per kilogram; enthalpy of vaporisation of water 2257 kilojoules per kilogram. At the average temperature of {{pianeta}}, $RT$ is {{rt|2}} kilojoules per mole. Where nothing else is said, reactions take place at constant pressure and heating values are understood to refer to liquid water.

## How to tackle them {#metodo}

It is best to write first of all which is the system and which the exchange to be calculated. Calorimetric measurements are solved with $q = (m c + C_{\text{cal}}) \Delta T$ followed by a division by the moles. Calculations with enthalpies of formation need the balanced equation and the coefficients. In problems on fuels the first question to ask is where the water vapour ends up.

## Basic level {#base}

::: esercizio The water in the circuit [base]
How much energy is needed to heat 250 kilograms of water from 15 to 50 degrees?
>>> soluzione
$250{,}000 \times 4.186 \times 35 \approx 3.66 \times 10^7$ joules, that is, 36.6 megajoules.
:::

::: esercizio The neutralisation [base]
How much heat is released by the neutralisation of 0.0500 moles of a strong acid with a strong base, with $\Delta H = -57.3$ kilojoules per mole?
>>> soluzione
$0.0500 \times 57.3 \approx 2.87$ kilojoules.
:::

::: esercizio The combustion of methane [base]
Calculate the enthalpy of combustion of methane from the enthalpies of formation, with liquid water.
>>> soluzione
$[-393.5 + 2(-285.8)] - (-74.6) = -890.5$ kilojoules per mole.
:::

::: esercizio The ice in the cold room [base]
How much energy is needed to melt 2.5 kilograms of ice already at zero degrees?
>>> soluzione
$2.5 \times 334 = 835$ kilojoules.
:::

::: esercizio Exothermic or endothermic [base]
The reaction $\mathrm{CaO + H_2O \rightarrow Ca(OH)_2}$ has $\Delta H = -64.3$ kilojoules per mole. Does the container warm up or cool down?
>>> soluzione
It warms up: the negative enthalpy means that the reaction gives up heat to the surroundings, that is, to the container and to whoever touches it.
:::

## Intermediate level {#medio}

::: esercizio The measurement in the cup [medio]
In a calorimeter with a constant of 25 joules per kelvin one mixes a hundred millilitres of solutions that react to give 0.0500 moles of product, and the temperature rises by 7.2 degrees. What is the enthalpy of reaction per mole?
>>> soluzione
$q = (100 \times 4.186 + 25) \times 7.2 \approx 3190$ joules, so $-63.9$ kilojoules per mole.
:::

::: esercizio The morning boiler [medio]
A boiler burns 2.5 kilograms of methane with an efficiency of 88 per cent, condensing the vapour. How much water does it warm by forty degrees?
>>> soluzione
$2.5 \times 55.5 \times 0.88 = 122$ megajoules; divided by $4186 \times 40$ they give about 729 kilograms.
:::

::: esercizio The monoxide [medio]
From the enthalpies of formation, how much heat is released by the combustion of a mole of carbon monoxide to carbon dioxide?
>>> soluzione
$-393.5 - (-110.5) = -283.0$ kilojoules per mole.
:::

::: esercizio The calibrated bomb [medio]
A bomb whose heat capacity has been determined by burning one gram of benzoic acid, with 26.43 kilojoules per gram and a rise of 2.59 degrees, then burns 1.20 grams of a fuel and rises by 1.20 degrees. What is the heating value of the fuel?
>>> soluzione
The heat capacity is $26.43/2.59 = 10.2$ kilojoules per kelvin; the heat is $1.20 \times 10.2 = 12.2$ kilojoules, that is, about 10.2 kilojoules per gram.
:::

::: esercizio Ethanol [medio]
Calculate the enthalpy of combustion of liquid ethanol, $\mathrm{C_2H_5OH + 3\,O_2 \rightarrow 2\,CO_2 + 3\,H_2O(l)}$.
>>> soluzione
$[2(-393.5) + 3(-285.8)] - (-277.6) = -1366.8$ kilojoules per mole.
:::

::: esercizio The boiler’s vapour [medio]
How much energy is recovered by condensing the vapour produced by the combustion of a kilogram of methane, if every mole of methane produces two moles of water?
>>> soluzione
A kilogram is 62.3 moles, which give 124.6 moles of water, that is, 2.25 kilograms: $2.25 \times 2257 \approx 5.1$ megajoules, about ten per cent of the energy of the methane.
:::

::: esercizio The night without the boiler [medio]
The tunnels lose 1.2 kilowatts per kelvin. How much energy do they lose in a night of twenty-two hours with an average jump of twenty-two degrees?
>>> soluzione
$1.2 \times 22 = 26.4$ kilowatts, for 79,200 seconds: about 2.1 gigajoules, that is, the equivalent of 38 kilograms of methane burnt in a boiler with an efficiency of a hundred per cent.
:::

::: esercizio The work of a combustion [medio]
In the combustion of methane with liquid water the moles of gas go from three to one. How much work does the system receive from the atmosphere of {{pianeta}}, and what is $\Delta U$?
>>> soluzione
$\Delta n_{\text{gas}} = -2$, so $w = +2 \times {{rt|2}} \approx +4.8$ kilojoules and $\Delta U = -890.5 + 4.8 \approx -885.7$ kilojoules per mole.
:::

## Advanced level {#avanzato}

::: esercizio Hess’s law in three steps [avanzato]
From the enthalpies of combustion of carbon ($-393.5$), hydrogen ($-285.8$) and ethanol ($-1366.8$), obtain the enthalpy of formation of liquid ethanol.
>>> soluzione
$\Delta H^\circ_{\mathrm{f}} = 2(-393.5) + 3(-285.8) - (-1366.8) = -277.6$ kilojoules per mole.
:::

::: esercizio The oxygen from electrolysis [avanzato]
How much energy is needed, as a minimum, to produce a kilogram of oxygen by splitting liquid water, and to how many kilowatt-hours does it correspond?
>>> soluzione
For every mole of oxygen two moles of water are needed, that is, 571.6 kilojoules. A kilogram of oxygen is 31.25 moles: $31.25 \times 571.6 \approx 17.9$ megajoules, that is, 4.96 kilowatt-hours.
:::

::: esercizio Warming the rock again [avanzato]
A mass of rock with a heat capacity of 158 megajoules per kelvin has to be brought back from 14 to 20 degrees while the tunnels go on losing 34 kilowatts. With a boiler that delivers 120 kilowatts, how long does it take?
>>> soluzione
The energy to give back is $158 \times 6 = 948$ megajoules; the net power is $120 - 34 = 86$ kilowatts, so about 11,000 seconds are needed, a little over three hours.
:::

::: esercizio The stove and the pump [avanzato]
To deliver 1500 thermal kilowatt-hours a day, how much electricity is needed with resistances, with a heat pump with a coefficient of 3.2, and with a methane stove fed with methane produced with an efficiency of 55 per cent and burnt with an efficiency of 90?
>>> soluzione
Resistances: 1500 kilowatt-hours. Pump: $1500/3.2 \approx 469$. Stove: $1500/(0.55 \times 0.90) \approx 3030$.
:::
