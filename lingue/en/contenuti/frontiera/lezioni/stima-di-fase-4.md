---
unit: stima-di-fase-4
titolo: Energy spectra and quantum counting
sottotitolo: What is read when the starting state mixes several phases, and three ways of using it
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Target other than an eigenstate
Phase estimation wants the target in an eigenstate $\ket u$. For a molecule the eigenstates of energy are exactly what we are looking for, and nobody knows how to prepare them. What happens starting from any state?
:::

Something very convenient happens. Every state is a sum of eigenstates, and the reading **chooses one**: its phase comes out, with probability equal to its weight in the sum, and the target is left in that state. Phase estimation is therefore a measurement of energy, carried out with gates.

With the same idea one can build a clock and count the solutions of a problem without finding any.

## The idea in words {#idea}

::: idea A chord and an ear that hears one note
A pianist plays a chord, and a very peculiar listener hears only one note of it, at random, more often those played loud. After listening the chord has changed: only the string that was heard keeps vibrating. Listening again gives the same one.
:::

The notes are the eigenstates, the volume is their weight, the pitch is the phase. To hear the lowest note, which for a molecule is the lowest energy, it is best to play it loud: to prepare a starting state that resembles it.

The analogy has two limits.

- The pitch of a note is heard exactly. The phase is read with the uncertainty of the [previous lesson](unit:stima-di-fase-3), which depends on the number of controls.
- Notes have an order from low to high. Phases lie on a circle, and an energy that is too high reappears on the opposite side.

## The guided experiment {#esperimento}

In the laboratory the starting state contains three levels, with different weights. The dashed lines are the true phases. The button prepares the state and makes a reading.

::: previsione Projection onto an eigenstate
A reading points to the level with phase $0.55$, which weighs $28\%$. Without preparing the state again, you repeat the estimation on the same target. What comes out?
( ) A random level, with the same weights as before.
(x) Almost always the same level.
( ) The heaviest level, because it was the most likely.
( ) Nothing: the target has been destroyed.
>>> esito
The reading has projected the target onto the corresponding eigenstate, and from there the phase no longer changes. It is an important difference from measurements that destroy: here the control is read, and the target stays available.
:::

::: laboratorio fase
{"vista":"livelli","qubit":6,"livelli":[[0.2,0.64],[0.55,0.28],[0.8,0.08]],"casi":0,"buoni":0,"seme":1,"scelte":[{"nome":"three levels","casi":0,"buoni":0,"qubit":6},{"nome":"counting the solutions","casi":64,"buoni":5,"qubit":7}]}
---
Reduce the qubits to three: are the three levels still told apart? Then choose the counting from the menu: the two lines are the two directions of rotation of the Grover step. Change the number of solutions and read the estimate: how many qubits are needed for it to be almost always right?
:::

Each level has its group of columns, as high as its weight. Adding qubits narrows the groups and leaves the weights as they are.

## The formalism {#formalismo}

We write the starting state as a sum of eigenstates, $\ket\psi=\sum_ka_k\ket{u_k}$, with $U\ket{u_k}=e^{2\pi i\varphi_k}\ket{u_k}$. Phase estimation acts on each term:

$$\ket{0\cdots0}\ket\psi\;\to\;\sum_ka_k\ket{\widetilde\varphi_k}\ket{u_k},$$

where $\ket{\widetilde\varphi_k}$ is the register concentrated around $2^t\varphi_k$.

::: legge Projection onto a level
If the phases are far enough apart not to be confused, the reading falls in the group of $\varphi_k$ with probability $|a_k|^2$, and the target is left in $\ket{u_k}$.
:::

**Energies.** A system with energies $E_k$, left to evolve for a time $\tau$, multiplies each level by $e^{-iE_k\tau/\hbar}$. Taking that evolution as the gate $U$, the phase is $\varphi_k=-\tfrac{E_k\tau}{2\pi\hbar}$, up to whole turns. If we know that the energies lie in an interval of width $W$, we choose $\tau<\tfrac{2\pi\hbar}W$, so that two different energies do not end on the same phase.

To have the energy with error $\Delta E$ the system must evolve in all for a time of the order of $\tfrac{2\pi\hbar}{\Delta E}$, however the circuit is organised.

**Counts.** The step $G$ of Grover's search is a [rotation by $2\theta$](unit:algoritmo-di-grover-2), with $\sin^2\theta=\tfrac MN$. Its eigenvalues are $e^{\pm2i\theta}$, that is phases $\pm\tfrac\theta\pi$. A phase estimation with $U=G$ reads them.

::: lettura From the phase to the number of solutions
{"w":460,"h":196,"items":[{"t":"circle","p":[92,104,66],"c":"body"},{"t":"poly","pts":[[158.0,104.0],[157.6,110.9],[156.6,117.7],[154.8,124.4],[152.3,130.8],[149.2,137.0],[145.4,142.8],[141.0,148.2],[136.2,153.0],[130.8,157.4],[125.0,161.2],[118.8,164.3],[112.4,166.8],[105.7,168.6],[98.9,169.6],[92.0,170.0],[85.1,169.6],[78.3,168.6],[71.6,166.8],[65.2,164.3],[59.0,161.2],[53.2,157.4],[47.8,153.0],[43.0,148.2],[38.6,142.8],[34.8,137.0],[31.7,130.8],[29.2,124.4],[27.4,117.7],[26.4,110.9],[26.0,104.0],[26.4,97.1],[27.4,90.3],[29.2,83.6],[31.7,77.2],[34.8,71.0],[38.6,65.2],[43.0,59.8],[47.8,55.0],[53.2,50.6],[59.0,46.8],[65.2,43.7],[71.6,41.2],[78.3,39.4],[85.1,38.4],[92.0,38.0],[98.9,38.4],[105.7,39.4],[112.4,41.2],[118.8,43.7],[125.0,46.8],[130.8,50.6],[136.2,55.0],[141.0,59.8],[145.4,65.2],[149.2,71.0],[152.3,77.2],[154.8,83.6],[156.6,90.3],[157.6,97.1],[158.0,104.0]],"c":"muted","w":1.4},{"t":"arrow","p":[92,104,137.2,55.9],"c":"force","w":3,"parte":"p"},{"t":"text","p":[149.18010899129345,53.888070590186835],"s":"+2θ","size":15,"c":"force","i":true,"a":"start","parte":"p"},{"t":"arrow","p":[92,104,137.2,152.1],"c":"accent","w":3,"parte":"m"},{"t":"text","p":[149.18010899129345,166.11192940981317],"s":"−2θ","size":15,"c":"accent","i":true,"a":"start","parte":"m"},{"t":"line","p":[222,164,446.4,164],"c":"muted","w":1.4},{"t":"rect","p":[240.1,161.7,5,2.3],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[247.0,44.6,5,119.4],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[253.9,159.7,5,4.3],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[405.1,159.7,5,4.3],"c":"accent","r":1.5,"parte":"m"},{"t":"rect","p":[412.0,44.6,5,119.4],"c":"accent","r":1.5,"parte":"m"},{"t":"rect","p":[418.9,161.7,5,2.3],"c":"accent","r":1.5,"parte":"m"},{"t":"text","p":[222,184],"s":"0","size":13.5,"c":"muted"},{"t":"text","p":[442,184],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[332.0,184],"s":"phase read","size":14,"c":"muted"},{"t":"text","p":[332.0,26],"s":"from here the number of solutions","size":14.5,"c":"force2","parte":"n"}]}
---
$$\varphi=\parte{p}{+\frac\theta\pi}\ \text{or}\ \parte{m}{-\frac\theta\pi}\qquad\Longrightarrow\qquad\parte{n}{M=N\sin^2(\pi\varphi)}$$

[p] $+\tfrac\theta\pi$ : the rotation in one direction
[m] $-\tfrac\theta\pi$ : the same in the other direction: it comes out half of the time
[n] $N\sin^2(\pi\varphi)$ : the same for the two signs, so the direction is irrelevant
:::

The uniform state from which the search starts contains the two eigenstates with equal weights, and is already the right preparation.

::: legge Quantum counting
With $t$ controls the box is used $2^t-1$ times. With probability at least $\tfrac8{\pi^2}$ the estimated number is at most $\dfrac{2\pi\sqrt{M(N-M)}}{2^t}+\dfrac{\pi^2N}{2^{2t}}$ away from the true one.
:::

Counting also says whether a solution **exists**, and how many steps to make to look for it. The same method estimates the probability with which any circuit succeeds: in place of the $H$ we put that circuit, as in [amplification](unit:algoritmo-di-grover-4). The error falls as the inverse of the number of uses, instead of the inverse of the root.

::: approfondimento Initial overlap in molecules
Phase estimation reads the lowest energy only if the starting state contains it with a decent weight. For many molecules an approximate ordinary calculation provides a state with weight close to one. For large systems, in which electrons influence one another strongly, that weight can fall quickly, and finding a good start is a problem of its own. In general computing the minimum energy of an arbitrary system is considered hard even for quantum machines: the hope concerns the systems that nature itself brings quickly to their lowest state.
:::

## The proofs {#dimostrazione}

**The reading chooses.** The circuit is linear, and on $\ket{0\cdots0}\ket{u_k}$ it gives $\ket{\widetilde\varphi_k}\ket{u_k}$. On the sum it therefore gives the sum. The probability of reading $y$ is the squared length of $\sum_ka_k\,c_k(y)\ket{u_k}$, where $c_k(y)$ is the amplitude of the reading $y$ for the phase $\varphi_k$. Eigenstates with different eigenvalues are perpendicular, and the terms add up without interfering: $P(y)=\sum_k|a_k|^2|c_k(y)|^2$. If for that $y$ only one $c_k$ is large, the target is left in $\ket{u_k}$, up to small corrections. $\square$

**The error of the counting.** Let $\widetilde\theta=\theta+\eta$ be the angle read, with $|\eta|\le\tfrac\pi{2^t}$. Then

$$\sin^2\widetilde\theta-\sin^2\theta=\sin(2\theta+\eta)\sin\eta.$$

The modulus is at most $\bigl(\sin2\theta+|\eta|\bigr)|\eta|$. Multiplying by $N$, and recalling that $N\sin2\theta=2N\sin\theta\cos\theta=2\sqrt{M(N-M)}$, we have the formula of the law. $\square$

## Worked examples {#esempi}

::: esempio Energies of two coupled spins
Two nearby needles tend to align, and a transverse field disturbs them: the energy is $E=-Z_1Z_0-\tfrac12(X_1+X_0)$, in suitable units with $\hbar=1$. The exact levels are $\pm1$ and $\pm\sqrt2$. With $\tau=\tfrac\pi2$ and six controls, what is read for the lowest level?

**The phase.** $\varphi=-\tfrac{E\tau}{2\pi}=-\tfrac E4$: for $E=-\sqrt2$ it is $0.3536$.

**The reading.** $64\cdot0.3536\approx22.6$: mostly $23$ comes out, which corresponds to $E=-4\cdot\tfrac{23}{64}\approx-1.44$.

**The precision.** A place is worth $\tfrac4{64}=0.0625$. Each extra control halves this step and doubles the evolution time.
:::

::: esempio Quantum counting of five solutions
$N=64$, $t=7$, and we read $y=12$. How many solutions are estimated? With how many uses of the box?

**The angle.** $\varphi=\tfrac{12}{128}$, so $\pi\varphi\approx16.9°$.

**The estimate.** $64\sin^216.9°\approx5.4$: five.

**The cost.** $127$ uses, more than the $64$ trials that suffice to count everything by hand. The advantage comes with large $N$: for a count with a fixed relative error of the order of $\sqrt{\tfrac NM}$ uses are enough.
:::

::: esempio Phase measurements of increasing duration
An atom turns by $\nu T$ turns in a time $T$, and we want to know by how much the frequency $\nu$ of the laboratory is wrong, knowing that the deviation is below half a hertz. Questioning it for $T=1$ second the error on the phase is $0.05$ turns. And with durations $1,2,4,8$ seconds?

**One duration.** $\Delta\nu=0.05$ hertz, without ambiguity because the phase stays below half a turn.

**Four durations.** With $8$ seconds the error is $\tfrac{0.05}8\approx0.006$ hertz. The eight possible values are told apart thanks to the short durations.

**The reading.** It is phase estimation with a single control, with time in place of the powers of the gate.
:::

```qiskit The levels of two magnetic needles
from math import pi, sqrt
import numpy as np
from qiskit import QuantumCircuit
from qiskit.circuit.library import QFTGate, UnitaryGate
from qiskit.quantum_info import SparsePauliOp, Statevector

H = SparsePauliOp(["ZZ", "XI", "IX"], [-1, -0.5, -0.5]).to_matrix()
levels, states = np.linalg.eigh(H)
time, t = pi / 2, 6

def evolve(how_long):
    return states @ np.diag(np.exp(-1j * levels * how_long)) @ states.conj().T

qc = QuantumCircuit(t + 2)                          # 0 and 1: the needles; from 2 up: the controls
qc.h(range(t + 2))
for k in range(t):
    qc.append(UnitaryGate(evolve(time * 2**k)).control(1), [2 + k, 0, 1])
qc.append(QFTGate(t).inverse(), range(2, t + 2))
p = Statevector(qc).probabilities(range(2, t + 2))

print("exact levels:", " ".join(f"{e:+.4f}" for e in levels))
print("weights in the state |++>:", " ".join(f"{abs(sum(states[:, k]) / 2) ** 2:.4f}" for k in range(4)))
for y in np.argsort(-p)[:4]:
    f = y / 2**t
    print(f"reading {y:2}  probability {p[y]:.3f}  energy {-4 * (f - 1 if f > 0.5 else f):+.4f}")

N, M = 64, 5
for t in (5, 7, 9):
    error = 2 * pi * sqrt(M * (N - M)) / 2**t + pi**2 * N / 4**t
    print(f"counting with {t} controls: {2**t - 1:3} uses, error at most {error:.2f}")
>>> uscita
exact levels: -1.4142 -1.0000 +1.0000 +1.4142
weights in the state |++>: 0.8536 0.0000 0.0000 0.1464
reading 23  probability 0.528  energy -1.4375
reading 22  probability 0.186  energy -1.3750
reading 41  probability 0.091  energy +1.4375
reading 24  probability 0.039  energy -1.5000
counting with 5 controls:  31 uses, error at most 3.99
counting with 7 controls: 127 uses, error at most 0.88
counting with 9 controls: 511 uses, error at most 0.21
```

With the needles prepared in $\ket{++}$ only two levels appear, the two that this state contains. The readings gather around $-\sqrt2$ $85\%$ of the time and around $+\sqrt2$ in the others.

## Common mistakes {#errori}

::: errore Mean energy expected from a reading
Each reading gives **one** level. The average of the readings is the mean energy of the state, and no single result is bound to resemble it.
:::

::: errore Evolution time too long
If $\tau$ exceeds $\tfrac{2\pi\hbar}W$ two distant energies can have the same phase. The result is precise and wrong, with no warning sign.
:::

::: errore Counting confused with search
Counting says how many solutions there are and leaves their identity unknown. After counting we know how many steps to make, and the search must be run separately.
:::

## Exercises {#esercizi}

::: esercizio Energy from the reading [base]
In the system of the two needles, with $\tau=\tfrac\pi2$ and $t=6$, the readings $16$ and $48$ come out. Which energies do they indicate?
>>> soluzione
**Sixteen.** $\varphi=\tfrac14$, $E=-4\varphi=-1$.
---
**Forty-eight.** $\varphi=\tfrac34$, that is $-\tfrac14$ on the circle: $E=+1$. The choice between $\tfrac34$ and $-\tfrac14$ is made knowing that the energies are at most $2$ in modulus.
:::

::: esercizio Number of solutions from the reading [base]
$N=1024$ and $t=8$. What is estimated by reading $y=8$? And by reading $y=0$? And $y=248$?
>>> soluzione
**Eight.** $1024\sin^2\tfrac{8\pi}{256}=1024\sin^25.625°\approx9.8$: about ten.
---
**Zero.** No solution, or so few that they escape. With eight controls the first nonzero reading is worth $0.15$ solutions.
---
**Two hundred and forty-eight.** $256-8$: it is the other direction of rotation, and the estimate is the same as for $8$.
:::

::: esercizio Level of small weight [medio]
The starting state contains the lowest level with weight $0.1$. How many preparations are needed to have read it at least once with probability $99\%$? How is the right one recognised among the readings?
>>> soluzione
**How many.** $0.9^n<0.01$: $n>\tfrac{\ln0.01}{\ln0.9}\approx43.7$, so $44$.
---
**Which.** The one with the lowest energy, provided it recurs: an isolated reading may come from the tails of another level. Two readings close to each other are much more convincing.
---
**The price.** The work grows as the inverse of the weight. With amplitude amplification as the inverse of its root.
:::

::: esercizio Choice of the evolution time [medio]
The energies of a molecule lie in an interval $20$ hartree wide, the atomic unit of energy. Chemistry asks for an error of $0.0016$ hartree. How many binary digits are needed? How many times does the gate act with the longest allowed time?
>>> soluzione
**The digits.** A phase covers $20$ hartree in one turn: we need $\tfrac{20}{2^m}<0.0016$, that is $2^m>12\,500$, and $m=14$.
---
**The gates.** With three more controls for safety $t=17$: $131\,071$ applications. Each simulates the evolution of all the electrons, and contains very many gates.
:::

::: esercizio Eigenstates of the Grover iteration [avanzato]
In the basis $\ket B,\ket C$ the Grover step is $G=\begin{pmatrix}\cos2\theta&\sin2\theta\\-\sin2\theta&\cos2\theta\end{pmatrix}$. Find the eigenstates, and prove that the uniform state contains them with the same weight.
>>> soluzione
**The eigenstates.** We try $\ket{g_\pm}=\tfrac1{\sqrt2}(\ket B\pm i\ket C)$. The first component of $G\ket{g_\pm}$ is $\tfrac1{\sqrt2}(\cos2\theta\pm i\sin2\theta)$, the second $\tfrac1{\sqrt2}(-\sin2\theta\pm i\cos2\theta)=\tfrac{\pm i}{\sqrt2}(\cos2\theta\pm i\sin2\theta)$: eigenvalues $e^{\pm2i\theta}$.
---
**The uniform state.** $\ket u=\sin\theta\ket B+\cos\theta\ket C$. The inner product with $\ket{g_\pm}$ is $\tfrac1{\sqrt2}(\sin\theta\mp i\cos\theta)$.
---
**The weights.** The squared modulus is $\tfrac12(\sin^2\theta+\cos^2\theta)=\tfrac12$ for both. $\square$
:::

## Did you get it? {#domande}

::: domanda Repetition of the estimate on the same register
You have done a phase estimation and read an energy. Why can it be useful to repeat it at once on the same target?
(x) To confirm or refine the value, because the target has stayed in the eigenstate. | The second reading falls close to the first.
( ) To read the other levels. | The target now contains only one.
( ) To bring the target back to the initial state. | The starting superposition is lost.
:::

::: domanda Symmetry of the readings in counting
In counting two groups of readings come out, symmetric. Do we need to know which of the two was read?
(x) No, because the number of solutions depends on $\sin^2$. | $\theta$ and $-\theta$ give the same $M$.
( ) Yes, and a second test with $S^\dagger$ is needed. | That is needed when the direction matters.
( ) Yes, otherwise solutions and wrong cases are swapped. | The swap would correspond to $\theta\to90°-\theta$.
:::

::: domanda Cost of the precision on an energy
You want to halve the error on an energy. What must double?
( ) The number of preparations. | It serves to find the right level, and to guard against the tails.
( ) The number of control qubits. | One more is enough.
(x) The total evolution time within a single run. | The error is about $\tfrac{2\pi\hbar}{\text{time}}$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- On a sum of eigenstates phase estimation chooses one, with probability equal to its weight, and tells its phase.
- With $U=e^{-iE\tau/\hbar}$ energies are read; the time $\tau$ must be chosen so that they do not make a whole turn.
- With the Grover step solutions are counted: $M=N\sin^2\pi\varphi$.
- A good start is needed: the level sought must have a decent weight.
:::

**Before this lesson**: [Precision of the estimate](unit:stima-di-fase-3); [Geometric interpretation](unit:algoritmo-di-grover-2).

**After this lesson**: [Factoring and period finding](unit:algoritmo-di-shor-1); [Hamiltonian and energy levels](unit:simulazione-quantistica-1); [Variational principle and VQE](unit:metodi-variazionali-vqe-e-qaoa-1).

**Further reading**: D. S. Abrams, S. Lloyd, “Quantum algorithm providing exponential speed increase for finding eigenvalues and eigenvectors”, 1999; G. Brassard, P. Høyer, A. Tapp, “Quantum counting”, 1998; A. Aspuru-Guzik, A. D. Dutoi, P. J. Love, M. Head-Gordon, “Simulated quantum computation of molecular energies”, 2005.
