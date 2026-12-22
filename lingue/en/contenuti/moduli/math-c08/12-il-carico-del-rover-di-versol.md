---
id: m12
titolo: The load of the Versol rover
sottotitolo: [sottotitolo] Six measurements of the energy consumed by a mine’s rover as a function of the load; the affine law reconstructed from two points and checked on the others, the deviations, the physical meaning of the two coefficients, the inverse for the maximum load and the risk of extending the law beyond the data
tipo: dati
livello: applica
minuti: 35
luogo: sito:miniera
concetti: reconstructing the law from data; function, domain and codomain; inverse function; dilations; elementary functions
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Dati assegnati e ricostruzione della legge”, “Iniettività, suriettività e possibilità di invertire” and “Crescita, simmetrie e trasformazioni”; the data are invented, rounded to the tenth of a kilowatt-hour
---
## [tit] The mine and the rover {#miniera}

In the Fodina Versol nine people extract copper and iron ore, and a rover carries it to {{colonia}}, 0.7 kilometres away. With a gravity {{gRel|2}} times the Earth’s, the load weighs more than on Earth for the same mass, and the rover consumes more. Ginevra Salimbeni wants a law that gives the energy of a trip as a function of the load, in order to schedule the recharging of the batteries.

## The data {#dati}

For a week the rover recorded the energy consumed on each trip to the colony. Ginevra grouped the trips by load and worked out the averages:

| load $m$ (t) | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|
| energy $E$ (kWh) | 3.1 | 4.0 | 4.8 | 5.7 | 6.5 | 7.4 |

The maximum load of the rover is 10 tonnes, and the domain of the function is the interval $[0;10]$. Each load gives a single average value of the energy, and the table describes a function on six points.

## [tit] An affine law {#legge}

Tobia Ranuzzi works out the differences between consecutive values: 0.9, 0.8, 0.9, 0.8 and 0.9 kilowatt-hours for every two tonnes. The differences are almost constant, and Benedetta Marangoni proposes the simplest hypothesis compatible with this behaviour: an affine function, $E(m)=q+km$.

Two points with different abscissae determine a single affine function. With the first and the last point, $(0;3.1)$ and $(10;7.4)$, we obtain $q=3.1$ and then $10k=4.3$, that is $k=0.43$:
$$E(m)=3.1+0.43\,m.$$

## [tit] The check on the other points {#scarti}

The law was built with two points, and the other four serve to check it. For $m=2$ it predicts 3.96 kWh against 4.0 measured; for $m=4$ it predicts 4.82 against 4.8; for $m=6$ 5.68 against 5.7; for $m=8$ 6.54 against 6.5. The deviations, between $-0.04$ and $+0.04$, are smaller than the precision of the data, rounded to the tenth, and they change sign. The affine hypothesis holds.

Benedetta, however, puts the class on its guard. Six points leave the question of the law open, because many other functions pass through the same points, or close enough. For example, the function
$$G(m)=3.1+0.43\,m+0.001\,m(m-2)(m-4)(m-6)(m-8)(m-10)$$
coincides with $E$ for all six loads of the table, because the added term vanishes at each of them. Between one point and the next the two functions differ very little: at $m=5$ the added term is about $-0.23$. Outside the table the difference explodes: at $m=12$ the added term is about 46. The choice of the affine law is a hypothesis, supported by the physics of the problem and by the small deviations, and it has to be stated.

## [tit] The meaning of the coefficients {#significato}

Ruggero Tassinari, passing by the mine, asks what the two numbers mean. Ginevra answers that the energy of a trip serves above all to overcome the rolling resistance of the wheels, which is proportional to the weight, that is to the total mass of the loaded rover. The constant term, 3.1 kWh, is the energy for moving the empty rover; the coefficient 0.43 is the extra energy for each tonne of load.

If the energy is proportional to the total mass, then $E=k\,(M+m)$, where $M$ is the mass of the empty rover, and the ratio between the two coefficients gives precisely $M$: $3.1/0.43\approx7.2$ tonnes. Ginevra checks in the rover’s handbook, which states 7 tonnes, and the difference seems reasonable to her: the handbook does not count the tools and the driver.

Tobia thinks of a comparison with the Earth. The weight is proportional to gravity, and on Earth the same rover would consume about {{gRel|2}} times less on each trip: the Earth law would be $E(m)/{{gRel|2}}$, a vertical stretch of the law of the planet, with both coefficients divided by the same number.

## [tit] The maximum load for one recharge {#inversa}

The rover’s battery guarantees 6 kWh per trip, with a safety margin. Ginevra asks for the maximum compatible load. The function is strictly increasing, and therefore invertible:
$$m(E)=\frac{E-3.1}{0.43}.$$
With $E=6$ we obtain $m\approx6.7$ tonnes. The domain of the inverse is the image of the function we started from, $[3.1;7.4]$: an energy of less than 3.1 kWh is not enough even to move the empty rover, and the inverse would give a negative load.

## [tit] The return trip {#ritorno}

Ginevra recalls that the law concerns only the outward trip, from the mine to the colony, with the load. The return is made empty, and the rover consumes about 2.2 kWh each time. The energy of a complete trip, there and back, is therefore
$$R(m)=E(m)+2.2=5.3+0.43\,m,$$
the same line translated upwards by 2.2. The gradient stays 0.43, because the load travels only on the outward trip: each extra tonne costs the same energy as before. With the battery of 6 kWh for a complete trip, the maximum load falls to $(6-5.3)/0.43\approx1.6$ tonnes, and Ginevra decides to recharge the rover at each arrival at the colony, so that the battery has to cover only one leg at a time.

## [tit] The energy per tonne {#per-tonnellata}

Ginevra wants to know whether it is worth travelling with full loads. She divides the energy by the load carried and obtains the energy per tonne:
$$e(m)=\frac{E(m)}m=\frac{3.1}m+0.43,\qquad 0<m\le10.$$
The graph is a branch of the reciprocal, stretched by a factor of 3.1 and translated upwards by 0.43, and the function is decreasing: the more load the rover carries, the less energy it spends on each tonne. With 2 tonnes about 1.98 kWh per tonne are needed, with 10 only 0.74. Zero has to be excluded from the domain, because an empty trip carries nothing and the division loses its meaning. The practical conclusion is simple: it is best to wait for a full load before leaving, except when the ore is needed urgently.

## [tit] Outside the table {#estrapolazione}

A foreman of the mine proposes loading 12 tonnes for one exceptional trip, and asks how much energy would be needed. The affine law would give $3.1+5.16\approx8.3$ kWh. Benedetta points out that 12 tonnes lie outside the domain, because the rover is approved for 10: no measurement covers that load, and with an overload the resistance of the wheels and the effort of the motors might grow more than in proportion. The formula can be calculated, and the result has no guarantee whatever. Ginevra rejects the proposal.

## What the data say {#bilancio}

Almost constant differences suggest an affine law, and two points with different abscissae determine it; the other points check it, through small deviations of alternating sign. A finite table admits infinitely many laws, and the choice of one of them is a hypothesis to be stated, supported by the physics of the problem. The coefficients have a meaning: the fixed part and the part proportional to the load, whose ratio gives the mass of the rover. The energy per tonne is a translated and decreasing reciprocal, and it rewards full loads. The inverse answers the question about the maximum load, on the domain given by the image. The empty return trip translates the line upwards and leaves its gradient unchanged. Outside the data the formula can still be calculated and loses its guarantee.

## Check questions {#controllo}

::: esercizio [blocco] A trip with 5 tonnes [medio]
How much energy does the law predict for a trip with 5 tonnes of load?
>>> soluzione
$E(5)=3.1+0.43\cdot5=5.25$ kWh.
:::

::: esercizio [blocco] Another pair of points [medio]
Reconstruct the affine law with the points $(2;4.0)$ and $(8;6.5)$ and compare it with that of the module.
>>> soluzione
$k=(6.5-4.0)/6\approx0.417$ and $q=4.0-2k\approx3.17$: $E\approx3.17+0.417\,m$. The two laws differ by a few hundredths on the domain, and the choice of the points matters little because the deviations are small.
:::

::: esercizio [blocco] The added term [medio]
Check that the term $0.001\,m(m-2)(m-4)(m-6)(m-8)(m-10)$ is about $-0.23$ at $m=5$.
>>> soluzione
$5\cdot3\cdot1\cdot(-1)\cdot(-3)\cdot(-5)=-225$, and $0.001\cdot(-225)=-0.225$.
:::
