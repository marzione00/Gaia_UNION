---
id: m01
titolo: The threshold of sliding
sottotitolo: How a force is measured, what constraints do and why a crate stays at rest until the push exceeds a precise value, followed in the harbour warehouse
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: measuring forces; contact forces and field forces; constraint reactions; static friction and the threshold of sliding; kinetic friction; equilibrium condition
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “What it means to measure a force”, “Contact forces and field forces” and “Static and kinetic friction”; B. N. J. Persson, Sliding Friction: Physical Principles and Applications (Springer, 2000)
c-pc: 150*g
c-th: 0.55*150*g
c-dy: 0.45*150*g
c-dd: 0.55*150*g-0.45*150*g
c-phi: atan(0.55)*180/pi
c-fo: 0.55*150*g/sqrt(1+0.55^2)
c-fp: 0.55*150*g/(cos(pi/6)-0.55*sin(pi/6))
c-ft: 0.55*150*g/(cos(pi/6)+0.55*sin(pi/6))
c-ww: 0.3*150*g
---
## A crate that does not move {#cassa}

In the harbour warehouse of {{colonia}}, Farida Nazari has to shift a crate of steel pipes of 150 kilograms, resting on the floor of smooth basalt. She hooks a dynamometer to the handle and pulls, horizontally, increasing the force little by little. The dynamometer shows 200 newtons, then 400, then 600, and the crate stays motionless. At about 740 newtons the crate suddenly breaks away from the floor, slides forwards, and the pointer of the dynamometer falls to a little more than 600 newtons, where it stays as long as Farida goes on pulling at constant velocity.

The experiment lasts a few seconds and contains almost everything that this module wants to explain: how a force is measured, what the floor does to the crate, why the crate stays at rest while the push grows, what happens at the threshold and why, beyond the threshold, a smaller force is enough. Every answer uses Newton’s laws, applied to a body that touches other bodies.

## Measuring a force {#misura}

A force is measured in two ways. The first is dynamic: the force is applied to a known mass, the acceleration it produces is measured, and the second law gives the force as the product of the mass and the acceleration. The method is conceptually the most direct, but it requires an acceleration to be measured, and in practice it is little used.

The second method is static, and it is that of the dynamometer. The force to be measured is compared with a known force in a situation of equilibrium. Farida’s dynamometer contains a spring; the spring has been calibrated by hanging known masses from it, whose weight, on the planet, is the mass times {{g|2}} m/s². To every weight there corresponds an extension, and on the scale of the dynamometer every extension carries the corresponding force written beside it. When Farida pulls the crate, the spring stretches until its force balances Farida’s; the reading of the extension gives the force.

The static method is founded on the condition of equilibrium. A body is in equilibrium, in the sense of translation, when the resultant of the forces acting on it is zero: then, by the first law, the body stays at rest or moves with uniform straight-line motion. Equilibrium makes it possible to compare two forces as a balance compares two weights. If the spring of the dynamometer is still, the force of the hand on one side and that of the handle on the other are equal in magnitude.

The choice of the newton as the unit makes comparisons universal. A newton is the force that gives one kilogram an acceleration of one metre per second squared, and this definition holds on any planet. A dynamometer calibrated in newtons measures forces correctly everywhere; one calibrated in kilograms on Earth, instead, is wrong by a few per cent on {{pianeta}}, where a mass of one kilogram weighs about {{g|2}} N instead of the 9.81 on Earth.

## Contact forces and field forces {#contatto}

Four forces act on the crate, and it is best to divide them into two families. The weight is a field force: the planet attracts the crate even without touching it, and the force acts on every part of it, as if it were applied at the centre of mass. The other three are contact forces: the force of the dynamometer, which acts through the handle; the push of the floor perpendicular to the surface, the normal force; and the force of the floor parallel to the surface, friction. Contact forces act only where the crate touches another body.

The known field forces are few: gravity, which acts on everything that has mass, and electric and magnetic forces, which act on charges and currents. Contact forces are many, but on the scale of atoms they are reduced to electric forces between the atoms of the two surfaces, which repel one another when they are pressed together. The distinction between the two families has above all a practical use: when the free-body diagram of an object is drawn, we put in the field forces, almost always the weight alone, and then one or more contact forces for every body that touches it.

On {{pianeta}} the list of contact forces often includes the push of the air as well. The atmosphere is so dense that a moving object, even a slow one, undergoes an appreciable resistance, and the wind, even a moderate one, pushes hard on walls. For the crate at rest in the warehouse, however, the air acts in almost the same way on all its faces, and its effect is reduced to a small upward push, which the module neglects.

## The reactions of constraints {#vincoli}

The floor is a constraint: it prevents the crate from moving downwards, through the surface. A constraint exerts a force, the constraint reaction, which has a particular property: its value adapts itself to what is needed to respect the constraint. The normal force is exactly as large as is needed to prevent the crate from sinking into the floor, no more and no less.

For this reason the reaction of a constraint is found from the equations of motion, and never in advance. In the case of the crate at rest on a horizontal floor, pulled by a horizontal force, the vertical forces are only the weight and the normal force; the crate accelerates neither upwards nor downwards, so the normal force is equal to the weight, about {{pc|0}} N. If Farida pulled the handle upwards, a part of the weight would be supported by her force, and the normal force would decrease; if she pushed the crate downwards, the normal force would increase. The same holds for the most common constraints: a rail reacts to whatever pushes the trolley off the track, a hinge to whatever pulls the door away, a taut rope to whatever moves its ends apart.

An ideal constraint reacts only in the direction in which it prevents motion. A perfectly smooth floor would exert only the normal force, and the crate would slide under any horizontal push. Real floors also exert a force parallel to the surface, which opposes sliding: friction.

## Static friction and its threshold {#statico}

While Farida pulls with 200 newtons and the crate stays at rest, the resultant of the horizontal forces must be zero, because the crate does not accelerate. The floor therefore exerts on the crate a friction force of 200 newtons, opposite to the pull. With 400 newtons the friction is 400 newtons, with 600 it is 600. Static friction behaves like a constraint reaction: it takes the value needed to prevent sliding.

This capacity for adapting has a limit. Static friction can grow only up to a maximum value, proportional to the normal force:

$$ f_s \le \mu_s\,N . $$

The coefficient $\mu_s$, the coefficient of static friction, depends on the two surfaces in contact, on their state and on how clean they are. For the steel of the crate on the dry basalt of the warehouse it is about 0.55, and the threshold is $0.55 \times {{pc|0}}$, about {{th|0}} N. It is the value at which the crate broke away. Below the threshold the crate stays in equilibrium; at the threshold the equilibrium is broken.

A frequent mistake is to write $f_s = \mu_s N$ in every situation. The formula gives only the maximum value, the one that friction reaches at the moment of breakaway; before breakaway the friction is as large as the force it opposes, and may be much smaller. A crate at rest on a horizontal floor, with nobody pushing it, undergoes zero friction.

## Kinetic friction {#dinamico}

As soon as the crate slides, the friction changes its nature. It becomes kinetic friction, and its value stops adapting: it depends only on the normal force and on a second coefficient,

$$ f_d = \mu_d\,N . $$

For the same surfaces, $\mu_d$ is usually a little smaller than $\mu_s$. On the floor of the warehouse it is about 0.45, and the kinetic friction on the crate is about {{dy|0}} N. It is the reading of the dynamometer while Farida pulls at constant velocity: with the crate in uniform motion the resultant is zero again, and the pull equals the kinetic friction.

The difference between the two values, about {{dd|0}} N, explains the jerk at breakaway. At the instant at which the crate breaks away, Farida is still pulling with the force of the threshold, while the friction falls to its kinetic value: for a moment the resultant is positive, and the crate accelerates forwards. The same mechanism, repeated many times a second, produces the jerky motion of an object dragged slowly, the squeak of a door and the note of a bow on the string of a violin.

Kinetic friction, for many pairs of surfaces, varies little with the velocity of sliding, and is almost independent of the apparent area of contact: a crate resting on its wide side or on its narrow side, with the same weight, slides with the same force. The two rules are empirical and approximate, and other modules of the planet explore their limits.

## Pulling at an angle {#obliquo}

Farida knows from experience that a heavy crate is best moved by pulling it slightly upwards. The second law explains why. If the force of the rope makes an angle $\varphi$ above the horizontal, its vertical component partly supports the crate and reduces the normal force, and so the threshold of friction too. The horizontal component, meanwhile, is reduced only a little. By requiring the horizontal component to equal the threshold, we obtain the minimum force for breaking the crate away,

$$ F = \frac{\mu_s\,m g}{\cos\varphi + \mu_s \sin\varphi} . $$

The denominator is greatest when the tangent of the angle is $\mu_s$, that is for an angle of about {{phi|0}} degrees. At that angle the minimum force falls to about {{fo|0}} N, against the {{th|0}} N or so of the horizontal pull. With a rope inclined at 30 degrees the force is about {{ft|0}} N, almost the same.

The opposite effect concerns those who push the crate from behind, with their arms inclined downwards. The vertical component of the push presses the crate onto the floor, and raises the threshold. With a push inclined at 30 degrees below the horizontal, the force needed rises to about {{fp|0}} N, much more than is needed when pulling. For heavy work, in the harbour warehouse, people pull.

## Wet basalt {#bagnato}

In the stormy season, the salt water carried by the wind gets into the warehouse and covers the floor with a thin film. The water changes the contact between the surfaces, and the coefficient of friction of steel on wet basalt falls to about 0.3. The threshold falls accordingly, to about {{ww|0}} N: the same crate breaks away with a much smaller push, and, once moving, stops with more difficulty. For the harbour trolleys it is an advantage, for the feet of the dockers a danger, and the warehouse regulations prescribe grooved rubber soles on rainy days.

## What to take with you {#portare}

A force is measured by comparison with a known force, in equilibrium, or else through the acceleration it produces. Forces are divided into field forces, such as weight, and contact forces, such as the normal force, friction and tension. Constraints exert reactions that adapt themselves to what is needed to respect them, and their value is obtained from the equations of motion. Static friction is one of these reactions, and grows up to a threshold, $\mu_s N$; beyond the threshold the body slides and the friction becomes kinetic, with a fixed value, $\mu_d N$, usually smaller.

To go further into the threshold and the squeak of stick-slip sliding, read the paragraph of the book [“Real friction: model, threshold and limits”](unit:physics-07#s-2-10).

## Check questions {#controllo}

::: esercizio Half-way to moving [base]
Farida pulls the 150 kg crate with 500 N, horizontally, and the crate stays at rest. How large is the friction? How large would it be if Farida pulled with 800 N?
>>> soluzione
With 500 N the crate is in equilibrium and the static friction is 500 N. With 800 N the threshold of about {{th|0}} N is exceeded: the crate slides, and the friction becomes kinetic, about {{dy|0}} N.
:::

::: esercizio The coefficient from the dynamometer [base]
A box of 20 kg, dragged at constant velocity along the warehouse floor, requires a horizontal pull of 81 N. What is the coefficient of kinetic friction?
>>> soluzione
$\mu_d = 81/(20 \times {{g|2}}) \approx 0.45$, the same value as for the crate of pipes, as it must be for the same surfaces.
:::

::: esercizio The constraint of the shelf [medio]
A book of 2 kg rests on a horizontal shelf, and a hand presses it downwards with 10 N. What is the normal force of the shelf? What is it if the hand, instead, pulls it upwards with 10 N?
>>> soluzione
In the first case $N = 2 \times {{g|2}} + 10 \approx 28.1$ N; in the second $N = 2 \times {{g|2}} - 10 \approx 8.1$ N. The reaction of the constraint adapts itself to the other forces.
:::
