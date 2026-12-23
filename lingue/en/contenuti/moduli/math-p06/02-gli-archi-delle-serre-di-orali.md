---
id: m02
titolo: The arches of the Orali greenhouses
sottotitolo: An applied chapter on curves and symmetries, starting from the arches of the frames and from the floor tiles of a greenhouse; Bézier curves built with de Casteljau’s algorithm, Bernstein polynomials, subdivision and joins, the rational circular arc, then the dihedral group of the square, actions, orbits and stabilisers
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: Bézier curves and de Casteljau's algorithm; Bernstein polynomials and joins; symmetry groups and dihedral group; actions, orbits and stabilisers
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, chapters “Disegnare una curva muovendo pochi punti” and “Simmetrie come operazioni e come azioni”, paragraphs “Una successione di interpolazioni”, “I polinomi di Bernstein e il controllo della forma”, “Suddividere senza alterare e raccordare senza spigoli”, “Recuperare esattamente un arco di cerchio”, “Le trasformazioni formano strutture algebriche”, “Otto modi di conservare un quadrato” and “Seguire un oggetto sotto tutte le trasformazioni”, and problems AV-P06.05 and AV-P06.06; the frames and the tiles of the greenhouse are invented
---
## Arches drawn with three points {#archi}

In the Orali greenhouses twelve growers produce the food of the colony {{colonia}}. At this distance the star gives less than half of the light that the Earth receives from the Sun, and red and blue lamps complete the lighting; the year lasts so long that the greenhouses follow seasons of their own. Eufemia Scarselli, one of the growers, is designing a new bay, covered by steel arches bent in the workshop. The program of the bending machine works without equations. It asks for a few control points, and from those it obtains the curve. Domitilla Ciampolini takes the class to see how it works.

Eufemia chooses three points, in metres, $P_0=(0,0)$, $P_1=(1,2)$ and $P_2=(3,0)$: the arch starts from $P_0$, arrives at $P_2$, and $P_1$ indicates which way it must bend. For every value of the parameter $t$ between 0 and 1, the program first interpolates on the two segments of the control triangle,
$$A(t)=(1-t)P_0+tP_1,\qquad C(t)=(1-t)P_1+tP_2,$$
and then between the two points obtained, with the same parameter:
$$B(t)=(1-t)A(t)+tC(t)=(1-t)^2P_0+2t(1-t)P_1+t^2P_2.$$
Gisella Frassinelli works out the point for $t=1/2$: $A=(1/2,1)$, $C=(2,1)$, and their midpoint $B=(5/4,1)$. The arch passes at a height of one metre, while the control point is at two: the control point steers the curve without belonging to it. In coordinates the arch is $B(t)=(2t+t^2,\,4t-4t^2)$, a polynomial of second degree born of the repetition of a single operation, the choice of a point on a segment. Eufemia moves $P_1$ half a metre upwards to raise the arch. For every $t$ the point of the curve moves by $2t(1-t)$ times the displacement of the control: zero at the ends, which stay still, and at most half at the centre, where the arch rises by 25 centimetres.

## De Casteljau’s algorithm {#decasteljau}

With more control points we proceed in the same way: we interpolate on every segment of the control polygon, then on the segments between the points obtained, and so on, until a single point is left, which belongs to the curve. It is de Casteljau’s algorithm. Expanding the recurrence we find
$$B(t)=\sum_{i=0}^n\binom ni(1-t)^{n-i}t^iP_i,$$
and the weights $\binom ni(1-t)^{n-i}t^i$ are called Bernstein polynomials. For $t$ between 0 and 1 they are all non-negative, and their sum is $\big((1-t)+t\big)^n=1$.

From these two properties Domitilla draws two guarantees useful in the workshop. The first: every point of the curve is a weighted mean of the control points, so the curve stays inside the smallest convex polygon that contains them. If all the controls lie below the ridge of the greenhouse, the whole arch lies below it. The second: since the weights add up to one, transforming the curve with a translation, a rotation or a change of scale gives the same result as transforming the control points and rebuilding the curve. Eufemia can design an arch and then scale it for a wider bay by moving only three points. Gisella notes that the weights coincide with the probabilities of the binomial distribution, and Domitilla confirms: the curve is the mean of the control points weighted with those probabilities.

::: figura calcolo-math-p06
{"w":560,"h":350,"items":[{"t":"poly","pts":[[43.64,304.04],[48.19,293.21],[52.98,282.7],[58.01,272.5],[63.26,262.62],[68.74,253.05],[74.42,243.81],[80.32,234.89],[86.41,226.29],[92.7,218.02],[99.17,210.08],[105.83,202.47],[112.65,195.18],[119.65,188.24],[126.81,181.62],[134.12,175.34],[141.58,169.4],[149.18,163.81],[156.91,158.55],[164.78,153.64],[172.76,149.07],[180.86,144.85],[189.07,140.98],[197.38,137.47],[205.78,134.3],[214.28,131.49],[222.85,129.04],[231.5,126.95],[240.22,125.21],[249,123.84],[257.84,122.84],[266.73,122.2],[275.66,121.92],[284.62,122.02],[293.62,122.49],[302.64,123.33],[311.67,124.55],[320.72,126.14],[329.77,128.12],[338.81,130.47],[347.85,133.21],[356.86,136.33],[365.86,139.84],[374.83,143.73],[383.75,148.02],[392.64,152.69],[401.48,157.76],[410.26,163.23],[418.98,169.09],[427.63,175.35],[436.21,182.02],[444.7,189.08],[453.11,196.55],[461.42,204.43],[469.62,212.71],[477.72,221.41],[485.71,230.51],[493.57,240.03],[501.3,249.97],[508.9,260.32],[516.36,271.09]],"c":"force2","w":3},{"t":"poly","pts":[[43.64,304.04],[132.27,84.4],[368.64,51.45],[516.36,271.09]],"c":"muted","w":1.8},{"t":"circle","p":[43.64,304.04,4.5],"c":"muted"},{"t":"circle","p":[132.27,84.4,4.5],"c":"muted"},{"t":"circle","p":[368.64,51.45,4.5],"c":"muted"},{"t":"circle","p":[516.36,271.09,4.5],"c":"muted"},{"t":"poly","pts":[[79.09,216.18],[226.82,71.22],[427.73,139.31]],"c":"force3","w":1.8},{"t":"circle","p":[79.09,216.18,4.5],"c":"force3"},{"t":"circle","p":[226.82,71.22,4.5],"c":"force3"},{"t":"circle","p":[427.73,139.31,4.5],"c":"force3"},{"t":"poly","pts":[[138.18,158.2],[307.18,98.46]],"c":"accent","w":1.8},{"t":"circle","p":[138.18,158.2,4.5],"c":"accent"},{"t":"circle","p":[307.18,98.46,4.5],"c":"accent"},{"t":"circle","p":[205.78,134.3,6.5],"c":"force"},{"t":"text","p":[209.78,158.3],"s":"B(0.4)","c":"force","size":13,"a":"middle"},{"t":"text","p":[47.64,325.04],"s":"P₀","c":"ax","size":15,"a":"middle","i":false},{"t":"text","p":[120.27,76.4],"s":"P₁","c":"ax","size":15,"a":"middle","i":false},{"t":"text","p":[380.64,43.45],"s":"P₂","c":"ax","size":15,"a":"middle","i":false},{"t":"text","p":[516.36,291.09],"s":"P₃","c":"ax","size":15,"a":"middle","i":false}]}
---
De Casteljau’s algorithm for $t=0.4$ on four control points. Every segment is divided in the same ratio, 0.4 and 0.6: three points, then two, then one, which lies on the curve. The curve stays inside the convex polygon of the controls.
:::

## Dividing and joining {#raccordi}

The algorithm also serves to cut a curve into two stretches without changing it. For the quadratic arch cut at the parameter $s$, the controls of the first stretch are $P_0$, $A(s)$, $B(s)$, those of the second $B(s)$, $C(s)$, $P_2$. Gisella checks that the first stretch, travelled with a new parameter $u$ between 0 and 1, coincides with $B(su)$, and the second with $B(s+(1-s)u)$: the subdivision changes the description and leaves the curve identical, without any approximation. The two new control triangles are closer to the arch, and by repeating the cut we obtain polygons that cling more and more to the curve, which the bending machine uses to guide the tool.

The most delicate problem is the join between two stretches. Differentiating the Bernstein polynomials we find that the velocity of the curve at the ends is $B'(0)=n(P_1-P_0)$ and $B'(1)=n(P_n-P_{n-1})$: the first and the last side of the control polygon give the tangents. Two cubic arcs, with controls $P_0,\dots,P_3$ and $Q_0,\dots,Q_3$, are joined without jumps if $P_3=Q_0$, and without corners if the derivatives coincide, that is if $P_3-P_2=Q_1-Q_0$: the points $P_2$, $P_3$, $Q_1$ are aligned, with the common point at the centre. If the two segments are only parallel and point the same way, with different lengths, the tangent is the same and the velocity of the parameter changes: we speak of geometric continuity, distinct from the continuity of the derivative.

Eufemia brings a concrete case. The carriage that sprays the plants runs along the guide in two stretches: the first covered in two seconds, the second in one. If the first ends with $P_2=(1,1)$ and $P_3=(2,1)$, its final velocity is $3(P_3-P_2)/2=(3/2,0)$ metres per second, because the parameter advances by a half every second. To have the same velocity at the beginning of the second stretch we need $3(Q_1-Q_0)=(3/2,0)$, that is $Q_1=(5/2,1)$. With $Q_1=(3,1)$ the guide would be smooth, and the carriage would suddenly double its speed at the join.

## An exact quarter of a circle {#razionale}

The ridge of the greenhouse has to be a quarter of a circle, and Gisella asks which control points to use. Domitilla shows that no polynomial curve produces it exactly. If $x(t)^2+y(t)^2=1$ on an interval, with $x$ and $y$ polynomials that are not both constant, the term of highest degree of the sum of the squares would have a positive coefficient, while the right-hand side is constant. The limit concerns the class of functions admitted; the precision of the drawing is another question.

A fraction, however, is enough. Assigning a weight to every control point and dividing by the sum of the weights we obtain a rational Bézier curve. With $P_0=(1,0)$, $P_1=(1,1)$, $P_2=(0,1)$ and weights 1, $1/\sqrt2$ and 1, setting $u=1-t$ and $v=t$, the coordinates are
$$x=\frac{u^2+\sqrt2\,uv}{u^2+\sqrt2\,uv+v^2},\qquad y=\frac{v^2+\sqrt2\,uv}{u^2+\sqrt2\,uv+v^2},$$
and we can check that $x^2+y^2=1$. For $t=1/2$ the curve passes through $(1/\sqrt2,1/\sqrt2)$, while the polynomial curve with the same controls passes through $(3/4,3/4)$, off the circle. The colony’s bending machine accepts weights, and the ridge turns out to be an exact circular arc.

## The symmetries of a tile {#simmetrie}

The floor of the bay will be covered with square tiles, and Eufemia wants to decorate them by colouring some vertices. Before counting the different decorations, Domitilla asks which transformations leave a square centred at the origin unchanged. They are four rotations, by 0, 90, 180 and 270 degrees, and four reflections, in the two axes and in the two diagonals. The list is complete, because a vertex can go to one of the four vertices, an adjacent vertex to one of the two adjacent to the image, and these two choices determine the transformation.

With $r$, the rotation by a quarter turn, and $s$, the reflection in the horizontal axis, we have $r(x,y)=(-y,x)$ and $s(x,y)=(x,-y)$. Gisella tries the order of the operations on the vertex $(1,1)$: applying first $s$ and then $r$ we return to $(1,1)$, applying first $r$ and then $s$ we arrive at $(-1,-1)$. The order matters. The eight transformations, with composition, form a non-commutative group, the dihedral group of the square. The relations $r^4=1$, $s^2=1$ and $srs=r^{-1}$ are enough to reduce every composition to one of the forms $r^k$ or $r^ks$; the last says that a reflection inverts the direction of a rotation. In the complex plane $r$ is multiplication by $i$ and $s$ is conjugation. The same lack of commutativity already appears on the line: a translation $T_h$ of $h$ metres along the guide, followed by the reflection $S$ that exchanges the two sides of the bay, gives a different result from the same pair in reverse order, and $S\circ T_h\circ S=T_{-h}$ holds. A reflection inverts the direction of a translation as it inverts that of a rotation.

## Orbits and stabilisers {#orbite}

A group acts on a set when each of its elements transforms the objects of the set respecting composition. The symmetries of the square act on the vertices, on the diagonals, on the colourings. The orbit of an object is the set of its images; the stabiliser is the set of the transformations that leave it still. For a finite group we have
$$|\text{orbit}|=\frac{|G|}{|\text{stabiliser}|}:$$
two transformations give the same image exactly when they differ by an element of the stabiliser, and the group is divided into blocks all of the same size.

For a vertex the stabiliser contains the identity and the reflection in the diagonal through it, and the orbit has $8/2=4$ elements. For a diagonal the stabiliser has four elements, and the diagonals are $8/4=2$. Eufemia applies the idea to the decorations. With only one vertex coloured, the four positions form a single orbit: there is only one decoration, apart from rotations and reflections. With two vertices coloured there are six choices, and they are divided into two orbits, four pairs of adjacent vertices and two of opposite ones. The distance between the coloured vertices, which every symmetry preserves, prevents us from passing from one orbit to the other. The different decorations are therefore two, and the greenhouse can alternate them. Gisella completes the count for all the colourings of the four vertices with two colours: no coloured vertex, one, two adjacent, two opposite, three, four. They are six orbits, against sixteen colourings if the tiles are considered fixed; the number of different objects depends on the group that we choose to let act.

## Check questions {#controllo}

::: esercizio A point of the arch [base]
With the controls $P_0=(0,0)$, $P_1=(1,2)$, $P_2=(3,0)$, find with de Casteljau’s algorithm the point of the arch for $t=1/4$ and check it with the formula $B(t)=(2t+t^2,\,4t-4t^2)$.
>>> soluzione
$A=(1/4,1/2)$ and $C=(3/2,3/2)$; interpolating once more with $t=1/4$ we obtain $B=(9/16,3/4)$. The formula gives $(1/2+1/16,\,1-1/4)=(9/16,3/4)$.
:::

::: esercizio The velocity at the ends [base]
For the quadratic arch with the controls of the previous exercise, work out the velocity vectors at $t=0$ and at $t=1$.
>>> soluzione
$B'(0)=2(P_1-P_0)=(2,4)$ and $B'(1)=2(P_2-P_1)=(4,-4)$. Differentiating the formula we have $B'(t)=(2+2t,\,4-8t)$, which gives the same values.
:::

::: esercizio An orbit of decorations [medio]
Colouring three vertices of a square tile, how many different decorations are obtained apart from symmetries? Check with the orbit formula.
>>> soluzione
There are four choices, and each is determined by the vertex left white; the rotations exchange them all, so they form a single orbit. The stabiliser of a choice contains the identity and the reflection in the diagonal of the white vertex: $8/2=4$ elements in the orbit.
:::

::: esercizio A composition to be reduced [medio]
Using the relations $r^4=1$, $s^2=1$ and $srs=r^{-1}$, reduce $sr^3s$ and $r^2sr$ to one of the forms $r^k$ or $r^ks$.
>>> soluzione
$sr^3s=(srs)^3=r^{-3}=r$. Moreover $sr=r^{-1}s$, so $r^2sr=r^2r^{-1}s=rs$.
:::
