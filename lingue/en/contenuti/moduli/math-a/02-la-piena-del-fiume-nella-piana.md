---
id: m02
titolo: The river in flood on the plain
sottotitolo: Field chapter on the river that crosses the plain shared with the village, where a flood can touch the top of the embankment or exceed it, to learn the sign table of a product, polynomial inequalities, the role of double zeros, the substitution that reduces a biquadratic to a second-degree equation and the qualitative reading of a graph
tipo: capitolo
livello: applica
minuti: 45
luogo: villaggio
concetti: sign table; polynomial inequalities; sign change and parity of the multiplicity; multiplicity of a zero; biquadratics and substitution; qualitative graph of a polynomial
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraphs “Multiplicity and change of sign” and “Rational roots and quadratic factors”, with the subsection “A fourth degree, without a new solution formula”, and worked exercises A.02 and A.06; chapter “Inequalities”, paragraphs “Sign of a product” and “Quadratics: factors, vertex and discriminant”
---
## The river and the embankment {#fiume}

The river crosses the floodplain before flowing into the harbour of {{colonia}}. On the plain stand the houses of the {{villaggio}} and the lowest modules of the colony, and an earth embankment protects both. When it rains for a long time on the mountains, a flood wave comes down the river, and the question is always the same: will the water exceed the embankment, and for how long? Tamaru, whom the village has asked to follow the measurements of the river with the colony, brings to the school the forecasts of the last season. The measurements arrive every hour from two graduated staffs, one near the {{villaggio}} and one close to the colony, and the station combines them with the rain that has fallen upstream to calculate the forecast for the following hours. Graziella Ingrassia makes it the theme of the lesson.

## A forecast with a double zero {#doppio}

The measuring station on the river predicts the difference $D$ between the water level and the top of the embankment, in centimetres, in the hours after the beginning of the forecast. When $D$ is negative the water stays below the top; when it is positive the water overflows. Tamaru’s first forecast, for the first sixteen hours, is
$$D_1(t)=-0.1\,(t+2)(t-10)^2.$$
Ilde Vaccari reads the zeros: $t=-2$, outside the interval of the sixteen hours, and $t=10$, with multiplicity 2. In the interval considered the factor $t+2$ is positive, the factor $(t-10)^2$ is positive except at $t=10$, where it is zero, and the coefficient $-0.1$ is negative. So $D_1(t)\le0$ in the whole interval, and $D_1(10)=0$. At the tenth hour the water reaches exactly the top of the embankment and then goes down, without overflowing. It is the double zero: the graph touches the axis and returns on the same side.

Tamaru recounts that on that night the water really did come within a few centimetres of the top, and that for hours nobody left the embankment. Ilde asks what would have happened with a little more rain.

## A forecast with two simple zeros {#semplici}

The second forecast, calculated with slightly more intense rain, is
$$D_2(t)=-0.1\,(t+2)(t-8)(t-12).$$
The double zero has split into two simple zeros, 8 and 12, on either side of 10. To know where $D_2$ is positive we need the sign table. We mark on the line the points at which each factor vanishes, study the sign of each factor in the resulting intervals, and multiply the signs, counting the negative coefficient too.

| $t$ | $-2<t<8$ | $8<t<12$ | $t>12$ |
|---|---|---|---|
| $t+2$ | $+$ | $+$ | $+$ |
| $t-8$ | $-$ | $+$ | $+$ |
| $t-12$ | $-$ | $-$ | $+$ |
| $-0.1$ | $-$ | $-$ | $-$ |
| $D_2(t)$ | $-$ | $+$ | $-$ |

The water overflows between the eighth and the twelfth hour, for four hours. Halfway through the interval, at the tenth hour, $D_2(10)=-0.1\cdot12\cdot2\cdot(-2)=4.8$ cm: the water exceeds the top by almost five centimetres. The inequality $D_2(t)\ge0$, with $t\ge0$, has as its solution the interval $[8;12]$, ends included because there $D_2$ is zero.

## More rain, more hours {#ore}

Tamaru asks how the duration of the overflow changes if the rain increases further. The station’s forecasts, on days of flood, all have the same form, with the zeros arranged symmetrically around the tenth hour:
$$D(t)=-0.1\,(t+2)\,\big[(t-10)^2-d^2\big]=-0.1\,(t+2)(t-10+d)(t-10-d).$$
With $d=0$ we find the first forecast again, with the double zero; with $d=2$ the second, with the zeros 8 and 12. The overflow lasts $2d$ hours, the interval between $10-d$ and $10+d$. At the tenth hour the water exceeds the top by $D(10)=0.1\cdot12\cdot d^2=1.2\,d^2$ centimetres: with $d=3$, six hours of overflow, the excess reaches 10.8 cm.

Ilde notices that the relation is far from proportionality: doubling the duration, from two to four hours, the excess at the tenth hour becomes four times as large, from 1.2 to 4.8 cm. The form of the family explains it: moving the two zeros away from 10 by $d$ makes the value at 10 grow with the square of $d$.

## A safety margin {#margine}

The colony also wants to know from what time the water stays less than 10 cm from the top, because at that point the lowest modules must be closed. With the second forecast we need to solve $D_2(t)\ge-10$, that is, $D_2(t)+10\ge0$, and the new polynomial does not factorise with simple numbers. Ilde tabulates some values with Ruffini’s rule: $D_2(5)=-14.7$, $D_2(5.5)\approx-12.2$, $D_2(6)=-9.6$. The margin falls below 10 cm between five and a half hours and six, shortly before the sixth. Graziella points out that narrowing the interval further, halving it at every step, is a method with a name and with a guarantee on the error, which the class will meet later on; for the alarm the whole hour is enough.

## Why the signs alternate {#alternanza}

Ilde observes that in the table the signs of the product alternate at every zero. It happens because every zero is simple: passing a point at which a first-degree factor vanishes, that factor changes sign and the others do not. With a double zero the factor $(t-a)^2$ stays positive on both sides, and the sign of the product stays the same, as happened in the first forecast. A quick rule, when all the factors are of first degree or powers of these: start from the interval furthest to the right, where the sign is that of the leading coefficient, and moving to the left change sign at every zero of odd multiplicity and keep it at every zero of even multiplicity.

For $D_2$ the leading coefficient is $-0.1$, negative: to the right of 12 the sign is negative, between 8 and 12 positive, between $-2$ and 8 negative, to the left of $-2$ positive. The table confirms it.

## An isolated point {#isolato}

Graziella proposes an inequality that often deceives: $(x-2)^2(x+3)\le0$. The square is positive except at $x=2$, where it is zero. For $x\neq2$ the sign of the product is that of $x+3$, which is negative or zero for $x\le-3$. At $x=2$, however, the product is zero, and the inequality with the less-than-or-equal sign is satisfied there too. The solution is
$$(-\infty;-3]\cup\{2\}.$$
Ilde notices that forgetting the isolated point is easy: the interval $(2;+\infty)$ is excluded, while its left end is not. With the strict inequality, $(x-2)^2(x+3)<0$, the point 2 disappears, and the solution is $(-\infty;-3)$.

## The bed of the river and a biquadratic {#biquadratica}

Tamaru also brings the cross profile of the river a little upstream of the {{villaggio}}, where the water divides into two branches around an islet. With $x$ the distance from the centre of the islet, in tens of metres, the height of the bed with respect to the water surface, in metres, is described by
$$y(x)=x^4-5x^2+4.$$
The polynomial contains only even powers. Setting $u=x^2$, with $u\ge0$, it becomes a quadratic, $u^2-5u+4$, which factorises as $(u-1)(u-4)$, because two numbers with sum $-5$ and product 4 are $-1$ and $-4$. Going back to $x$, two differences of squares:
$$y(x)=(x^2-1)(x^2-4)=(x-1)(x+1)(x-2)(x+2).$$
The zeros, all simple, are $-2$, $-1$, 1, 2.

| $x$ | $x<-2$ | $-2<x<-1$ | $-1<x<1$ | $1<x<2$ | $x>2$ |
|---|---|---|---|---|---|
| $x^2-1$ | $+$ | $+$ | $-$ | $+$ | $+$ |
| $x^2-4$ | $+$ | $-$ | $-$ | $-$ | $+$ |
| $y(x)$ | $+$ | $-$ | $+$ | $-$ | $+$ |

The bed is under water for $1<|x|<2$, that is, in the two branches, each ten metres wide, and emerges in the centre, for $|x|<1$, where the islet is, and beyond $|x|>2$, where the banks begin. The symmetry of the table corresponds to a property of the polynomial: $y(-x)=y(x)$, because it contains only even powers, and the profile is symmetric with respect to the centre of the islet. In the branch, halfway between 1 and 2, the depth is $y(1.5)=5.0625-11.25+4\approx-2.2$ m.

## The qualitative graph {#grafico}

To finish, Graziella asks the class to draw the graph of the second forecast without calculating other values. Ilde marks the zeros $-2$, 8 and 12, all crossings; she uses the sign of the leading coefficient for the two ends, positive far to the left and negative far to the right; and she joins the stretches respecting the table. A third-degree polynomial with a negative leading coefficient goes down from left to right on the whole, with a positive hump between 8 and 12. The drawing is silent about the exact height of the hump, which the class has calculated at one point, and about the exact position of the maximum; it does say where the polynomial is positive, where negative, where it vanishes and how. The graph of the first forecast, drawn beside it, has the same general shape with a single decisive difference: in place of the hump above the axis, the stretch between 8 and 12 rises until it touches the axis at 10 and goes down again. The two graphs, superimposed, show how a small variation of the data turns a double zero into two simple zeros close together, and water that touches the top of the embankment into water that exceeds it.

## What remains {#bilancio}

The sign of a product is read in a sign table, from the zeros of the factors. Crossing a zero of odd multiplicity the sign changes, crossing a zero of even multiplicity it stays the same; at the right end the sign is that of the leading coefficient. A non-strict inequality includes the zeros, even when an isolated double zero lies outside the intervals. A polynomial with even powers alone is reduced with $u=x^2$ to a polynomial of half the degree, and its graph is symmetric. A double zero describes a level that reaches the limit without exceeding it. Tamaru and the colony decide to raise the embankment by ten centimetres in the lowest stretch.

## Check questions {#controllo}

::: esercizio A sign table [medio]
Solve $(x+1)(x-3)(x-5)>0$.
>>> soluzione
Simple zeros $-1$, 3, 5; positive leading coefficient. Positive sign for $x>5$, negative between 3 and 5, positive between $-1$ and 3, negative for $x<-1$. Solution: $(-1;3)\cup(5;+\infty)$.
:::

::: esercizio A biquadratic [medio]
Factorise $x^4-10x^2+9$ and solve $x^4-10x^2+9\le0$.
>>> soluzione
With $u=x^2$: $u^2-10u+9=(u-1)(u-9)$, so $(x-1)(x+1)(x-3)(x+3)$. The polynomial is negative or zero for $1\le|x|\le3$: solution $[-3;-1]\cup[1;3]$.
:::

::: esercizio A double zero [medio]
Solve $(x+4)^2(x-1)\ge0$.
>>> soluzione
The square is positive except at $-4$. For $x\neq-4$ the sign is that of $x-1$, positive or zero for $x\ge1$. We add the zero $x=-4$: solution $\{-4\}\cup[1;+\infty)$.
:::

::: esercizio Six hours of overflow [medio]
Write the forecast of the family $D(t)=-0.1\,(t+2)\big[(t-10)^2-d^2\big]$ that gives six hours of overflow, find its zeros in the interval considered and solve $D(t)\ge0$ for $t\ge0$.
>>> soluzione
Six hours mean $d=3$: $D(t)=-0.1\,(t+2)(t-7)(t-13)$. The zeros in the interval are 7 and 13, and the sign, negative at the right end, is positive between 7 and 13. Solution: $[7;13]$.
:::
