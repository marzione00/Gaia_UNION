---
unit: qubit-4
titolo: Phase interferometry
sottotitolo: Atomic clocks, polarisation, random numbers and the reconstruction of a state
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Caesium atomic clock
Since 1967 the second has been defined by counting $9\,192\,631\,770$ oscillations of the radiation that separates two levels of the caesium atom. A microwave oscillator has to stay tuned to that frequency. How do we discover that it has drifted by a few ten-thousandths of a hertz, one part in thirty thousand billion?
:::

No instrument counts nine billion oscillations per second with such a small error in one go. The method used in atomic clocks is another, and it contains everything the three previous lessons have taught: a qubit is prepared, a phase is allowed to accumulate, the phase is turned into a probability and measured.

The two levels of caesium are $\ket{0}$ and $\ket{1}$. The same scheme, with other qubits, measures magnetic fields, accelerations and distances. In this lesson we follow it in detail, together with three other applications in which one qubit at a time is enough.

## The idea in words {#idea}

::: idea Let it turn, then read
A qubit on the equator of the sphere works like a clock hand. If its frequency is slightly different from that of the oscillator, the hand rotates slowly around the vertical axis. The longer we wait, the larger the angle grows. A final $H$ gate turns the angle into height, and the height into probability.
:::

The effect accumulates over time, and here lies the strength of the method. Two runners who proceed at almost the same speed look level for the first few metres. After an hour the gap is plain to see. To compare almost equal speeds it pays to wait.

The analogy has two limits.

- The runners can be observed at any moment. Looking at the qubit during the wait destroys the phase: we read only at the end, and each reading gives a single bit.
- In a race the complete laps are counted. The phase forgets them: an angle of $370°$ is indistinguishable from one of $10°$.

## The guided experiment {#esperimento}

The circuit in the lab prepares the qubit with $H$, adds a phase of $60°$ with the $P$ gate, closes with another $H$.

::: previsione Probability from an accumulated phase
The hand has rotated by a sixth of a turn. With what probability does the final measurement give $0$?
( ) $100\%$
(x) $75\%$
( ) $50\%$
( ) $17\%$, that is, one sixth.
>>> esito
The probability is $\tfrac{1+\cos 60°}{2}=\tfrac{1+0.5}{2}=0.75$. The law is a cosine: for small angles the probability changes very little, around $90°$ it changes rapidly. Anyone who wants to notice small variations works close to $90°$.
:::

::: laboratorio circuiti
{"qubit":1,"porte":"H 0; P(pi/3) 0; H 0","esempi":false}
---
Follow the point on the sphere at each step. Then replace the central gate with $P(\pi/2)$ and with $P(\pi)$: for which phase is the measurement most uncertain? Compare the frequencies of $100$ runs with those of $10\,000$.
:::

## The formalism {#formalismo}

Let $\delta$ be the difference, in hertz, between the frequency of the atom and that of the oscillator, and $T$ the waiting time. During the wait the state goes from $\ket{+}$ to

$$\frac{\ket{0}+e^{i\varphi}\ket{1}}{\sqrt2},\qquad \varphi=2\pi\,\delta\,T.$$

The rotation has a simple origin. In an isolated system every energy level $E$ accumulates a phase proportional to $E$ and to time. The part common to the two levels is a global phase, invisible. The difference is left: the hand turns with frequency $\tfrac{E_1-E_0}{h}$, where $h$ is Planck's constant. For caesium this means more than nine billion turns per second. The oscillator turns at almost the same speed, and what we observe is the lag of one behind the other, that is, $\delta$.

The second $H$ gate brings the projection along $x$, which is $\cos\varphi$, onto the axis $z$. The scheme is called **Ramsey interferometry**.

::: lettura The Ramsey fringes
{"w":440,"h":226,"items":[{"t":"axes","o":[56,176],"x":[362,"φ"],"y":[158,"p₀"],"sx":51,"sy":130,"xt":[[1.5708,"π/2"],[3.1416,"π"],[4.7124,"3π/2"],[6.2832,"2π"]],"yt":[[0.5,"1/2"],[1,"1"]]},{"t":"plot","o":[56,176],"sx":51,"sy":130,"pts":[[0.0,1.0],[0.13,0.9958],[0.26,0.9832],[0.39,0.9625],[0.52,0.9339],[0.65,0.898],[0.78,0.8555],[0.91,0.8069],[1.04,0.7531],[1.17,0.6951],[1.3,0.6337],[1.43,0.5702],[1.56,0.5054],[1.69,0.4405],[1.82,0.3767],[1.95,0.3149],[2.08,0.2563],[2.21,0.2017],[2.34,0.1522],[2.47,0.1086],[2.6,0.0716],[2.73,0.0418],[2.86,0.0197],[2.99,0.0057],[3.12,0.0001],[3.25,0.0029],[3.38,0.0141],[3.51,0.0335],[3.64,0.0608],[3.77,0.0955],[3.9,0.137],[4.03,0.1847],[4.16,0.2376],[4.29,0.295],[4.42,0.3559],[4.55,0.4192],[4.68,0.4838],[4.81,0.5487],[4.94,0.6128],[5.07,0.675],[5.2,0.7343],[5.33,0.7895],[5.46,0.8399],[5.59,0.8846],[5.72,0.9228],[5.85,0.9538],[5.98,0.9772],[6.11,0.9925],[6.24,0.9995],[6.37,0.9981]],"c":"force","parte":"c"},{"t":"line","p":[95.3,59.0,176.9,163.0],"c":"accent","w":2,"dash":true,"parte":"d"},{"t":"circle","p":[136.1,111.0,5.5],"c":"accent","parte":"d"},{"t":"line","p":[56,179.9,136.1,179.9],"c":"force3","w":5,"parte":"f"}]}
---
$$\parte{c}{p_0}=\frac{1+\cos\parte{f}{\varphi}}{2},\qquad \parte{d}{\frac{\mathrm d p_0}{\mathrm d\varphi}}=-\frac{\sin\varphi}{2}$$

The curve is the same that is observed by moving a mirror in an optical interferometer.
[c] $p_0$ : the probability of measuring $0$, between $0$ and $1$
[f] $\varphi$ : the accumulated phase, proportional to the difference of frequency and to the waiting time
[d] $\tfrac{\mathrm d p_0}{\mathrm d\varphi}$ : the slope, greatest at $\varphi=\tfrac{\pi}{2}$: there a small variation of phase produces the largest change
:::

The other three applications use the projection rule.

**Polarisation.** A photon polarised horizontally is $\ket{0}$, vertically $\ket{1}$. A polarising filter inclined by an angle $\vartheta$ carries out a measurement along an axis that on the sphere is inclined by $2\vartheta$. The probability of passing is $\tfrac{1+\cos 2\vartheta}{2}=\cos^2\vartheta$, Malus's law of optics.

**Random numbers.** Preparing $\ket{0}$, applying $H$ and measuring supplies an unpredictable bit. The difference from a program is one of principle: a program starts from a seed and anyone who knows it obtains the whole sequence, while here the result does not exist before the measurement.

**Tomography.** To reconstruct an unknown state many copies of it are prepared. They are divided into three groups and each is measured along a different axis. From the three frequencies of “plus” we obtain the coordinates: $x=2f_x-1$, $y=2f_y-1$, $z=2f_z-1$.

A fourth application, the distribution of secret keys, exploits the fact that measuring along the wrong axis leaves a trace. Its station is *BB84 key distribution*, in this same galaxy.

## The proof {#dimostrazione}

::: legge Uncertainty of the phase
If $\varphi$ is obtained from the frequency of the result $0$ over $N$ independent trials, the typical error is $\Delta\varphi=\tfrac{1}{\sqrt N}$ radians, whatever $\varphi$ is, provided it differs from a multiple of $\pi$ and $N$ is large.
:::

**Proof.** The frequency over $N$ trials has standard deviation

$$\Delta p=\sqrt{\frac{p_0(1-p_0)}{N}}.$$

With $p_0=\tfrac{1+\cos\varphi}{2}$ we have $p_0(1-p_0)=\tfrac{(1+\cos\varphi)(1-\cos\varphi)}{4}=\tfrac{\sin^2\varphi}{4}$, so $\Delta p=\tfrac{|\sin\varphi|}{2\sqrt N}$.

A small error on the frequency is translated into an error on the phase by dividing by the slope of the curve:

$$\Delta\varphi=\frac{\Delta p}{\left|\mathrm d p_0/\mathrm d\varphi\right|}=\frac{|\sin\varphi|/(2\sqrt N)}{|\sin\varphi|/2}=\frac{1}{\sqrt N}.\qquad\square$$

Where the curve is steeper the noise is larger, and the two effects compensate exactly. In the presence of disturbances the balance is broken and the region around $90°$ really becomes the best, as an exercise shows.

For the frequency we divide by $2\pi T$ as well: $\Delta\delta=\tfrac{1}{2\pi T\sqrt N}$. Doubling the trials reduces the error by a factor $\sqrt2$; doubling the wait halves it.

## Worked examples {#esempi}

::: esempio Precision of a fountain clock
In a fountain clock the atoms are launched upwards and fall back: the wait is $T=0.5\ \text{s}$. With a million atoms, what is the error on the frequency in a single cycle?

**The phase.** $\Delta\varphi=\tfrac{1}{\sqrt{10^6}}=10^{-3}$ radians.

**The frequency.** $\Delta\delta=\tfrac{10^{-3}}{2\pi\cdot 0.5}\approx 3.2\cdot 10^{-4}\ \text{Hz}$.

**The relative error.** $\tfrac{3.2\cdot 10^{-4}}{9.19\cdot 10^9}\approx 3.5\cdot 10^{-14}$. It is the one part in thirty thousand billion of the problem.

**Beyond.** By repeating the cycle for days and taking the average we arrive at a few parts in $10^{16}$. Satellite positioning lives on this precision: an error of a billionth of a second shifts the position by thirty centimetres.
:::

::: esempio Reconstruction of a state from counts
Three series of a thousand trials gave the result “plus” $810$ times along $x$, $801$ along $y$, $752$ along $z$. Which state was prepared?

**The coordinates.** $x=2\cdot 0.810-1=0.620$; $y=0.602$; $z=0.504$.

**The length.** $\sqrt{0.620^2+0.602^2+0.504^2}\approx 1.0004$. For a pure state it must be $1$: the agreement is excellent, and the small excess is statistical noise. The estimated point is brought back to the surface by dividing by the length.

**The angles.** $\theta=\arccos 0.504\approx 59.7°$; $\varphi=\arctan\tfrac{0.602}{0.620}\approx 44.2°$.

**The error.** With a thousand trials each coordinate has an uncertainty of about $0.03$, that is, a couple of degrees. The data are compatible with $\theta=60°$ and $\varphi=45°$.
:::

::: esempio Choice of the waiting time
We simulate an oscillator that is wrong by $0.02$ hertz and try to discover it. To work where the curve is steep a known phase of $-90°$ is added, so the probability becomes $\tfrac{1+\sin\varphi}{2}$ and the sign of $\delta$ can be seen.

```python Estimating a frequency
from math import asin, pi, sin, sqrt
import random

def frequency(p, n, chance):
    return sum(chance.random() < p for _ in range(n)) / n

delta, n, chance = 0.02, 10000, random.Random(5)
for T in (0.1, 1.0, 10.0):
    phase = 2 * pi * delta * T
    f = frequency((1 + sin(phase)) / 2, n, chance)
    estimate = asin(2 * f - 1) / (2 * pi * T)
    error = 1 / (2 * pi * T * sqrt(n))
    print(f"T = {T:4} s   estimate {estimate:.4f} Hz   typical error {error:.4f} Hz")
>>> uscita
T =  0.1 s   estimate 0.0124 Hz   typical error 0.0159 Hz
T =  1.0 s   estimate 0.0199 Hz   typical error 0.0016 Hz
T = 10.0 s   estimate 0.0201 Hz   typical error 0.0002 Hz
```

**The reading.** The number of trials is the same. With a wait a hundred times longer the error becomes a hundred times smaller.
:::

## Common mistakes {#errori}

::: errore Ambiguity of full turns
From $p_0=0.75$ we obtain $\varphi=60°$, but also $300°$, $420°$ and so on. A long wait is precise and ambiguous. In practice we begin with short waits, which indicate the right turn, and lengthen them gradually. To distinguish $\varphi$ from $-\varphi$ the measurement is repeated with an additional phase of $90°$.
:::

::: errore Omission of the loss of contrast
During the wait the environment disturbs the phase, a little differently at each trial. The height of the fringes is reduced: $p_0=\tfrac{1+V\cos\varphi}{2}$, with the **contrast** $V$ smaller than $1$ and decreasing in time. Beyond a certain point waiting makes the result worse.
:::

::: errore Quantum randomness attributed to a simulator
The lab on this page computes the probabilities and then draws the results with an ordinary generator, which starts from a seed. It reproduces the right frequencies, and its sequence remains predictable. Unpredictability in principle requires a real physical device.
:::

## Exercises {#esercizi}

::: esercizio Phases compatible with an observed frequency [base]
In a Ramsey experiment the result $0$ appears in $25\%$ of the cases. Which phases between $0°$ and $360°$ are compatible? With $T=2\ \text{s}$, which values of $\delta$ correspond to the two phases?
>>> soluzione
**The cosine.** $\tfrac{1+\cos\varphi}{2}=0.25$ gives $\cos\varphi=-\tfrac12$.
---
**The phases.** $\varphi=120°$ or $\varphi=240°$, that is, one third and two thirds of a turn.
---
**The frequencies.** $\delta=\tfrac{\varphi}{360°\cdot T}$: $\tfrac{1/3}{2}\approx 0.167\ \text{Hz}$ or $\tfrac{2/3}{2}\approx 0.333\ \text{Hz}$.
---
**The ambiguity.** To the two values others are added, spaced by $\tfrac{1}{T}=0.5\ \text{Hz}$, one for each complete turn.
:::

::: esercizio Photon through three filters [base]
A photon polarised horizontally meets a vertical filter: with what probability does it pass? And if before that one a filter inclined by $45°$ is inserted? Interpret the result on the sphere.
>>> soluzione
**One filter only.** $\cos^2 90°=0$: the photon is absorbed.
---
**Two filters.** The first lets it pass with probability $\cos^2 45°=\tfrac12$ and leaves it polarised at $45°$. The second, which forms an angle of $45°$ with this direction, lets it pass with probability $\tfrac12$.
---
**Altogether.** $\tfrac14$. Adding an obstacle has let the light through.
---
**On the sphere.** The axes are at $0°$, $90°$ and $180°$. It is the chain of measurements with $n=2$ of the previous lesson, which drags $\ket{0}$ into $\ket{1}$ with probability $\tfrac14$.
:::

::: esercizio Von Neumann extractor [medio]
A defective quantum generator gives $1$ with probability $0.6$, independently at each trial. Von Neumann proposed reading the bits in pairs: from $01$ we obtain $0$, from $10$ we obtain $1$, the pairs $00$ and $11$ are discarded. Prove that the result is fair and compute how many good bits are obtained on average per trial.
>>> soluzione
**The two useful pairs.** $01$ has probability $0.4\cdot 0.6=0.24$. $10$ has probability $0.6\cdot 0.4=0.24$. They are equal, whatever the imbalance.
---
**The fairness.** Among the pairs kept half give $0$ and half give $1$.
---
**The yield.** A pair is kept with probability $0.48$, and each pair costs two trials: $0.24$ bits per trial.
---
**The essential hypothesis.** The trials must be independent. If one result influences the next, the procedure lets the imbalance through.
:::

::: esercizio Phase error with reduced contrast [medio]
With contrast $V$ the probability is $p_0=\tfrac{1+V\cos\varphi}{2}$. Find the error on the phase, show that it is smallest at $\varphi=90°$ and compute how many more trials are needed with $V=0.8$ to have the precision of the ideal case.
>>> soluzione
**The noise.** $p_0(1-p_0)=\tfrac{1-V^2\cos^2\varphi}{4}$, so $\Delta p=\tfrac{\sqrt{1-V^2\cos^2\varphi}}{2\sqrt N}$.
---
**The slope.** In modulus it is $\tfrac{V|\sin\varphi|}{2}$.
---
**The error.** $\Delta\varphi=\dfrac{\sqrt{1-V^2\cos^2\varphi}}{V|\sin\varphi|\sqrt N}$. The square of the part that depends on the angle is $\tfrac{1-V^2\cos^2\varphi}{\sin^2\varphi}=V^2+\tfrac{1-V^2}{\sin^2\varphi}$, smallest when $\sin^2\varphi=1$.
---
**At $90°$.** $\Delta\varphi=\tfrac{1}{V\sqrt N}$. With $V=0.8$ the error is $1.25$ times the ideal one.
---
**The trials.** To compensate, $1.25^2\approx 1.56$ times the trials are needed, $56\%$ more.
:::

::: esercizio Optimal waiting time [avanzato]
The contrast decays as $V=e^{-T/T_2}$, where $T_2$ is a constant of the device. A total time $\tau$ is available, to be divided into trials of duration $T$, so $N=\tau/T$. Which $T$ makes the error on the frequency smallest, working at $90°$?
>>> soluzione
**The error.** $\Delta\delta=\dfrac{1}{2\pi T\,V\sqrt N}=\dfrac{1}{2\pi\,T\,e^{-T/T_2}\sqrt{\tau/T}}=\dfrac{e^{T/T_2}}{2\pi\sqrt{\tau\,T}}$.
---
**What to minimise.** It pays to take the logarithm of the part that depends on $T$: $g(T)=\tfrac{T}{T_2}-\tfrac12\ln T$.
---
**The derivative.** $g'(T)=\tfrac{1}{T_2}-\tfrac{1}{2T}$, zero for $T=\tfrac{T_2}{2}$. Before it is negative and after it is positive: it is a minimum.
---
**The meaning.** We wait half of the characteristic time of the disturbances. With shorter waits little phase accumulates, with longer waits the fringes have almost disappeared. The smallest error is $\tfrac{1}{2\pi}\sqrt{\tfrac{2e}{\tau\,T_2}}$, and it decreases if better isolated qubits are built.
:::

## Did you get it? {#domande}

::: domanda Role of the first Hadamard gate
In Ramsey interferometry, what would happen without the first $H$ gate?
( ) The phase would accumulate more slowly. | The speed of rotation depends on $\delta$, and it would stay the same.
(x) The phase would be unobservable, because $\ket{0}$ lies on a pole. | Rotating around the vertical axis leaves the poles still. A state with both amplitudes is needed.
( ) The fringes would have twice the period. | The fringes would disappear: the final probability would be $\tfrac12$ for every wait.
:::

::: domanda Reduction of the frequency error
We want to halve the error on the frequency, with negligible disturbances. Which choice is enough?
( ) Doubling the number of trials. | The error is reduced by $\sqrt2$, about $29\%$ less. To halve it four times the trials would be needed.
(x) Doubling the waiting time. | The error is inversely proportional to $T$.
( ) Measuring the same qubit several times at the end of each trial. | The readings after the first repeat its result and carry no new information.
:::

::: domanda Allocation of the copies among the axes
Three thousand copies of an unknown state are prepared. How is it best to use them to reconstruct it?
( ) Measure them all along $z$, to have the greatest precision. | The height would be well known, and the relative phase would remain unknown.
( ) Measure each copy along $x$, then along $y$, then along $z$. | The first measurement changes the state, and the other two describe what the first has left.
(x) Divide them into three groups and measure each along one axis. | Each group supplies one coordinate, and each copy is measured only once.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The scheme $H$, wait, $H$ turns a difference of frequency into a probability: $p_0=\tfrac{1+\cos\varphi}{2}$, with $\varphi=2\pi\delta T$.
- The error on the phase is $\tfrac{1}{\sqrt N}$; that on the frequency is also reduced by lengthening the wait, as long as the disturbances allow it.
- A polarising filter at $\vartheta$ measures along an axis at $2\vartheta$ on the sphere.
- A state is reconstructed with many copies, measured in three groups along three axes.
- The unpredictability of a quantum measurement is one of principle; that of a simulator depends on the seed.
:::

**Before this lesson**: [Measurement along an axis](unit:qubit-3).

**After this lesson**: [The square root of NOT](unit:porte-a-un-qubit-1), where circuits begin; [Relaxation and decoherence](unit:matrici-densita-e-canali-4), when the fringes fade.

**Elsewhere in the first galaxy**: the same fringes, obtained with light, are in [Interference and interferometers](unit:physics-28).

**Further reading**: N. Ramsey, *A Molecular Beam Resonance Method with Separated Oscillating Fields* (1950); M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, section 8.4.2 for tomography.
