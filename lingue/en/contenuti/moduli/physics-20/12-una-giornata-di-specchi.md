---
id: m12
titolo: A day of mirrors
sottotitolo: Data recorded over a day by a test mirror on the rim of a crater, with the irradiance of the star, the temperatures of the hot head and of the radiator and the electrical power hour by hour, and an analysis that derives from them the heat received, the efficiency, the comparison with the Carnot limit, the effect of the radiators that warm up at midday and the energy produced over the whole day
tipo: dati
livello: applica
minuti: 40
luogo: raro:cratere
concetti: heat engines and efficiency; Carnot cycle; thermodynamic cycles; entropy production and quality of energy
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraph “Cycles, engines, refrigerators and heat pumps”; the data of the test mirror are invented
---
## The mirror on the crater {#cratere}

The Crater Mida is a circular basin two kilometres wide, dug by a meteorite in an ancient era and half filled with sand. On its rim, where the wind is weak and the sky always clear, Tendai Moyo has installed a test mirror: a parabola ten metres in diameter, with a new-generation Stirling engine at its focus and a radiator larger than usual. Before building others for the power station, he wants to know how it behaves over a whole day.

The mirror has a collecting area of about 78.5 square metres, and its optical losses, between imperfect reflection and the receiver, are about 15 per cent: the engine receives 85 per cent of the light that strikes the parabola. The register of a clear day, with an average for every hour, is the following.

| hour | irradiance (W/m²) | hot head (K) | radiator (K) | electrical power (kW) |
|---|---|---|---|---|
| 7 | 900 | 780 | 318 | 17.8 |
| 8 | 1500 | 900 | 325 | 33.9 |
| 9 | 2000 | 960 | 332 | 48.9 |
| 10 | 2300 | 985 | 338 | 57.5 |
| 11 | 2450 | 993 | 342 | 62.2 |
| 12 | 2500 | 995 | 344 | 63.3 |
| 13 | 2480 | 994 | 345 | 62.7 |
| 14 | 2350 | 990 | 343 | 58.4 |
| 15 | 2050 | 968 | 338 | 49.9 |
| 16 | 1550 | 910 | 330 | 34.9 |
| 17 | 950 | 800 | 322 | 18.9 |

The time is local; the planet’s day lasts about {{dayH|0}} hours, and the star is highest a little after midday.

## The heat and the efficiency {#rendimento}

Fatou Ndiaye analyses the data column by column. The heat that reaches the engine every second is the irradiance multiplied by the area and by the optical factor. At midday it is $0.85 \times 2500 \times 78.5 \approx 167$ kW. The efficiency of the engine is the ratio between the electrical power and that heat: $63.3/167 \approx 0.38$, 38 per cent.

Repeating the calculation for every hour, Fatou finds efficiencies that range from about 30 per cent early in the morning and in the evening up to 38 per cent in the central hours. The engine works better when the light is intense.

## The comparison with Carnot {#carnot}

To understand why, Fatou calculates for every hour the Carnot efficiency, with the temperatures recorded. At midday, with the head at 995 K and the radiator at 344 K, it is $1 - 344/995 \approx 0.654$. At seven in the morning, with the head at only 780 K, it is $1 - 318/780 \approx 0.59$.

The ratio between the real efficiency and Carnot’s is about 0.58 in the central hours and about 0.50 at dawn and at sunset. The engine loses twice in the morning: the head is less hot, and the Carnot limit is lower; and with little heat coming in the fixed losses, friction and the dispersion of the receiver, weigh more compared with the useful heat.

## The radiator at midday {#radiatore}

Fatou notices something else. The temperature of the radiator rises during the morning, from 318 to 345 K, and drops in the afternoon. At midday the radiator has to dispose of more heat, and to radiate more it has to be hotter; in addition, the ground around it, heated by the star, radiates towards it.

A hotter radiator lowers the Carnot limit. If at midday the radiator had stayed at 318 K, as at dawn, the Carnot efficiency would have been $1 - 318/995 \approx 0.68$ instead of 0.654, and with the same fraction of the limit the engine would have produced about 4 per cent more. Tendai concludes from this that it is worth screening the radiator from the hot ground with a reflecting surface, and increasing its area.

## The energy of the day {#energia}

Adding up the hourly powers we obtain the energy produced in the day, because every value is an average over one hour: about 508 kWh. The heat received in the same time is about 1400 kWh, and the average efficiency of the day is about 36 per cent.

Of the approximately 1650 kWh of light that struck the parabola, about 250 were lost in the optics, about 900 went out as heat from the radiator and about 500 became electricity. The first law is respected: the energy that came in is equal to the energy that went out, in different forms. The second law explains the largest part, the 900 kWh of waste heat, which no engine between those temperatures could have avoided completely: even a perfect Carnot engine would have given up about a third of the heat received.

## Mirrors or panels {#pannelli}

Fatou asks why the colony uses mirrors and engines instead of photovoltaic panels, which turn light into electricity without going through heat. Tendai answers that the colony uses those too, on the roofs of the modules, and that the choice depends on several factors.

A photovoltaic panel is not a heat engine, and the Carnot limit does not concern it directly. It does have a thermodynamic limit of its own, though: in 1961 William Shockley and Hans-Joachim Queisser showed that a cell made of a single semiconductor, lit by the light of the Sun, can turn into electricity at most about a third of the energy that it receives. Photons that are too weak pass through without being absorbed, those that are too energetic give up their excess as heat. Commercial panels today reach around twenty or twenty-five per cent.

The advantage of mirrors is that heat can be stored. A tank of molten salts, heated by the mirrors during the day, can keep the engines running even after sunset; the electricity of panels, instead, has to be stored in batteries, which cost more. The advantage of panels is their simplicity: no moving parts, no radiators. On a planet where sand covers everything, the colony has chosen to have both.

## Summary {#riassunto}

The register of the test mirror makes it possible to calculate, hour by hour, the heat that reaches the engine, its efficiency and the Carnot limit fixed by the temperatures of the hot head and of the radiator. The real efficiency ranges from about 30 per cent in the morning to 38 per cent at midday, and reaches about 58 per cent of the Carnot limit in the hours of intense light. In the morning and in the evening the engine loses both because the head is less hot and because the fixed losses weigh more. The radiator that warms up at midday lowers the Carnot limit. Over the whole day the engine produces about 500 kWh, with an average efficiency of 36 per cent, and the waste heat is the largest item of the balance.

## Check questions {#controllo}

::: esercizio The efficiency at nine [base]
Work out the heat received by the engine and its efficiency at nine in the morning.
>>> soluzione
$Q = 0.85 \times 2000 \times 78.5 \approx 133$ kW; $\eta = 48.9/133 \approx 0.37$.
:::

::: esercizio Carnot at five in the afternoon [medio]
Work out the Carnot efficiency at five in the afternoon and the fraction of it that the engine obtains.
>>> soluzione
$\eta_C = 1 - 322/800 \approx 0.60$. The heat received is $0.85 \times 950 \times 78.5 \approx 63$ kW, the efficiency $18.9/63 \approx 0.30$, and the fraction about 0.50.
:::

::: esercizio The heat of the radiator [medio]
How much thermal power does the radiator dispose of at midday?
>>> soluzione
The heat received minus the electrical power: $167 - 63 \approx 104$ kW.
:::

::: esercizio The screen of the radiator [avanzato]
A reflecting screen keeps the radiator at 330 K even at midday. With the same fraction of 0.58 of the Carnot limit, how much electrical power would the engine produce at twelve?
>>> soluzione
$\eta_C = 1 - 330/995 \approx 0.668$; $\eta = 0.58 \times 0.668 \approx 0.387$; $P = 0.387 \times 167 \approx 64.7$ kW, about 1.4 kW more.
:::
