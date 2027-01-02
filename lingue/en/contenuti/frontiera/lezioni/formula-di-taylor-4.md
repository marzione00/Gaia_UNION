---
unit: formula-di-taylor-4
titolo: Numerical derivatives and rounding errors
sottotitolo: Small oscillations, horizons, and the step below which a calculation gets worse
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Optimal step of the difference quotient
To differentiate the sine with a program we calculate $\tfrac{\sin(1+h)-\sin1}h$ with smaller and smaller $h$. With $h=10^{-4}$ the error is $4\cdot10^{-5}$, with $h=10^{-8}$ it is $3\cdot10^{-9}$. With $h=10^{-12}$ it goes back up to $4\cdot10^{-5}$. Why does getting closer to the limit make the result worse, and which is the best step?
:::

Taylor's formula gives half of the answer, the arithmetic of the computer the other half. It is an example of how expansions are used every day: to know how wrong a method is, to choose a better one for the same effort, to replace a complicated law with a simple one in the zone of interest. In this lesson we see them at work in numerical calculation, in physics and even at the seaside.

## The idea in words {#idea}

::: idea Two errors pulling in opposite directions
A large step is wrong because the curve bends. A small step is wrong because it subtracts two almost equal numbers, and what remains is made of the last digits, the least certain ones. The best step is where the two errors balance.
:::

It is like measuring the thickness of a sheet with a ruler. A single sheet is too thin for the marks. A pile of a thousand gives a good measure, provided the sheets are all alike; if they change along the pile, the average describes a sheet that does not exist. We choose a pile high enough to be read well and low enough to be uniform.

The analogy has two limits.

- The ruler has a fixed mark. A computer keeps about sixteen significant digits, so its error is proportional to the size of the numbers it handles.
- With the sheets the compromise is the only road. With formulas we can change method, and a cleverer subtraction reduces the first error without touching the second.

## The guided experiment {#esperimento}

::: previsione Central difference
Instead of $\tfrac{f(x+h)-f(x)}h$ we use $\tfrac{f(x+h)-f(x-h)}{2h}$. For $f=\sin$ at $1$ with $h=0.1$ the first is wrong by $0.043$. And the second?
( ) by about $0.021$, half
( ) by about $0.01$
(x) by about $0.0009$
( ) the error is zero
>>> esito
In the expansions of $f(x+h)$ and $f(x-h)$ the terms in $h^2$ are equal and vanish in the difference. The error goes from $\tfrac h2|f''|$ to $\tfrac{h^2}6|f'''|$: from $0.043$ to $0.0009$, with the same number of evaluations.
:::

::: laboratorio funzioni
{"vista":"tangente","f":"sin(x)","x":[-1,3],"c":1,"h":0.5,"tangente":true,"scelte":[{"nome":"sin x","f":"sin(x)","x":[-1,3],"c":1,"h":0.5},{"nome":"eˣ","f":"exp(x)","x":[-1,2],"c":0,"h":0.5},{"nome":"x²","f":"x^2","x":[-1,3],"c":1,"h":0.5}]}
---
Read “difference between the two” with $h$ near $0.5$, $0.1$ and $0.01$. By how much is it reduced when $h$ is divided by ten? Compare with $\tfrac h2f''(c)$, which for $\sin x$ at $1$ is $-0.42\,h$ and for $x^2$ exactly $h$.
:::

The error of the secant follows $h$ to the first power: ten times closer, ten times less error. For the parabola the rule is exact, because the derivatives after the second are zero. The laboratory stops at $h=10^{-3}$, before rounding makes itself felt; the program further on goes all the way down.

## The formalism {#formalismo}

::: definizione Truncation and rounding error
The **truncation** error comes from the Taylor terms left out by a method. The **rounding** error comes from the digits the machine discards: every value $f(x)$ carries a relative error of up to about $\varepsilon\approx10^{-16}$. A method has **order** $p$ if the truncation is proportional to $h^p$.
:::

::: lettura The step that pays
{"w":412,"h":236,"items":[{"t":"line","p":[54,210.2,376.4,210.2],"c":"muted","w":1.4},{"t":"line","p":[54,210.2,54,54.2],"c":"muted","w":1.4},{"t":"poly","pts":[[64.4,102.3],[69.4,104.8],[74.5,107.3],[79.5,109.8],[84.5,112.4],[89.5,114.9],[94.6,117.4],[99.6,119.9],[104.6,122.4],[109.6,124.9],[114.7,127.4],[119.7,129.9],[124.7,132.5],[129.7,135.0],[134.8,137.5],[139.8,140.0],[144.8,142.5],[149.9,145.0],[154.9,147.5],[159.9,150.0],[164.9,152.5],[170.0,155.0],[175.0,157.3],[180.0,159.4],[185.0,161.1],[190.1,162.0],[195.1,161.8],[200.1,160.7],[205.1,158.8],[210.2,156.6],[215.2,154.2],[220.2,151.8],[225.3,149.3],[230.3,146.8],[235.3,144.2],[240.3,141.7],[245.4,139.2],[250.4,136.7],[255.4,134.2],[260.4,131.7],[265.5,129.2],[270.5,126.7],[275.5,124.1],[280.5,121.6],[285.6,119.1],[290.6,116.6],[295.6,114.1],[300.7,111.6],[305.7,109.1],[310.7,106.5],[315.7,104.0],[320.8,101.5],[325.8,99.0],[330.8,96.5],[335.8,94.0],[340.9,91.5],[345.9,89.0],[350.9,86.4],[355.9,83.9],[361.0,81.4],[366.0,78.9]],"c":"ax","w":3},{"t":"line","p":[116.4,203.7,366,78.9],"c":"force","w":2.4,"dash":true,"parte":"t"},{"t":"line","p":[64.4,102.3,267.2,203.7],"c":"force2","w":2.4,"dash":true,"parte":"a"},{"t":"line","p":[191.8,210.2,191.8,162.1],"c":"accent","w":1.8,"dash":true,"parte":"m"},{"t":"circle","p":[191.8,162.1,5.5],"c":"accent","parte":"m"},{"t":"text","p":[371.2,134.8],"s":"truncation","size":15,"c":"force","a":"end","parte":"t"},{"t":"text","p":[100.8,100.2],"s":"rounding","size":15,"c":"force2","a":"start","parte":"a"},{"t":"text","p":[62,60.2],"s":"error","size":14.5,"c":"muted","a":"start"},{"t":"text","p":[80,230.2],"s":"10⁻¹²","size":14,"c":"muted"},{"t":"text","p":[184,230.2],"s":"10⁻⁸","size":14,"c":"muted"},{"t":"text","p":[288,230.2],"s":"10⁻⁴","size":14,"c":"muted"},{"t":"text","p":[360.8,230.2],"s":"step h","size":14.5,"c":"muted"}]}
---
$$\text{error}\;\approx\;\parte{t}{\frac h2|f''|}\;+\;\parte{a}{\frac{2\varepsilon}h|f|}\qquad\parte{m}{h\approx\sqrt\varepsilon}$$

[t] $\tfrac h2|f''|$ : truncation: it falls as the step shortens
[a] $\tfrac{2\varepsilon}h|f|$ : rounding: divided by a tiny step it becomes enormous
[m] $h\approx\sqrt\varepsilon$ : the bottom of the valley, around $10^{-8}$
:::

With the same reasoning we judge every finite difference formula.

| Formula | Truncation | Best step |
|---|---|---|
| $\tfrac{f(x+h)-f(x)}h$ | $\tfrac h2f''$ | about $10^{-8}$ |
| $\tfrac{f(x+h)-f(x-h)}{2h}$ | $\tfrac{h^2}6f'''$ | about $10^{-5}$ |
| $\tfrac{f(x+h)-2f(x)+f(x-h)}{h^2}$ | $\tfrac{h^2}{12}f^{(4)}$ | about $10^{-4}$ |

The last one approximates the second derivative and is the brick with which waves, heat and vibrations are simulated.

In physics the second order has a name of its own: **harmonic oscillator**. If a potential energy $V(x)$ has a minimum at $x_0$, the linear term is zero and $V(x)\approx V(x_0)+\tfrac12V''(x_0)(x-x_0)^2$. It is the energy of a spring with constant $k=V''(x_0)$. A pendulum, a string, a bridge, two bound atoms: near equilibrium they are all springs, whatever the exact law. This is why the same equation returns in every chapter of physics, and why the pendulum measures time: as long as the arc is small, the period depends only on the length and on gravity.

::: approfondimento Numerical cancellation
Asking a computer for $\tfrac{1-\cos x}{x^2}$ with $x=10^{-8}$ gives zero, while the right value is $\tfrac12$. The cosine differs from $1$ by $5\cdot10^{-17}$, less than the smallest representable difference, and is rounded to exactly $1$. The useful digits die in the subtraction: it is **cancellation**. The remedy is to rewrite the same quantity in a form without subtractions, $\tfrac{2\sin^2(x/2)}{x^2}$, which gives $0.5$. For the same reason libraries offer a special function for $e^x-1$ and one for $\ln(1+x)$: near zero they use the expansion and skip the subtraction. Two formulas that are equal for a mathematician can be very different for a machine.
:::

## The proofs {#dimostrazione}

**The central difference.** $f(x\pm h)=f(x)\pm hf'(x)+\tfrac{h^2}2f''(x)\pm\tfrac{h^3}6f'''(x)+o(h^3)$. Subtracting, the terms without a double sign cancel: $f(x+h)-f(x-h)=2hf'(x)+\tfrac{h^3}3f'''(x)+o(h^3)$. Divide by $2h$. $\square$

**The best step.** The total error is at most $e(h)=\tfrac{A}2h+\tfrac{2B\varepsilon}h$, with $A=|f''|$ and $B=|f|$. $e'(h)=\tfrac A2-\tfrac{2B\varepsilon}{h^2}=0$ gives $h=2\sqrt{\tfrac{B\varepsilon}A}$: if $A$ and $B$ are similar, it is of the order of $\sqrt\varepsilon=10^{-8}$, and the minimum error has the same size. Half of the sixteen digits is the price of the derivative. $\square$

## Worked examples {#esempi}

::: esempio Distance to the horizon
From a height $h$ above the sea, how far away is the horizon? The radius of the Earth is $R=6371$ km.

**The exact formula.** The line of sight is tangent to the sphere: $d=\sqrt{(R+h)^2-R^2}=\sqrt{2Rh+h^2}$.

**The expansion.** $d=\sqrt{2Rh}\,\sqrt{1+\tfrac h{2R}}\approx\sqrt{2Rh}\left(1+\tfrac h{4R}\right)$: the second factor is one to within a millionth, for a person standing.

**The numbers.** With the eyes at $1.7$ m, $4.7$ km. From a lighthouse of $100$ m, $36$ km. From an aeroplane at $10$ km, $357$ km, and the correction is only $140$ metres.
:::

::: esempio Harmonic approximation of a potential
Two argon atoms at distance $r$ have energy $V(r)=4\left(\tfrac1{r^{12}}-\tfrac1{r^6}\right)$, in suitable units. Which spring describes them near equilibrium?

**The equilibrium.** $V'(r)=4\left(-\tfrac{12}{r^{13}}+\tfrac6{r^7}\right)=0$ gives $r_0^6=2$, $r_0\approx1.122$, with $V(r_0)=-1$.

**The constant.** $V''(r)=4\left(\tfrac{156}{r^{14}}-\tfrac{42}{r^8}\right)$; at $r_0$ it is $\tfrac{72}{\sqrt[3]2}\approx57.1$.

**How far it holds.** Stretching the bond by $2\%$ the true energy is $-0.987$, that of the spring $-0.986$. At $5\%$ they are $-0.936$ and $-0.910$: atoms let themselves be pulled apart more willingly than a spring, and this is why solids, when heated, expand.
:::

The program measures the two errors as the step goes down.

```python The valley of the error
from math import cos, sin

print("     h      forward    central")
for k in (1, 2, 4, 5, 6, 8, 10, 12):
    h = 10.0 ** -k
    forward = (sin(1 + h) - sin(1)) / h
    central = (sin(1 + h) - sin(1 - h)) / (2 * h)
    print(f"1e-{k:02}  {abs(forward - cos(1)):10.0e} {abs(central - cos(1)):10.0e}")
>>> uscita
     h      forward    central
1e-01       4e-02      9e-04
1e-02       4e-03      9e-06
1e-04       4e-05      9e-10
1e-05       4e-06      1e-11
1e-06       4e-07      3e-11
1e-08       3e-09      3e-09
1e-10       6e-08      6e-08
1e-12       4e-05      1e-05
```

The central difference reaches its bottom at $h=10^{-5}$ with eleven good digits; the forward one reaches its own at $h=10^{-8}$, with eight. Beyond the bottom the two methods lose ground together, and no formula can give back the digits that the subtraction has already erased.

## Common mistakes {#errori}

::: errore Indefinite reduction of the step
In mathematics the limit is for $h\to0$; in a computer the rounding error grows like $\tfrac1h$. The step is chosen, and is usually between $10^{-5}$ and $10^{-8}$.
:::

::: errore Approximation used outside its domain
$\sin\theta\approx\theta$ holds for a pendulum swinging by ten degrees. For a fairground ride reaching ninety the true period is $18\%$ longer.
:::

::: errore Confusion between order and accuracy
A method of order $2$ beats one of order $1$ when $h$ is small. With a large step, on a function that oscillates quickly, it can be more wrong.
:::

## Exercises {#esercizi}

::: esercizio Central difference for the logarithm [base]
With $\ln2.1=0.741937$ and $\ln1.9=0.641854$ estimate the derivative of the logarithm at $2$. Predict the error with the table.
>>> soluzione
**The estimate.** $\tfrac{0.741937-0.641854}{0.2}=0.500415$.
---
**The predicted error.** $f'''=\tfrac2{x^3}=\tfrac14$, hence $\tfrac{0.01}6\cdot\tfrac14=0.000417$. The true value is $\tfrac12$: it agrees.
:::

::: esercizio Rule of seventy [base]
A capital grows by $r\%$ a year. Use $\ln(1+x)\approx x$ to show that it doubles in about $\tfrac{70}r$ years. How wrong is the rule at $2\%$ and at $10\%$?
>>> soluzione
**The equation.** $\left(1+\tfrac r{100}\right)^n=2$ gives $n=\tfrac{\ln2}{\ln(1+r/100)}\approx\tfrac{0.693}{r/100}=\tfrac{69.3}r$.
---
**The comparisons.** At $2\%$: $35$ against $35.0$. At $10\%$: $7$ against $7.27$, because $\ln1.1=0.0953$ is smaller than $0.1$.
:::

::: esercizio Acceleration from measured positions [medio]
A car is filmed every half second: positions $10.0$, $16.2$, $23.4$ metres. Estimate speed and acceleration at the central instant. If every position has an uncertainty of $5$ cm, how reliable is the acceleration?
>>> soluzione
**The speed.** $\tfrac{23.4-10.0}{1}=13.4$ m/s.
---
**The acceleration.** $\tfrac{23.4-32.4+10.0}{0.25}=4.0$ m/s².
---
**The uncertainty.** In the worst case the numerator is wrong by $4\cdot0.05=0.2$ m, and the acceleration by $0.8$ m/s². For the speed the error is at most $0.1$ m/s. Differentiating twice amplifies the noise of the data.
:::

::: esercizio Rewriting a difference of roots [medio]
For large $x$ the quantity $\sqrt{x+1}-\sqrt x$ loses digits. Rewrite it without subtractions and find how it goes to zero.
>>> soluzione
**The safe form.** Multiplying and dividing by the sum: $\tfrac1{\sqrt{x+1}+\sqrt x}$.
---
**The expansion.** $\sqrt x\left(\sqrt{1+\tfrac1x}-1\right)\approx\sqrt x\cdot\tfrac1{2x}=\tfrac1{2\sqrt x}$.
---
**An example.** For $x=10^{16}$ the value is $5\cdot10^{-9}$; the direct subtraction gives zero, because $10^{16}+1$ and $10^{16}$ are written the same way in the machine.
:::

::: esercizio Richardson extrapolation [avanzato]
Let $D(h)$ be the central difference. Show that $\dfrac{4D(h/2)-D(h)}3$ has an error of the order of $h^4$. Try with $\sin$ at $1$ and $h=0.1$.
>>> soluzione
**The expansion.** $D(h)=f'+ah^2+bh^4+\dots$ with $a=\tfrac{f'''}6$: the odd powers are missing by symmetry.
---
**The combination.** $4D(h/2)=4f'+ah^2+\tfrac b4h^4$. Subtracting $D(h)$ the term in $h^2$ vanishes: there remains $3f'-\tfrac34bh^4$.
---
**The check.** The errors of $D(0.1)$ and $D(0.05)$ are $9.0\cdot10^{-4}$ and $2.3\cdot10^{-4}$; that of the combination is $1.1\cdot10^{-7}$. It is called Richardson extrapolation, and applies to every method whose form of error is known.
:::

## Did you get it? {#domande}

::: domanda Total error as a function of the step
Reducing $h$ from $10^{-9}$ to $10^{-11}$ the error of a forward numerical derivative increases. Which error dominates?
( ) Truncation. | That is proportional to $h$ and decreases.
(x) Rounding. | The subtraction leaves few digits, and dividing by $h$ magnifies their error.
( ) A programming error. | The behaviour is expected: it comes from the finite number of digits.
:::

::: domanda Universality of the harmonic approximation
Near a point of stable equilibrium the energy is approximated by a parabola because:
( ) Forces in nature are linear. | Almost none is, far from equilibrium.
(x) At a minimum the linear term is zero and the first that remains is quadratic. | It is the Taylor expansion at the point where $V'=0$ and $V''>0$.
( ) Friction makes the other terms negligible. | The approximation holds without friction too.
:::

::: domanda Order of the method and error reduction
One method has error $h$, another $h^2$, with similar constants. Halving the step:
( ) Both errors halve. | That holds for the first.
(x) The first error is divided by $2$, the second by $4$. | The order is the exponent with which the error follows the step.
( ) The second method costs four times as much. | The cost depends on the number of evaluations, here the same for both.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The expansion tells the order of a numerical method; the machine sets a limit from below.
- A symmetric difference cancels a term and gives away an order.
- Near a minimum every energy is a spring.
- Subtractions between almost equal numbers are rewritten.
:::

**Before this lesson**: [Calculation with expansions](unit:formula-di-taylor-3).

**After this lesson**: [The definite integral](unit:integrali-propri-e-impropri-1).

**Further reading**: N. J. Higham, *Accuracy and Stability of Numerical Algorithms*, the first chapter; R. P. Feynman, R. B. Leighton and M. Sands, *The Feynman Lectures on Physics*, volume 1, chapter 21.
