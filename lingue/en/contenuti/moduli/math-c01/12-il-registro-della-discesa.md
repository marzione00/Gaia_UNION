---
id: m12
titolo: The register of the descent
sottotitolo: Reading of data next to an atmospheric probe that came down with a parachute, whose register preserves the pressure measured during the descent, to convert units, read the uncertainty of the digits and discover that a pressure that always falls by the same percentage does not add up
tipo: dati
livello: applica
minuti: 30
luogo: sito:sonda
concetti: units of measurement and dimensional analysis; approximation and error; percentages and successive changes; function as dependence
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “Units of measurement and checking the results” and “Percentages and successive variations”; the values of the table are reconstructed with a constant-temperature model and are illustrative
c-mm: co2*0.044+(1-co2)*0.028
c-hs: 8.314*T/(mm*g)
c-p0: pPa/1000
c-hp: pPa/100
c-r2: exp(-2000/hs)
c-p2: p0*r2
c-p4: p0*r2^2
c-p6: p0*r2^3
c-p8: p0*r2^4
c-p10: p0*r2^5
c-dr: 100*(1-r2)
c-d10: 100*(1-r2^5)
c-sb: 5*dr
c-d4: 100*(1-r2^2)
c-e0: 100*0.005/p0
c-e10: 100*0.005/p10
---
## A probe in the ice {#sonda}

The Bolis Rili was launched by {{colonia}} to study the atmosphere. Twelve years ago it lost contact with the colony and came down with its parachute, measuring pressure and temperature down to the ground, where it recorded {{pBar|2}} bar and {{Tc|0}} °C. The shell is still here, half buried in the snow; the on-board memory has been recovered and the data are archived in the radio room. Severina Locatelli, a chemist by training, uses them for a lesson with Dario Pescarolo and two classmates on reading data.

## The units of pressure {#unita}

Pressure is a force per unit of surface, and in the International System it is measured in pascals: $1\ \text{Pa}=1\ \text{N/m}^2$. The pascal is a small unit, and its multiples are used. The hectopascal is 100 Pa, the kilopascal 1000 Pa, the bar 100,000 Pa. On the Earth the average pressure at sea level is about 1013 hPa, that is, about 1 bar. Here the probe measured at the ground
$${{pBar|3}}\ \text{bar}={{pPa|0}}\ \text{Pa}\approx{{hp|0}}\ \text{hPa}\approx{{p0|2}}\ \text{kPa}.$$
The four expressions indicate the same quantity. To pass from one to another we multiply or divide by a power of ten, and the simplest check consists in asking whether the number must become larger or smaller: a smaller unit requires a larger number.

## The table {#tabella}

The register preserves a measurement every few seconds. Severina takes from it one for every two kilometres of altitude, rounded to two decimals as in the register.

| Altitude (km) | Pressure (kPa) | Ratio to the previous row |
|---|---|---|
| 0 | {{p0|2}} | |
| 2 | {{p2|2}} | {{r2|3}} |
| 4 | {{p4|2}} | {{r2|3}} |
| 6 | {{p6|2}} | {{r2|3}} |
| 8 | {{p8|2}} | {{r2|3}} |
| 10 | {{p10|2}} | {{r2|3}} |

Every pressure, divided by that of the previous row, gives the same number within the rounded digits: going up two kilometres always multiplies the pressure by the same factor. The pressure depends on the altitude, and to every altitude there corresponds a single pressure: this dependence is a function, which the table describes point by point.

## A constant percentage {#percentuale}

Going up two kilometres the pressure is multiplied by {{r2|3}}, that is, it decreases by about {{dr|1}}%. A classmate of Dario’s proposes a quick calculation: in ten kilometres there are five stretches of two kilometres, and so the pressure falls by $5\cdot{{dr|1}}\%\approx{{sb|0}}\%$. The result exceeds one hundred per cent, which is impossible for a pressure that stays positive, and so the calculation is wrong.

Successive percentage decreases are each applied to the value already reduced, and so it is the factors that are multiplied. After five stretches the overall factor is
$$({{r2|3}})^5\approx{{p10|2}}/{{p0|2}},$$
and the pressure has decreased by about {{d10|0}}%. Every stretch takes away the same percentage of an ever smaller quantity, and so the same percentage corresponds to an ever smaller number of kilopascals. It is the difference between an additive variation, which takes away the same quantity at every step, and a multiplicative variation, which takes away the same fraction. The model that describes this atmosphere is exponential, and the chapter on exponentials explains that the factor depends on the scale height, here about {{hs|0}} metres.

## A straight line on special paper {#semilog}

Dario asks whether there is a way to see at a glance that the pressure always falls by the same percentage. Severina shows him a sheet with the vertical scale built so that distances correspond to ratios: between 1 and 2 kPa there is the same distance as between 2 and 4, or between 5 and 10. On such a sheet, called semi-logarithmic, a quantity that is always multiplied by the same factor at every equal step lies along a straight line. The six points of the table, plotted on the sheet, are in fact aligned, and the slope of the line depends on the factor {{r2|3}}.

The graphical check has two merits. It shows at once an anomalous measurement, which falls off the line and may signal a fault of the sensor or a transcription error. And it makes it possible to read a pressure at an intermediate altitude, for example at five kilometres, by interpolating between two points. Severina warns, however, that the special sheet presupposes a model: if the temperature changed a great deal with altitude, the points would lie along a curve, and the straight line would be an approximation. The chapter on exponentials and logarithms takes up this tool again in full.

## How many digits to believe {#cifre}

The register gives two decimals in kilopascals. Severina asks how much trust they deserve. A value rounded to the hundredth has an absolute error of at most half a hundredth, 0.005 kPa, because all the values between 2.065 and 2.075 are rounded to 2.07. The relative error, that is, the ratio of absolute error to value, depends on the value: at the ground, with about {{p0|1}} kPa, half a hundredth is about {{e0|2}}%; at ten kilometres, with about {{p10|1}} kPa, about {{e10|2}}%. The same rounding makes small measurements more uncertain.

The sensor adds its own error. The manual of the probe declares an accuracy of 0.02 kPa, four times greater than the rounding error: the second decimal digit, in the register, is already partly noise. For a reliable calculation it is convenient to write the pressures with three significant figures, and to treat the third as uncertain.

## The check with the station {#verifica}

The last measurement of the probe, at the ground, coincides with the pressure recorded by the Statio tempestatum Solten, {{pBar|2}} bar. Two different instruments, calibrated independently, give the same value within the digits reported: it is the most convincing check that a datum can receive. Severina concludes the lesson by asking each of them to write the datum at the ground in the four units, with the number of digits justified by the accuracy of the sensor.

## Check questions {#controllo}

::: esercizio Changing units [base]
Convert 0.25 bar into pascals, hectopascals and kilopascals.
>>> soluzione
$0.25\cdot100{,}000=25{,}000$ Pa, that is, 250 hPa and 25 kPa. Those who divide by 100,000 instead of multiplying obtain a minuscule number, while going to a smaller unit the number must grow.
:::

::: esercizio Two stretches [medio]
If the pressure falls by {{dr|1}}% every two kilometres, by what percentage does it fall in four kilometres?
>>> soluzione
The factor over four kilometres is $({{r2|3}})^2\approx{{p4|2}}/{{p0|2}}$, that is, a decrease of about {{d4|1}}%, less than twice {{dr|1}}%. Doubling the percentage overestimates the fall, because the second stretch starts from a pressure already reduced.
:::

::: esercizio Relative error [medio]
A recorded value is 2.07 kPa, rounded to the hundredth. What is the maximum relative error due to the rounding?
>>> soluzione
The maximum absolute error is 0.005 kPa, and the relative one is $0.005/2.07\approx0.0024$, that is, about 0.24%. At the ground, with a value five times larger, the same rounding would produce a relative error about five times smaller.
:::
