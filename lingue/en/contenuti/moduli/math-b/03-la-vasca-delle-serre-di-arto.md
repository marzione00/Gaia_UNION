---
id: m03
titolo: The tank of the Arto greenhouses
sottotitolo: Field chapter in the greenhouses of the colony, where a tank of fifty cubic metres of water and seventy square metres of sheeting lead to a system that reduces to a third-degree equation with two physical solutions, to learn to separate and choose the roots, distinguish the residual from the error, carry the approximation back into the original equations and certify a value found with another method
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:serre
concetti: separating the roots; uniqueness and strict monotonicity; monotonicity proved without derivatives; residual; error on the root; checking in the original equations; certifying an approximation; comparison between methods
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraph “From the exact solution to the controlled error”, and worked exercises B.06 and B.12; the measurements of the tank are invented
---
## A tank and two conditions {#vasca}

In the Domus vitreae Arto ten growers produce part of the food of {{colonia}}. At this distance the orange star gives a flux equal to {{flux|2}} times that on the Earth, and the year, of {{year|0}} Earth days, marks out short seasons. The water arrives from the colony, and the growers want a reserve of their own: a tank with a square base, dug into the floor of the greenhouse, that holds 50 m³. To line it they have available 70 m² of waterproof sheeting, recovered from a decommissioned module, which must cover the bottom and the four walls, with nothing left over.

In a sealed colony every material arrives from far away or is recovered, and the sheeting, strong and flexible, must be cut without waste, all the more so because recovering another roll would take months: the growers want to know, before digging, which measurements use exactly all the sheeting and nothing more. Nerina Orlandini brings the problem to the class. With $x$ the side of the base and $y$ the depth, in metres, the two conditions are
$$x^2y=50,\qquad x^2+4xy=70.$$
Iacopo Testoni obtains $y$ from the first, $y=50/x^2$, and substitutes it in the second: $x^2+\tfrac{200}{x}=70$. Multiplying by $x$, which is positive,
$$f(x)=x^3-70x+200=0.$$

## How many solutions {#quante}

Iacopo looks for the rational candidates among the divisors of 200, and the plausible ones all fail: $f(4)=-16$, $f(5)=-25$, $f(8)=152$. The roots, if there are any, have a decimal part. A table of values separates them:

| $x$ | 0 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|
| $f(x)$ | 200 | 17 | $-16$ | $-25$ | $-4$ | 53 |

Two changes of sign, between 3 and 4 and between 6 and 7: by the intermediate zero theorem there are at least two positive roots. A third root, negative, lies between $-10$ and $-9$, where $f(-10)=-100$ and $f(-9)=101$; for the side of a tank it makes no sense.

Nerina asks whether other roots may be hiding in the two intervals. To answer we need monotonicity, and Iacopo proves it without derivatives, as for the plastic number. For $x<y$,
$$f(y)-f(x)=(y-x)\,(y^2+xy+x^2-70).$$
If $x$ and $y$ are both at least 5, the second bracket is at least $25+25+25-70=5$, positive: $f$ is strictly increasing on $[5;+\infty)$, and has a single root there. If $x$ and $y$ both lie between 0 and 4.8, the bracket is at most $3\cdot4.8^2-70\approx-0.9$, negative: $f$ is strictly decreasing on $[0;\,4.8]$, and has a single root there. The positive roots are exactly two, one between 3 and 4 and one between 6 and 7.

## Two possible tanks {#scelta}

The two roots correspond to two different tanks, both with 50 m³ and 70 m² of sheeting. With the side close to 3.4 m the depth is $y=50/x^2\approx4.2$ m: a narrow, deep tank. With the side close to 6.1 m the depth is about 1.3 m: a wide, shallow tank. The calculation on its own does not choose. The growers choose: a tank more than four metres deep would be difficult to clean and dangerous, and the pressure at the bottom would put the sheeting to the test. They take the shallow tank. Iacopo stresses that the problem has two solutions, and that a procedure able to return only one of them, without saying so, would have hidden a choice.

## If there were less sheeting {#telo}

A grower asks what would have happened with less sheeting. Iacopo rewrites the condition as $A(x)=x^2+\tfrac{200}{x}$, the area of sheeting necessary for a tank of 50 m³ with side $x$, and tabulates it: $A(4)=66$, $A(4.5)\approx64.7$, $A(4.64)\approx64.6$, $A(5)=65$, $A(6)\approx69.3$. The sheeting needed is a minimum for a side close to 4.64 m, that is, for a tank with the depth equal to half the side, and is about 64.6 m². With 70 m² there are two possible tanks, one to the left and one to the right of the minimum. With exactly 64.6 m² the two tanks would merge into one, and the equation would have a double root. With 64 m², no tank of 50 m³ could be lined, and the equation $x^3-64x+200=0$ would be left without positive roots, as a table with all positive values for $x>0$ would show. Nerina stresses that the existence of a solution depends on the data, and that it must be checked every time the data change.

## The negative root and the domain {#dominio}

Iacopo returns to the negative root, between $-10$ and $-9$. Multiplying by $x$ the equation $x^2+\tfrac{200}x=70$ introduced no new solutions, because we multiplied by a number different from zero; the negative root really does satisfy the equation with the fraction too. It is the physical problem that excludes it, because the side of a tank is positive. The domain of a concrete problem is often narrower than that of the equation that translates it, and the roots outside the domain must be discarded for reasons that algebra alone does not know.

## The root that is needed, with bisection {#bisezione}

The growers want the side to the centimetre. Starting from $[6;7]$, an error of the midpoint of half a centimetre requires $\tfrac1{2^{n+1}}\le0.005$, that is, seven steps. Iacopo makes them: the midpoints are 6.5, 6.25, 6.125, 6.0625, 6.09375, 6.109375 and 6.1015625, and the final interval is $[6.09375;\,6.1015625]$. The midpoint, 6.098, has a guaranteed error of four millimetres.

## The residual is not the error {#residuo}

Iacopo notices that $f(6.1)\approx-0.019$, a very small number, and proposes taking 6.1 as the answer, because there the function almost vanishes. Nerina asks how far 6.1 is from the root. The number $f(6.1)$ is called the residual: it measures by how much the approximation fails to satisfy the equation, and leaves open its distance from the solution. The two numbers are linked by the steepness of the function. Near 6.1, $f$ grows by about 42 for every metre, as $f(6)=-4$ and $f(6.2)\approx4.3$ show; a residual of 0.019 therefore corresponds to a deviation of about $0.019/42\approx0.0005$ m, half a millimetre.

For a very flat function the link changes completely. For $g(x)=10^{-6}\,x$, the only root is 0, and at $x=1$ the residual is a mere $10^{-6}$, while the error is 1. A small residual becomes a small error only if we know that the function is steep enough. The bisection interval, instead, concerns the position of the root directly, and does without this information.

## Returning to the original equations {#ritorno}

The tank is described by two unknowns, and the approximation of $x$ must be carried over into the other. With $x\approx6.100$ we obtain $y=50/x^2\approx1.344$ m. Iacopo checks both initial equations: $x^2y\approx37.21\cdot1.344\approx50.0$ and $x^2+4xy\approx37.21+32.79=70.0$. The check is necessary, because the third-degree equation was obtained by multiplying by $x$, and an algebraic error in the reduction would remain invisible to every later calculation on the reduced equation.

We must also understand how much of the error on $x$ is transmitted to $y$. Since $y=50/x^2$, a relative error on $x$ becomes a relative error about twice as large on $y$: half a centimetre on 6.1 m is 0.08 per cent, and becomes 0.16 per cent on the depth, about two millimetres. For digging the tank, a more than sufficient precision: the growers’ tools do not go beyond the centimetre, and the sheeting adapts to small irregularities of the bottom.

## Certifying a value found elsewhere {#certificare}

Quirino Lazzarini, calling at the greenhouses, proposes the value that the navigation computer has found with a faster method: 6.10046. Nerina asks the class to certify it without redoing the calculation and without knowing how the computer worked. Iacopo calculates $f$ at the ends of a narrow interval around the proposed value: $f(6.1004)\approx-0.0023$ and $f(6.1005)\approx+0.0018$. The signs are opposite, $f$ is continuous and, on $[5;+\infty)$, strictly increasing: in the interval $[6.1004;\,6.1005]$ there is exactly one root, the one sought. Quirino explains that his computer uses a method that exploits the slope of the function and doubles, at every step, the number of exact digits, much faster than bisection; the class will meet it in an advanced path. The value 6.10045 lies halfway through that interval, and its error is at most half its length, five hundred-thousandths; Quirino’s value, which lies in the interval, has an error of less than a ten-thousandth.

For the certification the method that produced the number is irrelevant; what counts is that someone has shown two values of opposite sign at the ends of an interval, and the uniqueness of the root inside it.

## What remains {#bilancio}

A system is often reduced to an equation in a single unknown, which may have several acceptable solutions; a table separates them, and monotonicity on the single stretches, proved by factorising $f(y)-f(x)$, says that in each stretch there is only one. The choice between acceptable solutions belongs to the problem. The residual measures by how much the equation is not satisfied, the error how far we are from the root, and the link between the two depends on the steepness of the function. An approximation must be carried back into the original equations, and the error propagates to the other unknowns. A value found with any method is certified with a narrow interval, two opposite signs and uniqueness. The tank of the Arto greenhouses will have a side of 6.10 m and a depth of 1.34 m.

## Check questions {#controllo}

::: esercizio The deep tank [avanzato]
Make three steps of bisection for the root of $x^3-70x+200$ between 3 and 4, and calculate the depth corresponding to the final midpoint.
>>> soluzione
$f(3.5)\approx-2.1$: $[3;3.5]$. $f(3.25)\approx34.3-227.5+200=6.8$: $[3.25;3.5]$. $f(3.375)\approx38.4-236.3+200=2.2$: $[3.375;3.5]$. Midpoint 3.4375, depth $50/3.4375^2\approx4.23$ m.
:::

::: esercizio A deceptive residual [avanzato]
For $g(x)=0.001\,(x-2)$, what is the residual at $x=2.5$? And the error?
>>> soluzione
Residual $g(2.5)=0.0005$, error $|2.5-2|=0.5$: a thousand times larger than the residual, because the function grows by a mere 0.001 per unit.
:::

::: esercizio Certifying a root [avanzato]
A calculation proposes 1.4142 as a root of $x^2-2$. Certify an error of less than $10^{-4}$ with the interval $[1.4142;\,1.4143]$.
>>> soluzione
$1.4142^2=1.99996\ldots<2$ and $1.4143^2=2.00024\ldots>2$: opposite signs of $x^2-2$, increasing for $x>0$. The only positive root lies in the interval, which is $10^{-4}$ long, and 1.4142 is less than $10^{-4}$ away from it.
:::
