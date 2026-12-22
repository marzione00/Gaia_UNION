---
id: m05
titolo: The temperature of the Daul spring
sottotitolo: [sottotitolo] A laboratory on the edge of a hot spring, where nine measurements of the temperature against the distance from the centre become a decreasing piecewise function; the inverse finds the boundary beyond which photosynthetic micro-organisms grow, and a step function translates the temperatures into bands of colour
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:sorgente
concetti: function, domain and codomain; image; increase and decrease; inverse function; piecewise-defined functions; step functions; composition of functions
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Leggere un grafico”, “Iniettività, suriettività e possibilità di invertire”, “Funzioni definite a tratti” and “Dati assegnati e ricostruzione della legge”; the measurements are invented, rounded to the degree
---
## [tit] The spring {#sorgente}

The Scaturigo Daul is a pool of hot water 31 metres wide, at the centre of a hollow of mineral deposits. At a pressure of {{pBar|2}} bar water boils at about 130 degrees, because the boiling temperature grows with pressure, and at the centre of the pool the water comes close to that value. Towards the edge it cools, almost down to the temperature of the air. Around the blue centre there are coloured rings: they are mats of different micro-organisms, each suited to a range of temperature. The photosynthetic organisms known on Earth stop at around 73 degrees.

Ruggero Tassinari, the researcher of the Excubitorium Tova of {{colonia}}, wants to know how far the centre without photosynthetic organisms extends, and Benedetta Marangoni turns the question into a laboratory for the class.

## [tit] The measurements {#misure}

Going near the centre is dangerous. The class stretches a cable between two stakes planted on opposite sides of the pool, above a diameter, and slides along the cable a probe hanging from a wire, which is immersed by a few centimetres. Tobia Ranuzzi reads the distance from the centre on the graduated cable, Ruggero the temperature on the display.

| distance $r$ (m) | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 15.5 |
|---|---|---|---|---|---|---|---|---|---|
| temperature $T$ (°C) | 126 | 118 | 104 | 90 | 77 | 63 | 48 | 32 | 22 |

The temperature depends on the distance from the centre, and to each distance there corresponds a single temperature: the problem describes a function $T(r)$ with domain $[0;15.5]$, the radius of the pool. The measurements along the other half of the diameter give values equal to within one degree, and Ruggero deduces that the pool is almost symmetric.

## [tit] A function from the data {#modello}

Nine measurements are not enough to know the temperature at every point. Benedetta proposes the simplest hypothesis: between two neighbouring measurements the temperature varies linearly. The model joins the nine points with eight segments, and becomes a piecewise function. In the stretch between 8 and 10 metres, for example,
$$T(r)=77-7\,(r-8),\qquad 8\le r\le10,$$
because the temperature falls by 14 degrees in 2 metres, seven degrees per metre. Tobia checks the ends of the stretch: $T(8)=77$ and $T(10)=77-14=63$, as in the table.

The differences between consecutive measurements are $-8$, $-14$, $-14$, $-13$, $-14$, $-15$, $-16$ and, in the last stretch of a metre and a half, $-10$. They are all negative: the function is strictly decreasing on its domain. The image goes from the value at the edge to that at the centre, $[22;126]$. Near the centre the temperature falls more slowly, and Ruggero attributes this to the hot water that rises right under the centre and spreads out.

## [tit] The boundary of the photosynthetic organisms {#confine}

Ruggero’s question is an inverse one: given the temperature of 73 degrees, at what distance is it found? Since the function is strictly decreasing, to each temperature of the image there corresponds a single distance, and the inverse function exists. The value 73 lies between 77 and 63, and so in the stretch between 8 and 10 metres; solving $77-7\,(r-8)=73$ we obtain $r-8=\tfrac47$, that is
$$r\approx8.57\ \text{metres}.$$
The centre without photosynthetic organisms is a disc with a radius of a little more than eight and a half metres. Ruggero measures the first coloured ring on the spot and finds it at about 8.6 metres from the centre.

Benedetta asks how reliable the result is. With an error of one degree in the temperature, and a gradient of seven degrees per metre, the error in the distance is about a seventh of a metre: the boundary lies between 8.4 and 8.7 metres. The linear hypothesis between two measurements adds a similar uncertainty. The value found agrees with the observation within these margins.

## [tit] From temperatures to colours {#gradini}

Ruggero has a notebook in which he classifies the microbial mats into four bands, according to the temperature of the water: band A above 73 degrees, without photosynthetic organisms; band B between 60 and 73; band C between 45 and 60; band D below 45. The rule that associates with each temperature its band is a step function: constant on each interval, with jumps at the points 45, 60 and 73. The end points have to be decided with care, and Ruggero establishes that each boundary value belongs to the hotter band.

Composing the two functions we obtain the band as a function of the distance: first the distance becomes a temperature, then the temperature becomes a band. The composition is still a step function, this time of the distance. Its jumps are found by inverting $T$ at the three boundary values: besides the jump at about 8.57 metres, the value 60 falls in the stretch between 10 and 12 metres, where the temperature falls by 7.5 degrees per metre, and gives $r=10+3/7.5=10.4$ metres; the value 45 falls between 12 and 14 metres, where it falls by 8 degrees per metre, and gives $r=12+3/8\approx12.4$ metres. The predicted rings are therefore about 1.8 and 2 metres wide, and the coldest band occupies the last stretch up to the edge.

## [tit] The other half of the diameter {#simmetria}

The cable crosses the whole pool, and the class repeats the measurements on the other half of the diameter. The temperatures coincide with the first ones to within one degree. Benedetta proposes describing the measurements with a single function, using as input the position $x$ along the cable, negative on one side of the centre and positive on the other, with domain $[-15.5;15.5]$. Since the temperature depends only on the distance from the centre, the new function is obtained by composing $T$ with the absolute value:
$$S(x)=T(|x|).$$
The function $S$ is even: $S(-x)=T(|-x|)=T(|x|)=S(x)$, and its graph is symmetric about the vertical axis, with the maximum at the centre. For $x\ge0$ it coincides with $T$; for $x<0$ it repeats the same curve reversed.

Tobia notes that the construction works with any function defined on distances, and always produces an even function. Ruggero adds that a pool fed by a vent on one side would give different measurements on the two sides, and then the function of the position would lose its symmetry: the comparison between the two halves is a check of the hypothesis that the spring rises from the centre.

## What remains {#bilancio}

A table of measurements becomes a function only with a hypothesis about the intermediate values, here linear behaviour between two measurements, which produces a piecewise function. The sign of the differences says whether the function increases or decreases, and a strictly decreasing function can be inverted: the distance at which the water has a certain temperature is found in the right stretch, by solving a first-degree equation. Symmetric measurements on the two halves of the diameter give an even function of the position, built with the absolute value. A classification by bands is a step function, and its composition with the temperature gives the distances of the rings. Ruggero compares the predicted distances with those of the visible rings, and notes the differences for the next campaign of measurements.

## Check questions {#controllo}

::: esercizio [blocco] An intermediate value [medio]
With the piecewise model, what temperature does the water have at 5 metres from the centre?
>>> soluzione
The stretch is the one between 4 and 6 metres, with a fall of 14 degrees in 2 metres: $T(5)=104-7=97$ degrees.
:::

::: esercizio [blocco] The point at 100 degrees [medio]
At what distance from the centre is the water at 100 degrees?
>>> soluzione
100 lies between 104 and 90, in the stretch between 4 and 6 metres: $104-7\,(r-4)=100$ gives $r=4+\tfrac47\approx4.57$ metres.
:::

::: esercizio [blocco] The band of a point [medio]
In which band is a point 11 metres from the centre?
>>> soluzione
In the stretch between 10 and 12 metres the temperature falls by 7.5 degrees per metre: $T(11)=63-7.5=55.5$ degrees, between 45 and 60, so band C.
:::

::: esercizio [blocco] An even function from the data [medio]
With the function $S(x)=T(|x|)$ and the piecewise model, what is the temperature at the point of the cable $x=-11$? And at $x=11$?
>>> soluzione
$S(-11)=T(11)$ and $S(11)=T(11)$. In the stretch between 10 and 12 metres, $T(11)=63-7.5=55.5$ degrees: the two points, symmetric about the centre, have the same temperature.
:::
