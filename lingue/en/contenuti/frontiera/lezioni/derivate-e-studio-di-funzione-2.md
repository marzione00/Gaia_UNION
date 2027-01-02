---
unit: derivate-e-studio-di-funzione-2
titolo: Differentiation rules and the mean value theorem
sottotitolo: Differentiating any formula with four rules, and deducing overall behaviour from local behaviour
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Average speed between two checkpoints
Two gantries photograph the same car $10$ km apart, four minutes from each other. The limit is $130$ km/h. Nobody has measured the speed at an instant. Can we state with certainty that the limit was exceeded?
:::

The mean is $150$ km/h. If the speedometer had always stayed below $150$, the mean would be lower. Hence at least at one instant it showed exactly $150$. This is the mean value theorem, the bridge between what happens at a point and what happens over an interval: without it, knowing that $f'>0$ everywhere would be too little to conclude that $f$ increases. The first part of the lesson builds the rules for differentiating any formula, the second this bridge.

## The idea in words {#idea}

::: idea Gears in a row
If turning the first wheel once makes the second turn three times, and for every turn of the second the third makes two, one turn of the first produces six of the third. Rates **multiply** along the chain. This is the rule for differentiating one function inside another, and by itself it supports the training of neural networks.
:::

For a product the picture is a growing rectangle. If the base increases a little a strip as tall as the height is added; if the height increases, a strip as long as the base. The two strips are the two terms of the product rule. The small corner between them is negligible.

The analogy has two limits.

- Gears have fixed ratios. In functions the ratio changes from point to point, and must be calculated where the inner wheel is at that moment.
- The rectangle can also shrink. The strips have a sign, and if one side grows while the other falls the two contributions oppose each other.

## The guided experiment {#esperimento}

::: previsione Derivative of a product
$x\cdot x=x^2$ has derivative $2x$. If we multiplied the derivatives of the two factors, what would we get?
( ) $2x$, as it should be.
(x) $1$, hence the derivative of a product follows another rule.
( ) $x$
( ) $0$
>>> esito
$1\cdot1=1$. The right rule is $f'g+fg'$, which here gives $1\cdot x+x\cdot1=2x$. For sums and multiples derivatives behave as we expect, for products and quotients they do not. Leibniz himself, in his notes, at first tried the wrong version.
:::

::: laboratorio funzioni
{"vista":"studio","f":"x^3-3*x","x":[-2.5,2.5],"c":-1.5,"scelte":[{"nome":"x³ − 3x","f":"x^3-3*x","x":[-2.5,2.5],"c":-1.5},{"nome":"sin(x²)","f":"sin(x^2)","x":[-3,3],"c":0.5},{"nome":"x·e⁻ˣ","f":"x*exp(-x)","x":[-0.6,5],"c":0.5}]}
---
Below every curve there is its derivative. Check that the curve rises where the derivative is above the axis. In $\sin(x^2)$ the oscillations are all equally high: why does the derivative grow moving away from zero? At which point does $x\,e^{-x}$ stop increasing?
:::

In $\sin(x^2)$ the inner wheel $x^2$ turns ever faster, at rate $2x$, and the derivative is $2x\cos(x^2)$: the waves become dense and steep. In $x\,e^{-x}$ one factor grows and the other falls: the derivative $(1-x)e^{-x}$ vanishes at $x=1$, where the two effects balance. It is the shape of many phenomena that rise and then die out, for example the concentration of a medicine in the blood.

## The formalism {#formalismo}

::: legge Differentiation rules
$(af+bg)'=af'+bg'$; $\quad(fg)'=f'g+fg'$; $\quad\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$; $\quad\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$.
:::

::: lettura From the outside inwards
{"w":416,"h":176,"items":[{"t":"rect","vuoto":true,"p":[22,56,92,54],"c":"ax","r":12},{"t":"text","p":[68,90],"s":"x","size":19,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[162,56,92,54],"c":"force2","r":12,"parte":"g"},{"t":"text","p":[208,90],"s":"x²","size":19,"i":true,"c":"force2","parte":"g"},{"t":"rect","vuoto":true,"p":[302,56,92,54],"c":"force","r":12,"parte":"f"},{"t":"text","p":[348,90],"s":"sin(x²)","size":19,"i":true,"c":"force","parte":"f"},{"t":"arrow","p":[118,83,158,83],"c":"force2","w":3,"parte":"g"},{"t":"arrow","p":[258,83,298,83],"c":"force","w":3,"parte":"f"},{"t":"text","p":[138,42],"s":"× 2x","size":17,"i":true,"c":"force2","parte":"g"},{"t":"text","p":[278,42],"s":"× cos(x²)","size":17,"i":true,"c":"force","parte":"f"},{"t":"line","p":[68,120,68,142],"c":"accent","w":2},{"t":"line","p":[348,120,348,142],"c":"accent","w":2},{"t":"line","p":[68,142,348,142],"c":"accent","w":2},{"t":"text","p":[208,164],"s":"the rates multiply","size":15,"c":"accent"}]}
---
$$\frac{d}{dx}\,\parte{f}{\sin}\big(\parte{g}{x^2}\big)=\parte{f}{\cos(x^2)}\cdot\parte{g}{2x}$$

[f] $\sin\to\cos$ : the outer function, differentiated and evaluated at the inner point
[g] $x^2\to2x$ : the rate of the inner gear
:::

From the four rules follow the other derivatives in common use.

| Function | Derivative | From which rule |
|---|---|---|
| $\tan x$ | $\tfrac1{\cos^2x}$ | quotient |
| $\ln x$ | $\tfrac1x$ | chain, from $e^{\ln x}=x$ |
| $\arctan x$ | $\tfrac1{1+x^2}$ | chain, from $\tan(\arctan x)=x$ |
| $x^p$, $p$ real | $p\,x^{p-1}$ | chain, from $x^p=e^{p\ln x}$ |
| $a^x$ | $a^x\ln a$ | chain, from $a^x=e^{x\ln a}$ |

When the rules are combined it is best to proceed from the outside. In $x^2\,e^{\sin x}$ the last operation is a product, so we start from that rule; inside the second factor there is a chain. The order in which we **differentiate** is the opposite of that in which we **calculate**. Whoever gets lost can name the pieces, $u=\sin x$ and $v=e^u$, differentiate each and multiply at the end. It is the same scheme that a program follows.

For products and powers with many factors there is a shortcut: differentiating the logarithm. From $\ln f=\ln u+\ln v$ follows $\tfrac{f'}f=\tfrac{u'}u+\tfrac{v'}v$, that is **relative** variations add up. If a population grows by $2\%$ and consumption per head by $3\%$, total consumption grows by about $5\%$.

::: legge Mean value theorem
If $f$ is continuous on $[a,b]$ and differentiable in $(a,b)$, there is $c$ between $a$ and $b$ with $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.
:::

Three consequences on an interval: if $f'>0$ the function increases; if $f'=0$ everywhere it is constant; if $|f'|\le K$ then $|f(x)-f(y)|\le K|x-y|$, and the Lipschitz constant can be read from the derivative.

The last consequence is the one most often used in programs. If we know that the derivative stays between $-K$ and $K$, we know in advance how much an error on the input can grow in passing through the function, without trying it on any data. It is also the quick way of checking that a function is a contraction: it is enough that the derivative stay, in absolute value, below a number less than $1$. For the cosine near its fixed point the number is $0.84$, and the repeated calculation converges.

::: approfondimento Automatic differentiation
A program can calculate exact derivatives without formulas and without small $h$. It is enough to replace every number with a pair: the value and the derivative. Adding two pairs adds both parts; multiplying them applies the product rule; going inside a sine applies the chain. Letting the pairs flow through the program, at the end the result and its derivative come out together, with the same precision. This is called **automatic differentiation**, and the laboratory above works in this way. Neural networks use the version that goes through the chain backwards, from the result to the inputs: with a single pass it obtains the derivatives with respect to millions of parameters, at the cost of a few evaluations of the function. This is **backpropagation**, that is the chain rule applied in an orderly way.
:::

## The proofs {#dimostrazione}

**The product.** $\dfrac{f(x+h)g(x+h)-f(x)g(x)}h=\dfrac{f(x+h)-f(x)}h\,g(x+h)+f(x)\,\dfrac{g(x+h)-g(x)}h\to f'g+fg'$. We need $g$ to be continuous, and it is, being differentiable. $\square$

**The chain.** We write $f(u+k)=f(u)+f'(u)k+r(k)k$ with $r(k)\to0$ and $r(0)=0$. With $u=g(x)$ and $k=g(x+h)-g(x)$, dividing by $h$: $\big(f'(u)+r(k)\big)\tfrac kh\to f'(g(x))\,g'(x)$. $\square$

**Where the maximum is interior the derivative is zero.** If $f$ has a maximum at $c$ and $c$ is interior, the quotients from the right are negative or zero and those from the left positive or zero. The common limit can only be $0$. $\square$

**The mean value.** Let $g(x)=f(x)-\dfrac{f(b)-f(a)}{b-a}(x-a)$, the function with the mean slope removed. We have $g(a)=g(b)$. By Weierstrass $g$ has a maximum and a minimum. If one of the two is interior, there $g'=0$. If both are at the ends $g$ is constant, and $g'=0$ everywhere. In any case $f'(c)$ is the mean slope. $\square$

## Worked examples {#esempi}

::: esempio Application of the differentiation rules
Differentiate $x^2e^x$, $\dfrac x{x^2+1}$, $\sqrt{1+x^2}$ and $\ln(\cos x)$.

**Product.** $2x\,e^x+x^2e^x=x(x+2)e^x$.

**Quotient.** $\dfrac{(x^2+1)-x\cdot2x}{(x^2+1)^2}=\dfrac{1-x^2}{(x^2+1)^2}$.

**Chain, twice.** $\dfrac{2x}{2\sqrt{1+x^2}}=\dfrac x{\sqrt{1+x^2}}$. $\dfrac{-\sin x}{\cos x}=-\tan x$.
:::

::: esempio Related rates
A ladder $5$ m long leans against a wall. Its foot moves away at $0.5$ m/s. At what speed does the top descend when the foot is $3$ m from the wall?

**The link.** $x^2+y^2=25$, with $x$ and $y$ depending on time. At that instant $y=4$.

**Differentiate with respect to time.** $2x\,x'+2y\,y'=0$, hence $y'=-\tfrac xy\,x'$.

**The value.** $-\tfrac34\cdot0.5=-0.375$ m/s. Approaching the ground the ratio $\tfrac xy$ grows, and the top speeds up.
:::

::: esempio Logarithmic differentiation
Differentiate $f(x)=x^x$ for $x>0$, and find where it is smallest.

**The logarithm.** $\ln f=x\ln x$, hence $\tfrac{f'}f=\ln x+1$.

**The derivative.** $f'=x^x(\ln x+1)$. Neither the power rule nor the exponential rule alone would have been enough: both the base and the exponent vary.

**The minimum.** $\ln x=-1$, that is $x=\tfrac1e\approx0.368$, where $f\approx0.692$. Before it decreases, after it increases.
:::

::: esempio Inequality proved by the derivative
Prove that $\ln(1+x)\le x$ for every $x>-1$.

**The difference function.** $g(x)=x-\ln(1+x)$, with $g(0)=0$ and $g'(x)=1-\tfrac1{1+x}=\tfrac x{1+x}$.

**The sign.** $g'<0$ for $x<0$ and $g'>0$ for $x>0$: the function goes down to $0$ and then up.

**The conclusion.** $g(x)\ge g(0)=0$. It is the inequality on which Gibbs' inequality on entropy depends.
:::

The program implements automatic differentiation with value-derivative pairs.

```python Numbers that carry the derivative
from math import cos, exp, sin

class Pair:
    def __init__(self, v, d=0.0):
        self.v, self.d = v, d
    def __add__(self, b):
        return Pair(self.v + b.v, self.d + b.d)
    def __mul__(self, b):
        return Pair(self.v * b.v, self.d * b.v + self.v * b.d)

def sine(a):
    return Pair(sin(a.v), cos(a.v) * a.d)

def expo(a):
    return Pair(exp(a.v), exp(a.v) * a.d)

x = Pair(1.5, 1.0)
f = sine(x * x) + x * expo(x)
formula = 2 * 1.5 * cos(1.5 ** 2) + (1 + 1.5) * exp(1.5)
print("f(1.5)  =", round(f.v, 10))
print("f'(1.5) =", round(f.d, 10))
print("formula =", round(formula, 10))
>>> uscita
f(1.5)  = 7.5006068024
f'(1.5) = 9.3197018077
formula = 9.3197018077
```

## Common mistakes {#errori}

::: errore Omission of the inner derivative
The derivative of $e^{-x^2}$ is $-2x\,e^{-x^2}$. Without the factor $-2x$ the bell curve would increase forever.
:::

::: errore Monotonicity on a disconnected domain
$-\tfrac1x$ has derivative $\tfrac1{x^2}>0$ wherever it is defined, and $f(-1)=1>f(1)=-1$. The theorem holds on an interval, and here there are two.
:::

::: errore Order of the terms in the quotient
$f'g-fg'$, in this order. A quick check: for $\tfrac1x$ a negative quantity must come out.
:::

## Exercises {#esercizi}

::: esercizio Derivatives of composite functions [base]
Differentiate $(3x+1)^5$, $x\ln x-x$, $e^{-x}\cos x$ and $\arctan(2x)$.
>>> soluzione
**The first two.** $15(3x+1)^4$; $\ln x+1-1=\ln x$.
---
**The others.** $-e^{-x}(\cos x+\sin x)$; $\dfrac2{1+4x^2}$.
:::

::: esercizio Intervals of increase [base]
Find the intervals in which $f(x)=x^3-6x^2+9x$ increases.
>>> soluzione
**The derivative.** $3x^2-12x+9=3(x-1)(x-3)$.
---
**The sign.** Positive for $x<1$ and for $x>3$: there it increases. Between $1$ and $3$ it decreases.
:::

::: esercizio Rate of growth of a radius [medio]
A spherical balloon is inflated at $100$ cm³ per second. At what rate does the radius grow when it is $5$ cm? And $10$ cm?
>>> soluzione
**The link.** $V=\tfrac43\pi r^3$, hence $V'=4\pi r^2\,r'$.
---
**The values.** $r'=\dfrac{100}{4\pi\cdot25}\approx0.318$ cm/s; with twice the radius a quarter, $0.080$ cm/s.
:::

::: esercizio Derivative of the inverse function [medio]
$f(x)=x^3+x$ is invertible. What is the derivative of the inverse at $y=2$?
>>> soluzione
**The rule.** From $g(f(x))=x$ the chain gives $g'(f(x))=\dfrac1{f'(x)}$.
---
**The point.** $f(1)=2$ and $f'(1)=4$, hence $g'(2)=\tfrac14$. The calculation is done without writing the formula of the inverse.
:::

::: esercizio L'Hôpital's rule [avanzato]
Let $f(c)=g(c)=0$, with $f$ and $g$ differentiable near $c$ and $g'\neq0$ for $x\neq c$. Prove that if $\tfrac{f'}{g'}\to L$ then $\tfrac fg\to L$. Apply it to $\lim_{x\to0}\tfrac{x-\sin x}{x^3}$.
>>> soluzione
**An auxiliary function.** For fixed $x$, $\phi(t)=f(t)g(x)-g(t)f(x)$ is $0$ at $t=c$ and at $t=x$.
---
**The mean value.** There is $\xi$ between $c$ and $x$ with $\phi'(\xi)=0$: $\dfrac{f(x)}{g(x)}=\dfrac{f'(\xi)}{g'(\xi)}$. For $x\to c$, $\xi\to c$ too.
---
**The application.** $\dfrac{1-\cos x}{3x^2}\to\dfrac16$.
---
**A warning.** If $\tfrac{f'}{g'}$ has no limit the rule is silent, and $\tfrac fg$ may have one all the same.
:::

## Did you get it? {#domande}

::: domanda Derivative of $\sin^2x$
The derivative of $\sin^2x$ is:
(x) $2\sin x\cos x$ | The outer function is the square, the inner one the sine.
( ) $\cos^2x$ | The derivative of the square is missing.
( ) $2x\cos(x^2)$ | That is the derivative of $\sin(x^2)$, with the roles swapped.
:::

::: domanda Consequences of the mean value theorem
A hiker climbs $600$ m in two hours. What can we state?
( ) At every instant she was climbing at $300$ m/h. | She might have run and then rested.
( ) Half way through she was climbing at $300$ m/h. | The instant exists, and the theorem is silent about where it is.
(x) At least at one instant she was climbing at exactly $300$ m/h. | The derivative reaches the mean slope.
:::

::: domanda Functions with the same derivative
$f'=g'$ on an interval. Then:
( ) $f=g$ | $x^2$ and $x^2+7$ have the same derivative.
(x) $f-g$ is constant. | The difference has zero derivative everywhere, and the mean value theorem concludes.
( ) $f$ and $g$ are parallel lines. | They can be any curves, shifted vertically.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Product: $f'g+fg'$. Quotient: $\tfrac{f'g-fg'}{g^2}$. Chain: outer times inner.
- A link between quantities is differentiated with respect to time, and links their speeds.
- Mean value: somewhere the instantaneous slope is the mean one.
- On an interval, the sign of $f'$ decides whether $f$ goes up or down.
:::

**Before this lesson**: [The derivative at a point](unit:derivate-e-studio-di-funzione-1).

**After this lesson**: [Analysis of a function](unit:derivate-e-studio-di-funzione-3).

**Further reading**: M. Spivak, *Calculus*, chapters 10 and 11; A. Griewank and A. Walther, *Evaluating Derivatives*.
