---
id: m07
titolo: Three proofs under the Pegi monolith
sottotitolo: Three complete proofs written in the shade of a granite monolith: the cross-ratio of four points stays unchanged under every Möbius transformation, the size of an orbit is the number of elements of the group divided by that of the stabiliser, and a rigid object is achiral if and only if it has a symmetry that inverts orientation
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: Möbius transformations and cross-ratio; actions, orbits and stabilisers; orientation and chirality; symmetry groups and dihedral group
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “Cerchi generalizzati, angoli e birapporti”, “Seguire un oggetto sotto tutte le trasformazioni”, “Un tetraedro con quattro vertici riconoscibili” and “Etichette identiche e simmetrie improprie”, and problem AV-P06.07
---
## A wall that flakes away {#monolite}

The Pegi monolith is a block of granite 38 metres high and 201 long, left standing while erosion carried away the rocks around it, which were more fractured. At the base the rock bears a pressure of about 0.7 megapascals, about seven tenths of what a monolith of the same height would bear on Earth, because gravity is weaker in the same proportion. Freed from the load of the eroded rocks, the granite expands very slightly and comes away in curved slabs parallel to the surface. Domitilla Ciampolini’s class halts under the wall during an excursion from the colony {{colonia}}, and Gisella Frassinelli asks to complete three proofs left half done in the chapters, with the statement separate from the proof.

## First proof: the cross-ratio {#birapporto}

**Statement.** Let $z_1,z_2,z_3,z_4$ be four distinct complex numbers and let $f(z)=(az+b)/(cz+d)$ be a Möbius transformation, with $ad-bc\ne0$, defined at the four points. Then the cross-ratio
$$[z_1,z_2;z_3,z_4]=\frac{(z_1-z_3)(z_2-z_4)}{(z_1-z_4)(z_2-z_3)}$$
does not change when every $z_k$ is replaced by $f(z_k)$.

**Proof.** For two points $u$ and $v$ at which $f$ is defined we work out the difference of the images, reducing to a common denominator:
$$f(u)-f(v)=\frac{(au+b)(cv+d)-(av+b)(cu+d)}{(cu+d)(cv+d)}=\frac{(ad-bc)(u-v)}{(cu+d)(cv+d)},$$
because in the numerator the terms $acuv$ and $bd$ cancel and $adu+bcv-adv-bcu$ are left. In the cross-ratio of the images four differences appear. The factor $ad-bc$ appears twice above and twice below, and cancels. The factor $cz_k+d$ of each point appears once in a difference of the numerator and once in one of the denominator: $z_1$ appears in $z_1-z_3$ and in $z_1-z_4$, $z_2$ in $z_2-z_4$ and in $z_2-z_3$, $z_3$ in $z_1-z_3$ and in $z_2-z_3$, $z_4$ in $z_2-z_4$ and in $z_1-z_4$. All these factors cancel, and the cross-ratio of the starting points is left.

Gisella checks with the points 0, 1, 2 and 3, whose cross-ratio is $\frac{(-2)(-2)}{(-3)(-1)}=\frac43$. The transformation $f(z)=1/(z+1)$ sends them to 1, $1/2$, $1/3$ and $1/4$, and the cross-ratio of the images is $\frac{(2/3)(1/4)}{(3/4)(1/6)}=\frac43$. None of the distances has stayed the same; the combination of four points has. Domitilla adds that with the conventions of the point at infinity the statement also extends to the points sent to $\infty$. She draws a consequence from it. If two Möbius transformations $f$ and $g$ coincide at three distinct points $z_2$, $z_3$, $z_4$, the composition $h=g^{-1}\circ f$ leaves them still, and for every other point $z$ we have $[h(z),z_2;z_3,z_4]=[z,z_2;z_3,z_4]$. As a function of the first point the cross-ratio is itself a Möbius transformation, and so injective, and $h(z)=z$ follows. A Möbius transformation is determined by the images of three points, as an affine transformation of the plane is determined by the images of three non-aligned points.

## Second proof: orbits and stabilisers {#orbite}

**Statement.** A finite group $G$ acts on a set $X$. For every $x$ in $X$, the number of the images of $x$ is equal to $|G|$ divided by the number of the elements of the group that leave $x$ still.

**Proof.** Let $G_x$ indicate the stabiliser of $x$ and $Gx$ its orbit. Two elements $g$ and $h$ of the group give the same image, $g\cdot x=h\cdot x$, exactly when $h^{-1}g\cdot x=x$, that is when $h^{-1}g$ belongs to $G_x$, that is when $g$ belongs to the set $hG_x$ of the products of $h$ with the elements of the stabiliser. This set has $|G_x|$ elements, because multiplication on the left by $h$ is injective. Every image is therefore produced by exactly $|G_x|$ elements of the group, and the elements of the group are divided into disjoint blocks of that size, one for every image. Hence $|G|=|Gx|\cdot|G_x|$.

Gisella proposes checking on the group of the square, with eight elements. A vertex has a stabiliser of two elements, the identity and the reflection in the diagonal that contains it, and an orbit of four vertices. The centre of the square has the whole group as its stabiliser, and an orbit of a single point. The midpoint of a side has a stabiliser of two elements, the identity and the reflection in the axis perpendicular to that side, and an orbit of four midpoints.

## Third proof: chirality {#chiralita}

**Statement.** A rigid object $X$, with its labels, can be superimposed on its image in a mirror by means of rotations and translations if and only if it has a symmetry that preserves the labels and has determinant $-1$. In particular, four non-coplanar points with four different labels form a chiral object.

**Proof.** Let $M$ be a reflection, which has determinant $-1$. If a motion $T$, composed of a rotation and a translation and so of determinant $+1$, superimposes $M(X)$ on $X$ with the labels, then $T\circ M$ sends $X$ to itself preserving the labels and has determinant $(+1)(-1)=-1$. Conversely, if $S$ is a symmetry of $X$ with determinant $-1$, the transformation $S\circ M^{-1}$ has determinant $+1$, is a motion, and sends $M(X)$ to $X$. For the second part, with the four points $v_0,\dots,v_3$ we associate the number
$$D=\det\big(v_1-v_0,\ v_2-v_0,\ v_3-v_0\big),$$
six times the oriented volume of the tetrahedron, different from zero because the points are not coplanar. A transformation $x\mapsto Ax+t$ that sends every $v_k$ to itself, as a symmetry that preserves four different labels must do, multiplies $D$ by $\det A$, and must leave it equal; so $\det A=+1$. The object has no symmetries of determinant $-1$, and by the first part it cannot be superimposed on its mirror image.

Gisella works out $D$ for the vertices $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$ and $(-1,-1,1)$ of a regular tetrahedron, taken in this order: we obtain $-16$, and changing the sign of the first coordinate of all the vertices we obtain $+16$. The distances are identical, the orientation is opposite. Domitilla points out that the first part of the proof asks for any symmetry of determinant $-1$, which may be a reflection in a plane, inversion in a point or a rotation followed by a reflection. The absence of planes of symmetry is therefore not enough to prove chirality. Gisella builds an example with the inversion $x\mapsto-x$: eight points, in pairs opposite with respect to the origin, with the two halves labelled in the same way. The inversion preserves the object and has determinant $-1$, so the object is achiral by the first part of the proof, however the points are arranged and even if no mirror preserves it.

## What remains {#bilancio}

The three proofs use different tools. The first is an algebraic calculation, in which the factors cancel in pairs. The second is a counting argument, which divides the group into equal blocks. The third uses the determinant as a quantity that motions preserve and mirrors change in sign. Gisella observes that the slabs of the monolith, which come away curved and overlapping, are all different and yet resemble one another: like the objects of an orbit, they are images of one another only approximately.

## Check questions {#controllo}

::: esercizio A cross-ratio to be checked [base]
Work out the cross-ratio of 0, 1, 2 and 3 after the transformation $f(z)=2z+5$.
>>> soluzione
The images are 5, 7, 9 and 11, and the cross-ratio is $\frac{(5-9)(7-11)}{(5-11)(7-9)}=\frac{16}{12}=\frac43$, as before.
:::

::: esercizio A tetrahedron and its mirror [medio]
Work out the oriented determinant for the labelled tetrahedron $A=(0,0,0)$, $B=(1,0,0)$, $C=(0,2,0)$, $D=(0,0,3)$ and for its image in the plane $x=0$.
>>> soluzione
The matrix of the differences with respect to $A$ is diagonal with elements 1, 2 and 3: the determinant is 6. Reflecting, the first element becomes $-1$ and the determinant $-6$. No rotation superimposes the corresponding vertices.
:::

::: esercizio An orbit in the group of the square [medio]
What is the stabiliser of a pair of opposite sides of the square, considered as a set? How many pairs of opposite sides are there according to the formula?
>>> soluzione
The pair of the vertical sides is preserved by the identity, by the rotation by 180 degrees and by the reflections in the two axes: four elements. The orbit has $8/4=2$ elements, the two pairs of opposite sides.
:::
