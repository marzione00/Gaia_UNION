---
id: m07
titolo: The formulas of the elastic collision
sottotitolo: The velocities after an elastic collision along a straight line derived from the two conservation laws, with the shortcut of the relative velocity and the reading in the frame of the centre of mass, thought through beside the hot spring
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:sorgente
concetti: elastic collisions; conservation of momentum; kinetic energy in collisions; centre of mass; perfectly inelastic collisions; coefficient of restitution
fonti: Book of the galaxy, chapter “Momentum and collisions”, paragraph “Momentum and impulse”; C. Huygens, De motu corporum ex percussione (published in 1703); D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), chapter 4
c-v1: (0.2-0.6)/(0.2+0.6)*3
c-v2: 2*0.2/(0.2+0.6)*3
c-kl: 0.5*0.2*0.6/(0.2+0.6)*3^2
---
## Two stones in the pool {#vasca}

The hot spring below the terraces fills a pool of smooth stone, where the water, not very deep, flows slowly. Yara Costa and Pavel Novák, in a break between two measurements, slide two flat pebbles along the polished bottom, one against the other, and watch the collisions. The light pebble that hits the heavy one bounces back; the heavy one that hits the light one pushes it forwards and goes on more slowly. Pavel proposes to Yara that she should derive the velocities after the collision with a complete argument, for the ideal case of an elastic collision.

## The statement {#enunciato}

Two bodies of masses $m_1$ and $m_2$ move along a straight line with velocities $v_1$ and $v_2$, and collide elastically. The velocities after the collision are

$$ v_1' = \frac{(m_1 - m_2)\,v_1 + 2 m_2 v_2}{m_1 + m_2} , \qquad v_2' = \frac{(m_2 - m_1)\,v_2 + 2 m_1 v_1}{m_1 + m_2} . $$

The velocities have a sign, positive in the direction chosen as positive along the line.

## The proof {#dimostrazione}

*Step 1.* During the collision the system of the two bodies is isolated, and momentum is conserved:

$$ m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2' . $$

*Step 2.* The collision is elastic, and the total kinetic energy is conserved:

$$ \tfrac12 m_1 v_1^2 + \tfrac12 m_2 v_2^2 = \tfrac12 m_1 v_1'^2 + \tfrac12 m_2 v_2'^2 . $$

*Step 3.* In each equation we collect the terms of each body. From the first:

$$ m_1 (v_1 - v_1') = m_2 (v_2' - v_2) . $$

From the second, after multiplying by two:

$$ m_1 (v_1^2 - v_1'^2) = m_2 (v_2'^2 - v_2^2) , $$

which, factorising the differences of squares, becomes

$$ m_1 (v_1 - v_1')(v_1 + v_1') = m_2 (v_2' - v_2)(v_2' + v_2) . $$

*Step 4.* We divide the second relation by the first. The division is allowed if the velocities really do change, that is if the collision takes place; otherwise the two quantities are zero and the bodies go on undisturbed. The sums remain:

$$ v_1 + v_1' = v_2' + v_2 , \qquad\text{that is}\qquad v_1 - v_2 = -(v_1' - v_2') . $$

It is the central result: in an elastic collision the relative velocity of the two bodies changes direction and keeps its magnitude. The bodies move apart after the collision as fast as they were approaching before. In terms of the coefficient of restitution, an elastic collision has $e = 1$.

*Step 5.* The relation of step 4 is linear, and together with the conservation of momentum it forms a system of two linear equations in the two unknowns $v_1'$ and $v_2'$. From the relation we obtain $v_2' = v_1 - v_2 + v_1'$; substituting in the conservation of momentum and solving for $v_1'$ we obtain the first formula of the statement. The second follows by symmetry, exchanging the indices. The proof is complete.

## The shortcut {#scorciatoia}

Step 4 contains a precious shortcut. Instead of solving a system with a quadratic equation, it is always best to use the pair formed by the conservation of momentum and by the reversal of the relative velocity: two linear equations, easy to solve by hand. The shortcut can be generalised to inelastic collisions: with a coefficient of restitution $e$, the relative velocity after the collision is $e$ times that before, with the opposite direction, and the same linear system gives the final velocities.

## In the frame of the centre of mass {#centro}

The result has an even simpler interpretation. In the frame that moves with the centre of mass of the two bodies, the total momentum is zero: the two bodies approach with equal and opposite momenta. After the collision the total momentum stays zero, and the kinetic energy, in an elastic collision, stays the same. The only possibility, apart from no collision at all, is that each body reverses its own velocity, keeping its magnitude. In the frame of the centre of mass, an elastic collision along a straight line is a simple rebound of each body.

To return to the frame of the pool it is enough to add to every velocity the velocity of the centre of mass. It is the method that particle physicists use for collisions in accelerators: they study the collision in the frame of the centre of mass, where it is symmetrical, and then translate it into the frame of the laboratory.

## The energy lost in a collision that sticks {#incolla}

The same frame throws light on perfectly inelastic collisions. After a collision in which the bodies stay joined, in the frame of the centre of mass their common velocity is zero: all the kinetic energy measured in that frame has been lost. What remains, in the frame of the pool, is the energy of the motion of the centre of mass, which no internal collision can change. There follows a compact formula for the energy lost:

$$ \Delta K = \tfrac12\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2 , $$

where the combination of masses is called the reduced mass. An inelastic collision dissipates only the energy linked to the relative motion of the two bodies.

## The pebbles in the pool {#ciottoli}

A pebble of 200 grams slides at three metres per second against a pebble of 600 grams at rest. With the ideal elastic collision, the first pebble bounces back at about {{v1|2}} m/s, the minus sign indicating the opposite direction, and the second sets off forwards at about {{v2|2}} m/s. It can be checked that the relative velocity, three metres per second before, is still three metres per second after, in the opposite direction. If instead the two pebbles stayed joined, an energy of about {{kl|2}} J would be lost, three quarters of the initial energy.

## Newton’s cradle {#newton}

The case of equal masses has a famous application, Newton’s cradle: five equal steel balls hung in a row, in contact. When the first is raised and released, after the collision only the last moves off, with the same velocity, and the others stay almost at rest. With the formulas of the statement, the collision between two equal balls exchanges the velocities: the first stops and the second sets off, then the second stops and the third sets off, and so on to the last, which has no ball in front of it and flies away. If two balls are raised, two set off on the other side: with two balls arriving, the conservation of momentum and that of energy together rule out the departure of one ball alone at twice the velocity, because the momentum would come out right, but the kinetic energy would double. The device, which stands on the desks of many offices, is a silent demonstration of the two conservation laws.

## Exercises {#esercizi}

::: esercizio Equal masses that meet [medio]
Two equal trolleys move towards each other at 2 m/s and at 1 m/s, and collide elastically. What are the velocities after the collision?
>>> soluzione
With equal masses the formulas give an exchange of the velocities: the first trolley goes back at 1 m/s, the second at 2 m/s, each with the velocity that the other had.
:::

::: esercizio The ball and the wall [base]
With the formulas of the statement, show that a ball that elastically hits a very heavy wall at rest rebounds with the same velocity, with its sign changed.
>>> soluzione
With $m_2$ much larger than $m_1$ and $v_2 = 0$, the first formula gives $v_1' \approx -v_1$, and the second $v_2' \approx 0$.
:::

::: esercizio With restitution [avanzato]
Repeat the calculation of the pebbles with a coefficient of restitution of 0.5, using the conservation of momentum and the relation $v_2' - v_1' = e\,(v_1 - v_2)$.
>>> soluzione
$0.2 \times 3 = 0.2\,v_1' + 0.6\,v_2'$ and $v_2' - v_1' = 1.5$. We obtain $v_2' = 1.125$ m/s and $v_1' = -0.375$ m/s: the light pebble bounces back more slowly than in the elastic collision.
:::
