---
id: m15
titolo: When the rigid body gives way
sottotitolo: The limits of the statics of rigid bodies, studied on the wreck of a probe that landed badly: four-legged tables that wobble, legs that bend suddenly under a load lower than the strength of the metal, friction that has no fixed value and loads that arrive all of a sudden
tipo: limiti
livello: approfondisci
minuti: 45
luogo: sito:sonda
concetti: equilibrium conditions of the rigid body; constraint reactions; beams and brackets; friction in equilibrium; stability and toppling; stable, unstable and neutral equilibrium
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraph “The conditions for the equilibrium of the rigid body”; S. P. Timoshenko, J. M. Gere, Theory of Elastic Stability (McGraw-Hill, 1961), on Euler’s critical load; J. E. Gordon, Structures, or Why Things Don’t Fall Down (Penguin, 1978); the probe and its data are invented
c-ws: 400*g/4
c-pc: pi^2*70e9*(pi/64*(0.04^4-0.036^4))/1.2^2
c-fi: 400*(90+g)
c-p2: pi^2*70e9*(pi/64*(0.04^4-0.036^4))/2.4^2
---
## The tilted probe {#sonda}

In the lava desert to the south of {{colonia}} lies a surface probe, a module of 400 kg resting on four aluminium legs, launched from the mother ship in the years of the foundation to study the geysers. The probe is tilted: one of the legs is bent in the middle, like a crushed straw, and the other three are intact. Marta Kovač takes Kofi Asante there to show him what the statics of the previous modules can explain and what instead escapes it. The designers’ calculations, kept in the log of the probe, said that every leg should have borne many times the weight of the module.

## The model and its hypotheses {#ipotesi}

The statics of rigid bodies, the one used for beams, levers, ladders and cranes, rests on a few hypotheses. Bodies do not deform. Forces are applied at points or can be replaced by their resultant. Friction has a known maximum. Loads are applied slowly, without impacts. The constraint reactions are as many as the equations are enough to determine. Each hypothesis has a domain of validity, and the probe broke almost all of them.

## Four legs and three equations {#gambe}

For a body resting on vertical legs, the useful equations of equilibrium are three: the sum of the vertical forces and the torques with respect to two horizontal axes. With three legs there are three reactions, and the equations determine them. With four legs there are four reactions, and the equations cease to be enough. The statics of rigid bodies says that the four reactions must support the weight and cancel the torques, but leaves undetermined how they share it. This is why a four-legged table on an uneven floor wobbles: one leg stays off the floor, and the table rests now on three legs, now on three others. A three-legged stool, instead, always rests on all three, because through three points there always passes a plane.

In reality the sharing of the load among four legs depends on their deformation: the legs, slightly elastic, shorten under the load, and those that touch first shorten more and carry more. On the uneven ground of a lava flow, the designers of the probe were counting on a static load of about {{ws|0}} N per leg, a quarter of the weight; but a leg resting on a projection could carry much more by itself, up to half of the weight if the probe rested on only two opposite legs.

## The leg that bends {#eulero}

The metal of the bent leg is intact, without cracks or crushing: the aluminium withstood the compression. The leg bowed sideways, suddenly, like a thin rod pressed at its ends. It is the phenomenon of buckling, studied by Leonhard Euler in the eighteenth century. A slender rod, compressed along its own axis, stays straight until the load reaches a critical value; at that point the straight position becomes an unstable equilibrium, and any small imperfection makes a sideways bend grow until the rod gives way.

For a rod hinged at its ends, the critical load is

$$ P_\text{cr} = \frac{\pi^2 E I}{L^2} , $$

where $E$ is the elastic modulus of the material, $L$ the length of the rod and $I$ a geometrical quantity, the second moment of area of the cross-section, which measures how far the material is from the axis of the section. For the legs of the probe, aluminium tubes 1.2 m long, 4 cm in diameter and 2 mm thick, the critical load is about {{pc|0}} N. It is much less than the load that would be needed to crush the tube by compressing its metal, and it depends on the stiffness of aluminium and on the shape of the rod, regardless of the strength of the material.

The critical load exceeds the static load of a leg many times over, and this is why the designers were at ease. The landing, however, had been left out of their calculations.

## The sudden load {#improvviso}

The probe touched the ground at about 3 m/s and stopped in a few centimetres, while the legs and the ground were being deformed. To stop from 3 m/s in 5 cm requires an average deceleration of about 90 m/s², and the total force on the legs, to which the weight is added, rises to about {{fi|0}} N, more than ten times the weight. If that force had been divided among four legs, each would have carried less than half of the critical load. But the probe landed slightly tilted on an uneven flow, and for an instant a single leg received almost all the force of the impact. The load exceeded the critical one, and the leg buckled.

There is another consequence of sudden loads that statics does not see. A load placed all at once on an elastic structure, even without velocity, produces a maximum deformation double that which the same load would produce if placed slowly, because the structure, accelerated by the load, goes past the position of equilibrium before stopping. Statics describes the final position; for the moments of transition dynamics is needed.

## Friction without a fixed value {#attrito}

Marta adds a third limit, which concerns the ladder of the outpost and the slab beneath the arch. The coefficient of static friction is a convenient number, but it depends on the surfaces, on how clean they are, on temperature, on the presence of dust or moisture, and even on the time for which the surfaces have stayed in contact. The tables give ranges instead of values, and a ladder that holds on dry gravel may slip on the same gravel covered by the condensation from the geysers. For this reason Marta’s designs always provide a constraint that makes friction unnecessary: a stop at the foot of the ladder, a bracket beneath the slab.

## What remains valid {#valido}

The two conditions of equilibrium remain true in all cases: every body at rest has zero resultant and zero torque. What changes, outside the model of rigid bodies, is the possibility of solving the problem with those conditions alone. When the reactions are more than the equations, the deformations of the materials are needed; when the equilibrium may become unstable, its stability has to be studied; when the loads arrive all of a sudden, dynamics is needed. Kofi sums up the lesson in one sentence: statics says whether a body is in equilibrium, elasticity says how the loads are shared, stability says whether the equilibrium withstands a small disturbance.

## Check questions {#controllo}

::: esercizio The stool [base]
Why does a three-legged stool never wobble, even on an uneven floor?
>>> soluzione
Because through three points there always passes a plane: the three legs always touch the floor, and the three reactions are determined by the three equations of equilibrium.
:::

::: esercizio The longer leg [medio]
If the legs of the probe were twice as long, with the same tube, how would the critical load change?
>>> soluzione
The critical load is inversely proportional to the square of the length: it would be reduced to a quarter, about {{p2|0}} N.
:::

::: esercizio The sudden load [medio]
A crate of 50 kg is released from rest, from a negligible height, onto an elastic bracket that under the same crate placed with care sags by 4 mm. By how much does it sag at most?
>>> soluzione
By about 8 mm, twice the static sag, before oscillating around the position of equilibrium at 4 mm.
:::
