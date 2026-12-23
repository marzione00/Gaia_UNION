---
unit: physics-02
titolo: Vectors and reference frames
sottotitolo: Quantities with a direction, axes and components
volume: Physics volume
fonte: Dispensa di fisica, sections 0.6-0.21, 0.38 and materials from sections 0.22, 0.23, 0.24, 0.43
origine: dispensa
---
## Before you start {#apertura}

A rover advances eastwards while the ground drags a sensor sideways. The two components of the velocity are known, yet their numerical sum gives a wrong value for the speed of the sensor. To describe displacements, velocities and forces we need a quantity that carries its own direction and sense as well as its magnitude.

The chapter builds the language of vectors starting from geometry and trigonometry: reference frames and coordinates, sum and difference, components, unit vectors, scalar product and vector product, relative vectors and change of axes. The path closes with a general strategy for translating a physical situation into vectors, many case studies and exercises. The chapter assumes the ideas on [measurements and uncertainties](unit:physics-01) and prepares for [kinematics](unit:physics-03).

## Euclidean geometry and analytic geometry {#s-0-6}

::: storia Coordinates, curves and equations
Analytic geometry was not simply born when somebody drew two perpendicular axes. In the seventeenth century Descartes and Fermat independently developed methods for matching algebraic relations with geometric loci, although they started from different points of view. Fermat tended to start from an equation in order to study its locus; Descartes tackled geometric constructions by translating them into algebraic relations. The modern Cartesian plane is a later arrangement of those ideas, and Descartes’s own figures look different from it.  [1, 2](#fonti)
:::

Analytic geometry provides the first quantitative model of space. In the Cartesian plane, the distance between $A=(x_1,y_1)$ and $B=(x_2,y_2)$ follows from Pythagoras’ theorem:

$$d(A,B)=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.$$

The midpoint is

$$M=\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right).$$

A non-vertical straight line can be written as $y=mx+q$, where $m$ is the slope. Between two points,

$$m=\frac{y_2-y_1}{x_2-x_1}.$$

A circle with centre $(x_c,y_c)$ and radius $R$ satisfies

$$(x-x_c)^2+(y-y_c)^2=R^2.$$

The parabola $y=ax^2+bx+c$ appears in the ideal trajectories of projectiles and in parabolic mirrors. The ellipse appears in Keplerian orbits. Analytic geometry allows us to pass from a figure to an algebraic relation and back.

Similarity is just as important. If two triangles have the same angles, their corresponding sides are proportional. This principle underlies triangulation, the measurement of distances that cannot be reached directly and the use of shadows to estimate heights.

The formulas for area and volume should be read as scaling laws. If all the lengths of an object are multiplied by $k$, its areas are multiplied by $k^2$ and its volumes by $k^3$. This is why a geometrically similar animal that is twice as long has about eight times the mass, while the cross-section of its bones grows only by a factor of four.

## Trigonometry, angles and radians {#s-0-7}

In a right-angled triangle, sine, cosine and tangent link an angle to the ratios between the sides:

$$\sin\theta=\frac{\text{opposite side}}{\text{hypotenuse}},
\quad
\cos\theta=\frac{\text{adjacent side}}{\text{hypotenuse}},
\quad
\tan\theta=\frac{\sin\theta}{\cos\theta}.$$

The unit circle extends these functions to any angle. The point with coordinates $(\cos\theta,\sin\theta)$ moves round the circle and makes the signs in the four quadrants visible.

The natural unit of angle is the **radian**. An angle $\theta$ in radians is defined by the ratio between the length of the arc $s$ and the radius $r$:

$$\theta=\frac{s}{r}.$$

Since a circle has length $2\pi r$, a full turn equals $2\pi\,\mathrm{rad}=360^\circ$. The formulas of differential calculus for sine and cosine take a simple form only if the angle is expressed in radians.

Among the most widely used identities:

$$\sin^2\theta+\cos^2\theta=1,$$

$$\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta,$$

$$\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta.$$

The inverse functions $\arcsin$, $\arccos$, $\arctan$ return an angle, but the quadrant must be checked with a drawing or with the function $\operatorname{atan2}$.

For small angles expressed in radians,

$$\sin\theta\simeq\theta,
\qquad
\tan\theta\simeq\theta,
\qquad
\cos\theta\simeq1-\frac{\theta^2}{2}.$$

These approximations underlie the harmonic pendulum, paraxial optics and many linearisations.

::: nota Core II – Directions, components and vectors
When orientation matters, a single number is not enough. Vectors allow us to keep magnitude, direction and sense together; the distinction between vector, components, origin and observer avoids many mistakes that come back in kinematics and dynamics.
:::

## Why a number, by itself, is sometimes not enough {#s-0-8}

Many physical quantities are described completely by a numerical value and a unit of measurement. Saying that a bottle contains $1.5\un{L}$, that a lesson lasts $90\un{min}$ or that a room is at $22\,{}^\circ\mathrm{C}$ is sufficient to communicate the relevant quantity. These quantities are called **scalars**.

Other quantities lose their meaning if the orientation is left out. A displacement of $2\un{km}$ can lead towards the station or away from it; a force of $20\un{N}$ can lift an object, press it against a table or drag it sideways. In these cases we need a **vector** quantity, characterised by magnitude, direction and sense.

The distinction concerns the information that is needed, as well as the notation. The speedometer of a car measures the magnitude of the velocity; a navigation system must also know its direction. Two cars with the same speedometer reading can therefore have opposite vector velocities.

::: quotidiano A walk that returns to its starting point
A person walks $500\un{m}$ northwards and then $500\un{m}$ southwards. The total distance is $1\un{km}$; the final displacement is zero. Distance adds up the lengths of the stretches covered, while displacement compares only the final position with the initial one. The former is a non-negative scalar, the latter is a vector.
:::

![Schematic diagram, not to scale: the distance adds the two stretches, while the displacement compares only the initial and final positions. The vertical arrangement represents the directions north and south.](fig/physics-02-01.svg "618x259")

## How the language of vectors took shape {#s-0-9}

::: storia From ancient geometry to vector calculus
Ancient geometry was able to compare lengths, angles and directions long before the word “vector” existed. In Euclid’s *Elements* geometric quantities were treated through constructions and proportions, without being identified with pairs or triples of numbers  [3](#fonti). In the seventeenth century Descartes and Fermat developed, with different and largely independent methods, ways of linking equations and geometric loci; the modern Cartesian plane is a later arrangement of those ideas  [1, 2](#fonti).

The modern notion of vector matured above all in the nineteenth century. Hamilton introduced quaternions to represent orientations and rotations in space; Grassmann developed a much more general algebra of extensions  [4, 5](#fonti). At the end of the century Gibbs and Heaviside contributed, along partly independent routes, to the selection and spread of the three-dimensional formalism that is common in physics today. Gibbs was influenced both by quaternions and by Grassmann’s algebra; Heaviside reformulated electromagnetic calculus by eliminating the scalar part of the quaternions. Vector sum, scalar product and vector product therefore came out of a confrontation between competing mathematical programmes and out of concrete needs of physics, rather than from a simple linear extraction from a single system  [6, 7](#fonti).
:::

Modern notation was not an inevitable outcome. Hamilton’s quaternions described rotations effectively, but required an algebraic structure wider than three-dimensional arrows alone. Grassmann proposed a general language for extensive quantities, which remained little read for a long time. The vector calculus of Gibbs and Heaviside spread because it isolated operations that were useful to the mathematical physics of the time and was well suited to Maxwell’s equations. It was a practical and theoretical choice, more than a simple replacement of the “old” by the “new”.

The vector product is particularly natural in three-dimensional space, although there are other ways of representing oriented areas and rotations. Differential forms, tensors and geometric algebra provide wider generalisations. Here ordinary vector calculus is enough, suited to components, projections and resultants in the mechanics of point particles.

Vectors are more than exercise-book arrows: they answer the general problem of representing and combining oriented quantities without losing information.

![](fig/physics-02-02.svg "531x70")

## Reference frames, axes and coordinates {#s-0-10}

A geometric vector does not change when we rotate only the axes used to describe it: in a *passive change of basis* the components change and the geometric arrow stays the same. This fact should be kept distinct from a shift of the origin and from the passage to a physical observer in motion. The position of a point depends on the origin; the velocity also depends on the observer; the components of any vector depend on the basis. Distinguishing these three operations avoids attributing to the phenomenon a change that belongs only to its description.

In the plane we generally choose two perpendicular axes, $x$ and $y$, and the unit vectors $\vers i$ and $\vers j$. A unit vector is a vector of magnitude one that fixes a positive direction. Every vector in the plane can be written as

$$\vect A=A_x\vers i+A_y\vers j.$$

The quantities $A_x$ and $A_y$ are numbers with a sign. The sign does not indicate a “negative length”: it marks the sense with respect to the chosen axis.

::: nota The reference frame is a choice, not a natural fact
On a straight road we may take as positive the direction towards the centre or the one towards the outskirts. Both choices are correct. The signs of the components will change, the phenomenon will not. A physical solution must be consistent with the initial choice; it need not try to guess an “absolutely positive” direction.
:::

### From geometric form to components {#dalla-forma-geometrica-alle-componenti}

If a vector of magnitude $A$ forms an angle $\theta$ with the positive $x$ axis, its arrow is the hypotenuse of a right-angled triangle. The components are the oriented legs:

::: legge From magnitude and direction to components
$$A_x=A\cos\theta,\qquad A_y=A\sin\theta.
\tag{1}$$
:::

Equation (1) is a projection onto the two axes, and it must not be applied without checking the quadrant.

![](fig/physics-02-03.svg "338x200")

The result should be read before it is calculated. If the vector is in the second quadrant, $A_x$ must be negative and $A_y$ positive. If a calculator returns two positive components, the mistake is almost certainly in the angle or in the angular unit that has been set.

The inverse step uses Pythagoras’ theorem and a function that recognises the quadrant:

::: legge From components to magnitude and direction
$$A=\sqrt{A_x^2+A_y^2},\qquad
\theta=\operatorname{atan2}(A_y,A_x).$$
:::

The function $\operatorname{atan2}$ is preferable to $\arctan(A_y/A_x)$ alone, because two opposite vectors can have the same ratio $A_y/A_x$ and yet directions that differ by $180^\circ$.

::: quotidiano Coordinates on the screen and coordinates in the world
The screen of a smartphone often uses a vertical axis pointing downwards, while in mathematical graphs the $y$ axis usually points upwards. The same movement of the finger can therefore have components of different sign in the two systems. Graphics software, video games, robotics and GIS systems must state precisely which convention they adopt.
:::

### Rotation of the axes and invariant quantities {#rotazione-degli-assi-e-grandezze-invarianti}

The components of a vector depend on the chosen basis, while the geometric vector does not change. If the axes are rotated anticlockwise by an angle $\theta$, the new components are

$$\begin{pmatrix}v_{x'}\\v_{y'}\end{pmatrix}
=
\begin{pmatrix}
\cos\theta&\sin\theta\\
-\sin\theta&\cos\theta
\end{pmatrix}
\begin{pmatrix}v_x\\v_y\end{pmatrix}.$$

This is a *passive* rotation: the description changes, the arrow in space does not.

::: approfondimento Proof: Conservation of the magnitude under a rotation
**Assumptions.** The matrix $R$ is the plane rotation matrix written above and $\vect v'=R\vect v$.

**Steps.** Since $R^{\mathsf T}R=I$,

$$|\vect v'|^2=(R\vect v)^{\mathsf T}(R\vect v)
=\vect v^{\mathsf T}R^{\mathsf T}R\vect v
=\vect v^{\mathsf T}\vect v=|\vect v|^2.$$

**Physical meaning.** The number obtained from $v_x^2+v_y^2$ does not depend on the arbitrary orientation of the axes. The same idea anticipates the role of invariants in physical theories.

**Limits of validity.** A generic transformation does not preserve the magnitude. The property depends on the orthogonality of the matrix and on the Euclidean metric that is used.
:::

![A change of basis should be kept distinct from a physical rotation of the object and from a change of observer.](fig/physics-02-04.svg "367x202")

## Sum and difference: composing displacements, velocities and forces {#s-0-11}

The vector sum translates a succession of changes. If a person first covers $\vect s_1$ and then $\vect s_2$, the overall displacement is

$$\vect s=\vect s_1+\vect s_2.$$

Geometrically, the tail of the second vector is placed on the tip of the first. The resultant vector joins the initial point to the final one. In components, the same construction becomes

$$\vect A+\vect B=(A_x+B_x)\vers i+(A_y+B_y)\vers j.$$

![](fig/physics-02-05.svg "201x161")

The difference $\vect A-\vect B$ is interpreted as a sum with the opposite vector, $\vect A+(-\vect B)$. It is the natural form for calculating errors, variations and relative quantities. The change in velocity, for example, is $\Delta\vect v=\vect v_f-\vect v_i$.

Multiplying a vector by a scalar $\lambda$ means changing its magnitude by a factor $|\lambda|$. If $\lambda<0$, the sense is reversed. This operation appears continually in physical laws: momentum is $m\vect v$, weight is $m\vect g$, the elastic force is $-k\vect x$.

::: nota Reading guide
When several vectors are expressed in the same reference frame, the sum by components is a separate bookkeeping of the directions. What happens along $x$ is not mixed up with what happens along $y$. The method does not replace the drawing: the drawing prevents mistakes of sense, the calculation produces the precise value.
:::

## Unit vectors, projections and components along oblique directions {#s-0-12}

The unit vector associated with a non-zero vector is

$$\vers u_A=\frac{\vect A}{|\vect A|}.$$

It keeps direction and sense, but has magnitude one. It is useful when we want to separate geometry from the physical quantity. We can write, for example, $\vect v=v\vers u_v$: the number $v$ says how fast we are moving, the unit vector says where to.

A **projection** measures how much of a vector acts along a chosen direction. If $\vers u$ is a unit vector, the scalar component of $\vect A$ along $\vers u$ is

$$A_{\parallel}=\vect A\cdot\vers u,$$

while the vector projection is

$$\operatorname{proj}_{\vers u}\vect A=(\vect A\cdot\vers u)\vers u.$$

::: quotidiano A climb does not use the whole of the cyclist’s velocity
A cyclist can have a velocity of magnitude $8\un{m/s}$, but only the component along the gradient contributes to the gain in height. The horizontal component describes the progress on the map; the vertical one describes how quickly the altitude increases. Sports applications derive these values by combining GPS, barometer and inertial sensors.
:::

## Scalar product: measuring alignment {#s-0-13}

For two vectors in the plane or in space,

::: legge Scalar product
$$\vect A\cdot\vect B=A_xB_x+A_yB_y+A_zB_z=AB\cos\varphi,$$
:::

where $\varphi$ is the smaller angle between the two vectors. The scalar product is positive when the vectors point mainly in the same direction, zero when they are perpendicular, negative when they point mainly in opposite directions.

This operation can be read as “magnitude of one vector times the component of the other along its direction”. It returns a scalar and creates no new vector. In mechanics the work done by a constant force is $W=\vect F\cdot\vect s$. A force perpendicular to the displacement does no work over that stretch; a force opposite to the displacement does negative work.

::: quotidiano Pushing a trolley
If we push the handle of a trolley at a downward angle, the horizontal component of the force accelerates the trolley; the vertical component increases the pressure on the floor. Two people can apply the same total force and obtain different effects by choosing different angles. Projection allows us to separate these effects.
:::

## Vector product: orientation, area and rotation {#s-0-14}

The vector product $\vect A\times\vect B$ is a vector perpendicular to the plane identified by $\vect A$ and $\vect B$. Its magnitude is

$$|\vect A\times\vect B|=AB\sin\varphi.$$

The sense is determined by the right-hand rule. In components,

$$\vect A\times\vect B=
\begin{vmatrix}
\vers i&\vers j&\vers k\\
A_x&A_y&A_z\\
B_x&B_y&B_z
\end{vmatrix}.$$

The magnitude coincides with the area of the parallelogram built on the two vectors. In dynamics the same structure describes torque, $\vect\tau=\vect r\times\vect F$: what counts is the part of the force perpendicular to the arm.

::: quotidiano Why the handle is far from the hinges
Pushing a door near its hinges requires much more force than pushing it by the handle. The door does not “weigh more” near the hinges. What changes is the arm $r$ and therefore the torque $\tau=rF\sin\varphi$. The direction counts too: a push almost parallel to the door produces little torque.
:::

## Relative vectors: what is observed depends on who observes {#s-0-15}

When a quantity is measured with respect to a moving system, the subscripts must make the reference clear. The velocity of $A$ with respect to $C$ is obtained from

::: legge Galilean composition of velocities
$$\vect v_{A/C}=\vect v_{A/B}+\vect v_{B/C}.$$
:::

A person walking along the corridor of a train has one velocity with respect to the carriage and a different velocity with respect to the ground. A swimmer has one velocity with respect to the water and a different velocity with respect to the bank. The relation is Galilean: close to the speed of light it must be replaced by the relativistic composition of velocities. The vector relation prevents us from adding quantities that refer to different systems without saying so.

![](fig/physics-02-06.svg "255x141")

## Free vectors, bound vectors and position of the point of application {#s-0-16}

In elementary language a vector is often represented as an arrow that can be translated parallel to itself without changing its meaning. This representation describes a **free vector**: magnitude, direction and sense count, while the point where the arrow is drawn does not. A displacement of $3\un{m}$ eastwards, for example, can be drawn in any area of the sheet, provided that length and orientation stay the same.

Some vector quantities, however, cannot be treated in this way. A force applied to a rigid body produces effects that also depend on the point of application. Pushing a door by the handle and pushing it near the hinges are not equivalent operations, even though the force may have the same magnitude and the same direction. In this case we speak of a **bound vector**: the arrow must be associated with a line of action and, when rotation is studied, also with its position with respect to a pivot.

The position of a point is instead represented by a **position vector**

$$\vect r= x\vers i+y\vers j+z\vers k,$$

which starts from the chosen origin and ends at the point. If the origin changes, the components of $\vect r$ change, while the physical point does not. The difference between two position vectors,

$$\Delta\vect r=\vect r_B-\vect r_A,$$

is the displacement from $A$ to $B$. This difference does not depend on the choice of origin: if the same translation is added to both positions, it cancels in the subtraction.

![](fig/physics-02-07.svg "284x195")

::: nota Three questions before using an arrow
When a vector quantity appears, it is worth asking: can the arrow be translated without changing the problem? Does the point of application produce rotational effects? Does the arrow represent a position with respect to an origin or a difference between two positions? These questions keep us from treating in the same way geometric objects that have different physical roles.
:::

## Change of axes: the vector stays, the components change {#s-0-17}

Components are not absolute properties of the vector. They are the coefficients that describe the vector once a basis and its axes have been chosen. If the axes are rotated, the physical arrow stays the same, while the numbers that describe it change. This fact is essential for inclined planes, in navigation, in robotics and in any problem in which a natural direction does not coincide with the horizontal and vertical axes.

Let us consider two systems of axes with the same origin. The system $(x',y')$ is rotated by an angle $\alpha$ anticlockwise with respect to $(x,y)$. The new unit vectors are

$$\vers i'=\cos\alpha\,\vers i+\sin\alpha\,\vers j,
\qquad
\vers j'=-\sin\alpha\,\vers i+\cos\alpha\,\vers j.$$

The components of the vector along the new axes are obtained by means of projections:

::: legge Components after a rotation of the axes
$$A_{x'}=A_x\cos\alpha+A_y\sin\alpha,
\qquad
A_{y'}=-A_x\sin\alpha+A_y\cos\alpha.$$
:::

These equations do not rotate the vector: they rotate the way in which it is measured. As a check on the result, the magnitude must remain unchanged:

$$A_x^2+A_y^2=A_{x'}^2+A_{y'}^2.$$

If the magnitude changes, the calculation contains a mistake.

![](fig/physics-02-08.svg "297x215")

::: esempio The same force in two systems of axes
A force has components $\vect F=(30,40)\,\mathrm{N}$ along the horizontal and vertical axes. New axes rotated by $30^\circ$ are chosen. The components become

$$F_{x'}=30\cos30^\circ+40\sin30^\circ=45.98\un{N},$$

$$F_{y'}=-30\sin30^\circ+40\cos30^\circ=19.64\un{N}.$$

The magnitude in the old axes is $\sqrt{30^2+40^2}=50\un{N}$. In the new axes,

$$\sqrt{45.98^2+19.64^2}=50.0\un{N},$$

apart from rounding. The force has not changed; the description has.
:::

## Vector equations and geometric constraints {#s-0-18}

A vector equation represents several scalar equations at the same time. In the plane,

$$\vect A+\vect B=\vect C$$

is equivalent to

$$A_x+B_x=C_x,
\qquad
A_y+B_y=C_y.$$

This equivalence explains why the choice of axes is so powerful: a geometric problem is transformed into a system of ordinary equations. The step must not hide the geometry, however. Before writing the components we need to establish which directions are known and which magnitudes are unknown.

A typical case is the equilibrium of a knot supported by cables. Each tension acts along its own cable. If the knot is at rest,

$$\vect T_1+\vect T_2+\vect P=\vect0.$$

The horizontal components of the tensions must cancel, while the vertical components must support the weight. The system of equations does not come from a formula to be remembered: it comes from the drawing of the three interactions and from the geometric condition of zero resultant.

::: metodo How to solve a vector equation with unknowns
1. Draw all the vectors with plausible senses.
2. Choose axes that make as many vectors as possible simple.
3. Write each vector in components, keeping the unknowns symbolic.
4. Equate the components along each axis separately.
5. Solve the scalar system and check the sign of the solutions.
6. Go back to the drawing: a negative solution may indicate that the assumed sense was the opposite one, and does not necessarily mean that the calculation is wrong.
:::

## Vector measurements, resolution and uncertainty {#s-0-19}

In the mathematical model a component can be an exact number. In the laboratory or in a technical application, instead, each component comes from a measurement. A compass has an angular resolution; a satellite receiver provides coordinates with an uncertainty; an inertial sensor shows noise and drift. As a consequence the magnitude and direction of the reconstructed vector are uncertain too.

Suppose that we measure $A_x$ and $A_y$ with uncertainties $u_x$ and $u_y$. To understand the effect on the magnitude without using differential calculus, we can build plausible extreme cases:

$$A_{\min}\approx
\sqrt{\max(|A_x|-u_x,0)^2+\max(|A_y|-u_y,0)^2},$$

$$A_{\max}\approx
\sqrt{(|A_x|+u_x)^2+(|A_y|+u_y)^2}.$$

These limits are a worst-case estimate obtained by treating the components as independent intervals; they do not constitute a statistical confidence interval. The use of $\max(\cdot,0)$ is necessary when the interval of a component crosses zero: the smallest compatible magnitude of that component is then zero.

The interval is cautious and often overestimates the uncertainty, but it makes the effect of errors in the components visible. If the errors are independent and small, a more precise statistical estimate can be obtained with propagation methods. In any case, the final number has no more reliable figures than the data it comes from.

The angle too becomes unstable when the magnitude is very small. If $A_x$ and $A_y$ are both close to the resolution of the instrument, a small variation can change the calculated direction considerably. In such conditions it makes little sense to report the angle to tenths of a degree.

::: approfondimento Case study: Wind direction estimated from two components
A weather station reconstructs a wind velocity with components

$$v_x=(4.0\pm0.3)\,\un{m/s},
\qquad
v_y=(3.0\pm0.3)\,\un{m/s}.$$

The central value of the magnitude is $5.0\,\un{m/s}$. Using the extremes at the same time gives a cautious interval of roughly

$$\sqrt{3.7^2+2.7^2}=4.58\un{m/s}$$

and

$$\sqrt{4.3^2+3.3^2}=5.42\un{m/s}.$$

The central direction is $\arctan(3/4)=36.9^\circ$. The reasonable figure is therefore a wind of about $5.0\,\un{m/s}$ directed at about $37^\circ$, accompanied by its uncertainty; writing $5.000\,\un{m/s}$ and $36.87^\circ$ would claim a precision that does not exist.
:::

## A general strategy for translating a situation into vectors {#s-0-20}

The main difficulty is hardly ever carrying out a sum, it is deciding what to add. A text may describe successive displacements, relative velocities, concurrent forces or projections along a direction. The words “towards”, “with respect to”, “along”, “perpendicular” and “resultant” contain geometric information that must be translated into the diagram and into the components.

A reliable translation goes from the phenomenon to the diagram, from the diagram to the components and only at the end to the numbers. The reverse order often produces results that are formally correct and yet refer to the wrong quantity. In navigation, for example, the velocity with respect to the water cannot be divided directly into the width of the river if the boat does not point perpendicularly to the bank; the transverse component must be extracted first. In statics, the weight cannot be added to the magnitudes of the tensions without considering their senses. In geometry, the angle obtained with an inverse tangent must be placed in the correct quadrant.

::: sintesi Checks that come before the calculator
- Every vector has a stated reference and a stated unit of measurement.
- The drawing allows the sign of the components to be predicted.
- Vectors that are added or subtracted belong to the same physical space and to the same reference frame.
- The result has plausible units, quadrant and order of magnitude.
- The figures reported are compatible with the precision of the data.
:::

## From the real world to the vector model {#s-0-21}

In school problems the direction of a road, the velocity of the wind or the slope of a rope are given exactly. In real applications these quantities are measured and therefore have an uncertainty. A GPS receiver estimates the position at intervals of time; a digital compass is influenced by local magnetic fields; an accelerometer also records vibrations and noise. The vector model remains valid, but the data are not perfect.

A good procedure keeps three phases separate:

1. **idealisation**: we decide which aspects of the situation count;
2. **representation**: we choose axes, senses and vectors;
3. **calculation and checking**: we operate on the components and verify whether the result is compatible with the drawing, the units and the order of magnitude.

::: metodo A reliable procedure
1. Draw the axes and write down the positive senses.
2. Translate each piece of data into a vector, with explicit units and reference.
3. Move on to the components only after understanding the quadrant.
4. Carry out sums, differences or projections on the components.
5. Reconstruct magnitude and direction at the end.
6. Check the result against the drawing: signs, quadrant, units and order of magnitude must be plausible.
:::

## Curvilinear coordinates and useful transformations {#s-0-38}

Cartesian coordinates are not always the most natural choice. In a problem with circular symmetry we use polar coordinates in the plane:

$$x=r\cos\theta,
\qquad
y=r\sin\theta,$$

$$r=\sqrt{x^2+y^2},
\qquad
\theta=\operatorname{atan2}(y,x).$$

The area element is not simply $\dd r\dd\theta$, because a small angular variation covers an arc of length $r\dd\theta$:

$$\dd A=r\dd r\dd\theta.$$

In three dimensions, cylindrical coordinates $(r,\theta,z)$ are suited to wires, pipes and axial symmetries. Spherical coordinates $(r,\theta,\phi)$ are suited to central fields, spherical waves and atoms. With the convention $\theta$ polar angle and $\phi$ azimuth,

$$x=r\sin\theta\cos\phi,
\quad
y=r\sin\theta\sin\phi,
\quad
z=r\cos\theta.$$

The volume element is

$$\dd V=r^2\sin\theta\dd r\dd\theta\dd\phi.$$

The factor $r^2\sin\theta$ is the Jacobian of the transformation and describes how small intervals of the coordinates turn into physical volume.

## Case studies and experimental activities {#casi}

### Case study: A GPS track with uncertainty {#caso-di-studio-una-traccia-gps-con-incertezza}

Let us consider two local positions, expressed with respect to an origin chosen on the map:

$$\vect r_A=(0,0)\ \mathrm{m},\qquad
\vect r_B=(36,48)\ \mathrm{m}.$$

Between the two samples $10\un{s}$ elapse. The estimated displacement is

$$\Delta\vect r=(36,48)\ \mathrm{m},
\qquad |\Delta\vect r|=\sqrt{36^2+48^2}=60\un{m},$$

and the average vector velocity is

$$\vect v_m=\frac{\Delta\vect r}{\Delta t}=(3.6,4.8)\ \un{m/s},
\qquad |\vect v_m|=6.0\un{m/s}.$$

Suppose now that each coordinate has a standard uncertainty of about $3\un{m}$ and that the errors of the two samples are independent. The uncertainty of each component of the displacement is then about

$$u_{\Delta x}=u_{\Delta y}\simeq\sqrt{3^2+3^2}=4.2\un{m}.$$

Propagating this uncertainty to the magnitude we obtain, to a first approximation, $u_{|\Delta r|}\simeq4.2\un{m}$ and hence $u_{v_m}\simeq0.42\un{m/s}$. The sensible result is therefore about $6.0\un{m/s}$ with an uncertainty of the order of $0.4\un{m/s}$, and it should not be written as “$6.000\un{m/s}$”.

![Schematic diagram, not to scale: the circles represent the uncertainty of the two GPS positions; they are neither trajectories nor bounded physical regions.](fig/physics-02-09.svg "618x312")

Figure 9 also shows a limit of the model: the segment between $A$ and $B$ gives the displacement, but does not reconstruct the path followed between the samples. To estimate the distance we need closer samples and a filtering criterion; sampling too often, however, may add up the noise as if it were real motion.

### Case study: Course of a drone in a crosswind {#caso-di-studio-rotta-di-un-drone-con-vento-laterale}

A drone keeps a velocity with respect to the air of $12\un{m/s}$ northwards. The wind blows at $5\un{m/s}$ eastwards. With respect to the ground,

$$\vect v_{d/s}=5\vers i+12\vers j,$$

so

$$|\vect v_{d/s}|=\sqrt{5^2+12^2}=13\un{m/s},
\qquad
\alpha=\arctan\frac{5}{12}=22.6^\circ$$

east of north. If the pilot wants instead to proceed exactly northwards, the east-west component of the velocity with respect to the air must cancel the wind. The heading must be turned into the wind with

$$12\sin\beta=5\quad\Rightarrow\quad \beta=24.6^\circ,$$

and the effective northward velocity becomes $12\cos\beta=10.9\un{m/s}$.

The calculation distinguishes three quantities: the velocity of the drone with respect to the air, of the air with respect to the ground and of the drone with respect to the ground. Mixing them up leads to a wrong course even if every number, taken by itself, is correct. In practice the wind varies in space and in time; the model with constant wind is a first prediction to be updated with new measurements.

### Experimental activity: Distance and displacement with a map or a courtyard {#attivita-sperimentale-distanza-e-spostamento-con-una-mappa-o}

**Aim.**  to distinguish operationally the length of the path from the vector displacement and to assess the effect of measurement uncertainty.

**Materials or data.**  measuring tape or scale map, squared paper and calculator; optional, the GPS of a smartphone.

**Procedure.**

1. Choose an origin and two recognisable axes.
2. Record at least six successive positions along a closed or almost closed path.
3. Calculate the displacement vectors between samples and add them.
4. Compare the magnitude of the total displacement with the sum of the magnitudes of the single stretches.
5. Repeat the calculation using GPS data and compare the results.

**Check and discussion.**  verify whether the estimated distance changes when the number of samples increases and whether a closed path returns, within the uncertainty, a zero displacement. Separate the differences due to the real path from those introduced by the instrument and by the discretisation.

## Worked examples {#esempi}

::: esempio Components in a less obvious quadrant
A vector of magnitude $14\un{m}$ forms an angle of $130^\circ$ with the positive $x$ axis. Determine its components and its unit vector.

Since the vector is in the second quadrant, the $x$ component must be negative and the $y$ component positive:

$$A_x=14\cos130^\circ\simeq -9.00\un{m},\qquad
A_y=14\sin130^\circ\simeq 10.72\un{m}.$$

Hence

$$\vect A=(-9.00\vers i+10.72\vers j)\,\mathrm{m}.$$

The unit vector is obtained by dividing by the magnitude:

$$\vers u_A=(-0.643\vers i+0.766\vers j).$$

The check $\sqrt{(-9.00)^2+(10.72)^2}\simeq14$ confirms the result.
:::

::: esempio Resultant course and return course
A hiker covers $4\un{km}$ eastwards, then $6\un{km}$ northwards and finally $3\un{km}$ at $210^\circ$ from east. Find the total displacement and the direct return course.

The three stages are

$$\vect s_1=(4,0),\qquad \vect s_2=(0,6),\qquad
\vect s_3=(3\cos210^\circ,3\sin210^\circ)=(-2.598,-1.500)$$

in kilometres. The resultant is

$$\vect R=(1.402,4.500)\,\mathrm{km}.$$

The magnitude and the direction are

$$R=\sqrt{1.402^2+4.500^2}=4.71\un{km},\qquad
\theta=\operatorname{atan2}(4.500,1.402)=72.7^\circ.$$

The return course is the opposite vector $-\vect R$, with the same magnitude and direction $252.7^\circ$.
:::

::: esempio Projection along an inclined plane
A force $\vect F=(40\vers i-10\vers j)\,\mathrm{N}$ acts near a plane inclined at $30^\circ$. Determine the components tangential and normal to the plane.

We choose the unit vectors

$$\vers t=(\cos30^\circ,\sin30^\circ),\qquad
\vers n=(-\sin30^\circ,\cos30^\circ).$$

The scalar components are

$$F_t=\vect F\cdot\vers t=40\cos30^\circ-10\sin30^\circ=29.64\un{N},$$

$$F_n=\vect F\cdot\vers n=-40\sin30^\circ-10\cos30^\circ=-28.66\un{N}.$$

The negative sign of $F_n$ indicates that the force is directed partly towards the plane, that is, in the sense opposite to $\vers n$.
:::

::: esempio Crossing without drift
A river flows eastwards at $1.5\un{m/s}$. A boat can move with respect to the water at $3.0\un{m/s}$. Which direction must it keep in order to reach the point exactly opposite?

Let $x$ point east and $y$ towards the opposite bank. To cancel the drift we need

$$v_{b/a,x}+v_{a/r,x}=0,$$

so the westward component of the boat must be $1.5\un{m/s}$. If $\alpha$ is the angle west of the perpendicular to the bank,

$$3\sin\alpha=1.5\quad\Rightarrow\quad \alpha=30^\circ.$$

The effective crossing velocity is

$$v_y=3\cos30^\circ=2.60\un{m/s}.$$

The boat must therefore point $30^\circ$ upstream with respect to the direction perpendicular to the banks.
:::

## Summary and self-check {#sintesi}

Vectors are the vocabulary of mechanics. Position, velocity and acceleration will describe motion; forces will explain how motion changes. In all these cases the same rule will remain central: first choose the reference, then separate the directions, finally put the physical result back together.

::: sintesi Summary of the vector core
- A scalar contains a value and a unit; a vector also contains an orientation.
- The components depend on the axes, the physical vector does not.
- Adding vectors means composing oriented changes.
- The scalar product measures a projection and returns a scalar.
- The vector product measures an oriented area and prepares for the study of rotations.
- Relative quantities always require the reference to be stated.
:::

::: sintesi Self-check on the vector core
Without consulting the list of formulas, check that you can:

1. explain why distance and displacement can differ;
2. predict the sign of the components without relying on the numerical result;
3. choose between sum, difference, projection and vector product in a situation described in words;
4. state the reference of a relative velocity;
5. estimate how an uncertainty in the components is reflected in the magnitude.
:::

::: nota Preview of the physical applications
Some exercises use words such as force, work or equilibrium in order to apply the geometry of vectors. The laws that establish when a body is in equilibrium and how a force modifies motion will be introduced in Dynamics. The mathematical tool remains distinct from the physical law that uses it.
:::

::: nota Core III – Functions, approximations and calculus
A physical law often describes how a quantity changes. Graphs make this variation visible; finite differences and sums allow us to work with sampled data; limits, derivatives and integrals formulate the same idea in the continuum.
:::

## Annotated list of formulas {#formulario}

The following relations gather the operational core of the chapter. The list of formulas does not replace the drawing: before choosing a formula we must fix axes, senses, units and the physical meaning of the vectors. Angles are measured anticlockwise from the positive $x$ axis, unless stated otherwise.

::: legge Components, magnitude and direction
For $\vect A=A_x\vers i+A_y\vers j$:

$$A=|\vect A|=\sqrt{A_x^2+A_y^2},
\qquad
\theta=\operatorname{atan2}(A_y,A_x).$$

If magnitude and direction are known:

$$A_x=A\cos\theta,
\qquad
A_y=A\sin\theta.$$

In three dimensions:

$$\vect A=A_x\vers i+A_y\vers j+A_z\vers k,
\qquad
A=\sqrt{A_x^2+A_y^2+A_z^2}.$$

**Condition of use.** components and angles must refer to the same axes. The function $\operatorname{atan2}$ is preferable to $\arctan(A_y/A_x)$ because it identifies the quadrant correctly.
:::

::: legge Sum, difference and multiplication by a scalar
$$\vect R=\vect A+\vect B
=(A_x+B_x)\vers i+(A_y+B_y)\vers j,$$

$$\vect A-\vect B
=(A_x-B_x)\vers i+(A_y-B_y)\vers j,
\qquad
\lambda\vect A=(\lambda A_x,\lambda A_y).$$

If $\lambda<0$, the sense is reversed; the magnitude becomes $|\lambda|A$.
:::

::: legge Unit vector and projection
The unit vector in the direction of $\vect A\ne\vect0$ is

$$\vers u_A=\frac{\vect A}{|\vect A|}.$$

If $\vers u$ is a unit vector, the scalar component of $\vect A$ along $\vers u$ and the corresponding vector projection are

$$A_u=\vect A\cdot\vers u,
\qquad
\operatorname{proj}_{\vers u}\vect A=(\vect A\cdot\vers u)\vers u.$$

**Caution:** if the direction vector $\vect b$ is not a unit vector,

$$\operatorname{proj}_{\vect b}\vect A=
\frac{\vect A\cdot\vect b}{|\vect b|^2}\vect b.$$
:::

::: legge Scalar product
$$\vect A\cdot\vect B=A_xB_x+A_yB_y+A_zB_z=AB\cos\varphi.$$

Hence, for non-zero vectors,

$$\cos\varphi=\frac{\vect A\cdot\vect B}{AB}.$$

$\vect A\cdot\vect B>0$ indicates an acute angle, $=0$ perpendicularity, $<0$ an obtuse angle. For a constant force and a displacement:

$$W=\vect F\cdot\Delta\vect r.$$
:::

::: legge Vector product and area
$$\vect A\times\vect B=
\begin{vmatrix}
\vers i&\vers j&\vers k\\
A_x&A_y&A_z\\
B_x&B_y&B_z
\end{vmatrix},
\qquad
|\vect A\times\vect B|=AB\sin\varphi.$$

Area of the parallelogram: $|\vect A\times\vect B|$; area of the triangle: $\tfrac12|\vect A\times\vect B|$. The sense is determined by the right-hand rule and changes when the order of the factors is reversed.
:::

::: legge Position vectors and relative velocities
$$\Delta\vect r_{A\to B}=\vect r_B-\vect r_A.$$

For three reference systems or bodies $A$, $B$, $C$:

$$\vect v_{A/C}=\vect v_{A/B}+\vect v_{B/C}.$$

The notation “first with respect to second” must be kept throughout the equation. Reversing the order:

$$\vect v_{B/A}=-\vect v_{A/B}.$$
:::

::: legge Rotation of the axes in the plane
If the axes $x',y'$ are rotated by $\alpha$ anticlockwise with respect to $x,y$ and the physical vector is not rotated:

$$A_{x'}=A_x\cos\alpha+A_y\sin\alpha,$$

$$A_{y'}=-A_x\sin\alpha+A_y\cos\alpha.$$

Check on the invariant:

$$A_x^2+A_y^2=A_{x'}^2+A_{y'}^2.$$
:::

::: metodo Quick checks before closing a calculation
1. Do the quantities that have been added have the same unit and belong to the same reference frame?
2. Do the signs of the components agree with the quadrant in the drawing?
3. Is the magnitude non-negative, and no smaller than the absolute value of any of its components?
4. A scalar product has the unit of the product of the two factors; so does a vector product.
5. Does the reconstructed result keep its magnitude when only the system of axes changes?
:::

## Glossary {#glossario}

- **Component**: Number with a sign that represents the projection of a vector along a chosen axis.
- **Jacobian**: Factor that describes how areas or volumes change in a transformation of coordinates.
- **Scalar**: Quantity described by a value and a unit, without orientation in space.
- **Coordinate system**: Set of axes, origin and numerical rules used to assign components or coordinates; it can change without changing the physical phenomenon.
- **Displacement**: Vector from the initial position to the final one; in general it does not coincide with the distance covered.
- **Vector**: Quantity with magnitude, direction and sense, which can be represented by means of components with respect to a basis.

## Exercises {#esercizi}

The exercises follow those of the course book. Every solution is hidden until you open it: first try to set up the problem on your own.

### Euclidean geometry and analytic geometry {#geometria-euclidea-e-geometria-analitica}

::: esercizio Parabolic trajectory and point of maximum height [avanzato]
The ideal trajectory of an object is described, in numerical SI form, by

$$\frac{y}{\mathrm{m}}=-0.050\left(\frac{x}{\mathrm{m}}\right)^2
+1.20\left(\frac{x}{\mathrm{m}}\right)+1.50.$$

The variables $x$ and $y$ represent lengths; writing them as dimensionless ratios avoids implicitly attributing wrong units to the coefficients. Determine the vertex of the parabola and the point where the trajectory meets the ground for $x>0$.

![](fig/physics-02-10.svg "396x309")
>>> soluzione
**Horizontal coordinate of the vertex.**  For $y=ax^2+bx+c$,

$$x_V=-\frac{b}{2a}=-\frac{1.20}{2(-0.050)}=12.0\un{m}.$$

**Maximum height.**

$$y_V=-0.050(12)^2+1.20(12)+1.50=8.70\un{m}.$$

**Intersection with the ground.**  We set $y=0$:

$$-0.050x^2+1.20x+1.50=0.$$

Multiplying by $-20$:

$$x^2-24x-30=0.$$

**Roots.**

$$x=\frac{24\pm\sqrt{24^2+120}}2
=\frac{24\pm\sqrt{696}}2.$$

The roots are about $-1.19\un{m}$ and $25.2\un{m}$. The point that physically follows the launch is $x=25.2\un{m}$.
:::

::: esercizio Geometric scale and surface-to-volume ratio [avanzato]
Two homogeneous spheres of the same material have radii $R$ and $3R$. Compare area, volume and area-to-volume ratio. Explain which sphere loses heat more rapidly per unit volume, other conditions being equal.

![](fig/physics-02-11.svg "308x188")
>>> soluzione
**Areas.**

$$A_1=4\pi R^2,
\qquad
A_2=4\pi(3R)^2=9A_1.$$

**Volumes.**

$$V_1=\frac43\pi R^3,
\qquad
V_2=\frac43\pi(3R)^3=27V_1.$$

**Area-to-volume ratio.**

$$\frac{A}{V}=\frac{4\pi R^2}{(4/3)\pi R^3}=\frac3R.$$

For the large sphere, $A_2/V_2=1/R$, that is, one third of the value for the small sphere.

**Interpretation.**  The small sphere has more surface per unit volume and, in comparable conditions, exchanges heat more rapidly in relation to its own amount of matter.
:::

### Trigonometry, angles and radians {#trigonometria-angoli-e-radianti}

::: esercizio How good is the small-angle approximation? [medio]
Compare $\sin\theta$ with $\theta$ for $\theta=5^\circ$, $15^\circ$ and $30^\circ$. First convert the angles to radians and calculate the relative error $|\theta-\sin\theta|/\sin\theta$.

![](fig/physics-02-12.svg "238x216")
>>> soluzione
**Conversion.**

$$5^\circ=0.08727\,\mathrm{rad},\quad
15^\circ=0.2618\,\mathrm{rad},\quad
30^\circ=0.5236\,\mathrm{rad}.$$

**Comparisons.**

$$\sin5^\circ=0.08716,\qquad
\varepsilon_r\simeq0.13\%.$$

$$\sin15^\circ=0.2588,\qquad
\varepsilon_r\simeq1.15\%.$$

$$\sin30^\circ=0.5000,\qquad
\varepsilon_r\simeq4.72\%.$$

**Interpretation.**  The approximation is excellent at $5^\circ$, still useful at $15^\circ$ if an error of the order of one per cent is accepted, and much less accurate at $30^\circ$.
:::

::: esercizio Triangulation of an inaccessible distance [avanzato]
Two observation points $A$ and $B$ are separated by a baseline of $120\un{m}$. A lighthouse $C$ is seen with interior angles $\widehat A=48^\circ$ and $\widehat B=67^\circ$. Determine the distances $AC$ and $BC$ using the law of sines.

![](fig/physics-02-13.svg "255x197")
>>> soluzione
**Third angle.**

$$\widehat C=180^\circ-48^\circ-67^\circ=65^\circ.$$

**Law of sines.**

$$\frac{BC}{\sin48^\circ}=\frac{AC}{\sin67^\circ}=\frac{AB}{\sin65^\circ}.$$

**Distance $BC$.**

$$BC=120\frac{\sin48^\circ}{\sin65^\circ}=98.4\un{m}.$$

**Distance $AC$.**

$$AC=120\frac{\sin67^\circ}{\sin65^\circ}=121.9\un{m}.$$

The drawing allows a plausibility check: the largest angle, $67^\circ$, is opposite the longest side, $AC$.
:::

### Components, bases and representations {#componenti-basi-e-rappresentazioni}

::: esercizio Components from magnitude and angle [medio]
A displacement has magnitude $15\un{m}$ and direction $40^\circ$ with respect to the positive $x$ axis. Determine its Cartesian components.

![The angle and the projections are built from the same geometry as the vector; the length of the arrow is illustrative.](fig/physics-02-14.svg "244x212")
>>> soluzione
**Reference.**  The angle is measured anticlockwise from the positive $x$ axis. The vector is in the first quadrant, so both components must turn out positive.

**Relations.**  For a vector of magnitude $s$ and angle $\theta$:

$$s_x=s\cos\theta,\qquad s_y=s\sin\theta.$$

**Substitution.**

$$s_x=15\cos40^\circ=11.49\un{m},\qquad
s_y=15\sin40^\circ=9.64\un{m}.$$

**Conclusion.**  The displacement is $\vect s=(11.49\vers i+9.64\vers j)\,\mathrm{m}$. The check $\sqrt{s_x^2+s_y^2}=15\un{m}$ returns the initial magnitude.
:::

::: esercizio Magnitude and direction with the quadrant [medio]
The vector is $\vect B=(-6\vers i+8\vers j)\,\mathrm{N}$. Calculate its magnitude and the oriented angle with respect to positive $x$.

![The components fix the quadrant and therefore the direction.](fig/physics-02-15.svg "256x227")
>>> soluzione
**Quadrant.**  The $x$ component is negative and the $y$ component positive: the vector belongs to the second quadrant.

**Magnitude.**

$$B=\sqrt{B_x^2+B_y^2}=\sqrt{(-6)^2+8^2}=\sqrt{100}=10\un{N}.$$

**Direction.**  The reference angle is $\arctan(8/6)=53.1^\circ$. In the second quadrant the oriented angle is

$$\theta=180^\circ-53.1^\circ=126.9^\circ.$$

**Conclusion.**  $B=10\un{N}$ and $\theta=126.9^\circ$ with respect to positive $x$.
:::

::: esercizio Associated unit vector [base]
Determine the unit vector in the direction of $\vect B=(-5,12)$.

![The components fix the quadrant and therefore the direction.](fig/physics-02-16.svg "256x227")
>>> soluzione
**Magnitude of the vector.**

$$B=\sqrt{(-5)^2+12^2}=\sqrt{169}=13.$$

**Normalisation.**  A unit vector is obtained by dividing each component by the magnitude:

$$\vers u_B=\frac{\vect B}{B}=\left(-\frac5{13},\frac{12}{13}\right).$$

**Check.**

$$|\vers u_B|=\sqrt{\frac{25}{169}+\frac{144}{169}}=1.$$

The result has the same direction and the same sense as $\vect B$, but magnitude one.
:::

::: esercizio Non-orthogonal basis [medio]
Let $\vers e_1=(1,0)$ and $\vers e_2=(\cos60^\circ,\sin60^\circ)$. Write $\vect V=(4,2\sqrt3)$ in the form $a\vers e_1+b\vers e_2$.

![In an oblique basis the decomposition is built with straight lines parallel to the basis vectors. The coefficients $a$ and $b$ are not orthogonal projections.](fig/physics-02-17.svg "196x165")
>>> soluzione
**Writing the basis.**

$$\vers e_1=(1,0),\qquad \vers e_2=\left(\frac12,\frac{\sqrt3}{2}\right).$$

**Linear combination.**

$$a\vers e_1+b\vers e_2=\left(a+\frac b2,\frac{\sqrt3}{2}b\right).$$

**Comparison of the components.**  We set

$$a+\frac b2=4,\qquad \frac{\sqrt3}{2}b=2\sqrt3.$$

From the second equation $b=4$; in the first $a+2=4$, so $a=2$.

**Conclusion.**  $\vect V=2\vers e_1+4\vers e_2$.
:::

::: esercizio Diagnosis of a sign error [medio]
A student decomposes a vector of magnitude $20$ directed at $210^\circ$ and obtains $(17.3,10.0)$. Find the mistake and correct the result.

![In the third quadrant both components are negative.](fig/physics-02-18.svg "256x227")
>>> soluzione
**Quadrant.**  The angle $210^\circ=180^\circ+30^\circ$ falls in the third quadrant. In this quadrant both cosine and sine are negative.

**Correct components.**

$$A_x=20\cos210^\circ=20\left(-\frac{\sqrt3}{2}\right)=-17.3,$$

$$A_y=20\sin210^\circ=20\left(-\frac12\right)=-10.0.$$

**Diagnosis.**  The student used the absolute values of the trigonometric functions and lost the information about the quadrant.

**Result.**  $\vect A=(-17.3,-10.0)$.
:::

::: esercizio Vectors in space [medio]
Given $\vect A=(2,-1,2)$ and $\vect B=(-1,3,0)$, calculate the sum, the magnitude of the sum and the scalar product.

![Tip-to-tail rule and resultant.](fig/physics-02-19.svg "201x171")
>>> soluzione
**Sum component by component.**

$$\vect A+\vect B=(2-1,-1+3,2+0)=(1,2,2).$$

**Magnitude of the sum.**

$$|\vect A+\vect B|=\sqrt{1^2+2^2+2^2}=\sqrt9=3.$$

**Scalar product.**

$$\vect A\cdot\vect B=2(-1)+(-1)3+2\cdot0=-2-3=-5.$$

**Interpretation.**  The negative scalar product indicates that the angle between the vectors is obtuse.
:::

::: esercizio Three-dimensional displacement of a drone [avanzato]
In a local coordinate system a drone passes from $A=(20,-15,30)$ m to $B=(-40,25,90)$ m. Calculate the displacement vector, its magnitude and the unit vector that indicates its direction.

![Displacement in space: the three components must refer to the same axes.](fig/physics-02-20.svg "267x221")
>>> soluzione
**Difference between final and initial position.**

$$\Delta\vect r=\vect r_B-\vect r_A=(-40-20,25-(-15),90-30)=(-60,40,60)\,\mathrm{m}.$$

**Magnitude.**

$$|\Delta\vect r|=\sqrt{(-60)^2+40^2+60^2}=\sqrt{8800}=93.8\un{m}.$$

**Unit vector.**

$$\vers u=\frac{\Delta\vect r}{|\Delta\vect r|}
=(-0.640,0.426,0.640).$$

**Check.**  The sum of the squares of the components of the unit vector is equal to $1$, apart from rounding. The positive vertical component confirms that the drone has climbed $60$ m.
:::

::: esercizio The same vector in rotated axes [medio]
The vector $\vect A=(6,8)$ m is expressed in the axes $x,y$. A second system $x',y'$ is obtained by rotating the axes by $30^\circ$ anticlockwise. Determine the components $A_{x'}$ and $A_{y'}$ and verify that the magnitude does not change.

![The vector does not change; the components change when the axes rotate.](fig/physics-02-21.svg "287x197")
>>> soluzione
**Unit vectors of the rotated basis.**

$$\vers e_{x'}=(\cos30^\circ,\sin30^\circ),\qquad
\vers e_{y'}=(-\sin30^\circ,\cos30^\circ).$$

**Projections.**

$$A_{x'}=\vect A\cdot\vers e_{x'}=6\cos30^\circ+8\sin30^\circ=9.20\,\mathrm{m},$$

$$A_{y'}=\vect A\cdot\vers e_{y'}=-6\sin30^\circ+8\cos30^\circ=3.93\,\mathrm{m}.$$

**Check on the magnitude.**

$$\sqrt{6^2+8^2}=10\un{m},\qquad
\sqrt{9.20^2+3.93^2}\simeq10.0\un{m}.$$

The physical vector is the same; the rotation of the axes modifies only the numbers with which we describe it.
:::

### Composition and resultants {#composizione-e-risultanti}

::: esercizio Sum by components [medio]
Given $\vect A=(4,-1)\,\mathrm{m}$ and $\vect B=(-2,5)\,\mathrm{m}$, find $\vect R=\vect A+\vect B$, its magnitude and its direction.

![Tip-to-tail rule and resultant.](fig/physics-02-22.svg "201x171")
>>> soluzione
**Sum of the components.**

$$R_x=A_x+B_x=4+(-2)=2,\qquad R_y=A_y+B_y=-1+5=4.$$

Therefore $\vect R=(2,4)\,\mathrm{m}$.

**Magnitude.**

$$R=\sqrt{2^2+4^2}=\sqrt{20}=4.47\un{m}.$$

**Direction.**  Since both components are positive, the vector is in the first quadrant:

$$\theta=\arctan\frac{4}{2}=63.4^\circ.$$

**Conclusion.**  $\vect R=(2\vers i+4\vers j)\,\mathrm{m}$, with magnitude $4.47\un{m}$ and direction $63.4^\circ$.
:::

::: esercizio Distance and displacement [avanzato]
A robot covers $6\un{m}$ eastwards, $8\un{m}$ northwards and $3\un{m}$ westwards. Calculate the distance and the magnitude of the displacement and explain why they differ.

![The path and the displacement do not coincide.](fig/physics-02-23.svg "250x203")
>>> soluzione
**Distance.**  The distance adds the lengths of all the stretches, without sign:

$$d=6+8+3=17\un{m}.$$

**Displacement.**  Setting east along $+x$ and north along $+y$:

$$\Delta x=6-3=3\un{m},\qquad \Delta y=8=8\un{m}.$$

Hence $\Delta\vect r=(3,8)\,\mathrm{m}$.

**Magnitude.**

$$|\Delta\vect r|=\sqrt{3^2+8^2}=\sqrt{73}=8.54\un{m}.$$

**Interpretation.**  The distance depends on the whole path; the displacement links only the initial point to the final point. This is why $17\ne8.54$.
:::

::: esercizio Negative scalar [medio]
For $\vect A=(-3,4)\,\mathrm{m}$ calculate $-2.5\vect A$ and compare its magnitude with that of $\vect A$.

![A negative scalar reverses the sense and modifies the magnitude.](fig/physics-02-24.svg "339x264")
>>> soluzione
**Multiplication component by component.**

$$-2.5\vect A=-2.5(-3,4)=(7.5,-10)\,\mathrm{m}.$$

**Initial magnitude.**

$$|\vect A|=\sqrt{(-3)^2+4^2}=5\un{m}.$$

**Final magnitude.**

$$|-2.5\vect A|=|-2.5|\,|\vect A|=2.5\cdot5=12.5\un{m}.$$

**Interpretation.**  The minus sign reverses the sense; the factor $2.5$ multiplies the magnitude by $2.5$.
:::

::: esercizio Equilibrant force [avanzato]
The forces $\vect F_1=(10,0)\,\mathrm{N}$ and $\vect F_2=(-4,6)\,\mathrm{N}$ are acting. Determine the third force that produces equilibrium.

![In equilibrium the polygon of forces closes.](fig/physics-02-25.svg "253x219")
>>> soluzione
**Equilibrium condition.**  The resultant must be zero:

$$\vect F_1+\vect F_2+\vect F_3=\vect0.$$

**Sum of the known forces.**

$$\vect F_1+\vect F_2=(10,0)+(-4,6)=(6,6)\,\mathrm{N}.$$

**Equilibrant force.**

$$\vect F_3=-(6,6)=(-6,-6)\,\mathrm{N}.$$

**Magnitude.**

$$F_3=\sqrt{(-6)^2+(-6)^2}=6\sqrt2=8.49\un{N}.$$

The third force is opposite to the resultant of the first two.
:::

::: esercizio Geographical navigation [medio]
A boat covers $12\un{km}$ northwards and then $5\un{km}$ in a direction with components $3$ km eastwards and $4$ km southwards. Find the total displacement, its magnitude and its direction.

![The path and the displacement do not coincide.](fig/physics-02-26.svg "250x203")
>>> soluzione
**Translation of the stretches.**  The first stretch is $(0,12)$ km. The second already has components $(3,-4)$ km.

**Sum.**

$$\vect R=(0,12)+(3,-4)=(3,8)\,\mathrm{km}.$$

**Magnitude.**

$$R=\sqrt{3^2+8^2}=\sqrt{73}=8.54\un{km}.$$

**Geographical direction.**  The angle east of north satisfies

$$\alpha=\arctan\frac{R_x}{R_y}=\arctan\frac38=20.6^\circ.$$

The final course is $20.6^\circ$ east of north.
:::

::: esercizio Sum in polar form [avanzato]
Add a vector of magnitude $10$ at $20^\circ$ and one of magnitude $8$ at $140^\circ$.

![Tip-to-tail rule and resultant.](fig/physics-02-27.svg "218x171")
>>> soluzione
**Conversion of the first vector.**

$$\vect A=(10\cos20^\circ,10\sin20^\circ)=(9.397,3.420).$$

**Conversion of the second vector.**

$$\vect B=(8\cos140^\circ,8\sin140^\circ)=(-6.128,5.142).$$

**Sum.**

$$\vect R=(3.269,8.562).$$

**Magnitude and direction.**

$$R=\sqrt{3.269^2+8.562^2}=9.17,
\qquad \theta=\operatorname{atan2}(8.562,3.269)=69.1^\circ.$$

The resultant vector is in the first quadrant.
:::

::: esercizio Assigned resultant [medio]
$\vect A=(6,8)$ and $\vect B=(b,-8)$. Determine $b$ knowing that $\vect A+\vect B$ points along positive $x$ and has magnitude $10$.

![Tip-to-tail rule and resultant.](fig/physics-02-28.svg "201x171")
>>> soluzione
**Symbolic sum.**

$$\vect A+\vect B=(6+b,8-8)=(6+b,0).$$

The vertical component is already zero, so the resultant is horizontal.

**Condition on sense and magnitude.**  Since it points along positive $x$ and has magnitude $10$:

$$6+b=10.$$

**Solution.**

$$b=4.$$

**Check.**  With $b=4$, the sum is $(10,0)$, exactly the resultant required.
:::

::: esercizio Direct return course [medio]
After $5\un{km}$ east, $7\un{km}$ north and $2\un{km}$ west, determine the vector needed to return directly to the starting point.

![The path and the displacement do not coincide.](fig/physics-02-29.svg "250x203")
>>> soluzione
**Final position.**  With east $+x$ and north $+y$:

$$\vect R=(5,0)+(0,7)+(-2,0)=(3,7)\,\mathrm{km}.$$

**Return vector.**  To return to the origin we need the opposite:

$$\vect s_{rit}=-\vect R=(-3,-7)\,\mathrm{km}.$$

**Magnitude.**

$$|\vect s_{rit}|=\sqrt{3^2+7^2}=7.62\un{km}.$$

**Direction.**  The angle south of west is $\arctan(7/3)=66.8^\circ$.
:::

::: esercizio Comparison without extended calculation [medio]
Two vectors both have magnitude $A$. Compare the magnitude of the sum when the angle between them is $60^\circ$ and when it is $120^\circ$.

![The scalar product links components and included angle.](fig/physics-02-30.svg "138x125")
>>> soluzione
**General formula.**  For two vectors of magnitude $A$ with angle $\theta$:

$$R^2=A^2+A^2+2A^2\cos\theta=2A^2(1+\cos\theta).$$

**Angle of $60^\circ$.**

$$R_{60}^2=2A^2\left(1+\frac12\right)=3A^2
\Rightarrow R_{60}=\sqrt3A.$$

**Angle of $120^\circ$.**

$$R_{120}^2=2A^2\left(1-\frac12\right)=A^2
\Rightarrow R_{120}=A.$$

**Comparison.**  The sum is larger when the vectors form the smaller angle.
:::

::: esercizio Resultant from a scale construction [avanzato]
Two forces act on the same point. The first is $80\un{N}$ along $+x$; the second is $60\un{N}$ and forms $120^\circ$ with $+x$. Construct the sum with the scale $1\un{cm}=20\un{N}$, then calculate analytically the magnitude and direction of the resultant. State what precision can reasonably be expected from a graphical measurement to the nearest millimetre.

![The bar allows lengths to be compared even if the page is resized. The physical scale $1\un{cm}=20\un{N}$ holds only when printed at 100%.](fig/physics-02-31.svg "281x236")
>>> soluzione
**Graphical construction.**  The first arrow must be $4.0$ cm long. The second, $3.0$ cm long, is placed on the tip of the first and oriented at $120^\circ$ with respect to $+x$. The resultant joins the tail of the first arrow to the tip of the second.

**Components.**

$$\vect F_1=(80,0)\,\mathrm{N},\qquad
\vect F_2=(60\cos120^\circ,60\sin120^\circ)=(-30,51.96)\,\mathrm{N}.$$

Hence

$$\vect R=(50,51.96)\,\mathrm{N}.$$

**Magnitude and direction.**

$$R=\sqrt{50^2+51.96^2}=72.1\un{N},
\qquad
\theta=\operatorname{atan2}(51.96,50)=46.1^\circ.$$

**Graphical precision.**  One millimetre on paper corresponds to $2\un{N}$. A graphical reading such as $R\simeq72\un{N}$ is therefore adequate; reporting tenths of a newton from the figure alone would be a false precision.
:::

::: esercizio Closure error of a GPS path [medio]
A drone makes three horizontal displacements, expressed in metres with respect to the east-north axes:

$$\vect s_1=(120,40),\qquad \vect s_2=(-30,90),\qquad \vect s_3=(-100,-110).$$

Determine the closure error and the correction vector needed to return exactly to base.

![The closure error is the vector that links the last position with the base.](fig/physics-02-32.svg "324x261")
>>> soluzione
**Sum of the displacements.**

$$\Delta\vect r=\vect s_1+\vect s_2+\vect s_3
=(120-30-100,40+90-110)=(-10,20)\,\mathrm{m}.$$

The estimated position is therefore $10$ m west and $20$ m north of the base.

**Magnitude of the error.**

$$|\Delta\vect r|=\sqrt{(-10)^2+20^2}=22.4\un{m}.$$

**Correction.**  To close the path we need the opposite vector:

$$\vect c=-\Delta\vect r=(10,-20)\,\mathrm{m}.$$

The direction is $63.4^\circ$ south of east. The distinction between closure error and correction avoids a frequent sign mistake: they have the same magnitude and opposite senses.
:::

::: esercizio Weighted mean position of three loads [avanzato]
Three point loads are placed at $(0,0)$, $(4,0)$ and $(0,3)$ m and are respectively $2$, $3$ and $5$ kg. Calculate the weighted mean position

$$\vect r_c=\frac{\sum_i m_i\vect r_i}{\sum_i m_i}$$

and interpret its location in the triangle.

![The weighted mean position is closer to the point that carries the greater weight.](fig/physics-02-33.svg "266x201")
>>> soluzione
**Total mass.**

$$M=2+3+5=10\un{kg}.$$

**Horizontal component.**

$$x_c=\frac{2\cdot0+3\cdot4+5\cdot0}{10}=1.2\un{m}.$$

**Vertical component.**

$$y_c=\frac{2\cdot0+3\cdot0+5\cdot3}{10}=1.5\un{m}.$$

Therefore $\vect r_c=(1.2,1.5)$ m.

**Interpretation.**  The point is inside the triangle and is shifted towards the load of $5$ kg, which counts more in the mean. The same construction will become, in dynamics, the definition of centre of mass.
:::

::: esercizio Magnetic course and true north [medio]
In a certain area magnetic north is $7^\circ$ west of true north. A hiker covers $5.0\un{km}$ keeping a course $20^\circ$ east of magnetic north. Determine the angle with respect to true north and the east and north components of the displacement.

![The declination converts a magnetic direction into a direction referred to true north.](fig/physics-02-34.svg "264x216")
>>> soluzione
**Conversion of the angle.**  Magnetic north is already rotated by $7^\circ$ towards the west. Moving $20^\circ$ east of it leads to

$$20^\circ-7^\circ=13^\circ$$

east of true north.

**Components.**  Measuring the angle from the north direction:

$$s_E=s\sin13^\circ=5.0\sin13^\circ=1.12\un{km},$$

$$s_N=s\cos13^\circ=5.0\cos13^\circ=4.87\un{km}.$$

**Check.**

$$\sqrt{s_E^2+s_N^2}\simeq5.0\un{km}.$$

The initial subtraction of the angles is essential: adding them would have placed the course on the wrong side with respect to true north.
:::

### Projections and scalar product {#proiezioni-e-prodotto-scalare}

::: esercizio Angle from the scalar product [medio]
For $\vect A=(4,1)$ and $\vect B=(2,5)$ calculate $\vect A\cdot\vect B$ and the included angle.

![The scalar product links components and included angle.](fig/physics-02-35.svg "138x125")
>>> soluzione
**Scalar product by components.**

$$\vect A\cdot\vect B=4\cdot2+1\cdot5=13.$$

**Magnitudes.**

$$A=\sqrt{4^2+1^2}=\sqrt{17},\qquad B=\sqrt{2^2+5^2}=\sqrt{29}.$$

**Angle.**  From the relation $\vect A\cdot\vect B=AB\cos\varphi$:

$$\cos\varphi=\frac{13}{\sqrt{17}\sqrt{29}}=0.586,
\qquad \varphi=\arccos(0.586)=54.1^\circ.$$

**Check.**  The scalar product is positive, so the angle must be acute; $54.1^\circ$ is consistent.
:::

::: esercizio Projection onto a direction [medio]
Let $\vect A=(8,6)$ and $\vers u=(3/5,4/5)$. Determine the scalar component and the vector projection of $\vect A$ along $\vers u$.

![Orthogonal projection of a vector onto an assigned direction.](fig/physics-02-36.svg "196x149")
>>> soluzione
**Check on the unit vector.**

$$|\vers u|=\sqrt{(3/5)^2+(4/5)^2}=1.$$

**Scalar component.**

$$A_{\parallel}=\vect A\cdot\vers u=8\frac35+6\frac45=\frac{48}{5}=9.6.$$

**Vector projection.**

$$\operatorname{proj}_{\vers u}\vect A=A_{\parallel}\vers u
=9.6\left(\frac35,\frac45\right)=(5.76,7.68).$$

**Check.**  The magnitude of the projection is $9.6$, like the positive scalar component.
:::

::: esercizio Perpendicularity with a parameter [base]
For which value of $k$ are the vectors $\vect A=(3,k)$ and $\vect B=(2,-1)$ perpendicular?

![The scalar product links components and included angle.](fig/physics-02-37.svg "138x125")
>>> soluzione
**Geometric condition.**  Two non-zero vectors are perpendicular when their scalar product is zero.

**Equation.**

$$(3,k)\cdot(2,-1)=3\cdot2+k(-1)=6-k=0.$$

**Solution.**

$$k=6.$$

**Check.**  With $k=6$, $(3,6)\cdot(2,-1)=6-6=0$, so the angle is a right angle.
:::

::: esercizio Work along a broken path [avanzato]
A constant force $\vect F=(12,5)$ N acts during three successive displacements:

$$\vect s_1=(3,0)\,\mathrm{m},\quad
\vect s_2=(0,4)\,\mathrm{m},\quad
\vect s_3=(-1,-2)\,\mathrm{m}.$$

Calculate the work over each stretch and compare the sum with $\vect F\cdot\Delta\vect r$.

![For a constant force, the sum of the works over the stretches coincides with the scalar product over the total displacement.](fig/physics-02-38.svg "302x243")
>>> soluzione
**Work over the three stretches.**

$$W_1=\vect F\cdot\vect s_1=12\cdot3+5\cdot0=36\un{J},$$

$$W_2=12\cdot0+5\cdot4=20\un{J},$$

$$W_3=12(-1)+5(-2)=-22\un{J}.$$

The third work is negative because the displacement has components opposite to the force.

**Sum.**

$$W_{tot}=36+20-22=34\un{J}.$$

**Check with the total displacement.**

$$\Delta\vect r=(3,0)+(0,4)+(-1,-2)=(2,2)\,\mathrm{m},$$

$$\vect F\cdot\Delta\vect r=12\cdot2+5\cdot2=34\un{J}.$$

For a constant force the two calculations coincide; the length of the path, by itself, is not enough to determine the work.
:::

::: esercizio A vector defined by two projections [medio]
Find $\vect X=(x,y)$ knowing that

$$\vect X\cdot(1,1)=8,
\qquad
\vect X\cdot(2,-1)=1.$$

Verify the result by substituting it in both conditions.

![Two assigned scalar products become two straight lines in the unknown components.](fig/physics-02-39.svg "289x297")
>>> soluzione
**Translation into scalar equations.**

$$x+y=8,
\qquad
2x-y=1.$$

**Solution.**  Adding the two equations side by side:

$$3x=9\Rightarrow x=3.$$

From the first equation:

$$y=8-3=5.$$

Therefore $\vect X=(3,5)$.

**Verification.**

$$(3,5)\cdot(1,1)=3+5=8,
\qquad
(3,5)\cdot(2,-1)=6-5=1.$$

The two conditions do not assign the magnitude and the angle directly: they assign two independent projections, sufficient to determine the two components.
:::

### Oriented areas and normals {#aree-orientate-e-normali}

::: esercizio Vector product and area [base]
Calculate $\vect A\times\vect B$ and the area of the parallelogram generated by the position vectors $\vect A=(3,0,0)\,\mathrm{m}$ and $\vect B=(0,4,0)\,\mathrm{m}$.

![The vector product is perpendicular to the plane; its magnitude is the oriented area.](fig/physics-02-40.svg "285x209")
>>> soluzione
**Vector product.**  The vectors lie along $x$ and $y$:

$$\vect A\times\vect B=
\begin{vmatrix}
\vers i&\vers j&\vers k\\
3&0&0\\
0&4&0
\end{vmatrix}\mathrm{m^2}
=(0,0,12)\,\mathrm{m^2}.$$

**Area.**  The area of the parallelogram is the magnitude of the vector product:

$$\mathcal A=|\vect A\times\vect B|=12\un{m^2}.$$

**Sense.**  The right-hand rule from $x$ towards $y$ gives the sense $+z$.
:::

::: esercizio Oriented area of a triangular panel [base]
Two sides of a triangular panel are represented by $\vect u=(3,1,0)$ m and $\vect v=(1,4,0)$ m, with the same origin. Calculate the area of the triangle and the sense of the normal associated with the order $\vect u\times\vect v$.

![The vector product is normal to the plane: the symbol with the dot indicates the sense coming out of the sheet. The magnitude is twice the area of the triangle.](fig/physics-02-41.svg "184x170")
>>> soluzione
**Vector product.**

$$\vect u\times\vect v=
\begin{vmatrix}
\vers i&\vers j&\vers k\\
3&1&0\\
1&4&0
\end{vmatrix}
=(0,0,12-1)=(0,0,11)\,\mathrm{m^2}.$$

**Area.**  The magnitude of the vector product is the area of the parallelogram. The triangle takes up half of it:

$$A_\triangle=\frac12|\vect u\times\vect v|=5.5\un{m^2}.$$

**Orientation.**  The $z$ component is positive, so the normal associated with $\vect u\times\vect v$ points in the sense $+z$. If the order of the vectors were reversed, the magnitude would stay the same and the sense would change.
:::

::: esercizio Unit normal to a roof slope [base]
A roof slope contains the directions $\vect u=(4,0,1)$ and $\vect v=(0,3,1)$. Determine a unit normal pointing upwards and the angle between this normal and the vertical $\vers k$.

![The unit normal to the roof comes from the vector product of two directions in the plane.](fig/physics-02-42.svg "190x159")
>>> soluzione
**Normal vector.**

$$\vect n=\vect u\times\vect v=(-3,-4,12).$$

The vertical component is positive, so the sense is already the one required.

**Magnitude and normalisation.**

$$|\vect n|=\sqrt{9+16+144}=13,
\qquad
\vers n=\left(-\frac3{13},-\frac4{13},\frac{12}{13}\right).$$

**Angle with the vertical.**

$$\cos\alpha=\vers n\cdot\vers k=\frac{12}{13},
\qquad
\alpha=\arccos\frac{12}{13}=22.6^\circ.$$

The angle found describes the inclination of the normal; the slope forms the same angle with the horizontal plane.
:::

### Relative quantities {#grandezze-relative}

::: esercizio River with drift [avanzato]
A river $120\un{m}$ wide has a current of $1.2\un{m/s}$. A boat points perpendicularly to the banks with a velocity of $3.0\un{m/s}$ with respect to the water. Calculate the time, the drift and the velocity with respect to the bank.

![Composition of the velocity with respect to the water with the current.](fig/physics-02-43.svg "249x131")
>>> soluzione
**Axes.**  Let $y$ be perpendicular to the banks and $x$ along the current. The boat has $v_y=3.0\un{m/s}$ and the current $v_x=1.2\un{m/s}$.

**Crossing time.**  The current does not modify the transverse component:

$$t=\frac{120}{3.0}=40\un{s}.$$

**Drift.**

$$\Delta x=v_x t=1.2\cdot40=48\un{m}.$$

**Velocity with respect to the bank.**

$$v=\sqrt{3.0^2+1.2^2}=3.23\un{m/s}.$$

The trajectory with respect to the bank is oblique, pointing downstream.
:::

::: esercizio Rain seen by a cyclist [avanzato]
The rain falls vertically at $12\un{m/s}$ with respect to the ground. A cyclist moves horizontally at $5\un{m/s}$. Determine the velocity of the rain with respect to the cyclist and its apparent inclination with respect to the vertical.

![Relative velocity of the rain with respect to the cyclist.](fig/physics-02-44.svg "256x187")
>>> soluzione
**Relative velocity relation.**

$$\vect v_{p/c}=\vect v_{p/s}-\vect v_{c/s}.$$

With $x$ in the direction of the cyclist and $y$ upwards:

$$\vect v_{p/s}=(0,-12),\qquad \vect v_{c/s}=(5,0).$$

**Subtraction.**

$$\vect v_{p/c}=(-5,-12)\,\mathrm{m/s}.$$

**Magnitude.**

$$|\vect v_{p/c}|=\sqrt{5^2+12^2}=13\un{m/s}.$$

**Inclination from the vertical.**

$$\tan\alpha=\frac{5}{12}\Rightarrow \alpha=22.6^\circ.$$

The rain appears slanted towards the front of the cyclist.
:::

::: esercizio Minimum distance between two boats [avanzato]
In the plane, at time $t=0$, boat A is at the origin and travels with $\vect v_A=(4,0)$ m/s. Boat B is at $(30,20)$ m and travels with $\vect v_B=(1,-1)$ m/s. Determine the instant of closest approach, the minimum distance and whether a safety distance of $12\un{m}$ is violated.

![The minimum distance is obtained by projecting the relative position onto the relative velocity.](fig/physics-02-45.svg "263x235")
>>> soluzione
**Relative position and velocity.**

$$\vect r_0=\vect r_{B0}-\vect r_{A0}=(30,20)\,\mathrm{m},
\qquad
\vect v_{rel}=\vect v_B-\vect v_A=(-3,-1)\,\un{m/s}.$$

**Condition of closest approach.**  At the nearest point, the separation vector is perpendicular to the relative velocity:

$$(\vect r_0+\vect v_{rel}t_*)\cdot\vect v_{rel}=0.$$

Therefore

$$t_*=-\frac{\vect r_0\cdot\vect v_{rel}}{|\vect v_{rel}|^2}
=-\frac{30(-3)+20(-1)}{(-3)^2+(-1)^2}=11\un{s}.$$

**Minimum distance.**

$$\vect r(11)=(30,20)+11(-3,-1)=(-3,9)\,\mathrm{m},$$

$$d_{min}=\sqrt{(-3)^2+9^2}=9.49\un{m}.$$

Since $9.49<12$, the safety zone is violated, even though the boats do not collide.
:::

### Curvilinear coordinates and useful transformations {#coordinate-curvilinee-e-trasformazioni-utili}

::: esercizio Area of a sector by means of polar coordinates [base]
Calculate the area of the annular sector between $r=2\un{m}$ and $r=5\un{m}$, for $0\le\theta\le\pi/3$, using

$$A=\int\int r\dd r\dd\theta.$$

![](fig/physics-02-46.svg "157x158")
>>> soluzione
**Setting up.**

$$A=\int_0^{\pi/3}\int_2^5 r\dd r\dd\theta.$$

**Radial integration.**

$$\int_2^5r\dd r=\left[\frac{r^2}{2}\right]_2^5
=\frac{25-4}{2}=\frac{21}{2}\,\mathrm{m^2}.$$

**Angular integration.**

$$A=\frac{21}{2}\int_0^{\pi/3}\dd\theta
=\frac{21}{2}\frac{\pi}{3}
=\frac{7\pi}{2}\,\mathrm{m^2}
\simeq11.0\un{m^2}.$$

The result coincides with the fraction $(\pi/3)/(2\pi)=1/6$ of the area of the complete ring $\pi(5^2-2^2)=21\pi$.
:::

::: esercizio Volume of a sphere from the spherical Jacobian [avanzato]
Use

$$\dd V=r^2\sin\theta\dd r\dd\theta\dd\phi$$

to derive the volume of a sphere of radius $R$, integrating $0\le r\le R$, $0\le\theta\le\pi$, $0\le\phi\le2\pi$.

![](fig/physics-02-47.svg "450x252")
>>> soluzione
**Triple integral.**

$$V=\int_0^{2\pi}\int_0^\pi\int_0^R
r^2\sin\theta\dd r\dd\theta\dd\phi.$$

**Separation of the factors.**

$$V=\left(\int_0^Rr^2\dd r\right)
\left(\int_0^\pi\sin\theta\dd\theta\right)
\left(\int_0^{2\pi}\dd\phi\right).$$

**Three integrals.**

$$\int_0^Rr^2\dd r=\frac{R^3}{3},
\quad
\int_0^\pi\sin\theta\dd\theta=2,
\quad
\int_0^{2\pi}\dd\phi=2\pi.$$

**Result.**

$$V=\frac{R^3}{3}\cdot2\cdot2\pi
=\frac43\pi R^3.$$

The factor $r^2\sin\theta$ is essential: without it we would be integrating intervals of coordinates instead of physical volumes.
:::

### Cross-topic problems: modelling and data checking {#problemi-trasversali-modellizzazione-e-controllo-dei-dati}

::: esercizio Alignment of two map tracks [avanzato]
A first track on a map is described by the displacement $\vect A=(2,4)$ km. A second track goes from the point $P=(-1,3)$ km to the point $Q=(k,11)$ km. Determine $k$ so that the two tracks are parallel and covered in the same direction.

![Tip-to-tail rule and resultant.](fig/physics-02-48.svg "257x171")
>>> soluzione
**Vector of the second track.**  The displacement from $P$ to $Q$ is

$$\overrightarrow{PQ}=Q-P=(k+1,8)\,\mathrm{km}.$$

**Condition of parallelism.**  To be parallel to $\vect A=(2,4)$ there must exist a scalar $\lambda$ such that

$$(k+1,8)=\lambda(2,4).$$

**Vertical component.**  From $8=4\lambda$ it follows that $\lambda=2$.

**Horizontal component.**

$$k+1=2\cdot2=4\Rightarrow k=3.$$

**Sense.**  The factor $\lambda=2$ is positive, so the tracks are parallel and also have the same sense. With $k=3$, in fact, $\overrightarrow{PQ}=(4,8)=2\vect A$.
:::

::: esercizio Two asymmetric cables [avanzato]
A sign of weight $500\un{N}$ is supported by two cables that form respectively $30^\circ$ and $50^\circ$ with the horizontal. Determine the tensions by imposing the equilibrium of the knot.

![Equilibrium of a knot supported by two cables.](fig/physics-02-49.svg "188x191")
>>> soluzione
**Horizontal equilibrium.**  Let $T_{30}$ and $T_{50}$ be the tensions. The horizontal components must cancel:

$$T_{30}\cos30^\circ=T_{50}\cos50^\circ.$$

Hence $T_{30}=T_{50}\cos50^\circ/\cos30^\circ$.

**Vertical equilibrium.**

$$T_{30}\sin30^\circ+T_{50}\sin50^\circ=500.$$

**Substitution.**

$$T_{50}\left(\frac{\cos50^\circ}{\cos30^\circ}\sin30^\circ+\sin50^\circ\right)=500.$$

We obtain $T_{50}=440\un{N}$.

**Second tension.**

$$T_{30}=440\frac{\cos50^\circ}{\cos30^\circ}=326\un{N}.$$

The two vertical components add up to $500\un{N}$.
:::

::: esercizio Resultant with uncertain components [avanzato]
The components of a resultant are measured as

$$R_x=(10.0\pm0.2)\,\mathrm{N},\qquad
R_y=(6.0\pm0.1)\,\mathrm{N}.$$

Calculate the nominal magnitude and a cautious interval obtained by combining the extreme values compatible with the measurements.

![The uncertainties in the components define a set of possible resultants, instead of a single exact arrow.](fig/physics-02-50.svg "260x199")
>>> soluzione
**Nominal value.**

$$R=\sqrt{10.0^2+6.0^2}=11.66\un{N}.$$

**Lower extreme.**  Since both components are positive, the minimum magnitude in the rectangular interval is obtained with the two minimum values:

$$R_{min}=\sqrt{9.8^2+5.9^2}=11.44\un{N}.$$

**Upper extreme.**

$$R_{max}=\sqrt{10.2^2+6.1^2}=11.88\un{N}.$$

**Presentation.**  A transparent way of reporting the result is

$$11.44\,\mathrm{N}\le R\le11.88\,\mathrm{N}.$$

The interval is cautious: it does not assume a statistical distribution of the errors and should be kept distinct from a standard deviation.
:::

### Summary problems: mathematical tools and vectors {#problemi-di-sintesi-strumenti-matematici-e-vettori}

::: esercizio Components of an oblique force [base]
A force of $18\un{N}$ forms an angle of $37^\circ$ with the positive $x$ axis. Calculate its Cartesian components.
>>> soluzione
**Decomposition.**

$$F_x=F\cos\theta=14.4\un{N},\qquad
F_y=F\sin\theta=10.8\un{N}.$$

**Check.**  $\sqrt{F_x^2+F_y^2}=18\un{N}$ and the two components are positive because the vector is in the first quadrant.
:::

::: esercizio Resultant of three displacements [base]
Three displacements in the plane are $\vect s_1=(4,2)\,\mathrm{m}$, $\vect s_2=(-3,5)\,\mathrm{m}$ and $\vect s_3=(1,-4)\,\mathrm{m}$. Determine the resultant, its magnitude and its direction.
>>> soluzione
**Sum by components.**  $\vect R=(4-3+1,2+5-4)=(2,3)\,\mathrm{m}$.

**Magnitude and angle.**

$$R=\sqrt{2^2+3^2}=3.61\un{m},\qquad
\theta=\arctan(3/2)=56.3^\circ.$$
:::

::: esercizio Unit vector between two points [base]
Given $A=(1,2,-1)$ and $B=(4,-2,11)$, find the unit vector directed from $A$ to $B$.
>>> soluzione
**Displacement vector.**  $\vect d=B-A=(3,-4,12)$.

**Normalisation.**  $|\vect d|=13.0$, therefore

$$\hat{\vect d}=\frac1{13}(3,-4,12).$$

The check $|\hat{\vect d}|=1$ follows from $3^2+(-4)^2+12^2=13^2$.
:::

::: esercizio Angle from a scalar product [base]
For $\vect a=(2,-1,3)$ and $\vect b=(4,2,-2)$ calculate the scalar product and the smaller angle between the vectors.
>>> soluzione
**Product.**  $\vect a\cdot\vect b=8-2-6=0$.

**Angle.**  Since both vectors are non-zero and the scalar product is zero, they are orthogonal: $\theta=90^\circ$.
:::

::: esercizio Projection along a ramp [base]
A force in the plane has components $\vect F=(80,-20)\,\mathrm{N}$. A ramp rises at $25^\circ$ with respect to the horizontal. Calculate the component of $\vect F$ along the upward direction of the ramp.
>>> soluzione
**Unit vector.**  $\hat{\vect u}=(\cos25^\circ,\sin25^\circ)$.

**Scalar projection.**

$$F_\parallel=\vect F\cdot\hat{\vect u}=80\cos25^\circ-20\sin25^\circ=64.1\un{N}.$$

The positive sign indicates the upward direction.
:::

::: esercizio Work as a scalar product [base]
A constant force $\vect F=(30,40)\,\mathrm{N}$ acts during the displacement $\Delta\vect r=(5,-2)\,\mathrm{m}$. Calculate the work.
>>> soluzione
**Scalar product.**

$$W=\vect F\cdot\Delta\vect r=30(5)+40(-2)=70\un{J}.$$

The work is positive because the component of the force along the displacement prevails over the opposite one.
:::

::: esercizio Area from a vector product [base]
Two sides of a triangle measure $4.0\un{m}$ and $6.0\un{m}$ and include an angle of $50^\circ$. Calculate the area using the vector product.
>>> soluzione
**Magnitude of the product.**  $|\vect a\times\vect b|=ab\sin\theta$ is the area of the parallelogram.

**Triangle.**

$$A=\frac12ab\sin\theta=\frac12(4.0)(6.0)\sin50^\circ=9.19\un{m^2}.$$
:::

::: esercizio Torque of an adjustable spanner [base]
A force of $120\un{N}$ is applied at $0.35\un{m}$ from the pivot of a spanner and forms $70^\circ$ with the arm. Calculate the torque.
>>> soluzione
**Vector product.**

$$\tau=rF\sin\theta=(0.35)(120)\sin70^\circ=39.5\un{N\,m}.$$

The direction is perpendicular to the plane according to the right-hand rule.
:::

::: esercizio Components in rotated axes [base]
A vector has components $(3,4)$ in a Cartesian system. The axes are rotated anticlockwise by $30^\circ$. Calculate the new components.
>>> soluzione
**Passive rotation matrix.**

$$v_{x'}=3\cos30^\circ+4\sin30^\circ=4.60,$$

$$v_{y'}=-3\sin30^\circ+4\cos30^\circ=1.96.$$

**Invariant.**  $\sqrt{v_{x'}^2+v_{y'}^2}=5$, as in the original system.
:::

::: esercizio Apparent wind for a cyclist [base]
The air moves westwards at $8.0\un{m/s}$; a cyclist travels eastwards at $5.0\un{m/s}$. Determine the velocity of the air with respect to the cyclist.
>>> soluzione
**Relative velocity.**  Taking east as positive, $v_{aria/suolo}=-8.0$ and $v_{ciclista/suolo}=+5.0$.

$$v_{aria/ciclista}=-8.0-5.0=-13.0\un{m/s}.$$

The cyclist therefore feels a wind of $13.0\un{m/s}$ directed westwards.
:::

::: esercizio Boat pointing perpendicularly to the bank [base]
A boat has a velocity of $4\un{m/s}$ with respect to the water and points perpendicularly to the banks of a river $180\un{m}$ wide. The current is $2.5\un{m/s}$. Find the crossing time and the drift.
>>> soluzione
**Transverse component.**  The current does not modify the perpendicular component: $t=L/v_b=180/4=45.0\un{s}$.

**Drift.**  $d=v_rt=(2.5)(45.0)=112\un{m}$.
:::

::: esercizio Linear transformation of coordinates [base]
The transformation $X=2x+y$, $Y=-x+3y$ acts on the point $(x,y)=(2,-1)$. Calculate the image and the determinant of the associated matrix.
>>> soluzione
**Image.**  $(X,Y)=(3,-5)$.

**Determinant.**  The matrix is $\begin{pmatrix}2&1\\-1&3\end{pmatrix}$ and

$$\det=2\cdot3-1(-1)=7.$$

The non-zero determinant indicates an invertible transformation; oriented areas are multiplied by 7.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course book, the *Dispensa di fisica* (sections 0.6-0.21, 0.38 and materials from sections 0.22, 0.23, 0.24, 0.43), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. R. Descartes, *The Geometry of René Descartes*, translated by D. E. Smith and M. L. Latham, Dover Publications, New York, 1954; original French edition, Leiden, 1637.
2. M. S. Mahoney, *The Mathematical Career of Pierre de Fermat, 1601–1665*, 2nd edition, Princeton University Press, Princeton, 1994.
3. Euclid, *The Thirteen Books of Euclid’s Elements*, translation and commentary by T. L. Heath, 2nd revised edition, 3 vols., Dover Publications, New York, 1956.
4. W. R. Hamilton, *Lectures on Quaternions*, Hodges and Smith, Dublin, 1853.
5. H. Grassmann, *Die lineale Ausdehnungslehre: ein neuer Zweig der Mathematik*, Otto Wigand, Leipzig, 1844.
6. J. W. Gibbs and E. B. Wilson, *Vector Analysis*, Yale University Press, New Haven, 1901.
7. M. J. Crowe, *A History of Vector Analysis: The Evolution of the Idea of a Vectorial System*, University of Notre Dame Press, Notre Dame, 1967; corrected reprint, Dover Publications, New York, 1994.
