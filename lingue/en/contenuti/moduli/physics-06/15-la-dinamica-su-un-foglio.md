---
id: m15
titolo: Dynamics on one sheet
sottotitolo: The three laws, the recurring forces and the method of solution summed up on the laminated sheet that the workshop hangs beside the bench
tipo: sintesi
livello: base
minuti: 20
luogo: base
concetti: force as interaction; force as a vector and resultant; first law and inertia; second law of dynamics; third law and interaction pairs; weight and mass; normal force; static and kinetic friction; tension of strings and ropes; elastic force and Hooke's law; free-body diagram; strategy for solving a dynamics problem
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraphs “Summary” and “Typical mistakes to recognise”; worksheet of the workshop of {{colonia}}
c-p70: 70*g
c-p1: g
c-gp: gRel*100
---
## The sheet beside the bench {#foglio}

In the workshop of {{colonia}}, beside the assembly bench, hangs a laminated sheet, by now stained with grease, which Yusuf Demir wrote for the apprentices. It gathers on one page what is needed to tackle a problem about forces: the three laws, the forces that recur most often, the method, the mistakes to avoid. The module reproduces it with a few comments.

## The three laws {#leggi}

**First law.** A body on which the resultant of the forces is zero stays at rest or moves with uniform straight-line motion. The law defines inertial reference frames, those in which it holds. The ground of the planet is inertial to an excellent approximation for almost all the jobs of the workshop.

**Second law.** The resultant of the forces on a body is equal to the product of the mass and the acceleration: $\vec F = m\,\vec a$. It is an equality between vectors, and has to be written component by component. The mass that appears here measures the resistance of the body to changing its velocity.

**Third law.** If a body A exerts a force on a body B, body B exerts on A a force of equal magnitude, on the same line, in the opposite direction. The two forces of the pair act on different bodies, and for this reason they are never added together.

## The recurring forces {#forze}

**Weight.** The force with which the planet attracts a body: $P = m g$, vertical, downwards. On {{pianeta}} it is about {{p1|2}} N for every kilogram, and a person of 70 kg weighs about {{p70|0}} N. The mass is the same on every planet; the weight changes with $g$.

**Normal force.** The perpendicular force with which a surface pushes a body resting on it. It takes the value needed to prevent the body from penetrating the surface, and for this reason it is equal to the weight only in particular cases: a horizontal plane, no other vertical force, no vertical acceleration.

**Friction.** The force parallel to the surface that opposes sliding. Static friction takes any value up to a maximum $\mu_s N$; kinetic friction is $\mu_d N$, usually a little less than the static maximum.

**Tension.** The force with which a taut string pulls the bodies at its ends, always along the string. For a light string, the tension is equal at every point, even when the string passes over a light, smooth pulley.

**Elastic force.** The force of a deformed spring, proportional to the deformation and opposite to it: $F = -k\,x$. It holds within the elastic limit of the spring.

## The method in six lines {#metodo}

1. Choose the body, or the system of bodies, to be studied.
2. Draw the free-body diagram, with all the forces on the body and only those.
3. Choose the axes, one along the expected acceleration when it is known.
4. Split the oblique forces and write the second law for every axis.
5. Solve the system of equations.
6. Check units, signs, orders of magnitude and limiting cases.

## The most common mistakes {#errori}

The sheet lists five of them, each connected with an episode of the workshop.

- Adding the two forces of an interaction pair, which act on different bodies.
- Adding to the diagram a force of motion, as if motion needed a continuous push to go on.
- Considering the normal force always equal to the weight, even on a ramp or in a lift.
- Forgetting the component of the weight along an inclined plane, the mistake that cost the cable of the transporter.
- Using kinetic friction for a body at rest, or the maximum value of static friction when a smaller value is enough.

## Numbers to keep in mind {#numeri}

The workshop sheet gives in a box the values that come up most often in the calculations of the planet. The acceleration of gravity is {{g|2}} m/s², about {{gp|0}} per cent of the Earth’s. The friction coefficients measured by the pupils with the aluminium sledge are about 0.6 at rest and 0.5 in motion on compact sand, about 0.7 and 0.6 on smooth rock. The rolling resistance of the rovers’ wheels, on compact gravel, is about 5 per cent of the weight. The pressure of the air, about {{pBar|3}} bar, makes the push of the wind on small, slow bodies almost negligible. Every number in the box is accompanied by the module in which it was measured, because those who use it must know where it comes from and with what uncertainty.

## Check questions {#controllo}

::: esercizio The sheet to be completed [base]
Complete the sentences. On a body at rest on a horizontal table, the normal force is equal... On a body sliding at constant velocity on a floor, the friction force is equal... In a lift going up at constant velocity, the apparent weight is equal...
>>> soluzione
To the weight of the body, if no other vertical force acts. To the force that pushes it, because the resultant is zero. To the weight, because the acceleration is zero.
:::

::: esercizio True or false [base]
For each statement, say whether it is true or false and correct the false ones. (a) A moving body always has a force that pushes it in the direction of motion. (b) The mass of a body is the same on every planet. (c) The normal force is a reaction to the weight in the sense of the third law. (d) Static friction is always $\mu_s N$.
>>> soluzione
(a) False: in the absence of forces, the motion goes on uniformly. (b) True. (c) False: the reaction to the weight is the attraction that the body exerts on the planet. (d) False: $\mu_s N$ is the maximum value, and static friction takes the value needed for equilibrium, up to that maximum.
:::

::: esercizio Checking the limiting cases [medio]
The formula for the acceleration of a body sliding down an inclined plane with friction is $a = g(\sin\theta - \mu_d \cos\theta)$. Check it in the cases $\theta = 90^\circ$ and $\mu_d = 0$.
>>> soluzione
With $\theta = 90^\circ$ we obtain $a = g$: the body falls freely along a vertical wall, without a normal force and therefore without friction. With $\mu_d = 0$ we obtain $a = g \sin\theta$, Galileo’s smooth inclined plane.
:::
