---
unit: integrali-propri-e-impropri-3
titolo: Determination of antiderivatives
sottotitolo: Reading the rules of differentiation backwards, and knowing when to stop
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Asymmetry between differentiation and integration
Differentiating $x\sin(x^2)$ takes thirty seconds and no imagination. Going back from $x\cos(x^2)$ to its antiderivative is easy if we see the trick. Removing the $x$ in front, $\cos(x^2)$, the trick vanishes: an antiderivative exists, and no combination of known functions expresses it. How do we proceed when the way back has no signs?
:::

Differentiation is a mechanical procedure: to each operation there corresponds a rule. Integration is recognition, and recognition can be trained. In this lesson we read the chain rule and the product rule backwards, learn to split fractions and build an order in which to try things. At the end we also set a criterion for giving up the search and turning to numerical calculation, which is an equally good answer.

## The idea in words {#idea}

::: idea Every rule of differentiation, read backwards
The chain rule read backwards is **substitution**: we change the unit of measurement on the axis until the function becomes familiar. The product rule read backwards is integration **by parts**: we exchange an area for the one next to it in the same rectangle.
:::

Substitution resembles a change of currency. An expense in dollars and the same expense in euros are the same expense, provided every amount is converted. Passing from $x$ to $u=x^2$ every stretch of the axis lengthens or shortens, and the conversion factor is the derivative: $du=2x\,dx$. Whoever changes the variable and forgets the factor has added euros and dollars.

Integration by parts resembles a barter instead. In the rectangle drawn further on a curve separates two regions; the sum of the two areas is known, because it is a rectangular area. Knowing one amounts to knowing the other, and we choose to calculate the more convenient one.

The analogy has two limits.

- The exchange rate between currencies is a fixed number at a given moment. Here it varies from point to point along the axis.
- Every sum can be converted. A substitution is useful only if what remains is simpler than before, and this is discovered by trying.

## The guided experiment {#esperimento}

::: previsione Recognition of a substitution
For which of these integrals does the substitution $u=x^2$ work at once?
( ) $\int\cos(x^2)\,dx$
(x) $\int x\,e^{x^2}\,dx$
( ) $\int x^2\cos x\,dx$
( ) $\int e^{x}\cos x\,dx$
>>> esito
The derivative of $u$, that is $2x$, is needed among the factors. In $x\,e^{x^2}$ it is there, up to the $2$: $\int x\,e^{x^2}dx=\tfrac12\int e^u\,du=\tfrac12e^{x^2}+C$. In the first it is missing; the last two are products, and are treated by parts.
:::

::: laboratorio funzioni
{"vista":"area","f":"x*exp(-x^2)","x":[0,2],"n":64,"regola":"centro","scelte":[{"nome":"x·e^(−x²), 0…2","f":"x*exp(-x^2)","x":[0,2],"n":64,"regola":"centro"},{"nome":"x·sin x, 0…π","f":"x*sin(x)","x":[0,3.141592654],"n":64,"regola":"centro"},{"nome":"ln x, 1…e","f":"ln(x)","x":[1,2.718281828],"n":64,"regola":"centro"},{"nome":"1/(x² + 3x + 2), 0…1","f":"1/(x^2+3*x+2)","x":[0,1],"n":64,"regola":"centro"}]}
---
Use the laboratory as a checker. Calculate each of the four areas by hand with the methods of this lesson, then compare with the numerical value. If they differ, the most common mistake is a sign, the second is a forgotten factor.
:::

A piece of advice on method: write down the result before looking at the “exact area” line, and note beside it which rule you used. After ten integrals or so the list of notes is worth more than a table of antiderivatives.

The exact values are $\tfrac12(1-e^{-4})=0.4908$, $\pi=3.1416$, $1$ and $\ln\tfrac43=0.2877$. The first comes from a substitution, the second and third from an integration by parts, the fourth from a fraction split in two.

## The formalism {#formalismo}

::: legge Integration by substitution
If $u=g(x)$ has a continuous derivative, $\displaystyle\int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$. The variable, the differential and the limits change: all three together.
:::

::: legge Integration by parts
If $u$ and $v$ have continuous derivatives, $\displaystyle\int_a^bu\,v'\,dx=\big[u\,v\big]_a^b-\int_a^bu'\,v\,dx$.
:::

::: lettura Two areas in a rectangle
{"w":412,"h":262,"items":[{"t":"poly","pts":[[116.2,226],[116.2,188.5],[121.9,188.3],[127.5,187.7],[133.2,186.9],[138.8,185.9],[144.5,184.7],[150.1,183.3],[155.8,181.8],[161.4,180.1],[167.1,178.2],[172.8,176.2],[178.4,174.0],[184.1,171.7],[189.7,169.3],[195.4,166.7],[201.0,164.0],[206.7,161.1],[212.3,158.1],[218.0,155.0],[223.6,151.8],[229.3,148.5],[235.0,145.0],[240.6,141.4],[246.3,137.8],[251.9,133.9],[257.6,130.0],[263.2,126.0],[268.9,121.9],[274.5,117.6],[280.2,113.2],[285.8,108.8],[291.5,104.2],[297.2,99.5],[302.8,94.8],[308.5,89.9],[314.1,84.9],[319.8,79.8],[325.4,74.6],[331.1,69.4],[336.7,64.0],[342.4,58.5],[342.4,226]],"close":true,"fill":true,"c":"force2","parte":"v"},{"t":"poly","pts":[[46,188.5],[116.2,188.5],[121.9,188.3],[127.5,187.7],[133.2,186.9],[138.8,185.9],[144.5,184.7],[150.1,183.3],[155.8,181.8],[161.4,180.1],[167.1,178.2],[172.8,176.2],[178.4,174.0],[184.1,171.7],[189.7,169.3],[195.4,166.7],[201.0,164.0],[206.7,161.1],[212.3,158.1],[218.0,155.0],[223.6,151.8],[229.3,148.5],[235.0,145.0],[240.6,141.4],[246.3,137.8],[251.9,133.9],[257.6,130.0],[263.2,126.0],[268.9,121.9],[274.5,117.6],[280.2,113.2],[285.8,108.8],[291.5,104.2],[297.2,99.5],[302.8,94.8],[308.5,89.9],[314.1,84.9],[319.8,79.8],[325.4,74.6],[331.1,69.4],[336.7,64.0],[342.4,58.5],[46,58.5]],"close":true,"fill":true,"c":"force","parte":"u"},{"t":"line","p":[38.2,226,397.0,226],"c":"muted","w":1.4},{"t":"line","p":[46,233.5,46,26],"c":"muted","w":1.4},{"t":"poly","pts":[[116.2,188.5],[121.9,188.3],[127.5,187.7],[133.2,186.9],[138.8,185.9],[144.5,184.7],[150.1,183.3],[155.8,181.8],[161.4,180.1],[167.1,178.2],[172.8,176.2],[178.4,174.0],[184.1,171.7],[189.7,169.3],[195.4,166.7],[201.0,164.0],[206.7,161.1],[212.3,158.1],[218.0,155.0],[223.6,151.8],[229.3,148.5],[235.0,145.0],[240.6,141.4],[246.3,137.8],[251.9,133.9],[257.6,130.0],[263.2,126.0],[268.9,121.9],[274.5,117.6],[280.2,113.2],[285.8,108.8],[291.5,104.2],[297.2,99.5],[302.8,94.8],[308.5,89.9],[314.1,84.9],[319.8,79.8],[325.4,74.6],[331.1,69.4],[336.7,64.0],[342.4,58.5]],"c":"ax","w":3},{"t":"poly","pts":[[46,58.5],[342.4,58.5],[342.4,226]],"c":"force3","w":2.6,"parte":"r"},{"t":"poly","pts":[[46,188.5],[116.2,188.5],[116.2,226]],"c":"force3","w":2.6,"dash":true,"parte":"r"},{"t":"rect","p":[220.5,172.0,80,32],"c":"body","r":6,"parte":"v"},{"t":"rect","p":[95.69999999999999,90.5,80,32],"c":"body","r":6,"parte":"u"},{"t":"text","p":[260.5,195.0],"s":"∫ u dv","size":19,"c":"force2","parte":"v"},{"t":"text","p":[135.7,113.5],"s":"∫ v du","size":19,"c":"force","parte":"u"},{"t":"text","p":[116.2,247],"s":"v₁","size":16,"c":"muted","i":true},{"t":"text","p":[342.4,247],"s":"v₂","size":16,"c":"muted","i":true},{"t":"text","p":[26,194.5],"s":"u₁","size":16,"c":"muted","i":true},{"t":"text","p":[26,64.5],"s":"u₂","size":16,"c":"muted","i":true}]}
---
$$\parte{v}{\int u\,dv}+\parte{u}{\int v\,du}=\parte{r}{u_2v_2-u_1v_1}$$

[v] $\int u\,dv$ : the area under the curve, read from below
[u] $\int v\,du$ : the area to the left of the curve, read from the side
[r] $u_2v_2-u_1v_1$ : the large rectangle minus the small one
:::

The formula is useful when the area at the side is easier than the one below. As $u$ we choose the factor that simplifies when differentiated: a logarithm first of all, then powers of $x$; sines and exponentials are left to $v'$, because integrating them leaves them as they are.

| I recognise | I try | Example |
|---|---|---|
| a function and its derivative | substitution | $\int\tfrac{\ln x}x\,dx=\tfrac{\ln^2x}2$ |
| power times sine or exponential | by parts | $\int x\,e^x\,dx=(x-1)\,e^x$ |
| a logarithm or an arctangent alone | by parts with $v'=1$ | $\int\ln x\,dx=x\ln x-x$ |
| a quotient of polynomials | partial fractions | $\int\tfrac{dx}{x^2-1}=\tfrac12\ln\left\vert\tfrac{x-1}{x+1}\right\vert$ |
| $\sqrt{a^2-x^2}$ | $x=a\sin t$ | $\int_0^a\sqrt{a^2-x^2}\,dx=\tfrac{\pi a^2}4$ |

A fraction is split when the denominator factorises: $\tfrac1{(x+1)(x+2)}=\tfrac A{x+1}+\tfrac B{x+2}$. Multiplying by $x+1$ and setting $x=-1$ we read $A=1$; in the same way $B=-1$. If the numerator has equal or greater degree, we divide first.

When the denominator contains a second degree factor without real roots, such as $x^2+1$, the corresponding piece has the form $\tfrac{Ax+B}{x^2+1}$ and brings a logarithm and an arctangent. With these three bricks, powers of $\tfrac1{x-a}$, logarithms and arctangents, every quotient of polynomials has an elementary antiderivative: it is one of the few classes in which success is guaranteed from the start.

In front of a new integral a fixed order pays off.

1. **Simplify.** Expand a square, divide the polynomials, use an identity such as $\cos^2x=\tfrac{1+\cos2x}2$.
2. **Look at the symmetry.** Between $-a$ and $a$ an odd function gives zero, an even one twice its half: $\int_{-2}^2x^3\cos x\,dx=0$ without further calculation.
3. **Look for a function with its derivative beside it.** If it is there, substitute.
4. **Try by parts**, if there is a product or a logarithm alone.
5. **Turn to numbers.** After a few minutes without progress, an estimate by strips with controlled error is a complete answer.

Two checks cost little and discover almost every mistake: differentiate the result, and compare the definite integral with an estimate by strips.

::: approfondimento Liouville's theorem
In 1835 Joseph Liouville proved that the antiderivatives of $e^{-x^2}$, of $\tfrac{\sin x}x$ and of many other simple functions escape every finite combination of powers, roots, exponentials, logarithms and trigonometric functions. The areas are there, and only a name to write them is missing. The most used ones have been given a name: the error function for the bell curve, the sine integral for antennas, the elliptic integrals for the wide pendulum. In 1969 Robert Risch found a procedure that decides, for a very large class of functions, whether an elementary antiderivative exists and if so constructs it: programs for symbolic calculation use a version of it. A problem that for three centuries had asked for intuition has become to a large extent an algorithm.
:::

## The proofs {#dimostrazione}

**Integration by substitution.** Let $F$ be an antiderivative of $f$. By the chain rule $\tfrac d{dx}F(g(x))=f(g(x))\,g'(x)$. Hence the integral on the left is $F(g(b))-F(g(a))$, which is also the value of the one on the right. $\square$

**Integration by parts.** $(uv)'=u'v+uv'$. Integrating between $a$ and $b$ the left-hand side gives $\big[uv\big]_a^b$; we move $\int u'v$ to the right. $\square$

## Worked examples {#esempi}

::: esempio Substitution in a definite integral
$\displaystyle\int_0^2x\,e^{-x^2}dx$

**The variable.** $u=x^2$, $du=2x\,dx$, hence $x\,dx=\tfrac12du$.

**The limits.** $x=0$ becomes $u=0$, $x=2$ becomes $u=4$.

**The integral.** $\tfrac12\int_0^4e^{-u}du=\tfrac12\left(1-e^{-4}\right)=0.4908$. Going back to $x$ is unnecessary, because the limits are already converted.
:::

::: esempio Cyclic integration by parts
$I=\displaystyle\int e^x\cos x\,dx$

**By parts once.** $u=\cos x$, $v'=e^x$: $I=e^x\cos x+\int e^x\sin x\,dx$.

**Twice.** $\int e^x\sin x\,dx=e^x\sin x-\int e^x\cos x\,dx=e^x\sin x-I$.

**The equation.** $2I=e^x(\cos x+\sin x)$, hence $I=\tfrac{e^x}2(\sin x+\cos x)+C$. The integral came back equal to itself, and this was enough to find it.
:::

::: esempio Integral of the logarithm
$\displaystyle\int_1^e\ln x\,dx$

**The hidden product.** $\ln x=\ln x\cdot1$. We take $u=\ln x$ and $v'=1$, hence $u'=\tfrac1x$ and $v=x$.

**The formula.** $\big[x\ln x\big]_1^e-\int_1^ex\cdot\tfrac1x\,dx=e-(e-1)=1$.

**A look at the figure.** The area under $\ln x$ between $1$ and $e$ is a rectangle of base $e$ and height $1$ minus the area to the left of the curve, that is $\int_0^1e^y\,dy=e-1$. It is the drawing of this lesson, read from the side.
:::

::: esempio Logistic equation
A population $y$, measured as a fraction of the maximum, grows at the rate $y(1-y)$ per month. How long does it take to go from $10\%$ to $90\%$?

**Time as an integral.** To grow by $dy$ takes the time $\tfrac{dy}{y(1-y)}$: the total is $\int_{0.1}^{0.9}\tfrac{dy}{y(1-y)}$.

**The fractions.** $\tfrac1{y(1-y)}=\tfrac1y+\tfrac1{1-y}$, with antiderivative $\ln\tfrac y{1-y}$.

**The result.** $\ln9-\ln\tfrac19=2\ln9\approx4.4$ months. We shall see this curve again among differential equations, where the same integral arises from a general method: gathering on one side everything that contains $y$.
:::

The program carries out the recommended check: it compares the numerical derivative of each antiderivative with the function, at three points.

```python Checking a whole page of antiderivatives
from math import atan, cos, exp, log, sin

tests = {
    "x e^x": (lambda x: x * exp(x), lambda x: (x - 1) * exp(x)),
    "ln x": (lambda x: log(x), lambda x: x * log(x) - x),
    "e^x cos x": (lambda x: exp(x) * cos(x), lambda x: exp(x) * (sin(x) + cos(x)) / 2),
    "arctan x": (lambda x: atan(x), lambda x: x * atan(x) - log(1 + x * x)),
}
h = 1e-5
for name, (f, F) in tests.items():
    error = max(abs((F(x + h) - F(x - h)) / (2 * h) - f(x)) for x in (0.5, 1.0, 2.0))
    verdict = "right" if error < 1e-6 else "wrong"
    print(f"{name:10} {verdict:10} {error:.1e}")
>>> uscita
x e^x      right      5.9e-10
ln x       right      6.5e-11
e^x cos x  right      2.3e-10
arctan x   wrong      5.0e-01
```

The last antiderivative contains a real mistake, left on purpose: the right factor in front of the logarithm is $\tfrac12$, because the derivative of $1+x^2$ is $2x$.

## Common mistakes {#errori}

::: errore Limits not updated after the substitution
In $\int_0^2x\,e^{-x^2}dx$ with $u=x^2$ the limits become $0$ and $4$. Leaving $0$ and $2$ gives $0.4323$, a believable and wrong number.
:::

::: errore Integral of a product factor by factor
The integral of $x\cos x$ is $x\sin x+\cos x$. Multiplying the two antiderivatives would give $\tfrac{x^2}2\sin x$, and it is enough to differentiate it to see that it is something else.
:::

::: errore Ineffective choice of the parts
In $\int x\,e^x\,dx$ with $u=e^x$ and $v'=x$ there appears $\int\tfrac{x^2}2e^x\,dx$, harder than before. If the new integral is worse, swap the roles. Another wasted round comes from swapping them halfway: the second integration undoes the first and we return to the starting point.
:::

## Exercises {#esercizi}

::: esercizio Integrals by substitution [base]
Calculate $\int\cos(3x)\,dx$, $\int\tfrac{x}{1+x^2}\,dx$ and $\int_0^{\pi/2}\sin^2x\cos x\,dx$.
>>> soluzione
**The first.** $u=3x$: $\tfrac13\sin(3x)+C$.
---
**The second.** $u=1+x^2$: $\tfrac12\ln(1+x^2)+C$.
---
**The third.** $u=\sin x$, limits $0$ and $1$: $\int_0^1u^2du=\tfrac13$.
:::

::: esercizio Repeated integration by parts [base]
Calculate $\int_0^\pi x\sin x\,dx$ and $\int x^2e^x\,dx$.
>>> soluzione
**The first.** $\big[-x\cos x\big]_0^\pi+\int_0^\pi\cos x\,dx=\pi+0=\pi$.
---
**The second.** $x^2e^x-2\int xe^x\,dx=(x^2-2x+2)\,e^x+C$. Every step lowers the degree of the power by one.
:::

::: esercizio Partial fraction decomposition [medio]
Calculate $\int_0^1\dfrac{dx}{x^2+3x+2}$ and $\int\dfrac{x^2}{x^2+1}\,dx$.
>>> soluzione
**The first.** $\tfrac1{(x+1)(x+2)}=\tfrac1{x+1}-\tfrac1{x+2}$, hence $\left[\ln\tfrac{x+1}{x+2}\right]_0^1=\ln\tfrac23-\ln\tfrac12=\ln\tfrac43$.
---
**The second.** The degrees are equal, and we divide: $1-\tfrac1{x^2+1}$. The integral is $x-\arctan x+C$.
:::

::: esercizio Trigonometric substitution and area of the circle [medio]
With $x=a\sin t$ calculate $\int_0^a\sqrt{a^2-x^2}\,dx$ and find the area of the circle of radius $a$.
>>> soluzione
**The conversion.** $dx=a\cos t\,dt$, $\sqrt{a^2-x^2}=a\cos t$, limits $0$ and $\tfrac\pi2$.
---
**The integral.** $a^2\int_0^{\pi/2}\cos^2t\,dt=a^2\int_0^{\pi/2}\tfrac{1+\cos2t}2\,dt=\tfrac{\pi a^2}4$.
---
**The circle.** Four quarters: $\pi a^2$.
:::

::: esercizio Reduction formula for the powers of the sine [avanzato]
Let $I_n=\int_0^{\pi/2}\sin^nx\,dx$. Prove by parts that $I_n=\tfrac{n-1}nI_{n-2}$ and calculate $I_4$ and $I_5$.
>>> soluzione
**The parts.** $u=\sin^{n-1}x$, $v'=\sin x$: the boundary term is zero and $I_n=(n-1)\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,dx$.
---
**The equation.** With $\cos^2x=1-\sin^2x$: $I_n=(n-1)(I_{n-2}-I_n)$, from which $nI_n=(n-1)I_{n-2}$.
---
**The values.** $I_0=\tfrac\pi2$, $I_1=1$. $I_4=\tfrac34\cdot\tfrac12\cdot\tfrac\pi2=\tfrac{3\pi}{16}\approx0.589$; $I_5=\tfrac45\cdot\tfrac23=\tfrac8{15}\approx0.533$.
:::

## Did you get it? {#domande}

::: domanda Choice of the method for $\int x^3\ln x\,dx$
For $\int x^3\ln x\,dx$ the first sensible move is:
( ) The substitution $u=x^3$. | There remains $\ln x$, which in $u$ drags a root along.
(x) By parts, with $u=\ln x$. | Differentiated, the logarithm becomes $\tfrac1x$, and a power remains: $\tfrac{x^4}4\ln x-\tfrac{x^4}{16}$.
( ) By parts, with $u=x^3$. | The antiderivative of $\ln x$ would be needed, and the integral gets more complicated.
:::

::: domanda Scale factor in a substitution
With $u=5x+1$, the integral $\int_0^1(5x+1)^3\,dx$ becomes:
( ) $\int_0^1u^3\,du$ | The conversion of $dx$ and that of the limits are missing.
( ) $5\int_1^6u^3\,du$ | $du=5\,dx$, hence $dx=\tfrac15du$: the factor is the other way round.
(x) $\tfrac15\int_1^6u^3\,du$ | Limits $1$ and $6$, and $dx=\tfrac15du$.
:::

::: domanda Integral without an elementary antiderivative
We need $\int_0^1\cos(x^2)\,dx$. What is it best to do?
( ) Conclude that the integral does not exist. | The function is continuous, so the area exists.
(x) Calculate it with strips or with a Taylor expansion. | Both give $0.9045$, with the error under control.
( ) Write $\sin(x^2)$ and divide by $2x$. | The factor $\tfrac1{2x}$ varies and cannot be taken out of the integral: differentiating shows the mistake.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Substitution: the chain rule backwards, with variable, differential and limits changed together.
- By parts: the product rule backwards, choosing as $u$ what simplifies when differentiated.
- Quotients of polynomials are divided and split.
- An antiderivative is checked by differentiating it; if there is none, numerical calculation is enough.
:::

**Before this lesson**: [The fundamental theorem of calculus](unit:integrali-propri-e-impropri-2).

**After this lesson**: [Improper integrals](unit:integrali-propri-e-impropri-4).

**Further reading**: M. Spivak, *Calculus*, chapter 19; P. J. Nahin, *Inside Interesting Integrals*.
