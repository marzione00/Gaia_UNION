---
id: m01
titolo: The elliptical square of the colony
sottotitolo: A basic chapter on figures read with coordinates, starting from the design of a square and of three wells in an adapted city; the hidden axes of a conic and the symmetric matrix, the discriminant and the constant term, Voronoi cells, the Euler line, the rational points of a circle and the points at infinity of the projective plane
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: conics and quadratic forms; Voronoi cells; Euler line; rational points on conics; projective plane and points at infinity
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, chapters “Coordinate che rivelano una figura” and “Punti razionali e direzioni aggiunte al piano”, paragraphs “Il termine misto indica assi nascosti”, “La distanza disegna territori: le celle di Voronoi”, “Tre centri allineati: la retta di Eulero”, “Una retta razionale attraversa una conica” and “Le direzioni diventano punti all’infinito”, and problems AV-P06.01 and AV-P06.02; the square and the wells of the colony are invented
---
## A tilted square {#piazza}

The colony {{colonia}} is building a covered public square among four steel blocks, and Ubaldo Tramontin, the surveyor, has drawn its outline. In the project file the square is described, in the coordinates of the city grid measured in decametres, by the equation
$$5x^2+4xy+2y^2=9.$$
Domitilla Ciampolini takes the class to see the building site and asks what shape the square has. Gisella Frassinelli notes the term $4xy$, which does not appear in the ellipses of school books, and suspects that the figure is crooked with respect to the grid.

Domitilla gathers the part of second degree in a symmetric matrix:
$$Q=\begin{pmatrix}5&2\\2&2\end{pmatrix},\qquad 5x^2+4xy+2y^2=\begin{pmatrix}x&y\end{pmatrix}Q\begin{pmatrix}x\\y\end{pmatrix}.$$
The mixed term $4xy$ is divided into two equal contributions, $2xy$ and $2yx$, which end up off the diagonal. The class checks that the directions $(2,1)$ and $(-1,2)$, perpendicular to each other, are special: $Q$ multiplies the first by 6 and the second by 1. They are the eigenvectors of the matrix, with eigenvalues 6 and 1. Dividing the two vectors by their length, $\sqrt5$, we obtain new axes, and the coordinates along them are
$$u=\frac{2x+y}{\sqrt5},\qquad v=\frac{-x+2y}{\sqrt5}.$$
Substituting and expanding, the mixed terms cancel and $6u^2+v^2=9$ is left. The square is an ellipse with its centre at the origin, a semi-axis of $\sqrt{3/2}\approx1.22$ decametres in the direction $(2,1)$ and a semi-axis of 3 decametres in the direction $(-1,2)$: about 12 metres by 30. Gisella observes that the largest coefficient, 6, corresponds to the shortest semi-axis: to keep the sum constant, the coordinate that weighs more can vary less. The rotation of the axes preserves lengths and angles, and so the square really is 24 metres wide and 60 long; the mixed term said only that the city grid is tilted with respect to its axes. For the estimate of the covering the area is needed. An ellipse $\lambda u^2+\mu v^2=k$ has semi-axes $\sqrt{k/\lambda}$ and $\sqrt{k/\mu}$, and so area $\pi k/\sqrt{\lambda\mu}$. The product of the eigenvalues is the determinant of $Q$, $5\cdot2-2\cdot2=6$, and the area is read from the matrix without rotating the axes: $9\pi/\sqrt6\approx11.5$ square decametres, about 1150 square metres. Ubaldo checks with the product of the semi-axes, $\pi\cdot12.2\cdot30$ square metres, and obtains the same number.

## The discriminant and the constant term {#discriminante}

Ubaldo has other projects in the file with equations of second degree, and the class wants a quick way to recognise them. For the general equation $Ax^2+Bxy+Cy^2+Dx+Ey+F=0$ the determinant of the matrix of the quadratic part is $AC-B^2/4$, and the discriminant $B^2-4AC$ is a negative multiple of it. If the determinant is positive, the two eigenvalues have the same sign; if it is negative, they have opposite signs; if it is zero, at least one is zero. From here comes the classification into ellipses, hyperbolas and parabolas.

Domitilla warns that the discriminant describes the quadratic part and is not enough to decide the figure. The terms of first degree are eliminated by moving the origin to the centre, and after the rotation two squares and a constant are left. The equations $u^2+v^2=1$, $u^2+v^2=0$ and $u^2+v^2=-1$ have the same quadratic part and the same discriminant; the first is a circle, the second a single point, the third no real point. The class checks this on a project for a flower bed, $x^2+4y^2-2x+8y+c=0$. Completing the squares we obtain $(x-1)^2+4(y+1)^2=5-c$: with $c<5$ it is an ellipse with centre $(1,-1)$, with $c=5$ it is reduced to the centre, with $c>5$ there is no flower bed. The discriminant is always $-16$. When the determinant is zero, after the rotation a single square is left, $\lambda u^2+du+ev+f=0$: if $e$ is different from zero we solve for $v$ and obtain a parabola, otherwise there remain two parallel lines, one line counted twice or no point.

## Territories around three wells {#voronoi}

The colony draws water from underground with three wells, which in Ubaldo’s coordinates, now in kilometres, are at $A=(-2,0)$, $B=(2,0)$ and $C=(0,3)$. The regulations assign every point of the territory to the nearest well, for repairs and emergencies. For two wells $P$ and $Q$, the condition of being closer to $P$ than to $Q$ can be squared, because distances are positive, and after the term $|z|^2$ has been cancelled it becomes an inequality of first degree: a half-plane, bounded by the perpendicular bisector of the segment $PQ$.

Between $A$ and $B$ the border is the line $x=0$. Between $A$ and $C$ it is the line $4x+6y=5$, between $B$ and $C$ the line $-4x+6y=5$. The three borders meet at the point $V=(0,5/6)$, which is equally distant from the three wells. The territory of each well is the intersection of the half-planes that favour it, and is called a Voronoi cell; it is convex, because it is an intersection of half-planes. The territory of $A$ is given by $x\le0$ and $4x+6y\le5$, that of $B$ by $x\ge0$ and $-4x+6y\le5$, that of $C$ by the upper region. The points of the borders are at the same distance from two wells, and the regulations must establish a rule for ties.

Gisella objects that there is a mesa between the wells, and that nobody crosses it on foot. Ubaldo confirms: the cells describe distance as the crow flies, and if obstacles or roads change the travelling times, the cells change. The diagram translates a hypothesis into geometry, the one that Euclidean distance is the right criterion. Domitilla adds an observation useful for calculations. In the squared distance $|z-P|^2=|z|^2-2P\cdot z+|P|^2$ the first term is the same for all the wells; choosing the nearest well is therefore equivalent to choosing the smallest among the values of the functions of first degree $-2P\cdot z+|P|^2$. A division built with circles and distances is thus reduced to comparisons between planes, which a computer carries out rapidly even with hundreds of centres.

## Three centres on the same line {#eulero}

The point $V$ has a remarkable property: it is equidistant from the three wells, so it is the circumcentre of the triangle $ABC$. Domitilla proposes comparing it with the other centres of the triangle. The centroid is the mean of the vertices, $G=(0,1)$. The orthocentre, the intersection of the altitudes, is found with the altitude from $C$, that is $x=0$, and with the one from $A$, perpendicular to $BC$: it is $H=(0,4/3)$. The three points lie on the line $x=0$, and the distances $OG=1/6$ and $GH=1/3$ are in the ratio 1 to 2.

The symmetry of the triangle makes the example easy, and Domitilla shows that the fact holds for every triangle. We take the circumcentre $O$ as origin and indicate by $a$, $b$, $c$ the vectors of the vertices, all of length equal to the radius $R$. We consider the point $H$ with vector $h=a+b+c$. The vector from $A$ to $H$ is $b+c$, the side $BC$ has direction $c-b$, and their dot product is $|c|^2-|b|^2=0$: $AH$ is perpendicular to $BC$. The same calculation holds for the other vertices, so $H$ is the orthocentre. The centroid has vector $(a+b+c)/3$, that is $h/3$. The three points are aligned, on the Euler line, with $OG:GH=1:2$. In the equilateral triangle the three centres coincide and the line is not determined; conversely, if circumcentre and centroid coincide, the triangle is equilateral. The formula also gives a construction: once the circumcentre and the centroid are known, the orthocentre lies on the ray from $O$ towards $G$, at three times the distance $OG$. Ubaldo uses it as a check on drawings: if the orthocentre traced with the altitudes falls far from the point predicted, one of the three constructions contains an error.

## Rational points on a circle {#razionali}

Gisella asks which points of the circle $x^2+y^2=1$ have rational coordinates. Domitilla draws the line of slope $t$ through the point $P=(-1,0)$, which meets the circle at a second point
$$\left(\frac{1-t^2}{1+t^2},\ \frac{2t}{1+t^2}\right).$$
If $t$ is rational, the point is rational; conversely every rational point different from $P$ gives a rational slope $t=y/(x+1)$. With $t=1/2$ we obtain $(3/5,4/5)$, and multiplying by 5 the triangle with sides 3, 4 and 5; with $t=2/3$ we obtain $(5/13,12/13)$, and the triangle with sides 5, 12 and 13. The method works for every conic with rational coefficients of which one rational point is already known. The initial point is a real hypothesis: the circle $x^2+y^2=3$ has no rational points, because removing the denominators we would have $a^2+b^2=3c^2$, and since squares leave remainder 0 or 1 when divided by 3, three would divide $a$, $b$ and then $c$, against the choice of integers without common divisors.

## Parallel lines that meet {#proiettivo}

In the parametrisation the point $P$ itself is missing; it would correspond to a vertical line, of infinite slope. Domitilla introduces homogeneous coordinates. A point of the projective plane is a triple $[X:Y:Z]$ with at least one element different from zero, considered equal to every non-zero multiple of itself. With $Z\ne0$ we divide by $Z$ and find the point $(x,y)$ again; the triples with $Z=0$ are points at infinity, one for every direction. The line $ax+by+c=0$ becomes $aX+bY+cZ=0$, and two parallel lines meet at the point $[b:-a:0]$, which depends on their direction: the parallel streets of the city grid converge at a single point at infinity, as in perspective drawings.

Writing the slope as a ratio $t=m/n$ and keeping the pair $[m:n]$, the parametrisation becomes $[m:n]\mapsto[n^2-m^2:2mn:n^2+m^2]$, and for $n=0$ it gives $[-1:0:1]$, precisely the point $P$. Conics are also told apart by how they meet the line at infinity: the circle $X^2+Y^2=Z^2$ has no real points at infinity, the hyperbola $XY=Z^2$ has two of them, in the directions of the asymptotes, the parabola $YZ=X^2$ only one. Gisella concludes that ellipse, hyperbola and parabola are the same curve seen from different points, and Domitilla specifies: they are so for projective transformations, which move the line at infinity; for Euclidean distances they stay different.

## Check questions {#controllo}

::: esercizio The axes of another flower bed [base]
For $2x^2+2xy+2y^2=3$, write the matrix $Q$ and check that the directions $(1,1)$ and $(1,-1)$ are eigenvectors. What are the semi-axes?
>>> soluzione
$Q=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, which multiplies $(1,1)$ by 3 and $(1,-1)$ by 1. In its own axes the equation is $3u^2+v^2=3$: semi-axis 1 along $(1,1)$ and $\sqrt3$ along $(1,-1)$.
:::

::: esercizio The boundary between two wells [base]
Find the equation of the border between the wells $(0,0)$ and $(4,2)$ and check that it passes through the midpoint.
>>> soluzione
From the condition $x^2+y^2=(x-4)^2+(y-2)^2$ we obtain $8x+4y=20$, that is $2x+y=5$. The midpoint $(2,1)$ satisfies it.
:::

::: esercizio An Euler line [medio]
In the triangle $A(0,0)$, $B(6,0)$, $C(0,8)$, find circumcentre, centroid and orthocentre and check the ratio $OG:GH$.
>>> soluzione
The triangle has a right angle at $A$: the orthocentre is $A$, the circumcentre is the midpoint of the hypotenuse, $O=(3,4)$, and the centroid is $G=(2,8/3)$. We have $G-O=(-1,-4/3)$ and $H-G=(-2,-8/3)$, twice as much: $OG:GH=1:2$.
:::

::: esercizio The point of a slope [medio]
Use the slope $t=2/5$ to find a rational point of the unit circle and the corresponding Pythagorean triple, then reconstruct $t$ from the point.
>>> soluzione
$x=(1-4/25)/(1+4/25)=21/29$ and $y=(4/5)/(29/25)=20/29$. The triple is 20, 21, 29. We have $t=y/(x+1)=(20/29)/(50/29)=2/5$.
:::
