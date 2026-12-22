---
id: m10
titolo: The recorder of the Dudu wreck
sottotitolo: [sottotitolo] The flight recorder of a crashed ship traces the altitude as a function of time; from the principle of the paper that runs under a pen to the reading of a decreasing function, with the rate of descent calculated between two recordings, its maximum, the inverse for finding an instant and the domain that ends with the impact
tipo: strumento
livello: applica
minuti: 35
luogo: sito:relitto
concetti: graph of a function; increase and decrease; maxima and minima; inverse function; piecewise-defined functions; reconstructing the law from data
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Leggere un grafico”, “Massimi e minimi: punti e valori”, “Iniettività, suriettività e possibilità di invertire” and “Dati assegnati e ricostruzione della legge”; the data of the recorder are invented
---
## [tit] The rescue ship {#relitto}

The Naufragium Dudu is a rescue ship that crashed thirty years ago during the descent towards {{colonia}}, through a failure of the braking engines. The air, {{pBar|2}} bar at the surface, slowed the fall, and the hull reached the ground broken in two but recognisable. To put it back into orbit one would have to exceed the planet’s escape velocity, about {{vesc|1}} km/s, and nobody has ever tried.

Ginevra Salimbeni has recovered from the wreck the flight recorder, an armoured box that stores the altitude, the speed and the state of the engines. Benedetta Marangoni takes the class to see how the instrument turns a flight into a function.

## [tit] A function of time {#principio}

The first recorders were mechanical. A roll of paper ran at constant speed under a pen, and the pen moved sideways following the quantity measured, for example the pressure of the air. The trace on the paper was the graph of the quantity as a function of time: the paper supplied the horizontal axis, the pen the ordinate. Tobia Ranuzzi notes a consequence: a recorder of this type draws only graphs of functions. At each instant the pen occupies a single position, and the trace always passes the vertical line test.

The ship’s recorder is electronic, but the principle is the same. At regular intervals it stores a pair, instant and value, and the list of the pairs is a function defined on the instants of recording. Between two recordings the instrument knows nothing, and whoever reads the data has to state a hypothesis about the intermediate values.

## [tit] The data of the descent {#dati}

Ginevra extracts the altitude recorded every 20 seconds, starting from the instant when the ship was at 6000 metres:

| $t$ (s) | 0 | 20 | 40 | 60 | 80 | 100 | 120 | 140 |
|---|---|---|---|---|---|---|---|---|
| altitude (m) | 6000 | 5200 | 4300 | 3500 | 2900 | 2400 | 1900 | 1400 |

The altitude decreases at each recording, and with the hypothesis that between two recordings the descent is uniform the function is strictly decreasing on the interval recorded. The domain is the interval of the times recorded, from 0 to 140 seconds; the memory also contains the following seconds, up to the impact, where the function ends. The image, in the stretch of the table, is the interval $[1400;6000]$ metres.

## [tit] The rate of descent {#tasso}

From the table Ginevra obtains a second function: the rate of descent, that is the altitude lost per second in each interval. Between 0 and 20 seconds the ship descends by 800 metres, 40 metres per second; between 20 and 40 by 900, 45 per second; then 40, 30, 25, 25 and 25. The rate is a step function of time, constant on each interval, which sums up the gradient of the segments of the graph of the altitude.

The maximum of the rate, 45 metres per second, falls between 20 and 40 seconds. The engine log confirms the reading: the braking engines went out at instant 18, the ship accelerated, and then the dense air slowed it down to a constant speed of about 25 metres per second, the terminal velocity at which air resistance balances the weight. From that moment the altitude falls linearly: in the last three intervals the graph is a segment with gradient $-25$.

Benedetta distinguishes three objects. The maximum value of the rate is 45 metres per second; the maximum point is the interval between 20 and 40 seconds, where it is reached; the point of the graph is the pair that joins them. The question “how fast” asks for the value, the question “when” asks for the point.

## [tit] Reading in reverse {#inversa}

The commission of inquiry asked at the time at what instant the ship had passed 3000 metres, the altitude at which it should have opened the emergency parachutes. The function of the altitude is strictly decreasing, and so invertible, and the question asks precisely for the inverse. The value 3000 lies between 3500 and 2900, in the interval between 60 and 80 seconds, where the ship was descending at 30 metres per second. Solving $3500-30\,(t-60)=3000$ we obtain $t-60\approx16.7$, that is $t\approx76.7$ seconds. The command log shows that the signal for the parachutes was sent at instant 77, and that the parachutes did not open.

## [tit] What escapes between two recordings {#campionamento}

Tobia asks what happens between one recording and the next. Ginevra answers that the instrument ignores those seconds: if a gust of wind had pushed the ship upwards for five seconds, between two recordings twenty seconds apart, the table would keep no trace of it, and the hypothesis of a uniform descent between the points would hide the event. A function reconstructed from discrete recordings is reliable only for variations slower than the interval of recording.

This is why modern recorders store quantities that change quickly several times a second, and slow ones at longer intervals. Ginevra’s table is an extract: the memory of the wreck contains the altitude four times a second. Benedetta remarks that even so the function remains defined on a finite set of instants, and that every intermediate value is an estimate.

## [tit] The domain ends with the impact {#impatto}

After the last row of the table, 1400 metres at 140 seconds, the memory contains other recordings. If the ship kept its terminal velocity of 25 metres per second, the time left is $1400/25=56$ seconds, and the impact falls around instant 196. The recorder’s memory confirms it: the last recording is at instant 196, at altitude 0. The linear formula of the last stretch, $q(t)=1400-25\,(t-140)$, would give negative altitudes beyond that instant, but the domain of the function ends there: the ship is on the ground.

Tobia estimates the speed at impact, 25 metres per second, that is 90 kilometres per hour. Ginevra adds that without the planet’s dense air the ship would have arrived much faster, and little of the wreck would be left to recognise.

## What remains {#bilancio}

A recorder traces a quantity as a function of time, and by its construction it produces the graph of a function. From the data we obtain another function, the rate of change between two recordings, and its maximum says when the quantity was changing fastest; the maximum value and the point at which it is reached are different pieces of information. A strictly monotonic function is read in reverse with the inverse, in the right stretch. Between two recordings the function is an estimate, reliable only for slow variations. The domain of a physical function ends where the phenomenon ends, even if the formula would go on. The recorder, cleaned up, is now on show in the central hall, beside the table of the descent.

## Check questions {#controllo}

::: esercizio [blocco] An instant from the altitude [medio]
At what instant did the ship pass 5000 metres?
>>> soluzione
5000 lies between 5200 and 4300, in the interval between 20 and 40 seconds, with a rate of 45 metres per second: $5200-45\,(t-20)=5000$ gives $t\approx24.4$ seconds.
:::

::: esercizio [blocco] The altitude halfway through an interval [medio]
With the hypothesis of uniform descent between two recordings, what altitude did the ship have at instant 90?
>>> soluzione
Instant 90 lies between 80 and 100, where the altitude falls by 25 metres per second: $2900-25\cdot10=2650$ metres.
:::

::: esercizio [blocco] The average speed [medio]
What is the average speed of descent between instant 0 and the impact at instant 196? Why is it greater than the terminal velocity?
>>> soluzione
$6000/196\approx30.6$ metres per second. It is greater than 25 because in the first 80 seconds the ship was descending faster than the terminal velocity, up to 45 metres per second.
:::

::: esercizio [blocco] More frequent recordings [medio]
With four recordings a second, how many pairs of instant and altitude does the memory contain between instant 0 and the impact at instant 196? What still remains an estimate?
>>> soluzione
$196\cdot4=784$ intervals, that is 785 pairs counting the initial one. The values between two recordings, a quarter of a second apart, remain estimates.
:::
