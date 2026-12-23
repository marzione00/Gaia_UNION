---
id: m17
titolo: The words of transformations
sottotitolo: A reasoned glossary of the terms met in the modules of the planet, from the quadratic form to the similarity dimension, with the meaning of each term, an example taken from the places visited and the most frequent misunderstanding
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: conics and quadratic forms; Voronoi cells; Euler line; rational points on conics; projective plane and points at infinity; elliptic curves and group law; elliptic curves over finite fields and cryptography; Bézier curves and de Casteljau's algorithm; Bernstein polynomials and joins; symmetry groups and dihedral group; actions, orbits and stabilisers; orientation and chirality; spherical geometry and Girard's formula; Euler's formula and characteristic; Möbius transformations and cross-ratio; Poincaré disc and hyperbolic geometry; power laws and logarithmic scales; fractals and similarity dimension
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs from “Il termine misto indica assi nascosti” to “Una dimensione che segue il rapporto di scala”
---
Along the path Gisella Frassinelli noted down, beside every new term, the case in which the rule stopped holding. Domitilla Ciampolini helped her draw from it thirty entries for the school of the colony {{colonia}}. Every entry explains the meaning of the term, illustrates it with an example taken from the places of the planet and points out, when needed, the most widespread misunderstanding.

## How the entries are ordered {#ordine}

The order of the entries reproduces that of the chapters. The first group gathers the words of conics and coordinates, the second those of elliptic curves, the third those of the curves drawn with control points. The fourth concerns symmetries and orientation, the fifth curved surfaces, the hyperbolic disc and the figures that repeat at every scale. Within each group the starting notions come before those that require them.

## Conics and coordinates {#coniche}

**Quadratic form.** The part of second degree of an equation, $Ax^2+Bxy+Cy^2$, gathered in a symmetric matrix. The eigenvectors of the matrix give the axes of the conic: the colony’s square, $5x^2+4xy+2y^2=9$, has its axes in the directions $(2,1)$ and $(-1,2)$, tilted with respect to the city grid.

**Discriminant.** The number $B^2-4AC$, negative for ellipses, positive for hyperbolas, zero for parabolas. It classifies the quadratic part, and the existence of the figure also depends on the constant term: $u^2+v^2=-1$ has negative discriminant and no real point.

**Voronoi cell.** The set of the points closer to one centre than to every other. With distance as the crow flies it is an intersection of half-planes, and therefore convex, like the territories of the colony’s three wells. With walking time the borders bend.

**Euler line.** The line on which circumcentre, centroid and orthocentre of a triangle lie, with the centroid at a third of the distance between the other two. Taking the circumcentre as origin, the orthocentre has vector $a+b+c$. In the equilateral triangle the three points coincide.

**Rational point.** A point with rational coordinates. On the unit circle they are all obtained, except one, with the lines of rational slope through $(-1,0)$; the slope $1/2$ gives $(3/5,4/5)$. The circle $x^2+y^2=3$ has none.

**Point at infinity.** A point of the projective plane, written $[X:Y:0]$, that represents a direction. Two parallel lines meet at the point at infinity of their direction, like the parallel streets of a perspective drawing.

## Elliptic curves {#cubiche}

**Elliptic curve.** A curve $y^2=x^3+ax+b$ with $4a^3+27b^2\ne0$, completed by a point at infinity $O$. The name comes from the integrals of ellipses; the curve is not an ellipse. Without the condition on the coefficients the curve has a node or a cusp.

**Group law.** The sum of two points of an elliptic curve: the line that joins them meets the curve at a third point, which is reflected in the horizontal axis. It has neutral element $O$ and is associative, a property that is hard to prove. On the curve $y^2=x^3-x+1$, $(0,1)+(1,1)=(-1,-1)$.

**Doubling.** The sum of a point with itself, calculated with the tangent. On the outpost’s curve modulo 17, $2(5,1)=(6,3)$. Doubling the coordinates gives a point that in general does not lie on the curve.

**Order of a point.** The smallest positive $k$ with $kP=O$. The point $(5,1)$ of the curve modulo 17 has order 19, and its multiples run through all nineteen points of the curve.

**Discrete logarithm.** The problem of obtaining $k$ knowing $P$ and $kP$. For curves with about $2^{256}$ points the best methods known require about $2^{128}$ steps; no theorem proves that there is no fast method.

**Diffie–Hellman exchange.** Two parties publish $aP$ and $bP$ and both calculate $abP$, without ever transmitting $a$ and $b$. The exchange guarantees a common point and leaves the identity of the parties open; against an intruder keys already known are needed, like those stored in the Orase probe.

## Control curves {#bezier}

**Control point.** One of the points that determine a Bézier curve. The curve passes through the first and the last, and in general through none of the others: the arch of the Orali greenhouses with the central control at 2 metres rises only as far as 1 metre.

**De Casteljau’s algorithm.** The calculation of a point of the curve with successive interpolations on the sides of the control polygon. Stopped at a parameter, it divides the curve into two stretches with new controls, without changing it.

**Bernstein polynomials.** The weights $\binom ni(1-t)^{n-i}t^i$ with which the control points enter the curve. They are non-negative and add up to one, and they coincide with the probabilities of the binomial distribution.

**Convex hull.** The smallest convex set that contains the control points. The curve stays inside it, because every point of it is a weighted mean of the controls; this does not prevent it from forming a loop.

**Join.** The union of two curves without jumps and without corners. For two cubics a common end and three aligned controls are needed, with equal segments if the same velocity is wanted too. The curvature may still jump, as at the entrance of the circular arc of the Elra mine.

**Rational Bézier curve.** A Bézier curve with weights, divided by the weighted sum. With the controls $(1,0)$, $(1,1)$, $(0,1)$ and the weight $1/\sqrt2$ at the centre it traces exactly a quarter of a circle, which no polynomial curve produces.

## Symmetries and orientation {#simmetrie}

**Dihedral group.** The group of the eight symmetries of the square, four rotations and four reflections. The order matters: rotating and then reflecting is different from reflecting and then rotating, and $srs=r^{-1}$ holds.

**Action of a group.** The way in which the elements of a group transform the objects of a set, respecting composition. The symmetries of the square act on the vertices, on the diagonals and on the decorations of the tiles.

**Orbit.** The set of the images of an object under all the transformations of the group. The decorations with two coloured vertices form two orbits, adjacent and opposite, and so they are only two different types.

**Stabiliser.** The set of the transformations that leave an object still. The size of the orbit is the number of elements of the group divided by that of the stabiliser: for a vertex of the square, $8/2=4$.

**Oriented determinant.** The number $\det(v_1-v_0,v_2-v_0,v_3-v_0)$ of four vertices of a tetrahedron, six times the signed volume. Rotations preserve it, reflections change its sign.

**Chirality.** The property of an object of being different from its own mirror image, like the two forms of quartz crystals or the two enantiomers of lactic acid. An object is achiral if it has a symmetry of determinant $-1$, which need not be a plane mirror.

## Surfaces, discs and scales {#superfici}

**Girard’s formula.** The area of a spherical triangle of radius $R$ is $R^2(\alpha+\beta+\gamma-\pi)$. On the globe of the Camar mine the octant, with three right angles, has area $\pi R^2/2$. The angles have to be expressed in radians.

**Euler characteristic.** The number $V-E+F$ of a subdivision of a surface: 2 for the sphere and for convex polyhedra, 0 for the torus and for the frame with a hole. It has to be counted after the glued sides have been identified.

**Möbius transformation.** A function $(az+b)/(cz+d)$ with $ad-bc\ne0$, extended to the point at infinity. It sends circles and lines to circles and lines and preserves angles; the rotations of the sky on the astrolabe of the Isne observatory are Möbius transformations.

**Cross-ratio.** The combination $\frac{(z_1-z_3)(z_2-z_4)}{(z_1-z_4)(z_2-z_3)}$ of four points, which every Möbius transformation preserves even when it changes all the distances. For 0, 1, 2 and 3 it is $4/3$.

**Poincaré disc.** The unit disc with the measure $ds=2R|dz|/(1-|z|^2)$, in which the rim is at infinite distance, the lines are arcs orthogonal to the rim and the sum of the angles of a triangle is less than 180 degrees.

**Similarity dimension.** For a figure made of $N$ copies of itself reduced by a factor $r$, the number $\log N/\log(1/r)$: about 1.26 for the Koch curve, 1.58 for the Sierpiński triangle. It is estimated as the slope of a power law on logarithmic axes, as for the Ulqua channels, and it holds if the copies do not overlap too much.

## To check the entries {#verifica}

::: esercizio Two entries compared [base]
Explain with an example the difference between an orbit and a stabiliser in the group of the square.
>>> soluzione
For a vertex, the orbit is the set of the four vertices, its possible images; the stabiliser is the set of the two transformations that leave it still, the identity and the reflection in the diagonal that contains it. The product of their sizes, $4\cdot2$, is the number of elements of the group.
:::

::: esercizio Which entry clears it up [base]
A classmate maintains that a molecule without planes of symmetry is certainly chiral. With which entries of the glossary do you answer?
>>> soluzione
“Chirality”, because an object is achiral when it has any symmetry of determinant $-1$, even one other than a mirror, and “Oriented determinant”, which explains why symmetries of determinant $-1$ invert orientation. A rotation followed by a reflection may preserve the object without there being any plane of symmetry.
:::
