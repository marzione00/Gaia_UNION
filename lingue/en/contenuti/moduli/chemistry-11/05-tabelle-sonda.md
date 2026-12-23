---
id: m05
titolo: The tables of the probe
sottotitolo: The vapour pressures of ice and liquid water that the probe of {{pianeta}} carries in its memory to measure humidity, read as a set of data: two Clausius–Clapeyron lines, two latent heats and their difference
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: evaporation and vapour pressure; Clausius-Clapeyron equation; sublimation and deposition; latent heat; humidity and frost point; melting and supercooling
fonti: D. M. Murphy, T. Koop, Review of the vapour pressures of ice and supercooled water for atmospheric applications, Quarterly Journal of the Royal Meteorological Society 131 (2005) 1539-1565; W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; Book of the galaxy, chapter “States of matter and transitions”, sections “The Clausius–Clapeyron equation” and “Sublimation”
---
## The data {#dati}

The automatic probe set down on the plain west of {{colonia}} measures the water vapour of the air every hour with a mirror hygrometer: a small mirror is cooled until a film of frost forms on it, and the temperature at which the film appears is the frost point. To turn that temperature into a partial pressure of vapour, the probe keeps in its memory two tables of vapour pressures, one for ice and one for liquid water. Ruth Achterberg prints them for her students and proposes reading them as a set of data.

| Temperature (°C) | Ice (Pa) | Liquid water (Pa) |
|---|---|---|
| −40 | 12.84 | |
| −30 | 38.01 | |
| −20 | 103.2 | 125.5 |
| −10 | 259.9 | 286.5 |
| 0 | 611.2 | 611.2 |
| 10 | | 1228 |
| 20 | | 2339 |
| 30 | | 4247 |
| 40 | | 7385 |

The two columns at $-10$ and $-20$ degrees contain values for liquid water below zero: it is supercooled water, which in the absence of nuclei can stay liquid even below the melting point.

## First observation: the growth {#crescita}

Every ten degrees the vapour pressure of ice grows by a factor of between 2.3 and 3; that of liquid water by a factor of between 1.7 and 2. The growth is therefore exponential, and an ordinary graph of the pressure against the temperature shows a curve that starts almost flat and then soars. Between $-40$ and zero degrees the vapour pressure of ice grows almost fifty times. This is why the same quantity of water vapour makes the air almost saturated at $-40$ degrees and very dry at zero.

## Second observation: two straight lines {#rette}

When the natural logarithm of the pressure is plotted against the inverse of the absolute temperature, the points of each column line up on a straight line, as the Clausius–Clapeyron equation predicts:

$$\ln P = -\frac{\Delta H}{R}\,\frac{1}{T} + \text{constant} .$$

For ice, between $-40$ and zero degrees, the slope of the best line is about $-6150$ kelvins; for liquid water, between zero and forty degrees, about $-5330$. Multiplying by $-R$ gives the enthalpies: about 51.1 kilojoules per mole for the sublimation of ice, about 44.3 for the vaporisation of water.

## Third observation: the difference {#differenza}

Subliming ice is equivalent to melting it and then vaporising the water: the enthalpy of sublimation must therefore be the sum of those of fusion and vaporisation. From the difference between the two slopes one obtains an enthalpy of fusion of about 6.8 kilojoules per mole. The value measured with the calorimeter is 6.01. The difference has a precise cause: the enthalpy of vaporisation is not constant, and falls a little when the temperature rises. The line for water, obtained between zero and forty degrees, gives an average value for that range, 44.3, while at zero degrees the enthalpy is about 45.0. With this value the difference becomes 6.1 kilojoules per mole, very close to the measured one. The data, read with attention, also show the limit of the equation that describes them.

## Fourth observation: supercooled water {#sottoraffreddata}

Below zero degrees the vapour pressure of supercooled water is always greater than that of ice at the same temperature: at $-10$ degrees by ten per cent, at $-20$ degrees by twenty-two per cent. Molecules escape more easily from the liquid than from the solid, because in the liquid they are bound less tightly. An important fact follows for the clouds of the Earth: in a cloud where supercooled droplets and ice crystals live together, air saturated with respect to the drops is supersaturated with respect to ice. The crystals grow at the expense of the droplets, which evaporate, until they become heavy enough to fall. It is the mechanism by which much of the rain at middle latitudes is born, described by Alfred Wegener, Tor Bergeron and Walter Findeisen between 1911 and 1938.

## The probe’s measurement {#misura}

With the table for ice the probe turns the frost point into a partial pressure. On a typical night the film of frost appears at $-70$ degrees, outside the printed table; extending the line for ice, the probe calculates a partial pressure of about a quarter of a pascal. At {{Tc|0}} degrees, the average temperature of the air, the same line gives a vapour pressure of ice of about five pascals: the relative humidity with respect to ice is five per cent. Extending the line thirty degrees beyond the last datum is legitimate, because the enthalpy of sublimation of ice changes very little with temperature; the most accurate values, calculated with the full formulas, differ by less than two per cent.

## The comparison with the Earth {#terra}

On Earth, on a spring day at fifteen degrees with fifty per cent relative humidity, the partial pressure of water vapour is about 850 pascals, more than three thousand times that of the air of {{pianeta}}. On Earth, then, water vapour is an important component of the atmosphere, forming clouds, rain and frost; on {{pianeta}} it is a trace, measurable only with sensitive instruments. And yet, on the coldest nights, that trace is enough to cover the rocks and the probe’s antennas with a film of water frost.

## How the mirror works {#specchio}

The probe’s hygrometer is an instrument simple in principle. A small mirror of polished metal is cooled by a thermoelectric element, which moves heat from one face to the other when a current passes through it. A beam of light strikes the mirror and is reflected towards a sensor. As long as the mirror is clean, the sensor receives all the light; when frost begins to form on the mirror, the crystals scatter the light in all directions and the signal falls. A circuit regulates the current so as to keep on the mirror a thin, constant film of frost, neither growing nor shrinking: in that condition the ice on the mirror is in equilibrium with the vapour of the air, and the temperature of the mirror, measured by a resistance thermometer glued beneath its surface, is the frost point. The instrument thus measures a temperature, and the table for ice turns it into a partial pressure.

## Questions {#esercizi}

::: esercizio The line for ice [medio]
Using the vapour pressures of ice at $-30$ and $-10$ degrees, calculate the enthalpy of sublimation with the Clausius–Clapeyron equation.
>>> soluzione
$\Delta H = R \ln(259.9/38.01)/(1/243.15 - 1/263.15) = 8.314 \times 1.923/3.126\cdot10^{-4} \approx 51.1$ kilojoules per mole.
:::

::: esercizio The mixed cloud [medio]
In a cloud at $-10$ degrees the air is saturated with respect to the supercooled droplets. What is the relative humidity with respect to ice?
>>> soluzione
$286.5/259.9 \approx 1.10$: 110 per cent. The ice crystals grow.
:::
