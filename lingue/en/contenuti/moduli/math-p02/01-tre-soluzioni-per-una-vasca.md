---
id: m01
titolo: Three solutions for one tank
sottotitolo: A basic chapter on linear systems, starting from the recipe of a nutrient solution for the greenhouses; the units in which numbers are written, vectors and their combinations, the elimination that preserves all the solutions, the determinant as an area, bases and the set of recipes when the bottles outnumber the nutrients
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: quantities, units and scales; elimination and matrices; vectors and linear combinations; bases and linear independence; determinant as an area factor; null space and solution set; rank
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Numeri, unità e coordinate”, “L’eliminazione conserva un intero insieme di soluzioni”, “Le colonne indicano dove vanno i vettori”, “L’area spiega il determinante” and “La forma dell’insieme delle soluzioni”; the bottles and their concentrations are invented
---
## A recipe to be found {#ricetta}

In the colony {{colonia}} the plants grow in tanks of enriched water, because outside the sealed modules there is no soil that can be cultivated. Every week the growers prepare the nutrient solution for a hundred-litre tank, adding three concentrated solutions kept in bottles. Bottle A contains, for each litre, 50 g of nitrogen and 20 g of potassium; bottle B 20 g of nitrogen and 20 g of phosphorus; bottle C 10 g of phosphorus and 40 g of potassium. The tank needs in all 120 g of nitrogen, 30 g of phosphorus and 80 g of potassium. How many litres of each bottle should be poured?

Romilda Ferracuti, the teacher, brings the problem to class, and Fosca Benvenuti at once asks the question she always asks: in which units are the numbers written? Romilda takes it seriously. A quantity is a number accompanied by a unit: 2 L and 2000 mL are the same quantity, written with different numbers. The equations of the recipe add grams to grams, and each term is a product of litres and grams per litre. If someone wrote the concentration of one bottle in grams per millilitre and that of another in grams per litre, the equations would still contain numbers, but they would add quantities written on different scales, and the recipe would be wrong by a factor of a thousand. Before writing a system it is therefore best to fix the units and to check that every term of an equation has the same one.

## The system and the vectors {#sistema}

With $x$, $y$ and $z$ litres of bottles A, B and C, nitrogen, phosphorus and potassium give three equations:
$$50x+20y=120,\qquad 20y+10z=30,\qquad 20x+40z=80.$$
Romilda proposes reading them in another way too. Each bottle is described by three numbers, the content of nitrogen, phosphorus and potassium per litre, which are written in a column and form a vector: $a=(50,0,20)$, $b=(20,20,0)$, $c=(0,10,40)$. The tank’s request is the vector $t=(120,30,80)$. Pouring $x$ litres of A, $y$ of B and $z$ of C means forming the linear combination $xa+yb+zc$, that is multiplying each vector by a number and adding coordinate by coordinate. The problem asks which coefficients produce $t$.

The two readings are equivalent. The rows of the system say what must happen to each nutrient; the columns say how each bottle contributes to all the nutrients together. The numbers of the system are collected in a rectangular table, the matrix, with one column for each bottle and one row for each nutrient; the constant terms form a last column, separated by a line.

## Elimination {#eliminazione}

To solve the system the class eliminates the unknowns one at a time. From the third equation two fifths of the first are subtracted, and $x$ disappears: $-8y+40z=32$ is left. To this two fifths of the second are added, and $y$ disappears: $44z=44$ is left, so $z=1$. Going back up, the second equation gives $20y=30-10=20$, that is $y=1$, and the first gives $50x=120-20=100$, that is $x=2$. The recipe is: two litres of bottle A, one litre of B, one litre of C. At the end of the elimination the matrix has only zeros below the main diagonal, a form called echelon form, and the climb from the last equation to the first is called back substitution. With many unknowns the procedure stays the same, and it is the one that computers carry out.

Fosca asks why it is legitimate to modify the equations in this way. Romilda answers that every step can be inverted: by adding back the multiples subtracted we find the original equations again. A triple that satisfies the original system therefore satisfies the transformed one, and vice versa. Elimination preserves the whole set of solutions, and this is why, when it arrives at a single triple, it proves that the solution is unique. The final check is made in any case on the original equations: $50\cdot2+20=120$, $20+10=30$, $40+40=80$.

## Two nutrients, one parallelogram {#determinante}

To see the geometry of the problem the class considers for a moment only two nutrients, nitrogen and potassium, and two bottles, A and C. In the plane of the two nutrients bottle A is the vector $(50,20)$, bottle C the vector $(0,40)$. The combinations $xa+zc$ with $x$ and $z$ between 0 and 1 fill a parallelogram with sides $a$ and $c$. Its area is $|50\cdot40-0\cdot20|=2000$.

The number $50\cdot40-0\cdot20$, with its sign, which distinguishes the order of the two sides, is the determinant of the matrix with columns $a$ and $c$. For a matrix with columns $(p,r)$ and $(q,s)$ the determinant is $ps-qr$, and its absolute value is the area of the parallelogram built on the columns. Romilda stresses what a determinant different from zero means: the two columns do not lie on one line, and every request of nitrogen and potassium is written in one and only one way as a combination of the two bottles, possibly with negative coefficients, meaningless in the kitchen and perfectly legitimate in algebra.

Fosca imagines a bottle E with 25 g of nitrogen and 10 g of potassium per litre, the same mixture as A diluted by half. The determinant of A and E is $50\cdot10-25\cdot20=0$: the parallelogram is flattened onto a segment. With A and E only the requests in which potassium is two fifths of nitrogen are obtained, and two different recipes may give the same mixture, for example one litre of A or two of E. When the determinant is zero, the transformation from litres to nutrients loses information.

## Bases and independence {#basi}

A family of vectors is called linearly independent when the only combination that produces the zero vector has all its coefficients equal to zero. A and E are not, because $a-2e=0$. Two vectors of the plane are independent exactly when they are not parallel, that is when their determinant is different from zero. A basis is an independent family whose combinations reach all the vectors of the space considered: every vector then has one and only one expression as a combination of the basis. Bottles A, B and C form a basis of the space of the three nutrients, and this is why every tank has a single recipe.

## Four bottles for three nutrients {#nucleo}

Lamberto Lucchesini, the technician who looks after the instruments of the greenhouses, tells that the store has received a fourth bottle, D, with 50 g of nitrogen, 10 of phosphorus and 60 of potassium per litre. Fosca notes that D is exactly A plus C: $d=a+c$. With four bottles and three nutrients there are four unknowns and three equations.

One solution is already known: two litres of A, one of B, one of C and none of D. The others are found by looking at the recipes that do not change the tank, that is the combinations of the four bottles that produce the zero vector. Since $a+c-d=0$, removing one litre of A and one of C and adding one litre of D leaves the nutrients unchanged. All the solutions are written
$$(x,y,z,w)=(2,1,1,0)+s\,(-1,0,-1,1),$$
as the number $s$ varies. The second vector describes the variations that are invisible in the tank, and the set of these variations is called the kernel of the transformation. Every solution is a particular solution plus an element of the kernel.

In algebra $s$ can be any number. In the greenhouse the litres must be positive or zero: $2-s\ge0$, $1-s\ge0$ and $s\ge0$ leave $s$ between 0 and 1. The possible recipes form a segment, from “two of A, one of B, one of C” to “one of A, one of B, one of D”. Lamberto chooses the second, because it uses less liquid from the bottles.

## The rank {#rango}

The maximum number of independent columns of a matrix is called its rank. The matrix with columns $a$, $b$, $c$ has rank 3: the three columns are independent. Columns $a$, $c$, $d$ instead have rank 2, because $d$ is obtained from the other two, and their combinations fill only a plane of the space of the nutrients. Romilda sums up the rule that connects the two facts: with four unknowns and columns of rank 3, the free directions in the set of solutions are $4-3=1$, like the single direction of the kernel found by Fosca.

## What remains {#bilancio}

A linear system is read by rows, one condition for each quantity, and by columns, one vector for each ingredient, and it asks which linear combinations of the vectors produce the constant term. Before writing it the units are fixed. Elimination is reversible and preserves the set of solutions. In the plane the determinant measures the area of the parallelogram built on the columns, and when it is zero the transformation loses information. The solutions are a particular solution plus the kernel, and the rank says how many directions are left free. Physical constraints, such as non-negative litres, cut the set of solutions.

## Check questions {#controllo}

::: esercizio Another tank [base]
With bottles A, B and C, which recipe gives 90 g of nitrogen, 60 g of phosphorus and 100 g of potassium?
>>> soluzione
The system is $50x+20y=90$, $20y+10z=60$, $20x+40z=100$. From the third two fifths of the first are subtracted and two fifths of the second are added: $44z=88$, so $z=2$, then $y=2$ and $x=1$. Check: $50+40=90$, $40+20=60$, $20+80=100$.
:::

::: esercizio The determinant of two bottles [base]
Work out the determinant of bottles A $(50,20)$ and B $(20,0)$ in the nitrogen and potassium plane. Are the two columns independent?
>>> soluzione
$50\cdot0-20\cdot20=-400$, different from zero: the columns are independent, and the area of the parallelogram is 400.
:::

::: esercizio The wrong units [base]
A grower writes the nitrogen concentration of bottle A as 0.05 instead of 50, because he reads it in grams per millilitre, and leaves the others in grams per litre. By how much would the contribution of A to the nitrogen be wrong?
>>> soluzione
By a factor of a thousand: 0.05 g/mL is equal to 50 g/L, and mixing the two scales multiplies the contribution of A by a thousandth if the litres stay in litres.
:::
