---
unit: physics-06
titolo: Forces and Newton’s laws
sottotitolo: From the description of motion to its causes
volume: Physics volume
fonte: Dispensa di fisica, sections 2.1-2.6
---

## Before you start {#apertura}

On this planet the wind blows for weeks across the salt flats, and the explorers travel by land yacht: light frames on three wheels, with a rigid sail. Anyone who drives a yacht soon learns some practical rules. When a gust arrives, the yacht leaps forward; when the wind stays constant, the yacht accelerates less and less and in the end proceeds at an almost constant velocity; a yacht loaded with instruments responds to the same gust more slowly than an empty one. To brake it is necessary to push against the ground, and a sharp braking throws forward anyone who is not strapped to the seat.

These observations are the material of dynamics. In the chapters on kinematics motion was described: position, velocity and acceleration as functions of time. Here we ask why the velocity changes, and we answer with three laws formulated by Isaac Newton in 1687, which still allow us to design bridges, satellites and land yachts.

::: obiettivi
- recognise a force as an interaction between two bodies and always name its agent;
- state the three laws of dynamics and their domain of validity;
- use the second law in vector form and by components;
- distinguish mass from weight, and recognise weight, normal reaction, tension and elastic force;
- build a correct free-body diagram and translate it into equations;
- solve problems with connected bodies, pulleys and lifts;
- recognise the most frequent misconceptions about force and motion.
:::

The chapter assumes calculation with vectors and their components ([chapter on vectors](unit:physics-02)) and the description of motion with constant acceleration ([uniformly accelerated motion](unit:physics-04)). Friction, constraints and inclined planes are treated in the next chapter, [Friction and constraints](unit:physics-07); momentum and collisions in the chapter [Momentum and collisions](unit:physics-09).

## From description to cause {#causa}

In kinematics an acceleration was a given: a number, or a vector, that says how the velocity changes. In dynamics the acceleration becomes a clue. If the velocity of a body changes, in magnitude or in direction, something in the environment is acting on it: the road, the air, a rope, a spring, the Earth, another body. The word **force** is the language with which we describe these actions quantitatively.

This point of view corrects a very widespread idea, which historians call the *impetus conception*: force would be something that a body receives, carries with it and uses up during the motion, like fuel in a tank. According to this idea a kicked ball moves because it still contains some of the force of the foot, and it stops when it has used it up. The idea is intuitive, because in everyday experience objects really do stop when we stop pushing them. Newton’s mechanics replaces it with a more precise statement: a force is necessary to **change** the velocity; to **keep** it constant no resultant force is needed. The ball stops because friction with the grass and air resistance are acting, and these are true forces, exerted by definite bodies.

::: quotidiano Why we lean forward in a car during braking
When the car slows down, the seat and the belt exert forces on the passenger’s body and reduce its velocity. The body tends to keep the motion it had; without a belt it would carry on forwards with respect to the cabin. The feeling of being pushed forward is an effect of the inertia of the body and of the constraint that slows it down; no body exerts a forward force on the passenger.
:::

Newtonian dynamics rests on three laws. The first says what happens when the sum of the forces is zero; the second links the sum of the forces to the acceleration; the third states that forces always arise in pairs, because they are interactions between two bodies. Before stating them it is worth going briefly over how this formulation was reached, because words that are familiar today, such as force, mass and inertia, acquired a precise meaning only after centuries of discussion.

## How the idea of force has changed {#storia}

::: storia From natural motion to impetus
In Aristotle’s physics (4th century BC) terrestrial motions were of two kinds. Natural motion took every body towards its proper place: heavy things downwards, fire upwards. Violent motion, like that of a thrown stone, instead required an agent to maintain it. The system was consistent with the available observations, but left a difficulty open: what pushes the stone after it has left the hand? In the 6th century John Philoponus proposed that the thrower transmitted an incorporeal motive force to the body; in the 14th century John Buridan developed the idea of *impetus*, a quality acquired by the body and proportional to the quantity of matter and to the velocity. Impetus was a step towards the concept of momentum, but it remained tied to the idea that motion needs a cause to accompany it.
:::

::: figura linea-tempo
{"w":720,"h":175,"items":[{"t":"line","p":[30,92,695,92],"c":"muted","w":2},{"t":"line","p":[65,84,65,100],"c":"ax","w":2},{"t":"text","p":[65,74],"s":"4th c. BC","c":"muted","size":12},{"t":"text","p":[65,120],"s":"Aristotle","size":14},{"t":"text","p":[65,140],"s":"natural motions","c":"muted","size":12},{"t":"line","p":[185,84,185,100],"c":"ax","w":2},{"t":"text","p":[185,74],"s":"6th c.","c":"muted","size":12},{"t":"text","p":[185,120],"s":"Philoponus","size":14},{"t":"text","p":[185,140],"s":"impressed force","c":"muted","size":12},{"t":"line","p":[305,84,305,100],"c":"ax","w":2},{"t":"text","p":[305,74],"s":"14th c.","c":"muted","size":12},{"t":"text","p":[305,120],"s":"Buridan","size":14},{"t":"text","p":[305,140],"s":"impetus","c":"muted","size":12},{"t":"line","p":[430,84,430,100],"c":"force2","w":2},{"t":"text","p":[430,74],"s":"1638","c":"muted","size":12},{"t":"text","p":[430,120],"s":"Galileo","size":14},{"t":"text","p":[430,140],"s":"inertia","c":"muted","size":12},{"t":"line","p":[550,84,550,100],"c":"force2","w":2},{"t":"text","p":[550,74],"s":"1678","c":"muted","size":12},{"t":"text","p":[550,120],"s":"Hooke","size":14},{"t":"text","p":[550,140],"s":"elastic force","c":"muted","size":12},{"t":"line","p":[665,84,665,100],"c":"force","w":3},{"t":"text","p":[665,74],"s":"1687","c":"muted","size":12},{"t":"text","p":[665,120],"s":"Newton","size":14},{"t":"text","p":[665,140],"s":"three laws","c":"muted","size":12}]}
---
Some stages in the history of the idea of force. The distances along the line are indicative: the first three stages cover almost two millennia, the last three half a century.
:::

::: storia Galileo and Newton
Galileo Galilei, in the *Discorsi e dimostrazioni matematiche intorno a due nuove scienze* (1638), studied motion along inclined planes and reached a decisive conclusion: if impediments are removed, a body moving on a horizontal plane keeps its motion. Newton gathered these results in the *Philosophiae Naturalis Principia Mathematica* (1687), where he stated three *leges motus*, laws of motion, valid for bodies on the Earth and for the planets in the sky. The first law, in Latin, reads: *Corpus omne perseverare in statu suo quiescendi vel movendi uniformiter in directum, nisi quatenus a viribus impressis cogitur statum illum mutare*, that is, every body perseveres in its state of rest or of uniform motion in a straight line, unless it is compelled to change that state by impressed forces.
:::

The formulation of the *Principia* differs from the notation $\sum\vect F=m\vect a$ of modern textbooks. Newton stated the second law as a proportionality between the *change of motion* and the impressed motive force, and used it within a geometric treatment: *Mutationem motus proportionalem esse vi motrici impressae, et fieri secundum lineam rectam qua vis illa imprimitur*. The vector form that we shall use is a later reformulation, made possible by the development of differential calculus and of the language of components in the eighteenth century. Distinguishing the historical text from the modern presentation avoids attributing to Newton formulas in the meaning they have today.

The notion of mass, too, became precise slowly. In experimental practice people learned to distinguish mass, which measures the resistance of a body to changes in velocity, from weight, which is the force with which the Earth attracts it. In this chapter we shall use the equivalence between inertial mass and gravitational mass as an experimental fact; its deep interpretation belongs to general relativity, which we do not address here.

## System, environment and interactions {#sistema}

Before writing an equation we must decide **what** we are studying. The chosen object or set of objects is called the **system**; everything left outside is the **environment**. An external force represents an interaction between system and environment; an internal force, an interaction between two parts of the system.

The choice of system does not change the physics, it changes which forces appear in the equations. Let us consider a land yacht towing a trailer with a bar. If the system is the trailer alone, the force of the bar is external and appears in the equation of motion of the trailer. If the system is the yacht and trailer together, the same force becomes internal: the bar pulls the trailer forwards and the yacht backwards, and in the sum of the forces on the whole the two actions cancel. What remains external is the thrust of the wind on the sail, the weight, the forces of the ground on the wheels.

::: definizione Force
A **force** is a vector quantity that describes the action of one body on another. It has a magnitude, measured in newtons (N), a direction, a sense and a point of application. Every force has an **agent**, the body that exerts it, and a **receiver**, the body that is subjected to it.
:::

::: metodo Every force must have an agent
A real force can always be named by saying who acts on whom: force of the Earth on the book, force of the table on the book, force of the rope on the block. Expressions such as “force of motion”, “force of inertia” or “force that carries the ball forward” indicate no agent and usually hide a mistake. Asking which object exerts a force is the most effective consistency check in dynamics.
:::

### Contact forces and forces at a distance {#contatto-distanza}

Some forces require contact between the bodies: the push of a hand, the tension of a rope, friction, the reaction of a table, air resistance. Others act at a distance: weight, the force between two magnets, the force between two electric charges. The distinction is useful in practice, but modern physics shows that all known forces derive from four **fundamental interactions**: gravitational, electromagnetic, strong nuclear and weak nuclear.

The contact forces of everyday life are, at the microscopic level, electromagnetic interactions between the electrons and the nuclei of the atoms of the two surfaces. When a book rests on a table, the atoms of the table deform by a tiny amount and repel those of the book. The macroscopic model ignores these details and replaces the whole set of interactions with a single force, the normal reaction. It is an example of what physics does continually: choosing the level of description suited to the question.

| Interaction | Acts on | Examples in the chapter |
|---|---|---|
| gravitational | all bodies with mass | weight, Earth-apple attraction |
| electromagnetic | electric charges and currents | normal, tension, friction, elastic force |
| strong nuclear | nuclei and the particles that make them up | none: it acts at scales of $10^{-15}\un{m}$ |
| weak nuclear | elementary particles | none: responsible for some radioactive decays |

## Force as a vector {#vettore}

A force is measured with a **dynamometer**: a calibrated spring that stretches in proportion to the applied force, as we shall see with [Hooke’s law](#elastica). Experiments with two or more dynamometers show that forces combine as vectors: the effect of several forces applied to the same body is equal to the effect of a single force, the **resultant**, obtained with the parallelogram rule.

$$
\vect F_{\mathrm{res}}=\sum_i \vect F_i=\vect F_1+\vect F_2+\dots+\vect F_n
$$

This property is called the **principle of superposition** of forces. It is an experimental fact, verified with great precision for the forces of mechanics; the definition of force by itself does not imply it. In a Cartesian plane the sum is carried out component by component:

$$
F_{\mathrm{res},x}=\sum_i F_{i,x},\qquad F_{\mathrm{res},y}=\sum_i F_{i,y},\qquad F_{\mathrm{res}}=\sqrt{F_{\mathrm{res},x}^{2}+F_{\mathrm{res},y}^{2}}.
$$

::: figura somma-forze
{"w":560,"h":300,"items":[{"t":"arrow","p":[100,235,500,235],"c":"muted","w":1.4,"head":9},{"t":"text","p":[505,252],"s":"x","c":"muted","size":13},{"t":"arrow","p":[120,255,120,40],"c":"muted","w":1.4,"head":9},{"t":"text","p":[132,48],"s":"y","c":"muted","size":13},{"t":"line","p":[320,235,395,105.1],"c":"muted","dash":true},{"t":"line","p":[195,105.1,395,105.1],"c":"muted","dash":true},{"t":"line","p":[395,105.1,395,235],"c":"force3","dash":true,"w":1.6},{"t":"text","p":[412,175],"s":"R","sub":"y","c":"force3","v":true},{"t":"text","p":[365,256],"s":"R","sub":"x","c":"force3","v":true},{"t":"arrow","p":[120,235,320,235],"c":"force2","s":"F","sub":"1","off":[-40,22]},{"t":"arrow","p":[120,235,195,105.1],"c":"force2","s":"F","sub":"2","off":[-26,-2]},{"t":"arrow","p":[120,235,395,105.1],"c":"force","s":"R","off":[16,-6]},{"t":"arc","p":[120,235],"r":34,"a":[0,60],"s":"60°","c":"muted"}]}
---
Two forces applied to the same point, $F_1=20\un{N}$ along $x$ and $F_2=15\un{N}$ inclined at $60^\circ$, and their resultant $\vect R$ constructed with the parallelogram rule. The green lines show the components of $\vect R$.
:::

::: esempio Resultant of two oblique forces
On a cart of mass $m=5.0\un{kg}$, resting on a frictionless horizontal plane, two horizontal forces are acting: $F_1=20\un{N}$ along the $x$ axis and $F_2=15\un{N}$ at $60^\circ$ from the $x$ axis (previous figure). Let us calculate the resultant.

The components are $F_{1x}=20\un{N}$, $F_{1y}=0$, $F_{2x}=15\cos 60^\circ=7.5\un{N}$, $F_{2y}=15\sin 60^\circ\approx 12.99\un{N}$. Adding:

$$
R_x=27.5\un{N},\qquad R_y\approx 12.99\un{N},\qquad R=\sqrt{27.5^2+12.99^2}\approx 30.4\un{N}.
$$

The resultant forms with the $x$ axis the angle $\theta=\arctan(12.99/27.5)\approx 25.3^\circ$. By the second law, which we shall see shortly, the acceleration of the cart has the same direction and magnitude $a=R/m\approx 6.08\un{m/s^2}$.
:::

::: errore Adding the magnitudes
Two forces of $20\un{N}$ and $15\un{N}$ do not in general give a resultant of $35\un{N}$. The value $35\un{N}$ is obtained only if the forces are parallel and have the same sense; if they are opposite the resultant is $5\un{N}$; in all other cases it lies between these two values and is calculated with the components.
:::

## First law: inertia {#primo-principio}

::: legge First law of dynamics (principle of inertia)
In an inertial reference frame, a body on which the resultant of the forces is zero remains at rest or moves in uniform straight-line motion.
$$
\sum\vect F=\vect 0\quad\Longleftrightarrow\quad \vect v=\text{constant}.
$$
:::

The statement includes two situations that intuition tends to separate: rest and uniform straight-line motion. For dynamics they are the same state, because in both the velocity is constant. A stationary land yacht and a yacht gliding at constant velocity over a perfectly smooth plain, without wind, are in the same condition: no resultant force acts on them.

### Galileo’s thought experiment {#galileo}

Galileo reached this conclusion by reasoning about inclined planes. A sphere left to roll down a plane climbs a second plane almost to the starting height; the small difference is due to friction. If the slope of the second plane is reduced, the sphere covers a longer stretch to reach the same height. If the second plane becomes horizontal, the sphere can never reach the initial height and, in the absence of friction, should go on indefinitely.

::: figura galileo
{"w":720,"h":260,"items":[{"t":"line","p":[30,62,700,62],"c":"muted","dash":true,"w":1.2},{"t":"text","p":[690,52],"s":"starting height","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[40,62],[240,212]],"c":"ax","w":2.4},{"t":"poly","pts":[[240,212],[330,62]],"c":"force2","w":2},{"t":"poly","pts":[[240,212],[430,62]],"c":"force2","w":2},{"t":"poly","pts":[[240,212],[620,62]],"c":"force2","w":2},{"t":"arrow","p":[240,212,700,212],"c":"force","w":2.4},{"t":"text","p":[600,236],"s":"horizontal plane: the motion continues","c":"force","size":13},{"t":"circle","p":[52,56,10],"c":"accent"},{"t":"circle","p":[330,56,7],"c":"muted"},{"t":"circle","p":[430,56,7],"c":"muted"},{"t":"circle","p":[620,56,7],"c":"muted"},{"t":"text","p":[110,170],"s":"descent","c":"muted","size":12}]}
---
Galileo’s thought experiment. On planes of ever smaller slope the sphere covers ever longer stretches to return to the starting height; on a horizontal plane, without friction, it would have no reason to stop.
:::

Galileo’s argument is a **thought experiment**: no real plane is free of friction. Its value lies in the extrapolation from a series of real experiments towards a limiting situation. Today we can come close to that situation with an air track, on which a glider floats on a thin layer of air and runs the entire length of the track while slowing down very little.

### Inertial reference frames {#inerziali}

The first law also does something else, which is often overlooked: it **defines** the reference frames in which the laws of dynamics hold. A reference frame is **inertial** if in it an isolated body, far from every other body, does not accelerate. Every frame that moves in uniform straight-line motion with respect to an inertial frame is itself inertial; a frame that accelerates with respect to it is not.

On a bus that is braking, a bottle standing on the floor slides forward without any body pushing it. For an observer on the ground the explanation is simple: the bottle keeps its velocity while the bus slows down beneath it. For a seated passenger, who uses the bus as a reference, the bottle accelerates without any force: the braking bus is a non-inertial frame, and there the first law does not hold in the form stated.

::: approfondimento How inertial is the Earth?
The Earth rotates on itself, so a frame fixed to the ground is strictly speaking non-inertial. We can estimate by how much. A point on the equator describes a circle of radius $R\approx 6.378\times10^{6}\un{m}$ with angular velocity $\omega\approx 7.292\times10^{-5}\un{rad/s}$, so it has a centripetal acceleration
$$
a_c=\omega^{2}R\approx\left(7.292\times10^{-5}\right)^{2}\cdot 6.378\times10^{6}\approx 0.034\un{m/s^2},
$$
about $0.35\%$ of the acceleration of gravity. For a laboratory experiment that lasts a few seconds the effect is negligible, and we treat the ground as an inertial frame. It becomes visible instead in motions that last hours or extend over great distances: the rotation of the plane of oscillation of Foucault’s pendulum, the deflection of the great air and sea currents, the trajectory of long-range projectiles.
:::

::: esempio An ice hockey puck
An ice hockey puck slides over the ice at $12\un{m/s}$. During the stretch in which friction and air resistance are negligible, which forces act on the puck and what happens to its velocity?

The puck is subject to its weight, downwards, and to the normal reaction of the ice, upwards. The puck does not accelerate vertically, so the two forces have the same magnitude and the resultant is zero. By the first law the velocity stays constant: $12\un{m/s}$, in the same direction. No forward force is needed to maintain the motion. In reality the puck slows down gradually, and the slowing down measures precisely the friction with the ice.
:::

::: errore A force is needed to maintain motion
This is the oldest and most stubborn mistake in mechanics. A body moving at constant velocity has no need of a forward force; if we push it with a constant force and the velocity stays constant, it means that another force, usually friction, balances our push. The resultant is zero in both cases.
:::

## Second law: force, mass and acceleration {#secondo-principio}

The first law says what happens when the resultant is zero. The second says what happens when it is not.

::: legge Second law of dynamics
In an inertial reference frame, the acceleration of a body of constant mass $m$ is proportional to the resultant of the forces acting on it, and has the same direction and the same sense:
$$
\sum\vect F=m\,\vect a.
$$
:::

Three observations are essential for using this equation well.

1. On the left there is the **resultant** of all the external forces, and never a single force. A very intense force can produce zero acceleration, if other forces balance it.
2. The equation is a **vector** equation: the acceleration has the direction and sense of the resultant, which can be different from those of the velocity. A body that moves to the right and is braking has a resultant to the left.
3. The mass $m$ is a property of the body and measures its **inertia**, that is, its resistance to changes in velocity: for the same resultant, a body of double mass acquires half the acceleration.

### The newton {#newton}

In the International System the unit of force is derived from the second law. One **newton** is the force that gives a body of mass $1\un{kg}$ an acceleration of $1\un{m/s^2}$:

$$
1\un{N}=1\un{kg}\cdot 1\un{m/s^2}=1\un{kg\,m\,s^{-2}}.
$$

To get an idea: at the Earth’s surface an apple of about $100\un{g}$ weighs about $1\un{N}$, and a person of $70\un{kg}$ weighs about $690\un{N}$.

::: figura grafico-a-f
{"w":560,"h":330,"items":[{"t":"axes","o":[70,280],"x":[420,"F (N)"],"y":[250,"a (m/s²)"],"sx":30,"sy":18,"xt":[[4,"4"],[8,"8"],[12,"12"]],"yt":[[4,"4"],[8,"8"],[12,"12"]]},{"t":"plot","o":[70,280],"sx":30,"sy":18,"pts":[[0,0],[12,12]],"c":"force","s":"m = 1 kg"},{"t":"plot","o":[70,280],"sx":30,"sy":18,"pts":[[0,0],[12,6]],"c":"force2","s":"m = 2 kg"},{"t":"plot","o":[70,280],"sx":30,"sy":18,"pts":[[0,0],[12,3]],"c":"force3","s":"m = 4 kg"}]}
---
Acceleration as a function of the resultant for three different masses. Each straight line passes through the origin and has slope $1/m$: doubling the mass halves the acceleration produced by the same force.
:::

### Components and independent directions {#componenti}

In a plane the vector equation is equivalent to two scalar equations, one for each axis:

$$
\sum F_x=m\,a_x,\qquad \sum F_y=m\,a_y.
$$

The two directions are treated separately. This allows us to have, in the same problem, equilibrium along one axis and acceleration along the other: a land yacht accelerating across the plain has $a_y=0$ vertically, where weight and ground reactions balance, and $a_x\neq0$ horizontally, where the thrust of the wind exceeds the resistance.

::: esempio The braking of a car
A car of mass $m=1200\un{kg}$ travels at $25\un{m/s}$ (that is, $90\un{km/h}$) and stops with constant acceleration in $5.0\un{s}$. Let us calculate the resultant force and the braking distance.

We choose the $x$ axis in the direction of motion. The acceleration is
$$
a=\frac{\Delta v}{\Delta t}=\frac{0-25}{5.0}=-5.0\un{m/s^2}.
$$
By the second law the horizontal resultant is
$$
F_x=m\,a=1200\cdot(-5.0)=-6.0\times10^{3}\un{N},
$$
that is, $6000\un{N}$ directed backwards: it is the friction force that the road exerts on the braked tyres. The braking distance, using the formulas of uniformly accelerated motion, is
$$
d=\frac{v_0^{2}}{2|a|}=\frac{25^{2}}{2\cdot5.0}=62.5\un{m}.
$$
The negative sign of $a$ and of $F_x$ indicates only that the force is directed opposite to the sense chosen as positive.
:::

### Mass and momentum {#quantita-di-moto}

For a particle we define the **momentum** $\vect p=m\vect v$. If the mass is constant, the derivative of $\vect p$ with respect to time is $m\vect a$, and the second law can be written

$$
\sum\vect F=\frac{\dd\vect p}{\dd t}.
$$

This is the form closest to Newton’s own statement, which spoke of change of motion. Over a finite interval $\Delta t$ it becomes

$$
\sum\vect F_{\mathrm{avg}}=\frac{\Delta\vect p}{\Delta t},
$$

which is the form used when the data come from sensors sampled at regular intervals, for example from the accelerometer of a smartphone. The quantity $\sum\vect F\,\Delta t$ is called the **impulse** and will be the starting point of the chapter on [momentum](unit:physics-09).

::: nota Variable mass
The form $\sum\vect F=\dd\vect p/\dd t$ holds for a system in which the same particles are followed all the time. For a rocket, which loses mass by expelling gas, we must also take into account the momentum carried away by the gases, in addition to that of the vehicle. The rocket problem is treated in the chapter on momentum.
:::

::: quotidiano Weighing an astronaut in orbit
On the International Space Station an ordinary balance is useless: astronauts and objects are in free fall together with the station and do not press on any pan. To measure body mass a device called SLAMMD (*Space Linear Acceleration Mass Measurement Device*) is used: two springs apply a known force to the astronaut, the device measures the resulting acceleration and calculates the mass with the second law, $m=F/a$. It is a direct application of the definition of mass as a measure of inertia.
:::

::: approfondimento Inertial mass and gravitational mass
Mass appears in two different laws. In the second law it measures how much a body resists changes in velocity: it is the **inertial mass**. In the law of gravitation, and therefore in weight, it measures how strongly the body is attracted by the Earth: it is the **gravitational mass**. There is no logical reason why the two should coincide; the fact that they are proportional, with the same constant for all materials, is an experimental result. It follows that all bodies, in the absence of air, fall with the same acceleration $g$: if the gravitational mass doubles the weight doubles, but the inertial mass that opposes the acceleration doubles as well. The experimental tests of this equivalence have been repeated with increasing precision from the seventeenth century to the present day, and Einstein made it the starting point of general relativity.
:::

::: approfondimento A circular definition?
The second law seems to define force through mass and mass through force. The circle is broken by an operational procedure, proposed by Ernst Mach in the nineteenth century: two isolated bodies are made to interact and their accelerations are measured. The ratio of the masses is defined as the inverse ratio of the magnitudes of the accelerations, $m_1/m_2=a_2/a_1$; once a standard body of mass $1\un{kg}$ has been chosen, every other mass is determined. At that point force is defined by $\vect F=m\vect a$, and the physical content of the second law lies in the fact that, for the known interactions, the force depends on the situation (distance, deformation of a spring, relative velocity in the air) in a simple and reproducible way.
:::

::: errore Force has the direction of the velocity
The second law links force to acceleration; the velocity does not enter it. A stone thrown upwards has zero velocity at the highest point of its trajectory and yet is subject to its weight, directed downwards; a car taking a bend at constant speed has a resultant directed towards the centre of the bend, perpendicular to the velocity.
:::

## Third law: interactions are mutual {#terzo-principio}

::: legge Third law of dynamics (principle of action and reaction)
If a body $A$ exerts a force on a body $B$, then $B$ exerts on $A$ a force with the same magnitude, the same direction and the opposite sense:
$$
\vect F_{A\to B}=-\,\vect F_{B\to A}.
$$
:::

The third law states that every force is the result of an **interaction** between two bodies, and that every interaction shows itself as a pair of forces. In Newton’s language: *actioni contrariam semper et aequalem esse reactionem*, to every action there always corresponds an equal and opposite reaction.

The two forces of the pair have three characteristics that are worth remembering together:

- they act on **different bodies**, one on $A$ and one on $B$;
- they are of the **same nature**: if one is gravitational so is the other, if one is a contact force so is the other;
- they exist **at the same time**: neither of them comes first and causes the other.

Since they act on different bodies, the two forces of a pair **do not cancel** in the diagram of a single body. They cancel only when both bodies are part of the system being studied and their equations are added.

::: figura terra-mela
{"w":560,"h":290,"items":[{"t":"circle","p":[280,560,330],"c":"muted"},{"t":"text","p":[280,268],"s":"Earth","size":15},{"t":"circle","p":[280,70,15],"c":"force4"},{"t":"text","p":[316,62],"s":"apple","size":14,"a":"start"},{"t":"arrow","p":[280,86,280,170],"c":"force","s":"F","sub":"Earth→apple","off":[14,-30],"a":"start"},{"t":"arrow","p":[280,230,280,180],"c":"force2","s":"F","sub":"apple→Earth","off":[14,40],"a":"start"},{"t":"text","p":[60,150],"s":"same magnitude","c":"muted","size":13,"a":"start"},{"t":"text","p":[60,170],"s":"opposite sense","c":"muted","size":13,"a":"start"},{"t":"text","p":[60,190],"s":"different bodies","c":"muted","size":13,"a":"start"}]}
---
The Earth attracts the apple and the apple attracts the Earth with a force of the same magnitude. The two forces act on different bodies; the effects are very different because the masses are very different.
:::

::: esempio Why the Earth does not fall towards the apple
An apple of $0.20\un{kg}$ falls from a tree. The Earth attracts it with a force $F=mg=0.20\cdot 9.81\approx1.96\un{N}$; by the third law the apple attracts the Earth with a force of $1.96\un{N}$ directed upwards. The acceleration of the Earth, of mass $M\approx5.97\times10^{24}\un{kg}$, is
$$
a_{T}=\frac{F}{M}\approx\frac{1.96}{5.97\times10^{24}}\approx 3.3\times10^{-25}\un{m/s^2},
$$
a value that no instrument can measure. The forces are equal; the accelerations are not, because the same force acts on enormously different masses.
:::

::: quotidiano Walking, swimming, taking off
To walk we push the ground backwards with the foot; the ground exerts on the foot a friction force directed forwards, and it is this external force that accelerates us. On very smooth ice the available friction force is small and it becomes difficult to set off or to change direction. In the same way a swimmer pushes the water backwards and the water pushes the swimmer forwards; a propeller pushes the air and the air pushes the aeroplane; a rocket pushes the exhaust gases downwards and the gases push the rocket upwards, even in a vacuum, where there is no air to lean on.
:::

::: errore Weight and normal are an action-reaction pair
A book at rest on a table is subject to its weight, downwards, and to the normal reaction of the table, upwards, with the same magnitude. These two forces are **not** a third-law pair: they act on the same body, they have a different nature (gravitational and contact) and they are equal in magnitude only because the book is in equilibrium; in an accelerating lift they would be different. The reaction to the weight of the book is the gravitational force with which the book attracts the Earth; the reaction to the normal is the force with which the book presses on the table.
:::

::: approfondimento The paradox of the horse and cart
A classic argument seems to prove that a horse cannot pull a cart: if the horse pulls the cart forwards, the cart pulls the horse backwards with the same force, and the two forces cancel. The mistake lies in adding forces that act on different bodies. To understand whether the cart accelerates we look only at the forces **on the cart**: the pull of the horse forwards and the friction of the wheels backwards. To understand whether the horse accelerates we look at the forces **on the horse**: the force of the cart backwards and the friction force of the ground on the hooves, forwards, which arises because the horse pushes the ground backwards. If the force of the ground on the horse exceeds the force of the cart, the horse accelerates; and if the pull of the horse exceeds the friction on the cart, the cart accelerates too.
:::

## The free-body diagram {#corpo-libero}

The **free-body diagram** isolates the chosen system and represents all the external forces acting on it, and only those. It is the most important step in the solution of a dynamics problem, because it translates a concrete situation, with strings, surfaces and people, into a vector model to which the second law can be applied.

::: metodo Building a free-body diagram
1. Choose the body or the system and draw it separately from the environment, as a point or a simple shape.
2. List the bodies of the environment that touch the system: each exerts at most one contact force (to be split, if necessary, into normal and friction).
3. Add the forces at a distance, usually the weight alone.
4. Draw each force as an arrow applied to the body, with the correct sense, and name it by saying who exerts it.
5. Choose the axes: one along the direction of the acceleration, if it is known, the other perpendicular.
6. Only at this point write $\sum F_x=m\,a_x$ and $\sum F_y=m\,a_y$.
:::

The diagram contains **forces**. Velocities, accelerations and trajectories must not be drawn as arrows in the diagram, because they would be confused with forces; if they are needed, they are indicated separately.

::: figura corpo-libero
{"w":560,"h":330,"items":[{"t":"rect","p":[200,150,120,70],"c":"body","s":"block"},{"t":"arrow","p":[260,150,260,70],"c":"force2","s":"N","off":[16,6]},{"t":"arrow","p":[260,220,260,305],"c":"force4","s":"P","off":[18,-6]},{"t":"arrow","p":[320,185,423.9,125],"c":"force","s":"T","off":[12,-4]},{"t":"line","p":[320,185,423.9,185],"c":"force","dash":true,"w":1.4},{"t":"line","p":[423.9,185,423.9,125],"c":"force","dash":true,"w":1.4},{"t":"text","p":[380,204],"s":"T","sub":"x","c":"force","v":true,"size":14},{"t":"text","p":[440,160],"s":"T","sub":"y","c":"force","v":true,"size":14},{"t":"arc","p":[320,185],"r":42,"a":[0,30],"s":"θ","c":"muted"},{"t":"arrow","p":[60,300,120,300],"c":"muted","w":1.4,"head":8},{"t":"text","p":[128,305],"s":"x","c":"muted","size":13,"a":"start"},{"t":"arrow","p":[60,300,60,240],"c":"muted","w":1.4,"head":8},{"t":"text","p":[60,230],"s":"y","c":"muted","size":13}]}
---
Free-body diagram of a block pulled by a rope inclined at an angle $\theta$ on a smooth floor: weight $\vect P$, normal reaction $\vect N$ and tension $\vect T$, split into the components $T_x=T\cos\theta$ and $T_y=T\sin\theta$.
:::

::: esempio A block pulled by an inclined rope
A block of mass $m=6.0\un{kg}$ rests on a smooth floor and is pulled by a rope inclined at $\theta=30^\circ$ to the horizontal, with tension $T=20\un{N}$ (previous figure). Let us calculate the acceleration and the normal reaction.

Along $x$ only the horizontal component of the tension acts:
$$
T\cos\theta=m\,a\quad\Rightarrow\quad a=\frac{20\cos30^\circ}{6.0}\approx\frac{17.3}{6.0}\approx2.89\un{m/s^2}.
$$
Along $y$ the block does not accelerate:
$$
N+T\sin\theta-mg=0\quad\Rightarrow\quad N=mg-T\sin\theta=6.0\cdot9.81-20\cdot0.5\approx48.9\un{N}.
$$
The normal is smaller than the weight ($58.9\un{N}$) because the rope partly lifts the block. If the angle were such as to make $T\sin\theta>mg$, the block would leave the floor and the equation along $y$ would have to be rewritten with $N=0$ and $a_y\neq0$.
:::

## The forces you will meet most often {#forze-comuni}

### Weight and gravitational field {#peso}

The **weight** of a body is the force with which the Earth attracts it. Near the Earth’s surface, within distances that are small compared with the radius of the Earth, it is constant and equal to

$$
\vect P=m\,\vect g,
$$

where $\vect g$ is the acceleration of gravity, directed towards the centre of the Earth, with a magnitude close to $9.81\un{m/s^2}$. The vector $\vect g$ is also called the **gravitational field**: at each point it says what force would act on each kilogram of mass placed there, and it is measured in $\un{N/kg}$, a unit equivalent to $\un{m/s^2}$.

Mass and weight are different quantities. Mass is measured in kilograms and is a property of the body; weight is measured in newtons and also depends on the place. An astronaut of $70\un{kg}$ has the same mass on the Earth and on the Moon; the weight is about $687\un{N}$ on the Earth and about $113\un{N}$ on the Moon.

| Place | $g$ in $\un{m/s^2}$ | Weight of a mass of $70\un{kg}$ |
|---|---|---|
| Earth, equator (sea level) | $9.780$ | $685\un{N}$ |
| Earth, conventional value | $9.80665$ | $686\un{N}$ |
| Earth, poles | $9.832$ | $688\un{N}$ |
| Mars | $3.71$ | $260\un{N}$ |
| Moon | $1.62$ | $113\un{N}$ |

The terrestrial values at the equator and at the poles are those of the normal gravity of the reference geodetic model: the difference depends partly on the flattened shape of the Earth and partly on its rotation. The value $9.80665\un{m/s^2}$ is a conventional value, fixed in 1901 for units of measurement. In the calculations of this book we shall use $g=9.81\un{m/s^2}$.

::: errore “I weigh 60 kilos”
In everyday language people say “I weigh 60 kilos” meaning their mass. In physics the correct sentence is “I have a mass of $60\un{kg}$”, and the corresponding weight on the Earth is about $589\un{N}$. The confusion is harmless at the market, where masses are compared in the same place; it becomes a serious mistake when the place changes, or when weight and mass are used in the same equation.
:::

### Normal reaction {#normale}

The **normal reaction** $\vect N$ is the component, perpendicular to the contact surface, of the force that a surface exerts on a body resting on it. It is a **constraint force**: it has no value fixed in advance, it takes on the value needed to prevent the body from penetrating the surface. This is why the normal can differ from the weight: it depends on the other forces and on the acceleration, as we saw in the example of the inclined rope.

::: figura ascensore
{"w":520,"h":330,"items":[{"t":"rect","p":[140,30,240,280],"c":"muted","r":6},{"t":"rect","p":[200,255,120,14],"c":"ax","s":""},{"t":"text","p":[260,292],"s":"scale","c":"muted","size":12},{"t":"rect","p":[225,150,70,105],"c":"body","s":"m"},{"t":"arrow","p":[245,150,245,80],"c":"force2","s":"N","off":[-18,6]},{"t":"arrow","p":[280,200,280,282],"c":"force4","s":"P","off":[18,-14]},{"t":"arrow","p":[440,230,440,140],"c":"force3","s":"a","off":[16,10]},{"t":"text","p":[440,260],"s":"acceleration","c":"muted","size":12},{"t":"text","p":[440,276],"s":"of the cabin","c":"muted","size":12}]}
---
A person on a scale in a lift that accelerates upwards. The person is subject to the weight $\vect P$ and to the normal reaction $\vect N$ of the scale; the scale shows the magnitude of $\vect N$.
:::

::: esempio Apparent weight in a lift
A person of mass $m=60\un{kg}$ stands on a bathroom scale in a lift that accelerates upwards at $a=1.5\un{m/s^2}$. What does the scale show?

The scale measures the normal force that it exerts on the person and converts it into kilograms by dividing by $g$. With the $y$ axis upwards, the person is subject to $N$ upwards and $mg$ downwards:
$$
N-mg=m\,a\quad\Rightarrow\quad N=m\,(g+a)=60\cdot(9.81+1.5)\approx679\un{N}.
$$
The scale shows $N/g\approx69.2\un{kg}$. If the lift accelerated downwards with the same acceleration, we would have $N=m(g-a)\approx499\un{N}$ and the reading would be about $50.8\un{kg}$. If the cable broke, the cabin and the person would fall with acceleration $g$, we would have $N=0$ and the scale would read zero: this is the condition of **apparent weightlessness**, the same as that of astronauts in orbit.
:::

### Tension {#tensione}

A rope, a cable or a chain exerts on the bodies it is attached to a force directed along the rope itself, called **tension**. A rope can only pull, never push. In the model of the **ideal rope** the rope is inextensible and has negligible mass; it follows that the tension has the same magnitude at every point of the rope, and that two bodies connected by a taut rope have accelerations of the same magnitude. In an **ideal pulley**, without mass and without friction, the tension has the same magnitude on the two sides: the pulley changes the direction of the force without changing its magnitude.

::: esempio A lamp hanging from two cables
A lamp of mass $m=4.0\un{kg}$ hangs at the centre of a cable whose two halves each form an angle $\alpha=30^\circ$ with the horizontal. Let us calculate the tension.

By symmetry the two tensions have the same magnitude $T$. The horizontal components cancel; vertically, equilibrium requires
$$
2\,T\sin\alpha=mg\quad\Rightarrow\quad T=\frac{mg}{2\sin\alpha}=\frac{4.0\cdot9.81}{2\cdot0.5}\approx39.2\un{N}.
$$
The formula contains an important result: if the cable is stretched almost horizontally, $\sin\alpha$ becomes small and the tension grows a great deal. With $\alpha=5^\circ$ the same lamp would produce a tension of about $225\un{N}$, more than five times its weight. This is why a washing line that is stretched too tightly breaks easily, and power lines are mounted with a certain sag.
:::

### Elastic force and Hooke’s law {#elastica}

A deformed spring exerts a force that tends to bring it back to its natural length, the length it has when it is not loaded. For small deformations the force is proportional to the deformation.

::: legge Hooke’s law
For an ideal spring, with deformation $\vect x$ measured from the natural length,
$$
\vect F_e=-\,k\,\vect x,
$$
where $k>0$ is the **spring constant**, measured in $\un{N/m}$. The minus sign indicates that the force always opposes the deformation: it pulls back a stretched spring, it pushes back a compressed one.
:::

The constant $k$ measures stiffness: a spring with a large $k$ requires a large force to deform by a small amount. Hooke’s law is a **linear approximation**, valid within a range of deformations that depends on the spring and on the material; beyond the **elastic limit** the relation stops being linear and permanent deformations may appear.

::: figura molla
{"w":720,"h":310,"items":[{"t":"line","p":[60,30,180,30],"c":"ax","w":3},{"t":"spring","p":[120,30,120,160],"n":9,"amp":11,"c":"force2"},{"t":"rect","p":[90,160,60,50],"c":"body","s":"m"},{"t":"line","p":[70,110,175,110],"c":"muted","dash":true,"w":1.2},{"t":"text","p":[182,114],"s":"natural length","c":"muted","size":12,"a":"start"},{"t":"arrow","p":[200,110,200,160],"c":"force3","w":2,"head":9},{"t":"text","p":[210,142],"s":"x","c":"force3","a":"start","size":15},{"t":"arrow","p":[60,185,60,125],"c":"force","s":"F","sub":"e","off":[-16,10]},{"t":"axes","o":[350,270],"x":[340,"x (cm)"],"y":[230,"F (N)"],"sx":30,"sy":10,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"]],"yt":[[5,"5"],[10,"10"],[15,"15"]]},{"t":"plot","o":[350,270],"sx":30,"sy":10,"pts":[[0,0],[8,16]],"c":"force"},{"t":"plot","o":[350,270],"sx":30,"sy":10,"pts":[[8,16],[9,17.2],[10,17.9],[10.6,18.2]],"c":"force4","dash":true,"s":"beyond the elastic limit","dx":-20,"dy":-14,"a":"end"},{"t":"text","p":[470,150],"s":"slope k","c":"force","size":13}]}
---
On the left, a spring stretched by $x$ from its natural length by a hanging mass; the elastic force $\vect F_e$ is directed upwards. On the right, the magnitude of the force as a function of the extension: a straight line of slope $k$ as long as Hooke’s law holds, then a curve when the elastic limit is exceeded.
:::

The dynamometer exploits precisely Hooke’s law: the extension of the spring, read on a scale, is proportional to the applied force. The same principle underlies many scales and numerous force sensors.

::: esempio A dynamometer
A dynamometer contains a spring with $k=250\un{N/m}$. When an object is hung from the end, the spring stretches by $6.0\un{cm}$ and the object stays at rest. What is the weight of the object, and what is its mass?

At equilibrium the elastic force balances the weight: $kx=mg$. Therefore
$$
P=kx=250\cdot0.060=15\un{N},\qquad m=\frac{P}{g}=\frac{15}{9.81}\approx1.53\un{kg}.
$$
Note the conversion of centimetres into metres: with $x$ expressed in centimetres the result would be a hundred times too large.
:::

::: storia Ut tensio, sic vis
Robert Hooke announced his law in 1676, at the end of the book *A Description of Helioscopes*, in the form of an anagram: a sequence of letters that only he knew how to put back together. In 1678, in the *Lectures de Potentia Restitutiva*, he revealed its meaning: *ut tensio, sic vis*, that is, “as the extension, so the force”. The anagram was a common way in the seventeenth century of establishing priority without revealing a discovery at once. Hooke presented the proportionality as a regularity observed within certain limits, a methodological caution that still applies: a linear relation verified over one range does not authorise extrapolating it very far from the data.
:::

::: approfondimento Springs in series and in parallel
Two springs with constants $k_1$ and $k_2$ can be connected in two ways. **In parallel**, side by side and attached to the same body, they undergo the same deformation $x$ and the forces add up: $F=k_1x+k_2x$, so the equivalent constant is
$$
k_{\parallel}=k_1+k_2.
$$
**In series**, one after the other, they carry the same force $F$ and the deformations add up: $x=F/k_1+F/k_2$, so
$$
\frac{1}{k_{\mathrm{s}}}=\frac{1}{k_1}+\frac{1}{k_2}.
$$
With $k_1=200\un{N/m}$ and $k_2=300\un{N/m}$ we obtain $k_{\parallel}=500\un{N/m}$ and $k_{\mathrm{s}}=120\un{N/m}$: the series connection produces a spring softer than either of the two, the parallel connection a stiffer one.
:::

### A glance at friction {#attrito}

When two surfaces are in contact, the force that one exerts on the other in general also has a component parallel to the surface: **friction**. Static friction prevents sliding up to a maximum value; kinetic friction acts during sliding and opposes the relative motion of the surfaces. It is the friction of the ground that allows us to walk and that brakes the car in the earlier example. The models of friction, the coefficients and the problems with inclined planes are the subject of the chapter [Friction and constraints](unit:physics-07).

## Solving a dynamics problem {#strategia}

Dynamics problems are almost always solved with the same sequence of steps. Following it explicitly avoids most mistakes.

::: metodo General strategy
1. **Read and draw** the situation, noting the data with their units.
2. **Choose the system**: one body at a time, or a set of bodies that move together.
3. **Draw the free-body diagram** of each chosen body.
4. **Choose the axes** for each body, preferably along the acceleration.
5. **Write the equations** $\sum F_x=m a_x$ and $\sum F_y=m a_y$, plus the relations given by the constraints (same acceleration for bodies linked by a taut rope, $a=0$ where the body does not move).
6. **Solve** in symbolic form and substitute the numbers only at the end.
7. **Check** units, signs and limiting cases: what happens if a mass tends to zero, if an angle is $0^\circ$ or $90^\circ$?
:::

::: esempio Two blocks in contact
Two blocks of mass $m_1=4.0\un{kg}$ and $m_2=2.0\un{kg}$ rest side by side on a smooth plane. A horizontal force $F=24\un{N}$ pushes the first block, which in turn pushes the second. Let us calculate the acceleration and the contact force between the blocks.

The system formed by the two blocks moves together with acceleration $a$. On the whole, the only external horizontal force is $F$: the contact force between the blocks is internal and does not appear.
$$
F=(m_1+m_2)\,a\quad\Rightarrow\quad a=\frac{24}{6.0}=4.0\un{m/s^2}.
$$
To find the contact force we choose as our system the second block alone. The only horizontal force on it is the push $F_{12}$ of the first block:
$$
F_{12}=m_2\,a=2.0\cdot4.0=8.0\un{N}.
$$
By the third law the second block pushes the first with $8.0\un{N}$ backwards; indeed the resultant on the first block is $24-8.0=16\un{N}=m_1a$. Note that the contact force is smaller than $F$: the external force must accelerate both blocks, the contact force only the second.
:::

::: figura atwood
{"w":420,"h":380,"items":[{"t":"line","p":[140,12,280,12],"c":"ax","w":3},{"t":"line","p":[210,12,210,40],"c":"ax","w":2},{"t":"circle","p":[210,62,26],"c":"muted"},{"t":"circle","p":[210,62,4],"c":"ax"},{"t":"line","p":[184,62,184,240],"c":"ax","w":1.6},{"t":"line","p":[236,62,236,180],"c":"ax","w":1.6},{"t":"rect","p":[159,240,50,50],"c":"body","s":"m₁"},{"t":"rect","p":[206,180,60,60],"c":"body","s":"m₂"},{"t":"arrow","p":[196,240,196,196],"c":"force2","s":"T","off":[-2,-6],"a":"start"},{"t":"arrow","p":[184,290,184,345],"c":"force4","s":"m₁g","v":false,"off":[2,22]},{"t":"arrow","p":[252,180,252,136],"c":"force2","s":"T","off":[10,4],"a":"start"},{"t":"arrow","p":[236,240,236,310],"c":"force4","s":"m₂g","v":false,"off":[4,22]},{"t":"arrow","p":[110,290,110,245],"c":"force3","s":"a","off":[-14,10]},{"t":"arrow","p":[315,195,315,240],"c":"force3","s":"a","off":[14,0]}]}
---
Atwood’s machine: two masses hanging from the ends of an ideal rope that passes over an ideal pulley. The tension is the same on the two sides; the larger mass descends and the smaller one rises with accelerations of the same magnitude.
:::

::: esempio Atwood’s machine
George Atwood, in 1784, built this device to study accelerated motion with accelerations smaller than $g$, and therefore easier to measure. Two masses $m_1=3.0\un{kg}$ and $m_2=5.0\un{kg}$ hang from the ends of an ideal rope that passes over an ideal pulley. Let us calculate acceleration and tension.

For each mass we choose the positive axis in the direction of its motion: upwards for $m_1$, downwards for $m_2$. The equations are
$$
T-m_1g=m_1a,\qquad m_2g-T=m_2a.
$$
Adding the two equations the tension is eliminated:
$$
a=\frac{m_2-m_1}{m_1+m_2}\,g=\frac{2.0}{8.0}\cdot9.81\approx2.45\un{m/s^2},
$$
and substituting in the first equation
$$
T=m_1(g+a)=\frac{2\,m_1m_2}{m_1+m_2}\,g=\frac{2\cdot3.0\cdot5.0}{8.0}\cdot9.81\approx36.8\un{N}.
$$
Check of the limiting cases: if $m_1=m_2$ the acceleration is zero and $T=mg$, as it should be; if $m_1\to0$ we obtain $a\to g$ and $T\to0$, that is, the free fall of $m_2$. The tension lies between the two weights, $29.4\un{N}<T<49.1\un{N}$: greater than the weight of the mass that rises, smaller than that of the mass that descends.
:::

## How far the Newtonian model holds {#limiti}

The three laws describe with great precision an enormous variety of phenomena, from the motion of a ball to the motion of the planets. Like every physical model, however, they have a domain of validity, and knowing where it ends is part of understanding them.

- **Non-inertial frames.** In a frame that accelerates the laws do not hold in the form stated. They can be recovered by adding apparent forces, such as the centrifugal force, which have no agent; this theme is taken up again in the chapter on circular motion and in accelerated frames.
- **Velocities close to that of light.** The relation $\vect F=m\vect a$ must be replaced by the dynamics of special relativity. The correction depends on the factor $\gamma=1/\sqrt{1-v^{2}/c^{2}}$: for $v=0.1\,c$ it is about $1.005$, that is, half a percentage point; for the velocities of a car or an aeroplane it is entirely negligible.
- **Atomic scale.** For electrons in atoms and molecules the concept of trajectory loses its meaning and Newtonian mechanics must be replaced by quantum mechanics, introduced in the chapter on [photons](unit:physics-25).
- **Very intense gravity.** Near neutron stars or black holes, and in measurements of very high precision such as those of navigation satellites, Newtonian gravitation must be replaced by general relativity.

None of these extensions makes Newton’s mechanics “wrong” in its own domain: the more general theories contain it as a limiting case and give the same results when velocities are small, masses are not enormous and sizes are not atomic.

## Typical mistakes to recognise {#errori}

Research in physics education has shown that some wrong ideas about force are very widespread and persist even after a physics course. Recognising them explicitly is the most effective way to overcome them.

| Wrong idea | What dynamics says |
|---|---|
| A moving body contains a force that runs out | Motion is preserved without forces; slowing down is due to external forces such as friction |
| If a body moves, the resultant has the direction of the motion | The resultant has the direction of the acceleration, which can be opposite or perpendicular to the velocity |
| Heavier bodies fall faster | Without air all bodies fall with the same acceleration $g$ |
| Action and reaction cancel | They act on different bodies and are not added in the same diagram |
| The normal is always equal to the weight | The normal adapts: it depends on the other forces and on the acceleration |
| Mass and weight are the same thing | Mass is in kg and belongs to the body; weight is a force in N and depends on the place |
| A body at rest is not subject to forces | A body at rest can be subject to many forces, as long as the resultant is zero |

## Summary {#sintesi}

::: sintesi
- A force describes an interaction between two bodies; it is measured in newtons and adds up as a vector.
- First law: in an inertial frame, if $\sum\vect F=\vect 0$ the velocity stays constant. The law also defines inertial frames.
- Second law: $\sum\vect F=m\vect a$, or $\sum\vect F=\dd\vect p/\dd t$; mass measures inertia, and $1\un{N}=1\un{kg\,m/s^2}$.
- Third law: $\vect F_{A\to B}=-\vect F_{B\to A}$; the two forces act on different bodies and do not cancel.
- Weight $\vect P=m\vect g$ with $g\approx9.81\un{m/s^2}$ on the Earth; normal and tension are constraint forces; elastic force $\vect F_e=-k\vect x$ within the elastic limit.
- Every problem is solved by choosing the system, drawing the free-body diagram, writing the equations by components and checking units and limiting cases.
:::

## Exercises {#esercizi}

The exercises are ordered by difficulty. Unless otherwise indicated we use $g=9.81\un{m/s^2}$ and neglect friction and air resistance.

::: esercizio Aligned forces [base]
A body of mass $5.0\un{kg}$ is subject to a force of $22\un{N}$ to the right and to one of $7.0\un{N}$ to the left. Calculate its acceleration.
>>> soluzione
With the positive axis to the right the resultant is $22-7.0=15\un{N}$. Therefore $a=F/m=15/5.0=3.0\un{m/s^2}$, to the right.
:::

::: esercizio Mass from the dynamic response [base]
A resultant of $42\un{N}$ gives a body an acceleration of $3.5\un{m/s^2}$. What is the mass of the body?
>>> soluzione
From the second law $m=F/a=42/3.5=12\un{kg}$. Check on the units: $\un{N}/(\un{m/s^2})=\un{kg}$.
:::

::: esercizio Weight on Mars [base]
An explorer in a suit has a mass of $80\un{kg}$. Calculate the weight on the Earth and on Mars, where $g=3.71\un{m/s^2}$. Which quantity changes in going from one planet to the other?
>>> soluzione
On the Earth $P=80\cdot9.81\approx785\un{N}$; on Mars $P=80\cdot3.71\approx297\un{N}$. The weight changes, because the gravitational field changes; the mass stays $80\un{kg}$.
:::

::: esercizio The pairs of the book on the table [base]
A book is at rest on a table. List the forces acting on the book and, for each one, indicate the force that forms an action-reaction pair with it.
>>> soluzione
The book is subject to its weight (force of the Earth on the book) and to the normal (force of the table on the book). The reaction to the weight is the gravitational force of the book on the Earth, applied to the Earth and directed upwards. The reaction to the normal is the force with which the book presses on the table, applied to the table and directed downwards. Weight and normal act on the same body and do not form a pair.
:::

::: esercizio The parachutist [base]
A parachutist descends at a constant velocity of $5\un{m/s}$ with the parachute open. What is the resultant of the forces on the parachutist? How is the weight related to the force of the air?
>>> soluzione
The velocity is constant, so the acceleration is zero and by the first law the resultant is zero. The force of the air on the parachutist, upwards, has the same magnitude as the weight of the parachutist and the equipment.
:::

::: esercizio A dynamometer [base]
A spring has spring constant $k=400\un{N/m}$. By how much does it stretch if it is pulled with a force of $10\un{N}$?
>>> soluzione
From Hooke’s law $x=F/k=10/400=0.025\un{m}=2.5\un{cm}$.
:::

::: esercizio Perpendicular forces [medio]
A body of mass $4.0\un{kg}$ is subject to a force of $12\un{N}$ along the $x$ axis and to one of $16\un{N}$ along the $y$ axis. Calculate the magnitude and direction of the acceleration.
>>> soluzione
The resultant has components $(12,16)\un{N}$ and magnitude $\sqrt{12^2+16^2}=20\un{N}$. The acceleration is $a=20/4.0=5.0\un{m/s^2}$ and forms with the $x$ axis the angle $\arctan(16/12)\approx53.1^\circ$, the same as the resultant.
:::

::: esercizio The cyclist’s braking [medio]
A cyclist and bicycle have a total mass of $80\un{kg}$. By braking, the cyclist goes from $8.0\un{m/s}$ to rest in $2.5\un{s}$ with constant deceleration. Calculate the acceleration and the braking force.
>>> soluzione
$a=(0-8.0)/2.5=-3.2\un{m/s^2}$. The resultant force is $F=ma=80\cdot(-3.2)=-256\un{N}$: about $260\un{N}$ directed backwards, exerted by the ground on the tyres.
:::

::: esercizio The scale in the lift [medio]
A person of mass $50\un{kg}$ steps onto a scale in a lift and reads $56\un{kg}$. Calculate the acceleration of the lift and describe two motions compatible with the reading.
>>> soluzione
The scale shows $N/g$, so $N=56\cdot9.81\approx549\un{N}$. From the second law, with the axis upwards, $N-mg=ma$, that is, $a=N/m-g\approx10.99-9.81\approx1.18\un{m/s^2}$ upwards. The lift may be going up and speeding up, or going down and slowing down: in both cases the acceleration is directed upwards.
:::

::: esercizio The block and the inclined rope [medio]
A block of $6.0\un{kg}$ on a smooth floor is pulled by a rope inclined at $30^\circ$ to the horizontal with a tension of $20\un{N}$. Calculate the acceleration of the block and the normal reaction of the floor.
>>> soluzione
Horizontally $a=T\cos30^\circ/m=17.3/6.0\approx2.89\un{m/s^2}$. Vertically $N=mg-T\sin30^\circ=58.9-10\approx48.9\un{N}$. This is the example worked out in the section on the free-body diagram: it is worth redoing it without looking at the solution.
:::

::: esercizio The lamp [medio]
A lamp of $2.5\un{kg}$ hangs at the centre of a cable whose two halves form an angle of $20^\circ$ with the horizontal. Calculate the tension in the cable.
>>> soluzione
At vertical equilibrium $2T\sin20^\circ=mg$, so $T=\dfrac{2.5\cdot9.81}{2\cdot0.342}\approx35.9\un{N}$, more than the weight of the lamp ($24.5\un{N}$).
:::

::: esercizio Two tied blocks [medio]
Two blocks of mass $m_1=2.0\un{kg}$ and $m_2=3.0\un{kg}$, on a smooth plane, are connected by an ideal horizontal rope. A force of $30\un{N}$ pulls block $m_2$, which in turn pulls $m_1$ through the rope. Calculate the acceleration and the tension of the rope.
>>> soluzione
For the whole $a=F/(m_1+m_2)=30/5.0=6.0\un{m/s^2}$. For $m_1$ alone, on which only the tension acts horizontally, $T=m_1a=2.0\cdot6.0=12\un{N}$.
:::

::: esercizio Springs in series [medio]
Two springs with constants $300\un{N/m}$ and $600\un{N/m}$ are connected in series and support a mass of $1.5\un{kg}$. Calculate the equivalent constant and the total extension.
>>> soluzione
$1/k_s=1/300+1/600=3/600$, so $k_s=200\un{N/m}$. At equilibrium $k_sx=mg$, that is, $x=1.5\cdot9.81/200\approx0.074\un{m}=7.4\un{cm}$.
:::

::: esercizio The horse and the cart [medio]
Explain, with two free-body diagrams, why the third law does not prevent a horse from pulling a cart.
>>> soluzione
The cart is subject horizontally to the pull of the horse, forwards, and to the friction of the wheels, backwards: if the pull prevails the cart accelerates. The horse is subject to the force of the cart, backwards, and to the friction force of the ground on the hooves, forwards: if this prevails the horse accelerates. The action-reaction pair between horse and cart appears in two different diagrams and does not cancel in either of them.
:::

::: esercizio An Atwood machine [avanzato]
Two masses of $2.0\un{kg}$ and $2.5\un{kg}$ hang from the ends of an ideal rope over an ideal pulley and start from rest. Calculate the acceleration, the tension and the time it takes the larger mass to descend by $1.0\un{m}$.
>>> soluzione
$a=\dfrac{m_2-m_1}{m_1+m_2}g=\dfrac{0.5}{4.5}\cdot9.81\approx1.09\un{m/s^2}$; $T=\dfrac{2m_1m_2}{m_1+m_2}g=\dfrac{2\cdot2.0\cdot2.5}{4.5}\cdot9.81\approx21.8\un{N}$. Starting from rest, $d=\tfrac12at^2$, so $t=\sqrt{2d/a}=\sqrt{2/1.09}\approx1.35\un{s}$.
:::

::: esercizio The train of carriages [avanzato]
A locomotive pulls three identical carriages, each of mass $2.0\times10^{4}\un{kg}$, with an acceleration of $0.40\un{m/s^2}$. Neglecting friction, calculate the force in each of the three couplings.
>>> soluzione
The coupling between the locomotive and the first carriage accelerates three carriages: $F_1=3\cdot2.0\times10^{4}\cdot0.40=2.4\times10^{4}\un{N}$. The one between the first and second carriages accelerates two: $F_2=1.6\times10^{4}\un{N}$. The last accelerates one: $F_3=8.0\times10^{3}\un{N}$. The couplings closest to the locomotive are under the greatest load.
:::

::: esercizio A force that grows with time [avanzato]
A body of mass $2.0\un{kg}$, initially at rest, is subject to a force in the $x$ direction that grows with time according to $F(t)=6.0\,t$ (with $F$ in newtons and $t$ in seconds). Calculate the velocity at the instant $t=3.0\un{s}$.
>>> soluzione
We use $F=\dd p/\dd t$: the change in momentum is the area under the graph of $F(t)$, $\Delta p=\int_0^{3}6.0\,t\,\dd t=3.0\,t^{2}\big|_0^{3}=27\un{N\,s}$. Therefore $v=\Delta p/m=27/2.0=13.5\un{m/s}$. Without integral calculus the same result is reached by observing that the area under the straight line is a triangle of base $3.0\un{s}$ and height $18\un{N}$.
:::

::: esercizio Climbing down a rope [avanzato]
A climber of $70\un{kg}$ must go down a rope that breaks if the tension exceeds $600\un{N}$. With what minimum acceleration must the climber descend?
>>> soluzione
With the axis downwards, $mg-T=ma$. The condition $T\le600\un{N}$ gives $a\ge g-600/70\approx9.81-8.57\approx1.24\un{m/s^2}$. Descending with a downward acceleration of at least $1.24\un{m/s^2}$ the rope holds; hanging at rest, the tension would be $687\un{N}$ and the rope would break.
:::

::: esercizio The lift cable [avanzato]
The cabin of a lift, with its load, has a mass of $900\un{kg}$. Calculate the tension of the cable when the cabin accelerates downwards at $2.0\un{m/s^2}$ and when it accelerates upwards with the same acceleration.
>>> soluzione
With the axis upwards, $T-mg=ma_y$. Downwards, $a_y=-2.0\un{m/s^2}$: $T=m(g-2.0)=900\cdot7.81\approx7.03\times10^{3}\un{N}$. Upwards, $a_y=+2.0\un{m/s^2}$: $T=m(g+2.0)=900\cdot11.81\approx1.06\times10^{4}\un{N}$.
:::

::: esercizio A jump and the Earth [avanzato]
A person of $60\un{kg}$ jumps: during the push the centre of mass accelerates upwards at about $20\un{m/s^2}$. Estimate the force that the person exerts on the ground and the acceleration that the Earth, of mass $5.97\times10^{24}\un{kg}$, receives from it.
>>> soluzione
For the person, $N-mg=ma$, so $N=m(g+a)\approx60\cdot29.8\approx1.79\times10^{3}\un{N}$. By the third law the person pushes the ground downwards with the same force; the acceleration of the Earth is about $1.79\times10^{3}/5.97\times10^{24}\approx3\times10^{-22}\un{m/s^2}$, completely imperceptible.
:::

## Glossary and sources {#fonti}

- **Force**: vector quantity that describes the action of one body on another; unit newton.
- **Resultant**: vector sum of all the external forces acting on a system.
- **Inertia**: tendency of a body to keep its own velocity; mass is its measure.
- **Inertial frame**: reference frame in which a free body does not accelerate.
- **Mass**: measure of the inertia of a body; unit kilogram.
- **Weight**: gravitational force exerted by a planet on a body; $\vect P=m\vect g$.
- **Normal reaction**: perpendicular component of the contact force between a body and a surface.
- **Tension**: force exerted by a rope or a cable, directed along it.
- **Spring constant**: ratio between force and deformation of a spring; unit N/m.
- **Free-body diagram**: representation of the isolated system with all the external forces acting on it.

The chapter follows sections 2.1-2.6 of the physics course book, which can be consulted in the galaxy reader. For further reading:

- I. Newton, *The Principia: Mathematical Principles of Natural Philosophy*, translated by I. B. Cohen and A. Whitman, University of California Press, 1999; original Latin edition, London, 1687.
- G. Galilei, *Discorsi e dimostrazioni matematiche intorno a due nuove scienze*, Leiden, 1638.
- R. Hooke, *Lectures de Potentia Restitutiva, or of Spring Explaining the Power of Springing Bodies*, London, 1678.
- M. Jammer, *Concepts of Force: A Study in the Foundations of Dynamics*, Harvard University Press, 1957.
- M. Clagett, *The Science of Mechanics in the Middle Ages*, University of Wisconsin Press, 1959.
- D. Halliday, R. Resnick, J. Walker, *Fundamentals of Physics*, 12th edition, Wiley, 2022.
- NASA, *Moon Fact Sheet* and ESA, *Facts about Mars*, for the values of $g$ on the Moon and on Mars; the conventional value $g_n=9.80665\un{m/s^2}$ and the Earth’s normal gravity from the reference geodetic models.
- NASA, description of the SLAMMD device of the International Space Station.
