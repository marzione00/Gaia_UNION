---
unit: universalita-e-compilazione-4
titolo: The Gottesman-Knill theorem and the cost of T
sottotitolo: Why without T an ordinary computer is enough, and why the machines of tomorrow count them one by one
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Classical simulation of Clifford circuits
A circuit uses a thousand qubits, thousands of $H$, $S$ and CNOT, and ends with a thousand measurements. Its intermediate state has $2^{1000}$ amplitudes, a number with $302$ digits. And yet a laptop simulates its measurements in a few seconds, without approximating anything. Where have all those amplitudes gone?
:::

Nobody ever wrote them. The state can be described in another way, with a thousand rows of letters, and those three gates turn one row into another row. Adding a few dozen $T$ gates is enough to close the shortcut.

## The idea in words {#idea}

::: idea The cube described by its symmetries
To say how a cube is placed on a table one can give the coordinates of all its points, or say: “it looks the same if I turn it over like this, and this, and this”. Three sentences are enough, and if the cube is turned by a quarter of a turn the three sentences are updated. A state can be described in the same way: with the **measurements that always give the same outcome**.
:::

The analogy has two limits.

- All objects have coordinates, and few have symmetries. The description by rows exists only for a part of the states.
- A cube turned by an eighth of a turn is still a cube. After a $T$, which is an eighth of a turn, the rows of the description break into sums.

## The guided experiment {#esperimento}

In the laboratory every row is a group measurement with a certain outcome. One letter per qubit: $Z$, $X$, $Y$, or $I$ if that qubit takes no part. The sign is the outcome.

::: previsione Description by generators
The state of three qubits has eight amplitudes. How many rows are needed to identify it, if a description by rows exists?
( ) Eight, one per amplitude.
( ) Six, two per qubit.
(x) Three, one per qubit.
( ) A single one.
>>> esito
Every independent row halves the possibilities left, like a question with a yes or no answer. After $n$ rows a single state is left. For three qubits it is twelve symbols against eight amplitudes, and the advantage looks like a joke; for fifty it is $2550$ against a million billion.
:::

::: laboratorio officina
{"vista":"segni","scelte":[{"nome":"only H, S and CNOT","qubit":3,"porte":"H 2; CNOT 2 1; CNOT 1 0; S 0; H 0"},{"nome":"with a T in the middle","qubit":3,"porte":"H 2; CNOT 2 1; T 1; CNOT 1 0; H 0"},{"nome":"with a T on the edge","qubit":3,"porte":"T 2; H 2; CNOT 2 1; CNOT 1 0"}]}
---
Run one gate at a time and try to say in advance which rows change. In the other two circuits a $T$ appears: one of the two keeps its rows to the end. Which one, and why?
:::

A $T$ on a qubit that is still $0$ is harmless. Where the gate is matters, besides how many there are.

## The formalism {#formalismo}

A row such as $+XXI$ **stabilises** $\ket\psi$ if $X_2X_1\ket\psi=\ket\psi$: the group measurement always gives $+1$. With $n$ independent rows, which commute with each other, the state is identified.

A gate $U$ takes $\ket\psi$ to $U\ket\psi$ and the row $P$ to $UPU^\dagger$. For three gates the result is still a row.

| Gate | What the letters become |
|---|---|
| $H$ | $X\to Z$, $Z\to X$, $Y\to-Y$ |
| $S$ | $X\to Y$, $Y\to-X$, $Z\to Z$ |
| $\mathrm{CNOT}$ | $XI\to XX$, $IX\to IX$, $ZI\to ZI$, $IZ\to ZZ$ |
| $T$ | $X\to\tfrac1{\sqrt2}(X+Y)$, $Y\to\tfrac1{\sqrt2}(Y-X)$, $Z\to Z$ |

::: lettura A row that splits in two
{"w":440,"h":234,"items":[{"t":"circle","p":[122,116,72],"c":"body"},{"t":"poly","pts":[[194.0,116.0],[193.6,123.5],[192.4,131.0],[190.5,138.2],[187.8,145.3],[184.4,152.0],[180.2,158.3],[175.5,164.2],[170.2,169.5],[164.3,174.2],[158.0,178.4],[151.3,181.8],[144.2,184.5],[137.0,186.4],[129.5,187.6],[122.0,188.0],[114.5,187.6],[107.0,186.4],[99.8,184.5],[92.7,181.8],[86.0,178.4],[79.7,174.2],[73.8,169.5],[68.5,164.2],[63.8,158.3],[59.6,152.0],[56.2,145.3],[53.5,138.2],[51.6,131.0],[50.4,123.5],[50.0,116.0],[50.4,108.5],[51.6,101.0],[53.5,93.8],[56.2,86.7],[59.6,80.0],[63.8,73.7],[68.5,67.8],[73.8,62.5],[79.7,57.8],[86.0,53.6],[92.7,50.2],[99.8,47.5],[107.0,45.6],[114.5,44.4],[122.0,44.0],[129.5,44.4],[137.0,45.6],[144.2,47.5],[151.3,50.2],[158.0,53.6],[164.3,57.8],[170.2,62.5],[175.5,67.8],[180.2,73.7],[184.4,80.0],[187.8,86.7],[190.5,93.8],[192.4,101.0],[193.6,108.5],[194.0,116.0]],"c":"muted","w":1.4},{"t":"circle","p":[194.0,116.0,5],"c":"force","parte":"s"},{"t":"text","p":[213.44,122.0],"s":"X","size":18,"c":"force","i":true,"parte":"s"},{"t":"circle","p":[122.0,44.0,5],"c":"force","parte":"s"},{"t":"text","p":[122.0,30.560000000000002],"s":"Y","size":18,"c":"force","i":true,"parte":"s"},{"t":"circle","p":[50.0,115.99999999999999,5],"c":"force","parte":"s"},{"t":"text","p":[26.239999999999995,121.99999999999999],"s":"−X","size":18,"c":"force","i":true,"parte":"s"},{"t":"circle","p":[121.99999999999999,188.0,5],"c":"force","parte":"s"},{"t":"text","p":[121.99999999999999,213.44],"s":"−Y","size":18,"c":"force","i":true,"parte":"s"},{"t":"poly","pts":[[179.4,111.0],[178.9,107.3],[178.3,103.6],[177.3,100.0],[176.2,96.5],[174.8,93.0],[173.2,89.7],[171.4,86.4],[169.4,83.3],[167.2,80.3],[164.8,77.5],[162.2,74.8],[159.5,72.3],[156.6,69.9],[153.5,67.8],[150.4,65.9],[147.1,64.1],[143.7,62.6],[140.2,61.3],[136.6,60.3],[133.0,59.5]],"c":"force","w":2,"parte":"s"},{"t":"arrow","p":[133.0,59.5,128.02083948421685,58.71553882678746],"c":"force","w":2,"parte":"s"},{"t":"text","p":[160,107],"s":"S","size":17,"c":"force","i":true,"parte":"s"},{"t":"arrow","p":[122,116,171.3843375980685,66.61566240193153],"c":"accent","w":3.2,"parte":"t"},{"t":"text","p":[188.18519471906086,49.814805280939154],"s":"T","size":18,"c":"accent","i":true,"parte":"t"},{"t":"rect","p":[238,105.0,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[247,116.0,255,116.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[258,116.0,266,116.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[269,116.0,277,116.0],"c":"force2","w":2.4,"parte":"r"},{"t":"text","p":[262,222],"s":"no T","size":14,"c":"muted","parte":"r"},{"t":"line","p":[286,116.0,306,83.0],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[306,72.0,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[315,83.0,323,83.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[326,83.0,334,83.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[337,83.0,345,83.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[286,116.0,306,149.0],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[306,138.0,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[315,149.0,323,149.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[326,149.0,334,149.0],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[337,149.0,345,149.0],"c":"force2","w":2.4,"parte":"r"},{"t":"text","p":[330,222],"s":"1 T","size":14,"c":"muted","parte":"r"},{"t":"line","p":[354,83.0,374,66.5],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[374,55.5,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[383,66.5,391,66.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[394,66.5,402,66.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[405,66.5,413,66.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[354,83.0,374,99.5],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[374,88.5,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[383,99.5,391,99.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[394,99.5,402,99.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[405,99.5,413,99.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[354,149.0,374,132.5],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[374,121.5,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[383,132.5,391,132.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[394,132.5,402,132.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[405,132.5,413,132.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[354,149.0,374,165.5],"c":"accent","w":1.6,"parte":"r"},{"t":"rect","p":[374,154.5,48,22],"c":"force2","r":4,"vuoto":true,"parte":"r"},{"t":"line","p":[383,165.5,391,165.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[394,165.5,402,165.5],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[405,165.5,413,165.5],"c":"force2","w":2.4,"parte":"r"},{"t":"text","p":[398,222],"s":"2 T","size":14,"c":"muted","parte":"r"}]}
---
$$\parte{s}{S X S^\dagger=Y}\qquad\qquad\parte{t}{T X T^\dagger=\tfrac1{\sqrt2}(X+Y)}$$

[s] $S$ : a quarter of a turn takes one letter to another letter
[t] $T$ : an eighth of a turn stops halfway, where there are no letters
[r] rows : every $T$ can double the rows to keep in mind
:::

::: legge Gottesman-Knill theorem
A circuit that starts from $\ket{0\cdots0}$, uses only $H$, $S$ and CNOT and measures every qubit can be simulated exactly on an ordinary computer, with about $2n^2$ bits of memory and a time that grows as a power of $n$.
:::

The theorem says something surprising. These circuits create huge superpositions and the strongest [entanglement](unit:sistemi-composti-ed-entanglement-2) there is. So by themselves superposition and entanglement are **not enough** to surpass an ordinary computer. An ingredient is missing, and $T$ is the simplest one.

**How many T before it becomes hard.** In the worst case every $T$ doubles the rows. The best methods make the work grow roughly as $2^{0.4\,t}$, with $t$ gates $T$. A circuit on a hundred qubits with twenty $T$ is still easy. With a thousand $T$ it is out of reach.

**The T count.** Here are the costs of the gates already met.

| Gate | $T$ gates |
|---|---|
| $H$, $S$, CNOT, CZ, SWAP | $0$ |
| controlled $S$ | $3$ |
| Toffoli | $7$ |
| Toffoli, with a service qubit and a measurement halfway through | $4$ |
| arbitrary turn, to within $10^{-10}$ | about $100$ |

::: approfondimento Cost of the error-corrected $T$ gate
To protect a computation every qubit is written on many physical qubits. Bryan Eastin and Emanuel Knill proved in $2009$ that no code of this kind allows **all** the gates to be performed in the simplest and safest way, acting on each physical qubit by itself. In the codes most used the gate left out is $T$.

It is obtained by consuming a state prepared separately, called a **magic state**, which has to be refined: Sergey Bravyi and Alexei Kitaev showed in $2005$ how to get from $15$ copies with error $p$ one copy with error about $35\,p^3$. For years the magic state factory took up a large part of the imagined machine. More recent methods shrink it, and this is why the estimates come down: to break a $2048$-bit RSA key the talk in $2019$ was of twenty million qubits for eight hours, and in $2025$ of less than a million for less than a week.
:::

## The proofs {#dimostrazione}

**The rows follow the state.** If $P\ket\psi=\ket\psi$, then $(UPU^\dagger)\,U\ket\psi=UP\ket\psi=U\ket\psi$: the new row stabilises the new state. $\square$

**T breaks the row.** $T$ is a turn of $45°$ about $z$, and takes the $x$ axis halfway between $x$ and $y$: $TXT^\dagger=\cos45°\,X+\sin45°\,Y=\tfrac1{\sqrt2}(X+Y)$. $S$ turns by $90°$ and arrives exactly on $Y$. $\square$

**What happens when one measures.** Measure $Z$ on a qubit $q$. If $Z_q$ commutes with all the rows, it is a combination of them, and the outcome is already written. Otherwise there is a row $P$ that changes sign when exchanged with $Z_q$. Then

$$\langle\psi|Z_q|\psi\rangle=\langle\psi|Z_qP|\psi\rangle=-\langle\psi|PZ_q|\psi\rangle=-\langle\psi|Z_q|\psi\rangle=0,$$

and the two outcomes have probability $\tfrac12$ each: a coin is tossed, and the row $P$ is replaced by $\pm Z_q$. Each step requires at most going over $n$ rows of $n$ letters. $\square$

It follows that in these circuits every bit read is either certain or a fair coin. A probability such as $\cos^2\tfrac\pi8\approx85\%$ reveals that somewhere there was a $T$, or something like it.

## Worked examples {#esempi}

::: esempio Evolution of the generators of a GHZ state
Start from $\ket{000}$ and apply $H_2$, $\mathrm{CNOT}_{21}$, $\mathrm{CNOT}_{10}$.

**The start.** $ZII$, $IZI$, $IIZ$.

**After the H.** The first one changes: $XII$.

**After the first CNOT.** $XII\to XXI$, $IZI\to ZZI$.

**After the second.** $XXI\to XXX$, $ZZI$ stays, $IIZ\to IZZ$.

**The reading.** $ZZI$ and $IZZ$ say that the three bits are always equal, $XXX$ that the sum of the two cases has a plus sign: it is $\tfrac1{\sqrt2}(\ket{000}+\ket{111})$.
:::

::: esempio Magic-state distillation
The physical $T$ err once in a thousand. A computation requires $10^{9}$ of them, and an overall error of $1\%$ is accepted. How many rounds of refining are needed? How many copies are consumed?

**The error allowed.** $\tfrac{0.01}{10^9}=10^{-11}$ for each $T$.

**One round.** $35\cdot(10^{-3})^3=3.5\cdot10^{-8}$: too much.

**Two rounds.** $35\cdot(3.5\cdot10^{-8})^3\approx1.5\cdot10^{-21}$: enough, and to spare.

**The cost.** $15\cdot15=225$ copies for every good $T$. One sees why whoever writes algorithms counts them.
:::

::: esempio Recognition of a simulable circuit
The circuit that creates the most entangled pair, and then uses it to transport a state, contains $H$, CNOT and corrections $X$ and $Z$. Can it be simulated with the rows?

**The gates.** $Z=SS$ and $X=HZH$: all of them belong to the list.

**The transported state.** If it is one of the six states on the axes of the sphere, the rows are enough. For an arbitrary state the start is already off the list.

**The reading.** A protocol can be precious even if it is easily simulated: here the value lies in sending a state, and no computation is sped up.
:::

```python A thousand qubits with rows
# a row: the bits of the X, the bits of the Z, the sign; Y has both
def update(row, gate, a, b=0):
    x, z, minus = row
    xa, za, xb, zb = x >> a & 1, z >> a & 1, x >> b & 1, z >> b & 1
    if gate == "H":
        return x ^ (xa ^ za) << a, z ^ (xa ^ za) << a, minus ^ xa & za
    if gate == "S":
        return x, z ^ xa << a, minus ^ xa & za
    return x ^ xa << b, z ^ zb << a, minus ^ (xa & zb & (xb ^ za ^ 1))   # CNOT

def run(n, gates):
    rows = [(0, 1 << q, 0) for q in reversed(range(n))]
    for g in gates:
        rows = [update(r, *g) for r in rows]
    return rows

def text(r, n):
    return "+-"[r[2]] + "".join("IXZY"[(r[0] >> q & 1) + 2 * (r[1] >> q & 1)] for q in reversed(range(n)))

def certain(rows, z):
    """Measuring the given Z has a certain outcome if it commutes with every row."""
    return all((r[0] & z).bit_count() % 2 == 0 for r in rows)

rows = run(3, [("H", 2), ("CNOT", 2, 1), ("CNOT", 1, 0), ("S", 0), ("H", 0)])
print(" ".join(text(r, 3) for r in rows))

n = 1000
rows = run(n, [("H", n - 1)] + [("CNOT", q, q - 1) for q in range(n - 1, 0, -1)])
print("symbols to remember:", n * (n + 1), " digits in the number of amplitudes:", len(str(2**n)))
print("qubit 0 alone is certain:", certain(rows, 1))
print("the agreement between 0 and 999 is certain:", certain(rows, 1 | 1 << 999))
>>> uscita
-XXY +ZZI +IZX
symbols to remember: 1001000  digits in the number of amplitudes: 302
qubit 0 alone is certain: False
the agreement between 0 and 999 is certain: True
```

The first line is the list of the laboratory. The others concern a thousand qubits in a chain: each, read alone, is a coin, and all together always give the same result.

## Common mistakes {#errori}

::: errore Advantage attributed to entanglement alone
Circuits of $H$, $S$ and CNOT produce as much of it as one likes, and are easily simulated. Entanglement is necessary, and insufficient by itself.
:::

::: errore $T$ gate counted like the others
On today's machines, without correction, a turn about $z$ is almost free and the cost lies in the two-qubit gates. On corrected machines the bill is turned upside down. Before shortening a circuit one must know for which machine.
:::

::: errore Resource estimates read as forecasts
“Less than a million qubits” describes a machine that could be built if every part worked as expected. The estimates have come down a lot in a few years, and say how big the problem is; the day it will be solved remains another question.
:::

## Exercises {#esercizi}

::: esercizio Updating the generators [base]
Start from $\ket{00}$, with the rows $ZI$ and $IZ$. Apply $H_1$, $\mathrm{CNOT}_{10}$, $S_1$. Which rows do you get?
>>> soluzione
**After the H.** $XI$, $IZ$.
---
**After the CNOT.** $XX$, $ZZ$.
---
**After the S.** On qubit $1$ the $X$ becomes $Y$ and the $Z$ stays: $YX$, $ZZ$.
:::

::: esercizio Readings predicted by the generators [base]
A two-qubit state has the rows $-ZZ$ and $+XX$. What is read when measuring the two qubits? And the first one alone?
>>> soluzione
**The two together.** $-ZZ$ says that the bits are always different: $01$ or $10$.
---
**The first alone.** $ZI$ changes sign when exchanged with $XX$: it is a fair coin.
:::

::: esercizio Resources for a thousand additions [medio]
An algorithm performs a thousand additions of $64$-bit numbers. Each addition uses about $64$ Toffolis. How many $T$ are needed with the seven-$T$ Toffoli? And with the four-$T$ one? At one $T$ per microsecond, how long does the computation last in the two cases?
>>> soluzione
**The Toffolis.** $1000\cdot64=64\,000$.
---
**The T.** $7\cdot64\,000=448\,000$ and $4\cdot64\,000=256\,000$.
---
**The time.** $0.45$ seconds and $0.26$ seconds. The comparison with an ordinary processor, which does a thousand additions in less than a millionth of a second, is a reminder that the advantage must be sought elsewhere.
:::

::: esercizio Compatibility of the generators [medio]
Can there be a state with the rows $+ZI$ and $+XI$? And one with $+XX$ and $+ZZ$ and $+YY$?
>>> soluzione
**The first case.** $X$ and $Z$ on the same qubit change sign when exchanged. If both were true one would have $\ket\psi=XZ\ket\psi=-ZX\ket\psi=-\ket\psi$: impossible.
---
**The second.** $XX$ and $ZZ$ commute, and their product is $(XZ)(XZ)=(-iY)(-iY)=-YY$. So the third row is forced: it must be $-YY$, and $+YY$ is impossible.
:::

::: esercizio Magic-state injection [avanzato]
You want to apply $T$ to a qubit in the state $a\ket0+b\ket1$ using only $H$, $S$, CNOT, a measurement and a second qubit already prepared in $\ket A=\tfrac1{\sqrt2}(\ket0+e^{i\pi/4}\ket1)$. Apply a CNOT from the data qubit to the prepared one, and measure the latter. What is left on the first in the two cases? How is it put right?
>>> soluzione
**After the CNOT.** With $\omega=e^{i\pi/4}$: $\tfrac1{\sqrt2}\bigl(a\ket{00}+a\omega\ket{01}+b\ket{11}+b\omega\ket{10}\bigr)$.
---
**One reads 0.** What is left is $a\ket0+\omega b\ket1$: it is already $T$ applied to the state.
---
**One reads 1.** What is left is $\omega a\ket0+b\ket1$, that is $a\ket0+\omega^{-1}b\ket1$ up to a common phase. The factor $\omega^2=i$ is missing on the second term: apply $S$.
---
**The reading.** The difficult part has been moved into the preparation of $\ket A$, which can be repeated until it comes out well. It is the magic state the lesson talks about.
:::

## Did you get it? {#domande}

::: domanda Assessment of a claimed advantage
A company announces a computation on a thousand qubits, made only of $H$, $S$ and CNOT gates, and claims that no ordinary computer could repeat it. What do you answer?
(x) It is false: a thousand rows of letters are enough, updated gate by gate. | It is the Gottesman–Knill theorem.
( ) It is true: there are $2^{1000}$ amplitudes. | The amplitudes are many, and a short description does without them.
( ) It depends on how much entanglement is created. | With these gates even the strongest is easily simulated.
:::

::: domanda Probabilities incompatible with Clifford circuits
A circuit starting from zero reads $1$ on a qubit in $15\%$ of the cases. What can be concluded, if the machine is perfect?
( ) It uses many CNOTs. | CNOTs by themselves produce certainties or fair coins.
( ) The runs are few. | The question concerns the true probability, which does not depend on how many times one tries.
(x) It contains gates other than $H$, $S$ and CNOT. | With those alone the probabilities of a bit are $0$, $\tfrac12$ and $1$.
:::

::: domanda Priorities with error correction
A circuit for a machine with error correction has $400$ CNOTs and $300$ $T$. You can choose between removing $200$ CNOTs and removing $100$ $T$. What do you choose?
(x) Removing the $T$. | Each consumes a refined magic state, and the CNOTs are relatively cheap.
( ) Removing the CNOTs, which are more. | The number counts together with the cost of each gate.
( ) It makes no difference: the depth decides everything. | On these machines the depth too is dictated mainly by the $T$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Some states are described by the measurements that give a certain outcome: one row of letters per qubit.
- $H$, $S$ and CNOT turn rows into rows, and an ordinary computer follows them without effort.
- A $T$ breaks the row in two: with many $T$ the shortcut closes.
- Superposition and entanglement by themselves give no computational advantage.
- With error correction $T$ is the expensive gate, and algorithms are measured by counting them.
:::

**Before this lesson**: [Circuit optimisation and routing](unit:universalita-e-compilazione-3); [Commutators and uncertainty](unit:osservabili-e-autovalori-3).

**After this lesson**: [Construction of circuits in Qiskit](unit:programmazione-in-qiskit-e-q-1); [The Steane code and stabilizers](unit:correzione-degli-errori-3), for gates protected from errors.

**Further reading**: D. Gottesman, “The Heisenberg representation of quantum computers”, 1998; S. Aaronson and D. Gottesman, “Improved simulation of stabilizer circuits”, 2004; C. Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits”, 2025.
