---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from an orbit that alternates sides to a learning rate chosen for two curvatures, by way of a contraction, a logistic equilibrium, a subtraction to be rewritten, an interval for the square root of three, a cycle of period two, two almost parallel lines, a residual to be certified, a dual number, Kepler’s equation, a triple root, a late regulator, an exponential contraction and a numerical derivative
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: orbits and fixed points; cobweb construction; contractions and error estimates; logistic map; stability and derivative at the fixed point; cycles and multiplier; residual and forward error; conditioning; multiple roots; numerical cancellation; rounding and finite precision; Newton's method and quadratic convergence; certified intervals; dual numbers and automatic differentiation
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, problem AV-P08.01 and worked exercises B.07–B.11; original problems written for this planet
---
## The data {#dati}

Some problems take up situations met in the colony {{colonia}} and at the nearby sites: the tank of the bioreactors, the pollinators of the Vapa greenhouses, the orbit computer of the Arca observatory, the regulator of the pumps of the Riri mine, the program of the Verora outpost that learns from data. The others are abstract problems. Angles are in radians. When a problem speaks of significant digits, every intermediate result has to be rounded to that number of digits before going on.

## How to check a result {#verifica}

A fixed point is checked by substituting it into the function, and its stability with the value of the derivative. A cycle is checked by applying the function to each point and verifying that we return to the first after the expected number of steps. A contraction requires two distinct checks: that the interval is mapped into itself and that distances are reduced by a uniform factor. An approximation of a root is certified with two values at which the function has opposite signs, or by dividing the residual by a lower limit for the slope. A calculation with dual numbers is compared with the derivative obtained by hand.

The basic level applies a definition or a formula. The intermediate level combines two steps, for example a calculation and the check of its stability. The advanced level asks you to choose the method, to check the hypotheses and to discuss what happens as the parameters vary. Benvenuta Lazzarotto’s advice is to draw the cobweb construction every time the function has a single variable, to check at a glance the direction of the convergence.

## Basic level {#base}

::: esercizio Attraction without monotonicity [base]
For $g(x)=1-(x-1)/2$, find the fixed point and a formula for the orbit that starts from $x_0=0$. Is the sequence monotone? Does it converge?
>>> soluzione
The fixed point solves $p=1-(p-1)/2$, that is $p=1$. Subtracting 1 we have $x_{n+1}-1=-\frac12(x_n-1)$, so $x_n=1-(-\frac12)^n$. The sequence alternates the sides of the fixed point and is not monotone; the distance $2^{-n}$ tends to zero, and the sequence converges to 1.
:::

::: esercizio A contraction on an interval [base]
Check that $g(x)=(x+6)/4$ is a contraction on $[0,4]$, find the fixed point and the factor of the a posteriori estimate.
>>> soluzione
$g([0,4])=[\frac32,\frac52]$, contained in $[0,4]$, and $|g(x)-g(y)|=\frac14|x-y|$. The fixed point solves $4x=x+6$, that is $x=2$. The factor is $\frac{q}{1-q}=\frac{1/4}{3/4}=\frac13$.
:::

::: esercizio A logistic equilibrium [base]
For the logistic map with $r=2.8$, find the positive fixed point and the derivative there. Do small perturbations change sign?
>>> soluzione
$p=1-1/2.8\approx0.643$ and $f'(p)=2-2.8=-0.8$. The point is attracting, and the perturbations change sign at every step, being reduced by 20 per cent.
:::

::: esercizio A subtraction to be rewritten [base]
With six significant digits, calculate $\sqrt{10001}-\sqrt{10000}$ directly and with the form $1/(\sqrt{10001}+\sqrt{10000})$.
>>> soluzione
With six digits $\sqrt{10001}\approx100.005$ and $\sqrt{10000}=100.000$: the direct difference gives $0.005$, with a single significant digit. The second form gives $1/200.005\approx0.00499988$, with six correct digits.
:::

::: esercizio An interval for the square root of three [base]
Carry out two steps of Newton for $x^2-3$ starting from $x_0=2$, with exact fractions, and obtain an interval that contains $\sqrt3$.
>>> soluzione
$x_1=\frac12(2+\frac32)=\frac74$ and $x_2=\frac12(\frac74+\frac{12}7)=\frac{97}{56}$. Since $x_2\ge\sqrt3$, we have $\frac3{x_2}\le\sqrt3\le x_2$, that is $\frac{168}{97}\le\sqrt3\le\frac{97}{56}$, an interval of width $\frac1{5432}$.
:::

## Intermediate level {#medio}

::: esercizio A cycle of period two [medio]
For the logistic map with $r=3.4$, work out the points of the cycle of period two and the multiplier. Is the cycle attracting?
>>> soluzione
$\sqrt{(0.4)(4.4)}=\sqrt{1.76}\approx1.327$, so $a\approx(4.4-1.327)/6.8\approx0.452$ and $b\approx(4.4+1.327)/6.8\approx0.842$. The multiplier is $4+6.8-11.56=-0.76$, with absolute value less than 1: the cycle is attracting.
:::

::: esercizio Two almost parallel lines [medio]
Solve the system $x+y=2$, $x+1.001\,y=2.001$, then repeat with the second constant term equal to $2.002$. By how much is the change in the datum amplified?
>>> soluzione
Subtracting the equations, $0.001\,y=0.001$, so $y=1$ and $x=1$. With $2.002$ we have $y=2$ and $x=0$. A change of $0.001$ in the datum moves the solution by 1: the amplification is 1000, the inverse of $0.001$.
:::

::: esercizio A residual to be certified [medio]
For $f(x)=x^3-x-1$, the value $1.3247$ has a residual of about $-7.66\cdot10^{-5}$. Using a lower limit for the slope on $[1.3;1.4]$, find an upper bound for the error.
>>> soluzione
On $[1.3;1.4]$ we have $f'(x)=3x^2-1\ge3\cdot1.69-1=4.07$. By the mean value theorem the error is at most $7.66\cdot10^{-5}/4.07\approx1.9\cdot10^{-5}$.
:::

::: esercizio A dual number [medio]
Work out $f(2+\epsilon)$ for $f(x)=x^3-2x$ and compare with the derivative calculated by hand.
>>> soluzione
$(2+\epsilon)^3=8+12\epsilon$ and $2(2+\epsilon)=4+2\epsilon$, so $f(2+\epsilon)=4+10\epsilon$. Indeed $f(2)=4$ and $f'(x)=3x^2-2$ gives $f'(2)=10$.
:::

::: esercizio One step for Kepler’s equation [medio]
With eccentricity $0.5$ and mean anomaly $M=1$, carry out one step of Newton for $E-e\sin E=M$ starting from $E_0=1$.
>>> soluzione
$f(1)=1-0.5\sin1-1\approx-0.4207$ and $f'(1)=1-0.5\cos1\approx0.7298$. So $E_1\approx1+0.4207/0.7298\approx1.5765$.
:::

## Advanced level {#avanzato}

::: esercizio A triple root and the known multiplicity [avanzato]
For $f(x)=(x-2)^3$, Newton converges linearly with factor $\frac23$. Show that the variant $x_{n+1}=x_n-3f(x_n)/f'(x_n)$ reaches the root in one step from every $x_0\ne2$, and explain why this variant requires the multiplicity to be known.
>>> soluzione
For $x\ne2$, $f(x)/f'(x)=(x-2)/3$, so $x-3f(x)/f'(x)=x-(x-2)=2$. The variant multiplies the step by the multiplicity; with a wrong multiplicity the correction would be too large or too small, and for a simple root the factor 3 would make the root repelling, because the derivative of the new iteration there is $1-3=-2$.
:::

::: esercizio A late regulator [avanzato]
The deviation of a regulator with a delay of one step follows $e_{n+1}=e_n-0.21\,e_{n-1}$, with $e_0=e_1=10$. Find the roots of the associated equation and a formula for $e_n$. Does the deviation oscillate?
>>> soluzione
$\lambda^2-\lambda+0.21=0$ gives $\lambda=0.7$ and $\lambda=0.3$. With $e_n=A\cdot0.7^n+B\cdot0.3^n$, the conditions $A+B=10$ and $0.7A+0.3B=10$ give $A=17.5$ and $B=-7.5$. The roots are real and positive, so the deviation is reduced without oscillating; for example $e_2=10-2.1=7.9$, as the formula gives.
:::

::: esercizio One step for two curvatures [avanzato]
A loss has curvatures 1 and 9 in the two directions. Which fixed learning rate $\eta$ makes the larger of the two factors $|1-\eta|$ and $|1-9\eta|$ smallest? How much is that factor?
>>> soluzione
The maximum is smallest when the two factors have the same absolute value and opposite signs: $1-\eta=-(1-9\eta)$, that is $\eta=0.2$. Both factors are $0.8$ in absolute value, that is $(9-1)/(9+1)$: the ratio between the curvatures fixes the speed.
:::

::: esercizio An exponential contraction [avanzato]
Show that $g(x)=e^{-x}$ is a contraction on $[0.4;0.8]$, and estimate with the a priori estimate how many steps are needed from $x_0=0.5$ for an error of less than $10^{-6}$.
>>> soluzione
$g$ is decreasing: $g([0.4;0.8])=[e^{-0.8},e^{-0.4}]\approx[0.449;0.670]$, contained in the interval. Moreover $|g'(x)|=e^{-x}\le e^{-0.4}\approx0.67$. With $x_1\approx0.6065$ and $|x_1-x_0|\approx0.1065$, we need $0.67^n\cdot0.1065/0.33<10^{-6}$, that is $n\ge32$. The solution is about $0.567143$.
:::

::: esercizio The step of the numerical derivative [avanzato]
In an arithmetic in which every value of the function carries a relative error of about $10^{-16}$, $f'(0)$ is estimated for $f(x)=e^x$ with the quotient $(f(h)-f(0))/h$. Write the error as the sum of truncation and rounding, find the best step and compare with dual numbers.
>>> soluzione
Truncation is about $h/2$, because $(e^h-1)/h\approx1+h/2$; rounding up to $2\cdot10^{-16}/h$. The sum $h/2+2\cdot10^{-16}/h$ is smallest for $h=2\cdot10^{-8}$, where it is about $2\cdot10^{-8}$: about eight digits are obtained. With duals, $e^{0+\epsilon}=1+\epsilon$ gives the derivative with the precision of the arithmetic, about sixteen digits.
:::
