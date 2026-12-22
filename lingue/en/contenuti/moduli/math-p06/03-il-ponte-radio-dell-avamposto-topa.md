---
id: m03
titolo: The radio link of the Topa outpost
sottotitolo: An advanced chapter on two geometries of connections, starting from the radio link of a research outpost and from the network of aerials that covers the planet; the addition of the points of an elliptic curve with chords and tangents, the same curve over a finite field and the agreement on a secret, then spherical triangles with Girard’s formula and Euler’s formula for a network of triangles
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: elliptic curves and group law; elliptic curves over finite fields and cryptography; spherical geometry and Girard's formula; Euler's formula and characteristic
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, chapters “Una cubica sulla quale si possono sommare punti” and “Misurare sulla sfera e contare su una superficie”, paragraphs “Dalla seconda intersezione alla terza”, “Corde, tangenti e casi eccezionali”, “Quando il campo è finito, il disegno diventa una tabella”, “Moltiplicare un punto, condividere un segreto”, “Triangoli che abitano una sfera”, “Contare le lune per misurare un triangolo”, “Dagli angoli al numero delle facce” and “Una superficie con un foro cambia il conteggio”, and problems AV-P06.03, AV-P06.04 and AV-P06.11; the radio link and the network of aerials are invented
---
## A radio link to be protected {#ponte}

The Topa outpost stands 1.8 kilometres from the colony {{colonia}}, at the foot of a mesa. Ten researchers work there, studying the age of the rock layers and a small six-legged animal that lives only on the planet’s mesas. The data reach the colony through a radio link, and Ornella Manganaro, who looks after the outpost’s communications, has to renew the system that encrypts the messages. The two stations have to agree on a secret key by speaking over a channel that anyone can listen to. Domitilla Ciampolini takes the class to the outpost, because the solution used by Ornella is born of a curve.

## A cubic on which points are added {#cubica}

Ornella draws the curve $y^2=x^3-x+1$. Curves of the form $y^2=x^3+ax+b$, with $4a^3+27b^2\ne0$, are called elliptic curves; the name comes from the integrals used to measure ellipses, and the curve is not an ellipse. The condition on the coefficients excludes points at which the curve crosses itself or forms a sharp tip; here $4\cdot(-1)^3+27=23$.

A line that passes through two points of the curve meets it at a third point. Substituting $y=m(x-x_1)+y_1$ in the equation we obtain a polynomial of third degree in the x-coordinates of the intersections, whose sum of the roots is $m^2$; knowing two roots, the third is $x_3=m^2-x_1-x_2$. The sum $P+Q$ is defined by reflecting the third point in the horizontal axis:
$$x(P+Q)=m^2-x_1-x_2,\qquad y(P+Q)=m\big(x_1-x(P+Q)\big)-y_1.$$
With $P=(0,1)$ and $Q=(1,1)$ the line is horizontal, $m=0$, and it also meets the curve at $(-1,1)$: the sum is $P+Q=(-1,-1)$, which again lies on the curve because $(-1)^2=-1+1+1$. The calculation uses only the sum of the roots, one of the relations between coefficients and roots of a polynomial, and never a solution formula for third degree. Gisella Frassinelli asks why we reflect. Ornella answers that without reflection the operation would have no neutral element and would not form a group.

When the two points coincide, the chord becomes the tangent, of slope $m=(3x_1^2+a)/(2y_1)$. For $P=(0,1)$ we have $m=-1/2$, the tangent meets the curve at $(1/4,7/8)$, and the double is $2P=(1/4,-7/8)$; indeed $49/64=1/64-1/4+1$. If the line is vertical there is no third point in the plane, and an added point is needed, the point at infinity $O$ in the vertical direction, which in homogeneous coordinates is $[0:1:0]$. We set $P+O=P$, and the opposite of $(x,y)$ is $(x,-y)$. With these rules the operation is commutative, it has a neutral element and opposites; associativity requires a long proof, which is assumed here. The points of the curve form a commutative group. All the formulas use only the four operations: from rational points we obtain rational points.

## A curve with nineteen points {#finito}

The radio link does not work with real numbers. Ornella replaces the numbers with the remainders modulo 17, among which every remainder different from zero has an inverse, and considers the curve $y^2=x^3+2x+2$. The condition on the coefficients gives $4\cdot8+27\cdot4=140\equiv4$, different from zero. The point $P=(5,1)$ lies on the curve, because $125+10+2=137\equiv1$. To double it we divide $3\cdot25+2=77\equiv9$ by 2; since the inverse of 2 is 9, the slope is $9\cdot9\equiv13$, and we obtain $2P=(6,3)$. Then $3P=P+2P=(10,6)$. The word slope recalls the origin of the formulas, and has lost every meaning of inclination.

The curve has eighteen points with coordinates between 0 and 16, plus the point $O$: the x-coordinates that admit solutions are 0, 3, 5, 6, 7, 9, 10, 13 and 16, each with two opposite y-coordinates, and the class finds them by trying the seventeen values of $x$ and looking for which values of $x^3+2x+2$ are squares modulo 17. Adding $P$ repeatedly we pass through them all: $4P=(3,1)$, $5P=(9,16)$, $7P=(0,6)$, $8P=(13,7)$, $16P=(10,11)$, and $19P=O$. The point $P$ has order 19, and the group is made of its multiples. Drawn on a grid, the points look scattered at random: the line that joins $P$ and $2P$ on the sheet has no relation with their sum.

## A shared secret {#segreto}

The notation $kP$ indicates the sum of $k$ copies of $P$, and it is calculated quickly by doublings: for $13P$ we need only $2P$, $4P$ and $8P$, and two additions, because $13=8+4+1$. The number of operations grows like the number of binary digits of $k$. The inverse problem, obtaining $k$ from $P$ and from $kP$, is called the elliptic discrete logarithm, and for curves with an enormous number of points nobody knows a fast method.

Ornella’s exchange works like this. The outpost’s station chooses a secret integer $a$ and transmits $A=aP$; the colony’s station chooses $b$ and transmits $B=bP$. The outpost works out $aB$, the colony works out $bA$, and the two points coincide, because $a(bP)=(ab)P=b(aP)$. On the trial curve, with $a=5$ and $b=7$, $A=(9,16)$ and $B=(0,6)$ travel over the channel, and the common point is $35P=16P=(10,11)$, because $P$ has order 19. The common point is then transformed into a key. Domitilla compares the exchange with the public-key system based on powers modulo a composite integer, studied in the arithmetic course: that one rests on the difficulty of breaking a number up into factors, this one on the difficulty of the discrete logarithm in a group of points. They are different problems, and the common strategy is a fast direct operation accompanied by an inverse operation that is believed to be slow.

Gisella observes that whoever listens to the channel can try all nineteen multiples and discover the secrets. Ornella confirms: the trial curve shows the correctness of the exchange and no security. The real system uses curves with a number of points of many tens of digits, for which the difficulty of the discrete logarithm is a well-supported hypothesis, and no theorem guarantees it. Moreover the exchange by itself is silent about the identity of who is speaking. An intruder who got in between could make separate agreements with the two stations, and to exclude this signatures or keys already known are needed.

## Triangles on the surface of the planet {#sfera}

The radio link is part of a network of aerials that will have to cover the planet, and Ornella studies the geometry of the network on the surface, which is almost a sphere of radius $R\approx4555$ kilometres. A plane that passes through the centre cuts the sphere in a great circle, and arcs of great circles are the shortest paths on the surface: they have the role of segments. The triangle with one vertex at the pole and two on the equator, 90 degrees of longitude apart, has three right angles, and the sum of the angles is 270 degrees.

Two great semicircles with the same ends bound a slice, called a lune, which with an angle $\alpha$ in radians occupies the fraction $\alpha/(2\pi)$ of the sphere, that is an area $2\alpha R^2$. Extending the sides of a triangle with angles $\alpha$, $\beta$, $\gamma$ we obtain six lunes, which cover the triangle and its antipode three times each and the rest of the sphere once. Adding the areas we obtain $4R^2(\alpha+\beta+\gamma)=4\pi R^2+4K$, that is Girard’s formula
$$K=R^2(\alpha+\beta+\gamma-\pi).$$
The triangle with three right angles has area $\pi R^2/2$, an eighth of the sphere. For an equilateral triangle of aerials with sides of 100 kilometres, the area is about 4330 square kilometres, and the excess of the angles is $4330/4555^2\approx2.1\cdot10^{-4}$ radians, about 43 seconds of arc: small, and measurable with a good theodolite. On the Earth, which is larger, the same triangle would have an excess of about half. If the area stays fixed and the radius grows, the excess $K/R^2$ tends to zero: the behaviour of the plane, with the sum of the angles equal to 180 degrees, reappears as a limit on regions that are small compared with the planet.

## Counting vertices, edges and faces {#eulero}

The network of aerials divides the surface into triangles. Ornella shows that Girard’s formula contains a count. Let $V$ be the vertices, $E$ the sides and $T$ the triangles of a network that covers the whole sphere. Every triangle has three sides and every side belongs to two triangles, so $3T=2E$. Around every vertex the angles make a complete turn, and the sum of all the angles is $2\pi V$. Adding Girard over all the triangles, the areas cover the sphere: $4\pi R^2=R^2(2\pi V-\pi T)$, that is $2V-T=4$. With $E=3T/2$ we obtain
$$V-E+T=2.$$
It is Euler’s formula, which holds for every convex polyhedron with $F$ faces: $V-E+F=2$. For the tetrahedron $4-6+4=2$, for the cube $8-12+6=2$, for the octahedron $6-12+8=2$. A network of twelve aerials connected only in triangles must have $E=3V-6=30$ connections and $F=2V-4=20$ triangles; Ornella uses it to check the project, which provided for 31 of them.

The quantity $V-E+F$ is called the Euler characteristic, and it depends on the surface. Gisella asks what would happen on a surface with a hole. Domitilla builds a torus by gluing the opposite sides of a square, divides the square into a three by three grid with a diagonal in every cell, and counts on the glued object nine vertices, twenty-seven edges and eighteen triangles: $9-27+18=0$. No continuous deformation transforms the sphere into the torus, because it would have to preserve a number that is 2 on one side and 0 on the other.

## Check questions {#controllo}

::: esercizio A sum on the cubic [base]
On the curve $y^2=x^3-x+1$ work out the sum of $(0,1)$ and $(1,-1)$ and check that the result lies on the curve.
>>> soluzione
The slope is $(-1-1)/(1-0)=-2$. The x-coordinate of the sum is $4-0-1=3$, the y-coordinate $(-2)(0-3)-1=5$. Indeed $25=27-3+1$.
:::

::: esercizio A vertical doubling [medio]
On the curve $y^2=x^3-x$ work out $2(1,0)$ and explain why the formula for the slope does not apply. Is the curve non-singular?
>>> soluzione
The point has y-coordinate zero, the tangent is vertical and the double is $O$; the formula would divide by $2y=0$. We have $4a^3+27b^2=-4\ne0$, so the curve is non-singular.
:::

::: esercizio An agreement with small secrets [medio]
On the curve $y^2=x^3+2x+2$ modulo 17, with $P=(5,1)$ of order 19, the stations choose $a=2$ and $b=3$. Which points travel over the channel, and what is the common point?
>>> soluzione
$A=2P=(6,3)$ and $B=3P=(10,6)$ travel. The common point is $6P$; doubling $3P$ with slope $(3\cdot100+2)/12\equiv11$ we obtain $(16,13)$, and the same point is obtained as $4P+2P=(3,1)+(6,3)$.
:::

::: esercizio A spherical triangle [medio]
Work out the area of a spherical triangle with angles of 90, 75 and 60 degrees on a sphere of radius $R$. How many plane triangles have the same angles?
>>> soluzione
The sum is 225 degrees, the excess 45 degrees, that is $\pi/4$, and the area is $\pi R^2/4$. No plane triangle has those angles, because their sum exceeds 180 degrees.
:::
