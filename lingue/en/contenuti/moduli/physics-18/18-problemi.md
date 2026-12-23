---
id: m18
titolo: [titolo] Gas problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the conversion of temperatures to the moles of a tent, by way of sounding balloons, the gas thermometer, the leaks of the modules, the scale height, the escape of hydrogen, the van der Waals equation, diffusion in the sleeping berths and the seasonal cap
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: temperature scales; ideal gas equation; gas laws; mole and Avogadro's number; partial pressures; root-mean-square speed; equipartition of energy; barometric distribution; diffusion; real gases; kinetic theory of pressure
fonti: Book of the galaxy, chapter “Ideal gases”, paragraph “Exercises”; original problems written for this planet
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-H: 8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000
c-p1f: 1.8*Tc+32
c-p2: 100000*2/(8.314*288)
c-p4n: sqrt(3*8.314*293/0.028)
c-p4o: sqrt(3*8.314*293/0.032)
c-p8: 70/80*273.15
c-p8c: 70/80*273.15-273.15
c-p9: 2.5*8.314*293/1000
c-p10: 60/(0.5787*sqrt(1.4*287*293)*5e-6)/3600
c-p10h: 60/(0.5787*sqrt(1.4*287*293)*5e-6)*ln(2)/3600
c-p11: pPa/100*exp(-15/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000))
c-p12: sqrt(3*8.314*400/0.002)/1000
c-p12r: vesc/(sqrt(3*8.314*400/0.002)/1000)
c-p13i: 8.314*293/5e-4/1e5
c-p13w: (8.314*293/(5e-4-4.27e-5)-0.364/(5e-4)^2)/1e5
c-p14: 4/(2*1.6e-5)/3600
c-p15: 0.17*pPa/g
---
## The data {#dati}

The problems use the planet’s data: gravity {{g|2}} m/s², air at {{pBar|3}} bar and {{Tc|0}} °C, almost all carbon dioxide, with a density of about {{ra|3}} kg/m³ and a scale height of about {{H|1}} km. The escape velocity is {{vesc|2}} km/s. In the modules the air is similar to the Earth’s, at 100 kPa and 20 °C. We use $R = 8.314$ J/(mol·K) and $k_B = 1.381 \times 10^{-23}$ J/K.

## How to check a result {#verifica}

Three checks avoid the most common errors. Temperatures: in every formula in which it is multiplied or divided the temperature goes in kelvins. Pressures: the gas equation takes the absolute pressure, in pascals, and the volume in cubic metres. Orders of magnitude: a mole of gas at ordinary pressure occupies a little over twenty litres, and a result far from this scale has to be checked again.

## Basic level {#base}

::: esercizio The temperature of the planet [base]
Express the average temperature of the planet, {{Tc|0}} °C, in kelvins and in degrees Fahrenheit.
>>> soluzione
$T = {{Tc|0}} + 273.15 \approx {{T|0}}$ K; in Fahrenheit, $1.8 \times ({{Tc|0}}) + 32 \approx {{p1f|0}}$ °F.
:::

::: esercizio The air in the tent [base]
A pressurised emergency tent has a volume of 2 m³, with air at 100 kPa and 15 °C. How many moles of air does it contain?
>>> soluzione
$n = pV/(RT) = 100{,}000 \times 2/(8.314 \times 288) \approx {{p2|0}}$ moles.
:::

::: esercizio The syringe [base]
A syringe contains 60 mL of air at 100 kPa. If the outlet is closed and the plunger is pressed down to 20 mL, at constant temperature, what pressure is reached?
>>> soluzione
By Boyle’s law $p_2 = p_1V_1/V_2 = 100 \times 60/20 = 300$ kPa.
:::

::: esercizio Nitrogen and oxygen [base]
Work out the root mean square velocity of nitrogen and of oxygen in the modules, at 293 K.
>>> soluzione
$\sqrt{3RT/M}$: about {{p4n|0}} m/s for nitrogen and {{p4o|0}} m/s for oxygen.
:::

::: esercizio The oxygen of a mixture [base]
A room is kept at 70 kPa with 30 per cent oxygen. What is the partial pressure of the oxygen?
>>> soluzione
$0.30 \times 70 = 21$ kPa, as in the modules at 100 kPa.
:::

## Intermediate level {#medio}

::: esercizio The density of the air outside [medio]
Derive the density of the planet’s air from the gas equation, with a molar mass of about 44 g/mol.
>>> soluzione
$\rho = pM/(RT) \approx {{ra|3}}$ kg/m³.
:::

::: esercizio The balloon at altitude [medio]
A sounding balloon contains 1 m³ of helium at ground level. What volume does it occupy after rising by one scale height, if the temperature stays the same?
>>> soluzione
The pressure is reduced by a factor $e$, and the volume grows by the same factor: about 2.7 m³.
:::

::: esercizio The gas thermometer [medio]
A constant-volume gas thermometer reads 80.0 kPa in melting ice. Taken outside, it reads 70.0 kPa. What temperature is it measuring?
>>> soluzione
$T = 273.15 \times 70/80 \approx {{p8|0}}$ K, that is about {{p8c|0}} °C.
:::

::: esercizio The energy of nitrogen [medio]
How much internal energy does one mole of nitrogen have at 293 K, according to equipartition?
>>> soluzione
With three modes of translation and two of rotation, $U = \tfrac{5}{2}RT \approx {{p9|2}}$ kJ.
:::

::: esercizio The leak in the store [medio]
A pressurised store of 60 m³ has a breach with an effective area of 5 mm². With a discharge velocity $c^* \approx 199$ m/s, what are the characteristic time and the halving time of the pressure?
>>> soluzione
$\tau = V/(Ac^*) \approx {{p10|1}}$ hours; the halving requires $\tau \ln 2 \approx {{p10h|1}}$ hours.
:::

## Advanced level {#avanzato}

::: esercizio The pressure at fifteen kilometres [avanzato]
With an atmosphere at constant temperature, what pressure is found at an altitude of 15 km?
>>> soluzione
$p = p_0 e^{-z/H} \approx {{p11|2}}$ hPa.
:::

::: esercizio Hydrogen in the upper atmosphere [avanzato]
In the upper atmosphere the temperature is about 400 K. Work out the root mean square velocity of molecular hydrogen and compare it with the escape velocity. Does the planet hold on to it?
>>> soluzione
$\sqrt{3RT/M} \approx {{p12|2}}$ km/s; the escape velocity is about {{p12r|1}} times greater, less than the factor of six of the empirical rule. Hydrogen escapes.
:::

::: esercizio Van der Waals in a cylinder [avanzato]
One mole of carbon dioxide occupies 0.5 litres at 293 K. Work out the pressure with the ideal equation and with the van der Waals equation, with $a = 0.364$ Pa·m⁶/mol² and $b = 4.27 \times 10^{-5}$ m³/mol.
>>> soluzione
Ideal: $p = RT/V \approx {{p13i|1}}$ bar. Van der Waals: $p = RT/(V-b) - a/V^2 \approx {{p13w|1}}$ bar. The attractions lower the pressure by about a fifth.
:::

::: esercizio The berth without a fan [avanzato]
In the modules the diffusion coefficient of carbon dioxide in air is about $1.6 \times 10^{-5}$ m²/s. In how long would the carbon dioxide breathed out by a sleeping person diffuse over 2 metres, without currents of air?
>>> soluzione
$t \approx x^2/(2D) = 4/(3.2 \times 10^{-5})$ s, about {{p14|0}} hours. Without fans the carbon dioxide would stagnate around the face of the person asleep.
:::

::: esercizio The weight of the cap [avanzato]
The average pressure at ground level varies every year by 17 per cent because of the carbon dioxide frost on the caps. How many kilograms of gas per square metre of the planet’s surface correspond to that variation?
>>> soluzione
$\Delta m/A = \Delta p/g \approx {{p15|0}}$ kg/m².
:::
