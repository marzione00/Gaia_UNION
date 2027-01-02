---
unit: spazio-casualita-e-bqp-3
titolo: The hierarchy of complexity classes
sottotitolo: Which borders between problems are proved, which only suspected, and the trick for tracing one
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Effect of more time
Two teams receive the same computer. The first can use it for $n^2$ steps, the second for $n^3$. Is there a problem that the second solves and the first **never**, with no program, not even one that will be invented a hundred years from now? It seems obvious that there is. But how do you prove something about all future programs?
:::

We have gathered many classes: L, P, NP, BPP, PSPACE, EXP. We know which are inside which. A map is useful when it also says where two regions are **really** different.

## The idea in words {#idea}

::: idea Contradicting everybody, watch in hand
A contrarian wants to differ from every person on a list. He meets each one, listens to the answer and gives the opposite. To do so he needs **a little more time** than those he listens to: he must wait for them to finish. If all the others have a minute and he has two, he manages to contradict them all, and so none of them is equal to him. One more minute has created a new behaviour.
:::

It is the [diagonal](unit:indecidibilita-e-riduzioni-2) of Cantor and Turing, with a stopwatch.

The analogy has two limits.

- The contrarian separates those who have **less** of the same kind of resource. Between time and memory, or between finding and checking, the comparison is different, and the trick jams.
- The problem he builds is artificial. To attribute the same difficulty to a natural problem reductions are needed.

## The guided experiment {#esperimento}

::: previsione Proved separations
Which of these differences has been proved?
( ) $P\ne NP$.
( ) $P\ne PSPACE$.
(x) $P\ne EXP$.
( ) $NP\ne PSPACE$.
>>> esito
Only the third. Between P and EXP there are two classes, NP and PSPACE, and somewhere along the way there is a jump: but **where** it is, nobody knows. There could even be just one.
:::

::: laboratorio classi
{"vista":"mappa","classe":"NP"}
---
Touch every region and read the last line. How many of the borders drawn here are certain?
:::

## The formalism {#formalismo}

::: legge Time hierarchy
There are problems decided in time $n^3$ and by no algorithm in time $n^2$. In general, a sufficiently larger time solves new problems. In particular

$$P\subsetneq EXP.$$
:::

::: legge Space hierarchy
The same holds for space. In particular

$$L\subsetneq PSPACE.$$
:::

For memory there is also a surprise: guessing helps little.

::: legge Savitch's theorem
What a machine able to [guess](unit:macchine-di-turing-2) decides with $s\ge\log n$ cells, an ordinary machine decides with a number of cells proportional to $s^2$. So with polynomial memory guessing is useless: $NPSPACE=PSPACE$.
:::

::: lettura Going through the half-way point
{"w":446,"h":196,"items":[{"t":"line","p":[38,32,136.0,32],"c":"force","w":2.6,"parte":"r"},{"t":"line","p":[168.0,32,266,32],"c":"muted","w":2.2,"dash":[5,5]},{"t":"text","p":[24,38],"s":"a","c":"ax","size":19},{"t":"text","p":[152.0,38],"s":"m","c":"force","size":19,"parte":"m"},{"t":"text","p":[280,38],"s":"b","c":"ax","size":19},{"t":"line","p":[38,88,91.0,88],"c":"force2","w":2.6,"parte":"r"},{"t":"line","p":[123.0,88,176,88],"c":"muted","w":2.2,"dash":[5,5]},{"t":"text","p":[24,94],"s":"a","c":"ax","size":19},{"t":"text","p":[107.0,94],"s":"m′","c":"force2","size":19,"parte":"m"},{"t":"text","p":[190,94],"s":"m","c":"ax","size":19},{"t":"line","p":[38,144,64.0,144],"c":"force3","w":2.6,"parte":"r"},{"t":"line","p":[96.0,144,122,144],"c":"muted","w":2.2,"dash":[5,5]},{"t":"text","p":[24,150],"s":"a","c":"ax","size":19},{"t":"text","p":[80.0,150],"s":"m″","c":"force3","size":19,"parte":"m"},{"t":"text","p":[136,150],"s":"m′","c":"ax","size":19},{"t":"poly","pts":[[316,12],[434,12],[434,164],[316,164]],"close":true,"c":"ax","w":2},{"t":"text","p":[375,184],"s":"to remember","c":"muted","size":14},{"t":"text","p":[375,38],"s":"a, b, m","c":"force","size":17,"parte":"m"},{"t":"text","p":[375,94],"s":"a, m, m′","c":"force2","size":17,"parte":"m"},{"t":"line","p":[316,62.7,434,62.7],"c":"muted","w":1.4},{"t":"text","p":[375,150],"s":"a, m′, m″","c":"force3","size":17,"parte":"m"},{"t":"line","p":[316,113.4,434,113.4],"c":"muted","w":1.4}]}
---
$$\text{memory}(2^{k}\text{ steps})=\parte{r}{\text{memory}(2^{k-1}\text{ steps})}+\parte{m}{|m|}$$

[r] $2^{k-1}$ : the first half is checked, everything is wiped, the second is checked **in the same space**
[m] $m$ : the name of the half-way point, the only thing to remember
:::

Here is what is known, and what is still missing.

| Question | Answer |
|---|---|
| $L=PSPACE$? | no, proved |
| $P=EXP$? | no, proved |
| $PSPACE=NPSPACE$? | yes, proved |
| $P=NP$? | open; almost everybody thinks not |
| $NP=coNP$? | open; thought not |
| $P=BPP$? | open; thought **yes** |
| $P=PSPACE$? | open; thought not |
| $L=P$? | open; thought not |

::: approfondimento Relativisation
One can try to use the diagonal. In $1975$ Theodore Baker, John Gill and Robert Solovay showed why on its own it fails. They imagined giving all computers an **oracle**, that is a box that answers a certain kind of question in one step. The diagonal works identically with any oracle. And yet there is an oracle with which P and NP become equal, and another with which they become different. An argument that holds in both worlds is blind to precisely this question. Twenty years later Alexander Razborov and Steven Rudich found a second obstacle for a whole family of methods on circuits. Knowing **which roads are closed** is one of the most instructive parts of this story.
:::

## The proofs {#dimostrazione}

**$P\ne EXP$.** We build the contrarian $D$. On an input $x$ of length $n$, $D$ reads $x$ as the code of a program $M$ followed by superfluous zeros, and makes $M$ work on $x$ itself, with the [universal machine](unit:macchine-di-turing-3), for $2^n$ steps of simulation.

- If $M$ answers in time, $D$ answers the **opposite**.
- If time runs out, $D$ answers no.

$D$ takes exponential time, so its problem is in EXP. Suppose it is also in P: a program $M$ decides it in $n^k$ steps. Simulating it costs at most a polynomial, say $n^{c}$. Adding zeros to the code of $M$ we obtain an input $x$ long enough that $n^{c}<2^n$. On that input the simulation finishes, and $D$ answers the opposite of $M$. But $M$ was supposed to decide precisely the problem of $D$: contradiction. $\square$

**Teorema di Savitch.** The situations of a machine with $s$ cells are at most $2^{cs}$, and accepting means being able to go from the initial situation to one that accepts, in at most $2^{cs}$ steps. We define $\text{goes}(a,b,k)$: "from $a$ we reach $b$ in at most $2^k$ steps". For $k=0$ we look at the table. Otherwise we try all the half-way points $m$, one at a time, asking $\text{goes}(a,m,k-1)$ and then, reusing the memory, $\text{goes}(m,b,k-1)$. The depth is $cs$, and at every level we remember three situations, each about $s$ long: in all a number of cells proportional to $s^2$. $\square$

## Worked examples {#esempi}

::: esempio Separations inferred from the hierarchy
**What is known.** $L\subseteq P\subseteq NP\subseteq PSPACE$, and $L\ne PSPACE$.

**The deduction.** If the three inclusions were all equalities, we would have $L=PSPACE$, which is false. So **at least one** of the three is strict.

**What remains open.** Which one. Almost everybody's favourite candidate is: all three.
:::

::: esempio EXP-complete problem
**The question.** Is there a **natural** problem known for certain to lie outside P?

**The candidate.** Chess on an $n\times n$ board: given a position, who wins? In $1981$ Aviezri Fraenkel and David Lichtenstein proved that it is EXP-complete, that is that every problem of EXP reduces to it in polynomial time.

**The conclusion.** If it were in P, all of EXP would be in P, against the theorem. For enlarged chess, then, a polynomial method is impossible, with no need for conjectures. For the tour problem or for 3-SAT nobody yet knows how to write such a sentence.
:::

::: esempio Reachability in little space
**The problem.** In a directed graph with a million nodes, can we go from $a$ to $b$?

**With breadth-first search.** We mark the nodes already seen: a million bits, and a few seconds.

**With Savitch.** Twenty levels, and in each three nodes of $20$ bits: $1200$ bits. The time, however, can go up to about $(2\cdot10^6)^{20}$ steps: the memory is paid for very dearly.
:::

The program compares the two methods on small graphs and counts the calls.

```python Less memory, more time
import random

def search(A, a, b):
    seen, queue = {a}, [a]
    for v in queue:
        for w in A[v] - seen:
            seen.add(w)
            queue.append(w)
    return b in seen

def goes(A, a, b, k):
    """From a do we reach b in at most 2 to the k steps?"""
    global calls
    calls += 1
    if a == b or b in A[a]:
        return True
    return k > 0 and any(goes(A, a, m, k - 1) and goes(A, m, b, k - 1) for m in range(len(A)))

random.seed(1970)
print("nodes agreements calls at most")
for n, k in ((4, 2), (8, 3), (16, 4)):
    agree = worst = 0
    for _ in range(20):
        A = [{w for w in range(n) if w != v and random.random() < 1.2 / n} for v in range(n)]
        calls = 0
        agree += goes(A, 0, n - 1, k) == search(A, 0, n - 1)
        worst = max(worst, calls)
    print(f"{n:4}{agree:6} of 20{worst:14}")
print()
for e in (4, 10, 20, 30):
    print(f"2^{e:<3}nodes: {2**e:>12} bits with search, {3 * e * e:>5} with Savitch")
>>> uscita
nodes agreements calls at most
   4    20 of 20            34
   8    20 of 20           808
  16    20 of 20         87659

2^4  nodes:           16 bits with search,    48 with Savitch
2^10 nodes:         1024 bits with search,   300 with Savitch
2^20 nodes:      1048576 bits with search,  1200 with Savitch
2^30 nodes:   1073741824 bits with search,  2700 with Savitch
```

With sixteen nodes the method of Savitch even asks for more memory than the search. The advantage comes with large numbers, and it is a difference of **growth**.

## Common mistakes {#errori}

::: errore Inclusion read as strict inclusion
$P\subseteq NP$ is an easy theorem, and leaves open the possibility that they are equal. The difference is written $\subsetneq$, and for many borders of the map nobody knows how to put it there.
:::

::: errore Savitch's theorem applied to time
The theorem says that guessing saves little **memory**. The second half of the road reuses the cells of the first; for time this is impossible, and in fact the time of the method explodes.
:::

::: errore Separation of P and NP inferred from EXP
The jump between P and EXP could lie entirely between NP and PSPACE, or between PSPACE and EXP. Knowing that a staircase goes up does not say which step is high.
:::

## Exercises {#esercizi}

::: esercizio Consequences of $P=PSPACE$ [base]
Suppose that tomorrow $P=PSPACE$ is proved. Which other classes coincide with P? Which difference remains certain?
>>> soluzione
**They coincide.** NP, BPP and coNP lie between P and PSPACE, so they would all be equal to P.
---
**What remains certain.** $P\ne EXP$, hence also $PSPACE\ne EXP$. And $L\ne PSPACE$ would give $L\ne P$.
:::

::: esercizio Comparison of polynomial and exponential [base]
Find the smallest $n_0$ such that $n^{10}<2^n$ for every $n\ge n_0$. Hint: compare $10\log_2n$ with $n$.
>>> soluzione
**The condition.** $10\log_2 n<n$.
---
**The trials.** For $n=58$: $58.58>58$. For $n=59$: $58.83<59$. From there on $n$ grows faster than $10\log_2n$: $n_0=59$.
:::

::: esercizio Execution of Savitch's method [medio]
In the graph $1\to2\to3\to4\to5$ compute $\text{goes}(1,5,2)$. Which half-way points succeed at every level? How many situations are remembered at the worst moment?
>>> soluzione
**First level.** We need $\text{goes}(1,m,1)$ and $\text{goes}(m,5,1)$, that is at most two steps on each side: only $m=3$.
---
**Second level.** For $1\to3$ the middle is $2$. For $3\to5$ it is $4$.
---
**The memory.** Three open levels ($k=2,1,0$): at most $(1,5)$ with $m=3$, then a pair with its $m$, then the last pair. Never both halves together.
:::

::: esercizio Relation between NP and coNP [medio]
coNP gathers the problems in which it is the **no** that has a short certificate. Prove that, if $NP\ne coNP$, then $P\ne NP$.
>>> soluzione
**P is symmetric.** If an algorithm decides a problem, swapping the two answers it decides the opposite problem, in the same time.
---
**The converse.** If $P=NP$, NP too would be symmetric, that is $NP=coNP$. Read backwards, it is the claim. $\square$
:::

::: esercizio Padding argument [avanzato]
Let NEXP be the class with certificates and checking in time $2^{n^c}$. Prove that, if $P=NP$, then $EXP=NEXP$. Hint: add $2^{n^c}$ zeros to the input.
>>> soluzione
**The padded input.** Let $A\in NEXP$ with time $2^{n^c}$, and $A'$ the set of the words "$x$ followed by $2^{\lvert x\rvert^c}$ zeros" with $x\in A$. With respect to the new length $N>2^{n^c}$, the check of $A$ is polynomial: $A'\in NP$.
---
**The hypothesis.** $A'\in P$: it is decided in $N^k$ steps.
---
**The return.** To decide whether $x\in A$ we write the zeros and use that algorithm: at most $2^{c'n^{c}}$ steps, an exponential time. So $A\in EXP$. Equalities go upwards, differences go downwards. $\square$
:::

## Did you get it? {#domande}

::: domanda Cost of the diagonal simulation
In the proof of $P\ne EXP$, why does $D$ need a time larger than that of the programs it contradicts?
( ) Because it must try all the certificates. | There are no certificates here.
(x) Because it must simulate them to the end before answering the opposite. | If time runs out first, the contradiction is lost.
( ) Because its code is longer. | The length of the code matters little.
:::

::: domanda Consequences of the separation of P and EXP
From $P\ne EXP$ and the inclusions it follows that
( ) $PSPACE\ne EXP$. | It is possible, and remains to be proved.
(x) at least one of $P\subseteq NP$, $NP\subseteq PSPACE$, $PSPACE\subseteq EXP$ is strict. | Otherwise P and EXP would coincide.
( ) $P\ne NP$. | The jump could be higher up.
:::

::: domanda Memory saving in Savitch's method
Why does Savitch's method use little memory?
(x) Because the two halves of the path are checked one after the other, in the same cells. | At every level only the half-way point is added.
( ) Because it marks the nodes already visited. | Marking them would cost one bit per node.
( ) Because it finds the right half-way point at once. | It tries them all: this is why it is slow.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With much more time, or much more memory, new problems are solved: a diagonal with a stopwatch proves it.
- $P\ne EXP$ and $L\ne PSPACE$ are theorems. Almost all the other borders are conjectures.
- For memory guessing gains at most a square.
- The diagonal on its own is unable to separate P from NP.
:::

**Before this lesson**: [Probabilistic algorithms and the class BPP](unit:spazio-casualita-e-bqp-2), [The diagonal argument and incompleteness](unit:indecidibilita-e-riduzioni-2).

**After this lesson**: [The class BQP](unit:spazio-casualita-e-bqp-4).

**Further reading**: J. Hartmanis, R. E. Stearns, *On the Computational Complexity of Algorithms*, 1965; W. J. Savitch, *Relationships between Nondeterministic and Deterministic Tape Complexities*, 1970.
