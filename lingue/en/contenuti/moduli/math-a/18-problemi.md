---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from the remainder of a division to the height of a rock arch, with a silo of the Arten mine that asks for an irrational root, a biquadratic, a polynomial to be rebuilt, a table of differences and a rational inequality with a cancellation
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: zeros of a polynomial; remainder theorem; Ruffini's rule; multiplicity of a zero; sign change and parity of the multiplicity; reconstructing a polynomial from its zeros; rational root test; Descartes' rule of signs; biquadratics and substitution; sign table; polynomial inequalities; cancellations and excluded points; rational inequalities
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraph “Worked exercises”; chapters “Algebra” and “Inequalities”; original problems written for this planet
---
## The data {#dati}

Some problems concern {{colonia}} and its surroundings. At the Fodina Arten ten people extract copper and iron, 2.0 km from the colony. The Arcus Peton is 43 m wide and 30 m high. The measurements of the weather station and the registers of the mines, mentioned in some problems, are simplified and rounded, so that the calculations can be done by hand with Ruffini’s rule. The other data are in the texts.

## How to check a result {#verifica}

A zero that has been found is checked by substituting it in the polynomial: the value must be zero, and Ruffini’s rule gives it as the remainder. A factorisation is checked by expanding, or by comparing a value of the polynomial with that of the product. In a sign table, a trial value in every interval confirms the sign, and the sign at the right end must be that of the leading coefficient. The solutions of a rational equation or inequality must be compared with the domain. A root outside the interval in which the model is valid is discarded.

## Basic level {#base}

::: esercizio The remainder and a zero [base]
Calculate $P(2)$ and $P(-1)$ for $P(x)=x^3-4x^2+x+6$. What can be deduced?
>>> soluzione
$P(2)=8-16+2+6=0$ and $P(-1)=-1-4-1+6=0$: by the remainder theorem, $x-2$ and $x+1$ divide $P(x)$.
:::

::: esercizio A division with Ruffini [base]
Divide $x^3-4x^2+x+6$ by $x-2$ and factorise the polynomial.
>>> soluzione
Coefficients 1, $-4$, 1, 6 and root 2: row 1, $-2$, $-3$, remainder 0. Quotient $x^2-2x-3=(x-3)(x+1)$. Factorisation $(x-2)(x-3)(x+1)$.
:::

::: esercizio Crossing or touching [base]
For $P(x)=(x-1)^3(x+4)^2$ indicate the zeros, the multiplicities and where the graph crosses the axis.
>>> soluzione
Zero 1 with multiplicity 3: crossing. Zero $-4$ with multiplicity 2: contact without crossing.
:::

::: esercizio A second-degree inequality [base]
Solve $(x-2)(x+5)\le0$.
>>> soluzione
The product is negative between the roots and zero at them: $[-5;2]$.
:::

::: esercizio An excluded point [base]
Solve $\dfrac{x^2-16}{x-4}=8$.
>>> soluzione
Domain $x\neq4$. On the domain the fraction is equal to $x+4$, and $x+4=8$ gives $x=4$, excluded: no solutions.
:::

## Intermediate level {#medio}

::: esercizio Rational candidates [medio]
Find the roots of $2x^3-5x^2-x+6$.
>>> soluzione
Candidates $\pm1,\pm2,\pm3,\pm6,\pm\tfrac12,\pm\tfrac32$. $P(2)=16-20-2+6=0$. Ruffini with 2, $-5$, $-1$, 6 gives 2, $-1$, $-3$, remainder 0; $2x^2-x-3=(2x-3)(x+1)$. Roots 2, $\tfrac32$ and $-1$.
:::

::: esercizio A biquadratic [medio]
Solve $x^4-13x^2+36\ge0$.
>>> soluzione
With $u=x^2$: $(u-4)(u-9)$, so $(x-2)(x+2)(x-3)(x+3)$. Positive for $|x|>3$ and for $|x|<2$, zero at $\pm2$ and $\pm3$: solution $(-\infty;-3]\cup[-2;2]\cup[3;+\infty)$.
:::

::: esercizio A polynomial to be rebuilt [medio]
Find the third-degree polynomial with simple zero $-1$, double zero 3 and $P(0)=18$.
>>> soluzione
$P(x)=c\,(x+1)(x-3)^2$; $P(0)=c\cdot9=18$, so $c=2$: $P(x)=2(x+1)(x-3)^2$.
:::

::: esercizio The rule of signs [medio]
Apply Descartes’ rule to $P(x)=x^4-3x^3+x-5$ and to $P(-x)$.
>>> soluzione
$P$: signs $+$, $-$, $+$, $-$, three changes, so three positive roots or one. $P(-x)=x^4+3x^3-x-5$: signs $+$, $+$, $-$, $-$, one change, so exactly one negative root.
:::

::: esercizio A rational inequality [medio]
Solve $\dfrac{(x+1)(x-2)}{x-3}\ge0$.
>>> soluzione
Critical points $-1$, 2, 3; 3 excluded. Signs: negative for $x<-1$, positive between $-1$ and 2, negative between 2 and 3, positive for $x>3$. Solution $[-1;2]\cup(3;+\infty)$.
:::

## Advanced level {#avanzato}

::: esercizio The silo of the Arten mine [avanzato]
A silo with dimensions $x$, $x+2$ and $x+3$ metres must hold 60 m³. Write the equation, show that it has no positive rational roots and approximate the root to the hundredth.
>>> soluzione
$x^3+5x^2+6x-60=0$. Descartes: one change, one positive root. $P(2)=-20$ and $P(3)=30$: the root lies between 2 and 3, where no divisors of 60 fall, so it is irrational. $P(2.46)\approx-0.10$ and $P(2.47)\approx0.39$: the root is about 2.46 m.
:::

::: esercizio The degree from the differences [avanzato]
A polynomial is equal to 2, 3, 10, 29 and 66 for $x=0,1,2,3,4$. Find the degree and the polynomial.
>>> soluzione
First differences 1, 7, 19, 37; second 6, 12, 18; third 6, 6: degree 3, and with step 1 $6a=6$, $a=1$. Taking away $x^3$, there remain 2, 2, 2, 2, 2: the polynomial is $x^3+2$.
:::

::: esercizio Two divisors imposed [avanzato]
Find $a$ and $b$ so that $x^3+ax^2+bx-6$ is divisible by $x-1$ and by $x+2$, then factorise it.
>>> soluzione
$P(1)=1+a+b-6=0$ and $P(-2)=-8+4a-2b-6=0$, that is, $a+b=5$ and $2a-b=7$: $a=4$, $b=1$. $P(x)=x^3+4x^2+x-6=(x-1)(x+2)(x+3)$.
:::

::: esercizio The height of the arch [avanzato]
The Peton arch follows the parabola $y=c\,x\,(43-x)$, with a maximum height of 30 m. At what distances from the left foot is the arch 15 m high?
>>> soluzione
$c=30/21.5^2\approx0.0649$. $0.0649\,x(43-x)=15$ gives $x^2-43x+231.1=0$, with roots $\tfrac{43\pm\sqrt{1849-924.5}}2$, about 6.3 m and 36.7 m, symmetric with respect to the centre.
:::

::: esercizio Cancellation and multiplicity [avanzato]
Solve $\dfrac{(x-2)^3(x+1)}{(x-2)(x+4)}\le0$.
>>> soluzione
Domain $x\neq2$, $x\neq-4$. On the domain the fraction is equal to $\dfrac{(x-2)^2(x+1)}{x+4}$, and $(x-2)^2>0$. The sign is that of $\dfrac{x+1}{x+4}$, negative or zero for $-4<x\le-1$. Solution $(-4;-1]$.
:::
