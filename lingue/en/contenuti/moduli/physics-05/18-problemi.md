---
id: m18
titolo: [titolo] Trajectory problems on {{pianeta}}
sottotitolo: Sixteen problems on three levels, from the horizontal launch to circular motion, to trajectories seen from a moving vehicle
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: horizontal launch; parabolic motion; time of flight; maximum height; range of a projectile; launch angle and maximum range; equation of the trajectory; velocity along the trajectory; uniform circular motion; period, frequency and angular velocity; centripetal acceleration; tangential and normal components of acceleration; relative motion in launches
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, section “Exercises”; original problems written for this planet
c-t1: sqrt(2*20/g)
c-x1: 8*t1
c-r2: 18^2*sin(pi/3)/g
c-h2: (18*sin(pi/6))^2/(2*g)
c-t2: 2*18*sin(pi/6)/g
c-v4: sqrt(g*R*1000)
---
## How to tackle them {#uso}

For every launch it is best to fix the origin at the starting point, the $x$ axis horizontal and the $y$ axis upwards, and to write the two equations of motion separately. For circular motion it is best to start from the period or from the angular velocity. Unless otherwise stated the air is neglected. The planet’s gravity is {{g|3}} m/s², its radius {{R|0}} km.

## Basic level {#base}

::: esercizio From the cliff [base]
A stone is thrown horizontally at 8 m/s from a cliff 20 m high. How long does the flight last and at what distance from the base does it fall?
>>> soluzione
$t = \sqrt{2 \times 20/{{g|3}}} \approx {{t1|2}}$ s; the distance is $8 \times {{t1|2}} \approx {{x1|1}}$ m.
:::

::: esercizio The components [base]
A ball starts at 18 m/s at an angle of 30°. Work out the components of the initial velocity.
>>> soluzione
$v_x = 18\cos 30^\circ \approx 15.6$ m/s; $v_y = 18\sin 30^\circ = 9.0$ m/s.
:::

::: esercizio Time, height, range [base]
For the ball of the previous problem, launched from the ground and falling back to the ground, work out the time of flight, the maximum height and the range.
>>> soluzione
Time: $2 \times 9.0/{{g|3}} \approx {{t2|2}}$ s. Height: $9.0^2/(2 \times {{g|3}}) \approx {{h2|2}}$ m. Range: $18^2\sin 60^\circ/{{g|3}} \approx {{r2|1}}$ m.
:::

::: esercizio The platform [base]
A platform completes a turn in 20 s. Work out the angular velocity and the velocity of a point 3 m from the centre.
>>> soluzione
$\omega = 2\pi/20 \approx 0.314$ rad/s; $v = 0.314 \times 3 \approx 0.94$ m/s.
:::

::: esercizio Centripetal acceleration [base]
A rover goes round a bend of radius 40 m at 10 m/s. What is its centripetal acceleration?
>>> soluzione
$a = 10^2/40 = 2.5$ m/s², directed towards the centre of the bend.
:::

## Intermediate level {#intermedio}

::: esercizio Twin angles [medio]
With a launching velocity of 15 m/s, what angles give a range of 20 m at ground level, on {{pianeta}}?
>>> soluzione
$\sin 2\theta = 20 \times {{g|3}}/225 \approx 0.745$, so $2\theta \approx 48.2^\circ$ or $131.8^\circ$, that is $\theta \approx 24.1^\circ$ or $65.9^\circ$.
:::

::: esercizio Velocity on arrival [medio]
At what velocity and at what angle below the horizontal does the stone thrown horizontally at 8 m/s from the 20 m cliff arrive at the water?
>>> soluzione
$v_y = g t \approx 18.3$ m/s, $v_x = 8$ m/s. The magnitude is about 20.0 m/s, and the angle below the horizontal is $\arctan(18.3/8) \approx 66^\circ$.
:::

::: esercizio A target high up [medio]
A jet of water comes out at 10 m/s at an angle of 50°. At what height is it when it has travelled 6 m horizontally?
>>> soluzione
The time to arrive at $x = 6$ m is $6/(10\cos 50^\circ) \approx 0.933$ s. The height is $10\sin 50^\circ \times 0.933 - \tfrac12 \times {{g|3}} \times 0.933^2 \approx 7.15 - 3.65 \approx 3.5$ m.
:::

::: esercizio The centrifuge [medio]
A centrifuge turns at 1800 revolutions per minute with a radius of 12 cm. What is the centripetal acceleration, in multiples of the Earth’s gravity?
>>> soluzione
$\omega = 1800 \times 2\pi/60 \approx 188.5$ rad/s; $a = \omega^2 r \approx 4264$ m/s², about 435 times the Earth’s gravity.
:::

::: esercizio The rain from the rover [medio]
Rain falls vertically at 5 m/s. A rover travels at 12 m/s. At what angle to the vertical and at what velocity does the driver see it arrive?
>>> soluzione
$\tan\alpha = 12/5$, so $\alpha \approx 67^\circ$, slanting from the front; the magnitude of the relative velocity is $\sqrt{25 + 144} = 13$ m/s.
:::

## Advanced level {#avanzato}

::: esercizio Launch from above [avanzato]
From a lighthouse 15 m high a line is launched at 20 m/s at an angle of 30°. At what distance from the base of the lighthouse does it touch the sea?
>>> soluzione
We solve $-15 = 10\,t - \tfrac12 \times {{g|3}}\,t^2$, with $v_{0y} = 10$ m/s. The positive solution is $t \approx 3.43$ s. The distance is $20\cos 30^\circ \times 3.43 \approx 59.4$ m.
:::

::: esercizio The drone and the target [avanzato]
A drone flies horizontally at a height of 30 m and at 9 m/s. At what horizontal distance from the target must it release a parcel? At what angle below the horizontal does the pilot see the target at that instant?
>>> soluzione
The time of fall is $\sqrt{60/{{g|3}}} \approx 2.67$ s, and the parcel moves forward by about 24.1 m: the release takes place 24.1 m before the target. The angle is $\arctan(30/24.1) \approx 51^\circ$.
:::

::: esercizio The grazing orbit [avanzato]
Work out the velocity and the period of a grazing circular orbit around the planet, neglecting the atmosphere.
>>> soluzione
$v = \sqrt{gR} \approx {{v4|0}}$ m/s; the period is $2\pi R/v \approx 5060$ s, about 84 minutes.
:::

::: esercizio Radius of curvature [avanzato]
For the ball launched at 18 m/s at an angle of 30°, work out the radius of curvature of the trajectory at the vertex and at the instant of the launch.
>>> soluzione
At the vertex $v = 15.6$ m/s, and the acceleration is entirely normal: $\rho = 15.6^2/{{g|3}} \approx 29$ m. At the launch the normal component of gravity is $g\cos 30^\circ$, and $\rho = 18^2/({{g|3}} \cos 30^\circ) \approx 44.6$ m: the trajectory is straighter at the beginning than at the vertex.
:::
