---
unit: derivate-e-studio-di-funzione-3
titolo: Analysis of a function
sottotitolo: Rebuilding the whole graph from a few signs: growth, stationary points, curvature, behaviour far away
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Information obtainable from the derivatives
A program draws a graph by calculating a thousand points. A person can do better with five. Which five pieces of information are enough to draw $f(x)=\tfrac x{x^2+1}$ by hand, and to be certain that nothing important has been left off the screen?
:::

The thousand points say where the curve passes in the chosen window. A study of the function says **why** it has that shape, and what it does where nobody has looked. The sign of the first derivative tells where we go up and where we go down, that of the second how the road bends, the limits what happens at the ends. The goal is a reading: from the formula to the story it tells.

## The idea in words {#idea}

::: idea A journey told in three words
On every stretch a curve goes up or down, and bends upwards or downwards. The combinations are four, and every graph is a sequence of these pieces. The points where we pass from one type to another are few: it is enough to find them and join them.
:::

Think of driving along the graph seen from above, as on a map. The first derivative says whether we are heading north or south. The second derivative says which way the steering wheel is turned. The point where the wheel passes through the straight position, to turn the other way, is an **inflection point**.

The analogy has two limits.

- A car can make a U-turn. The graph of a function always moves to the right, and to every $x$ there corresponds a single point.
- A wheel that is straight for an instant can go back to the same side. $f''(c)=0$ indicates a candidate; the change of sign is needed.

## The guided experiment {#esperimento}

::: previsione Meaning of a zero derivative
At an interior point the derivative is zero. What can we conclude?
( ) There is a maximum.
( ) There is a maximum or a minimum.
(x) The tangent is horizontal; it can also be an inflection point.
( ) The function is constant nearby.
>>> esito
$x^3$ at zero has a horizontal tangent and keeps going up. The points with zero derivative are called **stationary** and are candidates: all the interior maxima and minima of a differentiable function are among them, and to know which is which we look at the sign of the derivative before and after.
:::

::: laboratorio funzioni
{"vista":"studio","f":"x/(x^2+1)","x":[-5,5],"c":-2,"scelte":[{"nome":"x/(x² + 1)","f":"x/(x^2+1)","x":[-5,5],"c":-2},{"nome":"x⁴ − 2x²","f":"x^4-2*x^2","x":[-1.8,1.8],"c":-1.2},{"nome":"x³","f":"x^3","x":[-1.5,1.5],"c":-0.5},{"nome":"e^(−x²)","f":"exp(-x^2)","x":[-2.5,2.5],"c":-1}]}
---
Travel along every curve from left to right and stop where the derivative vanishes. After each stop does the curve change direction? Find the inflection points by looking at when the derivative, below, reaches a maximum or a minimum.
:::

The first has a minimum at $-1$ and a maximum at $1$. The second has two minima and a maximum in the middle: the shape of a W. In $x^3$ the derivative touches zero and climbs back: no change of direction, a horizontal inflection. In the bell the inflection points are at $\pm\tfrac1{\sqrt2}$, where the climb is steepest. An inflection point of the function is an extremum of the derivative.

## The formalism {#formalismo}

::: definizione Extrema, convexity, inflection points
$c$ is a **local maximum** if $f(c)\ge f(x)$ for all $x$ close enough. $f$ is **convex** on an interval if the segment between two points of the graph always lies above the curve, **concave** if it lies below. An **inflection point** is a point where we pass from one to the other.
:::

::: legge Sign of the derivatives and behaviour
On an interval: $f'>0$, it increases; $f'<0$, it decreases; $f''>0$, convex; $f''<0$, concave. At a stationary point $c$: if $f''(c)>0$ it is a local minimum, if $f''(c)<0$ a local maximum, if $f''(c)=0$ the test is silent.
:::

::: lettura Four shapes for every road
{"w":412,"h":250,"items":[{"t":"line","p":[20,100,186,100],"c":"muted","w":1.4},{"t":"poly","pts":[[26.0,92.0],[32.2,92.0],[38.5,91.8],[44.8,91.5],[51.0,91.1],[57.2,90.4],[63.5,89.5],[69.8,88.4],[76.0,87.0],[82.2,85.4],[88.5,83.4],[94.8,81.2],[101.0,78.7],[107.2,75.9],[113.5,72.8],[119.8,69.3],[126.0,65.5],[132.2,61.4],[138.5,56.9],[144.8,52.0],[151.0,46.8],[157.2,41.2],[163.5,35.2],[169.8,28.8],[176.0,22.0]],"c":"force","w":3.4,"parte":"a"},{"t":"text","p":[102,120],"s":"up, faster","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[220,100,386,100],"c":"muted","w":1.4},{"t":"poly","pts":[[226.0,92.0],[232.2,85.2],[238.5,78.8],[244.8,72.8],[251.0,67.2],[257.2,62.0],[263.5,57.1],[269.8,52.6],[276.0,48.5],[282.2,44.7],[288.5,41.2],[294.8,38.1],[301.0,35.3],[307.2,32.8],[313.5,30.6],[319.8,28.6],[326.0,27.0],[332.2,25.6],[338.5,24.5],[344.8,23.6],[351.0,22.9],[357.2,22.5],[363.5,22.2],[369.8,22.0],[376.0,22.0]],"c":"force2","w":3.4,"parte":"b"},{"t":"text","p":[302,120],"s":"up, slower","size":14.5,"c":"force2","parte":"b"},{"t":"line","p":[20,222,186,222],"c":"muted","w":1.4},{"t":"poly","pts":[[26.0,144.0],[32.2,144.0],[38.5,144.2],[44.8,144.5],[51.0,144.9],[57.2,145.6],[63.5,146.5],[69.8,147.6],[76.0,149.0],[82.2,150.6],[88.5,152.6],[94.8,154.8],[101.0,157.3],[107.2,160.1],[113.5,163.2],[119.8,166.7],[126.0,170.5],[132.2,174.6],[138.5,179.1],[144.8,184.0],[151.0,189.2],[157.2,194.8],[163.5,200.8],[169.8,207.2],[176.0,214.0]],"c":"force3","w":3.4,"parte":"c"},{"t":"text","p":[102,242],"s":"down, faster","size":14.5,"c":"force3","parte":"c"},{"t":"line","p":[220,222,386,222],"c":"muted","w":1.4},{"t":"poly","pts":[[226.0,144.0],[232.2,150.8],[238.5,157.2],[244.8,163.2],[251.0,168.8],[257.2,174.0],[263.5,178.9],[269.8,183.4],[276.0,187.5],[282.2,191.3],[288.5,194.8],[294.8,197.9],[301.0,200.7],[307.2,203.2],[313.5,205.4],[319.8,207.4],[326.0,209.0],[332.2,210.4],[338.5,211.5],[344.8,212.4],[351.0,213.1],[357.2,213.5],[363.5,213.8],[369.8,214.0],[376.0,214.0]],"c":"accent","w":3.4,"parte":"d"},{"t":"text","p":[302,242],"s":"down, slower","size":14.5,"c":"accent","parte":"d"}]}
---
$$\parte{a}{f'>0,\,f''>0}\qquad\parte{b}{f'>0,\,f''<0}\qquad\parte{c}{f'<0,\,f''<0}\qquad\parte{d}{f'<0,\,f''>0}$$

[a] $f'>0,\,f''>0$ : it goes up ever faster: an epidemic at its start
[b] $f'>0,\,f''<0$ : it goes up and slows down: an epidemic running out
[c] $f'<0,\,f''<0$ : it goes down ever faster: a falling stone
[d] $f'<0,\,f''>0$ : it goes down and slows down: a coffee cooling
:::

An orderly study follows this track.

| Step | Question |
|---|---|
| domain and symmetries | where does it exist? is it even, odd, periodic? |
| limits at the ends | asymptotes, escapes |
| zeros and sign | where it cuts the axis, where it lies above |
| sign of $f'$ | where it goes up, stationary points |
| sign of $f''$ | how it bends, inflection points |

For the absolute maximum on a closed interval we compare a few values: those at the stationary points, those where the derivative is missing, those at the ends. The largest wins.

The second derivative also serves to estimate how much an error around a minimum matters: near $c$ we have $f(x)\approx f(c)+\tfrac12f''(c)(x-c)^2$. A minimum with large $f''$ is a narrow valley, where mistakes are costly; with small $f''$ it is a wide bottom, where many choices are almost equivalent.

::: approfondimento Second derivative in everyday language
“The rise in prices is slowing” is a sentence about the second derivative, and is often read as if prices were falling. If $P(t)$ is the level of prices, inflation is linked to $P'$. Inflation dropping from $5\%$ to $3\%$ means $P''<0$ with $P'>0$: prices still rise, less quickly. The same misunderstanding accompanies news about debts, epidemics and energy consumption. During an epidemic the inflection point of the curve of total cases is the moment when new daily cases reach their maximum: whoever looks at the total still sees a steep climb, whoever looks at the slope knows that the worst, in terms of speed, is there. Distinguishing a quantity from its variation, and the variation from its variation, is one of the most everyday uses of this lesson.
:::

## The proofs {#dimostrazione}

**The second derivative test.** Let $f'(c)=0$ and $f''(c)>0$. Then $\tfrac{f'(x)}{x-c}\to f''(c)>0$: near $c$ the derivative has the same sign as $x-c$, that is negative before and positive after. The function goes down and then up: a minimum. $\square$

**Convex and above its tangents.** If $f''>0$ on an interval, let $g(x)=f(x)-f(c)-f'(c)(x-c)$. $g(c)=0$ and $g'(x)=f'(x)-f'(c)$, negative to the left of $c$ and positive to the right, because $f'$ increases. Hence $g\ge0$: the curve lies above each of its tangents. $\square$

**A stationary point of a convex function is the absolute minimum.** The tangent at that point is horizontal, and the curve lies above it everywhere. $\square$

## Worked examples {#esempi}

::: esempio Study of a rational function
Study $f(x)=\dfrac x{x^2+1}$.

**Domain, symmetry, limits.** It exists everywhere, is odd, $f\to0$ for $x\to\pm\infty$: the horizontal axis is an asymptote.

**First derivative.** $\dfrac{1-x^2}{(x^2+1)^2}$: positive between $-1$ and $1$. Minimum $-\tfrac12$ at $-1$, maximum $\tfrac12$ at $1$.

**Second derivative.** $\dfrac{2x(x^2-3)}{(x^2+1)^3}$: three changes of sign, inflection points at $0$ and $\pm\sqrt3$, where $f=\pm\tfrac{\sqrt3}4\approx\pm0.433$.

**The drawing.** It arrives from below the axis, goes down to $-\tfrac12$, crosses the origin with slope $1$, climbs to $\tfrac12$ and approaches the axis again. Five points, no surprise off the screen.
:::

::: esempio Number of solutions as a parameter varies
How many solutions does $x\,e^{-x}=k$ have, as $k$ varies?

**The study.** $f'=(1-x)e^{-x}$: it climbs up to $f(1)=\tfrac1e\approx0.368$ and then goes down. $f\to-\infty$ on the left and $f\to0^+$ on the right.

**Cutting with a horizontal line.** For $k>\tfrac1e$ no solution; for $k=\tfrac1e$ one; for $0<k<\tfrac1e$ two; for $k\le0$ one.

**The reading.** The number of solutions is read on the graph, even when solving the equation with a formula is impossible.
:::

::: esempio Absolute extrema on an interval
Find the maximum and minimum of $f(x)=x^4-2x^2$ on $[-1,2]$.

**The stationary points.** $4x^3-4x=4x(x-1)(x+1)$: $-1$, $0$, $1$.

**The values.** $f(-1)=-1$, $f(0)=0$, $f(1)=-1$, and at the end $f(2)=8$.

**The result.** Minimum $-1$, reached twice. Maximum $8$, at the end, where the derivative is $24$ and far from zero.
:::

The program obtains the story of a curve from the signs of the differences, without formulas for the derivatives.

```python Telling the story of a curve
def tell(f, a, b, n=4000):
    h = (b - a) / n
    y = [f(a + k * h) for k in range(n + 1)]
    for k in range(1, n):
        before, after = y[k] - y[k - 1], y[k + 1] - y[k]
        if before > 0 >= after or before < 0 <= after:
            kind = "maximum" if before > 0 else "minimum"
            print(f"  {kind:8} x = {a + k * h:6.3f}  y = {y[k]:7.4f}")

print("x / (x^2 + 1)")
tell(lambda x: x / (x * x + 1), -5, 5)
print("x^4 - 2 x^2")
tell(lambda x: x ** 4 - 2 * x * x, -1.8, 1.8)
>>> uscita
x / (x^2 + 1)
  minimum  x = -1.000  y = -0.5000
  maximum  x =  1.000  y =  0.5000
x^4 - 2 x^2
  minimum  x = -1.000  y = -1.0000
  maximum  x =  0.000  y =  0.0000
  minimum  x =  1.000  y = -1.0000
```

## Common mistakes {#errori}

::: errore Stationary point mistaken for an extremum
In $x^3$ the derivative vanishes and the function keeps going up. What decides is the change of sign of $f'$.
:::

::: errore Corners and endpoints neglected
The minimum of $|x|$ is at $0$, where there is no derivative. The maximum of $x$ on $[0,1]$ is at $1$, where the derivative is $1$. Both escape those who only solve $f'=0$.
:::

::: errore Reliance on the scale of the graph
The graph of $x+\tfrac{\sin(50x)}{100}$ on $[-10,10]$ looks like a line. Magnified it shows oscillations with slope going from $0.5$ to $1.5$. The derivative sees them at once.
:::

## Exercises {#esercizi}

::: esercizio Increase and concavity of a polynomial [base]
Study growth and curvature of $f(x)=x^3-3x^2+2$: local extrema, inflection point, drawing.
>>> soluzione
**First.** $3x(x-2)$: local maximum at $0$, $f=2$; local minimum at $2$, $f=-2$.
---
**Second.** $6x-6$: concave before $1$, convex after. Inflection point at $(1,0)$, which is also a zero.
:::

::: esercizio Extrema of $x+\tfrac4x$ on an interval [base]
Find the maximum and minimum of $f(x)=x+\tfrac4x$ on $[1,5]$.
>>> soluzione
**The stationary point.** $1-\tfrac4{x^2}=0$ gives $x=2$, $f=4$.
---
**The ends.** $f(1)=5$, $f(5)=5.8$. Minimum $4$, maximum $5.8$.
:::

::: esercizio Inflection of the logistic curve [medio]
The spread of a product follows $f(t)=\dfrac{1000}{1+9e^{-t}}$, with $t$ in months. How many users at the start and at the end? When is growth fastest?
>>> soluzione
**The ends.** $f(0)=100$; $f\to1000$.
---
**The derivative.** We can check that $f'=f\left(1-\tfrac f{1000}\right)$. It is a parabola in $f$, greatest when $f=500$.
---
**The instant.** $9e^{-t}=1$, $t=\ln9\approx2.2$ months, with $250$ more users a month. It is the inflection point.
:::

::: esercizio Invertibility as a parameter varies [medio]
For which $a$ is the function $f(x)=x^3+ax$ invertible on the whole line? What happens to the two extrema when $a$ rises towards $0$?
>>> soluzione
**The derivative.** $3x^2+a$: positive or zero everywhere if $a\ge0$, and the function increases.
---
**For $a<0$.** Two extrema at $\pm\sqrt{-a/3}$: an intermediate height is taken three times.
---
**The transition.** For $a\to0^-$ maximum and minimum approach and annihilate each other at the origin. This meeting is called a bifurcation, and describes how a system loses two states of equilibrium at a stroke.
:::

::: esercizio Midpoint inequality for convex functions [avanzato]
Prove that if $f$ is convex then $f\left(\tfrac{a+b}2\right)\le\tfrac{f(a)+f(b)}2$. Use it with $f=-\ln x$ to compare the arithmetic and geometric means.
>>> soluzione
**The midpoint.** Let $m=\tfrac{a+b}2$. The curve lies above the tangent at $m$: $f(a)\ge f(m)+f'(m)(a-m)$, and the same for $b$.
---
**Add.** $(a-m)+(b-m)=0$, hence $f(a)+f(b)\ge2f(m)$.
---
**The logarithm.** $-\ln x$ has second derivative $\tfrac1{x^2}>0$: $\ln\tfrac{a+b}2\ge\tfrac{\ln a+\ln b}2=\ln\sqrt{ab}$, that is $\tfrac{a+b}2\ge\sqrt{ab}$.
---
**The general case.** With any weights it becomes Jensen's inequality, used throughout statistics.
:::

## Did you get it? {#domande}

::: domanda Signs of the first two derivatives
“The debt is still growing, more and more slowly.” In symbols:
( ) $D'<0$ | The debt falls: the sentence says the opposite.
(x) $D'>0$ and $D''<0$ | It grows, with decreasing slope.
( ) $D'>0$ and $D''>0$ | It would grow ever faster.
:::

::: domanda Inconclusive second-derivative test
At $c$ we have $f'(c)=0$ and $f''(c)=0$. Then $c$:
( ) Is an inflection point. | $x^4$ at zero has both zero, and a minimum.
( ) Is a minimum. | $x^3$ at zero has both zero, and an inflection point.
(x) Must be studied by looking at the sign of $f'$ around it. | The two derivatives at that point leave all possibilities open.
:::

::: domanda Convexity and global minima
Why are convex functions sought in optimisation?
(x) A stationary point found nearby is also the minimum of the whole function. | The curve lies above the horizontal tangent everywhere.
( ) They always have a minimum. | $e^x$ is convex and approaches zero without reaching it.
( ) Their derivative is simple to calculate. | The shape of the formula is another matter.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $f'$ says whether we go up, $f''$ which way we bend.
- Stationary points are candidates; the change of sign decides.
- Absolute maximum on a closed interval: compare stationary points, corners, ends.
- Convex: a local minimum is absolute.
:::

**Before this lesson**: [Differentiation rules and the mean value theorem](unit:derivate-e-studio-di-funzione-2).

**After this lesson**: [Optimisation problems and error propagation](unit:derivate-e-studio-di-funzione-4).

**Further reading**: M. Spivak, *Calculus*, chapter 11 and its appendix; J. Stewart, *Calculus*, chapter 4.
