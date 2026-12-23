---
id: m03
titolo: Angular momentum
sottotitolo: The quantity that a rotating body conserves when no external torque disturbs it, rolling and the precession of a spinning top, studied in the ruined observatory on the hill
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:osservatorio
concetti: angular momentum; conservation of angular momentum; rolling without slipping; energy in rolling; gyroscopes and precession; rotation of the planet; torque and angular acceleration
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraphs “Conservation of angular momentum” and “Rotational energy and rolling”; D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), chapters 7 and 8; R. P. Feynman, R. B. Leighton, M. Sands, The Feynman Lectures on Physics, volume I, chapters 18 and 20
c-gm: 360/(dayH*60)
c-k1: 0.5*4.0*(2*pi*0.5)^2
c-k2: 0.5*1.6*(2*pi*1.25)^2
c-vs: sqrt(2*g*1.5/1.4)
c-vc: sqrt(2*g*1.5/1.5)
c-va: sqrt(2*g*1.5/2)
c-vb: sqrt(2*g*1.5)
c-it: 0.5*0.15*0.035^2*1e5
c-lt: 0.5*0.15*0.035^2*120*1e3
c-om: 0.15*g*0.04/(0.5*0.15*0.035^2*120)
c-pt: 2*pi/(0.15*g*0.04/(0.5*0.15*0.035^2*120))
c-vh: sqrt(1.2*g*1.5)
c-o2: 0.15*g*0.04/(0.5*0.15*0.035^2*60)
---
## The dome and the top {#cupola}

The observatory on the hill to the north of {{colonia}} has been in ruins for many years, since the first settlers abandoned it for a dome nearer the harbour, but its steel dome is still standing, and a group of enthusiasts has cleared it of sand and remounted a small telescope there on an equatorial mounting. Up there the wind sweeps the dust away and the thin air lets the stars be seen even with the naked eye. The telescope has to follow the sky: the planet turns on itself in {{dayH|1}} hours, the stars seem to glide by about {{gm|2}} degrees a minute, and a motor turns the mounting in the opposite direction, at the same angular velocity, so that the image stays still on the sensor.

Ravi Menon brings to the observatory a top that he has turned from a brass cylinder. He spins it on the old table in the control room, and the top stays upright, with its axis slowly describing a cone around the vertical. When it is not spinning, the same top falls at once onto its side. What keeps it upright while it spins? The answer goes through a quantity that has, for rotation, the role that momentum has for translation.

## Angular momentum {#momento}

For a rigid body rotating about a fixed axis, the angular momentum with respect to that axis is the product of the moment of inertia and the angular velocity,

$$ L = I\, \omega , $$

and is measured in kilogram metres squared per second. For a single point-like body of mass $m$ moving with velocity $v$, the angular momentum with respect to a point is $m v r_\perp$, where $r_\perp$ is the distance between the reference point and the straight line along which the body moves. Even a body travelling in a straight line therefore has an angular momentum with respect to a point off its trajectory, and this explains why the concept is also useful in collisions and in orbits.

Angular momentum is a vector. For a rotation about a fixed axis it points along the axis, in the direction given by the right-hand rule: when the fingers are closed in the direction of the rotation, the thumb shows the direction of $\vec L$. The angular momentum of Ravi’s top points along its axis; that of the planet points towards the north celestial pole.

## The torque that changes it {#cambia}

The second law of rotation, $\tau = I\alpha$, can be rewritten in a more general form. Since $\alpha$ is the rate of change of $\omega$, the resultant torque of the external forces is equal to the rate of change of the angular momentum,

$$ \vec\tau = \frac{\mathrm d \vec L}{\mathrm d t} . $$

This form, analogous to $\vec F = \mathrm d\vec p/\mathrm d t$, also holds when the moment of inertia changes and when the axis changes direction, two cases in which $\tau = I\alpha$ ceases to hold. It has an immediate consequence: if the resultant torque of the external forces is zero, the angular momentum of the system stays constant, in magnitude and in direction.

## The swivel stool {#sgabello}

In the control room there is a swivel stool, mounted on ball bearings. Ravi sits on it with his arms outstretched, a two-kilogram dumbbell in each hand, and asks for a push: he turns at half a revolution per second. Then he draws the dumbbells in to his chest, and the stool speeds up to one and a quarter revolutions per second, without anyone pushing it.

The system formed by Ravi, dumbbells and stool is acted on by the weight and by the reaction of the floor, both vertical and along the axis, and so with zero torque with respect to the axis; the friction of the bearings is small. Angular momentum is conserved. With arms outstretched the moment of inertia of the system is about 4.0 kg·m²; with arms drawn in it falls to about 1.6 kg·m². The product $I\omega$ stays the same, and the angular velocity grows in the inverse proportion, two and a half times.

The kinetic energy of rotation, instead, grows: from about {{k1|1}} J to about {{k2|1}} J. The difference comes from the work of Ravi’s muscles, which in order to bring the dumbbells closer to the axis have to pull them inwards against their tendency to go on in a straight line. When he opens his arms again, the dumbbells pull outwards, do work on his arms, and the stool slows down again. The conservation of angular momentum and that of energy are two distinct laws: the first holds here because of the absence of external torques, the second requires the work of the internal forces to be counted.

## A passing point {#punto}

The angular momentum of a body travelling in a straight line seems an artifice, until it is seen at work. Amani shows it on the frozen lake, and Ravi notes it down. A boy of sixty kilograms skates in a straight line at 5 m/s and passes two metres from a post planted in the ice. With respect to the post, his angular momentum is $m v r_\perp = 60 \times 5 \times 2 = 600$ kg·m²/s. As he passes beside it he grasps a rope tied to the post, two metres long, and begins to go round in a circle. The rope pulls towards the post, and its force has zero torque with respect to the post: the angular momentum stays at 600 kg·m²/s, and the boy goes round with an angular velocity of $v/r = 2.5$ rad/s.

Then the boy pulls himself along the rope to one metre from the post. Treating him as a point-like body, his moment of inertia with respect to the post is reduced to a quarter, and the angular velocity becomes four times as large, 10 rad/s; his velocity along the circle doubles, to 10 m/s. The rope, which at two metres was pulling with about 750 N, at one metre has to pull with about 6000 N, and the boy, feeling his arms giving way, lets go. He sets off in a straight line, along the tangent, at 10 m/s: the work of his arms has become kinetic energy.

## Rolling without slipping {#rotolare}

A wheel that rolls on the ground without slipping rotates and moves forwards together. The point of the wheel that touches the ground is, at every instant, at rest: if it slid, the wheel would slip. There follows a link between the velocity of the centre and the angular velocity,

$$ v = \omega R . $$

The highest point of the wheel travels at twice the velocity of the centre, because to the velocity of the centre it adds the velocity of rotation; the point of contact has zero velocity, because the two cancel. A photograph of a moving bicycle wheel shows it well: the spokes at the top are blurred, those at the bottom sharp.

The kinetic energy of a rolling body is the sum of an energy of translation of the centre of mass and of an energy of rotation about the centre of mass. With $\omega = v/R$,

$$ K = \tfrac12 M v^2 + \tfrac12 I_\text{cm}\, \omega^2 = \tfrac12 M v^2 \left( 1 + \frac{I_\text{cm}}{M R^2} \right) . $$

The ratio $I_\text{cm}/(MR^2)$, which is two fifths for a solid sphere, a half for a solid cylinder and one for a ring, says how much energy the body has to assign to rotation for every joule assigned to translation.

## The descent {#discesa}

Along a ramp in the courtyard of the observatory, one and a half metres high, Ravi releases from rest a steel marble, a solid cylinder and a ring. If they roll without slipping, the static friction that makes them rotate acts on a point at rest and does no work, so mechanical energy is conserved. Equating the potential energy lost $Mgh$ to the kinetic energy,

$$ v = \sqrt{\frac{2 g h}{1 + I_\text{cm}/(M R^2)}} . $$

With the gravity of the planet, the marble arrives at the bottom at about {{vs|2}} m/s, the cylinder at about {{vc|2}} m/s, the ring at about {{va|2}} m/s. A block sliding without friction would arrive at about {{vb|2}} m/s. The mass and the radius disappear from the formula: a small marble and a large sphere arrive together, and the winner is always the shape that keeps its mass closest to the axis. The module on the experiment in the crater puts the prediction to the test.

Without friction, no rotation would begin. A marble released on a ramp of perfectly smooth ice would slide without turning, because no force would have a torque with respect to its centre: the weight and the normal reaction both pass through the centre. Static friction, which dissipates no energy, is the force that transfers a part of the energy to the rotation.

## Precession {#precessione}

Let us return to the top. Its axis is tilted, the pivot rests on the table, and the centre of mass is four centimetres above the pivot. The weight, applied at the centre of mass, has a torque with respect to the pivot, horizontal and perpendicular to the axis of the top. If the top were not spinning, that torque would make it fall. With the top spinning, the torque changes the direction of the angular momentum: by the law $\vec\tau = \mathrm d\vec L/\mathrm d t$, the change in $\vec L$ is horizontal and perpendicular to $\vec L$, and the tip of the vector describes a circle. It is precession.

For a top that spins fast, the angular velocity of precession is

$$ \Omega \simeq \frac{m g d}{I \omega} , $$

where $m$ is the mass, $d$ the distance between pivot and centre of mass, $I$ the moment of inertia about the axis and $\omega$ the angular velocity of spin. Ravi’s top has a mass of 150 grams and a disc-shaped body, 3.5 centimetres in radius, and spins at 120 radians per second, a little more than nineteen revolutions per second. Its moment of inertia is about {{it|2}} hundred-thousandths of a kg·m², its angular momentum about {{lt|2}} thousandths of a kg·m²/s, and the axis precesses at about {{om|1}} rad/s, completing a turn in about {{pt|2}} s.

The formula contains a prediction that Ravi checks with the stopwatch: when the friction on the pivot halves the velocity of rotation, the precession doubles, up to about {{o2|1}} rad/s. The top that slows down precesses faster and faster and wobbles more and more, until the approximation ceases to hold and the top falls. Angular momentum thus explains what we see: the spinning top falls all the same, but its fall is transformed into a rotation of the axis.

## The planet as a top {#pianeta}

The planet too is a spinning top. It turns on itself with an enormous angular momentum, and its axis, inclined by about {{tilt|1}} degrees with respect to the perpendicular to the orbit, points in an almost fixed direction among the stars. Almost fixed, because the planet is slightly flattened at the poles, and the star exerts on the equatorial bulge a small torque that makes the axis precess. On Earth, where the torque exerted by the Moon is added to this, the axis completes a turn in about twenty-six thousand years, and today’s pole star will be replaced by other stars in future millennia.

The astronomers of the colony, when they compare the positions of stars measured years apart, have to correct them for the precession of the planet, as they have to correct the motion of the mounting for its rotation.

## What to take with you {#portare}

The angular momentum of a rigid body rotating about a fixed axis is $I\omega$, and is a vector along the axis. The resultant torque of the external forces measures its rate of change, and when it is zero angular momentum is conserved, even if the body changes shape. A body that rolls without slipping has $v = \omega R$ and an energy that is divided between translation and rotation according to the ratio $I_\text{cm}/(MR^2)$. A torque perpendicular to the angular momentum changes its direction, and produces the precession of tops, gyroscopes and planets. The book treats these subjects in the paragraph [“Conservation of angular momentum”](unit:physics-10#s-2-20-2).

## Check questions {#controllo}

::: esercizio The skater [base]
A skater rotates at two revolutions per second with her arms drawn in, with a moment of inertia of 1.2 kg·m². She opens her arms, and the moment of inertia rises to 3.0 kg·m². At what velocity does she rotate now?
>>> soluzione
Angular momentum is conserved: $\omega_2 = \omega_1 I_1/I_2 = 2 \times 1.2/3.0 = 0.8$ revolutions per second.
:::

::: esercizio The highest point [medio]
A wheel 30 cm in radius rolls without slipping at 6 m/s. What are its angular velocity and the velocity of the highest point?
>>> soluzione
$\omega = v/R = 20$ rad/s. The highest point travels at $2v = 12$ m/s.
:::

::: esercizio The hollow sphere [avanzato]
A thin spherical shell, with $I_\text{cm} = \tfrac23 MR^2$, rolls down from the same ramp as in the text. Does it arrive before or after the solid cylinder? With what velocity?
>>> soluzione
The ratio $I_\text{cm}/(MR^2)$ is $2/3$, more than for the cylinder ($1/2$) and less than for the ring ($1$). The shell arrives after the cylinder and before the ring, with $v = \sqrt{2gh/(5/3)} = \sqrt{1.2\,g h}$, about {{vh|2}} m/s.
:::
