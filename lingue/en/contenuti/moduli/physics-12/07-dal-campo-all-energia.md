---
id: m07
titolo: From the field to the energy
sottotitolo: The derivation, step by step, of gravitational potential energy from Newton’s law, with the recovery of the formula mgh, the escape velocity and the tidal formula as consequences, checked with a stone dropped from the rock arch
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:arco
concetti: gravitational potential energy; gravitational potential; escape velocity; tides; gravitational field; variation of the field with altitude
fonti: Book of the galaxy, chapter “Gravitation”, paragraphs “Gravitational potential and energy” and “Tides, gravitational gradients and Roche limit”; D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), chapter on energy
c-er: 30/(R*1000)*1e6
c-vs: sqrt(2*g*30)
c-e5: 500/R*100
c-w1: g*1e6/1e6
c-dn: 1+1000/R
c-w2: g*1e6/(1+1000/R)/1e6
c-gq: (R/(R+1000))^2
---
## The stone from the arch {#arco}

On the eastern island, to the east of {{colonia}}, the sea has cut into a cliff a rock arch about thirty metres high. Bao Tran takes Mateus Ribeiro there for a proof with pencil and paper, sitting on the top of the arch. Mateus drops a stone into the water and asks whether the velocity with which it arrives, calculated with $mgh$, is exact. Bao answers that it is not entirely so, and that the best way to understand how wrong it is consists in deriving gravitational potential energy from Newton’s law and seeing how $mgh$ comes out of it as an approximation.

## The statement {#enunciato}

For a body of mass $m$ attracted by a spherical planet of mass $M$, the work done by gravity when the body passes from the distance $r_i$ to the distance $r_f$ from the centre is

$$ W = G M m \left( \frac{1}{r_f} - \frac{1}{r_i} \right) , $$

and does not depend on the path. Gravity is therefore a conservative force, with potential energy $U(r) = -GMm/r$, zero at infinity.

## The proof {#dimostrazione}

**Hypotheses.** The planet is spherical, and attracts like a point of mass $M$ at the centre; the body is always outside the planet; the other forces are absent or do not count for the work of gravity.

**A radial path.** Let us first consider a path along a radius. The stretch from $r_i$ to $r_f$ is divided into many small pieces, of length $\mathrm d r$. On each piece the force is about $GMm/r^2$, directed towards the centre; the work on the piece, for a body moving away, is $-GMm\,\mathrm dr/r^2$. Adding up all the pieces, that is integrating,

$$ W = -\int_{r_i}^{r_f} \frac{G M m}{r^2}\, \mathrm dr = G M m \left[ \frac{1}{r} \right]_{r_i}^{r_f} = G M m \left( \frac{1}{r_f} - \frac{1}{r_i} \right) . $$

For a body moving away, $r_f > r_i$, the work is negative: gravity slows the body down.

**Any path.** Every path can be broken down into very small stretches, each made of a radial piece and of a piece along an arc of a circle centred on the planet. Along the arcs the force, directed towards the centre, is perpendicular to the displacement, and the work is zero. The radial pieces remain, which together cover the difference between $r_i$ and $r_f$, however they are arranged. The work is the same as for the radial path: it depends only on the initial and final distances.

**Potential energy.** Since the work depends only on the end points, a potential energy can be defined with $W = U(r_i) - U(r_f)$. The choice $U(r) = -GMm/r$ satisfies the relation and vanishes at infinity.

## First consequence: mgh {#mgh}

For a body that climbs from the surface, $r_i = R$, to the height $h$, $r_f = R + h$, the variation in potential energy is

$$ \Delta U = G M m \left( \frac{1}{R} - \frac{1}{R + h} \right) = \frac{G M m}{R^2} \cdot \frac{h}{1 + h/R} = \frac{m g h}{1 + h/R} . $$

If $h$ is small compared with $R$, the denominator is almost one, and we find $mgh$ again. The relative error is about $h/R$. For the stone from the arch, thirty metres, it is about {{er|1}} parts per million: the velocity of arrival, about {{vs|2}} m/s neglecting the air, is exact for any practical purpose. For a rocket that climbs to a hundred kilometres the error is already two per cent, and for a satellite it becomes large.

## A numerical check {#verifica}

Mateus wants to see the difference between the two formulas in a case where it counts. He takes a rocket that climbs from the surface to a height of a thousand kilometres. With $mgh$, the work against gravity for each kilogram would be $g \times 10^6$ m, about {{w1|1}} million joules. With the exact formula, the denominator $1 + h/R$ is about {{dn|3}}, and the work comes to about {{w2|1}} million joules, a sixth less. The difference comes from the field, which at a height of a thousand kilometres has already fallen to about two thirds of its value at the surface: the formula $mgh$, which always uses the field at the ground, overestimates the effort of the climb. For a satellite in a high orbit, or for a probe heading for the moon, using $mgh$ would lead to wasting propellant or, worse, to getting the trajectory wrong.

## Second consequence: escape {#fuga}

A body launched from the surface with velocity $v$ reaches infinity if its total mechanical energy, $\tfrac12 m v^2 - GMm/R$, is positive or zero. The limiting value, with zero total energy, gives the escape velocity $v_\text{f} = \sqrt{2GM/R}$, about {{vesc|2}} km/s for the planet. The proof also shows why the direction of the launch makes no difference: the work of gravity depends only on the distances, and a body launched sideways or upwards, with the same speed, has the same energy.

## Third consequence: tides {#maree}

The field of a mass $M$ at a distance $r$ is $GM/r^2$. Two points at distances $r$ and $r + L$ feel different fields, and the difference, for $L$ small compared with $r$, is calculated with the derivative of the field with respect to the distance:

$$ \Delta g \approx \left| \frac{\mathrm d}{\mathrm dr} \frac{GM}{r^2} \right| L = \frac{2 G M}{r^3}\, L . $$

It is the tidal formula. The derivative turns the inverse of the square into an inverse of the cube, and explains why the tide of a distant body decreases faster than its attraction.

## The well seen from above {#pozzo}

In Mateus’s pocket book Bao draws the graph of the potential energy of a kilogram as a function of the distance from the centre of the planet. Outside the planet the curve climbs from $-gR$ at the surface towards the zero of infinity, steep near the surface and flatter and flatter far away. A horizontal line drawn at the level of the total energy of a body says everything about its motion: where the line lies above the curve, the difference is the kinetic energy; where it meets it, the body stops and turns back. A stone thrown at 20 m/s has an energy just above the bottom of the well, and its line meets the curve less than thirty metres above the ground; a rocket at 8 km/s has an energy close to zero, and its line meets the curve very far away; a rocket faster than escape has a positive energy, and its line always stays above the curve. Mateus notes that the same graph describes stones and interplanetary probes, and that the formula $mgh$ corresponds only to the stretch of the curve nearest to the bottom, where it merges with a straight line.

## Limits of validity {#limiti}

The proof holds outside the planet and for a spherical planet. Inside the planet the field no longer follows the inverse square, and the potential energy has another form; for a flattened or irregular planet the external field differs a little from that of a point. It holds, moreover, in Newton’s physics: for very intense fields, near compact stars or black holes, general relativity changes the picture.

## Check questions {#controllo}

::: esercizio The error of mgh [base]
By how much is the formula $mgh$ wrong, as a percentage, for a climb of 500 km above the surface of the planet?
>>> soluzione
About $h/R$, that is about {{e5|0}} per cent, overestimating the work.
:::

::: esercizio The stepped path [medio]
A body climbs radially from $R$ to $2R$, then moves along an arc of a circle at a distance $2R$, then descends radially to $1.5R$. How much work has gravity done in all?
>>> soluzione
It depends only on the end points: $W = GMm\,(1/1.5R - 1/R) = -GMm/(3R)$. The arc does not contribute.
:::

::: esercizio Escaping horizontally [medio]
Would a body launched horizontally from the top of a mountain 1200 m high with the escape velocity calculated at the surface escape from the planet? Why?
>>> soluzione
Yes, with a small margin: from the summit a little less than the escape velocity of the surface is enough, because the body starts already higher up in the potential well. The direction of the launch makes no difference to the energy, provided the trajectory does not meet the ground.
:::
