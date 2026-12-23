---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from a change of sign between 1 and 2 to the level of the ice that a crane can lift, with the depth of a crater, the radius of a boulder, three roots to be separated, Kepler’s equation and an uncertain contact
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: intermediate value theorem for zeros; existence of a root; uniqueness and strict monotonicity; monotonicity proved without derivatives; separating the roots; tabulation and sign changes; bisection method; maximum error of the midpoint; number of steps needed; residual; certifying an approximation; checking in the original equations
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraph “Worked exercises”; original problems written for this planet
---
## The data {#dati}

Some problems concern the colony {{colonia}} and its surroundings. The Crater Ulcor is 70 m wide and 7 m deep, and its rim is still sharp. The Saxum Ulcor has a mass of about 430 t. Gravity is {{gRel|2}} times that of the Earth. The shapes of the crater and of the boulder are simplified into a spherical cap and a sphere, and the tanks, the crane and the contact measurements are invented for the exercises.

## How to check a result {#verifica}

An approximate root is checked in three ways. We substitute it in the original equation, and the residual must be small, remembering that a small residual on its own guarantees little. We calculate the function at two nearby points, one on each side, and the signs must be opposite: it is the certification, and the error is at most half the distance between the two points. Finally we compare the calculation error with the uncertainty of the data, and report only the figures that the data support. When uniqueness is proved, monotonicity must be checked on the whole interval considered.

## Basic level {#base}

::: esercizio A change of sign [base]
Show that $x^3+x-3=0$ has at least one root in $(1;2)$.
>>> soluzione
$f(x)=x^3+x-3$ is a polynomial, so it is continuous. $f(1)=-1$ and $f(2)=7$ have opposite signs, and the intermediate zero theorem guarantees at least one root between 1 and 2.
:::

::: esercizio The same root is unique [base]
Prove without derivatives that $x^3+x-3$ is strictly increasing on the whole line.
>>> soluzione
$x^3$ and $x$ are strictly increasing, and so is the sum of two strictly increasing functions. The root of the previous exercise is therefore the only real root.
:::

::: esercizio Two steps [base]
Make two bisection steps for $x^3+x-3$ from $[1;2]$. Report the final interval, the midpoint and the guaranteed error.
>>> soluzione
$f(1.5)=1.875>0$: $[1;1.5]$. $f(1.25)\approx0.203>0$: $[1;1.25]$. Midpoint 1.125, error at most 0.125.
:::

::: esercizio How many steps [base]
How many bisection steps are needed, starting from $[1;2]$, to guarantee an error of the midpoint not greater than 0.001?
>>> soluzione
$1/2^{n+1}\le0.001$ requires $2^{n+1}\ge1000$; $2^{10}=1024$, so $n+1=10$ and $n=9$.
:::

::: esercizio Equal signs at the ends [base]
For $f(x)=x^2-2.5x+1.5$ we have $f(0)=1.5$ and $f(3)=3$. Show that in $[0;3]$ there are two roots all the same, calculating $f(1.25)$.
>>> soluzione
$f(1.25)=1.5625-3.125+1.5=-0.0625<0$. The changes of sign in $(0;1.25)$ and in $(1.25;3)$ give two roots, which are 1 and 1.5.
:::

## Intermediate level {#medio}

::: esercizio The depth of the crater [medio]
A spherical cap with base radius $a$ and height $h$ has volume $V=\pi h\,(3a^2+h^2)/6$. With $a=35$ m, the volume of the Crater Ulcor is about 13,650 m³. What depth would an equally wide crater with a volume of 10,000 m³ have? Find the interval of a tenth of a metre that contains it.
>>> soluzione
$V$ grows with $h$. $V(5)\approx9687$ and $V(6)\approx11{,}658$; then $V(5.1)\approx9883$ and $V(5.2)\approx10{,}080$. The depth lies between 5.1 and 5.2 m, about 5.16 m.
:::

::: esercizio The radius of the boulder [medio]
Suppose that the Saxum Ulcor is a sphere with a density of 2700 kg/m³. Find the volume, then make two bisection steps for the radius starting from two consecutive whole metres.
>>> soluzione
$V=430{,}000/2700\approx159.3$ m³. $\tfrac43\pi\,3^3\approx113.1$ and $\tfrac43\pi\,4^3\approx268.1$: radius in $[3;4]$. $\tfrac43\pi\,3.5^3\approx179.6$: $[3;3.5]$. $\tfrac43\pi\,3.25^3\approx143.8$: $[3.25;3.5]$. Midpoint 3.375 m, error at most 0.125 m; the true value is about 3.36 m.
:::

::: esercizio Three roots to be separated [medio]
Tabulate $x^3-6x+2$ at the integers from $-3$ to $3$ and separate the roots into intervals of length 1.
>>> soluzione
Values: $-7$, $6$, $7$, $2$, $-3$, $-2$, $11$. Changes of sign in $(-3;-2)$, $(0;1)$ and $(2;3)$. A third-degree polynomial has at most three roots, so there is exactly one in each interval.
:::

::: esercizio The solution to be discarded [medio]
Solve $\sqrt{2x+1}=x-1$ and check the solutions in the original equation.
>>> soluzione
Squaring: $2x+1=x^2-2x+1$, that is, $x^2-4x=0$, with solutions 0 and 4. For $x=4$: $3=3$. For $x=0$: $1$ against $-1$, an extraneous solution.
:::

::: esercizio The residual of the two candidates [medio]
For $x^3+x-3$ compare the candidates 1.21 and 1.22: calculate the residuals and find which of the two is closer to the root, using a third value.
>>> soluzione
$f(1.21)\approx-0.0184$ and $f(1.22)\approx0.0358$: the root lies between the two. $f(1.215)\approx0.0086>0$, so the root lies between 1.21 and 1.215, closer to 1.21.
:::

## Advanced level {#avanzato}

::: esercizio Certifying four decimals [avanzato]
Certify that 1.2134 approximates the root of $x^3+x-3$ with an error of at most 0.00005.
>>> soluzione
$f(1.21335)\approx-0.00033<0$ and $f(1.21345)\approx0.00021>0$. The function is continuous, the signs are opposite, and 1.2134 is the midpoint of an interval 0.0001 long.
:::

::: esercizio Kepler with eccentricity 0.5 [avanzato]
For $E-0.5\sin E=1$ write the starting interval $[M-e;M+e]$, check the signs at the ends, prove uniqueness and calculate the number of steps for an error of $10^{-4}$.
>>> soluzione
Interval $[0.5;1.5]$: $f(0.5)\approx-0.740$ and $f(1.5)\approx0.0013$. With $|\sin E_2-\sin E_1|\le E_2-E_1$ we have $f(E_2)-f(E_1)\ge0.5\,(E_2-E_1)>0$. Steps: $1/2^{n+1}\le10^{-4}$ requires $2^{n+1}\ge10{,}000$, and $2^{14}=16{,}384$ gives $n=13$. The root is about 1.4987, very close to the right end.
:::

::: esercizio A quintic [avanzato]
Prove that $x^5+x-1=0$ has only one real root and find it between two consecutive hundredths.
>>> soluzione
$x^5+x-1$ is strictly increasing, as a sum of strictly increasing functions; $f(0)=-1$ and $f(1)=1$ give a root in $(0;1)$, the only one. $f(0.75)\approx-0.0127$ and $f(0.76)\approx0.0136$: the root lies between 0.75 and 0.76, about 0.7549.
:::

::: esercizio The smaller tank [avanzato]
A spherical tank of radius 1.2 m has a mass when empty of 1.0 t and is full of ice up to the height $h$, with a density of 0.92 t/m³. A crane guarantees 6 t. Set up the equation for the limit level, make ten bisection steps on $[0;2.4]$ and indicate which value to report.
>>> soluzione
$1.0+0.92\,V(h)=6$ with $V(h)=\pi h^2(3.6-h)/3$, that is, $V(h)\approx5.435$ m³. After ten steps the interval is about $[1.6172;1.6195]$. For a guaranteed load we report the left end, 1.617 m, which certainly lies below the root; the true value is about 1.618 m.
:::

::: esercizio An uncertain contact [avanzato]
For $g(t)=(t-2)^2-\delta$, with $\delta=0.0009\pm0.0004$, between which instants does the first contact fall? What would change with $\delta=0.0009\pm0.001$?
>>> soluzione
$\delta$ lies between 0.0005 and 0.0013, and $\sqrt\delta$ between about 0.0224 and 0.0361: the first contact falls between 1.964 and 1.978. With an uncertainty of 0.001, $\delta$ might be negative, and the very existence of the roots would become uncertain.
:::
