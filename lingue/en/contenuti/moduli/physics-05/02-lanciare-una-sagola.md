---
id: m02
titolo: Throwing a line
sottotitolo: The line thrower of the old lighthouse, an angle to choose and the formulas for time of flight, maximum height and range
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:faro
concetti: parabolic motion; time of flight; maximum height; range of a projectile; launch angle and maximum range; equation of the trajectory; velocity along the trajectory; independence of horizontal and vertical motions
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, paragraphs “Projectile motion: two motions that happen together” and “Worked examples”; the tests of the line thrower are invented
c-v0: 25
c-r4: v0^2/g
c-h4: v0^2*0.5/(2*g)
c-t4: 2*v0*sin(pi/4)/g
c-r3: v0^2*sin(pi/3)/g
c-h3: v0^2*0.25/(2*g)
c-h6: v0^2*0.75/(2*g)
c-ty: (v0*sin(pi/4)+sqrt((v0*sin(pi/4))^2+2*g*18))/g
c-xy: v0*cos(pi/4)*ty
c-ao: atan(v0/sqrt(v0^2+2*g*18))*180/pi
c-ro: v0/g*sqrt(v0^2+2*g*18)
---
## The line thrower {#lanciasagole}

The old lighthouse stands at the top of a cliff, eighteen metres above the sea. The colony has turned it into a rescue post, and Ines Calderón keeps a line thrower there: a compressed-air tube that fires a small rubber projectile tied to a thin rope, the line, towards a boat in difficulty. Once it has caught the line, the crew of the boat hauls on board a stronger rope for the tow. The line thrower always fires at the same speed, 25 m/s, and Ines can choose only the inclination of the tube. The idea is an old one. At the beginning of the nineteenth century the Englishman George William Manby, after witnessing the wreck of a ship a short distance from the shore, designed a small mortar that threw a rope with a weight from the beach out to stranded ships; in 1808 his device made it possible to save the crew of a brig. In the following decades the coastal rescue services of many countries adopted similar instruments, more and more precise. The lighthouse line thrower is their descendant, with compressed air in place of gunpowder. This chapter shows how the angle decides the trajectory.

## Two components of the initial velocity {#componenti}

An oblique launch begins with a velocity $v_0$ inclined at an angle $\theta$ above the horizontal. The initial velocity is split into a horizontal and a vertical part:

$$ v_{0x} = v_0\cos\theta, \qquad v_{0y} = v_0\sin\theta . $$

From the moment of the launch, as for the ball on the terrace, the horizontal motion is uniform and the vertical one is uniformly accelerated, with acceleration $-g$. With the origin at the launching point and the $y$ axis upwards:

$$ x(t) = v_0\cos\theta\;t, \qquad y(t) = v_0\sin\theta\;t - \tfrac12\,g\,t^2 . $$

Eliminating time we obtain the trajectory, once again a parabola:

$$ y = x\tan\theta - \frac{g}{2\,v_0^2\cos^2\theta}\,x^2 . $$

## Time of flight, height, range {#formule}

For a launch that starts and ends at the same level, like a test on the beach, three formulas sum up the trajectory. The projectile rises until the vertical component of the velocity vanishes, after a time $v_0\sin\theta/g$, and takes the same time to come down again: the time of flight is

$$ t_v = \frac{2\,v_0\sin\theta}{g} . $$

The maximum height is reached half-way through the flight, and the relation without time applied to the vertical motion gives it at once:

$$ h_\text{max} = \frac{v_0^2\sin^2\theta}{2g} . $$

The range is the horizontal distance travelled during the flight, that is the horizontal component of the velocity times the time of flight:

$$ R = v_0\cos\theta \cdot \frac{2\,v_0\sin\theta}{g} = \frac{v_0^2\sin 2\theta}{g} , $$

where the trigonometric formula $2\sin\theta\cos\theta = \sin 2\theta$ has been used.

## The best angle {#angolo}

The range contains the sine of twice the angle, which is at most one, when $2\theta = 90^\circ$. On the beach, at a constant level, the maximum range is therefore obtained with a launch at 45 degrees, and is $v_0^2/g$. On {{pianeta}}, with 25 m/s, it is about {{r4|1}} metres. The projectile rises to about {{h4|1}} metres and stays in the air for about {{t4|2}} seconds.

The formula reveals a symmetry. Two complementary angles, such as 30 and 60 degrees, give the same range, because $\sin 60^\circ = \sin 120^\circ$. With 25 m/s both carry the projectile to about {{r3|1}} metres. The two trajectories are very different, however: the one at 30 degrees is low and flat, with a maximum height of about {{h3|1}} metres; the one at 60 degrees is high and arched, with a maximum height of about {{h6|1}} metres, and lasts longer. Ines chooses the flat trajectory when there is wind, because the projectile stays in the air for less time and the wind shifts it less; she chooses the high one when it has to clear an obstacle, such as the hull of another boat.

## Launching from the cliff {#scogliera}

The lighthouse is eighteen metres above the sea, and the projectile does not fall back to the starting level. The formulas for the beach no longer hold, and we have to go back to the two equations of motion. The projectile touches the water when $y = -18$ m:

$$ -18 = v_0\sin\theta\;t - \tfrac12\,g\,t^2 , $$

a quadratic equation in time. For a launch at 45 degrees the positive solution is about {{ty|2}} seconds, more than the time of flight on the beach, and the range rises to about {{xy|1}} metres.

From the cliff the best angle is less than 45 degrees. Starting from above, the projectile has more time to fall, and it is better to give it more horizontal velocity and less vertical velocity. A calculation that the module on the safety parabola carries out in full shows that the optimal angle satisfies $\tan\theta = v_0/\sqrt{v_0^2 + 2gh}$. For the lighthouse it is about {{ao|1}} degrees, and the maximum range rises to about {{ro|1}} metres. The difference compared with the launch at 45 degrees is small, a little more than one metre: near the maximum the range changes little with the angle. It is a general property of maxima, which makes the launch not very sensitive to aiming errors precisely when the angle is the right one.

## Aiming with the equation of the trajectory {#mirare}

In real rescues the question is almost always the other way round: the boat is at a known point, and we have to find the angle that carries the line there. The equation of the trajectory serves precisely this purpose. A boat is 60 metres from the base of the cliff, that is, with respect to the line thrower, at $x = 60$ m horizontally and $y = -18$ m vertically. Substituting in the equation of the trajectory and writing $1/\cos^2\theta = 1 + \tan^2\theta$, we obtain a quadratic equation in the tangent of the angle:

$$ -18 = 60\tan\theta - \frac{{{g|2}} \times 60^2}{2 \times 25^2}\left(1 + \tan^2\theta\right) . $$

The two solutions give two angles: about 6 degrees, an almost horizontal trajectory that comes down gently on the boat, and about 67 degrees, a high arc that falls almost vertically. As with the two complementary angles of the beach, there are two trajectories that pass through the same point, except for the furthest point that can be reached, where the two solutions coincide, and for the points beyond that limit, where the equation has no real solutions and the target is out of range.

## Time of flight and wind {#tempo-vento}

The choice between the two trajectories depends on a datum that the formulas show well: the time of flight. With the angle of 6 degrees the projectile reaches the boat in about 2.4 seconds; with the angle of 67 degrees it takes about 6.2. If a side wind is blowing that shifts the projectile, to a first approximation, by a few metres for every second of flight, the second launch arrives much further from the target than the first. With a wind that shifts it by three metres per second, the sideways error is about 7 metres for the flat trajectory and almost 19 for the high one.

Ines knows the compromise by heart. The flat trajectory is more precise in the wind, but it passes low over the water and may be intercepted by the waves or by the masts of nearby boats. The high trajectory clears every obstacle and makes the line fall from above, across the deck of the boat, where the crew can catch it more easily, but it suffers more from the wind. On calm days she chooses the high trajectory; in the wind, the flat one.

## The velocity along the flight {#velocita}

Along the trajectory the horizontal component of the velocity stays constant, $v_0\cos\theta$, while the vertical one falls linearly, vanishes at the highest point and becomes negative. At the highest point the velocity is therefore entirely horizontal and takes its minimum value, $v_0\cos\theta$. On the beach, the projectile returns to the starting level with the same speed with which it left and at an equal angle, below the horizontal: the trajectory is symmetrical about the vertical through the vertex. From the cliff, instead, it arrives at the water faster than it left, because it has come down eighteen metres below the launching point.

The acceleration, meanwhile, stays the same all the time, {{g|2}} m/s² downwards. At the highest point it is perpendicular to the velocity; in the rest of the flight it makes a different angle with it. The third chapter of the planet shows how to split the acceleration along the trajectory and perpendicular to it, and what each part does to the velocity.

## Wind and air {#aria}

The formulas of this chapter neglect the air. For a light rubber projectile, at 25 m/s, the planet’s air, with a little more than half an atmosphere, brakes less than the Earth’s, but is still too dense to be ignored altogether: Ines’s tests show real ranges about ten per cent smaller than those calculated, and an optimal angle a few degrees lower. The side wind shifts the point of fall in proportion to the time of flight. The formulas remain useful as a first estimate, and Ines corrects them with a table obtained from the tests, written on the wall beside the line thrower. A table of this kind, built from tests, is an empirical model: it holds for that line thrower, for that projectile and for that air, and has to be made again whenever one of the three changes. The Book of the galaxy deals with projectile motion in the paragraph [two motions that happen together](unit:physics-05#s-1-12).

## Check questions {#controllo}

::: esercizio A boat at 50 metres [medio]
On the beach, with the line thrower at 25 m/s, what angles make it possible to reach a buoy at 50 m? Which is better if a side wind is blowing?
>>> soluzione
$\sin 2\theta = 50 \times {{g|2}}/625 \approx 0.671$, so $2\theta \approx 42.1^\circ$ or $137.9^\circ$, that is $\theta \approx 21^\circ$ or $69^\circ$. In the wind the low angle is better, because it gives a shorter flight.
:::

::: esercizio The vertex [base]
For the launch at 45° on the beach, what is the velocity at the highest point, and how long after the launch is it reached?
>>> soluzione
At the vertex the velocity is entirely horizontal: $25\cos 45^\circ \approx 17.7$ m/s. It is reached half-way through the flight, after about $25\sin 45^\circ/{{g|2}} \approx 2.11$ s.
:::
