---
id: m17
titolo: The words of zeros
sottotitolo: Reasoned glossary of the terms met in the modules of the planet, from the zero of a polynomial to the rational inequality, with the definition of each term, a short example and the most frequent mistake
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: zeros of a polynomial; remainder theorem; Ruffini's rule; factorisation and zeros; multiplicity of a zero; sign change and parity of the multiplicity; reconstructing a polynomial from its zeros; leading term and far behaviour; rational root test; irreducible quadratic factors; fundamental theorem of algebra; biquadratics and substitution; Descartes' rule of signs; sign table; polynomial inequalities; algebraic fractions and domain; cancellations and excluded points; rational inequalities; qualitative graph of a polynomial
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraphs from “Multiplicity and change of sign” to “Worked exercises”; chapters “Algebra” and “Inequalities”
---
Over the year Ilde Vaccari has collected the words that she needed to read a polynomial, from the harbour floor to the greenhouses to be reopened, and Graziella Ingrassia has put them in order in thirty entries for the school of {{colonia}}. Every entry has a definition, an example taken from the modules and, where needed, the error to avoid.

## How the entries are ordered {#ordine}

The entries go from zeros to fractions. The first group concerns zeros and division, the second multiplicity and sign, the third rational roots and the factors that remain. The fourth group gathers the criteria and the transformations that help to count and find the roots, the fifth algebraic fractions and inequalities. Every group contains six entries.

## Zeros and division {#zeri}

**Zero of a polynomial.** A number $r$ such that $P(r)=0$. On the harbour floor the zeros are the points at which the floor reaches the water level. A polynomial of degree $n\ge1$ has at most $n$ of them, counted with multiplicity.

**Remainder theorem.** Dividing $P(x)$ by $x-r$, what is left over is the number $P(r)$. It follows that $r$ is a zero if and only if $x-r$ divides $P(x)$.

**Ruffini’s rule.** The procedure that divides a polynomial by $x-r$ using only the coefficients: the first is brought down, then we multiply by $r$ and add to the next. The last number is the remainder, the others are the coefficients of the quotient. The zero coefficients must be written, otherwise the quotient comes out wrong.

**Linear factor.** A first-degree factor, $x-r$, which corresponds to the zero $r$. Factorising a polynomial into linear factors means finding all its real zeros.

**Quotient.** The polynomial $Q(x)$ such that $P(x)=(x-r)\,Q(x)+P(r)$; it has degree one lower than that of $P$. After one zero has been found, the others are the zeros of the quotient.

**Identity principle.** Two polynomials of degree at most $n$ that coincide at $n+1$ distinct points are equal. Through $n+1$ data with distinct abscissas there passes at most one polynomial of degree not higher than $n$, and unique does not mean suitable for describing a phenomenon outside the data.

## Multiplicity and sign {#molteplicita}

**Multiplicity.** The number $m$ of times that the factor $x-a$ appears: $P(x)=(x-a)^m\,Q(x)$ with $Q(a)\neq0$. Without the condition $Q(a)\neq0$ we risk counting the factor fewer times than it really appears.

**Simple zero.** A zero of multiplicity 1, where the graph crosses the axis and the sign changes. In the river flood, the instants 8 and 12 at which the water begins and stops overflowing.

**Double zero.** A zero of multiplicity 2, where the graph touches the axis and returns on the same side. The sandbar just at the surface, or the water that reaches the top of the embankment without exceeding it.

**Sign table.** The scheme that gives, interval by interval between the zeros, the sign of each factor and that of the product. The sign changes at every zero of odd multiplicity and stays the same at every zero of even multiplicity.

**Leading term.** The monomial of highest degree, which decides the sign and the growth of the polynomial for large $|x|$. Outside the interval of the data, a polynomial model is governed by this term, often absurdly.

**Qualitative graph.** The drawing that shows the zeros, their type of crossing and the behaviour at the ends, without the exact values. It is enough to solve an inequality; to find a maximum other calculations are needed.

## Rational roots and factors {#razionali}

**Rational root criterion.** For a polynomial with integer coefficients, a rational root $p/q$ in lowest terms has $p$ a divisor of the constant term and $q$ a divisor of the leading coefficient. It narrows the search, and may find nothing even when irrational roots exist.

**Rational candidate.** Each fraction admitted by the criterion, positive or negative. Forgetting the denominators, as in the notebook under the landslide, makes us lose roots such as $\tfrac12$.

**Irreducible quadratic factor.** A second-degree factor with real coefficients and negative discriminant, without real zeros, such as $x^2+1$ or $x^2+6x+20$. In the sign table it has a constant sign.

**Discriminant.** For $ax^2+bx+c$, the number $\Delta=b^2-4ac$: positive with two distinct real roots, zero with a double root, negative without real roots.

**Fundamental theorem of algebra.** Every polynomial of degree $n\ge1$ has exactly $n$ complex roots, counted with multiplicity. It guarantees the existence of the roots and is silent on the way to calculate them.

**Conjugate roots.** For a polynomial with real coefficients, the non-real roots appear in conjugate pairs, and every pair gives a real quadratic factor. A polynomial of odd degree therefore has at least one real root.

## Criteria and transformations {#criteri}

**Descartes’ rule of signs.** The number of positive roots, counted with multiplicity, is equal to the number of changes of sign of the non-zero coefficients or less than it by an even number. For the negative roots it is applied to $P(-x)$. It gives possibilities, which a calculation must decide between.

**Change of sign.** The passage from one non-zero coefficient to the next with opposite sign. In the flows of a project, two changes mean that two internal rates of return may exist.

**Biquadratic.** A fourth-degree polynomial with even powers alone, such as $x^4-5x^2+4$. Its graph is symmetric with respect to the vertical axis.

**Substitution.** The change of variable that simplifies a polynomial, such as $u=x^2$ for a biquadratic, remembering the condition $u\ge0$ when we go back to the original variable.

**Successive differences.** The differences between consecutive values of a table with constant step, then the differences of the differences. For a polynomial of degree $n$ the differences of order $n$ are constant, and reveal the degree from the data.

**Horner’s scheme.** The name by which Ruffini’s scheme is known in English-speaking countries, used to evaluate a polynomial of degree $n$ with $n$ multiplications and $n$ additions.

## Fractions and inequalities {#frazioni}

**Algebraic fraction.** A quotient of two polynomials, with a non-zero denominator. Factorising it brings out zeros and forbidden points.

**Domain.** The set of the values of the variable for which an expression is defined; for an algebraic fraction, all the numbers that do not make the denominator zero. It must be written before simplifying.

**Excluded point.** A value that does not belong to the domain. The graph of $\tfrac{x^2-1}{x-1}$ is the line $y=x+1$ without the point $(1;2)$, and the equation $\tfrac{x^2-1}{x-1}=2$ has no solutions.

**Cancellation.** The simplification of a factor common to numerator and denominator, permitted on the domain. It changes the apparent multiplicity of the zeros, and leaves the excluded points.

**Polynomial inequality.** An inequality between polynomials, which is solved by bringing everything to one side, factorising and studying the sign. We do not divide by a factor of unknown sign, and in non-strict inequalities we add the zeros, even the isolated ones.

**Rational inequality.** An inequality with algebraic fractions, solved with the sign table of numerator and denominator. The zeros of the numerator are included if they belong to the domain; those of the denominator always remain excluded.

## To check the entries {#verifica}

::: esercizio Multiplicity and sign [base]
For $P(x)=(x+2)^2(x-3)$ find the zeros with their multiplicity and solve $P(x)<0$.
>>> soluzione
Double zero $-2$, simple zero 3. For $x\neq-2$ the sign is that of $x-3$: negative for $x<3$. Solution $(-\infty;-2)\cup(-2;3)$.
:::

::: esercizio Candidates and factorisation [base]
List the rational candidates of $x^3-7x+6$ and factorise the polynomial.
>>> soluzione
Candidates $\pm1,\pm2,\pm3,\pm6$. $P(1)=0$; Ruffini with 1, 0, $-7$, 6 gives the quotient $x^2+x-6=(x+3)(x-2)$. Factorisation $(x-1)(x-2)(x+3)$.
:::
