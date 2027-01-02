---
unit: programmazione-in-qiskit-e-q-1
titolo: Construction of circuits in Qiskit
sottotitolo: Composing, counting and reversing circuits with a program
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema GHZ state on a hundred qubits
You want to put a hundred qubits in the state $\tfrac1{\sqrt2}(\ket{0\cdots0}+\ket{1\cdots1})$. The circuit has one $H$ and ninety-nine CNOTs. Drawing it by hand is tedious, and tomorrow one with two hundred will be needed. How does one write it once and for all?
:::

One writes an ordinary program that **builds** the circuit. With [loops and functions](unit:fondamenti-di-programmazione-1) four lines are enough, whatever the number of qubits. The language most used for this is Python, with the Qiskit library.

## The idea in words {#idea}

::: idea The score and the concert
A composer writes a score, and can use all the tricks he likes: copy a bar twenty times, transpose it, read it backwards. While he writes nothing is played. The concert comes later, and the musicians perform the written notes, one after the other. A Qiskit program is the composer. The circuit is the score.
:::

In the line `qc.h(0)` no qubit moves. An item is added to a list. The qubits come on stage when the finished circuit is handed to a simulator or a machine.

The analogy has two limits.

- An orchestra plays a score once and the audience is happy. A circuit is run thousands of times, and the result is a table of counts.
- The score does not change during the concert. Some circuits decide the last gates by reading a measurement made halfway, and this is discussed in the [next lesson](unit:programmazione-in-qiskit-e-q-2).

## The guided experiment {#esperimento}

In the laboratory the program can be modified. On the left the circuit it builds appears, on the right what is read by running it a thousand times.

::: previsione Extension of the number of qubits
The program has `QuantumCircuit(3)`, an $H$ on qubit $2$ and a loop of CNOTs going down from $2$ to $0$. If the line with the $H$ is removed, what is read?
(x) Always $000$.
( ) $000$ and $111$, half and half.
( ) All configurations in equal parts.
( ) An error, because the CNOTs want a superposition.
>>> esito
With the control at $0$ the CNOTs do nothing. The program is still correct, builds a different circuit, and the result is certain.
:::

::: laboratorio esecuzioni
{"vista":"scrivi","scelte":[{"nome":"a loop on three qubits","codice":["qc = QuantumCircuit(3)","qc.h(2)","for k in (2, 1):","    qc.cx(k, k - 1)","qc.measure_all()"]},{"nome":"a function that doubles","codice":["def double(n):","    qc = QuantumCircuit(n)","    qc.h(0)","    done = 1","    while done < n:","        for k in range(min(done, n - done)):","            qc.cx(k, done + k)","        done = 2 * done","    return qc","","qc = double(5)","qc.measure_all()"]},{"nome":"a mistake to find","codice":["qc = QuantumCircuit(3)","qc.h(2)","for k in range(3):","    qc.cx(k, k - 1)","qc.measure_all()"]}]}
---
Change the number of qubits in the first program and adapt the loop. Then compare “a function that doubles”: with the same number of qubits, how do gates and depth change? Finally “a mistake to find”: the program runs without protest and gives $000$ and $110$. Why?
:::

The mistake is in the loop that starts from $0$: the first gate becomes `cx(0, -1)`, and in Python the index $-1$ means the last element. The program is valid, the circuit is another one.

## The formalism {#formalismo}

A circuit, for a program, is a **list of instructions**, and each instruction says which gate and on which qubits. On a list one can work.

| Command | What it does |
|---|---|
| `qc = QuantumCircuit(3)` | a circuit with three qubits at $0$ |
| `qc.h(2)`, `qc.t(0)`, `qc.sx(1)` | adds a one-qubit gate |
| `qc.cx(2, 0)`, `qc.ccx(2, 1, 0)` | controls first, target last |
| `qc.ry(pi/3, 0)`, `qc.cp(pi/4, 1, 0)` | the angle, in radians, before everything |
| `qc.h(range(3))` | the same gate on a list of qubits |
| `a.compose(b)` | first $a$, then $b$ |
| `qc.inverse()` | the circuit that undoes |
| `qc.count_ops()`, `qc.depth()` | how many gates of each kind, how many columns |
| `qc.measure_all()` | measures all qubits at the end |

::: lettura Two different times
{"w":500,"h":192,"items":[{"t":"rect","p":[10,26,150,108],"c":"body","r":6},{"t":"rect","p":[10,26,150,108],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[22,56],"s":"qc.h(2)","size":14.5,"c":"force","a":"start","parte":"h"},{"t":"text","p":[22,84],"s":"for k in (2, 1):","size":14.5,"c":"accent","a":"start","parte":"c"},{"t":"text","p":[40,112],"s":"qc.cx(k, k-1)","size":14.5,"c":"accent","a":"start","parte":"c"},{"t":"line","p":[222,44,344,44],"c":"muted","w":1.8},{"t":"text","p":[208,49],"s":"2","size":14.5,"c":"muted"},{"t":"line","p":[222,84,344,84],"c":"muted","w":1.8},{"t":"text","p":[208,89],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[222,124,344,124],"c":"muted","w":1.8},{"t":"text","p":[208,129],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[229.0,28,34,32],"c":"body","r":5},{"t":"rect","p":[229.0,28,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[246,50],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[288,44,288,95],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[288,44,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[299.0,84.0],[298.8,86.1],[298.2,88.2],[297.1,90.1],[295.8,91.8],[294.1,93.1],[292.2,94.2],[290.1,94.8],[288.0,95.0],[285.9,94.8],[283.8,94.2],[281.9,93.1],[280.2,91.8],[278.9,90.1],[277.8,88.2],[277.2,86.1],[277.0,84.0],[277.2,81.9],[277.8,79.8],[278.9,77.9],[280.2,76.2],[281.9,74.9],[283.8,73.8],[285.9,73.2],[288.0,73.0],[290.1,73.2],[292.2,73.8],[294.1,74.9],[295.8,76.2],[297.1,77.9],[298.2,79.8],[298.8,81.9],[299.0,84.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[277,84,299,84],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[322,84,322,135],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[322,84,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[333.0,124.0],[332.8,126.1],[332.2,128.2],[331.1,130.1],[329.8,131.8],[328.1,133.1],[326.2,134.2],[324.1,134.8],[322.0,135.0],[319.9,134.8],[317.8,134.2],[315.9,133.1],[314.2,131.8],[312.9,130.1],[311.8,128.2],[311.2,126.1],[311.0,124.0],[311.2,121.9],[311.8,119.8],[312.9,117.9],[314.2,116.2],[315.9,114.9],[317.8,113.8],[319.9,113.2],[322.0,113.0],[324.1,113.2],[326.2,113.8],[328.1,114.9],[329.8,116.2],[331.1,117.9],[332.2,119.8],[332.8,121.9],[333.0,124.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[311,124,333,124],"c":"accent","w":2.2,"parte":"c"},{"t":"rect","p":[394,52,20,76],"c":"force2","r":3,"parte":"e"},{"t":"text","p":[404,146],"s":"000","size":13.5,"c":"muted"},{"t":"text","p":[438,146],"s":"…","size":13.5,"c":"muted"},{"t":"rect","p":[462,52,20,76],"c":"force2","r":3,"parte":"e"},{"t":"text","p":[472,146],"s":"111","size":13.5,"c":"muted"},{"t":"line","p":[388,128,490,128],"c":"muted","w":1.4},{"t":"arrow","p":[166,80,200,80],"c":"muted","w":2.4},{"t":"arrow","p":[352,80,382,80],"c":"muted","w":2.4},{"t":"text","p":[85,178],"s":"the program","size":14.5,"c":"ax"},{"t":"text","p":[283,178],"s":"the circuit","size":14.5,"c":"ax"},{"t":"text","p":[438,178],"s":"the counts","size":14.5,"c":"force2","parte":"e"}]}
---
$$\parte{h}{H_2}\,,\ \parte{c}{\mathrm{CNOT}_{21}}\,,\ \parte{c}{\mathrm{CNOT}_{10}}\ \longrightarrow\ \parte{e}{000,\ 111}$$

[h] `qc.h(2)` : one line, one gate
[c] loop : two lines of program, as many gates as there are passes
[e] counts : they appear only when the circuit is run
:::

**The time of construction.** Python runs, the loops unroll, the `if` decide which gates to add. These are classical choices, made on numbers that the program knows.

**The time of execution.** Python has finished. The machine goes through the list and returns bits. A Python variable cannot contain “the value of qubit $2$”, because when the line is read that value does not exist.

**A circuit in reverse.** To undo, one goes through the list from the last gate to the first, replacing each gate with its inverse:

$$(U_k\cdots U_2U_1)^{-1}=U_1^{-1}U_2^{-1}\cdots U_k^{-1}.$$

It is the simplest way to test a circuit: run it, undo it and check that one is back at $\ket{0\cdots0}$.

::: approfondimento Exact simulation and machine simulation
`Statevector(qc)` computes all the amplitudes, and serves to understand. Every amplitude takes $16$ bytes: thirty qubits ask for $17$ gigabytes, forty for seventeen thousand. A real machine does the opposite: it accepts hundreds of qubits and returns only counts. A well-written program separates construction from execution, and the same circuit can be handed to one or to the other.
:::

## The proofs {#dimostrazione}

**The chain puts everyone in agreement.** By induction on the number $m$ of qubits already reached. After the $H$, with $m=1$, the state is $\tfrac1{\sqrt2}(\ket0+\ket1)\ket{0\cdots0}$. If the first $m$ qubits are in $\tfrac1{\sqrt2}(\ket{0\cdots0}+\ket{1\cdots1})$ and the next one is at $0$, the CNOT from the last one reached to the new one leaves the first term as it is and in the second flips the new one. The qubits in agreement become $m+1$. $\square$

**With doublings, less than this is impossible.** A CNOT reaches a single new qubit, so at least $n-1$ are needed. In one column every qubit already reached can control a new one: those reached at most double. After $d$ columns they are at most $2^d$, and to get to $n$ at least $\log_2n$ columns are needed. The function of the laboratory uses exactly $\lceil\log_2n\rceil$ columns of CNOTs. $\square$

## Worked examples {#esempi}

::: esempio Number of gates in a nested loop
How many gates does this program build, as a function of $n$?

```qiskit Two loops, one inside the other
from math import pi
from qiskit import QuantumCircuit

for n in (3, 10, 100):
    qc = QuantumCircuit(n)
    for q in range(n):
        for k in range(q):
            qc.cp(pi / 2 ** (q - k), k, q)
        qc.h(q)
    print(n, "qubit:", qc.size(), "gates")
>>> uscita
3 qubit: 6 gates
10 qubit: 55 gates
100 qubit: 5050 gates
```

**The inner loop.** For each $q$ it makes $q$ passes: in all $0+1+\cdots+(n-1)=\tfrac{n(n-1)}2$.

**The H.** One per qubit: $n$.

**The total.** $\tfrac{n(n+1)}2$: with $n=10$ it is $55$, with $n=100$ it is $5050$.

**The reading.** Two nested loops, quadratic growth, as in [classical algorithms](unit:costo-degli-algoritmi-1). This circuit will come back: it is the skeleton of the quantum Fourier transform.
:::

::: esempio Function generating circuits
Write a function that returns a circuit with $n$ data qubits and one answer qubit, number $n$, which receives the sum of the data modulo $2$.

**The body.** `qc = QuantumCircuit(n + 1)`, then the loop `for q in range(n): qc.cx(q, n)`, finally `return qc`.

**The check.** With $n=3$ and data $110$: two CNOTs act, and the answer returns to $0$. With $111$ three act, and it is $1$.

**The reading.** Returning the circuit, instead of running it inside the function, allows it to be composed with others, inverted and its gates counted.
:::

::: esempio Computation, use and inverse computation
A circuit `forward` writes a result on the service qubits, a circuit `copy` uses it. Then one must [clean up](unit:porte-a-piu-qubit-3).

**The line.** `qc = forward.compose(copy).compose(forward.inverse())`.

**The count.** If `forward` has $g$ gates and `copy` has $c$, in all they are $2g+c$.

**The reading.** The part easiest to get wrong by hand, the reversed order with the inverted gates, is written by the program.
:::

```qiskit A chain as long as you like
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

def chain(n):
    qc = QuantumCircuit(n)
    qc.h(n - 1)
    for q in range(n - 1, 0, -1):
        qc.cx(q, q - 1)
    return qc

print(chain(3).draw(reverse_bits=True))
for n in (3, 10, 100):
    qc = chain(n)
    print(n, "qubit:", qc.size(), "gates, depth", qc.depth())

state = Statevector(chain(3))
state.seed(7)
print("a thousand readings:", {str(k): int(v) for k, v in state.sample_counts(1000).items()})

trip = chain(3).compose(chain(3).inverse())
back = Statevector(trip).probabilities()
print("there and back, probability of 000:", round(float(back[0]), 6))
>>> uscita
     ┌───┐          
q_2: ┤ H ├──■───────
     └───┘┌─┴─┐     
q_1: ─────┤ X ├──■──
          └───┘┌─┴─┐
q_0: ──────────┤ X ├
               └───┘
3 qubit: 3 gates, depth 3
10 qubit: 10 gates, depth 10
100 qubit: 100 gates, depth 100
a thousand readings: {'000': 502, '111': 498}
there and back, probability of 000: 1.0
```

The drawing puts qubit $2$ at the top, as in all the figures of this galaxy. Without `reverse_bits=True` Qiskit draws qubit $0$ at the top.

## Common mistakes {#errori}

::: errore Measurement used during construction
In a line such as `if qc.measure(0, 0) == 1:` the command `measure` adds an item to the list, and no bit is read. The decision must be written inside the circuit, with the instructions of the next lesson.
:::

::: errore Inversion of control and target
In `cx(a, b)` the first is the control. Inverting them often gives a circuit that works on the configurations tried and fails on the others.
:::

::: errore Correctness inferred from execution
An index off by one almost always produces a valid circuit. Before moving to a hundred qubits one tries two and three, looks at the drawing and checks the amplitudes.
:::

## Exercises {#esercizi}

::: esercizio Gates produced by a loop [base]
Write the list of gates produced by `for k in range(3): qc.cx(k, k + 1)` on four qubits, and say what happens to $\ket{0001}$, with qubit $0$ on the right.
>>> soluzione
**The gates.** `cx(0, 1)`, `cx(1, 2)`, `cx(2, 3)`.
---
**The path.** $0001\to0011\to0111\to1111$: the value $1$ propagates along the chain.
:::

::: esercizio Inverse circuit in Qiskit [base]
A circuit is built with `qc.h(1)`, `qc.t(1)`, `qc.cx(1, 0)`, `qc.s(0)`. Write by hand the lines of `qc.inverse()`.
>>> soluzione
**The order.** Start from the last one.
---
**The lines.** `qc.sdg(0)`, `qc.cx(1, 0)`, `qc.tdg(1)`, `qc.h(1)`. $H$ and CNOT are their own inverses.
:::

::: esercizio Number of gates and depth [medio]
The function that doubles is called with $n=20$. How many gates does it build? How many columns does it take? And the chain?
>>> soluzione
**The gates.** One $H$ and $19$ CNOTs in both cases: $20$.
---
**The doubling.** Those reached are $1,2,4,8,16,20$: five columns of CNOTs, plus the one of the $H$. In all $6$.
---
**The chain.** $19$ columns plus one: $20$.
:::

::: esercizio Detection of an index error [medio]
The loop `for k in range(n): qc.swap(k, n - 1 - k)` should swap the qubits in symmetric positions, the first with the last and so on. With $n=4$ the circuit leaves everything as it was. Why? Correct it.
>>> soluzione
**The passes.** $k=0$ swaps $0$ and $3$; $k=1$ swaps $1$ and $2$; $k=2$ swaps $2$ and $1$ again; $k=3$ swaps $3$ and $0$ again.
---
**The cause.** Every pair is swapped twice. With $n$ odd there is also a swap of the central qubit with itself, which Qiskit refuses.
---
**The correction.** `for k in range(n // 2):`.
:::

::: esercizio Increment of a binary number [avanzato]
You want to add $1$ to the number written on $n$ qubits, with qubit $0$ the least significant. Qubit $k$ flips when all those below it are $1$. Write the loop with `qc.mcx(controls, target)`, which is an $X$ with a list of controls. In which order do the qubits go?
>>> soluzione
**The rule.** Every qubit must look at the old values of those below. So one starts from the highest, while the others are still untouched.
---
**The loop.** `for k in range(n - 1, 0, -1): qc.mcx(list(range(k)), k)`, and at the end `qc.x(0)`.
---
**The test.** From $011$: qubit $2$ sees $11$ and flips, $111$; qubit $1$ sees $1$ and flips, $101$; qubit $0$ flips, $100$. $3+1=4$.
---
**The inverse.** `qc.inverse()` subtracts $1$, for free.
:::

## Did you get it? {#domande}

::: domanda Construction and execution
A program builds a circuit with a loop of a thousand passes and then runs it once. How many times is the loop executed by the quantum machine?
( ) A thousand. | The machine executes gates, and the loop is no longer there.
( ) Once. | Even once would be too many: the loop belongs to the program.
(x) None: it receives the list already unrolled. | The loop took place in Python, during construction.
:::

::: domanda Classical condition and controlled gate
A student wants an $X$ to be added on qubit $0$ if qubit $1$ is $1$, without measuring anything. What do you advise?
( ) To build two circuits and choose the right one. | To choose one would have to know the value before starting.
(x) `qc.cx(1, 0)`. | The decision belongs to the circuit, and a control takes it even in superposition.
( ) `if qc.data[1] == 1: qc.x(0)`. | That line looks at the list of instructions, which ignores the values.
:::

::: domanda Limits of testing by inversion
The circuit `qc.compose(qc.inverse())` always returns to $0\cdots0$. What does it prove?
(x) Only that machine and tools work on that circuit. | To know whether it is the right one, cases with a known answer are needed.
( ) That `qc` does what you wanted. | A wrong circuit undoes itself perfectly too.
( ) That `qc` creates no entanglement. | The return succeeds with any entanglement in between.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A Qiskit program builds a list of gates; the qubits come on stage later.
- Loops and functions write circuits of any size, and are counted as in ordinary programs.
- A circuit is composed, inverted, measured in gates and in columns.
- A decision that depends on a qubit is written with a control inside the circuit.
- First one tests small cases, with a known answer.
:::

**Before this lesson**: [Phase kickback](unit:porte-a-piu-qubit-2); for loops and functions, [State, assignment, control structures](unit:fondamenti-di-programmazione-1).

**After this lesson**: [Qubits, bits, instructions](unit:programmazione-in-qiskit-e-q-2).

**To practise**: circuits of up to twelve qubits can be rewritten in OpenQASM 3 and run, one operation at a time, in the laboratory of [Ars Computandi Quantica](https://marzione00.github.io/Ars_Computandi_Quantica/en/lab.html?module=3).

**Further reading**: A. Javadi-Abhari and others, “Quantum computing with Qiskit”, 2024; the Qiskit documentation, *Construct circuits*.
