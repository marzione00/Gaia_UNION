---
id: m18
titolo: Problems
sottotitolo: [sottotitolo] Fifteen problems on three levels, from collecting monomials to the special products, from factorisation to Ruffini’s rule, from algebraic fractions to the multiplicity of zeros, with a profile measured in this area of the planet
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: monomials and degree; like monomials and reduction; polynomials and degree; operations with monomials and polynomials; distributive property; notable products; common factoring and factoring by grouping; factorising with notable products; quadratic trinomial; polynomial division; remainder theorem; Ruffini's rule; rational roots of a polynomial; algebraic fractions and domain; operations with algebraic fractions; zeros and multiplicity; zero-product property; identity and checking by expansion
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs “Review and connections” and “Multiple-choice questions”; original problems written for this planet
c-dmax: 0.01*17.5^2
---
## The data {#dati}

One problem uses the model of the profile of the Scaturigo Rinmi, in the area of {{colonia}}: along a diameter, at a distance of $x$ metres from the western edge, the depth is about $0.01\,x(35-x)$ metres, for $0\le x\le35$. The other problems need no external data.

## How to check a result {#verifica}

In algebra every result carries its own check with it. A factorisation is checked by expanding the product; a quotient by Ruffini is checked by multiplying by the divisor and adding the remainder; a zero is checked by substituting it. A numerical check with a value such as 2 or 3, avoiding 0 and 1, almost always discovers a wrong sign or a forgotten double product; for an identity of degree $n$, $n+1$ distinct values prove it. For an algebraic fraction, the domain has to be written before simplifying and compared with the final answer.

## Basic level {#base}

::: esercizio [blocco] Collecting and classifying [base]
Simplify $4a^2b-3ab^2+2a^2b-ab^2$ and state its total degree.
>>> soluzione
The like terms are $4a^2b$ and $2a^2b$, which give $6a^2b$, and $-3ab^2$ and $-ab^2$, which give $-4ab^2$. The result is $6a^2b-4ab^2$, and each term has degree 3: the polynomial is of the third degree. Anyone who adds $a^2b$ to $ab^2$ treats as alike two monomials with different literal parts.
:::

::: esercizio [blocco] Two products [base]
Expand $(3x-2)(x+4)$ and $(2x+5)^2$.
>>> soluzione
$(3x-2)(x+4)=3x^2+12x-2x-8=3x^2+10x-8$. $(2x+5)^2=4x^2+20x+25$: the double product is $2\cdot2x\cdot5$. The check with $x=2$ gives $4\cdot6=24$ against $12+20-8=24$, and $81$ against $16+40+25=81$.
:::

::: esercizio [blocco] Two factorisations [base]
Factorise $5x^2-20$ and $x^2+10x+25$.
>>> soluzione
$5x^2-20=5(x^2-4)=5(x-2)(x+2)$: first the common factor, then the difference of squares. $x^2+10x+25=(x+5)^2$, because 25 and $x^2$ are squares and $10x=2\cdot x\cdot5$.
:::

::: esercizio [blocco] Evaluating with Ruffini [base]
Work out $P(2)$ for $P(x)=x^3-2x^2+3x-4$ with Ruffini’s scheme, and compare with direct substitution.
>>> soluzione
The row of sums is 1, 0, 3, 2: the remainder, 2, is $P(2)$. Directly: $8-8+6-4=2$. The quotient of the division by $x-2$ is $x^2+3$, and indeed $(x-2)(x^2+3)+2$ rebuilds $P(x)$.
:::

::: esercizio [blocco] Simplifying with the domain [base]
Simplify $\dfrac{x^2-1}{x^2+x}$.
>>> soluzione
The denominator is $x(x+1)$, and the domain excludes 0 and $-1$. The numerator is $(x-1)(x+1)$, and cancelling the common factor we obtain $\frac{x-1}{x}$ with $x\neq0$ and $x\neq-1$. The second condition has to be kept even though the factor has disappeared.
:::

## Intermediate level {#medio}

::: esercizio [blocco] Splitting the middle term [medio]
Factorise $2x^2-7x+3$.
>>> soluzione
We look for two numbers with sum $-7$ and product $2\cdot3=6$: they are $-1$ and $-6$. Then $2x^2-x-6x+3=x(2x-1)-3(2x-1)=(x-3)(2x-1)$. The zeros are 3 and $\tfrac12$.
:::

::: esercizio [blocco] The remainder without division [medio]
Find the remainder of the division of $x^5-3x+1$ by $x-2$.
>>> soluzione
By the remainder theorem it is $P(2)=32-6+1=27$. Anyone who substitutes $x=-2$ confuses the divisor $x-2$ with $x+2$.
:::

::: esercizio [blocco] The rational zeros [medio]
Factorise $x^3-7x+6$.
>>> soluzione
The candidates are $\pm1,\pm2,\pm3,\pm6$. $P(1)=1-7+6=0$. Ruffini with 1, with the coefficients 1, 0, −7, 6, gives the quotient $x^2+x-6=(x+3)(x-2)$. So $x^3-7x+6=(x-1)(x-2)(x+3)$. Forgetting the zero coefficient of $x^2$ would produce a wrong quotient.
:::

::: esercizio [blocco] A difference of fractions [medio]
Work out $\dfrac{1}{x-1}-\dfrac{1}{x+1}$ and state the domain.
>>> soluzione
The domain excludes 1 and $-1$. The common denominator is $(x-1)(x+1)=x^2-1$, and the numerator is $(x+1)-(x-1)=2$: the result is $\frac{2}{x^2-1}$. The minus sign in front of the second fraction changes the sign of its whole numerator, and anyone who writes $x+1-x-1$ finds zero.
:::

::: esercizio [blocco] An identity with the triangle [medio]
Expand $(x+2)^4$ with Pascal’s triangle and check with $x=1$.
>>> soluzione
The coefficients are 1, 4, 6, 4, 1, and the powers of 2 are 1, 2, 4, 8, 16: $x^4+8x^3+24x^2+32x+16$. With $x=1$: $3^4=81$ and $1+8+24+32+16=81$.
:::

## Advanced level {#avanzato}

::: esercizio [blocco] A difference of cubes of binomials [avanzato]
Prove that $(a+b)^3-(a-b)^3=2b(3a^2+b^2)$.
>>> soluzione
$(a+b)^3=a^3+3a^2b+3ab^2+b^3$ and $(a-b)^3=a^3-3a^2b+3ab^2-b^3$. In the difference $a^3$ and $3ab^2$ cancel, and $6a^2b+2b^3=2b(3a^2+b^2)$ is left. Taking out $2b$ at the end shows that the difference is zero when $b=0$, as it must be.
:::

::: esercizio [blocco] The right parameter [avanzato]
For which value of $k$ is the polynomial $x^3+kx^2-4x+4$ divisible by $x-2$?
>>> soluzione
By Ruffini’s theorem we need $P(2)=0$: $8+4k-8+4=0$, that is $4k=-4$ and $k=-1$. With $k=-1$ the quotient is $x^2+x-2=(x+2)(x-1)$, and the polynomial is $(x-2)(x+2)(x-1)$.
:::

::: esercizio [blocco] Three values, one polynomial [avanzato]
A polynomial of degree at most 2 equals 1 at 0, 3 at 1 and 7 at 2. Find it, and explain why it is unique.
>>> soluzione
With $ax^2+bx+c$: $c=1$, $a+b=2$, $4a+2b=6$; so $a=1$, $b=1$ and the polynomial is $x^2+x+1$. It is unique by the identity principle: another polynomial of degree at most 2 with the same three values would differ from the first by a polynomial of degree at most 2 with three zeros, that is by the zero polynomial.
:::

::: esercizio [blocco] The depth of the spring [avanzato]
With the model of the Scaturigo Rinmi, find the deepest point and the greatest depth, writing the polynomial in completed form.
>>> soluzione
$0.01x(35-x)=0.01(35x-x^2)=-0.01\big((x-17.5)^2-306.25\big)$, because $(x-17.5)^2=x^2-35x+306.25$. The square is smallest, and zero, for $x=17.5$: the greatest depth is $0.01\cdot306.25\approx{{dmax|2}}$ metres, at the centre of the basin, as the symmetry of the product $x(35-x)$ suggests.
:::

::: esercizio [blocco] Sign and multiplicity [avanzato]
Study the sign of $P(x)=(x-1)^3(x+2)^2$.
>>> soluzione
The factor $(x+2)^2$ is never negative and is zero only at $-2$; the factor $(x-1)^3$ has the sign of $x-1$. So $P(x)<0$ for $x<1$ with $x\neq-2$, $P(x)=0$ at $-2$ and at 1, $P(x)>0$ for $x>1$. The zero $-2$, of even multiplicity, leaves the sign unchanged; the zero 1, of odd multiplicity, changes it.
:::
