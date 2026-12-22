---
id: m07
titolo: The parallel-axis theorem
sottotitolo: The proof, in a few lines, of the theorem that shifts an axis of rotation, with its applications to the rod, to the disc and to the physical pendulum, checked with a stick hung from a spur of the monolith
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: parallel-axis theorem; moment of inertia; notable moments of inertia; rigid body; torque and angular acceleration
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Notable moments of inertia”; D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), chapter 7; measurements by Ravi Menon at the monolith, invented data built for the exercise
c-t1: 2*pi*sqrt(2*1.0/(3*g))
c-t4: 2*pi*sqrt((1/12+0.25^2)/(g*0.25))
c-t2: 2*pi*sqrt((1/12+0.1^2)/(g*0.1))
c-q2: 2*pi*sqrt((1/12+0.2^2)/(g*0.2))
c-q3: 2*pi*sqrt((1/12+0.3^2)/(g*0.3))
c-q4: 2*pi*sqrt((1/12+0.4^2)/(g*0.4))
c-tm: 2*pi*sqrt(2/sqrt(12)/g)
---
## A stick hung from the monolith {#monolite}

Two hours’ walk from {{colonia}}, a granite monolith rises alone from the plain, smoothed by the wind into a rounded shape. On the leeward side, a flake of rock sticks out like a spur. Ravi Menon hangs from it a wooden stick one metre long, with holes at several points along its length, and makes it swing like a pendulum, slipping it onto the spur once for each hole. The period changes from one hole to another, and Ravi wants to predict it. He needs the moment of inertia of the stick with respect to an axis that passes through the hole and not through its centre. The parallel-axis theorem gives it to him.

## The statement {#enunciato}

Let $I_\text{cm}$ be the moment of inertia of a body of mass $M$ with respect to an axis that passes through its centre of mass. The moment of inertia with respect to any axis parallel to the first, at a distance $d$ from it, is

$$ I = I_\text{cm} + M d^2 . $$

## The proof {#dimostrazione}

**Hypotheses.** The body is rigid; the two axes are parallel; the first passes through the centre of mass.

**Setting up.** We choose the $z$ axis parallel to the two axes. The moment of inertia with respect to an axis depends only on the distances of the pieces of the body from that axis, that is on the coordinates $x$ and $y$: the coordinate $z$ does not enter the calculation. We put the origin on the new axis. The position, in the $xy$ plane, of the $i$-th piece of mass $m_i$ is written as the sum of the position $\vec D$ of the centre of mass and the position $\vec r_i'$ of the piece with respect to the centre of mass, $\vec r_i = \vec D + \vec r_i'$, where $|\vec D| = d$.

**Steps.** The moment of inertia with respect to the new axis is

$$ I = \sum_i m_i\, |\vec D + \vec r_i'|^2 = \sum_i m_i \left( d^2 + 2\, \vec D \cdot \vec r_i' + r_i'^2 \right) . $$

The sum is divided into three terms. The first is $d^2 \sum_i m_i = M d^2$. The third, $\sum_i m_i r_i'^2$, is by definition the moment of inertia with respect to the axis through the centre of mass, $I_\text{cm}$. The second is $2\,\vec D \cdot \sum_i m_i \vec r_i'$.

**The term that vanishes.** The sum $\sum_i m_i \vec r_i'$ is the total mass times the position of the centre of mass measured from the centre of mass itself, and is therefore zero. The mixed term disappears, and there remains $I = I_\text{cm} + M d^2$.

**Meaning.** The moment of inertia with respect to any axis is the sum of two contributions: that of the rotation of the body about its own centre of mass and that of a point-like body of mass $M$ placed at the centre of mass, which goes round the new axis. Among all the axes parallel to a given direction, the one through the centre of mass has the smallest moment of inertia.

## Two applications {#applicazioni}

For a thin rod of length $L$, the moment of inertia with respect to a perpendicular axis through the centre is $\tfrac1{12} M L^2$. With respect to one end, at a distance $L/2$ from the centre, the theorem gives $\tfrac1{12} M L^2 + \tfrac14 M L^2 = \tfrac13 M L^2$, the value that the table in the book gives and that the direct calculation confirms.

For a disc of radius $R$ rotating about a perpendicular axis passing through a point of the rim, the theorem gives $\tfrac12 M R^2 + M R^2 = \tfrac32 M R^2$. It is the case of a rolling wheel: at the instant considered it rotates about the point of contact, and its kinetic energy can be written as $\tfrac12 \cdot \tfrac32 M R^2\, \omega^2$, that is $\tfrac34 M v^2$, the same result that is obtained by adding up the energy of translation of the centre and that of rotation about the centre.

## The physical pendulum {#pendolo}

A rigid body hung from a pivot, at a distance $d$ from its centre of mass, oscillates around the position of equilibrium. For small oscillations, the torque of the weight is about $-M g d\, \theta$, and the second law of rotation, with the moment of inertia with respect to the pivot, gives a harmonic motion of period

$$ T = 2\pi \sqrt{\frac{I}{M g d}} = 2\pi \sqrt{\frac{I_\text{cm} + M d^2}{M g d}} . $$

For Ravi’s stick, hung by one end, with $d = L/2$, the period is $2\pi\sqrt{2L/(3g)}$, about {{t1|2}} s under the gravity of the planet. Hung from a hole 25 cm from the centre, the period falls to about {{t4|2}} s; at 10 cm from the centre it rises again to about {{t2|2}} s.

The formula has a minimum. The period grows when the hole approaches the centre, because the torque of the weight becomes small, and grows when the hole moves away, because the moment of inertia becomes large. The minimum falls where $d^2 = I_\text{cm}/M$, that is, for the rod, at $d = L/\sqrt{12}$, about 29 cm from the centre, with a period of about {{tm|2}} s. Ravi’s measurements, five for each hole with a stopwatch over ten oscillations, confirm it: the shortest periods are found between the hole at 25 cm and that at 30 cm, where the curve is almost flat.

## Ravi’s measurements {#misure}

Ravi compares his measurements with the formula. For every hole he times ten oscillations five times and divides the mean by ten; the uncertainty of the stopwatch, shared over ten oscillations, is about one hundredth of a second.

| distance from the centre (cm) | predicted period (s) | measured period (s) |
|---:|---:|---:|
| 10 | {{t2|2}} | 1.98 |
| 20 | {{q2|2}} | 1.60 |
| 25 | {{t4|2}} | 1.56 |
| 30 | {{q3|2}} | 1.55 |
| 40 | {{q4|2}} | 1.59 |
| 50 | {{t1|2}} | 1.66 |

All the measurements coincide with the predictions to within one or two hundredths of a second, and the minimum falls where the formula places it. The hole at 10 cm gives the largest deviation: with the pivot so close to the centre, the torque of the weight is small, and the friction of the pivot on the spur, which the formula ignores, counts for more. Ravi also notes a curious consequence: two holes at different distances may give almost the same period, like those at 20 and 40 cm. For the rod, the product of two distances that give exactly the same period is always $L^2/12$, because the formula is symmetrical with respect to the exchange of $d$ with $I_\text{cm}/(Md)$.

## Limits of validity {#limiti}

The theorem links only parallel axes, and one of the two must pass through the centre of mass. To go from any axis to another parallel axis, neither of them through the centre of mass, we have to go by way of the centre of mass: $I_2 = I_1 - M d_1^2 + M d_2^2$, where $d_1$ and $d_2$ are the distances of the two axes from the centre of mass. A shortcut that adds only the square of the distance between the two axes gives a wrong result. For axes that are not parallel the inertia tensor is needed, which the module on the limits of the model introduces.

## Check questions {#controllo}

::: esercizio The sphere on its edge [base]
Work out the moment of inertia of a solid sphere with respect to an axis tangent to its surface.
>>> soluzione
$\tfrac25 MR^2 + MR^2 = \tfrac75 MR^2$.
:::

::: esercizio The minimum period [medio]
For a disc of radius $R$ used as a physical pendulum, hung from a hole at a distance $d$ from the centre, where does the minimum period fall?
>>> soluzione
At $d^2 = I_\text{cm}/M = R^2/2$, that is $d = R/\sqrt2$, at about seven tenths of the radius.
:::

::: esercizio The wrong shortcut [avanzato]
A rod of 1 m and 2 kg rotates about an axis 20 cm from one end. Work out the moment of inertia with respect to the other end by way of the centre of mass, and compare it with the value that the wrong shortcut would give.
>>> soluzione
With respect to the centre: $\tfrac1{12} \times 2 = 0.167$ kg·m². First axis, 0.30 m from the centre: $0.167 + 2 \times 0.09 = 0.347$ kg·m². Opposite end, 0.50 m from the centre: $0.167 + 0.5 = 0.667$ kg·m². The shortcut, $0.347 + 2 \times 0.8^2 = 1.63$ kg·m², is wrong.
:::
