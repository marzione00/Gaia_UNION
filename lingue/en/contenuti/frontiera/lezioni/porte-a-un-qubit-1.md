---
unit: porte-a-un-qubit-1
titolo: The square root of NOT
sottotitolo: Operations that can be undone, on a bit and on a qubit
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Square root of negation
Look for an operation on a single bit that, done once, does something, and that done twice in a row does exactly NOT: $0$ becomes $1$ and $1$ becomes $0$. How many do you find?
:::

The functions from one bit to one bit are four, and all of them can be tried in a minute. None works. Not even some help from chance is enough: whoever tosses a coin at the first step has lost the bit, and at the second step no rule gives it back.

On a qubit that operation exists, it is built in the laboratory, and it is one of the basic instructions of many quantum computers. It is called the **square root of NOT**. To understand why it exists is to understand what a gate can do.

## The idea in words {#idea}

::: idea Half a turn in two stages
A switch has two positions, and between them there is nothing. A knob turns. If going from $0$ to $1$ means turning it by half a turn, then it can first be turned by a quarter, stopped, and then by another quarter. The gates of a qubit are **turns**: every turn can be done by halves, in three parts, in a thousand parts.
:::

The states of a qubit are the points of a sphere, with $\ket0$ at the north pole and $\ket1$ at the south pole. A gate takes the whole sphere and turns it about an axis, without deforming it. NOT, here called $X$, is half a turn about the horizontal axis $x$.

The analogy has two limits.

- A knob can be looked at, and one sees how far it has got. Reading a qubit halfway through the turn takes it to one of the two poles, at random.
- A knob turns about its pin. A sphere has infinitely many axes, and each gives different gates.

## The guided experiment {#esperimento}

In the laboratory the gate is $\sqrt X$, a quarter turn about $x$. The start is $\ket0$.

::: previsione Composition of two roots
After the first $\sqrt X$ a reading would give $0$ or $1$ with probability $\tfrac12$. The second $\sqrt X$ is applied without reading. What is found now?
( ) Still half and half: chance adds to chance.
( ) $0$ three times out of four.
(x) $1$, always.
( ) $0$, always: the second undoes the first.
>>> esito
The point went down from the north pole to the equator, and the second quarter turn takes it to the south pole. To undo the first a quarter turn the opposite way would be needed. What looked like chance halfway was a definite state, which a reading would have destroyed.
:::

::: laboratorio giri
{"vista":"porta","porta":"SX","stato":[0,0]}
---
Apply the gate twice, then twice more: after how many are you back at the start? Start again and alternate $\sqrt X$ and $Z$: does the path change? Finally try $H$ twice.
:::

Four quarter turns lead back to the starting point. With $Z$ in between the count changes, because the sphere turns first about one axis and then about another. A row of gates is a row of turns, and the order matters.

## The formalism {#formalismo}

Let us start from the bit. The four functions fall into two groups.

| Function | $0\to$ | $1\to$ | Can it be undone? |
|---|---|---|---|
| nothing | $0$ | $1$ | yes |
| NOT | $1$ | $0$ | yes |
| write $0$ | $0$ | $0$ | no |
| write $1$ | $1$ | $1$ | no |

The last two erase: whoever sees the result does not know where one started from. A quantum computer, as long as it computes, uses only operations that can be undone, called **reversible**. On a bit two are left.

::: definizione One-qubit gate
A **gate** $U$ turns every state into a state, and obeys three conditions. It is **linear**: $U(\alpha\ket0+\beta\ket1)=\alpha\,U\ket0+\beta\,U\ket1$. It preserves the length of vectors, and so the total of probabilities. It can be undone: there is a gate $U^\dagger$ such that $U^\dagger U=I$.
:::

Linearity has a practical consequence: it is enough to know where $\ket0$ and $\ket1$ go to know where every other state goes. The two answers, written as columns, form the matrix of the gate.

::: lettura The columns say where one arrives
{"w":420,"h":222,"items":[{"t":"arrow","p":[84,60,294,60],"c":"force","w":2.6,"parte":"u"},{"t":"arrow","p":[84,60,294,188],"c":"force","w":2.6,"parte":"u"},{"t":"arrow","p":[84,188,294,60],"c":"accent","w":2.6,"parte":"d"},{"t":"arrow","p":[84,188,294,188],"c":"accent","w":2.6,"parte":"d"},{"t":"text","p":[180,50],"s":"(1+i)/2","size":14.5,"c":"force","parte":"u"},{"t":"text","p":[114,117],"s":"(1−i)/2","size":14.5,"c":"force","parte":"u"},{"t":"text","p":[114,143],"s":"(1−i)/2","size":14.5,"c":"accent","parte":"d"},{"t":"text","p":[180,210],"s":"(1+i)/2","size":14.5,"c":"accent","parte":"d"},{"t":"text","p":[58,66],"s":"|0⟩","size":21,"c":"force","parte":"u"},{"t":"text","p":[58,194],"s":"|1⟩","size":21,"c":"accent","parte":"d"},{"t":"text","p":[58,22],"s":"start","size":14,"c":"muted"},{"t":"text","p":[322,22],"s":"arrival","size":14,"c":"muted"},{"t":"text","p":[322,66],"s":"|0⟩","size":21,"c":"ax"},{"t":"text","p":[388,66],"s":"50%","size":15,"c":"force2","parte":"q"},{"t":"text","p":[322,194],"s":"|1⟩","size":21,"c":"ax"},{"t":"text","p":[388,194],"s":"50%","size":15,"c":"force2","parte":"q"}]}
---
$$\sqrt X=\frac12\begin{pmatrix}\parte{u}{1+i}&\parte{d}{1-i}\\\parte{u}{1-i}&\parte{d}{1+i}\end{pmatrix}$$

[u] $\sqrt X\ket0$ : the first column, that is the state reached by whoever started from $\ket0$
[d] $\sqrt X\ket1$ : the second column, for whoever started from $\ket1$
[q] $\tfrac12$ : every number of the matrix has modulus $\tfrac1{\sqrt2}$, so every reading is half and half
:::

Multiplying the matrix by itself gives $\begin{pmatrix}0&1\\1&0\end{pmatrix}=X$. For example, the first number is $\tfrac14\bigl[(1+i)^2+(1-i)^2\bigr]=\tfrac14(2i-2i)=0$. The two paths that lead back to $\ket0$ have opposite amplitudes and cancel. It is the interference of the [double slit](unit:doppia-fenditura-e-ampiezze-2), inside a gate.

Here are the gates met most often, read as turns of the [sphere](unit:qubit-2).

| Gate | Axis | Angle | Twice in a row |
|---|---|---|---|
| $X$ | $x$ | $180°$ | nothing |
| $\sqrt X$ | $x$ | $90°$ | $X$ |
| $Z$ | $z$ | $180°$ | nothing |
| $S$ | $z$ | $90°$ | $Z$ |
| $T$ | $z$ | $45°$ | $S$ |
| $H$ | between $x$ and $z$ | $180°$ | nothing |

$S$ is a square root of $Z$, and $T$ a square root of $S$. On the classical bit these gates look useless: they leave $0$ and $1$ where they are. On the equator they move every point, and that is where their effect comes from.

::: approfondimento Set of native gates
A machine offers a few real gates, and the others are obtained by composing them. In many processors with superconducting circuits the one-qubit gates are $\sqrt X$, $X$ and the turns about $z$ by any angle. $\sqrt X$ is a microwave pulse of a certain duration and height; $X$ is the same pulse, twice as high. Why these three are enough is explained in the [third lesson](unit:porte-a-un-qubit-3).
:::

## The proofs {#dimostrazione}

**On a bit the square root of NOT is missing, even with the help of chance.** A machine that uses coins is described by two numbers: $a$, the probability of leaving $0$ at $0$, and $b$, the probability of leaving $1$ at $1$. Its table is

$$M=\begin{pmatrix}a&1-b\\1-a&b\end{pmatrix}.$$

After two steps whoever starts from $0$ is in $0$ with probability $a^2+(1-b)(1-a)$. These are two terms that are positive or zero, and their sum must be zero. The first gives $a=0$, the second then becomes $1-b=0$, that is $b=1$. With these values the machine takes everything to $1$ and stays there: whoever starts from $1$ is still in $1$. So $M^2$ differs from NOT. $\square$

**Where the proof gives way for a qubit.** The same calculation with amplitudes gives $u_{00}^2+u_{01}u_{10}=0$. Amplitudes have a sign, indeed a phase, and the sum can vanish without the terms vanishing. Chance has only positive probabilities, and for this reason it can add up and never cancel.

**Every gate has a square root.** A gate is a turn by a certain angle about an axis. The turn by half the angle about the same axis, repeated twice, gives the gate. The same holds for a third of the angle, and for any other part. $\square$

## Worked examples {#esempi}

::: esempio Intermediate state and phases
Compute the state $\sqrt X\ket0$, the probabilities of a reading and the point of the sphere.

**The column.** $\sqrt X\ket0=\tfrac{1+i}2\ket0+\tfrac{1-i}2\ket1$.

**The probabilities.** $\bigl|\tfrac{1+i}2\bigr|^2=\tfrac{1+1}4=\tfrac12$, and the same for the other.

**The point.** The phase of $1+i$ is $45°$, that of $1-i$ is $-45°$. The relative phase is $-90°$: the state is $\ket{-i}$, on the equator on the side opposite to $\ket i$.

**The reading.** A state with both probabilities equal to $\tfrac12$ still has a definite position. The second gate starts from that position.
:::

::: esempio Comparison with a random process
Two laboratories work on a bit at $0$. The first applies $\sqrt X$ twice. The second, twice, tosses a coin and writes the outcome in place of the bit. Compare the readings.

**After one step.** Both find $1$ in $50\%$ of cases. From these data nobody can tell them apart.

**After two steps.** The first finds $1$ in $100\%$ of cases, the second still in $50\%$.

**The reading.** To tell a gate from a coin a second step is needed. A statistic gathered in a single position leaves unknown what happened before.
:::

::: esempio Conjugation of $X$ by $H$
We apply $H$, then $X$, then $H$ again. Which gate do we get?

**With the sphere.** $H$ is half a turn about the direction halfway between $x$ and $z$, and it swaps these two axes. The turn about $x$, seen after the swap, is a turn about $z$.

**With matrices.** $\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.

**The reading.** $HXH=Z$, and in the same way $HZH=X$. Whoever has $H$ and just one of the two also has the other.
:::

```python A gate and a coin, step by step
root = [[(1 + 1j) / 2, (1 - 1j) / 2], [(1 - 1j) / 2, (1 + 1j) / 2]]
coin = [[0.5, 0.5], [0.5, 0.5]]

def apply(m, v):
    return [m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]]

state, shares = [1, 0], [1, 0]
print("steps   gate    coin")
for k in range(5):
    print(f"{k:5} {abs(state[1]) ** 2:6.2f} {shares[1]:7.2f}")
    state = apply(root, state)
    shares = apply(coin, shares)
>>> uscita
steps   gate    coin
    0   0.00    0.00
    1   0.50    0.50
    2   1.00    0.50
    3   0.50    0.50
    4   0.00    0.50
```

The column “gate” is the probability of reading $1$: it rises, reaches $1$, comes down again. The column “coin” stops halfway for ever. The program uses the same function for both; what changes is what gets multiplied, amplitudes on one side and probabilities on the other.

## Common mistakes {#errori}

::: errore Root of $X$ mistaken for randomness
After one $\sqrt X$ the reading is random, and it comes naturally to say that the gate has made the bit random. If that were so the second gate would find a bit already drawn by lot, and the result would stay random. Chance enters with the reading.
:::

::: errore Reset sought among the gates
Taking any state to $\ket0$ erases the start, and no turn can do it: two different points of the sphere stay different. Machines reset a qubit by measuring it, and turning it if the outcome is $1$.
:::

::: errore Phase gates believed useless
Whoever tries $Z$ on $\ket0$ and on $\ket1$ concludes that it does nothing visible. On $\ket+$ the same gate produces $\ket-$, which is the opposite state. A gate is judged on the whole sphere.
:::

## Exercises {#esercizi}

::: esercizio Reversible functions on two bits [base]
A function turns two bits into two bits. How many functions of this kind are there? How many can be undone?
>>> soluzione
**All of them.** The starting configurations are $4$, and for each the arrival is chosen among $4$: $4^4=256$.
---
**The reversible ones.** Two different starts must arrive at different places: this is reordering four objects, and the ways are $4!=24$.
:::

::: esercizio Three consecutive roots [base]
We apply $\sqrt X$ three times to $\ket0$. What is the probability of reading $1$? How many more times must it be applied to return to $\ket0$?
>>> soluzione
**The point.** Three quarters of a turn: the point is on the equator again, and the probability is $\tfrac12$.
---
**The return.** A quarter turn is missing: just once. So three applications of $\sqrt X$ undo one $\sqrt X$.
:::

::: esercizio Cube root of negation [medio]
Build a gate that, applied three times, gives $X$. Starting from $\ket0$, what is the probability of reading $1$ after one, two and three applications?
>>> soluzione
**The gate.** A turn of $60°$ about $x$.
---
**The probabilities.** After a turn by an angle $\theta$ from the north pole the probability of reading $1$ is $\sin^2\tfrac\theta2$. With $60°$, $120°$ and $180°$ we get $25\%$, $75\%$ and $100\%$.
---
**The remark.** The probability grows irregularly, the angle uniformly. Whoever looks only at probabilities misses the regularity of the motion.
:::

::: esercizio Discrimination between $Z$ and the identity [medio]
A box contains $Z$, or the gate that does nothing. You may use the box just once, and put other gates before and after. How do you find out with certainty what it contains?
>>> soluzione
**The idea.** On $\ket0$ and $\ket1$ the two gates behave in the same way. A state of the equator is needed.
---
**The circuit.** $H$, the box, $H$, and then we read. If the box does nothing we have $HH=I$, and we read $0$. If it contains $Z$ we have $HZH=X$, and we read $1$.
:::

::: esercizio Number of roots of $X$ [avanzato]
Gates are turns of the sphere, and the common phase does not matter. How many turns, repeated twice, give half a turn about $x$? And how many, repeated twice, put everything back in its place?
>>> soluzione
**The axis.** A repeated turn keeps its own axis. If the double turns about $x$, the original turn is about $x$ too.
---
**The angle.** Twice the angle must be $180°$, or $180°+360°$. The angles are $90°$ and $270°$, that is a quarter turn in the two directions: two square roots.
---
**The second case.** Twice the angle must be $360°$: every half turn works, about any axis. They are infinitely many, and among them are $X$, $Z$ and $H$.
:::

## Did you get it? {#domande}

::: domanda Order of the root of $X$
We apply $\sqrt X$ four times in a row to $\ket1$, without reading in between. What does the final reading give?
(x) $1$, always. | Four quarter turns put every point back in its place.
( ) $0$ or $1$ with equal probabilities. | This happens after an odd number of gates.
( ) $0$, always. | Half a turn would be needed, that is two gates or six.
:::

::: domanda Non-unitary operations
Which of these operations cannot be a gate?
(x) The one that takes both $\ket0$ and $\ket1$ to $\ket+$. | Two opposite states would end at the same point, and no turn does that.
( ) The one that turns the sphere by an angle of $1°$ about $z$. | A small turn is a gate like the others.
( ) The one that swaps $\ket+$ and $\ket-$ and leaves $\ket0$ fixed. | It is $Z$, half a turn about the vertical axis.
:::

::: domanda Complex amplitudes and roots of gates
What allows $\sqrt X$ to exist on a qubit, when no machine with coins can imitate it?
( ) The qubit is faster than the coin. | The running time plays no part in the argument.
(x) The amplitudes of two paths can have opposite signs and cancel. | Probabilities are positive, and when added they only grow.
( ) The qubit contains both $0$ and $1$ with their probabilities. | A covered coin has two probabilities too, and the square root is missing.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- As long as it computes, a quantum computer uses operations that can be undone.
- A one-qubit gate is a turn of the sphere: it has an axis and an angle.
- The matrix of a gate has as columns the states where $\ket0$ and $\ket1$ end up.
- Every turn can be divided: $\sqrt X$ twice makes $X$, $T$ twice makes $S$, $S$ twice makes $Z$.
- Probabilities only add up. Amplitudes can also cancel, and this is the difference.
:::

**Before this lesson**: [The Bloch sphere](unit:qubit-2); [The measurement gate](unit:misura-e-regola-di-born-1), for the difference between gates and measurements.

**After this lesson**: [Gates as rotations of the sphere](unit:porte-a-un-qubit-2).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, sections 1.3 and 1.6; D. Deutsch, A. Ekert, R. Lupacchini, “Machines, Logic and Quantum Physics”, 2000.
