---
unit: derivate-e-studio-di-funzione-1
titolo: The derivative at a point
sottotitolo: Magnifying a curve until it becomes a line, and reading how steep it is
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Average speed and instantaneous speed
A car covers $150$ km in two hours. The mean is $75$ km/h, and the speedometer showed $30$ in town and $130$ on the motorway. What does the speedometer measure, if in one instant the car covers zero kilometres?
:::

It measures a mean over an extremely short time, so short that shortening it further would leave the number almost the same. That number is a **derivative**: the rate at which one quantity changes with respect to another, at a precise point. Speed is the derivative of position, current is the derivative of charge, the steepness of a road is the derivative of altitude. A single concept describes everything that varies.

## The idea in words {#idea}

::: idea From close up curves are straight
Magnify the graph around a point. The curve straightens, and at a certain magnification it is indistinguishable from a line. The derivative is the slope of that line: how much we climb for every unit moved to the right.
:::

The Earth is round and the floor of a house looks flat. Whoever lives in a single room, tiny compared with the planet, describes their world with a plane and is wrong by very little. The derivative is the flat description that works in the room.

The analogy has two limits.

- The flat description holds near the chosen point. As we move, the slope changes, and the new slope is another derivative.
- Some curves stay crooked at every magnification. A corner remains a corner: at the tip of $|x|$ there is no derivative.

## The guided experiment {#esperimento}

::: previsione Secants and tangent
For $f(x)=x^2$ the line through the points with x-coordinates $1$ and $1+h$ has slope $2+h$. What slope does the line that grazes the curve at $x=1$ have?
( ) $1$
(x) $2$
( ) $0$
( ) It depends on $h$.
>>> esito
With $h$ ever smaller the slope $2+h$ tends to $2$. At any point $x$ the same calculation gives $2x+h\to2x$: the slope of the parabola grows in proportion to $x$, is zero at the vertex and negative on the left.
:::

::: laboratorio funzioni
{"vista":"tangente","f":"x^2","x":[-3,3],"c":1,"h":1.5,"scelte":[{"nome":"x²","f":"x^2","x":[-3,3],"c":1,"h":1.5},{"nome":"sin x","f":"sin(x)","x":[-4,4],"c":0,"h":1.5},{"nome":"|x|","f":"abs(x)","x":[-3,3],"c":0,"h":1.5}]}
---
Reduce $h$ and watch the secant approach the tangent. Then move the point with small $h$ and read the derivative at $x=0$, $1$, $2$: what rule do you see? For $|x|$ try the point $0$, then $0.1$ and $-0.1$.
:::

For the parabola the derivative doubles the x-coordinate. For the sine, at zero, the slope is $1$, and on the way to the top it shrinks until it vanishes at $\tfrac\pi2$: it follows the cosine. For $|x|$ the slope is $1$ on the right and $-1$ on the left. At the tip the secants from the right give $1$ and those from the left $-1$: the two sides disagree, and the limit is missing.

## The formalism {#formalismo}

::: definizione Derivative
$f'(c)=\lim_{h\to0}\dfrac{f(c+h)-f(c)}h$, if the limit exists and is a number. The fraction is called the **difference quotient**. If the derivative exists at every point, $f'$ is a new function. It is also written $\dfrac{df}{dx}$.
:::

::: lettura Rise over run
{"w":412,"h":238,"items":[{"t":"line","p":[24,210,392,210],"c":"muted","w":1.4},{"t":"poly","pts":[[40.0,195.3],[49.2,195.1],[58.4,194.6],[67.6,193.7],[76.8,192.5],[86.0,190.9],[95.2,188.9],[104.4,186.7],[113.6,184.0],[122.8,181.0],[132.0,177.7],[141.2,174.0],[150.4,169.9],[159.6,165.5],[168.8,160.7],[178.0,155.6],[187.2,150.1],[196.4,144.3],[205.6,138.1],[214.8,131.6],[224.0,124.7],[233.2,117.5],[242.4,109.9],[251.6,102.0],[260.8,93.7],[270.0,85.0],[279.2,76.1],[288.4,66.7],[297.6,57.0],[306.8,46.9],[316.0,36.5],[325.2,25.8],[334.4,14.7],[343.6,3.2]],"c":"ax","w":3},{"t":"line","p":[72.2,203.1,371.2,76.9],"c":"force3","w":2.2},{"t":"line","p":[95.2,210.1,348.2,11.2],"c":"accent","w":1.7,"dash":false},{"t":"line","p":[95.2,203.1,274.6,89.5],"c":"accent","w":1.7,"dash":true},{"t":"arrow","p":[141.2,174.0,314.0,174.0],"c":"force","w":2.8,"parte":"h"},{"t":"arrow","p":[316.0,174.0,316.0,42.5],"c":"force2","w":2.8,"parte":"s"},{"t":"text","p":[228.6,194.0],"s":"h","size":18,"i":true,"c":"force","parte":"h"},{"t":"text","p":[326.0,127.2],"s":"rise","size":15,"c":"force2","a":"start","parte":"s"},{"t":"circle","p":[141.2,174.0,5.5],"c":"ax"},{"t":"circle","p":[316.0,36.5,5.5],"c":"ax"},{"t":"line","p":[141.2,174.0,141.2,210],"c":"muted","w":1.4,"dash":true},{"t":"text","p":[141.2,230],"s":"c","size":17,"i":true,"c":"muted"},{"t":"text","p":[393.2,67.9],"s":"tangent","size":14,"c":"force3","a":"end"}]}
---
$$f'(c)=\lim_{\parte{h}{h}\to0}\frac{\parte{s}{f(c+h)-f(c)}}{\parte{h}{h}}$$

[s] $f(c+h)-f(c)$ : the rise: by how much the function changes
[h] $h$ : the horizontal step, which becomes ever shorter
:::

The **tangent line** at $c$ is $y=f(c)+f'(c)(x-c)$. It is the line that best approximates the function near the point, in the sense that the error is negligible compared with the distance: $f(x)=f(c)+f'(c)(x-c)+o(x-c)$.

Few derivatives need to be known by heart, and almost all the others are obtained from these with the rules of the next lesson. It is best to read every row as a fact about the graph: the sine is steep where it crosses the axis, and there the cosine is $1$ or $-1$; the exponential has at every point a slope equal to its own height.

| Function | Derivative | How to remember it |
|---|---|---|
| constant | $0$ | what stays still has zero rate |
| $x^n$ | $n\,x^{n-1}$ | a growing square lengthens on two sides |
| $e^x$ | $e^x$ | it grows the faster the larger it is |
| $\ln x$ | $\tfrac1x$ | ever slower |
| $\sin x$ | $\cos x$ | steep where it crosses zero |
| $\cos x$ | $-\sin x$ | it starts flat and goes down |

::: legge Continuity of differentiable functions
If $f$ has a derivative at $c$, it is continuous at $c$. The converse is false: $|x|$ is continuous at $0$ and has no derivative there.
:::

Differentiating $f'$ we obtain the **second derivative** $f''$, which measures how fast the slope changes. If $f$ is position, $f'$ is speed and $f''$ acceleration: it is what we feel against the seat, while at constant speed the push disappears. The sign of $f''$ says which way the curve bends, and the third lesson of the station will use it to draw graphs.

The derivative has a unit of measurement: that of $f$ divided by that of $x$. Metres per second, euros per kilogram, degrees per kilometre. Checking it uncovers many mistakes before calculating.

::: approfondimento Newton's and Leibniz's notations
Newton wrote $\dot x$ and thought of quantities flowing in time. Leibniz wrote $\tfrac{dy}{dx}$ and thought of tiny differences between neighbouring terms. The two schools quarrelled for decades over the priority of the invention, which today is attributed to both independently. Leibniz's notation won on the continent, because it suggests the rules by itself: in the derivative of a composite function, $\tfrac{dy}{dx}=\tfrac{dy}{du}\cdot\tfrac{du}{dx}$ looks like a cancellation between fractions. The resemblance helps memory and needs a proof, which comes in the next lesson. English mathematicians, faithful to Newton's dot, fell behind for a century: good writing too is part of mathematics.
:::

## The proofs {#dimostrazione}

**The power.** $(x+h)^n=x^n+n\,x^{n-1}h+h^2(\dots)$: there are $n$ ways of taking a single $h$ among the $n$ factors. Hence $\dfrac{(x+h)^n-x^n}h=n\,x^{n-1}+h(\dots)\to n\,x^{n-1}$. $\square$

**The exponential.** $\dfrac{e^{x+h}-e^x}h=e^x\,\dfrac{e^h-1}h\to e^x$, by the remarkable limit. $\square$

**The sine.** $\dfrac{\sin(x+h)-\sin x}h=\sin x\,\dfrac{\cos h-1}h+\cos x\,\dfrac{\sin h}h\to\cos x$, because $\tfrac{\cos h-1}h\to0$. $\square$

**Continuity of differentiable functions.** $f(c+h)-f(c)=\dfrac{f(c+h)-f(c)}h\cdot h\to f'(c)\cdot0=0$. $\square$

## Worked examples {#esempi}

::: esempio Tangent line and linear approximation
Find the tangent to $f(x)=x^3$ at $x=2$ and use it to estimate $2.01^3$.

**The derivative.** $f'(x)=3x^2$, $f'(2)=12$.

**The line.** $y=8+12(x-2)$.

**The estimate.** $8+12\cdot0.01=8.12$. The true value is $8.120601$: the error is six hundred millionths.
:::

::: esempio Units of a derivative
The cost of producing $q$ kilograms is $C(q)=500+12q-0.01q^2$ euros. What is $C'(100)$ and what does it say?

**The derivative.** $C'(q)=12-0.02q$, hence $C'(100)=10$ euros per kilogram.

**The meaning.** When producing a hundred kilograms, the next one costs about $10$ euros. The exact calculation is $C(101)-C(100)=9.99$.

**The difference from the mean.** The mean cost is $\tfrac{1600}{100}=16$ euros. To decide whether to produce more what counts is the cost of the next one, which is the derivative.
:::

::: esempio Law of cooling
The temperature of a cup is $T(t)=20+70\,e^{-t/20}$ degrees, with $t$ in minutes. How fast does it cool at the start and after $20$ minutes?

**The derivative.** $T'(t)=-3.5\,e^{-t/20}$: the factor $-\tfrac1{20}$ comes out of the exponent, as the chain rule will explain.

**The values.** At the start $-3.5$ degrees per minute; after twenty minutes $-1.29$. The negative sign says that the temperature falls.

**A hidden rule.** $T'=-\tfrac1{20}(T-20)$: the rate is proportional to the difference from the room. Many laws of nature are written like this, as links between a quantity and its derivative.
:::

::: esempio Points without a derivative
Study the derivative of $f(x)=\sqrt[3]x$ and of $g(x)=|x|$ at zero.

**The cube root.** $\dfrac{\sqrt[3]h}h=\dfrac1{\sqrt[3]{h^2}}\to+\infty$: the tangent is vertical, and the derivative as a number is missing.

**The absolute value.** $\tfrac{|h|}h$ is $1$ or $-1$: two slopes, a corner.

**In practice.** The function $\max(0,x)$ of neural networks has the same corner. Programs assign a slope by convention, usually $0$, and it works because that exact point rarely occurs.
:::

The program compares two ways of estimating a derivative: looking only forwards, or forwards and backwards.

```python Forwards, or on both sides
from math import cos, sin

x, exact = 1.0, cos(1.0)
for h in (0.1, 0.01, 0.001):
    forward = (sin(x + h) - sin(x)) / h
    central = (sin(x + h) - sin(x - h)) / (2 * h)
    print(f"h = {h:<6} forward error {abs(forward - exact):.1e}   central error {abs(central - exact):.1e}")
>>> uscita
h = 0.1    forward error 4.3e-02   central error 9.0e-04
h = 0.01   forward error 4.2e-03   central error 9.0e-06
h = 0.001  forward error 4.2e-04   central error 9.0e-08
```

Reducing $h$ ten times the first error is divided by ten, the second by a hundred. The symmetric formula costs the same number of calculations and gives much more.

## Common mistakes {#errori}

::: errore Confusion between value and slope
A function can be extremely high and flat, or be zero and extremely steep. $f(c)$ says where we are, $f'(c)$ says how we are moving.
:::

::: errore Premature substitution of $h=0$
We get $\tfrac00$. First we simplify, with $h$ different from zero, then we take the limit.
:::

::: errore Power rule applied to the exponential
The derivative of $x^3$ is $3x^2$; that of $3^x$ is $3^x\ln3$. In the first case the base varies, in the second the exponent.
:::

## Exercises {#esercizi}

::: esercizio Derivative from the definition [base]
Calculate with the difference quotient the derivative of $f(x)=\tfrac1x$ and of $g(x)=5x-3$.
>>> soluzione
**The first.** $\dfrac1h\left(\dfrac1{x+h}-\dfrac1x\right)=\dfrac{-1}{x(x+h)}\to-\dfrac1{x^2}$.
---
**The second.** $\dfrac{5h}h=5$: a line coincides with its own tangent.
:::

::: esercizio Equations of tangent lines [base]
Write the tangent to $e^x$ at $0$ and to $\sin x$ at $\pi$. Use the first to estimate $e^{0.03}$.
>>> soluzione
**The lines.** $y=1+x$; $y=-(x-\pi)$, because $\cos\pi=-1$.
---
**The estimate.** $1.03$, against $1.030455$.
:::

::: esercizio Tangents from an external point [medio]
Find the tangents to the parabola $y=x^2$ that pass through $(1,-3)$.
>>> soluzione
**The general tangent.** At $a$: $y=a^2+2a(x-a)=2ax-a^2$.
---
**Passing through.** $-3=2a-a^2$, that is $a^2-2a-3=0$: $a=3$ or $a=-1$.
---
**The lines.** $y=6x-9$ and $y=-2x-1$.
:::

::: esercizio Differentiable joining of two functions [medio]
$f(x)=x^2$ for $x\le1$ and $f(x)=ax+b$ for $x>1$. Find $a$ and $b$ so that the curve has neither jumps nor corners.
>>> soluzione
**No jump.** $a+b=1$.
---
**No corner.** The slopes: $2=a$. Hence $b=-1$.
---
**The rest.** The curvature changes suddenly from $2$ to $0$: a train driver would feel it, and this is why railway transitions are more elaborate.
:::

::: esercizio Discontinuous derivative [avanzato]
$f(x)=x^2\sin\tfrac1x$ for $x\neq0$, $f(0)=0$. Prove that it is differentiable at $0$, and that $f'$ has no limit for $x\to0$. Use that for $x\neq0$ we have $f'(x)=2x\sin\tfrac1x-\cos\tfrac1x$.
>>> soluzione
**At zero.** $\dfrac{h^2\sin(1/h)}h=h\sin\tfrac1h$, between $-|h|$ and $|h|$: it tends to $0$, hence $f'(0)=0$.
---
**Near zero.** The first term tends to $0$, the second oscillates between $-1$ and $1$: the limit is missing.
---
**The reading.** The derivative exists everywhere and is discontinuous at $0$. A derivative can therefore be discontinuous only by oscillating: of jumps, as the mean value theorem will show, it is incapable.
:::

## Did you get it? {#domande}

::: domanda Interpretation of the sign of the derivative
At a point $f(c)=5$ and $f'(c)=-2$. What happens just to the right of $c$?
( ) $f$ is negative. | It is about $5$: it is the slope that is negative.
(x) $f$ is slightly less than $5$. | It goes down by about $2$ for every unit.
( ) $f$ is $3$. | That would be the estimate at distance $1$, far from the point.
:::

::: domanda Continuity without differentiability
Which function is continuous at $0$ without being differentiable there?
( ) $\operatorname{sgn}x$ | It has a jump: continuity is already missing.
( ) $x|x|$ | The difference quotient is $|h|\to0$: it is differentiable.
(x) $\sqrt{|x|}$ | Continuous, with slopes that grow without bound on the two sides.
:::

::: domanda Physical meaning of a derivative
$T(h)$ is the temperature in degrees at altitude $h$ in metres. $T'(1000)=-0.0065$ means that:
(x) At a thousand metres the temperature drops by about $6.5$ degrees per kilometre. | Unit of the derivative: degrees per metre.
( ) At a thousand metres it is $-0.0065$ degrees. | That would be $T(1000)$.
( ) Between sea level and a thousand metres the temperature drops by $0.0065$ degrees. | That would be a total difference, with another unit.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The derivative is the limit of rise over run.
- Near the point $f(x)\approx f(c)+f'(c)(x-c)$.
- Corners, vertical tangents and jumps prevent the derivative.
- The unit of measurement is that of $f$ divided by that of $x$.
:::

**Before this lesson**: [The notions of limit and continuity](unit:limiti-e-continuita-1); [Calculation of limits](unit:limiti-e-continuita-3).

**After this lesson**: [Differentiation rules and the mean value theorem](unit:derivate-e-studio-di-funzione-2).

**Further reading**: S. Strogatz, *Infinite Powers*; M. Spivak, *Calculus*, chapter 9.
