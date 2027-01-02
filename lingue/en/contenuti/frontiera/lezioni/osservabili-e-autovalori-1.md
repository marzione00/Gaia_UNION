---
unit: osservabili-e-autovalori-1
titolo: Observables and measured values
sottotitolo: Two possible values, and a mean that nobody ever reads
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Stern-Gerlach experiment
In Frankfurt, in $1922$, Otto Stern and Walther Gerlach send silver atoms through a magnet and collect them on a plate. Each atom is a small magnet, pointing in any direction. The magnet deflects more those that point up, less those that are tilted, the other way those that point down. A continuous stripe is expected. On the plate two separate marks appear, and nothing in between. What became of the tilted atoms?
:::

So far our measurements have answered with a name: $0$ or $1$, plus or minus, passes or stops. A physicist wants numbers: an energy, a field, a position. In this station we attach a number to every answer. It seems little. Out of it come the mean, the uncertainty, and the reason why quantum quantities are written as matrices.

## The idea in words {#idea}

::: idea A scale with two marks
A faulty scale shows only $0$ kilograms or $1$ kilogram. You put half a kilo of flour on it: sometimes it shows $0$, sometimes $1$, half and half. With a quarter of a kilo it shows $1$ one time in four. A single reading says almost nothing. The **mean** of many readings gives the right weight, which is a number that never appeared on the dial.
:::

The magnet of Stern and Gerlach is that scale. The tilt of the atom decides **how often** it goes up, and the deflection, when it happens, is always the same.

The analogy has two limits.

- The flour weighs half a kilo even without the scale. For the tilted atom, before the measurement, a value along that axis is missing.
- The flour can be weighed again. The atom, after the reading, points in the direction of the answer: for the mean new atoms are needed.

## The guided experiment {#esperimento}

An instrument writes $+1$ when the qubit answers along its axis, $-1$ when it answers on the opposite side. The state is at $60°$ from the axis, on the Bloch sphere.

::: previsione Sample mean of two hundred readings
What, more or less, is the mean of two hundred readings?
( ) $1$, because the state is closer to $+1$.
(x) $0.5$
( ) $0.75$
( ) $0$
>>> esito
$75\%$ of the readings give $+1$ and $25\%$ give $-1$: $0.75-0.25=0.5$. It is the cosine of $60°$. Out of two hundred readings about $150$ and $50$ are counted, give or take a few.
:::

::: laboratorio grandezze
{"vista":"letture","stato":60,"asse":0,"quante":200}
---
Turn the axis of the instrument until the predicted deviation is zero: where is it? Then bring it to $90°$ from the state. Increase the measured copies: what gets closer to the predicted mean, and what stays the same?
:::

On the axis there are always and only two columns. What changes is their height. The line of the mean moves in the empty space between the two.

## The formalism {#formalismo}

::: definizione Quantity
A **quantity**, or observable, is a complete question with a real number written on every answer: an orthonormal basis $\ket{b_1},\ket{b_2},\dots$ and the values $a_1,a_2,\dots$. The instrument answers $a_k$ with probability $p_k=|\braket{b_k}\psi|^2$, and leaves the system in $\ket{b_k}$.
:::

::: lettura The experiment of Stern and Gerlach
{"w":440,"h":210,"items":[{"t":"rect","p":[16,88,62,44],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[47,115],"s":"oven","size":14.5,"c":"muted"},{"t":"line","p":[78,110,140,110],"c":"force","w":2.6},{"t":"rect","p":[140,54,96,30],"c":"force2","vuoto":true,"r":4,"parte":"m"},{"t":"rect","p":[140,136,96,30],"c":"force2","vuoto":true,"r":4,"parte":"m"},{"t":"text","p":[188,74],"s":"magnet","size":14.5,"c":"force2","parte":"m"},{"t":"arrow","p":[140,110,306,66],"c":"force","w":2.4,"parte":"d"},{"t":"arrow","p":[140,110,306,154],"c":"force","w":2.4,"parte":"d"},{"t":"line","p":[312,26,312,194],"c":"ax","w":3},{"t":"circle","p":[322,64,7],"c":"force","parte":"d"},{"t":"circle","p":[322,156,7],"c":"force","parte":"d"},{"t":"text","p":[334,69],"s":"+1","size":15,"c":"force","a":"start","parte":"d"},{"t":"text","p":[334,161],"s":"−1","size":15,"c":"force","a":"start","parte":"d"},{"t":"rect","p":[372,58,12,104],"c":"muted","r":5,"parte":"a"},{"t":"text","p":[378,184],"s":"expected","size":14,"c":"muted","parte":"a"}]}
---
$$\parte{d}{a}\in\{+1,-1\},\qquad p_\pm=\frac{1\pm\cos\theta}2$$

[m] magnet : a field stronger on one side, which pushes the magnets
[d] the two spots : the only positions found, whatever the tilt was
[a] expected stripe : what ordinary magnets would have drawn
:::

Many two-state systems carry different numbers on the same two answers.

| quantity | on $\ket0$ | on $\ket1$ |
|---|---|---|
| $Z$, the direction | $+1$ | $-1$ |
| the bit | $0$ | $1$ |
| the energy of a circuit | $0$ | $hf$ |
| the momentum of a spin | $+\tfrac\hbar2$ | $-\tfrac\hbar2$ |

They are the same question with different units: each row is obtained from the first with a multiplication and a sum. For instance, the bit is $\tfrac{1-Z}2$.

**Mean and deviation.** Of many readings two numbers matter.

$$\langle A\rangle=\sum_kp_k\,a_k,\qquad \Delta A=\sqrt{\sum_kp_k\,(a_k-\langle A\rangle)^2}.$$

The mean says where the centre is, the deviation how far the readings stray from it. They are the usual definitions of statistics; what is quantum is the origin of the probabilities.

::: legge Mean of a two-valued quantity
If the values are $+1$ and $-1$ and the state forms an angle $\theta$ with the axis on the sphere,

$$\langle A\rangle=\cos\theta,\qquad \Delta A=\sin\theta.$$
:::

When $\theta=0$ the answer is certain, and $\Delta A=0$. When $\theta=90°$ the uncertainty is largest. The mean is the projection of the state onto the axis: what earlier physics thought it was reading in a single go.

A state in which $\Delta A=0$ is called an **eigenstate** of $A$, and the value it always gives is its **eigenvalue**. The names come from linear algebra, and the next lesson explains why.

::: approfondimento Discovery of spin
Stern and Gerlach wanted to test a rule of Bohr's atom, and thought they had confirmed it. Silver, however, according to that rule should have given a different number of spots. In $1925$ George Uhlenbeck and Samuel Goudsmit proposed that every electron had a momentum of its own, the **spin**, with only two values along any axis. The two spots were the first photograph of a qubit.
:::

## The proofs {#dimostrazione}

**The mean is a cosine.** With $p_\pm=\tfrac{1\pm\cos\theta}2$ we have $\langle A\rangle=p_+-p_-=\cos\theta$. Since $a_k^2=1$ always, the mean of the squares is $1$, and $(\Delta A)^2=\langle A^2\rangle-\langle A\rangle^2=1-\cos^2\theta=\sin^2\theta$. $\square$

**Any two values.** If the values are $a>b$ and the mean is $\mu$, then $(\Delta A)^2=(a-\mu)(\mu-b)$. Indeed $p_a=\tfrac{\mu-b}{a-b}$ and $p_b=\tfrac{a-\mu}{a-b}$, so

$$p_a(a-\mu)^2+p_b(\mu-b)^2=\frac{(a-\mu)(\mu-b)\bigl[(a-\mu)+(\mu-b)\bigr]}{a-b}=(a-\mu)(\mu-b).\qquad\square$$

**Zero deviation means eigenstate.** The sum $\sum_kp_k(a_k-\langle A\rangle)^2$ has terms that are never negative. It is zero only if every possible answer has the same value, that is if the instrument always writes the same number. $\square$

## Worked examples {#esempi}

::: esempio Mean energy of a qubit
A superconducting circuit has two levels separated by $hf$ with $f=5$ gigahertz. The qubit is in $\tfrac{\sqrt3}2\ket0+\tfrac12\ket1$. What energies are read? What are the mean and the deviation?

**The readings.** $0$ in $75\%$ of cases, $hf=6.63\cdot10^{-34}\cdot5\cdot10^9\approx 3.3\cdot10^{-24}$ joules in $25\%$.

**The mean.** $0.25\,hf$. **The deviation.** $\sqrt{0.75\cdot0.25}\,hf\approx 0.43\,hf$, larger than the mean.

**The reading.** Whoever reads $hf$ finds four times the mean. The extra energy comes from the instrument, which exchanges energy with the qubit at every measurement.
:::

::: esempio Number of readings for a given precision
With the state at $60°$ the mean of $Z$ is wanted with typical error $0.01$. How many copies are needed? And with the state at $5°$?

**The rule.** The error of the mean of $n$ readings is $\tfrac{\Delta A}{\sqrt n}$, so $n=\tfrac{(\Delta A)^2}{\varepsilon^2}$.

**At $60°$.** $(\Delta A)^2=\sin^260°=0.75$: $7500$ copies.

**At $5°$.** $\sin^25°\approx0.0076$: $76$ are enough. Close to an eigenstate the readings are almost all equal.
:::

::: esempio Instrument with arbitrary values
An instrument writes $5$ or $-1$, and its axis is at $20°$ from the state, on the sphere. What are the mean and the deviation?

**The probabilities.** $\tfrac{1+\cos20°}2\approx 0.970$ and $0.030$.

**The mean.** The centre of the two values is $2$ and half their distance is $3$: $2+3\cos20°\approx 4.82$.

**The deviation.** $3\sin20°\approx 1.03$. With the other formula: $\sqrt{(5-4.82)(4.82+1)}\approx1.02$, up to rounding.
:::

```python The mean closing in
from math import cos, pi, sin, sqrt
from random import Random

values, angle = (1, -1), 60 * pi / 180
p = (1 + cos(angle)) / 2
r = Random(3)

print("readings   mean  typical error")
for n in (10, 100, 1000, 100000):
    x = [values[0] if r.random() < p else values[1] for _ in range(n)]
    print(f"{n:7} {sum(x) / n:8.3f} {sin(angle) / sqrt(n):14.3f}   {sorted(set(x))}")
>>> uscita
readings   mean  typical error
     10    0.800          0.274   [-1, 1]
    100    0.380          0.087   [-1, 1]
   1000    0.510          0.027   [-1, 1]
 100000    0.503          0.003   [-1, 1]
```

The last column lists the values that appeared: two, with ten readings as with a hundred thousand. The mean converges to $0.5$ at the rate of one over the square root of $n$.

## Common mistakes {#errori}

::: errore Mean mistaken for a value
Saying that $Z$ is $0.5$ is handy and misleading. No reading gives $0.5$, and a calculation using it as the value of a single atom would get everything wrong: for instance $Z^2$ is always $1$, while $0.5^2=0.25$.
:::

::: errore Deviation attributed to the instrument
$\Delta A$ remains even with a perfect instrument. A defect of the instrument comes on top, and is recognized by measuring an eigenstate: there the spread should be zero.
:::

::: errore Repeated readings counted as copies
Reading the same qubit a hundred times gives the same number a hundred times, with zero deviation. The mean of those readings is the first answer, repeated.
:::

## Exercises {#esercizi}

::: esercizio Mean for a state at 120 degrees [base]
A state is at $120°$ from the axis. With what probability is $+1$ read? What are the mean and the deviation?
>>> soluzione
**The probability.** $\tfrac{1+\cos120°}2=\tfrac14$.
---
**The mean** is $\cos120°=-0.5$, the deviation $\sin120°\approx 0.866$, the same as at $60°$.
:::

::: esercizio Estimate of the angle from the counts [base]
Out of $1000$ readings $+1$ appeared $640$ times. Estimate the mean, the angle on the sphere and the typical error of the mean.
>>> soluzione
**The mean.** $0.64-0.36=0.28$.
---
**The angle.** $\arccos0.28\approx 73.7°$.
---
**The error.** $\Delta A=\sqrt{1-0.28^2}=0.96$, and $\tfrac{0.96}{\sqrt{1000}}\approx 0.03$.
:::

::: esercizio Number of ones in a register [medio]
Ten independent qubits are all at $60°$ from $\ket0$. The quantity “number of ones” is the sum of the ten bits. What values can it take? What are the mean and the deviation?
>>> soluzione
**The values.** The integers from $0$ to $10$.
---
**The mean.** Each bit is $1$ with probability $0.25$: $10\cdot0.25=2.5$.
---
**The deviation.** The variances of independent qubits add up: $\sqrt{10\cdot0.25\cdot0.75}\approx 1.37$.
:::

::: esercizio Maximum of the standard deviation [medio]
An instrument writes $a$ or $b$, with $a>b$. For what mean is the deviation largest, and what is it? Apply the result to $a=5$ and $b=-1$.
>>> soluzione
**The maximum.** $(a-\mu)(\mu-b)$ is a parabola in $\mu$ with zeros at $a$ and $b$: it is largest halfway, $\mu=\tfrac{a+b}2$.
---
**The value.** $\Delta A=\tfrac{a-b}2$. With $5$ and $-1$: mean $2$, deviation $3$.
:::

::: esercizio Different sources with the same mean [avanzato]
Two sources both give mean zero for $Z$. The first always emits $\ket+$. The second tosses a coin and emits $\ket0$ or $\ket1$. Show that the readings of $Z$ have the same mean and the same deviation. What other quantity separates them, and with what means?
>>> soluzione
**$Z$.** In both cases $+1$ and $-1$ are equally probable: mean $0$, deviation $1$.
---
**$X$**, which writes $+1$ on $\ket+$ and $-1$ on $\ket-$. On the first source it is always $+1$: mean $1$, deviation $0$.
---
**On the second** both $\ket0$ and $\ket1$ are at $90°$ from the $x$ axis: mean $0$, deviation $1$. A single quantity describes a state incompletely.
:::

## Did you get it? {#domande}

::: domanda Possible readings and mean
An instrument has values $+1$ and $-1$, and the predicted mean is $0.2$. Can $0.2$ appear in a reading?
( ) Yes, it is the most probable value. | It has probability zero.
( ) Yes, but only with a precise instrument. | Precision adds no possible answers.
(x) No: only $+1$ appears, in $60\%$ of cases, and $-1$. | The mean is born afterwards, by adding.
:::

::: domanda Rotation of the measurement axis
The magnet of Stern and Gerlach is turned by $90°$. How many spots are seen, with the same atoms from the oven?
( ) Four. | The two previous answers were not asked for.
(x) Still two, lined up along the new axis. | Two is the number of answers for any axis.
( ) Only one, in the centre. | It would mean a mean read in a single go.
:::

::: domanda Meaning of a zero deviation
A thousand copies all give the same reading $-1$. What is concluded about the state, with respect to that axis?
(x) That it is, up to tiny errors, the eigenstate of value $-1$. | Zero deviation characterizes eigenstates.
( ) That the mean is zero. | The mean is $-1$.
( ) That the instrument is broken. | On an eigenstate this is the right behaviour.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A quantity is a basis with a real number on every answer.
- The readings are always one of those numbers; the mean is something else.
- With values $\pm1$ the mean is $\cos\theta$ and the deviation $\sin\theta$.
- Zero deviation means eigenstate: the answer is certain.
- The error of the mean of $n$ readings is $\tfrac{\Delta A}{\sqrt n}$.
:::

**Before this lesson**: [The Born rule](unit:misura-e-regola-di-born-2); [Variance and the main discrete distributions](unit:variabili-discrete-2).

**After this lesson**: [Matrices associated with observables](unit:osservabili-e-autovalori-2).

**Further reading**: J. J. Sakurai, *Modern Quantum Mechanics*, section 1.1; R. Feynman, *The Feynman Lectures on Physics*, volume III, chapter 5; B. Friedrich, D. Herschbach, “Stern and Gerlach: How a Bad Cigar Helped Reorient Atomic Physics”, 2003.
