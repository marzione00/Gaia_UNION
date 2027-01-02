---
unit: programmazione-in-qiskit-e-q-2
titolo: Qubits, bits, instructions
sottotitolo: The same circuit in Qiskit, Q# and OpenQASM, the order of the digits and decisions made halfway
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Opposite conventions on qubit order
Two colleagues write the same circuit on three qubits: an $X$ on qubit $0$, and then everything is measured. One uses Qiskit and reads `001`. The other uses Q# and reads `[One, Zero, Zero]`. Has one of them made a mistake?
:::

They are both right. The languages describe the same circuit and line up the results in two opposite ways. Whoever moves from one to the other meets a few differences of this kind, and it is better to know them beforehand.

## The idea in words {#idea}

::: idea The third of April or the fourth of March?
“3/4” is the third of April for an Italian and the fourth of March for an American. The day is a single one, and the confusion comes from the writing. Neither habit is better: it is enough to know which one is being read. With strings of bits it is the same.
:::

Qiskit writes the results like a number, with the least important digit on the right: qubit $0$ is the **last** character. Q# returns a list, and the first element is qubit $0$.

The analogy has two limits.

- A wrong date is noticed when the month is $13$. A reversed string of bits is always plausible, and the error stays hidden.
- The languages differ in substance too: in Q# the program can read a measurement and go on accordingly, and the border between building and running almost disappears.

## The guided experiment {#esperimento}

In the laboratory a circuit is written in three languages. The chosen gate lights up in the drawing and in the line that produces it.

::: previsione Order of the arguments of a CNOT
For a CNOT controlled by qubit $1$ on qubit $0$, which language writes the target first?
( ) Qiskit.
( ) Q#.
( ) OpenQASM.
(x) None of the three.
>>> esito
In all three the control comes first and the target last: `qc.cx(1, 0)`, `CNOT(q[1], q[0]);`, `cx q[1], q[0];`. On this there is agreement, and on much else.
:::

::: laboratorio esecuzioni
{"vista":"lingue","scelte":[{"nome":"a pair with two touches","qubit":2,"porte":"H 1; CNOT 1 0; Sdg 0; CP(pi/4) 1 0"},{"nome":"three qubits and inverse gates","qubit":3,"porte":"H 2; CNOT 2 1; T 1; CNOT 2 0; CNOT 0 1; Tdg 1; H 2"},{"nome":"controls on turns and swaps","qubit":3,"porte":"RY(pi/2) 2; CRY(pi/2) 2 1; CSWAP 2 1 0; CCX 2 1 0"}]}
---
Go through the gates and change language while staying on the same one. How does each write the inverse of $S$? And a turn with a control? Find the line in which Q# uses two words instead of a new name.
:::

Qiskit has a name for every variant: `sdg`, `cp`, `cry`. Q# has two words, `Adjoint` and `Controlled`, which are placed before any operation, even one written by you.

## The formalism {#formalismo}

| Action | Qiskit | Q# |
|---|---|---|
| three qubits at $0$ | `QuantumCircuit(3)` | `use q = Qubit[3];` |
| $H$ | `qc.h(0)` | `H(q[0]);` |
| CNOT | `qc.cx(1, 0)` | `CNOT(q[1], q[0]);` |
| $T^\dagger$ | `qc.tdg(0)` | `Adjoint T(q[0]);` |
| controlled $S$ | `qc.cs(1, 0)` | `Controlled S([q[1]], q[0]);` |
| measurement | `qc.measure(0, 0)` | `let b = MResetZ(q[0]);` |

**OpenQASM** is the third. It is plain text, one gate per line, and serves programs to exchange circuits: Qiskit writes and reads it, and many machines accept it.

::: lettura The same reading, two rows of digits
{"w":426,"h":166,"items":[{"t":"line","p":[46,40,112,40],"c":"muted","w":1.8},{"t":"text","p":[28,45],"s":"q0","size":16,"c":"force","i":true,"parte":"a"},{"t":"rect","p":[95,24,34,32],"c":"body","r":5},{"t":"rect","p":[95,24,34,32],"c":"force","r":5,"vuoto":true,"parte":"a"},{"t":"poly","pts":[[122.0,46.0],[121.7,43.4],[120.7,41.0],[119.1,38.9],[117.0,37.3],[114.6,36.3],[112.0,36.0],[109.4,36.3],[107.0,37.3],[104.9,38.9],[103.3,41.0],[102.3,43.4],[102.0,46.0]],"c":"force","w":1.8,"parte":"a"},{"t":"line","p":[112,46,120,32],"c":"force","w":1.8,"parte":"a"},{"t":"text","p":[146,46],"s":"1","size":18,"c":"force","parte":"a"},{"t":"line","p":[46,84,112,84],"c":"muted","w":1.8},{"t":"text","p":[28,89],"s":"q1","size":16,"c":"accent","i":true,"parte":"b"},{"t":"rect","p":[95,68,34,32],"c":"body","r":5},{"t":"rect","p":[95,68,34,32],"c":"accent","r":5,"vuoto":true,"parte":"b"},{"t":"poly","pts":[[122.0,90.0],[121.7,87.4],[120.7,85.0],[119.1,82.9],[117.0,81.3],[114.6,80.3],[112.0,80.0],[109.4,80.3],[107.0,81.3],[104.9,82.9],[103.3,85.0],[102.3,87.4],[102.0,90.0]],"c":"accent","w":1.8,"parte":"b"},{"t":"line","p":[112,90,120,76],"c":"accent","w":1.8,"parte":"b"},{"t":"text","p":[146,90],"s":"1","size":18,"c":"accent","parte":"b"},{"t":"line","p":[46,128,112,128],"c":"muted","w":1.8},{"t":"text","p":[28,133],"s":"q2","size":16,"c":"force2","i":true,"parte":"c"},{"t":"rect","p":[95,112,34,32],"c":"body","r":5},{"t":"rect","p":[95,112,34,32],"c":"force2","r":5,"vuoto":true,"parte":"c"},{"t":"poly","pts":[[122.0,134.0],[121.7,131.4],[120.7,129.0],[119.1,126.9],[117.0,125.3],[114.6,124.3],[112.0,124.0],[109.4,124.3],[107.0,125.3],[104.9,126.9],[103.3,129.0],[102.3,131.4],[102.0,134.0]],"c":"force2","w":1.8,"parte":"c"},{"t":"line","p":[112,134,120,120],"c":"force2","w":1.8,"parte":"c"},{"t":"text","p":[146,134],"s":"0","size":18,"c":"force2","parte":"c"},{"t":"text","p":[222,68],"s":"Qiskit","size":16,"c":"ax","a":"start"},{"t":"rect","p":[287,44,34,36],"c":"force2","r":5,"vuoto":true,"parte":"c"},{"t":"text","p":[304,69],"s":"0","size":19,"c":"force2","parte":"c"},{"t":"text","p":[304,37],"s":"q2","size":13.5,"c":"force2","i":true,"parte":"c"},{"t":"rect","p":[331,44,34,36],"c":"accent","r":5,"vuoto":true,"parte":"b"},{"t":"text","p":[348,69],"s":"1","size":19,"c":"accent","parte":"b"},{"t":"text","p":[348,37],"s":"q1","size":13.5,"c":"accent","i":true,"parte":"b"},{"t":"rect","p":[375,44,34,36],"c":"force","r":5,"vuoto":true,"parte":"a"},{"t":"text","p":[392,69],"s":"1","size":19,"c":"force","parte":"a"},{"t":"text","p":[392,37],"s":"q0","size":13.5,"c":"force","i":true,"parte":"a"},{"t":"text","p":[222,140],"s":"Q#","size":16,"c":"ax","a":"start"},{"t":"rect","p":[287,116,34,36],"c":"force","r":5,"vuoto":true,"parte":"a"},{"t":"text","p":[304,141],"s":"1","size":19,"c":"force","parte":"a"},{"t":"text","p":[304,109],"s":"q0","size":13.5,"c":"force","i":true,"parte":"a"},{"t":"rect","p":[331,116,34,36],"c":"accent","r":5,"vuoto":true,"parte":"b"},{"t":"text","p":[348,141],"s":"1","size":19,"c":"accent","parte":"b"},{"t":"text","p":[348,109],"s":"q1","size":13.5,"c":"accent","i":true,"parte":"b"},{"t":"rect","p":[375,116,34,36],"c":"force2","r":5,"vuoto":true,"parte":"c"},{"t":"text","p":[392,141],"s":"0","size":19,"c":"force2","parte":"c"},{"t":"text","p":[392,109],"s":"q2","size":13.5,"c":"force2","i":true,"parte":"c"},{"t":"arrow","p":[162,78,210,66],"c":"muted","w":2},{"t":"arrow","p":[162,96,210,126],"c":"muted","w":2}]}
---
$$\text{number}=\parte{a}{q_0}+2\,\parte{b}{q_1}+4\,\parte{c}{q_2}$$

[a] $q_0$ : the units digit, on the right in Qiskit and first in Q#
[b] $q_1$ : the digit worth $2$, in the middle in both cases
[c] $q_2$ : the digit worth $4$, on the left in Qiskit
:::

**Three types to keep apart.** A `Qubit` can be passed to an operation, and that is all: reading it or copying its state is impossible. A `Result` is the outcome of a measurement, `Zero` or `One`. An `Int` or a `Double` is an ordinary number. In Qiskit the first two live in two registers, that of the qubits and that of the classical bits, and `measure(q, c)` says from which qubit to which bit.

**Deciding halfway.** Sometimes a gate depends on a measurement just made.

| Language | “if the bit is $1$, apply $X$” |
|---|---|
| Qiskit | `with qc.if_test((0, 1)): qc.x(2)` |
| Q# | `if b == One { X(q[2]); }` |
| OpenQASM | `if (c[0]) x q[2];` |

The Qiskit line adds to the circuit a block with a condition, which the machine will evaluate by itself. In Q# it is an `if` like any other, because the whole program describes what happens during the run.

::: legge Principle of deferred measurement
Measuring a qubit and then applying $U$ to another one if the outcome is $1$ gives the same final probabilities as a $U$ controlled by the first qubit, followed by its measurement.
:::

The law leaves a choice. With the quantum control one saves the wait for the measurement; with the classical decision one saves a two-qubit gate, and the two qubits can be kilometres apart.

::: approfondimento Release of the ancilla qubits
In Q# the qubits taken with `use` last until the end of the block, and must be given back at $\ket0$: otherwise the program stops with an error. It is the rule of [compute and undo](unit:porte-a-piu-qubit-3) turned into a check by the language. The construct `within { … } apply { … }` writes the undoing part by itself.
:::

## The proofs {#dimostrazione}

**The postponed measurement.** The state before the measurement is $a\ket0\ket{\psi_0}+b\ket1\ket{\psi_1}$, with the first qubit to be measured and the others beside it.

**First measure, then decide.** With probability $|a|^2$ one reads $0$ and $\ket{\psi_0}$ is left; with probability $|b|^2$ one reads $1$, applies $U$ and $U\ket{\psi_1}$ is left.

**First control, then measure.** The controlled $U$ produces $a\ket0\ket{\psi_0}+b\ket1U\ket{\psi_1}$. Measuring now one reads $0$ with probability $|a|^2$ and $\ket{\psi_0}$ is left, or $1$ with probability $|b|^2$ and $U\ket{\psi_1}$ is left. Outcomes, probabilities and final states coincide. $\square$

**The order of the digits.** A number $x$ from $0$ to $2^n-1$ is written in only one way as $\sum_k q_k2^k$ with $q_k\in\{0,1\}$. The Qiskit string is $q_{n-1}\cdots q_1q_0$, that is $x$ written in base two. The Q# list is $q_0,q_1,\dots,q_{n-1}$: the same string read from the right. $\square$

## Worked examples {#esempi}

::: esempio Interpretation of a count string
A circuit on four qubits, run a thousand times in Qiskit, gives `{'0110': 740, '1001': 260}`. With what frequency is qubit $1$ equal to $1$? And qubit $3$?

**The positions.** In $0110$ one reads $q_3q_2q_1q_0$: $q_3=0$, $q_2=1$, $q_1=1$, $q_0=0$.

**Qubit 1.** It is $1$ in the first string and $0$ in the second: $74\%$.

**Qubit 3.** The opposite: $26\%$.

**The reading.** Whoever read from the left would answer $74\%$ and $26\%$ for qubits $1$ and $0$, and by chance the first number would be right. A test with an asymmetric string, such as $0001$, removes all doubt.
:::

::: esempio Classical control and quantum control
A correction depends on a measurement. Measuring and deciding takes $1.5$ microseconds, and meanwhile the other qubit loses its state with a characteristic time of $100$ microseconds. A controlled gate errs with probability $0.5\%$. Which is better?

**The wait.** $1-e^{-1.5/100}\approx1.5\%$.

**The gate.** $0.5\%$: three times less.

**The reading.** With these numbers the quantum control is better, if the two qubits are neighbours. If two swaps, that is six two-qubit gates, are needed to bring them together, the result is reversed.
:::

::: esempio Generation of a uniform number
Three qubits with an $H$ each give a number from $0$ to $7$. You want a number from $1$ to $6$, all with the same probability.

**The idea.** If $0$ or $7$ comes up one starts again. In Q# it is a loop `repeat { … } until (1 <= x and x <= 6);`.

**The attempts.** Each succeeds with probability $\tfrac68=\tfrac34$: on average $\tfrac43$ are needed.

**The reading.** The number of gates run changes from one time to the next. A fixed circuit cannot describe it, a program can.
:::

```qiskit A circuit and its text for other machines
from qiskit import QuantumCircuit, qasm3
from qiskit.quantum_info import Statevector

qc = QuantumCircuit(3)
qc.x(0)
print("Qiskit string:", *map(str, Statevector(qc).probabilities_dict()))

qc.h(1)
qc.cs(1, 2)
qc.measure_all()
print(qasm3.dumps(qc))
>>> uscita
Qiskit string: 001
OPENQASM 3.0;
include "stdgates.inc";
gate cs _gate_q_0, _gate_q_1 {
  t _gate_q_0;
  cx _gate_q_0, _gate_q_1;
  tdg _gate_q_1;
  cx _gate_q_0, _gate_q_1;
  t _gate_q_1;
}
bit[3] meas;
qubit[3] q;
x q[0];
h q[1];
cs q[1], q[2];
barrier q[0], q[1], q[2];
meas[0] = measure q[0];
meas[1] = measure q[1];
meas[2] = measure q[2];
```

```qsharp Transporting a state, with two decisions
import Std.Measurement.*;

operation Transport(data : Qubit, arrival : Qubit) : Unit {
    use middle = Qubit();
    H(middle);
    CNOT(middle, arrival);    // an entangled pair
    CNOT(data, middle);
    H(data);
    if MResetZ(middle) == One { X(arrival); }   // first decision
    if MResetZ(data) == One { Z(arrival); }    // second decision
}

operation Try(angle : Double) : Bool {
    use (data, arrival) = (Qubit(), Qubit());
    Ry(angle, data);
    Transport(data, arrival);
    Adjoint Ry(angle, arrival);    // if it has arrived, it returns to zero
    return MResetZ(arrival) == Zero;
}

operation Main() : Unit {
    mutable right = 0;
    for _ in 1..200 {
        if Try(1.2) { set right += 1; }
    }
    Message($"states that arrived intact: {right} out of 200");
    use q = Qubit[3];
    X(q[0]);
    Message($"Q# list: {MResetEachZ(q)}");
}
>>> uscita
states that arrived intact: 200 out of 200
Q# list: [One, Zero, Zero]
```

The OpenQASM text also explains what the gate `cs` is, with two CNOTs and three gates among $T$ and $T^\dagger$: it is the construction seen in [Decomposition of controlled gates](unit:universalita-e-compilazione-2). In the second program the state of `data` passes to a distant qubit, with no contact between the two, and two classical bits take care of the rest.

## Common mistakes {#errori}

::: errore Reversal of the qubits instead of the reading
If a string looks backwards, one corrects the reading. Whoever adds swaps to the circuit to “straighten it” pays three CNOTs per pair, and introduces real errors.
:::

::: errore Assignment mistaken for a copy
`let copy = q[0];` creates a second name for the same qubit. The state is still a single one, and a gate applied to `copy` is seen from `q[0]`. An unknown state cannot be duplicated in any language.
:::

::: errore Use of obsolete instructions
These languages change quickly: commands very common in guides, such as `execute` in Qiskit, have been removed. The programs on this page were run with Qiskit $2.6$ and with the package `qdk` $1.35$. With other versions one looks at the documentation first.
:::

## Exercises {#esercizi}

::: esercizio State and strings in two conventions [base]
On four qubits $X$ is applied to qubits $0$ and $2$. Which string does Qiskit give? Which list does Q# give? Which number do they represent?
>>> soluzione
**Qiskit.** $q_3q_2q_1q_0=0101$.
---
**Q#.** `[One, Zero, One, Zero]`.
---
**The number.** $1+4=5$, in both cases.
:::

::: esercizio Translation from Q# to Qiskit [base]
Translate: `H(q[0]); Controlled S([q[0]], q[1]); Adjoint T(q[1]); CNOT(q[1], q[0]);`
>>> soluzione
**The lines.** `qc.h(0)`, `qc.cs(0, 1)`, `qc.tdg(1)`, `qc.cx(1, 0)`.
---
**The remark.** In `Controlled S` the controls are in square brackets: they are a list, and there can be more than one.
:::

::: esercizio Crossed mapping between qubits and bits [medio]
In Qiskit you write `qc.x(0)` and then `qc.measure([0, 1], [1, 0])` on a circuit with two qubits and two bits. Which string do you read? And with `qc.measure([0, 1], [0, 1])`?
>>> soluzione
**The crossed bits.** Qubit $0$, which is $1$, ends up in bit $1$; qubit $1$ in bit $0$. The string is $c_1c_0=10$.
---
**The straight bits.** $c_1c_0=01$. The string lists the **classical bits**, and follows the qubits only if the measurement connects them in order.
:::

::: esercizio Mean number of attempts [medio]
You want a uniform number from $0$ to $4$ with three qubits, repeating until the outcome is good. How many attempts are needed on average? With what probability are more than three needed?
>>> soluzione
**The mean.** An attempt succeeds with probability $\tfrac58$: on average $\tfrac85=1.6$.
---
**More than three.** The first three all fail: $\bigl(\tfrac38\bigr)^3\approx5.3\%$.
:::

::: esercizio Deferred measurements in teleportation [avanzato]
In the program that transports a state, replace the two decisions with controlled gates and put all the measurements at the end. Which gates are needed? Which purpose of the protocol is lost?
>>> soluzione
**The gates.** In place of the first decision `CNOT(middle, arrival)`, in place of the second `CZ(data, arrival)`.
---
**The probabilities.** By the law of the postponed measurement they are the same, and the state arrives intact.
---
**The purpose.** The two gates act on qubits that must be close together. The original protocol is useful precisely when they are far apart: only two classical bits travel, and two classical bits can be sent by telephone.
:::

## Did you get it? {#domande}

::: domanda Ambiguity of a published string
An article reports the outcome `100` for three qubits, without saying which is the first. What do you do?
( ) It makes no difference, because the qubits are alike. | The circuit treats them differently.
( ) I read from the left, as one reads a text. | It is one of the two habits, and it could be the other.
(x) I look for a case with a known answer to understand which order they use. | An $X$ on a single qubit is enough to decide it.
:::

::: domanda Construction-time and run-time conditions
In a Qiskit program the line `if n > 3: qc.h(0)` and the block `with qc.if_test((0, 1)): qc.h(0)` look alike. What distinguishes them?
( ) Nothing: they are two ways of writing the same thing. | The first looks at a Python number, the second at a measured bit.
(x) The first decides during construction, the second at every run. | With the first the circuit has or lacks the gate, once and for all.
( ) The second is just slower. | The difference concerns when the decision is made.
:::

::: domanda Automatic inverse of an operation
You have written in Q# an operation `Prepare` of twenty lines, made only of gates, and declared invertible. How do you get the one that undoes it?
( ) I measure everything and start again. | A measurement erases the state, and undoing is something else.
( ) I rewrite the twenty lines in reverse, with the inverse gates. | It works, and it is work the language does by itself.
(x) I write `Adjoint Prepare`. | The compiler reverses the order and inverts every gate.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Qiskit builds circuits from Python, Q# describes a whole program, OpenQASM is the exchange text.
- In Qiskit qubit $0$ is the last digit of the string, in Q# the first element of the list.
- A qubit is passed on and measured; copying it or reading it in secret is impossible.
- A decision can depend on a measurement made halfway, or become a control.
- `Adjoint` and `Controlled` turn an operation into its inverse and its controlled version.
:::

**Before this lesson**: [Construction of circuits in Qiskit](unit:programmazione-in-qiskit-e-q-1); [The Born rule](unit:misura-e-regola-di-born-2).

**After this lesson**: [Number of shots and uncertainty](unit:programmazione-in-qiskit-e-q-3).

**Further reading**: the Q# documentation, *The Q# language guide*; A. Cross and others, “OpenQASM 3: a broader and deeper quantum assembly language”, 2022.
