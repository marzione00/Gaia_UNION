---
unit: simulazione-quantistica-3
titolo: Circuits for time evolution
sottotitolo: Collecting an agreement on a single qubit, turning it, and putting everything back
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Evolution of several coupled qubits
In the [Trotter formula](unit:simulazione-quantistica-2) one step contains pieces such as $e^{i\,0.1\,Z_1Z_0}$: a phase that depends on the agreement between two qubits. A machine has turns on one qubit and CNOTs. None of its gates reads an agreement. And if the string involves eight qubits, is an eight-qubit gate needed?
:::

No. CNOTs are enough to bring the agreement onto a single qubit, then an ordinary turn on that one, and the same CNOTs to undo. With eight qubits it takes fourteen CNOTs and one turn.

## The idea in words {#idea}

::: idea A whispered vote
In class one wants to know whether the votes against are even or odd, without revealing the single ones. The first whispers "even" or "odd" to the neighbour according to his own vote; the neighbour adds hers and passes it on. The last announces the result to the teacher, who switches on a green or a red light. Then everyone forgets what they heard.
:::

The whisper is the ladder of CNOTs, the light is the turn $R_z(\theta)$, and the forgetting is the ladder run backwards.

The analogy has two limits.

- In class forgetting is a courtesy. Here it is compulsory: a [qubit that remembers the parity](unit:porte-a-piu-qubit-3) stays entangled with the others and spoils the interferences that follow.
- The teacher hears one result. The turn acts on all the results of the superposition together, giving each its phase, and nobody learns which one it is.

## The guided experiment {#esperimento}

In the laboratory a letter is chosen for each of the four qubits, and the circuit that carries out $e^{-i\theta P/2}$ appears. Below are the probabilities starting from $\ket{0000}$.

::: previsione String with an inner identity
The string is $XIZY$: qubit $2$ does not take part. How many CNOTs are needed?
( ) Three, one per letter.
(x) Four.
( ) Six, because the qubits are four.
( ) None: three turns are enough.
>>> esito
The real letters are three. The ladder has two rungs, is run twice, and makes four CNOTs. The qubit with the $I$ stays out, if the machine can connect qubit $3$ to qubit $1$ directly; otherwise swaps are needed too.
:::

::: laboratorio catene
{"vista":"circuito","parola":"IXZZ","giro":0.25,"scelte":[{"nome":"IXZZ","parola":"IXZZ"},{"nome":"ZIIZ","parola":"ZIIZ"},{"nome":"XXXX","parola":"XXXX"},{"nome":"IIYX","parola":"IIYX"}]}
---
Build $ZZZZ$ and then $XXXX$: what changes in the circuit, and what in the probabilities? With $XXXX$ take the angle to half a turn. Which configurations appear, and why only two?
:::

With only $Z$s the probabilities stay still, and every configuration receives a phase. With $X$ and $Y$ the qubits flip **all together**: from $\ket{0000}$ one reaches only $\ket{0000}$ and $\ket{1111}$, never halfway.

## The formalism {#formalismo}

A string $P$ is worth $+1$ or $-1$, so $P^2=I$, and the series of the exponential splits in two: $e^{-i\theta P/2}=\cos\tfrac\theta2\,I-i\sin\tfrac\theta2\,P$. It is a turn by an angle $\theta$ with the string in place of the axis.

::: lettura CNOT ladder for the parity
{"w":436,"h":198,"items":[{"t":"line","p":[34,40,420,40],"c":"muted","w":1.8},{"t":"text","p":[20,45],"s":"2","size":15,"c":"muted"},{"t":"line","p":[34,92,420,92],"c":"muted","w":1.8},{"t":"text","p":[20,97],"s":"1","size":15,"c":"muted"},{"t":"line","p":[34,144,420,144],"c":"muted","w":1.8},{"t":"text","p":[20,149],"s":"0","size":15,"c":"muted"},{"t":"line","p":[84,40,84,103],"c":"force","w":2.2,"parte":"u"},{"t":"circle","p":[84,40,5],"c":"force","parte":"u"},{"t":"poly","pts":[[95.0,92.0],[94.8,94.1],[94.2,96.2],[93.1,98.1],[91.8,99.8],[90.1,101.1],[88.2,102.2],[86.1,102.8],[84.0,103.0],[81.9,102.8],[79.8,102.2],[77.9,101.1],[76.2,99.8],[74.9,98.1],[73.8,96.2],[73.2,94.1],[73.0,92.0],[73.2,89.9],[73.8,87.8],[74.9,85.9],[76.2,84.2],[77.9,82.9],[79.8,81.8],[81.9,81.2],[84.0,81.0],[86.1,81.2],[88.2,81.8],[90.1,82.9],[91.8,84.2],[93.1,85.9],[94.2,87.8],[94.8,89.9],[95.0,92.0]],"c":"force","w":2.2,"parte":"u"},{"t":"line","p":[73,92,95,92],"c":"force","w":2.2,"parte":"u"},{"t":"line","p":[136,92,136,155],"c":"force","w":2.2,"parte":"u"},{"t":"circle","p":[136,92,5],"c":"force","parte":"u"},{"t":"poly","pts":[[147.0,144.0],[146.8,146.1],[146.2,148.2],[145.1,150.1],[143.8,151.8],[142.1,153.1],[140.2,154.2],[138.1,154.8],[136.0,155.0],[133.9,154.8],[131.8,154.2],[129.9,153.1],[128.2,151.8],[126.9,150.1],[125.8,148.2],[125.2,146.1],[125.0,144.0],[125.2,141.9],[125.8,139.8],[126.9,137.9],[128.2,136.2],[129.9,134.9],[131.8,133.8],[133.9,133.2],[136.0,133.0],[138.1,133.2],[140.2,133.8],[142.1,134.9],[143.8,136.2],[145.1,137.9],[146.2,139.8],[146.8,141.9],[147.0,144.0]],"c":"force","w":2.2,"parte":"u"},{"t":"line","p":[125,144,147,144],"c":"force","w":2.2,"parte":"u"},{"t":"line","p":[308,92,308,155],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[308,92,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[319.0,144.0],[318.8,146.1],[318.2,148.2],[317.1,150.1],[315.8,151.8],[314.1,153.1],[312.2,154.2],[310.1,154.8],[308.0,155.0],[305.9,154.8],[303.8,154.2],[301.9,153.1],[300.2,151.8],[298.9,150.1],[297.8,148.2],[297.2,146.1],[297.0,144.0],[297.2,141.9],[297.8,139.8],[298.9,137.9],[300.2,136.2],[301.9,134.9],[303.8,133.8],[305.9,133.2],[308.0,133.0],[310.1,133.2],[312.2,133.8],[314.1,134.9],[315.8,136.2],[317.1,137.9],[318.2,139.8],[318.8,141.9],[319.0,144.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[297,144,319,144],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[360,40,360,103],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[360,40,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[371.0,92.0],[370.8,94.1],[370.2,96.2],[369.1,98.1],[367.8,99.8],[366.1,101.1],[364.2,102.2],[362.1,102.8],[360.0,103.0],[357.9,102.8],[355.8,102.2],[353.9,101.1],[352.2,99.8],[350.9,98.1],[349.8,96.2],[349.2,94.1],[349.0,92.0],[349.2,89.9],[349.8,87.8],[350.9,85.9],[352.2,84.2],[353.9,82.9],[355.8,81.8],[357.9,81.2],[360.0,81.0],[362.1,81.2],[364.2,81.8],[366.1,82.9],[367.8,84.2],[369.1,85.9],[370.2,87.8],[370.8,89.9],[371.0,92.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[349,92,371,92],"c":"accent","w":2.2,"parte":"d"},{"t":"rect","p":[189.0,128,66,32],"c":"force2","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[222,150],"s":"Rz(θ)","size":17,"c":"ax","i":true,"parte":"r"},{"t":"text","p":[110,186],"s":"collects the parity","size":14.5,"c":"force","parte":"u"},{"t":"text","p":[334,186],"s":"undoes it","size":14.5,"c":"accent","parte":"d"}]}
---
$$e^{-i\theta\,ZZZ/2}=\parte{d}{V^\dagger}\;\parte{r}{R_z(\theta)_0}\;\parte{u}{V}$$

[u] $V$ : the CNOTs going down: at the end qubit $0$ contains the parity of all three
[r] $R_z(\theta)_0$ : a single turn, which gives $e^{-i\theta/2}$ if the parity is even and $e^{i\theta/2}$ if it is odd
[d] $V^\dagger$ : the same CNOTs in reverse: the parity is erased, the phase stays
:::

**The other letters.** An $X$ is a $Z$ seen from the side: $HZH=X$. One puts an $H$ before the ladder and one after. For the $Y$ one needs $S^\dagger$ and $H$ before, $H$ and $S$ after.

::: legge Cost of a Pauli string
If the string $P$ has $w$ letters different from $I$, the circuit of $e^{-i\theta P/2}$ uses $2(w-1)$ CNOTs, a single turn $R_z(\theta)$ and at most $4w$ fixed one-qubit gates, whatever $\theta$ is.
:::

::: metodo Circuit of a Trotter step
1. Write $H$ as a sum of strings and collect in groups the strings that commute.
2. Every string $a_kP_k$ becomes a turn by an angle $\theta_k=2a_k\delta$, with its ladder.
3. Within a group the strings with no qubits in common are carried out **at the same moment**.
4. Neighbouring identical CNOTs are cancelled, and the circuit is adapted to the [connections](unit:universalita-e-compilazione-3) of the machine.
:::

**The Ising chain.** The bonds are divided into two turns: first those between $1$ and $0$, between $3$ and $2$ and so on, then the others. Each turn lasts two layers of CNOTs with a rotation in the middle. A step therefore has four layers of CNOTs **for any length**: with a hundred spins the gates are more, and the duration is the same.

Many machines also have the bond as a single gate, $R_{zz}(\theta)=e^{-i\theta ZZ/2}$. Ion traps do it with one gate instead of two, and the error falls with the angle: a short step, with small turns, costs little.

::: approfondimento Jordan-Wigner transformation
The electrons of a molecule or of a metal are written on qubits with a translation from $1928$, due to Pascual Jordan and Eugene Wigner: one qubit per place, $1$ if it is occupied. Swapping two electrons changes the sign of the state, and to take this into account a hop from place $p$ to place $q$ becomes $X\,Z\cdots Z\,X$ and $Y\,Z\cdots Z\,Y$, with a $Z$ on every place in between. The strings grow with the distance. For a molecule with $100$ orbitals they are millions, and a large part of the research consists in reducing them, collecting them, or changing translation.
:::

## The proofs {#dimostrazione}

**The ladder collects the parity.** A CNOT from qubit $a$ to qubit $b$ sends $\ket{x_a,x_b}$ to $\ket{x_a,x_a\oplus x_b}$. Going down from $w-1$ to $0$, every qubit receives the sum of those above: at the end qubit $0$ contains $x_{w-1}\oplus\cdots\oplus x_0$. The turn then multiplies the configuration by $e^{-i\theta/2}$ if the parity is $0$ and by $e^{i\theta/2}$ if it is $1$, that is by $e^{-i\theta z/2}$, where $z$ is the value of $Z\cdots Z$. The reversed ladder brings the configurations back as they were, each with its phase. Since it holds for every configuration, it holds for every superposition. $\square$

**Changing letter.** If $U$ is unitary and $UZU^\dagger=P$, then $Ue^{-i\theta Z/2}U^\dagger=e^{-i\theta P/2}$: it is enough to apply $U$ and $U^\dagger$ to the two pieces of $\cos\tfrac\theta2I-i\sin\tfrac\theta2Z$. With $U=H$ we have $HZH=X$. With $U=SH$ we have $S(HZH)S^\dagger=SXS^\dagger=Y$; the first gate to carry out is $U^\dagger=HS^\dagger$, that is $S^\dagger$ and then $H$. $\square$

**The count.** $w$ qubits are connected with $w-1$ CNOTs, run twice. Every $X$ adds two gates, every $Y$ four. $\square$

## Worked examples {#esempi}

::: esempio Circuit of an Ising bond
In the chain with $J=1$ and a step $\delta=0.1$, write the circuit of the bond between qubits $1$ and $0$.

**The angle.** The piece is $e^{-i(-J)\delta Z_1Z_0}=e^{i\,0.1\,Z_1Z_0}$. Compared with $e^{-i\theta ZZ/2}$ it gives $\theta=-2J\delta=-0.2$.

**The circuit.** CNOT from $1$ to $0$, $R_z(-0.2)$ on qubit $0$, CNOT from $1$ to $0$.

**Check.** On $\ket{00}$ the parity is even: phase $e^{i\,0.1}$. On $\ket{01}$ it is odd: $e^{-i\,0.1}$. It is what $e^{i\,0.1\,ZZ}$ does.
:::

::: esempio Gates and depth for a chain
Twenty spins, fifty second-order steps. How many CNOTs, and how many layers?

**The CNOTs.** $19$ bonds, two CNOTs each, fifty times: $1900$.

**The layers.** Four per step: $200$. With gates of $70$ nanoseconds they last $14$ microseconds, less than the coherence times of a good transmon.

**The error.** With one fault every thousand gates the probability that no CNOT errs is $0.999^{1900}\approx15\%$. The limit, here, is the faults and not the time.
:::

::: esempio Entangled state generated by XXX
Apply $e^{-i\theta\,XXX/2}$ to $\ket{000}$. For which $\theta$ is a state with the two configurations on a par obtained?

**The formula.** $\cos\tfrac\theta2\ket{000}-i\sin\tfrac\theta2\ket{111}$, because $XXX$ flips all three.

**The angle.** $\tfrac\theta2=45°$, that is $\theta=90°$. An entangled state of three is born, with four CNOTs.
:::

```python Checking the ladder against the exponential
from qiskit import QuantumCircuit
from qiskit.circuit.library import PauliEvolutionGate
from qiskit.quantum_info import Operator, Pauli

def ladder(letters, theta):
    n = len(letters)
    qc = QuantumCircuit(n)
    # the first letter is the qubit with the largest number
    active = [(n - 1 - k, p) for k, p in enumerate(letters) if p != "I"]
    for q, p in active:
        if p == "Y":
            qc.sdg(q)
        if p in "XY":
            qc.h(q)
    qubit = [q for q, _ in active]
    pairs = list(zip(qubit, qubit[1:]))
    for a, b in pairs:
        qc.cx(a, b)
    qc.rz(theta, qubit[-1])
    for a, b in reversed(pairs):
        qc.cx(a, b)
    for q, p in active:
        if p in "XY":
            qc.h(q)
        if p == "Y":
            qc.s(q)
    return qc

for p in ("ZZ", "XX", "IXZZ", "XIZY", "YYYYY"):
    qc = ladder(p, 0.7)
    exact = QuantumCircuit(len(p))
    exact.append(PauliEvolutionGate(Pauli(p), 0.35), range(len(p)))   # exp(-i 0.35 P)
    equal = Operator(qc) == Operator(exact)
    print(f"{p:6} CNOT {qc.count_ops().get('cx', 0)}   depth {qc.depth():2}   equal {equal}")
>>> uscita
ZZ     CNOT 2   depth  3   equal True
XX     CNOT 2   depth  5   equal True
IXZZ   CNOT 4   depth  7   equal True
XIZY   CNOT 4   depth  7   equal True
YYYYY  CNOT 8   depth 13   equal True
```

The Qiskit function receives the time, our ladder the angle $\theta$: the factor of two is all there, and it is the most common source of simulations that run at twice the speed.

## Common mistakes {#errori}

::: errore Omission of the reversed ladder
Without the reversed ladder qubit $0$ keeps the parity. The turn is right, and everything that comes after is wrong.
:::

::: errore Separate rotations in place of a joint one
$e^{-i\theta ZZ/2}$ differs from an $R_z$ on each qubit: two separate turns never create entanglement, the bond does.
:::

::: errore Factor of two and sign of the angle
The term $aP$ for a time $\delta$ is $e^{-ia\delta P}$, so $\theta=2a\delta$. With $a=-J$ the angle is negative.
:::

## Exercises {#esercizi}

::: esercizio CNOT count for three strings [base]
How many CNOTs are needed in all for $e^{-i\alpha\,ZIIZ/2}$, $e^{-i\beta\,IYYI/2}$ and $e^{-i\gamma\,XXXX/2}$? Which two can be carried out at the same moment?
>>> soluzione
**The CNOTs.** Two letters, two letters, four letters: $2+2+6=10$.
---
**Together.** $ZIIZ$ uses qubits $3$ and $0$, $IYYI$ qubits $2$ and $1$: they have no qubits in common.
:::

::: esercizio Circuit of the string YX [base]
Write in order the gates of $e^{-i\theta\,YX/2}$.
>>> soluzione
**Before.** $S^\dagger$ and $H$ on qubit $1$, which has the $Y$; $H$ on qubit $0$.
---
**In the middle.** CNOT from $1$ to $0$, $R_z(\theta)$ on qubit $0$, CNOT from $1$ to $0$.
---
**After.** $H$ and $S$ on qubit $1$; $H$ on qubit $0$.
:::

::: esercizio Square lattice of sixteen spins [medio]
Sixteen spins form a $4\times4$ grid, with a bond for every pair of neighbours. How many CNOTs does a step have, and in how many layers can they be carried out?
>>> soluzione
**The bonds.** Three for every row and three for every column: $4\cdot3+4\cdot3=24$. The CNOTs are $48$.
---
**The layers.** An inner spin has four bonds, which go at different moments. Four turns are enough: odd horizontal, even horizontal, odd vertical, even vertical. Each turn has two layers of CNOTs: eight.
:::

::: esercizio Tree collection of the parity [medio]
For a string with eight letters the ladder puts seven CNOTs one after another. Arrange them instead as a tree, in pairs. How many layers are needed on the way in? Does the number of CNOTs change?
>>> soluzione
**The tree.** In the first layer four pairs reduce eight parities to four, in the second to two, in the third to one: three layers instead of seven.
---
**The CNOTs.** $4+2+1=7$, the same. Time is gained, provided the machine connects those qubits.
:::

::: esercizio Ladder shared by two strings [avanzato]
You want to carry out $e^{-i\alpha\,ZZI/2}$ and right after $e^{-i\beta\,ZZZ/2}$. Separately they cost six CNOTs. Show how to do it with four.
>>> soluzione
**The parity halfway.** Going down, after the first CNOT (from $2$ to $1$) qubit $1$ contains $x_2\oplus x_1$: it is already the parity of $ZZI$.
---
**The circuit.** CNOT $2\to1$, $R_z(\alpha)$ on qubit $1$, CNOT $1\to0$, $R_z(\beta)$ on qubit $0$, CNOT $1\to0$, CNOT $2\to1$.
---
**Why it holds.** Put the two separate circuits in a row. The CNOT $2\to1$ that closes the first and the one that opens the second are neighbours and identical: they cancel. $\square$
:::

## Did you get it? {#domande}

::: domanda Purpose of the reversed ladder
Why are the CNOTs repeated in reverse after the turn?
( ) To double the angle. | The angle is decided by the turn, once only.
( ) To correct the errors of the first CNOTs. | It adds some: every extra gate can err.
(x) To erase the parity and leave only the phase. | Otherwise a qubit stays entangled with the answer.
:::

::: domanda Duration of a step for long chains
The chain goes from ten to a hundred spins, with the same number of steps. What happens to the duration of the circuit?
( ) It grows ten times. | That is how the number of gates grows.
(x) It stays the same. | The bonds with no qubits in common are carried out together, in two turns.
( ) It doubles with every spin. | What doubles are the amplitudes of whoever simulates with pencil and paper.
:::

::: domanda Effect of an XX rotation
$e^{-i\theta\,XX/2}$ is applied to $\ket{00}$. Which configurations can a measurement give?
( ) Only $00$: the phase changes. | That is what $ZZ$ would do.
(x) Only $00$ and $11$. | $XX$ flips the two qubits together.
( ) All four. | It would happen with two separate turns.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $e^{-i\theta P/2}=\cos\tfrac\theta2I-i\sin\tfrac\theta2P$: a turn with a string in place of the axis.
- A ladder of CNOTs brings the parity onto one qubit, an $R_z$ turns it into a phase, the reversed ladder erases it.
- $w$ letters cost $2(w-1)$ CNOTs; $X$ and $Y$ are reduced to $Z$ with one-qubit gates.
- Strings with no qubits in common are carried out together: the duration of a step does not depend on the length of the chain.
:::

**Before this lesson**: [The Trotter formula](unit:simulazione-quantistica-2); [Decomposition of controlled gates](unit:universalita-e-compilazione-2); [Reversible computation and service qubits](unit:porte-a-piu-qubit-3).

**After this lesson**: [Analogue and digital simulators](unit:simulazione-quantistica-4).

**Further reading**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, section 4.7.3; P. Jordan, E. Wigner, “Über das Paulische Äquivalenzverbot”, *Zeitschrift für Physik*, 1928; J. D. Whitfield, J. Biamonte, A. Aspuru-Guzik, “Simulation of electronic structure Hamiltonians using quantum computers”, *Molecular Physics*, 2011.
