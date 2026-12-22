---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from a threshold that depends on the tolerance to a solution that blows up in a finite time, by way of a limit verified with a delta, the error of a tangent, a law of composition, an integral by parts, a cooling, a damped oscillation and a function of two variables along a path
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: convergence and tolerance; limit of a function; continuity and the intermediate value theorem; maxima and minima on a closed interval; derivative as linear approximation; mean value theorem and estimates; Taylor's formula and order of the error; exponential and composition law; Riemann sums and integral; substitution and integration by parts; first-order differential equations; separable equations, existence and uniqueness; oscillations and second-order equations; partial derivatives and gradient
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraph “Problemi di raccordo” and problems AV-P04.01–AV-P04.03 and AV-P04.11–AV-P04.12; original problems written for this planet
---
## The data {#dati}

Some of the problems take place in the colony {{colonia}} and in the neighbouring sites, with numbers chosen to make the calculations readable. The others are abstract problems, in which the quantities are pure numbers. Angles are always in radians, and logarithms are natural.

## How to check a result {#verifica}

A limit is checked by approaching the point with a few numerical values, and is proved by finding a threshold for every tolerance. A derivative is checked with a difference quotient with a small step. A primitive is checked by differentiating it. A solution of a differential equation is checked by substituting it in the equation and in the initial condition. A numerical result is compared with a quick estimate, to recognise errors of order of magnitude.

The problems of the basic level ask for a definition or a rule to be applied to a simple case. Those of the intermediate level combine two steps, for example a law of composition and a logarithm, or an integration and an initial condition. Those of the advanced level ask you to choose the method, to verify the hypotheses of a theorem and to discuss the interval in which the solution makes sense. Gilberta advises tackling every problem in three stages: a quick estimate of the result, the calculation, and the comparison between the two.

## Basic level {#base}

::: esercizio A threshold that depends on the tolerance [base]
Prove that $a_n=3/(2n+1)$ tends to zero by giving, for every $\varepsilon>0$, a choice of the index $N$. Can a single $N$ work for all tolerances?
>>> soluzione
We choose a natural number $N>3/(2\varepsilon)$. For $n\ge N$ we have $0<3/(2n+1)<3/(2N)<\varepsilon$. A single $N$ is impossible: $a_N$ is positive, and the tolerance $a_N/2$ excludes it.
:::

::: esercizio A limit with a delta [base]
Work out $\lim_{x\to2}\frac{x^2-4}{x-2}$ and prove it with a choice of $\delta$.
>>> soluzione
For $x\ne2$ the ratio is $x+2$, and $|x+2-4|=|x-2|$. It is enough to take $\delta=\varepsilon$: if $0<|x-2|<\varepsilon$, the distance from the limit 4 is less than $\varepsilon$.
:::

::: esercizio The extremes and the domain [base]
Study the maximum and the minimum of $f(x)=x(2-x)$ on $[0,2]$ and on $(0,2)$.
>>> soluzione
On $[0,2]$ the maximum is 1 at $x=1$, where $f'(x)=2-2x$ vanishes, and the minimum is 0 at the end points. On $(0,2)$ the maximum stays, because $x=1$ is interior; the minimum disappears, because 0 is reached only at the end points removed.
:::

::: esercizio The error of a tangent [base]
Write the tangent to $e^x$ at $x=0$ and estimate with Taylor’s formula the error at $x=0.1$. Compare it with the true error.
>>> soluzione
The tangent is $1+x$. On $[0;0.1]$ the second derivative $e^x$ is at most $e^{0.1}\approx1.105$, so the error is at most $1.105\cdot0.01/2\approx0.0055$. The true error is $e^{0.1}-1.1\approx0.0052$.
:::

::: esercizio Rectangles beneath a line [base]
Work out the lower and upper sums of $f(x)=x$ on $[0,1]$ with $n$ equal parts and their limit.
>>> soluzione
$L_n=\frac1n\sum_{k=0}^{n-1}\frac kn=\frac{n-1}{2n}$ and $U_n=\frac{n+1}{2n}$. The difference is $1/n$, and both tend to $\tfrac12$, the area of the triangle.
:::

## Intermediate level {#medio}

::: esercizio A law of composition [medio]
A positive and continuous function satisfies $F(s+t)=F(s)F(t)$ and $F(3)=8$. Find $F(1)$, $F(\tfrac13)$, $F(-2)$ and $F(t)$.
>>> soluzione
$F(1)^3=8$, so $F(1)=2$; $F(\tfrac13)=2^{1/3}$; $F(-2)=1/F(2)=\tfrac14$; $F(t)=2^t$.
:::

::: esercizio Two integrals [medio]
Work out $\int_0^\pi\sin x\,dx$ and, by parts, $\int_1^e\ln x\,dx$.
>>> soluzione
The first is $\bigl[-\cos x\bigr]_0^\pi=1+1=2$. For the second, with $u=\ln x$ and $v'=1$: $\bigl[x\ln x\bigr]_1^e-\int_1^e1\,dx=e-(e-1)=1$. Check: the derivative of $x\ln x-x$ is $\ln x$.
:::

::: esercizio A cooling [medio]
A cup at 80 degrees cools in a room at 20 degrees according to $y'=-0.5\,(y-20)$, with time in minutes. When does it reach 25 degrees?
>>> soluzione
$y=20+60e^{-0.5t}$. We need $60e^{-0.5t}=5$, that is $t=2\ln12\approx4.97$ minutes.
:::

::: esercizio A separable equation [medio]
Solve $y'=t\,y$ with $y(0)=2$ and check the solution.
>>> soluzione
The constant solution $y=0$ does not satisfy the datum. Separating, $(\ln|y|)'=t$, so $y=2e^{t^2/2}$. Check: $y'=2t\,e^{t^2/2}=t\,y$ and $y(0)=2$.
:::

::: esercizio The sine is a quiet function [medio]
Prove with the mean value theorem that $|\sin y-\sin x|\le|y-x|$ for all real numbers.
>>> soluzione
The derivative of the sine is the cosine, and $|\cos c|\le1$ for every $c$. By the mean value theorem $\sin y-\sin x=\cos c\,(y-x)$ for some $c$ between $x$ and $y$, from which the estimate follows.
:::

## Advanced level {#avanzato}

::: esercizio A damped oscillation [avanzato]
Solve $y''+2y'+5y=0$ with $y(0)=1$ and $y'(0)=0$.
>>> soluzione
The characteristic equation $r^2+2r+5=0$ has roots $-1\pm2i$. The solutions are $e^{-t}(A\cos2t+B\sin2t)$. From $y(0)=1$ it follows that $A=1$; from $y'(0)=-A+2B=0$ it follows that $B=\tfrac12$. So $y=e^{-t}\bigl(\cos2t+\tfrac12\sin2t\bigr)$.
:::

::: esercizio A mode that diffuses [avanzato]
For $D>0$ and $k>0$, check that $u(x,t)=e^{-Dk^2t}\sin(kx)$ satisfies $u_t=D\,u_{xx}$. With $k=\pi/L$, what values does it take at the boundaries $x=0$ and $x=L$?
>>> soluzione
$u_t=-Dk^2e^{-Dk^2t}\sin(kx)$ and $u_{xx}=-k^2e^{-Dk^2t}\sin(kx)$, so $u_t=D\,u_{xx}$. With $k=\pi/L$: $\sin0=0$ and $\sin\pi=0$, and the function is zero at the boundaries at every instant.
:::

::: esercizio Partial derivatives and a path [avanzato]
For $f(x,y)=x^2+xy$, work out the differential at $(1;2)$. Along $x=1+t$, $y=2-t$, work out the derivative of $f$ at $t=0$ and check it by substituting the path.
>>> soluzione
$f_x=2x+y=4$ and $f_y=x=1$, so $df=4\,dx+dy$. Along the path, $x'=1$ and $y'=-1$: the derivative is $4-1=3$. Substituting, $f=(1+t)^2+(1+t)(2-t)=3+3t$, with derivative 3.
:::

::: esercizio A solution that blows up [avanzato]
Solve $y'=y^2$ with $y(0)=2$ and give the largest interval containing zero on which the solution exists.
>>> soluzione
Separating, $-1/y=t-\tfrac12$, so $y=\frac{2}{1-2t}$. The solution exists for $t<\tfrac12$ and diverges when $t$ approaches $\tfrac12$: the law is regular, and the solution lasts a finite time.
:::

::: esercizio A unique zero [avanzato]
Prove that $x^3+x-1$ has exactly one zero in $[0,1]$, and say how many steps of bisection are needed to know it to within one thousandth.
>>> soluzione
The function is continuous and is $-1$ at 0 and $1$ at 1: by the zero theorem it vanishes at least once. The derivative $3x^2+1$ is always positive, so the function is strictly increasing and the zero is unique. 10 steps are needed, because $2^{-10}<0.001$.
:::
