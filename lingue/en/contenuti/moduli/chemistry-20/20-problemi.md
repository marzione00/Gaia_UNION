---
id: m20
titolo: Problems of the planet
sottotitolo: Eighteen exercises on disturbances, pressure, temperature and working conditions
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: Le Chatelier's principle; change of volume; inert gas at constant volume; inert gas at constant pressure; van 't Hoff equation; standard enthalpy of reaction; continuous removal of the product; trade-off between yield and speed; operating conditions
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 15-6 and 15-7; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6B; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998; M. Appl, Ammonia, Wiley-VCH, 1999, chapter 3; Book of the galaxy, chapter “Disturbing the equilibrium”, section “Exercises”
c-patm: pBar
c-pco2: pBar*co2
---

## How to use these problems {#uso}

The first six ask you to predict a direction, the next seven ask for calculations with van ’t Hoff and with the table of amounts, the last five ask you to reason about working conditions and real cases.

## The data that recur {#dati}

| Quantity | Value |
|---|---|
| Atmospheric pressure of the planet | {{patm|1}} bar |
| Average temperature of the surface | {{Tc|1}} °C |
| Synthesis of ammonia at 450 °C | $K_p = 6.4\times10^{-5}$ bar⁻² |
| Enthalpy of the synthesis of ammonia | −92.2 kJ/mol |
| Oxidation of sulfur dioxide at 400 °C | $K_p = 397$ bar^−1/2 |
| Enthalpy of the oxidation, per mole of SO₃ | −98.9 kJ/mol |
| Dimerisation of nitrogen dioxide | $\Delta H^\circ = -57.2$ kJ/mol |
| Decomposition of calcium carbonate | $\Delta H^\circ = +178.3$ kJ/mol |
| Gas constant | 8.314 J/(mol·K) or 0.08314 L·bar/(mol·K) |

## How a solution is presented {#presentare}

The disturbance notebook asks that every prediction deposited contain four elements, and the same structure holds for the problems that follow.

The balanced reaction with the double arrow, and the value of $\Delta n$ counting only the gaseous species.

The statement of what stays constant during the disturbance.

The expression of the quotient, written before and after the disturbance.

The comparison with the constant and, where required, the calculation of the new composition.

## Questions {#esercizi}

::: esercizio Three directions [base]
For $\mathrm{CO} + 2\,\mathrm{H_2} \rightleftharpoons \mathrm{CH_3OH}$, predict the effect of: compressing to half the volume; adding hydrogen at constant volume; heating, knowing that the reaction is exothermic.
>>> soluzione
Compression shifts towards the methanol, because $\Delta n = -2$; adding hydrogen shifts towards the methanol; heating shifts towards the reactants and lowers the constant.
:::

::: esercizio The argon [base]
Argon is added to a closed reactor of fixed volume, at equilibrium, until the total pressure is trebled. What happens?
>>> soluzione
Nothing. The concentrations of the participants stay unchanged, so the quotient stays equal to the constant. The increase in pressure is due to the argon alone.
:::

::: esercizio Delta n equal to zero [base]
Why does compression not shift $\mathrm{CO} + \mathrm{H_2O} \rightleftharpoons \mathrm{CO_2} + \mathrm{H_2}$?
>>> soluzione
Because two moles of gas become two, that is, $\Delta n = 0$, and the quotient is multiplied by $f^0 = 1$.
:::

::: esercizio The solid [base]
In the decomposition of calcium carbonate, what happens on adding more solid carbonate at constant volume and temperature?
>>> soluzione
Nothing. The pure solid has unit activity, so its quantity does not appear in the quotient and the equilibrium stays where it is, provided that some was already present.
:::

::: esercizio The direction of temperature [base]
The dimerisation of nitrogen dioxide releases 57.2 kilojoules per mole. On cooling, does the mixture become lighter or darker?
>>> soluzione
It becomes lighter, because the system shifts towards the colourless dimer: the reaction is exothermic, so on cooling the constant increases.
:::

::: esercizio The removal [base]
In an esterification at equilibrium the water is distilled off. In which direction does the system shift and where does it stop?
>>> soluzione
Towards the products, because the numerator of the quotient falls. If the removal continues, the system never reaches equilibrium and the conversion tends to a hundred per cent.
:::

::: esercizio Van ’t Hoff directly [medio]
The constant of the synthesis of ammonia is $6.4\times10^{-5}$ bar⁻² at 723 kelvins. What is it at 673 kelvins, with $\Delta H^\circ = -92.2$ kJ/mol?
>>> soluzione
$\ln(K_2/K_1) = (92{,}200/8.314)(1/673 - 1/723) = 11{,}090 \times 1.0276\times10^{-4} = 1.140$, so $K_2 = 6.4\times10^{-5} \times 3.13 = 2.0\times10^{-4}$ bar⁻².
:::

::: esercizio The kiln on the planet [medio]
With $\Delta H^\circ = +178.3$ kJ/mol and $\Delta S^\circ = +160.6$ J/(mol·K), at what temperature does the equilibrium pressure of calcium carbonate equal the atmospheric pressure of the planet?
>>> soluzione
What is needed is $K_p = {{patm|1}}$, that is, $\Delta G^\circ = -RT\ln(44.1) = -31.48\,T$. Setting it equal to $178{,}300 - 160.6\,T$: $T(160.6 - 31.48) = 178{,}300$, from which $T = 1381$ kelvins, equal to 1108 degrees.
:::

::: esercizio Compression with the table [medio]
For $\mathrm{N_2O_4} \rightleftharpoons 2\,\mathrm{NO_2}$ with $K_p = 0.66$ bar at 46 °C, calculate the degree of dissociation at 1 bar and at 4 bars.
>>> soluzione
With degree $\alpha$, $K_p = 4\alpha^2 p/(1-\alpha^2)$. At 1 bar: $4\alpha^2/(1-\alpha^2) = 0.66$, from which $\alpha = 0.376$. At 4 bars: $16\alpha^2/(1-\alpha^2) = 0.66$, from which $\alpha = 0.199$. Compression reduces the dissociation.
:::

::: esercizio The enthalpy from two constants [medio]
A constant is 4.0 at 300 kelvins and 1.2 at 350 kelvins. What is the enthalpy of reaction?
>>> soluzione
$\ln(1.2/4.0) = -1.204 = -(\Delta H^\circ/8.314)(1/350 - 1/300)$, and $1/350 - 1/300 = -4.762\times10^{-4}$, so $\Delta H^\circ = -1.204 \times 8.314/4.762\times10^{-4} = -21.0$ kJ/mol.
:::

::: esercizio The cooling between the beds [medio]
A gas leaves a catalyst bed at 600 °C with a conversion of 69 per cent, at equilibrium. It is cooled to 440 °C without reacting. What has changed, and what happens in the next bed?
>>> soluzione
The composition is the same, so the quotient has not changed; the equilibrium constant has grown by a factor of about seventeen. The quotient is now much smaller than the constant, and in the next bed the reaction starts again towards the products.
:::

::: esercizio The work of compression [medio]
How much isothermal work is needed to bring one mole of gas from {{patm|1}} to 120 bars at 400 kelvins, and how much would be needed starting from 1 bar?
>>> soluzione
$W = RT\ln(p_2/p_1) = 8.314 \times 400 \times \ln(2.72) = 3.33$ kilojoules. Starting from 1 bar: $8.314 \times 400 \times \ln(120) = 15.9$ kilojoules, that is, almost five times as much.
:::

::: esercizio Selectivity and temperature [medio]
Two reactions compete for the same reactant, with barriers of 50 and 90 kilojoules per mole. On heating from 300 to 350 kelvins, which of the two speeds up more, and what happens to the selectivity towards the product of the first?
>>> soluzione
The second, because the higher barrier makes the rate more sensitive to temperature: the factors are 17.5 against 173. The selectivity towards the product of the first gets worse, so it is best to work cold.
:::

::: esercizio The continuous reactor [avanzato]
A reactor has an equilibrium conversion of 20 per cent and a contact time equal to three times the relaxation time. A reactant is added that takes the equilibrium conversion to 21 per cent and halves the contact time. Does the actual conversion improve?
>>> soluzione
Before: $1 - e^{-3} = 0.950$ of the way, that is, 19.0 per cent. Afterwards: $1 - e^{-1.5} = 0.777$, that is, 16.3 per cent. The actual conversion gets worse, although the equilibrium has improved.
:::

::: esercizio The compromise in figures [avanzato]
For an exothermic reaction with $\Delta H^\circ = -92$ kJ/mol and an activation energy of 160 kJ/mol, on heating by fifty degrees around 700 kelvins, by how much do the equilibrium constant and the forward rate constant change?
>>> soluzione
The equilibrium constant is multiplied by $\exp[(92{,}000/8.314)(1/750 - 1/700)] = \exp(-1.054) = 0.349$; the rate constant by $\exp[-(160{,}000/8.314)(1/750 - 1/700)] = \exp(1.833) = 6.25$. The equilibrium constant falls almost threefold, the rate grows sixfold.
:::

::: esercizio The four conditions [avanzato]
A technician proposes adding steam to a continuous reactor to shift an equilibrium. Which four checks does the procedure require before the proposal is accepted?
>>> soluzione
State what stays constant; check whether the steam takes part in the reaction or acts as an inert gas; calculate the effect on the contact time as well as on the equilibrium; check that no phase appears, that is, that the steam does not condense under the outlet conditions.
:::

::: esercizio The speed of the disturbance [avanzato]
Why must a procedure that prescribes a cooling also state the maximum rate?
>>> soluzione
Because a rapid descent may cross a region of supersaturation or instability that a slow descent avoids, leading the system to crystallise, to boil or to react in a way different from the one intended.
:::

::: esercizio The design from scratch [avanzato]
Write in five lines how the working conditions are chosen for an exothermic reaction that reduces the number of moles of gas.
>>> soluzione
One calculates the constant as a function of temperature with van ’t Hoff; one chooses the highest pressure that the materials allow, because it favours the yield; one looks for the catalyst with the lowest ignition temperature; one sets the temperature at the minimum compatible with that catalyst and with the contact time available; one considers removing the product, by recycling or absorption, to go beyond the limit of equilibrium.
:::
