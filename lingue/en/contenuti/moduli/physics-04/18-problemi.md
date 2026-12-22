---
id: m18
titolo: [titolo] Accelerated motion problems on {{pianeta}}
sottotitolo: Sixteen problems on three levels, from the acceleration of a trolley to free fall, braking and step-by-step calculation
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: average acceleration; law of the rate; position law of accelerated motion; relation between velocity and displacement; velocity-time graph and area of the trapezium; free fall and gravitational acceleration; upward launch; reaction time and stopping distance; piecewise motions; inclined plane and the odd-number rule; step-by-step integration; accelerometers and the measurement of acceleration
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, section “Exercises”; original problems written for this planet
c-t1: sqrt(2*45/g)
c-v1: g*t1
c-h2: 15^2/(2*g)
c-t2: 2*15/g
c-ga: 2*1.2/0.495^2
---
## Before solving {#uso}

For every problem it is best to write down three things at once: the positive direction, the quantities known among the five of uniformly accelerated motion, that is displacement, initial velocity, final velocity, acceleration and time, and the quantity asked for. The relation to use is the one that does not contain the quantity the problem ignores. When the motion has several stretches, one stretch at a time is solved. The planet’s acceleration of gravity is {{g|3}} m/s²; air resistance is neglected, unless otherwise stated.

## Basic level {#base}

::: esercizio A rover setting off [base]
A rover passes from 0 to 12 m/s in 8 s with constant acceleration. Work out the acceleration and the distance travelled.
>>> soluzione
$a = 12/8 = 1.5$ m/s²; the distance is $\tfrac12 \times 1.5 \times 8^2 = 48$ m, or else the average velocity, 6 m/s, times 8 s.
:::

::: esercizio A braking [base]
A trolley at 9 m/s brakes at $-3$ m/s². After how long does it stop and how far does it travel?
>>> soluzione
$t = 9/3 = 3$ s; the distance is $9^2/(2 \times 3) = 13.5$ m.
:::

::: esercizio A fall from the jetty [base]
A tool falls from a harbour crane from 45 m. How long does the fall last and at what velocity does it arrive at the ground?
>>> soluzione
$t = \sqrt{2 \times 45/{{g|3}}} \approx {{t1|2}}$ s; $v = g t \approx {{v1|1}}$ m/s.
:::

::: esercizio The trapezium graph [base]
A rover starts from 4 m/s and accelerates to 10 m/s in 6 s with constant acceleration. Work out the distance as the area of the trapezium.
>>> soluzione
The area is $(4 + 10)/2 \times 6 = 42$ m.
:::

::: esercizio Signs [base]
An object has velocity $-6$ m/s and acceleration $+2$ m/s². Is it speeding up or braking? After how long does it stop?
>>> soluzione
Velocity and acceleration have opposite signs: it is braking. It stops when $-6 + 2t = 0$, that is after 3 s.
:::

## Intermediate level {#intermedio}

::: esercizio A throw from the jetty [medio]
A stone is thrown upwards at 15 m/s. How high does it rise and after how long does it return to the point from which it was thrown?
>>> soluzione
$h = 15^2/(2 \times {{g|3}}) \approx {{h2|1}}$ m; the total time is $2 \times 15/{{g|3}} \approx {{t2|2}}$ s.
:::

::: esercizio The stopping distance [medio]
A rover at 18 m/s has a reaction time of 1.2 s and brakes at 4.0 m/s². Work out the stopping distance.
>>> soluzione
Reaction: $18 \times 1.2 = 21.6$ m. Braking: $18^2/8 = 40.5$ m. Stopping: 62.1 m.
:::

::: esercizio The fourth second [medio]
An object starts from rest with constant acceleration and travels 7 m during the fourth second. What is the acceleration? How far does it travel in the sixth second?
>>> soluzione
The distances are as the odd numbers: in the fourth second $\tfrac12 a \times 7 = 7$ m, so $a = 2$ m/s². In the sixth second it travels $\tfrac12 \times 2 \times 11 = 11$ m.
:::

::: esercizio Three stretches [medio]
A rover accelerates from rest at 2 m/s² for 5 s, travels at constant velocity for 20 s and brakes until it stops in 4 s. Work out the total distance and the average velocity.
>>> soluzione
Maximum velocity: 10 m/s. Distances: $25 + 200 + 20 = 245$ m in 29 s. Average velocity: about 8.4 m/s.
:::

::: esercizio The drops [medio]
A drop falls from 1.20 m and the next one detaches itself when the previous one touches the bottom. 60 drops are counted in 29.7 s. What acceleration of gravity is measured?
>>> soluzione
The time of fall is $29.7/60 \approx 0.495$ s, and $g = 2 \times 1.20/0.495^2 \approx {{ga|2}}$ m/s². The value is close to the Earth’s: the drops were measured on Earth.
:::

## Advanced level {#avanzato}

::: esercizio A vertical meeting [avanzato]
A stone is dropped from a tower 30 m high; at the same instant a second stone is thrown upwards from the base of the tower at 15 m/s. When and at what height do they meet?
>>> soluzione
With the axis upwards and the origin at the base: $30 - \tfrac12 g t^2 = 15t - \tfrac12 g t^2$, so $t = 2$ s. The height is $30 - \tfrac12 \times {{g|3}} \times 4 \approx 14.0$ m. Gravity cancels: in the frame of the first stone, the second approaches at constant velocity.
:::

::: esercizio Two Euler steps [avanzato]
A rover starts from rest with acceleration $a = 2.0\,(1 - v/10)$ m/s², with $v$ in m/s. Work out with steps of 0.5 s the velocity after 1.0 s, and compare it with the exact solution $v = 10\,(1 - e^{-0.2 t})$.
>>> soluzione
First step: $v = 0 + 2.0 \times 0.5 = 1.0$ m/s. Second step: $a = 2.0 \times 0.9 = 1.8$ m/s², and $v = 1.0 + 0.9 = 1.9$ m/s. The exact solution gives $10\,(1 - e^{-0.2}) \approx 1.81$ m/s: the method overestimates by about 5 per cent.
:::

::: esercizio The emergency brake [avanzato]
A cage is going down at 6 m/s when the ropes break. The emergency brake acts after 0.3 s and stops it with a deceleration of 15 m/s². How far does the cage go down in all, on {{pianeta}}?
>>> soluzione
In the first 0.3 s the cage falls freely: the velocity rises to $6 + {{g|3}} \times 0.3 \approx 8.41$ m/s and the distance is $6 \times 0.3 + \tfrac12 \times {{g|3}} \times 0.09 \approx 2.16$ m. Then it brakes: $8.41^2/(2 \times 15) \approx 2.36$ m. In all about 4.5 m.
:::

::: esercizio The accelerometer in the lift [avanzato]
An accelerometer in a lift records 9.0 m/s² upwards for 2 s, then {{g|2}} m/s² for 10 s, then 7.0 m/s² for 2 s. The lift starts from rest. In which direction does it move, and by how much?
>>> soluzione
The acceleration of the lift is the reading minus gravity: about $+0.98$ m/s² for 2 s, zero for 10 s, $-1.02$ m/s² for 2 s. It goes up: it reaches about 1.96 m/s, travels about 2.0 m while accelerating, 19.6 m at constant velocity and about 1.9 m while braking, in all about 23 m.
:::
