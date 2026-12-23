---
id: m17
titolo: The words of rotation
sottotitolo: Twenty-four terms for describing bodies that turn, the causes of their rotation and the quantities that are conserved, with their precise meaning and the confusions that are met most often
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: angular position and velocity; angular acceleration; relation between angular and linear quantities; rigid body; moment of inertia; torque and angular acceleration; angular momentum; conservation of angular momentum; rolling without slipping; gyroscopes and precession
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, all the paragraphs; Bureau international des poids et mesures, The International System of Units (SI Brochure, 9th edition, 2019), on the radian
---
## How to use these entries {#uso}

The entries are ordered as they are met in studying a rotation: first how it is described, then what changes it, finally what is conserved. Each entry gives the meaning that the term has in the modules of {{pianeta}} and, where needed, a frequent confusion. Ravi Menon collected them in the notebook that he takes to the examination, and he is the first to say that the confusions are those into which he fell himself.

## Describing a rotation {#descrivere}

**Axis of rotation.** The straight line around which the points of a body describe circles. The points on the axis stay still.

**Radian.** The angle that subtends an arc as long as the radius. A complete revolution is $2\pi$ radians. The international system considers it a dimensionless derived unit. *Frequent confusion:* using degrees or revolutions per minute in formulas that, like $v = \omega r$, hold only with angles in radians.

**Angular velocity.** The rate at which the angle changes, in radians per second. It is the same for all the points of a rigid body. *Frequent confusion:* mixing it up with the velocity of the single points, which grows with the distance from the axis.

**Angular acceleration.** The rate at which the angular velocity changes, in radians per second squared.

**Period and frequency of rotation.** The time of one revolution and the number of revolutions per unit of time. The angular velocity is $2\pi$ times the frequency. The day of {{pianeta}}, {{dayH|1}} hours long, is the period of rotation of the planet with respect to the star.

**Centripetal and tangential acceleration.** The two components of the acceleration of a rotating point: the first, $\omega^2 r$, directed towards the axis, is there even at constant angular velocity; the second, $\alpha r$, along the circle, is there only if the rotation speeds up or slows down.

**Rigid body.** A body in which the distances between the points stay fixed. It is a model: real bodies deform, and the module on the limits shows when the deformation counts.

## What changes a rotation {#cambia}

**Torque.** The capacity of a force to make a body rotate about an axis: the product of the force and the distance of the axis from the straight line along which the force acts, called the lever arm. It is measured in newton metres. *Frequent confusion:* the newton metre of torque has the same dimensions as the joule, but indicates a different quantity, which is always expressed in newton metres.

**Moment of inertia.** The sum of the masses of the pieces of a body times the square of their distances from the axis. It measures the resistance of the body to a change in its angular velocity. *Frequent confusion:* speaking of the moment of inertia of a body without saying with respect to which axis.

**Radius of gyration.** The distance from the axis at which all the mass would have to be concentrated in order to have the same moment of inertia. For a solid cylinder it is the radius divided by the square root of two.

**Second law of rotation.** The resultant torque of the external forces is equal to the moment of inertia times the angular acceleration, for a rigid body with a fixed axis. In general form, it is equal to the rate of change of the angular momentum.

**Parallel-axis theorem.** The moment of inertia with respect to an axis is that with respect to the parallel axis through the centre of mass plus the mass times the square of the distance between the two axes.

**Principal axes.** Three perpendicular directions of a body with respect to which the angular momentum is parallel to the angular velocity. In a symmetrical body they coincide with the axes of symmetry.

**Physical pendulum.** A rigid body that oscillates around a pivot away from its centre of mass. Its period depends on the moment of inertia with respect to the pivot.

## Energy and angular momentum {#conserva}

**Kinetic energy of rotation.** The energy of a rotating body, $\tfrac12 I \omega^2$. *Frequent confusion:* thinking that when the revolutions double the energy doubles; it becomes four times as large.

**Angular momentum.** For a rigid body with a fixed axis, the product of the moment of inertia and the angular velocity; for a point-like body, the mass times the velocity times the distance of the reference point from the straight line of the motion. It is a vector, directed along the axis according to the right-hand rule.

**Conservation of angular momentum.** If the resultant torque of the external forces is zero, the angular momentum of a system stays constant. *Frequent confusion:* deducing that the energy of rotation is conserved too; the skater who closes her arms proves the contrary.

**Rolling without slipping.** Motion in which the point of contact with the ground is instantaneously at rest, and the velocity of the centre is $\omega R$. The static friction that makes it possible does no work.

**Precession.** The slow rotation of the axis of a rapidly spinning body, produced by a torque perpendicular to the angular momentum. It concerns tops, gyroscopes and planets.

**Nutation.** A small oscillation of the axis superimposed on precession, for example after a knock.

**Gyroscope.** A rapidly spinning rotor mounted in a suspension that leaves it free to orient itself. Its axis keeps its direction with respect to the stars.

**Flywheel.** A rotor built to store kinetic energy of rotation and give it back. Its maximum energy per kilogram depends on the ratio between the strength of the material and its density.

**Tip-speed ratio.** For a wind turbine, the ratio between the velocity of the tip of the blades and that of the wind. For a three-bladed rotor the best efficiency is obtained at around seven.

**Leap second.** A second added to or taken from civil time to keep it close to the rotation of the Earth. On Earth twenty-seven of them were added between 1972 and 2016, and from 2027 no more will be added.

## Check questions {#controllo}

::: esercizio The units [base]
In what units are the moment of inertia, the torque of a force and the angular momentum measured?
>>> soluzione
Kilogram metres squared, newton metres, kilogram metres squared per second.
:::

::: esercizio The lever arm [base]
A force of 50 N acts along a straight line that passes 20 cm from the axis. What is its torque? And if the line passed through the axis?
>>> soluzione
$50 \times 0.20 = 10$ N·m. If the line passes through the axis, the lever arm is zero and so is the torque.
:::
