---
id: m17
titolo: The words of algebra
sottotitolo: [sottotitolo] Reasoned glossary of the terms met in the modules of the planet, from monomials to Ruffini’s rule, with the correct use of each and the mistake that most often goes with it
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: monomials and degree; like monomials and reduction; polynomials and degree; operations with monomials and polynomials; GCD and LCM of monomials; distributive property; notable products; Pascal's triangle and powers of a binomial; common factoring and factoring by grouping; factorising with notable products; quadratic trinomial; polynomial division; remainder theorem; Ruffini's rule; rational roots of a polynomial; algebraic fractions and domain; operations with algebraic fractions; zeros and multiplicity; zero-product property; identity and checking by expansion
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs from “Monomials and polynomials” to “Review and connections”; unit “Algebra” of the guided path
---
Ludovica Braghieri has prepared these entries for the school of {{colonia}}, collecting the words that Lucilla Arcangeli had underlined in the notebooks of the building site, of the mine and of the greenhouses. Each entry gives the definition, a short example and, where needed, the most frequent mistake.

## How the entries are ordered {#ordine}

The entries follow the work of a harbour designer: first the pieces with which expressions are built, then the products that combine them, then the factorisation that separates them again, then the division with its theorems, and finally the fractions and the principles that guarantee the checks. Each group collects six terms.

## [tit] The pieces {#pezzi}

**Monomial.** The product of a numerical coefficient and of powers of letters with natural exponents, such as $-3x^2y$; a number different from zero is a monomial of degree zero.

**Coefficient.** The numerical factor of a monomial; in $-3x^2y$ it is $-3$, and the sign is part of it.

**Degree.** In a monomial, the sum of the exponents of the letters, or the exponent of one chosen letter; in a polynomial, the highest degree among the non-zero terms. The zero polynomial is given no degree.

**Like monomials.** Monomials with the same literal part; they are added by adding the coefficients, as in $3x^2+5x^2=8x^2$, while $3x$ and $2y$ stay separate.

**Polynomial.** A sum of monomials, which after collecting like terms is usually written in descending powers of one letter.

**Constant term.** The term of a polynomial that contains no letters, equal to the value of the polynomial at zero.

## [tit] The products {#prodotti}

**Distributive property.** The rule $a(b+c)=ab+ac$; applied twice it gives the product of two polynomials, in which every term of the first multiplies every term of the second.

**Square of a binomial.** The identity $(a\pm b)^2=a^2\pm2ab+b^2$; forgetting the double product is the most widespread mistake in algebra.

**Sum times difference.** The identity $(a+b)(a-b)=a^2-b^2$, useful for factorising differences of squares and for working out in your head products such as $49\cdot51$.

**Cube of a binomial.** The identity $(a+b)^3=a^3+3a^2b+3ab^2+b^3$, from which that of the difference is obtained by replacing $b$ with $-b$.

**Pascal’s triangle.** The table of the coefficients of the powers of a binomial, in which every number inside is the sum of the two above it; in Italy it is known as Tartaglia’s triangle.

**Identity.** An equality between expressions that is true for every value of the letters; it is proved by expanding, or by checking a number of values equal to the degree plus one.

## [tit] Factorisation {#scomposizione}

**Factorisation.** Rewriting a polynomial as a product of polynomials of lower degree; it makes the zeros and the sign visible.

**Taking out a common factor.** Extracting the GCD of all the terms, as in $6x^3-9x^2=3x^2(2x-3)$; it is the first attempt in any factorisation.

**Factorising by grouping.** Taking out common factors from groups of terms, until a common bracket appears that can be taken out in its turn.

**Quadratic trinomial.** A polynomial $x^2+sx+p$ that factorises into $(x+u)(x+v)$ when there are two numbers $u$ and $v$ with sum $s$ and product $p$.

**False square.** The factor $a^2\pm ab+b^2$ that appears in the factorisation of the sum and of the difference of cubes; it has no real zeros.

**Irreducible polynomial.** A polynomial that cannot be factorised into factors of lower degree with coefficients in the set considered; $x^2-2$ is irreducible over the rationals and factorisable over the reals.

## [tit] Division and zeros {#divisione}

**Division with remainder.** The form $P=D\cdot Q+R$, with the remainder zero or of lower degree than the divisor; it exists and is unique for every non-zero divisor.

**Remainder theorem.** The remainder of the division of $P(x)$ by $x-a$ is $P(a)$.

**Ruffini’s theorem.** A polynomial is divisible by $x-a$ if and only if $P(a)=0$; it links the zeros to the factors of the first degree.

**Ruffini’s rule.** The scheme that divides a polynomial by $x-a$ working on the coefficients alone, all of them written down, including the zero ones; with the same operations it evaluates the polynomial at $a$.

**Zero of a polynomial.** A number that makes the polynomial zero; for polynomials with integer coefficients the rational zeros have a numerator that divides the constant term and a denominator that divides the leading coefficient.

**Multiplicity.** The number of times the factor $x-a$ appears in the factorisation; with odd multiplicity the polynomial changes sign as it crosses the zero, with even multiplicity it does not.

## [tit] Fractions and principles {#frazioni}

**Algebraic fraction.** The quotient of two polynomials, with the denominator different from the zero polynomial.

**Domain of a fraction.** The set of values that do not make the denominator zero; it is written before simplifying and stays the same afterwards.

**Simplification.** The cancellation of a factor common to the whole numerator and to the whole denominator; cancelling addends, as in $\frac{x+3}{x}$, is a mistake.

**Least common multiple.** The monomial or polynomial of lowest degree divisible by all those given; it is used as the common denominator for adding algebraic fractions.

**Zero product law.** A product is zero if and only if at least one of its factors is zero; it holds only when the right-hand side is zero.

**Identity principle for polynomials.** Two polynomials of degree at most $n$ that coincide at $n+1$ distinct points are equal; it justifies the numerical checks of identities and the applications to codes and to shared secrets.

## To check the entries {#verifica}

::: esercizio [blocco] Recognising the entries [base]
In $P(x)=(x-2)^2(x+1)$ state the zeros, their multiplicity and the constant term of the expanded polynomial, without expanding everything.
>>> soluzione
The zeros are 2, with multiplicity 2, and $-1$, with multiplicity 1. The constant term is the value at zero: $P(0)=(-2)^2\cdot1=4$. There is no need to expand the product, because the entry “constant term” says that it coincides with the value of the polynomial at zero; anyone who expands obtains $x^3-3x^2+4$ and the same constant term, with more work.
:::

::: esercizio [blocco] Simplifying with the domain [base]
Simplify $\frac{x^2-9}{x^2+3x}$, stating the domain.
>>> soluzione
The denominator is $x(x+3)$, zero for $x=0$ and $x=-3$: the domain excludes these two values. The numerator is $(x-3)(x+3)$. Cancelling the common factor $x+3$ we obtain $\frac{x-3}{x}$, with $x\neq0$ and $x\neq-3$: the second condition remains even though the factor $x+3$ has disappeared, because the domain is decided on the starting fraction.
:::
