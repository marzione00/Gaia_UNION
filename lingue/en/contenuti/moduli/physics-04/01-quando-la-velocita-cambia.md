---
id: m01
titolo: When velocity changes
sottotitolo: The trolley of the jetty of {{colonia}}, a table of velocities and the quantity that measures how quickly they change
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: average acceleration; instantaneous acceleration; uniformly accelerated motion; law of the rate; deceleration and sign of the acceleration; velocity-time graph and area of the trapezium; free fall and gravitational acceleration
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraphs “Uniformly accelerated motion” and “Graphs of motion: slopes and areas”; the scene on the jetty is invented
c-am: 1.2
c-sc: 0.5*6*5+6*1
c-ac: (100/3.6)/10
c-ag: g/9.80665
c-v3: g*3
c-vk: v3*3.6
---
## The trolley of the jetty {#molo}

The jetty of {{colonia}} stretches for two hundred metres into the lagoon, and a track runs along it. An electric trolley carries the crates from the boats to the warehouses. Ilse Varga, the engineer who looks after the colony’s transport systems, has to check that the trolley accelerates as specified by the manufacturer, without jerks that would make the crates slide. She fixes to the trolley a speedometer that records the velocity every second, and starts it from rest.

The record of the test contains a table:

| $t$ (s) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $v$ (m/s) | 0.0 | 1.2 | 2.4 | 3.6 | 4.8 | 6.0 | 6.0 | 6.0 |

For five seconds the velocity grows, always by the same amount every second; then it stays constant. The trolley has reached its running speed. This chapter introduces the quantity that describes the first stretch, acceleration, and the motion in which the acceleration is constant.

## Average acceleration {#media}

Between two instants, the variation of the velocity divided by the duration of the interval is called average acceleration:

$$ a_m = \frac{\Delta v}{\Delta t} = \frac{v_2 - v_1}{t_2 - t_1} . $$

Between 0 and 5 seconds the trolley passes from 0 to 6.0 m/s, and the average acceleration is $6.0/5 = 1.2$ metres per second for every second. The unit is written m/s², metres per second squared, and it is best read in the most concrete way: an acceleration of 1.2 m/s² means that the velocity increases by 1.2 m/s in every second. Between 5 and 7 seconds the velocity does not change, and the average acceleration is zero.

Acceleration is related to velocity as velocity is related to position. Velocity says how quickly the position changes; acceleration says how quickly the velocity changes. The Book of the galaxy introduces the two quantities in parallel in the paragraph on [uniformly accelerated motion](unit:physics-04#s-1-9).

## The sign of the acceleration {#segno}

Acceleration, like velocity, has a sign, which depends on the positive direction chosen. With the positive direction along the jetty towards the warehouses, the trolley setting off has a positive, growing velocity: the acceleration is positive. When the trolley brakes in front of the warehouses, the velocity is still positive and decreases: the acceleration is negative.

Ordinary language calls every braking a deceleration, but the sign of the acceleration says something more precise. On the return journey, towards the boats, the velocity of the trolley is negative. If the trolley accelerates towards the boats, the velocity becomes more and more negative, and the acceleration is negative; if it brakes before arriving at the end of the jetty, the velocity becomes less negative, and the acceleration is positive. The simple rule is this: an object increases the magnitude of its velocity when velocity and acceleration have the same sign, and decreases it when they have opposite signs. A negative acceleration, by itself, leaves open the question of whether the object is braking.

## Acceleration at an instant {#istantanea}

In the trolley test the average acceleration is 1.2 m/s² in every interval of the first stretch, however short. In many real motions things go differently: a rover setting off on soft sand accelerates more when the wheels grip and less when they slip. As for velocity, an instantaneous acceleration is then defined, as the limit of the average acceleration over shorter and shorter intervals:

$$ a(t) = \lim_{\Delta t \to 0} \frac{v(t + \Delta t) - v(t)}{\Delta t} = \frac{dv}{dt} . $$

In the velocity-time graph the instantaneous acceleration is the slope of the tangent to the curve. In the graph of the trolley the first stretch is a line with slope 1.2 m/s², the second a horizontal line with zero slope; at the point of passage, at 5 seconds, the acceleration changes abruptly. A careful manufacturer avoids these abrupt variations, because the crates on the trolley feel them as a jolt.

## Uniformly accelerated motion {#uniformemente}

A motion on a straight line in which the acceleration is constant is called uniformly accelerated straight-line motion. The first stretch of the trolley test is of this type. If the acceleration is $a$ and the velocity at instant zero is $v_0$, in a time $t$ the velocity changes by $a\,t$, and the law of velocity is written

$$ v(t) = v_0 + a\,t . $$

For the trolley, with $v_0 = 0$ and $a = 1.2$ m/s², the law gives $v = 1.2\,t$, and reproduces the table up to 5 seconds. The velocity-time graph of a uniformly accelerated motion is a straight line, with slope equal to the acceleration and intercept equal to the initial velocity: the same role that, in uniform motion, the position-time graph had.

Uniform motion is the particular case with $a = 0$. When the acceleration changes in time, as when a rover sets off on sand, the motion is varied, and the law of velocity is reconstructed step by step, as the third chapter of the planet shows.

## The displacement under the line {#area}

The area under the velocity-time graph gives the displacement even when the velocity changes. In the first stretch of the test, between 0 and 5 seconds, the region under the line is a triangle of base 5 s and height 6.0 m/s: the displacement is $\tfrac12 \times 5 \times 6.0 = 15$ m. In the second stretch, between 5 and 7 seconds, it is a rectangle of base 2 s and height 6.0 m/s: another 12 m. In 7 seconds the trolley has travelled 27 m. The second chapter of the planet turns this observation into the laws of accelerated motion.

The triangle also says something less obvious. In the first five seconds the trolley travelled 15 m, half of what it would have travelled by going all the time at the final velocity of 6.0 m/s. The average velocity of the accelerated stretch is 3.0 m/s, the mean of the initial and the final velocity. For a uniformly accelerated motion this always holds: the average velocity over an interval is the arithmetic mean of the velocities at its ends.

## Velocity and acceleration are different quantities {#diverse}

A frequent mistake is to think that a fast object has a large acceleration and an object at rest a zero acceleration. The two quantities are independent, and the jetty offers examples of all the combinations. The trolley travelling at 6.0 m/s in the second stretch of the test has a large velocity and a zero acceleration. The trolley at the instant of departure has zero velocity and an acceleration of 1.2 m/s²: it is at rest for an instant, and is already changing its velocity.

An even more instructive case comes from a stone thrown upwards from the jetty. At the highest point of its trajectory the stone is at rest for an instant: its velocity is zero. Its acceleration, however, is still {{g|2}} m/s² downwards, as at every other instant of the flight, and it is precisely that acceleration that makes it set off downwards again. If at the highest point the acceleration were zero, the stone would stay suspended in mid-air.

Velocity says where the object will go in the next instant; acceleration says how the velocity will change. Knowing the one says nothing about the other, just as knowing the position of an object says nothing about its velocity. To describe an accelerated motion three pieces of information are therefore needed for every instant: position, velocity and acceleration.

## How much things accelerate {#quanto}

Orders of magnitude help to give meaning to the numbers. A car that passes from 0 to 100 km/h in 10 seconds has an average acceleration of about {{ac|1}} m/s². A well-adjusted lift starts with an acceleration of about 1 m/s², barely perceptible. The trolley of the jetty, with 1.2 m/s², is in the same range.

An object dropped on {{pianeta}}, as long as air resistance is negligible, accelerates downwards with the planet’s gravitational acceleration, {{g|2}} m/s²: after one second it is falling at about 8 m/s, after three seconds at about {{v3|0}} m/s, that is about {{vk|0}} km/h. On Earth, with 9.81 m/s², the same velocities are reached a little earlier. Accelerations are often expressed as multiples of the standard gravitational acceleration of the Earth, $g_0 = 9.806\,65$ m/s², indicated by the letter g: the gravitational acceleration of the planet is about {{ag|2}} g, and an aerobatic pilot withstands accelerations of several g for a few seconds.

## What to take with you {#portare}

Acceleration is the rate at which velocity changes, and is measured in m/s². It has a sign, connected with the positive direction; the same sign as the velocity indicates an increase in the magnitude of the velocity, the opposite sign a decrease. In uniformly accelerated motion the acceleration is constant, the velocity grows linearly in time, $v = v_0 + at$, and the velocity-time graph is a straight line with slope $a$. The area under that graph is the displacement.

## Check questions {#controllo}

::: esercizio The braking of the trolley [base]
In front of the warehouses the trolley brakes from 6.0 m/s to rest in 4 s, uniformly. What is the acceleration? How far does it travel while braking?
>>> soluzione
$a = (0 - 6.0)/4 = -1.5$ m/s², negative because the positive velocity decreases. The distance is the area of the triangle, $\tfrac12 \times 4 \times 6.0 = 12$ m.
:::

::: esercizio Signs [base]
For each case say whether the object is increasing or decreasing the magnitude of its velocity: $v = -3$ m/s and $a = -2$ m/s²; $v = 4$ m/s and $a = -1$ m/s²; $v = -5$ m/s and $a = +2$ m/s².
>>> soluzione
First case: same signs, the velocity grows in magnitude. Second: opposite signs, it decreases. Third: opposite signs, it decreases.
:::
