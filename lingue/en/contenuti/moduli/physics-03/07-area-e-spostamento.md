---
id: m07
titolo: The area under the velocity
sottotitolo: Why the area under the velocity-time graph is the displacement, proved first for steps and then for every motion, with a medieval theorem along the road of the monolith
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: velocity-time graph and area; displacement and distance travelled on the line; limit and derivative; instantaneous velocity; uniform rectilinear motion
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraphs “How we learned to measure motion” and “Sequences, sums and the idea of limit”; N. Oresme, Tractatus de configurationibus qualitatum et motuum (about 1350); M. Clagett, The Science of Mechanics in the Middle Ages (1959)
---
## The statement {#enunciato}

The road that climbs the monolith to the east of the colony is a ramp cut into the rock, straight enough to be treated as a straight line. A rover goes up the ramp, then slows down, stops and reverses as far as a lay-by. Its speedometer records the velocity instant by instant; its odometer, instead, has broken down. Is it possible to find out from the record of the velocity alone how far the rover has moved?

The answer is yes, and it is the content of a theorem. Let $v(t)$ be the velocity of an object that moves on a straight line, between the instants $t_1$ and $t_2$. The displacement $x(t_2) - x(t_1)$ is equal to the area between the graph of $v(t)$ and the time axis, counted as positive where the velocity is positive and negative where the velocity is negative. This module proves it in three steps, from the simplest case to the general one.

## First step: constant velocity {#costante}

If the velocity is $v$ throughout the interval, the motion is uniform and the equation of motion is $x(t) = x(t_1) + v\,(t - t_1)$. The displacement is $v\,(t_2 - t_1)$. The velocity-time graph is a horizontal segment at the height $v$, and the region under it is a rectangle of base $t_2 - t_1$ and height $v$. Its area is precisely $v\,(t_2 - t_1)$. If $v$ is negative the rectangle lies below the axis, and the signed area is negative like the displacement. The theorem holds.

## Second step: velocity in steps {#gradini}

Suppose now that the interval is divided into consecutive sub-intervals, and that in each of them the velocity is constant, with values $v_1, v_2, \dots, v_n$ and durations $\Delta t_1, \Delta t_2, \dots, \Delta t_n$. The total displacement is the sum of the displacements in the single sub-intervals, because the final position of each is the initial position of the next, and the intermediate positions cancel in the sum:

$$ x(t_2) - x(t_1) = \sum_{k=1}^{n} v_k\,\Delta t_k . $$

By the first step, every term of the sum is the area of a rectangle; the total area under a stepped graph is the sum of the areas of the rectangles. The theorem holds in this case too.

## Third step: any velocity {#generale}

There remains the case of a velocity that changes continuously. The idea is to enclose the true motion between two stepped motions, one slower and one faster, and to show that the two come as close as we like.

The interval is divided into $n$ equal sub-intervals of duration $\Delta t$. In each of them the velocity of the rover varies between a minimum value $m_k$ and a maximum value $M_k$. The displacement in sub-interval $k$ is at least $m_k\,\Delta t$, because the rover never went slower than $m_k$, and at most $M_k\,\Delta t$, because it never went faster than $M_k$. Summing over all the sub-intervals,

$$ \sum_k m_k\,\Delta t \;\le\; x(t_2) - x(t_1) \;\le\; \sum_k M_k\,\Delta t . $$

The sum on the left is the area of a stepped graph that lies entirely below the true graph; the one on the right is the area of a stepped graph that lies entirely above it. The area under the true graph also lies between the two sums.

When the number of sub-intervals grows, the steps close in. For a velocity that changes continuously, in a very short sub-interval the maximum and the minimum velocity become very close, and the difference between the two sums, $\sum_k (M_k - m_k)\,\Delta t$, tends to zero. The displacement and the area under the graph are two fixed numbers, both lying between two sums that approach each other until they coincide: they must therefore be equal. The common value is what in analysis is called the integral of the velocity between $t_1$ and $t_2$,

$$ x(t_2) - x(t_1) = \int_{t_1}^{t_2} v(t)\,dt , $$

and the theorem is proved. The third chapter of the planet showed that velocity is the derivative of position; this module shows that position is recovered from velocity by summing areas. The two operations, differentiating and integrating, are inverses of each other: it is the fundamental theorem of calculus, here in its most concrete form.

## The rover on the ramp {#rampa}

The rover’s speedometer records three phases. For 30 seconds the rover climbs at 4 m/s. Then it slows down uniformly until it stops in 10 seconds. Finally it reverses at 2 m/s for 15 seconds. The velocity-time graph is a rectangle, then a triangle, then a rectangle below the axis.

The areas are $4 \times 30 = 120$ m, $\tfrac12 \times 10 \times 4 = 20$ m and $-2 \times 15 = -30$ m. The total displacement is the signed sum, $120 + 20 - 30 = 110$ m: the lay-by is 110 metres further up than the starting point. The distance travelled, instead, is the sum of the areas all taken as positive, $120 + 20 + 30 = 170$ m, and it is what the broken odometer should have shown.

## Two graphs, two operations {#dualita}

The theorem makes the relation between the two graphs of motion symmetrical. From the position-time graph we obtain that of velocity by reading, instant by instant, the slope of the tangent: it is the operation of differentiation. From the velocity-time graph we obtain that of position by summing the areas starting from an initial instant: it is the operation of integration. To reconstruct the position, however, one more piece of information is needed, the position at the initial instant, because the area gives only the displacement. Two rovers with the same record of velocity, which set off from different points of the ramp, have parallel position-time graphs, shifted vertically with respect to each other.

The symmetry also has a practical side, connected with the noise of the measurements. Differentiating amplifies the noise, as the chapter on the film of the jellyfish shows; integrating reduces it, because in the sum of the areas random errors of opposite sign tend to compensate. This is why an odometer that integrates the velocity gives a distance steadier than the reading of a speedometer that differentiates the position. Systematic errors, however, accumulate in the integral: a speedometer that always reads two per cent too much produces, when integrated over a journey, a distance that is wrong by two per cent, whatever its length.

## A theorem of the fourteenth century {#oresme}

The second phase of the rover, a uniform slowing down, contains a result much older than integral calculus. In the 1330s a group of scholars of Merton College, Oxford, among them William Heytesbury and Richard Swineshead, stated what is today called the Merton rule: a body that changes its velocity uniformly, from an initial value to a final one, travels in a given time the same distance as a body that moves for the same time at the mean velocity between the two. A few years later, around 1350, the Frenchman Nicole Oresme gave a geometrical proof of it. Oresme represented the intensity of a quality, for example velocity, by vertical segments arranged along a straight line that represented time. Uniformly varied motion became a triangle or a trapezium, and the Merton rule the equality between the area of the trapezium and that of the rectangle with the same base and the mean height.

Oresme and the Merton calculators reasoned about qualities and intensities within a philosophical framework very different from Galileo’s, and the Book of the galaxy warns against reading their results as direct anticipations of modern mechanics. The fact remains that Oresme’s diagram is a recognisable ancestor of the velocity-time graph, and that the equality between area and displacement appears in it almost three centuries before Galileo and more than three before integral calculus.

## Check questions {#controllo}

::: esercizio Oresme’s trapezium [medio]
A rover slows down uniformly from 8 m/s to 2 m/s in 12 s. Work out the displacement with the area of the trapezium, and check that it is equal to that of a uniform motion at the mean velocity.
>>> soluzione
The area of the trapezium is $(8 + 2)/2 \times 12 = 60$ m. The mean velocity between 8 and 2 m/s is 5 m/s, and $5 \times 12 = 60$ m: it is the Merton rule.
:::

::: esercizio Lower and upper sums [avanzato]
For the velocity $v = 2t$ between 0 and 4 s, work out the lower and upper sums with four sub-intervals of 1 s, and compare them with the true displacement.
>>> soluzione
The minima on the four intervals are 0, 2, 4, 6 m/s, and the lower sum is 12 m; the maxima are 2, 4, 6, 8 m/s, and the upper sum is 20 m. The true displacement is the area of the triangle, $\tfrac12 \times 4 \times 8 = 16$ m, which lies between the two sums.
:::
