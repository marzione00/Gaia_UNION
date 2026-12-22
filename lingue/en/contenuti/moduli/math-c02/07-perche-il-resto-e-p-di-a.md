---
id: m07
titolo: Why the remainder is P of a
sottotitolo: [sottotitolo] Worked proof at the mine on the coastal seabed, where the ore scale is calibrated with a polynomial, to derive the remainder theorem, Ruffini’s theorem, the rational root criterion and the principle that a polynomial of degree n has at most n zeros
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:miniera
concetti: remainder theorem; polynomial division; rational roots of a polynomial; zeros and multiplicity; identity and checking by expansion
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs “Division of polynomials and the meaning of the remainder” and “Zeros and multiplicity”
c-wt: 10*gRel
---
## [tit] The scale of the Fodina Vaar {#bilancia}

At the Fodina Vaar nine people extract the ore of the coastal seabed, and a rover carries it to {{colonia}}, seven hundred metres away. With a gravity {{gRel|2}} times the Earth’s, ten tonnes of ore weigh as much as {{wt|1}} tonnes on Earth: the mass is the same, the weight changes with gravity. The scale on the quay measures the weight, and a small computer converts it into mass with a calibration curve, which also corrects the non-linear deformation of the platform under load. Ermanno Castelvetro knows that the curve is a polynomial of the second degree, and he has checked its value at three points with standard weights. Lucilla Arcangeli asks him whether three checks are enough. In the chapter on products she had learnt that checking an equality with a few numbers does not prove it.

Ermanno’s answer is surprising: for a polynomial of the second degree, three checks really are enough. To understand why, we need to prove some theorems on the division of polynomials.

## [tit] Division with remainder {#divisione}

As with integers, polynomials too have a division with remainder. Given a polynomial $P(x)$ and a non-zero polynomial $D(x)$, there exist two polynomials $Q(x)$ and $R(x)$, and they are unique, such that
$$P(x)=D(x)\,Q(x)+R(x),$$
with $R$ zero or of degree lower than that of $D$. Existence is guaranteed by the algorithm of long division, which at each step eliminates the term of highest degree of the partial remainder and stops when the degree of the remainder falls below that of the divisor. It is the analogue of $17=5\cdot3+2$, where the remainder 2 is smaller than the divisor 5. When the divisor is a binomial of the first degree, $x-a$, the remainder has degree zero or is zero: it is a number, which we write as $r$.

## [tit] The remainder theorem {#resto}

**Remainder theorem.** The remainder of the division of a polynomial $P(x)$ by $x-a$ is $P(a)$.

**Proof.** By division with remainder, $P(x)=(x-a)\,Q(x)+r$ for every value of $x$, with $r$ a number. The equality holds in particular for $x=a$, and at that point the first addend is zero:
$$P(a)=(a-a)\,Q(a)+r=0\cdot Q(a)+r=r.$$
∎

The proof takes one line, and its strength lies in the fact that the equality of polynomials holds for every $x$: we may choose the value that makes the factor $x-a$ zero. The remainder, which by division would require the whole of Ruffini’s table, is obtained with a single substitution.

## [tit] Ruffini’s theorem {#ruffini}

**Ruffini’s theorem.** A polynomial $P(x)$ is divisible by $x-a$ if and only if $P(a)=0$.

**Proof.** If $P(x)$ is divisible by $x-a$, then $P(x)=(x-a)\,Q(x)$, and substituting $x=a$ we obtain $P(a)=0$. Conversely, if $P(a)=0$, by the remainder theorem the division by $x-a$ has remainder zero, that is $P(x)=(x-a)\,Q(x)$. ∎

The theorem is a double implication, and links a numerical fact, the value of the polynomial at a point, to an algebraic fact, the presence of a factor. It is the reason why the search for zeros and factorisation are the same problem.

## [tit] The rational root criterion {#razionali}

**Theorem.** Let $P(x)=a_nx^n+\dots+a_1x+a_0$ be a polynomial with integer coefficients, with $a_n\neq0$ and $a_0\neq0$. If the fraction in lowest terms $p/q$, with $q>0$, is a zero of $P$, then $p$ divides $a_0$ and $q$ divides $a_n$.

**Proof.** Substituting $x=p/q$ and multiplying by $q^n$ we obtain
$$a_np^n+a_{n-1}p^{n-1}q+\dots+a_1pq^{n-1}+a_0q^n=0.$$
All the terms except the last contain the factor $p$, so $p$ divides $a_0q^n$. Since $p$ and $q$ have no common prime factors, no prime factor of $p$ divides $q^n$, and so $p$ divides $a_0$. In the same way all the terms except the first contain the factor $q$, so $q$ divides $a_np^n$, and for the same reason $q$ divides $a_n$. ∎

The decisive step is the choice of the fraction in lowest terms, which leaves $p$ and $q$ without common factors. Without that condition the argument would fail, as in the proof that $\sqrt2$ is irrational, which is met on another planet of the path.

## [tit] At most n zeros {#nzeri}

**Theorem.** A non-zero polynomial of degree $n$ has at most $n$ distinct zeros.

**Proof.** Suppose that $P$, of degree $n$, has the distinct zeros $a_1,a_2,\dots,a_k$. By Ruffini’s theorem $P(x)=(x-a_1)\,Q_1(x)$, with $Q_1$ of degree $n-1$. Since $P(a_2)=0$ and $a_2-a_1\neq0$, by the zero product law we must have $Q_1(a_2)=0$, and so $Q_1(x)=(x-a_2)\,Q_2(x)$. Repeating the argument we obtain
$$P(x)=(x-a_1)(x-a_2)\cdots(x-a_k)\,Q_k(x),$$
with $Q_k$ non-zero of degree $n-k$. The degree cannot be negative, so $k\le n$. ∎

## [tit] Three checks are enough {#principio}

Now Lucilla can have her answer. Let $T(x)$ be the true calibration curve and $C(x)$ the one stored in the computer, both of degree at most 2. If they coincide at three distinct points, the difference $T(x)-C(x)$ is a polynomial of degree at most 2 with three zeros. By the previous theorem a non-zero polynomial of that degree would have at most two zeros, and so the difference is the zero polynomial; $T$ and $C$ coincide for every value of the weight. This is the identity principle for polynomials: two polynomials of degree at most $n$ that take the same value at $n+1$ distinct points are equal.

The principle also explains the warning in the chapter on products. The false equality $(x+1)^2=x^2+1$ is true for $x=0$: a single check was too little, because the two sides are of the second degree, and three were needed. With three distinct values, for example 0, 1 and 2, the mistake would have come to light at the second check. Checking an identity between polynomials with numerical values is therefore a rigorous method, provided that there are enough values, that is one more than the highest degree.

## [tit] The remainder hidden in the digits {#cifre}

Ermanno shows Lucilla an application of the remainder theorem that she has been using for years without knowing it. A number written in base ten, such as 3725, is the value of a polynomial at the point 10:
$$3725=3\cdot10^3+7\cdot10^2+2\cdot10+5=P(10),\qquad P(x)=3x^3+7x^2+2x+5.$$
Dividing $P(x)$ by $x-1$, the remainder theorem says that $P(x)=(x-1)Q(x)+P(1)$, where $P(1)=3+7+2+5$ is the sum of the digits. Substituting $x=10$ we obtain $3725=9\cdot Q(10)+17$, with $Q(10)$ an integer because $Q$ has integer coefficients. So 3725 and the sum of its digits, 17, give the same remainder on division by 9: this is the rule of divisibility by 9, and by 3, taught at primary school.

With the divisor $x+1$ the remainder is $P(-1)=-3+7-2+5=7$, the sum of the digits with alternating signs starting from the units. Substituting $x=10$ we find that 3725 and 7 give the same remainder on division by 11: this is the rule of divisibility by 11. Lucilla checks with the workshop calculator: $3725=11\cdot338+7$. Two rules learnt by heart have become two corollaries of the same theorem.

## What remains {#bilancio}

From division with remainder four results follow. The remainder of the division by $x-a$ is $P(a)$; $P(a)=0$ if and only if $x-a$ is a factor; the rational zeros of a polynomial with integer coefficients are to be sought among the ratios of the divisors of the constant term and of the leading coefficient; a polynomial of degree $n$ has at most $n$ zeros, and two polynomials of degree at most $n$ that are equal at $n+1$ points are identical. Ermanno adds a line to the register of the scale: calibrations checked at three points, sufficient for a polynomial of the second degree.

## Check questions {#controllo}

::: esercizio [blocco] The remainder without dividing [medio]
Work out the remainder of the division of $x^{10}-3x^5+2$ by $x+1$, without carrying out the division.
>>> soluzione
By the remainder theorem it is $P(-1)=(-1)^{10}-3(-1)^5+2=1+3+2=6$. Anyone who uses $P(1)=0$ confuses the divisor $x+1$ with $x-1$: the number to substitute is the one that makes the divisor zero, that is $-1$.
:::

::: esercizio How many checks [avanzato]
A calibration curve is a polynomial of the third degree. How many checks with standard weights are needed to be certain that the computer holds it without errors? What can be concluded if it coincides at only three points?
>>> soluzione
Four distinct points are needed, one more than the degree. With only three points the difference between the two curves could be a polynomial of the third degree with those three zeros, such as $k(x-a)(x-b)(x-c)$ with $k\neq0$, and so different from zero at the other points: the check guarantees nothing.
:::
