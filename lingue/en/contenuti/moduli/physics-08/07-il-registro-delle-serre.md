---
id: m07
titolo: The register of the greenhouses
sottotitolo: Twenty-four hourly readings of the power absorbed by the greenhouses on a day with an eclipse, from which the energy consumed, the peak, the mean and the extra cost of the shadow are obtained
tipo: dati
livello: applica
minuti: 35
luogo: sito:serre
concetti: power; energy cost; efficiency; work of a variable force
fonti: Book of the galaxy, chapter “Work and energy”, paragraph “Power, efficiency and energy cost”; consumption register of the power station of {{colonia}}, north greenhouses, invented data built for the exercise
---
## The register {#registro}

The greenhouses to the north of the colony, two transparent sheds connected to the modules by a pressurised corridor, are the largest electrical load, ahead of the heating of the living quarters. Their switchboard records the average power absorbed every hour, and Oksana Hrytsenko consults the register every week. The day chosen for the module contains a particular event: from thirteen to sixteen hours the star was hidden by an eclipse, and the greenhouses, deprived of the little natural light that warmed them, asked for more energy.

The table gives, for every hour, the average power absorbed, in kilowatts. The lamps are switched on at six and switched off at twenty; the rest of the power goes to the heating and to the fans.

| hour | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| power (kW) | 40 | 41 | 42 | 42 | 41 | 40 | 178 | 180 | 181 | 180 | 179 | 180 |

| hour | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| power (kW) | 181 | 205 | 212 | 208 | 182 | 180 | 179 | 178 | 42 | 41 | 40 | 40 |

## From power to energy {#energia}

The energy absorbed in an interval of time is the product of the average power and the duration of the interval. With an average power of 180 kW for one hour, the greenhouses absorb 180 kWh. For the whole day, the energy is the sum of the twenty-four products, that is, since every interval is one hour long, the sum of the twenty-four powers. On a graph of the power as a function of time, it is the area under the curve, just as the work of a variable force is the area under the graph of the force as a function of position.

The sum gives 3012 kWh: about 409 kWh in the ten night hours, with the lamps off, and about 2603 kWh in the fourteen hours of artificial light. The Fermi estimate of the module on kilowatt-hours assigned about 2100 kWh a day to the lamps of the greenhouses; the register says more, because it also includes the heating and the fans, and because the day chosen contains an eclipse.

## Mean and peak {#picco}

The average power over the day is the energy divided by twenty-four hours, about 125 kW. The peak, at fourteen hours, during the eclipse, is 212 kW, almost twice the mean. The ratio between peak and mean is an important quantity for whoever designs an installation. Batteries and lines must withstand the peak, even if for most of the time the demand is much lower; an installation sized on the mean would be left without power in the most critical hours.

The register also shows a useful regularity: in the hours of artificial light without an eclipse, the power stays between 178 and 182 kW, with variations of a couple of percentage points. The lamps absorb a constant power, and the variations come from the heating, which follows the outside temperature.

## The cost of the eclipse {#eclissi}

During the three hours of the eclipse the power rose to about 205, 212 and 208 kW, against the 180 or so of the other hours of light. The extra energy is estimated as the sum of the three excesses over 180 kW: about 25, 32 and 28 kWh, about 85 kWh in all. Over the whole day it is an increase of less than three per cent; for the power station, however, the eclipse arrives when the solar panels too stop producing, and the two things add up. In the same three hours, the panels of the colony produce a few hundred kilowatt-hours less, and the batteries have to cover the difference.

## The efficiency of the lamps {#rendimento}

Of the 150 kW or so that the lamps absorb, only a part becomes useful light for the plants. The LED lamps of the greenhouses have an efficiency of about 45 per cent in converting electrical energy into light at the wavelengths that photosynthesis uses; the rest becomes heat. The heat, on such a cold planet, finds a use: it warms the greenhouses and reduces the work of the heaters. The efficiency of a machine depends on what is considered useful, and in the greenhouses of {{colonia}} even the heat of the lamps, which elsewhere would be a loss, has a use.

## Precautions {#cautele}

The register gives hourly average powers, and so hides the variations within each hour: a peak of a few minutes, when the lamps are switched on or at the beginning of the eclipse, might go well beyond the values in the table. To size the lines readings every second are needed, which the switchboard keeps for one day only. Moreover, the day chosen is just one: for a judgement on typical consumption a mean over many days would be needed, with and without eclipses.

## A comparison with the Earth {#terra}

A greenhouse on Earth at the latitude of Italy, in winter, receives from the Sun a few kilowatt-hours per square metre in a day, and the same heating that here requires electric heaters comes, to a large extent, from the light that enters through the roof. The greenhouses of {{colonia}} receive from the star a weaker and redder light, which the plants use badly, and have to replace it almost entirely with lamps. The register of the day with an eclipse shows the difference clearly: three hours without the little natural light cost about 85 kWh, an amount that a greenhouse on Earth would spend only on a day of thick fog.

The comparison explains why the colony studies varieties of plants able to grow with less light, and why the greenhouses are built with double walls that hold in the heat. Every kilowatt-hour saved in the greenhouses is a kilowatt-hour that the panels or the reactor do not have to produce, and the register of the power station makes it possible to check, week after week, whether a change has produced the saving expected.

## Exercises {#esercizi}

::: esercizio The energy of the night [base]
Check, by adding up the powers in the table, the energy absorbed by the greenhouses between 20 hours and 6 hours of the following morning, supposing that the following night is the same as that of the day recorded.
>>> soluzione
Hours 20-23: $42 + 41 + 40 + 40 = 163$ kWh; hours 0-5: $40 + 41 + 42 + 42 + 41 + 40 = 246$ kWh. In all 409 kWh.
:::

::: esercizio The cost per plant [medio]
The greenhouses house about 20,000 plants. How much electrical energy does each plant cost per day, in watt-hours?
>>> soluzione
$3012\ \text{kWh}/20{,}000 \approx 0.15$ kWh, that is about 150 Wh per plant per day.
:::

::: esercizio A battery for the eclipse [medio]
What minimum capacity, in kilowatt-hours, must a battery have in order to cover by itself the three hours of eclipse, if in those hours the panels produce nothing?
>>> soluzione
At least the energy absorbed in the three hours: $205 + 212 + 208 = 625$ kWh, for the greenhouses alone.
:::
