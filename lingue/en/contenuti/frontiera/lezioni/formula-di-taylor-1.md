---
unit: formula-di-taylor-1
titolo: The Taylor polynomial
sottotitolo: Value, slope, curvature: every extra detail is one more degree
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Computation of the sine with elementary operations
A calculator can add and multiply. How does it answer when we press $\sin$? Inside the machine there is no circle to measure.
:::

It uses a polynomial, that is sums and products, chosen so as to be indistinguishable from the sine for all the digits shown. Finding it looks like a feat and follows from a single idea: if two curves at a point have the same height, the same slope, the same curvature and so on, nearby they are almost the same curve. It is the way computers calculate almost every function, and the way physicists simplify almost every equation.

## The idea in words {#idea}

::: idea More and more alike
A constant copies the value. A line copies the slope too. A parabola copies the curvature too. Every extra degree lets us imitate one more derivative, and the zone in which the imitation is good widens.
:::

An artist drawing a portrait starts from the position of the head, then the tilt, then the curve of the jaw, then the details. At every pass the likeness grows, and what is already drawn stays as it is: we only add.

The analogy has two limits.

- The portrait concerns the whole face. The polynomial knows the function at a single point, and far from there it can go its own way.
- A portrait with more details is always more faithful. For some functions, beyond a certain distance from the point, adding degrees makes the copy worse.

## The guided experiment {#esperimento}

::: previsione Cubic approximation of the sine
Near zero $\sin x\approx x$. With $x=1.5$ radians the line gives $1.5$, against the true value $0.9975$. What does $x-\tfrac{x^3}6+\tfrac{x^5}{120}$ give?
( ) $0.94$
(x) $1.0008$
( ) $1.2$
( ) $0.9975$ exactly
>>> esito
$1.5-0.5625+0.0633=1.0008$: an error of three thousandths, with three terms, at almost ninety degrees from the origin. With four terms the error drops to one ten-thousandth. The denominators are factorials, and grow so fast that the terms collapse.
:::

::: laboratorio funzioni
{"vista":"taylor","f":"sin(x)","x":[-7,7],"y":[-2.5,2.5],"c":0,"grado":1,"punto":1.5,"scelte":[{"nome":"sin x","f":"sin(x)","x":[-7,7],"y":[-2.5,2.5],"c":0,"grado":1,"punto":1.5},{"nome":"eˣ","f":"exp(x)","x":[-4,3],"y":[-2,10],"c":0,"grado":1,"punto":1},{"nome":"1/(1 + x²)","f":"1/(1+x^2)","x":[-3,3],"y":[-0.6,1.6],"c":0,"grado":2,"punto":0.5}]}
---
Increase the degree and watch the amber zone, where the error is below $0.05$. In the sine and in the exponential does it always grow? In the third function try the point $0.5$ and then $1.5$: what does the error do when the degree rises?
:::

For the sine and the exponential the good zone widens without stopping: with enough degrees we cover any interval. For $\tfrac1{1+x^2}$ it stops before $1$. Beyond that border every extra degree moves the polynomial away from the curve, even though the function is perfectly smooth. With degree $12$ and the point $1.5$ the error is close to ninety, while with degree $2$ it was about one and a half. The reason is discovered only by looking at the complex numbers, and is told by the station on power series.

## The formalism {#formalismo}

::: definizione Taylor polynomial
The **Taylor polynomial** of degree $n$ of $f$ at the point $c$ is $P_n(x)=f(c)+f'(c)(x-c)+\dfrac{f''(c)}{2!}(x-c)^2+\dots+\dfrac{f^{(n)}(c)}{n!}(x-c)^n$. At $c$ it has the same value and the same first $n$ derivatives as $f$.
:::

::: lettura One term for every detail
{"w":412,"h":256,"items":[{"t":"line","p":[24,140,390,140],"c":"muted","w":1.4},{"t":"poly","pts":[[31.2,56],[35.8,56],[40.4,56],[45.0,56],[49.6,56],[54.2,56],[58.8,56],[63.4,56],[68.0,56],[72.6,56],[77.2,56],[81.8,56],[86.4,56],[91.0,56],[95.6,56],[100.2,56],[104.8,56],[109.4,56],[114.0,56],[118.6,56],[123.2,56],[127.8,56],[132.4,56],[137.0,56],[141.6,56],[146.2,56],[150.8,56],[155.4,56],[160.0,56],[164.6,56],[169.2,56],[173.8,56],[178.4,56],[183.0,56],[187.6,56],[192.2,56],[196.8,56],[201.4,56],[206.0,56],[210.6,56],[215.2,56],[219.8,56],[224.4,56],[229.0,56],[233.6,56],[238.2,56],[242.8,56],[247.4,56],[252.0,56],[256.6,56],[261.2,56],[265.8,56],[270.4,56],[275.0,56],[279.6,56],[284.2,56],[288.8,56],[293.4,56],[298.0,56],[302.6,56],[307.2,56],[311.8,56],[316.4,56],[321.0,56],[325.6,56],[330.2,56],[334.8,56],[339.4,56],[344.0,56],[348.6,56],[353.2,56],[357.8,56],[362.4,56],[367.0,56],[371.6,56],[376.2,56],[380.8,56]],"c":"force","w":2.4,"parte":"a"},{"t":"poly","pts":[[114.0,224.0],[118.6,207.6],[123.2,192.1],[127.8,177.4],[132.4,163.5],[137.0,150.5],[141.6,138.3],[146.2,127.0],[150.8,116.5],[155.4,106.8],[160.0,98.0],[164.6,90.0],[169.2,82.9],[173.8,76.6],[178.4,71.1],[183.0,66.5],[187.6,62.7],[192.2,59.8],[196.8,57.7],[201.4,56.4],[206.0,56.0],[210.6,56.4],[215.2,57.7],[219.8,59.8],[224.4,62.7],[229.0,66.5],[233.6,71.1],[238.2,76.6],[242.8,82.9],[247.4,90.0],[252.0,98.0],[256.6,106.8],[261.2,116.5],[265.8,127.0],[270.4,138.3],[275.0,150.5],[279.6,163.5],[284.2,177.4],[288.8,192.1],[293.4,207.6],[298.0,224.0]],"c":"force2","w":2.4,"parte":"b"},{"t":"poly","pts":[[45.0,45.3],[49.6,73.8],[54.2,98.3],[58.8,119.1],[63.4,136.4],[68.0,150.5],[72.6,161.7],[77.2,170.2],[81.8,176.2],[86.4,180.0],[91.0,181.8],[95.6,181.8],[100.2,180.2],[104.8,177.3],[109.4,173.2],[114.0,168.0],[118.6,162.0],[123.2,155.3],[127.8,148.1],[132.4,140.6],[137.0,132.8],[141.6,124.9],[146.2,117.0],[150.8,109.2],[155.4,101.7],[160.0,94.5],[164.6,87.7],[169.2,81.4],[173.8,75.7],[178.4,70.7],[183.0,66.3],[187.6,62.6],[192.2,59.8],[196.8,57.7],[201.4,56.4],[206.0,56.0],[210.6,56.4],[215.2,57.7],[219.8,59.8],[224.4,62.6],[229.0,66.3],[233.6,70.7],[238.2,75.7],[242.8,81.4],[247.4,87.7],[252.0,94.5],[256.6,101.7],[261.2,109.2],[265.8,117.0],[270.4,124.9],[275.0,132.8],[279.6,140.6],[284.2,148.1],[288.8,155.3],[293.4,162.0],[298.0,168.0],[302.6,173.2],[307.2,177.3],[311.8,180.2],[316.4,181.8],[321.0,181.8],[325.6,180.0],[330.2,176.2],[334.8,170.2],[339.4,161.7],[344.0,150.5],[348.6,136.4],[353.2,119.1],[357.8,98.3],[362.4,73.8],[367.0,45.3]],"c":"force3","w":2.4,"parte":"c"},{"t":"poly","pts":[[31.2,206.4],[35.8,211.2],[40.4,215.3],[45.0,218.7],[49.6,221.2],[54.2,222.9],[58.8,223.9],[63.4,223.9],[68.0,223.2],[72.6,221.6],[77.2,219.1],[81.8,215.9],[86.4,212.0],[91.0,207.3],[95.6,201.9],[100.2,196.0],[104.8,189.4],[109.4,182.4],[114.0,175.0],[118.6,167.2],[123.2,159.1],[127.8,150.8],[132.4,142.5],[137.0,134.1],[141.6,125.7],[146.2,117.5],[150.8,109.6],[155.4,101.9],[160.0,94.6],[164.6,87.8],[169.2,81.5],[173.8,75.8],[178.4,70.7],[183.0,66.3],[187.6,62.6],[192.2,59.8],[196.8,57.7],[201.4,56.4],[206.0,56.0],[210.6,56.4],[215.2,57.7],[219.8,59.8],[224.4,62.6],[229.0,66.3],[233.6,70.7],[238.2,75.8],[242.8,81.5],[247.4,87.8],[252.0,94.6],[256.6,101.9],[261.2,109.6],[265.8,117.5],[270.4,125.7],[275.0,134.1],[279.6,142.5],[284.2,150.8],[288.8,159.1],[293.4,167.2],[298.0,175.0],[302.6,182.4],[307.2,189.4],[311.8,196.0],[316.4,201.9],[321.0,207.3],[325.6,212.0],[330.2,215.9],[334.8,219.1],[339.4,221.6],[344.0,223.2],[348.6,223.9],[353.2,223.9],[357.8,222.9],[362.4,221.2],[367.0,218.7],[371.6,215.3],[376.2,211.2],[380.8,206.4]],"c":"ax","w":3.4},{"t":"circle","p":[206,56,5],"c":"accent"},{"t":"text","p":[350.9,48],"s":"1","size":16,"c":"force","parte":"a"},{"t":"text","p":[109.4,248.0],"s":"1 − x²/2","size":15,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[53.3,46],"s":"1 − x²/2 + x⁴/24","size":15,"i":true,"c":"force3","a":"start","parte":"c"},{"t":"text","p":[369.3,240.1],"s":"cos x","size":15,"i":true,"c":"ax"}]}
---
$$\cos x\;\approx\;\parte{a}{1}\;\parte{b}{-\,\frac{x^2}{2}}\;\parte{c}{+\,\frac{x^4}{24}}$$

[a] $1$ : the value at zero: the horizontal line
[b] $-\tfrac{x^2}2$ : the curvature: the parabola hugs the top
[c] $+\tfrac{x^4}{24}$ : the correction of the correction: the copy follows the curve for longer
:::

The factorials have a simple explanation: differentiating $x^k$ $k$ times we get $k!$, and the denominator is there to cancel it. The four formulas to know, around zero:

| Function | Polynomial | Holds |
|---|---|---|
| $e^x$ | $1+x+\tfrac{x^2}2+\tfrac{x^3}6+\dots$ | for every $x$ |
| $\sin x$ | $x-\tfrac{x^3}6+\tfrac{x^5}{120}-\dots$ | for every $x$ |
| $\cos x$ | $1-\tfrac{x^2}2+\tfrac{x^4}{24}-\dots$ | for every $x$ |
| $\ln(1+x)$ | $x-\tfrac{x^2}2+\tfrac{x^3}3-\dots$ | for $-1<x\le1$ |

The sine is an odd function and uses only odd powers, the cosine is even and uses only even ones. A fifth formula generalises the power of the binomial to any exponent: $(1+x)^p\approx1+px+\tfrac{p(p-1)}2x^2+\dots$, for $|x|<1$.

With complex numbers the first three become one. Putting $i\theta$ in place of $x$ in the exponential, the even powers give the cosine and the odd ones the sine multiplied by $i$: $e^{i\theta}=\cos\theta+i\sin\theta$. It is Euler's formula, used in the station on complex numbers and at last justified.

To build one from scratch the procedure is always the same: calculate $f$ and its derivatives at the centre, divide each by its factorial, attach the power of $x-c$. Often there is a shorter road. From a known polynomial we obtain others by substitution, by differentiation, by integration: $e^{-x^2}\approx1-x^2+\tfrac{x^4}2$ is found by putting $-x^2$ in place of $x$, without a single derivative; $\cos x$ by differentiating the sine term by term; $\ln(1+x)$ by integrating $\tfrac1{1+x}\approx1-x+x^2$.

To calculate its value it pays to collect factors, avoiding powers: $1+x+\tfrac{x^2}2+\tfrac{x^3}6=1+x\left(1+\tfrac x2\left(1+\tfrac x3\right)\right)$. A few products and three sums are enough, and no intermediate number becomes huge. It is **Horner's scheme**, and it is written inside almost every mathematical library.

The formula can also be read backwards. If the expansion of a function is known, the derivatives are already written: in $f(x)=x\,e^{x}=x+x^2+\tfrac{x^3}2+\dots$ the coefficient of $x^3$ is $\tfrac12$, hence $f'''(0)=3!\cdot\tfrac12=3$. Differentiating three times by hand would give the same number, with more effort.

The choice of the centre $c$ matters as much as that of the degree. We take a point where the value and the derivatives are known exactly, as close as possible to the one of interest: for $\sqrt{26}$ we start from $25$, for $\cos62°$ from $60°$, for $\ln 1.1$ from $1$.

::: approfondimento Kerala school of mathematics
The series for sine, cosine and arctangent were known in Kerala, in southern India, two and a half centuries before Taylor. The school founded by Mādhava of Sangamagrāma, active around 1400, used them to compile astronomical tables, and corrected the truncation error with a final term calculated for the purpose. His texts are lost; the series have come down to us through his pupils, who attribute them to him in Sanskrit verse. In Europe they were found again by Newton, Gregory and Leibniz in the seventeenth century, and Brook Taylor published the general formula in 1715. The same idea was born twice, in both cases from the need to know precisely the position of the heavenly bodies.
:::

## The proofs {#dimostrazione}

**The coefficients are forced.** Let $P(x)=a_0+a_1x+a_2x^2+\dots+a_nx^n$. Differentiating $k$ times and setting $x=0$ all the terms vanish except that of degree $k$, which gives $k!\,a_k$. To have $P^{(k)}(0)=f^{(k)}(0)$ we therefore need $a_k=\tfrac{f^{(k)}(0)}{k!}$. Around another point we work with powers of $x-c$. $\square$

**The derivatives of the sine.** At zero they are $0,1,0,-1$ and then repeat: $\sin0=0$, $\cos0=1$, $-\sin0=0$, $-\cos0=-1$. Dividing by the factorials we obtain $x-\tfrac{x^3}{3!}+\tfrac{x^5}{5!}-\dots$ $\square$

## Worked examples {#esempi}

::: esempio Approximation of a square root
Calculate $\sqrt{26}$ to four decimals, without a calculator.

**Move close to one.** $\sqrt{26}=5\sqrt{1+\tfrac1{25}}$, with $x=0.04$.

**The polynomial.** With $p=\tfrac12$: $1+\tfrac x2-\tfrac{x^2}8=1+0.02-0.0002=1.0198$.

**The result.** $5\cdot1.0198=5.0990$. The true value is $5.09902$.
:::

::: esempio Relativistic kinetic energy at low speed
The energy of a moving body is $E=\dfrac{mc^2}{\sqrt{1-v^2/c^2}}$. What does it become for small speeds?

**The small variable.** $u=\tfrac{v^2}{c^2}$, and $(1-u)^{-1/2}\approx1+\tfrac u2$.

**The result.** $E\approx mc^2+\tfrac12mv^2$: the rest energy plus the usual kinetic one.

**The precision.** At one tenth of the speed of light the true factor is $1.00504$, the approximate one $1.005$. The old physics sits inside the new as its first term.
:::

::: esempio Taylor polynomial with a non-zero centre
Write the Taylor polynomial of degree $2$ of $\sqrt x$ at $c=4$ and estimate $\sqrt{4.2}$.

**The derivatives.** $f=2$, $f'=\tfrac1{2\sqrt x}=\tfrac14$, $f''=-\tfrac1{4x^{3/2}}=-\tfrac1{32}$.

**The polynomial.** $2+\tfrac14(x-4)-\tfrac1{64}(x-4)^2$.

**The estimate.** $2+0.05-0.000625=2.049375$, against $2.049390$.
:::

::: esempio Cosine of an angle near 60 degrees
Calculate $\cos62°$ knowing that $\cos60°=\tfrac12$ and $\sin60°=\tfrac{\sqrt3}2$.

**The distance from the centre.** $2°=0.034907$ radians.

**The polynomial.** $\cos(c+h)\approx\cos c-h\sin c-\tfrac{h^2}2\cos c=0.5-0.030230-0.000305=0.469465$.

**The comparison.** The true value is $0.469472$. Starting from zero five terms would be needed for the same precision; a nearby centre saves two of them.
:::

The program adds the terms of the sine one at a time and shows how much the error shrinks.

```python The sine one term at a time
from math import sin

for x in (0.5, 1.5, 6.0):
    term, s = x, x
    errors = [abs(s - sin(x))]
    for k in range(1, 6):
        term *= -x * x / ((2 * k) * (2 * k + 1))
        s += term
        errors.append(abs(s - sin(x)))
    print(f"x = {x}: ", " ".join(f"{e:.0e}" for e in errors))
>>> uscita
x = 0.5:  2e-02 3e-04 2e-06 5e-09 1e-11 2e-14
x = 1.5:  5e-01 6e-02 3e-03 1e-04 2e-06 3e-08
x = 6.0:  6e+00 3e+01 4e+01 2e+01 7e+00 2e+00
```

With $x=6$ the error first grows to forty and then starts to fall: the initial terms are large, and the factorial wins only later. This is why programs first bring the angle close to zero.

## Common mistakes {#errori}

::: errore Omission of the factorials
The coefficient of $(x-c)^3$ is $\tfrac{f'''(c)}6$. Without the $6$ the third derivative of the polynomial would be six times that of the function.
:::

::: errore Sine expansion with angles in degrees
$\sin x\approx x-\tfrac{x^3}6$ holds with $x$ in radians. For $10°$ we put $0.1745$.
:::

::: errore Use of the polynomial far from the centre
The polynomial of $\ln(1+x)$ at $x=3$ gives absurd values with any degree. We choose a nearby centre, or transform the problem.
:::

## Exercises {#esercizi}

::: esercizio Polynomials of degree three [base]
Write the Taylor polynomials of degree $3$ at zero of $e^{2x}$, $\tfrac1{1-x}$ and $x\cos x$.
>>> soluzione
**Substituting.** $1+2x+2x^2+\tfrac43x^3$.
---
**The others.** $1+x+x^2+x^3$, the geometric series. $x-\tfrac{x^3}2$.
:::

::: esercizio Estimates of exponential and cosine [base]
Estimate $e^{0.1}$ with degree $2$ and $\cos0.1$ with degree $2$. Compare with $1.105171$ and $0.995004$.
>>> soluzione
**The exponential.** $1+0.1+0.005=1.105$: error $1.7\cdot10^{-4}$, about $\tfrac{0.1^3}6$.
---
**The cosine.** $1-0.005=0.995$: error $4\cdot10^{-6}$, about $\tfrac{0.1^4}{24}$. In both cases the error is the first term left out.
:::

::: esercizio Pendulum period at finite amplitudes [medio]
The period of a pendulum with amplitude $\alpha$ is about $T_0\left(1+\tfrac{\alpha^2}{16}\right)$, with $\alpha$ in radians. How wrong are we neglecting the correction at $10°$ and at $30°$?
>>> soluzione
**In radians.** $0.1745$ and $0.5236$.
---
**The corrections.** $0.19\%$ and $1.7\%$. A clock swinging at $10°$ falls behind by almost three minutes a day compared with one with tiny swings.
:::

::: esercizio Limits by the Taylor polynomial [medio]
Calculate $\lim_{x\to0}\dfrac{e^x-1-x}{x^2}$ and $\lim_{x\to0}\dfrac{x-\sin x}{x^3}$ by substituting the polynomials.
>>> soluzione
**The first.** $\dfrac{x^2/2+x^3/6+\dots}{x^2}\to\dfrac12$.
---
**The second.** $\dfrac{x^3/6-\dots}{x^3}\to\dfrac16$. The first term that survives the cancellation decides.
:::

::: esercizio Smooth non-analytic function [avanzato]
$f(x)=e^{-1/x^2}$ for $x\neq0$ and $f(0)=0$. Prove that all the derivatives at zero are zero. What follows for its Taylor polynomials?
>>> soluzione
**The form of the derivatives.** For $x\neq0$ every derivative is $Q\left(\tfrac1x\right)e^{-1/x^2}$ with $Q$ a polynomial: differentiating we obtain the same form again.
---
**At zero.** Setting $u=\tfrac1x$, $\tfrac{f^{(k)}(x)}x=u\,Q(u)e^{-u^2}\to0$, because the exponential beats every power. Hence, one after another, all the derivatives at zero are zero.
---
**The consequence.** Every Taylor polynomial is zero, and the function is positive elsewhere. Knowing all the derivatives at a point can be insufficient to rebuild the function.
:::

## Did you get it? {#domande}

::: domanda Stability of the coefficients
Going from degree $2$ to degree $3$ at the same point, the coefficients already found:
(x) Stay the same. | Each depends on a single derivative; only one term is added.
( ) Must all be recalculated. | That would happen when making a polynomial pass through given points.
( ) Are divided by $3$. | The factorial concerns only the new term.
:::

::: domanda Derivatives from the polynomial
Near zero $f(x)\approx5-2x+3x^2$. What is $f''(0)$?
( ) $3$ | That is the coefficient, that is the second derivative divided by $2$.
( ) $\tfrac32$ | The factorial must be multiplied to get back to the derivative.
(x) $6$ | $a_2=\tfrac{f''(0)}{2!}$, hence $f''(0)=2\cdot3$.
:::

::: domanda Parity and missing powers
Why are odd powers missing from the polynomial of the cosine at zero?
( ) Because they are negligible. | They are missing entirely, even in the polynomial of degree one thousand.
(x) Because the cosine is an even function. | $\cos(-x)=\cos x$, and an odd power would change sign.
( ) Because the cosine at zero is $1$. | $e^0=1$ too, and the exponential has them all.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The Taylor polynomial copies value and derivatives at a point.
- The coefficient of degree $k$ is $\tfrac{f^{(k)}(c)}{k!}$.
- To remember: $e^x$, $\sin x$, $\cos x$, $\ln(1+x)$, $(1+x)^p$.
- The error resembles the first term left out.
:::

**Before this lesson**: [Differentiation rules and the mean value theorem](unit:derivate-e-studio-di-funzione-2).

**After this lesson**: [The Lagrange remainder](unit:formula-di-taylor-2).

**Further reading**: S. Strogatz, *Infinite Powers*; G. G. Joseph, *The Crest of the Peacock*.
