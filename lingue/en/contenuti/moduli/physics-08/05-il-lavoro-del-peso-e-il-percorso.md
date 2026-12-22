---
id: m05
titolo: The work of weight and the path
sottotitolo: The proof, step by step, that the work of the weight depends only on the difference in height, with its consequences for potential energy and a counterexample, thought through at the foot of the seracs
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:seracchi
concetti: conservative forces; gravitational potential energy; elastic potential energy; work of a variable force; work of dissipative forces; work as a scalar product
fonti: Book of the galaxy, chapter “Work and energy”, paragraphs “The work of a force” and “Conservative forces and potential energy”; R. P. Feynman, R. B. Leighton, M. Sands, The Feynman Lectures on Physics, volume I, chapter 14
c-wg: 90*g*35
c-wr: 0.15*120*g*120
c-ws: 0.15*120*g*40
---
## Two ways to the top {#vie}

The seracs are towers of ice tens of metres high, isolated by the crevasses where the glacier breaks up as it comes down towards the plain. Rafael Mendes leads a roped party to the summit of a serac, 35 metres above its base, to install a reflector that will be used to measure the movement of the glacier with a laser. There are two ways up: an almost vertical aluminium ladder, forty metres long, and a ramp dug in zigzags along the side, a hundred and twenty metres long. Ananya Rao, who is climbing with the party, asks which of the two ways requires more work.

The answer depends on which work is considered. The module proves that the work of the weight is the same for the two ways, and shows why friction, instead, distinguishes between the paths.

## The statement {#enunciato}

Let a body of mass $m$ move, along any path, from a point A to a point B, in a region where the gravitational field is uniform, with acceleration $g$ directed downwards. The work of the weight along the path is

$$ W_{A \to B} = m\, g\,(z_A - z_B) , $$

where $z_A$ and $z_B$ are the heights of the two points. The work depends only on the heights of the ends, whatever the shape of the path.

## The proof {#dimostrazione}

*Step 1.* We fix a system of axes with the $z$ axis vertical and pointing upwards. The weight is a constant vector, $\vec P = (0,\ 0,\ -m g)$, the same at every point of the path, because the field is uniform.

*Step 2.* We divide the path into $N$ stretches so short that they can be considered straight. The stretch $i$ is a displacement $\Delta\vec s_i = (\Delta x_i,\ \Delta y_i,\ \Delta z_i)$.

*Step 3.* The work of the weight on the stretch $i$ is the scalar product of the weight and the displacement. With the components:

$$ W_i = 0 \cdot \Delta x_i + 0 \cdot \Delta y_i + (-m g)\,\Delta z_i = -m g\,\Delta z_i . $$

The horizontal components of the displacement disappear, because the weight has no horizontal components.

*Step 4.* The total work is the sum of the works of the stretches:

$$ W_{A \to B} = -m g \sum_{i=1}^{N} \Delta z_i . $$

The sum of the changes in height along the path is the total change in height, $z_B - z_A$, because every intermediate height appears once as the end of a stretch and once, with the opposite sign, as the beginning of the next stretch, and cancels. There remains $W_{A \to B} = -m g\,(z_B - z_A) = m g\,(z_A - z_B)$.

*Step 5.* The result does not depend on the number of stretches, and so it also holds in the limit of infinitely short stretches, that is for any curved path. The proof is complete.

## The consequences {#conseguenze}

The first consequence concerns the seracs. For a climber of 90 kilograms, equipment included, the work of the weight from the base to the top is about −{{wg|0}} J, on the ladder as on the ramp. To climb at constant velocity, the climber’s muscles must do an equal and opposite work, about {{wg|0}} J, on the one way and on the other. The effort, however, is different, because the human body also consumes energy to move the legs, to keep its balance and to brake on the way down, and the ramp, three times longer, requires more steps.

The second consequence is the closed path. If the point B coincides with A, the two heights are equal, and the work of the weight is zero: in a complete round that returns to the starting point, the weight does as much positive work on the descents as negative work on the climbs.

The third consequence is potential energy. Since the work depends only on the heights, we can associate with every point a quantity, $U = m g z$, and write the work of the weight as a difference: $W_{A \to B} = U_A - U_B$. This possibility, which the theorem guarantees, is what makes potential energy useful. For a force whose work depended on the path, a function of this kind would not exist.

## The spring, with the same method {#molla}

The same reasoning holds for an ideal spring that lengthens and shortens along a straight line. The force is $-k x$, and the work on a short stretch is $-k x\,\Delta x$, the area of a thin rectangle under the line of the force, with its sign. Adding up the stretches from $x_1$ to $x_2$, we obtain the difference between two triangular areas:

$$ W_{1 \to 2} = \tfrac12 k\, x_1^2 - \tfrac12 k\, x_2^2 . $$

Even if the spring, between $x_1$ and $x_2$, lengthens and shortens several times, the stretches travelled forwards and backwards have equal areas and opposite signs, and cancel. The work depends only on the end positions, and the elastic force is conservative.

## The counterexample of friction {#attrito}

The party also has to take to the top a sledge with the reflector and the batteries, 120 kilograms, dragged along the ramp, where the ice, which is rough, has a coefficient of friction of about 0.15. Along an almost horizontal stretch of the ramp, friction does a work equal to minus the coefficient times the normal force times the length of the stretch. Over the hundred and twenty metres of the ramp, neglecting the small inclination in the calculation of the normal force, friction takes away about {{wr|0}} J; if the sledge could be pulled along a way of only forty metres, friction would take away about {{ws|0}} J.

The work of friction grows with the length of the path and always has the same sign, negative, on the way there as on the way back. Along a closed path it does not vanish. Friction is the most common example of a non-conservative force, and for it no potential energy exists.

## A less obvious counterexample {#vortice}

There are non-conservative forces that, unlike friction, stay the same whatever the direction of motion. Imagine a horizontal force that, at every point, is tangent to a circle centred on a fixed point, like the wind of a vortex that always pushes anticlockwise. A body that travels round a circle anticlockwise receives positive work on every stretch, and at the end of the turn, back at the starting point, has received a positive total work. The force is non-conservative, and yet at every point it has a precise value, independent of the velocity. The criterion for recognising a conservative force remains the work along closed paths: it must be zero for every path.

## Why the proof matters {#perche}

The proof seems to confirm what intuition suggested, and we may wonder what it is for. It serves to know exactly when the result holds. Step 1 uses a precise hypothesis: the weight is the same vector at every point of the path. Near the surface of the planet the hypothesis is excellent, but for a path that climbs by hundreds of kilometres the weight decreases and changes direction, because it always points towards the centre of the planet. The result, in that case, remains true, but the proof has to be done again with the potential energy $-G M m/r$: the gravitational force of a planet is conservative even far from the surface, because it depends only on the distance from the centre and always points towards it. Forces with this property, called central, are all conservative.

A proof, then, besides confirming, sets limits: it says on which hypotheses a law rests, and which situations require a different argument.

## Exercises {#esercizi}

::: esercizio Coming down by the ladder [base]
The climber comes down from the serac by the ladder. How much is the work of the weight in the descent? And in the climb by the ramp and the descent by the ladder taken together?
>>> soluzione
In the descent the work of the weight is positive, about {{wg|0}} J. In the climb and descent together, which form a closed path, the work of the weight is zero.
:::

::: esercizio The spring forwards and back [medio]
A spring of constant 500 N/m is stretched from 0 to 0.2 m, then shortened to 0.1 m. How much is the work of the elastic force in the whole displacement? Check that it coincides with the direct calculation from 0 to 0.1 m.
>>> soluzione
From 0 to 0.2 m: $-\tfrac12 \times 500 \times 0.04 = -10$ J. From 0.2 to 0.1 m: $+\tfrac12 \times 500 \times (0.04 - 0.01) = +7.5$ J. Total $-2.5$ J, equal to $-\tfrac12 \times 500 \times 0.01$, the direct work from 0 to 0.1 m.
:::

::: esercizio Work in the vortex [avanzato]
A force of constant magnitude 3 N, always tangent to a circle of radius 2 m in the anticlockwise direction, acts on a body that travels round the circle once anticlockwise. How much is the work? And clockwise?
>>> soluzione
Anticlockwise the force is always parallel to the displacement: $W = 3 \times 2\pi \times 2 \approx 37.7$ J. Clockwise it is always opposite: $W \approx -37.7$ J. In both cases the work along the closed path is different from zero, and the force is non-conservative.
:::
