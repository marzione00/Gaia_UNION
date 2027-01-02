---
unit: correzione-degli-errori-1
titolo: The repetition code
sottotitolo: Discovering an error without looking at the data it hit
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Protection without cloning
To protect a bit, three copies of it are written and a majority vote is taken. It is the oldest method there is. With a qubit in $\alpha\ket0+\beta\ket1$ three obstacles arise: copies are [forbidden](unit:misura-e-regola-di-born-4), looking at the data in order to vote destroys it, and errors have infinitely many shades, from a rotation of one degree upwards. Why then do we say that quantum errors can be corrected?
:::

Until $1995$ many physicists thought it impossible. Peter Shor's answer gets around the three obstacles with a single idea: asking questions that concern **the error** and are silent about the data. In this lesson we see it in the smallest case, with three qubits and a single type of fault.

## The idea in words {#idea}

::: idea Three discreet keepers
Three keepers know the same secret word, and one may have written it wrongly. Nobody must say it aloud. But one can ask the first and the second: “are your words equal?”. And then the second and the third. If the first answer is no and the second is yes, the first has made a mistake. The culprit is found, and the word stays secret.
:::

A protected qubit does the same. The data is spread over three qubits, and only the comparisons between neighbours are measured. The answers are called the **syndrome**, like the symptoms of an illness: they say what is wrong without telling the patient's life story.

The analogy has two limits.

- Each keeper has the whole word. None of the three qubits knows $\alpha$ and $\beta$: taken alone they give random answers, and the data lies in their bond.
- A word is right or wrong. A qubit can be slightly wrong. It will be the question itself that forces the error to make up its mind.

## The guided experiment {#esperimento}

In the laboratory there are the three qubits, numbered $2,1,0$ from the left, and between them the lights of the two questions: on if the neighbours differ. The green circle marks the qubit that the remedy flips.

::: previsione Residual error of the three-qubit code
Each qubit is flipped with probability $10\%$, independently of the others. With three qubits and the correction, how often is the final data wrong?
( ) $30\%$
( ) $10\%$
(x) $2.8\%$
( ) $0.1\%$
>>> esito
It goes wrong when at least two qubits out of three are flipped: $3\cdot0.1^2\cdot0.9+0.1^3=0.028$. With three qubits errors are more frequent, and most of them are repaired.
:::

::: laboratorio sindromi
{"vista":"tre","errori":[0,0,0],"p":0.1}
---
Flip one qubit at a time and note the two answers. Then flip two: which remedy is chosen, and what is left in the end? Finally move the probability and look for the point where three qubits are no longer of any use.
:::

Two errors give the same syndrome as a single one, that on the third qubit. The remedy flips it too, and all three end up flipped: a complete error, which no question sees. The break-even point is at $50\%$.

## The formalism {#formalismo}

::: definizione Repetition code
The **repetition code** writes

$$\alpha\ket0+\beta\ket1\ \longmapsto\ \alpha\ket{000}+\beta\ket{111}.$$

Two CNOTs from the qubit with the data to two qubits at $\ket0$ are enough.
:::

It is not a copy. Three copies would be $(\alpha\ket0+\beta\ket1)$ times itself three times, with eight terms; here the terms are still two, and the three qubits are entangled.

::: lettura Asking “are you equal?”
{"w":430,"h":228,"items":[{"t":"line","p":[40,34,398,34],"c":"muted","w":1.8},{"t":"text","p":[26,39],"s":"2","size":14.5,"c":"muted"},{"t":"line","p":[40,74,398,74],"c":"muted","w":1.8},{"t":"text","p":[26,79],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[40,114,398,114],"c":"muted","w":1.8},{"t":"text","p":[26,119],"s":"0","size":14.5,"c":"muted"},{"t":"line","p":[40,164,336,164],"c":"muted","w":1.8},{"t":"text","p":[26,169],"s":"a","size":14.5,"c":"muted"},{"t":"line","p":[40,204,336,204],"c":"muted","w":1.8},{"t":"text","p":[26,209],"s":"b","size":14.5,"c":"muted"},{"t":"line","p":[74,34,74,85],"c":"force","w":2.2,"parte":"c"},{"t":"circle","p":[74,34,5],"c":"force","parte":"c"},{"t":"poly","pts":[[85.0,74.0],[84.8,76.1],[84.2,78.2],[83.1,80.1],[81.8,81.8],[80.1,83.1],[78.2,84.2],[76.1,84.8],[74.0,85.0],[71.9,84.8],[69.8,84.2],[67.9,83.1],[66.2,81.8],[64.9,80.1],[63.8,78.2],[63.2,76.1],[63.0,74.0],[63.2,71.9],[63.8,69.8],[64.9,67.9],[66.2,66.2],[67.9,64.9],[69.8,63.8],[71.9,63.2],[74.0,63.0],[76.1,63.2],[78.2,63.8],[80.1,64.9],[81.8,66.2],[83.1,67.9],[84.2,69.8],[84.8,71.9],[85.0,74.0]],"c":"force","w":2.2,"parte":"c"},{"t":"line","p":[63,74,85,74],"c":"force","w":2.2,"parte":"c"},{"t":"line","p":[104,34,104,125],"c":"force","w":2.2,"parte":"c"},{"t":"circle","p":[104,34,5],"c":"force","parte":"c"},{"t":"poly","pts":[[115.0,114.0],[114.8,116.1],[114.2,118.2],[113.1,120.1],[111.8,121.8],[110.1,123.1],[108.2,124.2],[106.1,124.8],[104.0,125.0],[101.9,124.8],[99.8,124.2],[97.9,123.1],[96.2,121.8],[94.9,120.1],[93.8,118.2],[93.2,116.1],[93.0,114.0],[93.2,111.9],[93.8,109.8],[94.9,107.9],[96.2,106.2],[97.9,104.9],[99.8,103.8],[101.9,103.2],[104.0,103.0],[106.1,103.2],[108.2,103.8],[110.1,104.9],[111.8,106.2],[113.1,107.9],[114.2,109.8],[114.8,111.9],[115.0,114.0]],"c":"force","w":2.2,"parte":"c"},{"t":"line","p":[93,114,115,114],"c":"force","w":2.2,"parte":"c"},{"t":"rect","p":[134,18,40,112],"c":"body","r":6},{"t":"rect","p":[134,18,40,112],"c":"force3","r":6,"vuoto":true,"parte":"e"},{"t":"text","p":[154,80],"s":"?","size":22,"c":"force3","parte":"e"},{"t":"line","p":[206,34,206,175],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[206,34,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[217.0,164.0],[216.8,166.1],[216.2,168.2],[215.1,170.1],[213.8,171.8],[212.1,173.1],[210.2,174.2],[208.1,174.8],[206.0,175.0],[203.9,174.8],[201.8,174.2],[199.9,173.1],[198.2,171.8],[196.9,170.1],[195.8,168.2],[195.2,166.1],[195.0,164.0],[195.2,161.9],[195.8,159.8],[196.9,157.9],[198.2,156.2],[199.9,154.9],[201.8,153.8],[203.9,153.2],[206.0,153.0],[208.1,153.2],[210.2,153.8],[212.1,154.9],[213.8,156.2],[215.1,157.9],[216.2,159.8],[216.8,161.9],[217.0,164.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[195,164,217,164],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[234,74,234,175],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[234,74,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[245.0,164.0],[244.8,166.1],[244.2,168.2],[243.1,170.1],[241.8,171.8],[240.1,173.1],[238.2,174.2],[236.1,174.8],[234.0,175.0],[231.9,174.8],[229.8,174.2],[227.9,173.1],[226.2,171.8],[224.9,170.1],[223.8,168.2],[223.2,166.1],[223.0,164.0],[223.2,161.9],[223.8,159.8],[224.9,157.9],[226.2,156.2],[227.9,154.9],[229.8,153.8],[231.9,153.2],[234.0,153.0],[236.1,153.2],[238.2,153.8],[240.1,154.9],[241.8,156.2],[243.1,157.9],[244.2,159.8],[244.8,161.9],[245.0,164.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[223,164,245,164],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[270,74,270,215],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[270,74,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[281.0,204.0],[280.8,206.1],[280.2,208.2],[279.1,210.1],[277.8,211.8],[276.1,213.1],[274.2,214.2],[272.1,214.8],[270.0,215.0],[267.9,214.8],[265.8,214.2],[263.9,213.1],[262.2,211.8],[260.9,210.1],[259.8,208.2],[259.2,206.1],[259.0,204.0],[259.2,201.9],[259.8,199.8],[260.9,197.9],[262.2,196.2],[263.9,194.9],[265.8,193.8],[267.9,193.2],[270.0,193.0],[272.1,193.2],[274.2,193.8],[276.1,194.9],[277.8,196.2],[279.1,197.9],[280.2,199.8],[280.8,201.9],[281.0,204.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[259,204,281,204],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[298,114,298,215],"c":"accent","w":2.2,"parte":"d"},{"t":"circle","p":[298,114,5],"c":"accent","parte":"d"},{"t":"poly","pts":[[309.0,204.0],[308.8,206.1],[308.2,208.2],[307.1,210.1],[305.8,211.8],[304.1,213.1],[302.2,214.2],[300.1,214.8],[298.0,215.0],[295.9,214.8],[293.8,214.2],[291.9,213.1],[290.2,211.8],[288.9,210.1],[287.8,208.2],[287.2,206.1],[287.0,204.0],[287.2,201.9],[287.8,199.8],[288.9,197.9],[290.2,196.2],[291.9,194.9],[293.8,193.8],[295.9,193.2],[298.0,193.0],[300.1,193.2],[302.2,193.8],[304.1,194.9],[305.8,196.2],[307.1,197.9],[308.2,199.8],[308.8,201.9],[309.0,204.0]],"c":"accent","w":2.2,"parte":"d"},{"t":"line","p":[287,204,309,204],"c":"accent","w":2.2,"parte":"d"},{"t":"rect","p":[319,148,34,32],"c":"body","r":5},{"t":"rect","p":[319,148,34,32],"c":"force2","r":5,"vuoto":true,"parte":"m"},{"t":"poly","pts":[[346.0,170.0],[345.7,167.4],[344.7,165.0],[343.1,162.9],[341.0,161.3],[338.6,160.3],[336.0,160.0],[333.4,160.3],[331.0,161.3],[328.9,162.9],[327.3,165.0],[326.3,167.4],[326.0,170.0]],"c":"force2","w":1.8,"parte":"m"},{"t":"line","p":[336,170,344,156],"c":"force2","w":1.8,"parte":"m"},{"t":"rect","p":[319,188,34,32],"c":"body","r":5},{"t":"rect","p":[319,188,34,32],"c":"force2","r":5,"vuoto":true,"parte":"m"},{"t":"poly","pts":[[346.0,210.0],[345.7,207.4],[344.7,205.0],[343.1,202.9],[341.0,201.3],[338.6,200.3],[336.0,200.0],[333.4,200.3],[331.0,201.3],[328.9,202.9],[327.3,205.0],[326.3,207.4],[326.0,210.0]],"c":"force2","w":1.8,"parte":"m"},{"t":"line","p":[336,210,344,196],"c":"force2","w":1.8,"parte":"m"},{"t":"text","p":[366,169],"s":"2 ⊕ 1","size":15,"c":"force2","a":"start","parte":"m"},{"t":"text","p":[366,209],"s":"1 ⊕ 0","size":15,"c":"force2","a":"start","parte":"m"}]}
---
$$\parte{c}{\alpha\ket{000}+\beta\ket{111}}\ \xrightarrow{\ \parte{e}{X_1}\ }\ \alpha\ket{010}+\beta\ket{101}\ \xrightarrow{\ \parte{d}{Z_2Z_1,\ Z_1Z_0}\ }\ \parte{m}{(1,1)}$$

[c] two CNOTs : spread the data over the three qubits
[e] the fault : unknown, at most one $X$. In the example it hits qubit $1$
[d] the questions : each service qubit collects the parity of two neighbours
[m] the syndrome : $1$ means “different”. Both on: the culprit is the qubit in the middle
:::

In the two terms $\ket{010}$ and $\ket{101}$ the neighbours differ **in the same way**. The answer is certain, the same for the two terms, and is silent about $\alpha$ and $\beta$: the data goes through the measurement without noticing.

| Error | $2$ and $1$ | $1$ and $0$ | Remedy |
|---|---|---|---|
| none | $0$ | $0$ | none |
| $X_2$ | $1$ | $0$ | $X_2$ |
| $X_1$ | $1$ | $1$ | $X_1$ |
| $X_0$ | $0$ | $1$ | $X_0$ |

::: legge Residual error and threshold
If each qubit is flipped with probability $p$, after the correction the data is wrong with probability

$$p_3=3p^2-2p^3,$$

smaller than $p$ for every $p<\tfrac12$.
:::

For small $p$ it is the square that counts: with $p=1\%$ one falls to $0.03\%$. With five qubits the power becomes the third, $10p^3$, and so on.

**What about small errors?** Suppose qubit $1$ turns by a small angle $\theta$ about the $x$ axis: $\cos\tfrac\theta2\,I-i\sin\tfrac\theta2\,X_1$. The state becomes a superposition of “no error” and “complete flip”. The questions measure precisely which of the two: with probability $\cos^2\tfrac\theta2$ they answer $00$ and the error has **disappeared**; otherwise they answer $11$ and the error has become a whole $X$, which is repaired.

::: legge Discretisation of errors
Measuring the syndrome turns any error, even a continuous one, into one of the few errors the code can tell apart. This is the **discretisation of errors**.
:::

Measurement, which looked like the third obstacle, has become the tool.

::: approfondimento Undetected phase errors
A $Z$ on any one of the three qubits leads to $\alpha\ket{000}-\beta\ket{111}$. The neighbours stay equal, the questions answer $00$, and the data is spoiled. Worse: the exposed qubits are three, so the reversal of the sign is three times more frequent than with a single qubit. The code protects from one error and aggravates the other. In the real machine the two occur together, and the next lesson shows how to cure both, by putting one code inside the other.
:::

## The proofs {#dimostrazione}

**The syndrome is silent about the data.** An $X$ error on a set of qubits flips the same digits in $\ket{000}$ and in $\ket{111}$. The parity of two digits changes when only one of them is flipped, and is the same for a pair of digits and for the opposite pair. The two answers therefore depend only on the set that was hit, and the state stays as it is, because it is already an [eigenstate](unit:osservabili-e-autovalori-2) of $Z_2Z_1$ and $Z_1Z_0$. $\square$

**The probability.** Zero or one error are repaired, two or three are not. Exactly two: $3p^2(1-p)$. Three: $p^3$. The sum is $3p^2-2p^3$, and $p-p_3=p(1-p)(1-2p)$, positive for $p<\tfrac12$. $\square$

**The rotations.** After the rotation the state is $\cos\tfrac\theta2\ket{\Psi}-i\sin\tfrac\theta2X_1\ket\Psi$. The two terms have different syndromes, so they are perpendicular, and the measurement chooses one with the probability given by the square of the coefficient. No trace of $\theta$ remains in the state. $\square$

## Worked examples {#esempi}

::: esempio Interpretation of a syndrome
The questions answer $(0,1)$. Which error took place? What other story would give the same answer?

**The reading.** $2$ and $1$ are equal, $1$ and $0$ different: $X_0$.

**The other story.** $X_2$ and $X_1$ together: this way too $2$ and $1$ are equal, and $1$ and $0$ different.

**The choice.** With $p=1\%$ the first happens about $100$ times more often than the second. A code bets on the simplest explanation.
:::

::: esempio Discretisation of a rotation
Qubit $1$ turns by $10°$ about $x$. With what probability do the questions signal an error? What is left after the correction?

**The probability.** $\sin^25°\approx0.0076$.

**Afterwards.** In every case the data is perfect: $99.24$ times out of a hundred because the measurement has put the qubit back in its place, the others because the $X$ has been removed.

**Without the code** the rotation would stay, and ten more like it would lead to $110°$. Frequent questions prevent small errors from adding up.
:::

::: esempio Reliability after a thousand steps
At each step each qubit is flipped with probability $0.1\%$. How often does the data last a thousand steps, with a single qubit and with three qubits corrected at each step?

**One qubit.** It stays right with probability $\tfrac{1+(1-0.002)^{1000}}2\approx0.57$: almost a coin.

**Three qubits.** At each step it goes wrong with probability $3\cdot10^{-6}$: after a thousand, $0.3\%$.

**The condition.** The questions themselves must be almost perfect. When they too go wrong the count changes, and we shall see it in the last lesson of the station.
:::

```qiskit Three qubits, two questions, even for a small error
from math import acos, pi

import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

def circuit(fault):
    qc = QuantumCircuit(5)                 # 2, 1, 0 for the data, 4 and 3 for the questions
    qc.ry(2 * acos(0.6), 2)                # 0.6|0> + 0.8|1>
    qc.cx(2, 1)
    qc.cx(2, 0)
    fault(qc)
    for source, target in ((2, 4), (1, 4), (1, 3), (0, 3)):
        qc.cx(source, target)
    return qc

remedy = {0b00: 0, 0b10: 0b100, 0b11: 0b010, 0b01: 0b001}
faults = {
    "none": lambda qc: None,
    "X2": lambda qc: qc.x(2),
    "X1": lambda qc: qc.x(1),
    "X0": lambda qc: qc.x(0),
    "10 degrees": lambda qc: qc.rx(pi / 18, 1),
    "X2, X1": lambda qc: (qc.x(2), qc.x(1)),
}
for name, fault in faults.items():
    # one row for each syndrome, one column for each configuration of the three qubits
    table = Statevector(circuit(fault)).data.reshape(4, 8)
    for s, row in enumerate(table):
        share = float(np.sum(abs(row) ** 2))
        if share < 1e-9:
            continue
        after = [abs(row[k ^ remedy[s]]) / share**0.5 for k in (0b000, 0b111)]
        print(f"{name:10} syndrome {s:02b} ({share:.4f})  000: {after[0]:.2f}  111: {after[1]:.2f}")
>>> uscita
none       syndrome 00 (1.0000)  000: 0.60  111: 0.80
X2         syndrome 10 (1.0000)  000: 0.60  111: 0.80
X1         syndrome 11 (1.0000)  000: 0.60  111: 0.80
X0         syndrome 01 (1.0000)  000: 0.60  111: 0.80
10 degrees syndrome 00 (0.9924)  000: 0.60  111: 0.80
10 degrees syndrome 11 (0.0076)  000: 0.60  111: 0.80
X2, X1     syndrome 01 (1.0000)  000: 0.80  111: 0.60
```

After the remedy the two amplitudes go back to $0.6$ and $0.8$ in every row, except the last: with two errors they have swapped, and the data has become $X$ of the data.

## Common mistakes {#errori}

::: errore Direct measurement of the data qubits
Measuring the three qubits one by one and choosing the majority gives the right answer to the question “zero or one?”, and reduces $\alpha\ket{000}+\beta\ket{111}$ to one of the two terms. A bit has been saved and a qubit lost.
:::

::: errore Syndrome understood as certainty
The syndrome is a clue. With two errors it points to the innocent qubit, with full confidence. A code lowers the probability of going wrong, and no code takes it to zero.
:::

::: errore Syndrome qubits left entangled
The service qubits must be read, or brought back to $\ket0$. If they leave entangled with the error, they carry away news about the error and none about the data: that is what we want. If a wrong gate binds them to the data, they measure it.
:::

## Exercises {#esercizi}

::: esercizio Syndromes of single errors [base]
The data is $\tfrac{\ket{000}+\ket{111}}{\sqrt2}$ and $X_2$ takes place. Write the state, the syndrome and the remedy.
>>> soluzione
**The state.** $\tfrac{\ket{100}+\ket{011}}{\sqrt2}$.
---
**The syndrome.** $2$ and $1$ different in both terms, $1$ and $0$ equal: $(1,0)$. The remedy is $X_2$.
:::

::: esercizio Reduction of the error for $p=5\%$ [base]
With $p=5\%$, what is $p_3$? By how many times has the error improved?
>>> soluzione
**The value.** $3\cdot0.0025-2\cdot0.000125=0.00725$.
---
**The gain.** $\tfrac{0.05}{0.00725}\approx6.9$ times.
:::

::: esercizio Repetition code with five qubits [medio]
With five qubits and four questions between neighbours two errors are repaired. Write $p_5$ and compute it for $p=10\%$.
>>> soluzione
**The formula.** Three, four or five errors: $10p^3(1-p)^2+5p^4(1-p)+p^5$.
---
**The value.** $0.0081+0.00045+0.00001\approx0.0086$, against the $0.028$ of three qubits.
:::

::: esercizio Measurement of a non-stabilising operator [medio]
Instead of $Z_2Z_1$ someone measures $Z_2$. What answer is obtained from $\alpha\ket{000}+\beta\ket{111}$? What is left?
>>> soluzione
**The answer.** $+1$ with probability $|\alpha|^2$, $-1$ with probability $|\beta|^2$: it is the question “zero or one?”.
---
**The state.** $\ket{000}$ or $\ket{111}$. The data is lost, and the three qubits are still equal: the right questions would say “all is well”.
:::

::: esercizio Coherent rotations on all the qubits [avanzato]
All three qubits turn by a small angle $\theta$ about $x$. With $s=\sin^2\tfrac\theta2$ find the probability that the correction fails. Compare it with the case in which the same rotation is repeated $n$ times with no questions in between.
>>> soluzione
**The terms.** The product of the three rotations contains one term for each set of hit qubits, with amplitude of modulus $\cos^{3-k}\tfrac\theta2\sin^k\tfrac\theta2$ for $k$ hit.
---
**The syndromes.** Each syndrome gathers a set and its complement. For a generic datum, on average, failure has probability $3s^2(1-s)+s^3=3s^2-2s^3$: as for random errors with $p=s$.
---
**Without questions.** After $n$ rotations the angle is $n\theta$, and for small angles $s$ becomes $n^2s$. With a question at each step the failures add up, about $3ns^2$; without, they grow as $3n^4s^2$. $\square$
:::

## Did you get it? {#domande}

::: domanda Information contained in the syndrome
The two questions answer $(1,1)$. What have you learnt about the data $\alpha\ket0+\beta\ket1$?
( ) That $|\alpha|$ and $|\beta|$ are equal. | Neither of the two questions depends on the amplitudes.
(x) Nothing. | The answer would be the same for every $\alpha$ and $\beta$: it concerns only the error.
( ) That it was $1$. | Here $1$ means “different”, and holds for both terms.
:::

::: domanda Encoding and the no-cloning theorem
Does writing $\alpha\ket{000}+\beta\ket{111}$ violate the ban on copying?
(x) No: the data is a single one, spread in the bond between three qubits. | Taken one by one the qubits have a diagonal density matrix.
( ) Yes: there are three qubits instead of one. | What counts is the state of each, and none is in $\alpha\ket0+\beta\ket1$.
( ) Yes, but the ban holds only for states unknown to whoever copies. | The circuit works even if nobody knows $\alpha$ and $\beta$, and is still allowed.
:::

::: domanda Correction of a small rotation
A qubit has been turned by one degree about $x$. How does the code correct it?
( ) It is impossible: it corrects only whole errors. | It corrects them because the question makes them whole.
(x) The measurement of the syndrome almost always cancels the rotation, and rarely turns it into a complete flip that is then repaired. | The superposition of two errors becomes one of the two.
( ) It measures the angle and applies the opposite rotation. | A measurement gives two one-bit answers: the angle stays unknown.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The data is spread over several entangled qubits, without copying it.
- The parities between qubits are measured: the syndrome concerns the error and is silent about the data.
- With three qubits the error goes from $p$ to $3p^2-2p^3$, and it pays for $p<\tfrac12$.
- The measurement turns continuous errors into whole ones.
:::

**Before this lesson**: [Performance metrics](unit:piattaforme-fisiche-4); [Reversible computation and service qubits](unit:porte-a-piu-qubit-3).

**After this lesson**: [The Shor code](unit:correzione-degli-errori-2).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, chapter 5; P. W. Shor, “Scheme for reducing decoherence in quantum computer memory”, 1995; S. J. Devitt, W. J. Munro, K. Nemoto, “Quantum error correction for beginners”, 2013.
