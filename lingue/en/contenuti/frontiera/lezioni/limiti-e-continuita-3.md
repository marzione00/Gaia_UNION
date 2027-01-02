---
unit: limiti-e-continuita-3
titolo: Calculation of limits
sottotitolo: Simplify, compare speeds, replace with something simpler
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Comparison between infinities
For large $x$, which is greater, $x^{100}$ or $2^x$? With $x=10$ the power wins by an enormous margin. With $x=100$ it still wins. Will it win forever?
:::

The rules on limits solve the easy cases. There remain those in which two tendencies oppose each other: a numerator pushing towards zero and a denominator following it, two enormous quantities being subtracted, a base tending to one raised to an exponent that grows. The result depends on which is faster. This lesson puts the tools in order: a few algebraic transformations, four limits to remember, a scale of speeds and a way of replacing complicated functions with simple ones.

## The idea in words {#idea}

::: idea Keep whoever is in command
In a sum, near a point or towards infinity, one term weighs more than all the others. The limit depends on that one. In $3x^2+100x+7$, for large $x$ it is $3x^2$, for small $x$ it is $7$. Calculating a limit almost always means finding which is in command above, which below, and comparing them.
:::

Whoever estimates the weight of a loaded lorry ignores the driver's sandwich. Whoever estimates the weight of the lunch ignores the lorry parked outside. What can be neglected depends on the scale at which we look.

The analogy has two limits.

- The sandwich always weighs little compared with the lorry. In a limit the roles may be exchanged: $x^{100}$ dominates $2^x$ for all $x$ between $2$ and about $996$, and from there on it loses.
- Neglecting is allowed in sums and quotients. If the dominant terms cancel one another, the neglected ones become the protagonists.

## The guided experiment {#esperimento}

::: previsione Order of vanishing of $1-\cos x$
For small $x$, $1-\cos x$ is extremely small. What is the limit of $\tfrac{1-\cos x}{x^2}$ for $x\to0$?
( ) $0$
(x) $\tfrac12$
( ) $1$
( ) $+\infty$
>>> esito
With $x=0.1$ we find $0.4996$. Near zero $\cos x\approx1-\tfrac{x^2}2$: the cosine moves away from $1$ like the square of the angle. Divided by $x$ it would give $0$, divided by $x^3$ it would give infinity. The square is the right exponent, and finding it is the real information.
:::

::: laboratorio funzioni
{"vista":"limite","f":"(1-cos(x))/x^2","x":[-6,6],"y":[-0.1,0.8],"c":0,"L":0.5,"eps":0.1,"scelte":[{"nome":"(1 − cos x)/x²","f":"(1-cos(x))/x^2","x":[-6,6],"y":[-0.1,0.8],"c":0,"L":0.5,"eps":0.1},{"nome":"(eˣ − 1)/x","f":"(exp(x)-1)/x","x":[-3,3],"y":[-0.2,5],"c":0,"L":1,"eps":0.5},{"nome":"ln(1 + x)/x","f":"ln(1+x)/x","x":[-0.9,3],"y":[0,3],"c":0,"L":1,"eps":0.3}]}
---
The three curves have a hole at zero and a clearly recognisable height. Try proposing a limit wrong by one tenth: with which $\varepsilon$ is it unmasked? Which of the three arrives at the limit with zero slope?
:::

A limit wrong by one tenth holds out as long as $\varepsilon$ exceeds $0.1$. The first curve arrives horizontally, so already at a certain distance the value is almost the final one; the other two arrive with slope $\tfrac12$ and $-\tfrac12$, and for the same precision we must come much closer. The limit says where we are going, the slope says how fast.

## The formalism {#formalismo}

::: legge Standard limits
For $x\to0$: $\dfrac{\sin x}x\to1$; $\;\dfrac{1-\cos x}{x^2}\to\dfrac12$; $\;\dfrac{e^x-1}x\to1$; $\;\dfrac{\ln(1+x)}x\to1$. Moreover $\left(1+\tfrac1x\right)^x\to e$ for $x\to+\infty$.
:::

The first, the third and the fourth say the same thing about three different curves: at the origin $\sin x$, $e^x-1$ and $\ln(1+x)$ all have slope $1$, and near zero they merge with the line $y=x$. The number $e$ is chosen precisely so that this happens: with $2^x-1$ the slope would be $\ln2\approx0.69$. Radians are chosen for the same reason. In analysis the natural units are those that make the starting slope equal to one, and all the formulas that follow become shorter. The second limit describes a curve that is horizontal at the origin, and measures how fast it moves away from there.

::: definizione Asymptotic equivalence and little o
$f\sim g$ for $x\to c$ if $\tfrac{f(x)}{g(x)}\to1$: the two functions are **asymptotically equivalent**. $f=o(g)$, read “little-o of $g$”, if $\tfrac{f(x)}{g(x)}\to0$: $f$ is negligible compared with $g$.
:::

In a product or a quotient every factor can be replaced with an equivalent one. The four limits therefore become $\sin x\sim x$, $1-\cos x\sim\tfrac{x^2}2$, $e^x-1\sim x$, $\ln(1+x)\sim x$ for $x\to0$.

The same equivalence also holds after a change of variable. If $u(x)\to0$, then $\sin u(x)\sim u(x)$: hence $\sin(x^2)\sim x^2$, $e^{3x}-1\sim3x$, $\ln\left(1+\tfrac2n\right)\sim\tfrac2n$. All that matters is that the argument goes to zero. This is why it is best to learn the four limits in the form with $u$ and to recognise them inside larger expressions.

::: lettura Replacing the factors
{"w":406,"h":210,"items":[{"t":"line","p":[8,122,126,122],"c":"muted","w":1.4},{"t":"poly","pts":[[47.3,172.0],[49.7,165.8],[52.0,159.5],[54.3,153.2],[56.7,147.0],[59.0,140.8],[61.3,134.5],[63.7,128.2],[66.0,122.0],[68.3,115.7],[70.7,109.5],[73.0,103.2],[75.3,97.0],[77.7,90.8],[80.0,84.5],[82.3,78.2],[84.7,72.0],[87.0,65.8],[89.3,59.5],[91.7,53.3],[94.0,47.0],[96.3,40.7],[98.7,34.5],[101.0,28.2],[103.3,22.0]],"c":"ax","w":1.8,"dash":true,"parte":"a"},{"t":"poly","pts":[[10.0,129.1],[12.3,135.2],[14.7,141.1],[17.0,146.7],[19.3,151.9],[21.7,156.7],[24.0,160.9],[26.3,164.5],[28.7,167.5],[31.0,169.7],[33.3,171.2],[35.7,171.9],[38.0,171.9],[40.3,171.0],[42.7,169.4],[45.0,167.1],[47.3,164.1],[49.7,160.4],[52.0,156.1],[54.3,151.3],[56.7,146.0],[59.0,140.3],[61.3,134.4],[63.7,128.2],[66.0,122.0],[68.3,115.8],[70.7,109.6],[73.0,103.7],[75.3,98.0],[77.7,92.7],[80.0,87.9],[82.3,83.6],[84.7,79.9],[87.0,76.9],[89.3,74.6],[91.7,73.0],[94.0,72.1],[96.3,72.1],[98.7,72.8],[101.0,74.3],[103.3,76.5],[105.7,79.5],[108.0,83.1],[110.3,87.3],[112.7,92.1],[115.0,97.3],[117.3,102.9],[119.7,108.8],[122.0,114.9]],"c":"force","w":3,"parte":"a"},{"t":"circle","p":[66,122,4],"c":"force","parte":"a"},{"t":"text","p":[66,196],"s":"sin 3x ~ 3x","size":14,"c":"force","parte":"a"},{"t":"line","p":[144,122,262,122],"c":"muted","w":1.4},{"t":"poly","pts":[[146.0,162.0],[148.3,160.3],[150.7,158.7],[153.0,157.0],[155.3,155.3],[157.7,153.7],[160.0,152.0],[162.3,150.3],[164.7,148.7],[167.0,147.0],[169.3,145.3],[171.7,143.7],[174.0,142.0],[176.3,140.3],[178.7,138.7],[181.0,137.0],[183.3,135.3],[185.7,133.7],[188.0,132.0],[190.3,130.3],[192.7,128.7],[195.0,127.0],[197.3,125.3],[199.7,123.7],[202.0,122.0],[204.3,120.3],[206.7,118.7],[209.0,117.0],[211.3,115.3],[213.7,113.7],[216.0,112.0],[218.3,110.3],[220.7,108.7],[223.0,107.0],[225.3,105.3],[227.7,103.7],[230.0,102.0],[232.3,100.3],[234.7,98.7],[237.0,97.0],[239.3,95.3],[241.7,93.7],[244.0,92.0],[246.3,90.3],[248.7,88.7],[251.0,87.0],[253.3,85.3],[255.7,83.7],[258.0,82.0]],"c":"ax","w":1.8,"dash":true,"parte":"b"},{"t":"poly","pts":[[146.0,139.3],[148.3,139.1],[150.7,138.8],[153.0,138.5],[155.3,138.2],[157.7,137.9],[160.0,137.5],[162.3,137.1],[164.7,136.7],[167.0,136.3],[169.3,135.8],[171.7,135.2],[174.0,134.6],[176.3,134.0],[178.7,133.3],[181.0,132.6],[183.3,131.7],[185.7,130.8],[188.0,129.9],[190.3,128.8],[192.7,127.7],[195.0,126.4],[197.3,125.1],[199.7,123.6],[202.0,122.0],[204.3,120.3],[206.7,118.4],[209.0,116.3],[211.3,114.1],[213.7,111.7],[216.0,109.0],[218.3,106.2],[220.7,103.0],[223.0,99.7],[225.3,96.0],[227.7,92.0],[230.0,87.6],[232.3,82.9],[234.7,77.8],[237.0,72.2],[239.3,66.1],[241.7,59.5],[244.0,52.4],[246.3,44.6],[248.7,36.1],[251.0,26.9]],"c":"force2","w":3,"parte":"b"},{"t":"circle","p":[202,122,4],"c":"force2","parte":"b"},{"t":"text","p":[202,196],"s":"e²ˣ − 1 ~ 2x","size":14,"c":"force2","parte":"b"},{"t":"line","p":[280,122,398,122],"c":"muted","w":1.4},{"t":"poly","pts":[[293.7,28.0],[296.0,37.6],[298.3,46.7],[300.7,55.3],[303.0,63.4],[305.3,70.9],[307.7,78.0],[310.0,84.5],[312.3,90.5],[314.7,96.0],[317.0,100.9],[319.3,105.3],[321.7,109.2],[324.0,112.6],[326.3,115.5],[328.7,117.8],[331.0,119.7],[333.3,121.0],[335.7,121.7],[338.0,122.0],[340.3,121.7],[342.7,121.0],[345.0,119.7],[347.3,117.8],[349.7,115.5],[352.0,112.6],[354.3,109.2],[356.7,105.3],[359.0,100.9],[361.3,96.0],[363.7,90.5],[366.0,84.5],[368.3,78.0],[370.7,70.9],[373.0,63.4],[375.3,55.3],[377.7,46.7],[380.0,37.6],[382.3,28.0]],"c":"ax","w":1.8,"dash":true,"parte":"c"},{"t":"poly","pts":[[282.0,23.5],[284.3,28.3],[286.7,33.3],[289.0,38.5],[291.3,43.9],[293.7,49.5],[296.0,55.1],[298.3,60.8],[300.7,66.4],[303.0,72.1],[305.3,77.6],[307.7,82.9],[310.0,88.1],[312.3,93.1],[314.7,97.7],[317.0,102.1],[319.3,106.1],[321.7,109.7],[324.0,112.9],[326.3,115.6],[328.7,117.9],[331.0,119.7],[333.3,121.0],[335.7,121.7],[338.0,122.0],[340.3,121.7],[342.7,121.0],[345.0,119.7],[347.3,117.9],[349.7,115.6],[352.0,112.9],[354.3,109.7],[356.7,106.1],[359.0,102.1],[361.3,97.7],[363.7,93.1],[366.0,88.1],[368.3,82.9],[370.7,77.6],[373.0,72.1],[375.3,66.4],[377.7,60.8],[380.0,55.1],[382.3,49.5],[384.7,43.9],[387.0,38.5],[389.3,33.3],[391.7,28.3],[394.0,23.5]],"c":"force3","w":3,"parte":"c"},{"t":"circle","p":[338,122,4],"c":"force3","parte":"c"},{"t":"text","p":[338,196],"s":"1 − cos x ~ x²/2","size":14,"c":"force3","parte":"c"}]}
---
$$\frac{\parte{a}{\sin3x}\cdot\parte{b}{(e^{2x}-1)}}{\parte{c}{1-\cos x}}\;\sim\;\frac{\parte{a}{3x}\cdot\parte{b}{2x}}{\parte{c}{x^2/2}}=12$$

[a] $\sin3x\sim3x$ : near zero the curve and the line merge
[b] $e^{2x}-1\sim2x$ : the same, with slope $2$
[c] $1-\cos x\sim\tfrac{x^2}2$ : here the curve resembles a parabola
:::

::: legge Hierarchy of growth rates
For $x\to+\infty$, with $p>0$ and $a>1$: $\ln x=o(x^p)$ and $x^p=o(a^x)$. For $x\to0^+$: $x^p\ln x\to0$.
:::

| Form | Move |
|---|---|
| $\tfrac00$ with polynomials | factor and simplify |
| $\tfrac00$ with roots | multiply by the sum of the roots |
| $\tfrac00$ with sines, exponentials, logarithms | replace with equivalents |
| $\tfrac\infty\infty$ | divide by the term in command |
| $\infty-\infty$ | factor or reduce to a fraction |
| $1^\infty$, $0^0$, $\infty^0$ | write $f^g=e^{g\ln f}$ and study the exponent |

Before applying a move it is best to make a rough estimate. We substitute a value near the point, for example $x=0.01$ or $x=1000$, and look at the order of magnitude of the result. The estimate proves nothing, and at once uncovers a wrong sign, a forgotten factor, an exponent out of place. Whoever programs can do it in one line; beware of cancellation, however, which for $x$ too small returns meaningless numbers.

The same tools find **asymptotes**. If $f(x)\to L$ for $x\to+\infty$, the line $y=L$ is a horizontal asymptote. If $f(x)-(mx+q)\to0$, the line $y=mx+q$ is a slant asymptote, with $m=\lim\tfrac{f(x)}x$ and $q=\lim\left(f(x)-mx\right)$.

::: approfondimento Big O notation
The “big-O” notation, a close relative of “little-o”, is the language with which computer scientists compare algorithms. $T(n)=O(g(n))$ means that $T(n)\le C\,g(n)$ for some constant $C$ and for all $n$ large enough. We throw away the constants and the minor terms, which depend on the machine and on the programmer, and keep the trend. A sort in $O(n\log n)$ beats one in $O(n^2)$ for large $n$, whatever the computer. “For large $n$” must be taken seriously: for lists of ten elements the quadratic method is often faster, and indeed system libraries switch from one to the other below a certain threshold. The limit says who wins in the end, and is silent about when.
:::

## The proofs {#dimostrazione}

**The cosine.** $\dfrac{1-\cos x}{x^2}=\dfrac{1-\cos^2x}{x^2(1+\cos x)}=\left(\dfrac{\sin x}x\right)^2\dfrac1{1+\cos x}\to1\cdot\dfrac12$. $\square$

**The logarithm and the exponential.** Setting $x=\tfrac1u$, $\dfrac{\ln(1+x)}x=\ln\left(1+\tfrac1u\right)^u\to\ln e=1$, because the logarithm is continuous. For the exponential we set $y=e^x-1$: $\dfrac{e^x-1}x=\dfrac y{\ln(1+y)}\to1$. $\square$

**The exponential beats powers.** For whole $n$ and $a=1+b$ with $b>0$, the expansion of the binomial contains the term $\tfrac{n(n-1)}2b^2$, hence $\tfrac n{a^n}\le\tfrac2{(n-1)b^2}\to0$. For $\tfrac{n^p}{a^n}$ we write $\left(\tfrac n{(a^{1/p})^n}\right)^p$ and apply the previous case. $\square$

## Worked examples {#esempi}

::: esempio Four computation techniques
Calculate $\lim_{x\to2}\tfrac{x^2-5x+6}{x^2-4}$, $\lim_{x\to0}\tfrac{\sqrt{1+x}-1}x$, $\lim_{x\to+\infty}\tfrac{2x^2-x}{5x^2+3}$ and $\lim_{x\to0}\tfrac{x\sin x}{1-\cos x}$.

**Factor.** $\tfrac{(x-2)(x-3)}{(x-2)(x+2)}=\tfrac{x-3}{x+2}\to-\tfrac14$.

**Rationalise.** $\tfrac{x}{x(\sqrt{1+x}+1)}\to\tfrac12$.

**Who is in command.** $\tfrac{2x^2}{5x^2}\to\tfrac25$.

**Equivalents.** $\tfrac{x\cdot x}{x^2/2}\to2$.
:::

::: esempio Continuous compounding
A capital yields $5\%$ a year, compounded $n$ times a year: after a year it is multiplied by $\left(1+\tfrac{0.05}n\right)^n$. What happens for $n\to\infty$?

**The form.** $1^\infty$: we write $e^{n\ln(1+0.05/n)}$.

**The exponent.** $\ln\left(1+\tfrac{0.05}n\right)\sim\tfrac{0.05}n$, hence the exponent tends to $0.05$.

**The result.** $e^{0.05}\approx1.05127$. Every month would give $1.05116$: going to the instant adds one ten-thousandth.
:::

::: esempio Dose-response curve
The response of an organism to a concentration $x$ is often described by $R(x)=\dfrac{R_0\,x^2}{K^2+x^2}$. How does it behave for very low and very high concentrations?

**Low concentrations.** For $x\to0$ below it is $K^2$ that is in command: $R\sim\tfrac{R_0}{K^2}x^2$. Doubling the dose quadruples the response.

**High concentrations.** For $x\to+\infty$ it is $x^2$ above and below: $R\to R_0$, and increasing the dose now changes little.

**The point of passage.** The two behaviours swap around $x=K$, where $R=\tfrac{R_0}2$. Two limits and one value are enough to draw the curve by hand.
:::

::: esempio Oblique asymptote
Find the asymptotes of $f(x)=\sqrt{x^2+4x}$ for $x\to+\infty$.

**The slope.** $\tfrac{f(x)}x=\sqrt{1+\tfrac4x}\to1$.

**The intercept.** $\sqrt{x^2+4x}-x=\tfrac{4x}{\sqrt{x^2+4x}+x}\to2$.

**The asymptote.** $y=x+2$. Whoever had neglected $4x$ inside the root would have found $y=x$: here the dominant terms cancel, and the neglected one decides.
:::

The program looks for when $2^x$ finally exceeds $x^{100}$, by comparing the logarithms.

```python The overtaking
from math import log

for p in (2, 10, 100, 1000):
    low, high = 3.0, 1e6
    while high - low > 1e-6:
        x = (low + high) / 2
        if p * log(x) > x * log(2):
            low = x
        else:
            high = x
    print(f"2^x exceeds x^{p:<4} from x = {high:,.1f}")
>>> uscita
2^x exceeds x^2    from x = 4.0
2^x exceeds x^10   from x = 58.8
2^x exceeds x^100  from x = 996.0
2^x exceeds x^1000 from x = 13,746.8
```

Working with logarithms avoids numbers of three hundred digits and turns the race into a comparison between $p\ln x$ and $x\ln2$.

## Common mistakes {#errori}

::: errore Asymptotic equivalences in a difference
$\tan x-\sin x$, with $\tan x\sim x$ and $\sin x\sim x$, would give $0$. The true value is about $\tfrac{x^3}2$. In differences the equal terms disappear and more precision is needed, which Taylor's formula will give.
:::

::: errore Partial simplification and sign
In $\tfrac{x+\sqrt{x^2+1}}{x}$ for $x\to-\infty$ the root is about $|x|=-x$, and the numerator tends to zero: the limit is $0$. Whoever writes $\sqrt{x^2}=x$ gets $2$, which is the limit on the other side. With negative $x$ the signs must be checked twice.
:::

::: errore Indeterminate form $1^\infty$
$\left(1+\tfrac1n\right)^n\to e$, $\left(1+\tfrac1{n^2}\right)^n\to1$, $\left(1+\tfrac1{\sqrt n}\right)^n\to+\infty$. Base and exponent compete.
:::

These three sequences show why the form is called indeterminate, like the others in the table: knowing the two separate limits, $1$ and $\infty$, leaves open any result between $1$ and infinity.

::: errore Equivalence used at the wrong point
$\sin x\sim x$ holds for $x\to0$. For $x\to\pi$ the sine tends to zero and $x$ tends to $\pi$. Every equivalence carries with it the point at which it is true.
:::

## Exercises {#esercizi}

::: esercizio Limits of rational functions [base]
Calculate $\lim_{x\to3}\tfrac{x^2-9}{x^2-2x-3}$, $\lim_{x\to+\infty}\tfrac{x^3+1}{x^2+x^4}$ and $\lim_{x\to0}\tfrac{e^{4x}-1}{\sin2x}$.
>>> soluzione
**The first.** $\tfrac{(x-3)(x+3)}{(x-3)(x+1)}\to\tfrac64=\tfrac32$.
---
**The others.** $\tfrac{x^3}{x^4}\to0$. $\tfrac{4x}{2x}\to2$.
:::

::: esercizio Ordering by rate of growth [base]
Put in order of growth, for $x\to+\infty$: $\sqrt x$, $1.01^x$, $\ln^5x$, $x^2$, $x\ln x$.
>>> soluzione
**The order.** $\ln^5x$, $\sqrt x$, $x\ln x$, $x^2$, $1.01^x$.
---
**A check.** With $x=1000$ the exponential is about $21\,000$ and $x^2$ a million; with $x=10\,000$ the exponential has forty-four digits.
:::

::: esercizio Indeterminate exponential forms [medio]
Calculate $\lim_{x\to0}(1+3x)^{2/x}$ and $\lim_{x\to0^+}x^x$.
>>> soluzione
**The first.** The exponent $\tfrac2x\ln(1+3x)\sim\tfrac{2\cdot3x}x=6$: the limit is $e^6\approx403.4$.
---
**The second.** $x^x=e^{x\ln x}$ and $x\ln x\to0$: the limit is $1$.
:::

::: esercizio Determination of a parameter [medio]
For which $a$ do we have $\lim_{x\to0}\dfrac{\ln(1+ax)-\sin x}{x}=3$? Why is replacing with equivalents allowed here?
>>> soluzione
**Separate.** $\dfrac{\ln(1+ax)}x-\dfrac{\sin x}x\to a-1$.
---
**The value.** $a=4$.
---
**The reason.** The two limits exist separately, and the rule for the difference applies. With $a=1$ we would get $0$, and to know how fast we would need one more term.
:::

::: esercizio Infinitesimals of higher order [avanzato]
Calculate $\lim_{x\to0}\dfrac{\tan x-\sin x}{x^3}$ and $\lim_{x\to+\infty}\left(\sqrt[3]{x^3+6x^2}-x\right)$.
>>> soluzione
**The first, factor.** $\tan x-\sin x=\sin x\left(\dfrac1{\cos x}-1\right)=\dfrac{\sin x(1-\cos x)}{\cos x}$.
---
**Equivalents in the factors.** $\dfrac{x\cdot x^2/2}{x^3}\to\dfrac12$: now the replacement is allowed, because we are working with a product.
---
**The second.** $x\left(\sqrt[3]{1+\tfrac6x}-1\right)$. From $(1+u)^{1/3}=e^{\frac13\ln(1+u)}$ we have $(1+u)^{1/3}-1\sim\tfrac u3$, hence $x\cdot\tfrac{6}{3x}=2$.
:::

## Did you get it? {#domande}

::: domanda Dominant terms of a quotient
$\lim_{x\to+\infty}\dfrac{x+\sin x}{2x+\ln x}$ is:
( ) Missing, because the sine oscillates. | It oscillates between $-1$ and $1$, and divided by $x$ it vanishes.
(x) $\tfrac12$ | Above $x$ is in command, below $2x$.
( ) $+\infty$ | Numerator and denominator grow at the same speed.
:::

::: domanda Illegitimate substitution of an equivalent
For $\lim_{x\to0}\tfrac{e^x-1-x}{x^2}$ someone replaces $e^x-1$ with $x$ and obtains $0$. What is wrong?
( ) $e^x-1\sim x$ is false. | It is true; it is used in the wrong place.
( ) The denominator should have been simplified first. | The denominator is already simple.
(x) The equivalent is used in a difference that cancels everything. | The neglected part remains, about $\tfrac{x^2}2$: the limit is $\tfrac12$.
:::

::: domanda Comparison of logarithm and root
What is $\lim_{x\to+\infty}\dfrac{\ln x}{\sqrt x}$?
(x) $0$ | Every positive power, even with a tiny exponent, beats the logarithm.
( ) $+\infty$ | The logarithm grows without bound, and the root grows faster.
( ) $1$ | The same speed would be needed.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Recognise the form, then choose the move.
- Near zero: $\sin x\sim x$, $e^x-1\sim x$, $\ln(1+x)\sim x$, $1-\cos x\sim\tfrac{x^2}2$.
- At infinity: logarithms, then powers, then exponentials.
- Equivalents are replaced in products; in differences they may cancel what matters.
:::

**Before this lesson**: [Epsilon, delta and continuity](unit:limiti-e-continuita-2).

**After this lesson**: [The intermediate value and Weierstrass theorems](unit:limiti-e-continuita-4).

**Further reading**: G. H. Hardy, *A Course of Pure Mathematics*, chapter IV; J. Stewart, *Calculus*, chapter 2.
