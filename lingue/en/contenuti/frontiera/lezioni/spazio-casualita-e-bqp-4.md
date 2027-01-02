---
unit: spazio-casualita-e-bqp-4
titolo: The class BQP
sottotitolo: What a quantum computer can really do, and why "it tries everything at once" is a wrong explanation
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Misunderstood quantum parallelism
A newspaper article explains: "a quantum computer with forty qubits tries a thousand billion solutions **at the same time**". If this were so, it would be enough to write all the possible certificates, check them together and read the good one: every problem of NP would be solved. And yet those who design them say the opposite. Where is the mistake?
:::

In the lesson [Amplitudes and interference](unit:qubit-1) we saw that a qubit has **amplitudes**, numbers with a sign, and that measurement gives a result with probability equal to the square of the modulus. Here we look at an entire computation as a sum of paths.

## The idea in words {#idea}

::: idea Silence everywhere, except in one place
In a hall there are a thousand loudspeakers. If they play at random, every seat receives a little noise. By adjusting the delays with care, the waves can be made to arrive out of step almost everywhere and in step at **one** seat: silence all around, music there. A quantum algorithm is an adjustment of delays. The thousand waves are really there; the credit goes to whoever found the right delays.
:::

Here is the point: for certain problems, which have a regular structure, we know how to adjust the delays **without already knowing** the seat. For a blind search we can do only somewhat better than chance.

The analogy has two limits.

- In the hall every seat can be listened to. A quantum measurement gives **one** result, and the rest is lost.
- The loudspeakers are a thousand objects. With $n$ qubits the objects are $n$, while the amplitudes to compute are $2^n$.

## The guided experiment {#esperimento}

::: previsione Sum over paths of four gates
Starting from $\ket0$ we apply $H$ four times. The paths are $16$, and eight arrive at $1$. With what probability is $1$ measured?
( ) $\tfrac12$, eight paths out of sixteen.
(x) $0$.
( ) $\tfrac14$.
( ) $1$.
>>> esito
Of the eight paths towards $1$, four have weight $+\tfrac14$ and four $-\tfrac14$: the sum is zero. Of the eight towards $0$, six have plus and two minus: $\tfrac{6-2}4=1$. Counting the paths is useless; what counts is the weights, with their sign.
:::

::: laboratorio classi
{"vista":"cammini","scelte":[{"nome":"a qubit: H, H","tipo":"qubit","mosse":["H","H"]},{"nome":"a qubit: H, Z, H","tipo":"qubit","mosse":["H","Z","H"]},{"nome":"a qubit: H four times","tipo":"qubit","mosse":["H","H","H","H"]},{"nome":"a coin: two tosses","tipo":"moneta","mosse":["lancia","lancia"]}]}
---
Compare the coin and the qubit, with the same number of moves. Can you build, with the coin, a sequence that returns to a certain result after a toss?
:::

## The formalism {#formalismo}

A **circuit** is a sequence of gates $U_1,\dots,U_m$ on $n$ qubits. A **path** is a sequence of basis states $x_0\to x_1\to\dots\to x_m$, strings of $n$ bits. Its **weight** is the product of the numbers that the gates assign to every passage.

::: legge Sum over paths
The amplitude of a result $x$ is the sum of the weights of all the paths that arrive at $x$, and its probability is the square of the modulus of this sum.
:::

::: lettura Sixteen paths, two arrivals
{"w":442,"h":196,"items":[{"t":"text","p":[22,65],"s":"0","c":"ax","size":22},{"t":"line","p":[44,58,312,58],"c":"muted","w":1.2},{"t":"arrow","p":[62,58,62,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[94,58,94,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[126,58,126,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[158,58,158,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[190,58,190,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[222,58,222,28],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[254,58,254,88],"c":"force4","w":3,"parte":"m"},{"t":"arrow","p":[286,58,286,88],"c":"force4","w":3,"parte":"m"},{"t":"text","p":[338,65],"s":"=","c":"muted","size":20},{"t":"line","p":[362,58,426,58],"c":"muted","w":1.2},{"t":"arrow","p":[394,58,394,12],"c":"force3","w":5},{"t":"text","p":[22,157],"s":"1","c":"ax","size":22},{"t":"line","p":[44,150,312,150],"c":"muted","w":1.2},{"t":"arrow","p":[62,150,62,120],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[94,150,94,120],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[126,150,126,120],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[158,150,158,120],"c":"force2","w":3,"parte":"p"},{"t":"arrow","p":[190,150,190,180],"c":"force4","w":3,"parte":"m"},{"t":"arrow","p":[222,150,222,180],"c":"force4","w":3,"parte":"m"},{"t":"arrow","p":[254,150,254,180],"c":"force4","w":3,"parte":"m"},{"t":"arrow","p":[286,150,286,180],"c":"force4","w":3,"parte":"m"},{"t":"text","p":[338,157],"s":"=","c":"muted","size":20},{"t":"text","p":[394,158],"s":"0","c":"force3","size":24}]}
---
$$\text{amplitude of }0=\frac{\parte{p}{6}-\parte{m}{2}}{4}=1\qquad\qquad\text{amplitude of }1=\frac{\parte{p}{4}-\parte{m}{4}}{4}=0$$

[p] $6,\;4$ : the paths of positive weight, arrows up
[m] $2,\;4$ : the paths of negative weight, arrows down
:::

::: definizione Class BQP
The class of the problems that a quantum circuit with a **polynomial** number of gates, chosen from a fixed list, solves being wrong on every input with probability at most $\tfrac13$. The circuit must be described by a fast ordinary algorithm.
:::

::: legge Inclusions of BQP
$$P\subseteq BPP\subseteq BQP\subseteq PSPACE.$$
:::

The last inclusion has an important consequence: what is [undecidable](unit:indecidibilita-e-riduzioni-2) stays undecidable. A quantum computer can be simulated with an ordinary one, with little memory and a very great deal of time.

| Problem | What is known |
|---|---|
| Factoring a number | it is in BQP (Shor, $1994$); no fast ordinary method is known |
| Finding one object among $N$ in no order | about $\sqrt N$ questions (Grover, $1996$), and this is proved to be the best possible |
| NP-complete problems | unknown; thought to stay outside BQP |

::: approfondimento Feynman's proposal
In $1981$ Richard Feynman pointed out that simulating nature on an ordinary computer seems to cost exponential time, because the amplitudes to follow double with every particle. He proposed turning the problem around: building computers made of quantum matter. In $1993$ Ethan Bernstein and Umesh Vazirani gave the class BQP its definition, and the year after Peter Shor showed what could be done with it. Many clues suggest that BQP is larger than BPP, and a proof is missing: it would also prove that P differs from PSPACE. The stations of [Quantumbra](unit:qubit-1) tell the story of the algorithms, one by one.
:::

## The proofs {#dimostrazione}

**Sum over paths.** After the gate $U_t$, the amplitude of the state $x$ is $\sum_y (U_t)_{xy}\,a_{t-1}(y)$: every state $y$ sends to $x$ its own amplitude, multiplied by the number of the gate. Substituting the same formula for $a_{t-1}$, then for $a_{t-2}$ and so on, we obtain a sum over all the sequences of states, each with the product of its numbers. $\square$

**$BQP\subseteq PSPACE$.** The paths are exponentially many, and each is described by $m$ strings of $n$ bits. We generate them one at a time in the same space, compute the weight of each and add it to a total. Then we square and repeat for the results that mean "yes". It is enough to keep every number with a polynomial quantity of digits, because the rounding errors add up without exceeding the distance between $\tfrac13$ and $\tfrac23$. $\square$

**$BPP\subseteq BQP$, the idea.** An ordinary computation can be rewritten with gates that permute the basis states, keeping the inputs. To toss a coin we apply $H$ to a qubit in $\ket0$ and measure it. $\square$

## Worked examples {#esempi}

::: esempio Information extractable from forty qubits
**The attempt.** With $H$ on each of the forty qubits we obtain all the strings of forty bits, each with amplitude $2^{-20}$. A circuit computes next to each whether it is a valid certificate.

**The measurement.** **One** string comes out, with probability $2^{-40}$ each. If there is a single good certificate, we see it one time in a thousand billion: like tossing forty coins.

**What is missing.** Interference. The paths must be made to recombine, so that the wrong ones cancel. For a search without structure the best possible takes about $2^{20}$ rounds, a million.
:::

The program computes the amplitude of a result in two ways: keeping all the $2^n$ amplitudes in memory, or adding the paths one at a time. Bit $0$ is the rightmost one.

```python Little memory for a quantum computation
import cmath
import random

R, T = 2**-0.5, cmath.exp(1j * cmath.pi / 4)

def from_where(gate, x):
    """The states that send amplitude to x, each with its weight."""
    name, a, b = gate
    if name == "H":
        one = x >> a & 1
        return [(x & ~(1 << a), R), (x | 1 << a, -R if one else R)]
    if name == "T":
        return [(x, T if x >> a & 1 else 1)]
    return [(x ^ (x >> a & 1) << b, 1)]  # controlled NOT: a commands b

def amplitude(circuit, x):
    global visits
    visits += 1
    if not circuit:
        return 1 if x == 0 else 0
    return sum(w * amplitude(circuit[:-1], y) for y, w in from_where(circuit[-1], x))

random.seed(1981)
for n, m in ((3, 10), (5, 20), (7, 30)):
    circuit = [(random.choice(("H", "T", "C")), *random.sample(range(n), 2)) for _ in range(m)]
    vector = [1] + [0] * (2**n - 1)
    for gate in circuit:
        vector = [sum(w * vector[y] for y, w in from_where(gate, x)) for x in range(2**n)]
    x = max(range(2**n), key=lambda k: abs(vector[k]))
    visits = 0
    equal = abs(amplitude(circuit, x) - vector[x]) < 1e-9
    print(f"{n} qubit, {m} gates: p({x:0{n}b}) = {abs(vector[x]) ** 2:.3f}, equal: {equal},",
          f"{2**n} amplitudes in memory or {visits} steps")
>>> uscita
3 qubit, 10 gates: p(000) = 0.427, equal: True, 8 amplitudes in memory or 82 steps
5 qubit, 20 gates: p(00000) = 0.107, equal: True, 32 amplitudes in memory or 933 steps
7 qubit, 30 gates: p(1000000) = 0.023, equal: True, 128 amplitudes in memory or 2223 steps
```

The second method keeps a single path in memory: at most thirty states. It pays with a number of steps that grows like $2$ to the power of the number of $H$ gates.

## Common mistakes {#errori}

::: errore Simultaneous search among all solutions
Measurement chooses at random according to the amplitudes. Without an interference that switches off the wrong results, the quantum computer is worth as much as a handful of coins.
:::

::: errore Solution attributed to NP-complete problems
No fast quantum algorithm is known for them. For blind search it is proved that the gain stops at the square root: with keys of $256$ bits there remain $2^{128}$ attempts.
:::

::: errore Amplitudes counted as information
Describing $n$ qubits takes $2^n$ numbers; measuring them returns $n$ bits. The amplitudes work during the computation, and none can be read directly.
:::

## Exercises {#esercizi}

::: esercizio Paths of a three-gate sequence [base]
The gate $X$ swaps $0$ and $1$. List the paths of $H,X,H$ starting from $\ket0$, with their weights, and find the probabilities.
>>> soluzione
**Towards $0$.** $0\to0\to1\to0$ and $0\to1\to0\to0$: weights $\tfrac12$ and $\tfrac12$, sum $1$.
---
**Towards $1$.** $0\to0\to1\to1$ has weight $-\tfrac12$ and $0\to1\to0\to1$ has $+\tfrac12$: sum $0$.
---
**The result.** We always measure $0$. Swapping two equal amplitudes leaves them equal.
:::

::: esercizio Number of paths on thirty qubits [base]
On $30$ qubits we apply $H$ to each, then some $Z$ gates, then $H$ to each again. How many paths are there? What is the modulus of the weight of each? How many arrive at the same result?
>>> soluzione
**The paths.** Every $H$ doubles: $60$ $H$ gates, hence $2^{60}$.
---
**The weight.** $\left(\tfrac1{\sqrt2}\right)^{60}=2^{-30}$, with a sign. The $Z$ change only the sign.
---
**Per result.** The results are $2^{30}$, and at each $2^{30}$ arrive. If they all have the same sign the amplitude is $1$.
:::

::: esercizio Quantum search for a key [medio]
A key has $128$ bits. At a billion attempts per second, how long does a quantum search of $2^{64}$ rounds last? And the ordinary one, $2^{127}$ on average? How can whoever creates the key defend themselves?
>>> soluzione
**Quantum.** $2^{64}\approx1.8\cdot10^{19}$, that is $1.8\cdot10^{10}$ seconds: about $585$ years.
---
**Ordinary.** $2^{127}\approx1.7\cdot10^{38}$: $1.7\cdot10^{29}$ seconds, about $5\cdot10^{21}$ years.
---
**The defence.** Doubling the bits: with $256$ the quantum search goes back to $2^{128}$ rounds.
:::

::: esercizio Traces and loss of interference [medio]
Two qubits start from $00$. To the right bit we apply $H$; then its value is copied into the left bit with a controlled NOT; then $H$ to the right one again. List the paths and find the probability that the right bit is $1$. Compare with $H,H$ without the copy.
>>> soluzione
**The paths.** $00\to00\to00\to\{00,01\}$ with weights $\tfrac12,\tfrac12$; $00\to01\to11\to\{10,11\}$ with weights $\tfrac12,-\tfrac12$.
---
**The arrivals.** They are four different states, one per path: no sum, no cancellation. Every result has probability $\tfrac14$, and the right bit is $1$ with probability $\tfrac12$.
---
**The comparison.** Without the copy the probability is $0$. Paths interfere only if they arrive at the same state of **all** the qubits: this is why quantum algorithms carefully erase the intermediate calculations.
:::

::: esercizio Real gates with non-negative entries [avanzato]
A real gate $U$ has columns of length $1$ perpendicular to one another. Suppose that all its numbers are greater than or equal to zero. Prove that $U$ merely permutes the basis states.
>>> soluzione
**One row.** Two perpendicular columns have $\sum_x U_{xy}U_{xz}=0$. The terms are all greater than or equal to zero, so they are all null: in every row **at most one** column has a number different from zero.
---
**The count.** The columns are $N$, and each, having length $1$, contains at least one number different from zero. The rows are $N$ and each hosts at most one: hence exactly one per row and one per column, and it equals $1$.
---
**The moral.** With all positive numbers every state goes to a single state: no superposition. The power lies in the signs, or in the complex phases. $\square$
:::

## Did you get it? {#domande}

::: domanda Role of interference in an algorithm
After creating a superposition of all the possible answers, what is still needed?
(x) To make the paths interfere, so that the wrong ones cancel. | It is the hard part, and depends on the structure of the problem.
( ) To read all the amplitudes and take the largest. | The amplitudes are inaccessible.
( ) Only to measure. | The measurement would give a random answer.
:::

::: domanda Consequences of the inclusion in PSPACE
From the inclusion $BQP\subseteq PSPACE$ it follows that
(x) halting stays undecidable for a quantum computer too. | Everything it does can be simulated with an ordinary computer.
( ) an ordinary computer is as fast as a quantum one. | The simulation uses little memory and exponential time.
( ) NP-complete problems are in BQP. | The relation between NP and BQP is unknown.
:::

::: domanda Absence of interference in probabilities
Why do the probabilities of a coin never give destructive interference?
( ) Because a coin has only two faces. | A qubit too has only two results.
( ) Because the paths of a coin are fewer. | They can be just as many.
(x) Because they are all positive, and adding them the total can only grow. | Opposite signs are needed to cancel.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The amplitude of a result is the sum of the weights of the paths that arrive there; the probability is the square of the modulus.
- A quantum algorithm makes the wrong paths cancel. A measurement without interference is worth a coin toss.
- $BPP\subseteq BQP\subseteq PSPACE$: quantum can speed up, and leaves untouched what is decidable.
- For NP-complete problems no exponential advantage is known.
:::

**Before this lesson**: [The hierarchy of complexity classes](unit:spazio-casualita-e-bqp-3), [Amplitudes and interference](unit:qubit-1).

**After this lesson**: [Terms and Church numerals](unit:lambda-calcolo-tipi-e-correttezza-1). For the circuits that exploit interference: [Deutsch's algorithm](unit:deutsch-jozsa-e-bernstein-vazirani-1).

**Further reading**: S. Aaronson, *Quantum Computing since Democritus*, 2013; N. D. Mermin, *Quantum Computer Science: An Introduction*, 2007.
