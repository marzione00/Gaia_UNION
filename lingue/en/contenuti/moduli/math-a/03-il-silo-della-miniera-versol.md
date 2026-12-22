---
id: m03
titolo: The silo of the Versol mine
sottotitolo: Field chapter in the copper and iron mine, where a silo of sixty cubic metres asks for a third-degree equation, to learn the rational root criterion and its proof, irreducible quadratic factors and the fundamental theorem of algebra, Descartes’ rule of signs with its limits, the cancellations that leave excluded points and rational inequalities
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:miniera
concetti: rational root test; irreducible quadratic factors; fundamental theorem of algebra; Descartes' rule of signs; algebraic fractions and domain; cancellations and excluded points; rational inequalities
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraphs “Rational roots and quadratic factors”, with the subsection “A criterion to be used within its limits”, “Cancellations and excluded points” and “A problem that brings the links together”, and worked exercises A.03, A.04, A.05, A.07, A.08 and A.11
---
## A silo of sixty cubic metres {#silo}

At the Fodina Versol four people extract copper and iron ore, and a rover carries the load to the colony {{colonia}}, 1.3 km away. Orsola Zanetti, who is in charge, has to build a new silo for the crushed ore, in the shape of a rectangular box, with the three dimensions in metres differing by one: $x$, $x+1$ and $x+2$, because the metal sheets available have those sizes. The silo must hold 60 m³. Graziella Ingrassia takes the class to the mine and writes the equation:
$$x(x+1)(x+2)=60,\qquad x^3+3x^2+2x-60=0.$$
Ilde Vaccari asks at once whether the solution exists and whether it is the only one: for Orsola the question is practical, because two different solutions would mean two possible silos to compare.

## How many positive roots {#cartesio}

Descartes’ rule of signs gives a first answer. Once the non-zero coefficients have been written in order of decreasing degree, we count the changes of sign between one coefficient and the next. The number of positive real roots, counted with their multiplicity, is equal to the number of changes or is less than it by an even number. The rule is assumed here without proof.

For $x^3+3x^2+2x-60$ the signs are $+$, $+$, $+$, $-$: a single change. The positive roots are therefore exactly one, because taking an even number away from 1 would give a negative number. The silo has one and only one solution with $x>0$.

## The rational candidates {#razionali}

To find it, Graziella introduces the rational root criterion. For a polynomial with integer coefficients $a_nx^n+\dots+a_1x+a_0$, with $a_n\neq0$, a rational root $p/q$ written in lowest terms, with $q>0$, must have the numerator $p$ a divisor of the constant term $a_0$ and the denominator $q$ a divisor of the leading coefficient $a_n$.

The proof is short. Substituting $p/q$ and multiplying by $q^n$ we obtain
$$a_np^n+a_{n-1}p^{n-1}q+\dots+a_1pq^{n-1}+a_0q^n=0.$$
All the terms except the last contain the factor $p$; isolating the last, $a_0q^n$ is equal to a sum of multiples of $p$, and so $p$ divides $a_0q^n$. Since $p$ and $q$ have no common prime factors, $p$ divides $a_0$. Isolating the first term instead, in the same way $q$ divides $a_np^n$, and so $a_n$.

For the silo the leading coefficient is 1, and the candidates are the integers that divide 60, positive according to Descartes: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60. Ilde tries with Ruffini’s rule, which calculates the value as a remainder. With 2 the remainder is $-36$; with 3:

| | 1 | 3 | 2 | $-60$ |
|---|---|---|---|---|
| $r=3$ | | 3 | 18 | 60 |
| | 1 | 6 | 20 | 0 |

The remainder is zero: $x=3$ is the root, and the silo measures 3 m by 4 m by 5 m. Indeed $3\cdot4\cdot5=60$.

## The factor that remains {#quadratico}

The division also gives the quotient: $x^3+3x^2+2x-60=(x-3)(x^2+6x+20)$. The quadratic factor has discriminant $36-80=-44$, negative, and so the factor stays different from zero for every real number; it is irreducible over the reals. The equation has the single real root 3, and the factorisation over the reals is complete.

Graziella links the result to a general theorem, which is assumed: every non-zero polynomial with real coefficients factorises, up to a constant, into first-degree factors and irreducible second-degree factors. It follows from the fundamental theorem of algebra, according to which a polynomial of degree $n$ has exactly $n$ complex roots counted with multiplicity; for real coefficients the non-real complex roots appear in conjugate pairs, and every pair gives a real quadratic factor. To use the criterion the real numbers are enough: a quadratic with negative discriminant cannot be divided into real first-degree factors.

An example from the same course book: $x^4-1=(x^2-1)(x^2+1)=(x-1)(x+1)(x^2+1)$. Over the reals the factorisation ends here, because $x^2+1\ge1$ for every $x$. For the sign of $x^4-1$ the sign of $(x-1)(x+1)$ is enough.

## A silo with two constraints {#vincoli}

The silo must hold at least 60 m³, and its base, $x(x+1)$ square metres, must fit on the yard, where at most 15 m² are left free. The first condition is $x^3+3x^2+2x-60\ge0$, that is, $(x-3)(x^2+6x+20)\ge0$. The quadratic factor is always positive, and the sign of the product is that of $x-3$: the condition is equivalent to $x\ge3$. An irreducible factor, always positive, can be ignored in the sign table, provided we remember that it is positive. The second condition is $x^2+x-15\le0$; the roots of the quadratic are $\tfrac{-1\pm\sqrt{61}}2$, and the positive one is about 3.41. Together, with $x>0$, the two conditions give $3\le x\le3.41$. Orsola chooses $x=3$, the smallest silo that is enough, with a base of 12 m² and three square metres of margin on the yard.

## When the leading coefficient is not 1 {#coefficiente}

Orsola proposes a second problem, linked to the dosing of a reagent for the flotation of copper, which leads to the equation $2x^3-3x^2-8x+12=0$. The rational candidates have a numerator that divides 12 and a denominator that divides 2: $\pm1,\pm2,\pm3,\pm4,\pm6,\pm12,\pm\tfrac12,\pm\tfrac32$. Before trying them all, Ilde attempts factorisation by grouping: $x^2(2x-3)-4(2x-3)=(2x-3)(x^2-4)=(2x-3)(x-2)(x+2)$. The roots are $\tfrac32$, 2 and $-2$, all among the candidates, as the criterion predicted.

The criterion narrows the search, and can also leave us empty-handed. For $3x^3+x-2$ the candidates are $\pm1,\pm2,\pm\tfrac13,\pm\tfrac23$. For the negative ones all the terms are negative, and the polynomial does not vanish; for the positive ones $P(1)=2$, $P(2)=24$, $P(\tfrac13)=-\tfrac{14}9$, $P(\tfrac23)=-\tfrac49$. No candidate is a root, and the polynomial has no rational roots. A real root exists all the same, between $\tfrac23$ and 1, where the sign changes: it is irrational.

## Other silos, other roots {#altri}

Orsola asks what would happen with a larger silo. With 120 m³ the equation becomes $x^3+3x^2+2x-120=0$; Descartes still guarantees a single positive root, and among the divisors of 120 the number 4 works: $4\cdot5\cdot6=120$. The quotient $x^2+7x+30$ has discriminant $49-120<0$, and the factorisation is again complete. With 100 m³, instead, the positive root lies between 3 and 4, because the volume $x(x+1)(x+2)$ grows with $x$ and is 60 for $x=3$ and 120 for $x=4$. No divisor of 100 falls between 3 and 4, and so the root is irrational: the sheets will have to be cut to measure, with an approximate value.

Ilde notices that the criterion requires integer coefficients. The profile of the harbour floor, $-\tfrac12x^3+\tfrac32x-1$, has fractional coefficients, and multiplying it by $-2$ gives $x^3-3x+2$, with the same zeros: the candidates are $\pm1$ and $\pm2$, and they are precisely the zeros found with Ruffini. With decimal coefficients we multiply by a power of ten, and the criterion can be used again, although the candidates may become many.

## The limits of Descartes’ rule {#limiti}

Ilde asks whether Descartes’ rule is always enough. For $x^3-2x+1$ the coefficients different from zero have signs $+$, $-$, $+$, with two changes: the positive roots may be two or none. The rule leaves the choice open. Since $P(1)=0$, Ruffini gives $P(x)=(x-1)(x^2+x-1)$, and the other roots are $\tfrac{-1\pm\sqrt5}2$, one positive and one negative: in this case the positive roots are two. For $x^2-x+1$, instead, the changes are again two, while the discriminant is $-3$, and there are no positive roots. The rule supplies compatible possibilities; the calculation decides which one occurs.

## A cancellation and an excluded point {#cancellazione}

Orsola uses a table in which the ratio $f(x)=\dfrac{x^2-1}{x-1}$ appears, where $x$ is a production index. Ilde simplifies: $x^2-1=(x-1)(x+1)$, and for $x\neq1$ we have $f(x)=x+1$. Graziella insists on the “for $x\neq1$”. The fraction is not defined at $x=1$, where the denominator vanishes, and the graph of $f$ is the line $y=x+1$ without the point $(1;2)$. The function $g(x)=x+1$, defined on all the reals, fills that point, and is a different function, because it has a different domain.

The difference decides the equations. The equation $g(x)=2$ has the solution $x=1$; the equation $f(x)=2$ has none, because the only candidate is precisely the excluded point. A correct cancellation, accompanied by a forgotten domain, changes the answer.

## A rational inequality {#fratta}

The last problem brings everything together. We study the sign of
$$H(x)=\frac{(x-1)^2(x+2)}{(x-1)(x-3)}.$$
The domain excludes 1 and 3, where the denominator vanishes. On the domain a factor $x-1$ can be cancelled: $H(x)=\dfrac{(x-1)(x+2)}{x-3}$. The critical points are $-2$, 1 and 3. The sign table gives: negative for $x<-2$, positive between $-2$ and 1, negative between 1 and 3, positive for $x>3$. The zero $-2$ belongs to the domain; 1 is excluded, even though the original numerator vanishes there twice. So
$$H(x)\ge0\iff x\in[-2;1)\cup(3;+\infty).$$
Ilde observes that the multiplicity of the numerator, before the cancellation, would have suggested a contact without a change of sign at 1; after the cancellation the factor left is simple, and the sign changes. What counts is the factors of numerator and denominator together, and the domain.

## What remains {#bilancio}

The rational roots of a polynomial with integer coefficients have a numerator that divides the constant term and a denominator that divides the leading coefficient; the criterion narrows the candidates and may find none. Descartes’ rule limits the number of positive roots without saying exactly how many they are. Over the reals every polynomial factorises into first-degree factors and irreducible quadratic ones, recognisable by their negative discriminant. An algebraic fraction has a domain, and simplifying it leaves the excluded points; a rational equation or inequality must be solved taking them into account. Orsola’s silo measures 3 m by 4 m by 5 m.

## Check questions {#controllo}

::: esercizio Rational candidates [avanzato]
List the rational candidates for $2x^3+x^2-5x+2$ and find the roots.
>>> soluzione
Numerators that divide 2, denominators that divide 2: $\pm1,\pm2,\pm\tfrac12$. $P(1)=2+1-5+2=0$. Ruffini gives $2x^2+3x-2=(2x-1)(x+2)$. Roots 1, $\tfrac12$ and $-2$.
:::

::: esercizio A rational equation [avanzato]
Solve $\dfrac{x^2-4}{x-2}=4$.
>>> soluzione
Domain $x\neq2$. On the domain the fraction is equal to $x+2$, and $x+2=4$ would give $x=2$, excluded. The equation has no solutions.
:::

::: esercizio Descartes and the negative sign [avanzato]
Apply Descartes’ rule to $P(x)=x^3+3x^2+2x-60$ and to $P(-x)$, and count the possible negative roots.
>>> soluzione
$P(-x)=-x^3+3x^2-2x-60$, with signs $-$, $+$, $-$, $-$: two changes, so two negative roots or none. The factor $x^2+6x+20$ has negative discriminant: there are no negative roots.
:::

::: esercizio A silo of 210 cubic metres [avanzato]
A silo with dimensions $x$, $x+1$ and $x+2$ metres must hold 210 m³. Write the equation, find the positive root among the divisors of the constant term and check with the discriminant that there are no other real roots.
>>> soluzione
$x^3+3x^2+2x-210=0$. With $x=5$: $5\cdot6\cdot7=210$. Ruffini gives the quotient $x^2+8x+42$, with discriminant $64-168<0$: the only real root is 5.
:::
