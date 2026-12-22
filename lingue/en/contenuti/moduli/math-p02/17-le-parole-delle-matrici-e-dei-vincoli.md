---
id: m17
titolo: The words of matrices and constraints
sottotitolo: A reasoned glossary of the terms met in the modules of the planet, from units to robust choices, with the definition of each term, an example taken from the modules and the most frequent misunderstanding
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: quantities, units and scales; vectors and linear combinations; bases and linear independence; elimination and matrices; determinant as an area factor; null space and solution set; rank; eigenvectors and eigenvalues; singular value decomposition; principal components; feasible regions and convexity; linear programming and certificates; norms and distances; median and mean as optimal choices; least squares and orthogonal projection; interval arithmetic and robust choices
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs from “Numeri, unità e coordinate” to “Una scelta che resiste all’incertezza”
---
At the end of the path Fosca Benvenuti had filled a notebook with terms, each with the unit of measurement that went with it written beside it, because this was the question she had always asked. Romilda Ferracuti helped her to turn it into thirty entries for the school of the colony {{colonia}}. Each entry gives a definition, an example taken from the places visited and, where needed, the most common misunderstanding.

## How the entries are ordered {#ordine}

The entries follow the order of the path. The first group concerns quantities and vectors, the second systems and transformations, the third the directions that a transformation favours and the layers of an image. The fourth group collects the words of constraints and optima, the fifth those of errors and uncertainty. In each group we go from the more general ideas to the more technical ones.

## Quantities and vectors {#vettori}

**Quantity.** A number accompanied by a unit, such as 2 L or 50 g/L. Changing the unit changes the number, while the quantity stays the same. Before adding two terms, check that they have the same unit.

**Scale.** The choice of the unit in which a coordinate is expressed. A Euclidean distance between quantities of different types depends on the scales: the station nearest to the Vali outpost changed when passing from pascals to bars.

**Vector.** A column of numbers that describes several quantities together, such as the content of nitrogen, phosphorus and potassium of a bottle. Vectors are added coordinate by coordinate and multiplied by a number.

**Linear combination.** A sum of vectors each multiplied by a number. Pouring litres of three bottles forms a linear combination of their vectors; a linear system asks which coefficients produce the constant term.

**Linear independence.** The property of a family of vectors for which the only combination that gives the zero vector has all its coefficients zero. Two vectors of the plane are independent when they are not parallel, that is when their determinant is different from zero.

**Basis.** An independent family whose combinations reach all the vectors of the space. Every vector then has a single expression in the basis. A crystal lattice admits different bases, linked by integer matrices with determinant plus or minus 1.

## Systems and transformations {#sistemi}

**Matrix.** A rectangular table of numbers. Its columns indicate where the transformation sends the basis vectors, like the responses of the Marlo station’s camera to the two pure lamps.

**Elimination.** The procedure that subtracts multiples of one equation from the others until a single unknown is left, and then climbs back up. Every step is reversible, so the set of solutions stays the same.

**Determinant.** For a matrix with rows $(a,b)$ and $(c,d)$, the number $ad-bc$. Its absolute value is the factor by which the transformation multiplies areas. When it is close to zero, inverting the matrix amplifies errors.

**Linear transformation.** A rule that sends the sum of two vectors to the sum of the images and a multiple to the multiple of the image, like the shadow of a stick on the ground. It is described by a matrix.

**Kernel.** The set of the vectors that the transformation sends to the zero vector, like the sticks parallel to the rays or the recipe “minus one litre of A and of C, plus one of D”. All the solutions of a system are a particular solution plus an element of the kernel.

**Rank.** The maximum number of independent columns of a matrix. With $n$ unknowns and rank $r$, the set of solutions, when it exists, has $n-r$ free directions.

## Directions and layers {#direzioni}

**Eigenvector.** A non-zero vector that the transformation sends to a multiple of itself. In the basis of the eigenvectors a transformation acts separately on each direction. The misunderstanding is to forget the exclusion of the zero vector.

**Eigenvalue.** The factor $\lambda$ for which $Av=\lambda v$. In the repeated average of the readings the eigenvalue 1 explained the limit, the one equal to $-\tfrac12$ the oscillation that died away.

**Symmetric matrix.** A matrix equal to its transpose. Its eigenvectors with different eigenvalues are perpendicular, and the matrix $X^{T}X$ of a cloud of data is always symmetric.

**Singular values.** The positive numbers $\sigma_1\ge\sigma_2\ge\dots$ that measure the importance of the layers of rank 1 into which a matrix is decomposed. They are always positive: a negative sign moves into one of the profiles.

**Approximation of rank $k$.** The sum of the first $k$ layers of the singular value decomposition. It is the best matrix of rank $k$ in the Frobenius norm, with error equal to the square root of the sum of the squares of the discarded singular values.

**Principal components.** The directions of maximum spread of a centred cloud of data, given by the eigenvectors of $X^{T}X$. They depend on the units: the wake of the Caora wreck pointed north if one coordinate was written in decimetres.

## Constraints and optima {#vincoli}

**Half-plane.** The set of the points that satisfy a linear inequality, such as $2x+y\le10$. It is the part of the plane on one side of a line, the line included.

**Admissible region.** The intersection of the half-planes defined by the constraints: the set of the possible choices. In the greenhouses of Ismo it was a polygon with five vertices.

**Convexity.** The property of a set that contains the segment between any two of its points. Every half-plane is convex, and so is every intersection of convex sets; a fixed cost, instead, may break the convexity of the advantageous choices.

**Optimal vertex.** The vertex of the admissible region at which a linear objective reaches its maximum or minimum. The level lines of the objective touch the region for the last time at a vertex.

**Certificate.** A combination of the constraints with non-negative multipliers that gives a bound on the objective valid for every admissible choice. When the bound coincides with the value of a choice, it proves that the choice is optimal; it is checked with a few multiplications.

**Marginal price.** The multiplier of a constraint in the best certificate: it says by how much the optimum would change if the resource increased by one unit. In the Marora mine one more cubic metre of water cost 2.4 units.

## Errors and uncertainty {#errori}

**Norm.** A measure of the length of a vector, positive, proportional and with the triangle inequality. The Euclidean norm, that of the sum of the absolute values and that of the maximum answer to different movements.

**Median.** The central value of the ordered data, or any point between the two central ones if the data are even in number. It minimises the sum of the distances and resists anomalous data.

**Least squares.** The criterion that chooses the parameters of a model by minimising the sum of the squares of the deviations. The best prediction is the perpendicular projection of the measurements on the set of the predictions of the model.

**Residual.** The vector of the deviations between measurements and predictions. In least squares it is perpendicular to the columns of the model; a systematic pattern of its signs indicates a wrong model.

**Interval of uncertainty.** An interval that certainly contains the true value of a measurement, without assigning probabilities to its points. Sums and products are calculated from the ends; a repeated quantity widens the result.

**Robust choice.** A decision that respects the constraints for every admissible value of the uncertain data, that is in the worst case. The protected plan of the Dulo station cost one point out of 24 with respect to the nominal one.

## To check the entries {#verifica}

::: esercizio Two entries compared [base]
Explain with an example the difference between a certificate and an optimal vertex.
>>> soluzione
In the greenhouses of Ismo the optimal vertex was $(1.5;5.5)$, with value 26.5: it is the choice. The certificate, 2.5 times the surface constraint plus 0.5 times the work one, proves that no choice exceeds 26.5: it is the proof.
:::

::: esercizio Which entry explains [base]
A system with determinant 0.01 gives solutions that change a great deal for small errors in the data. Which entries of the glossary explain the phenomenon?
>>> soluzione
“Determinant”, which measures the area factor and becomes small for almost parallel columns, and “Linear independence”, because the columns are almost dependent.
:::
