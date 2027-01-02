---
unit: misura-e-regola-di-born-1
titolo: The measurement gate
sottotitolo: Measuring just one qubit, and what is left of the others
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Reading a single qubit of the register
A register of three qubits is described by eight amplitudes, one for each configuration from $000$ to $111$. On measuring them all one configuration comes out, and the state is finished. Suppose instead that we measure just one, the leftmost, and get $1$. The other two were not touched. With which amplitudes does the calculation go on?
:::

The question recurs in every quantum algorithm: almost all of them measure some qubits halfway and use the others afterwards. The answer lies in a single rule, which David Mermin puts at the centre of his course for computer scientists. From that rule all the others follow, including the measurement of a whole register.

## The idea in words {#idea}

::: idea A pack split in two
Each configuration is a card, with its arrow on it. Asking “what is the leftmost digit?” splits the pack into two piles: the cards beginning with $0$ and those beginning with $1$. Chance chooses a pile, with probability equal to the sum of the squares of the arrows it contains. The other pile is thrown away. The cards that remain keep their arrows, all lengthened by the same factor until the squares again add up to $1$.
:::

The measurement does two things together: it gives a bit, and it updates the description of the whole register. The configurations that disagree with the answer disappear, those that agree stay in the **proportions** they had, signs and phases included.

The analogy has two limits.

- In a shuffled pack the right card is already there, and looking reveals it. Here before the measurement the arrows of all the cards could still add up with one another; afterwards, those of the discarded pile no longer can.
- A pile of cards can be taken back from the bin. The former state can only be prepared afresh.

## The guided experiment {#esperimento}

The laboratory starts from two qubits with probabilities $37.5\%$, $12.5\%$, $12.5\%$, $37.5\%$ for $00$, $01$, $10$, $11$. Qubit $1$ is the one on the left, qubit $0$ the one on the right.

::: previsione Conditional probabilities between two qubits
Alone, qubit $0$ would give $1$ half of the time. Qubit $1$ is measured and $1$ comes out. With what probability does qubit $0$ now give $1$?
( ) $50\%$: nobody touched it.
( ) $37.5\%$
(x) $75\%$
( ) $100\%$
>>> esito
What remains is $10$ and $11$, with probabilities in the ratio $12.5:37.5$, that is one to three. Brought back to total $1$ they make $25\%$ and $75\%$.
:::

::: laboratorio misura
{"vista":"porta","qubit":2,"porte":"H 1; CNOT 1 0; RY(pi/3) 0","quale":1}
---
Before pressing “Measure” compare the two columns on the right. Then measure qubit $1$ twice in a row: can the second contradict the first? Prepare the state again and start from qubit $0$: do the two qubits play different roles?
:::

The second measurement of the same qubit always repeats the first. After measuring both a single configuration is left, and from then on the register behaves like a pair of ordinary bits.

## The formalism {#formalismo}

Let us collect the configurations according to the digit of the qubit to be measured. If it is the leftmost one, the state of a register can be written in just one way, up to phases, as

$$\ket\Psi=a_0\ket0\ket{\phi_0}+a_1\ket1\ket{\phi_1},$$

where $\ket{\phi_0}$ and $\ket{\phi_1}$ are states of the other qubits, of length $1$, and $|a_0|^2+|a_1|^2=1$.

::: legge Born rule for one qubit
The **measurement gate** on that qubit gives $x$, equal to $0$ or $1$, with probability $|a_x|^2$. The register is then in the state $\ket x\ket{\phi_x}$.
:::

::: lettura Two piles, one way on
{"w":420,"h":226,"items":[{"t":"text","p":[20,87],"s":"00","size":15,"c":"ax"},{"t":"rect","p":[40,72,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[40,72,28.8,20],"c":"accent","r":3},{"t":"text","p":[20,117],"s":"01","size":15,"c":"ax"},{"t":"rect","p":[40,102,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[40,102,9.6,20],"c":"accent","r":3},{"t":"text","p":[20,147],"s":"10","size":15,"c":"ax"},{"t":"rect","p":[40,132,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[40,132,10.4,20],"c":"force","r":3},{"t":"text","p":[20,177],"s":"11","size":15,"c":"ax"},{"t":"rect","p":[40,162,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[40,162,31.2,20],"c":"force","r":3},{"t":"text","p":[80,52],"s":"before","size":15,"c":"ax"},{"t":"arrow","p":[132,96,176,60],"c":"accent","w":2.6,"parte":"z"},{"t":"arrow","p":[132,156,176,182],"c":"force","w":2.6,"parte":"u"},{"t":"text","p":[208,37],"s":"00","size":15,"c":"ax"},{"t":"rect","p":[228,22,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[228,22,60.0,20],"c":"accent","r":3,"parte":"z"},{"t":"text","p":[208,67],"s":"01","size":15,"c":"ax"},{"t":"rect","p":[228,52,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[228,52,20.0,20],"c":"accent","r":3,"parte":"z"},{"t":"text","p":[208,173],"s":"10","size":15,"c":"ax"},{"t":"rect","p":[228,158,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[228,158,20.0,20],"c":"force","r":3,"parte":"u"},{"t":"text","p":[208,203],"s":"11","size":15,"c":"ax"},{"t":"rect","p":[228,188,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[228,188,60.0,20],"c":"force","r":3,"parte":"u"},{"t":"text","p":[322,50],"s":"0 comes out","size":15,"c":"accent","a":"start","parte":"z"},{"t":"text","p":[322,186],"s":"1 comes out","size":15,"c":"force","a":"start","parte":"u"}]}
---
$$\parte{z}{|a_0|^2}=|\alpha_{00}|^2+|\alpha_{01}|^2,\qquad \parte{u}{|a_1|^2}=|\alpha_{10}|^2+|\alpha_{11}|^2$$

The bars are probabilities. In each pile the ratio of the two bars is the initial one.
[z] if $0$ comes out : the configurations beginning with $0$, brought back to total $1$
[u] if $1$ comes out : those beginning with $1$
:::

In practice we proceed like this: we delete the amplitudes that disagree with the answer, and divide the others by the square root of the probability that came out.

**Three consequences.**

- **Measuring everything is measuring one at a time.** The product of the probabilities of the single steps, for the configuration $x$, is $|\alpha_x|^2$, in whatever order we proceed.
- **The answer is stable.** A second measurement of the same qubit, right afterwards, repeats the first.
- **Measuring serves to prepare.** A qubit in an unknown state becomes $\ket0$ like this: we measure it, and if $1$ comes out we apply $X$. Every computation begins this way.

The measurement gate differs from all the other gates of a circuit.

| | unitary gates | measurement gate |
|---|---|---|
| the result is | certain | random |
| can it be undone | always | never |
| the output is | a state | a bit, and the state that matches it |
| it acts on the amplitudes | linearly | with squares and a division |

If the measured qubit is another one, the rule is identical: the configurations are collected according to its digit. For $n$ qubits and digit $k$, which weighs $2^k$, the two piles are the indices $x$ with the $k$-th binary digit equal to $0$ or $1$.

::: approfondimento Measurement problem
The rule says what to expect, and experiments have agreed with it for a century. About what the state **is**, on the other hand, physicists still argue. For some it is a description of the thing, and the measurement is a real jump. For others, Mermin among them, it sums up what the person calculating can expect from the next measurements, and updating it after an answer is natural. For others still all the outcomes occur, each in a different branch. The predictions for the circuits of these stations are the same for everyone.
:::

## The proofs {#dimostrazione}

**The form exists.** Let $\ket\Psi=\sum_{x,y}\alpha_{xy}\ket x\ket y$, with $x$ the digit to be measured and $y$ the others. For $x=0,1$ the vector $\ket{v_x}=\sum_y\alpha_{xy}\ket y$ has length $a_x=\sqrt{\sum_y|\alpha_{xy}|^2}$. If $a_x\ne0$ we set $\ket{\phi_x}=\tfrac1{a_x}\ket{v_x}$. The sum $a_0^2+a_1^2$ is the sum of all the squares, that is $1$. $\square$

**The order does not matter.** Measuring two qubits, the probability of getting $x$ from the first is $a_x^2$. In the new state the configuration with $x$ and $y$ has amplitude $\tfrac{\alpha_{xy}}{a_x}$, so the second answer is $y$ with probability $\tfrac{|\alpha_{xy}|^2}{a_x^2}$. The product is $|\alpha_{xy}|^2$, symmetric in the two qubits. The same argument, one qubit at a time, holds for any register. $\square$

**Gates on qubits other than the measured one.** If $U$ acts only on the other qubits, it transforms $\ket x\ket{\phi_x}$ into $\ket x\,U\ket{\phi_x}$ and leaves $a_x$ as it is. Applying $U$ before or after the measurement gives the same probabilities and the same states. $\square$

## Worked examples {#esempi}

::: esempio Partial measurement of three qubits
Three qubits are in the state $\tfrac12\bigl(\ket{000}+\ket{011}+\ket{101}+\ket{110}\bigr)$. Qubit $2$, on the left, is measured and $1$ comes out. What is left? And what can be said about the number of digits equal to $1$?

**The pile.** What remains is $\ket{101}$ and $\ket{110}$, with amplitude $\tfrac12$ each: probability $\tfrac14+\tfrac14=\tfrac12$.

**The new state.** Dividing by $\sqrt{\tfrac12}$ gives $\ket1\,\tfrac{\ket{01}+\ket{10}}{\sqrt2}$.

**The reading.** In all the initial cards the number of $1$s is even, and it stays so in those that remain. A measurement cannot create a configuration that had amplitude zero before.
:::

::: esempio Measurement of a separable state
The state is $\tfrac{\sqrt3}{2\sqrt2}\bigl(\ket{00}+\ket{01}\bigr)+\tfrac1{2\sqrt2}\bigl(\ket{10}+\ket{11}\bigr)$. What happens to qubit $0$ when qubit $1$ is measured?

**The piles.** $0$ comes out with probability $\tfrac38+\tfrac38=\tfrac34$, and $1$ with $\tfrac14$.

**The state of the other.** In both cases it is $\tfrac{\ket0+\ket1}{\sqrt2}$.

**The reading.** The two states $\ket{\phi_0}$ and $\ket{\phi_1}$ coincide: the register is a product, and the answer of one qubit teaches nothing about the other. When they differ, the two qubits are **entangled**, and the station [States of two qubits](unit:sistemi-composti-ed-entanglement-1) deals with that.
:::

::: esempio Relative phase after a partial measurement
From $\tfrac12\bigl(\ket{00}+\ket{01}+\ket{10}-\ket{11}\bigr)$ qubit $1$ is measured. In which state is qubit $0$ in the two cases? Can the sign be discovered?

**The cases.** With $0$ what remains is $\tfrac{\ket0+\ket1}{\sqrt2}=\ket+$; with $1$ what remains is $\tfrac{\ket0-\ket1}{\sqrt2}=\ket-$. Each happens half of the time.

**The sign.** A gate $H$ on qubit $0$ takes $\ket+$ to $\ket0$ and $\ket-$ to $\ket1$. Measuring it we get the same answer as qubit $1$, every time.

**The reading.** The four initial probabilities were all $\tfrac14$. The sign was invisible, and the partial measurement left it intact.
:::

```python Two orders, the same frequencies
from math import sqrt
from random import Random

initial_state = [sqrt(p) for p in (0.375, 0.125, 0.125, 0.375)]

def measure(state, k, r):
    p1 = sum(a * a for x, a in enumerate(state) if x >> k & 1)
    outcome = int(r.random() < p1)
    p = p1 if outcome else 1 - p1
    return outcome, [a / sqrt(p) if x >> k & 1 == outcome else 0 for x, a in enumerate(state)]

r = Random(2)
for order in ((1, 0), (0, 1)):
    count = [0] * 4
    for _ in range(20000):
        state, x = initial_state, 0
        for k in order:
            outcome, state = measure(state, k, r)
            x |= outcome << k
        count[x] += 1
    print("first qubit", order[0], [round(c / 20000, 3) for c in count])
>>> uscita
first qubit 1 [0.376, 0.123, 0.121, 0.38]
first qubit 0 [0.377, 0.126, 0.123, 0.374]
```

The function follows the rule to the letter: it adds the squares of one pile, draws lots, deletes and rescales. In the two orders the frequencies are the initial ones, up to chance.

## Common mistakes {#errori}

::: errore Omission of the normalisation
After the measurement the remaining amplitudes have squares that add up to the probability of the outcome, less than $1$. Using them as they are gives probabilities that are too small at the next measurement. We divide by the **square root** of the probability, because it is the amplitudes that are divided.
:::

::: errore Attribution of a pre-existing value
Had the value been there before, a gate $H$ applied in place of the measurement would see $\ket0$ or $\ket1$, and would always give half and half. Instead from $\ket+$ it gives $\ket0$ with certainty. The difference can be measured.
:::

::: errore Updating understood as physical action at a distance
When $1$ comes out and the other qubit goes from $50\%$ to $75\%$, whoever holds only the other qubit, without knowing the answer, goes on seeing half and half. The average of the two piles, $50\%\cdot25\%+50\%\cdot75\%$, is again $50\%$.
:::

## Exercises {#esercizi}

::: esercizio Collapse of a correlated pair [base]
The state is $0.6\ket{00}+0.8\ket{11}$. With what probability does qubit $1$ give $1$? In which state does it leave the register? How uncertain, at that point, is qubit $0$?
>>> soluzione
**The probability.** $0.8^2=0.64$.
---
**The state.** Only $\ket{11}$ remains, which rescaled has amplitude $1$.
---
**The other.** It gives $1$ with certainty: before the measurement it would give $1$ in $64\%$ of cases.
:::

::: esercizio Measurement of the least significant qubit [base]
The state is $\tfrac12\ket{00}+\tfrac12\ket{01}+\tfrac1{\sqrt2}\ket{10}$. Qubit $0$ is measured. How probable is $0$? Which state remains in that case?
>>> soluzione
**The pile.** The configurations with rightmost digit $0$ are $00$ and $10$: $\tfrac14+\tfrac12=\tfrac34$.
---
**The state.** We divide by $\tfrac{\sqrt3}2$: $\tfrac1{\sqrt3}\ket{00}+\sqrt{\tfrac23}\,\ket{10}$. The squares are $\tfrac13$ and $\tfrac23$.
:::

::: esercizio Initialisation by measurement and correction [medio]
Twenty qubits are in an unknown state. You want to bring them all to $\ket0$. Describe the procedure and count the gates $X$ needed on average if every measurement gives $0$ or $1$ evenly. Without gates $X$, starting afresh until twenty zeros come out, how many attempts would be needed on average?
>>> soluzione
**The procedure.** All are measured, and $X$ is applied to those that gave $1$: ten on average.
---
**Without corrections** the probability of twenty zeros is $\tfrac1{2^{20}}$: about a million attempts.
:::

::: esercizio Compatible configurations after each reading [medio]
A register of $n$ qubits is in the uniform superposition. How many configurations remain after measuring $k$ qubits? With what amplitude each? With $n=10$, how many measurements are needed to come down to at most $8$ configurations?
>>> soluzione
**The configurations.** Each measurement keeps half of the pack: $2^{n-k}$ remain.
---
**The amplitudes.** They are equal, and the squares add up to $1$: each is $2^{-(n-k)/2}$.
---
**The number.** $2^{10-k}\le2^3$ gives $k\ge7$.
:::

::: esercizio Principle of deferred measurement [avanzato]
A circuit measures qubit $1$ and, if $1$ comes out, applies $X$ to qubit $0$. A second circuit applies $C_{10}$, which flips qubit $0$ when qubit $1$ is $1$, and then measures qubit $1$. Prove, starting from $a_0\ket0\ket{\phi_0}+a_1\ket1\ket{\phi_1}$, that probabilities and final states coincide. Why is this useful to circuit designers?
>>> soluzione
**The first.** With probability $|a_0|^2$ we have $\ket0\ket{\phi_0}$; with $|a_1|^2$ we have $\ket1\ket{\phi_1}$ and, after $X$, $\ket1X\ket{\phi_1}$.
---
**The second.** $C_{10}$ produces $a_0\ket0\ket{\phi_0}+a_1\ket1X\ket{\phi_1}$. The measurement of qubit $1$ gives the same two cases with the same probabilities.
---
**The use.** An intermediate measurement can be postponed to the end, replacing the decision with a controlled gate. Or, conversely, a delicate gate between two qubits can be replaced by a measurement and a correction.
:::

## Did you get it? {#domande}

::: domanda Configurations of zero amplitude
Two qubits are in the state $\tfrac{\ket{01}+\ket{10}}{\sqrt2}$. Qubit $0$ is measured and $1$ comes out. What will qubit $1$ give?
(x) $0$, with certainty. | The only card with rightmost digit $1$ is $01$.
( ) $0$ or $1$ evenly. | That was true before knowing the first answer.
( ) $1$, with certainty. | The configuration $11$ has amplitude zero.
:::

::: domanda Preservation of relative phases
The amplitudes of $\ket{10}$ and $\ket{11}$ are $\tfrac12$ and $-\tfrac12$. Qubit $1$ is measured and $1$ comes out. What becomes of the minus sign?
(x) It stays: qubit $0$ is in $\ket-$. | The pile keeps the ratios between amplitudes, signs included.
( ) It vanishes, because a measurement gives only probabilities. | It vanishes for the measured qubit, the other keeps it.
( ) It becomes a negative probability. | Squares stay positive.
:::

::: domanda Independence of the measurement order
Two people hold one qubit each of the same register and measure whenever they like. By comparing thousands of results, can it be discovered who measures first?
(x) No: the table of the answers is the same in the two orders. | The product of the probabilities is always $|\alpha_{xy}|^2$.
( ) Yes, the first gets more random results. | The probabilities of each, taken alone, are the same.
( ) Yes, because the second depends on the first. | The bond between the answers is symmetric.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Measuring a qubit splits the configurations into two piles, according to its digit.
- The probability of a pile is the sum of the squares of its amplitudes.
- The pile that came out remains, with its former ratios, divided by the square root of the probability.
- Measuring all the qubits, in any order, gives $x$ with probability $|\alpha_x|^2$.
- Measurement is the only irreversible gate, and it also serves to prepare states.
:::

**Before this lesson**: [Qubit registers and the Hadamard gate](unit:spazi-complessi-e-prodotto-tensoriale-4); [Measurement along an axis](unit:qubit-3).

**After this lesson**: [The Born rule](unit:misura-e-regola-di-born-2).

**Further reading**: N. D. Mermin, *Quantum Computer Science: An Introduction*, chapter 1; N. D. Mermin, “From Cbits to Qbits: Teaching computer scientists quantum mechanics”, 2003.
