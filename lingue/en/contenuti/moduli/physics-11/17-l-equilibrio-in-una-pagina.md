---
id: m17
titolo: Equilibrium on one page
sottotitolo: The quantities, the conditions and the method of the statics of rigid bodies summed up on the board that Marta keeps at the building site, with the most frequent traps and the numbers that the planet changes
tipo: sintesi
livello: base
minuti: 20
luogo: base
concetti: torque of a force; arm and line of action; torque as a cross product; couple of forces; equilibrium conditions of the rigid body; choice of the pivot; constraint reactions; levers and mechanical advantage; centroid; stability and toppling; friction in equilibrium
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, all the paragraphs; Marta Kovač’s building-site board in {{colonia}}
c-gr: 1/gRel
---
## The board at the building site {#lavagna}

In the hut at the building site, beside the drawings of the walkways, Marta Kovač keeps a board on which she has written the formulas and the rules that she uses for every check of equilibrium. New recruits photograph it on their first day. Here the board is transcribed entry by entry, with a note of comment.

## The quantities {#grandezze}

**Torque of a force.** $\tau = F\,b$, in N·m, where the lever arm $b$ is the distance between the axis and the line of action of the force. In vector form, $\vec\tau = \vec r \times \vec F$, perpendicular to the plane of $\vec r$ and $\vec F$. In plane problems it is given a sign: positive for anticlockwise rotations.

**Couple.** Two equal and opposite forces on distinct parallel lines. Zero resultant, torque $F\,d$ equal with respect to every pole.

**Centre of gravity.** The point at which the weight of an extended body can be thought of as applied. In a uniform field it coincides with the centre of mass; for a composite body it is the average of the centres of gravity of the parts weighted with the masses. It may fall outside the body.

**Mechanical advantage.** For a lever, the ratio between the arm of the driving force and that of the resisting force. Greater than one in second-class levers, less than one in third-class ones, anything in first-class ones.

**Constraint reactions.** The forces that constraints exert on the body: a smooth support gives a force perpendicular to the surface; a hinge a force in any direction of the plane; a fixed end a force and a torque; a rope or a tie only a pull along its own axis.

## The conditions {#condizioni}

**Equilibrium of a rigid body.** $\sum \vec F_\text{ext} = \vec 0$ and $\sum \vec\tau_\text{ext} = \vec 0$. In the plane there are three equations: two for the components of the resultant, one for the torques.

**Independence of the pole.** If the resultant is zero, the total torque is the same with respect to every point.

**Three forces.** A body in equilibrium under three forces that are not parallel receives them concurrent at one point; under two forces, equal, opposite and on the same line.

**Toppling.** A resting body stays upright as long as the vertical through the centre of gravity falls inside the base of support. Tilted slowly about an edge, it topples when $\tan\theta$ exceeds the ratio between the horizontal distance of the centre of gravity from the edge and its height.

**Types of equilibrium.** Stable if a small displacement raises the centre of gravity, unstable if it lowers it, neutral if it leaves it at the same height.

**Static friction.** A reaction tangent to the surface that can grow up to $\mu N$. A uniform ladder leaning against a smooth wall stays at rest if $\mu \geq 1/(2\tan\theta)$.

## The method {#metodo}

1. Isolate the body and draw all the external forces at their points of application, the weights at the centres of gravity.
2. Count the unknowns: in the plane, more than three signal a problem that the equations of equilibrium alone leave undetermined.
3. Write the components of the resultant.
4. Choose the pole where most unknowns act and write the torque equation, with the signs.
5. Solve, and check with the torques with respect to a second pole.
6. Check that the reactions have a possible direction: a support that ought to pull, or a rope that ought to push, indicate that the constraint is coming away or going slack.

## The orders of magnitude {#ordini}

The board also gives a few reference numbers, useful for noticing gross errors. A bolt of a rover’s wheel is tightened with about a hundred newton metres; a door handle opens with a few newton metres; the torque at the fixed end of a canopy with a sign is a few hundred newton metres; that at the base of a pylon in a storm, hundreds of kilonewton metres. A muscle that holds an object in the hand pulls with a force many times the weight of the object, and a joint of the body receives forces a few times the weight of the body. A coefficient of static friction between common materials is almost always between 0.2 and 1. A result very far from these values should be checked again before being used.

## The traps {#trappole}

- Measuring the lever arm to the point of application of the force, instead of to its line of action.
- Forgetting the weight of the beam, or putting it at a point different from the centre of gravity.
- Mistaking the capacity of a crane, which is a torque, for a weight.
- Using a coefficient of friction as if it were an exact value, when the tables give a range.
- Thinking that lower gravity makes a crane or a ladder more stable: in problems of toppling and slipping gravity multiplies all the torques and cancels.
- Relying on a structure on four supports as if the reactions were always equal.

## The numbers of the planet {#numeri}

On {{pianeta}} gravity is {{g|2}} metres per second squared, and all the reactions due to weight are about {{gr|2}} times smaller than the corresponding ones on Earth. The air, instead, is denser than the Earth’s, and the torques of the wind are larger. For this reason Marta’s board has a line in red: for tall, light and exposed structures, the critical case is almost always the storm, and guys anchored to the rock are worth more than concrete. The paragraph [“Levers”](unit:physics-11#g-leve) of the book and the one on the [centre of gravity and stability](unit:physics-11#g-baricentro) complete the summary.

## Questions for checking yourself {#controllo}

::: esercizio The right lever arm [base]
A force of 40 N is applied 50 cm from a pivot, along a line that passes 30 cm from the pivot. What is the torque?
>>> soluzione
What counts is the distance of the line of action: $40 \times 0.30 = 12$ N·m.
:::

::: esercizio The constraint that comes away [medio]
Calculating the reactions of a supported beam with a load that sticks out a long way beyond one support, a student finds a negative reaction on the other support. What does it mean?
>>> soluzione
That the support ought to pull the beam downwards, which is impossible for a simple support: the beam lifts off that support and rotates about the other, unless it is anchored.
:::
