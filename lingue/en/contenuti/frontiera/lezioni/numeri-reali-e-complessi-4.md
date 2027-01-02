---
unit: numeri-reali-e-complessi-4
titolo: Floating-point arithmetic and phasors
sottotitolo: What is left of the real numbers inside a computer, and how a complex number describes a wave
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Rounding error in a sum
In almost every programming language `0.1 + 0.2 == 0.3` answers “false”. Is the computer wrong? And if such a simple calculation gives an error, how can we trust a weather forecast?
:::

A computer has a finite memory and real numbers have infinitely many digits. Inside the machine there therefore lives a substitute: a finite set of fractions, cleverly distributed, on which every operation is rounded. Knowing its rules lets us predict the error and write reliable programs. The second part of the lesson uses complex numbers for what makes them indispensable to those who design radios, motors and circuits: describing a whole oscillation with a single number.

## The idea in words {#idea}

::: idea A ruler whose marks spread out
Machine numbers are the marks of a special ruler. Near zero they are extremely dense; at every power of two the distance between one mark and the next doubles. In this way the **relative** error is always the same, about one part in ten million billion, for the mass of an electron and for that of a galaxy.
:::

Scientific notation does the same: $6.02\cdot 10^{23}$ and $9.11\cdot 10^{-31}$ have three significant digits each, and an order of magnitude apart from them.

The analogy has two limits.

- Scientific notation uses base ten. The machine uses base two, and in base two $\tfrac1{10}$ has infinitely many digits, like $\tfrac13$ in base ten.
- By hand we add digits when they are needed. The machine has fifty-three binary digits for every step, and those lost in a step are lost forever.

## The guided experiment {#esperimento}

::: previsione Absorption of a small addend
With the double precision used by almost all programs, what is $(10^{16}+1)-10^{16}$?
( ) $1$
(x) $0$
( ) An error that stops the program
( ) $0.999\dots$
>>> esito
Beyond $2^{53}\approx 9\cdot 10^{15}$ the marks of the ruler are more than $1$ apart. The number $10^{16}+1$ falls between two marks and is brought back to $10^{16}$. With the brackets moved, $10^{16}+(1-10^{16})$, the error is different: in the machine addition ceases to be associative.
:::

::: laboratorio successioni
{"termine":"exp(-n/10)*cos(n/2)","limite":0,"eps":0.1,"quanti":80}
---
It is an oscillation dying out: the real part of a complex number that turns and shortens. From which term does it stay in the band of width $0.1$? Reduce $\varepsilon$ ten times: by how much does the index move?
:::

The length of the arrow shrinks by a factor $e^{-1/10}\approx 0.905$ at every step. Dividing the tolerance by ten requires about $10\ln10\approx 23$ more steps, always the same. It is the behaviour of a plucked string, of a shock absorber, of the charge of a capacitor: a complex number contains both its frequency and its damping.

## The formalism {#formalismo}

::: definizione Floating-point numbers
A double-precision number is $\pm\,m\cdot 2^{k}$, where $m$ has $53$ binary digits. Between $1$ and $2$ two consecutive numbers are $2^{-52}\approx 2.2\cdot 10^{-16}$ apart, the **machine precision**. Every operation returns the exact result rounded to the nearest number: $\text{fl}(a\circ b)=(a\circ b)(1+\delta)$ with $|\delta|\le 2^{-53}$.
:::

A single rounding is harmless. The danger is **cancellation**: subtracting two almost equal numbers, the correct digits eliminate one another and the wrong ones remain. The remedy is to rewrite the formula so that the subtraction disappears.

| Fragile formula | Equivalent stable formula |
|---|---|
| $\sqrt{x+1}-\sqrt x$, large $x$ | $\dfrac1{\sqrt{x+1}+\sqrt x}$ |
| $1-\cos x$, small $x$ | $2\sin^2\tfrac x2$ |
| $\dfrac{-b+\sqrt{b^2-4c}}2$, large $b>0$ | $\dfrac{-2c}{b+\sqrt{b^2-4c}}$ |

An error also grows for another reason, foreign to the machine: some problems amplify small differences in the data by themselves. Weather forecasts are among them. In that case the remedy is to repeat the calculation with slightly different data and see how far apart the results move.

::: definizione Phasor
The oscillation $A\cos(\omega t+\varphi)$ is the real part of $Ae^{i\varphi}\cdot e^{i\omega t}$. The complex number $Z=Ae^{i\varphi}$, the **phasor**, contains its amplitude and phase. Adding oscillations of the same frequency means adding the phasors.
:::

::: lettura Two waves, a sum of arrows
{"w":380,"h":222,"items":[{"t":"line","p":[24,192,340,192],"c":"muted","w":1.4},{"t":"arrow","p":[50,192,176,192],"c":"force","w":3.4,"parte":"a"},{"t":"arrow","p":[176,192,260,46.5],"c":"force2","w":3.4,"parte":"b"},{"t":"arrow","p":[50,192,260,46.5],"c":"force3","w":3.8,"parte":"c"},{"t":"poly","pts":[[206.0,192.0],[205.9,189.4],[205.5,186.8],[205.0,184.2],[204.2,181.7],[203.2,179.3],[202.0,177.0],[200.6,174.8],[199.0,172.7],[197.2,170.8],[195.3,169.0],[193.2,167.4],[191.0,166.0]],"c":"force2","w":2,"parte":"b"},{"t":"text","p":[214,180],"s":"60°","size":15,"c":"force2","a":"start","parte":"b"},{"t":"text","p":[113.0,214],"s":"3","size":18,"c":"force","parte":"a"},{"t":"text","p":[232,123.3],"s":"4","size":18,"c":"force2","a":"start","parte":"b"},{"t":"text","p":[143.0,109.3],"s":"6.08","size":18,"c":"force3","a":"end","parte":"c"}]}
---
$$\parte{a}{3}+\parte{b}{4\,e^{i\pi/3}}=\parte{c}{6.08\,e^{i\,34.7°}}$$

[a] $3$ : the first wave, amplitude $3$, taken as reference
[b] $4e^{i\pi/3}$ : the second, amplitude $4$, ahead by $60°$
[c] $6.08\,e^{i\,34.7°}$ : the sum: again a wave of the same frequency
:::

Differentiating with respect to time means multiplying by $i\omega$, that is a quarter turn and a stretch. The equations of a circuit thus become divisions between complex numbers.

::: approfondimento Accumulation of errors in the Dhahran case
In February 1991 an anti-missile battery at Dhahran missed its target, and twenty-eight people died. The clock of the system counted tenths of a second and multiplied them by $\tfrac1{10}$, cut off at twenty-three binary digits after the point. The error on every tenth was $9.5\cdot 10^{-8}$ seconds. After a hundred hours of operation, three million six hundred thousand tenths, the delay was $0.34$ seconds, and in that time a missile covers more than half a kilometre. The inquiry also pointed to the other half of the cause: one part of the program had been corrected and another had been left as it was, so that the two errors no longer cancelled. In the final reckoning a tiny rounding, repeated without anyone following its sum, had become a distance.
:::

## The proofs {#dimostrazione}

**The relative rounding error.** A number $x$ between $2^k$ and $2^{k+1}$ lies between two machine numbers $2^{k-52}$ apart. The nearest is at most half of that away, $2^{k-53}$. Dividing by $x\ge 2^k$, the relative error is at most $2^{-53}$. $\square$

**Cancellation.** Let $\hat a=a(1+\delta_1)$ and $\hat b=b(1+\delta_2)$ with $|\delta_i|\le u$. The error on the difference is at most $u(|a|+|b|)$, and in proportion $u\,\tfrac{|a|+|b|}{|a-b|}$. If $a$ and $b$ agree in the first eight digits, the ratio is about $10^8$: of the sixteen digits eight remain. $\square$

**The sum of phasors.** $\operatorname{Re}(Z_1e^{i\omega t})+\operatorname{Re}(Z_2e^{i\omega t})=\operatorname{Re}\big((Z_1+Z_2)e^{i\omega t}\big)$, because the real part of a sum is the sum of the real parts. $\square$

## Worked examples {#esempi}

::: esempio Numerical cancellation in a quadratic equation
Solve $x^2-10^8x+1=0$ in double precision.

**The usual formula.** The roots are $\tfrac{10^8\pm\sqrt{10^{16}-4}}2$. The large one comes out right, $10^8$. The small one comes out as $7.45\cdot 10^{-9}$.

**The true value.** The product of the roots is $1$, hence the small one is about $10^{-8}$: the formula is wrong by $25\%$.

**The remedy.** We calculate the large root first, then the small one as $\tfrac1{x_1}$. All the digits are right.
:::

::: esempio Sum of waves with phasors
Two waves of the same frequency have amplitudes $3$ and $4$, and the second is ahead by $60°$. What is heard?

**The phasors.** $3+4\left(\tfrac12+i\tfrac{\sqrt3}2\right)=5+2\sqrt3\,i$.

**The amplitude.** $\sqrt{25+12}=\sqrt{37}\approx 6.08$. In phase it would have been $7$, in opposition $1$.

**The phase.** $\arctan\tfrac{2\sqrt3}5\approx 34.7°$. Without complex numbers we need three addition formulas and a system.
:::

::: esempio Response of a filter
A signal of angular frequency $\omega$ passes through a filter that multiplies it by $\tfrac1{1+i\omega\tau}$, with $\tau=1$ ms. What happens at $\omega=1000$ and at $\omega=10\,000$ radians per second?

**The first.** $\omega\tau=1$: $\tfrac1{1+i}$ has modulus $\tfrac1{\sqrt2}\approx 0.71$ and angle $-45°$.

**The second.** $\omega\tau=10$: modulus $\tfrac1{\sqrt{101}}\approx 0.0995$, angle $-84.3°$.

**The reading.** High frequencies come through reduced and delayed: it is a low-pass filter, the one that removes hiss.
:::

The program compares the fragile and the stable formula for $\sqrt{x+1}-\sqrt x$, counting the correct digits with a fifty-digit calculation.

```python Digits lost and digits saved
from decimal import Decimal, getcontext
from math import log10, sqrt

getcontext().prec = 50

def digits(value, exact):
    e = abs((Decimal(value) - exact) / exact)
    return 16 if e == 0 else min(16, int(-log10(float(e))))

for k in (4, 8, 12, 15):
    x = 10.0 ** k
    exact = (Decimal(x) + 1).sqrt() - Decimal(x).sqrt()
    fragile = sqrt(x + 1) - sqrt(x)
    stable = 1 / (sqrt(x + 1) + sqrt(x))
    print(f"x = 1e{k:<3} correct digits: fragile {digits(fragile, exact):2}, stable {digits(stable, exact):2}")
>>> uscita
x = 1e4   correct digits: fragile 12, stable 16
x = 1e8   correct digits: fragile  7, stable 16
x = 1e12  correct digits: fragile  5, stable 15
x = 1e15  correct digits: fragile  0, stable 16
```

## Common mistakes {#errori}

::: errore Exact equality between machine numbers
We ask whether they are close: `abs(a - b) <= 1e-9 * max(abs(a), abs(b))`. In Python there is `math.isclose`. Exact equality is fine for integers.
:::

::: errore Monetary amounts in floating point
Ten cents have infinitely many digits in base two. A million charges of $0.10$ euros, added in the machine, give $100\,000.0000013$. Accounting programs use whole numbers of cents or decimal numbers.
:::

::: errore Direct sum of the amplitudes
Two waves of amplitude $3$ and $4$ can give any amplitude between $1$ and $7$. The arrows are added, and the length depends on the angle.
:::

## Exercises {#esercizi}

::: esercizio Significant decimal digits [base]
How many significant decimal digits correspond to $53$ binary digits? And what is the largest $N$ for which all integers up to $N$ are represented exactly?
>>> soluzione
**The digits.** $53\log_{10}2\approx 15.95$: almost sixteen.
---
**The integers.** $2^{53}=9\,007\,199\,254\,740\,992$. The next one falls between two marks.
:::

::: esercizio Three-phase system [base]
Three voltages of equal amplitude have phases $0°$, $120°$ and $240°$. What is their sum at every instant?
>>> soluzione
**The phasors.** They are the three cube roots of unity, multiplied by the amplitude: the sum is zero.
---
**The use.** It is the reason why a balanced three-phase power line can do without the return wire.
:::

::: esercizio Reformulation against cancellation [medio]
For $x=10^{-8}$ the formula $\tfrac{1-\cos x}{x^2}$ in double precision gives $0$. What is its true value? Find a stable form.
>>> soluzione
**Why zero.** $\cos x=1-5\cdot 10^{-17}$, and the nearest mark below $1$ is $1.1\cdot 10^{-16}$ away: the result is rounded to $1$.
---
**The stable form.** $\dfrac{2\sin^2(x/2)}{x^2}=\dfrac12\left(\dfrac{\sin(x/2)}{x/2}\right)^2$.
---
**The value.** Practically $\tfrac12$.
:::

::: esercizio Optimal step for a numerical derivative [medio]
To estimate a derivative we use $\tfrac{f(x+h)-f(x)}h$. The error of the formula is about $h$, that of rounding about $\tfrac uh$ with $u=10^{-16}$. Which $h$ is best, and how many digits do we get?
>>> soluzione
**The balance.** $h+\tfrac uh$ is least for $h=\sqrt u=10^{-8}$.
---
**The digits.** The error is about $2\cdot 10^{-8}$: eight digits, half of those available.
---
**The surprise.** With $h=10^{-13}$ the error climbs back to one thousandth: a smaller step makes the result worse.
:::

::: esercizio Order of the addends and error [avanzato]
$n$ positive numbers are added in the machine. Prove that, with the same numbers, it pays to start from the smallest, and explain the role of pairwise summation.
>>> soluzione
**The error of one step.** Every partial sum $s_k$ is rounded with error at most $u\,s_k$. In total, neglecting terms in $u^2$, at most $u(s_2+s_3+\dots+s_n)$.
---
**The order.** The term $a_1$ enters all the sums, the last only one: the quantity $\sum s_k$ is least if the large numbers come at the end.
---
**In pairs.** Adding two by two, then the sums two by two, every number goes through only $\log_2n$ roundings. The error goes from about $n\,u$ to about $u\log_2n$ times the sum. For a million numbers: from a million to twenty.
:::

## Did you get it? {#domande}

::: domanda Fractions representable in base two
Why is $0.1$ rounded in the machine and $0.375$ is not?
( ) Because $0.375$ has more digits. | What counts are the digits in base two.
(x) Because $0.375=\tfrac38$ has a power of two as denominator. | $0.1=\tfrac1{10}$ in base two is periodic.
( ) Because $0.1$ is too small. | Much smaller numbers, such as $2^{-100}$, are exact.
:::

::: domanda Operations at risk of cancellation
Which operation can destroy almost all the correct digits at a stroke?
( ) Multiplying two very large numbers. | The relative error of a product is about the sum of the two: it stays small.
( ) Dividing by a very small number. | In a quotient too the relative errors only add up.
(x) Subtracting two almost equal numbers. | The common digits disappear, and the error keeps its former size.
:::

::: domanda Derivative of a phasor
A wave has phasor $Z$. The phasor of its derivative is:
(x) $i\omega Z$ | Differentiating $e^{i\omega t}$ brings out the factor $i\omega$: a quarter turn ahead, amplitude times $\omega$.
( ) $\omega Z$ | The change of phase is missing: the cosine becomes minus sine.
( ) $\tfrac Z{i\omega}$ | That is the phasor of the antiderivative.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Machine numbers are finite, with relative error at most $2^{-53}\approx 1.1\cdot 10^{-16}$.
- Subtracting almost equal numbers brings errors to the surface: we rewrite the formula.
- An oscillation is a turning arrow; adding waves of the same frequency is adding arrows.
- Differentiating an oscillation is multiplying by $i\omega$.
:::

**Before this lesson**: [Powers, roots, complex exponentials](unit:numeri-reali-e-complessi-3).

**After this lesson**: [Series and partial sums](unit:successioni-e-serie-numeriche-1).

**Further reading**: D. Goldberg, *What Every Computer Scientist Should Know About Floating-Point Arithmetic*; A. Quarteroni, R. Sacco and F. Saleri, *Numerical Mathematics*, chapter 2.
