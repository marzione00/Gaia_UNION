---
id: m08
titolo: The three-force theorem
sottotitolo: The proof that three forces in equilibrium on a rigid body pass through one and the same point, with the case of two forces and that of the couple, applied to a slab of rock leaning against the pillar of the natural arch
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: equilibrium conditions of the rigid body; choice of the pivot; torque of a force; couple of forces; constraint reactions; friction in equilibrium; arm and line of action
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraph “The conditions for the equilibrium of the rigid body”; J. L. Meriam, L. G. Kraige, Engineering Mechanics: Statics (Wiley), on two-force and three-force bodies
c-a6: atan(1/(2*tan(60*pi/180)))*180/pi
c-m6: 1/(2*tan(60*pi/180))
---
## The slab beneath the arch {#lastra}

To the north of {{colonia}} the wind has carved a natural arch in a sandstone wall, about twenty metres high. Beneath the arch, a slab of rock fallen from the vault has come to rest upright, leaning with its top against the smooth pillar and with its foot on the compact sand, inclined at about 60 degrees to the ground. Marta Kovač wants to know whether it is safe to pass beside it, and Kofi Asante, who has already studied the ladder of the outpost, realises that the problem is the same. Marta shows him a quicker way of solving it, based on a theorem that is proved in a few lines.

## The statement {#enunciato}

If a rigid body is in equilibrium under the action of three forces, and two of them are not parallel, then the lines of action of the three forces lie in one plane and pass through one and the same point. If the three forces are parallel, they lie in one plane and their sum is zero.

## The proof {#dimostrazione}

**Hypotheses.** Only three forces act on the body, $\vec F_1$, $\vec F_2$ and $\vec F_3$, with their lines of action in one plane, as in all the statics problems of these modules; the body is in equilibrium, so the resultant and the resultant torque with respect to every pole are zero; $\vec F_1$ and $\vec F_2$ are not parallel. In space the theorem still holds, with a slightly longer proof that is omitted here.

**The meeting point.** Two lines of a plane that are not parallel meet at a point. Let $P$ be the point where the lines of action of $\vec F_1$ and $\vec F_2$ meet.

**The pole.** We choose the pole at $P$. The forces $\vec F_1$ and $\vec F_2$ have lines of action that pass through the pole, so zero lever arm and zero torque. The second condition of equilibrium says that the total torque with respect to $P$ is zero, and so the torque of $\vec F_3$ with respect to $P$ must be zero too.

**The conclusion.** A force different from zero has zero torque with respect to a point only if its line of action passes through that point, because its lever arm must be zero. The line of $\vec F_3$ therefore passes through $P$, and the three lines are concurrent. The value of $\vec F_3$ is then fixed by the first condition, $\vec F_3 = -(\vec F_1 + \vec F_2)$.

**The parallel case.** If the three forces are parallel, the first condition says that their algebraic sum is zero, and the second fixes the position of the third: it is the law of the lever, with the fulcrum supplying the missing force.

## The case of two forces {#due}

One corollary is simpler still. If a rigid body is in equilibrium under only two forces, these are equal, opposite and act along the same line. By the first condition they are equal and opposite; if they did not act along the same line they would form a couple, with a torque different from zero. It follows that a tie or a strut, a light rod connected at its ends by hinges and loaded only there, is stretched or compressed along its own axis: the force that it passes on has the direction of the rod. It is the principle on which trusses are calculated, like the pylon of the station.

## The couple {#coppia}

A last property completes the picture: the torque of a couple is the same with respect to every pole. Let $\vec F$ and $-\vec F$ be applied at the points $A$ and $B$. With respect to a pole $O$, the total torque is $\vec r_A \times \vec F + \vec r_B \times (-\vec F) = (\vec r_A - \vec r_B) \times \vec F = \overrightarrow{BA} \times \vec F$, which depends only on the relative positions of the two points of application. A couple, then, can be balanced only by another couple, and never by a single force.

## The slab {#applicazione}

Kofi applies the theorem to the slab. There are three forces: the weight, vertical, at the centre of gravity, half-way along the slab; the reaction of the smooth pillar, perpendicular to the pillar, and so horizontal, at the top; the reaction of the sand, applied at the foot, with a vertical component and a horizontal one due to friction. The first two lines meet at a point $P$ at the height of the top, on the vertical through the centre of gravity. By the theorem, the reaction of the sand too must point from the foot towards $P$.

Geometry does the rest. If the slab has length $L$ and makes the angle $\theta$ with the ground, the point $P$ is, with respect to the foot, at a horizontal distance $\tfrac12 L\cos\theta$ and at a height $L\sin\theta$. The reaction of the sand makes with the vertical an angle $\alpha$ with

$$ \tan\alpha = \frac{\tfrac12 L\cos\theta}{L\sin\theta} = \frac{1}{2\tan\theta} . $$

The horizontal component of that reaction, the friction, is to the vertical component, the normal reaction, in the ratio $\tan\alpha$. The slab stays at rest if the coefficient of static friction exceeds $\tan\alpha$: it is the same condition found for the ladder of the outpost, obtained here without writing a torque equation. At 60 degrees, the angle $\alpha$ is about {{a6|1}} degrees and the coefficient required about {{m6|2}}, which the compact sand supplies with a margin. The slab is safe, provided nobody pushes it from above, where an additional force would shift the point of concurrence.

## A solution with a ruler {#grafica}

The theorem also makes it possible to solve problems without equations, with a scale drawing, as engineers used to do before calculators. In his notebook Kofi draws the slab at 60 degrees and traces the three lines: the vertical through the centre of gravity, the horizontal of the reaction of the pillar, the line from the foot to their meeting point. Then he draws separately a triangle of forces: a vertical segment as long as the weight, on a scale of one centimetre for every hundred newtons; from the lower end a horizontal segment, parallel to the reaction of the pillar; from the upper end a segment parallel to the line of the foot. The three segments close up in a triangle, because the sum of the three forces is zero, and their lengths give the magnitudes. Measuring with the ruler, Kofi finds the reaction of the pillar and the two components of the reaction of the sand with an error of a few percentage points, sufficient for an inspection.

## Limits of validity {#limiti}

The theorem concerns forces applied at points, or equivalent to forces at points, and a rigid body. Distributed reactions, like that of the sand beneath the foot, have to be replaced by their resultant, applied at the right point; if the contact is not point-like, that point can shift within the zone of contact, and the line of action with it. If more than three forces act on the body, the theorem is applied by grouping them: two known forces are replaced by their resultant, and the problem goes back to three forces.

## Check questions {#controllo}

::: esercizio The strut [base]
A light rod hinged at its ends supports a sloping roof and is loaded only at the hinges. In what direction does the force that the lower hinge exerts on the rod act?
>>> soluzione
Along the axis of the rod. A body in equilibrium under only two forces receives them equal, opposite and on the same line, which is the line of the two hinges.
:::

::: esercizio The steeper slab [medio]
What coefficient of friction would be needed if the slab were inclined at 75 degrees to the ground?
>>> soluzione
$\mu \geq 1/(2\tan 75°) \approx 0.13$. The steeper the slab, the less friction is needed.
:::

::: esercizio The lines that do not meet [avanzato]
Explain why three forces in equilibrium whose lines of action lie in a plane and form a triangle are impossible.
>>> soluzione
With the pole at the vertex where the lines of two forces meet, the third has a lever arm different from zero, because its line does not pass through that vertex. Its torque is different from zero, and so is the total torque: equilibrium is impossible.
:::
