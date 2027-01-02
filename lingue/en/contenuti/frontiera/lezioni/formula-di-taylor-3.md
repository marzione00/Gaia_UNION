---
unit: formula-di-taylor-3
titolo: Calculation with expansions
sottotitolo: Adding, multiplying and composing polynomials to solve limits and recognise shapes
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Difference of high order
Near zero $\sin(\tan x)$ and $\tan(\sin x)$ look like the same function: at $x=0.3$ they are $0.304426$ and $0.304435$. Are they really different? If so, by how much, and which of the two is larger?
:::

Differentiating two composite functions seven times is a punishment. With expansions the problem becomes an operation between polynomials, to be done with paper and patience: we write each function up to the power that is needed, throw away the smaller terms and look at what survives. This lesson teaches how to calculate in this way, knowing at every moment what can be neglected and what must be kept.

## The idea in words {#idea}

::: idea A ladder of sizes
For $x$ near zero $x^2$ is much smaller than $x$, and $x^3$ is much smaller than $x^2$. In a sum the highest rung present is in command. If that one cancels, the next one takes over.
:::

It works as with money counted in banknotes. If two accounts differ by a few thousand euros, the cents are irrelevant. If the thousands coincide we look at the hundreds, then at the tens. Expanding a function means writing out its account with the banknotes separated, and a difference is decided at the first denomination in which the two accounts disagree.

The analogy has two limits.

- Between banknotes the ratio is fixed. Between $x$ and $x^2$ the ratio is $x$, and it grows without end as we approach zero: the hierarchy becomes ever sharper.
- A hundred cents make a euro. No fixed amount of $x^2$ reaches $x$, if $x$ is close enough to zero.

## The guided experiment {#esperimento}

::: previsione Leading order of a sum
Near zero, what remains of $e^x\cos x-1-x$?
( ) a term in $x^2$
(x) a term in $x^3$
( ) a term in $x^4$
( ) nothing, it is identically zero
>>> esito
$\left(1+x+\tfrac{x^2}2+\tfrac{x^3}6\right)\left(1-\tfrac{x^2}2\right)$: the two contributions in $x^2$ are $\tfrac12$ and $-\tfrac12$ and cancel. In $x^3$ there remain $\tfrac16-\tfrac12=-\tfrac13$. Hence $e^x\cos x-1-x\approx-\tfrac{x^3}3$.
:::

::: laboratorio funzioni
{"vista":"taylor","f":"exp(x)*cos(x)","x":[-3,3],"y":[-3,3],"c":0,"grado":1,"punto":0.5,"scelte":[{"nome":"eˣ·cos x","f":"exp(x)*cos(x)","x":[-3,3],"y":[-3,3],"c":0,"grado":1,"punto":0.5},{"nome":"ln(cos x)","f":"ln(cos(x))","x":[-1.4,1.4],"y":[-2,0.5],"c":0,"grado":2,"punto":0.5},{"nome":"sin(tan x)","f":"sin(tan(x))","x":[-1.3,1.3],"y":[-1.4,1.4],"c":0,"grado":1,"punto":0.5}]}
---
Go from degree $1$ to $2$: does the polynomial change? And from $2$ to $3$? Do the same with $\ln(\cos x)$. Write down the coefficients you read below the graph, then try to find them again by multiplying and composing the known expansions.
:::

For $e^x\cos x$ degree $2$ equals degree $1$: the term in $x^2$ is missing. For $\ln(\cos x)$ only even powers appear, $-\tfrac{x^2}2-\tfrac{x^4}{12}$. The laboratory calculates them with derivatives; shortly we shall find them in two lines. Try also comparing $\sin(\tan x)$ with $\sin x$: the first has coefficient $+\tfrac16$ in front of $x^3$, the second $-\tfrac16$. At the origin the two curves have the same tangent and part right after, one above and one below: for $x>0$ the first is the higher one.

## The formalism {#formalismo}

::: definizione Little o
$g(x)=o(x^n)$ for $x\to0$ means $\dfrac{g(x)}{x^n}\to0$: $g$ is negligible compared with $x^n$. Writing $f(x)=a_0+a_1x+\dots+a_nx^n+o(x^n)$ means having its **expansion** of order $n$ at zero.
:::

::: lettura Three powers near zero
{"w":412,"h":244,"items":[{"t":"line","p":[31.1,214,235.8,214],"c":"muted","w":1.4},{"t":"line","p":[40,222.9,40,14.6],"c":"muted","w":1.4},{"t":"poly","pts":[[40.0,214.0],[43.0,211.0],[45.9,208.1],[48.9,205.1],[51.9,202.1],[54.8,199.2],[57.8,196.2],[60.8,193.2],[63.7,190.3],[66.7,187.3],[69.7,184.3],[72.6,181.4],[75.6,178.4],[78.6,175.4],[81.5,172.5],[84.5,169.5],[87.5,166.5],[90.4,163.6],[93.4,160.6],[96.4,157.6],[99.3,154.7],[102.3,151.7],[105.3,148.7],[108.2,145.8],[111.2,142.8],[114.2,139.8],[117.1,136.9],[120.1,133.9],[123.1,130.9],[126.0,128.0],[129.0,125.0],[132.0,122.0],[134.9,119.1],[137.9,116.1],[140.9,113.1],[143.8,110.2],[146.8,107.2],[149.8,104.2],[152.7,101.3],[155.7,98.3],[158.7,95.3],[161.6,92.4],[164.6,89.4],[167.6,86.4],[170.5,83.5],[173.5,80.5],[176.5,77.5],[179.4,74.6],[182.4,71.6],[185.4,68.6],[188.3,65.7],[191.3,62.7],[194.3,59.7],[197.2,56.8],[200.2,53.8],[203.2,50.8],[206.1,47.9],[209.1,44.9],[212.1,41.9],[215.0,39.0],[218.0,36.0]],"c":"force","w":3,"parte":"a"},{"t":"rect","p":[268,94.0,30,120.0],"c":"force","r":2,"parte":"a"},{"t":"text","p":[283,234],"s":"x","size":16,"i":true,"c":"force","parte":"a"},{"t":"poly","pts":[[40.0,214.0],[43.0,214.0],[45.9,213.8],[48.9,213.6],[51.9,213.2],[54.8,212.8],[57.8,212.2],[60.8,211.6],[63.7,210.8],[66.7,210.0],[69.7,209.1],[72.6,208.0],[75.6,206.9],[78.6,205.6],[81.5,204.3],[84.5,202.9],[87.5,201.3],[90.4,199.7],[93.4,198.0],[96.4,196.2],[99.3,194.2],[102.3,192.2],[105.3,190.1],[108.2,187.8],[111.2,185.5],[114.2,183.1],[117.1,180.6],[120.1,178.0],[123.1,175.2],[126.0,172.4],[129.0,169.5],[132.0,166.5],[134.9,163.4],[137.9,160.2],[140.9,156.8],[143.8,153.4],[146.8,149.9],[149.8,146.3],[152.7,142.6],[155.7,138.8],[158.7,134.9],[161.6,130.9],[164.6,126.8],[167.6,122.6],[170.5,118.3],[173.5,113.9],[176.5,109.4],[179.4,104.8],[182.4,100.1],[185.4,95.3],[188.3,90.4],[191.3,85.4],[194.3,80.3],[197.2,75.1],[200.2,69.8],[203.2,64.4],[206.1,58.9],[209.1,53.4],[212.1,47.7],[215.0,41.9],[218.0,36.0]],"c":"force2","w":3,"parte":"b"},{"t":"rect","p":[312,202.0,30,12.0],"c":"force2","r":2,"parte":"b"},{"t":"text","p":[327,234],"s":"x²","size":16,"i":true,"c":"force2","parte":"b"},{"t":"poly","pts":[[40.0,214.0],[43.0,214.0],[45.9,214.0],[48.9,214.0],[51.9,213.9],[54.8,213.9],[57.8,213.8],[60.8,213.7],[63.7,213.6],[66.7,213.4],[69.7,213.2],[72.6,212.9],[75.6,212.6],[78.6,212.2],[81.5,211.7],[84.5,211.2],[87.5,210.6],[90.4,210.0],[93.4,209.2],[96.4,208.3],[99.3,207.4],[102.3,206.4],[105.3,205.2],[108.2,204.0],[111.2,202.6],[114.2,201.1],[117.1,199.5],[120.1,197.8],[123.1,195.9],[126.0,193.9],[129.0,191.8],[132.0,189.5],[134.9,187.0],[137.9,184.4],[140.9,181.6],[143.8,178.7],[146.8,175.6],[149.8,172.3],[152.7,168.8],[155.7,165.1],[158.7,161.3],[161.6,157.2],[164.6,152.9],[167.6,148.5],[170.5,143.8],[173.5,138.9],[176.5,133.8],[179.4,128.4],[182.4,122.9],[185.4,117.0],[188.3,111.0],[191.3,104.7],[194.3,98.1],[197.2,91.3],[200.2,84.2],[203.2,76.9],[206.1,69.3],[209.1,61.4],[212.1,53.2],[215.0,44.8],[218.0,36.0]],"c":"force3","w":3,"parte":"c"},{"t":"rect","p":[356,212.8,30,1.2],"c":"force3","r":2,"parte":"c"},{"t":"text","p":[371,234],"s":"x³","size":16,"i":true,"c":"force3","parte":"c"},{"t":"line","p":[256,214,400,214],"c":"muted","w":1.4},{"t":"text","p":[328,78],"s":"at x = 0.1","size":14.5,"c":"muted"},{"t":"text","p":[218,234],"s":"1","size":15,"c":"muted"},{"t":"text","p":[95.6,140.4],"s":"x","size":17,"c":"force","i":true,"parte":"a"},{"t":"text","p":[143.5,134.5],"s":"x²","size":17,"c":"force2","i":true,"parte":"b"},{"t":"text","p":[186.2,155.6],"s":"x³","size":17,"c":"force3","i":true,"parte":"c"}]}
---
$$\parte{a}{x}\;\gg\;\parte{b}{x^2}\;\gg\;\parte{c}{x^3}\qquad(x\to0^+)$$

[a] $x$ : at $0.1$ it is one tenth
[b] $x^2$ : at $0.1$ it is one hundredth
[c] $x^3$ : at $0.1$ it is one thousandth: in the drawing it is already the axis
:::

::: legge Algebra of expansions
If $f$ and $g$ have an expansion of order $n$, so do their sum and product: we operate on the polynomials and discard the powers beyond $x^n$. If $g(0)=0$, the expansion of $f(g(x))$ is obtained by putting that of $g$ inside that of $f$. The expansion of a given order is unique.
:::

The arithmetic of little o's is the bookkeeping of what is neglected, and is read from left to right: $o(x^2)+o(x^3)=o(x^2)$, $x\cdot o(x^2)=o(x^3)$, $o(x^2)\cdot o(x^3)=o(x^5)$. Subtracting two $o(x^2)$ gives an $o(x^2)$ again, in general different from zero: they are two different quantities with the same name.

For a limit of the form $\tfrac00$ we proceed as follows.

1. Expand the denominator up to the first term that survives, for example $x^3$.
2. Expand the numerator up to the same order, writing $+o(x^3)$.
3. Divide by the common power. The limit is the ratio of the coefficients.

If the numerator, at that order, cancels completely, the limit is zero; if it has a term of lower order, the limit is infinite.

The simplest example is $\tfrac{x-\sin x}{x^3}$. The denominator is already a power, of order $3$. In the numerator $x-\left(x-\tfrac{x^3}6+o(x^3)\right)=\tfrac{x^3}6+o(x^3)$. Dividing we obtain $\tfrac16+o(1)$: the symbol $o(1)$ indicates a quantity that tends to zero, and the limit is $\tfrac16$.

Away from zero we change variable. Around $c$ we set $t=x-c$; for $x\to\infty$ we set $t=\tfrac1x$, which tends to zero, and factor out the largest power. In this way $\sqrt{x^2+x}=x\sqrt{1+t}$ is expanded like all the others, and the result also tells which line the graph approaches: $x+\tfrac12$.

Two shortcuts save many calculations. The first is **parity**: if $f$ is even the odd powers are missing, if it is odd the even ones are, and a check at a glance unmasks mistakes. The second is **counting before calculating**: in $\sin(\tan x)$ at order $3$ it is enough to know $\tan x=x+\tfrac{x^3}3$, because every other power produces terms beyond $x^3$.

The same reasoning completes the test that was silent in the station on derivatives. If at $c$ the derivatives vanish up to the $(n-1)$-th and $f^{(n)}(c)\neq0$, then $f(x)-f(c)\approx\tfrac{f^{(n)}(c)}{n!}(x-c)^n$. With $n$ even the sign is constant: a minimum if $f^{(n)}(c)>0$, a maximum if it is negative. With $n$ odd the sign changes: a horizontal inflection.

::: approfondimento Comparison with L'Hôpital's rule
L'Hôpital's rule calculates a $\tfrac00$ limit by differentiating numerator and denominator. It is an expansion done one rung at a time: every application removes a power of $x$ from both. For $\tfrac{x-\sin x}{x^3}$ three steps are needed, each with the check that the form is still indeterminate. With the expansion $\sin x=x-\tfrac{x^3}6+o(x^3)$ the result $\tfrac16$ is read off. When the functions are composite the difference becomes great: the derivatives get longer at every step, the polynomials get shorter. The rule bears the name of the marquis who published it in 1696, in the first textbook of differential calculus; it had been found by Johann Bernoulli, whom he paid for his lessons. It remains handy when the ratio is simple and the derivatives can be written at sight, as in $\tfrac{\ln x}{x-1}$ for $x\to1$; in the other cases it pays to ask first which power is in command, and the expansion says so at once.
:::

## The proofs {#dimostrazione}

**Uniqueness.** If $a_0+\dots+a_nx^n+o(x^n)=b_0+\dots+b_nx^n+o(x^n)$, letting $x$ tend to zero we have $a_0=b_0$. Removing the two terms and dividing both sides by $x$, the same reasoning gives $a_1=b_1$, and so on. $\square$

**The product.** Let $f=P+o(x^n)$ and $g=Q+o(x^n)$. Then $fg=PQ+P\,o(x^n)+Q\,o(x^n)+o(x^n)o(x^n)$. $P$ and $Q$ remain bounded near zero, so every term after the first is $o(x^n)$; in $PQ$ the powers beyond $x^n$ are $o(x^n)$ as well. $\square$

By uniqueness, an expansion found by any means is Taylor's: calculating the derivatives becomes superfluous.

## Worked examples {#esempi}

::: esempio Expansion of $\ln(\cos x)$
Expand $\ln(\cos x)$ up to $x^4$.

**The inner function.** $\cos x=1+u$ with $u=-\tfrac{x^2}2+\tfrac{x^4}{24}+o(x^4)$, which at zero is $0$.

**The outer function.** $\ln(1+u)=u-\tfrac{u^2}2+o(u^2)$. Second order is enough, because $u^3$ starts from $x^6$.

**The calculation.** $u^2=\tfrac{x^4}4+o(x^4)$, hence $-\tfrac{x^2}2+\tfrac{x^4}{24}-\tfrac{x^4}8=-\tfrac{x^2}2-\tfrac{x^4}{12}$.

**The check.** At $x=0.3$: $-0.045675$ against $-0.045692$.
:::

::: esempio Limit of a quotient of infinitesimals
$\displaystyle\lim_{x\to0}\frac{e^x-e^{-x}-2x}{x-\sin x}$

**The denominator.** $\tfrac{x^3}6+o(x^3)$: we work at order $3$.

**The numerator.** $e^x-e^{-x}=2x+\tfrac{x^3}3+o(x^3)$; taking away $2x$ leaves $\tfrac{x^3}3+o(x^3)$.

**The ratio.** $\tfrac{1/3}{1/6}=2$. With the calculator, at $x=0.1$ we obtain $2.002$.
:::

::: esempio Indeterminate form $\infty-\infty$
$\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+x}-x\right)$

**Factoring.** $x\left(\sqrt{1+\tfrac1x}-1\right)$: the small quantity is $t=\tfrac1x$.

**Expanding.** $\sqrt{1+t}-1=\tfrac t2-\tfrac{t^2}8+o(t^2)$.

**The result.** $x\left(\tfrac1{2x}-\tfrac1{8x^2}+\dots\right)=\tfrac12-\tfrac1{8x}+\dots\to\tfrac12$. The second term tells how we get there: from below, with a gap that at $x=100$ is about one thousandth.
:::

::: esempio Local comparison of two functions
Near zero, which is larger between $\cos x$ and $e^{-x^2/2}$?

**The expansions.** $\cos x=1-\tfrac{x^2}2+\tfrac{x^4}{24}+o(x^4)$; $e^{-x^2/2}=1-\tfrac{x^2}2+\tfrac{x^4}8+o(x^4)$.

**The comparison.** They coincide up to second order, and $x^4$ decides: $e^{-x^2/2}-\cos x\approx\tfrac{x^4}{12}>0$. The bell lies above, on both sides. At $x=1$ the values are $0.6065$ and $0.5403$.
:::

The program multiplies and composes expansions as lists of exact fractions, and answers the opening question.

```python Expansions with fractions
from fractions import Fraction as F
from math import factorial

N = 7

def times(a, b):
    c = [F(0)] * (N + 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b[: N + 1 - i]):
            c[i + j] += x * y
    return c

def inside(f, g):
    s = [F(0)] * (N + 1)
    for a in reversed(f):
        s = times(s, g)
        s[0] += a
    return s

sin = [F([0, 1, 0, -1][k % 4], factorial(k)) for k in range(N + 1)]
tan = [F(0), F(1), F(0), F(1, 3), F(0), F(2, 15), F(0), F(17, 315)]
a, b = inside(sin, tan), inside(tan, sin)
print("sin(tan x):", *a[1::2])
print("tan(sin x):", *b[1::2])
print("difference:", *[p - q for p, q in zip(a, b)][1::2])
>>> uscita
sin(tan x): 1 1/6 -1/40 -55/1008
tan(sin x): 1 1/6 -1/40 -107/5040
difference: 0 0 0 -1/30
```

The two functions coincide up to $x^6$ and part at the seventh power: $\sin(\tan x)-\tan(\sin x)\approx-\tfrac{x^7}{30}$. For small $x>0$ the second is larger.

## Common mistakes {#errori}

::: errore Insufficient order of expansion
In $\tfrac{x-\sin x}{x^3}$ putting $\sin x\approx x$ gives $\tfrac0{x^3}$ and seems to say zero. The information is in the term thrown away. Before substituting we look at the order of the denominator.
:::

::: errore Composition with a non-zero initial value
The expansion of $e^u$ at zero is for small $u$. For $e^{\cos x}$ we factor: $e\cdot e^{\cos x-1}$, and now the exponent tends to zero.
:::

::: errore Cancellation of little-o symbols
$o(x^2)-o(x^2)$ remains $o(x^2)$. Each symbol stands for an unknown quantity: two different unknowns have an unknown difference.
:::

## Exercises {#esercizi}

::: esercizio Expansions of products and compositions [base]
Expand up to $x^3$: $\dfrac{\sin x}{1-x}$ and $\sqrt{1+2x}$.
>>> soluzione
**The first.** $\left(x-\tfrac{x^3}6\right)(1+x+x^2)=x+x^2+\tfrac56x^3+o(x^3)$.
---
**The second.** $\sqrt{1+u}=1+\tfrac u2-\tfrac{u^2}8+\tfrac{u^3}{16}$ with $u=2x$: $1+x-\tfrac{x^2}2+\tfrac{x^3}2$.
:::

::: esercizio Limits with expansions of order two and three [base]
Calculate $\lim_{x\to0}\dfrac{\ln(1+x)-x}{x^2}$ and $\lim_{x\to0}\dfrac{\tan x-\sin x}{x^3}$.
>>> soluzione
**The first.** $\dfrac{-x^2/2+o(x^2)}{x^2}\to-\dfrac12$.
---
**The second.** $\tan x=x+\tfrac{x^3}3+o(x^3)$, hence $\tfrac13+\tfrac16=\tfrac12$.
:::

::: esercizio Indeterminate form $1^\infty$ by expansions [medio]
Calculate $\lim_{x\to0}(\cos x)^{1/x^2}$.
>>> soluzione
**The logarithm.** $(\cos x)^{1/x^2}=e^{\ln(\cos x)/x^2}$.
---
**The expansion.** $\tfrac{\ln(\cos x)}{x^2}=-\tfrac12+o(1)$.
---
**The result.** $e^{-1/2}\approx0.6065$. At $x=0.1$ the calculator gives $0.6060$.
:::

::: esercizio Nature of a stationary point [medio]
Decide whether at $0$ the function $f(x)=x^2-2+2\cos x$ has a maximum, a minimum or an inflection.
>>> soluzione
**The expansion.** $2\cos x=2-x^2+\tfrac{x^4}{12}+o(x^4)$, hence $f(x)=\tfrac{x^4}{12}+o(x^4)$.
---
**The reading.** First power even and positive coefficient: a minimum, with $f(0)=0$. The second and third derivatives are zero, and the second derivative test was silent.
:::

::: esercizio Quadratic convergence of Newton's method [avanzato]
Let $f(r)=0$ with $f'(r)\neq0$, and $e_n=x_n-r$ the error of Newton's method. Expand $f$ and $f'$ around $r$ and show that $e_{n+1}\approx\dfrac{f''(r)}{2f'(r)}\,e_n^2$.
>>> soluzione
**The expansions.** With $e=e_n$: $f(x_n)=f'(r)e+\tfrac12f''(r)e^2+o(e^2)$, $f'(x_n)=f'(r)+f''(r)e+o(e)$.
---
**The ratio.** With $k=\tfrac{f''(r)}{f'(r)}$: $\tfrac{f(x_n)}{f'(x_n)}=e\left(1+\tfrac k2e\right)(1-ke)+o(e^2)=e-\tfrac k2e^2+o(e^2)$.
---
**The conclusion.** $e_{n+1}=e-\tfrac f{f'}=\tfrac k2e^2+o(e^2)$: at every step the correct digits roughly double, as was seen when calculating roots.
:::

## Did you get it? {#domande}

::: domanda Choice of the order of expansion
The denominator of a limit is $x\,(1-\cos x)$. To which order must the numerator be expanded?
( ) To the first. | $x$ is only one factor: the other starts from $x^2$.
( ) To the second. | That is the order of $1-\cos x$, and the factor $x$ is missing.
(x) To the third. | $x\cdot\tfrac{x^2}2=\tfrac{x^3}2$: the terms up to $x^3$ are needed.
:::

::: domanda Negligible terms
For $x\to0$ which of these quantities is $o(x^2)$?
( ) $5x^2$ | Divided by $x^2$ it gives $5$.
(x) $1000\,x^3$ | Divided by $x^2$ it gives $1000x$, which tends to zero: the large factor is irrelevant.
( ) $x\sin x$ | It is equivalent to $x^2$.
:::

::: domanda Local behaviour from an expansion
Around zero $f(x)=3-2x^5+o(x^5)$. At zero $f$ has:
( ) A maximum, because the coefficient is negative. | Parity matters too: $-2x^5$ is positive on the left and negative on the right.
(x) An inflection point with horizontal tangent. | The first power present is odd: the function goes down before and after.
( ) A point where there is no derivative. | The derivative exists and is zero, because the term in $x$ is missing.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $o(x^n)$ is the name of everything that can be neglected at order $n$.
- Expansions are added, multiplied and composed like polynomials.
- In limits the order is decided by the denominator.
- The first power that survives tells the shape: even an extremum, odd an inflection.
:::

**Before this lesson**: [The Lagrange remainder](unit:formula-di-taylor-2).

**After this lesson**: [Numerical derivatives and rounding errors](unit:formula-di-taylor-4).

**Further reading**: M. Spivak, *Calculus*, chapter 20; V. I. Arnold, *Huygens and Barrow, Newton and Hooke*, where the opening comparison appears together with the inverse functions.
