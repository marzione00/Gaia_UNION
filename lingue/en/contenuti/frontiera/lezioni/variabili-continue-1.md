---
unit: variabili-continue-1
titolo: Probability density
sottotitolo: When the possible values are infinite, every point weighs zero and a stretch weighs something
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Uniform waiting time at a stop
A bus passes exactly every ten minutes. You reach the stop without looking at the clock. How likely is it that the wait is four minutes? Four minutes precisely, to the last decimal?
:::

The answer is zero, and it holds for every wait we may want to name with infinite precision. Yet a wait there will be. With infinitely many possible values the list of weights used so far breaks down: if every value had a positive weight, however tiny, the sum would exceed one. We need a different way of spreading probability, which assigns it to stretches instead of points. It is the same step as from a string of beads to a metal wire.

## The idea in words {#idea}

::: idea The weight of a wire
A necklace has weight because its beads do. A metal wire has weight in another way: a point of it has no weight, a stretch does, and longer or thicker stretches weigh more. The thickness at a point says how much weight there is around it for every centimetre. The **probability density** is the thickness of the wire, and the probability of a stretch is its weight.
:::

Drawing the thickness as the height of a curve, the weight of a stretch becomes the area under the curve. The total area is one.

The analogy has two limits.

- A real wire is made of atoms, and magnifying it we find the beads again. The continuous variable is a model, convenient when the values are so dense that telling them apart is useless.
- The thickness of a wire has a limit, the density can exceed one, ten, a thousand. What is limited is the area.

## The guided experiment {#esperimento}

::: previsione Probability of an interval
A bus every ten minutes, random arrival. How likely is a wait between three and five minutes? And one of exactly four minutes?
(x) $20\%$ and zero.
( ) $20\%$ and $10\%$.
( ) $30\%$ and $10\%$, counting minutes $3$, $4$ and $5$.
( ) We need the timetable.
>>> esito
The waits between $0$ and $10$ minutes are all equally plausible, so what counts is the length of the stretch: $\tfrac{5-3}{10}=0.2$. A point has zero length and zero probability. “Four minutes” in everyday language means “between three and a half and four and a half”, and this probability is $0.1$.
:::

::: laboratorio leggi
{"legge":"uniforme","a":0,"b":10,"intervallo":[3,5],"scelte":["uniforme","normale","esponenziale"]}
---
The coloured area is the probability. Narrow the interval around $4$, from $3.9$ to $4.1$ and then until it becomes a point. What happens to the area, and what stays the same in the curve? Finally look at the other two shapes.
:::

From $3.9$ to $4.1$ the area is $0.02$, on a point it is zero. The height stays $0.1$ in every case: it is the probability per minute. Dividing the area by the width we always get the height, and this is the practical definition of density. In the normal distribution the height changes from point to point: equally long stretches have different weights, larger near the centre.

## The formalism {#formalismo}

::: definizione Probability density
$X$ is **continuous** with density $f$ if $f(x)\ge 0$, $\int_{-\infty}^{\infty}f(x)\,dx=1$ and $P(a\le X\le b)=\int_a^b f(x)\,dx$ for all $a\le b$.
:::

::: definizione Cumulative distribution function
$F(x)=P(X\le x)=\int_{-\infty}^{x}f(t)\,dt$. It grows from $0$ to $1$, and $P(a<X\le b)=F(b)-F(a)$. Where $f$ is continuous, $F'(x)=f(x)$.
:::

::: lettura A triangular density
{"w":440,"h":250,"items":[{"t":"axes","o":[48,206],"x":[350,"x"],"y":[190,"f"],"sx":78,"sy":330,"xt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],"yt":[[0.25,"1/4"],[0.5,"1/2"]]},{"t":"poly","pts":[[204,206],[204,123.5],[282,82.2],[282,206]],"close":true,"fill":true,"c":"accent","parte":"p"},{"t":"line","p":[48,206,360,41.0],"c":"force","w":3.2,"parte":"f"},{"t":"line","p":[360,41.0,360,206],"c":"force","w":1.6,"dash":true},{"t":"line","p":[204,206,204,123.5],"c":"force3","w":3,"parte":"a"},{"t":"line","p":[282,206,282,82.2],"c":"force3","w":3,"parte":"a"},{"t":"text","p":[291.4,171.4],"s":"5/16","size":16.5,"c":"accent","a":"start","parte":"p"},{"t":"text","p":[240.2,57.5],"s":"f(x) = x / 8","size":15.5,"i":true,"c":"force","a":"end","parte":"f"}]}
---
$$P(2\le X\le 3)=\int_{\parte{a}{2}}^{\parte{a}{3}}\parte{f}{\frac{x}{8}}\,dx=\parte{p}{\frac{5}{16}}$$

[f] $\tfrac x8$ : the height of the curve, that is the probability per unit length near $x$
[a] $2,\,3$ : the ends of the stretch; including or excluding them is the same
[p] $\tfrac5{16}$ : the coloured area, a trapezium with parallel sides $\tfrac28$ and $\tfrac38$ and height $1$
:::

The formulas of the discrete case carry over by replacing sums with integrals and weights with $f(x)\,dx$.

| Discrete | Continuous |
|---|---|
| $\sum_x p(x)=1$ | $\int f(x)\,dx=1$ |
| $P(X=x)=p(x)$ | $P(X=x)=0$; $P(x\le X\le x+dx)\approx f(x)\,dx$ |
| $E(X)=\sum_x x\,p(x)$ | $E(X)=\int x\,f(x)\,dx$ |
| $\operatorname{Var}(X)=\sum_x(x-m)^2p(x)$ | $\operatorname{Var}(X)=\int(x-m)^2f(x)\,dx$ |
| step-shaped cumulative function | continuous cumulative function |

The **uniform distribution** on $[a,b]$ has density $\tfrac1{b-a}$, mean $\tfrac{a+b}2$ and variance $\tfrac{(b-a)^2}{12}$. The bus has a mean wait of five minutes and a standard deviation of $\tfrac{10}{\sqrt{12}}\approx 2.9$.

To choose a density we start from what we know. If only the range of the values is known, the uniform is the most cautious choice. If there are many data, a histogram with columns of total area one shows its shape, and the curve is fitted to the columns.

::: approfondimento Events of zero probability
Every precise wait has probability zero, and one of them will happen. “Probability zero” therefore means something weaker than “impossible”: it indicates a set so thin as to weigh nothing. The same happens in geometry, where a segment has zero area and contains infinitely many points. In practice the paradox vanishes, because every instrument has a resolution. A stopwatch that shows $4.00$ declares an interval one hundredth wide, and that interval has positive probability. This is exactly what the density is for: knowing how much an interval weighs before having decided the resolution of the instrument.
:::

## The proofs {#dimostrazione}

**A point weighs zero.** For every $h>0$ we have $P(X=x)\le P(x\le X\le x+h)=\int_x^{x+h}f$, which tends to zero with $h$. $\square$

**From the cumulative function to the density.** $\dfrac{F(x+h)-F(x)}{h}=\dfrac1h\int_x^{x+h}f(t)\,dt$ is the mean of $f$ over the stretch between $x$ and $x+h$. If $f$ is continuous at $x$, this mean tends to $f(x)$. $\square$

**The uniform.** With $m=\tfrac{a+b}2$ and $\ell=b-a$, moving the origin to $m$ the mean is zero by symmetry and the variance equals $\tfrac1\ell\int_{-\ell/2}^{\ell/2}u^2\,du=\tfrac1\ell\cdot\tfrac23\cdot\tfrac{\ell^3}{8}=\tfrac{\ell^2}{12}$. $\square$

## Worked examples {#esempi}

::: esempio Study of a triangular density
$X$ has density $f(x)=\tfrac x8$ between $0$ and $4$. Check that it is a density and find the cumulative function, the mean and the median.

**The area.** The triangle has base $4$ and height $\tfrac12$: area $1$.

**The cumulative function.** $F(x)=\tfrac{x^2}{16}$ between $0$ and $4$. Then $P(X\le 2)=\tfrac14$: half of the base contains a quarter of the area.

**The mean.** $\int_0^4\tfrac{x^2}{8}dx=\tfrac{64}{24}=\tfrac83\approx 2.67$.

**The median.** $\tfrac{x^2}{16}=\tfrac12$ gives $x=2\sqrt2\approx 2.83$, further right than the mean: the tail towards the left drags the pivot.
:::

::: esempio Distance from the centre of a target
A dart falls at a random point of a circular target of radius $1$. What is its mean distance from the centre?

**The cumulative function.** “At random” means in proportion to the area: $P(R\le r)=\tfrac{\pi r^2}{\pi}=r^2$.

**The density.** $f(r)=2r$: the outer rings are larger.

**The mean.** $\int_0^1 2r^2dr=\tfrac23$. Half of the darts fall beyond $\tfrac1{\sqrt2}\approx 0.71$.
:::

::: esempio Density with values greater than one
A signal arrives at a random instant between $0$ and $0.2$ seconds. What is the density, and how likely is it to arrive in the first $50$ milliseconds?

**The density.** $\tfrac1{0.2}=5$ per second.

**The probability.** $5\cdot 0.05=0.25$.

**The unit.** Measuring in milliseconds the density becomes $0.005$, and the probability $0.005\cdot 50$ is still $0.25$. The density depends on the unit of measurement, the probability does not.
:::

::: esempio Expected value of a piecewise function
The bus passes every ten minutes and you arrive at random. The first six minutes are bearable; every minute beyond the sixth costs one euro in a shared taxi, paid in proportion to the time. What does the morning cost on average?

**The function.** The cost is $g(x)=0$ if $x\le 6$ and $g(x)=x-6$ otherwise.

**The integral.** $\int_6^{10}(x-6)\cdot\tfrac1{10}\,dx=\tfrac1{10}\cdot\tfrac{4^2}2=0.8$ euros.

**The check.** With probability $0.4$ the sixth minute is exceeded, and in that case the mean delay is two minutes: $0.4\cdot 2=0.8$. Using the mean wait, five minutes, would give zero cost: the mean hides precisely the days that cost money.
:::

## Common mistakes {#errori}

::: errore Density read as a probability
$f(4)=0.1$ means that a small interval of width $h$ around $4$ weighs about $0.1\,h$. The value alone is a thickness.
:::

::: errore Distribution function outside the support
$F(x)=\tfrac{x^2}{16}$ holds between $0$ and $4$. Beyond $4$ the cumulative function stays $1$: calculating $F(5)=\tfrac{25}{16}$ produces a probability greater than one.
:::

::: errore Random choice without a stated distribution
Choosing the radius of the dart at random between $0$ and $1$ is a different experiment from choosing a random point of the disc: the points would crowd at the centre.
:::

::: errore Mean confused with median
Half of the area is where the median lies. The mean is the point of balance, and a long tail drags it to its own side. They coincide when the curve is symmetric.
:::

## Exercises {#esercizi}

::: esercizio Normalisation of a parabolic density [base]
$f(x)=c\,x(1-x)$ between $0$ and $1$. Find $c$ and the probability of $X\le\tfrac12$.
>>> soluzione
**The constant.** $\int_0^1x(1-x)dx=\tfrac12-\tfrac13=\tfrac16$, so $c=6$.
---
**The probability.** The curve is symmetric about $\tfrac12$: $\tfrac12$.
:::

::: esercizio Uniform distribution on an interval [base]
$X$ is uniform on $[2,10]$. Calculate $P(X>7)$, the mean and the standard deviation.
>>> soluzione
**The probability.** $\tfrac{10-7}{8}=\tfrac38$.
---
**Mean and standard deviation.** $6$ and $\tfrac{8}{\sqrt{12}}\approx 2.31$.
:::

::: esercizio Sum of rounding errors [medio]
Rounding to the nearest whole number we make an error uniform between $-0.5$ and $0.5$. Adding a hundred rounded numbers, what is the standard deviation of the total error, if the errors are independent?
>>> soluzione
**One error.** Mean $0$, variance $\tfrac1{12}$.
---
**A hundred errors.** Variance $\tfrac{100}{12}$, standard deviation $\approx 2.89$.
---
**The comparison.** The worst case would be $50$. Compensation makes it practically unreachable.
:::

::: esercizio Minimum of two uniform variables [medio]
$U$ and $V$ are uniform on $[0,1]$ and independent. Find the density and the mean of $M=\min(U,V)$.
>>> soluzione
**The tail.** $M>x$ when both exceed $x$: $(1-x)^2$.
---
**The density.** $F(x)=1-(1-x)^2$, $f(x)=2(1-x)$.
---
**The mean.** $\int_0^12x(1-x)dx=\tfrac13$. The maximum has mean $\tfrac23$: two random points on average divide the segment into three equal parts.
:::

::: esercizio Probability of meeting with limited waiting [avanzato]
Two friends arrive at the café at random independent instants between $5$ and $6$ in the afternoon, and each waits fifteen minutes. How likely are they to meet?
>>> soluzione
**The square.** The two arrivals, in hours, are a random point $(x,y)$ in the square of side $1$. They meet if $|x-y|\le\tfrac14$.
---
**The excluded area.** Two right triangles with legs $\tfrac34$: in all $\left(\tfrac34\right)^2=\tfrac9{16}$.
---
**The answer.** $1-\tfrac9{16}=\tfrac7{16}\approx 0.44$.
---
**The reading.** Waiting a quarter of an hour each, they meet almost one time in two. With half an hour it would be three times in four.
:::

## Did you get it? {#domande}

::: domanda Admissible values of a density
A density equals $3$ at a point. What can we say?
( ) It is a mistake, because probabilities are at most one. | The density is a probability per unit length, and can exceed one.
(x) It is fine, if the total area is one. | For example the uniform on a stretch one third long.
( ) That value is three times as likely as the others. | Every single value has probability zero.
:::

::: domanda Endpoints of an interval
For a continuous variable, $P(2<X<3)$ and $P(2\le X\le 3)$:
(x) Are equal. | The two ends have probability zero.
( ) The second is slightly larger. | This happens in the discrete case, where a point can have weight.
( ) Depend on the density at $2$ and at $3$. | Any height, multiplied by zero width, gives zero.
:::

::: domanda Slope of the distribution function
The curve $F$ is very steep around $x=5$. What does it mean?
( ) That $5$ is the largest value. | The cumulative function reaches one at the largest value, and can be steep elsewhere.
( ) That half of the values are below $5$. | This concerns the height $F(5)=\tfrac12$, which the slope leaves undetermined.
(x) That values near $5$ are very frequent. | The slope of $F$ is the density.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- For a continuous variable probability is an area under the density.
- A point has probability zero; a small interval weighs about height times width.
- The cumulative function accumulates the area from the left, and its slope is the density.
- The density has a unit of measurement, and can exceed one.
:::

**Before this lesson**: [Random variables and expected value](unit:variabili-discrete-1).

**After this lesson**: [Exponential and normal distributions](unit:variabili-continue-2).

**Further reading**: S. Ross, *A First Course in Probability*, the chapter on continuous variables; J. K. Blitzstein and J. Hwang, *Introduction to Probability*, chapter 5.
