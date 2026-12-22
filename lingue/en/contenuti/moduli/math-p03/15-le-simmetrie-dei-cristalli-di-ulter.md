---
id: m15
titolo: The symmetries of the Ulter crystals
sottotitolo: A bridge between complex numbers and crystallography; the lattice of the atoms as a set of points of the plane, rotations as multiplications by roots of unity, the proof that a lattice admits only rotations of order 1, 2, 3, 4 and 6, and the discovery of quasicrystals
tipo: ponte
livello: applica
minuti: 40
luogo: raro:cristalli
concetti: nth roots and roots of unity; polar form and product as rotation; complex numbers and complex plane; modulus, conjugate and division
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Il prodotto cambia scala e direzione” and “Potenze, radici e poligoni regolari”; crystallographic restriction theorem; symmetry of gypsum, monoclinic with point group 2/m; D. Shechtman, observation of 8 April 1982, article with I. Blech, D. Gratias and J. W. Cahn in Physical Review Letters (November 1984), Nobel Prize in Chemistry 2011
---
## Crystals as long as a module {#cristalli}

The Crystalli Ulter are gypsum prisms up to fifteen metres long, which came to light when erosion opened the cavity in which they had grown. They formed over hundreds of thousands of years, immersed in water saturated with calcium sulfate at an almost constant temperature lower than about 58 °C, the threshold below which gypsum is more stable than anhydrite. Their flat faces follow the planes of the lattice of the atoms. In the open, without air and at {{Tc|0}} degrees, they wear away very slowly. Ottavina Bartolozzi accompanies Smeralda Ricciotti’s class among the crystals and asks a question: why are crystals with three-, four- and six-sided sections found in nature, and no crystal with a five-sided symmetry?

Smeralda answers that the reply is a theorem, and that complex numbers make it possible to prove it in a few lines.

## The lattice as a set of complex numbers {#reticolo}

In a plane perpendicular to an axis of the crystal, the points that repeat identically form a lattice: all the combinations $ma+nb$, with $m$ and $n$ integers, of two vectors $a$ and $b$ that are not aligned. Writing the points as complex numbers, the square lattice of side 1 is the set of the numbers $m+ni$, and a rotation by a quarter turn about the origin is multiplication by $i$. Since $i\,(m+ni)=-n+mi$, the result again has integer coordinates: the rotation sends the lattice to itself, and it is a symmetry of order 4, because four quarter turns bring every point back to its place.

The hexagonal lattice, that of a floor of equilateral triangles, is the set of the numbers $m+n\omega$, with $\omega=e^{2\pi i/3}=-\tfrac12+i\tfrac{\sqrt3}2$. A rotation by 60° is multiplication by $e^{i\pi/3}=\tfrac12+i\tfrac{\sqrt3}2$, and Dalila Giacomazzi notes that this number is $1+\omega$, and so a point of the lattice. The product of two points of the hexagonal lattice is again a point of the lattice, because $\omega^2=-1-\omega$. The rotation by 60° is therefore a symmetry, of order 6. Its powers give the rotations by 120° and by 180°, of order 3 and 2.

## Why five is missing {#restrizione}

Smeralda states the theorem: a lattice of the plane can have as symmetries only rotations of order 1, 2, 3, 4 or 6. The first proof uses length. We choose a point of the lattice different from the origin and as close to it as possible; by choosing the unit of measurement, we may suppose that it is the number 1. If the rotation by the angle $2\pi/n$ about the origin, that is multiplication by $\zeta=e^{2\pi i/n}$, is a symmetry, $\zeta$ too belongs to the lattice, and with it the difference $1-\zeta$, because the difference of two points of the lattice is a point of the lattice. The modulus of this difference is the chord of an arc of $2\pi/n$ on the circle of radius 1:
$$|1-\zeta|=2\sin\frac{\pi}{n}.$$
For $n=6$ it is exactly 1; for $n\ge7$ it is less than 1, and we would have a point of the lattice closer to the origin than the one chosen, a contradiction. It remains to exclude the cases up to 6 that do not appear in the list, that is only $n=5$. Here we use $\zeta^2$, the rotation by 144°: the point $1+\zeta^2$ belongs to the lattice and has modulus
$$|1+\zeta^2|=2\cos72^\circ\approx0.618,$$
again less than 1. The symmetry of order 5 too leads to a contradiction.

## A second road: the trace {#traccia}

Dalila, as always, wants a second proof. Smeralda builds it with matrices. A rotation that sends the lattice to itself sends $a$ and $b$ to integer combinations of $a$ and $b$, and in the basis $a$, $b$ it is described by a matrix with integer coefficients. The sum of the elements on the diagonal, the trace, is therefore an integer. The trace, however, stays the same in every basis, and in the usual basis of two perpendicular vectors of length 1 the rotation by the angle $\theta$ has matrix
$$\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix},$$
the same that describes multiplication by $e^{i\theta}$, with trace $2\cos\theta$. So it must be that $2\cos\theta\in\{-2,-1,0,1,2\}$, that is $\theta$ equal to 180°, 120°, 90°, 60° or 0°: orders 2, 3, 4, 6 and 1. For the pentagon $2\cos72^\circ\approx0.618$ and for the octagon $2\cos45^\circ=\sqrt2$, two numbers that fall between the integers. The two proofs use two different properties of lattices, the minimum distance between the points and the integer coordinates, and arrive at the same list.

Ottavina observes that crystals are three-dimensional objects. Smeralda explains that the theorem holds in space too: a rotation about an axis that sends a three-dimensional lattice to itself has a matrix with integer coefficients in a basis of the lattice, with trace $1+2\cos\theta$, and the trace must again be an integer. The possibilities are once more the orders 1, 2, 3, 4 and 6. Crystallographers in fact classify the shapes of crystals in families built only with these axes of rotation.

## Gypsum and its symmetry {#gesso}

Ottavina shows a fragment fallen from one of the crystals. Gypsum belongs to the monoclinic system: its unit cell has two edges perpendicular to a third and an oblique angle between the other two. Its symmetry, indicated by $2/m$, comprises a rotation by half a turn about an axis and a plane of reflection perpendicular to the axis. If the fragment is rotated by 180° about that axis, the faces return to the same arrangement. Order 2 is the most modest of those allowed, and the theorem includes it. Dalila observes that reflection is described by the conjugate, which inverts orientation, and that no multiplication by a complex number produces it: to describe all the symmetries of crystals reflections are needed too.

## Impossible crystals {#quasicristalli}

Smeralda tells that on 8 April 1982 Dan Shechtman, studying an alloy of aluminium and manganese cooled very rapidly, observed under the electron microscope a diffraction pattern with symmetry of order 10, which revealed a structure with axes of order 5. According to the theorem it was impossible for a crystal. Shechtman struggled to convince his colleagues, and the article that described the discovery was published only in November 1984. The explanation came from quasicrystals: ordered solids in which the atoms follow precise rules without repeating periodically. The theorem remains true, because it holds for lattices, that is for structures that repeat identically with a translation; quasicrystals escape precisely this hypothesis. In 2011 Shechtman received the Nobel Prize in Chemistry.

## What remains {#bilancio}

A lattice of the plane, written as a set of complex numbers, admits as symmetries only the multiplications by roots of unity of order 1, 2, 3, 4 or 6. This is proved by the minimum distance between the points, with the chord $|1-\zeta|=2\sin(\pi/n)$, and by the integrality of the trace, $2\cos\theta$. Periodic crystals, like gypsum, respect this list; quasicrystals show symmetries of order 5 because they give up periodicity.

## Check questions {#controllo}

::: esercizio The square lattice [base]
Check that multiplication by $i$ sends the point $3+2i$ to a point of the square lattice, and that four multiplications bring it back to its place.
>>> soluzione
$i(3+2i)=-2+3i$, $i(-2+3i)=-3-2i$, $i(-3-2i)=2-3i$, $i(2-3i)=3+2i$: all with integer coordinates, and after four steps we are back at the initial point.
:::

::: esercizio The chord of the octagon [medio]
Work out $|1-\zeta|$ for $\zeta=e^{2\pi i/8}$ and explain why it excludes the symmetry of order 8.
>>> soluzione
$|1-\zeta|=2\sin(\pi/8)=2\sin22.5^\circ\approx0.765$, less than 1: the lattice would contain a point closer to the origin than the closest point chosen, a contradiction.
:::

::: esercizio The trace of the hexagonal lattice [medio]
In the basis $1$, $\omega$ of the hexagonal lattice, multiplication by $1+\omega$ sends $1$ to $1+\omega$ and $\omega$ to $\omega+\omega^2=-1$. Write the matrix and work out the trace.
>>> soluzione
The columns are the coordinates of the images: $(1;1)$ and $(-1;0)$. The matrix is $\begin{pmatrix}1&-1\\1&0\end{pmatrix}$, with trace 1, equal to $2\cos60^\circ$.
:::
