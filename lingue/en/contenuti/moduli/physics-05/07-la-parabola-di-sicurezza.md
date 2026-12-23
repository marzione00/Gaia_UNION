---
id: m07
titolo: The safety parabola
sottotitolo: All the possible trajectories of a launch at a fixed velocity lie under a single curve; proving it gives the best angle from any height
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: equation of the trajectory; launch angle and maximum range; range of a projectile; maximum height; parabolic motion; uncertainty and sensitivity of the range
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, paragraphs “Projectile motion: two motions that happen together” and “Worked examples”; E. Torricelli, De motu gravium naturaliter descendentium et proiectorum, in Opera geometrica (1644)
c-hs: 25^2/(2*g)
c-xs: 25^2/g
c-xa: 25/g*sqrt(25^2+2*g*30)
c-aa: atan(25/sqrt(25^2+2*g*30))*180/pi
---
## The question under the arch {#domanda}

Under the rock arch on the coast, some thirty metres high, Ines Calderón trains the rescue volunteers with the portable line thrower, which fires at 25 m/s like that of the lighthouse. A volunteer asks what, in absolute terms, is the zone that the line thrower can reach from a fixed point: how far, how high, with what angles. The answer is an elegant curve, which Evangelista Torricelli, a pupil of Galileo’s, described in 1644, and which gunners called the safety parabola: beyond that curve no projectile launched at that velocity can arrive.

## The equation of the trajectories {#equazione}

With the origin at the launching point, the $x$ axis horizontal and the $y$ axis upwards, the trajectory of a projectile launched with velocity $v_0$ and angle $\theta$ is

$$ y = x\tan\theta - \frac{g\,x^2}{2v_0^2\cos^2\theta} . $$

It is best to write $u = \tan\theta$ and to use the identity $1/\cos^2\theta = 1 + \tan^2\theta$. The equation becomes

$$ y = x\,u - \frac{g\,x^2}{2v_0^2}\,(1 + u^2) . $$

For a fixed point $(x,\ y)$, with $x > 0$, it is a quadratic equation in the unknown $u$:

$$ \frac{g\,x^2}{2v_0^2}\,u^2 - x\,u + \left(y + \frac{g\,x^2}{2v_0^2}\right) = 0 . $$

Every real solution of it is the tangent of a launching angle that carries the projectile exactly to the point $(x,\ y)$.

## The discriminant decides {#discriminante}

A quadratic equation has two real solutions, only one or none, according to the sign of its discriminant. Here the discriminant is

$$ \Delta = x^2 - 4\,\frac{g\,x^2}{2v_0^2}\left(y + \frac{g\,x^2}{2v_0^2}\right) = x^2\left[1 - \frac{2g}{v_0^2}\,y - \frac{g^2 x^2}{v_0^4}\right] . $$

If $\Delta > 0$ there are two angles that carry the projectile to the point: a flat trajectory and a high one, as for the boat of the lighthouse. If $\Delta < 0$ no angle works, and the point is out of range. The boundary between the two regions is given by $\Delta = 0$, that is by the square bracket equal to zero. Solving for $y$:

$$ y = \frac{v_0^2}{2g} - \frac{g\,x^2}{2v_0^2} . $$

This too is a parabola, with its vertex on the vertical through the launching point, at a height $v_0^2/(2g)$, and opening downwards. It is the safety parabola. All the possible trajectories lie under it, and each one touches it at a single point, the one where the two solutions of the equation coincide. The safety parabola is the envelope of the family of trajectories.

## What the curve says {#lettura}

With the line thrower at 25 m/s on {{pianeta}}, the vertex of the safety parabola is about {{hs|1}} m above the launching point: it is the maximum height that can be reached, with a vertical launch. At the level of the launching point, that is for $y = 0$, the safety parabola passes at a horizontal distance $x = v_0^2/g$, about {{xs|1}} m: it is the maximum range at a constant level, the same as found with the range formula.

The angle that leads to the point of contact is obtained from the formula for the solutions, which for $\Delta = 0$ gives a single solution, $u = x/(2\,g x^2/(2v_0^2)) = v_0^2/(g\,x)$. For $x = v_0^2/g$ we obtain $u = 1$, that is an angle of 45 degrees: the known result for a launch at a constant level, found again as a particular case.

## The best angle from a height {#altura}

The safety parabola answers at once the question left open in the chapter on the lighthouse: what is the best angle for a launch from a height $h$ above the plane of arrival? The furthest point that can be reached on the plane $y = -h$ is the one where the safety parabola crosses it:

$$ -h = \frac{v_0^2}{2g} - \frac{g\,x^2}{2v_0^2} \qquad\Rightarrow\qquad x_\text{max} = \frac{v_0}{g}\sqrt{v_0^2 + 2gh} . $$

The angle that reaches it is that of the point of contact, $\tan\theta = v_0^2/(g\,x_\text{max})$, which simplifies to

$$ \tan\theta = \frac{v_0}{\sqrt{v_0^2 + 2gh}} . $$

For $h = 0$ we find again a tangent equal to one; for $h > 0$ the tangent is less than one, and the best angle is less than 45 degrees, the more so the higher the launching point. From the top of the arch, at 30 metres, the line thrower at 25 m/s reaches at most about {{xa|1}} m, with an angle of about {{aa|1}} degrees.

There is also an elegant geometrical reading of the result: the optimal angle is the one for which the launching velocity and the velocity of arrival at the ground are perpendicular to each other. The proof requires one more step, and is left as an advanced exercise.

## Why near the maximum the angle matters little {#sensibilita}

The safety parabola also explains a practical observation: near the best angle, an aiming error changes the range little. At the point of contact the two solutions coincide, and when the angle is shifted a little one way or the other the trajectory detaches itself from the safety parabola, dropping only just below it: the point of arrival shifts by a quantity proportional to the square of the error in the angle, instead of to the error itself. At a constant level, with an error of five degrees from 45, the range falls by only about 1.5 per cent, because $\sin 80^\circ \approx 0.985$.

Far from the maximum the situation is different. With a launch at 20 degrees, an error of five degrees changes the range by about a fifth. Rescuers know it from experience: when the boat is close to the limit of the range, the launch forgives errors of aim; when it is near, every degree counts.

## The parabola of fountains {#fontane}

The safety parabola can be seen without calculations in a fountain with many jets. If jets of water all come out of a central nozzle at the same velocity but with different inclinations, from almost horizontal to vertical, each jet draws its own parabola, and the jets together fill a bell-shaped region. The outer edge of the bell is the safety parabola: no jet goes beyond it, and the jets touch it one by one, each at a single point.

Matteo has built a small one in the greenhouses, to amuse the children of the colony: a spray nozzle that throws water in all directions with the same pressure. The children measure the height of the bell above the nozzle and the radius of its base on the basin, at the same level as the nozzle. The radius turns out to be, to within a few centimetres, twice the height, as the theory predicts: at the level of the launch the safety parabola passes at a distance $v_0^2/g$, and its vertex is at a height $v_0^2/(2g)$. From the ratio between the two measurements, which is independent of the velocity and of gravity, the shape of the curve is checked; from the height alone the velocity of the jets is obtained.

## Check questions {#controllo}

::: esercizio In or out [medio]
With the line thrower at 25 m/s, can a target 60 m away and 10 m higher than the launching point be reached? And one 70 m away and 10 m higher?
>>> soluzione
At $x = 60$ m the safety parabola passes at $y = {{hs|1}} - {{g|2}} \times 3600/1250 \approx 13.1$ m, above 10 m: the first target can be reached, with two angles. At $x = 70$ m it passes at about $y = {{hs|1}} - {{g|2}} \times 4900/1250 \approx 4.4$ m, below 10 m: the second is out of range.
:::

::: esercizio Perpendicular velocities [avanzato]
Prove that, for the optimal launch from a height $h$, the launching velocity and the velocity of arrival are perpendicular.
>>> soluzione
The horizontal component stays $v_x = v_0\cos\theta$ for the whole flight. On arrival, with the relation without time, $v_y = -\sqrt{v_0^2\sin^2\theta + 2gh}$. The two velocities are perpendicular if $v_0^2\cos^2\theta + v_0\sin\theta\,v_y = 0$, that is if $\tan\theta\,\sqrt{v_0^2\sin^2\theta + 2gh} = v_0\cos\theta$. Squaring and substituting $\tan\theta = v_0/\sqrt{v_0^2 + 2gh}$, both sides are $v_0^2\cos^2\theta$, as required.
:::

::: esercizio The fountain [base]
The bell of water of Matteo’s fountain is 0.9 m high above the nozzle. What is the velocity of the jets on {{pianeta}}? What is the radius of the bell at the level of the nozzle?
>>> soluzione
From the height $v_0^2/(2g) = 0.9$ m we obtain $v_0 = \sqrt{2 \times {{g|2}} \times 0.9} \approx 3.9$ m/s. The radius is $v_0^2/g$, that is twice the height: 1.8 m.
:::
