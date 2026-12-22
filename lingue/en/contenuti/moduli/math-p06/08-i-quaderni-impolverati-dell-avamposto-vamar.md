---
id: m08
titolo: The dusty notebooks of the Vamar outpost
sottotitolo: Six mistakes found in the notebooks of an outpost shut down by dust storms: an ellipse that does not exist, a control point believed to be on the curve, two transformations exchanged in order, a point of a cubic doubled by multiplying the coordinates, an Euler count made before the gluing and an area declared infinite together with the perimeter
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: conics and quadratic forms; Bézier curves and de Casteljau's algorithm; symmetry groups and dihedral group; elliptic curves and group law; Euler's formula and characteristic; fractals and similarity dimension
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “Il termine misto indica assi nascosti”, “Una successione di interpolazioni”, “Otto modi di conservare un quadrato”, “Moltiplicare un punto, condividere un segreto”, “Una superficie con un foro cambia il conteggio” and “Ripetere una costruzione a scale sempre minori”, and problems AV-P06.01 and AV-P06.12; the notebooks of the outpost are invented
---
## Panels covered with dust {#avamposto}

The Vamar outpost was abandoned twenty-six years ago. For months dust storms covered the solar panels, until the systems shut down and the researchers returned to the colony {{colonia}}. The instruments are still in their places, covered by the fine dust of the mesa. Domitilla Ciampolini obtains permission to visit it with the class, and in a sealed cupboard Gisella Frassinelli finds the notebooks of a researcher of that time, who in the long evenings of the storms studied geometry. Beside many right calculations there are six mistakes. Domitilla proposes analysing them, because each arises from a habit that seems reasonable.

## First mistake: an ellipse that does not exist {#ellisse}

The first notebook contains the equation $x^2+4y^2-2x+8y+7=0$ with the note: “discriminant $B^2-4AC=-16$, negative: it is an ellipse”, followed by the drawing of an invented ellipse. The discriminant describes only the part of second degree, and it says that, if the figure exists, it is of the ellipse type. Completing the squares we obtain $(x-1)^2+4(y+1)^2=5-7=-2$: a sum of squares cannot be negative, and the locus is empty. With the constant term 5 in place of 7 the locus would be the single point $(1,-1)$, with a constant term less than 5 a real ellipse. Gisella notes a rule: the discriminant classifies the form, completing the squares decides existence.

## Second mistake: a control point believed to be on the curve {#controllo-curva}

In the second notebook the researcher designs the profile of a canopy with a Bézier curve with controls $P_0=(0,0)$, $P_1=(1,2)$ and $P_2=(3,0)$, in metres, and writes: “the canopy reaches its maximum height of 2 metres at the point $(1,2)$”. The curve is $B(t)=(2t+t^2,\,4t-4t^2)$, and its maximum height, for $t=1/2$, is one metre, at the point $(5/4,1)$. The control point indicates the direction towards which the curve bends, and the curve reaches it only in particular cases. A Bézier curve always passes through the first and the last control point, and in general through none of the others. From the control triangle we obtain instead a guarantee: the curve stays inside the triangle, so the canopy never exceeds 2 metres. The researcher took an upper bound for the value reached.

## Third mistake: the order of the transformations {#ordine}

The third notebook describes the laying of decorated tiles: “rotating by a quarter turn and then reflecting in the horizontal axis is the same as reflecting and then rotating”. Gisella tries on the vertex $(1,1)$: with the rotation $r(x,y)=(-y,x)$ and the reflection $s(x,y)=(x,-y)$, rotating and then reflecting we arrive at $(-1,-1)$, reflecting and then rotating we return to $(1,1)$. In the group of the symmetries of the square the order matters, and what holds is $srs=r^{-1}$, that is a reflection inverts the direction of the rotation. Translations commute with one another, and the wrong habit comes from this experience.

## Fourth mistake: a point doubled by eye {#raddoppio}

In the fourth notebook the researcher tries the key exchange on an elliptic curve modulo 17, $y^2=x^3+2x+2$, with the point $P=(5,1)$, and writes: “$2P=(10,2)$”. She has multiplied the coordinates by two. Gisella checks whether the point lies on the curve: $10^3+20+2=1022\equiv2$, while $2^2=4$. The point does not belong to the curve. The notation $2P$ indicates the sum of $P$ with itself according to the tangent rule: slope $(3\cdot25+2)/2\equiv13$, and $2P=(6,3)$. The symbol of multiplication deceives, because the sum of the points of a cubic has nothing to do with the sum of the coordinates.

## Fifth mistake: a count before the gluing {#incollaggio}

The fifth notebook is the most interesting. The researcher draws a square divided into a three by three grid, with a diagonal in every cell, and wants to glue its opposite sides to obtain a torus. She counts 16 vertices, 33 edges and 18 triangles, and writes: “$16-33+18=1$: Euler’s formula is wrong”. Domitilla identifies two overlapping mistakes. The first is the count: after the gluing the points of the border are identified in pairs and the four corners become a single point, and we count 9 vertices, 27 edges and 18 triangles. The second is the expectation: the formula $V-E+F=2$ holds for surfaces that can be deformed into a sphere, and the torus has characteristic $9-27+18=0$. The number 1 obtained by the researcher is correct for the square before the gluing, which is a disc with its border. The three objects, sphere, disc and torus, have characteristics 2, 1 and 0.

## Sixth mistake: an infinite area {#koch}

The last notebook contains the Koch snowflake, built on the sides of an equilateral triangle by replacing at every step the central third of every segment with two sides of a smaller triangle. The researcher correctly calculates that the perimeter is multiplied by $4/3$ at every step and grows without limit, and concludes: “so the area is infinite too”. Gisella works out the area. Calling $A_0$ that of the initial triangle, the first step adds three triangles of area $A_0/9$, and every later step adds four times as many triangles, each nine times smaller. The increments form a geometric series of ratio $4/9$, and the total area is
$$A_0+\frac{A_0/3}{1-4/9}=\frac85A_0.$$
A curve of infinite length can enclose a finite area: the border folds at smaller and smaller scales without moving away from the initial triangle.

## Where the errors come from {#origine}

The class groups the mistakes. The first and the fifth come from stopping at a clue: the discriminant for the figure, a count without identifications for the surface. The second and the fourth come from a notation that suggests more than it says: a control point that looks like a point of the curve, a $2P$ that looks like a product. The third and the sixth carry over to a new environment a rule valid in another: the commutativity of translations, the link between perimeter and area of polygons. Gisella adds that each of the researcher’s mistakes would have been discovered with an independent check: completing the squares, calculating a point of the Bézier curve, trying the two transformations on a vertex, substituting the point in the cubic, counting the vertices again on the glued object, adding up the series of the areas. Domitilla proposes three questions to ask oneself: what information have I really used? What does this symbol mean in this context? Does the rule I am applying hold here too?

## Check questions {#controllo}

::: esercizio The value that decides [base]
For which values of $c$ does the equation $x^2+4y^2-2x+8y+c=0$ describe an ellipse? Give centre and semi-axes for $c=1$.
>>> soluzione
We have $(x-1)^2+4(y+1)^2=5-c$, so $c<5$ is needed. For $c=1$ the centre is $(1,-1)$, the horizontal semi-axis 2 and the vertical one 1.
:::

::: esercizio A point on the cubic [base]
Check that $(6,3)$ lies on the curve $y^2=x^3+2x+2$ modulo 17, and that $(10,2)$ does not.
>>> soluzione
$6^3+12+2=230=13\cdot17+9$, and $3^2=9$. Instead $10^3+20+2=1022\equiv2$, while $2^2=4$.
:::

::: esercizio Two compositions compared [medio]
Write the matrices of $r(x,y)=(-y,x)$ and of $s(x,y)=(x,-y)$ and work out the products that correspond to “first $s$, then $r$” and to “first $r$, then $s$”. Which transformations are obtained?
>>> soluzione
$r=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ and $s=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$. First $s$ and then $r$ gives $rs=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, the reflection in the diagonal $y=x$; first $r$ and then $s$ gives $sr=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$, the reflection in the diagonal $y=-x$.
:::

::: esercizio The area after two steps [medio]
Work out the area of the Koch snowflake after two steps and the area that remains to be added in the limit.
>>> soluzione
The increments are $A_0/3$ and $4A_0/27$, so the area after two steps is $40A_0/27$. What is missing is $(8/5-40/27)A_0=16A_0/135$.
:::
