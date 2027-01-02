---
unit: limiti-e-continuita-4
titolo: The intermediate value and Weierstrass theorems
sottotitolo: What continuity ensures before a single calculation, and what happens where it is missing
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Balance of a four-legged table
A square table with four equal legs wobbles on an uneven floor. Before looking for a piece of card, try turning it. Within a quarter of a turn there is always a position in which all the legs touch the ground. How can we be certain without knowing the floor?
:::

The answer lies in a theorem that can be summed up like this: a quantity that varies continuously and goes from negative to positive vanishes along the way. The floor can have any shape, provided it has no steps. The theorems of this lesson all have this character: they guarantee that something **exists**. For those who design algorithms they are precious, because looking for a solution makes sense only if there is one. And for each we shall see what breaks when continuity is missing.

## The idea in words {#idea}

::: idea To change bank you must cross the river
Whoever starts from the left bank, arrives on the right one and walks without jumps, sooner or later is in the middle of the water. Knowing when requires a calculation; knowing that it happens, only the continuity of the walk.
:::

Whoever climbs a mountain one day and descends the next along the same path, starting at the same time, passes a certain point at the same time on both days. It is enough to imagine the two walks on the same day, with two people: they must meet.

The analogy has two limits.

- We are speaking of a single quantity that changes sign. For two quantities together the argument must be redone in another way: in the plane we can go from one side of a point to the other by walking around it.
- The walk takes place on the real line. Among fractions alone we go from $x^2<2$ to $x^2>2$ without ever touching $x^2=2$: completeness is needed.

## The guided experiment {#esperimento}

::: previsione Equal temperatures at antipodal points
Along the equator, at this instant, are there two diametrically opposite points with the same temperature?
( ) It is possible, by coincidence.
(x) Yes, always.
( ) Only at the equinoxes.
( ) No: on one side it is day and on the other night.
>>> esito
Let $d$ be the difference between the temperature at a point and that at the opposite point. Going half way round the two points swap, and $d$ changes sign. Varying continuously, $d$ passes through zero. The argument holds for any continuous quantity: pressure, humidity, altitude.
:::

::: laboratorio funzioni
{"vista":"studio","f":"x^3-x-1","x":[-2,2],"c":1,"scelte":[{"nome":"x³ − x − 1","f":"x^3-x-1","x":[-2,2],"c":1},{"nome":"cos x − x","f":"cos(x)-x","x":[-2,2],"c":0},{"nome":"eˣ − 3x","f":"exp(x)-3*x","x":[-1,2.2],"c":0}]}
---
Move the point and read the value of $f$. Between which two nearby values of $x$ does the sign change? For the third function count how many times it crosses zero, and find intervals that isolate each solution.
:::

The first changes sign once, between $1.3$ and $1.35$. The second once, near $0.74$. The third is $1$ at $0$, is negative at $1$ and positive again at $2$: two changes of sign, two solutions, $0.62$ and $1.51$. Looking only at the ends, $0$ and $2$, both positive, the two solutions would go unnoticed. The theorem guarantees a solution where the sign changes, and is silent where it stays the same.

## The formalism {#formalismo}

::: legge Zero theorem
If $f$ is continuous on $[a,b]$ and $f(a)$, $f(b)$ have opposite signs, there is $c$ between $a$ and $b$ with $f(c)=0$. More generally $f$ takes all the values between $f(a)$ and $f(b)$.
:::

::: legge Weierstrass's theorem
A function continuous on a closed and bounded interval has a maximum and a minimum.
:::

::: lettura A changing sign
{"w":412,"h":232,"items":[{"t":"line","p":[24,132,392,132],"c":"muted","w":1.6},{"t":"poly","pts":[[44.0,216.0],[50.6,209.4],[57.2,203.2],[63.9,197.3],[70.5,191.8],[77.1,186.7],[83.8,181.9],[90.4,177.5],[97.0,173.4],[103.6,169.6],[110.2,166.1],[116.9,162.9],[123.5,159.9],[130.1,157.2],[136.8,154.7],[143.4,152.3],[150.0,150.2],[156.6,148.1],[163.2,146.2],[169.9,144.5],[176.5,142.8],[183.1,141.2],[189.8,139.6],[196.4,138.1],[203.0,136.5],[209.6,135.0],[216.2,133.4],[222.9,131.8],[229.5,130.1],[236.1,128.2],[242.8,126.3],[249.4,124.2],[256.0,122.0],[262.6,119.6],[269.2,116.9],[275.9,114.1],[282.5,111.0],[289.1,107.6],[295.8,103.9],[302.4,99.9],[309.0,95.6],[315.6,90.9],[322.2,85.8],[328.9,80.3],[335.5,74.4],[342.1,68.1],[348.8,61.2],[355.4,53.9],[362.0,46.0]],"c":"ax","w":3},{"t":"line","p":[44,132,44,216.0],"c":"force","w":2,"dash":true,"parte":"a"},{"t":"circle","p":[44,216.0,6],"c":"force","parte":"a"},{"t":"text","p":[44,122],"s":"a","size":18,"i":true,"c":"force","parte":"a"},{"t":"text","p":[58,222.0],"s":"f(a) < 0","size":15,"c":"force","a":"start","parte":"a"},{"t":"line","p":[362,132,362,46.0],"c":"force2","w":2,"dash":true,"parte":"b"},{"t":"circle","p":[362,46.0,6],"c":"force2","parte":"b"},{"t":"text","p":[362,152],"s":"b","size":18,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[348,48.0],"s":"f(b) > 0","size":15,"c":"force2","a":"end","parte":"b"},{"t":"circle","p":[221.6,132,6],"c":"accent","parte":"c"},{"t":"text","p":[221.6,156],"s":"c","size":18,"i":true,"c":"accent","parte":"c"}]}
---
$$\parte{a}{f(a)<0}\;,\quad\parte{b}{f(b)>0}\;\;\Longrightarrow\;\;\text{there is }\parte{c}{c}\;:\;f(c)=0$$

[a] $f(a)<0$ : we start below the axis
[b] $f(b)>0$ : we arrive above, without lifting the pencil
[c] $c$ : at least one crossing: there might be three, or five
:::

Every assumption is necessary, and the table shows what is lost.

| Assumption removed | Example | What happens |
|---|---|---|
| continuity, for zeros | $\operatorname{sgn}x+\tfrac12$ on $[-1,1]$ | it changes sign without vanishing |
| closed interval | $x$ on $(0,1)$ | maximum and minimum are missing |
| bounded interval | $\arctan x$ on $\mathbb R$ | supremum $\tfrac\pi2$, never reached |
| continuity, for the maximum | $x-\lfloor x\rfloor$ on $[0,1]$ | it approaches $1$ and drops back to $0$ |

From the zero theorem follows a result on fixed points: a continuous function from $[a,b]$ to $[a,b]$ has at least one. It is enough to apply the theorem to $g(x)=f(x)-x$, which is positive or zero at $a$ and negative or zero at $b$. Contractions had a single one and a method for finding it; here we know only that it is there.

::: approfondimento Buridan's paradox
Continuity also has an awkward side. A device must decide between two outputs, $0$ and $1$, on the basis of an input that varies continuously, and must do so within a fixed time. If its state after that time depends continuously on the input, and for low inputs it is $0$, for high inputs $1$, then there is an input for which it is $\tfrac12$: the device is still undecided. Electronic engineers know the phenomenon by the name of metastability, and meet it every time a signal arrives at the instant when a circuit is reading it. Eliminating it is impossible. It can be made rare, by waiting a little longer: the probability of remaining undecided halves with every short wait. It is the modern version of Buridan's donkey, standing still between two identical heaps of hay.
:::

## The proofs {#dimostrazione}

**The zero theorem.** We divide $[a,b]$ in half and keep the half in which the signs at the ends are opposite; if at the midpoint $f$ is zero we are done. We obtain nested intervals $[a_n,b_n]$, tightening on a point $c$, with $f(a_n)\le0\le f(b_n)$. By continuity $f(a_n)\to f(c)$ and $f(b_n)\to f(c)$, hence $f(c)\le0\le f(c)$. $\square$

**Weierstrass.** Let $M=\sup f$, for now possibly infinite, and choose points $x_n$ with $f(x_n)\to M$. By Bolzano-Weierstrass a subsequence tends to a point $c$, which lies in $[a,b]$ because the interval is closed. By continuity the values tend to $f(c)$. Hence $M=f(c)$: it is finite and it is reached. $\square$

**The table.** Keep two opposite legs on the ground, and let $h(\theta)$ be the height of the other two above the floor, counted with sign, when the table is turned by $\theta$. After a quarter of a turn the pairs swap roles and the sign is reversed. If the floor is continuous and not too steep, $h$ varies continuously, and somewhere it is zero. $\square$

## Worked examples {#esempi}

::: esempio Isolation of the solutions of an equation
How many solutions does $e^x=3x$ have, and where are they?

**The signs.** $f(x)=e^x-3x$: $f(0)=1$, $f(1)\approx-0.28$, $f(2)\approx1.39$.

**At least two.** One between $0$ and $1$, one between $1$ and $2$.

**At most two.** $e^x$ is a curve that always bends upwards, and a line cuts it in at most two points. Bisection gives $0.6191$ and $1.5121$.
:::

::: esempio Bisection of an area
A cake has an irregular shape. Is there always a straight vertical cut that divides it into two parts of equal area? And in any direction?

**The varying quantity.** $A(x)$, the area to the left of the cut at $x$: it goes from $0$ to the total area $T$.

**Continuity.** Moving the cut by $\delta$, the area changes by at most $\delta$ times the height of the cake.

**The conclusion.** For some $x$ it is $\tfrac T2$. The same in every direction, and with one more argument two cakes can be halved with a single cut.
:::

::: esempio Effects of a discontinuous threshold
A benefit of $1000$ euros is due to those who earn up to $20\,000$ euros. What happens near the threshold, and how is it corrected?

**The jump.** Whoever earns $20\,001$ euros has $999$ less than someone who earns $20\,000$: the final income is discontinuous and, crossing the threshold, it drops.

**The correction.** The benefit is reduced gradually, for example $0.25$ euros for every euro beyond the threshold: it vanishes at $24\,000$.

**The result.** The final income becomes continuous and increasing: earning more always pays.
:::

The program looks for all the changes of sign on a grid and refines each with bisection.

```python Finding zeros with a grid
from math import exp, sin

def zeros(f, a, b, n):
    found = []
    h = (b - a) / n
    for k in range(n):
        s, d = a + k * h, a + (k + 1) * h
        if f(s) * f(d) < 0:
            for _ in range(60):
                m = (s + d) / 2
                if f(s) * f(m) <= 0:
                    d = m
                else:
                    s = m
            found.append(round((s + d) / 2, 4))
    return found

print("e^x = 3x:", zeros(lambda x: exp(x) - 3 * x, -1, 3, 10))
g = lambda x: sin(x) - x / 10
for n in (3, 10, 40):
    print(f"sin x = x/10, n = {n:2}:", zeros(g, 0.5, 10, n))
>>> uscita
e^x = 3x: [0.6191, 1.5121]
sin x = x/10, n =  3: [2.8523]
sin x = x/10, n = 10: [2.8523, 7.0682, 8.4232]
sin x = x/10, n = 40: [2.8523, 7.0682, 8.4232]
```

With a grid that is too coarse two nearby solutions hide each other. No grid guarantees that all of them have been found: for that a study of the function is needed, with the derivatives of the next station.

## Common mistakes {#errori}

::: errore Equal signs and absence of zeros
$x^2-1$ is positive at $-2$ and at $2$, and vanishes twice. The theorem works in one direction only.
:::

::: errore Theorem applied to a discontinuous function
$\tfrac1x$ is negative at $-1$ and positive at $1$, and has no zeros. Bisection would stop near $0$ announcing a false solution: it is best to check that $|f|$ is small.
:::

::: errore Maximum on a non-compact domain
On an open or unbounded interval existence must be checked. An optimisation program chasing $\arctan x$ runs to the right forever.
:::

## Exercises {#esercizi}

::: esercizio Existence of a zero and bisection steps [base]
Prove that $x^5+x-3$ has a zero between $1$ and $2$. How many bisection steps are needed for three decimals?
>>> soluzione
**The signs.** $1+1-3=-1$ and $32+2-3=31$; the polynomial is continuous.
---
**The steps.** $2^{-n}<0.0005$ gives $n=11$.
:::

::: esercizio Existence of maximum and minimum [base]
Which functions have a maximum on the given interval? $x^2$ on $[-1,2]$; $\tfrac1x$ on $(0,1]$; $x^2$ on $(-1,2)$; $\sin x$ on $\mathbb R$.
>>> soluzione
**Yes.** The first, $4$ at $x=2$. The last, $1$, infinitely often: the assumptions are missing and the maximum is there all the same.
---
**No.** $\tfrac1x$ is unbounded. $x^2$ on $(-1,2)$ approaches $4$ without reaching it.
:::

::: esercizio Zeros of polynomials of odd degree [medio]
Prove that every real polynomial of odd degree has at least one real zero. Why is it false for even degree?
>>> soluzione
**The ends.** $a_nx^n$ with $n$ odd is in command: the limits at $+\infty$ and at $-\infty$ are infinities of opposite sign.
---
**The theorem.** Hence there are $a$ and $b$ with opposite signs, and between them a zero.
---
**Even degree.** The two infinities have the same sign: $x^2+1$ stays above the axis.
:::

::: esercizio Universal chord applied to a run [medio]
A runner covers $24$ km in two hours. Prove that there is an exact hour of running in which exactly $12$ km were covered.
>>> soluzione
**The function.** $g(t)=s(t+1)-s(t)$, for $t$ between $0$ and $1$: the distance covered in the hour starting at $t$.
---
**The ends.** $g(0)+g(1)=s(2)-s(0)=24$. If $g(0)$ is different from $12$, one of the two values is below $12$ and the other above.
---
**The conclusion.** $g$ is continuous, hence it is $12$ at some instant.
:::

::: esercizio Monotonicity of a continuous injective function [avanzato]
$f$ is continuous and injective on $[a,b]$. Prove that it is strictly monotonic, and that the inverse is continuous.
>>> soluzione
**Monotonic.** Let $f(a)<f(b)$. If for some $x<y$ we had $f(x)>f(y)$, we would find three points with the middle value higher or lower than the other two. An intermediate height would then be taken twice, against injectivity.
---
**Inverse.** Let $y_n\to y$ with $y_n=f(x_n)$, $y=f(x)$. If $x_n$ stayed away from $x$, a subsequence would tend to some $z\neq x$.
---
**The contradiction.** By continuity $f(z)=\lim y_n=y=f(x)$, against injectivity. Hence $x_n\to x$.
---
**The use.** In this way we know that roots, logarithms and the arctangent are continuous, being inverses of continuous functions.
:::

## Did you get it? {#domande}

::: domanda Conclusions from a change of sign
$f$ is continuous, $f(0)=3$ and $f(5)=-1$. Which statement is certain?
( ) $f$ has a single zero between $0$ and $5$. | It has at least one; there can be three, or infinitely many.
( ) $f$ is decreasing. | It can go up and down many times.
(x) $f$ takes the value $2$ somewhere. | $2$ lies between $-1$ and $3$.
:::

::: domanda Absence of a maximum on an open interval
Why does $f(x)=x$ on $(0,1)$ have no maximum?
(x) The end $1$ is excluded from the interval. | The values approach $1$ and no point achieves it.
( ) It is unbounded. | It lies entirely between $0$ and $1$.
( ) It is discontinuous. | It is continuous: what is missing is the assumption on the interval.
:::

::: domanda Bisection applied to a function with an asymptote
Bisection returns $x=1.5708$ for the function $\tan x$ between $1$ and $2$. Is it a zero?
( ) Yes, because the sign changes. | It changes through an asymptote: continuity is missing.
(x) No: at $\tfrac\pi2$ the function blows up. | The sign changes by passing through infinity, and $|\tan x|$ near that point is enormous.
( ) Yes, up to rounding. | Approaching that point $|\tan x|$ grows instead of shrinking.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Continuous and with opposite signs at the ends: at least one zero, and bisection finds it.
- Continuous on a closed and bounded interval: maximum and minimum exist.
- With one assumption removed, the guarantee falls.
- Near a jump a tiny error changes the decision.
:::

**Before this lesson**: [Calculation of limits](unit:limiti-e-continuita-3).

**After this lesson**: [The derivative at a point](unit:derivate-e-studio-di-funzione-1).

**Further reading**: R. Courant and H. Robbins, *What Is Mathematics?*, chapter 6; M. Spivak, *Calculus*, chapters 7 and 8.
