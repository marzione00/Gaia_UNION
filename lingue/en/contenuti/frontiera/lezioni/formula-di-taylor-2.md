---
unit: formula-di-taylor-2
titolo: The Lagrange remainder
sottotitolo: Knowing how wrong we are without knowing the true value
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Guaranteed error of an approximation
Whoever writes the library of a computer must promise that $\sin x$ is right to the ninth digit, for every $x$ between $0$ and $\tfrac\pi4$. The true value is missing: it is exactly what is being calculated. How can one guarantee the error of a result without having the right one to compare it with?
:::

In the previous lesson errors were measured after the fact, with the calculator at hand. Here they are estimated beforehand. Only one piece of information is needed: a ceiling for the derivative after the last one used. For the sine the ceiling is $1$, whatever the point, and the whole guarantee follows from this number. An approximation without an error estimate is an opinion; with the estimate it becomes a result.

## The idea in words {#idea}

::: idea A speed limit becomes a distance limit
A car that never exceeds a hundred an hour is, after half an hour, at most fifty kilometres from the toll gate. Nobody followed the journey, and yet the distance has a ceiling. Taylor's remainder works this way: a ceiling on the derivative, multiplied by the path travelled, gives a ceiling on the error.
:::

With the first derivative we bound the deviation from a constant. With the second we bound the deviation from the tangent: if the acceleration stays below $a$, in a time $t$ we move away from uniform motion by at most $\tfrac12at^2$. With the third we bound the deviation from the parabola, and the ceiling becomes $\tfrac16bt^3$. The factorials and powers are the same as in the polynomials, and the formula for the remainder is the term that would come next, with the derivative calculated at an intermediate point.

The analogy of the car has two limits.

- The ceiling is almost always generous. Whoever respected the limit usually went slower, and the true error is smaller than the guaranteed one.
- The ceiling must hold along the whole route. Knowing the speed at the toll gate, that is the derivative at the centre, leaves open everything that happens afterwards.

## The guided experiment {#esperimento}

::: previsione Dependence of the remainder on the distance
The polynomial of degree $3$ of the sine at $x=1$ is wrong by $0.0081$. How wrong is it at $x=0.5$?
( ) about half, $0.004$
( ) about one eighth, $0.001$
(x) about one thirty-second, $0.00026$
( ) the same
>>> esito
The first term left out is $\tfrac{x^5}{120}$, and $\left(\tfrac12\right)^5=\tfrac1{32}$. At $1$ it gives $0.0083$, at $0.5$ it gives $0.00026$. Getting close to the centre pays more than anything else, and pays all the more when the degree is high.
:::

::: laboratorio funzioni
{"vista":"taylor","f":"sin(x)","x":[-3,3],"y":[-1.6,1.6],"c":0,"grado":3,"punto":1,"scelte":[{"nome":"sin x","f":"sin(x)","x":[-3,3],"y":[-1.6,1.6],"c":0,"grado":3,"punto":1},{"nome":"eˣ","f":"exp(x)","x":[-3,3],"y":[-2,12],"c":0,"grado":3,"punto":1},{"nome":"√x around 4","f":"sqrt(x)","x":[0,9],"y":[-0.2,3.4],"c":4,"grado":2,"punto":5}]}
---
Keep degree $3$ and move the point from $1$ to $0.5$ and to $0.25$: by how much is the error divided each time? Then stay at $1$ and raise the degree two at a time. In the root compare the error at $5$ and at $3$: same distance from the centre, different errors.
:::

At every halving the error is divided by about $32$, as the fifth power promises. At $1$ the errors are $0.0081$, $0.0002$, $0.0000027$: every pair of degrees divides by $42$, then by $72$, because $6\cdot7$ and $8\cdot9$ enter the denominator. For the root the error is greater to the left of the centre: towards zero the derivatives of $\sqrt x$ blow up, and the ceiling rises.

## The formalism {#formalismo}

::: definizione Remainder of an expansion
The **remainder** of degree $n$ is what the polynomial lacks to reach the function: $R_n(x)=f(x)-P_n(x)$.
:::

::: legge Lagrange's remainder
If $f$ has $n+1$ derivatives between $c$ and $x$, there is a point $\xi$ between the two for which

$$R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\,(x-c)^{n+1}.$$

If $|f^{(n+1)}|\le M$ between $c$ and $x$, then $|R_n(x)|\le\dfrac{M}{(n+1)!}|x-c|^{n+1}$.
:::

::: lettura A funnel around the polynomial
{"w":412,"h":272,"items":[{"t":"poly","pts":[[51.0,47.9],[58.8,79.9],[66.5,106.3],[74.2,127.8],[82.0,144.9],[89.8,158.3],[97.5,168.3],[105.2,175.5],[113.0,180.2],[120.8,182.7],[128.5,183.4],[136.2,182.6],[144.0,180.5],[151.8,177.2],[159.5,173.1],[167.2,168.3],[175.0,162.9],[182.8,157.0],[190.5,150.9],[198.2,144.5],[206.0,138.0],[213.8,131.5],[221.5,125.1],[229.2,119.0],[237.0,113.1],[244.8,107.5],[252.5,102.5],[260.2,97.9],[268.0,93.8],[275.8,90.3],[283.5,87.3],[291.2,84.8],[299.0,82.7],[306.8,80.9],[314.5,79.2],[322.2,77.5],[330.0,75.6],[337.8,73.1],[345.5,69.7],[353.2,65.1],[361.0,58.8],[361.0,228.1],[353.2,196.1],[345.5,169.7],[337.8,148.2],[330.0,131.1],[322.2,117.7],[314.5,107.7],[306.8,100.5],[299.0,95.8],[291.2,93.3],[283.5,92.6],[275.8,93.4],[268.0,95.5],[260.2,98.8],[252.5,102.9],[244.8,107.7],[237.0,113.1],[229.2,119.0],[221.5,125.1],[213.8,131.5],[206.0,138.0],[198.2,144.5],[190.5,150.9],[182.8,157.0],[175.0,162.9],[167.2,168.5],[159.5,173.5],[151.8,178.1],[144.0,182.2],[136.2,185.7],[128.5,188.7],[120.8,191.2],[113.0,193.3],[105.2,195.1],[97.5,196.8],[89.8,198.5],[82.0,200.4],[74.2,202.9],[66.5,206.3],[58.8,210.9],[51.0,217.2]],"close":true,"fill":true,"c":"body","parte":"d"},{"t":"poly","pts":[[51.0,47.9],[58.8,79.9],[66.5,106.3],[74.2,127.8],[82.0,144.9],[89.8,158.3],[97.5,168.3],[105.2,175.5],[113.0,180.2],[120.8,182.7],[128.5,183.4],[136.2,182.6],[144.0,180.5],[151.8,177.2],[159.5,173.1],[167.2,168.3],[175.0,162.9],[182.8,157.0],[190.5,150.9],[198.2,144.5],[206.0,138.0],[213.8,131.5],[221.5,125.1],[229.2,119.0],[237.0,113.1],[244.8,107.5],[252.5,102.5],[260.2,97.9],[268.0,93.8],[275.8,90.3],[283.5,87.3],[291.2,84.8],[299.0,82.7],[306.8,80.9],[314.5,79.2],[322.2,77.5],[330.0,75.6],[337.8,73.1],[345.5,69.7],[353.2,65.1],[361.0,58.8]],"c":"force2","w":2,"parte":"d"},{"t":"poly","pts":[[51.0,217.2],[58.8,210.9],[66.5,206.3],[74.2,202.9],[82.0,200.4],[89.8,198.5],[97.5,196.8],[105.2,195.1],[113.0,193.3],[120.8,191.2],[128.5,188.7],[136.2,185.7],[144.0,182.2],[151.8,178.1],[159.5,173.5],[167.2,168.5],[175.0,162.9],[182.8,157.0],[190.5,150.9],[198.2,144.5],[206.0,138.0],[213.8,131.5],[221.5,125.1],[229.2,119.0],[237.0,113.1],[244.8,107.7],[252.5,102.9],[260.2,98.8],[268.0,95.5],[275.8,93.4],[283.5,92.6],[291.2,93.3],[299.0,95.8],[306.8,100.5],[314.5,107.7],[322.2,117.7],[330.0,131.1],[337.8,148.2],[345.5,169.7],[353.2,196.1],[361.0,228.1]],"c":"force2","w":2,"parte":"d"},{"t":"line","p":[13.8,138,398.2,138],"c":"muted","w":1.4},{"t":"poly","pts":[[51.0,132.6],[56.2,141.3],[61.3,149.2],[66.5,156.3],[71.7,162.5],[76.8,168.0],[82.0,172.7],[87.2,176.6],[92.3,179.9],[97.5,182.6],[102.7,184.5],[107.8,185.9],[113.0,186.8],[118.2,187.0],[123.3,186.8],[128.5,186.1],[133.7,184.9],[138.8,183.3],[144.0,181.3],[149.2,179.0],[154.3,176.3],[159.5,173.3],[164.7,170.1],[169.8,166.6],[175.0,162.9],[180.2,159.0],[185.3,155.0],[190.5,150.9],[195.7,146.6],[200.8,142.3],[206.0,138.0],[211.2,133.7],[216.3,129.4],[221.5,125.1],[226.7,121.0],[231.8,117.0],[237.0,113.1],[242.2,109.4],[247.3,105.9],[252.5,102.7],[257.7,99.7],[262.8,97.0],[268.0,94.7],[273.2,92.7],[278.3,91.1],[283.5,89.9],[288.7,89.2],[293.8,89.0],[299.0,89.2],[304.2,90.1],[309.3,91.5],[314.5,93.4],[319.7,96.1],[324.8,99.4],[330.0,103.3],[335.2,108.0],[340.3,113.5],[345.5,119.7],[350.7,126.8],[355.8,134.7],[361.0,143.4]],"c":"force","w":2.6,"dash":true,"parte":"p"},{"t":"poly","pts":[[20.0,145.3],[26.2,150.4],[32.4,155.4],[38.6,160.2],[44.8,164.8],[51.0,169.1],[57.2,173.1],[63.4,176.8],[69.6,180.0],[75.8,182.9],[82.0,185.3],[88.2,187.2],[94.4,188.6],[100.6,189.6],[106.8,190.0],[113.0,189.9],[119.2,189.2],[125.4,188.1],[131.6,186.5],[137.8,184.3],[144.0,181.8],[150.2,178.7],[156.4,175.3],[162.6,171.5],[168.8,167.4],[175.0,162.9],[181.2,158.2],[187.4,153.4],[193.6,148.3],[199.8,143.2],[206.0,138.0],[212.2,132.8],[218.4,127.7],[224.6,122.6],[230.8,117.8],[237.0,113.1],[243.2,108.6],[249.4,104.5],[255.6,100.7],[261.8,97.3],[268.0,94.2],[274.2,91.7],[280.4,89.5],[286.6,87.9],[292.8,86.8],[299.0,86.1],[305.2,86.0],[311.4,86.4],[317.6,87.4],[323.8,88.8],[330.0,90.7],[336.2,93.1],[342.4,96.0],[348.6,99.2],[354.8,102.9],[361.0,106.9],[367.2,111.2],[373.4,115.8],[379.6,120.6],[385.8,125.6],[392.0,130.7]],"c":"ax","w":3},{"t":"circle","p":[206,138,5],"c":"accent"},{"t":"text","p":[216,158],"s":"c","size":17,"c":"accent","i":true},{"t":"arrow","p":[342.4,115.9,342.4,73.3],"c":"force3","w":2.2,"parte":"m"},{"t":"arrow","p":[342.4,115.9,342.4,158.5],"c":"force3","w":2.2,"parte":"m"},{"t":"text","p":[342.4,57.2],"s":"M","size":17,"c":"force3","i":true,"parte":"m"},{"t":"line","p":[125.4,47.0,150.2,47.0],"c":"ax","w":3},{"t":"text","p":[156.4,52.0],"s":"function","size":15,"c":"ax","a":"start"},{"t":"line","p":[125.4,70.4,150.2,70.4],"c":"force","w":2.6,"dash":true,"parte":"p"},{"t":"text","p":[156.4,75.4],"s":"polynomial","size":15,"c":"force","a":"start","parte":"p"}]}
---
$$f(x)=\parte{p}{P_n(x)}\pm\frac{\parte{m}{M}}{(n+1)!}\,\parte{d}{|x-c|^{n+1}}$$

[p] $P_n(x)$ : the polynomial, at the centre of the funnel
[m] $M$ : the ceiling of the next derivative: it opens or tightens the whole funnel
[d] $|x-c|^{n+1}$ : almost flat near $c$, steep far away: the mouth of the funnel
:::

For $n=0$ the formula says $f(x)=f(c)+f'(\xi)(x-c)$: it is the mean value theorem. Taylor is its version with more terms, and as then the point $\xi$ exists and remains unknown. For the estimate this is enough: the ceiling $M$ holds for all the candidates.

To use it we follow three steps: choose the centre, find $M$ on the interval of interest, raise $n$ until the ceiling drops below the allowed error. The ceilings are often found at sight.

| Function | Ceiling $M$ | Where |
|---|---|---|
| $\sin x$, $\cos x$ | $1$ | everywhere |
| $e^x$ | $e^b$ | for $x\le b$ |
| $\ln(1+x)$ | $n!$ | for $x\ge0$ |
| $\sqrt{1+x}$, degree $2$ | $\tfrac38$ | for $x\ge0$ |

A second form of the remainder gives up the numbers and keeps only the order of magnitude: $R_n(x)=o\big((x-c)^n\big)$, that is the remainder divided by $(x-c)^n$ tends to zero. It is **Peano's remainder**, and the next lesson lives on this form.

::: approfondimento Babbage's difference engine
In the nineteenth century navigation and astronomy depended on tables of logarithms and sines calculated by hand, full of errors. Charles Babbage designed a machine that would produce them on its own. The idea: divide the table into short stretches and on each replace the function with a polynomial, chosen so that the remainder was smaller than the last printed digit. A polynomial tabulated at equal steps is built with additions alone, starting from the differences, and additions are done with toothed wheels. The second design, from the years around 1848, used polynomials of seventh degree and thirty-one digits. Babbage never saw it built; the Science Museum in London made it in 1991, and the machine calculates as planned. Its principle, short stretches and a remainder under control, is the same as that of today's libraries.
:::

## The proofs {#dimostrazione}

**Lagrange's remainder.** Fix $x\neq c$ and choose the number $K$ for which $f(x)=P_n(x)+K(x-c)^{n+1}$. We must show that $K=\tfrac{f^{(n+1)}(\xi)}{(n+1)!}$ for some $\xi$. Consider $g(t)=f(t)-P_n(t)-K(t-c)^{n+1}$.

At $c$ both $g$ and its first $n$ derivatives vanish, because $P_n$ has them equal to those of $f$. At $x$ the function $g$ vanishes, by the choice of $K$. By Rolle's theorem $g'$ vanishes at a point $\xi_1$ between $c$ and $x$; since $g'(c)=0$, $g''$ vanishes at a $\xi_2$ between $c$ and $\xi_1$. Repeating, $g^{(n+1)}$ vanishes at a point $\xi$.

The derivative of order $n+1$ of $P_n$ is zero, that of $K(t-c)^{n+1}$ is $K(n+1)!$. Hence $0=f^{(n+1)}(\xi)-K(n+1)!$. $\square$

**Sine, cosine and exponential equal their series.** For a fixed $x$ we have $|R_n(x)|\le\tfrac{M|x|^{n+1}}{(n+1)!}$, with $M$ staying the same for every $n$. The factorial grows more than any power, and the remainder tends to zero. $\square$

## Worked examples {#esempi}

::: esempio Sufficient degree for computing the sine
Which degree guarantees $\sin x$ with error below $10^{-9}$ for $0\le x\le\tfrac\pi4$?

**The ceiling.** All the derivatives of the sine lie between $-1$ and $1$: $M=1$. The polynomial of odd degree $n$ coincides with that of degree $n+1$, hence $|R|\le\tfrac{x^{n+2}}{(n+2)!}$.

**The attempts.** At $\tfrac\pi4$: degree $7$ gives $3.1\cdot10^{-7}$, degree $9$ gives $1.8\cdot10^{-9}$, degree $11$ gives $6.9\cdot10^{-12}$.

**The result.** Degree $11$, that is six terms, is enough for all the $x$ of the interval. The other angles are brought back here with the symmetries of the circle.
:::

::: esempio Six decimals of the number $e$
How many terms of $1+1+\tfrac12+\tfrac16+\dots$ are needed to have $e$ with error below $10^{-6}$?

**The ceiling.** On $[0,1]$ the derivative of $e^x$ reaches $e<3$: $|R_n(1)|\le\tfrac3{(n+1)!}$.

**The degree.** For $n=8$ the ceiling is $8.3\cdot10^{-6}$, for $n=9$ it is $8.3\cdot10^{-7}$.

**The value.** The sum up to $\tfrac1{9!}$ is $2.71828153$; the true error, $3.0\cdot10^{-7}$, lies below the ceiling as promised.
:::

The program chooses the degree by itself, looking only at the ceiling, and at the end checks how cautious it has been.

```python An exponential with a guarantee
from math import exp

def with_guarantee(x, error):
    M = 3 ** max(x, 0)
    term, total, n = 1.0, 1.0, 0
    while M * abs(term * x / (n + 1)) > error:
        n += 1
        term *= x / n
        total += term
    return total, n

for x in (0.1, 1.0, -2.0, 5.0):
    value, n = with_guarantee(x, 1e-6)
    print(f"x = {x:4}: degree {n:2}, {value:.7f}, {abs(value - exp(x)):.0e}")
>>> uscita
x =  0.1: degree  4, 1.1051708, 8e-08
x =  1.0: degree  9, 2.7182815, 3e-07
x = -2.0: degree 13, 0.1353351, 2e-07
x =  5.0: degree 25, 148.4131591, 5e-09
```

The farther we go from the centre, the more terms are needed: degree $4$ at one tenth, degree $25$ at five. In the last case the guarantee is very cautious, because $M=3^5$ is almost twice $e^5$ and almost everywhere the derivative is smaller.

## Common mistakes {#errori}

::: errore Maximum of the derivatives taken at the centre
The ceiling must hold on the whole stretch between $c$ and $x$. For $e^x$ at $x=2$ the derivative at the centre is $1$, and at the far end of the stretch exceeds $7$: using $1$ the guarantee becomes false.
:::

::: errore Remainder bound mistaken for the actual error
A ceiling of $10^{-3}$ ensures that the error is at most that. It can be a thousand times smaller. Whoever needs the true value of the error must calculate more terms.
:::

::: errore Raising the degree beyond the radius
For $\ln(1+x)$ the ceiling of the derivatives grows like a factorial and cancels the one in the denominator: what remains is $\tfrac{x^{n+1}}{n+1}$, which for $x>1$ blows up. Raising the degree is then useless.
:::

## Exercises {#esercizi}

::: esercizio Sufficient degree for $\sqrt e$ [base]
With which degree does the polynomial of $e^x$ at zero guarantee $\sqrt e=e^{0.5}$ with error below $10^{-4}$? Use $M=2$.
>>> soluzione
**The ceiling.** $\tfrac{2\cdot0.5^{n+1}}{(n+1)!}$: for $n=4$ it is $5.2\cdot10^{-4}$, for $n=5$ it is $4.3\cdot10^{-5}$.
---
**The check.** With degree $5$ the sum is $1.648698$, against $1.648721$: error $2.3\cdot10^{-5}$.
:::

::: esercizio Guaranteed estimate of $\sqrt{1.1}$ [base]
Estimate $\sqrt{1.1}$ with degree $2$ and give a ceiling on the error with the table.
>>> soluzione
**The value.** $1+0.05-0.00125=1.04875$.
---
**The ceiling.** $\tfrac38\cdot\tfrac{0.1^3}{3!}=6.25\cdot10^{-5}$. The true value is $1.048809$, with error $5.9\cdot10^{-5}$: the ceiling is almost reached.
:::

::: esercizio Validity of the approximation $\sin x\approx x$ [medio]
Up to which angle is $\sin x\approx x$ wrong by less than $1\%$?
>>> soluzione
**The relative error.** $|x-\sin x|\le\tfrac{x^3}6$. Divided by $x$ it gives about $\tfrac{x^2}6$.
---
**The condition.** $\tfrac{x^2}6<0.01$ gives $x<0.245$ radians, that is $14°$.
---
**The use.** It is why the laws of the pendulum and of thin lenses are stated “for small angles”: below $14°$ the error is of the order of one per cent.
:::

::: esercizio Integral of the Gaussian function [medio]
Calculate $\int_0^1e^{-x^2}\,dx$ by integrating the polynomial of degree $4$ in $u=-x^2$, and estimate the error.
>>> soluzione
**The polynomial.** $1-x^2+\tfrac{x^4}2-\tfrac{x^6}6+\tfrac{x^8}{24}$.
---
**The area.** $1-\tfrac13+\tfrac1{10}-\tfrac1{42}+\tfrac1{216}=0.74749$.
---
**The ceiling.** For $u\le0$ we have $|e^u-P_4(u)|\le\tfrac{|u|^5}{120}$; integrating $\tfrac{x^{10}}{120}$ we obtain $\tfrac1{1320}=7.6\cdot10^{-4}$. The true value is $0.74682$, with error $6.6\cdot10^{-4}$.
:::

::: esercizio Irrationality of the number $e$ [avanzato]
Suppose $e=\tfrac pq$ with $p,q$ integers and $q\ge2$. Use the remainder of degree $q$ to reach a contradiction.
>>> soluzione
**The difference.** $e-\left(1+1+\tfrac1{2!}+\dots+\tfrac1{q!}\right)=\tfrac{e^\xi}{(q+1)!}$, with $0<\xi<1$.
---
**Multiply by $q!$.** On the left everything becomes an integer: $q!\,\tfrac pq$ and every $\tfrac{q!}{k!}$ with $k\le q$ are integers.
---
**The contradiction.** On the right there remains $\tfrac{e^\xi}{q+1}$, strictly between $0$ and $\tfrac3{q+1}\le1$. Between $0$ and $1$ there are no integers. Hence $e$ is irrational; the case $q=1$ is excluded because $2<e<3$.
:::

## Did you get it? {#domande}

::: domanda Assumptions for the remainder estimate
To estimate the error of the polynomial of degree $3$ of $f$ around $c$ at a point $x$ we need to know:
( ) The true value $f(x)$. | With that the error is measured, and the polynomial becomes superfluous.
(x) A ceiling of $|f^{(4)}|$ between $c$ and $x$. | Lagrange's formula asks for the derivative of order $n+1$ over the whole stretch.
( ) The value of $f^{(3)}(c)$. | It is already inside the polynomial, and concerns a single point.
:::

::: domanda Order of the remainder
A polynomial of degree $4$ has an error of about $10^{-3}$ at distance $0.1$ from the centre. At distance $0.01$ the error is about:
( ) $10^{-4}$ | That would hold for a constant, whose error is proportional to the distance.
( ) $10^{-7}$ | The right exponent is $n+1=5$, one more than the degree.
(x) $10^{-8}$ | The error goes like the fifth power: it is divided by $10^5$.
:::

::: domanda Valid but loose bound
Someone finds the ceiling $0.5$ for an error that is really $0.001$. What can be said?
(x) The estimate is correct and of little use: with a tighter $M$ or one more degree it improves. | A ceiling promises to lie above the error, and this one does.
( ) The estimate is wrong. | It would be wrong if the error exceeded $0.5$.
( ) The polynomial is unusable. | It is wrong by one thousandth: it is the guarantee that is loose.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The remainder has the form of the next term, with the derivative at an unknown intermediate point.
- A ceiling $M$ on the derivative gives a ceiling on the error, before doing the calculation.
- Getting closer to the centre pays more than raising the degree.
- Sine, cosine and exponential are the sum of their series everywhere.
:::

**Before this lesson**: [The Taylor polynomial](unit:formula-di-taylor-1).

**After this lesson**: [Calculation with expansions](unit:formula-di-taylor-3).

**Further reading**: M. Spivak, *Calculus*, chapter 20; D. Swade, *The Difference Engine*.
