---
id: m03
titolo: Moving frames and rotating axes
sottotitolo: What changes and what stays when the same motion is described from the tower, from the rover and from the stars
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: reference frames; change of axes and rotations; invariance of the magnitude and of the scalar product; relative velocity; scalar product; Cartesian components; trigonometry and radians
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraphs “Change of axes: the vector stays, the components change” and “Relative vectors: what is observed depends on who observes”; G. Galilei, Dialogue concerning the two chief world systems (1632), second day; the discussion at the observatory is invented
c-px: 3*cos(pi/6)+4*sin(pi/6)
c-py: -3*sin(pi/6)+4*cos(pi/6)
c-pm: sqrt(px^2+py^2)
c-qx: 4*cos(pi/6)-1*sin(pi/6)
c-qy: -4*sin(pi/6)-1*cos(pi/6)
c-pq: px*qx+py*qy
c-ux: 6*cos(pi/4)
c-rx: ux-10
c-rv: sqrt(rx^2+ux^2)
c-rb: 360-atan(-rx/ux)*180/pi
c-om: 2*pi/(dayH*3600)
c-ac: om^2*R*1000
c-ap: 100*ac/g
c-co: 2*om*20*sin(pi/4)
c-cd: 0.5*co*600^2
---
## Three observers and a sand devil {#tre}

The ruined observatory to the east of the colony still has its dome, though no longer its telescope, and a terrace that overlooks the plain. Ada Ferri takes the class there on clear days. That afternoon, while the pupils are drawing the outline of the dunes, a sand devil crosses the plain, a thin rotating column that advances as fast as a runner. At the same moment Selin Aydın’s rover passes along the track at the foot of the observatory, heading east, and one of Kwame Mensah’s drones flies over the scene.

Ada asks the class to describe the motion of the sand devil. The pupils on the terrace see it move towards the north-east at about 6 metres per second. Selin, who is driving east at 10 metres per second, sees it move backwards and towards the north instead, that is towards the north-west. Kwame, hovering above the plain, sees it as the pupils do. Three observers, three descriptions, and none of them wrong. The velocity of an object makes sense only with respect to a reference, and this chapter shows how to pass from one reference to another without losing consistency.

## What a reference frame is {#definizione}

A reference frame is a body, or a set of bodies at rest with respect to one another, relative to which positions and velocities are measured, with an origin, three axes and a clock. The terrace of the observatory is one frame; Selin’s rover is another; the distant stars define a third. The choice is free, and it is best made so that the problem becomes simple: to describe the motion of a passenger inside the rover the rover is best, to describe the motion of the rover the ground is best, to describe the motion of the planet around the star a frame tied to the star is best.

Within the same frame different axes can then be chosen: with the $x$ axis towards the east or towards the north, with the origin on the tower or on the cairn. Choosing the axes and choosing the frame are two different operations. To change the axes means to describe the same situation with other numbers; to change the frame means to look at it from another body, which may be moving with respect to the first.

## From the ground to the rover {#galileo}

Let $\vec V$ be the velocity of the rover with respect to the ground, constant. A point that is at $\vec r$ with respect to the ground is, with respect to the rover, at $\vec r\,' = \vec r - \vec V t$, if at time zero the two origins coincide. Differentiating with respect to time we obtain the rule for the composition of velocities:

$$ \vec v\,' = \vec v - \vec V . $$

The velocity of the sand devil with respect to the ground has components $(6\cos 45^\circ,\ 6\sin 45^\circ) \approx ({{ux|2}},\ {{ux|2}})$ m/s, with the $x$ axis towards the east and the $y$ axis towards the north. The velocity of the rover is $(10,\ 0)$ m/s. With respect to the rover the sand devil therefore has a velocity of about $({{rx|2}},\ {{ux|2}})$ m/s: a magnitude of about {{rv|2}} m/s and a course of about {{rb|0}} degrees, towards the north-west, as Selin had said.

This transformation bears the name of Galileo. In the Dialogue of 1632 Galileo described an imaginary experiment in the hold of a ship: butterflies flying, fish in a bowl, drops falling from a vessel. If the ship proceeds with uniform motion and without jolts, none of these phenomena allows those in the hold to understand whether the ship is still or moving. The laws of mechanics have the same form in all frames that move with uniform rectilinear motion with respect to one another. This is the principle of Galilean relativity, and the frames in which the principle of inertia holds are called inertial.

In Galileo’s transformation velocities change, while accelerations stay the same, because $\vec V$ is constant and its derivative is zero. For this reason forces, which by Newton’s second law are linked to accelerations, are the same for all inertial observers. The rover and the terrace measure different velocities for the sand devil, and the same acceleration.

## Rotating the axes without moving anything {#rotazione}

A change of axes is a simpler and subtler operation. The arrow stays where it is; only the directions with respect to which its components are measured change. Ada shows this on the floor of the terrace, where she has drawn an arrow with components $(3,\ 4)$ in metres, with the axes along the rows of slabs. Then she draws a second pair of axes, rotated by 30 degrees anticlockwise, and asks for the components to be measured again.

The new components are calculated by projecting the arrow on the new axes. If the axes rotate by an angle $\varphi$, the components in the new system are

$$ x' = x\cos\varphi + y\sin\varphi, \qquad y' = -x\sin\varphi + y\cos\varphi . $$

With $\varphi = 30^\circ$ Ada’s arrow has components of about $({{px|3}},\ {{py|3}})$ m. The numbers have both changed; the magnitude, by contrast, is still $\sqrt{{{px|3}}^2 + {{py|3}}^2} \approx {{pm|3}}$ m, as before. The magnitude of a vector is an invariant under rotation: it depends only on the arrow, whatever the axes chosen to describe it.

The formula is easily remembered with a picture. Rotating the axes anticlockwise is equivalent to rotating the arrow clockwise by the same angle, keeping the axes still. The new components are therefore those that the arrow would have if it were turned backwards. Those who confuse the two points of view get the sign of the sines wrong, and it is one of the commonest mistakes in problems on inclined planes, where the axes are rotated to align them with the slope. The paragraph [Change of axes](unit:physics-02#s-0-17) of the book discusses it in detail.

## What stays the same {#invarianti}

The magnitude is the simplest invariant. There is another, equally important: the scalar product of two vectors, $\vec a \cdot \vec b = a_x b_x + a_y b_y$. With $\vec a = (3,\ 4)$ and $\vec b = (4,\ -1)$ the scalar product is $12 - 4 = 8$. In the axes rotated by 30 degrees, $\vec b$ has components of about $({{qx|3}},\ {{qy|3}})$, and the scalar product calculated with the new components is about {{pq|2}}, the same value.

The invariance is no coincidence. The scalar product can also be written as $|\vec a|\,|\vec b|\cos\theta$, where $\theta$ is the angle between the two arrows, and magnitudes and angle between the arrows are properties of the arrows, independent of the axes. A later module proves it with every step. The consequence is profound: every physical quantity calculated with a scalar product, like the work of a force along a displacement, has the same value for anyone who calculates it, with any orientation of the axes.

Invariants are the objective part of a description. The components of a vector depend on a choice of the observer; the magnitude, the angles between vectors, the scalar products do not. When two people compare their calculations, it is best to compare the invariants: if they coincide, the two descriptions are consistent even if the intermediate numbers differ.

## The planet that turns {#rotazione-pianeta}

The terrace of the observatory seems an inertial frame, and for almost all purposes it is. Strictly speaking, however, it rotates together with the planet. On {{pianeta}} the day lasts about {{dayH|2}} hours, and the angular velocity of rotation is

$$ \omega = \frac{2\pi}{T_\text{day}} \approx {{om}}\ \mathrm{rad/s} . $$

A point of the equator, {{R|0}} km from the axis, describes a circle with a centripetal acceleration $\omega^2 R \approx {{ac|3}}$ m/s², about {{ap|2}} per cent of gravity. It is little, and it is noticed only in very precise measurements of gravity: a gravimeter at the equator reads a value slightly smaller than one at the poles, partly for this reason.

The rotation has a second, more surprising effect. A body that moved freely over the surface, without friction and without corrections, would appear to an observer fixed to the ground as deflected sideways, to the right in the northern hemisphere and to the left in the southern one. It is the effect of the Coriolis force, an apparent force, that is the way in which a rotating frame describes a motion that, seen from the stars, is rectilinear. At a latitude of 45 degrees, for a body moving horizontally at 20 m/s, the lateral acceleration is $2\omega v \sin 45^\circ \approx {{co}}$ m/s². In ten minutes a free body would shift sideways by about {{cd|0}} metres. Kwame’s drone, which is guided, corrects this effect together with the wind without the pilot noticing; for the masses of air that form the planet’s winds, which move for days, the effect is decisive instead.

## The stars as a reference {#stelle}

At night, from the terrace, the stars are seen to turn around a point of the sky, the celestial pole, once every sidereal day. In the frame of the terrace it is the stars that rotate; in the frame of the stars it is the planet that rotates. The two descriptions are kinematically equivalent: we pass from one to the other with a rotation that depends on time. From the dynamical point of view, however, the two descriptions differ. In the frame of the stars Newton’s laws hold without corrections; in the frame of the terrace apparent forces, centrifugal and Coriolis, are needed to explain the motions.

For this reason astronomers define the most accurate frames with very distant objects. The international celestial reference frame used today is fixed by the positions of hundreds of quasars, galactic nuclei so distant that their apparent motion in the sky is negligible, observed with radio telescopes spread over the whole Earth. Its orientation is stable to within a few tens of microseconds of arc. An open question, told in another module of this planet, asks whether a privileged frame exists on the cosmological scale too.

## What to take with you {#portare}

Every description of a motion presupposes a reference frame, and the same velocity has different values in different frames. Between frames in uniform motion velocities are combined with Galileo’s rule, and accelerations stay equal. Changing the axes within the same frame changes the components and leaves magnitudes, angles and scalar products unchanged. Rotating frames, like the surface of a planet, are almost inertial, and the small differences appear as apparent forces.

## Check questions {#controllo}

::: esercizio The rover and the rain of sand [medio]
The wind raises sand that, with respect to the ground, moves horizontally towards the west at 4 m/s. Selin’s rover travels east at 10 m/s. With what velocity does the sand strike the windscreen, as seen from the rover?
>>> soluzione
$\vec v\,' = \vec v - \vec V = (-4,\ 0) - (10,\ 0) = (-14,\ 0)$ m/s: the sand arrives from the east at 14 m/s, faster than for an observer at rest.
:::

::: esercizio Axes rotated by 90 degrees [medio]
A vector has components $(2,\ 5)$. Write its components in axes rotated by 90° anticlockwise and check that the magnitude does not change.
>>> soluzione
With $\varphi = 90^\circ$: $x' = 2 \cdot 0 + 5 \cdot 1 = 5$ and $y' = -2 \cdot 1 + 5 \cdot 0 = -2$. The magnitude is $\sqrt{29}$ in both cases.
:::

::: esercizio Gravity at the equator [avanzato]
A gravimeter at the equator of {{pianeta}} measures the acceleration of a falling body with respect to the ground. By how much does it differ from the gravity that an observer in the frame of the stars would measure, at the same distance from the centre? In which direction?
>>> soluzione
The gravimeter is in a rotating frame, and its reading is reduced by the centripetal acceleration, about {{ac|3}} m/s², equal to about {{ap|2}} per cent of gravity: it reads less than an inertial observer would.
:::
