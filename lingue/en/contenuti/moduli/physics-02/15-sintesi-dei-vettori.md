---
id: m15
titolo: Vectors on one page
sottotitolo: A summary of the definitions, the formulas and the precautions to take on every outing, revised beside the caravans’ cairn
tipo: sintesi
livello: base
minuti: 20
luogo: minore:cippo
concetti: scalar quantities and vector quantities; Cartesian components; sum and difference of vectors; scalar product; vector product; reference frames; change of axes and rotations; polar coordinates and course angles
fonti: Book of the galaxy, chapter “Vectors and reference frames”, sections “Summary and self-check” and “Annotated list of formulas”
---
## The caravans’ cairn {#cippo}

Along the main track, a few kilometres from the colony, a dry-stone cairn marks the point where the caravans stop to check their course. Someone has fixed to it a metal plate with a few engraved lines: the bearing of the colony, that of the mine, the distance to each. Selin Aydın has made it the place of revision for new drivers. This module gathers in a few pages what the other modules of the planet explain at length, in the order in which it is needed on the ground.

## The definitions {#definizioni}

A scalar quantity is described by a number with its unit: mass, time, temperature, energy, distance travelled. A vector quantity also requires a direction and a sense: displacement, velocity, acceleration, force, magnetic field. A vector is represented by an arrow; its length to scale is the magnitude. Two vectors are equal if they have the same magnitude, the same direction and the same sense. A quantity with a direction is a vector only if it combines with others of its kind according to the parallelogram rule: finite rotations, which depend on the order, stay outside.

## The operations {#operazioni}

| Operation | With arrows | With components |
|---|---|---|
| Sum | tip to tail, or diagonal of the parallelogram | $(a_x + b_x,\ a_y + b_y)$ |
| Difference | from the tip of $\vec b$ to the tip of $\vec a$ | $(a_x - b_x,\ a_y - b_y)$ |
| Product with a scalar $k$ | magnitude times $\lvert k\rvert$, sense reversed if $k < 0$ | $(k a_x,\ k a_y)$ |
| Magnitude | length of the arrow | $\sqrt{a_x^2 + a_y^2}$ |
| Scalar product | $\lvert\vec a\rvert\,\lvert\vec b\rvert\cos\theta$ | $a_x b_x + a_y b_y$ |
| Magnitude of the vector product | area of the parallelogram, $\lvert\vec a\rvert\,\lvert\vec b\rvert\sin\theta$ | $\lvert a_x b_y - a_y b_x\rvert$ in the plane |

The scalar product is a number and measures how far two vectors are aligned: it is largest for vectors that are parallel and in the same sense, zero for perpendicular vectors, negative for vectors that make an obtuse angle. The vector product is a vector perpendicular to the two factors, with its sense given by the right-hand rule, and it changes sign if the factors are exchanged.

## Components and angles {#angoli}

Before calculating we choose a reference frame and write its conventions. On the planet the common use is the $x$ axis towards the east, the $y$ axis towards the north and the $z$ axis upwards. Three conventions for angles exist side by side, and must always be declared:

- the mathematical angle, counted anticlockwise from the $x$ axis: $v_x = v\cos\theta$, $v_y = v\sin\theta$;
- the navigators’ course, counted clockwise from the north: $v_x = v\sin\beta$, $v_y = v\cos\beta$, with $\theta = 90^\circ - \beta$;
- the meteorological direction of the wind, which indicates where the wind comes from: the components of the velocity of the air are $u = -s\sin\delta$ and $v = -s\cos\delta$.

From the components we return to the magnitude with Pythagoras and to the angle with the tangent, checking the quadrant with the signs of the components. Directions are averaged by adding the unit vectors, never by taking the mean of the degrees.

## Reference frames {#riferimenti}

Every velocity is measured with respect to a frame. Between two frames in uniform motion Galileo’s rule holds, $\vec v\,' = \vec v - \vec V$, and accelerations stay equal. With three bodies the rule is written without mistakes by using subscripts: $\vec v_{AC} = \vec v_{AB} + \vec v_{BC}$. The heading of a drone and its course differ because of the wind, and are obtained from the wind triangle.

Changing the axes in the same frame changes the components of every vector. For a rotation of the axes by an angle $\varphi$ anticlockwise,

$$ x' = x\cos\varphi + y\sin\varphi, \qquad y' = -x\sin\varphi + y\cos\varphi . $$

Magnitudes, angles between vectors and scalar products stay unchanged: they are the part of the description on which all observers agree.

## Forces in equilibrium {#equilibrio}

A body is in translational equilibrium when the vector sum of the forces that act on it is zero, that is when each component of the sum vanishes. For problems on slopes or with inclined ropes it is best to rotate the axes so that the unknown forces have a single component. An almost horizontal cable supports a vertical load only with a tension much larger than the load. For an extended body the point of application of the forces counts too, through the moment, which is a vector product.

## The precautions {#precauzioni}

The most frequent mistakes in the modules of the planet are few and are repeated. Mixing course and mathematical angle. Averaging the degrees of two directions close to north. Adding the lengths of two displacements instead of the vectors. Forgetting the quadrant when obtaining an angle from the tangent. Using the calculator in radians with angles in degrees. Confusing the apparent wind, measured by a moving vehicle, with the wind relative to the ground. Every mistake is avoided with the same gesture: writing the components, with the reference frame and the conventions declared at the head of the calculation.

## Check questions {#controllo}

::: esercizio The sign on the cairn [base]
The plate on the cairn indicates the colony at 6.0 km on a bearing of 225° and the mine at 8.0 km on a bearing of 135°. How far is the mine from the colony?
>>> soluzione
The two directions make an angle of 90°, and the distance between colony and mine is the hypotenuse of a right-angled triangle: $\sqrt{6^2 + 8^2} = 10$ km.
:::

::: esercizio True or false [base]
Say whether each statement is true or false: the magnitude of the sum of two vectors is always equal to the sum of the magnitudes; the scalar product of two perpendicular vectors is zero; the components of a vector do not change if the axes are rotated.
>>> soluzione
False, because it holds only for vectors that are parallel and in the same sense; true; false, because the components change and magnitude and scalar products stay unchanged.
:::
