---
id: m01
titolo: Turning
sottotitolo: Angles, angular velocities and angular accelerations, the link between rotation and the motion of single points and the idea of a rigid body, learned beneath the blades of the turbine that gives the colony its energy
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: angular position and velocity; angular acceleration; relation between angular and linear quantities; rigid body; rotation of the planet
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Angular kinematics and rigid bodies”; D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, chapter 10
c-om: 15*2*pi/60
c-vt: 15*2*pi/60*20
c-vm: 15*2*pi/60*5
c-ac: (15*2*pi/60)^2*20
c-acg: (15*2*pi/60)^2*20/g
c-al: -(15*2*pi/60)/40
c-th: 0.5*(15*2*pi/60)*40
c-gi: 0.5*(15*2*pi/60)*40/(2*pi)
c-op: 2*pi/(dayH*3600)
c-ve: 2*pi*R*1000/(dayH*3600)
c-vte: 2*pi*6371000/86164
c-acp: (2*pi/(dayH*3600))^2*R*1000
---
## The blades on the dune {#pale}

On the crest of the highest dune, to the north of {{colonia}}, turn the three wind turbines that give the colony a large part of its energy. Each has three blades twenty metres long, mounted on a hub at the top of a tower. Henrik Aalto, the engineer who looks after them, climbs to the nacelle every week to check the bearings, and that morning he takes with him Ravi Menon, a student who builds spinning tops and wants to understand how a thing that turns is described.

Seen from the nacelle, Ravi’s question becomes concrete. The blades turn slowly, one revolution every four seconds, and yet the tip of each one whistles in the air, while the part near the hub seems almost still. All the parts of the blade complete the same revolution in the same time; why do they move at such different velocities? To answer we need new quantities, suited to a motion in which every point describes a circle.

## The angle in radians {#radianti}

The position of a blade is described by an angle, measured from a reference direction, for example the vertical. In physics the angle is almost always measured in radians: the angle in radians is the ratio between the length of the arc described by a point and the distance of the point from the axis,

$$ \theta = \frac{s}{r} . $$

A complete revolution corresponds to an arc equal to the circumference, $2\pi r$, and so to $2\pi$ radians, about 6.28. One radian is about 57.3 degrees. The advantage of the radian is precisely its definition: the arc travelled by a point is the angle times the distance from the axis, without conversion factors.

## Angular velocity {#velocita}

The rapidity of the rotation is measured by the angular velocity, the angle described per unit of time:

$$ \omega = \frac{\Delta\theta}{\Delta t} , $$

in radians per second. Engineers often use revolutions per minute. Henrik’s blades complete fifteen revolutions per minute: fifteen times $2\pi$ radians in sixty seconds, that is about {{om|3}} rad/s. The period, the time of one revolution, is four seconds; the frequency, the number of revolutions per second, is a quarter of a revolution per second. The three quantities are linked: $\omega = 2\pi/T = 2\pi f$.

## From the rotation to the motion of the points {#punti}

Now the answer to Ravi’s question. In an interval of time, the whole blade rotates through the same angle; a point at a distance $r$ from the axis travels an arc equal to the angle times $r$. Dividing by the time, the velocity of the point along its circle is

$$ v = \omega\, r . $$

The velocity grows in proportion to the distance from the axis. The tip of the blade, at twenty metres, travels at about {{vt|1}} m/s, more than a hundred kilometres per hour; a point five metres from the hub travels at about {{vm|1}} m/s. That is where the whistle of the tips comes from: they are the fastest parts of the machine, and the blades of turbines are designed so that their tips do not exceed certain velocities, beyond which noise and wear grow rapidly.

Every point of the blade, moreover, travels round a circle, and so has an acceleration directed towards the centre, the centripetal acceleration, which is $v^2/r$, that is $\omega^2 r$. At the tip of the blade it is about {{ac|1}} m/s², about {{acg|1}} times the gravity of the planet. The material of the blade has to withstand the force needed to keep every part of it on its circle, and that force is greatest near the hub, where the blade has to hold back everything that lies further out.

## The rigid body {#rigido}

The description with a single angle works because the blade is a rigid body: the distances between its points do not change. In a rigid body rotating about a fixed axis, all the points have the same angle, the same angular velocity and the same angular acceleration; they differ only in their distance from the axis, which decides the velocity and the acceleration of each. A single number describes the motion of billions of atoms.

No real body is perfectly rigid. Henrik’s blades, long and thin, bend in the wind and vibrate; a skater who opens their arms changes the distance of their parts from the axis. The model of the rigid body is an approximation, excellent for a steel flywheel or a wheel, acceptable for a blade, unsuitable for a body that changes shape while it rotates.

## Angular acceleration {#accelerazione}

When the wind drops, the blades slow down. The rate at which the angular velocity changes is the angular acceleration,

$$ \alpha = \frac{\Delta\omega}{\Delta t} , $$

in radians per second squared. A point at a distance $r$ from the axis has, besides the centripetal acceleration, an acceleration along its circle, the tangential acceleration, which is $\alpha\, r$.

If the brake of the turbine takes the blades from fifteen revolutions per minute to zero in forty seconds, with a uniform slowing down, the angular acceleration is about {{al|4}} rad/s². The laws of uniformly accelerated motion hold for rotation too, with the angle in place of the position, the angular velocity in place of the velocity and the angular acceleration in place of the acceleration:

$$ \omega = \omega_0 + \alpha\, t , \qquad \theta = \omega_0\, t + \tfrac12\,\alpha\, t^2 . $$

During the braking the blades describe an angle of about {{th|1}} radians, that is about {{gi|0}} revolutions, before stopping. Henrik uses this number to decide from what position to begin braking if he wants to stop a blade vertically for an inspection.

## Measuring a rotation {#misurare}

Ravi asks how the angular velocity of the blades is measured. Henrik shows him three methods, each suited to a different case. The simplest is to time ten revolutions and divide: it works for the blades, which turn slowly, and the calculation gives the period with an error of a few hundredths of a second. For the spinning top, which completes twenty revolutions per second, the stopwatch is useless, and a stroboscope is needed, a lamp that flashes at an adjustable frequency. When the frequency of the flashes coincides with that of the revolutions, a mark on the top appears to stand still, lit always in the same position, and the knob of the lamp shows the frequency. The third method is that of the turbine itself: a perforated disc mounted on the shaft interrupts the beam of a photocell at every hole, and a small computer counts the pulses per second and converts them into revolutions per minute. It is the principle of the rev counters of cars and bicycles.

The stroboscope hides a trap that Ravi discovers at once. If the lamp flashes at half the frequency of the revolutions, the top completes exactly two revolutions between one flash and the next, and the mark again appears to stand still. The right frequency is the highest for which the mark stays motionless: with double the frequency the mark appears in two opposite positions. The same effect makes the wheels of cars filmed by a camera seem to stand still, or even to turn backwards.

## A direction for the rotation {#verso}

A rotation also has a direction, clockwise or anticlockwise, and an axis. To describe them in a single object, physicists associate with angular velocity a vector directed along the axis of rotation, with its sense given by the right-hand rule: when the fingers of the right hand are closed in the direction of the rotation, the thumb shows the direction of the vector. For Henrik’s blades, which turn in a vertical plane, the vector is horizontal, along the axis of the hub. The convention seems arbitrary, and it is arbitrary, but it makes it possible to treat rotations with the rules of vectors, and the following modules use it for angular momentum.

## The rotation of the planet {#pianeta}

The planet too is a rotating body, almost rigid. On {{pianeta}} the day lasts about {{dayH|1}} hours, and the angular velocity of rotation is about {{op}} rad/s. A point on the equator, at a distance from the axis equal to the radius of the planet, moves at about {{ve|0}} m/s, faster than a point on the Earth’s equator, which moves at about {{vte|0}} m/s. The centripetal acceleration at the equator is about {{acp|3}} m/s², a small fraction of gravity, which slightly reduces the apparent weight of bodies at the equator compared with the poles.

The short day of the planet has consequences for the life of the colony: the sun rises and sets more often than on Earth, and the turbines, the greenhouses and the work shifts are organised on days of eighteen hours. The axis of the planet is almost perpendicular to the plane of the orbit, inclined by a couple of degrees, and the seasons depend above all on the distance from the star, which changes along a long, slow orbit.

## What to take with you {#portare}

The rotation of a rigid body about a fixed axis is described by an angle in radians, an angular velocity and an angular acceleration, the same for all the points of the body. A point at a distance $r$ from the axis has a velocity $\omega r$, a centripetal acceleration $\omega^2 r$ and a tangential acceleration $\alpha r$. The laws of uniformly accelerated motion hold for rotation too, with the angular quantities in place of the linear ones. The book of the galaxy develops these themes in the paragraph [“Angular kinematics and rigid bodies”](unit:physics-10#s-2-20-1).

## Check questions {#controllo}

::: esercizio The revolutions of the top [base]
Ravi’s top spins at 1200 revolutions per minute. What is its angular velocity in radians per second? What is the velocity of a point on the rim, 3 cm from the axis?
>>> soluzione
$\omega = 1200 \times 2\pi/60 \approx 126$ rad/s. At the rim, $v = 126 \times 0.03 \approx 3.8$ m/s.
:::

::: esercizio The turbine that starts [medio]
In the morning the turbine starts from rest and reaches 15 revolutions per minute in 60 s, with a constant angular acceleration. What is the angular acceleration? How many revolutions does it complete in the meantime?
>>> soluzione
$\alpha = 1.571/60 \approx 0.026$ rad/s². The angle is $\tfrac12 \times 1.571 \times 60 \approx 47.1$ rad, about 7.5 revolutions.
:::

::: esercizio The two accelerations [medio]
During the braking of the turbine, when the angular velocity has fallen to a half, what are the centripetal and the tangential acceleration of the tip of a blade?
>>> soluzione
With $\omega \approx 0.785$ rad/s, the centripetal one is $0.785^2 \times 20 \approx 12.3$ m/s². The tangential one is $0.0393 \times 20 \approx 0.79$ m/s², much smaller.
:::
