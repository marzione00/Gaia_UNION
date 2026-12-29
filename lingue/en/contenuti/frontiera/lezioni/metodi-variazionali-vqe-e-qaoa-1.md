---
unit: metodi-variazionali-vqe-e-qaoa-1
titolo: Variational principle and VQE
sottotitolo: A circuit with a knob, a mean energy that always stays above the true one and an ordinary computer that turns the knob
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Bond energy of hydrogen
Two protons and two electrons: the hydrogen molecule. How much energy is needed to break it? The answer is the difference between two minimum energies, that of the molecule and that of the two distant atoms. [Phase estimation](unit:stima-di-fase-4) would know how to find them, with a circuit that is long and almost without errors. You have a machine that errs once in a thousand and fades after a few hundred gates. What can you ask of it?
:::

One can ask it a little at a time: preparing a state with a short circuit, measuring its mean energy, starting again. An ordinary computer takes care of deciding which state to try next. The idea dates from $2014$, and the guarantee that supports it is much older: no state has a mean energy below the lowest one.

## The idea in words {#idea}

::: idea The floor under the fog
You are in a valley covered with fog and want to know the height of the lowest point. You see only the altimeter in your hand. Every place where you stop gives you a true height, hence a number that lies **above** the bottom, or at most level with it. The more places you try, the more the estimate comes down, and the bottom never lets it pass below. If your last reading is two hundred metres, the bottom is at two hundred or less.
:::

The valley is the set of states, the height is the mean energy, the bottom is the energy of the ground state.

The analogy has two limits.

- The altimeter gives a single number. The mean energy of a state is an average of many random readings, and has its own uncertainty: an unlucky estimate can end up slightly below the bottom.
- In a valley one can go anywhere. A circuit with few knobs reaches only some states, and the bottom may lie elsewhere.

## The guided experiment {#esperimento}

The laboratory computes the hydrogen molecule in a model with two orbitals. By symmetry two configurations of the electrons remain, that is one qubit: $\ket0$ puts the two electrons together in the orbital that binds, $\ket1$ in the one that pushes apart. The trial state is a single turn, $R_y(\theta)\ket0$.

::: previsione Dissociation of the molecule
With the nuclei at $0.75$ Å the state $\ket0$, without any turn, gets the energy wrong by $21$ thousandths of a hartree. Move the nuclei apart to $3$ Å. By how much is it wrong now?
( ) By less: distant atoms barely disturb each other.
( ) About as before.
(x) More than ten times as much.
( ) It is impossible to tell without a quantum machine.
>>> esito
It is wrong by $278$ thousandths. At a large distance the two atoms are separate, and each electron stays with its own: an agreement that requires both configurations, almost in equal parts. Putting them together in the same orbital costs a great deal. The best turn goes from $-13°$ to $-86°$.
:::

::: laboratorio variazioni
{"vista":"molecola","distanza":0.75,"gradi":0,"scelte":[{"nome":"molecule at equilibrium","distanza":0.75,"gradi":0},{"nome":"nuclei moved apart","distanza":2,"gradi":-13},{"nome":"atoms almost separate","distanza":3,"gradi":0}]}
---
Move the angle until the sentence at the bottom announces chemical precision. Try to go below the dashed line: do you manage? Then take the distance to $2$ Å without touching the angle, and look for the minimum again.
:::

The orange point slides along the curve and touches the dashed line at a single point. Near the minimum the curve is flat: an error of one degree in the angle costs a tenth of a thousandth, one of five degrees three thousandths. This is fortunate, because real circuits always have slightly wrong angles.

## The formalism {#formalismo}

::: definizione Trial state and ansatz
A circuit $U(\theta)$ with parameters $\theta=(\theta_1,\dots,\theta_p)$ prepares the **trial state** $\ket{\psi(\theta)}=U(\theta)\ket{0\dots0}$. The form chosen for the circuit is called an **ansatz**, a German word that means "initial set-up". Its mean energy is $E(\theta)=\bra{\psi(\theta)}H\ket{\psi(\theta)}$.
:::

::: legge Variational principle
If $E_0$ is the smallest eigenvalue of $H$, every state $\ket\psi$ has mean energy

$$\bra{\psi}H\ket{\psi}\ge E_0,$$

and equality holds only if $\ket\psi$ is a ground state.
:::

::: lettura Mean energy and ground level
{"w":436,"h":222,"items":[{"t":"line","p":[40.0,128,410.0,128],"c":"muted","w":1.4},{"t":"line","p":[40.0,209.2,40.0,23.6],"c":"muted","w":1.4},{"t":"line","p":[40.0,190.6,410.0,190.6],"c":"accent","w":2.2,"dash":"6 5","parte":"v"},{"t":"poly","pts":[[40.0,47.3],[46.1,51.5],[52.1,56.2],[58.2,61.5],[64.3,67.4],[70.4,73.7],[76.4,80.3],[82.5,87.3],[88.6,94.4],[94.6,101.8],[100.7,109.2],[106.8,116.5],[112.8,123.8],[118.9,130.9],[125.0,137.8],[131.1,144.3],[137.1,150.4],[143.2,156.0],[149.3,161.1],[155.3,165.7],[161.4,169.5],[167.5,172.7],[173.5,175.2],[179.6,177.0],[185.7,177.9],[191.8,178.1],[197.8,177.6],[203.9,176.2],[210.0,174.1],[216.0,171.3],[222.1,167.8],[228.2,163.6],[234.2,158.8],[240.3,153.4],[246.4,147.5],[252.5,141.2],[258.5,134.5],[264.6,127.6],[270.7,120.4],[276.7,113.0],[282.8,105.6],[288.9,98.3],[295.0,91.0],[301.0,83.9],[307.1,77.1],[313.2,70.6],[319.2,64.5],[325.3,58.9],[331.4,53.9],[337.4,49.4],[343.5,45.6],[349.6,42.4],[355.7,40.0],[361.7,38.3],[367.8,37.4],[373.9,37.3],[379.9,37.9],[386.0,39.3],[392.1,41.5],[398.1,44.4],[404.2,47.9]],"c":"force","w":3.2,"parte":"m"},{"t":"circle","p":[80.5,84.9,5.5],"c":"force","parte":"m"},{"t":"circle","p":[138.3,151.5,5.5],"c":"force","parte":"m"},{"t":"circle","p":[190.3,178.2,7],"c":"force2","parte":"b"},{"t":"text","p":[262,36],"s":"mean energy","size":15,"c":"force","parte":"m"},{"t":"text","p":[404,210],"s":"lowest energy","size":15,"c":"accent","a":"end","parte":"v"},{"t":"text","p":[190.3,154],"s":"the best","size":15,"c":"force2","parte":"b"},{"t":"text","p":[404,122],"s":"θ","size":17,"c":"muted","i":true}]}
---
$$\parte{m}{E(\theta)}\;\ge\;\parte{b}{\min_\theta E(\theta)}\;\ge\;\parte{v}{E_0}$$

[m] $E(\theta)$ : the mean energy of the trial state, a curve that can be measured point by point
[b] $\min_\theta E(\theta)$ : the best that circuit can do: it is the answer of the method
[v] $E_0$ : the true lowest level: it stays below if the circuit is too poor to reach it
:::

::: metodo VQE, variational quantum eigensolver
1. Write $H=\sum_ka_kP_k$ as a sum of Pauli strings and choose an ansatz.
2. The quantum machine prepares $\ket{\psi(\theta)}$ and measures every $\langle P_k\rangle$, many times.
3. An ordinary computer sums $E(\theta)=\sum_ka_k\langle P_k\rangle$ and proposes a new $\theta$.
4. Repeat until $E$ stops going down.
:::

**The molecule in one line.** For hydrogen at $0.75$ Å the model gives, in hartrees,

$$H=-0.3387\,I-0.7775\,Z+0.1818\,X.$$

The $Z$ distinguishes the two configurations, the $X$ mixes them. With $\ket{\psi(\theta)}=R_y(\theta)\ket0$ we have $\langle Z\rangle=\cos\theta$ and $\langle X\rangle=\sin\theta$, so $E(\theta)=-0.3387-0.7775\cos\theta+0.1818\sin\theta$.

::: legge Second-order error
Let $F=|\braket{e_0}{\psi}|^2$ be the [fidelity](unit:matrici-densita-e-canali-3) of $\ket\psi$ with the ground state $\ket{e_0}$, $\Delta$ the gap between $E_0$ and the next level, $E_{\max}$ the highest level. Then

$$(1-F)\,\Delta\;\le\;\bra{\psi}H\ket{\psi}-E_0\;\le\;(1-F)\,(E_{\max}-E_0).$$
:::

If the amplitudes are wrong by $\epsilon$, $1-F$ is worth about $\epsilon^2$, and so is the error of the energy. It can also be read in reverse: an energy close to $E_0$ guarantees a close state, provided the gap is large.

**What precision costs.** Chemists ask for errors below $1.6$ thousandths of a hartree, one kilocalorie per mole: it is **chemical precision**, enough to predict the speed of a reaction within an order of magnitude. With $N$ readings the uncertainty falls as $\tfrac1{\sqrt N}$. For hydrogen fifty thousand readings are already needed. A molecule with $n$ orbitals has a number of strings that grows as $n^4$, and it is here that the method becomes heavy.

::: approfondimento Origin of the coefficients of the molecule
Every orbital is a sum of three Gaussian bells centred on a nucleus, a choice from $1969$ that chemists call STO-3G. With these the energies of attraction and repulsion are computed on any ordinary computer. Two orbitals and two electrons give four qubits with the translation of Jordan and Wigner; the number of electrons, the spin and the left-right symmetry remove three. So small a basis gets the true energy of hydrogen wrong by a few hundredths of a hartree: VQE finds the minimum **of the model**, and the model must be chosen with the same care.
:::

## The proofs {#dimostrazione}

**The principle.** Let $E_0\le E_1\le\dots$ be the levels and $\ket{e_j}$ the eigenstates, which form an [orthonormal basis](unit:osservabili-e-autovalori-2). Write $\ket\psi=\sum_jc_j\ket{e_j}$ with $\sum_j|c_j|^2=1$. Then

$$\bra{\psi}H\ket{\psi}=\sum_j|c_j|^2E_j\;\ge\;\sum_j|c_j|^2E_0=E_0.$$

The mean energy is a weighted mean of the levels, and a mean stays above the smallest. Equality requires $c_j=0$ whenever $E_j>E_0$. $\square$

**The second-order error.** With a single ground state $F=|c_0|^2$. So $\bra{\psi}H\ket{\psi}-E_0=\sum_{j\ge1}|c_j|^2(E_j-E_0)$. Every difference lies between $\Delta$ and $E_{\max}-E_0$, and the weights add up to $1-F$. $\square$

**It also holds with noise.** A mixed state is a mixture of states $\ket{\psi_i}$ with probabilities $p_i$, and its mean energy is $\sum_ip_i\bra{\psi_i}H\ket{\psi_i}\ge E_0$. Noise shifts the mean energy, and in any case leaves it at $E_0$ or above. $\square$

## Worked examples {#esempi}

::: esempio Minimum of the energy by trigonometry
Find the minimum of $E(\theta)=-0.3387-0.7775\cos\theta+0.1818\sin\theta$ and compare it with the smallest eigenvalue of $H$.

**The part that turns.** $-0.7775\cos\theta+0.1818\sin\theta$ is a wave of amplitude $\sqrt{0.7775^2+0.1818^2}=0.7985$. Its minimum is $-0.7985$.

**The angle.** $\tan\theta=-\tfrac{0.1818}{0.7775}$, that is $\theta\approx-13.2°$.

**The comparison.** $E=-0.3387-0.7985=-1.1372$. The eigenvalues of $aZ+bX$ are $\pm\sqrt{a^2+b^2}$: it is precisely the lowest level. With one qubit a single turn reaches the bottom.
:::

::: esempio Number of readings for chemical precision
How many readings are needed, at the best angle, for the uncertainty of the energy to fall to $1.6$ thousandths?

**One reading.** $Z$ and $X$ give $\pm1$: the variances are $1-\cos^2\theta=0.0518$ and $1-\sin^2\theta=0.9482$. Multiplied by the square of the weights they give $0.0313$ and $0.0313$.

**All the readings.** With $\tfrac N2$ readings per letter the variance of the sum is $\tfrac{2\,(0.0313+0.0313)}{N}=\tfrac{0.125}N$.

**The number.** $N=\tfrac{0.125}{0.0016^2}\approx49\,000$, for a single point of the curve.
:::

::: esempio Dissociation energy
The minimum of the true curve is $-1.1373$ hartrees, at $0.735$ Å. Two separate atoms, in the same model, have $-0.9332$. How much does breaking the molecule cost?

**The difference.** $0.2041$ hartrees, that is $0.2041\cdot27.21\approx5.6$ electronvolts.

**The measurement.** Experiment gives about $4.7$. The gap comes from the basis being too small: no quantum machine, solving this model, would do better.
:::

```python VQE for the hydrogen molecule
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import SparsePauliOp, Statevector

# distance in ångström: weights of I, Z, X in hartrees (STO-3G)
MODEL = {0.75: (-0.3387, -0.7775, 0.1818), 1.5: (-0.6527, -0.2582, 0.2295), 2.5: (-0.6487, -0.0543, 0.2822)}

def state(theta):
    qc = QuantumCircuit(1)
    qc.ry(theta, 0)
    return Statevector(qc)

def descend(energy, theta=0.0, step=0.5):
    while step > 1e-4:                     # look left and right; if stuck, shorten
        new = min((theta, theta - step, theta + step), key=energy)
        if new == theta:
            step /= 2
        theta = new
    return theta

def measure(weights, theta, readings):
    m, z, x = weights
    psi = state(theta)
    total = m
    for weight, gate in ((z, None), (x, "h")):
        qc = QuantumCircuit(1)
        if gate:
            qc.h(0)
        phi = psi.evolve(qc)
        phi.seed(7)
        counts = phi.sample_counts(readings // 2)
        total += weight * (counts.get("0", 0) - counts.get("1", 0)) / (readings // 2)
    return total

print("distance  true      θ=0      VQE      angle    50000 readings")
for d, weights in MODEL.items():
    H = SparsePauliOp.from_list(list(zip("IZX", weights)))
    E = lambda t: state(t).expectation_value(H).real
    t = descend(E)
    true = np.linalg.eigvalsh(H.to_matrix())[0]
    print(f"{d:5.2f}   {true:.4f}  {E(0):.4f}  {E(t):.4f}  {np.degrees(t):6.1f}°   {measure(weights, t, 50000):.4f}")
>>> uscita
distance  true      θ=0      VQE      angle    50000 readings
 0.75   -1.1372  -1.1162  -1.1372   -13.2°   -1.1374
 1.50   -0.9982  -0.9109  -0.9982   -41.6°   -0.9974
 2.50   -0.9361  -0.7030  -0.9361   -79.1°   -0.9362
```

The fourth column coincides with the second. The last one oscillates around it, by about a thousandth and a half: it is the randomness of the readings, and an estimate may even fall below the true value.

## Common mistakes {#errori}

::: errore Minimum of the ansatz and absolute minimum
If the ansatz is too poor, $\min_\theta E(\theta)$ stays above $E_0$, and the machine does not report it. A ceiling does not say how high the floor is.
:::

::: errore Absence of guarantees on speed
No theorem promises it. It is a method of trial and error, like [gradient descent](unit:gradiente-e-retropropagazione-3): it can stop in a wrong valley, and is judged by tests.
:::

::: errore Mean and single reading
No single reading is worth $-1.137$. Every shot gives $\pm1$ for one letter, and the number is born from the weighted sum of many means.
:::

## Exercises {#esercizi}

::: esercizio Minimum of Z + X [base]
Let $H=Z+X$ and $\ket{\psi(\theta)}=R_y(\theta)\ket0$. Compute $E(0)$, $E(90°)$ and $E(180°)$. Which bound does the best of the three give? What is the true minimum?
>>> soluzione
**The three values.** $E(\theta)=\cos\theta+\sin\theta$ gives $1$, $1$ and $-1$. The best guarantees $E_0\le-1$.
---
**The minimum.** $\cos\theta+\sin\theta=\sqrt2\cos(\theta-45°)$, minimal at $\theta=225°$: $E_0=-\sqrt2\approx-1.414$.
:::

::: esercizio Values compatible with the variational principle [base]
For hydrogen at $0.75$ Å the model has $E_0=-1.1371$. One laboratory measures $-1.1290\pm0.0005$, another $-1.1410\pm0.0005$. Which of the two certainly has a defect?
>>> soluzione
**The first.** It lies above by $8.1$ thousandths: an imperfect state, or some noise. It is possible.
---
**The second.** It lies below by $3.9$ thousandths, almost eight times its uncertainty. No state, pure or mixed, can do it: there is an error in the readout or in the correction of the data.
:::

::: esercizio Readings and duration of the search [medio]
With how many readings does the uncertainty of the example fall to half a thousandth? If every reading lasts $100$ microseconds, how long is the wait for one point? And for a search with a hundred points?
>>> soluzione
**The readings.** $\tfrac{0.125}{0.0005^2}=500\,000$: ten times those of before, for an uncertainty about three times smaller.
---
**The time.** $50$ seconds per point, an hour and twenty minutes for a hundred points. And the molecule is the smallest there is.
:::

::: esercizio Bound on the fidelity [medio]
A trial state gives $-1.1200$, with no uncertainty. The gap of the model is $\Delta=1.597$. What is the fidelity with the ground state at least?
>>> soluzione
**The inequality.** $(1-F)\Delta\le-1.1200+1.1371=0.0171$.
---
**The estimate.** $1-F\le\tfrac{0.0171}{1.597}\approx0.0107$, so $F\ge98.9\%$. With only two levels $\Delta=E_{\max}-E_0$, and the estimate is an equality.
:::

::: esercizio First excited level [avanzato]
You have found the ground state $\ket{e_0}$, unique, and want $E_1$ with the same method. Show that $H'=H+\beta\ket{e_0}\!\bra{e_0}$ has $E_1$ as its lowest level, if $\beta$ exceeds the gap. What must be measured in addition?
>>> soluzione
**The new levels.** $H'\ket{e_0}=(E_0+\beta)\ket{e_0}$, and for $j\ge1$ we have $H'\ket{e_j}=E_j\ket{e_j}$, because $\braket{e_0}{e_j}=0$. The eigenstates are the same.
---
**The lowest.** If $\beta>E_1-E_0$, the old level rises above $E_1$, and the minimum becomes $E_1$.
---
**The extra measurement.** $\bra{\psi}H'\ket{\psi}=\bra{\psi}H\ket{\psi}+\beta\,|\braket{e_0}{\psi}|^2$: the similarity with the state already found is needed. It is obtained by running one circuit and then the other in reverse, and counting the zeros. $\square$
:::

## Did you get it? {#domande}

::: domanda Scope of the variational principle
A VQE without noise and with very many readings gives $-7.86$. What can be stated?
(x) The lowest energy is $-7.86$ or less. | Every trial state gives a bound from above.
( ) The lowest energy is $-7.86$. | It would be if the ansatz contained the ground state, and nobody guarantees that.
( ) The lowest energy is $-7.86$ or more. | That would mean that a state had gone below the minimum.
:::

::: domanda Division of tasks in VQE
Which part of VQE is entrusted to the quantum machine?
(x) The preparation of the state and the measurements. | It is the part that would require $2^n$ amplitudes.
( ) The computation of the orbital integrals. | It is done beforehand, with ordinary methods.
( ) The choice of the new angles. | It is the job of the ordinary computer, which sees only the numbers.
:::

::: domanda Quadratic behaviour near the minimum
At the best angle one errs by one degree and the energy worsens by $0.12$ thousandths. By how much does it worsen, roughly, with two degrees?
( ) $0.12$ thousandths: the curve is flat. | It is flat only at the exact point.
(x) $0.49$ thousandths. | Near the minimum the error grows with the square of the angle.
( ) $0.24$ thousandths. | It would be a straight-line growth, as far from the minimum.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The mean energy of any state is a weighted mean of the levels, and stays above the lowest.
- VQE alternates: the quantum machine prepares and measures, the ordinary one chooses the angles.
- An error $\epsilon$ in the state costs about $\epsilon^2$ in the energy.
- Precision is paid for with the square of the readings, and the minimum found is that of the ansatz and of the model.
:::

**Before this lesson**: [Hamiltonian and energy levels](unit:simulazione-quantistica-1); [Commutators and uncertainty](unit:osservabili-e-autovalori-3); [Matrices associated with observables](unit:osservabili-e-autovalori-2).

**After this lesson**: [Ansatz and parameter-shift rule](unit:metodi-variazionali-vqe-e-qaoa-2).

**Further reading**: A. Peruzzo and others, “A variational eigenvalue solver on a photonic quantum processor”, *Nature Communications*, 2014; J. R. McClean, J. Romero, R. Babbush, A. Aspuru-Guzik, “The theory of variational hybrid quantum-classical algorithms”, *New Journal of Physics*, 2016; A. Szabo, N. S. Ostlund, *Modern Quantum Chemistry*, chapters 1 and 3.
