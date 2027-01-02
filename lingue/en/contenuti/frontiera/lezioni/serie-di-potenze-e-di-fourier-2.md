---
unit: serie-di-potenze-e-di-fourier-2
titolo: The radius of convergence
sottotitolo: Why the good zone is a circle, how it is calculated, what happens on the border
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Complex singularities and radius of convergence
The function $\tfrac1{1+x^2}$ is smooth and calm on the whole line. And yet its series, $1-x^2+x^4-x^6+\dots$, stops working exactly at $x=1$ and at $x=-1$. In the previous lesson the radius reached up to the first breakdown of the function. Where is the breakdown, if the graph shows none?
:::

The answer lies off the line, among the complex numbers. To get there we need the precise reasons for convergence: why the good zone is always symmetric around the centre, how its width is calculated by looking at the coefficients, what can be said at the border points. We also need a distinction that took mathematicians decades to bring into focus: converging at every point and converging all together are two different things.

## The idea in words {#idea}

::: idea A comparison that spreads inwards
If a power series converges at a point at distance $\rho$ from the centre, at every closer point its terms are smaller than those of a geometric series. Convergence at a single point therefore guarantees a whole disc.
:::

It is like testing the strength of the ice on a lake that thins as we move away from the shore. If it holds at ten metres, it holds at five. If it gives way at twenty, it gives way at thirty. There is a distance separating the two behaviours, and a few soundings are enough to find it: between ten and twenty metres we try at fifteen, and so on.

In the coefficients this distance is already written. If $a_n$ grows like $3^n$, the terms $a_nx^n$ behave like $(3x)^n$ and the radius is $\tfrac13$. The radius is the inverse of the rate at which the coefficients grow.

The analogy has two limits.

- On the lake the distance is measured along one direction. The points of a series lie in the complex plane, and the safe zone is a whole circle.
- Ice at the limit either gives way or holds. On the border circle the same series can converge at one point and diverge at the opposite one.

## The guided experiment {#esperimento}

::: previsione Behaviour at the endpoints of the interval
$\sum\tfrac{x^n}n$ has radius $1$. What happens at $x=1$ and at $x=-1$?
( ) it converges at both
( ) it diverges at both
( ) it converges at $1$, diverges at $-1$
(x) it diverges at $1$, converges at $-1$
>>> esito
At $1$ it is the harmonic series, which diverges. At $-1$ it has alternating signs and decreasing terms, hence it converges, to $-\ln2$. The radius says everything about the inside and the outside, and is silent about the border.
:::

::: laboratorio successioni
{"termine":"0.8^n/n","vista":"somme","limite":1.6094,"eps":0.05,"quanti":40,"scelte":[{"nome":"x = 0.8","termine":"0.8^n/n","limite":1.6094},{"nome":"x = 0.95","termine":"0.95^n/n","limite":2.9957},{"nome":"x = −1","termine":"(-1)^n/n","limite":-0.6931},{"nome":"x = 1","termine":"1/n","limite":null},{"nome":"x = −1.1","termine":"(-1)^n*1.1^n/n","limite":null}]}
---
These are the partial sums of $\sum\tfrac{x^n}n$ at five points. Move from one to the other: after how many terms do the sums enter the band? What difference is there, at a glance, between $x=0.95$ and $x=1$ in the first forty terms?
:::

As we approach the border the convergence becomes laborious: at $0.8$ a few terms are enough, at $0.95$ dozens are needed. The first forty terms at $0.95$ and at $1$ resemble each other, and yet one has a sum and the other does not. Looking at the first sums leaves the doubt; the criterion removes it.

## The formalism {#formalismo}

::: legge Existence and calculation of the radius
For every series $\sum a_n(x-c)^n$ there exists $R$, between $0$ and infinity, such that the series converges absolutely for $|x-c|<R$ and diverges for $|x-c|>R$. If the limits exist,

$$R=\lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right|\qquad\text{or}\qquad\frac1R=\lim_{n\to\infty}\sqrt[n]{|a_n|}.$$
:::

The theorem holds word for word with $x$, $c$ and $a_n$ complex: the distance $|x-c|$ is that of the plane, and the good zone is a disc. On the line we see only its diameter.

::: lettura The disc that touches the first breakdown
{"w":412,"h":284,"items":[{"t":"circle","p":[150,142,72],"c":"body","parte":"a"},{"t":"line","p":[24.0,142,380.4,142],"c":"muted","w":1.4},{"t":"line","p":[150,271.6,150,12.4],"c":"muted","w":1.4},{"t":"poly","pts":[[222.0,142.0],[221.7,135.7],[220.9,129.5],[219.5,123.4],[217.7,117.4],[215.3,111.6],[212.4,106.0],[209.0,100.7],[205.2,95.7],[200.9,91.1],[196.3,86.8],[191.3,83.0],[186.0,79.6],[180.4,76.7],[174.6,74.3],[168.6,72.5],[162.5,71.1],[156.3,70.3],[150.0,70.0],[143.7,70.3],[137.5,71.1],[131.4,72.5],[125.4,74.3],[119.6,76.7],[114.0,79.6],[108.7,83.0],[103.7,86.8],[99.1,91.1],[94.8,95.7],[91.0,100.7],[87.6,106.0],[84.7,111.6],[82.3,117.4],[80.5,123.4],[79.1,129.5],[78.3,135.7],[78.0,142.0],[78.3,148.3],[79.1,154.5],[80.5,160.6],[82.3,166.6],[84.7,172.4],[87.6,178.0],[91.0,183.3],[94.8,188.3],[99.1,192.9],[103.7,197.2],[108.7,201.0],[114.0,204.4],[119.6,207.3],[125.4,209.7],[131.4,211.5],[137.5,212.9],[143.7,213.7],[150.0,214.0],[156.3,213.7],[162.5,212.9],[168.6,211.5],[174.6,209.7],[180.4,207.3],[186.0,204.4],[191.3,201.0],[196.3,197.2],[200.9,192.9],[205.2,188.3],[209.0,183.3],[212.4,178.0],[215.3,172.4],[217.7,166.6],[219.5,160.6],[220.9,154.5],[221.7,148.3],[222.0,142.0]],"c":"force2","w":2.8,"parte":"a"},{"t":"poly","pts":[[323.8,142.0],[323.4,133.1],[322.3,124.3],[320.4,115.6],[317.7,107.2],[314.3,99.0],[310.2,91.1],[305.4,83.6],[300.0,76.5],[294.0,70.0],[287.5,64.0],[280.4,58.6],[272.9,53.8],[265.0,49.7],[256.8,46.3],[248.4,43.6],[239.7,41.7],[230.9,40.6],[222.0,40.2],[213.1,40.6],[204.3,41.7],[195.6,43.6],[187.2,46.3],[179.0,49.7],[171.1,53.8],[163.6,58.6],[156.5,64.0],[150.0,70.0],[144.0,76.5],[138.6,83.6],[133.8,91.1],[129.7,99.0],[126.3,107.2],[123.6,115.6],[121.7,124.3],[120.6,133.1],[120.2,142.0],[120.6,150.9],[121.7,159.7],[123.6,168.4],[126.3,176.8],[129.7,185.0],[133.8,192.9],[138.6,200.4],[144.0,207.5],[150.0,214.0],[156.5,220.0],[163.6,225.4],[171.1,230.2],[179.0,234.3],[187.2,237.7],[195.6,240.4],[204.3,242.3],[213.1,243.4],[222.0,243.8],[230.9,243.4],[239.7,242.3],[248.4,240.4],[256.8,237.7],[265.0,234.3],[272.9,230.2],[280.4,225.4],[287.5,220.0],[294.0,214.0],[300.0,207.5],[305.4,200.4],[310.2,192.9],[314.3,185.0],[317.7,176.8],[320.4,168.4],[322.3,159.7],[323.4,150.9],[323.8,142.0]],"c":"force3","w":2.4,"dash":true,"parte":"b"},{"t":"line","p":[150,142,150,70],"c":"force2","w":2.6,"parte":"a"},{"t":"line","p":[222,142,150,70],"c":"force3","w":2.6,"parte":"b"},{"t":"circle","p":[150,142,5],"c":"force2","parte":"a"},{"t":"circle","p":[222,142,5],"c":"force3","parte":"b"},{"t":"circle","p":[150,70,6.5],"c":"force","parte":"p"},{"t":"circle","p":[150,214,6.5],"c":"force","parte":"p"},{"t":"text","p":[136,62],"s":"i","size":20,"c":"force","i":true,"parte":"p"},{"t":"text","p":[132,234],"s":"−i","size":20,"c":"force","i":true,"parte":"p"},{"t":"text","p":[139,112.0],"s":"1","size":17,"c":"force2","parte":"a"},{"t":"text","p":[171.6,119.0],"s":"√2","size":17,"c":"force3","parte":"b"},{"t":"text","p":[139,162],"s":"0","size":16,"c":"force2","parte":"a"},{"t":"text","p":[232,162],"s":"1","size":16,"c":"force3","parte":"b"}]}
---
$$\frac1{1+z^2}\qquad\parte{p}{z=\pm i}\qquad\parte{a}{c=0,\;R=1}\qquad\parte{b}{c=1,\;R=\sqrt2}$$

[p] $\pm i$ : the two points where $1+z^2=0$: on the real line they are invisible
[a] $c=0$ : the disc widens until it touches them, at distance $1$
[b] $c=1$ : from another centre the distance is $\sqrt2$, and the disc is larger
:::

Here is the breakdown of the opening problem: $\tfrac1{1+z^2}$ blows up at $i$ and at $-i$, at distance $1$ from the centre. The real graph passes between the two points without seeing them, and the series, which reasons with the distances of the plane, feels both.

On the border we examine the points with the tests for numerical series.

| Series, $R=1$ | At $x=1$ | At $x=-1$ |
|---|---|---|
| $\sum x^n$ | diverges | diverges |
| $\sum\tfrac{x^n}n$ | diverges | converges |
| $\sum\tfrac{x^n}{n^2}$ | converges | converges |

::: definizione Uniform convergence
The functions $f_n$ converge to $f$ **uniformly** on a set $E$ if the largest error on $E$, that is $\sup_{x\in E}|f_n(x)-f(x)|$, tends to zero.
:::

Pointwise convergence leaves every $x$ its own time; uniform convergence demands a common time. $x^n$ on $[0,1)$ tends to zero at every point, and the largest error stays $1$ for every $n$, because there is always a point close enough to $1$ that is late. The limit of continuous functions converging uniformly is continuous, and the integral of the limit is the limit of the integrals. A power series converges uniformly on every disc **smaller** than its own: this is why it can be differentiated and integrated term by term.

A function equal to the sum of its series around every point is called **analytic**. Polynomials, the exponential, the sine, quotients where the denominator is different from zero are analytic. Having all the derivatives is a weaker condition, as the box below shows.

::: approfondimento Smooth function with zero Taylor series
Let $f(x)=e^{-1/x^2}$ for $x\neq0$ and $f(0)=0$. Near zero it is so flat that all its derivatives at $0$ are zero. Its Taylor series is therefore $0+0+0+\dots$, which converges everywhere, and converges to the wrong function: $f$ is positive at every point different from the origin. Cauchy presented it in 1823 against the idea, spread by Lagrange, that the derivatives at a point contained the whole function. In the complex plane the mystery is cleared up: putting $x=iy$ we have $e^{1/y^2}$, which near zero blows up. The origin, which on the line looks like the calmest point, is a very serious breakdown. Functions of this kind are precious for building perfectly smooth joins between two curves, for example in graphics and in signal theory.
:::

## The proofs {#dimostrazione}

**Convergence spreads inwards.** Take $c=0$ and suppose that $\sum a_nx_0^n$ converges. Then its terms tend to zero, and hence are bounded: $|a_nx_0^n|\le M$. For $|x|<|x_0|$ set $q=\tfrac{|x|}{|x_0|}<1$:

$$|a_nx^n|=|a_nx_0^n|\left|\frac x{x_0}\right|^n\le M\,q^n.$$

The geometric series $\sum Mq^n$ converges, and by comparison $\sum a_nx^n$ converges absolutely. If the series diverges at $x_1$, it must therefore diverge at every farther point. The supremum of the distances at which it converges is the radius $R$. $\square$

**The ratio formula.** The ratio between two consecutive terms is $\left|\tfrac{a_{n+1}}{a_n}\right||x|$, which tends to $\tfrac{|x|}R$. By the ratio test the series converges if this limit is less than $1$, diverges if it is greater. $\square$

## Worked examples {#esempi}

::: esempio Computation of four radii
Find $R$ for $\sum\tfrac{n}{2^n}x^n$, $\sum\tfrac{x^n}{n!}$, $\sum n!\,x^n$, $\sum\tfrac{x^{2n}}{9^n}$.

**The first.** $\tfrac{a_n}{a_{n+1}}=\tfrac n{2^n}\cdot\tfrac{2^{n+1}}{n+1}=\tfrac{2n}{n+1}\to2$.

**The second and the third.** For the exponential $\tfrac{a_n}{a_{n+1}}=n+1$, which grows without limit: $R$ is infinite. For $n!\,x^n$ the ratio is $\tfrac1{n+1}\to0$: the series converges only at the centre.

**The fourth.** The odd powers are missing, and the ratio formula does not apply as it stands. We set $u=\tfrac{x^2}9$: the geometric series in $u$ converges for $|u|<1$, that is $|x|<3$.
:::

::: esempio Radius from the distance of the singularities
What is the radius of the series of $f(x)=\tfrac1{x^2-2x+5}$ with centre at $0$? And at $1$?

**The breakdowns.** $x^2-2x+5=0$ for $x=1\pm2i$.

**The distances.** From $0$: $\sqrt{1+4}=\sqrt5\approx2.24$. From $1$: $2$.

**The result.** The two radii are $\sqrt5$ and $2$, found without writing a single coefficient. On the line $f$ is smooth everywhere.
:::

The program takes the opposite road: it calculates the coefficients of the tangent, from $T'=1+T^2$, and from their ratio guesses where the function breaks down.

```python Finding a breakdown from the coefficients
from fractions import Fraction as F
from math import pi, sqrt

N = 24
T = [F(0)] * (N + 1)
for n in range(N):
    square = sum(T[i] * T[n - i] for i in range(n + 1))
    T[n + 1] = (square + (n == 0)) / (n + 1)

print("coefficients:", *T[1:10:2])
for n in (1, 5, 9, 15, 21):
    print(f"n = {n:2}: R ≈ {sqrt(T[n] / T[n + 2]):.8f}")
print(f"pi/2   = {pi / 2:.8f}")
>>> uscita
coefficients: 1 1/3 2/15 17/315 62/2835
n =  1: R ≈ 1.73205081
n =  5: R ≈ 1.57181050
n =  9: R ≈ 1.57080823
n = 15: R ≈ 1.57079634
n = 21: R ≈ 1.57079633
pi/2   = 1.57079633
```

The coefficients are fractions obtained with sums and products, with no trace of angles. The radius they hide is $\tfrac\pi2$, the point where the tangent blows up.

## Common mistakes {#errori}

::: errore Radius inferred from the real graph
A function smooth on the whole line can have a finite radius. The breakdowns are looked for in the complex plane: zeros of the denominator, forbidden arguments of logarithms and roots.
:::

::: errore Endpoints included without checking
$R=1$ gives the open interval $(-1,1)$. The two ends are examined by hand, substituting and using the tests for numerical series.
:::

::: errore Illegitimate exchange of limit and integral
The functions $f_n(x)=n\,x^{n-1}$ on $[0,1)$ tend to zero at every point, and $\int_0^1f_n\,dx=1$ for every $n$. The mass escapes towards $1$: convergence there lacks uniformity, and the swap fails.
:::

## Exercises {#esercizi}

::: esercizio Ratio test for the radius [base]
Find the radius of $\sum\tfrac{x^n}{n\,3^n}$ and of $\sum\tfrac{(2n)!}{(n!)^2}x^n$.
>>> soluzione
**The first.** $\tfrac{(n+1)3^{n+1}}{n\,3^n}\to3$.
---
**The second.** $\tfrac{a_{n+1}}{a_n}=\tfrac{(2n+2)(2n+1)}{(n+1)^2}\to4$, hence $R=\tfrac14$.
:::

::: esercizio Complete convergence set [base]
Find all the real $x$ for which $\sum_{n\ge1}\tfrac{(x-2)^n}{n\,5^n}$ converges.
>>> soluzione
**The radius.** $R=5$ with centre $2$: between $-3$ and $7$.
---
**The ends.** At $7$ it is $\sum\tfrac1n$, which diverges. At $-3$ it is $\sum\tfrac{(-1)^n}n$, which converges.
---
**The set.** $-3\le x<7$.
:::

::: esercizio Singularities and radius without coefficients [medio]
Without calculating coefficients, find the radius with centre $0$ of $\tfrac{\cos x}{x^2+x-6}$ and of $\tfrac x{e^x-1}$.
>>> soluzione
**The first.** $x^2+x-6=(x-2)(x+3)$: the nearest breakdown is $2$, hence $R=2$. The cosine is calm everywhere.
---
**The second.** $e^x=1$ for $x=2\pi ik$. At $0$ the ratio tends to $1$ and the breakdown is only apparent. The next ones are $\pm2\pi i$: $R=2\pi$.
:::

::: esercizio Uniform convergence of $x^n$ [medio]
Show that $x^n$ converges uniformly to zero on $[0,0.9]$, and find how many steps are needed to be below $0.001$ on the whole interval. What changes on $[0,1)$?
>>> soluzione
**The largest error.** It is at the rightmost point: $0.9^n$, which tends to zero.
---
**The steps.** $n>\tfrac{\ln0.001}{\ln0.9}=65.6$, so $66$ steps are fine for all the points.
---
**On $[0,1)$.** For every $n$ we find $x$ with $x^n>0.5$, for example $x=0.6^{1/n}$. A common number of steps is missing.
:::

::: esercizio Series solution of a differential equation [avanzato]
Look for a power series $y=\sum a_nx^n$ with $y'=x\,y$ and $y(0)=1$. Find coefficients, radius and sum.
>>> soluzione
**The comparison.** $y'=\sum(n+1)a_{n+1}x^n$ and $xy=\sum a_{n-1}x^n$. Hence $a_1=0$ and $(n+1)a_{n+1}=a_{n-1}$.
---
**The coefficients.** The odd powers are zero; $a_{2k}=\tfrac{a_{2k-2}}{2k}=\tfrac1{2^kk!}$.
---
**The sum.** $\sum\tfrac{(x^2/2)^k}{k!}=e^{x^2/2}$, with infinite radius. The method works also when the solution has no name, and then the series becomes the answer.
:::

## Did you get it? {#domande}

::: domanda Choice of the centre of expansion
For $\tfrac1{1+x^2}$ which real centre gives the largest radius?
( ) $c=0$, the most regular point. | From $0$ the breakdowns $\pm i$ are $1$ away, the least possible on the line.
( ) The radius is the same for all centres. | The distance from $\pm i$ is $\sqrt{1+c^2}$, and changes with $c$.
(x) The farther the centre is from $0$, the larger the radius. | $\sqrt{1+c^2}$ increases without limit.
:::

::: domanda Radius from the limit of the ratio
In a series $\tfrac{a_{n+1}}{a_n}\to-4$. The radius is:
( ) $4$ | That is the growth rate of the coefficients; the radius is its inverse.
(x) $\tfrac14$ | The absolute value counts: $|4x|<1$.
( ) The series always diverges, because the ratio is negative. | The sign only indicates that the coefficients alternate.
:::

::: domanda Pointwise and uniform convergence
A sequence of continuous functions converges at every point to a function with a jump. We can conclude that:
(x) The convergence lacks uniformity. | A uniform limit of continuous functions would be continuous.
( ) There is an error in the calculations. | It really happens: $x^n$ on $[0,1]$ tends to zero before $1$ and is $1$ at $1$.
( ) The functions have a jump too. | They are continuous by hypothesis: the jump is born in the limit.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Convergence at a point guarantees the disc up to there: the good zone is a circle in the complex plane.
- The radius is read from the coefficients, or from the distance to the first complex breakdown.
- The points of the border are checked one by one.
- On smaller discs the convergence is uniform, and this authorises derivatives and integrals term by term.
:::

**Before this lesson**: [Power series](unit:serie-di-potenze-e-di-fourier-1).

**After this lesson**: [Fourier series](unit:serie-di-potenze-e-di-fourier-3).

**Further reading**: T. Needham, *Visual Complex Analysis*, chapter 2; M. Spivak, *Calculus*, chapter 24.
