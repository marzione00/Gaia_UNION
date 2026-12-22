---
id: m18
titolo: [titolo] Vector problems on {{pianeta}}
sottotitolo: Eighteen problems on three levels, from the components of a velocity to the wind triangle and the equilibrium of a hanging lamp
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: Cartesian components; polar coordinates and course angles; sum and difference of vectors; scalar product; vector product; torque of a force; equilibrium of forces; resolution along oblique directions; relative velocity; change of axes and rotations; dead reckoning; uncertainty of vector measurements
fonti: Book of the galaxy, chapter “Vectors and reference frames”, section “Exercises”; original problems written for this planet
c-pq: 15*g
c-ps: 40*g*sin(20*pi/180)
c-pn: 40*g*cos(20*pi/180)
c-lm: 5*g
c-t1: lm/(sin(pi/6)+cos(pi/6))
c-t2: t1*cos(pi/6)/cos(pi/4)
c-ak: R*0.01
---
## How to work {#uso}

The problems follow the order of the modules of the planet, and each level takes up its main tools. At the basic level we pass from arrows to components and back; at the intermediate level two vectors are combined in a concrete situation; at the advanced level a vector equation with several unknowns is set up. Unless otherwise indicated, the $x$ axis points towards the east, the $y$ axis towards the north and the $z$ axis upwards, and courses are counted clockwise from the north. The gravity of {{pianeta}} is {{g|3}} m/s². Before opening a solution it is best to draw the figure with the axes.

## Basic level {#base}

::: esercizio A velocity in components [base]
A rover travels at 15 m/s on a course of 210°. Work out the components of its velocity.
>>> soluzione
$v_x = 15\sin 210^\circ = -7.5$ m/s and $v_y = 15\cos 210^\circ \approx -13.0$ m/s: the rover is going towards the south-south-west.
:::

::: esercizio From components to course [base]
A displacement has components $(-6,\ 8)$ km. Work out its magnitude and course.
>>> soluzione
The magnitude is $\sqrt{36 + 64} = 10$ km. The eastward component is negative and the northward one positive, so the course lies between 270° and 360°: $360^\circ - \arctan(6/8) \approx 323.1^\circ$.
:::

::: esercizio Two perpendicular forces [base]
On a crate there act a force of 300 N towards the east and one of 400 N towards the north. Find the magnitude and course of the resultant force.
>>> soluzione
The magnitude is $\sqrt{300^2 + 400^2} = 500$ N; the course is $\arctan(300/400) \approx 36.9^\circ$.
:::

::: esercizio The angle between two vectors [base]
Work out the angle between the vectors $(2,\ 1)$ and $(1,\ 3)$ with the scalar product.
>>> soluzione
The scalar product is $2 + 3 = 5$; the magnitudes are $\sqrt 5$ and $\sqrt{10}$. So $\cos\theta = 5/\sqrt{50} \approx 0.707$ and $\theta = 45^\circ$.
:::

::: esercizio The weight of an instrument [base]
Write as a vector, with the $z$ axis upwards, the weight of an instrument of 15 kg on {{pianeta}}.
>>> soluzione
$\vec P = (0,\ 0,\ -15 \times {{g|3}})$ N, that is about $(0,\ 0,\ -{{pq|0}})$ N.
:::

::: esercizio A unit vector [base]
Find the unit vector of the vector $(3,\ -4)$ and check that its magnitude is one.
>>> soluzione
The magnitude of the vector is 5, and the unit vector is $(0.6,\ -0.8)$. Its magnitude is $\sqrt{0.36 + 0.64} = 1$.
:::

## Intermediate level {#intermedio}

::: esercizio Two rovers that cross paths [medio]
Rover A is travelling north at 12 m/s, rover B east at 9 m/s. What velocity does B have as seen from A?
>>> soluzione
$\vec v_{BA} = \vec v_B - \vec v_A = (9,\ -12)$ m/s, with magnitude 15 m/s and course $180^\circ - \arctan(9/12) \approx 143.1^\circ$, towards the south-east.
:::

::: esercizio A crate on the slope [medio]
A 40 kg crate rests on a slope inclined at 20° on {{pianeta}}. Work out the components of the weight parallel and perpendicular to the slope.
>>> soluzione
Parallel: $40 \times {{g|3}} \times \sin 20^\circ \approx {{ps|0}}$ N; perpendicular: $40 \times {{g|3}} \times \cos 20^\circ \approx {{pn|0}}$ N. The sum of the squares gives the square of the weight again.
:::

::: esercizio The work of a rope [medio]
A rope pulls a sledge with force $\vec F = (120,\ 50)$ N while the sledge moves by $\vec s = (30,\ -10)$ m. How much work does the rope do?
>>> soluzione
$L = \vec F \cdot \vec s = 120 \times 30 + 50 \times (-10) = 3100$ J. The displacement towards the south reduces the work, because the northward component of the force is opposite to that of the displacement.
:::

::: esercizio A spanner on the bolt [medio]
A technician pushes the end of a spanner 0.30 m long with a force of 80 N that makes an angle of 60° with the spanner. What is the moment of the force about the bolt? What angle would give the maximum moment?
>>> soluzione
$M = rF\sin\theta = 0.30 \times 80 \times \sin 60^\circ \approx 20.8$ N·m. The moment is largest with the force perpendicular to the spanner, and is then 24 N·m.
:::

::: esercizio Rotated axes [medio]
The vector $(5,\ 0)$ is described in axes rotated by 37° anticlockwise. Work out the new components and check the magnitude.
>>> soluzione
$x' = 5\cos 37^\circ \approx 3.99$ and $y' = -5\sin 37^\circ \approx -3.01$. The magnitude is $\sqrt{3.99^2 + 3.01^2} \approx 5.0$, unchanged.
:::

::: esercizio An arc of the equator [medio]
Two stations on the equator of {{pianeta}} are 0.010 rad apart in longitude, seen from the centre of the planet. How far apart are they along the surface? To how many degrees does the angle correspond?
>>> soluzione
The length of the arc is $s = R\theta \approx {{R|0}} \times 0.010 \approx {{ak|1}}$ km. The angle is $0.010 \times 180/\pi \approx 0.57^\circ$.
:::

::: esercizio A vector product in space [medio]
Work out $\vec a \times \vec b$ with $\vec a = (1,\ 2,\ 0)$ and $\vec b = (0,\ 1,\ 3)$, and check with the scalar product that the result is perpendicular to $\vec a$.
>>> soluzione
$\vec a \times \vec b = (2 \cdot 3 - 0 \cdot 1,\ 0 \cdot 0 - 1 \cdot 3,\ 1 \cdot 1 - 2 \cdot 0) = (6,\ -3,\ 1)$. The scalar product with $\vec a$ is $6 - 6 + 0 = 0$.
:::

## Advanced level {#avanzato}

::: esercizio Flying east with a north-west wind [avanzato]
A drone flies at 25 m/s with respect to the air. The wind blows at 10 m/s from 300°. What heading is needed for a course exactly towards the east, and what is the speed over the ground?
>>> soluzione
The wind points towards 120°: $\vec w = (10\sin 120^\circ,\ 10\cos 120^\circ) \approx (8.66,\ -5.00)$ m/s. The northward component of the velocity over the ground must be zero, so the drone must have $v_y = +5.00$ m/s with respect to the air and $v_x = \sqrt{25^2 - 5^2} \approx 24.49$ m/s. The heading is $\arctan(24.49/5.00) \approx 78.5^\circ$ and the speed over the ground is $24.49 + 8.66 \approx 33.2$ m/s.
:::

::: esercizio The area of a triangular field [avanzato]
A field has its vertices at $A = (0,\ 0)$, $B = (4,\ 1)$ and $C = (1,\ 3)$, in hundreds of metres. Work out its area with the vector product.
>>> soluzione
With $\vec{AB} = (4,\ 1)$ and $\vec{AC} = (1,\ 3)$, the vector product has a $z$ component equal to $4 \times 3 - 1 \times 1 = 11$. The area of the triangle is half of it: 5.5 units, that is 55,000 m².
:::

::: esercizio A lamp between two cables [avanzato]
A 5 kg lamp is hung from two cables that make angles of 30° and 45° with the horizontal, on {{pianeta}}. Work out the tensions of the two cables.
>>> soluzione
Horizontal equilibrium: $T_1\cos 30^\circ = T_2\cos 45^\circ$. Vertical equilibrium: $T_1\sin 30^\circ + T_2\sin 45^\circ = 5 \times {{g|3}} \approx {{lm|1}}$ N. Substituting $T_2$ from the first into the second we obtain $T_1(\sin 30^\circ + \cos 30^\circ) = {{lm|1}}$ N, so $T_1 \approx {{t1|1}}$ N and $T_2 \approx {{t2|1}}$ N. The steeper cable bears the greater tension.
:::

::: esercizio Random and systematic errors on course [avanzato]
A caravan travels five legs of 4 km. Estimate the sideways shift of the final point if every course has an independent random error of 2°, and if instead all have the same systematic error of 2°.
>>> soluzione
Each leg shifts the point sideways by about $4000 \times 0.0349 \approx 140$ m. With independent errors the shifts add in quadrature: about $140\sqrt 5 \approx 310$ m. With a systematic error they add directly: about $5 \times 140 = 700$ m.
:::

::: esercizio Sand on the windscreen [avanzato]
After a gust, when the wind has dropped, the sand it raised falls back vertically at 3 m/s. The rover advances at 10 m/s. What angle with the vertical do the streaks of sand on the side windows make?
>>> soluzione
In the frame of the rover the sand has velocity $(-10,\ -3)$ m/s, with the $x$ axis forwards and the vertical axis upwards. The angle with the vertical is $\arctan(10/3) \approx 73^\circ$: the streaks are almost horizontal.
:::
