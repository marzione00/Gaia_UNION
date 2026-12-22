---
id: m15
titolo: Words of trajectories
sottotitolo: A reasoned glossary of the terms used on the planet, each with an example and with the misunderstanding that it helps to avoid
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: composition of motions; parabolic motion; time of flight; maximum height; range of a projectile; uniform circular motion; period, frequency and angular velocity; centripetal acceleration; tangential and normal components of acceleration; relative motion in launches; limits of kinematic idealisations
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, sections “Glossary” and “Annotated list of formulas”
---
## How to read the glossary {#uso}

The entries follow the order of the modules of the planet, from launches to circular motion. Each entry gives a short definition, an example taken from the planet and, when needed, the most frequent misunderstanding. Words in italics refer to other entries. Many words of the glossary have a vaguer meaning in everyday language: range, trajectory, acceleration. In the modules of the planet they always have the precise meaning given here, with their units of measurement, and it is best to use them in the same way in reports and in problems, so as not to confuse the reader.

## Launches {#lanci}

**Composition of motions.** The principle according to which a motion in the plane can be studied as the sum of two motions in perpendicular directions, independent of each other. It holds when the accelerations in the two directions do not depend on each other, as for gravity without air.

**Projectile.** Any object that is launched and then left to move under the action of gravity alone: a ball, a jet of water, a line, a parcel released by a drone. The word does not imply a weapon.

**Horizontal launch.** Launch with a horizontal initial velocity from a height $h$. The *time of flight* is $\sqrt{2h/g}$, whatever the velocity.

**Oblique launch.** Launch with an initial velocity inclined at an angle $\theta$ to the horizontal. The initial components are $v_0\cos\theta$ and $v_0\sin\theta$.

**Trajectory.** The curve described by the projectile. Without air, it is an arc of a parabola, with equation $y = x\tan\theta - g x^2/(2v_0^2\cos^2\theta)$. It must be distinguished from the *equation of motion*, which also says when the projectile passes through each point.

**Vertex.** The highest point of the trajectory, at which the vertical component of the velocity vanishes. The velocity at the vertex is $v_0\cos\theta$ and is still different from zero, except for a vertical launch.

**Time of flight.** The duration of the flight. At a constant level it is $2v_0\sin\theta/g$.

**Maximum height.** The height of the vertex above the launching point, $v_0^2\sin^2\theta/(2g)$.

**Range.** The horizontal distance between the launching point and the point of arrival. At a constant level it is $v_0^2\sin 2\theta/g$, and it is greatest at 45 degrees without air. Two *twin angles*, which differ by equal amounts from 45 degrees, give the same ideal range.

**Safety parabola.** The curve that encloses all the possible trajectories with a given launching velocity. The points under it are reached with two angles, those on the curve with only one, those outside with none.

**Relative velocity.** The velocity of an object measured by a moving observer, equal to the vector difference between the velocity of the object and that of the observer with respect to the ground. It explains the slanting rain seen from a rover and the parcel that falls beyond the target.

## Circular motion {#circolare}

**Uniform circular motion.** Motion along a circle at constant speed. It is accelerated, because the direction of the velocity changes.

**Period and frequency.** The period $T$ is the duration of one turn; the frequency $f = 1/T$ is the number of turns per second, in hertz.

**Angular velocity.** The angle described by the radius in unit time, $\omega = 2\pi/T$, in radians per second. It is the same for all the points of a rotating rigid body.

**Tangential velocity.** The velocity of a point along the circle, $v = \omega r$, tangent to the circle. It grows with the distance from the axis.

**Centripetal acceleration.** The acceleration of uniform circular motion, directed towards the centre, with magnitude $v^2/r = \omega^2 r$. It must be distinguished from a force, because it is the acceleration that some force, the friction of the wheels, the tension of a rope or the gravity of a planet, must produce for the object to turn.

**Tangential and normal acceleration.** The two components of the acceleration in a curvilinear motion: the tangential one, parallel to the velocity, changes its magnitude; the normal one, perpendicular, changes its direction and is $v^2/\rho$.

**Radius of curvature.** The radius $\rho$ of the circle that best approximates the trajectory near a point. For the trajectory of a line, at the vertex, it is $v^2/g$.

**Grazing orbit.** The circular orbit of a hypothetical projectile launched horizontally so fast that it goes on falling without ever touching the ground, with velocity $\sqrt{gR}$.

## Limits {#limiti}

**Air resistance.** The acceleration opposite to the velocity produced by the air. It makes trajectories asymmetrical, shortens ranges and shifts the best angle below 45 degrees.

**Magnus effect.** The deviation of an object that spins as it flies through the air, like a football struck off centre.

**Idealisation.** A model that consciously neglects some effects to make the problem solvable: the parabola neglects the air, the spin of the projectile, the curvature and the rotation of the planet. An idealisation is useful as long as the effects neglected are small compared with the precision of interest.

## Check questions {#controllo}

::: esercizio Find the misunderstanding [base]
A student writes: “At the vertex of the trajectory the velocity is zero, and the centripetal acceleration is zero”. Correct both statements for an oblique launch without air.
>>> soluzione
At the vertex only the vertical component of the velocity is zero; the horizontal one is $v_0\cos\theta$. The acceleration is $g$ downwards, perpendicular to the velocity: it is entirely normal, and is $v^2/\rho$ with $\rho = v_0^2\cos^2\theta/g$.
:::

::: esercizio Matching [base]
Match each quantity with its unit: angular velocity, frequency, centripetal acceleration, period, radius of curvature.
>>> soluzione
Angular velocity in rad/s; frequency in Hz, that is turns per second; centripetal acceleration in m/s²; period in seconds; radius of curvature in metres.
:::

::: esercizio True or false [base]
Say whether each statement is true or false: two points of a rotating platform have the same angular velocity; an object in uniform circular motion has zero acceleration; the range at a constant level is greatest at 45° even with a lot of air.
>>> soluzione
True. False: it has a centripetal acceleration $v^2/r$. False: with air resistance the best angle is less than 45°.
:::
