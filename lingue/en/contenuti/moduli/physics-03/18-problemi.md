---
id: m18
titolo: [titolo] Motion problems on {{pianeta}}
sottotitolo: Sixteen problems on three levels, from conversions of speed to the timetables of a single track and the least-squares line
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: units of speed and conversions; position and origin on the line; displacement and distance travelled on the line; average velocity; uniform rectilinear motion; position-time graph and slope; velocity-time graph and area; meeting and overtaking of two bodies; relative motion on the line; sampling and finite differences; noise and numerical derivative; least-squares line for the position law; limit and derivative; uniform motions of sound and light
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, section “Exercises”; original problems written for this planet
c-cs: sqrt(1.34*8.314*T/0.04025)
c-dg: cs*4.2
c-lt: 150e9*0.342/299792458/60
---
## Before solving {#uso}

Every problem asks first of all for an origin, a positive direction and an origin of times to be fixed, even when the text does not say so. At the basic level one equation of motion is enough; at the intermediate level two are needed, or a graph to be read; at the advanced level the model has to be chosen or an uncertainty estimated. The speeds are in metres per second or in kilometres per hour: it is best to change to a single unit before calculating. The speed of sound in the planet’s air is about {{cs|0}} m/s.

## Basic level {#base}

::: esercizio Conversions [base]
Express 54 km/h in metres per second and 2.5 m/s in kilometres per hour.
>>> soluzione
$54/3.6 = 15$ m/s and $2.5 \times 3.6 = 9$ km/h.
:::

::: esercizio An equation of motion [base]
A rover starts from the position $x_0 = -200$ m and moves in the positive direction at 8 m/s. Write the equation of motion and find when it passes through the origin.
>>> soluzione
$x(t) = -200 + 8t$, with $x$ in metres and $t$ in seconds. It passes through the origin when $8t = 200$, that is at $t = 25$ s.
:::

::: esercizio Reading a slope [base]
In the position-time graph of a trolley, the line passes through the points $(10\ \mathrm{s},\ 40\ \mathrm{m})$ and $(30\ \mathrm{s},\ 10\ \mathrm{m})$. What is the velocity? In which direction does the trolley move?
>>> soluzione
$v = (10 - 40)/(30 - 10) = -1.5$ m/s: the trolley moves in the negative direction, towards the origin.
:::

::: esercizio The boom [base]
The boom of a geyser arrives 4.2 s after the column of vapour. How far away is the geyser?
>>> soluzione
$d = {{cs|0}} \times 4.2 \approx {{dg|0}}$ m.
:::

::: esercizio Displacement and distance [base]
A worker goes from the position 30 m to the position 90 m, then returns to the position 50 m. Work out the displacement and the distance travelled.
>>> soluzione
The displacement is $50 - 30 = 20$ m; the distance travelled is $60 + 40 = 100$ m.
:::

## Intermediate level {#intermedio}

::: esercizio Slow out, fast back [medio]
A rover goes to the depot at 12 km/h and returns at 36 km/h along the same track. What is the average speed of the journey?
>>> soluzione
With equal distances the harmonic mean applies: $2 \times 12 \times 36/(12 + 36) = 18$ km/h, much less than the arithmetic mean of 24 km/h.
:::

::: esercizio Two trains on the track [medio]
Two trains leave together from the ends of a track 3.6 km long, at 7 m/s and 5 m/s, towards each other. Where and when do they meet?
>>> soluzione
They approach at 12 m/s, and meet after $3600/12 = 300$ s, $7 \times 300 = 2100$ m from the starting point of the first train.
:::

::: esercizio The overtaking [medio]
A rover at 12 m/s is 480 m behind a caravan 120 m long that travels at 8 m/s in the same direction. How long does it take to overtake it completely, until it is in front of the head?
>>> soluzione
With respect to the caravan the rover goes at 4 m/s and has to travel $480 + 120 = 600$ m: it takes 150 s.
:::

::: esercizio Area under the graph [medio]
A rover travels for 40 s at 5 m/s, stands still for 20 s, then goes back at 3 m/s for 30 s. Work out the displacement, the distance travelled and the average velocity over the whole interval.
>>> soluzione
Displacement: $200 + 0 - 90 = 110$ m. Distance: $200 + 90 = 290$ m. Average velocity: $110/90 \approx 1.22$ m/s.
:::

::: esercizio Noise and interval [medio]
The positions of an object are read with an uncertainty of 2 cm. What uncertainty has the velocity estimated from the difference of two positions separated by 0.1 s? And by 2 s?
>>> soluzione
$\sqrt 2 \times 0.02/0.1 \approx 0.28$ m/s; $\sqrt 2 \times 0.02/2 \approx 0.014$ m/s.
:::

::: esercizio The light of the star [medio]
The planet is {{a|3}} astronomical units from its star, that is about $0.342 \times 1.50 \times 10^{11}$ m. How many minutes does the light of the star take to arrive?
>>> soluzione
$t = d/c \approx 5.13 \times 10^{10}/3.00 \times 10^8 \approx 171$ s, that is about {{lt|1}} minutes.
:::

## Advanced level {#avanzato}

::: esercizio A line from four points [avanzato]
An object is observed at the positions 2.1; 4.0; 5.9 and 8.0 m at the instants 0, 1, 2 and 3 s. Work out the velocity with the least-squares line and the residuals.
>>> soluzione
$\bar t = 1.5$ s, $\bar x = 5.0$ m. The numerator is $(-1.5)(-2.9) + (-0.5)(-1.0) + (0.5)(0.9) + (1.5)(3.0) = 9.8$, the denominator 5.0: $v = 1.96$ m/s. The intercept is $5.0 - 1.96 \times 1.5 = 2.06$ m. The residuals are $0.04$; $-0.02$; $-0.08$; $0.06$ m, small and without a trend.
:::

::: esercizio The limit of an average velocity [avanzato]
For the equation of motion $x = 3t^2 + 2t$, work out the average velocity between $t = 1$ s and $t = 1 + h$, and its limit for $h \to 0$.
>>> soluzione
$[3(1 + h)^2 + 2(1 + h) - 5]/h = (8h + 3h^2)/h = 8 + 3h$. The limit is 8 m/s.
:::

::: esercizio A timetable on the single track [avanzato]
On a track of 4800 m with a passing loop at 2400 m, train A leaves the colony at $t = 0$ at 6 m/s. Train B leaves the mine and travels at 4 m/s. By what instant must B leave in order to arrive at the loop before A, so that A can pass without stopping?
>>> soluzione
A arrives at the loop at $2400/6 = 400$ s. B takes $2400/4 = 600$ s, and must arrive before 400 s: it must leave before $t = -200$ s, that is at least 200 s before A.
:::

::: esercizio Galileo and the definition [avanzato]
An object travels 10 m in every whole second, but in every second it moves at 20 m/s for half a second and stays at rest for the other half. Is the motion uniform according to Galileo’s definition? What are the average velocities over intervals of 1 s and of 0.5 s?
>>> soluzione
Over intervals of 1 s the average velocity is always 10 m/s; over intervals of 0.5 s it is 20 m/s or 0 depending on the interval. The distances travelled in any equal times are different, and the motion is excluded from the definition.
:::
