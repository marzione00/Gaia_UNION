---
id: m17
titolo: The words of the new number systems
sottotitolo: A reasoned glossary of the terms met in the modules of the planet, from the continued fraction to the Newton step, with the meaning of each term, an example taken from the places visited and the most frequent misunderstanding
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: continued fractions and convergents; Pell's equation and descent; quadratic fields and norm; straightedge-and-compass constructions; degree of an extension and the tower law; impossibility of doubling the cube; Vieta's relations; automorphisms of a field; minimal polynomial and algebraic conjugates; Galois group and solvability by radicals; Gaussian integers and units; Euclidean division and Euclid's algorithm; unique factorisation and Wilson's theorem; sums of two squares; p-adic valuation and distance; p-adic integers and completeness; Hensel lifting; Newton's method in two distances
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraphs from “Una frazione che contiene la propria coda” to “La correzione di Newton attraverso due distanze”
---
Along the path Kesiro kept a notebook in which, beside every new term, he noted what would happen if a rule were changed. Ermelinda Saporiti helped him draw from it thirty entries for the school of the colony {{colonia}}. Every entry explains the meaning of the term, illustrates it with an example taken from the places of the planet and, when needed, points out the most widespread misunderstanding.

## How the entries are ordered {#ordine}

The entries follow the order in which the terms appear in the chapters. The first group gathers the words of rational approximations, the second those of fields and constructions, the third those of the symmetries of roots. The fourth concerns the lattice of the Gaussian integers, the fifth the $p$-adic distances. In every group we start from the simplest notions and arrive at those that use them.

## Fractions and approximations {#frazioni}

**Continued fraction.** A nested expression in which every denominator is an integer plus a new fraction. For $\sqrt2$ the denominators are all 2. An infinite continued fraction indicates the limit of the finite fractions obtained by truncating it; the dots alone do not give it a value.

**Convergent.** One of the fractions obtained by truncating a continued fraction, such as $7/5$, $17/12$ and $41/29$ for the square root of two. The tie rods of the Tose mine were cut on these numbers. A convergent approximates with an error of less than $1/q^2$, and the convergents alternate above and below the value.

**Pell’s equation.** The equation $x^2-Ny^2=1$ in integers, with $N$ positive and not a square. For $N=2$ the positive solutions are $(3,2)$, $(17,12)$, $(99,70)$, … The name is a historical error: it was given by Euler, attributing to John Pell a method of Brouncker’s.

**Descent.** An argument that from every solution with a certain positive integer size builds another that is smaller, down to an initial case. It showed that every solution of Pell’s equation is a power of $3+2\sqrt2$. It works with the natural numbers; among fractions a descent may go on for ever.

**Norm.** The product of an element and its conjugate: $a^2-2b^2$ in $\mathbb Q(\sqrt2)$, $a^2+b^2$ in the Gaussian integers. It is multiplicative. In the field of the square root of two it may be negative: the name indicates an algebraic property, and only for the Gaussian integers does it coincide with the square of a distance.

**Unit.** An element whose inverse has integer coefficients. In $\mathbb Z[\sqrt2]$ the units are the elements of norm $\pm1$, such as $1+\sqrt2$; in the Gaussian integers they are only $1$, $-1$, $i$ and $-i$. An element invertible in the field may stay outside the units, like $3+\sqrt2$, whose inverse is $(3-\sqrt2)/7$.

## Fields and constructions {#campi}

**Field.** A set of numbers in which sum, difference, product and division by an element different from zero never lead outside the set. The rational numbers, the real numbers and $\mathbb Q(\sqrt2)$ are fields; the integers and the Gaussian integers are not, because $1/2$ is missing.

**Quadratic field.** The field of the numbers $a+b\sqrt d$ with $a$, $b$ rational, where $d$ is not a square. The expression is unique, and the inverse is obtained by multiplying by the conjugate. The frames of the Vasol greenhouses live in $\mathbb Q(\sqrt2)$ and in $\mathbb Q(\sqrt3)$.

**Constructible number.** A length obtainable from the unit segment with a finite number of moves of unmarked straightedge and compass. Square roots are constructed with a semicircle; cube roots, in general, are not. A different instrument, such as the graduated compass of the Duse observatory, changes the set of lengths that can be obtained.

**Degree of an extension.** The number of elements of a basis of a field over a smaller field. $\mathbb Q(\sqrt2,\sqrt3)$ has degree 4 over the rational numbers, with basis $1,\sqrt2,\sqrt3,\sqrt6$. The degree of an algebraic number is the degree of the field that it generates.

**Tower law.** For fields $K\subseteq L\subseteq M$, the degree of $M$ over $K$ is the product of the intermediate degrees. It follows that a constructible length has a degree that is a power of 2, and that the edge of the double cube, which has degree 3, stays outside the constructions with straightedge and compass.

**Minimal polynomial.** The monic polynomial with rational coefficients of lowest degree that vanishes at an algebraic number. For $\sqrt[3]2$ it is $x^3-2$, for $\sqrt2+\sqrt3$ it is $x^4-10x^2+1$. It is irreducible: if it could be factorised, one of the factors would already vanish at the number.

## Symmetries of roots {#simmetrie}

**Viète’s relations.** The formulas that express the coefficients of a monic polynomial through sums of products of the roots. The roots 1, 2 and 3 give $x^3-6x^2+11x-6$. The coefficients are symmetrical: they remember the roots and forget their order.

**Automorphism.** A one-to-one correspondence of a field with itself that respects sums and products. The conjugation $a+b\sqrt2\mapsto a-b\sqrt2$ is an automorphism, like the substitution that the trunks of Sarin illustrate. The exchange of $\sqrt2$ with $\sqrt3$ is not one, because it turns $(\sqrt2)^2=2$ into a false equality.

**Algebraic conjugates.** The roots of the minimal polynomial of a number. The conjugates of $\sqrt2+\sqrt3$ are four, obtained by changing the signs of the two roots. The word extends quadratic conjugation; a number may have many conjugates, as many as its degree.

**Splitting field.** The smallest field that contains the rational numbers and all the complex roots of a polynomial. For $(x^2-2)(x^2-3)$ it is $\mathbb Q(\sqrt2,\sqrt3)$. A number is constructible exactly when the splitting field of its minimal polynomial has a degree that is a power of 2.

**Galois group.** The set of the automorphisms of the splitting field that fix the rational numbers, with composition. It permutes the roots respecting every rational relation. For $(x^2-2)(x^2-3)$ it has four elements, many fewer than the 24 permutations of four objects.

**Solvable group.** A group that breaks up into a finite chain of subgroups, each normal in the previous one, with commutative quotients. A polynomial is solved by radicals exactly when its Galois group is solvable. For $x^5-x-1$ it is not, and no formula by radicals gives its roots.

## The Gaussian lattice {#gaussiani}

**Gaussian integer.** A complex number $a+bi$ with $a$ and $b$ integers: a point of the square lattice, like the nozzles of the greenhouses or the pegs of the Alnor crater. The norm $a^2+b^2$ is the square of the distance from the origin.

**Associates.** Two Gaussian integers that differ by a unit factor, that is by a rotation by a multiple of a quarter turn. $2-i$ and $1+2i$ are associates, $2+i$ and $2-i$ are not, although they have the same norm.

**Division with remainder in the lattice.** Given $\alpha$ and $\beta\ne0$, the coordinates of the complex quotient are rounded and a remainder is obtained with a norm at most half of that of $\beta$. It makes Euclid’s algorithm and Bézout’s relation possible. Among the numbers $a+b\sqrt{-5}$ rounding does not guarantee a smaller remainder.

**Irreducible element.** An element different from zero and from the units that factorises only with a unit factor. 3 is irreducible in the Gaussian integers, 5 is not, because $5=(2+i)(2-i)$. The word “prime” depends on the environment in which the factors are sought.

**Wilson’s theorem.** For every prime $p$, $(p-1)!\equiv-1\pmod p$. For a prime of the form $4k+1$ it gives an integer $t$ with $t^2\equiv-1$: for 13 we find $t=5$, and Euclid’s algorithm between 13 and $5+i$ gives $13=2^2+3^2$.

**Sum of two squares.** A positive integer is a sum of two squares exactly when every prime of the form $4k+3$ appears with an even exponent. 65 is one in two ways, 75 is not. On the mesa of the Cael outpost there are no two pegs $\sqrt{75}$ metres apart.

## p-adic distances {#padici}

**p-adic valuation.** The exponent $v_p(x)$ of the prime $p$ in a non-zero rational number, positive in the numerator and negative in the denominator. From it the absolute value $|x|_p=p^{-v_p(x)}$ is defined: a number is small when it is divisible by a high power of $p$.

**Ultrametric inequality.** The property $|x+y|_p\le\max(|x|_p,|y|_p)$, stronger than the triangle inequality. In every triangle the two longest sides are equal, and every point of a ball is a centre of it. It should not be drawn with Euclidean intuition.

**p-adic integer.** A sequence of remainders modulo $p$, $p^2$, $p^3$, …, each compatible with the previous one, that is a choice of digits that becomes more precise starting from the lowest powers. The counter of the Rane probe, with sixteen binary digits, was a truncated 2-adic integer, and its 65535 stood for $-1$.

**Completeness.** The property of a space in which every Cauchy sequence converges to a point of the space. The $p$-adic numbers complete the rational numbers as the real numbers do, with another distance. In $\mathbb Q_2$ the sum $1+2+4+\dots$ converges to $-1$.

**Hensel lifting.** The construction of a $p$-adic root digit by digit, starting from a root modulo $p$ at which the derivative is not divisible by $p$. For $x^2=6$ among the 5-adic numbers it gives the remainders 1, 16, 16, 516. Without the condition on the derivative the continuations may be missing or multiply.

**Newton step.** The correction $x-f(x)/f'(x)$, which roughly doubles the correct digits at every step. In the real numbers it requires a starting point close to the root in the usual sense; in the $p$-adic numbers it requires an invertible derivative. For the inverse of 3, the same sequence 1, $-1$, $-5$, $-85$ diverges in the real numbers and converges among the 2-adic ones.

## To check the entries {#verifica}

::: esercizio Two entries compared [base]
Explain with an example the difference between an invertible element of $\mathbb Q(\sqrt2)$ and a unit of $\mathbb Z[\sqrt2]$.
>>> soluzione
$2+\sqrt2$ is invertible in the field, with inverse $(2-\sqrt2)/2$, which has fractional coefficients; its norm is 2, and so it is excluded from the units. $1+\sqrt2$, of norm $-1$, is a unit, with inverse $\sqrt2-1$.
:::

::: esercizio Which entry clears it up [base]
A classmate states that, since $\sqrt[3]2$ has fractions that approximate it with an error as small as we like, the cube can be doubled with straightedge and compass. Which entries of the glossary help us answer?
>>> soluzione
“Constructible number”, because the problem asks for an exact construction with a finite number of moves, and “Tower law”, because a constructible length has a degree that is a power of 2 while $\sqrt[3]2$ has degree 3. “Convergent” helps too: an approximation, however good, stays different from the exact value.
:::
