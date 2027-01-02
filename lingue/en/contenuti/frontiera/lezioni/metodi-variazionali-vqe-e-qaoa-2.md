---
unit: metodi-variazionali-vqe-e-qaoa-2
titolo: Ansatz and parameter-shift rule
sottotitolo: How a circuit with parameters is chosen, how its slope is measured without approximations and when the slope vanishes
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Derivative of a quantum circuit
A circuit has a hundred angles, and the energy that comes out is a function of a hundred variables. To make it go down one needs the slope along each. In a neural network [backpropagation](unit:gradiente-e-retropropagazione-2) computes it, keeping all the intermediate values. In a quantum circuit the intermediate values are amplitudes: looking at them destroys them. Where does the derivative come from?
:::

It comes from two runs of the same circuit, with the angle shifted by a quarter turn forwards and then backwards. The result is exact, although the shift is enormous. The reason lies in the very simple form that the energy has along every single angle.

## The idea in words {#idea}

::: idea Slope of a known wave
A buoy rises and falls on a perfectly regular wave, of which only the length is known. One wants the slope of the water at a point. One can compare the height at two very close points, and then a small reading error ruins everything. Or one measures a quarter of a wavelength before and a quarter after: on a regular wave the difference between those two heights is **proportional** to the slope in the middle, and the two values are far apart, hence easy to tell from each other.
:::

The wave is the energy as a function of one angle, with the others fixed. Its length is a full turn, for every rotation gate.

The analogy has two limits.

- The regular wave describes **one** angle at a time. All together the angles form a landscape with many valleys.
- The buoy is read once. Every height of the circuit is a mean of many runs, and the slope inherits their uncertainty.

## The guided experiment {#esperimento}

The laboratory shows the landscape of a circuit with two angles, built for a chain of two spins with $J=1$ and $h=0.7$. The blue areas have low energy. The descent follows the measured slope, forty steps in all.

::: previsione Descent with few runs
Every mean is estimated with only ten runs, so every slope is very uncertain. Where does the descent arrive after forty steps?
( ) It gets lost: wrong steps lead far away.
( ) It stays still: noise covers the slope.
(x) Almost at the same bottom as with ideal measurements.
( ) It goes lower than the minimum.
>>> esito
The energy arrives within one per cent of the minimum, $-1.7205$. The errors of a step point at random, and forty steps average them out. It is the same phenomenon that makes [training with small batches](unit:gradiente-e-retropropagazione-3) work: little is spent on every step, and many are taken.
:::

::: laboratorio variazioni
{"vista":"paesaggio","a":2.4,"b":0.4,"passo":0.2,"colpi":0,"campo":0.7,"scelte":[{"nome":"ideal measurements","colpi":0,"passo":0.2},{"nome":"ten runs","colpi":10,"passo":0.2},{"nome":"long step","colpi":0,"passo":1.5}]}
---
Run the descent with ideal measurements, then with ten runs. Take the step to $1$: does it arrive sooner? And above $1$? Touch the plane to start from an orange area: how many valleys do you find, and do they all have the same energy?
:::

With step $1$ a few steps are enough. With $1.5$ the descent bounces from one side to the other and can end elsewhere: it is the same condition on the step as in [ordinary descent](unit:derivate-e-studio-di-funzione-4).

## The formalism {#formalismo}

**The choice of the circuit.** An ansatz is a compromise between three requirements: reaching the wanted state, being short, being easy to tune. Three families are used.

| family | how it is built | strength | weakness |
|---|---|---|---|
| hardware-efficient | layers of turns and native gates | short | ignores the problem |
| inspired by chemistry | moves of one or two electrons | reaches the right states | very long |
| inspired by $H$ | Trotter steps with free angles | few angles | requires more layers |

**Two rules of construction.** Without two-qubit gates the ansatz produces only products, and an entangled ground state stays unreachable. And an angle that acts just before a measurement of its own letter is wasted: $R_z$ followed by a measurement of $Z$ changes nothing.

::: legge Energy along a single angle
If the angle $\theta$ appears in a single gate $e^{-i\theta P/2}$, with $P$ a Pauli string, the mean energy is a single wave:

$$E(\theta)=A+B\cos\theta+C\sin\theta,$$

where $A$, $B$, $C$ depend on the other angles.
:::

::: legge Parameter-shift rule
Under the same conditions

$$E'(\theta)=\frac{E(\theta+\tfrac\pi2)-E(\theta-\tfrac\pi2)}2$$

exactly. If the same angle controls several gates, one gate at a time is shifted and the contributions are added.
:::

::: lettura Slope from two distant values
{"w":436,"h":212,"items":[{"t":"line","p":[19.6,104,416.4,104],"c":"muted","w":1.4},{"t":"poly","pts":[[23.3,104.1],[29.8,111.6],[36.3,119.1],[42.8,126.3],[49.3,133.4],[55.8,140.1],[62.3,146.4],[68.7,152.2],[75.2,157.6],[81.7,162.3],[88.2,166.4],[94.7,169.8],[101.2,172.5],[107.7,174.4],[114.2,175.6],[120.7,176.0],[127.1,175.6],[133.6,174.4],[140.1,172.5],[146.6,169.8],[153.1,166.3],[159.6,162.2],[166.1,157.5],[172.6,152.2],[179.1,146.3],[185.6,140.0],[192.0,133.3],[198.5,126.2],[205.0,119.0],[211.5,111.5],[218.0,104.0],[224.5,96.5],[231.0,89.0],[237.5,81.8],[244.0,74.7],[250.4,68.0],[256.9,61.7],[263.4,55.8],[269.9,50.5],[276.4,45.8],[282.9,41.7],[289.4,38.2],[295.9,35.5],[302.4,33.6],[308.9,32.4],[315.3,32.0],[321.8,32.4],[328.3,33.6],[334.8,35.5],[341.3,38.2],[347.8,41.6],[354.3,45.7],[360.8,50.4],[367.3,55.8],[373.7,61.6],[380.2,67.9],[386.7,74.6],[393.2,81.7],[399.7,88.9],[406.2,96.4],[412.7,103.9]],"c":"muted","w":2.6},{"t":"line","p":[157.8,104,157.8,163.4],"c":"accent","w":1.8,"dash":"4 4","parte":"s"},{"t":"circle","p":[157.8,163.4,6.5],"c":"accent","parte":"s"},{"t":"line","p":[352.6,104,352.6,44.6],"c":"accent","w":1.8,"dash":"4 4","parte":"s"},{"t":"circle","p":[352.6,44.6,6.5],"c":"accent","parte":"s"},{"t":"line","p":[196.3,119.8,314.1,6.9],"c":"force","w":3,"parte":"t"},{"t":"circle","p":[255.2,63.3,6.5],"c":"force","parte":"t"},{"t":"text","p":[243.2,37.3],"s":"slope","size":15,"c":"force","a":"end","parte":"t"},{"t":"text","p":[157.8,200],"s":"θ − π/2","size":15,"c":"accent","i":true,"parte":"s"},{"t":"text","p":[352.6,128],"s":"θ + π/2","size":15,"c":"accent","i":true,"parte":"s"},{"t":"text","p":[255.2,124],"s":"θ","size":16,"c":"force","i":true,"parte":"t"}]}
---
$$\parte{t}{E'(\theta)}=\tfrac12\Bigl(\parte{s}{E(\theta+\tfrac\pi2)-E(\theta-\tfrac\pi2)}\Bigr)$$

[t] $E'(\theta)$ : the slope at the point, which nobody measures directly
[s] $E(\theta\pm\tfrac\pi2)$ : two mean energies of the same circuit, with a single angle changed
:::

::: metodo Gradient of a circuit
1. For every gate with a parameter two copies of the circuit are prepared, with that angle shifted by $+90°$ and by $-90°$.
2. For each the mean energy is estimated, with the readings in the bases that are needed.
3. Half of the difference is the contribution of that gate; the gates with the same angle are added.
4. Update $\theta\leftarrow\theta-\eta\,\nabla E$.
:::

**The cost.** With $p$ gates and $b$ measurement bases a gradient requires $2pb$ circuits, each repeated many times. Backpropagation costs instead as much as two evaluations, whatever $p$ is. With a thousand parameters the difference is a factor of a thousand, and it limits the size of the circuits that can be trained.

::: definizione Barren plateau
A landscape has a **barren plateau** if, choosing the angles at random, the variance of every derivative falls exponentially with the number $n$ of qubits.
:::

::: legge Variance of the derivative and global cost
On $\ket{0\dots0}$ a turn $R_x(\theta_j)$ is applied to every qubit, with random angles. If the cost is $1-\text{Pr}(\text{all zero})$, the variance of every derivative is $\tfrac18\bigl(\tfrac38\bigr)^{n-1}$. If it is the mean of the costs of the single qubits, $1-\tfrac1n\sum_j\text{Pr}(x_j=0)$, it is $\tfrac1{8n^2}$.
:::

A typical derivative of size $\sigma$ is told apart from noise with about $\tfrac1{\sigma^2}$ runs. With twenty qubits the global cost requires a billion of them, the local one three thousand. The same happens to deep circuits without structure, whatever the cost: by dint of mixing, every point resembles the mean.

::: approfondimento Remedies and their price
One starts from angles close to a simple solution, layers are added a little at a time, shallow circuits with local costs are used, or circuits constrained by a symmetry. An article of $2025$ in *Nature Communications* observes a coincidence, however: in almost all the cases in which the absence of the plateau has been **proved**, an ordinary method that simulates the circuit has also been found. The structure that makes the landscape walkable is often the same that makes it computable. Well-chosen starting points and problems in which the data are born quantum remain outside.
:::

## The proofs {#dimostrazione}

**The energy is a single wave.** Write the circuit as $W\,e^{-i\theta P/2}\,V$. Let $\ket\phi=V\ket{0\dots0}$ and $K=W^\dagger HW$. With $e^{-i\theta P/2}=cI-isP$, $c=\cos\tfrac\theta2$, $s=\sin\tfrac\theta2$,

$$E(\theta)=\bra{\phi}(cI+isP)K(cI-isP)\ket{\phi}=c^2\langle K\rangle+s^2\langle PKP\rangle+cs\,\langle i(PK-KP)\rangle.$$

The identities $c^2=\tfrac{1+\cos\theta}2$, $s^2=\tfrac{1-\cos\theta}2$, $cs=\tfrac{\sin\theta}2$ give the form $A+B\cos\theta+C\sin\theta$. $\square$

**The rule.** A quarter turn changes $\cos\theta$ into $\mp\sin\theta$ and $\sin\theta$ into $\pm\cos\theta$. So $E(\theta\pm\tfrac\pi2)=A\mp B\sin\theta\pm C\cos\theta$, and half the difference is $-B\sin\theta+C\cos\theta=E'(\theta)$. $\square$

**The two variances.** $R_x(\theta)\ket0$ gives $0$ with probability $\cos^2\tfrac\theta2$. The global cost is $1-\prod_j\cos^2\tfrac{\theta_j}2$, and its derivative with respect to $\theta_1$ is $\tfrac12\sin\theta_1\prod_{j\ge2}\cos^2\tfrac{\theta_j}2$, with zero mean. The variance is the product of the means of the squares: $\tfrac14\cdot\tfrac12$ for the first factor and $\overline{\cos^4}=\tfrac38$ for each of the other $n-1$. In the local cost the derivative is $\tfrac1{2n}\sin\theta_1$, with variance $\tfrac1{4n^2}\cdot\tfrac12$. $\square$

## Worked examples {#esempi}

::: esempio Gradient at the starting point
For the chain of two spins with $h=0.7$ the circuit gives $E(a,b)=-\cos^2b-\sin a\,\sin^2b-1.4\cos a\,\sin b$. Compute the slope along $a$ at $(2.4;\,0.4)$ with the rule, knowing that $E(2.4+\tfrac\pi2;\,0.4)=-0.3683$ and $E(2.4-\tfrac\pi2;\,0.4)=-1.3284$.

**The rule.** $\tfrac{-0.3683+1.3284}2=0.4801$.

**The check.** $\partial_aE=-\cos a\sin^2b+1.4\sin a\sin b=0.1118+0.3683=0.4801$. The two values agree in all the digits.
:::

::: esempio Parameter shared by two gates
Two qubits start from $\ket{00}$ and receive the same turn $R_y(b)$. We have $\langle ZZ\rangle=\cos^2b$. Derive the derivative by shifting one gate at a time, then both together.

**One at a time.** With different angles $\langle ZZ\rangle=\cos b_1\cos b_0$. Shifting $b_1$: $\tfrac{-\sin b\cos b-\sin b\cos b}2=-\sin b\cos b$. The same for $b_0$. The sum is $-2\sin b\cos b=-\sin2b$, the right derivative.

**Both together.** $\tfrac{\sin^2b-\sin^2b}2=0$. The method fails: the shared angle produces a wave of double frequency, and a quarter turn skips half of it.
:::

::: esempio Runs for a gradient
An ansatz on eight qubits has four layers, each with one $R_y$ turn and one $R_z$ turn per qubit. The energy is measured in two bases, with $1000$ runs each. What does a gradient cost?

**The parameters.** $8\cdot2\cdot4=64$.

**The runs.** $64\cdot2\cdot2\cdot1000=256\,000$. At ten thousand runs per second they are twenty-six seconds; two hundred steps of descent last an hour and a half.
:::

```qiskit Size of the shift and uncertainty
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

rng = np.random.default_rng(3)
J, h, a, b = 1.0, 0.7, 2.4, 0.4

def probabilities(a, b, base):
    qc = QuantumCircuit(2)
    qc.ry(a, 0)
    qc.cx(0, 1)
    qc.ry(b, [0, 1])
    if base == "X":
        qc.h([0, 1])
    return Statevector(qc).probabilities()

signs = {"Z": -J * np.array([1, -1, -1, 1]), "X": -h * np.array([2, 0, 0, -2])}   # values of 00, 01, 10, 11

def energy(a, b, readings, times):
    total = 0
    for base in "ZX":
        counts = rng.multinomial(readings, probabilities(a, b, base), size=times)
        total = total + counts @ signs[base] / readings
    return total

true = -np.cos(a) * np.sin(b) ** 2 + 2 * h * np.sin(a) * np.sin(b)
print(f"true slope {true:.4f}")
print("shift         mean estimate uncertainty")
for s in (0.01, 0.1, 0.5, np.pi / 2):
    d = (energy(a + s, b, 1000, 4000) - energy(a - s, b, 1000, 4000)) / (2 * np.sin(s))
    print(f"{s:8.2f}      {d.mean():8.4f}      {d.std():8.4f}")
>>> uscita
true slope 0.4801
shift         mean estimate uncertainty
    0.01        0.5184        2.8078
    0.10        0.4741        0.2891
    0.50        0.4794        0.0571
    1.57        0.4796        0.0253
```

All the estimates are right on average, because one divides by $2\sin s$. The uncertainty, instead, is a hundred times smaller with the quarter turn: it pays to shift as much as possible.

## Common mistakes {#errori}

::: errore Numerical derivative with small shifts
The difference quotient with $s=0.01$ divides by $0.02$ a difference made almost only of noise. With random readings the smaller the shift, the worse the estimate.
:::

::: errore Simultaneous shift of several gates
The rule holds for one gate at a time. A repeated parameter requires as many shifts as the gates it controls.
:::

::: errore Depth mistaken for quality
Adding layers widens the reachable states, and at the same time adds noise, parameters and risk of a plateau. Often a shorter ansatz, built on the problem, finds a lower energy.
:::

## Exercises {#esercizi}

::: esercizio Check of the rule on a wave [base]
Let $E(\theta)=3+2\cos\theta$. Apply the shift rule at $\theta=30°$ and compare with the derivative.
>>> soluzione
**The two values.** $E(120°)=3-1=2$ and $E(-60°)=3+1=4$.
---
**The rule.** $\tfrac{2-4}2=-1$. The derivative is $-2\sin30°=-1$.
:::

::: esercizio Recognising a useless angle [base]
A qubit receives $R_y(\theta_1)$, then $R_z(\theta_2)$, and $Z$ is measured. Which of the two parameters has zero derivative everywhere? And if $X$ is measured?
>>> soluzione
**Measuring Z.** $\langle Z\rangle=\cos\theta_1$: $R_z$ changes only the phases, and $\theta_2$ is useless.
---
**Measuring X.** $\langle X\rangle=\sin\theta_1\cos\theta_2$: both matter.
:::

::: esercizio Global cost and local cost [medio]
With the formulas of the two variances, how many runs ($\approx1/\sigma^2$) are needed to see a typical derivative with $n=5$ and with $n=10$, in the two cases? From which number of qubits is the local cost better?
>>> soluzione
**Global.** $8\cdot(8/3)^{n-1}$: about $405$ and $55\,000$.
---
**Local.** $8n^2$: $200$ and $800$.
---
**The comparison.** With $n=2,3,4$ the global one requires about $21$, $57$, $152$, the local one $32$, $72$, $128$. The local one is better from $n=4$.
:::

::: esercizio Minimum of a wave from three measurements [medio]
Along an angle one measures $E(0)=1$, $E(90°)=-2$, $E(180°)=-3$. Find $A$, $B$, $C$ and the minimum value without any descent.
>>> soluzione
**The coefficients.** $A+B=1$ and $A-B=-3$ give $A=-1$, $B=2$. From $A+C=-2$ we have $C=-1$.
---
**The minimum.** $A-\sqrt{B^2+C^2}=-1-\sqrt5\approx-3.24$. Three measurements are enough to jump directly to the minimum along that angle: repeating for every angle in turn gives a method that does without the step $\eta$.
:::

::: esercizio Arbitrary shift [avanzato]
Show that for every $s$ with $\sin s\neq0$ we have $E'(\theta)=\tfrac{E(\theta+s)-E(\theta-s)}{2\sin s}$. If every energy has the same uncertainty $\sigma_E$, which $s$ makes that of the derivative smallest?
>>> soluzione
**The formula.** $\cos(\theta+s)-\cos(\theta-s)=-2\sin\theta\sin s$ and $\sin(\theta+s)-\sin(\theta-s)=2\cos\theta\sin s$. So $E(\theta+s)-E(\theta-s)=2\sin s\,(-B\sin\theta+C\cos\theta)$.
---
**The uncertainty.** The difference has uncertainty $\sqrt2\,\sigma_E$, the derivative $\tfrac{\sigma_E}{\sqrt2\,|\sin s|}$. It is smallest when $|\sin s|=1$, that is $s=\tfrac\pi2$, and is worth $\tfrac{\sigma_E}{\sqrt2}$. $\square$
:::

## Did you get it? {#domande}

::: domanda Exactness of the rule
A shift of $90°$ is very large. For which reason is the derivative exact?
( ) Because all functions behave like this for large angles. | With a repeated gate the same formula fails.
(x) Because along an angle the energy is a single wave, of known period. | Two suitable values determine it as far as needed.
( ) Because quantum measurements are exact. | They have an uncertainty, which passes to the derivative.
:::

::: domanda Remedy against a plateau
With twenty qubits the descent does not move from the initial value, whichever random start is tried. Which remedy acts on the cause?
( ) A longer step $\eta$. | It multiplies the noise too, and the direction stays random.
(x) A shallower circuit, with a reasoned start and a local cost. | This way the variance of the derivative falls like a power of $n$.
( ) A method that compares only the values, without derivatives. | On a plateau the differences between the values are exponentially small too.
:::

::: domanda States reachable by an ansatz
An ansatz has only one-qubit turns, in fifty layers. The ground state sought is entangled. What is found?
(x) The best energy among the product states, above the true one. | Without two-qubit gates there is no entanglement.
( ) An energy below the true one. | The variational principle forbids it.
( ) The true minimum, because the layers are many. | Fifty turns on the same qubit are equivalent to one.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Along every angle the energy is $A+B\cos\theta+C\sin\theta$.
- The exact derivative is half the difference between the values at $+90°$ and $-90°$, one gate at a time.
- A gradient costs two circuits per gate and per basis, much more than backpropagation.
- Global costs and deep circuits without structure produce plateaus: the slope falls exponentially with the qubits.
:::

**Before this lesson**: [Variational principle and VQE](unit:metodi-variazionali-vqe-e-qaoa-1); [Training algorithms](unit:gradiente-e-retropropagazione-3); [Decomposition into Euler angles](unit:porte-a-un-qubit-3).

**After this lesson**: [QAOA and maximum cut](unit:metodi-variazionali-vqe-e-qaoa-3).

**Further reading**: K. Mitarai, M. Negoro, M. Kitagawa, K. Fujii, “Quantum circuit learning”, *Physical Review A*, 2018; M. Schuld and others, “Evaluating analytic gradients on quantum hardware”, *Physical Review A*, 2019; J. R. McClean and others, “Barren plateaus in quantum neural network training landscapes”, *Nature Communications*, 2018; M. Cerezo and others, “Cost function dependent barren plateaus in shallow parametrized quantum circuits”, *Nature Communications*, 2021; M. Cerezo and others, “Does provable absence of barren plateaus imply classical simulability?”, *Nature Communications*, 2025.
