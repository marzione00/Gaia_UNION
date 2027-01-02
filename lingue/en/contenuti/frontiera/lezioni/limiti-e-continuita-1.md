---
unit: limiti-e-continuita-1
titolo: The notions of limit and continuity
sottotitolo: What a function does where it can no longer be calculated, and why the answer is sometimes a number
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Instantaneous velocity
A stone falls, and after $t$ seconds it has covered $4.9\,t^2$ metres. What is its speed at the instant $t=1$? To measure a speed we need a distance divided by a time, and in one instant the distance is zero and the time is zero.
:::

The way out is to ask something else. Between $1$ and $1+h$ seconds the mean speed is $9.8+4.9\,h$ metres per second. With $h=0.1$ it is $10.29$, with $h=0.001$ it is $9.8049$. At $h=0$ the starting fraction is $\tfrac00$ and says nothing; near zero it speaks clearly, and points to $9.8$. The limit is the tool that listens to a function **near** a point, without questioning it **at** the point. Derivatives and integrals rest on it.

## The idea in words {#idea}

::: idea The value everybody expects
Cover a point of the graph with a finger. If the curve on the left and that on the right aim at the same height, anyone can guess what lies under the finger. That height is the **limit**. Lifting the finger three things may happen: the point is where we expected, and the function is **continuous**; the point is elsewhere; the point is missing. The limit is the same in all three cases.
:::

A frame is missing from a film. Looking at the one before and the one after we understand where the ball was. If between the two the ball has suddenly changed position, the missing frame remains a mystery.

The analogy has two limits.

- A film has one frame before and one after. In a function between the point and any neighbour there are infinitely many others, and all those close enough count.
- The ball has a smooth trajectory. A function can oscillate faster and faster as it approaches the point, without ever making up its mind.

## The guided experiment {#esperimento}

::: previsione Limit of $\tfrac{\sin x}{x}$
The function $\tfrac{\sin x}{x}$ has no value at $x=0$. With $x$ in radians, what does it do when $x$ approaches $0$?
( ) It tends to $0$, because $\sin0=0$.
( ) It grows without bound, because we divide by tiny numbers.
(x) It tends to $1$.
( ) It oscillates between $-1$ and $1$.
>>> esito
Numerator and denominator go to zero together and at the same speed: for $x=0.1$ the quotient is $0.9983$. The sine of a small angle is almost equal to the angle. This is why a pendulum with small swings has a period almost independent of the amplitude.
:::

::: laboratorio funzioni
{"vista":"limite","f":"sin(x)/x","x":[-6,6],"y":[-0.5,1.5],"c":0,"L":1,"eps":0.3,"scelte":[{"nome":"sin x / x","f":"sin(x)/x","x":[-6,6],"y":[-0.5,1.5],"c":0,"L":1,"eps":0.3},{"nome":"(x² − 1)/(x − 1)","f":"(x^2-1)/(x-1)","x":[-2,4],"y":[-1.5,5.5],"c":1,"L":2,"eps":0.5},{"nome":"sgn x","f":"sgn(x)","x":[-3,3],"y":[-2,2],"c":0,"L":0,"eps":0.5},{"nome":"sin(1/x)","f":"sin(1/x)","x":[-1,1],"y":[-1.5,1.5],"c":0,"L":0,"eps":0.5}]}
---
The blue band is the allowed height, the amber one the zone in which the curve respects it. Tighten $\varepsilon$ in the first two functions: does the amber zone always survive? Go to the third and the fourth and look for a height $L$ that works.
:::

In the first two the point is missing and the limit is there: to every band, even an extremely thin one, there corresponds a zone around the point. In the third the curve arrives at $-1$ from the left and at $1$ from the right, and no height satisfies both. In the fourth the curve crosses the whole strip between $-1$ and $1$ infinitely many times in every neighbourhood of zero. These are two different ways of missing a limit: the jump and the oscillation.

## The formalism {#formalismo}

We write $\lim_{x\to c}f(x)=L$ when the values $f(x)$ come as close to $L$ as we like, provided $x$ is close enough to $c$ and different from $c$. The next lesson will give these words a precise form.

::: definizione One-sided limit, limit at infinity
$\lim_{x\to c^-}f(x)$ considers only $x<c$, $\lim_{x\to c^+}f(x)$ only $x>c$. The limit at $c$ exists if and only if the two exist and coincide. $\lim_{x\to+\infty}f(x)=L$ describes the values for ever larger $x$, and $\lim_{x\to c}f(x)=+\infty$ says that near $c$ the values exceed every number.
:::

::: definizione Continuous function
$f$ is **continuous** at $c$ if $\lim_{x\to c}f(x)=f(c)$. They are three requests in one: the limit exists, the value exists, and they are equal.
:::

::: lettura Three ways of breaking a curve
{"w":410,"h":208,"items":[{"t":"line","p":[12,150,130,150],"c":"muted","w":1.4},{"t":"line","p":[71,146,71,155],"c":"muted","w":1.6},{"t":"text","p":[71,171],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[146,150,264,150],"c":"muted","w":1.4},{"t":"line","p":[205,146,205,155],"c":"muted","w":1.6},{"t":"text","p":[205,171],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[280,150,398,150],"c":"muted","w":1.4},{"t":"line","p":[339,146,339,155],"c":"muted","w":1.6},{"t":"text","p":[339,171],"s":"1","size":14.5,"c":"muted"},{"t":"poly","pts":[[16.0,120.0],[21.5,113.9],[27.0,108.1],[32.5,102.9],[38.0,98.5],[43.5,95.0],[49.0,92.5],[54.5,90.8],[60.0,90.0],[65.5,89.8],[71.0,89.8],[76.5,89.9],[82.0,89.7],[87.5,89.0],[93.0,87.4],[98.5,85.0],[104.0,81.6],[109.5,77.3],[115.0,72.1],[120.5,66.4],[126.0,60.3]],"c":"force","w":2.8,"parte":"a"},{"t":"circle","p":[71,89.8,5],"c":"force","vuoto":true,"parte":"a"},{"t":"circle","p":[71,44,5],"c":"force","parte":"a"},{"t":"poly","pts":[[150,118],[176,112],[202,100]],"c":"force2","w":2.8,"parte":"b"},{"t":"poly","pts":[[208,52],[234,46],[260,34]],"c":"force2","w":2.8,"parte":"b"},{"t":"circle","p":[205,99,5],"c":"force2","vuoto":true,"parte":"b"},{"t":"circle","p":[205,53,5],"c":"force2","parte":"b"},{"t":"poly","pts":[[334.7,15.6],[334.3,35.9],[333.8,54.9],[333.2,71.6],[332.4,87.2],[331.4,100.2],[330,111.6],[328,121.0],[325,128.3],[321,132.9],[315,136.0],[307,137.8],[297,138.7],[285,139.2]],"c":"force3","w":2.8,"parte":"c"},{"t":"poly","pts":[[343.3,15.6],[343.7,35.9],[344.2,54.9],[344.8,71.6],[345.6,87.2],[346.6,100.2],[348,111.6],[350,121.0],[353,128.3],[357,132.9],[363,136.0],[371,137.8],[381,138.7],[393,139.2]],"c":"force3","w":2.8,"parte":"c"},{"t":"line","p":[339,14,339,150],"c":"force3","w":1.4,"dash":true,"parte":"c"},{"t":"text","p":[71,194],"s":"one point out of place","size":13,"c":"force","parte":"a"},{"t":"text","p":[205,194],"s":"a jump","size":13,"c":"force2","parte":"b"},{"t":"text","p":[339,194],"s":"an escape","size":13,"c":"force3","parte":"c"}]}
---
$$\parte{a}{\lim_{x\to1}f(x)=2\neq f(1)}\qquad\parte{b}{\lim_{x\to1^-}f\neq\lim_{x\to1^+}f}\qquad\parte{c}{\lim_{x\to1}f(x)=+\infty}$$

[a] $\lim=2\neq f(1)$ : **removable** discontinuity: moving one point is enough
[b] $\lim_{x\to1^-}f\neq\lim_{x\to1^+}f$ : **jump**: the two sides want different heights
[c] $\lim=+\infty$ : **vertical asymptote**: the curve runs away
:::

| Function | Near $0$ | At $0$ | Continuous? |
|---|---|---|---|
| $\tfrac{\sin x}x$ | tends to $1$ | missing | can be completed with $1$ |
| $\operatorname{sgn}x$ | $-1$ and $1$ | $0$ | no, there is a jump |
| $\tfrac1{x^2}$ | $+\infty$ | missing | no |
| $\sin\tfrac1x$ | oscillates | missing | no, whatever value is chosen |
| $x\sin\tfrac1x$ | tends to $0$ | missing | can be completed with $0$ |

Polynomials, exponentials, logarithms, sines and cosines are continuous where they are defined, and remain so when added, multiplied, composed and divided where the denominator is different from zero. For these functions calculating a limit at a point of the domain is substituting.

Limits at infinity too can be read on the graph. $\tfrac{3x+1}{x}=3+\tfrac1x$ tends to $3$ for $x\to+\infty$ and for $x\to-\infty$: moving away, the curve leans on the line $y=3$. The arctangent has two different behaviours, $\tfrac\pi2$ on one side and $-\tfrac\pi2$ on the other. The sine keeps oscillating, and at infinity has no limit. In this case “near the point” means “for all $x$ beyond a certain threshold”, as for the indices of a sequence.

::: approfondimento Continuous nowhere differentiable function
The school idea of a continuous function is “it can be drawn without lifting the pencil”. It works well, and hides surprises. In 1872 Karl Weierstrass built a function that is continuous at every point and so jagged that it has a tangent at none: magnifying it, new corners always appear. Charles Hermite wrote that he turned away “in fright and horror” from such objects. Today we meet them everywhere: the price of a stock, the path of a grain of pollen in water and the outline of a coast resemble that function much more than a parabola. Continuity is a weaker request than the drawing suggests.
:::

## The proofs {#dimostrazione}

**The sine of a small angle.** In a circle of radius $1$ take an angle $x$ between $0$ and $\tfrac\pi2$. The inscribed triangle has area $\tfrac12\sin x$, the sector $\tfrac12x$, the triangle touching the circle $\tfrac12\tan x$. They lie one inside the other: $\sin x<x<\tan x$. Dividing by $\sin x$ and inverting, $\cos x<\tfrac{\sin x}x<1$. For $x\to0$ the two ends tend to $1$, and the term in the middle is forced to follow them. $\square$

## Worked examples {#esempi}

::: esempio Speed of fall at an instant
Calculate the speed at $t=1$ for $s(t)=4.9\,t^2$.

**The mean speed.** $\dfrac{4.9(1+h)^2-4.9}h=\dfrac{9.8h+4.9h^2}h$.

**The simplification.** For $h\neq0$ dividing is allowed: $9.8+4.9h$.

**The limit.** For $h\to0$: $9.8$ m/s. The division by $h$ took place when $h$ was different from zero, and the limit did the rest.
:::

::: esempio Discontinuity of a tariff
A car park costs $2$ euros for every hour begun. What happens to the cost around three hours?

**From the left.** Just before three hours we pay $6$ euros.

**From the right.** Just after, $8$.

**The reading.** Different limits, hence a jump of $2$ euros. One second of delay changes the bill: near a discontinuity a tiny error in the data produces a large effect.
:::

::: esempio Asymptotic behaviour of a temperature
The temperature of a component after $t$ minutes is $T(t)=80-60\,e^{-t/5}$ degrees. At what temperature does it start? Where does it arrive? When is it within one degree of the final value?

**The ends.** $T(0)=20$; for $t\to+\infty$ the exponential vanishes and $T\to80$.

**The threshold.** $60\,e^{-t/5}<1$ gives $t>5\ln60\approx20.5$ minutes. Exactly $80$ degrees is never reached; for any measuring instrument it is reached soon.
:::

::: esempio Extension by continuity
For which value of $k$ is the function $f(x)=\tfrac{x^2-9}{x-3}$ for $x\neq3$, $f(3)=k$, continuous?

**The simplification.** $\tfrac{(x-3)(x+3)}{x-3}=x+3$ for $x\neq3$.

**The limit.** $6$, hence $k=6$. With any other value the curve would have one point out of place.
:::

The program approaches a point from both sides and prints the values.

```python Approaching from both sides
from math import sin

functions = {
    "sin(x)/x": lambda x: sin(x) / x,
    "|x|/x": lambda x: abs(x) / x,
    "sin(1/x)": lambda x: sin(1 / x),
    "x sin(1/x)": lambda x: x * sin(1 / x),
}
for name, f in functions.items():
    s = [f(-10.0 ** -k) for k in (1, 3, 5)]
    d = [f(10.0 ** -k) for k in (1, 3, 5)]
    print(f"{name:11}", " ".join(f"{v:7.4f}" for v in s), " | ", " ".join(f"{v:7.4f}" for v in d))
>>> uscita
sin(x)/x     0.9983  1.0000  1.0000  |   0.9983  1.0000  1.0000
|x|/x       -1.0000 -1.0000 -1.0000  |   1.0000  1.0000  1.0000
sin(1/x)     0.5440 -0.8269 -0.0357  |  -0.5440  0.8269  0.0357
x sin(1/x)  -0.0544  0.0008  0.0000  |  -0.0544  0.0008  0.0000
```

The first and the last agree from both sides. The second wants two values. The third jumps from one number to another, and trying other points would give other numbers.

## Common mistakes {#errori}

::: errore Limit and value at the point
The value at $c$ may be missing or absurd: the limit ignores it. It is needed only afterwards, to decide whether the function is continuous.
:::

::: errore Limit inferred from few values
$\sin\tfrac\pi x$ is zero at $0.1$, at $0.01$, at $0.001$, and a table would suggest a zero limit. At $\tfrac2{2001}$ it is $1$. Tables propose, arguments decide.
:::

::: errore Limit of the sine with angles in degrees
If $x$ is in degrees, $\tfrac{\sin x}x\to\tfrac\pi{180}\approx0.0175$. The value $1$ requires radians, and it is the reason why analysis uses them.
:::

## Exercises {#esercizi}

::: esercizio Limits by algebraic simplification [base]
Calculate $\lim_{x\to2}\tfrac{x^2-4}{x-2}$, $\lim_{x\to0}\tfrac{x^2+3x}{x}$ and $\lim_{x\to1}\tfrac{x^2+1}{x+1}$.
>>> soluzione
**The first two.** $x+2\to4$; $x+3\to3$.
---
**The third.** The denominator is $2$: we substitute, and the result is $1$.
:::

::: esercizio Right and left limits [base]
For $f(x)=\tfrac{|x-2|}{x-2}$ and $g(x)=\tfrac1{x-2}$ find the limits from the left and from the right at $2$.
>>> soluzione
**The first.** $-1$ from the left, $1$ from the right: a jump.
---
**The second.** $-\infty$ from the left, $+\infty$ from the right.
:::

::: esercizio Applications of the fundamental limit [medio]
Using $\tfrac{\sin u}u\to1$ calculate $\lim_{x\to0}\tfrac{\sin3x}{x}$, $\lim_{x\to0}\tfrac{\sin3x}{\sin5x}$ and $\lim_{x\to0}\tfrac{\tan x}x$.
>>> soluzione
**The first.** $3\cdot\tfrac{\sin3x}{3x}\to3$.
---
**The second.** Dividing above and below by $x$: $\tfrac35$.
---
**The third.** $\tfrac{\sin x}x\cdot\tfrac1{\cos x}\to1$.
:::

::: esercizio Continuity of a piecewise function [medio]
$f(x)=x^2+a$ for $x<1$ and $f(x)=3x-1$ for $x\ge1$. For which $a$ is it continuous? For that value does the curve have a corner?
>>> soluzione
**The two sides.** From the left $1+a$, from the right $2$: $a=1$.
---
**The corner.** On the left the curve arrives with slope $2$, on the right it leaves with slope $3$: continuous, with a corner.
:::

::: esercizio Function continuous at a single point [avanzato]
$f(x)=x$ if $x$ is rational, $f(x)=0$ if it is irrational. At which points is it continuous?
>>> soluzione
**At zero.** $|f(x)|\le|x|$: for $x\to0$ the limit is $0=f(0)$. Continuous.
---
**Elsewhere.** Near $c\neq0$ there are rationals, where $f$ is close to $c$, and irrationals, where it is $0$. The two heights are different, and the limit is missing.
---
**The reading.** Continuity is a property of each point. Drawing without lifting the pencil requires it to hold at all of them.
:::

## Did you get it? {#domande}

::: domanda Change of a single value
The value of a continuous function is changed at a single point. The limit at that point:
( ) Changes with the value. | The limit looks only at nearby points.
(x) Stays the same, and the function ceases to be continuous there. | The value and the limit are now different.
( ) Ceases to exist. | The nearby points still aim at the same height.
:::

::: domanda Classification of a discontinuity
The setting of a thermostat goes from $18$ to $21$ degrees at the instant when the change is programmed. The graph of the set value has:
(x) A jump. | The limits from the two sides exist and are different.
( ) A removable discontinuity. | The two sides would have to agree.
( ) No break. | That of the room varies continuously; the set one jumps.
:::

::: domanda Product of a vanishing and a bounded function
Why does $x\sin\tfrac1x$ have a limit at zero, while $\sin\tfrac1x$ does not?
( ) Because multiplying by $x$ the oscillations disappear. | The oscillations remain infinitely many; they become small.
( ) Because at zero it is zero. | At zero it has no value, like the other.
(x) Because it always lies between $-|x|$ and $|x|$. | The two guides tend to zero and force it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The limit describes the values near the point and ignores the one at the point.
- It exists if the two sides agree. It can be missing because of a jump, an oscillation, an escape to infinity.
- Continuous: limit and value coincide.
- $\tfrac{\sin x}x\to1$ with $x$ in radians.
:::

**Before this lesson**: [Series and partial sums](unit:successioni-e-serie-numeriche-1).

**After this lesson**: [Epsilon, delta and continuity](unit:limiti-e-continuita-2).

**Further reading**: R. Courant and H. Robbins, *What Is Mathematics?*, chapter 6; S. Strogatz, *Infinite Powers*.
