---
unit: algoritmo-di-shor-2
titolo: Preparation of the periodic state
sottotitolo: Two registers, a reading that leaves a comb, and the transform that listens to it
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Periodic state and sequence of powers
To factor a number of six hundred digits [it is enough to know the period](unit:algoritmo-di-shor-1) of the powers of a base. The period may have almost six hundred digits too: no memory could contain the list of the powers, and no lifetime would be enough to go through it. How is the distance between two repetitions found without seeing even one?
:::

A register of a few thousand qubits can hold all the powers together, as terms of a single state. Reading them one by one is impossible, and luckily useless. We only need the rhythm, which is a property of the whole, and the Fourier transform brings it to the surface.

## The idea in words {#idea}

::: idea The strobe light
A wheel turns in the dark, and a lamp flashes every time a certain notch passes at the top. From the flashes you do not know which notch was chosen, nor when the wheel started. You know that they come at equal intervals, and the interval is the duration of a turn.
:::

Reading the second register amounts to choosing a notch: only the exponents $x$ for which $a^x$ has that value are left, and they are exactly one period apart. Which notch came out does not matter.

The analogy has two limits.

- The flashes come one after the other, and it is enough to wait for two. The exponents are terms of a state, and a reading gives only one.
- The lamp was aimed by someone. Here the notch is chosen by chance, and is different at every run.

## The guided experiment {#esperimento}

In the laboratory $n=21$ and the base is $2$, with period $6$. At the top there are the exponents left after reading the second register, at the bottom the probabilities of reading the first after the transform.

::: previsione Invariance of the period under the reading
You repeat the reading of the second register, and a different value comes out. What changes in the drawing below?
( ) The peaks move by as much as the comb has moved.
( ) The number of peaks changes.
(x) Almost nothing: the peaks stay in the same place.
( ) The peaks swap with one another.
>>> esito
The shift of the comb becomes a phase, and probabilities ignore it. The number of teeth may change by one, and with it the height of the peaks, very slightly. This is why the readings of different runs can be put together.
:::

::: laboratorio periodo
{"vista":"pettine","n":21,"base":2,"qubit":7,"seme":1}
---
Read the second register several times and follow the comb. Then transform and read the first: which values come out, and to which multiples of $\tfrac{128}6$ are they close? Increase the qubits to $9$: do the peaks get narrower? Does their total probability grow?
:::

The number of peaks is the period. They cannot be counted, because each run shows only one; the position of that one, however, is already a precise clue.

## The formalism {#formalismo}

Two registers are needed. The first has $t$ qubits and contains the exponent $x$, from $0$ to $Q-1$ with $Q=2^t$. The second contains the remainder $a^x\bmod n$, and the bits of $n$ are enough for it.

::: lettura The three times of the circuit
{"w":430,"h":188,"items":[{"t":"line","p":[52,48,408,48],"c":"muted","w":1.8},{"t":"line","p":[52,53,408,53],"c":"muted","w":1.8},{"t":"line","p":[52,122,408,122],"c":"muted","w":1.8},{"t":"line","p":[52,127,408,127],"c":"muted","w":1.8},{"t":"text","p":[30,56],"s":"|0⟩","size":17,"c":"ax"},{"t":"text","p":[30,130],"s":"|0⟩","size":17,"c":"ax"},{"t":"rect","p":[69.0,34,34,32],"c":"body","r":5},{"t":"rect","p":[69.0,34,34,32],"c":"force2","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[86,56],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[132,22,92,130],"c":"body","r":6},{"t":"rect","p":[132,22,92,130],"c":"accent","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[178.0,94.0],"s":"aˣ","size":22,"c":"ax","i":true,"parte":"u"},{"t":"rect","p":[245,108,34,32],"c":"body","r":5},{"t":"rect","p":[245,108,34,32],"c":"force3","r":5,"vuoto":true,"parte":"s"},{"t":"poly","pts":[[272.0,130.0],[271.7,127.4],[270.7,125.0],[269.1,122.9],[267.0,121.3],[264.6,120.3],[262.0,120.0],[259.4,120.3],[257.0,121.3],[254.9,122.9],[253.3,125.0],[252.3,127.4],[252.0,130.0]],"c":"force3","w":1.8,"parte":"s"},{"t":"line","p":[262,130,270,116],"c":"force3","w":1.8,"parte":"s"},{"t":"rect","p":[288,26,62,50],"c":"body","r":6},{"t":"rect","p":[288,26,62,50],"c":"force","r":6,"vuoto":true,"parte":"q"},{"t":"text","p":[319.0,58.0],"s":"QFT","size":17,"c":"ax","i":true,"parte":"q"},{"t":"rect","p":[371,34,34,32],"c":"body","r":5},{"t":"rect","p":[371,34,34,32],"c":"force","r":5,"vuoto":true,"parte":"q"},{"t":"poly","pts":[[398.0,56.0],[397.7,53.4],[396.7,51.0],[395.1,48.9],[393.0,47.3],[390.6,46.3],[388.0,46.0],[385.4,46.3],[383.0,47.3],[380.9,48.9],[379.3,51.0],[378.3,53.4],[378.0,56.0]],"c":"force","w":1.8,"parte":"q"},{"t":"line","p":[388,56,396,42],"c":"force","w":1.8,"parte":"q"},{"t":"text","p":[178,176],"s":"the powers","size":14.5,"c":"accent","parte":"u"},{"t":"text","p":[276,176],"s":"one value","size":14.5,"c":"force3","parte":"s"},{"t":"text","p":[376,104],"s":"the peaks","size":14.5,"c":"force","parte":"q"}]}
---
$$\begin{aligned}\parte{h}{\ket0\ket0}&\to\frac1{\sqrt Q}\sum_x\ket x\parte{u}{\ket{a^x\bmod n}}\\&\to\sqrt{\frac rQ}\sum_j\ket{x_0+jr}\,\parte{s}{\ket{a^{x_0}}}\;\parte{q}{\xrightarrow{\ \mathrm{QFT}\ }}\;\text{peaks near }k\tfrac Qr\end{aligned}$$

[h] $\ket0\ket0$ : an $H$ on each qubit of the first register puts in all the exponents
[u] $\ket{a^x\bmod n}$ : the raising to a power, the long part of the circuit
[s] $\ket{a^{x_0}}$ : a reading of the second register leaves a comb of step $r$
[q] $\mathrm{QFT}$ : the comb becomes peaks, at distance $\tfrac Qr$
:::

**Raising to a power reversibly.** Writing $x$ in base two, $a^x$ is a product:

$$a^x=\prod_{k=0}^{t-1}\bigl(a^{2^k}\bigr)^{x_k}.$$

Qubit $k$ of the first register commands a multiplication by the number $a^{2^k}\bmod n$. These $t$ numbers are computed beforehand, on an ordinary computer, squaring the previous one each time. The quantum machine thus performs $t$ controlled multiplications, each by a known constant.

::: legge Distribution of the readings
With $Q\ge n^2$ a reading of the first register is, with probability at least $40\%$, the integer nearest to $k\tfrac Qr$ for some $k$ between $0$ and $r-1$, all equally likely or almost. The gates grow as the cube of the number of bits of $n$, with elementary arithmetic.
:::

**The same circuit, seen as phase estimation.** Let $U$ be the multiplication by $a$: $U\ket y=\ket{ay\bmod n}$. Applying it $r$ times we return to the start, so its phases are multiples of $\tfrac1r$. The first register commands the powers $U^{2^k}$: it is the [phase estimation](unit:stima-di-fase-2) of $U$, and the reading gives a phase $\tfrac kr$. The second register starts from $\ket1$, which contains all the eigenstates with the same weight.

In this guise one sees where the speed comes from: the powers $U^{2^k}$ all cost the same, because the ordinary computer has already prepared the constants.

::: approfondimento Optional intermediate reading
The reading of the second register helps to reason, and the circuit can do without it. If nobody reads it, the first register is in a mixture of combs with different starts, and each gives the same peaks. The final statistics are identical. The first register can be reduced too: reading the digits one at a time, as in the [estimation with a single control](unit:stima-di-fase-2), its $t$ qubits become one, reused $t$ times. The count of the qubits is then dominated by the second register and by the space for multiplying.
:::

## The proofs {#dimostrazione}

**What is left after the reading.** The state is $\tfrac1{\sqrt Q}\sum_x\ket x\ket{a^x}$. If the second register gives the value $w$, the $x$ with $a^x\equiv w$ are left. Within a period the powers are all different, so there is a single $x_0<r$, and the others are $x_0+jr$. $\square$

**The eigenstates of the multiplication.** For $k=0,\dots,r-1$ we set

$$\ket{u_k}=\frac1{\sqrt r}\sum_{j=0}^{r-1}e^{-2\pi i\,kj/r}\ket{a^j\bmod n}.$$

$U$ takes $\ket{a^j}$ to $\ket{a^{j+1}}$. Renaming the index we collect a factor: $U\ket{u_k}=e^{2\pi i\,k/r}\ket{u_k}$. The term $j=r$ coincides with $j=0$, because $a^r\equiv1$ and the phase has made $k$ whole turns. $\square$

**The right start.** Adding, $\tfrac1{\sqrt r}\sum_k\ket{u_k}=\tfrac1r\sum_j\Bigl(\sum_ke^{-2\pi i\,kj/r}\Bigr)\ket{a^j}$. The sum in brackets is $r$ for $j=0$ and zero for the others: $\ket{a^0}=\ket1$ is left. The second register in $\ket1$ is therefore a sum of all the eigenstates with weight $\tfrac1r$. $\square$

## Worked examples {#esempi}

::: esempio Complete execution for $n=15$
$n=15$, $a=7$, eight qubits in the first register. The second register gives $4$. What is left, and what can be read?

**The comb.** The powers of $7$ are $1,7,4,13,1,\dots$: the value $4$ comes out for $x=2,6,10,\dots,254$, that is $64$ exponents.

**The peaks.** $\tfrac{256}4=64$: we read $0$, $64$, $128$ or $192$, each with probability $\tfrac14$.

**The reading.** $\tfrac{64}{256}=\tfrac14$ and $\tfrac{192}{256}=\tfrac34$ give $r=4$. With $128$ we have $\tfrac12$, and with $0$ nothing: half of the runs are enough.
:::

::: esempio Constants of the controlled multiplications
For $n=21$, $a=2$ and nine control qubits, write the numbers $a^{2^k}\bmod21$.

**The first.** $2$, $4$, $16$, then $16^2=256\equiv4$.

**The others.** $4^2=16$, $16^2\equiv4$, and so on: $2,4,16,4,16,4,16,4,16$.

**The reading.** Eight squarings, by hand. For a key of $2048$ bits they are a few thousand, and a phone does them in an instant.
:::

::: esempio Number of qubits for $2048$ bits
A key has $2048$ bits. How many qubits are needed with the recipe of this lesson?

**The first register.** $Q\ge n^2$ asks for $4096$ qubits.

**The second.** $2048$, plus as many or a few more to multiply reversibly.

**The reading.** About eight thousand, half of which are saved with a reused control. They are **perfect** qubits: each requires hundreds or thousands of real qubits, as we shall see in the [fourth lesson](unit:algoritmo-di-shor-4).
:::

```qiskit The whole circuit for fifteen
from fractions import Fraction
from math import gcd
from qiskit import QuantumCircuit
from qiskit.circuit.library import QFTGate
from qiskit.quantum_info import Statevector

T = 6                                      # qubits of the exponent: 0..5; the remainder is in 6..9
R = [T, T + 1, T + 2, T + 3]

def times_two(qc, c):
    """Doubling modulo 15 shifts the four bits by one place."""
    for a, b in ((2, 3), (1, 2), (0, 1)):
        qc.cswap(c, R[a], R[b])

def times_four(qc, c):
    for a, b in ((0, 2), (1, 3)):
        qc.cswap(c, R[a], R[b])

qc = QuantumCircuit(T + 4)
qc.h(range(T))
qc.x(R[0])                                 # the second register starts from 1
times_two(qc, 0)                             # 2^1 = 2
times_four(qc, 1)                         # 2^2 = 4; from 2^4 on we multiply by 1
qc.append(QFTGate(T).inverse(), range(T))

p = Statevector(qc).probabilities(range(T))
for y, v in enumerate(p):
    if v > 1e-9:
        f = Fraction(y, 2**T)
        r = f.denominator
        b = pow(2, r // 2, 15)
        outcome = f"{gcd(b - 1, 15)} x {gcd(b + 1, 15)}" if pow(2, r, 15) == 1 else "try again"
        print(f"reading {y:2}  probability {v:.3f}  {y}/{2**T} = {f}  r = {r}: {outcome}")
print("three-qubit gates:", qc.count_ops()["cswap"])
>>> uscita
reading  0  probability 0.250  0/64 = 0  r = 1: try again
reading 16  probability 0.250  16/64 = 1/4  r = 4: 3 x 5
reading 32  probability 0.250  32/64 = 1/2  r = 2: try again
reading 48  probability 0.250  48/64 = 3/4  r = 4: 3 x 5
three-qubit gates: 5
```

With $15$ the circuit reduces to five controlled swaps, because the powers of $2$ return to $1$ at once. For real numbers no multiplication simplifies like this, and a demonstration on $15$ says little about what comes next.

## Common mistakes {#errori}

::: errore Premature reading of the first register
After the raising to a power we would read a random exponent and its power. It is what one gets with a die and a calculator.
:::

::: errore Residue in the ancilla qubits
Multiplications use extra qubits for the carries. If at the end they contain something that depends on $x$, the exponents stop interfering and the comb is not seen. They must be [undone](unit:porte-a-piu-qubit-3) after each multiplication.
:::

::: errore Second register initialised to zero
For multiplication zero is a dead point: $a\cdot0=0$, and no power appears. The register starts from $1$, that is from $a^0$.
:::

## Exercises {#esercizi}

::: esercizio Exponents compatible with a reading [base]
In the case $n=15$, $a=7$ the second register gives $13$. Which exponents are left? Do the possible final readings change?
>>> soluzione
**The exponents.** $7^3\equiv13$: $3,7,11,\dots,255$ are left.
---
**The readings.** Still $0,64,128,192$ with probability $\tfrac14$. The start $3$ has ended up in the phases.
:::

::: esercizio Number of terms of the periodic state [base]
With $n=21$, $a=2$ and $Q=512$ the second register gives $8$. How many exponents are left? Near which readings are the peaks?
>>> soluzione
**The teeth.** $2^3=8$: $x=3,9,15,\dots,507$, that is $85$ exponents.
---
**The peaks.** $\tfrac{512}6\approx85.33$: $0$, $85$, $171$, $256$, $341$, $427$.
:::

::: esercizio Counting the multiplications [medio]
A number has $b$ bits. The first register has $2b$, and a controlled modular multiplication costs about $c\,b^2$ gates. How many gates in all? By how much does the work grow when the bits are doubled?
>>> soluzione
**The total.** $2b$ multiplications of $c\,b^2$: $2c\,b^3$. The transform, with about $\tfrac{(2b)^2}2$ gates, is negligible.
---
**Twice the bits.** Eight times. With the best known ordinary method, going from $1024$ to $2048$ bits multiplies the work by about a billion.
:::

::: esercizio Translation by half a period [medio]
The period is even. After reading the second register you apply to the first a single $H$, on the least significant qubit, and read it. What do you learn? Why is it not enough?
>>> soluzione
**The state.** With $r$ even the exponents $x_0+jr$ all have the same parity: qubit $0$ is in $\ket0$ or in $\ket1$, separate from the others.
---
**The reading.** After the $H$ $0$ or $1$ comes out evenly, always. Without the $H$ the parity of $x_0$ comes out, which is random.
---
**The lesson.** The period concerns the relations among all the terms. A transformation involving the whole register is needed.
:::

::: esercizio Unitarity of modular multiplication [avanzato]
Prove that $\ket y\to\ket{ay\bmod n}$ is an allowed transformation if $a$ has no factors in common with $n$, and that it is not otherwise. What is done with the configurations $y\ge n$?
>>> soluzione
**With $a$ invertible.** If $ay\equiv az$, multiplying by $a^{-1}$ we have $y\equiv z$: the function swaps the remainders with one another without overlapping. It is a permutation of the configurations, hence unitary.
---
**With a common factor $d$.** $a\cdot\tfrac nd\equiv0=a\cdot0$: two different configurations would end up in the same one, and information would be lost.
---
**The others.** They are left still: $\ket y\to\ket y$ for $y\ge n$. The permutation stays a permutation, and those cases never appear starting from $1$. $\square$
:::

## Did you get it? {#domande}

::: domanda Function of the intermediate reading
After the raising to a power the second register is read. What is obtained?
(x) A first register with equally spaced exponents, at distance $r$. | They are those that give the same power.
( ) The period. | We get a random power, which alone says little.
( ) The exponent corresponding to that power. | Many are left, all together.
:::

::: domanda Exponentiation by repeated squaring
A register of $4096$ controls commands powers up to $a^{2^{4095}}$. Why is the circuit not endlessly long?
( ) Because the machine runs all the powers together. | The multiplications are $4096$, one after the other.
( ) Because the high powers are always $1$. | It happens for $15$, and for large numbers almost never.
(x) Because each power is a single multiplication by a constant computed beforehand. | Repeated squaring finds it on an ordinary computer.
:::

::: domanda Variability between runs
In two runs the second register gives different values, and the first gives $85$ and $341$. Can they be used together?
(x) Yes: both are close to multiples of $\tfrac Qr$. | The position of the peaks depends only on the period.
( ) No: the combs were different. | The step was the same, and the start disappears from the probabilities.
( ) Only if the two values of the second register coincide. | It would happen once in $r$, and for large numbers never.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The first register holds all the exponents, the second the powers modulo $n$.
- Reading the second leaves a comb of step $r$; the transform changes it into peaks near $k\tfrac Qr$.
- It is the phase estimation of the multiplication by $a$, which has phases $\tfrac kr$.
- The speed comes from the constants $a^{2^k}$, computed beforehand: the gates grow as the cube of the bits.
:::

**Before this lesson**: [Factoring and period finding](unit:algoritmo-di-shor-1); [The phase estimation algorithm](unit:stima-di-fase-2).

**After this lesson**: [Continued fractions and period extraction](unit:algoritmo-di-shor-3).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, sections 3.4, 3.7 and 3.8; S. Beauregard, “Circuit for Shor's algorithm using 2n+3 qubits”, 2003.
