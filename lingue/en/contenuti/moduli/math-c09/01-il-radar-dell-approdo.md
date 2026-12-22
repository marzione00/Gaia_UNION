---
id: m01
titolo: The radar of the landing pad
sottotitolo: [sottotitolo] A field chapter in the colony’s harbour, where the aerial of a radar rotates and the screen translates every echo into an angle and a distance, to learn directed angles, the measure in radians and the length of an arc, the unit circle with sine, cosine and tangent, the fundamental identity, the signs in the quadrants and related angles
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: directed angles; radians and arc length; unit circle; sine and cosine; tangent; fundamental relation; related angles
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Angoli orientati e radianti” and “La circonferenza goniometrica”; unit “Trigonometry” of the guided path
c-om: 2*3.14159265/dayH
c-veq: 2*3.14159265*R/dayH
c-vs: 2*3.14159265*R/dayH/3.6
---
## [tit] The turning aerial {#antenna}

On the quay of {{colonia}} a radar aerial rotates without stopping, and every four seconds it completes one full turn. When the beam hits a boat, the echo returns to the aerial, and the screen in the control room marks a point of light: its direction is the angle of the aerial at that instant, its distance from the centre of the screen is proportional to the time taken by the echo. Corrado Pallavicini, the colony’s surveyor, also uses the radar for surveying the coast, and has invited Ottavia Lanzoni and her class to see how it works.

Nicolò Fabbriani remarks that the screen measures two things for each boat, an angle and a distance, while the colony’s maps use two coordinates. Ottavia answers that the passage from one description to the other is precisely the subject of trigonometry.

## [tit] Directed angles {#orientati}

Corrado measures the angles of the aerial starting from the direction of east, and counts them as positive when the aerial rotates anticlockwise, towards north, and negative when it rotates clockwise. An angle with a direction is called a directed angle. Two rotations that differ by one full turn, such as $30°$ and $390°$, bring the aerial to the same direction, and yet they represent different rotations: the second includes one more turn. Nautical charts use another convention, and count angles clockwise from north, calling them bearings; Corrado passes from one convention to the other with the rule $\theta=90°-\text{rilevamento}$, and a boat with bearing $300°$ lies in the direction $\theta=-210°$, that is $150°$.

A full turn measures $360°$, and each degree is divided into 60 minutes and each minute into 60 seconds. This measure, inherited from the Babylonian astronomers, is convenient for compasses and charts, and inconvenient for formulas, because the number 360 is arbitrary.

## [tit] Degrees and radians {#radianti}

Ottavia proposes a measure that comes from a length. On a circle of radius $r$, an arc of length $s$ subtends an angle of measure
$$\theta=\frac sr\ \text{radians}.$$
The ratio is the same on all circles, because similar circles scale the arc and the radius by the same factor. An angle of one radian intercepts an arc as long as the radius. Since the whole circumference measures $2\pi r$, a full turn measures $2\pi$ radians, and so $180°=\pi$ radians. From here come the conversions: $90°=\pi/2$, $60°=\pi/3$, $45°=\pi/4$, $30°=\pi/6$, and one radian is about $57.3°$.

The formula can also be read in reverse: an arc measures $s=r\theta$, with $\theta$ in radians. The end of the aerial is 2.5 metres from the axis of rotation, and in a quarter of a turn it covers $2.5\cdot\pi/2\approx3.93$ metres. In a whole turn, which lasts four seconds, it covers $5\pi\approx15.7$ metres, at a speed of about 3.9 metres per second.

The speed of rotation of the aerial is measured in radians per second. One turn, $2\pi$ radians, takes four seconds, and the angular velocity is $\omega=2\pi/4\approx1.57$ radians per second. Every point of the aerial rotates with the same angular velocity, while the speed along the arc grows with the distance from the axis: from the arc formula, $v=\omega r$. One metre from the axis a point covers 1.57 metres per second, at the end, at 2.5 metres, about 3.9.

Nicolò applies the same idea to the planet. The planet completes one turn on itself in about {{dayH|1}} hours, so it rotates by about {{om|3}} radians per hour. A point of the equator, {{R|0}} kilometres from the axis, covers in one day an arc of length $2\pi R$, and its speed is about {{veq|0}} km/h, that is about {{vs|0}} metres per second. On Earth, with a shorter day and a smaller radius, a point of the equator travels at about 465 metres per second.

## [tit] The unit circle {#circonferenza}

On the switched-off screen Ottavia draws a circle of radius 1 centred at the origin, with the $x$ axis towards east and the $y$ axis towards north. A rotation of size $\theta$ starting from the positive half of the $x$ axis takes the point $(1;0)$ to a point $P$ of the circle. The coordinates of $P$ define two numbers:
$$P=(\cos\theta;\sin\theta).$$
The cosine is the abscissa of the point, the sine its ordinate. The two coordinates may be negative, and the sign depends on the quadrant in which $P$ falls.

For an echo at distance $d$ in the direction $\theta$, the point of the screen is obtained by enlarging $P$ by a factor $d$: the coordinates of the boat are $(d\cos\theta;d\sin\theta)$. A boat 3.2 kilometres away in the direction $150°$ has coordinates $(3.2\cos150°;3.2\sin150°)$. With $\cos150°=-\tfrac{\sqrt3}2\approx-0.866$ and $\sin150°=\tfrac12$, the boat is about 2.77 kilometres to the west and 1.6 to the north of the radar. The negative cosine indicates west, the positive sine north.

## [tit] From coordinates to angle {#inverso}

Corrado proposes the inverse problem. An anchored buoy has known coordinates, 2 kilometres to the west and 2 to the south of the radar, that is $(-2;-2)$: where must it appear on the screen? The distance comes from Pythagoras’ theorem, $\sqrt{4+4}=2\sqrt2\approx2.83$ kilometres. As for the angle, the tangent is $y/x=(-2)/(-2)=1$, and Nicolò answers at once $45°$.

Ottavia stops him: $225°$ has tangent 1 too, because the tangent repeats itself every half turn. The point $(-2;-2)$ has both coordinates negative and lies in the third quadrant, so the right angle to choose is $225°$, in the direction of south-west. The ratio of the coordinates decides the line, the sign of the coordinates decides the half-line. To avoid mistakes it is best to draw the point before writing the angle, and to check at the end that cosine and sine have the signs of the coordinates: $\cos225°=-\tfrac{\sqrt2}2$ and $\sin225°=-\tfrac{\sqrt2}2$, both negative like $-2$ and $-2$.

The argument holds for every buoy: the distance is the square root of the sum of the squares, the angle is obtained from the tangent and placed in the quadrant indicated by the signs.

## [tit] The tangent {#tangente}

The ratio between sine and cosine is called the tangent:
$$\tan\theta=\frac{\sin\theta}{\cos\theta},$$
defined when $\cos\theta\neq0$. It is the gradient of the line that goes from the radar to the boat: for the boat at $150°$, $\tan150°=\tfrac12/(-\tfrac{\sqrt3}2)=-\tfrac1{\sqrt3}\approx-0.577$, and indeed the line falls by 0.577 for each unit towards east. For the directions of north and south, $90°$ and $270°$, the cosine vanishes and the tangent loses its meaning, because the line is vertical and has no gradient.

Ottavia shows a geometrical interpretation. For an acute angle, the extended radius meets the vertical line $x=1$ at a point $T$, and by the similarity of the triangles the ordinate of $T$ is precisely $\tan\theta$. When the angle approaches $90°$, the point $T$ rises without limit.

## [tit] The fundamental identity {#fondamentale}

The point $P$ lies on the circle of radius 1, and Pythagoras’ theorem applied to its coordinates gives
$$\cos^2\theta+\sin^2\theta=1$$
for every angle. Knowing the sine and the quadrant, the identity supplies the cosine. If $\sin\theta=0.6$ and $P$ lies in the second quadrant, then $\cos^2\theta=1-0.36=0.64$, and the cosine, negative in that quadrant, is $-0.8$. Dividing the identity by $\cos^2\theta$, where this is allowed, we obtain $1+\tan^2\theta=1/\cos^2\theta$.

## [tit] Signs and related angles {#associati}

The signs follow the quadrants. The cosine is positive in the right half of the circle, where $P$ has a positive abscissa, the sine in the upper half. In the first quadrant both are positive, in the second only the sine, in the third neither, in the fourth only the cosine. The points on the axes have to be checked separately, because one of the coordinates is zero.

The symmetries of the circle link different angles. The reflection in the $x$ axis takes $\theta$ to $-\theta$: the cosine stays, the sine changes sign, and so $\cos(-\theta)=\cos\theta$ and $\sin(-\theta)=-\sin\theta$. The reflection in the $y$ axis takes $\theta$ to $\pi-\theta$: $\sin(\pi-\theta)=\sin\theta$ and $\cos(\pi-\theta)=-\cos\theta$. The two reflections together take $\theta$ to $\pi+\theta$, and change the sign of both coordinates. Corrado uses these relations without thinking about it: the boat at $150°$ is the reflection of a boat at $30°$ in the north-south axis, and it has the same sine and the opposite cosine.

Rotating the point by a quarter of a turn anticlockwise, the new ordinate is equal to the old abscissa: $\sin(\theta+\pi/2)=\cos\theta$. The graph of the cosine is therefore that of the sine shifted by $\pi/2$ to the left.

## [tit] One turn, one period {#periodo}

The aerial passes through the same direction again at each turn, and sine and cosine repeat their values every $2\pi$: they are periodic functions with period $2\pi$. The tangent repeats itself already after half a turn, because rotating by $\pi$ changes the sign of both the sine and the cosine and leaves their ratio unchanged. On the graph of the sine, the horizontal axis carries the angle, and the ordinate the value of the sine: on the circle, instead, the abscissa of the point is the cosine. Ottavia insists on this difference, the cause of many misunderstandings.

## [tit] The radar and analytic geometry {#analitica}

Corrado shows how the radar calculates the distance between two boats. One boat is 3 kilometres away in the direction of $20°$, the other 4 kilometres away in the direction of $110°$. The coordinates are $(3\cos20°;3\sin20°)\approx(2.82;1.03)$ and $(4\cos110°;4\sin110°)\approx(-1.37;3.76)$, and the distance between the two points is $\sqrt{4.19^2+2.73^2}\approx5.0$ kilometres. Nicolò notes that the two directions differ by $90°$, and that the triangle formed by the radar and the two boats has its right angle at the radar: the distance comes at once from Pythagoras’ theorem, $\sqrt{9+16}=5$. Polar coordinates and Cartesian ones describe the same points, and trigonometry is the dictionary between the two.

## What remains {#bilancio}

A directed angle has a direction, and two angles that differ by one turn indicate the same direction. The measure in radians is the ratio between arc and radius, a full turn measures $2\pi$, and an arc has length $r\theta$. On the unit circle the point at angle $\theta$ has coordinates $(\cos\theta;\sin\theta)$; the tangent is their ratio, the gradient of the direction. The fundamental identity $\cos^2\theta+\sin^2\theta=1$ comes from Pythagoras’ theorem, the signs from the quadrants, the related angles from the symmetries. From the coordinates we go back to the distance with Pythagoras’ theorem and to the angle with the tangent, choosing the quadrant from the signs. The polar coordinates of the radar and the Cartesian ones of the map describe the same points, and sine and cosine translate one into the other. Corrado adds to the radar screen a coordinate grid, beside the circles of the distances.

## Check questions {#controllo}

::: esercizio [blocco] Conversions and arcs [base]
Convert $3\pi/4$ into degrees and work out the arc it subtends on a circle of radius 4 metres.
>>> soluzione
$\tfrac{3\pi}4\cdot\tfrac{180°}\pi=135°$. The arc measures $4\cdot\tfrac{3\pi}4=3\pi\approx9.42$ metres.
:::

::: esercizio [blocco] Sine and cosine of a related angle [base]
Work out the sine, cosine and tangent of $210°$ using the related angle in the first quadrant.
>>> soluzione
$210°=180°+30°$: both coordinates change sign with respect to $30°$. $\sin210°=-\tfrac12$, $\cos210°=-\tfrac{\sqrt3}2$, $\tan210°=\tan30°=\tfrac{\sqrt3}3$.
:::

::: esercizio [blocco] From distance to coordinates [base]
An echo appears at 2 kilometres in the direction $-60°$. Find the coordinates of the boat with respect to the radar.
>>> soluzione
$(2\cos(-60°);2\sin(-60°))=(2\cdot\tfrac12;-2\cdot\tfrac{\sqrt3}2)=(1;-\sqrt3)\approx(1;-1.73)$: 1 kilometre to the east and about 1.73 to the south.
:::

::: esercizio [blocco] The distance between two echoes [base]
Two echoes appear at 2 kilometres in the direction of $0°$ and at 2 kilometres in the direction of $60°$. How far apart are the two boats?
>>> soluzione
The coordinates are $(2;0)$ and $(2\cos60°;2\sin60°)=(1;\sqrt3)$. The distance is $\sqrt{1+3}=2$ kilometres: the radar and the two boats form an equilateral triangle.
:::
