---
id: m03
titolo: The band of the Domus vitreae Liva
sottotitolo: [sottotitolo] Field chapter in the pressurised greenhouses, where the temperature band of the crops, the distances from the lamps and the ratios of quantities lead to absolute-value inequalities, to fractional ones with their forbidden points, to those with radicals and to systems of inequalities
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:serre
concetti: absolute value as distance; absolute-value inequalities; rational inequalities and excluded points; inequalities with radicals; systems of inequalities; intervals, intersection and union
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Fractions: distinguishing zeros and forbidden points”, “The absolute value measures a distance” and “Radicals: first the sign, then the square”
c-fl: flux
c-yr: year
---
## [tit] The temperature band {#fascia}

In the Domus vitreae Liva ten growers produce food for {{colonia}}. At this distance the star gives an energy flux {{fl|2}} times the one the Earth receives from the Sun, and a year on the planet lasts about {{yr|0}} Earth days: the greenhouses follow seasons of their own, set by lamps and heaters more than by the sky. Outside the mean temperature is {{Tc|0}} degrees; inside, Mirella Scarabelli, the grower in charge, keeps the tomatoes between 19 and 25 degrees.

Galeazzo Malaspina spends a week in the greenhouses for his end-of-year project. Mirella shows him the control panel, where the condition is written in a way that surprises him: $|T-22|\le3$. Mirella explains that 22 is the ideal temperature for that variety and 3 the greatest deviation tolerated, one way or the other.

Mirella says that the band changes during the year, because at flowering time the tomatoes stand the heat less well, and the condition becomes $|T-21|\le2$, that is $19\le T\le23$. The centre and the half-width change with the season of the plants, and the control panel reads them from a table. Galeazzo notices that the two bands have the same lower end point and different upper ones, and that the flowering band is contained in the normal one.

## [tit] The absolute value is a distance {#distanza}

The absolute value $|x-c|$ is the distance between $x$ and $c$ on the line. The condition $|x-c|\le r$, with $r\ge0$, requires $x$ to be at most $r$ away from $c$, and translates into
$$c-r\le x\le c+r.$$
For the greenhouse, $|T-22|\le3$ means $19\le T\le25$. The opposite condition, that of the alarm, is $|T-22|>3$: the temperature is outside the band, $T<19$ or $T>25$. A distance smaller than a threshold describes a centred interval, a greater distance describes two half-lines.

The sign of the threshold has to be looked at before any calculation. An absolute value is positive or zero, so $|A|<-2$ is impossible and $|A|\ge-2$ is always true, wherever $A$ has a meaning. Mirella’s panel uses three levels. With $|T-22|\le3$ the greenhouse is in normal conditions; with $3<|T-22|\le7$ a warning goes off; with $|T-22|>7$ the critical alarm goes off. The warning level is a difference of two sets: the points at most 7 away from 22, that is $[15;29]$, minus those at most 3 away, that is $[19;25]$. Two separate intervals are left, $[15;19)$ and $(25;29]$, one for the cold and one for the heat. Galeazzo draws them on three rows, one above the other, and sees that the three levels cover the whole line without overlapping: every temperature belongs to one and only one of the levels, as must happen in a good alarm system.

Galeazzo then recalls a mistake seen in class: anyone who mechanically expands $|x-2|<-1$ into $-(-1)<x-2<-1$ obtains a contradictory chain and gets confused, while it was enough to observe that a distance is never negative.

## [tit] Two lamps {#lampade}

Along the bench of the seedlings there are two lamps, one metre to the left and one metre to the right of the centre. A sensor must be placed at a point where the sum of the distances from the two lamps is at most 4 metres, because the cable that connects it to both has that length. With the axis along the bench and the origin at the centre, Galeazzo writes
$$|x-1|+|x+1|\le4.$$
The expressions inside the absolute values change sign at $-1$ and at 1, and divide the axis into three cases. For $x<-1$ they are both negative, and the sum is $(1-x)+(-x-1)=-2x$; from $-2x\le4$ it follows that $x\ge-2$, and intersecting with the case we obtain $[-2;-1)$. For $-1\le x\le1$ the sum is $(1-x)+(x+1)=2$, and $2\le4$ is always true: the whole interval $[-1;1]$ is fine. For $x>1$ the sum is $2x$, and from $2x\le4$ it follows that $x\le2$, so $(1;2]$. The cases are alternatives, and their solutions are united: $[-2;2]$.

Geometry explains the result without calculation. Between the two lamps the sum of the distances is always 2, the distance between the lamps themselves; outside, each unit of movement outwards increases the sum by 2. The graph of the sum has a horizontal stretch between $-1$ and 1 and two slanting stretches outside, and cuts the threshold 4 at $-2$ and at 2.

## [tit] Fractions: zeros and forbidden points {#frazioni}

Mirella measures the efficiency of the irrigation system with a ratio of two quantities, and the ratio must be positive or zero for the plant to work in the right direction. In simplified form, the condition is
$$\frac{x-1}{x+2}\ge0,$$
where $x$ is a setting of the pump. A quotient follows the same rule of signs as a product, with one difference: the zero of the numerator may be a solution, if the requirement includes equality, while the zero of the denominator is always forbidden. Here the numerator is zero at 1, the denominator at $-2$. The sign table gives a quotient that is positive for $x<-2$, negative between $-2$ and 1, zero at 1, positive for $x>1$. The solution set is $(-\infty;-2)\cup[1;+\infty)$: the end point 1 is included, the end point $-2$ excluded.

As we approach $-2$ the quotient grows in absolute value without limit: the vertical line $x=-2$ is an asymptote of the graph, a line that the graph never touches. Galeazzo notices that the two numbers 1 and $-2$ both separate the line into stretches of constant sign, but with different roles: the first is a zero, the second a point excluded from the domain.

The course book shows a more insidious case. In the inequality
$$\frac{(x-2)^2}{x-2}\ge0$$
the quotient can be simplified to $x-2$, but only where it exists, that is for $x\neq2$. The simplified inequality would require $x\ge2$; intersecting with the domain leaves $(2;+\infty)$. The point 2, at which the starting expression does not exist, stays excluded even though the requirement includes equality.

## [tit] A quotient to be simplified {#semplificare}

For the last check of the week Mirella uses a longer formula, and Galeazzo treats it with the method of the course book. The inequality is
$$\frac{2x^2-5x+2}{x^2+x-6}\le0.$$
The numerator factorises by grouping: $2x^2-4x-x+2=2x(x-2)-(x-2)=(2x-1)(x-2)$. The denominator is $(x+3)(x-2)$, because $3-2=1$ and $3\cdot(-2)=-6$. The domain excludes $-3$ and 2. On the domain we can cancel the common factor $x-2$ and study $(2x-1)/(x+3)$: negative between $-3$ and $\tfrac12$, zero at $\tfrac12$, positive elsewhere. The solution set is $\left(-3;\tfrac12\right]$. The point 2 stays forbidden even after the cancellation; in any case the quotient is positive on both sides of it, and the point would stay out all the same.

The same study of signs serves for domains. The root $\sqrt{(x-1)/(x+2)}$ exists where the quotient is positive or zero and the denominator is different from zero, that is, from what we saw before, on $(-\infty;-2)\cup[1;+\infty)$. A fractional inequality, in this case, decides where an expression has a meaning.

## [tit] Roots: first the sign, then the square {#radici}

Squaring preserves the order among positive or zero numbers, and only among them: $-3<2$, but $9>4$. To compare a root with another expression we must therefore check the domain and the sign of the other side before squaring.

Galeazzo solves $\sqrt{x+2}<x$. The domain of the root is $x\ge-2$. Since the root is positive or zero, for the strict inequality to hold we also need $x>0$. With both sides positive or zero squaring preserves the order, and we proceed by equivalences: $x+2<x^2$, that is $x^2-x-2>0$, that is $(x-2)(x+1)>0$, true for $x<-1$ or $x>2$. Intersecting with $x>0$ leaves $(2;+\infty)$. At 2 both sides equal 2, so the point is excluded.

The opposite direction requires the cases to be separated. In the inequality $\sqrt{x+2}\ge x$, all the values of the domain with $x\le0$ already satisfy it, because a root is positive or zero and the right-hand side is negative or zero. For $x>0$ we can square: $x+2\ge x^2$, that is $(x-2)(x+1)\le0$, true between $-1$ and 2, and so, with $x>0$, for $0<x\le2$. Uniting the two groups we obtain $[-2;2]$. The choice of the cases depends on the direction of the inequality, even when the expressions are the same.

## [tit] Several conditions together {#sistemi}

A system of inequalities requires several conditions to hold together, and its solution is the intersection of the single solutions. In the greenhouses the temperature must be within the band, $|T-22|\le3$, and a second rule, linked to humidity, requires $T\ge20$ during the irrigation hours. The intersection of $[19;25]$ with $[20;+\infty)$ is $[20;25]$. Galeazzo draws the two conditions on separate rows and a third row with only the values covered by both, as in the introductory chapter.

A system can also be impossible, if the conditions are left without common points, such as $T<19$ and $T>25$, which never happen together. The union, on the other hand, appears when one condition is enough: an alarm that goes off for a temperature outside its band or for a humidity outside its band covers the union of the two cases. Reading the conjunctions of the text well, “and” or “or”, is the first part of the solution. Mirella adds that in the greenhouse regulations the two words are written in capitals for this very reason: a technician who confuses an intersection with a union may switch off an alarm that should be on, or leave a heater on when the temperature is already high.

## What remains {#bilancio}

The absolute value is a distance, and the inequalities that contain it are read as centred intervals or as outer half-lines; when there is more than one absolute value we separate the cases and unite the solutions. In quotients the zeros of the numerator may enter the solution, those of the denominator never, even after a simplification. With roots we check the domain and the sign of the other side before squaring, and the direction decides how to separate the cases. A system intersects, an “or” unites. The sensor of the lamps ends up a metre and a half from the centre, inside the interval allowed, and the greenhouse panel still shows its condition with the absolute value.

## Check questions {#controllo}

::: esercizio [blocco] A distance [avanzato]
Solve $|2x-3|\le5$ and $|2x-3|>5$, and explain why the two sets are complementary.
>>> soluzione
The first is equivalent to $-5\le2x-3\le5$, that is $-1\le x\le4$. The second to $2x-3<-5$ or $2x-3>5$, that is $x<-1$ or $x>4$. The two conditions are the negation of each other, so every real number satisfies exactly one of the two.
:::

::: esercizio [blocco] A quotient [avanzato]
Solve $\dfrac{x+3}{x-1}<0$.
>>> soluzione
The numerator is zero at $-3$, the denominator at 1, which is excluded. The quotient is negative between $-3$ and 1. The strict requirement excludes $-3$ too: the set is $(-3;1)$.
:::

::: esercizio [blocco] A root [avanzato]
Solve $\sqrt{x+6}<x$.
>>> soluzione
The domain is $x\ge-6$, and the strict inequality requires $x>0$. Squaring: $x+6<x^2$, that is $(x-3)(x+2)>0$, true for $x<-2$ or $x>3$. With $x>0$ what is left is $(3;+\infty)$; at 3 the two sides are equal, so the end point is excluded.
:::
