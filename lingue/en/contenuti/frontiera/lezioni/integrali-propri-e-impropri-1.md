---
unit: integrali-propri-e-impropri-1
titolo: The definite integral
sottotitolo: An area with a curved edge as the limit of sums of rectangles
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Volume from flow-rate measurements
During a flood a station measures the flow of a river every hour, in cubic metres per second: $40$, $65$, $120$, $210$, $260$, $230$, $170$, $110$, $70$. How much water has passed in eight hours? The flow changes continuously, and the multiplication “flow times time” holds only when the flow stays still.
:::

If the flow were constant, the volume would be the area of a rectangle: the time as base, the flow as height. Here the upper edge is a curve. The way forward is to divide the eight hours into stretches so short that the flow can be treated as still, add up many thin rectangles and ask what happens when the stretches shorten. The number the sums approach is the **integral**.

## The idea in words {#idea}

::: idea Constant in pieces, then shorter and shorter pieces
On a very short stretch almost every quantity is almost constant, and for constant quantities a multiplication is enough. The integral is the sum of all these multiplications, taken to the limit.
:::

It is the way a graph on a screen fills an area with square pixels. With few pixels the curved edge is a coarse staircase; doubling them halves the steps. The area of the lit pixels is a sum, and when the pixels become small the difference from the true area vanishes.

The same idea answers questions with little geometry in them: the distance covered at variable speed, the energy used by a house during a day, the probability of an interval, the work of a force that changes. In every case we multiply two quantities, one of which varies while the other flows.

The analogy of the pixels has two limits.

- A pixel has a minimum size. The strips can get thinner without end, and the integral is an exact limit.
- Lit pixels always count as positive. The strips below the axis enter with a minus sign: a negative height takes away.

## The guided experiment {#esperimento}

::: previsione Error as a function of the number of strips
The area under $x^2$ between $0$ and $1$ is $\tfrac13$. With four strips, as high as the curve at their midpoint, the sum is wrong by $0.0052$. With eight strips it is wrong by about:
( ) $0.0052$, the same
( ) $0.0026$, half
(x) $0.0013$, a quarter
( ) $0.0007$, an eighth
>>> esito
With the height taken at one end the error halves each time. With that at the centre it is divided by four: inside every strip the part of the curve that sticks out on one side almost completely compensates for the part that is missing on the other, and only the effect of the curvature remains.
:::

::: laboratorio funzioni
{"vista":"area","f":"x^2","x":[0,1],"n":4,"regola":"centro","scelte":[{"nome":"x²","f":"x^2","x":[0,1],"n":4,"regola":"centro"},{"nome":"sin x","f":"sin(x)","x":[0,6.283185307],"n":8,"regola":"sinistra"},{"nome":"1/x","f":"1/x","x":[1,4],"n":4,"regola":"sinistra"}]}
---
For $x^2$ try the four rules with the same number of strips and read the last line: which doubling pays more? Then choose $\sin x$ over a full turn: what happens to the sum, and why?
:::

The strips on the left all lie below the parabola, those on the right all above: the area is trapped between the two. For the sine the sum is zero with any even number of strips, because every strip above the axis has a twin below. The integral measures a balance, and that balance is even.

## The formalism {#formalismo}

::: definizione Definite integral
Divide $[a,b]$ into $n$ equal parts of width $\Delta x=\tfrac{b-a}n$ and choose a point $x_k$ in each. If the **Riemann sums** $\sum f(x_k)\,\Delta x$ tend to one and the same number for $n\to\infty$, however the points are chosen, that number is the integral of $f$ between $a$ and $b$.
:::

::: lettura One strip among many
{"w":412,"h":252,"items":[{"t":"poly","pts":[[63.0,214],[63.0,113.1],[97.8,113.1],[97.8,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[63.0,214],[63.0,113.1],[97.8,113.1],[97.8,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[97.8,214],[97.8,87.1],[132.6,87.1],[132.6,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[97.8,214],[97.8,87.1],[132.6,87.1],[132.6,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[132.6,214],[132.6,71.9],[167.4,71.9],[167.4,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[132.6,214],[132.6,71.9],[167.4,71.9],[167.4,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[167.4,214],[167.4,71.0],[202.2,71.0],[202.2,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[167.4,214],[167.4,71.0],[202.2,71.0],[202.2,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[202.2,214],[202.2,83.5],[237.0,83.5],[237.0,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[202.2,214],[202.2,83.5],[237.0,83.5],[237.0,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[237.0,214],[237.0,104.2],[271.8,104.2],[271.8,214]],"close":true,"fill":true,"c":"force","parte":"f"},{"t":"poly","pts":[[237.0,214],[237.0,104.2],[271.8,104.2],[271.8,214]],"c":"force","w":2.6,"parte":"f"},{"t":"poly","pts":[[271.8,214],[271.8,125.4],[306.6,125.4],[306.6,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[271.8,214],[271.8,125.4],[306.6,125.4],[306.6,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[306.6,214],[306.6,139.2],[341.4,139.2],[341.4,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[306.6,214],[306.6,139.2],[341.4,139.2],[341.4,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"poly","pts":[[341.4,214],[341.4,139.9],[376.2,139.9],[376.2,214]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"poly","pts":[[341.4,214],[341.4,139.9],[376.2,139.9],[376.2,214]],"c":"force2","w":1.5,"parte":"s"},{"t":"line","p":[28.2,214,402.3,214],"c":"muted","w":1.4},{"t":"line","p":[34,222.0,34,42.0],"c":"muted","w":1.4},{"t":"poly","pts":[[45.6,142.8],[51.4,137.9],[57.2,132.9],[63.0,127.9],[68.8,122.9],[74.6,118.0],[80.4,113.1],[86.2,108.3],[92.0,103.6],[97.8,99.1],[103.6,94.8],[109.4,90.8],[115.2,87.1],[121.0,83.7],[126.8,80.6],[132.6,77.8],[138.4,75.4],[144.2,73.5],[150.0,71.9],[155.8,70.7],[161.6,69.9],[167.4,69.6],[173.2,69.6],[179.0,70.1],[184.8,71.0],[190.6,72.2],[196.4,73.8],[202.2,75.8],[208.0,78.1],[213.8,80.6],[219.6,83.5],[225.4,86.6],[231.2,89.8],[237.0,93.3],[242.8,96.8],[248.6,100.5],[254.4,104.2],[260.2,108.0],[266.0,111.7],[271.8,115.3],[277.6,118.8],[283.4,122.2],[289.2,125.4],[295.0,128.4],[300.8,131.2],[306.6,133.7],[312.4,135.8],[318.2,137.7],[324.0,139.2],[329.8,140.3],[335.6,141.0],[341.4,141.4],[347.2,141.3],[353.0,140.8],[358.8,139.9],[364.6,138.6],[370.4,136.9],[376.2,134.7],[382.0,132.2],[387.8,129.4],[393.6,126.2]],"c":"ax","w":3},{"t":"circle","p":[254.4,104.2,5],"c":"force","parte":"f"},{"t":"text","p":[274.4,90.2],"s":"f(xₖ)","size":17,"c":"force","a":"start","i":true,"parte":"f"},{"t":"line","p":[237.0,224.0,271.8,224.0],"c":"force3","w":3.4,"parte":"d"},{"t":"text","p":[254.4,244.0],"s":"Δx","size":16,"c":"force3","parte":"d"},{"t":"text","p":[63.0,234],"s":"a","size":16,"c":"muted","i":true},{"t":"text","p":[376.2,234],"s":"b","size":16,"c":"muted","i":true}]}
---
$$\int_a^bf(x)\,dx=\lim_{n\to\infty}\parte{s}{\sum_{k=1}^n}\parte{f}{f(x_k)}\,\parte{d}{\Delta x}$$

[f] $f(x_k)$ : the height of the strip, read at one of its points
[d] $\Delta x$ : the base, the same for all: it will become $dx$
[s] $\sum$ : all are added: the elongated letter S, $\int$, is a memory of this sum
:::

::: legge Classes of integrable functions
Every continuous function on $[a,b]$ is integrable. So is every monotonic function, and every bounded function with a finite number of jumps.
:::

From the definition as a sum the rules follow, without further calculation.

| Rule | Formula |
|---|---|
| linearity | $\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg$ |
| consecutive stretches | $\int_a^bf+\int_b^cf=\int_a^cf$ |
| comparison | if $f\le g$, then $\int_a^bf\le\int_a^bg$ |
| direction | $\int_b^af=-\int_a^bf$ |

The **mean value** of $f$ on $[a,b]$ is $\tfrac1{b-a}\int_a^bf(x)\,dx$: the height of the rectangle with the same base and the same area. The units of measurement follow the multiplication: metres per second times seconds make metres, watts times hours make watt-hours.

How wrong are we if we stop at $n$ strips? If $|f'|\le M_1$, with the height on the left or on the right the error is at most $\tfrac{M_1(b-a)^2}{2n}$. If $|f''|\le M_2$, with trapezoids it is at most $\tfrac{M_2(b-a)^3}{12n^2}$, and with the height at the centre half of that. It is the same difference of order met with numerical derivatives.

::: approfondimento Archimedes' method
Archimedes knew that the parabolic segment is four thirds of the inscribed triangle, and proved it with a rigorous construction that does not reveal where the idea comes from. The idea was in another work, the *Method*, where he confesses to cutting figures into very thin slices and weighing them ideally on a balance. That text was believed lost. In 1906 the Danish philologist Johan Ludvig Heiberg recognised it in Constantinople, under the lines of a prayer book: in the thirteenth century a copyist had scraped the parchment to reuse it. The codex disappeared again, reappeared at an auction in 1998 and was studied with ultraviolet light and X-rays. Nineteen centuries before Newton someone was already adding strips.
:::

## The proofs {#dimostrazione}

**An increasing function is integrable.** Let $f$ be increasing on $[a,b]$. In every strip the minimum height is on the left, the maximum on the right, and any Riemann sum lies between the lower sum $s_n$ and the upper sum $S_n$. The two differ as follows:

$$S_n-s_n=\sum_{k=1}^n\big(f(x_k)-f(x_{k-1})\big)\Delta x=\big(f(b)-f(a)\big)\frac{b-a}n,$$

because in the sum all the intermediate values cancel. Every lower sum is less than or equal to every upper sum: the former have a supremum, the latter an infimum, and since the difference tends to zero the two coincide. All the Riemann sums are squeezed towards that value. $\square$

**The area under the parabola.** With the heights on the right $S_n=\sum_{k=1}^n\left(\tfrac kn\right)^2\tfrac1n=\tfrac1{n^3}\cdot\tfrac{n(n+1)(2n+1)}6=\tfrac13+\tfrac1{2n}+\tfrac1{6n^2}$, which tends to $\tfrac13$. $\square$

## Worked examples {#esempi}

::: esempio Estimate by the trapezoidal rule
Estimate the water that passed in eight hours with the measurements of the opening problem.

**The strips.** Eight strips one hour wide, that is $3600$ seconds. With the height on the left the sum of the flows is $1205$, on the right $1235$.

**The volumes.** $1205\cdot3600=4.34$ million cubic metres; $1235\cdot3600=4.45$. The trapezoids give the average, $4.39$ million.

**The mean flow.** $\tfrac{1220}8=152.5$ cubic metres per second. The true error remains unknown: between two measurements the river may have done anything, and to know it we need closer measurements.
:::

::: esempio Number of strips for a given accuracy
How many trapezoidal strips guarantee $\int_0^1e^{-x^2}\,dx$ with error below $10^{-4}$?

**The ceiling.** $f''(x)=(4x^2-2)e^{-x^2}$, which on $[0,1]$ is at most $2$ in absolute value.

**The condition.** $\tfrac2{12n^2}<10^{-4}$ gives $n>40.8$: $41$ are enough.

**The check.** With $41$ strips the true error is $3.6\cdot10^{-5}$. With the height on the left the same guarantee would ask for more than four thousand.
:::

The program compares the rules on a known area, $\int_0^\pi\sin x\,dx=2$. The last column combines two trapezoidal estimates: it is **Simpson's rule**.

```python Three ways of adding
from math import pi, sin

def trapezoids(f, a, b, n):
    h = (b - a) / n
    return h * (f(a) / 2 + sum(f(a + k * h) for k in range(1, n)) + f(b) / 2)

def midpoint(f, a, b, n):
    h = (b - a) / n
    return h * sum(f(a + (k + 0.5) * h) for k in range(n))

print(" n  trapezoids  midpoint    Simpson")
for n in (4, 8, 16, 32):
    t, c = trapezoids(sin, 0, pi, n), midpoint(sin, 0, pi, n)
    s = (4 * t - trapezoids(sin, 0, pi, n // 2)) / 3
    print(f"{n:2}  {t - 2:+.1e}    {c - 2:+.1e}    {s - 2:+.1e}")
>>> uscita
 n  trapezoids  midpoint    Simpson
 4  -1.0e-01    +5.2e-02    +4.6e-03
 8  -2.6e-02    +1.3e-02    +2.7e-04
16  -6.4e-03    +3.2e-03    +1.7e-05
32  -1.6e-03    +8.0e-04    +1.0e-06
```

At every doubling trapezoids and midpoint divide the error by four, with opposite signs; Simpson divides it by sixteen, with the same evaluations of the function.

## Common mistakes {#errori}

::: errore Integral of a function of changing sign
$\int_0^{2\pi}\sin x\,dx=0$, and the figure between the curve and the axis has area $4$. To have the geometric area we integrate $|f|$, dividing where the function vanishes.
:::

::: errore Meaning of the symbol $dx$
$dx$ recalls the base of the strips and says which variable flows. In $\int_0^1xt^2\,dt$ it is $t$ that flows, and $x$ is a fixed number: the result is $\tfrac x3$.
:::

::: errore Insufficient sampling of an oscillating function
With four strips $\sin^2(4\pi x)$ on $[0,1]$ comes out zero, because all the measurements fall where the function vanishes. The true value is $\tfrac12$. The strips must be thinner than the details.
:::

## Exercises {#esercizi}

::: esercizio Numerical estimate of $\ln2$ [base]
Estimate $\int_1^2\tfrac1x\,dx$ with four strips and the height at the centre. The true value is $\ln2=0.69315$.
>>> soluzione
**The centres.** $1.125$, $1.375$, $1.625$, $1.875$, with heights $0.8889$, $0.7273$, $0.6154$, $0.5333$.
---
**The sum.** $0.25\cdot2.7649=0.6912$: $0.0019$ is missing.
:::

::: esercizio Distance from speed measurements [base]
A cyclist starts from rest; every $10$ seconds the speed in m/s is $0$, $6$, $11$, $15$, $18$, $20$. Between which values does the distance covered in $50$ seconds lie? Which is the best estimate?
>>> soluzione
**The two extremes.** The speed increases: on the left $10\cdot50=500$ m, on the right $10\cdot70=700$ m.
---
**The estimate.** The trapezoids give $600$ m, that is a mean speed of $12$ m/s.
:::

::: esercizio Volume of the sphere [medio]
Cut a sphere of radius $R$ into thin discs and find the volume, knowing that $\int_0^Rx^2\,dx=\tfrac{R^3}3$.
>>> soluzione
**One disc.** At distance $x$ from the centre the radius is $\sqrt{R^2-x^2}$, and the volume is $\pi(R^2-x^2)\,\Delta x$.
---
**The sum.** $2\int_0^R\pi(R^2-x^2)\,dx=2\pi\left(R^3-\tfrac{R^3}3\right)=\tfrac43\pi R^3$. It is the same slicing argument as Archimedes'.
:::

::: esercizio Limit of sums as an integral [medio]
Recognise an integral in $\displaystyle\lim_{n\to\infty}\frac1n\left(\frac1{1+\frac1n}+\frac1{1+\frac2n}+\dots+\frac1{1+\frac nn}\right)$ and write the limit.
>>> soluzione
**The reading.** $\tfrac1n$ is the base, $x_k=\tfrac kn$ the points on the right, $f(x)=\tfrac1{1+x}$ the height on $[0,1]$.
---
**The limit.** $\int_0^1\tfrac{dx}{1+x}=\ln2$. Simplifying, the sum is $\tfrac1{n+1}+\tfrac1{n+2}+\dots+\tfrac1{2n}$, which with $n=3$ is already $0.617$.
:::

::: esercizio Dirichlet function [avanzato]
$D(x)$ is $1$ if $x$ is rational and $0$ if it is irrational. Show that on $[0,1]$ it has no integral in Riemann's sense.
>>> soluzione
**Rational points.** Every strip, however thin, contains a rational. Choosing those, every sum is $\sum1\cdot\Delta x=1$.
---
**Irrational points.** Every strip also contains an irrational. Choosing those, every sum is $0$.
---
**The conclusion.** The limit depends on the choice of the points, and the definition forbids it. Lebesgue's integral, from 1902, groups the points according to the value of the function and assigns to $D$ the integral $0$.
:::

## Did you get it? {#domande}

::: domanda Units of an integral
The power drawn by a house, in kilowatts, is plotted as a function of time in hours. The area under the curve in a day is:
( ) The mean power, in kilowatts. | For that we divide the area by $24$ hours.
(x) The energy used, in kilowatt-hours. | The height is multiplied by the base, and with it the units.
( ) A number without units. | Riemann sums are products of quantities with their units.
:::

::: domanda Lower estimate of a decreasing function
$f$ is positive and decreasing on $[a,b]$. Which rule certainly gives a sum smaller than the integral?
( ) The height on the left. | On the left is the largest value of each strip: the sum is an overestimate.
(x) The height on the right. | If the function goes down, on the right is the smallest value of each strip.
( ) The trapezoids. | It depends on the concavity: for a curve concave upwards they overestimate.
:::

::: domanda Conclusions from a zero integral
$\int_{-1}^1f(x)\,dx=0$. What can be concluded with certainty?
( ) $f$ is zero everywhere. | $f(x)=x$ has zero integral and vanishes at a single point.
( ) $f$ is odd. | $f(x)=3x^2-1$ has zero integral too, and it is even.
(x) The mean value of $f$ on the interval is zero. | It is the integral divided by the length: what lies above the axis balances what lies below.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The integral is the limit of the sums height times base, with thinner and thinner bases.
- It measures a signed balance, and carries the unit of the product.
- Continuous functions and monotonic ones are integrable.
- The rule matters: height on the left order $1$, midpoint and trapezoids order $2$, Simpson order $4$.
:::

**Before this lesson**: [The derivative at a point](unit:derivate-e-studio-di-funzione-1).

**After this lesson**: [The fundamental theorem of calculus](unit:integrali-propri-e-impropri-2).

**Further reading**: R. Courant and H. Robbins, *What Is Mathematics?*, chapter 8; R. Netz and W. Noel, *The Archimedes Codex*.
