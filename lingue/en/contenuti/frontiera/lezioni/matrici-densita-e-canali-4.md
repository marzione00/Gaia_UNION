---
unit: matrici-densita-e-canali-4
titolo: Relaxation and decoherence
sottotitolo: Two times, one for the energy and one for the sign, and a pulse that recovers one of them
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Energy loss and phase loss
A superconducting qubit prepared in $\ket1$ stays there, on average, about seventy millionths of a second. Prepared in $\ket+$ it loses its memory even sooner, without $\ket0$ and $\ket1$ having changed their shares. How many computing steps can be done? And why are there two times?
:::

The previous lesson described noises as faults that happen once. In a real machine the qubit is exposed continuously: at every instant a little decay, a little disorder in the sign. The result is read in microseconds, and decides how long a program can be.

## The idea in words {#idea}

::: idea Runners on a track
Fifteen runners start together, each at their own pace. After a few minutes they are scattered along the whole track, and whoever watches from afar sees only confusion. At a whistle everyone turns round and runs back, each at the same pace as before. Whoever was ahead has more road to cover again and is also the fastest. They all arrive together.
:::

The runners are the runs of the same experiment: in each the frequency of the qubit is slightly different, and its phase advances at a different pace. The whistle is an $X$ pulse given halfway. It is called an **echo**.

The analogy has two limits.

- The runners come back if they keep their pace. If the frequency changes during the trial, the echo recovers only in part.
- Some runners drop out. That is the lost energy: no whistle brings them back on the track.

## The guided experiment {#esperimento}

In the laboratory fifteen hands turn each at its own speed. The yellow arrow is their average, that is the contrast that is measured. At the bottom right, the probability that the qubit is still in $\ket1$.

::: previsione Maximum value of $T_2$
The energy is lost with $T_1=60$ microseconds. Without any other disturbance, what is the largest possible value of the time $T_2$ of the sign?
( ) $30$ microseconds.
( ) $60$ microseconds.
(x) $120$ microseconds.
( ) As large as one likes: the two times are independent.
>>> esito
The decay multiplies the share of $\ket1$ by $1-\gamma$ and the agreement by $\sqrt{1-\gamma}$. The agreement is therefore lost at half the rate, and lasts twice as long: $T_2\le2T_1$.
:::

::: laboratorio miscele
{"vista":"tempi","energia":60,"segno":200,"sparse":0.1,"tempo":10,"eco":false}
---
Without the echo, find after how long the contrast falls to half. Then switch on the echo and take the time to $60$ microseconds: how much contrast returns? Finally increase the spread of the frequencies: what changes at the end of the trial, with the echo on?
:::

Without the echo half the contrast is gone in about $10$ microseconds. With the echo, at the end, $45\%$ returns, and the spread of the frequencies has become irrelevant. Only the loss that no pulse repairs remains.

## The formalism {#formalismo}

A decay with small probability $\gamma$ at each instant, repeated without pause, gives an exponential decay. The same holds for the reversals of the sign. The point $(x,y,z)$ of the state follows

$$x(t)=x\,e^{-t/T_2},\qquad y(t)=y\,e^{-t/T_2},\qquad z(t)=1-(1-z)\,e^{-t/T_1}.$$

::: definizione Relaxation and coherence times
$T_1$ is the **relaxation** time: how long the energy of $\ket1$ lasts before ending up in the environment. $T_2$ is the **coherence** time: how long the agreement between $\ket0$ and $\ket1$ lasts in a superposition. The loss of this agreement is called **decoherence**.
:::

After a time $T$ $37\%$ remains, after $3T$ $5\%$. (The formula for $z$ assumes a cold environment, which takes everything to $\ket0$.)

::: legge Relation between the two times
If the disturbances of the sign alone act with a time $T_\varphi$,

$$\frac1{T_2}=\frac1{2T_1}+\frac1{T_\varphi},\qquad\text{hence}\quad T_2\le2T_1.$$
:::

Rates add up, times do not. Whoever improves $T_1$ and leaves $T_\varphi$ as it is moves the problem: at some point it is the sign that rules.

**The frequencies wobble.** Part of the disorder comes from a slower cause. A magnetic field, a nearby charge shift the frequency of the qubit by an amount $\delta$ that changes from one run to the next and stays fixed during each. The phase advances by $\delta t$, and the average over many trials shrinks. If the deviations follow a bell curve of width $\sigma$, the contrast of the [Ramsey fringes](unit:qubit-4) falls as $e^{-(\sigma t)^2/2}$, often long before $T_2$.

::: lettura The echo, phase by phase
{"w":454,"h":146,"items":[{"t":"poly","pts":[[106.0,62.0],[105.5,68.9],[103.8,75.6],[101.2,82.0],[97.6,87.9],[93.1,93.1],[87.9,97.6],[82.0,101.2],[75.6,103.8],[68.9,105.5],[62.0,106.0],[55.1,105.5],[48.4,103.8],[42.0,101.2],[36.1,97.6],[30.9,93.1],[26.4,87.9],[22.8,82.0],[20.2,75.6],[18.5,68.9],[18.0,62.0],[18.5,55.1],[20.2,48.4],[22.8,42.0],[26.4,36.1],[30.9,30.9],[36.1,26.4],[42.0,22.8],[48.4,20.2],[55.1,18.5],[62.0,18.0],[68.9,18.5],[75.6,20.2],[82.0,22.8],[87.9,26.4],[93.1,30.9],[97.6,36.1],[101.2,42.0],[103.8,48.4],[105.5,55.1],[106.0,62.0]],"c":"muted","w":1.4},{"t":"line","p":[62,62,101.6,62.0],"c":"ax","w":2},{"t":"line","p":[62,62,101.6,62.0],"c":"ax","w":2},{"t":"line","p":[62,62,101.6,62.0],"c":"ax","w":2},{"t":"line","p":[62,62,101.6,62.0],"c":"ax","w":2},{"t":"line","p":[62,62,101.6,62.0],"c":"ax","w":2},{"t":"text","p":[62,130],"s":"start","size":14.5,"c":"ax"},{"t":"arrow","p":[111,62,125,62],"c":"muted","w":1.8},{"t":"poly","pts":[[216.0,62.0],[215.5,68.9],[213.8,75.6],[211.2,82.0],[207.6,87.9],[203.1,93.1],[197.9,97.6],[192.0,101.2],[185.6,103.8],[178.9,105.5],[172.0,106.0],[165.1,105.5],[158.4,103.8],[152.0,101.2],[146.1,97.6],[140.9,93.1],[136.4,87.9],[132.8,82.0],[130.2,75.6],[128.5,68.9],[128.0,62.0],[128.5,55.1],[130.2,48.4],[132.8,42.0],[136.4,36.1],[140.9,30.9],[146.1,26.4],[152.0,22.8],[158.4,20.2],[165.1,18.5],[172.0,18.0],[178.9,18.5],[185.6,20.2],[192.0,22.8],[197.9,26.4],[203.1,30.9],[207.6,36.1],[211.2,42.0],[213.8,48.4],[215.5,55.1],[216.0,62.0]],"c":"muted","w":1.4},{"t":"line","p":[172,62,184.2,99.7],"c":"force","w":3,"parte":"a"},{"t":"line","p":[172,62,204.0,85.3],"c":"force","w":2,"parte":"a"},{"t":"line","p":[172,62,211.6,62.0],"c":"force","w":2,"parte":"a"},{"t":"line","p":[172,62,204.0,38.7],"c":"force","w":2,"parte":"a"},{"t":"line","p":[172,62,184.2,24.3],"c":"force","w":3,"parte":"a"},{"t":"circle","p":[184.2,24.3,5.5],"c":"force","parte":"a"},{"t":"text","p":[172,130],"s":"they spread","size":14.5,"c":"force","parte":"a"},{"t":"arrow","p":[221,62,235,62],"c":"muted","w":1.8},{"t":"poly","pts":[[326.0,62.0],[325.5,68.9],[323.8,75.6],[321.2,82.0],[317.6,87.9],[313.1,93.1],[307.9,97.6],[302.0,101.2],[295.6,103.8],[288.9,105.5],[282.0,106.0],[275.1,105.5],[268.4,103.8],[262.0,101.2],[256.1,97.6],[250.9,93.1],[246.4,87.9],[242.8,82.0],[240.2,75.6],[238.5,68.9],[238.0,62.0],[238.5,55.1],[240.2,48.4],[242.8,42.0],[246.4,36.1],[250.9,30.9],[256.1,26.4],[262.0,22.8],[268.4,20.2],[275.1,18.5],[282.0,18.0],[288.9,18.5],[295.6,20.2],[302.0,22.8],[307.9,26.4],[313.1,30.9],[317.6,36.1],[321.2,42.0],[323.8,48.4],[325.5,55.1],[326.0,62.0]],"c":"muted","w":1.4},{"t":"line","p":[282,62,294.2,24.3],"c":"accent","w":3,"parte":"p"},{"t":"line","p":[282,62,314.0,38.7],"c":"accent","w":2,"parte":"p"},{"t":"line","p":[282,62,321.6,62.0],"c":"accent","w":2,"parte":"p"},{"t":"line","p":[282,62,314.0,85.3],"c":"accent","w":2,"parte":"p"},{"t":"line","p":[282,62,294.2,99.7],"c":"accent","w":3,"parte":"p"},{"t":"circle","p":[294.2,99.7,5.5],"c":"accent","parte":"p"},{"t":"text","p":[282,130],"s":"they flip","size":14.5,"c":"accent","parte":"p"},{"t":"arrow","p":[331,62,345,62],"c":"muted","w":1.8},{"t":"poly","pts":[[436.0,62.0],[435.5,68.9],[433.8,75.6],[431.2,82.0],[427.6,87.9],[423.1,93.1],[417.9,97.6],[412.0,101.2],[405.6,103.8],[398.9,105.5],[392.0,106.0],[385.1,105.5],[378.4,103.8],[372.0,101.2],[366.1,97.6],[360.9,93.1],[356.4,87.9],[352.8,82.0],[350.2,75.6],[348.5,68.9],[348.0,62.0],[348.5,55.1],[350.2,48.4],[352.8,42.0],[356.4,36.1],[360.9,30.9],[366.1,26.4],[372.0,22.8],[378.4,20.2],[385.1,18.5],[392.0,18.0],[398.9,18.5],[405.6,20.2],[412.0,22.8],[417.9,26.4],[423.1,30.9],[427.6,36.1],[431.2,42.0],[433.8,48.4],[435.5,55.1],[436.0,62.0]],"c":"muted","w":1.4},{"t":"line","p":[392,62,431.6,62.0],"c":"force2","w":2,"parte":"r"},{"t":"line","p":[392,62,431.6,62.0],"c":"force2","w":2,"parte":"r"},{"t":"line","p":[392,62,431.6,62.0],"c":"force2","w":2,"parte":"r"},{"t":"line","p":[392,62,431.6,62.0],"c":"force2","w":2,"parte":"r"},{"t":"line","p":[392,62,431.6,62.0],"c":"force2","w":2,"parte":"r"},{"t":"text","p":[392,130],"s":"they meet","size":14.5,"c":"force2","parte":"r"}]}
---
$$\parte{a}{\delta\,\tfrac t2}\;\longrightarrow\;\parte{p}{-\delta\,\tfrac t2}\;\longrightarrow\;\parte{r}{-\delta\,\tfrac t2+\delta\,\tfrac t2=0}$$

[a] halfway : each hand has accumulated its phase, and the fan is open
[p] the pulse : an $X$ swaps $\ket0$ and $\ket1$, and the sign of each phase is reversed
[r] at the end : the second half cancels the first, whatever $\delta$ is
:::

The echo was discovered by Erwin Hahn in $1950$, on atomic nuclei, and has remained a basic tool of magnetic resonance. Announcements in fact give two values: $T_2^*$, measured without an echo, and $T_2$, measured with one or more pulses. The second is usually larger, and an honest comparison keeps them distinct.

::: legge Error due to waiting
A short wait $t$ lowers the average fidelity by about

$$1-F\approx\frac t{6T_1}+\frac t{3T_2}.$$

No gate can err less than this, because even the best gate takes some time.
:::

::: metodo Interpretation of the times of a machine
1. Divide $T_1$ and $T_2$ by the duration of a gate: what counts is the ratio, more than the microseconds.
2. Check that $T_2\le2T_1$. If it is much smaller, the problem is the sign.
3. Compare $T_2^*$ and $T_2$: a large difference points to slow disturbances, which the echo cancels.
4. Compute the minimum error per gate and compare it with the stated one.
:::

::: approfondimento Progress in coherence times
In $1999$ the first superconducting qubit lost its coherence in a few billionths of a second. In $2025$ a Princeton group published a transmon of tantalum on silicon with $T_1$ up to $1.68$ milliseconds. In the same year neutral atoms held by tweezers of light reached $12.6$ seconds of coherence, with more than six thousand atoms together. A single ytterbium ion, protected by a long series of echoes, passed the hour in $2021$. The ranking is misleading, however: the gates of atoms and ions last much longer than those of circuits, and what decides is the ratio between the two times.
:::

## The proofs {#dimostrazione}

**The exponential.** In an interval $\tfrac tN$ the share of $\ket1$ is multiplied by $1-\tfrac t{NT_1}$. After $N$ intervals the factor is $\bigl(1-\tfrac t{NT_1}\bigr)^N$, which for large $N$ tends to $e^{-t/T_1}$. $\square$

**The relation between the times.** The [decay](unit:matrici-densita-e-canali-3) with $\gamma=1-e^{-t/T_1}$ multiplies $x$ and $y$ by $\sqrt{1-\gamma}=e^{-t/2T_1}$. The disturbances of the sign multiply them by $e^{-t/T_\varphi}$. The product is $e^{-t/T_2}$ with $\tfrac1{T_2}=\tfrac1{2T_1}+\tfrac1{T_\varphi}$, and the last term is positive or zero. $\square$

**The average of the hands.** If $\delta$ follows a [normal](unit:variabili-continue-2) of mean zero and deviation $\sigma$, the average of $\cos\delta t$ is $e^{-(\sigma t)^2/2}$. With the echo every final phase is zero, and the average is $1$ whatever $\sigma$ is. $\square$

**The cost of waiting.** The three factors are $e^{-t/T_2},e^{-t/T_2},e^{-t/T_1}$, and the average fidelity is $\tfrac12+\tfrac13e^{-t/T_2}+\tfrac16e^{-t/T_1}$. For small $t$ we substitute $e^{-u}\approx1-u$. $\square$

## Worked examples {#esempi}

::: esempio Characteristic times of a processor
A superconducting processor has $T_1=68$ and $T_2=89$ microseconds. What is $T_\varphi$? What is the minimum error of a gate of $25$ nanoseconds? And of a wait of $500$ nanoseconds, while other qubits are being read?

**The sign.** $\tfrac1{89}-\tfrac1{136}\approx0.00388$: $T_\varphi\approx258$ microseconds.

**The gate.** $\tfrac{0.025}{6\cdot68}+\tfrac{0.025}{3\cdot89}\approx1.5\cdot10^{-4}$.

**The wait.** Twenty times more: $3.1\cdot10^{-3}$, three errors every thousand waits.

**The reading.** In a crowded circuit the idle qubits err more than those at work. That is why echo pulses are given even to those that wait.
:::

::: esempio Comparison of measurements with and without echo
Without the echo the contrast falls to $\tfrac1e$ in $5$ microseconds, with the echo in $60$. How much do the frequencies wobble?

**The spread.** Neglecting $T_2$, $\tfrac{(\sigma t)^2}2=1$ with $t=5$: $\sigma=\tfrac{\sqrt2}5\approx0.28$ radians per microsecond.

**In frequency.** Divided by $2\pi$: about $45$ kilohertz. On a five-gigahertz qubit it is one part in a hundred thousand.

**The reading.** The gain of twelve times says that the disturbance is slow: it stays fixed for the whole duration of a trial.
:::

::: esempio Error accumulated in a long circuit
A program has a thousand layers of $50$ nanoseconds, on a qubit with $T_1=68$ microseconds. With what probability does a $\ket1$ reach the end?

**The duration.** $50$ microseconds.

**The probability.** $e^{-50/68}\approx0.48$.

**With a hundred qubits** all in $\ket1$ it would be $0.48^{100}$, less than one in $10^{31}$. Lengthening $T_1$ helps up to a point. Beyond it, errors must be corrected during the computation.
:::

```python With and without the echo, with fixed or moving disturbances
from math import cos, exp, pi
from statistics import NormalDist

T1, T2, sigma = 68.0, 89.0, 0.28              # microseconds, radians per microsecond
deviations = [sigma * NormalDist().inv_cdf((k + 0.5) / 2000) for k in range(2000)]

def contrast(t, echo, drift=0.0):
    """Average of the hands; the drift changes the frequency during the trial."""
    total = 0
    for k, d in enumerate(deviations):
        v = drift * (k % 21 - 10) / 6              # each trial has its own
        if echo:
            phase = -(d * t / 2 + v * t * t / 8) + d * t / 2 + 3 * v * t * t / 8
        else:
            phase = d * t + v * t * t / 2
        total += cos(phase)
    return exp(-t / T2) * abs(total) / len(deviations)

print("   t   no echo     echo      echo and drift")
for t in (2, 5, 10, 20, 40):
    print(f"{t:4} {contrast(t, False):9.3f} {contrast(t, True):10.3f} {contrast(t, True, 0.004):11.3f}")

print(f"T_phi = {1 / (1 / T2 - 1 / (2 * T1)):.0f} microseconds")
for name, t in (("gate", 0.025), ("wait", 0.5)):
    print(f"{name}: 1 - F = {0.5 - exp(-t / T1) / 6 - exp(-t / T2) / 3:.2e}")
print(f"spread: {1000 * sigma / (2 * pi):.0f} kHz")
>>> uscita
   t   no echo     echo      echo and drift
   2     0.836      0.978       0.978
   5     0.355      0.945       0.945
  10     0.018      0.894       0.889
  20     0.000      0.799       0.735
  40     0.000      0.638       0.076
T_phi = 258 microseconds
gate: 1 - F = 1.55e-04
wait: 1 - F = 3.09e-03
spread: 45 kHz
```

With fixed frequencies the echo leaves only the loss $e^{-t/T_2}$. If the frequency moves during the trial, the recovery worsens with time, and a single pulse is no longer enough.

## Common mistakes {#errori}

::: errore Time $T_1$ understood as a deadline
$T_1$ is a time scale, with no precise deadline. After $T_1$ one qubit in three is still in $\ket1$, and the computation had become unreliable long before.
:::

::: errore Absolute times compared across machines
Ten seconds with one-microsecond gates and a hundred microseconds with twenty-nanosecond gates are compared by dividing: ten million gates against five thousand. Then one looks at the error of the gates, which is often the real limit.
:::

::: errore Echo applied to the energy loss
The echo cancels what stays fixed during the trial. The lost energy and the fast disturbances remain. It is a correction made without knowing what the error was, and so it can repair only one type of error.
:::

## Exercises {#esercizi}

::: esercizio Survival probability [base]
$T_1=100$ microseconds. With what probability does $\ket1$ last $30$ microseconds? After how long does $90\%$ remain?
>>> soluzione
**The probability.** $e^{-0.3}\approx0.74$.
---
**The time.** $-100\ln0.9\approx10.5$ microseconds.
:::

::: esercizio Pure dephasing time [base]
$T_1=80$ and $T_2=100$ microseconds. What is $T_\varphi$? If $T_1$ is doubled, what does $T_2$ become?
>>> soluzione
**The sign.** $\tfrac1{100}-\tfrac1{160}=0.00375$: $T_\varphi\approx267$ microseconds.
---
**Doubling.** $\tfrac1{320}+0.00375=0.006875$: $T_2\approx145$ microseconds, less than double.
:::

::: esercizio Values incompatible with the limit [medio]
A press release states $T_1=70$ and $T_2=150$ microseconds. What does not add up? What explanation may have produced it?
>>> soluzione
**The limit.** $T_2$ can reach $140$ microseconds, twice $T_1$.
---
**The explanations.** The two measurements were made on different qubits, or at different moments: $T_1$ fluctuates from hour to hour. Or they are the best values of each, instead of the averages.
:::

::: esercizio Dephasing from a frequency distribution [medio]
The frequencies of a qubit are spread in a bell curve with deviation $10$ kilohertz. After how long is the contrast one half, without the echo and neglecting $T_2$?
>>> soluzione
**The width.** $\sigma=2\pi\cdot0.01\approx0.0628$ radians per microsecond.
---
**The time.** $\tfrac{(\sigma t)^2}2=\ln2$: $t=\tfrac{\sqrt{2\ln2}}\sigma\approx\tfrac{1.177}{0.0628}\approx18.7$ microseconds.
:::

::: esercizio Double echo with linear drift [avanzato]
During the trial the frequency shifts at constant speed: $\delta(t)=\delta_0+vt$. How much phase remains after an echo halfway? And with two pulses, at one quarter and three quarters of the duration $T$?
>>> soluzione
**One pulse.** First half: $\delta_0\tfrac T2+\tfrac{vT^2}8$, with the sign reversed. Second half: $\delta_0\tfrac T2+\tfrac{3vT^2}8$. What remains is $\tfrac{vT^2}4$.
---
**Two pulses.** The signs are $+,-,+$ on stretches of length $\tfrac T4,\tfrac T2,\tfrac T4$. The $\delta_0$ part cancels: $\tfrac14-\tfrac12+\tfrac14=0$.
---
**The drift.** $\tfrac{vT^2}{32}\bigl(1-(9-1)+(16-9)\bigr)=0$. Two pulses cancel the shift at constant speed as well: it is the start of a series, which with more pulses chases faster and faster disturbances. $\square$
:::

## Did you get it? {#domande}

::: domanda Useful measures against dephasing
A qubit has $T_1=100$ and $T_2=10$ microseconds. What is it best to improve?
( ) The contact with the environment that steals energy. | It contributes $\tfrac1{200}$ to the rate $\tfrac1{10}$: almost nothing.
( ) The temperature, because $\ket1$ empties too quickly. | $\ket1$ lasts ten times longer than the agreement.
(x) The disturbances that make the frequency wobble. | $\tfrac1{T_\varphi}=0.1-0.005$: almost all the rate comes from there.
:::

::: domanda Timing of the echo pulse
Why is the echo pulse given exactly halfway through the trial?
( ) To give the energy time to come back. | The lost energy stays in the environment.
( ) Because halfway the fan is widest. | The fan opens more and more, until something stops it.
(x) So that the phase accumulated afterwards is equal to that before, with the opposite sign. | With different times $\delta$ times the difference would remain.
:::

::: domanda Gate duration and quality of the computation
Two machines have the same $T_1$ and $T_2$. In the first the gates last $20$ nanoseconds, in the second $200$. What minimum error per gate do they have?
( ) The first is larger, because fast gates are imprecise. | It can happen, for other reasons: the limit due to coherence goes the opposite way.
( ) The same, because the coherence times are equal. | What counts is the ratio of duration to coherence.
(x) The second is ten times larger. | The error of waiting grows in proportion to time.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $T_1$ measures how long the energy lasts, $T_2$ how long the agreement lasts, and $T_2\le2T_1$.
- Rates add up: $\tfrac1{T_2}=\tfrac1{2T_1}+\tfrac1{T_\varphi}$.
- The echo cancels the disturbances that stay fixed during the trial.
- A wait $t$ costs $\tfrac t{6T_1}+\tfrac t{3T_2}$ of fidelity: what counts is the ratio of gate duration to coherence.
:::

**Before this lesson**: [Quantum channels](unit:matrici-densita-e-canali-3); [Phase interferometry](unit:qubit-4).

**After this lesson**: [Temperature and state preparation](unit:piattaforme-fisiche-1).

**Further reading**: E. L. Hahn, “Spin echoes”, 1950; P. Krantz and others, “A quantum engineer's guide to superconducting qubits”, 2019; M. P. Bland and others, “Millisecond lifetimes and coherence times in 2D transmon qubits”, 2025; H. J. Manetsch and others, “A tweezer array with 6100 highly coherent atomic qubits”, 2025.
