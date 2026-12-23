---
id: m10
titolo: How finely to grind the ore
sottotitolo: The case that the mine of {{pianeta}} discusses every year: the leaching of the ore goes the faster the finer the grinding, but grinding costs energy; the sum of the surface, the data of the trials and the point at which it is best to stop
tipo: caso
livello: applica
minuti: 50
luogo: sito:miniera
concetti: factors that change the rate; reaction rate; zero-order reactions; measuring velocity; orders of magnitude
fonti: F. Habashi, Principles of Extractive Metallurgy, volume 2, Gordon and Breach, 1970, chapter 6; J. E. House, Principles of Chemical Kinetics, 2nd edition, Academic Press, 2007, chapter 7; Ullmann’s Encyclopedia of Industrial Chemistry, entry “Leaching”, Wiley-VCH; Book of the galaxy, chapter “Reaction rate”, section “What the rate depends on”
---
## The question {#questione}

The mine of {{pianeta}} extracts a copper ore that is treated with a hot acid solution: the copper passes into solution and is recovered later. The operation is called leaching, and its duration depends on how finely the ore is ground, because the reaction takes place on the surface of the grains.

Dagny Solheim brings the question to the meeting every year, because the mine would like to grind less, saving energy, and the chemical department would like to grind more, saving time. Rasmus Thorvald takes the class there because the sum, he says, is done with the kinetics they already know.

## Why fineness matters {#finezza}

A reaction between a solid and a liquid takes place where the two phases touch, and its rate is proportional to the area of that contact. For a fixed mass of ore, the area grows as the grains shrink: dividing a cube of side $d$ into eight cubes of side $d/2$ the mass stays the same and the area doubles. In general, the area per unit of mass is inversely proportional to the diameter of the grains.

$$A \propto \frac{1}{d}$$

It follows that halving the diameter doubles the rate, and therefore halves the leaching time, as long as contact remains the limiting factor.

## The data of the trials {#dati}

The laboratory leached five samples of the same ore, ground to different finenesses, measuring the time needed to extract ninety per cent of the copper.

| Average diameter (mm) | Time for 90% (h) | Grinding energy (kWh/t) |
|---|---|---|
| 4.0 | 96 | 3 |
| 2.0 | 50 | 7 |
| 1.0 | 26 | 15 |
| 0.5 | 14 | 32 |
| 0.25 | 9 | 70 |

## First observation: the law holds, up to a point {#legge}

The students verify the proportionality. Between 4.0 and 2.0 millimetres the time goes from 96 to 50 hours, almost half; between 2.0 and 1.0 from 50 to 26, again almost half; between 1.0 and 0.5 from 26 to 14. Between 0.5 and 0.25, on the other hand, the time goes from 14 to 9 hours, that is, it falls by only a third.

The law of the surface ceases to hold at the end, and the reason is that another step becomes the slowest: the diffusion of the reactant through the layer of product that forms around the grains, or the renewal of the solution in the bed packed by the fine dust. When the slow step changes, the law changes too, as had happened in the reactor with the saturated catalyst.

## Second observation: the energy grows faster {#energia}

The energy column tells the other half of the story. When the diameter is halved, the time is halved and the grinding energy more than doubles: from 3 to 7, from 7 to 15, from 15 to 32, from 32 to 70 kilowatt-hours per tonne. Fine grinding is expensive, and the cost grows faster than the gain.

| Diameter (mm) | Time (h) | Energy (kWh/t) | Product time × energy |
|---|---|---|---|
| 4.0 | 96 | 3 | 288 |
| 2.0 | 50 | 7 | 350 |
| 1.0 | 26 | 15 | 390 |
| 0.5 | 14 | 32 | 448 |
| 0.25 | 9 | 70 | 630 |

## Third observation: what the criterion is {#criterio}

The table by itself does not decide, because time and energy are paid for in different currencies. Dagny explains how the meeting chooses.

Time translates into plant volume: the leaching tanks take up excavated space, and a 96-hour leaching needs four times the tanks of a 24-hour one, for the same production. Energy translates into hours of panels and into wear on the mills.

At the colony’s internal prices, an hour of tank is worth about as much as one kilowatt-hour per tonne. Adding the two items at this exchange rate, the overall cost turns out lowest at around one millimetre in diameter, and it is the fineness that the mine uses.

## Fourth observation: what would change things {#cambia}

The class tries to imagine what would shift the lowest point. A higher temperature in the tanks would speed everything up, and would shift the advantage towards coarser grains; a catalyst would do the same. A more efficient mill would lower the energy column and shift the choice towards fine grinding. A discovery of richer ore would make it possible to treat less of it, reducing both items.

Dagny adds the observation that she keeps for last: on {{pianeta}}, where the ambient temperature is {{Tc|0}} degrees, the tanks have to be heated, and heat is the item that really dominates all the others. The next chapter, on temperature and activation, will say by how much.

## A check with the data of the tank {#vasca}

Dagny shows the class a check that the mine makes every year on the working tank, to verify that the model holds. A sample of solution is taken every six hours and the dissolved copper is measured.

| Hours | Copper extracted (% of the total) |
|---|---|
| 0 | 0 |
| 6 | 22 |
| 12 | 43 |
| 18 | 62 |
| 24 | 78 |
| 30 | 87 |

The first stretch is almost linear, with about 3.6 percentage points an hour: it is the zero order expected, because the exposed surface changes little as long as the grains are large. Towards the end the curve flattens, because the grains are consumed and their surface decreases, and because the copper left is what is locked in the least accessible parts.

The model used for the design predicts both stretches, and the mine calibrates it every year on the data of the tank. Dagny points out the practical use of the check: if one year the initial rate falls, the cause lies in the grinding or the temperature, and is corrected; if only the tail falls, the cause lies in the ore, which has a different texture, and then it is better to revise the cycle time than the grinding.

## Questions {#esercizi}

::: esercizio Twice the fineness [medio]
According to the law of the surface, how long would an ore ground to 0.125 millimetres take? Would the real figure be greater or smaller?
>>> soluzione
The law predicts half of 9 hours, that is, 4.5. The real figure would be greater, because in the end another step becomes the limiting one.
:::

::: esercizio The area per tonne [medio]
How many times does the contact area grow in passing from grains of 4.0 to grains of 0.25 millimetres, at equal mass?
>>> soluzione
Sixteen times, because the area per unit of mass is inversely proportional to the diameter and the diameter falls by a factor of sixteen.
:::

::: esercizio The initial rate of the tank [medio]
From the data of the tank, what initial rate of extraction results, in percentage points an hour? How long would it take to reach a hundred per cent if that pace stayed constant?
>>> soluzione
About 3.6 points an hour; at a constant pace it would take 28 hours, while the real curve flattens and at the thirtieth hour is at 87 per cent.
:::
