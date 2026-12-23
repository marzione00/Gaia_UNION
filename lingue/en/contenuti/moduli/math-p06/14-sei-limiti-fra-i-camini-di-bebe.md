---
id: m14
titolo: Six limits among the Bebe chimneys
sottotitolo: Six points where the methods of the planet stop working or promise less than it seems: Voronoi cells with a different distance, Bézier curves under a perspective, a cubic with a node, an object without mirrors and yet achiral, a polyhedron with a hole and a staircase that does not become its diagonal
tipo: limiti
livello: approfondisci
minuti: 40
luogo: raro:camini
concetti: Voronoi cells; Bernstein polynomials and joins; elliptic curves and group law; orientation and chirality; Euler's formula and characteristic; fractals and similarity dimension
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “La distanza disegna territori: le celle di Voronoi”, “I polinomi di Bernstein e il controllo della forma”, “Dalla seconda intersezione alla terza”, “Etichette identiche e simmetrie improprie”, “Una superficie con un foro cambia il conteggio” and “Una dimensione che segue il rapporto di scala”, and problems AV-P06.08 and AV-P06.12
---
## Fourteen pinnacles {#camini}

To the north of the colony {{colonia}} rise fourteen pinnacles of soft rock, up to 18 metres high, each covered by a cap of harder rock. A pinnacle lasts as long as its cap: once the cap is lost, the soft rock crumbles in a few years and leaves a conical heap of fragments. The sand carried by the wind bounces a few decimetres above the ground, and there the columns wear away most: many have a base thinner than their top. Domitilla Ciampolini takes the class among the chimneys for the last lesson on the planet, and proposes looking for the weak points of the methods studied, like the thin base of a column.

## First limit: a different distance {#voronoi}

Voronoi cells are convex because the border between two centres, with distance as the crow flies, is a line. Ubaldo Tramontin, who accompanies the class, shows that among the pinnacles nobody walks in a straight line. If the distance that counts is walking time, a pinnacle between two centres lengthens the paths that go round it, and the cells are deformed: the borders bend, and a cell may even become non-convex, because a point behind the pinnacle, close to one centre as the crow flies, is reached sooner from the other. Even with the distance measured along the streets of a grid, adding the horizontal and vertical displacements, the borders become broken lines and may include whole equidistant regions. Convexity and straight borders are properties of Euclidean distance; the problem of assigning a territory may require another.

## Second limit: a curve seen in perspective {#prospettiva}

A Bézier curve transforms well under affine transformations: translating, rotating, scaling or linearly deforming the control points is equivalent to transforming the curve, because the Bernstein weights add up to one. Gisella Frassinelli asks whether the same holds for a photograph of the pinnacles in perspective. Domitilla says no. A projective transformation divides the coordinates by a quantity that changes from point to point, and a weighted mean with fixed weights becomes a mean with different weights. The image of the curve differs in general from the curve built on the images of the controls. For perspective drawings rational Bézier curves are needed, with weights that transform together with the points. The guarantee of the convex hull too has a limit: the curve stays inside the polygon of the controls, and this does not prevent a curve of high degree from forming a loop inside the polygon.

## Third limit: a cubic with a node {#nodo}

The addition of points with chords and tangents requires the curve $y^2=x^3+ax+b$ to have $4a^3+27b^2\ne0$. Gisella tries to ignore the condition with $y^2=x^3-3x+2$, for which $4\cdot(-27)+27\cdot4=0$. The right-hand side factorises as $(x-1)^2(x+2)$, and at the point $(1,0)$ the curve crosses itself forming a node: two branches pass through the same point with different tangents. At that point the tangent formula requires dividing $3x^2+a=0$ by $2y=0$, and the tangent is undetermined. Removing the node, the remaining points still form a group, but of a different nature, much simpler, and for the cryptography of the radio link they would be useless. The condition on the coefficients is part of the definition, as the cap is part of the chimney.

## Fourth limit: no mirror, no chirality {#chiralita}

An object with a plane of symmetry is achiral, because the reflection in that plane superimposes it on its image. Gisella asks whether the converse holds: is an object without planes of symmetry chiral? Domitilla writes the transformation
$$S(x,y,z)=(-y,x,-z),$$
a quarter turn about the vertical axis followed by a reflection in the horizontal plane. It has determinant $-1$, its square is the rotation by half a turn and its fourth power is the identity. Applied to the point $(1,0,1)$, it produces the orbit $(1,0,1)$, $(0,1,-1)$, $(-1,0,1)$, $(0,-1,-1)$. An object formed by four atoms at those points, together with another four atoms of a different type in the orbit of a second suitably chosen point, has no planes of symmetry, and yet it is preserved by $S$, which inverts orientation. The object is achiral. The correct criterion is the existence of any symmetry of determinant $-1$; looking only for plane mirrors may lead us to declare chiral an object that is not.

## Fifth limit: a polyhedron with a hole {#foro}

The formula $V-E+F=2$ holds for convex polyhedra, and more generally for those that can be deformed into a sphere. Tarquinio Benincasa brings a square frame, like a picture frame, built with sixteen plane faces: four trapezia at the top, four at the bottom, four on the outside and four on the inside. Gisella counts sixteen vertices, thirty-two edges and sixteen faces: $16-32+16=0$. The frame has a hole, and its surface can be deformed into a torus, never into a sphere. The proof with Girard’s formula used projection from the centre onto a sphere, which is impossible for a frame, because some rays from the centre do not meet the surface and others meet it twice. The number $V-E+F$ remains an invariant of the surface, and its value depends on the number of holes.

## Sixth limit: a staircase that does not become a diagonal {#scala}

Gisella looks at the stepped shadow of a ridge and proposes an experiment. We build a staircase from one vertex to the opposite one of a square of side 1, with $n$ equal steps, each with a horizontal and a vertical stretch of length $1/n$. As $n$ grows the staircase approaches the diagonal as closely as we like. The length of the staircase, however, is always 2, while the diagonal measures $\sqrt2$. The length of the approximations does not converge to the length of the limit. This is why the proof that the Koch curve has infinite length requires more than the growth of the lengths of the broken lines. It uses the fact that the vertices of every broken line lie on the limit curve, in the same order, so that the broken lines are chords of the curve, and the length of a curve is the least upper bound of the sums of its chords.

The formula for the similarity dimension too has a hidden hypothesis. With two copies reduced to a third it would give $\log2/\log3$, but if the two transformations are identical, both $x\mapsto x/3$, the only set that satisfies the construction is the point 0, of dimension zero. Counting the same copy twice leaves the set unchanged, and the formula holds when the copies overlap at most on their borders.

## What remains {#bilancio}

Every method of the planet rests on a hypothesis. Convex cells on Euclidean distance, the transformation of the controls on affine transformations, the addition of points on the regularity of the cubic, the search for mirrors on an incomplete definition of symmetry, Euler’s formula on the shape of the surface, the lengths and the dimensions of limits on arguments that the approximations alone do not give. Recognising the hypothesis makes it possible to use the method with confidence, as a cap of hard rock allows the pinnacle to stay standing.

## Check questions {#controllo}

::: esercizio The fourth power [base]
For $S(x,y,z)=(-y,x,-z)$ work out $S^2$ and $S^4$, and the determinant of $S$.
>>> soluzione
$S^2(x,y,z)=(-x,-y,z)$, a rotation by half a turn about the vertical axis; $S^4$ is the identity. The matrix of $S$ has rows $(0,-1,0)$, $(1,0,0)$, $(0,0,-1)$, with determinant $-1$.
:::

::: esercizio A singular cubic [medio]
Check that the curve $y^2=x^3$ has $4a^3+27b^2=0$ and describe what happens at the origin.
>>> soluzione
Here $a=b=0$, and the expression is zero. At the origin the two branches $y=\pm x^{3/2}$ touch with a common horizontal tangent and form a cusp; the tangent does not identify a third point with the usual rule.
:::

::: esercizio A finer staircase [medio]
A staircase with 100 steps goes from $(0,0)$ to $(3,4)$. How long is it, and how long is the diagonal that it approximates?
>>> soluzione
The sum of the horizontal stretches is 3 and that of the vertical ones is 4: the staircase is 7 long, whatever the number of steps. The diagonal is 5 long.
:::
