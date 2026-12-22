---
id: m01
titolo: Arrows on the sand
sottotitolo: Quantities for which a number is enough and quantities that also want a direction, drawn on the square of {{colonia}}
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: scalar quantities and vector quantities; magnitude, line of action and direction; Cartesian components; polar coordinates and course angles; displacement and distance travelled; unit vectors and product by a scalar; trigonometry and radians
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraphs “Why a number, by itself, is sometimes not enough” and “Reference frames, axes and coordinates”; the lesson on the square is invented
c-mt: 120
c-pw: mt*g
c-pe: mt*9.81
c-ax: 6*cos(30*3.14159265/180)
c-ay: 6*sin(30*3.14159265/180)
c-rx: 3
c-ry: 4
c-rr: sqrt(rx^2+ry^2)
c-ra: atan(ry/rx)*180/3.14159265
c-vm: 14/3.5
c-vv: 9/3.5
---
## Three kilometres, but which way? {#domanda}

On the square in front of the school of {{colonia}} the floor is made of square stone slabs, one metre wide, and Ada Ferri uses it as a blackboard. On the first day of the unit on vectors she asks the pupils how far away the well of the old pumping station is. Someone knows: three kilometres. Ada then asks one of them to point to the well with his arm. The boy hesitates, then points towards the dunes. Another points in a different direction, towards the mine. The number was right for both, and it was not enough to reach the well.

The distance from the colony to the well is a quantity described by a number and a unit. The displacement from the colony to the well also requires a direction and a sense. Quantities of the first type are called scalars, quantities of the second type are called vectors, and physics needs both. The mass of a crate, the temperature of the ground, the length of the day, the energy stored in a battery are scalars: on {{pianeta}} the day lasts about {{dayH|1}} hours, and nobody would ask which way. The displacement of a caravan, the velocity of a drone, the force that the wind exerts on a sail, the magnetic field that guides the auroras are vectors: without the direction, the number tells only half the story.

The Book of the galaxy introduces the distinction in the paragraph devoted to [quantities that require a direction](unit:physics-02#s-0-8). This module takes it out onto the terrain.

## Drawing a vector {#disegno}

A vector is drawn with an arrow. The length of the arrow, on a chosen scale, represents the magnitude, that is the size of the quantity; the line on which the arrow lies represents the direction; the point indicates the sense. Two parallel arrows may have opposite senses: the north-south direction includes both the sense towards the north and the sense towards the south. In texts a vector is indicated by a bold letter, $\mathbf{v}$, or by an arrow above the letter, $\vec v$; the magnitude is written $|\vec v|$ or simply $v$.

Ada draws with chalk an arrow four slabs long towards the east and asks what it represents. It may be a displacement of four metres towards the east, or, on another scale, a velocity of four metres per second towards the east, or a force of four hundred newtons. The arrow by itself is a drawing; it becomes a physical quantity only when the scale and the type of quantity represented are declared.

Two vectors are equal when they have the same magnitude, the same direction and the same sense, even if the arrows start from different points of the square. This convention, that of free vectors, works well for displacements and velocities. For forces applied to an extended body the point of application is needed as well: a push on the door near the hinges and an equal push near the handle have very different effects. The module on the cables of the cableway will return to this point.

The opposite vector of $\vec v$, written $-\vec v$, has the same magnitude and the same direction, and the contrary sense. The zero vector, with zero magnitude, is the only vector without a defined direction: it is the displacement of someone who returns exactly to the starting point.

## Displacement and distance travelled {#spostamento}

The caravans led by Selin Aydın, the colony’s navigator, always follow winding routes. Among the dunes the track follows the corridors of compact sand, goes round the steepest crests and cuts across the boulder fields where the wheels sink less. The rover’s odometer measures the distance travelled along the track, a scalar. The position receiver measures instead the displacement, that is the vector that goes from the starting point to the arrival point.

On a typical journey to the nearest outpost the odometer reads 14 kilometres, while the outpost is 9 kilometres from the colony in a straight line. The ratio between the two quantities says how winding the track is. If the journey lasts three and a half hours, the mean speed is about {{vm|1}} kilometres per hour, and the magnitude of the mean velocity is only about {{vv|1}} kilometres per hour. On the way back, when the caravan re-enters the colony, the distance travelled doubles, while the overall displacement becomes zero, and with it the mean velocity of the whole journey.

The distinction has practical consequences. The rover’s energy consumption depends on the distance travelled, and the supply of batteries is calculated on that. The time taken to arrive in an emergency also depends on the displacement, because a drone in flight follows the straight line. Two different quantities serve two different decisions.

## Components: translating an arrow into numbers {#componenti}

Drawing arrows is fine on the square; to calculate, numbers are needed. The decisive step is to choose a reference frame: an origin and two perpendicular axes. On the square Ada puts the origin in the south-west corner, the $x$ axis towards the east along the rows of slabs and the $y$ axis towards the north. Every vector can then be written as the sum of two vectors along the axes, and their signed values are called Cartesian components. An arrow that goes from one slab to another moving three slabs east and four north has components $r_x = {{rx}}$ m and $r_y = {{ry}}$ m.

From the components we obtain magnitude and direction. The magnitude follows from Pythagoras’ theorem:

$$ |\vec r| = \sqrt{r_x^2 + r_y^2} = \sqrt{3^2 + 4^2}\ \mathrm{m} = 5\ \mathrm{m}. $$

The angle $\theta$ between the vector and the $x$ axis is obtained from the tangent, $\tan\theta = r_y/r_x$, and is about {{ra|1}} degrees. The reverse route, from the magnitude and the angle to the components, uses sine and cosine: a vector of magnitude $v$ that makes an angle $\theta$ with the $x$ axis has components

$$ v_x = v\cos\theta, \qquad v_y = v\sin\theta . $$

A vector of 6 metres at 30 degrees from the $x$ axis therefore has components of about {{ax|2}} m and {{ay|2}} m. The pair of numbers $(v, \theta)$ is called the polar representation of the vector, the pair $(v_x, v_y)$ the Cartesian representation; we pass from one to the other without losing information.

The tangent, however, hides a trap. The vectors $(3, 4)$ and $(-3, -4)$ have the same ratio $r_y/r_x$, and the calculator returns the same angle for both, even though they point in opposite senses. To choose the right quadrant we have to look at the signs of the components: if $r_x$ is negative, 180 degrees are added to the angle given by the calculator. Calculation programs use for this a function of two arguments, often called atan2, which receives both components and returns the angle in the correct quadrant.

## Course angles and mathematical angles {#rotta}

Selin does not use the angle from the $x$ axis. Like every navigator, she measures directions with the course, an angle counted clockwise from the north: 0 degrees is north, 90 east, 180 south, 270 west. Mathematics counts angles from the $x$ axis instead, that is from the east, anticlockwise. The two conventions describe the same directions with different numbers, and the passage from one to the other is simple:

$$ \theta_{\text{mathematical}} = 90^\circ - \theta_{\text{course}} . $$

A course of 60 degrees, that is towards the east-north-east, corresponds to a mathematical angle of 30 degrees; a course of 200 degrees, towards the south-south-west, corresponds to $-110$ degrees, that is to 250 degrees. With the $x$ axis towards the east and the $y$ axis towards the north, the components of a displacement of length $d$ with course $\beta$ are written directly

$$ d_x = d \sin\beta, \qquad d_y = d\cos\beta, $$

with sine and cosine exchanged with respect to the previous formulas. Neither of the two conventions is better than the other. The mistake arises when they are mixed: a later module tells of a caravan that got its way back wrong in just this way.

For angles physicists often use the radian, the measure obtained by dividing the length of an arc by the radius of the circle. A complete turn is $2\pi$ radians, that is about 6.28; a right angle is $\pi/2$; one radian is about 57.3 degrees. The radian simplifies many formulas, like that for the length of an arc, $s = r\theta$, and calculators have to be set to the right unit: the sine of 30 interpreted in radians is about $-0.99$, the sine of 30 degrees is 0.5.

## Unit vectors and the product with a scalar {#versori}

Multiplying a vector by a positive number changes its magnitude and leaves direction and sense unchanged: $2\vec v$ is an arrow twice as long. Multiplying by a negative number also reverses the sense. Thus a velocity of 3 metres per second towards the east, multiplied by a time of 10 seconds, gives a displacement of 30 metres towards the east: time is a positive scalar and leaves the direction unchanged.

A unit vector is a vector of magnitude one, used only to indicate a direction. The unit vectors of the axes are written $\hat\imath$ and $\hat\jmath$, and allow every vector of the plane to be written on one line: the displacement on the slabs from before becomes $\vec r = 3\,\hat\imath + 4\,\hat\jmath$ metres. The unit vector of any vector is obtained by dividing the vector by its own magnitude; that of $\vec r$ is $0.6\,\hat\imath + 0.8\,\hat\jmath$.

Weight too is a vector, and on {{pianeta}} it is written well with a unit vector. If the $z$ axis points upwards, the weight of an object of mass $m$ is $\vec P = -m g\,\hat k$, with $g = {{g|2}}$ m/s². A colonist of 80 kg with a suit and a rucksack of 40 kg, for a total of {{mt}} kg, has a weight of about {{pw|0}} newtons, against about {{pe|0}} newtons on Earth. The magnitude changes from planet to planet; the direction is still that of the local vertical, and the sense is downwards.

## Directions that do not add like arrows {#eccezioni}

A quantity with a direction is not automatically a vector. To be one it must combine with others of the same kind according to the rule of vector addition, which the next chapter describes. Ada shows this with a book. She rotates it by ninety degrees about a horizontal axis, then by ninety degrees about a vertical axis, and notes the final position. Then she repeats the two rotations in the reverse order, starting from the same position: the book ends up oriented in another way. Finite rotations have an axis and an angle, and yet their result depends on the order, while the sum of two vectors gives the same result in any order. Finite rotations are therefore quantities of another type; they become vectors only in the limit of very small rotations, and this is why angular velocity is treated as a vector.

The electric current in a wire offers another example. It has a sense along the wire, but when three wires meet at a node the currents add like signed numbers, whatever the angle between the wires. The current behaves like a signed scalar; the current density, which describes how the charges move at every point of a conductor, is a vector instead.

## What to take out onto the terrain {#sintesi}

The work of the modules that follow rests on a few ideas. A vector quantity requires magnitude, direction and sense; a scalar requires only a number with its unit. To calculate with vectors we choose a reference frame and pass to components; the choice of the axes is free, and has to be declared, as the paragraph [Reference frames, axes and coordinates](unit:physics-02#s-0-10) explains. Angles have to be written with their convention, course or mathematical angle, and with their unit, degrees or radians. Finally distance travelled and displacement are different quantities and serve different decisions.

## Check questions {#controllo}

::: esercizio Two pupils and a well [base]
The well is 3 km from the colony on a course of 120°. Write the components of the displacement with the $x$ axis towards the east and the $y$ axis towards the north.
>>> soluzione
$d_x = 3 \sin 120^\circ \approx 2.60$ km and $d_y = 3 \cos 120^\circ = -1.50$ km: the well lies to the east and a little to the south of the colony.
:::

::: esercizio The track and the straight line [base]
A caravan travels 20 km of track in 4 hours and arrives 12 km from the starting point. Work out the mean speed and the magnitude of the mean velocity. What are the two quantities for the whole journey there and back, which lasts 8 hours?
>>> soluzione
On the outward journey $20/4 = 5$ km/h and $12/4 = 3$ km/h. For the whole journey the mean speed is still $40/8 = 5$ km/h, while the displacement is zero and the mean velocity is zero.
:::
