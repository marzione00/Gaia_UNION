---
id: m08
titolo: The negative moles
sottotitolo: Error made in the wreck of a cargo shuttle, where a calculation of the gas left in a cylinder gives a negative number of moles, on the use of temperature in degrees Celsius in the gas equation, on the difference between gauge pressure and absolute pressure and on units of measurement
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: ideal gas equation; temperature scales; gas laws; mole and Avogadro's number
fonti: Book of the galaxy, chapter “Ideal gases”, paragraphs “Temperature and the zeroth law” and “Kinetic theory of gases”
c-nw: 2.0e6*0.05/(8.314*Tc)
c-n: (2.0e6+pPa)*0.05/(8.314*T)
c-m: (2.0e6+pPa)*0.05/(8.314*T)*0.032
c-ch: 293.15/283.15
c-ab: 200+pPa/1000
c-hpa: pPa/100
c-b2: (2.0e6+pPa)*293.15/T/1e6
c-b3: (2.0e6+pPa)*293.15/T/1e6-0.1
c-pa: (2.0e6+pPa)/1e6
---
## The cylinder in the wreck {#relitto}

The Naufragium Cari is what remains of a cargo shuttle that, years ago, missed the landing strip of {{colonia}} and came to rest on its side a few kilometres from the coast. Nobody was hurt, and most of the cargo was recovered; in the hold there are still some cylinders that nobody has ever emptied. Defne Kaya wants to know whether it is worth recovering them, and sends Oluwaseun Adeyemi to read the gauges.

The first cylinder contains oxygen. It has a volume of 50 litres, and the gauge reads 2.0 MPa. The air in the hold, open to the planet, is at {{Tc|0}} °C. Oluwaseun does the calculation on the spot, with the calculator of his suit:

$$n = \frac{pV}{RT} = \frac{2.0 \times 10^6 \times 0.050}{8.314 \times ({{Tc|0}})} \approx {{nw|0}}\ \text{moles}.$$

A negative number of moles. Oluwaseun looks at it for a few seconds, then he understands.

## The first error: degrees Celsius {#celsius}

In the ideal gas equation the temperature is the [absolute temperature](unit:physics-18#s-6-3), measured in kelvins starting from absolute zero. The Celsius scale has its zero at the melting point of ice, a choice that is convenient for daily life and meaningless for a gas. Using it in the equation produces absurd results: at 0 °C the calculation would give infinitely many moles, and below zero a negative number.

The error is easy to recognise when the result is negative or infinite. It is more insidious at ordinary temperatures, when the number obtained seems reasonable. At 20 °C, using 20 instead of 293, we obtain a number of moles almost fifteen times greater than the true one, and no immediate sign warns us that something is wrong.

The same error affects the gas laws written as proportions. If a balloon goes from 10 °C to 20 °C at constant pressure, its volume grows by much less than a factor of two. The right ratio between the absolute temperatures is $293.15/283.15 \approx {{ch|3}}$, an increase of just 3.5 per cent. Doubling the Celsius temperature, starting from a small value, changes the agitation of the molecules very little.

The rule that follows is simple. Whenever a temperature appears in a formula multiplied or divided, it is written in kelvins. Differences in temperature, instead, are the same on the two scales, because a kelvin and a degree Celsius have the same size: a heating of 10 °C is a heating of 10 K.

## The second error: gauge pressure {#relativa}

Once the first error has been corrected, Oluwaseun notices something else. The gauge on the cylinder measures relative pressure, like those used for the rovers’ tyres: it gives the difference between the pressure of the gas and that of the surroundings. The gas equation instead requires the absolute pressure, measured starting from the vacuum.

For the oxygen cylinder the correction is small: to the reading of 2.0 MPa we add the pressure of the planet’s air, {{hpa|0}} hectopascals, less than two parts in a thousand. With the right temperature and the absolute pressure, the cylinder contains about {{n|1}} moles of oxygen, about {{m|2}} kilograms: enough to justify recovering it.

The correction becomes important for low pressures. A gauge that in the modules reads 200 kPa indicates an absolute pressure of about 300 kPa, because the air of the modules is at 100 kPa; the same gauge, outside, with the same reading indicates about {{ab|0}} kPa. Anyone who takes a gauge from one environment to another has to know what it is measuring relative to.

## The third error: units {#unita}

The third error, the most common one in students’ work, concerns units. With the constant $R = 8.314$ J/(mol·K), the pressure goes in pascals and the volume in cubic metres. A volume of 50 litres is $0.050$ m³; a pressure of 2.0 MPa is $2.0 \times 10^6$ Pa. Anyone who enters 50 in place of 0.050 obtains a number of moles a thousand times greater; anyone who enters 2.0 in place of $2.0 \times 10^6$, a number a million times smaller.

A quick check helps to discover these errors. One mole of gas, at 0 °C and 100 kPa, occupies about 22.7 litres; at room temperature, about 24. A litre of gas at ordinary pressure therefore contains a few hundredths of a mole, and a 50-litre cylinder at twenty times atmospheric pressure contains a few tens of them. A result very far from these estimates has to be checked again.

## Summary {#riassunto}

In the ideal gas equation and in the gas laws written as proportions the temperature has to be expressed in kelvins, starting from absolute zero; using degrees Celsius produces results that are negative, infinite or simply wrong. Differences in temperature are instead equal on the two scales. The pressure must be absolute: a gauge measures the difference with respect to the surroundings, and the outside pressure has to be added to its reading. With $R = 8.314$ J/(mol·K) the pressure goes in pascals and the volume in cubic metres. A comparison with the molar volume, about 22.7 litres at 0 °C and 100 kPa, makes it possible to recognise absurd results.

## Check questions {#controllo}

::: esercizio The heated balloon [base]
A student writes that a balloon inflated at 15 °C and taken to 30 °C at constant pressure doubles its volume. Correct the error.
>>> soluzione
The volume is proportional to the absolute temperature: $V_2/V_1 = 303.15/288.15 \approx 1.05$. The volume grows by about 5 per cent.
:::

::: esercizio The cylinder in the modules [base]
What reading would the same cylinder, taken into the modules at 20 °C, show on its gauge?
>>> soluzione
The absolute pressure grows with the absolute temperature: ${{pa|4}} \times 293/{{T|0}} \approx {{b2|2}}$ MPa. The gauge, in the modules, subtracts 0.1 MPa and reads about {{b3|2}} MPa.
:::

::: esercizio The check with the molar volume [medio]
A classmate calculates that 3 litres of the air of the modules, at 100 kPa and 20 °C, contain 120 moles. Show with the molar volume that the result is wrong and find the most probable error.
>>> soluzione
At 20 °C one mole occupies about 24 litres, and 3 litres contain about 0.12 moles. The classmate’s result is a thousand times greater: the volume was entered in litres instead of cubic metres.
:::
