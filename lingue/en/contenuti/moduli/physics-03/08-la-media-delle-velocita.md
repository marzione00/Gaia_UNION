---
id: m08
titolo: The mean of the speeds
sottotitolo: A round trip, a mean worked out badly and a rover left without heating half-way
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: average velocity; displacement and distance travelled on the line; uniform rectilinear motion; units of speed and conversions; position-time graph and slope
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraph “Velocity: how quickly position changes”; the story of the rover is invented
c-ta: 18/30
c-tr: 18/20
c-tt: ta+tr
c-vh: 36/tt
---
## The depot rover {#rover}

Beside the track that leads to the equipment depot, 18 kilometres from the colony, there is an abandoned transport rover, its windscreen covered with frost and its wheels half buried in the snow. No breakdown stopped it: it ran out of energy. Its driver, every time he tells the story, shows the sheet of calculations he had made before leaving. The calculation contained a mistake that seems harmless, and that every year some pupil of the school repeats.

## The wrong calculation {#calcolo}

The journey was simple: go to the depot, load, come back. On the way out, empty and on packed snow, the rover travels at 30 km/h. On the way back, loaded, on a track that softens in the afternoon, it travels at 20 km/h. The driver had to estimate the duration of the journey, because the heating of the cabin and of the batteries uses energy even when the rover is standing still, and the reserve was enough for a little more than two hours of journey in all. He wrote:

> Average speed: $(30 + 20)/2 = 25$ km/h. Total distance: 36 km. Travelling time: $36/25 = 1.44$ hours, about an hour and 26 minutes.

With a loading stop of forty minutes the total came to a little more than two hours, still within the reserve. The rover left.

## Why it is wrong {#perche}

Average speed is defined as the ratio between the distance travelled and the time taken, and the arithmetic mean of two speeds reproduces it only in one particular case: when the two speeds last for the same time. In the journey to the depot the two speeds cover the same distance, 18 km, and so they last for different times. The lower speed lasts longer, and weighs more in the mean.

The correct calculation starts from the times. On the way out the rover takes $18/30 = {{ta|2}}$ hours, that is 36 minutes. On the way back it takes $18/20 = {{tr|2}}$ hours, that is 54 minutes. The travelling time is {{tt|2}} hours, an hour and a half, and the average speed over the whole route is

$$ v_m = \frac{36\ \mathrm{km}}{{{tt|2}}\ \mathrm{h}} = {{vh|0}}\ \mathrm{km/h} , $$

a little less than 25. The difference seems small: four minutes in an hour and a half. But on the real journey the track on the way back was softer than expected, and the rover travelled at 15 km/h instead of 20: the return took 72 minutes instead of 54. With the loading stop, longer than planned because of the wind, the journey exceeded two and a half hours. The reserve ran out six kilometres from the colony. The crew was picked up by a rescue team; the rover stayed where it is.

## The right mean for equal distances {#armonica}

For two stretches of equal length travelled at speeds $v_1$ and $v_2$, the average speed over the whole route is

$$ v_m = \frac{2 d}{d/v_1 + d/v_2} = \frac{2\,v_1 v_2}{v_1 + v_2} . $$

It is the harmonic mean of the two speeds, always less than or equal to the arithmetic mean, and equal to it only if the two speeds coincide. With 30 and 20 km/h it is 24 km/h; with 30 and 15 km/h it is 20 km/h, a long way from the 22.5 of the arithmetic mean.

The general rule is easy to remember. If the speeds last for equal times, the correct mean is the arithmetic one. If they cover equal distances, it is the harmonic one. In all other cases we go back to the definition, total distance divided by total time.

## A weighted mean {#pesata}

The general rule also has a compact form. If a journey is made up of stretches travelled at the speeds $v_1, v_2, \dots$ for the durations $\Delta t_1, \Delta t_2, \dots$, the average speed is

$$ v_m = \frac{v_1\,\Delta t_1 + v_2\,\Delta t_2 + \dots}{\Delta t_1 + \Delta t_2 + \dots} , $$

a mean of the speeds weighted by the durations. Every speed counts in proportion to the time for which it was kept up. In the journey to the depot the speed of 20 km/h lasted for 54 minutes and that of 30 km/h for only 36: the weighted mean is $(20 \times 54 + 30 \times 36)/90 = 24$ km/h, the same result as the harmonic mean. The simple arithmetic mean is the particular case in which all the weights are equal.

In the velocity-time graph the weighted mean has an immediate interpretation. The numerator is the area under the graph, that is the displacement; the denominator is the base, that is the duration. The average velocity is the height of the rectangle that has the same base and the same area as the true graph. In the graph of the journey to the depot the rectangle of the return is lower and wider than that of the way out, and lowers the mean rectangle more than the way out raises it.

## A riddle with the same root {#indovinello}

Every year Tariq Haddad sets the pupils of the school a riddle. A rover goes to the depot, 18 km away, at 18 km/h. At what speed must it return for the average speed of the round trip to be 36 km/h? Almost everyone answers 54 km/h, because the arithmetic mean of 18 and 54 is 36. The true answer is that no speed is enough. For an average of 36 km/h over 36 km the whole journey must last one hour, and the way out, by itself, has already used up an hour. The return would have to last zero, that is to take place at infinite speed.

The position-time graph, with the distance travelled on the vertical axis, shows the mistake at a glance. The average speed of the whole journey is the slope of the line that joins the starting point and the point of arrival; every slow stretch lengthens the base of the graph horizontally, and no fast stretch, however steep, can shorten the time already gone.

## The depot rules {#regole}

After the accident the colony changed the form for planning journeys. Durations are calculated stretch by stretch, dividing every distance by the speed expected on that stretch, and it is the times that are added, never the speeds. For every stretch the lowest reasonable speed is used, instead of the usual one. And the energy reserve is calculated on the duration obtained in this way, with a margin of fifty per cent.

## Check questions {#controllo}

::: esercizio Three equal stretches [base]
A rover travels three stretches of 10 km each at 30, 20 and 10 km/h. Work out the average speed over the whole route and compare it with the arithmetic mean.
>>> soluzione
The times are $1/3$, $1/2$ and $1$ hours, for a total of $11/6 \approx 1.83$ h. The average speed is $30/1.83 \approx 16.4$ km/h, against an arithmetic mean of 20 km/h.
:::

::: esercizio Equal times [base]
A rover travels for one hour at 30 km/h and then for one hour at 20 km/h. What is the average speed? Why is the arithmetic mean correct here?
>>> soluzione
It travels $30 + 20 = 50$ km in 2 h, so the average speed is 25 km/h. The two speeds last for the same time and weigh the same.
:::
