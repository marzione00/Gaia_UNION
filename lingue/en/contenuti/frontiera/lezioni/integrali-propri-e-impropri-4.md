---
unit: integrali-propri-e-impropri-4
titolo: Improper integrals
sottotitolo: Infinite regions with finite area, from the escape of a rocket to the mean life of an atom
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Work over an infinite distance
A rocket must move away from the Earth and never return. Gravity always pulls it, at any distance, and the road is infinite: the work to be done is a sum of infinitely many positive contributions. And yet at departure a speed of $11.2$ kilometres per second is enough. How can an expense that goes on for ever have a finite total?
:::

The same question arose for series: infinitely many terms can have a sum. Here the terms are strips, and the region extends without end along the axis, or rises without end near a point. In both cases the integral is defined as a limit of ordinary integrals. Then a criterion is needed to know whether that limit exists, often without calculating it.

## The idea in words {#idea}

::: idea A race between width and height
The region lengthens and thins at the same time. If it thins fast enough the area has a ceiling; if it thins too slowly it grows beyond every limit. The border passes through $\tfrac1x$, which lies on the wrong side.
:::

Think of a stripe of paint that a painter lays down while walking in a straight line. At every step the line left behind is thinner. If every line is half the previous one, a bucket is enough for eternity, with some to spare. If the lines decrease like $\tfrac12,\tfrac13,\tfrac14,\dots$ no bucket is large enough, because the need keeps growing, although with exasperating slowness.

The same holds vertically. Under $\tfrac1{\sqrt x}$ between $0$ and $1$ the region is unboundedly high, and its area is $2$: the spire is infinite and so thin that it contains little.

The analogy has two limits.

- The painter proceeds in steps. An integral flows continuously, and the comparison with a series must be justified.
- Paint has a minimum thickness, that of a molecule. Mathematical area can be as thin as we like.

## The guided experiment {#esperimento}

::: previsione Logarithmic divergence
The area under $\tfrac1x$ from $1$ to $1\,000\,000$ is about:
( ) $1$
(x) $14$
( ) $1000$
( ) $500\,000$
>>> esito
It is $\ln(10^6)=13.8$. The area grows by $2.3$ every time the distance is multiplied by ten. To reach $100$ we would need $x\approx2.7\cdot10^{43}$. It grows without end, and no numerical experiment would tell it apart with certainty from one that stops.
:::

::: laboratorio funzioni
{"vista":"improprio","f":"1/x^2","a":1,"b":3,"fino":1000,"limite":1,"scelte":[{"nome":"1/x²","f":"1/x^2","a":1,"b":3,"fino":1000,"limite":1},{"nome":"1/x","f":"1/x","a":1,"b":3,"fino":1000,"limite":null},{"nome":"1/x^(3/2)","f":"1/x^1.5","a":1,"b":3,"fino":1000,"limite":2},{"nome":"e^(−x)","f":"exp(-x)","a":0,"b":2,"fino":20,"limite":1}]}
---
For each function look for the point $b$ after which less than $0.01$ is missing from the limiting value. In which case is a little enough, in which do we have to go very far? Then compare $\tfrac1x$ with $\tfrac1{x^{1.5}}$ in the first ten steps: at a glance, can the one that stops be recognised?
:::

For $e^{-x}$ it is enough to reach $4.6$; for $\tfrac1{x^2}$ we need $100$; for $\tfrac1{x^{1.5}}$ we would need $40\,000$, beyond the range of the laboratory. Near the origin the three curves resemble each other. The behaviour far away decides, and there only the orders of magnitude count. This is why a numerical calculation alone can deceive: a sum that moves little may be close to its final value, or may be a logarithm growing patiently. First we establish that the integral converges, then we calculate it.

## The formalism {#formalismo}

::: definizione Improper integral
$\displaystyle\int_a^\infty f(x)\,dx=\lim_{b\to\infty}\int_a^bf(x)\,dx$. If $f$ is unbounded near $a$, $\displaystyle\int_a^bf(x)\,dx=\lim_{c\to a^+}\int_c^bf(x)\,dx$. The integral **converges** if the limit exists and is finite, otherwise it **diverges**.
:::

::: lettura The area gathered and the tail
{"w":412,"h":250,"items":[{"t":"poly","pts":[[78,216],[78.0,64.0],[80.1,75.5],[82.2,85.7],[84.2,94.8],[86.3,103.0],[88.4,110.4],[90.5,117.1],[92.6,123.2],[94.6,128.8],[96.7,133.8],[98.8,138.4],[100.9,142.7],[103.0,146.6],[105.0,150.2],[107.1,153.5],[109.2,156.6],[111.3,159.5],[113.4,162.1],[115.4,164.6],[117.5,166.9],[119.6,169.1],[121.7,171.1],[123.8,173.0],[125.8,174.8],[127.9,176.4],[130.0,178.0],[132.1,179.5],[134.2,180.9],[136.2,182.2],[138.3,183.4],[140.4,184.6],[142.5,185.7],[144.6,186.8],[146.6,187.8],[148.7,188.7],[150.8,189.6],[152.9,190.5],[155.0,191.3],[157.0,192.1],[159.1,192.8],[161.2,193.5],[163.3,194.2],[165.4,194.8],[167.4,195.5],[169.5,196.0],[171.6,196.6],[173.7,197.2],[175.8,197.7],[177.8,198.2],[179.9,198.7],[182.0,199.1],[184.1,199.6],[186.2,200.0],[188.2,200.4],[190.3,200.8],[192.4,201.2],[194.5,201.5],[196.6,201.9],[198.6,202.2],[200.7,202.5],[202.8,202.9],[202.8,216]],"close":true,"fill":true,"c":"force2","parte":"a"},{"t":"poly","pts":[[202.8,216],[202.8,202.9],[206.1,203.3],[209.4,203.8],[212.7,204.2],[216.0,204.6],[219.3,205.0],[222.6,205.4],[225.9,205.7],[229.1,206.0],[232.4,206.4],[235.7,206.7],[239.0,206.9],[242.3,207.2],[245.6,207.5],[248.9,207.7],[252.2,208.0],[255.5,208.2],[258.8,208.4],[262.1,208.6],[265.4,208.8],[268.7,209.0],[272.0,209.2],[275.3,209.4],[278.5,209.6],[281.8,209.7],[285.1,209.9],[288.4,210.0],[291.7,210.2],[295.0,210.3],[298.3,210.5],[301.6,210.6],[304.9,210.7],[308.2,210.8],[311.5,211.0],[314.8,211.1],[318.1,211.2],[321.4,211.3],[324.7,211.4],[327.9,211.5],[331.2,211.6],[334.5,211.7],[337.8,211.8],[341.1,211.9],[344.4,211.9],[347.7,212.0],[351.0,212.1],[354.3,212.2],[357.6,212.3],[360.9,212.3],[364.2,212.4],[367.5,212.5],[370.8,212.5],[374.1,212.6],[377.3,212.7],[380.6,212.7],[383.9,212.8],[387.2,212.9],[390.5,212.9],[393.8,213.0],[397.1,213.0],[400.4,213.1],[400.4,216]],"close":true,"fill":true,"c":"force","parte":"c"},{"t":"line","p":[20.8,216,405.6,216],"c":"muted","w":1.4},{"t":"line","p":[26,225.1,26,26.0],"c":"muted","w":1.4},{"t":"poly","pts":[[72.8,28.3],[78.3,65.5],[83.7,92.6],[89.2,113.0],[94.6,128.8],[100.1,141.1],[105.6,151.1],[111.0,159.1],[116.5,165.8],[121.9,171.3],[127.4,176.0],[132.9,180.0],[138.3,183.4],[143.8,186.4],[149.2,188.9],[154.7,191.2],[160.2,193.2],[165.6,194.9],[171.1,196.5],[176.5,197.9],[182.0,199.1],[187.5,200.2],[192.9,201.2],[198.4,202.2],[203.8,203.0],[209.3,203.8],[214.8,204.5],[220.2,205.1],[225.7,205.7],[231.1,206.2],[236.6,206.7],[242.1,207.2],[247.5,207.6],[253.0,208.0],[258.4,208.4],[263.9,208.7],[269.4,209.1],[274.8,209.4],[280.3,209.6],[285.7,209.9],[291.2,210.2],[296.7,210.4],[302.1,210.6],[307.6,210.8],[313.0,211.0],[318.5,211.2],[324.0,211.4],[329.4,211.5],[334.9,211.7],[340.3,211.8],[345.8,212.0],[351.3,212.1],[356.7,212.2],[362.2,212.4],[367.6,212.5],[373.1,212.6],[378.6,212.7],[384.0,212.8],[389.5,212.9],[394.9,213.0],[400.4,213.1]],"c":"ax","w":3},{"t":"line","p":[202.8,223.6,202.8,121.8],"c":"force3","w":2.6,"dash":true,"parte":"b"},{"t":"text","p":[202.8,240],"s":"b","size":18,"c":"force3","i":true,"parte":"b"},{"t":"text","p":[78,237],"s":"1","size":16,"c":"muted"},{"t":"text","p":[154.6,112.4],"s":"1 − 1/b","size":17,"c":"force2","a":"start","parte":"a"},{"t":"text","p":[274.4,185.6],"s":"1/b","size":17,"c":"force","parte":"c"},{"t":"text","p":[345.2,185.6],"s":"tail","size":15,"c":"force","parte":"c"}]}
---
$$\int_1^\infty\frac{dx}{x^2}=\parte{a}{1-\frac1b}+\parte{c}{\frac1b}\qquad\parte{b}{b\to\infty}$$

[a] $1-\tfrac1b$ : the area already gathered, an ordinary integral
[c] $\tfrac1b$ : the tail, infinite in length and lighter and lighter
[b] $b$ : the moving boundary: shifting it makes the tail vanish
:::

::: legge Integrals of powers
$\displaystyle\int_1^\infty\frac{dx}{x^p}$ converges for $p>1$, with value $\tfrac1{p-1}$, and diverges for $p\le1$. $\displaystyle\int_0^1\frac{dx}{x^p}$ converges for $p<1$, with value $\tfrac1{1-p}$, and diverges for $p\ge1$.
:::

The two halves mirror each other. Far away it is necessary to fall fast, near zero to rise slowly. The function $\tfrac1x$ sits exactly on the boundary and fails in both.

Almost all other integrals are judged by comparison, without calculating them. With $f$ and $g$ positive:

- if $f\le g$ and $\int g$ converges, so does $\int f$; if $f\ge g$ and $\int g$ diverges, so does $\int f$;
- if $\tfrac fg$ tends to a positive number, the two integrals share the same fate: the dominant term is enough;
- if $\int|f|$ converges, so does $\int f$: the signs can only help.

An integral with several difficulties is divided into pieces with one difficulty each, and every piece must converge. $\int_0^\infty\tfrac{dx}{\sqrt x\,(1+x)}$ is bad at both ends: near zero it resembles $x^{-1/2}$ and converges, far away it resembles $x^{-3/2}$ and converges. With the substitution $x=t^2$ we also find the value, $\pi$.

The same comparison links integrals and series. If $f$ is positive and decreasing, $\sum f(n)$ and $\int_1^\infty f(x)\,dx$ converge together or diverge together: the strips of width one on the right lie below the curve, those on the left above. This is why $\sum\tfrac1n$ diverges like the logarithm and $\sum\tfrac1{n^2}$ converges.

::: approfondimento Torricelli's solid
Rotating $y=\tfrac1x$, for $x\ge1$, around the axis gives an infinitely long trumpet. Its volume is $\int_1^\infty\tfrac\pi{x^2}dx=\pi$; its surface exceeds $2\pi\int_1^\infty\tfrac{dx}x$, which is infinite. It can be filled with paint and there is too little paint to cover it. Evangelista Torricelli discovered the result in 1641, and philosophers were troubled by it: Hobbes wrote that to understand it one had to be mad, rather than a logician or a geometer. The paradox dissolves by looking at the units: volume is measured in cubic metres, surface in square metres, and painting uses a layer of constant thickness, which beyond a certain point is wider than the trumpet itself.
:::

## The proofs {#dimostrazione}

**Powers far away.** For $p\neq1$ we have $\int_1^bx^{-p}dx=\tfrac{b^{1-p}-1}{1-p}$. If $p>1$ the power $b^{1-p}$ tends to zero and $\tfrac1{p-1}$ remains; if $p<1$ it grows without limit. For $p=1$ the integral is $\ln b$, which diverges. $\square$

**The comparison.** Let $0\le f\le g$. The function $A(b)=\int_a^bf$ is increasing, because $f\ge0$, and stays below $\int_a^\infty g$. An increasing bounded function has a limit, by the completeness of the real numbers. $\square$

**The tail of the bell curve.** For $x\ge L$ we have $1\le\tfrac xL$, hence $\int_L^\infty e^{-x^2}dx\le\tfrac1L\int_L^\infty x\,e^{-x^2}dx=\tfrac{e^{-L^2}}{2L}$. For $L=5$ the ceiling is $1.4\cdot10^{-12}$: stopping there is enough for any use. $\square$

## Worked examples {#esempi}

::: esempio Escape velocity
How much work is needed to take a mass $m$ from the surface of the Earth, of radius $R=6371$ km, infinitely far away?

**The integral.** The force at distance $r$ is $mg\tfrac{R^2}{r^2}$, with $g=9.81$ m/s². $W=\int_R^\infty mg\tfrac{R^2}{r^2}\,dr=mgR^2\left[-\tfrac1r\right]_R^\infty=mgR$.

**The meaning.** Leaving the well for ever costs as much as climbing one Earth radius with constant gravity.

**The speed.** $\tfrac12mv^2=mgR$ gives $v=\sqrt{2gR}=11.2$ km/s, the same for a stone and for a spaceship. The calculation neglects the air, which for a real launch adds a considerable expense in the first kilometres.
:::

::: esempio Mean lifetime of a radioactive nucleus
A carbon-14 nucleus decays with probability density $\lambda e^{-\lambda t}$, and half of the nuclei decay in $5730$ years. What is the mean life?

**The total.** $\int_0^\infty\lambda e^{-\lambda t}dt=\big[-e^{-\lambda t}\big]_0^\infty=1$: sooner or later every nucleus decays.

**The mean.** By parts, $\int_0^\infty t\,\lambda e^{-\lambda t}dt=\big[-t\,e^{-\lambda t}\big]_0^\infty+\int_0^\infty e^{-\lambda t}dt=\tfrac1\lambda$.

**The number.** From $e^{-5730\lambda}=\tfrac12$ we have $\tfrac1\lambda=\tfrac{5730}{\ln2}=8267$ years, more than the half-life: the few long-lived nuclei raise the mean.
:::

::: esempio Comparison test
Does $\int_1^\infty\tfrac{\sqrt x+3}{x^2+\sin x}\,dx$ converge? And how much does the tail after $x=10\,000$ weigh?

**The dominant term.** Far away the numerator behaves like $\sqrt x$, the denominator like $x^2$: the ratio with $x^{-3/2}$ tends to $1$. Since $\tfrac32>1$, it converges.

**The tail.** About $\int_{10^4}^\infty x^{-3/2}dx=\tfrac2{\sqrt{10^4}}=0.02$. To have three correct decimals with strips alone we would have to go beyond sixteen million; it pays to add the estimate of the tail to the calculated value.
:::

The program cuts the bell curve $e^{-x^2}$ farther and farther away. The second column is the area up to the cut, the third the ceiling of the tail.

```python Cutting a tail with a guarantee
from math import exp, pi, sqrt

def area(L, n=2000):
    h = L / n
    return h * sum(exp(-((k + 0.5) * h) ** 2) for k in range(n))

for L in (1, 2, 3, 4, 5):
    ceiling = exp(-L * L) / (2 * L)
    print(f"L = {L}: {area(L):.7f}   {ceiling:.1e}")
print(f"exact value: {sqrt(pi) / 2:.7f}")
>>> uscita
L = 1: 0.7468241   1.8e-01
L = 2: 0.8820814   4.6e-03
L = 3: 0.8862073   2.1e-05
L = 4: 0.8862269   1.4e-08
L = 5: 0.8862269   1.4e-12
exact value: 0.8862269
```

With $L=4$ the seven digits printed are already all correct. The value $\tfrac{\sqrt\pi}2$ is proved with double integrals, in one of the next stations.

## Common mistakes {#errori}

::: errore Vanishing integrand and convergence
$\tfrac1x$ tends to zero and its area is infinite. Going to zero is necessary in ordinary cases and remains insufficient: the speed matters.
:::

::: errore Compensation of two infinities
$\int_{-\infty}^\infty x\,dx$ looks like zero by symmetry. The definition asks that the two halves converge each on its own, and here both diverge: the integral does not exist.
:::

::: errore Neglected interior singularity
$\int_0^3\tfrac{dx}{(x-1)^2}$ is improper at $x=1$, inside the interval. We split there, and each piece diverges. The end points are only the first place to look.
:::

## Exercises {#esercizi}

::: esercizio Computation of two improper integrals [base]
Calculate $\int_0^\infty e^{-3x}dx$ and $\int_0^1\tfrac{dx}{\sqrt x}$.
>>> soluzione
**The first.** $\left[-\tfrac13e^{-3x}\right]_0^b=\tfrac13(1-e^{-3b})\to\tfrac13$.
---
**The second.** $\big[2\sqrt x\big]_c^1=2-2\sqrt c\to2$ for $c\to0^+$.
:::

::: esercizio Study of convergence [base]
Decide without calculating: $\int_1^\infty\tfrac{dx}{x^2+\sqrt x}$, $\int_1^\infty\tfrac{x}{x^2+5}\,dx$, $\int_0^1\tfrac{\cos x}{x^{1/3}}\,dx$.
>>> soluzione
**The first.** It lies below $\tfrac1{x^2}$: it converges.
---
**The second.** Far away it behaves like $\tfrac1x$: it diverges.
---
**The third.** Near zero it is like $x^{-1/3}$, with $p=\tfrac13<1$: it converges.
:::

::: esercizio Energy dissipated by a capacitor [medio]
A capacitor of capacitance $C$, charged to voltage $V$, discharges through a resistance $R$. The dissipated power is $P(t)=\tfrac{V^2}Re^{-2t/RC}$. Find the total energy. What is the role of $R$?
>>> soluzione
**The integral.** $\int_0^\infty\tfrac{V^2}Re^{-2t/RC}dt=\tfrac{V^2}R\cdot\tfrac{RC}2=\tfrac12CV^2$.
---
**The reading.** $R$ cancels: it decides how long the energy takes to leave, while the total was already written in the initial charge.
:::

::: esercizio Gamma function and factorial [medio]
Show that $\Gamma_n=\int_0^\infty x^ne^{-x}dx$ satisfies $\Gamma_n=n\,\Gamma_{n-1}$ and deduce $\Gamma_n=n!$.
>>> soluzione
**The parts.** $\big[-x^ne^{-x}\big]_0^\infty+n\int_0^\infty x^{n-1}e^{-x}dx$, and the first term is zero because the exponential beats every power.
---
**The chain.** $\Gamma_0=\int_0^\infty e^{-x}dx=1$, hence $\Gamma_n=n(n-1)\cdots1=n!$.
---
**The gain.** The integral makes sense for $n=\tfrac12$ too: the factorial extends to the numbers between the integers, and $\Gamma_{1/2}=\tfrac{\sqrt\pi}2$.
:::

::: esercizio Dirichlet integral [avanzato]
Prove by parts that $\int_1^\infty\tfrac{\sin x}x\,dx$ converges. Why does the comparison with $\tfrac1x$ alone leave the question open?
>>> soluzione
**The parts.** $\int_1^b\tfrac{\sin x}x\,dx=\left[-\tfrac{\cos x}x\right]_1^b-\int_1^b\tfrac{\cos x}{x^2}\,dx$.
---
**The two pieces.** The first tends to $\cos1$. The second converges absolutely, because $\left\vert\tfrac{\cos x}{x^2}\right\vert\le\tfrac1{x^2}$.
---
**The comparison.** $\left\vert\tfrac{\sin x}x\right\vert\le\tfrac1x$, which diverges: an infinite ceiling carries no information. In fact $\int_1^\infty\left\vert\tfrac{\sin x}x\right\vert dx$ diverges, and the convergence comes from the cancellations, as in the alternating harmonic series.
:::

## Did you get it? {#domande}

::: domanda Upper bound and value of the integral
$0\le f(x)\le\tfrac5{x^3}$ for $x\ge1$, with $f$ continuous. What do we know about $\int_1^\infty f(x)\,dx$?
( ) It is $\tfrac52$. | That is the value of the ceiling, and the integral of $f$ can be smaller.
(x) It converges, to a value between $0$ and $\tfrac52$. | The comparison gives convergence and a ceiling: $5\cdot\tfrac12$.
( ) Nothing, as long as there is no antiderivative. | The comparison serves precisely to do without one.
:::

::: domanda Divergence near zero
Which of these integrals between $0$ and $1$ diverges?
( ) $\int_0^1x^{-0.9}dx$ | $p=0.9<1$: it converges to $10$.
(x) $\int_0^1x^{-1.1}dx$ | $p=1.1>1$: near zero it rises too fast.
( ) $\int_0^1\ln x\,dx$ | The logarithm grows more slowly than any power: it is $-1$.
:::

::: domanda Integral test
Knowing that $\int_2^\infty\tfrac{dx}{x\ln x}$ diverges, what do we conclude about $\sum_{n\ge2}\tfrac1{n\ln n}$?
(x) The series diverges too. | The function is positive and decreasing: integral and series share the same fate.
( ) The series converges, because it adds only isolated points. | Every term is worth a strip of width one.
( ) Nothing: integrals and series are different objects. | The integral test links them, under these hypotheses.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An improper integral is a limit of ordinary integrals.
- Far away $\tfrac1{x^p}$ converges for $p>1$, near zero for $p<1$.
- The dominant term decides, by comparison.
- Before calculating we look for the bad points, inside the interval too.
:::

**Before this lesson**: [Determination of antiderivatives](unit:integrali-propri-e-impropri-3).

**After this lesson**: [Power series](unit:serie-di-potenze-e-di-fourier-1).

**Further reading**: P. Mancosu, *Philosophy of Mathematics and Mathematical Practice in the Seventeenth Century*, on Torricelli's trumpet; M. Spivak, *Calculus*, chapter 19.
