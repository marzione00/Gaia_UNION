---
id: m02
titolo: The gorge on the village track
sottotitolo: [sottotitolo] A field chapter along the track between the colony and the village, where a lava gorge has to be measured without crossing it, to learn the trigonometry of the right-angled triangle, the exact values, the inverse functions, the area of a triangle, the sine rule, the cosine rule and the case of the two possible triangles
tipo: capitolo
livello: applica
minuti: 45
luogo: villaggio
concetti: right-angled triangle; notable values; inverse trigonometric functions; area of a triangle; law of sines; law of cosines
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Dai triangoli ai valori notevoli”, with the sub-paragraph “Ricavare un angolo da un rapporto”, and “Triangoli qualunque: area, seni e coseni”; unit “Trigonometry” of the guided path
---
## [tit] A gorge on the track {#gola}

The track that connects {{colonia}} to the {{villaggio}} crosses the lava plateau, and halfway along it meets a gorge: the roof of an ancient lava tunnel has collapsed, leaving a cleft with steep walls. Until now the track went round it with a long detour. The colony and the village have decided to build a bridge, and Sarume, who for the village follows the works on the track, has asked Corrado Pallavicini how long it will be. Nobody can go down into the gorge or cross it with a tape measure, and Corrado answers that the measurement will be made with angles. Ottavia Lanzoni takes the class to follow the survey.

## [tit] The right-angled triangle {#rettangolo}

Corrado begins with the depth. From the edge, a boulder on the bottom of the gorge, at a horizontal distance of 25 metres, is seen 40 degrees below the horizon. The edge, the boulder and the point of the bottom vertically below the edge form a right-angled triangle, with a horizontal leg of 25 metres and a vertical leg equal to the depth.

In a right-angled triangle, for an acute angle $\theta$, the ratios between the sides depend only on the angle, because all right-angled triangles with the same acute angle are similar:
$$\sin\theta=\frac{\text{opposite side}}{\text{hypotenuse}},\qquad\cos\theta=\frac{\text{adjacent side}}{\text{hypotenuse}},\qquad\tan\theta=\frac{\text{opposite side}}{\text{adjacent side}}.$$
They are the same sine, cosine and tangent as those of the unit circle: it is enough to reduce the triangle by similarity until the hypotenuse has length 1, and to place it with the angle at the origin.

For the boulder, the side opposite the 40-degree angle is the depth $p$, the adjacent one the horizontal distance, so $p=25\tan40°\approx25\cdot0.839\approx21$ metres. Nicolò Fabbriani checks with the calculator set to degrees, and Ottavia recalls that the setting must always be verified: in radians, $\tan40$ would give a completely different value.

## [tit] The exact values {#notevoli}

Some angles have an exact sine and cosine, obtainable with two triangles. In an isosceles right-angled triangle the legs are equal, and with legs of length 1 the hypotenuse measures $\sqrt2$: so $\sin45°=\cos45°=1/\sqrt2=\sqrt2/2$. Halving an equilateral triangle of side 2 we obtain a right-angled triangle with hypotenuse 2, one leg 1 and the other $\sqrt{4-1}=\sqrt3$, with angles of 30 and 60 degrees:
$$\sin30°=\cos60°=\frac12,\qquad\sin60°=\cos30°=\frac{\sqrt3}2,\qquad\tan30°=\frac{\sqrt3}3,\qquad\tan60°=\sqrt3.$$
With the angles of 0 and 90 degrees, where one coordinate of the point on the circle is zero, we complete the table of the values worth remembering. The values in the other quadrants are obtained with related angles.

Exact values avoid intermediate rounding. From 20 metres, the top of a lava pinnacle is seen 30 degrees above the horizon of the eye: the difference in height is $20\tan30°=20\sqrt3/3\approx11.55$ metres. Writing $20\sqrt3/3$ and rounding only at the end gives a more precise result than using from the start a truncated value of the tangent, such as 0.57.

## [tit] From the ratio to the angle {#inverse}

Sarume wants to know how steep the descent towards the head of the bridge will be, which loses 3 metres of height for every 25 metres of road measured horizontally. The gradient is the ratio $3/25=0.12$, that is 12%, and it is the tangent of the angle of inclination. The angle is obtained with the inverse function of the tangent, the arctangent: $\arctan0.12\approx6.8°$.

The inverse functions give back a single angle, by convention. The arcsine of a number $s$ with $|s|\le1$ is the angle between $-90°$ and $90°$ that has sine $s$; the arccosine is the angle between $0°$ and $180°$ with the given cosine; the arctangent is the angle between $-90°$ and $90°$, end points excluded, with the given tangent. In a problem other angles with the same ratio may also be allowed: $\arcsin\tfrac12=30°$, but $150°$ has sine $\tfrac12$ too. The problem decides which angles are possible.

## [tit] Triangulation and the sine rule {#seni}

For the width of the gorge Corrado plants two stakes $A$ and $B$ on the near edge, 25 metres apart, and chooses on the opposite edge a clearly visible point, a light-coloured rock $C$. With the theodolite he measures at $A$ the angle between $B$ and $C$, $72°$, and at $B$ the angle between $A$ and $C$, $63°$. The third angle, at $C$, is $180°-72°-63°=45°$.

Ottavia derives the tool that is needed. In a triangle with sides $a$, $b$, $c$ opposite the angles $A$, $B$, $C$, the height relative to the side $b$ drawn from the vertex $B$ measures $c\sin A$, so the area is
$$K=\tfrac12\,bc\sin A=\tfrac12\,ca\sin B=\tfrac12\,ab\sin C.$$
Equating the three expressions and dividing by $\tfrac12abc$ we obtain the sine rule:
$$\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}.$$
The common ratio is also the diameter of the circle circumscribed about the triangle.

In the triangle of the survey the known side is $AB$, opposite the angle at $C$. The distance from $A$ to the rock, opposite the angle at $B$, is
$$AC=25\cdot\frac{\sin63°}{\sin45°}\approx25\cdot\frac{0.891}{0.707}\approx31.5\ \text{metres}.$$
The width of the gorge is the distance of $C$ from the line of the stakes, that is the height of the triangle: $AC\sin72°\approx31.5\cdot0.951\approx30.0$ metres. Nicolò repeats the calculation starting from $B$: $BC=25\sin72°/\sin45°\approx33.6$ metres, and $BC\sin63°\approx30.0$. The bridge will have to span about 30 metres.

## [tit] The survey in coordinates {#coordinate}

Corrado transfers the survey to the map. With the stake $A$ at the origin and the stake $B$ on the $x$ axis, at $(25;0)$, the rock $C$ is 31.5 metres from $A$ in the direction that forms $72°$ with the axis: its coordinates are $(31.5\cos72°;31.5\sin72°)\approx(9.73;29.96)$. The ordinate is the width of the gorge, as expected. Nicolò checks the distance from $B$ with the formula for the distance between two points: $\sqrt{(25-9.73)^2+29.96^2}\approx\sqrt{233.2+897.6}\approx33.6$ metres, the same value as given by the sine rule. Two different roads, the trigonometry of the triangle and analytic geometry, lead to the same number.

## [tit] How precise the survey is {#precisione}

Ottavia asks how much an error of half a degree in the angles weighs. If the angle at $B$ were $63.5°$ instead of $63°$, the angle at $C$ would become $44.5°$, the distance $AC$ about $25\cdot\sin63.5°/\sin44.5°\approx31.9$ metres and the width about 30.4: an error of about 40 centimetres. Corrado’s theodolite measures angles to the hundredth of a degree, and the error in the width falls to less than a centimetre. The error also depends on the shape of the triangle: a triangle with a very small angle at $C$, that is with the rock very far away compared with the stakes, would amplify the errors, because the sine of a small angle changes a great deal in proportion. This is why Corrado chose a base of 25 metres, comparable with the width to be measured.

## [tit] The area of the platform {#piazzola}

At the head of the bridge a triangular platform is needed for the construction vehicles, with two sides of 12 and 15 metres along the edges of the track and an angle of $50°$ between them. The area is $\tfrac12\cdot12\cdot15\cdot\sin50°\approx90\cdot0.766\approx68.9$ square metres. Sarume asks whether the platform will stay within the area granted by the village for the building site, 80 square metres, and the answer is yes.

## [tit] The cosine rule {#coseno}

For the support of the bridge two pylons are needed on the opposite edge, $P$ and $Q$. From $A$, Corrado measures with the laser rangefinder the distances of the two points chosen, 48 and 55 metres, and with the theodolite the angle between the two directions, $38°$. The distance between the pylons is the side opposite a known angle, included between two known sides, and the answer comes from the cosine rule.

Ottavia proves it with coordinates. With the vertex of the angle $A$ at the origin and one side on the $x$ axis, the other two vertices are at $(c;0)$ and at $(b\cos A;b\sin A)$. The distance between these two points gives
$$a^2=(b\cos A-c)^2+(b\sin A)^2=b^2+c^2-2bc\cos A.$$
For a right angle the cosine is zero, and the formula reduces to Pythagoras’ theorem. For the pylons: $PQ^2=48^2+55^2-2\cdot48\cdot55\cos38°\approx5329-4161=1168$, and $PQ\approx34.2$ metres.

## [tit] Two possible triangles {#ambiguo}

Sarume proposes anchoring a service cable to a rock $R$ on the opposite edge. From a stake $D$ the rock is 55 metres away, and the rope 40 metres long must start from a point $E$ of the line of the stakes, which forms with the direction of $R$ an angle of $35°$ at $D$. Where should $E$ be placed? In the triangle $DER$ we know two sides, $DR=55$ and $ER=40$, and an angle that is not included, the one at $D$. The sine rule gives
$$\sin E=\frac{55\sin35°}{40}\approx0.789.$$
The arcsine supplies $E\approx52.1°$, but the supplementary angle, $127.9°$, has the same sine too. Both are compatible, because added to $35°$ they stay below $180°$. The two triangles give two positions of $E$ on the line of the stakes, at about 69.6 and at about 20.5 metres from $D$. Corrado chooses the second, on a stretch of more compact rock. The calculator gives back only the principal value, and the second triangle has to be looked for by reasoning.

## [tit] The gorge on the village map {#mappa}

Sarume asks for the bridge to be drawn on the map of the track, which uses north as its reference and bearings counted clockwise. The line of the stakes runs on a bearing of $80°$, and the rock $C$ is on the other side of the gorge. Corrado converts: the direction of the line of the stakes, in the convention of the unit circle, is $90°-80°=10°$, and the direction from $A$ to $C$, rotated by $72°$ towards north with respect to the line of the stakes, is $82°$. The coordinates of $C$ with respect to $A$ become $(31.5\cos82°;31.5\sin82°)\approx(4.4;31.2)$ metres, that is 4.4 metres towards east and 31.2 towards north. On the village map the bridge therefore crosses the gorge almost exactly towards north, and Sarume draws it beside the track.

## What remains {#bilancio}

In the right-angled triangle sine, cosine and tangent are ratios between the sides, the same as those of the unit circle. The exact values for 30, 45 and 60 degrees come from the isosceles triangle and from half of the equilateral triangle. The inverse functions give back a principal angle, and the problem decides whether others are needed. The area of a triangle is half of the product of two sides times the sine of the included angle, and from it comes the sine rule, which solves a triangle given one side and two angles; the cosine rule solves a triangle given two sides and the included angle. With two sides and an angle that is not included two triangles may exist. A survey is checked by repeating the calculation from another vertex, or in coordinates. Directions measured with bearings from north are converted to the convention of the unit circle before calculating the coordinates. The report of the survey, handed to Sarume, gives the width of the gorge, 30 metres, and the position of the pylons.

## Check questions {#controllo}

::: esercizio [blocco] A height from below [medio]
From a distance of 40 metres, the top of a lava wall is seen 35 degrees above the horizon, with the eye 1.6 metres from the ground. How high is the wall?
>>> soluzione
The difference in height between the eye and the top is $40\tan35°\approx40\cdot0.700=28.0$ metres; the wall is about $28.0+1.6=29.6$ metres high.
:::

::: esercizio [blocco] A side with the sine rule [medio]
In a triangle $A=50°$, $B=60°$ and $a=12$. Find $b$ and $c$.
>>> soluzione
$C=70°$. $b=12\sin60°/\sin50°\approx12\cdot0.866/0.766\approx13.6$; $c=12\sin70°/\sin50°\approx12\cdot0.940/0.766\approx14.7$.
:::

::: esercizio [blocco] An angle with the cosine rule [medio]
A triangle has sides 7, 8 and 13. Find the angle opposite the longest side.
>>> soluzione
$13^2=7^2+8^2-2\cdot7\cdot8\cos C$ gives $169=113-112\cos C$, so $\cos C=-0.5$ and $C=120°$. The negative cosine signals an obtuse angle.
:::

::: esercizio [blocco] From bearing to coordinates [medio]
A point is 50 metres from a stake, on a bearing of $135°$, counted clockwise from north. Find its coordinates towards east and towards north.
>>> soluzione
The angle on the unit circle is $90°-135°=-45°$: the coordinates are $(50\cos(-45°);50\sin(-45°))\approx(35.4;-35.4)$, that is 35.4 metres to the east and 35.4 to the south.
:::
