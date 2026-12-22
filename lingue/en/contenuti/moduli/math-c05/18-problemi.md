---
id: m18
titolo: Problems
sottotitolo: [sottotitolo] Fifteen problems on three levels, from linear inequalities to systems with integer solutions, from fractional ones to those with radicals, with the load of a rover, the crater of a meteoroid, the dunes that advance at different speeds and a balanced boulder waiting for an earthquake
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: linear inequalities; intervals, intersection and union; sign of a product; quadratic inequalities; sign of the quadratic and discriminant; rational inequalities and excluded points; absolute-value inequalities; inequalities with radicals; inequalities with a parameter; systems of inequalities; discrete quantities and integer solutions; geometric constraints
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Review and connections” and “Multiple-choice questions”; original problems written for this planet
c-ag: 0.25*g
---
## The data {#dati}

Several problems start from places near {{colonia}}. The planet’s gravity is {{g|2}} m/s². The Arenae Ginor are five dunes from 2.7 to 7.0 m high, and their speed of advance is inversely proportional to their height. The Crater Ulnor is 73 m wide, and an impact crater is about twenty times as wide as the body that digs it. The Saxum Pecor, of about 489 t, is balanced on a smaller rock. The other problems contain all the data needed.

## How to check a result {#verifica}

The solution set of an inequality is checked with one test number chosen inside each interval found and one chosen outside: the first must make the starting inequality true, the second false. Every included end point has to be substituted, and must give an equality that is allowed; every excluded end point has to be justified, because it makes the inequality false or the expression meaningless. For a concrete problem we intersect the result with the domain of the quantities, and if the quantities count objects we pass to the integers.

## Basic level {#base}

::: esercizio [blocco] A linear one [base]
Solve $4-3x\le10$ and write the solution as an interval.
>>> soluzione
Subtracting 4: $-3x\le6$. Dividing by $-3$, the direction is reversed: $x\ge-2$. The set is $[-2;+\infty)$. Test: with $x=0$ we have $4\le10$, true; with $x=-3$ we have $13\le10$, false.
:::

::: esercizio [blocco] Intersection and union [base]
Write with intervals “$x\ge-1$ and $x<5$” and “$x<-1$ or $x\ge5$”.
>>> soluzione
The first set is $[-1;5)$, the second $(-\infty;-1)\cup[5;+\infty)$. The two sets are complementary: the second condition negates the first.
:::

::: esercizio [blocco] A product [base]
Solve $(x-3)(x+4)\le0$.
>>> soluzione
The zeros are $-4$ and 3. The product is negative between the zeros and zero at the zeros: the set is $[-4;3]$. Test with $x=0$: $(-3)\cdot4=-12\le0$.
:::

::: esercizio [blocco] A distance [base]
Solve $|x+2|<5$.
>>> soluzione
The condition requires $x$ to be less than 5 away from $-2$: $-7<x<3$, that is the interval $(-7;3)$.
:::

::: esercizio [blocco] The rover’s load [base]
A rover carries at most 2000 kg. There are already 200 kg of equipment on board, and each crate of ice weighs 150 kg. What is the greatest number of crates it can load?
>>> soluzione
With $n$ crates: $150n+200\le2000$, that is $n\le12$. The crates are whole, so at most 12. With 12 crates the load is exactly 2000 kg, allowed by the non-strict requirement.
:::

## Intermediate level {#medio}

::: esercizio [blocco] A trinomial [medio]
Solve $x^2-5x+6>0$.
>>> soluzione
The trinomial has roots 2 and 3 and coefficient $a=1>0$: it is positive outside the roots. The set is $(-\infty;2)\cup(3;+\infty)$, with the end points excluded because the requirement is strict.
:::

::: esercizio [blocco] A quotient [medio]
Solve $\dfrac{x+1}{x-3}\le0$.
>>> soluzione
The numerator is zero at $-1$, the denominator at 3, excluded. The quotient is negative between $-1$ and 3 and zero at $-1$: the set is $[-1;3)$.
:::

::: esercizio [blocco] A parameter [medio]
Discuss $(m-2)\,x>m-2$ as $m$ varies.
>>> soluzione
For $m>2$ we divide by a positive number: $x>1$. For $m<2$ we divide by a negative one and the direction is reversed: $x<1$. For $m=2$ the inequality is $0>0$, false for every $x$: no solution.
:::

::: esercizio [blocco] The body of the crater [medio]
What is the smallest diameter a body falling on the planet must have to dig a crater at least 50 m wide? Does the body that dug the Crater Ulnor respect the condition?
>>> soluzione
With a crater about $20D$ wide, the condition $20D\ge50$ gives $D\ge2.5$ m. The body of the Crater Ulnor measured about $73/20\approx3.6$ m, and respects the condition.
:::

::: esercizio [blocco] Counting integer solutions [medio]
How many pairs of integers $(x,y)$ satisfy $x\ge2$, $y\ge3$ and $x+y\le8$ together?
>>> soluzione
For $x=2$, $y$ goes from 3 to 6: four pairs. For $x=3$, three pairs; for $x=4$, two; for $x=5$, one. For $x=6$ we would need $y\le2$, against $y\ge3$. In all $4+3+2+1=10$ pairs.
:::

## Advanced level {#avanzato}

::: esercizio [blocco] A root and two cases [avanzato]
Solve $\sqrt{x+7}>x+1$.
>>> soluzione
The domain is $x\ge-7$. For $-7\le x<-1$ the right-hand side is negative and the inequality is true. For $x\ge-1$ both sides are positive or zero, and we square: $x+7>x^2+2x+1$, that is $x^2+x-6<0$, true between $-3$ and 2; with $x\ge-1$ what is left is $[-1;2)$. Uniting: $[-7;2)$.
:::

::: esercizio [blocco] Two distances [avanzato]
Solve $|x-1|+|x-5|\le6$.
>>> soluzione
For $x<1$ the sum is $6-2x$, and $6-2x\le6$ gives $x\ge0$: $[0;1)$. Between 1 and 5 the sum is 4, always at most 6: $[1;5]$. For $x>5$ the sum is $2x-6$, and $2x-6\le6$ gives $x\le6$: $(5;6]$. The union is $[0;6]$.
:::

::: esercizio [blocco] The fast dunes [avanzato]
The speed of a barchan is $v=k/h$, with $h$ its height. Which dunes advance at least one and a half times as fast as the tallest dune, of 7.0 m?
>>> soluzione
We need $k/h\ge1.5\,k/7$. Dividing by $k>0$ and multiplying by $7h>0$: $7\ge1.5h$, that is $h\le4.67$ m approximately. The dunes between 2.7 and about 4.67 m high satisfy the condition; the lowest advances about $7/2.7\approx2.6$ times as fast as the tallest.
:::

::: esercizio [blocco] The balanced boulder [avanzato]
A balanced boulder topples if a horizontal shock imposes on it an acceleration $a$ such that $a/g$ exceeds the ratio of the half-width of its support to the height of its centre of gravity. For the Saxum Pecor suppose a half-width of 0.6 m and a centre of gravity at 2.4 m. For which accelerations does it stay standing? Does the mass matter?
>>> soluzione
It stays standing if $a/g<0.6/2.4=0.25$, that is $a<0.25\,g\approx{{ag|1}}$ m/s². The mass is absent from the condition, which depends only on the shape; gravity fixes the value of the threshold in m/s², which is always a quarter of $g$.
:::

::: esercizio [blocco] Always positive [avanzato]
For which values of $k$ is the trinomial $x^2-2kx+9$ positive for every $x$?
>>> soluzione
The coefficient of $x^2$ is positive, and we need a negative discriminant: $4k^2-36<0$, that is $k^2<9$, that is $-3<k<3$. For $k=\pm3$ the trinomial becomes $(x\mp3)^2$, which is zero at one point.
:::
