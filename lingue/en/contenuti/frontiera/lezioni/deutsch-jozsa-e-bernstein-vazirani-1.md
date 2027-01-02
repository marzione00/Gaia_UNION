---
unit: deutsch-jozsa-e-bernstein-vazirani-1
titolo: Deutsch's algorithm
sottotitolo: Knowing whether two answers are equal without knowing them
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Comparison of the two values of a function
A closed box computes a function $f$ that takes one bit and returns one bit. The computation lasts an hour. You care about one thing only: are $f(0)$ and $f(1)$ equal or different? With an ordinary machine two hours are needed, because both must be computed. Can it be done in one?
:::

With a single ordinary run we learn $f(0)$, or $f(1)$, and about the comparison we stay exactly where we were: the other answer may be equal or different. David Deutsch showed in 1985 that a quantum machine can answer the question about the comparison using the box once. At the end it knows whether the two answers coincide, and of each of them it knows nothing.

It is a tiny problem, and nobody would build a computer to solve it. Yet it contains, in two qubits, all the moves of the algorithms of this sector.

## The idea in words {#idea}

::: idea Two coins and a balance
You have two coins, and want to know whether they weigh the same. You can weigh them one at a time and compare the two numbers, or put them on the two pans of a balance: a single weighing, and the pointer answers the question. How much they weigh, the balance does not say. Superposition puts the two inputs on the two pans, and interference is the pointer.
:::

The answers of the box are written as **signs** in front of the two inputs. Two equal signs add up in one way, two different signs in the other. The sign that the two have in common stays invisible.

The analogy has two limits.

- The balance also says which coin is heavier. Here we only learn “equal” or “different”.
- Both coins sit on the pans, one next to the other. The two inputs sit on a single qubit, which carries both as terms of one state.

## The guided experiment {#esperimento}

In the laboratory the box $U_f$ stands in the middle of the circuit. Qubit $1$ carries the input, qubit $0$ the output. The two values of $f$ are chosen and we advance one time step at a time: the discs show the four amplitudes, with their sign.

::: previsione Reading for the identity function
The box computes $f(x)=x$. After the box and the last $H$ qubit $1$ is measured. What comes out?
( ) $0$ or $1$ evenly, because the input was a superposition.
( ) Always $0$.
(x) Always $1$.
( ) The value of $f(1)$, that is $1$, and with the other function $f(x)=1-x$ we would get $0$.
>>> esito
$1$ always comes out, because $f(0)$ and $f(1)$ are different. With $f(x)=1-x$ the values are swapped, they are still different, and $1$ comes out again. The reading concerns the comparison, and about $f(1)$ alone it is silent.
:::

::: laboratorio oracolo
{"vista":"deutsch","f":[0,1],"passo":0}
---
Try the four boxes. In which pairs is the final state the same apart from one sign in front of everything? Then stop right after the box: if you measured there, what would you know?
:::

Right after the box the four probabilities are all equal to $\tfrac14$, whatever $f$ is. The information is already in the state, written in the signs, and no direct reading reaches it. The last $H$ moves it where it can be read.

## The formalism {#formalismo}

The functions from one bit to one bit are four: two **constant** ones, $f=0$ and $f=1$, and two **balanced** ones, $f(x)=x$ and $f(x)=1-x$. The box is the reversible gate $U_f\ket x\ket y=\ket x\ket{y\oplus f(x)}$, where $\oplus$ is addition without carry.

::: definizione Query complexity
An algorithm that receives $f$ as a closed box can only run $U_f$. Each run is a **question**, and the cost of the algorithm is the number of questions, that is its **query complexity**. The other gates are counted separately.
:::

The output is prepared in $\ket-$. If $f(x)=0$ the box leaves $\ket-$ as it is, if $f(x)=1$ it applies an $X$ and changes its sign. Because of the [recoil of the phase](unit:porte-a-piu-qubit-2) the sign is attributed to the input:

$$U_f\ket x\ket-=(-1)^{f(x)}\ket x\ket-.$$

With the input in $\ket+$ the two signs appear together, and one last $H$ compares them.

::: lettura The comparison in one line
{"w":482,"h":170,"items":[{"t":"line","p":[46,46,300,46],"c":"muted","w":1.8},{"t":"text","p":[32,51],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[46,106,300,106],"c":"muted","w":1.8},{"t":"text","p":[32,111],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[59.0,30,34,32],"c":"body","r":5},{"t":"rect","p":[59.0,30,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[76,52],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[59.0,90,34,32],"c":"body","r":5},{"t":"rect","p":[59.0,90,34,32],"c":"muted","r":5,"vuoto":true},{"t":"text","p":[76,112],"s":"X","size":16,"c":"ax","i":true},{"t":"rect","p":[103.0,90,34,32],"c":"body","r":5},{"t":"rect","p":[103.0,90,34,32],"c":"muted","r":5,"vuoto":true},{"t":"text","p":[120,112],"s":"H","size":16,"c":"ax","i":true},{"t":"rect","p":[160,24,62,104],"c":"body","r":6},{"t":"rect","p":[160,24,62,104],"c":"accent","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[191.0,83.0],"s":"U","size":20,"c":"ax","i":true,"parte":"u"},{"t":"text","p":[204,88],"s":"f","size":14,"c":"accent","i":true,"parte":"u"},{"t":"rect","p":[241.0,30,34,32],"c":"body","r":5},{"t":"rect","p":[241.0,30,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[258,52],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[295,30,34,32],"c":"body","r":5},{"t":"rect","p":[295,30,34,32],"c":"force2","r":5,"vuoto":true,"parte":"l"},{"t":"poly","pts":[[322.0,52.0],[321.7,49.4],[320.7,47.0],[319.1,44.9],[317.0,43.3],[314.6,42.3],[312.0,42.0],[309.4,42.3],[307.0,43.3],[304.9,44.9],[303.3,47.0],[302.3,49.4],[302.0,52.0]],"c":"force2","w":1.8,"parte":"l"},{"t":"line","p":[312,52,320,38],"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[306,111],"s":"|−⟩","size":16,"c":"muted"},{"t":"text","p":[362,46],"s":"0","size":20,"c":"force2","parte":"l"},{"t":"text","p":[384,45],"s":"f(0) = f(1)","size":15,"c":"ax","a":"start","parte":"l"},{"t":"text","p":[362,84],"s":"1","size":20,"c":"force2","parte":"l"},{"t":"text","p":[384,83],"s":"f(0) ≠ f(1)","size":15,"c":"ax","a":"start","parte":"l"},{"t":"text","p":[191,156],"s":"only once","size":14.5,"c":"accent","parte":"u"}]}
---
$$\ket0\;\parte{h}{\xrightarrow{\;H\;}}\;\ket{+}\;\parte{u}{\xrightarrow{\;U_f\;}}\;\frac{(-1)^{f(0)}\ket0+(-1)^{f(1)}\ket1}{\sqrt2}\;\parte{h}{\xrightarrow{\;H\;}}\;\parte{l}{\pm\ket{f(0)\oplus f(1)}}$$

[h] $H$ : it opens the two paths, and at the end closes them
[u] $U_f$ : a single run, with the output in $\ket-$
[l] $\ket{f(0)\oplus f(1)}$ : $0$ if the two answers are equal, $1$ if they are different
:::

::: legge Deutsch's algorithm
A single question to the box determines $f(0)\oplus f(1)$ with certainty. An ordinary machine, even one that can toss coins, has after a single question probability $\tfrac12$ of guessing when the four functions are equally likely.
:::

The sign in front of the final state is $(-1)^{f(0)}$. It would be the missing information, and it sits exactly where a measurement cannot see it.

**What the advantage is worth.** A reversible box is built by [computing and then undoing](unit:porte-a-piu-qubit-3), so it contains about twice the gates of the ordinary program. One quantum question then costs as much as two ordinary ones, and in this case the practical gain is nil. The result matters for another reason: it proves that the number of questions can fall below a limit that ordinary machines cannot cross. In the next lessons the distance grows until it becomes enormous.

::: approfondimento Deutsch's original formulation
In Deutsch's original paper the output started from $\ket0$, and the method answered only half of the time. When it answered, the answer was certain; in the other half one had to start again. The form with $\ket-$, which always succeeds, appeared in 1998 in a work by Cleve, Ekert, Macchiavello and Mosca. In thirteen years the machine stayed the same and the starting state of one qubit changed.
:::

## The proofs {#dimostrazione}

**The algorithm.** After the first $H$ gates the state is $\ket+\ket-$. The box multiplies $\ket0$ by $(-1)^{f(0)}$ and $\ket1$ by $(-1)^{f(1)}$. Collecting the first sign, and using $(-1)^{f(1)}=(-1)^{f(0)}(-1)^{f(0)\oplus f(1)}$, the input becomes

$$(-1)^{f(0)}\,\frac{\ket0+(-1)^{f(0)\oplus f(1)}\ket1}{\sqrt2}.$$

The fraction is $\ket+$ if the answers are equal and $\ket-$ if they are different. The last $H$ takes $\ket+$ to $\ket0$ and $\ket-$ to $\ket1$. $\square$

**The ordinary limit.** An ordinary question reveals $f(0)$ or $f(1)$. Suppose we have seen $f(0)=b$. The compatible functions are two, one constant and one balanced, and they were equally likely before the question. They still are afterwards: no strategy guesses more than half of the time. Choosing at random which input to ask only changes which of the two pairs is left. $\square$

**Why $f(0)$ stays hidden.** The two final states of $f$ and of $1-f$ differ by a sign in front of everything. A [common phase](unit:qubit-2) leaves all probabilities the same, whatever the measurement: no procedure applied afterwards can tell them apart. $\square$

## Worked examples {#esempi}

::: esempio Execution with the negation function
Follow the two qubits for $f(x)=1-x$.

**The preparation.** $X$ on the output, then $H$ on both: $\ket+\ket-$.

**The box.** $f(0)=1$ and $f(1)=0$: the input becomes $\tfrac1{\sqrt2}(-\ket0+\ket1)=-\ket-$.

**The last H.** $-\ket1$. We read $1$: the answers are different.
:::

::: esempio Comparison of two copies of an archive
An archive is kept in two copies, and a program computes a check bit for each: $f(0)$ for the first, $f(1)$ for the second. You want to know whether the bits coincide. What must the quantum box be able to do?

**The box.** It must read the copy indicated by the input qubit, even when this is in $\ket+$. Both archives must therefore be reachable by quantum gates.

**The answer.** One run. If we read $1$ at least one copy is damaged, and which of the two is still to be found out.

**The reading.** Counting the questions is honest when the box costs far more than everything else. Here the real cost lies in making the access to the data quantum.
:::

::: esempio Reuse of the output qubit
You must compare the answers of two different boxes, $f$ and $g$. How many output qubits are needed?

**After the first box.** The output is still in $\ket-$, separate from the input.

**The second.** It is used as it is, with a new input in $\ket+$.

**The reading.** A single qubit in $\ket-$ serves for all the questions of a program. It helps the computation and comes out identical, like a catalyst in a chemical reaction.
:::

```qiskit Four boxes, one question each
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

def box(f0, f1):
    """The gate that flips the output (qubit 0) when f(input) is 1."""
    qc = QuantumCircuit(2, name="U_f")
    if f0:
        qc.x(0)
    if f0 != f1:
        qc.cx(1, 0)
    return qc

for f0, f1 in ((0, 0), (0, 1), (1, 0), (1, 1)):
    qc = QuantumCircuit(2)
    qc.x(0)
    qc.h([0, 1])
    qc.compose(box(f0, f1), inplace=True)      # a single question
    qc.h(1)
    state = Statevector(qc)
    p = state.probabilities([1])
    sign = "+" if state[2 * (f0 != f1)].real > 0 else "-"
    print(f"f = ({f0}, {f1})   P(0) = {p[0]:.2f}  P(1) = {p[1]:.2f}   common sign {sign}")
>>> uscita
f = (0, 0)   P(0) = 1.00  P(1) = 0.00   common sign +
f = (0, 1)   P(0) = 0.00  P(1) = 1.00   common sign +
f = (1, 0)   P(0) = 0.00  P(1) = 1.00   common sign -
f = (1, 1)   P(0) = 1.00  P(1) = 0.00   common sign -
```

The column of $P(1)$ separates balanced functions from constant ones. The last column, which the simulator can print because it knows the state, tells $f$ from $1-f$: on a real machine it is out of reach.

## Common mistakes {#errori}

::: errore Simultaneous computation of the two values
If it had computed them, someone could read them. The state after the box contains two signs, and of the two only the comparison can be extracted. Whoever reads too early finds a random input and nothing else.
:::

::: errore Omitted preparation of the output qubit
Without $X$ the output goes to $\ket+$, which the box always leaves identical: no sign, and we read $0$ for all four functions. The program runs, and answers “equal” to any question.
:::

::: errore Measurement of the output qubit
The output ends in $\ket-$ in all cases, and when read it gives $0$ or $1$ at random. The answer has appeared on the wire that, in the ordinary description, the box leaves as it is.
:::

## Exercises {#esercizi}

::: esercizio Evolution for the constant function [base]
Write the state of the two qubits after each time step for $f=1$. What is read, and which sign is left in front?
>>> soluzione
**Up to the box.** $\ket0\ket0\to\ket0\ket1\to\ket+\ket-$.
---
**The box.** Both terms change sign: $-\ket+\ket-$.
---
**At the end.** $-\ket0\ket-$: we read $0$, with a minus sign in front of everything that nobody will see.
:::

::: esercizio Circuits of the four functions [base]
For each of the four functions write a circuit of $X$ and CNOT only that realises $U_f$, with the input on qubit $1$. How many gates are needed at most?
>>> soluzione
**The constant ones.** $f=0$: no gate. $f=1$: one $X$ on the output, whatever the input.
---
**The balanced ones.** $f(x)=x$: a CNOT from the input to the output. $f(x)=1-x$: the same CNOT and an $X$ on the output.
---
**At most.** Two gates. Whoever sees the circuit already knows the answer: the problem makes sense when the box is closed, or when understanding it costs more than running it.
:::

::: esercizio Output prepared in $\ket0$ [medio]
Prepare the output in $\ket0$ and the input in $\ket+$, use the box once, apply $H$ to the input and measure it. With what probability do we read $1$ for a constant function? And for a balanced one? When is the reading a certain proof?
>>> soluzione
**Constant.** The output is the same for the two terms: the input stays $\ket+$ and we always read $0$.
---
**Balanced.** With $f(x)=x$ the state is $\tfrac1{\sqrt2}(\ket{00}+\ket{11})$. After $H$ on the input it becomes $\tfrac12(\ket{00}+\ket{10}+\ket{01}-\ket{11})$: we read $1$ with probability $\tfrac14+\tfrac14=\tfrac12$.
---
**The proof.** A $1$ proves that the answers are different. A $0$ leaves the doubt, and one starts again. With $\ket-$ at the output the doubt disappears.
:::

::: esercizio Oracle with random errors [medio]
A box computes $f(x)=x$, and each time with probability $q$ it forgets to act and leaves everything as it is. With what probability does the algorithm give the correct answer? With $q=0.2$, does the majority out of three runs err less than $11\%$ of the time?
>>> soluzione
**Once.** If the box sleeps, it behaves like $f=0$ and we read $0$. The answer is correct with probability $1-q$.
---
**Majority out of three.** It errs if the box sleeps at least twice: $3q^2(1-q)+q^3=3\cdot0.04\cdot0.8+0.008=0.104$.
---
**The answer.** Three repetitions are enough: $10.4\%$ is below $11\%$.
:::

::: esercizio Parity of four values [avanzato]
$f$ takes two bits and returns one bit. You want to know whether the sum $f(00)+f(01)+f(10)+f(11)$ is even or odd. Find a method that uses the box twice, and explain how many questions an ordinary machine needs.
>>> soluzione
**Two comparisons.** Fixing the first bit at $0$ we have a function of a single bit: Deutsch's algorithm gives $f(00)\oplus f(01)$ with one question. With the first bit at $1$ it gives $f(10)\oplus f(11)$.
---
**The sum.** The two results added without carry say whether the total is even or odd. In general $\tfrac N2$ questions suffice for $N$ values.
---
**The ordinary machine.** Four. As long as one value is missing, the sum can be even or odd depending on it. For parity one proves that $\tfrac N2$ is also the quantum minimum: here the gain stops at a factor of two.
:::

## Did you get it? {#domande}

::: domanda Information obtained from the reading
You have run the algorithm and read $0$. Which statement is justified?
( ) $f(0)=f(1)=0$, because we read $0$. | The number read is the comparison, $f(0)\oplus f(1)$.
( ) $f(0)=0$. | $f=1$ gives the reading $0$ as well.
(x) $f(0)$ and $f(1)$ are equal, and their value stays unknown. | $f=0$ and $f=1$ give the same reading.
:::

::: domanda Function of the last Hadamard gate
You remove the last $H$ and measure the input. What happens?
( ) We read the value of $f$ at a random input. | The values have ended up in the signs, and the output is always $\ket-$.
(x) We read $0$ or $1$ evenly, whatever $f$ is. | $\ket+$ and $\ket-$ give the same probabilities.
( ) We still read the right answer. | The signs are present, and the probabilities are all equal.
:::

::: domanda Criterion of the number of queries
Why do we count the questions to the box instead of the gates?
( ) Because the $H$ gates are free. | They cost too, and are counted separately.
( ) Because the box contains a single gate. | It may contain millions.
(x) Because with questions one can prove limits that hold for every ordinary machine. | Without looking inside the box, the only way to know is to ask.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With the output in $\ket-$ the answer of the box becomes a sign in front of the input.
- $H$, box, $H$: we read $f(0)\oplus f(1)$ with one question.
- We learn the comparison and give up the values, which stay in a common phase.
- The cost is measured in questions, because in this way limits can be proved.
:::

**Before this lesson**: [Phase kickback](unit:porte-a-piu-qubit-2); [Quantum parallelism](unit:porte-a-piu-qubit-4).

**After this lesson**: [The Deutsch-Jozsa algorithm](unit:deutsch-jozsa-e-bernstein-vazirani-2).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, section 2.2; D. Deutsch, “Quantum theory, the Church-Turing principle and the universal quantum computer”, 1985; R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, “Quantum algorithms revisited”, 1998.
