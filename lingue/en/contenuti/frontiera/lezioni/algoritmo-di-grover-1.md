---
unit: algoritmo-di-grover-1
titolo: Unstructured search
sottotitolo: A minus sign and a flip, repeated, bring out the solution
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Search in an unordered list
You have a phone number and a directory sorted by surname, with a million entries. You want to know whose number it is. The order is of another kind, and every line is as likely as the others to be the right one. How many lines must you look at?
:::

On average half a million, and in the worst case almost all. Without clues each attempt rules out one line and nothing else. In 1996 Lov Grover found a quantum procedure that with a million cases asks about $785$ questions, and with a thousand billion cases about $785\,000$: the number of questions grows as the **square root** of the number of cases.

The gain is more modest than [Simon's](unit:deutsch-jozsa-e-bernstein-vazirani-4), and in return it asks for no structure. It holds whenever one can **recognise** a solution and does not know how to find it.

## The idea in words {#idea}

::: idea The push on the swing
A child is on a swing that is almost still. A single push, however precise, is barely visible. By giving a small push at every oscillation, always at the right moment, the movement grows until it is wide. If you go on past the right point with the same rhythm, the pushes begin to brake.
:::

In quantum search each step moves a little amplitude towards the solution. At the start the solution has the same amplitude as all the other cases, a tiny one. After the right number of steps almost all the amplitude is there, and a reading finds it.

The analogy has two limits.

- Whoever pushes the swing sees where it is. Here nobody looks along the way: a reading halfway interrupts everything.
- The swing stops by itself because of friction. The amplitude, after the maximum, falls and then rises again, endlessly.

## The guided experiment {#esperimento}

The laboratory shows the amplitudes of sixteen cases, one column per case. A step has two times: the box changes the sign of the solution, then all the columns flip about their average, the dashed line. The second time is called **inversion about the mean**.

::: previsione Excess of iterations
With sixteen cases and one solution, after three steps we read the solution with probability $96\%$. What happens if we do three more?
( ) The probability rises a little more.
( ) It stays the same: the maximum has been reached.
(x) It drops to about $2\%$.
( ) It goes back to exactly $\tfrac1{16}$.
>>> esito
After six steps the probability is about $2.0\%$, less than drawing lots. The flip keeps doing the same thing, and when the solution is already high each new step lowers it. One must know in advance when to stop.
:::

::: laboratorio ricerca
{"vista":"ampiezze","qubit":4,"buoni":[6],"giri":6,"passo":0}
---
Advance half a step at a time. When does the average fall, and why? After which step does the average become almost zero? Then touch other columns to add solutions: with four out of sixteen, how many steps are needed?
:::

The change of sign alone leaves the probabilities as they were. The flip alone, on the uniform state, leaves it identical. It is the alternation of the two that moves amplitude.

## The formalism {#formalismo}

The cases are $N=2^n$, one for each string of $n$ bits. The box recognises the solutions: $f(x)=1$ if $x$ is fine, $0$ otherwise. With the output in $\ket-$ the recognition [becomes a sign](unit:deutsch-jozsa-e-bernstein-vazirani-1):

$$O\ket x=(-1)^{f(x)}\ket x.$$

The second ingredient is the **flip about the mean**. If the amplitudes are $a_x$ and their average is $m$, each amplitude goes to $2m-a_x$: whoever was above the average by a certain amount ends up below by the same amount.

::: lettura One search step
{"w":470,"h":206,"items":[{"t":"line","p":[18,128,146,128],"c":"muted","w":1.4},{"t":"rect","p":[20.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[36.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[52.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[68.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[84.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[100.5,94.1,11,33.9],"c":"force","r":1.5,"parte":"b"},{"t":"rect","p":[116.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[132.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[82,194],"s":"start","size":14,"c":"muted"},{"t":"line","p":[170,128,298,128],"c":"muted","w":1.4},{"t":"rect","p":[172.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[188.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[204.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[220.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[236.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[252.5,128,11,33.9],"c":"force","r":1.5,"parte":"b"},{"t":"rect","p":[268.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[284.5,94.1,11,33.9],"c":"force2","r":1.5,"parte":"r"},{"t":"line","p":[168,102.54415587728428,300,102.54415587728428],"c":"accent","w":1.8,"dash":true,"parte":"m"},{"t":"text","p":[234,194],"s":"the sign","size":14,"c":"muted"},{"t":"line","p":[322,128,450,128],"c":"muted","w":1.4},{"t":"rect","p":[324.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[340.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[356.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[372.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[388.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[404.5,43.1,11,84.9],"c":"force","r":1.5,"parte":"b"},{"t":"rect","p":[420.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[436.5,111.0,11,17.0],"c":"force2","r":1.5,"parte":"r"},{"t":"line","p":[320,102.54415587728428,452,102.54415587728428],"c":"accent","w":1.8,"dash":true,"parte":"m"},{"t":"text","p":[386,194],"s":"the flip","size":14,"c":"muted"}]}
---
$$\begin{aligned}\parte{b}{a_s}&\;\to\;-a_s\;\to\;2\parte{m}{m}+a_s\\\parte{r}{a_x}&\;\to\;\phantom{-}a_x\;\to\;2\parte{m}{m}-a_x\end{aligned}$$

[b] $a_s$ : the solution: it changes sign, and the flip raises it by $2m$
[r] $a_x$ : every other case: it falls a little
[m] $m$ : the average after the change of sign, slightly lower than before
:::

As long as the solution is small the average is about $\tfrac1{\sqrt N}$, and each step adds about $\tfrac2{\sqrt N}$ to its amplitude. To bring it close to $1$ a number of steps of the order of $\sqrt N$ is thus needed. The exact calculation is in the [next lesson](unit:algoritmo-di-grover-2).

::: legge Grover's algorithm
A single solution among $N$ cases. We start from $H^{\otimes n}\ket{0\cdots0}$ and repeat about $\tfrac\pi4\sqrt N$ steps, each made of the box and the flip. The reading gives the solution with probability at least $1-\tfrac1N$.
:::

**The flip is a circuit.** It seems to require a sum over all the cases. In fact $2n$ gates $H$ and one sign are enough: the $H$ take the uniform state to $\ket{0\cdots0}$, a minus sign on all the other configurations does the flip, the $H$ lead back.

$$R=H^{\otimes n}\bigl(2\ket{0\cdots0}\bra{0\cdots0}-I\bigr)H^{\otimes n}.$$

The sign on all-off is built with $X$ on every wire, a $Z$ with $n-1$ controls, and $X$ on every wire again. It produces the opposite sign, that is minus on $\ket{0\cdots0}$ only, and the difference is a common phase.

::: approfondimento Limits of the database example
The example of the directory is found everywhere, and it misleads. The box must also answer when $x$ is a superposition of all the lines, so the whole directory must be in a memory readable by quantum gates. Loading it takes a million operations, and at that point one might as well search while loading. The algorithm is useful when $f(x)$ is **computed**: “does this key decrypt the message?”, “does this timetable satisfy all the constraints?”. There the cases exist only as numbers, and no list has to be loaded.
:::

## The proofs {#dimostrazione}

**The flip and the average.** Let $\ket u=\tfrac1{\sqrt N}\sum_x\ket x$ be the uniform state. Since $H^{\otimes n}\ket{0\cdots0}=\ket u$, the circuit equals $R=2\ket u\bra u-I$. For a state $\ket\psi=\sum_xa_x\ket x$ the inner product is $\braket u\psi=\tfrac1{\sqrt N}\sum_xa_x=\sqrt N\,m$. Hence

$$R\ket\psi=2\sqrt N\,m\ket u-\ket\psi=\sum_x\bigl(2m-a_x\bigr)\ket x.\qquad\square$$

**It is an allowed transformation.** $R$ equals its own adjoint, and $R^2=4\ket u\braket uu\bra u-4\ket u\bra u+I=I$: it is unitary, and undoes itself. $\square$

**How much the solution rises.** After the change of sign the average is $m=\tfrac1N\bigl((N-1)a_x-a_s\bigr)$, where $a_x$ is the common amplitude of the others. As long as $a_s\le\tfrac12$ we have $a_x\ge\sqrt{\tfrac{3}{4(N-1)}}$, and so for large $N$ $2m\gtrsim\tfrac{1.7}{\sqrt N}$: each step raises the solution by at least this amount, and in fewer than $\tfrac{\sqrt N}3$ steps the probability exceeds $\tfrac14$. $\square$

## Worked examples {#esempi}

::: esempio Search among four cases
With $N=4$ and one solution, follow the amplitudes for one step.

**The start.** All $\tfrac12$.

**The box.** Three are $\tfrac12$, the solution $-\tfrac12$. The average is $\tfrac{3/2-1/2}4=\tfrac14$.

**The flip.** The others go to $2\cdot\tfrac14-\tfrac12=0$, the solution to $\tfrac12+\tfrac12=1$.

**The reading.** A single question, and the answer is certain. With face-down cards $2.25$ are needed on average.
:::

::: esempio Search among eight cases
With $N=8$, what probability do we have after one, two and three steps?

**First step.** Starting amplitude $a=\tfrac1{\sqrt8}$, average after the sign $\tfrac{7a-a}8=\tfrac34a$. The solution goes to $\tfrac32a+a=\tfrac52a$, the others to $\tfrac32a-a=\tfrac12a$. Probability $\tfrac{25}4\cdot\tfrac18=\tfrac{25}{32}\approx78\%$.

**Second step.** Average $\tfrac{7/2-5/2}8a=\tfrac18a$. The solution goes to $\tfrac14a+\tfrac52a=\tfrac{11}4a$: probability $\tfrac{121}{128}\approx94.5\%$.

**Third step.** The others are $\tfrac14a-\tfrac12a=-\tfrac14a$, and the average after the sign is $\tfrac{-7/4-11/4}8a=-\tfrac9{16}a$. The solution goes to $\tfrac{11}4a-\tfrac98a=\tfrac{13}8a$: probability $\tfrac{169}{512}\approx33\%$. It was better to stop at two.
:::

::: esempio Search for a six-digit code
A program checks whether a six-digit code is valid, and only one is. How many runs of the check are needed, in the two ways?

**Ordinary.** A million codes: on average $500\,000$ trials.

**Quantum.** The codes take $20$ qubits, with $N=2^{20}=1\,048\,576$ configurations: $\tfrac\pi4\sqrt N=\tfrac\pi4\cdot1024\approx804$ steps.

**The reading.** Six hundred times fewer questions. Each step, however, contains the check written with reversible gates, and the flip: how much of the gain is left depends on the speed of the two machines, as we shall see in the [fourth lesson](unit:algoritmo-di-grover-4).
:::

```qiskit The search on three qubits, gate by gate
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

def mark(qc, which):
    """Changes the sign of a single configuration of three bits."""
    off = [q for q in range(3) if not which >> q & 1]
    if off:
        qc.x(off)
    qc.ccz(0, 1, 2)
    if off:
        qc.x(off)

def search(solution, steps):
    qc = QuantumCircuit(3)
    qc.h(range(3))
    for _ in range(steps):
        mark(qc, solution)     # the box
        qc.h(range(3))
        mark(qc, 0)             # the flip, up to a common sign
        qc.h(range(3))
    return qc

for k in range(6):
    p = Statevector(search(5, k)).probabilities()
    print(f"{k} steps: P(101) = {p[5]:.4f}   P(another case) = {p[0]:.4f}")
>>> uscita
0 steps: P(101) = 0.1250   P(another case) = 0.1250
1 steps: P(101) = 0.7812   P(another case) = 0.0312
2 steps: P(101) = 0.9453   P(another case) = 0.0078
3 steps: P(101) = 0.3301   P(another case) = 0.0957
4 steps: P(101) = 0.0122   P(another case) = 0.1411
5 steps: P(101) = 0.5480   P(another case) = 0.0646
```

The probabilities of the first steps are those of the example, $\tfrac{25}{32}$, $\tfrac{121}{128}$ and $\tfrac{169}{512}$. After four steps the solution has almost vanished, and at the fifth it starts rising again.

## Common mistakes {#errori}

::: errore Iterations added for safety
An ordinary search improves with every attempt. Here the probability rises and then falls: the number of steps must be computed before starting.
:::

::: errore Measurement after every iteration
The reading destroys the state, and we start over. Reading after every single step gives each time a probability of about $\tfrac9N$: again a number of questions proportional to $N$ is needed.
:::

::: errore Oracle believed to hold the solution
The box can **recognise**. Whoever writes the program that checks a sudoku does not know the solution, and the program recognises it when it sees it.
:::

## Exercises {#esercizi}

::: esercizio Inversion about the mean [base]
The amplitudes are $\tfrac12,\tfrac12,-\tfrac12,-\tfrac12$. What do they become after the flip about the mean? And flipping again?
>>> soluzione
**The average.** It is zero: each amplitude goes to its opposite, $-\tfrac12,-\tfrac12,\tfrac12,\tfrac12$.
---
**Again.** The average is still zero, and we go back to the start. With half of the cases good the search is useless, because the probability stays $\tfrac12$ at every step.
:::

::: esercizio Number of iterations and size [base]
Estimate the steps $\tfrac\pi4\sqrt N$ for $n=10$, $n=30$ and $n=40$ qubits. By how much do they grow when two qubits are added?
>>> soluzione
**The values.** $\sqrt{2^{10}}=32$: about $25$. $\sqrt{2^{30}}=32\,768$: about $25\,700$. $\sqrt{2^{40}}=1\,048\,576$: about $824\,000$.
---
**Two more qubits.** The cases are multiplied by four, the steps by two.
:::

::: esercizio Iteration with four solutions [medio]
With $N=16$ and four solutions, compute the amplitudes after one step. What do this case and the one with $N=4$ have in common?
>>> soluzione
**After the sign.** Twelve amplitudes $\tfrac14$ and four $-\tfrac14$: average $\tfrac{3-1}{16}=\tfrac18$.
---
**After the flip.** The others go to $\tfrac14-\tfrac14=0$, the solutions to $\tfrac14+\tfrac14=\tfrac12$. The total probability is $4\cdot\tfrac14=1$.
---
**In common.** The share of solutions, a quarter. The steps depend on that, whatever the number of cases.
:::

::: esercizio Strategies with intermediate measurements [medio]
Compare, for $N=10^6$ and one solution, two strategies: repeating “one step and one reading” until the solution is found, or doing $785$ steps and one reading. How many questions on average? After one step the probability is about $\tfrac9N$.
>>> soluzione
**One step at a time.** On average $\tfrac N9\approx111\,000$ repetitions of one question. It is nine times better than drawing lots, which needs a million on average.
---
**All together.** $785$ questions, and the probability of failing is about one in a million. Amplitudes add up only as long as nobody looks.
:::

::: esercizio Inverse of the Grover iteration [avanzato]
Let $G=RO$ be a search step. Find the circuit that undoes it. Then explain why $G$ is never its own inverse, if the share of solutions differs from $0$, $\tfrac12$ and $1$.
>>> soluzione
**The inverse.** $R$ and $O$ undo themselves: $(RO)^{-1}=OR$, that is first the flip and then the box.
---
**The condition.** $G^2=I$ means $RO=OR$. We apply both sides to $\ket u$, which $R$ leaves still: $R(O\ket u)=O\ket u$, so $O\ket u$ too is still for $R$.
---
**The conclusion.** The still states of $R$ are the multiples of $\ket u$. $O\ket u=\pm\ket u$ happens only with zero or with all solutions. There remains the case in which $RO=-OR$ on these states, which gives $G^2=-I$ and is that of half solutions. $\square$
:::

## Did you get it? {#domande}

::: domanda Amplification through the mean
After the box the solution has a negative amplitude. Why does the flip raise it?
(x) Because it is below the average, and ends up above by the same amount. | It goes to $2m+a_s$, more than before.
( ) Because the flip recognises the solution. | It treats all the cases in the same way.
( ) Because the flip removes all the signs. | An amplitude above twice the average becomes negative.
:::

::: domanda Scaling of the cost with the number of bits
A problem goes from $20$ to $22$ bits, with a single solution. How do the questions change?
( ) They stay almost the same for the quantum machine. | They grow as the root of $N$.
( ) They double for both machines. | The ordinary ones are multiplied by four.
(x) Four times as many for the ordinary one, twice for the quantum one. | $N$ is multiplied by four, $\sqrt N$ by two.
:::

::: domanda Problems suited to quantum search
For which task is Grover's search suitable?
( ) Finding a word in a paper book. | The book would first have to be copied into a quantum memory.
( ) Finding a surname in a sorted directory. | By halving the list about twenty ordinary steps are enough for a million entries.
(x) Finding a combination that a program can check. | The cases are computed, and no list has to be loaded.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The box recognises the solutions and marks them with a minus.
- The flip takes $a_x$ to $2m-a_x$, and is done with $H$, a sign, $H$.
- Each step adds about $\tfrac2{\sqrt N}$: about $\tfrac\pi4\sqrt N$ are needed.
- Beyond the maximum the probability falls: we stop at the computed step.
:::

**Before this lesson**: [Deutsch's algorithm](unit:deutsch-jozsa-e-bernstein-vazirani-1); [Reversible computation and service qubits](unit:porte-a-piu-qubit-3).

**After this lesson**: [Geometric interpretation](unit:algoritmo-di-grover-2).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, sections 4.1 and 4.2; L. K. Grover, “Quantum mechanics helps in searching for a needle in a haystack”, 1997.
