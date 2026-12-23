---
id: m05
titolo: Six months of the boiler
sottotitolo: The data that the thermal probe of {{pianeta}} records at the entrance to the tunnels, read as a series: the methane burnt, the difference in temperature between inside and outside, the ratio between the two that ought to stay constant, the month in which it did not and the one in which the heat came from somewhere else
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: calorific value of fuels; heat capacity and specific heat; heat and work; enthalpy and enthalpy change; orders of magnitude
fonti: ASHRAE Handbook, Fundamentals, 2021, chapter 18; R. M. Felder, R. W. Rousseau, Elementary Principles of Chemical Processes, 3rd edition, Wiley, 2005, chapter 8; Book of the galaxy, chapter “Thermochemistry and calorimetry”, sections “Heat and heat capacity” and “Fuels”
---
## The data {#dati}

An automatic probe set at the entrance to the tunnels of {{colonia}} measures the outside temperature every hour, and the boiler’s register notes every month the methane consumed. Imani Okoro hands six months of data to Tiago Ferreira’s class. The tunnels are kept at twenty degrees, and the difference between this temperature and the outside one is the column that matters.

| Month | Mean outside (°C) | $\Delta T$ (K) | Methane (kg) | kg per kelvin |
|---|---|---|---|---|
| 1 | 12 | 8 | 487 | 60.9 |
| 2 | 5 | 15 | 914 | 60.9 |
| 3 | −2 | 22 | 1340 | 60.9 |
| 4 | −8 | 28 | 2210 | 78.9 |
| 5 | −8 | 28 | 1705 | 60.9 |
| 6 | 2 | 18 | 712 | 39.6 |

## First observation: proportionality {#proporzionalita}

The fourth column divided by the third gives the fifth, and in four months out of six it is 60.9 kilograms per kelvin. The constancy of that ratio says that the heat lost by the tunnels is proportional to the difference in temperature, as the law of cooling predicts: a wall lets through a flow of heat that is the greater the larger the jump in temperature between its sides.

The students translate the number into power. A kilogram of methane releases 55.5 megajoules, and the boiler delivers 92 per cent of it to the water, that is, 51 megajoules. In a month of thirty days, 60.9 kilograms per kelvin correspond to

$$\frac{60.9 \times 51 \times 10^6}{2.592 \times 10^6} \approx 1200\ \text{watts per kelvin}.$$

The tunnels therefore lose 1.2 kilowatts for every degree of difference: with the twenty-eight degrees of the coldest month, thirty-four kilowatts continuously.

## Second observation: the anomalous month {#anomalo}

Months 4 and 5 have the same outside temperature and different consumption: 2210 kilograms against 1705, that is, 30 per cent more. The ratio per kelvin rises from 60.9 to 78.9. Since the difference in temperature is identical, the explanation lies in the tunnels or in the boiler.

The boiler’s register for month 4 gives the answer: one of the two doors of the north airlock had stayed jammed ajar for eleven days, and the planet’s dense air was continually entering the outer corridor. Imani does the sum to check: five hundred kilograms of extra methane are 25 gigajoules, which divided by eleven days give twenty-six kilowatts, the equivalent of an extra jump in temperature of more than twenty degrees for a single door. The order of magnitude agrees.

## Third observation: the generous month {#generoso}

Month 6 has the opposite problem: 39.6 kilograms per kelvin, a third less than normal. This time the explanation lies in the plant next door. In month 6 the reactor that produces the methane worked at full capacity, and the heat of its reaction, which is exothermic, was recovered with a heat exchanger and sent into the tunnels’ circuit.

The class calculates how much: the saving is $(60.9 - 39.6) \times 18 = 383$ kilograms of methane, that is, about twenty gigajoules, 7.5 kilowatts on average. Tiago points out that the recovered heat is, in a sense, methane already burnt: the Sabatier reaction that produces the methane releases part of the energy, and recovering it means burning less product to keep warm.

## Fourth observation: what is missing {#manca}

Having listed the three phenomena, Tiago asks what the table does not say. The students notice four gaps. The contribution of the heat produced by people and machines is missing, which in an inhabited colony is far from negligible: eighty people dissipating a hundred watts each make eight kilowatts, that is, almost seven degrees less of temperature difference to cover. The minimum night temperature is missing, which over a day of {{dayH|0}} hours can fall well below the mean. The efficiency of the boiler is missing, assumed here to be constant at 92 per cent, which in reality falls when the boiler works at reduced load. And the moisture is missing, because condensing the vapour of the flue gases gives back ten per cent of the energy, and the register does not say how much of it was recovered.

## What we obtain from it {#ricava}

The lesson of the series is that a derived quantity, here the kilograms per kelvin, reveals what the raw columns conceal. The consumption of methane, by itself, says only that more is burnt in winter; divided by the difference in temperature, it becomes a measure of the insulation of the whole colony, comparable from one month to another and with other colonies too.

Imani adds that it is the number she takes to the meetings: 1.2 kilowatts per kelvin today, against 1.8 five years ago, now that the outer corridors have been lined. Every tenth gained is worth, over a winter, a few hundred kilograms of methane.

## Questions {#esercizi}

::: esercizio The seventh month [medio]
In month 7 the mean outside temperature is −5 degrees and the consumption is 1460 kilograms. Is the value normal?
>>> soluzione
The difference is 25 kelvins, and the ratio is $1460/25 = 58.4$ kilograms per kelvin: a little below the normal value of 60.9, and so within the norm.
:::

::: esercizio The power lost [medio]
How many kilowatts do the tunnels lose with a difference of ten degrees? And how much methane do they use in a day of {{pianeta}}?
>>> soluzione
$1.2 \times 10 = 12$ kilowatts. In {{dayH|0}} hours that is about 1.9 gigajoules, that is, 37 kilograms of methane.
:::

::: esercizio The contribution of people [medio]
Eighty people dissipate about a hundred watts each. To how many degrees of temperature difference does that heat correspond, in tunnels that lose 1.2 kilowatts per kelvin? And how much methane a month does it save?
>>> soluzione
Eight kilowatts divided by 1.2 give 6.7 kelvins. Over a month of thirty days that is $8 \times 24 \times 30 = 5760$ kilowatt-hours, that is, 20.7 gigajoules, equal to about 410 kilograms of methane with a boiler at 92 per cent.
:::
