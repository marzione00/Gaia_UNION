---
unit: correzione-degli-errori-3
titolo: The Steane code and stabilizers
sottotitolo: Seven qubits, six questions that get along, and the gates that can be made while staying protected
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Commutativity of the syndrome measurements
Shor's nine qubits use two very different families of questions, six small and two large. You would like a shorter and tidier code. The questions, however, must be chosen with care. For example $Z_1$ and $X_1$ [disturb each other](unit:osservabili-e-autovalori-3), and the answer to the second erases that of the first. How does one build a group of questions that can all be asked together?
:::

There is then a second requirement. Protected data that stays still is a memory. To compute one must make gates on the data **without** taking it out of the protection, and without a fault on one gate spreading to the whole block.

## The idea in words {#idea}

::: idea A number from one to seven
A magician shows you three cards. On the first are $4,5,6,7$; on the second $2,3,6,7$; on the third $1,3,5,7$. Think of a number and say on which cards it appears. The magician guesses it at once: he adds $4$, $2$ and $1$ for each yes. Each number has its own combination of answers, because the cards contain the binary digits.
:::

The numbers are the qubits, and the cards the questions: “how many digits are flipped among $4,5,6,7$, even or odd?”. If a single qubit was hit, the three answers are its number. It is [Richard Hamming's code](unit:spazi-basi-e-dimensione-4), of $1950$, and Andrew Steane brought it into the quantum world by using the same cards twice.

The analogy has two limits.

- The magician assumes you thought of a single number. With two qubits hit the cards give the binary sum of the two, which is a third innocent qubit.
- The cards do not change if you look at them. For the qubits the six questions must be compatible, and luckily these are.

## The guided experiment {#esperimento}

In the laboratory the seven qubits lie on a triangle, and each card is a coloured area with four qubits. In each area there are two lights: the first looks for flips, the second for signs.

::: previsione Wrong correction of two bit flips
Qubits $3$ and $5$ are hit with an $X$. Which qubit do the three answers point to?
( ) $3$.
( ) $5$.
(x) $6$.
( ) None: two errors cancel.
>>> esito
$3=011$ and $5=101$: the card of the ones contains both, and stays off; the other two go on. We read $110=6$. The remedy hits $6$ as well, and the three together form a complete error on the data.
:::

::: laboratorio sindromi
{"vista":"sette","x":[5],"z":[2],"tipo":"X"}
---
Check that each qubit, hit alone, announces itself with its number. Then put an $X$ on one qubit and a $Z$ on another: why are two errors, this time, repaired? Finally hit the three qubits of one side of the triangle with the same letter: which lights go on?
:::

A whole side, for example $1,3,2$, leaves everything off: each area contains two of them or none. It is the smallest invisible error, and it is three long.

## The formalism {#formalismo}

**When two questions get along.** $X$ and $Z$ on the same qubit anticommute: swapping them costs a minus sign. A product of $X$ and a product of $Z$ accumulate one for each qubit in common.

::: legge Commutation criterion
A product of $X$ on the set $A$ and a product of $Z$ on the set $B$ commute if and only if $A$ and $B$ have an **even** number of qubits in common.
:::

The three cards pass the exam: two different cards have two numbers in common, and each has four in common with itself. The same three can therefore be used for flips, with $Z$s, and for signs, with $X$s.

::: lettura Three areas, six questions
{"w":420,"h":232,"items":[{"t":"poly","pts":[[138,28],[187,117],[138,147],[89,117],[138,28]],"c":"force","fill":true,"parte":"a"},{"t":"poly","pts":[[40,206],[89,117],[138,147],[138,206],[40,206]],"c":"accent","fill":true,"parte":"b"},{"t":"poly","pts":[[236,206],[138,206],[138,147],[187,117],[236,206]],"c":"force3","fill":true,"parte":"c"},{"t":"circle","p":[236,206,14],"c":"body"},{"t":"poly","pts":[[250.0,206.0],[249.7,208.7],[248.9,211.4],[247.6,213.8],[245.9,215.9],[243.8,217.6],[241.4,218.9],[238.7,219.7],[236.0,220.0],[233.3,219.7],[230.6,218.9],[228.2,217.6],[226.1,215.9],[224.4,213.8],[223.1,211.4],[222.3,208.7],[222.0,206.0],[222.3,203.3],[223.1,200.6],[224.4,198.2],[226.1,196.1],[228.2,194.4],[230.6,193.1],[233.3,192.3],[236.0,192.0],[238.7,192.3],[241.4,193.1],[243.8,194.4],[245.9,196.1],[247.6,198.2],[248.9,200.6],[249.7,203.3],[250.0,206.0]],"c":"ax","w":1.8},{"t":"text","p":[236,211],"s":"1","size":14.5,"c":"ax"},{"t":"circle","p":[40,206,14],"c":"body"},{"t":"poly","pts":[[54.0,206.0],[53.7,208.7],[52.9,211.4],[51.6,213.8],[49.9,215.9],[47.8,217.6],[45.4,218.9],[42.7,219.7],[40.0,220.0],[37.3,219.7],[34.6,218.9],[32.2,217.6],[30.1,215.9],[28.4,213.8],[27.1,211.4],[26.3,208.7],[26.0,206.0],[26.3,203.3],[27.1,200.6],[28.4,198.2],[30.1,196.1],[32.2,194.4],[34.6,193.1],[37.3,192.3],[40.0,192.0],[42.7,192.3],[45.4,193.1],[47.8,194.4],[49.9,196.1],[51.6,198.2],[52.9,200.6],[53.7,203.3],[54.0,206.0]],"c":"ax","w":1.8},{"t":"text","p":[40,211],"s":"2","size":14.5,"c":"ax"},{"t":"circle","p":[138,206,14],"c":"body"},{"t":"poly","pts":[[152.0,206.0],[151.7,208.7],[150.9,211.4],[149.6,213.8],[147.9,215.9],[145.8,217.6],[143.4,218.9],[140.7,219.7],[138.0,220.0],[135.3,219.7],[132.6,218.9],[130.2,217.6],[128.1,215.9],[126.4,213.8],[125.1,211.4],[124.3,208.7],[124.0,206.0],[124.3,203.3],[125.1,200.6],[126.4,198.2],[128.1,196.1],[130.2,194.4],[132.6,193.1],[135.3,192.3],[138.0,192.0],[140.7,192.3],[143.4,193.1],[145.8,194.4],[147.9,196.1],[149.6,198.2],[150.9,200.6],[151.7,203.3],[152.0,206.0]],"c":"ax","w":1.8},{"t":"text","p":[138,211],"s":"3","size":14.5,"c":"ax"},{"t":"circle","p":[138,28,14],"c":"body"},{"t":"poly","pts":[[152.0,28.0],[151.7,30.7],[150.9,33.4],[149.6,35.8],[147.9,37.9],[145.8,39.6],[143.4,40.9],[140.7,41.7],[138.0,42.0],[135.3,41.7],[132.6,40.9],[130.2,39.6],[128.1,37.9],[126.4,35.8],[125.1,33.4],[124.3,30.7],[124.0,28.0],[124.3,25.3],[125.1,22.6],[126.4,20.2],[128.1,18.1],[130.2,16.4],[132.6,15.1],[135.3,14.3],[138.0,14.0],[140.7,14.3],[143.4,15.1],[145.8,16.4],[147.9,18.1],[149.6,20.2],[150.9,22.6],[151.7,25.3],[152.0,28.0]],"c":"ax","w":1.8},{"t":"text","p":[138,33],"s":"4","size":14.5,"c":"ax"},{"t":"circle","p":[187,117,14],"c":"body"},{"t":"poly","pts":[[201.0,117.0],[200.7,119.7],[199.9,122.4],[198.6,124.8],[196.9,126.9],[194.8,128.6],[192.4,129.9],[189.7,130.7],[187.0,131.0],[184.3,130.7],[181.6,129.9],[179.2,128.6],[177.1,126.9],[175.4,124.8],[174.1,122.4],[173.3,119.7],[173.0,117.0],[173.3,114.3],[174.1,111.6],[175.4,109.2],[177.1,107.1],[179.2,105.4],[181.6,104.1],[184.3,103.3],[187.0,103.0],[189.7,103.3],[192.4,104.1],[194.8,105.4],[196.9,107.1],[198.6,109.2],[199.9,111.6],[200.7,114.3],[201.0,117.0]],"c":"ax","w":1.8},{"t":"text","p":[187,122],"s":"5","size":14.5,"c":"ax"},{"t":"circle","p":[89,117,14],"c":"body"},{"t":"poly","pts":[[103.0,117.0],[102.7,119.7],[101.9,122.4],[100.6,124.8],[98.9,126.9],[96.8,128.6],[94.4,129.9],[91.7,130.7],[89.0,131.0],[86.3,130.7],[83.6,129.9],[81.2,128.6],[79.1,126.9],[77.4,124.8],[76.1,122.4],[75.3,119.7],[75.0,117.0],[75.3,114.3],[76.1,111.6],[77.4,109.2],[79.1,107.1],[81.2,105.4],[83.6,104.1],[86.3,103.3],[89.0,103.0],[91.7,103.3],[94.4,104.1],[96.8,105.4],[98.9,107.1],[100.6,109.2],[101.9,111.6],[102.7,114.3],[103.0,117.0]],"c":"ax","w":1.8},{"t":"text","p":[89,122],"s":"6","size":14.5,"c":"ax"},{"t":"circle","p":[138,147,14],"c":"body"},{"t":"poly","pts":[[152.0,147.0],[151.7,149.7],[150.9,152.4],[149.6,154.8],[147.9,156.9],[145.8,158.6],[143.4,159.9],[140.7,160.7],[138.0,161.0],[135.3,160.7],[132.6,159.9],[130.2,158.6],[128.1,156.9],[126.4,154.8],[125.1,152.4],[124.3,149.7],[124.0,147.0],[124.3,144.3],[125.1,141.6],[126.4,139.2],[128.1,137.1],[130.2,135.4],[132.6,134.1],[135.3,133.3],[138.0,133.0],[140.7,133.3],[143.4,134.1],[145.8,135.4],[147.9,137.1],[149.6,139.2],[150.9,141.6],[151.7,144.3],[152.0,147.0]],"c":"ax","w":1.8},{"t":"text","p":[138,152],"s":"7","size":14.5,"c":"ax"},{"t":"text","p":[290,72],"s":"4 5 6 7","size":17,"c":"force","a":"start","parte":"a"},{"t":"text","p":[372,72],"s":"1··","size":17,"c":"muted","a":"start","parte":"a"},{"t":"text","p":[290,116],"s":"2 3 6 7","size":17,"c":"accent","a":"start","parte":"b"},{"t":"text","p":[372,116],"s":"·1·","size":17,"c":"muted","a":"start","parte":"b"},{"t":"text","p":[290,160],"s":"1 3 5 7","size":17,"c":"force3","a":"start","parte":"c"},{"t":"text","p":[372,160],"s":"··1","size":17,"c":"muted","a":"start","parte":"c"}]}
---
$$\parte{a}{Z_4Z_5Z_6Z_7,\ X_4X_5X_6X_7}\quad\parte{b}{Z_2Z_3Z_6Z_7,\ X_2X_3X_6X_7}\quad\parte{c}{Z_1Z_3Z_5Z_7,\ X_1X_3X_5X_7}$$

[a] $1\cdot\cdot$ : the digit of the fours: on if the culprit is $4,5,6$ or $7$
[b] $\cdot1\cdot$ : the digit of the twos: on for $2,3,6,7$
[c] $\cdot\cdot1$ : the digit of the ones: on for the odd numbers
:::

::: definizione Stabilizers
The questions of a code, with all their products, are called **stabilizers**: the protected state always gives $+1$, that is it stays stable. Each independent question halves the space. With $n$ qubits and $n-k$ questions $k$ protected qubits remain.
:::

Here $7-6=1$. Knowing the questions means knowing the code: the states can be worked out. It is the same language as the [rows of signs](unit:universalita-e-compilazione-4) met when talking about the gate $T$.

::: definizione Distance
The **distance** $d$ of a code is the smallest number of qubits an error must hit to change the data without lighting any light. A code of distance $d$ repairs $\tfrac{d-1}2$ arbitrary errors, rounding down.
:::

Shor's and Steane's codes have distance three. One writes $[[n,k,d]]$: $[[9,1,3]]$ and $[[7,1,3]]$.

**Computing while staying protected.** Applying $H$ to all seven qubits swaps each question of $Z$ with its twin of $X$: the list stays the same, and on the data an $H$ takes place. A CNOT between two blocks is made by pairing the qubits with the same number, seven CNOTs in parallel.

::: legge Transversal gates
A **transversal** gate acts separately on each place. If one of its parts fails, in each block at most one qubit is spoiled, and the next correction repairs it.
:::

Steane's code has $H$, $S$ and CNOT transversal. The $T$ is missing, and [without $T$](unit:universalita-e-compilazione-4) the computation is not universal. No code escapes: a theorem of $2009$, by Bryan Eastin and Emanuel Knill, says that the transversal gates of a code never suffice for all the others. The $T$ is obtained by consuming states prepared separately, and that is why it costs so much.

::: approfondimento Family of colour codes
The triangle of seven qubits is the smallest of a family, the **colour codes**: with $19$ qubits the distance is five, with $37$ it is seven. In $2021$ a group at Honeywell, today Quantinuum, repeated the correction several times in a row on the code of seven, while the computation was in progress. In October $2026$ the same group published the test on the three triangles, with barium ions: the error per round of questions falls from $5.5\cdot10^{-4}$ to $3.8\cdot10^{-5}$ and then to about $5\cdot10^{-6}$. Each enlargement divides it by twelve on average, provided one accepts a round much slower than that of superconducting circuits.
:::

## The proofs {#dimostrazione}

**Commutation criterion.** To bring the product of $Z$ in front of that of $X$ we swap $X$ and $Z$ on each common qubit, and each swap gives $-1$. With an even number of swaps the sign is $+1$. $\square$

**The distance is three.** An $X$ on the set $A$ escapes the questions if the binary sum of the numbers in $A$ is zero. A single number is different from zero; two different numbers have a sum different from zero; three can make it, like $1,2,3$. The sets with sum zero and four elements are products of the cards, which the state does not feel; those with three flip the data. $\square$

**$H$ on all.** $HXH=Z$ and $HZH=X$: $H^{\otimes7}$ transforms the list of questions into itself, so it takes protected states to protected states. The commands on the data, $\bar X=X^{\otimes7}$ and $\bar Z=Z^{\otimes7}$, swap with each other: that is what an $H$ does. $\square$

## Worked examples {#esempi}

::: esempio Interpretation of two syndromes
The questions on flips answer $101$, those on signs $011$. What happened, according to the code?

**The flips.** $101=5$: an $X$ on qubit $5$.

**The signs.** $011=3$: a $Z$ on qubit $3$.

**The reading.** Two errors on different qubits, one per type, are both repaired. If the two readings coincide, the culprit is a $Y$.
:::

::: esempio Logical basis states
Write $\ket{0_L}$ and $\ket{1_L}$ of Steane's code.

**The zero.** The questions of $X$ mix together the configurations obtained from $0000000$ by flipping the qubits of the cards. They are eight: the null one, the three cards, their sums.

**The list.** Each of the seven nonzero ones has four ones. $\ket{0_L}$ is their sum, with amplitude $\tfrac1{\sqrt8}$.

**The one.** All the digits are flipped: $1111111$ and seven configurations with three ones. To tell $0$ from $1$ all the qubits are read and one looks at whether the ones are even or odd, even after correcting one error.
:::

::: esempio Residual error and advantage
Each qubit is flipped with probability $p$. What is the final error for small $p$? Up to what $p$ does it pay?

**The pairs.** $\tfrac{7\cdot6}2=21$, and all deceive: $21p^2$.

**Two values.** With $p=1\%$ we find $0.20\%$, five times better; with $p=0.1\%$, $2.1\cdot10^{-5}$, forty-eight times.

**Break-even.** The full count gives $6.5\%$. If the questions err too the limit falls a lot, and that is why gates below one in a thousand are needed.
:::

```python The cards, the states, the count of errors
from itertools import combinations

CARDS = ((4, 5, 6, 7), (2, 3, 6, 7), (1, 3, 5, 7))

common = {len(set(a) & set(b)) for a in CARDS for b in CARDS}
print("numbers two cards have in common:", sorted(common))

zero = {frozenset()}
for card in CARDS:
    zero |= {w ^ frozenset(card) for w in zero}
one = {frozenset(range(1, 8)) - w for w in zero}
print("ones in 0_L:", sorted(map(len, zero)), " ones in 1_L:", sorted(map(len, one)))

def repair(hit):
    """The number read on the cards, and whether the data is safe after the remedy."""
    number = 0
    for q in hit:
        number ^= q
    rest = set(hit) ^ ({number} if number else set())
    return number, len(rest) % 2 == 0

failures = [sum(not repair(c)[1] for c in combinations(range(1, 8), k)) for k in range(8)]
print("cases that deceive, by number of errors:", failures)
print("3 and 5 hit:", repair((3, 5)))
for p in (0.001, 0.01, 0.05, 0.065, 0.1):
    final = sum(n * p**k * (1 - p) ** (7 - k) for k, n in enumerate(failures))
    print(f"p = {p:.3f}: {final:.2e}  ratio {p / final:.1f}")
>>> uscita
numbers two cards have in common: [2, 4]
ones in 0_L: [0, 4, 4, 4, 4, 4, 4, 4]  ones in 1_L: [3, 3, 3, 3, 3, 3, 3, 7]
cases that deceive, by number of errors: [0, 0, 21, 7, 28, 0, 7, 1]
3 and 5 hit: (6, False)
p = 0.001: 2.09e-05  ratio 47.8
p = 0.010: 2.00e-03  ratio 5.0
p = 0.050: 4.15e-02  ratio 1.2
p = 0.065: 6.53e-02  ratio 1.0
p = 0.100: 1.31e-01  ratio 0.8
```

The ones in $\ket{0_L}$ are $0$ or $4$, those in $\ket{1_L}$ $3$ or $7$. An $S$ on every qubit multiplies the first by $i^0=i^4=1$ and the second by $i^3=i^7=-i$: on the data it is $S^\dagger$, another transversal gate.

## Common mistakes {#errori}

::: errore Incompatible syndrome measurements
If two questions, one with $X$ and one with $Z$, have an odd number of qubits in common, the second answer reshuffles the first. The state is no longer protected by either.
:::

::: errore Decoding in order to run a gate
Decoding, computing and encoding again leaves the data uncovered precisely while it is being touched. An error at that moment goes unnoticed. The gates are made on the data with its clothes on.
:::

::: errore Unprotected reuse of an ancilla qubit
A four-qubit question is collected with four CNOTs onto a service qubit. If this fails halfway, the error can travel back to several qubits of the block. Real circuits use precautions, a second guard qubit or a carefully chosen order, so that one fault stays one fault.
:::

## Exercises {#esercizi}

::: esercizio Syndromes of three bit flips [base]
What flip syndrome do $X_6$, $X_4$ and $X_7$ give? Which qubit does $001$ point to?
>>> soluzione
**The syndromes.** The numbers in base two: $110$, $100$, $111$.
---
**The qubit.** $001=1$: qubit $1$, which is only on the third card.
:::

::: esercizio Commutativity of Pauli products [base]
Do $Z_1Z_2Z_3$ and $X_3X_4X_5$ commute? And $Z_1Z_2Z_3Z_4$ with $X_3X_4X_5X_6$?
>>> soluzione
**The first pair.** Only $3$ in common: no, they anticommute.
---
**The second.** $3$ and $4$ in common: yes.
:::

::: esercizio Logical operator of weight three [medio]
Show that $X_1X_2X_3$ lights no light and swaps $\ket{0_L}$ with $\ket{1_L}$.
>>> soluzione
**The lights.** On the first card there is none of the three, on the second there are $2$ and $3$, on the third $1$ and $3$: always an even number.
---
**The effect.** $\{1,2,3\}$ is the complement of the card $4,5,6,7$. Flipping all the qubits and then those of the card is the same as flipping $1,2,3$. The card has no effect, so what remains is $X^{\otimes7}$, the flip of the data.
:::

::: esercizio Number of logical qubits [medio]
A code with eight qubits has these questions: $X$ on all eight, and four independent and compatible products of four $Z$. How many qubits does it protect? How many syndromes does it have?
>>> soluzione
**The qubits.** $8-5=3$.
---
**The syndromes.** $2^5=32$.
---
**The reading.** With a single question of $X$ the signs are discovered, and nobody can say where: for signs the distance is two. In return the code allows a gate with $T$ on all the qubits, and is used for preparing magic states.
:::

::: esercizio Transversal CNOT between two blocks [avanzato]
Two Steane blocks contain two data. Make seven CNOTs, from qubit $k$ of the first to qubit $k$ of the second. Prove that a CNOT takes place on the data.
>>> soluzione
**The configurations.** If the first block is in configuration $u$ and the second in $v$, the seven CNOTs give $u$ and $u\oplus v$.
---
**The families.** The sets of $\ket{0_L}$ are closed under addition. If $u$ is in $\ket{0_L}$, adding it reorders the elements of the family of $v$, and the equal sum over all stays as it was. If it is in $\ket{1_L}$, $v$ goes to the other family.
---
**The conclusion.** The second datum changes if and only if the first is $1$. A faulty CNOT spoils at most one qubit per block, and each block repairs itself. $\square$
:::

## Did you get it? {#domande}

::: domanda Self-duality of the Hamming code
Why can the same three cards be used for the $X$s and for the $Z$s?
(x) Because two cards always have an even number of qubits in common. | Four with itself, two with each of the others: the minus signs cancel.
( ) Because $X$ and $Z$ always commute. | On the same qubit they anticommute.
( ) Because the questions of $X$ are asked after those of $Z$. | The order would not help incompatible questions.
:::

::: domanda Distance and number of correctable errors
A code has distance $7$. How many arbitrary errors does it repair?
( ) Seven. | Seven well-placed errors can change the data without being seen.
(x) Three. | Four errors look more like three errors on the other side.
( ) Six. | Up to six are discovered; to repair them they must also be recognized.
:::

::: domanda Non-transversal $T$ gate
In Steane's code $H$, $S$ and CNOT are made qubit by qubit. Why not look for a code in which the $T$ can be made that way as well?
( ) Because fewer than seven qubits would be needed. | The ban holds for every code, with any number of qubits.
(x) Because a theorem forbids having them all: whoever gains the $T$ loses another. | It is the result of Eastin and Knill.
( ) Because the $T$ is rarely needed. | It is needed in every computation an ordinary computer cannot imitate.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Questions of $X$ and of $Z$ are compatible if they have an even number of qubits in common.
- With Hamming's three cards, used twice, seven qubits protect one: the syndrome is the number of the culprit.
- The distance is the shortest invisible error, and a code repairs up to $\tfrac{d-1}2$ errors.
- Transversal gates compute without undressing the data, and the $T$ always stays out.
:::

**Before this lesson**: [The Shor code](unit:correzione-degli-errori-2); [The Gottesman-Knill theorem and the cost of T](unit:universalita-e-compilazione-4).

**After this lesson**: [Surface codes](unit:correzione-degli-errori-4).

**Further reading**: A. M. Steane, “Error correcting codes in quantum theory”, 1996; D. Gottesman, *Stabilizer Codes and Quantum Error Correction*, 1997; B. Eastin, E. Knill, “Restrictions on transversal encoded quantum gate sets”, 2009; Quantinuum, “Quantum error correction well below the color code threshold”, 2026.
