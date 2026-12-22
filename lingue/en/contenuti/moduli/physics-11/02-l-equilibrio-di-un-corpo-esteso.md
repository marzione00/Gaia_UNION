---
id: m02
titolo: The equilibrium of an extended body
sottotitolo: The two conditions for a rigid body to stay at rest, the choice of the pole that makes the unknowns disappear and the calculation of the reactions of supports, hinges and fixed ends, on the hoist beam above the mine shaft
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:miniera
concetti: equilibrium conditions of the rigid body; choice of the pivot; constraint reactions; beams and brackets; torque of a force; couple of forces; centroid
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraph “The conditions for the equilibrium of the rigid body”; J. L. Meriam, L. G. Kraige, Engineering Mechanics: Statics (Wiley), chapters on the equilibrium of rigid bodies
c-wb: 400*g
c-wl: 800*g
c-b1: (400*g*2.5+800*g*1)/5
c-a1: 1200*g-(400*g*2.5+800*g*1)/5
c-b2: (400*g*2.5+800*g*2.5)/5
c-b4: (400*g*2.5+800*g*4.5)/5
c-a4: 1200*g-(400*g*2.5+800*g*4.5)/5
c-tm: g*(30*0.75+50*1.5)/(1.5*sin(40*pi/180))
c-hm: g*(30*0.75+50*1.5)/(1.5*sin(40*pi/180))*cos(40*pi/180)
c-vm: 80*g-g*(30*0.75+50*1.5)/1.5
c-mi: (20*g*0.6+15*g*1.2)
c-e1: (120*g*3+70*g*2)/6
c-e2: 190*g-(120*g*3+70*g*2)/6
c-h6: g*(30*0.75+50*1.5)/(1.5*sin(60*pi/180))*cos(60*pi/180)
---
## The beam above the shaft {#trave}

At the entrance to the main shaft of the mine, up the valley from {{colonia}}, a steel beam five metres long spans the opening, resting on two concrete footings at its ends. Beneath the beam runs a trolley with an electric hoist, which lifts the baskets of ore from the shaft and moves them towards the belts. The beam weighs 400 kilograms; a full basket, with the hoist, 800. Diego Salvatierra has to replace one of the two footings, which is cracked, and wants to know how much load reaches it in the worst case. Marta Kovač proposes doing the calculation together, and brings Kofi Asante to watch.

## Two conditions {#condizioni}

A rigid body is in equilibrium when its centre of mass stays at rest, or moves with uniform straight-line motion, and the body does not change its state of rotation. For the first the resultant of the external forces must be zero; for the second, the resultant torque of the external forces must be zero:

$$ \sum \vec F_\text{ext} = \vec 0 , \qquad \sum \vec\tau_\text{ext} = \vec 0 . $$

The two conditions are independent. A couple, two equal and opposite forces on parallel lines, has zero resultant and a torque different from zero: a body subject only to a couple stays with its centre of mass at rest, but begins to turn. A single force that passes through the centre of gravity, conversely, has zero torque with respect to the centre of gravity and a resultant different from zero: the body moves along without rotating. For equilibrium both are needed.

In a plane problem, with all the forces in a vertical plane, the conditions become three equations: the sum of the horizontal components, the sum of the vertical components and the sum of the torques with respect to a pole must be zero. With three equations at most three unknowns can be found.

## The pole is chosen {#polo}

The resultant torque depends in general on the pole chosen. When the resultant of the forces is zero, however, the total torque becomes the same for all poles. When the pole is moved by a vector $\vec d$, every lever arm changes by $\vec d$, and the total torque changes by $\vec d \times \sum \vec F$, which is zero. In equilibrium, therefore, the torque equation can be written with respect to any point, even outside the body, and the result is the same.

This freedom of choice is the main tool of calculation in statics. It is best to put the pole at the point where an unknown force acts: its lever arm is zero, and the unknown disappears from the equation. Marta repeats it at every building site: first choose the pole, then write the calculations.

## The method {#metodo}

On the board at the building site Marta writes the steps that she always follows. Isolate the body, imagining cutting it away from everything that touches it, and draw all the external forces at their points of application: the weights at the centres of gravity, the reactions at the supports. Write the equations of the components of the resultant. Choose the pole where most unknowns act and write the torque equation, with the signs. Solve, and check the result with the torque equation with respect to a second pole.

## The reactions of the beam {#reazioni}

For the beam above the shaft, the external forces are four: the weight of the beam, about {{wb|0}} N, applied half-way along, 2.5 m from footing A; the weight of the basket with the hoist, about {{wl|0}} N, applied at the point where the trolley is; the vertical reactions of the two footings, $R_A$ and $R_B$, upwards. With the pole at A, the unknown $R_A$ disappears:

$$ R_B \cdot 5 - P_\text{beam} \cdot 2.5 - P_\text{basket} \cdot x = 0 . $$

With the trolley 1 m from A, $R_B$ is about {{b1|0}} N, and vertical equilibrium gives $R_A$, about {{a1|0}} N. The check with the pole at B gives the same value of $R_A$. With the trolley at the centre, the two footings share the load equally, about {{b2|0}} N each. With the trolley 4.5 m from A, close to B, footing B supports about {{b4|0}} N and footing A only {{a4|0}} N.

The reaction of each footing grows linearly as the trolley approaches it. The worst case for the footing to be replaced is therefore the trolley at rest above it, where it receives almost all the weight of the basket plus half the weight of the beam. Diego sizes the new footing for that case, with a margin.

## Distributed loads {#distribuiti}

Not all loads act at a point. After a rockfall in the shaft, a layer of debris of 600 kg settled on the beam, distributed uniformly between 1 m and 3 m from footing A. Every stretch of the beam carries its share of the weight, and to write the torque equation we would have to add up the contributions of all the stretches. The sum, however, has a simple result: a distributed load is equivalent, for the reactions, to a single force equal to its total weight, applied at the centre of gravity of the load. For a uniform layer between 1 and 3 m, the centre of gravity is 2 m from A, and the debris weighs on the beam like a basket of 600 kg hung at that point. The weight of the beam itself, distributed over the whole length, is the most common case of a distributed load, and for this reason it is applied half-way along the beam.

## How many unknowns {#incognite}

The three equations of a plane problem are enough for three unknowns. The beam above the shaft, with two simple supports, has two, and the calculation can be completed; the bracket, with a hinge and a tie, has three. If Diego, out of prudence, added a third footing under the centre of the beam, the unknowns would become three vertical reactions with only two useful equations, because there are no horizontal forces. The equations of equilibrium would cease to be enough to divide the load among the three reactions; the answer would depend on how much the beam bends and on how much each footing gives under the weight. Structures of this type are called statically indeterminate, and the module on the limits of the model explains how they are treated.

## The bracket with the tie {#mensola}

In the store of the mine, a horizontal bracket one and a half metres long, of 30 kg, is hinged to the wall and supports at its free end a coil of cable of 50 kg. A steel tie goes from the end of the bracket to a point of the wall higher up, making an angle of 40 degrees with the bracket. The unknowns are three: the tension of the tie and the two components, horizontal and vertical, of the force of the hinge.

With the pole at the hinge the two unknown components of its force disappear. The torque of the tie, which is $T \sin 40° \cdot 1.5$, has to balance those of the weights of the bracket, applied at 0.75 m, and of the cable, applied at 1.5 m. There follows a tension of about {{tm|0}} N. Horizontal equilibrium says that the hinge pushes the bracket away from the wall with the horizontal component of the tension, about {{hm|0}} N; vertical equilibrium, that the hinge supports the rest of the weight, about {{vm|0}} N upwards. The tie carries almost all the load, and the hinge works above all in horizontal compression.

## The fixed end {#incastro}

A beam can also be fixed at one end only, built into a wall or welded to a pillar, without any other support: it is a cantilever. At the fixed end the constraint, called a built-in support, has to supply a force and also a torque, because the weights of the beam and of the loads tend to make it rotate downwards. The torque at the fixed end is the sum of the torques of the loads with respect to that end. A canopy 1.2 m long, of 20 kg, with a sign of 15 kg hung from its end, requires of the fixed end a torque of about {{mi|0}} N·m. The torque at the fixed end is the reason why cantilevers are deeper near the wall: it is there that they work hardest.

## The check with the second pole {#controllo2}

Marta insists with Kofi on the last step of the method. For the beam above the shaft with the trolley 1 m from A, Kofi rewrites the torque equation with the pole at B. Now $R_B$ disappears, and there remain the weight of the beam, 2.5 m from B, the weight of the basket, 4 m from B, and the reaction $R_A$, 5 m from B, in the opposite direction. The equation gives $R_A$ directly, without going through vertical equilibrium, and the value coincides with the one found before. If it did not coincide, there would be a mistake of sign or of lever arm in one of the two equations. The check costs two lines and uncovers most mistakes, and this is why Marta demands it on every calculation sheet of the building site.

## The light planet {#leggero}

Marta points out to Kofi that on the planet all the reactions calculated are about a fifth smaller than those that the same beam would give on Earth, because gravity is lower in the same proportion. The designers of the colony take advantage of it to build slimmer beams and smaller footings. The advantage, however, holds only for the loads due to weight. The thrusts of the wind in the dense air, the knocks of swinging baskets and the vibrations of the hoist remain what they are, and for a beam exposed to storms it is often precisely they that decide the dimensions.

## What to take with you {#portare}

A rigid body is in equilibrium when the resultant of the external forces and the resultant torque are both zero. If the resultant is zero, the total torque is the same with respect to every pole, and it is best to choose the pole where the unknowns act. Supports, hinges and fixed ends supply reactions that are obtained from the equations of equilibrium: a support one force, a hinge a force in any direction of the plane, a fixed end a force and a torque. The paragraph of the book [“The conditions for the equilibrium of the rigid body”](unit:physics-11#g-equilibrio) contains an example worked out on a supported beam.

## Check questions {#controllo}

::: esercizio The walkway [base]
A uniform walkway of 120 kg, 6 m long, resting on its ends, carries a person of 70 kg 2 m from one support. Work out the two reactions, using the gravity of the planet.
>>> soluzione
With the pole at the support near the person: $R_\text{far} \cdot 6 = 120\,g \cdot 3 + 70\,g \cdot 2$, so $R_\text{far} = 83.3\,g$, about {{e1|0}} N. The other support bears $190\,g - 83.3\,g = 106.7\,g$, about {{e2|0}} N.
:::

::: esercizio The wrong pole [base]
A student writes the torque equation of the beam above the shaft with respect to the centre of the beam. Do they obtain the same result? Why is the choice less convenient?
>>> soluzione
Yes, because in equilibrium the total torque does not depend on the pole. It is less convenient because both the unknown reactions appear in the equation, and a system has to be solved.
:::

::: esercizio The steeper tie [medio]
If the tie of the bracket made an angle of 60 degrees with the bracket, how would the tension and the horizontal thrust of the hinge change?
>>> soluzione
The tension is reduced by the ratio $\sin 40°/\sin 60° \approx 0.74$; the horizontal thrust, $T\cos 60°$, is reduced much more, to about {{h6|0}} N. A steeper tie works better.
:::
