---
id: m15
titolo: The symmetries of the Fenton crystals
sottotitolo: A bridge between the geometry of transformations and crystallography, starting from gypsum crystals nine metres long; the flat faces that follow the planes of the lattice, the only rotations compatible with a lattice, the group of four symmetries of gypsum with its orbits, right-handed and left-handed crystals and the carbon that distinguishes two mirror-image molecules
tipo: ponte
livello: applica
minuti: 40
luogo: raro:cristalli
concetti: symmetry groups and dihedral group; actions, orbits and stabilisers; orientation and chirality
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “Otto modi di conservare un quadrato”, “Seguire un oggetto sotto tutte le trasformazioni”, “Un tetraedro con quattro vertici riconoscibili” and “Etichette identiche e simmetrie improprie”; LibreTexts Chemistry, “Pasteur’s Discovery of Enantiomers”; McGill Office for Science and Society, “The Chemical Legacy of Louis Pasteur”; the visit to the crystals is invented
---
## Giant crystals {#cristalli}

Where erosion has opened a cavity in the rock, a few kilometres from the colony {{colonia}}, gypsum crystals up to 9 metres long come to the surface. They grew for hundreds of thousands of years in water saturated with calcium sulfate, at an almost constant temperature: below about 58 degrees gypsum is more stable than anhydrite, which dissolves slowly and gives up its sulfate to the crystals. In the open, at 0.17 bar and 30 degrees below zero, today they wear away very slowly. Ornella Manganaro accompanies Domitilla Ciampolini’s class among the crystals and points out their flat, shiny faces, which repeat identically from one crystal to another.

## Faces and lattice {#reticolo}

Ornella explains that in a crystal the atoms are arranged in a lattice, the regular repetition of the same cell in three directions. The flat faces follow the planes of the lattice, and a crystal grows faster along one direction, which is why gypsum crystals are long and thin. The external shape keeps the symmetries of the arrangement of the atoms, and by measuring the angles between the faces mineralogists recognise the lattice without seeing it.

Gisella Frassinelli asks whether a lattice can have symmetries of any type, for example a rotation by a fifth of a turn. Domitilla answers with an argument that links algebra and geometry. A rotation that sends the lattice to itself, written in the basis of the vectors of the lattice, has a matrix with integer coefficients, because it sends vectors of the lattice to vectors of the lattice; so its trace, the sum of the elements of the diagonal, is an integer. In an orthonormal basis the same rotation by an angle $\theta$, about its axis, has trace $1+2\cos\theta$, and the trace does not depend on the basis chosen. So $2\cos\theta$ must be an integer, and is $-2$, $-1$, 0, 1 or 2. The possible angles are only 180, 120, 90, 60 and 0 degrees: a lattice admits rotations of order 1, 2, 3, 4 and 6, and never of order 5 or 7. A floor can be tiled with squares or with regular hexagons, while regular pentagons, on their own, always leave gaps.

## The group of gypsum {#gesso}

Gypsum crystallises in the monoclinic system, whose symmetry group, for the external shape of the crystal, has four elements: the identity $e$, a rotation $r$ by half a turn about an axis, the reflection $m$ in a plane perpendicular to the axis and the inversion $i$, which sends every point to its opposite with respect to the centre. With the axis along $z$ we have $r(x,y,z)=(-x,-y,z)$, $m(x,y,z)=(x,y,-z)$ and $i(x,y,z)=(-x,-y,-z)$. Gisella fills in the table of the compositions and finds that every element composed with itself gives the identity, and that the product of two elements different from the identity is the third: $rm=i$, $ri=m$, $mi=r$. The group is commutative, unlike that of the square.

The group acts on the faces of the crystal. A face in a general position has a stabiliser reduced to the identity, and its orbit contains $4/1=4$ equal faces, arranged symmetrically. A face perpendicular to the axis is preserved by the rotation $r$, which makes it turn on itself, and its orbit contains $4/2=2$ faces, one above and one below. A face parallel to the axis and perpendicular to the plane of the mirror is preserved by $m$, and its orbit too has two elements. Ornella shows these families of faces on the crystals: in each, the faces have the same shape and the same lustre, because they are images of one another.

## Right and left {#chiralita}

The group of gypsum contains the reflection $m$ and the inversion $i$, which have determinant $-1$ and invert orientation. This is why a gypsum crystal coincides with its mirror image: it is achiral. Other minerals behave differently. Quartz crystals have symmetries that are all rotations, of determinant $+1$, and come in two forms, one right-handed and one left-handed, mirror images that cannot be superimposed, like the two hands.

The first to connect mirror-image crystals and mirror-image molecules was Louis Pasteur. In 1848, examining with a lens the crystals of a salt of the tartaric acid obtained from the fermentation of wine, he noticed that they were of two types, mirror images of each other. He separated them one by one with tweezers into two heaps, and found that their solutions rotated polarised light by equal and opposite angles. He concluded that the molecules too must be asymmetrical, in two mirror-image versions.

Domitilla translates the observation into the geometry of the chapters. A carbon atom bound to four different groups, as in lactic acid, where the groups are a hydrogen, a hydroxyl, a methyl and a carboxyl, lies at the centre of a tetrahedron with four vertices labelled in different ways. The oriented determinant $D=\det(v_1-v_0,v_2-v_0,v_3-v_0)$ of the four vertices is different from zero, preserved by rotations and changed in sign by reflections; a rotation that respects the labels cannot therefore transform the molecule into its mirror image. The two forms are called enantiomers. If instead two of the four groups are equal, the plane that contains the other two and the midpoint of the two equal groups is a plane of symmetry, and the molecule is achiral.

Gisella asks why the distinction matters. Ornella answers that in a living organism molecules meet other molecules that are chiral in their turn, as a hand meets a glove, and the two enantiomers of a substance may have different effects. The geometry of the determinant, born to count oriented volumes, decides whether a substance exists in one or in two forms.

## What remains {#bilancio}

The faces of a crystal follow the planes of the lattice, and a lattice admits only rotations of order 1, 2, 3, 4 and 6, because the trace of the matrix of the rotation must be an integer. The group of gypsum has four elements, and its orbits gather the faces into equal families. Since it contains symmetries of determinant $-1$, gypsum is achiral; quartz, with rotations alone, exists in two mirror-image forms. The same criterion, applied to a carbon with four different groups, distinguishes two enantiomers.

## Check questions {#controllo}

::: esercizio An impossible rotation [base]
Show that a rotation by 72 degrees cannot be a symmetry of a lattice.
>>> soluzione
We have $2\cos72^\circ\approx0.618$, which is not an integer. The trace of the rotation in the basis of the lattice would be $1+0.618$, while it must be an integer.
:::

::: esercizio The table of gypsum [base]
Check with coordinates that $rm=i$ and that $mm=e$.
>>> soluzione
$m(x,y,z)=(x,y,-z)$ and then $r(x,y,-z)=(-x,-y,-z)=i(x,y,z)$. Applying $m$ twice we return to $(x,y,z)$.
:::

::: esercizio An orbit of faces [medio]
In the group of gypsum, a face is preserved by the rotation $r$ and by no other element different from the identity. How many faces does its orbit contain? And a face preserved by all four elements?
>>> soluzione
The stabiliser has two elements, so the orbit contains $4/2=2$ of them. A face preserved by all the elements would have orbit $4/4=1$: it would have to be sent to itself by the inversion too, which takes every face to the opposite face, so a flat face of a bounded crystal cannot have this stabiliser.
:::
