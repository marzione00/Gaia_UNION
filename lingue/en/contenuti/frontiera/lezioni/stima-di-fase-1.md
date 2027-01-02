---
unit: stima-di-fase-1
titolo: The Hadamard test
sottotitolo: An invisible phase becomes a probability, when compared with one who stayed still
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Measurement of the phase of an eigenstate
A laboratory has built a gate $U$. Applied to a certain state $\ket u$ it returns it identical, apart from a phase: $U\ket u=e^{2\pi i\varphi}\ket u$. The measurements before and after the gate give the same results, always. How do we find out the value of $\varphi$?
:::

The question seems idle, and yet many important things are phases of this kind. The energy of a molecule is the speed at which the phase of its state turns. An atomic clock counts the turns of a phase. The period needed to factor a number is hidden in the phases of a multiplication.

A phase alone is invisible. It becomes visible in the comparison between a state that has gone through the gate and one that has avoided it.

## The idea in words {#idea}

::: idea Twin clocks
Two identical clocks are synchronised. One stays at home, the other goes on a journey and comes back. Looking only at the second you see a time, and do not know whether it has gained or lost. Putting them side by side the difference leaps to the eye.
:::

A control qubit in $\ket+$ plays the part of the two clocks: in the branch $\ket0$ the gate does not act, in the branch $\ket1$ it acts. An $H$ at the end puts them side by side.

The analogy has two limits.

- The comparison of two clocks is read at a glance. Here the difference becomes a **probability**, and many repetitions are needed to know it.
- A clock a quarter of an hour fast is told from one a quarter of an hour slow. The probability, alone, confuses them.

## The guided experiment {#esperimento}

In the laboratory the gate has a phase $\varphi$, measured in turns. On the left the hand of the control, on the right the probability of reading $0$ for each possible phase. The dashed line shows all the phases that give the same probability.

::: previsione Amplification of the phase by powers
The phase is $0.2$. Instead of applying the gate once, you apply it four times between the two $H$. What is gained, and what is lost?
( ) The probability becomes four times larger.
(x) A small difference in phase is seen better, and more different phases give the same probability.
( ) Nothing, because each gate adds the same error.
( ) The phase is obtained with only four readings.
>>> esito
The curve is compressed four times: it is steeper, and a small difference moves the probability more. The phases compatible with the same probability go from two to eight. Precision is bought with ambiguity.
:::

::: laboratorio fase
{"vista":"prova","fase":0.2,"potenza":0,"quarto":false,"colpi":100,"seme":3}
---
With the gate used once, which other phase gives the same probability as $0.2$? Tick the box: are the two phases told apart now? Then untick it and bring the repetitions to $16$: how many phases are still possible?
:::

The two readings, with and without the quarter turn, are the two coordinates of the hand: one says how far right it is, the other how far up. Together they fix the angle.

## The formalism {#formalismo}

A state $\ket u$ with $U\ket u=e^{2\pi i\varphi}\ket u$ is called an **eigenstate** of $U$, and the number $\varphi$, between $0$ and $1$, is its phase measured in turns. By the [recoil of the phase](unit:porte-a-piu-qubit-2), if $U$ is controlled the phase passes to the control:

$$\ket+\ket u\;\to\;\frac{\ket0+e^{2\pi i\varphi}\ket1}{\sqrt2}\,\ket u.$$

The target stays $\ket u$, ready to be used again.

::: lettura The phase between two H
{"w":452,"h":162,"items":[{"t":"line","p":[40,44,250,44],"c":"muted","w":1.8},{"t":"line","p":[40,108,262,108],"c":"muted","w":1.8},{"t":"text","p":[22,50],"s":"|0⟩","size":17,"c":"ax"},{"t":"text","p":[22,114],"s":"|u⟩","size":17,"c":"ax"},{"t":"rect","p":[57.0,28,34,32],"c":"body","r":5},{"t":"rect","p":[57.0,28,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[74,50],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[185.0,28,34,32],"c":"body","r":5},{"t":"rect","p":[185.0,28,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[202,50],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[138,44,138,108],"c":"accent","w":2.2,"parte":"u"},{"t":"circle","p":[138,44,5],"c":"accent","parte":"u"},{"t":"rect","p":[121.0,92,34,32],"c":"body","r":5},{"t":"rect","p":[121.0,92,34,32],"c":"accent","r":5,"vuoto":true,"parte":"u"},{"t":"text","p":[138,114],"s":"U","size":16,"c":"ax","i":true,"parte":"u"},{"t":"rect","p":[233,28,34,32],"c":"body","r":5},{"t":"rect","p":[233,28,34,32],"c":"force","r":5,"vuoto":true,"parte":"p"},{"t":"poly","pts":[[260.0,50.0],[259.7,47.4],[258.7,45.0],[257.1,42.9],[255.0,41.3],[252.6,40.3],[250.0,40.0],[247.4,40.3],[245.0,41.3],[242.9,42.9],[241.3,45.0],[240.3,47.4],[240.0,50.0]],"c":"force","w":1.8,"parte":"p"},{"t":"line","p":[250,50,258,36],"c":"force","w":1.8,"parte":"p"},{"t":"text","p":[276,114],"s":"|u⟩","size":17,"c":"ax"},{"t":"line","p":[322,128,442.6,128],"c":"muted","w":1.4},{"t":"line","p":[322,128,322,28.6],"c":"muted","w":1.4},{"t":"poly","pts":[[322.0,36.0],[323.9,36.3],[325.9,37.0],[327.8,38.3],[329.7,40.0],[331.7,42.2],[333.6,44.8],[335.5,47.8],[337.5,51.2],[339.4,55.0],[341.3,59.0],[343.3,63.3],[345.2,67.8],[347.1,72.4],[349.1,77.2],[351.0,82.0],[352.9,86.8],[354.9,91.6],[356.8,96.2],[358.7,100.7],[360.7,105.0],[362.6,109.0],[364.5,112.8],[366.5,116.2],[368.4,119.2],[370.3,121.8],[372.3,124.0],[374.2,125.7],[376.1,127.0],[378.1,127.7],[380.0,128.0],[381.9,127.7],[383.9,127.0],[385.8,125.7],[387.7,124.0],[389.7,121.8],[391.6,119.2],[393.5,116.2],[395.5,112.8],[397.4,109.0],[399.3,105.0],[401.3,100.7],[403.2,96.2],[405.1,91.6],[407.1,86.8],[409.0,82.0],[410.9,77.2],[412.9,72.4],[414.8,67.8],[416.7,63.3],[418.7,59.0],[420.6,55.0],[422.5,51.2],[424.5,47.8],[426.4,44.8],[428.3,42.2],[430.3,40.0],[432.2,38.3],[434.1,37.0],[436.1,36.3],[438.0,36.0]],"c":"force","w":3,"parte":"p"},{"t":"text","p":[380.0,16],"s":"P(0)","size":15,"c":"force","i":true,"parte":"p"},{"t":"line","p":[322,124,322,132],"c":"muted","w":1.4},{"t":"text","p":[322,148],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[380.0,124,380.0,132],"c":"muted","w":1.4},{"t":"text","p":[380.0,148],"s":"1/2","size":13.5,"c":"muted"},{"t":"line","p":[438,124,438,132],"c":"muted","w":1.4},{"t":"text","p":[438,148],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[410.2,150],"s":"φ","size":16,"c":"ax","i":true}]}
---
$$\parte{h}{H}\,\cdot\,\parte{u}{\text{controlled-}U}\,\cdot\,\parte{h}{H}:\qquad\parte{p}{P(0)=\frac{1+\cos2\pi\varphi}2}$$

[h] $H$ : the first divides the two branches, the second compares them
[u] controlled-$U$ : it acts only in the branch $\ket1$, and leaves the phase there
[p] $P(0)$ : $1$ if the gate is still, $0$ if the phase is half a turn
:::

::: legge Hadamard test
For any state $\ket\psi$, the control between two $H$ gives $0$ with probability $\tfrac12\bigl(1+\operatorname{Re}\langle\psi|U|\psi\rangle\bigr)$. If an $S^\dagger$ is added before the last $H$, the probability is $\tfrac12\bigl(1+\operatorname{Im}\langle\psi|U|\psi\rangle\bigr)$. For an eigenstate they are $\tfrac12(1+\cos2\pi\varphi)$ and $\tfrac12(1+\sin2\pi\varphi)$.
:::

**How precise it is.** With $n$ runs the share of zeros fluctuates around $P(0)$, and the typical error on the phase is

$$\Delta\varphi\approx\frac1{2\pi\sqrt n},$$

the same for every $\varphi$. One more decimal digit costs a hundred times more runs.

**Repeating the gate.** Applying $U$ $m$ times within the same run, the control receives the phase $m\varphi$, and the error falls to $\tfrac1{2\pi m\sqrt n}$. For the same number of gates used, it is much better to lengthen the circuit than to repeat it: in one case the error falls as $\tfrac1m$, in the other as $\tfrac1{\sqrt n}$. The price is that only the part of $m\varphi$ after the point is read, and the whole turns are lost.

The solution is to combine: small powers to know where we are, large powers to see the details. It is the [next lesson](unit:stima-di-fase-2).

::: approfondimento Atomic clocks
A caesium clock works like this. A pulse puts each atom in a superposition of two levels, like an $H$. The atom flies free for about half a second, and the phase between the levels turns more than nine billion times per second. A second pulse compares that phase with the oscillator of the laboratory, and the fraction of atoms found in one level says whether the oscillator needs correcting. The longer the flight, the steeper the curve: it is the power $U^m$. The method is due to Norman Ramsey, and the definition of the second rests on this measurement.
:::

## The proofs {#dimostrazione}

**Hadamard test.** After the first $H$ and the controlled gate the state is $\tfrac1{\sqrt2}\bigl(\ket0\ket\psi+\ket1U\ket\psi\bigr)$. The last $H$ puts in $\ket0$ the part $\tfrac12\bigl(\ket\psi+U\ket\psi\bigr)$. The square of its length is

$$\tfrac14\bigl(1+1+\langle\psi|U|\psi\rangle+\langle\psi|U^\dagger|\psi\rangle\bigr)=\tfrac12\bigl(1+\operatorname{Re}\langle\psi|U|\psi\rangle\bigr),$$

because the last two terms are conjugates. With $S^\dagger$ before the last $H$ the branch $\ket1$ receives a factor $-i$, and the real part of $-iz$ is the imaginary part of $z$. $\square$

**The precision.** The share of zeros over $n$ trials has deviation $\sqrt{\tfrac{P(1-P)}n}$. With $P=\tfrac12(1+\cos2\pi\varphi)$ we have $P(1-P)=\tfrac14\sin^22\pi\varphi$, and the slope of the curve is $\bigl|\tfrac{dP}{d\varphi}\bigr|=\pi|\sin2\pi\varphi|$. Dividing the deviation by the slope the sine cancels: $\tfrac{|\sin|}{2\sqrt n}\cdot\tfrac1{\pi|\sin|}=\tfrac1{2\pi\sqrt n}$. Where the curve is flat the probability is close to $0$ or to $1$, and fluctuates less: the two effects compensate. $\square$

## Worked examples {#esempi}

::: esempio Probabilities for the $T$ gate
The gate is $T$ and the eigenstate is $\ket1$. Which probabilities does the test give, with and without the quarter turn?

**The phase.** $T\ket1=e^{i\pi/4}\ket1$: $\varphi=\tfrac18$.

**The probabilities.** $\cos45°=\sin45°\approx0.707$: both are $0.854$.

**The reading.** The first, alone, is compatible with $\tfrac18$ and with $\tfrac78$. The second with $\tfrac18$ and with $\tfrac38$. Together $\tfrac18$ is left.
:::

::: esempio Cost of a precision of one thousandth
You want to know $\varphi$ with a typical error of a thousandth of a turn. How many runs are needed with a single gate? And with sixteen gates in a row?

**One gate.** $\tfrac1{2\pi\sqrt n}=0.001$ gives $n=\bigl(\tfrac{1000}{2\pi}\bigr)^2\approx25\,300$.

**Sixteen.** The error is divided by $16$, the runs by $256$: about $99$, that is $1584$ gates in all.

**The reading.** Sixteen times fewer gates. But sixteen possible intervals remain, and one must already know which one we are in.
:::

::: esempio Target in a superposition of eigenstates
The gate is $Z$ and the target is $\cos\tfrac\theta2\ket0+\sin\tfrac\theta2\ket1$. What does the Hadamard test measure?

**The mean value.** $\langle\psi|Z|\psi\rangle=\cos^2\tfrac\theta2-\sin^2\tfrac\theta2=\cos\theta$.

**The probability.** $P(0)=\tfrac12(1+\cos\theta)$: the same obtained by measuring the target directly.

**The reading.** Here the test adds nothing. It becomes precious when $U$ is a whole circuit, for which nobody knows a suitable measurement basis.
:::

```qiskit From the readings to the angle
from math import atan2, pi
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

PHASE = 0.2
rng = np.random.default_rng(4)

def test(times, quarter):
    """Qubit 1 controls, qubit 0 is in the eigenstate |1> of the gate P."""
    qc = QuantumCircuit(2)
    qc.x(0)
    qc.h(1)
    for _ in range(times):
        qc.cp(2 * pi * PHASE, 1, 0)
    if quarter:
        qc.sdg(1)
    qc.h(1)
    return Statevector(qc).probabilities([1])[0]

print(f"P(0) = {test(1, False):.4f} and, with the quarter turn, {test(1, True):.4f}")
for n in (100, 10_000, 1_000_000):
    c = 2 * rng.binomial(n, test(1, False)) / n - 1        # estimate of the cosine
    s = 2 * rng.binomial(n, test(1, True)) / n - 1         # estimate of the sine
    print(f"n = {n:8}: phase {atan2(s, c) / (2 * pi) % 1:.5f}   typical error {1 / (2 * pi * n**0.5):.5f}")
p = [test(m, False) for m in (1, 2, 4, 8)]
print("with 1, 2, 4, 8 gates:", " ".join(f"{v:.4f}" for v in p))
>>> uscita
P(0) = 0.6545 and, with the quarter turn, 0.9755
n =      100: phase 0.22843   typical error 0.01592
n =    10000: phase 0.19854   typical error 0.00159
n =  1000000: phase 0.19980   typical error 0.00016
with 1, 2, 4, 8 gates: 0.6545 0.0955 0.6545 0.0955
```

Each time the runs are multiplied by a hundred, one digit is gained. The last line shows the probabilities with the gate repeated: they are cosines of different angles, all of the same phase.

## Common mistakes {#errori}

::: errore Phase sought on the target
The target comes out identical in every case. The phase has passed to the control, and that is what must be read.
:::

::: errore Sign ambiguity of the phase
$\varphi$ and $1-\varphi$ have the same cosine. The second test, with $S^\dagger$, is needed to know which way the hand turns.
:::

::: errore Global phase under control
Under control $U$ and $e^{i\alpha}U$ are different gates, and the test reads different phases. Before trusting the result one must know which of the two the circuit really runs.
:::

## Exercises {#esercizi}

::: esercizio Phases compatible with a probability [base]
The test gives $P(0)=0.75$. Which phases are possible? With the quarter turn we find $P(0)\approx0.067$: which is left?
>>> soluzione
**The cosine.** $\cos2\pi\varphi=0.5$: $2\pi\varphi=60°$ or $300°$, that is $\varphi=\tfrac16$ or $\tfrac56$.
---
**The sine.** $\sin2\pi\varphi=2\cdot0.067-1\approx-0.866$: the hand is low, $\varphi=\tfrac56$.
:::

::: esercizio Phases of three known gates [base]
Find the phase of the eigenstate $\ket1$ for $Z$, $S$ and $T^\dagger$, and the probability of reading $0$ in the simple test.
>>> soluzione
**The phases.** $\tfrac12$, $\tfrac14$, $-\tfrac18$ that is $\tfrac78$.
---
**The probabilities.** $0$, $\tfrac12$, $0.854$. $T$ and $T^\dagger$ give the same number.
:::

::: esercizio Gates needed for one more digit [medio]
You want to go from an error of $0.01$ to one of $0.001$ turns. Starting from $n$ runs with one gate each, compare two ways: increasing $n$, or using $U^{10}$. How many more gates, in proportion?
>>> soluzione
**More runs.** The error falls as $\tfrac1{\sqrt n}$: $100n$ runs are needed, a hundred times the gates.
---
**More gates per run.** With $U^{10}$ the same $n$ runs are enough: ten times the gates.
---
**The condition.** The circuit is ten times longer, and the machine must stay coherent for all that time.
:::

::: esercizio Effect of the loss of coherence [medio]
During the test the control is disturbed, and with probability $q$ its phase becomes random. What is $P(0)$? With $q=0.2$ and $\varphi=0$, which phase would someone unaware of the fault deduce?
>>> soluzione
**The average.** With a random phase $P(0)=\tfrac12$. In all $P(0)=(1-q)\tfrac{1+\cos2\pi\varphi}2+\tfrac q2=\tfrac12\bigl(1+(1-q)\cos2\pi\varphi\bigr)$.
---
**The deception.** With the numbers given $P(0)=0.9$, that is $\cos2\pi\varphi=0.8$ and $\varphi\approx0.10$: a tenth of a turn invented by the noise.
---
**The remedy.** Using sine and cosine together, the noise shortens the hand and leaves its direction right.
:::

::: esercizio Estimate of the trace of a circuit [avanzato]
The target is a register of $n$ qubits in a randomly chosen configuration, different at each run. Prove that the Hadamard test gives on average $\tfrac12\bigl(1+\operatorname{Re}\tfrac{\operatorname{tr}U}{2^n}\bigr)$, where $\operatorname{tr}U$ is the sum of the numbers on the diagonal.
>>> soluzione
**One configuration.** With target $\ket x$ the probability is $\tfrac12\bigl(1+\operatorname{Re}U_{xx}\bigr)$, because $\langle x|U|x\rangle$ is the number on the diagonal at place $x$.
---
**The average.** The configurations are $2^n$ and equally likely: the average of the $U_{xx}$ is $\tfrac{\operatorname{tr}U}{2^n}$.
---
**The use.** A single clean qubit and $n$ completely random qubits estimate a quantity for which no fast ordinary method is known. It is a model of computation studied under the name “one clean qubit”. $\square$
:::

## Did you get it? {#domande}

::: domanda Need for the controlled gate
Applying $U$ directly to $\ket u$, without control, the phase stays hidden. What changes with the control?
( ) The controlled gate turns by twice the angle. | The angle is the same, and it appears elsewhere.
( ) The control measures the target without disturbing it. | Nobody measures the target.
(x) The gate acts in one branch only, and the phase becomes a difference between the two branches. | A difference of phase can be turned into a probability.
:::

::: domanda Determination of the sign of the sine
What is the purpose of repeating the test with an $S^\dagger$ before the last $H$?
(x) To tell $\varphi$ from $1-\varphi$. | The second test reads the sine, which changes sign.
( ) To reduce the statistical error. | That falls by increasing the runs.
( ) To correct the phase of the gate. | The gate stays the same.
:::

::: domanda Ambiguity introduced by the powers
With $U^8$ the test says that $8\varphi$ has fractional part $0.4$. What is $\varphi$?
( ) $3.2$. | A phase lies between $0$ and $1$ turn.
( ) $0.05$. | It is one of the possibilities.
(x) One of eight values, from $0.05$ to $0.925$, at distance $\tfrac18$. | The whole turns of $8\varphi$ have been lost.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- If $U\ket u=e^{2\pi i\varphi}\ket u$, the controlled gate leaves $\ket u$ as it is and turns the control by $\varphi$ turns.
- Between two $H$ we read the cosine, with an extra $S^\dagger$ the sine.
- With $n$ runs the error is $\tfrac1{2\pi\sqrt n}$; with $U^m$ it is divided by $m$.
- High powers see the details and forget the whole turns.
:::

**Before this lesson**: [Phase kickback](unit:porte-a-piu-qubit-2); [Eigenvectors and eigenvalues](unit:autovalori-1).

**After this lesson**: [The phase estimation algorithm](unit:stima-di-fase-2).

**Further reading**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, section 5.2; N. F. Ramsey, “A molecular beam resonance method with separated oscillating fields”, 1950; E. Knill, R. Laflamme, “Power of one bit of quantum information”, 1998.
