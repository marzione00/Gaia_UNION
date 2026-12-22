---
id: m15
titolo: The lattice of the Corbe crystals
sottotitolo: The giant gypsum crystals grow following a lattice of atoms, and mineralogy describes it with three vectors; the integer combinations that form the lattice, the area and the volume of the cell calculated with the determinant, two different bases for the same lattice and the density of gypsum obtained from the dimensions of the cell
tipo: ponte
livello: applica
minuti: 35
luogo: raro:cristalli
concetti: vectors and linear combinations; bases and linear independence; determinant as an area factor; linear transformations of the plane; quantities, units and scales
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Le colonne indicano dove vanno i vettori”, “L’area spiega il determinante” and “Una griglia può essere deformata senza essere spezzata”; for the cell of gypsum, the data of Webmineral (a = 5.68 Å, b = 15.18 Å, c = 6.29 Å, β = 113.83°) and the determination by Cole and Lancucki (1974, a = 5.670 Å, b = 15.201 Å, c = 6.533 Å, β = 118.60°)
---
## Prisms in an open cavity {#prismi}

At the Crystalli Corbe erosion has cut into the side of a hill and exposed a cavity lined with gypsum prisms, the longest of which reach ten metres. They grew over a very long time, immersed in water rich in calcium sulphate at an almost constant temperature. Now, in the open, in the freezing and almost absent air, they wear away very slowly. Their faces are flat, and every crystal is longer in one direction than in the others. Brunella Zanardelli explains to the class of the colony {{colonia}} that the outer shape reveals an inner order: the atoms of gypsum are arranged in a lattice that repeats itself identically in three directions.

## A lattice of integer combinations {#reticolo}

Romilda Ferracuti translates the idea into the language of vectors. A lattice is described by three vectors $\vec a$, $\vec b$ and $\vec c$, which start from one point and indicate the three directions of repetition. The points of the lattice are all the combinations $n_1\vec a+n_2\vec b+n_3\vec c$ with integer coefficients: every point is reached with a whole number of steps along each vector. The three vectors must be independent, otherwise the lattice would be flat. The parallelepiped built on the three vectors is called the unit cell, and the crystal is a stack of identical cells, like a wall of bricks.

Fosca Benvenuti notes the difference from the linear combinations of the previous modules: there the coefficients were any real numbers, and the combinations filled the whole space; here they are integers, and the combinations form a set of isolated points, regularly spaced.

## The cell of gypsum {#cella}

Gypsum belongs to the monoclinic system. The vector $\vec b$ is perpendicular to the other two, while $\vec a$ and $\vec c$ form between them an angle $\beta$ that is not a right angle. The tables of mineralogy give for the cell of gypsum $a=5.68$ Å, $b=15.18$ Å, $c=6.29$ Å and $\beta=113.83°$, where one ångström, symbol Å, is $10^{-10}$ m. Fosca checks the units: all the lengths are on the same scale, and an angle has no unit.

For the area of the face built on $\vec a$ and $\vec c$, the class puts $\vec a$ along the first axis, $\vec a=(5.68;\,0)$, and writes $\vec c$ with its components, $\vec c=(c\cos\beta;\,c\sin\beta)\approx(-2.54;\,5.75)$. The area of the parallelogram is the absolute value of the determinant:
$$\left|5.68\cdot5.75-0\cdot(-2.54)\right|=a\,c\sin\beta\approx32.68\ \text{Å}^2.$$
Since $\vec b$ is perpendicular to that face, the volume of the cell is the area times the length of $\vec b$: about $32.68\cdot15.18\approx496$ Å³.

## A slanting cell {#taglio}

Romilda points out that the monoclinic cell is a rectangular parallelepiped deformed by a shear: we start from a cell with right angles and make each layer parallel to $\vec a$ slide by an amount proportional to its height. In the course book the class had seen that a shear preserves areas, because its matrix has determinant 1. The volume of the cell therefore depends on the base and on the height, while the slant in itself is irrelevant: two cells with the same base and the same height have the same volume, however they are inclined.

## Two bases for the same lattice {#basi}

Fosca has found in another source different data for the same mineral: $a=5.670$ Å, $b=15.201$ Å, $c=6.533$ Å and $\beta=118.60°$. The length of $\vec c$ and the angle $\beta$ have changed more than errors of measurement can explain. Who is right?

Romilda answers that both sources are right: they chose different bases for the same lattice. In the plane of $\vec a$ and $\vec c$, the vector $\vec c\,'=-(\vec a+\vec c)$ is a vector of the lattice too, because it is an integer combination. The class works out its components, about $(-3.14;\,-5.75)$: its length is about 6.55 Å and its angle with $\vec a$ about 118.6°, as in the second source. The pairs $(\vec a,\vec c)$ and $(\vec a,\vec c\,')$ generate exactly the same points, because each is obtained from the other with integer coefficients.

The determinant explains why the cells have the same volume. The passage from the first basis to the second has a matrix with columns $(1;0)$ and $(-1;-1)$, and determinant $-1$: the area is multiplied by $|-1|=1$. With the data of the second source, indeed, $a\,c\sin\beta\approx32.52$ Å² and the volume is about 494 Å³, almost equal to the previous one; the small difference comes from the measurements. A change of basis with integer coefficients and determinant equal to plus or minus 1 is the only one that preserves the lattice, because its inverse has integer coefficients again.

## The faces and the planes of the lattice {#facce}

Fosca asks why the faces of the crystals are flat. Brunella answers that a crystal grows by adding atoms layer after layer, and the layers follow the planes of the lattice, those that contain many points. In the plane of the vectors $\vec a$ and $\vec c$, a line of the lattice passes through infinitely many regularly spaced points; the lines densest in points correspond to the most frequent faces in crystals. Romilda connects the observation to bases: every pair of vectors of the lattice that forms a basis identifies a family of parallel rows, and choosing a different basis means looking at the lattice along different rows, without changing the points.

## Density from the lattice {#densita}

Brunella adds a link with laboratory measurements. Each cell contains four units of gypsum, $\text{CaSO}_4\cdot2\text{H}_2\text{O}$, and a mole of gypsum has a mass of about 172.17 g. The mass of a cell is therefore $4\cdot172.17/(6.022\cdot10^{23})$ grams, and its volume, about 496 Å³, is $4.96\cdot10^{-22}$ cm³. The ratio gives a density of about 2.31 g/cm³, precisely the one measured by weighing the crystals. Fosca notes that density, a quantity that is measured with a balance, is obtained from a determinant calculated on the dimensions of a cell whose side measures about a millionth of a millimetre.

## What remains {#bilancio}

A crystal lattice is the set of the integer combinations of three independent vectors, and the unit cell is the parallelepiped built on them. The area and the volume of the cell are calculated with the determinant, which for a monoclinic cell gives $a\,c\sin\beta$ multiplied by $b$. The same lattice admits different bases, linked by integer matrices with determinant plus or minus 1, which preserve the volume of the cell. From the volume of the cell and the mass of the units it contains the density of the mineral is obtained. Brunella closes the notebook of the samples with a note: the faces of the Corbe crystals are planes of the lattice, and their angles can be compared with those calculated from the cell.

## Check questions {#controllo}

::: esercizio An orthorhombic cell [medio]
A cell with three perpendicular vectors has sides of 4.0 Å, 5.0 Å and 6.0 Å. Work out the volume, and the volume of a cell with the same sides but with an angle of 120° between the first two vectors.
>>> soluzione
With right angles, $4\cdot5\cdot6=120$ Å³. With 120°, the area of the base becomes $4\cdot5\cdot\sin120°\approx17.3$ Å², and the volume about $17.3\cdot6\approx104$ Å³.
:::

::: esercizio A basis that does not work [medio]
In the plane, does the pair $\vec a$, $2\vec c$ generate the same lattice as $\vec a$, $\vec c$? Use the determinant.
>>> soluzione
The matrix of the change has columns $(1;0)$ and $(0;2)$, with determinant 2: the area of the cell doubles, and the points with an odd number of steps along $\vec c$ are not reached. The lattice generated is different, and sparser.
:::

::: esercizio The number of cells [medio]
How many unit cells of gypsum, with a volume of about 496 Å³, does one cubic centimetre of crystal contain?
>>> soluzione
One cubic centimetre is $10^{24}$ Å³, so it contains about $10^{24}/496\approx2.0\cdot10^{21}$ cells.
:::
