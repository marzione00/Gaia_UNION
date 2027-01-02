---
unit: trasformata-di-fourier-quantistica-3
titolo: Circuit implementation
sottotitolo: One H and a few controlled rotations for each qubit, and which rotations can be thrown away
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Reduction of the matrix to few gates
The matrix of the transform on $30$ qubits has a billion rows and a billion columns, and no zeros. Written as a list of numbers it would take more memory than all the computers of a nation. How many gates are needed to run it?
:::

Four hundred and sixty-five, plus fifteen swaps. And we can go lower still: the gates between distant qubits turn by angles so small that no machine can tell them from nothing. In a register of thousands of qubits one in a hundred is kept, and the result is the same.

The starting point is the [product form](unit:trasformata-di-fourier-quantistica-2): each qubit must end up with its own hand pointing at a fraction that depends on the bits of $x$. It is enough to build the hands one at a time.

## The idea in words {#idea}

::: idea Setting a clock by touches
You must point a hand at $\tfrac{11}{16}$ of a turn. You give it a touch of half a turn, one of an eighth, one of a sixteenth. Each touch corresponds to a binary digit of the fraction, and is given only if that digit is $1$. The order of the touches does not matter, because angles add up.
:::

The gate $H$ gives the first touch: it takes $\ket{x_k}$ to the equator, with the hand at $0$ or at half a turn according to the value of $x_k$. The other touches are given by gates $P$ controlled by the qubits that carry the following digits.

The analogy has two limits.

- Whoever sets a clock reads the digits and then touches. Here nobody reads: the control acts on superpositions of digits too.
- The qubits carry the digits and are also the hands. A digit must be used by whoever needs it before becoming a hand in its turn, and this fixes the order of the circuit.

## The guided experiment {#esperimento}

In the laboratory the circuit acts on a number $x$ of four bits. On the right of each wire is its digit, which at some point becomes a hand. The second slider removes the rotations between distant qubits.

::: previsione Order of treatment of the qubits
The circuit starts from qubit $3$, the highest. Could it start from qubit $0$?
( ) Yes, the order of the qubits is irrelevant.
( ) No, because qubit $0$ has no $H$.
(x) No: the digit $x_0$ is still needed by all the others.
( ) Yes, if the final swaps are removed.
>>> esito
The hand of qubit $3$ depends on all four digits, that of qubit $0$ only on $x_0$. If qubit $0$ went through its $H$ first, the digit $x_0$ would vanish into a superposition, and the controls that follow would use a wrong value.
:::

::: laboratorio trasformata
{"vista":"circuito","qubit":4,"x":11,"taglio":4,"passo":0}
---
Advance one gate at a time and read the hands: which controlled gates do nothing, with $x=11$, and why? Then bring the cut to $2$ and to $3$: by how much are the hands off? How many controls are saved?
:::

Before the swaps the hands are the right ones, on the wrong wires: the order of the qubits is reversed. The final swaps put everything in place, and are often omitted by renaming the wires.

## The formalism {#formalismo}

The richest hand is $0.x_{n-1}x_{n-2}\dots x_0$, that is $\tfrac{x_{n-1}}2+\tfrac{x_{n-2}}4+\dots+\tfrac{x_0}{2^n}$. The first addend is provided by an $H$:

$$H\ket{x_{n-1}}=\frac{\ket0+(-1)^{x_{n-1}}\ket1}{\sqrt2}=\frac{\ket0+e^{2\pi i\,x_{n-1}/2}\ket1}{\sqrt2}.$$

The others are added by controlled gates $P$. The qubit $d$ places lower carries a digit worth $\tfrac1{2^{d+1}}$ of a turn, that is an angle $\tfrac\pi{2^d}$. For $d=1$ it is an $S$, for $d=2$ a $T$, then come successive roots.

::: lettura The circuit on four qubits
{"w":470,"h":212,"items":[{"t":"line","p":[34,36,454,36],"c":"muted","w":1.8},{"t":"text","p":[20,41],"s":"3","size":14.5,"c":"muted"},{"t":"line","p":[34,86,454,86],"c":"muted","w":1.8},{"t":"text","p":[20,91],"s":"2","size":14.5,"c":"muted"},{"t":"line","p":[34,136,454,136],"c":"muted","w":1.8},{"t":"text","p":[20,141],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[34,186,454,186],"c":"muted","w":1.8},{"t":"text","p":[20,191],"s":"0","size":14.5,"c":"muted"},{"t":"rect","p":[41.0,20,30,32],"c":"body","r":5},{"t":"rect","p":[41.0,20,30,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[56,42],"s":"H","size":15,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[92,36,92,86],"c":"accent","w":2,"parte":"p"},{"t":"circle","p":[92,86,4.6],"c":"accent","parte":"p"},{"t":"rect","p":[77.0,20,30,32],"c":"body","r":5},{"t":"rect","p":[77.0,20,30,32],"c":"accent","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[92,42],"s":"S","size":14,"c":"ax","i":true,"parte":"p"},{"t":"line","p":[128,36,128,136],"c":"accent","w":2,"parte":"p"},{"t":"circle","p":[128,136,4.6],"c":"accent","parte":"p"},{"t":"rect","p":[113.0,20,30,32],"c":"body","r":5},{"t":"rect","p":[113.0,20,30,32],"c":"accent","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[128,42],"s":"T","size":14,"c":"ax","i":true,"parte":"p"},{"t":"line","p":[164,36,164,186],"c":"force2","w":2,"parte":"c"},{"t":"circle","p":[164,186,4.6],"c":"force2","parte":"c"},{"t":"rect","p":[149.0,20,30,32],"c":"body","r":5},{"t":"rect","p":[149.0,20,30,32],"c":"force2","r":5,"vuoto":true,"parte":"c"},{"t":"text","p":[164,42],"s":"√T","size":14,"c":"ax","i":true,"parte":"c"},{"t":"rect","p":[185.0,70,30,32],"c":"body","r":5},{"t":"rect","p":[185.0,70,30,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[200,92],"s":"H","size":15,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[236,86,236,136],"c":"accent","w":2,"parte":"p"},{"t":"circle","p":[236,136,4.6],"c":"accent","parte":"p"},{"t":"rect","p":[221.0,70,30,32],"c":"body","r":5},{"t":"rect","p":[221.0,70,30,32],"c":"accent","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[236,92],"s":"S","size":14,"c":"ax","i":true,"parte":"p"},{"t":"line","p":[272,86,272,186],"c":"accent","w":2,"parte":"p"},{"t":"circle","p":[272,186,4.6],"c":"accent","parte":"p"},{"t":"rect","p":[257.0,70,30,32],"c":"body","r":5},{"t":"rect","p":[257.0,70,30,32],"c":"accent","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[272,92],"s":"T","size":14,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[293.0,120,30,32],"c":"body","r":5},{"t":"rect","p":[293.0,120,30,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[308,142],"s":"H","size":15,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[344,136,344,186],"c":"accent","w":2,"parte":"p"},{"t":"circle","p":[344,186,4.6],"c":"accent","parte":"p"},{"t":"rect","p":[329.0,120,30,32],"c":"body","r":5},{"t":"rect","p":[329.0,120,30,32],"c":"accent","r":5,"vuoto":true,"parte":"p"},{"t":"text","p":[344,142],"s":"S","size":14,"c":"ax","i":true,"parte":"p"},{"t":"rect","p":[365.0,170,30,32],"c":"body","r":5},{"t":"rect","p":[365.0,170,30,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[380,192],"s":"H","size":15,"c":"ax","i":true,"parte":"h"},{"t":"line","p":[408,36,408,186],"c":"force3","w":2,"parte":"s"},{"t":"line","p":[402,30,414,42],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[402,42,414,30],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[402,180,414,192],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[402,192,414,180],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[430,86,430,136],"c":"force3","w":2,"parte":"s"},{"t":"line","p":[424,80,436,92],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[424,92,436,80],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[424,130,436,142],"c":"force3","w":2.2,"parte":"s"},{"t":"line","p":[424,142,436,130],"c":"force3","w":2.2,"parte":"s"}]}
---
$$\text{qubit }k:\quad\parte{h}{H}\ \text{then}\ \ \parte{p}{P\bigl(\tfrac\pi2\bigr),P\bigl(\tfrac\pi4\bigr)},\ \parte{c}{P\bigl(\tfrac\pi8\bigr),\dots}\qquad\text{at the end}\ \ \parte{s}{\mathrm{SWAP}}$$

[h] $H$ : one per qubit: the digit becomes half a turn
[p] $P(\tfrac\pi2),P(\tfrac\pi4)$ : controlled $S$ and $T$, from the two qubits below
[c] $P(\tfrac\pi8)$ : smaller and smaller, and the first to be cut
[s] $\mathrm{SWAP}$ : $\lfloor n/2\rfloor$ swaps: they put the qubits back in the right order
:::

::: legge Cost of the transform
On $n$ qubits $n$ gates $H$, $\tfrac{n(n-1)}2$ controlled rotations and $\lfloor\tfrac n2\rfloor$ swaps are enough. In all $\tfrac{n(n+1)}2$ gates, not counting the swaps.
:::

The inverse transform is the same circuit read from right to left, with the angles changed in sign.

**Cutting the small rotations.** At distance $d$ the angle is $\tfrac\pi{2^d}$: for $d=20$ it is three millionths of a radian, much less than the error with which a machine runs any gate. Keeping only the distances smaller than $c$ about $nc$ gates are left. The overall error is under control: removing a gate $P(\varphi)$ moves the state by at most $\varphi$, and the shifts at most add up.

::: legge Approximate transform
Keeping the rotations at distance smaller than $c$, the final state is at most $\tfrac{2\pi n}{2^c}$ away from the exact one. For a fixed error $\varepsilon$ $c\approx\log_2\tfrac{2\pi n}\varepsilon$ is enough, and the gates are of the order of $n\log n$ instead of $n^2$.
:::

**If we read right after.** When the transform is the last thing before the measurement, the controlled gates disappear altogether. A control can be measured before, instead of after, without changing the probabilities. It is then enough to read a qubit, and use the bit obtained to decide **ordinarily** which rotations to apply to the next ones. What is left are single-qubit gates and decisions taken by an ordinary computer: it is the form that real machines use, and we shall use it to [read a phase](unit:stima-di-fase-2).

::: approfondimento Relation to the Cooley-Tukey algorithm
The fast algorithm of Cooley and Tukey divides a list into even and odd, transforms the two halves and recombines them with $\tfrac N2$ multiplications. It does so $n$ times, for a total of about $\tfrac12Nn$ multiplications. The quantum circuit is the same recipe: each level corresponds to an $H$ with its rotations. The difference is that a gate on one qubit acts at one stroke on all the $\tfrac N2$ pairs of amplitudes, and so each level costs at most $n$ gates.
:::

## The proofs {#dimostrazione}

**The circuit is right.** We follow a $\ket x$ of the basis; for superpositions linearity holds. When the turn of qubit $k$ comes, the lower qubits still carry their digits. After $H$ its hand is $\tfrac{x_k}2$. The control from qubit $k-d$ adds $\tfrac{x_{k-d}}{2^{d+1}}$. At the end we have $0.x_kx_{k-1}\dots x_0$, which in the product form is the hand of qubit $n-1-k$. The swaps send each hand to its place. $\square$

**The count of the gates.** Qubit $k$ receives one $H$ and $k$ rotations. Adding for $k=0,\dots,n-1$ we find $n+\tfrac{n(n-1)}2=\tfrac{n(n+1)}2$ gates. $\square$

**The error of the cut.** A controlled gate $P(\varphi)$ only changes the phase of some configurations, and $|e^{i\varphi}-1|\le\varphi$: removing it moves the state by at most $\varphi$. At distance $d$ there are $n-d$ gates, so the error is at most

$$\sum_{d=c}^{n-1}(n-d)\frac\pi{2^d}\le n\pi\sum_{d=c}^\infty\frac1{2^d}=\frac{2\pi n}{2^c}.\qquad\square$$

## Worked examples {#esempi}

::: esempio Execution of the circuit for $x=11$
$x=11=1011_2$ on four qubits. Follow the hand of qubit $3$.

**The H.** $x_3=1$: the hand goes to $\tfrac12$.

**The controls.** From qubit $2$: $x_2=0$, no touch. From qubit $1$: $x_1=1$, plus $\tfrac18$. From qubit $0$: $x_0=1$, plus $\tfrac1{16}$.

**The result.** $\tfrac12+\tfrac18+\tfrac1{16}=\tfrac{11}{16}$, which is the hand of qubit $0$ in the product form. A swap takes it there.
:::

::: esempio Approximate transform on $4096$ qubits
For a register of $4096$ qubits, how many controlled rotations does the exact transform have? And keeping the distances smaller than $25$?

**The exact one.** $\tfrac{4096\cdot4095}2=8\,386\,560$.

**The cut one.** For each distance $d$ from $1$ to $24$ there are $4096-d$ gates: $24\cdot4096-300=98\,004$.

**The error.** At most $\tfrac{2\pi\cdot4096}{2^{25}}\approx7.7\cdot10^{-4}$. With one per cent of the gates the same state is obtained, within a thousandth.
:::

::: esempio Semiclassical transform
Three qubits, inverse transform and then measurement. How are the controls avoided?

**The first.** We start from the qubit whose hand is $0.x_0$: one $H$, one reading, and $x_0$ is known.

**The second.** The hand is $0.x_1x_0$. If $x_0=1$ we turn it back by $\tfrac14$ with an $S^\dagger$, then $H$ and reading: $x_1$.

**The third.** We remove $\tfrac{x_1}4+\tfrac{x_0}8$ with a single rotation computed on the spot, then $H$ and reading: $x_2$. Three $H$, two rotations, no quantum control.
:::

```qiskit The circuit, the cut and its error
from math import pi
import numpy as np
from qiskit import QuantumCircuit
from qiskit.circuit.library import QFTGate
from qiskit.quantum_info import Operator

def fourier(n, cut=None):
    """Keeps the rotations between qubits at distance smaller than “cut”."""
    qc = QuantumCircuit(n)
    for k in reversed(range(n)):
        qc.h(k)
        for d in range(1, k + 1):
            if cut is None or d < cut:
                qc.cp(pi / 2**d, k - d, k)
    for k in range(n // 2):
        qc.swap(k, n - 1 - k)
    return qc

n = 8
exact = Operator(fourier(n)).data
print("equal to the Qiskit gate:", np.allclose(exact, Operator(QFTGate(n)).data))
print("cut  rotations  error   bound")
for c in range(1, n + 1):
    qc = fourier(n, c)
    error = np.linalg.norm(Operator(qc).data - exact, 2)
    print(f"{c:4} {qc.count_ops().get('cp', 0):8} {error:9.4f} {2 * pi * n / 2**c:7.3f}")
>>> uscita
equal to the Qiskit gate: True
cut  rotations  error   bound
   1        0    1.9996  25.133
   2        7    1.9999  12.566
   3       13    1.9835   6.283
   4       18    1.1315   3.142
   5       22    0.4142   1.571
   6       25    0.1226   0.785
   7       27    0.0245   0.393
   8       28    0.0000   0.196
```

The error column gives the distance in the worst case, always below the bound of the law. With eight qubits the saving is minimal: for an error below a tenth almost all the rotations are needed. It pays to cut long registers, where the tiny rotations are the great majority.

## Common mistakes {#errori}

::: errore Final swaps omitted
Without swaps the hands are right and the wires reversed: the reading comes out with the bits in reverse order. It is fine to omit them, provided the number read is reversed.
:::

::: errore Turns and radians
At distance $d$ the hand advances by $\tfrac1{2^{d+1}}$ of a **turn**, that is by $\tfrac\pi{2^d}$ radians. Whoever puts $\tfrac{2\pi}{2^d}$ uses twice the right angle: with two qubits the $S$ becomes a $Z$.
:::

::: errore Negligible rotations kept
Every gate also brings its own error. A rotation of one millionth run with an error of one thousandth makes the result worse: cutting it is more precise than keeping it.
:::

## Exercises {#esercizi}

::: esercizio Circuit on two qubits [base]
Write the circuit for $n=2$ and apply it to $\ket{01}$. Compare with the column $x=1$ of the matrix.
>>> soluzione
**The gates.** $H$ on qubit $1$, $S$ controlled by $0$ on $1$, $H$ on qubit $0$, one swap.
---
**The path.** $\ket{01}\to\ket+\ket1\to\tfrac1{\sqrt2}(\ket0+i\ket1)\ket1\to\tfrac1{\sqrt2}(\ket0+i\ket1)\ket-$. The swap gives $\ket-\otimes\tfrac1{\sqrt2}(\ket0+i\ket1)$.
---
**The comparison.** Expanding: $\tfrac12(1,i,-1,-i)$, which is the second column.
:::

::: esercizio Gate count [base]
How many $H$, how many controlled rotations and how many swaps are needed for $n=10$? And for $n=100$?
>>> soluzione
**Ten.** $10$, $\tfrac{10\cdot9}2=45$, $5$.
---
**A hundred.** $100$, $\tfrac{100\cdot99}2=4950$, $50$. The matrix would have $2^{200}$ numbers.
:::

::: esercizio Choice of the cut-off distance [medio]
For $n=20$ you want an error below $0.01$. Which cut guarantees the result according to the law? How many rotations are left?
>>> soluzione
**The cut.** $\tfrac{2\pi\cdot20}{2^c}<0.01$ requires $2^c>12\,566$: $c=14$, because $2^{13}=8192$ and $2^{14}=16\,384$.
---
**The rotations.** Distances from $1$ to $13$: $\sum(20-d)=13\cdot20-91=169$ out of $190$. With few qubits the saving is small; it grows with $n$, because the cut only increases like the logarithm.
:::

::: esercizio Depth of the circuit [medio]
In the circuit on four qubits the $H$ of qubit $2$ can start before the rotations of qubit $3$ are finished. When, exactly? Find the depth of the circuit on $n$ qubits, without swaps.
>>> soluzione
**When.** As soon as qubit $2$ has finished acting as control for qubit $3$, that is after the second gate.
---
**The times.** The $H$ of qubit $k$ starts at time $2(n-1-k)+1$, and the qubit then receives $k$ rotations. The qubit finishes at time $2(n-1-k)+1+k=2n-1-k$.
---
**The depth.** The last to finish is qubit $0$: $2n-1$. The gates grow as $n^2$, the time only as $n$.
:::

::: esercizio Early measurement of the controls [avanzato]
Prove that measuring the control of a controlled $P(\varphi)$ before the gate, and applying $P(\varphi)$ only if $1$ came out, gives the same probabilities as running the gate and measuring the control afterwards.
>>> soluzione
**The state.** $\ket0\ket{\alpha}+\ket1\ket{\beta}$, with the control on the left and any two states on the right, with lengths whose squares add up to $1$.
---
**Gate and then measurement.** The gate gives $\ket0\ket\alpha+\ket1P\ket\beta$. $0$ comes out with the squared length of $\ket\alpha$, and $\ket\alpha$ is left; $1$ with that of $P\ket\beta$, equal to that of $\ket\beta$, and $P\ket\beta$ is left.
---
**Measurement and then gate.** $0$ comes out and $\ket\alpha$ is left, or $1$ comes out, $\ket\beta$ is left, and $P$ is applied. Same probabilities and same final states. It holds for any controlled gate. $\square$
:::

## Did you get it? {#domande}

::: domanda Order of the rotations and Hadamard gates
Why do the rotations on the highest qubit come before the $H$ on the others?
( ) Because the highest qubit is the most fragile. | The order depends on the content of the qubits, whatever their quality.
(x) Because they need the digits of the other qubits, which an $H$ would erase. | Each digit is used before turning it into a hand.
( ) To reduce the depth. | The reverse order would give another transformation.
:::

::: domanda Error introduced by the cut-off
By removing the rotations at distance $20$ or more, what is lost?
( ) The lowest bits of the reading. | The readings are almost identical, in all the digits.
(x) A precision smaller than the error of any real gate. | The angles removed are a few millionths of a radian.
( ) The possibility of transforming superpositions. | The circuit stays linear, and slightly different.
:::

::: domanda Simplifications before the measurement
The transform is the last operation before reading. What allows the two-qubit gates to be removed?
( ) The fact that the qubits are independent. | In general the state to be transformed is entangled.
( ) The fact that after the reading the phases are useless. | The phases decide the probabilities of the later readings.
(x) The fact that a control can be read before the gate, and the gate becomes an ordinary decision. | The probabilities stay the same.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- For each qubit an $H$ and a $P(\pi/2^d)$ controlled by each of the qubits below, at distance $d$.
- In all $\tfrac{n(n+1)}2$ gates, and $\lfloor n/2\rfloor$ swaps to put the wires back in order.
- The distant rotations are tiny: cutting them the error is at most $\tfrac{2\pi n}{2^c}$.
- Before a measurement the controls become ordinary decisions.
:::

**Before this lesson**: [Matrix and product form](unit:trasformata-di-fourier-quantistica-2); [The CNOT gate](unit:porte-a-piu-qubit-1).

**After this lesson**: [Periods, shifts, addition](unit:trasformata-di-fourier-quantistica-4).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, sections 3.5, 3.6 and 3.9; D. Coppersmith, “An approximate Fourier transform useful in quantum factoring”, 1994; R. B. Griffiths, C.-S. Niu, “Semiclassical Fourier transform for quantum computation”, 1996.
