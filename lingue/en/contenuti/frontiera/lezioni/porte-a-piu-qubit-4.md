---
unit: porte-a-piu-qubit-4
titolo: Quantum parallelism
sottotitolo: What is gained by computing on a superposition, and what is not
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Simultaneous evaluation of a function
Thirty qubits, a gate $H$ on each, and then a single run of the circuit $U_f$. The state that comes out contains the value of $f$ for all thirty-bit inputs: they are more than a billion. How many of those values can you read?
:::

One. And not even of your choice: a random input comes out, with its value. To get the same thing it was enough to toss thirty coins and compute $f$ once with pen and paper. Whoever says that a quantum computer “tries all possibilities at once” stops before this line. The gain exists, and it lies elsewhere: in the gates applied **between** the calculation and the reading.

## The idea in words {#idea}

::: idea The choir and the right question
In a hall a thousand people sing, each their own note. If you go up to one, you hear theirs and lose the others. If you stay at the back of the hall you hear the chord: no note in particular, and a property of all of them together. If the notes agree the sound is loud, if they clash it is faint. A quantum algorithm looks for the right place at the back of the hall.
:::

Reading at once amounts to going up to one singer. Applying further gates before reading amounts to stepping back: one gives up the single values and receives in exchange a **relation** among the values.

The analogy has two limits.

- In the hall one can listen for a long time and change place. A state is read once, and for another question it must be prepared again.
- A chord always reveals something. The relations that can be read quickly from a state are few, and finding the useful ones is the hard part.

## The guided experiment {#esperimento}

In the laboratory $f$ has eight inputs and values $0$ or $1$. Each column is an input, and the dot says what the value is. Touching a cell changes the function.

::: previsione Complete reading of a table
At each preparation a random input out of eight is read. How many preparations are needed, on average, to have seen them all at least once?
( ) Eight.
( ) About twelve.
(x) About twenty-two.
( ) Just one, if the machine is perfect.
>>> esito
At the beginning every reading is new, at the end almost all are repetitions. On average $8\bigl(1+\tfrac12+\dots+\tfrac18\bigr)\approx21.7$ preparations are needed. An ordinary machine, which chooses the inputs in order, uses eight. Whoever wants all the values loses out.
:::

::: laboratorio registro
{"vista":"valori","valori":[0,1,1,0,1,0,0,1]}
---
Prepare and measure until you have seen all eight inputs: how many times did you have to start again? Then make the function constant: the state changes, but is a single reading enough for you to notice?
:::

After each reading a single column is left. The other seven values were in the state, and now they are lost: to see them again one starts over.

## The formalism {#formalismo}

An $H$ on every qubit of a register at zero produces the sum of all configurations, with equal amplitudes:

$$H^{\otimes n}\ket{0\cdots0}=\frac1{\sqrt{2^n}}\sum_{x=0}^{2^n-1}\ket x.$$

$H^{\otimes n}$ is short for “an $H$ on each of the $n$ qubits”. Only $n$ gates are needed to write $2^n$ terms, because $(\ket0+\ket1)\otimes(\ket0+\ket1)\otimes\cdots$, once expanded, contains them all.

::: lettura All the values in one state
{"w":436,"h":216,"items":[{"t":"line","p":[46,38,268,38],"c":"muted","w":1.8},{"t":"text","p":[28,44],"s":"|0⟩","size":16,"c":"ax"},{"t":"line","p":[46,78,268,78],"c":"muted","w":1.8},{"t":"text","p":[28,84],"s":"|0⟩","size":16,"c":"ax"},{"t":"line","p":[46,118,268,118],"c":"muted","w":1.8},{"t":"text","p":[28,124],"s":"|0⟩","size":16,"c":"ax"},{"t":"line","p":[46,172,268,172],"c":"muted","w":1.8},{"t":"text","p":[28,178],"s":"|0⟩","size":16,"c":"ax"},{"t":"rect","p":[69.0,22,34,32],"c":"body","r":5},{"t":"rect","p":[69.0,22,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[86,44],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[69.0,62,34,32],"c":"body","r":5},{"t":"rect","p":[69.0,62,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[86,84],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[69.0,102,34,32],"c":"body","r":5},{"t":"rect","p":[69.0,102,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[86,124],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[150,18,66,174],"c":"body","r":6},{"t":"rect","p":[150,18,66,174],"c":"accent","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[178,112],"s":"U","size":24,"c":"accent","i":true,"parte":"u"},{"t":"text","p":[193,118],"s":"f","size":15,"c":"accent","i":true,"parte":"u"},{"t":"text","p":[296,34.0],"s":"|000⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,34.0],"s":"|0⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,29.0,414,29.0],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,55.5],"s":"|001⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,55.5],"s":"|1⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,50.5,414,50.5],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,77.0],"s":"|010⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,77.0],"s":"|1⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,72.0,414,72.0],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,98.5],"s":"|011⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,98.5],"s":"|0⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,93.5,414,93.5],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,120.0],"s":"|100⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,120.0],"s":"|1⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,115.0,414,115.0],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,141.5],"s":"|101⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,141.5],"s":"|0⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,136.5,414,136.5],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,163.0],"s":"|110⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,163.0],"s":"|0⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,158.0,414,158.0],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,184.5],"s":"|111⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,184.5],"s":"|1⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,179.5,414,179.5],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[398,206],"s":"1/8","size":14,"c":"muted"},{"t":"text","p":[330,206],"s":"x, f(x)","size":14,"c":"muted","i":true}]}
---
$$\begin{aligned}\ket0\ket0&\;\parte{h}{\xrightarrow{\,H^{\otimes n}}}\;\frac1{\sqrt{2^n}}\sum_x\ket x\ket0\\&\;\parte{u}{\xrightarrow{\;U_f\;}}\;\frac1{\sqrt{2^n}}\sum_x\ket x\parte{f}{\ket{f(x)}}\end{aligned}$$

[h] $H^{\otimes n}$ : $n$ gates, one per input qubit
[u] $U_f$ : a single run of the circuit that computes $f$
[f] $f(x)$ : every input carries its own value, with probability $2^{-n}$
:::

::: legge Limit of quantum parallelism
If the two registers are measured right after $U_f$, the result has the same distribution as choosing $x$ at random and computing $f(x)$ once.
:::

**What more can be done.** If $f$ is $0$ or $1$ and the output starts in $\ket-$, the value becomes a sign, by the [recoil of the phase](unit:porte-a-piu-qubit-2):

$$\frac1{\sqrt{2^n}}\sum_x(-1)^{f(x)}\ket x.$$

Further $H$ on the input make the terms interfere. The amplitude of returning to $\ket{0\cdots0}$ is the **mean of the signs**:

$$\frac1{2^n}\sum_x(-1)^{f(x)}.$$

If $f$ is constant it equals $\pm1$, if $f$ is $0$ half the time and $1$ the other half it equals zero. One run tells the two cases apart with certainty, and no value of $f$ has been read. It is [the first of the algorithms](unit:deutsch-jozsa-e-bernstein-vazirani-2) of the next sector.

**Comparing two states.** Another relation that can be read quickly is similarity. A **Fredkin** gate swaps two qubits when the control is at $1$. With the control between two $H$ it becomes a comparison.

::: legge Swap test
Two qubits are in $\ket a$ and $\ket b$, a control in $\ket0$. We apply $H$ to the control, the controlled swap, $H$ to the control. The reading of the control gives $0$ with probability

$$P(0)=\frac{1+|\braket ab|^2}2.$$

Equal states always give $0$; perpendicular states give $0$ or $1$ evenly.
:::

The test compares two states without revealing which they are. It works with whole registers too, with one controlled swap for each pair of qubits: two states of $1000$ qubits are compared with $1000$ gates and a single reading.

::: approfondimento Limits of extractable information
With $n$ qubits the final reading gives $n$ bits. A state has $2^n$ amplitudes, and from $n$ bits very few of its properties can be known. The useful question is therefore: which transformation takes the wanted property, spread out as it was, onto a few configurations with large amplitude? For periods the transformation exists, and it is Fourier's. For “is there an $x$ with $f(x)=1$?” there is a procedure that brings the amplitude where it is needed in about $\sqrt{2^n}$ steps, and it can be proved that no faster way exists.
:::

## The proofs {#dimostrazione}

**Reading everything amounts to choosing at random.** The state is $\tfrac1{\sqrt{2^n}}\sum_x\ket x\ket{f(x)}$, and the terms are different configurations, because they have different inputs. Born's rule assigns to each $\bigl|\tfrac1{\sqrt{2^n}}\bigr|^2=2^{-n}$. So a pair $(x,f(x))$ comes out with $x$ uniform. $\square$

**Swap test.** After the first $H$ and the controlled swap the state is $\tfrac1{\sqrt2}\bigl(\ket0\ket a\ket b+\ket1\ket b\ket a\bigr)$. The second $H$ on the control puts in $\ket0$ the part $\tfrac12\bigl(\ket a\ket b+\ket b\ket a\bigr)$. Its squared length is

$$\tfrac14\bigl(1+1+2\operatorname{Re}\braket ab\braket ba\bigr)=\tfrac12\bigl(1+|\braket ab|^2\bigr),$$

because $\braket ab\braket ba=|\braket ab|^2$. $\square$

**The mean of the signs.** The bra of $H^{\otimes n}\ket{0\cdots0}$ is $\tfrac1{\sqrt{2^n}}\sum_x\bra x$. The inner product with $\tfrac1{\sqrt{2^n}}\sum_x(-1)^{f(x)}\ket x$ collects one term for every $x$, and equals $2^{-n}\sum_x(-1)^{f(x)}$. $\square$

## Worked examples {#esempi}

::: esempio Preparations needed for $30$ qubits
How many configurations does a register of $30$ qubits have? How many preparations are needed on average to read all the values of $f$?

**The configurations.** $2^{30}=1\,073\,741\,824$.

**The preparations.** With $N$ cases about $N(\ln N+0.58)$ trials are needed: $\ln2^{30}\approx20.8$, so about $23$ billion.

**The reading.** Twenty times the work of an ordinary computer. For this question superposition is a disadvantage.
:::

::: esempio Balanced function on two bits
$f$ has four two-bit inputs and equals $f=(0,1,1,0)$. With the method of signs, what probability does the reading $00$ have? And if it were $f=(0,0,0,1)$?

**The first.** The signs are $+,-,-,+$: the mean is $0$, and $00$ never comes out.

**The second.** Signs $+,+,+,-$: mean $\tfrac24=\tfrac12$, probability $\tfrac14$.

**The reading.** If it is known in advance that $f$ is either constant or split in half, one reading decides. Without this promise the answer becomes a probability.
:::

::: esempio Comparison of states by the swap test
Two sources claim to produce the same state. In fact their states form an angle of $60°$ on the sphere. How many swap tests are needed to find out with probability $99\%$?

**The overlap.** An angle of $60°$ on the sphere is $30°$ between the vectors: $|\braket ab|^2=\cos^230°=0.75$.

**One test.** $P(0)=\tfrac{1.75}2=0.875$. A $1$, which unmasks the difference, comes out $12.5\%$ of the time.

**How many.** $0.875^k<0.01$ gives $k>\tfrac{\ln0.01}{\ln0.875}\approx34.5$: $35$ pairs are needed.

**The reading.** A single $1$ is certain proof of difference. A long row of $0$ is a hint of similarity, which grows with the length.
:::

```python One reading per state, and the swap test
from math import cos, pi, sin
from random import Random

r = Random(3)
N, trials = 8, 4000
total = 0
for _ in range(trials):
    seen = set()
    while len(seen) < N:
        seen.add(r.randrange(N))      # one preparation, one reading
        total += 1
expected = N * sum(1 / k for k in range(1, N + 1))
print(f"preparations to see 8 values: {total / trials:.1f}  (expected {expected:.1f})")

def swap_test(degrees):
    # states |a> = |0> and |b>, at distance “degrees” on the sphere
    c, s = cos(degrees * pi / 360), sin(degrees * pi / 360)
    ab, ba = [c, s, 0, 0], [c, 0, s, 0]
    return sum(((u + v) / 2) ** 2 for u, v in zip(ab, ba))

for g in (0, 60, 90, 180):
    print(f"{g:4}° {swap_test(g):.4f} {(1 + cos(g * pi / 360) ** 2) / 2:.4f}")
>>> uscita
preparations to see 8 values: 21.7  (expected 21.7)
   0° 1.0000 1.0000
  60° 0.8750 0.8750
  90° 0.7500 0.7500
 180° 0.5000 0.5000
```

The simulation confirms the count of twenty-two preparations. In the table the second column follows the state gate by gate, the third is the formula.

## Common mistakes {#errori}

::: errore Simultaneous search among all answers
The second half of the sentence hides all the work. The reading picks at random. For the right answer to come out an interference is needed that enlarges its amplitude, and for many problems nobody knows how to build it.
:::

::: errore Amplitudes counted as memory
Thirty qubits have a billion amplitudes, and the temptation is strong to say that they store a billion numbers. From thirty qubits at most thirty bits can be extracted, whatever one does. It is a theorem of Alexander Holevo, from $1973$.
:::

::: errore Neglected ancilla qubits
The mean of the signs is obtained only if $U_f$ returns its leftovers clean. With a [dirty leftover](unit:porte-a-piu-qubit-3) the terms stop interfering, and one is back to the random choice.
:::

## Exercises {#esercizi}

::: esercizio Uniform superposition of three qubits [base]
Write $H^{\otimes3}\ket{000}$ as a sum. What is each amplitude? With what probability is the number read even?
>>> soluzione
**The sum.** $\tfrac1{\sqrt8}(\ket{000}+\ket{001}+\dots+\ket{111})$: eight terms with amplitude $\tfrac1{\sqrt8}\approx0.354$.
---
**The even ones.** They are those with qubit $0$ at zero: four out of eight, that is $\tfrac12$.
:::

::: esercizio Measurement of the output register [base]
After $U_f$ **only** the output register is measured, with $f=(0,1,1,0,1,0,0,1)$ on the inputs from $000$ to $111$. The result is $1$. In which state is the input left?
>>> soluzione
**The companions.** What remains are the inputs with $f(x)=1$: $001$, $010$, $100$, $111$.
---
**The state.** $\tfrac12(\ket{001}+\ket{010}+\ket{100}+\ket{111})$. Reading a value of the output gathers together all the inputs that give it: the algorithms that look for a period begin like this.
:::

::: esercizio Mean of the signs for a single different value [medio]
$f$ is $1$ for just one input out of eight. What is the mean of the signs, and with what probability is $000$ read after the last $H$? Does a reading other than $000$ say which input is the special one?
>>> soluzione
**The mean.** $\tfrac{7-1}8=\tfrac34$, and the probability is $\tfrac9{16}\approx56\%$.
---
**The other readings.** Once $\tfrac9{16}$ is removed, the remaining $\tfrac7{16}$ is shared equally among the seven configurations: $\tfrac1{16}$ each. A random number comes out, unrelated to the special input: to find it other gates are needed.
:::

::: esercizio Reliability of a repeated test [medio]
You are given pairs of qubits. In each round all the pairs are of the same kind: either two copies of the same unknown state, or two perpendicular states. How many swap tests are needed to err less than once in a thousand?
>>> soluzione
**One test.** With equal states $0$ always comes out. With perpendicular states $0$ comes out half of the time.
---
**In a row.** Answer “equal” if all $0$ come out. One errs only if the states are perpendicular, with probability $\bigl(\tfrac12\bigr)^k$.
---
**How many.** $2^{-10}\approx0.00098$: ten pairs are enough.
:::

::: esercizio Swap test in the Bell basis [avanzato]
For two qubits the swap test can be done without the control: a CNOT from the first to the second, an $H$ on the first, and both are read. The answer is “swap with a minus sign” when $11$ comes out. Prove that $11$ comes out with probability $\tfrac{1-|\braket ab|^2}2$, using the pair $\tfrac1{\sqrt2}(\ket{01}-\ket{10})$.
>>> soluzione
**What the pair becomes.** The CNOT takes $\tfrac1{\sqrt2}(\ket{01}-\ket{10})$ to $\tfrac1{\sqrt2}(\ket{01}-\ket{11})=\ket-\ket1$, and the $H$ to $\ket{11}$. So reading $11$ amounts to asking “are you that pair?”.
---
**The probability.** With $\ket a=(a_0,a_1)$ and $\ket b=(b_0,b_1)$ the amplitude is $\tfrac1{\sqrt2}(a_0b_1-a_1b_0)$.
---
**The identity.** For vectors of length $1$ we have $|a_0b_1-a_1b_0|^2+|\bar a_0b_0+\bar a_1b_1|^2=1$. So the probability is $\tfrac12\bigl(1-|\braket ab|^2\bigr)$, the same as reading $1$ on the control of the swap test.
:::

## Did you get it? {#domande}

::: domanda Origin of the quantum advantage
Two programs prepare $\tfrac1{\sqrt{2^n}}\sum_x\ket x\ket{f(x)}$. The first reads at once, the second applies further gates and then reads. What can the second have that the first lacks?
(x) A property that ties together many values of $f$. | Interference adds the amplitudes of all the inputs.
( ) A value of $f$ for an input of choice. | An ordinary calculation is enough for that.
( ) More values of $f$ from a single preparation. | The final reading gives the same number of bits.
:::

::: domanda Interpretation of outcomes that are all zero
The swap test on five pairs gives $0$ five times. What can be concluded?
(x) That they are unlikely to be perpendicular. | The probability would be $\bigl(\tfrac12\bigr)^5\approx3\%$.
( ) That the two states are equal. | Perpendicular states give five zeros once in thirty-two, and similar states much more often.
( ) That the two states are $\ket0$. | The test does not reveal which states they are.
:::

::: domanda Number of gates for a uniform superposition
How many $H$ gates are needed to prepare the sum of the $2^{20}$ configurations of twenty qubits?
( ) $400$. | The gates act on single qubits, once each.
( ) $2^{20}$. | Each gate doubles the terms, so a few are enough.
(x) $20$. | One per qubit: the product of twenty sums of two terms contains them all.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $n$ gates $H$ and one $U_f$ write all the values of $f$ in one state.
- Read at once, that state is worth a random choice: no gain.
- The gain comes from interference, which turns relations among the values into large or small amplitudes.
- The swap test measures how similar two states are without revealing them.
- From $n$ qubits at most $n$ bits can be extracted.
:::

**Before this lesson**: [Reversible computation and service qubits](unit:porte-a-piu-qubit-3); [The class BQP](unit:spazio-casualita-e-bqp-4), for the general limits of quantum computing.

**After this lesson**: [Universal gate sets](unit:universalita-e-compilazione-1).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, sections 2.1 and 2.2; H. Buhrman, R. Cleve, J. Watrous, R. de Wolf, “Quantum fingerprinting”, 2001; A. S. Holevo, “Bounds for the quantity of information transmitted by a quantum communication channel”, 1973.
