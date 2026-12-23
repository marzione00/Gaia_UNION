---
id: m15
titolo: Accelerated motion on one page
sottotitolo: A summary of the definitions, the laws, the graphs and the precautions of the planet, to be kept at hand before every calculation
tipo: sintesi
livello: base
minuti: 20
luogo: minore:cippo
concetti: average acceleration; uniformly accelerated motion; law of the rate; position law of accelerated motion; relation between velocity and displacement; velocity-time graph and area of the trapezium; free fall and gravitational acceleration; reaction time and stopping distance; air resistance and terminal velocity
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, sections “Worked examples” and “Glossary”
---
## The cairn on the path {#cippo}

At the crossing between the path of the terraces and the coast track, a cairn of stones marks the point where those coming down from the {{villaggio}}, on foot or with handcarts, meet the road of the rovers. Someone has carved a single sentence on it, in the language of the village and in Italian: whoever goes slowly stops in time. This module collects in a few pages the ideas of the planet, in the order in which they are needed.

## The definitions {#definizioni}

The average acceleration over an interval is the variation of velocity divided by the duration, $a_m = \Delta v/\Delta t$, and is measured in m/s². The instantaneous acceleration is its limit for intervals that tend to zero, the derivative of the velocity with respect to time, and in the velocity-time graph it is the slope of the tangent. The sign of the acceleration depends on the positive direction chosen. If velocity and acceleration have the same sign, the velocity grows in magnitude; if they have opposite signs, it decreases. Velocity and acceleration are independent: an object may be at rest and accelerate, like a stone at the highest point of its throw, or go fast without accelerating.

## The three laws {#leggi}

If the acceleration is constant, three relations hold, of which two are independent:

$$ v = v_0 + at, \qquad x = x_0 + v_0 t + \tfrac12 a t^2, \qquad v^2 = v_0^2 + 2a(x - x_0) . $$

The average velocity over any interval is the arithmetic mean of the velocities at its ends, and only in this motion. Starting from rest, distances grow as the squares of the times, and the distances travelled in successive equal intervals are as the odd numbers. In general, the distances travelled in successive equal intervals grow in an arithmetic progression, with common difference $a\tau^2$.

## The graphs {#grafici}

| Graph | Uniformly accelerated motion | What can be read |
|---|---|---|
| Acceleration-time | horizontal line | the area is the variation of velocity |
| Velocity-time | inclined line | the slope is the acceleration, the area the displacement |
| Position-time | arc of a parabola | the slope of the tangent is the velocity |

A motion made up of different stretches is studied stretch by stretch: the velocity-time graph becomes a broken line, and the total displacement is the sum of the areas of the trapezia.

## The fall and the throw {#caduta}

Near the surface of a planet, and as long as the air is negligible, an object left free accelerates downwards with the local acceleration of gravity, {{g|2}} m/s² on {{pianeta}}, whatever its mass. Dropped from rest from a height $h$, it arrives at the ground after $\sqrt{2h/g}$ with velocity $\sqrt{2gh}$. Thrown upwards with velocity $v_0$, it rises for a time $v_0/g$ to the height $v_0^2/(2g)$, and takes the same time to return to the starting point, where it arrives with the initial velocity changed in sign.

## Braking {#frenata}

The stopping distance is the sum of two distances: the reaction distance, travelled at constant velocity during the reaction time, and the braking distance, travelled with constant deceleration:

$$ d = v_0\,t_r + \frac{v_0^2}{2a} . $$

The first grows with the speed, the second with its square. Doubling the speed makes the braking distance four times as long. The maximum deceleration depends on the grip and on gravity, and is smaller on a planet with a weaker gravity.

## When the laws give way {#cedono}

The three laws hold only if the acceleration is constant. It is not constant for an object braked by the air, which approaches a terminal velocity; for an object that rises or falls by hundreds of kilometres, because gravity decreases with the distance from the centre of the planet; for a vehicle with an engine whose thrust changes; for velocities close to that of light. In these cases the motion is divided into stretches, a better model is sought or the calculation is made step by step, with Euler’s method or with more accurate ones, checking the result with smaller steps.

## A problem read in full {#esempio}

An example shows how the ideas are combined. A trolley of the jetty starts from rest, accelerates at 1.2 m/s² for 5 s, travels at constant velocity for 20 s and brakes at 1.5 m/s² until it stops. How long is the route? The reading begins with the positive direction, along the jetty towards the warehouses, and with the division into three stretches.

In the first stretch the initial velocity, the acceleration and the time are known: the law of velocity gives the final velocity, 6.0 m/s, and the equation of motion the distance, 15 m. In the second stretch the motion is uniform: 6.0 m/s for 20 s make 120 m. In the third stretch the initial velocity, 6.0 m/s, the final velocity, zero, and the acceleration, $-1.5$ m/s², are known; the time is not needed, and the relation without time gives the distance, $6.0^2/(2 \times 1.5) = 12$ m. The route is 147 m long.

The final check uses the velocity-time graph: a trapezium with bases of 25 and 29 seconds and height 6.0 m/s, because the braking lasts 4 seconds. Its area is $(25 + 29)/2 \times 6.0 = 162$ m. The two results disagree, and the difference signals a mistake: the shorter base of the trapezium is the stretch at constant velocity, 20 seconds, and the longer base is the whole duration, 29 seconds. The correct area is $(20 + 29)/2 \times 6.0 = 147$ m, like the calculation by stretches. Even a wrong check, if it is corrected, teaches where the quantities are in the graph.

## Mistakes to avoid {#errori}

Thinking that at the top of a throw the acceleration is zero. Treating the braking distance as proportional to the speed. Using the arithmetic mean of the velocities when the acceleration changes. Forgetting the reaction time. Applying the Earth’s driving rules on a planet with a different gravity. Confusing the sign of the acceleration with the fact that an object is braking. Believing that an accelerometer at rest must show zero. Each of these mistakes appears in at least one module of the planet, together with the way of avoiding it.

## Check questions {#controllo}

::: esercizio Which law [base]
For each question say which of the three laws is best to use: how much time a cage needs to reach 8 m/s at 1.0 m/s²; how much distance is needed to stop from 15 m/s at 4 m/s²; where a stone is 2 s after being thrown upwards at 10 m/s.
>>> soluzione
The first law, $v = v_0 + at$, because the distance is not needed. The third, $v^2 = v_0^2 + 2a\Delta x$, because the time is not needed. The second, the equation of motion, because the position at a given instant is asked for.
:::

::: esercizio A fall and a throw [base]
A stone falls from rest from 20 m on {{pianeta}}. Another is thrown upwards from the ground with the velocity at which the first arrives at the ground. How high does the second rise?
>>> soluzione
The first arrives at the ground at $v = \sqrt{2 \times {{g|2}} \times 20} \approx 17.9$ m/s. The second, thrown at this velocity, rises to $v^2/(2g) = 20$ m: the throw is the fall seen backwards.
:::

::: esercizio Find the mistake [medio]
A student writes: “A rover that brakes from 20 m/s to zero in 5 s travels $20 \times 5 = 100$ m”. Where is the mistake, and what is the right distance?
>>> soluzione
The student used the initial velocity as if it were constant. With constant deceleration the average velocity is the mean of 20 and 0, that is 10 m/s, and the distance is $10 \times 5 = 50$ m.
:::
