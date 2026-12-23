---
id: m20
titolo: Problems
sottotitolo: Seventeen problems on three levels, from units of pressure to Boyle’s law, from the molar mass of an unknown gas to stoichiometry, from partial pressures to Graham’s law, from the airlock to the van der Waals equation, with the numbers of {{pianeta}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: pressure and its units; Boyle's law; Charles's law and absolute temperature; Avogadro's law and molar volume; ideal gas equation of state; density and molar mass of gases; stoichiometry of gases; partial pressures and mole fractions; molecular speeds; effusion and Graham's law; real gases and compressibility factor; van der Waals equation; orders of magnitude
fonti: original problems written for this planet; van der Waals constants and compressibility factors from D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004; Book of the galaxy, chapter “Gases and the gaseous state”, exercises
c-pco2: pBar*co2
c-co2p: 100*co2
---
## The data {#dati}

Gas constant $R = 8.314$ joules per mole per kelvin, that is, 0.08314 litre bars per mole per kelvin. Boltzmann constant $1.381\cdot10^{-23}$ joules per kelvin. One bar is $10^5$ pascals; one standard atmosphere 101,325 pascals, that is, 760 millimetres of mercury. Molar masses in grams per mole: hydrogen 2.016, helium 4.003, nitrogen 28.01, oxygen 32.00, carbon dioxide 44.01, calcium carbonate 100.09. Air of {{pianeta}}: about {{pBar|1}} bars, {{Tc|0}} degrees, {{co2p|1}} per cent of carbon dioxide, average molar mass 28.5 grams per mole. Van der Waals constants of carbon dioxide: $a = 3.640$ litres squared bar per mole squared, $b = 0.04267$ litres per mole.

## How to tackle them {#metodo}

In problems on gases it is best to begin by writing down what stays constant: the quantity of gas, the temperature, the pressure or the volume. If two quantities stay constant, one of the simple laws is enough; otherwise use the equation of state, which contains them all. Before putting in the numbers, the temperature has to be converted to kelvins, and the units chosen consistently with the value of $R$: pascals and cubic metres with 8.314, bars and litres with 0.08314.

Then it is worth checking every result by reasoning with proportions. If the pressure grows at constant temperature, the volume must decrease; if the temperature grows at constant pressure, the volume must increase, but by little, because it is the absolute temperature that counts. A molar volume of tens of litres is plausible at one bar, one of a litre and a half in the air of {{pianeta}}. In problems on mixtures, finally, the partial pressure of a component is found by multiplying its mole fraction by the total pressure; in problems on real gases it is always worth comparing the result with the ideal one, to see whether the correction has the expected direction.

One last caution concerns real gases. The problems of the first two levels use the ideal model, which for nitrogen, oxygen, helium and argon at room temperature is wrong by less than one per cent up to a few tens of bars. Those of the advanced level in some cases ask for a correction, with the compressibility factor or with the van der Waals equation: the corrected result should always be compared with the ideal one, and the difference explained by the attractions or by the volume of the molecules.

## Basic level {#base}

::: esercizio The units of pressure [base]
Express the pressure of 16.0 bars in pascals, in atmospheres and in millimetres of mercury.
>>> soluzione
$1.60\cdot10^6$ pascals; $1.60\cdot10^6/101{,}325 \approx 15.8$ atmospheres; $15.8 \times 760 \approx 12{,}000$ millimetres of mercury, twelve metres of mercury.
:::

::: esercizio The balloon that comes in [base]
A closed balloon contains 2.0 litres of gas at the outside pressure of {{pianeta}}, 16 bars. It is brought into the colony, at one bar, at the same temperature. What volume would it reach, if the rubber allowed it?
>>> soluzione
By Boyle’s law $V_2 = V_1 P_1/P_2 = 2.0 \times 16/1 = 32$ litres: the balloon would burst long before.
:::

::: esercizio The heated gas [base]
A gas occupies 5.0 litres at 19 degrees. What volume does it occupy at 60 degrees, at the same pressure?
>>> soluzione
$V_2 = V_1 T_2/T_1 = 5.0 \times 333.15/292.15 \approx 5.7$ litres. Check: the temperature in degrees Celsius triples, the volume grows by 14 per cent.
:::

::: esercizio The doubling that is not there [base]
A student claims that on heating a gas from 10 to 20 degrees, at constant pressure, the volume doubles. What is the correct factor?
>>> soluzione
The ratio of the absolute temperatures: $293.15/283.15 \approx 1.035$. The volume grows by 3.5 per cent.
:::

::: esercizio The moles in a cylinder [base]
A 10-litre cylinder contains the colony’s air at 200 bars and 20 degrees. How many moles does it contain, in the ideal model?
>>> soluzione
$n = PV/RT = 2\cdot10^7 \times 0.010/(8.314 \times 293.15) \approx 82$ moles.
:::

## Intermediate level {#medio}

::: esercizio The unknown gas [medio]
Half a litre of a gas, at one bar and 25 degrees, weighs 0.885 grams. Calculate the molar mass and say which gases it could be.
>>> soluzione
$M = mRT/(PV) = 0.885 \times 0.08314 \times 298.15/(1.00 \times 0.500) \approx 43.9$ grams per mole. It could be carbon dioxide, 44.01, propane, 44.10, or nitrous oxide, 44.01: the molar mass alone is not enough to tell them apart.
:::

::: esercizio The gas from limestone [medio]
Ten grams of calcium carbonate react with excess hydrochloric acid: $\mathrm{CaCO_3 + 2\,HCl \rightarrow CaCl_2 + H_2O + CO_2}$. What volume of carbon dioxide is formed at one bar and 20 degrees, and what volume in the air of {{pianeta}}, at 16 bars and the same temperature?
>>> soluzione
$10.0/100.09 \approx 0.0999$ moles of carbon dioxide are formed. At one bar $V = nRT/P \approx 0.0999 \times 0.08314 \times 293.15 \approx 2.4$ litres; at 16 bars sixteen times less, about 0.15 litres.
:::

::: esercizio The pressures of the outside air [medio]
Calculate the partial pressure of carbon dioxide in the air of {{pianeta}}, at {{pBar|1}} bars with {{co2p|1}} per cent in moles, and compare it with that on Earth, 0.00042 bars.
>>> soluzione
$P_{\mathrm{CO_2}} = x P \approx {{pco2|2}}$ bars, about a thousand times that on Earth.
:::

::: esercizio The mixture in the cylinder [medio]
A 20-litre cylinder contains 2.0 moles of helium and 0.50 moles of oxygen at 20 degrees. Calculate the total pressure, the partial pressure of the oxygen and its mole fraction.
>>> soluzione
$P = nRT/V = 2.5 \times 0.08314 \times 293.15/20 \approx 3.05$ bars. The mole fraction of the oxygen is $0.50/2.5 = 0.20$, and its partial pressure $0.20 \times 3.05 \approx 0.61$ bars.
:::

::: esercizio How fast molecules run [medio]
Calculate the root mean square speed of carbon dioxide molecules and of helium atoms at 19 degrees.
>>> soluzione
Carbon dioxide: $\sqrt{3RT/M} = \sqrt{3 \times 8.314 \times 292.15/0.04401} \approx 407$ metres per second. Helium: about 1350 metres per second, more than three times as much.
:::

::: esercizio The gas that passes through the hole [medio]
An unknown gas takes 3.32 times longer than helium to come out of a tiny hole, under the same conditions. What is its molar mass?
>>> soluzione
By Graham’s law the ratio of the times is the square root of the ratio of the molar masses: $M = 4.003 \times 3.32^2 \approx 44.1$ grams per mole.
:::

::: esercizio The balloon at altitude [medio]
A sounding balloon contains 3.0 cubic metres of gas at 16 bars and 19 degrees. What volume does it reach where the pressure is 2.0 bars and the temperature −20 degrees?
>>> soluzione
$V_2 = V_1 (P_1/P_2)(T_2/T_1) = 3.0 \times 8 \times 253.15/292.15 \approx 21$ cubic metres.
:::

## Advanced level {#avanzato}

::: esercizio Van der Waals [avanzato]
One mole of carbon dioxide occupies one litre at 19 degrees. Calculate the pressure with the ideal equation and with that of van der Waals.
>>> soluzione
Ideal: $P = RT/V = 0.08314 \times 292.15 \approx 24.3$ bars. Van der Waals: $P = RT/(V-b) - a/V^2 = 24.29/0.9573 - 3.640 \approx 21.7$ bars, about 11 per cent less, because the attractions prevail.
:::

::: esercizio Emptying the airlock [avanzato]
An airlock of 8.0 cubic metres, full of outside air at {{pBar|1}} bars and 19 degrees, has to be brought to one bar with the pumps before being flushed with the colony’s air. How many moles and how many kilograms of gas have to be removed?
>>> soluzione
At the start $n = PV/RT \approx 1.6\cdot10^6 \times 8.0/(8.314 \times 292.6) \approx 5260$ moles; at one bar about 330 are left. About 4930 moles are removed, with a mass of $4930 \times 0.0285 \approx 140$ kilograms.
:::

::: esercizio The lift of hydrogen [avanzato]
A balloon of 10 cubic metres is filled with hydrogen at the pressure and temperature of the air of {{pianeta}}, 16 bars and 19 degrees. Calculate the mass of air displaced, the mass of the hydrogen and the mass the balloon can lift, envelope included.
>>> soluzione
The air has a density of $PM/RT \approx 18.7$ kilograms per cubic metre, and the balloon displaces about 187 kilograms of it. The hydrogen, about 6570 moles, weighs about 13 kilograms. The balloon can lift about 174 kilograms: on Earth, with the same volume, about 11.
:::

::: esercizio The real nitrogen cylinder [avanzato]
A 50-litre cylinder contains nitrogen at 200 bars and 20 degrees, where the compressibility factor is 1.036. Calculate the moles with and without the correction, and the difference in grams.
>>> soluzione
Without the correction $n = PV/RT \approx 410$ moles; with the correction $n = PV/(ZRT) \approx 396$ moles. The difference, about 14 moles, is worth about 400 grams of nitrogen: the ideal model overestimates the contents.
:::

::: esercizio Molecules in a cubic centimetre [avanzato]
Calculate the number of molecules in a cubic centimetre of the air of {{pianeta}}, with $N/V = P/(k_B T)$, and compare it with that of the Earth’s air at sea level, about $2.5\cdot10^{19}$.
>>> soluzione
$N/V = 1.598\cdot10^6/(1.381\cdot10^{-23} \times 292.6) \approx 4.0\cdot10^{26}$ per cubic metre, that is, $4.0\cdot10^{20}$ per cubic centimetre: about sixteen times the Earth’s air.
:::
