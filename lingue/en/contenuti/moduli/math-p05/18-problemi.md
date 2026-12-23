---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from the convergents of a tie rod to an angle that straightedge and compass do not trisect, by way of an inverse in a quadratic field, Viète’s relations, a division in the lattice, a solution of Pell’s equation, the symmetries of a biquadratic field, sums of two squares, the digits of a 2-adic inverse and a 5-adic root
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: continued fractions and convergents; Pell's equation and descent; quadratic fields and norm; degree of an extension and the tower law; impossibility of doubling the cube; Vieta's relations; automorphisms of a field; minimal polynomial and algebraic conjugates; Gaussian integers and units; Euclidean division and Euclid's algorithm; unique factorisation and Wilson's theorem; sums of two squares; p-adic valuation and distance; p-adic integers and completeness; Hensel lifting; Newton's method in two distances
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, problems AV-P05.01–AV-P05.08; original problems written for this planet
---
## The data {#dati}

Some problems take up situations met in the colony {{colonia}} and in the nearby sites, such as the tie rods of the Tose mine; the others are abstract problems, in which only numbers appear. The lengths of the tie rods are in decimetres. The $p$-adic numbers are described through their remainders modulo the powers of the prime, written between 0 and the power minus one.

## How to check a result {#verifica}

A convergent is checked by working out $p^2-2q^2$, which must be $\pm1$. An inverse is checked by multiplying. A division in the lattice is checked by comparing the norm of the remainder with that of the divisor. A representation as a sum of two squares is checked by adding the squares, and an impossibility with the criterion of the primes of the form $4k+3$. A $p$-adic remainder is checked by raising to a power or multiplying and reducing modulo the power of the prime, and compatibility by reducing the remainder to the previous level.

The problems of the basic level apply a definition or a rule to a simple case. Those of the intermediate level combine two steps, for example a division and a Bézout relation. Those of the advanced level ask you to choose the method and to verify the hypotheses of a theorem. Ermelinda Saporiti advises tackling every problem in three stages: a prediction, the calculation, and an independent check.

## Basic level {#base}

::: esercizio Two tie rods beyond 41 [base]
From the pair of tie rod and side $(41,29)$, work out with the rule $p'=p+2q$, $q'=p+q$ the two following pairs, and establish for each whether the tie rod is short or long.
>>> soluzione
We obtain $(99,70)$ and $(239,169)$. The norms are $99^2-2\cdot70^2=1$, long tie rod, and $239^2-2\cdot169^2=-1$, short tie rod.
:::

::: esercizio An inverse in the field [base]
Work out the inverse of $5+3\sqrt2$ in $\mathbb Q(\sqrt2)$ and check the result. Is it a unit of $\mathbb Z[\sqrt2]$?
>>> soluzione
The norm is $25-18=7$, and the inverse is $(5-3\sqrt2)/7$. Indeed $(5+3\sqrt2)(5-3\sqrt2)/7=7/7=1$. It has fractional coefficients, so the element is excluded from the units.
:::

::: esercizio A polynomial from its roots [base]
Write the monic polynomial of third degree with roots 2, 3 and 5, and work out from the coefficients the sum of the squares of the roots.
>>> soluzione
Sum 10, sum of the products in pairs $6+10+15=31$, product 30: the polynomial is $x^3-10x^2+31x-30$. The sum of the squares is $10^2-2\cdot31=38$, and indeed $4+9+25=38$.
:::

::: esercizio A division in the lattice [base]
Divide $11+3i$ by $1+2i$ rounding the complex quotient, and check that the remainder has a smaller norm than that of the divisor.
>>> soluzione
$(11+3i)(1-2i)/5=(17-19i)/5=3.4-3.8i$, which is rounded to $3-4i$. We have $(1+2i)(3-4i)=11+2i$, and the remainder is $i$, with norm 1, less than 5.
:::

::: esercizio The absolute values of 360 [base]
Work out $|360|_2$, $|360|_3$, $|360|_5$ and $|360|_7$, and the product of 360 and the four values found.
>>> soluzione
$360=2^3\cdot3^2\cdot5$, so the values are $1/8$, $1/9$, $1/5$ and 1. The product $360\cdot\frac18\cdot\frac19\cdot\frac15\cdot1$ is 1: every prime factor appears once in the number and once, with opposite exponent, in the absolute values.
:::

## Intermediate level {#medio}

::: esercizio A power that produces a solution of Pell’s equation [medio]
Work out $(3+2\sqrt2)^3$ and check with the norm the solution of $x^2-2y^2=1$ that results from it. Obtain the next solution without expanding squares, and give an upper bound for the error of the corresponding fraction as an approximation of $\sqrt2$.
>>> soluzione
The cube is $99+70\sqrt2$, of norm $1^3=1$. The rule $x'=3x+4y$, $y'=2x+3y$ gives $(577,408)$. The fraction $577/408$ exceeds $\sqrt2$ by $1/\big(408^2(577/408+\sqrt2)\big)<1/408^2=1/166464$.
:::

::: esercizio Symmetries and fixed points [medio]
In the field $\mathbb Q(\sqrt2,\sqrt3)$, find the elements fixed by the automorphism that changes the sign of both roots. Does the exchange of $\sqrt2$ with $\sqrt3$ extend to an automorphism?
>>> soluzione
The automorphism sends $a+b\sqrt2+c\sqrt3+d\sqrt6$ to $a-b\sqrt2-c\sqrt3+d\sqrt6$, because $\sqrt6=\sqrt2\sqrt3$ changes sign twice. The elements with $b=c=0$ stay fixed, that is the field $\mathbb Q(\sqrt6)$. The exchange is excluded: it would turn $(\sqrt2)^2=2$ into $3=2$.
:::

::: esercizio Euclid between 13 and 5 plus i [medio]
Apply Euclid’s algorithm to 13 and $5+i$, write the greatest common divisor as a combination of the two numbers and obtain a representation of 13 as a sum of two squares. Why can the greatest common divisor not be chosen by requiring it to be positive?
>>> soluzione
$13=(2-i)(5+i)+(2+3i)$ and $5+i=(1-i)(2+3i)$, so the greatest common divisor is $2+3i=13-(2-i)(5+i)$, with norm $4+9=13$. The associates $-2-3i$, $-3+2i$ and $3-2i$ are equally valid, and among the complex numbers there is no order compatible with the operations that would allow one of them to be called positive; all one can do is fix a declared convention.
:::

::: esercizio Four candidates [medio]
Establish which of 85, 90, 99 and 130 are sums of two squares, and for the possible ones find all the representations with positive or zero addends.
>>> soluzione
$85=5\cdot17=2^2+9^2=6^2+7^2$. $90=2\cdot3^2\cdot5=3^2+9^2$. $99=3^2\cdot11$ is excluded, because 11 is of the form $4k+3$ with exponent one. $130=2\cdot5\cdot13=3^2+11^2=7^2+9^2$.
:::

::: esercizio The digits of a fifth [medio]
Determine the remainders of $1/5$ modulo $2^n$ for $n$ from 1 to 8, check their compatibility and write in binary the remainder modulo 256.
>>> soluzione
The remainders are 1, 1, 5, 13, 13, 13, 77 and 205. Each, reduced to the previous modulus, gives the previous remainder: $205-128=77$, $77-64=13$, $13-8=5$, $5-4=1$. Indeed $5\cdot205=1025=4\cdot256+1$, and $205=1+4+8+64+128$.
:::

## Advanced level {#avanzato}

::: esercizio Primes that stay prime [avanzato]
Prove that a prime $p\equiv3\pmod4$ is irreducible in the Gaussian integers, and that a prime $p\equiv1\pmod4$ is not. Apply the result to 7 and to 13.
>>> soluzione
If $p=\alpha\beta$ with two factors that are not units, the norms are greater than 1 and have product $p^2$, so both are $p$, and $p$ would be a sum of two squares, which is impossible for $p\equiv3\pmod4$. If $p\equiv1\pmod4$, we have $p=a^2+b^2=(a+bi)(a-bi)$ with factors of norm $p$. So 7 is irreducible, while $13=(3+2i)(3-2i)$.
:::

::: esercizio A triangle measured with the prime five [avanzato]
Work out the 5-adic distances between 1, 6 and 26. Describe the smallest ball with centre 1 that contains the other two points, and explain why 6 is a centre of it.
>>> soluzione
The differences are 5, 25 and 20, so $d_5(1,6)=1/5$, $d_5(1,26)=1/25$ and $d_5(6,26)=1/5$: the two longest sides are equal. The ball with centre 1 and radius $1/5$ contains the integers congruent to 1 modulo 5, and since $6\equiv1\pmod5$, the ball with centre 6 and the same radius gathers the same integers.
:::

::: esercizio The other root of minus one [avanzato]
Build the first three remainders of the 5-adic root of $x^2=-1$ that begins with 3, and compare it with the root that begins with 2, whose remainders are 2, 7 and 57.
>>> soluzione
With $r_2=3+5c$ we need $9+30c\equiv-1\pmod{25}$, that is $6c\equiv-2\pmod5$, so $c\equiv3$ and $r_2=18$: indeed $18^2+1=325=13\cdot25$. With $r_3=18+25c$ we need $325+900c\equiv0\pmod{125}$, that is $75+25c\equiv0$, so $c=2$ and $r_3=68$: indeed $68^2+1=4625=37\cdot125$. We have $3+2=5$, $18+7=25$ and $68+57=125$: the two roots are opposites.
:::

::: esercizio Newton among the 5-adic numbers [avanzato]
For $f(x)=x^2-6$, starting from $x_0=1$, work out $x_1$ and $x_2$ with the Newton step, the 5-adic valuations of the residuals, and the representatives of $x_1$ modulo 25 and of $x_2$ modulo 625.
>>> soluzione
$x_1=1+5/2=7/2$ and $x_2=7/2-(25/4)/7=73/28$. The residuals $-5$, $25/4$ and $625/784$ have valuations 1, 2 and 4. Since $2\cdot13=26\equiv1\pmod{25}$, we have $x_1\equiv7\cdot13=91\equiv16$. Since $28\cdot67=1876=3\cdot625+1$, we have $x_2\equiv73\cdot67=4891\equiv516\pmod{625}$.
:::

::: esercizio An angle that cannot be trisected [avanzato]
Using the identity $\cos3\theta=4\cos^3\theta-3\cos\theta$, show that the angle of 60 degrees cannot be trisected with straightedge and compass.
>>> soluzione
With $\theta=20^\circ$ and $c=\cos20^\circ$ we have $4c^3-3c=1/2$; setting $x=2c$ we obtain $x^3-3x-1=0$. A rational root would be $\pm1$, and neither $1-3-1=-3$ nor $-1+3-1=1$ vanishes. The polynomial is irreducible, $\cos20^\circ$ has degree 3, and no power of 2 is divisible by 3: the cosine is not constructible, and with it the angle of 20 degrees.
:::
