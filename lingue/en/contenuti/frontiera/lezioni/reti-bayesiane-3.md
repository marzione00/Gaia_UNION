---
unit: reti-bayesiane-3
titolo: Exact calculation and random sampling
sottotitolo: Summing in the right order, or drawing at random
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Cost of the joint table
With forty two-valued variables the full table has a trillion rows. The network tells them with a few hundred numbers. But to answer a question we still have to sum: the two phone calls have come, how probable is the intruder? Can we avoid going through all the rows?
:::

There are two roads. The first is exact: collect the common factors, as in algebra, and sum one variable at a time. The second is approximate: simulate many nights, and count.

## The idea in words {#idea}

::: idea Counting the routes
From home to school there are ten stretches in a row, and two streets for each. To count the routes you can list them all, and there are more than a thousand. Or you write at every crossing in how many ways it can be reached, and double at the next: ten calculations in all. The result is the same, because $ab+ac=a(b+c)$. Taking out a common factor turns an enormous job into a small one.
:::

The second road is that of someone who, to know how long the queue is, looks out a hundred times at different moments.

The analogy has two limits.

- The order in which we sum matters. A wrong order forces us to write enormous tables halfway.
- Looking out at random works badly for rare events: we look a thousand times and see nothing at all.

## The guided experiment {#esperimento}

::: previsione Rejection sampling
You simulate thirty thousand nights and keep only those in which **both** neighbours phoned. How many are left?
( ) About fifteen thousand.
( ) About five thousand.
(x) About seven hundred.
( ) None.
>>> esito
$723$ are left: the two calls together happen on $2.4\%$ of nights. The other twenty-nine thousand were simulated for nothing. With more clues it would be even worse.
:::

::: laboratorio indizi
{"vista":"campiona"}
---
Compare the three ways of drawing while the cases increase. Which gets close first to the exact answer, $46.57\%$?
:::

## The formalism {#formalismo}

**Eliminating a variable.** The question asks for $\sum$ of a product of tables. Every variable to be removed appears in few of them, so the others come out of the sum.

::: lettura One step of elimination
{"w":424,"h":196,"items":[{"t":"line","p":[96,90,34,40],"c":"force","w":3},{"t":"line","p":[96,90,34,140],"c":"force","w":3},{"t":"line","p":[96,90,158,90],"c":"force","w":3},{"t":"circle","vuoto":true,"p":[34,40,15],"c":"force"},{"t":"text","p":[34,46],"s":"A","size":16,"c":"ax","i":true},{"t":"circle","vuoto":true,"p":[34,140,15],"c":"force"},{"t":"text","p":[34,146],"s":"B","size":16,"c":"ax","i":true},{"t":"circle","vuoto":true,"p":[96,90,15],"c":"force2"},{"t":"text","p":[96,96],"s":"x","size":16,"c":"ax","i":true},{"t":"circle","vuoto":true,"p":[158,90,15],"c":"force"},{"t":"text","p":[158,96],"s":"C","size":16,"c":"ax","i":true},{"t":"poly","pts":[[256,40],[256,140],[380,90]],"close":true,"w":3.4,"c":"accent","parte":"g"},{"t":"circle","vuoto":true,"p":[256,40,15],"c":"force"},{"t":"text","p":[256,46],"s":"A","size":16,"c":"ax","i":true},{"t":"circle","vuoto":true,"p":[256,140,15],"c":"force"},{"t":"text","p":[256,146],"s":"B","size":16,"c":"ax","i":true},{"t":"circle","vuoto":true,"p":[318,90,15],"c":"muted"},{"t":"text","p":[318,96],"s":"x","size":16,"c":"muted","i":true},{"t":"circle","vuoto":true,"p":[380,90,15],"c":"force"},{"t":"text","p":[380,96],"s":"C","size":16,"c":"ax","i":true},{"t":"arrow","p":[188,90,226,90],"c":"ax","w":2.6},{"t":"text","p":[96,184],"s":"x appears in three tables","size":14.5,"c":"force2"},{"t":"text","p":[318,184],"s":"one new table: 8 rows","size":14.5,"c":"accent","parte":"g"}]}
---
In the drawing $x$ appears in three tables, with $A$, with $B$ and with $C$, all two-valued variables. Summing over $x$ leaves a single table.

$$\sum_x\ \prod_jf_j=\Big(\prod_{j:\,x\notin f_j}f_j\Big)\cdot\parte{g}{\sum_x\ \prod_{j:\,x\in f_j}f_j}$$

[g] new table : it depends on the other variables that appeared together with $x$; if they are $m$, two-valued, it has $2^m$ rows
:::

We repeat until the variable asked about remains. The clues are fixed before starting. At the end we divide by the sum, which is the probability of the clues.

**The cost** is decided by the largest table met. In a tree-shaped network, eliminating from the leaves, the tables stay small and the work grows like the number of nodes. In a heavily interwoven network no order avoids enormous tables: the problem in general is NP-hard.

::: definizione Sampling methods
**Rejecting.** We simulate whole cases, from parents to children, and keep those that agree with the clues.

**Weighting.** The clues are fixed instead of drawn, and every case counts for the product of the probabilities the clues would have had.

**Changing one node at a time.** We start from a case that agrees with the clues. We redraw every unknown node given all the others, going round many times. It is **Gibbs'** method.
:::

| thirty thousand draws | estimate | cases that really count |
|---|---|---|
| rejecting | $49.2\%$ | $723$ |
| weighting | $45.4\%$ | about $1258$ |
| one node at a time | $47.1\%$ | draws tied to each other |
| **exact** | $46.57\%$ | |

**How many cases are worth.** With weights $w_1,\dots,w_n$ the effective number is $\tfrac{(\sum w_i)^2}{\sum w_i^2}$. If a few cases have almost all the weight, a long simulation is worth as much as a short one.

**When to use what.** Exact, as long as the intermediate tables fit in memory. Otherwise one node at a time, starting from several different points and checking that they reach the same answer.

::: approfondimento Origin of the Monte Carlo method
At the end of the forties, at Los Alamos, Stanislaw Ulam thought of estimating the probability of winning a game of solitaire by playing many, and with John von Neumann made it a method for neutrons. They called it Monte Carlo. In $1953$ Nicholas Metropolis, Arianna and Marshall Rosenbluth, Augusta and Edward Teller showed how to explore the states of a fluid by changing one particle at a time. Thirty years later Stuart and Donald Geman brought it to images, with the name of the physicist Gibbs. In the nineties statisticians noticed it, and models considered impossible became exercises.
:::

## The proofs {#dimostrazione}

**Eliminating is lawful.** It is the distributive property: a factor that does not contain $x$ is constant in the sum over $x$, and is taken out. The product of the remaining factors with the new table has the same sum as before, with one variable fewer. $\square$

**Weighting gives the right answer.** A case with unknowns $z$ and clues $e$ comes out with probability $q(z)=\prod_{\text{unknown}}P(\cdot\mid\cdot)$ and receives weight $w(z)=\prod_{\text{clues}}P(\cdot\mid\cdot)$. The product $q(z)w(z)$ is the joint probability $P(z,e)$. So the mean of the weights tends to $P(e)$, that of the weights in the cases with $x$ true to $P(x,e)$, and the ratio to $P(x\mid e)$. $\square$

**Changing one node leaves the right distribution fixed.** If the case follows $P(z\mid e)$ and we redraw $z_i$ from $P(z_i\mid z_{-i},e)$, the pair (new $z_i$, $z_{-i}$) has probability $P(z_{-i}\mid e)P(z_i\mid z_{-i},e)=P(z\mid e)$. If moreover every case can be reached from every other, the frequencies tend to that distribution from any start. $\square$

## Worked examples {#esempi}

::: esempio Variable elimination
Intruder $L$ ($2\%$), storm $T$ ($10\%$), alarm $A$ with probability $0.002$; $0.20$; $0.95$; $0.97$ with nothing, with the storm only, with the intruder only, with both. The neighbour calls with $0.85$ if it rings and $0.03$ if it is silent; the caretaker with $0.70$ and $0.01$. Both have called. What is $P(L)$?

**The clues.** The two calls become a table on $A$: $0.595$ if it rings, $0.0003$ if it is silent.

**Out with the storm.** $P(A\mid\bar L)=0.9\cdot0.002+0.1\cdot0.2=0.0218$; $P(A\mid L)=0.9\cdot0.95+0.1\cdot0.97=0.952$.

**Out with the alarm.** Without an intruder $0.0218\cdot0.595+0.9782\cdot0.0003\approx 0.01326$; with an intruder $0.56645$.

**The answer.** $\tfrac{0.02\cdot0.56645}{0.02\cdot0.56645+0.98\cdot0.01326}=\tfrac{0.011329}{0.024328}\approx 46.6\%$.
:::

::: esempio Unfavourable elimination order
A star: a centre $C$ and twenty child nodes, all two-valued. We want the probability of one leaf. How much does it cost to remove the centre first? And the other leaves first?

**The centre first.** It appears in all the tables: the new one ties the twenty leaves, with $2^{20}\approx 10^6$ rows.

**The leaves first.** Each appears in a single table, and its sum gives $1$. Nineteen trivial steps, then the centre.

**The reading.** Same answer, a million rows against two. Finding the best order in general is hard; simple rules, such as removing whoever has fewest neighbours, almost always do well.
:::

::: esempio Effective sample size
Five cases have weights $1$, $1$, $1$, $1$, $1$. Another five have weights $0.96$, $0.01$, $0.01$, $0.01$, $0.01$. How many effective cases are there?

**The first.** $\tfrac{25}5=5$.

**The second.** $\tfrac{1}{0.9216+0.0004}\approx 1.08$.

**The reading.** The second group is a single case with four extras. It should always be printed, next to the estimate.
:::

```python Three ways of counting the nights
from random import Random

chance = Random(12)
A = {(0, 0): 0.002, (0, 1): 0.2, (1, 0): 0.95, (1, 1): 0.97}
V, C = {0: 0.03, 1: 0.85}, {0: 0.01, 1: 0.7}
yes = lambda p: int(chance.random() < p)
n = 100000

# rejecting
kept, good = 0, 0
for _ in range(n):
    l, t = yes(0.02), yes(0.1)
    a = yes(A[l, t])
    if yes(V[a]) and yes(C[a]):
        kept += 1
        good += l
print("rejecting", f"{good / kept:.3f}", kept)

# weighting
s = s2 = b = 0
for _ in range(n):
    l, t = yes(0.02), yes(0.1)
    a = yes(A[l, t])
    w = V[a] * C[a]
    s, s2, b = s + w, s2 + w * w, b + w * l
print("weighting  ", f"{b / s:.3f}", round(s * s / s2))

# one node at a time
l = t = a = 0
b = 0
for _ in range(n):
    p = [q * (A[k, t] if a else 1 - A[k, t]) for k, q in ((0, 0.98), (1, 0.02))]
    l = yes(p[1] / sum(p))
    p = [q * (A[l, k] if a else 1 - A[l, k]) for k, q in ((0, 0.9), (1, 0.1))]
    t = yes(p[1] / sum(p))
    p = [(1 - A[l, t]) * V[0] * C[0], A[l, t] * V[1] * C[1]]
    a = yes(p[1] / sum(p))
    b += l
print("one at a time", f"{b / n:.3f}")
>>> uscita
rejecting 0.479 2413
weighting   0.471 4111
one at a time 0.463
```

All three hover around $0.466$. The method that rejects uses two and a half nights out of a hundred.

## Common mistakes {#errori}

::: errore Initial samples of a chain
Changing one node at a time the first cases feel the start. If two causes almost exclude each other, the method may stay for thousands of rounds on one only. We start from several points and compare.
:::

::: errore Correlated samples counted as independent
Ten thousand cases in which each resembles the previous one are worth perhaps three hundred. The standard error calculated with ten thousand is too small.
:::

::: errore Omitted normalisation
After the elimination the two numbers obtained are $P(x,e)$ and $P(\bar x,e)$. The answer is the first divided by their sum.
:::

## Exercises {#esercizi}

::: esercizio Inference on a chain of three nodes [base]
$A\to B\to C$, with $P(A)=0.3$; $P(B\mid A)=0.8$, $P(B\mid\bar A)=0.1$; $P(C\mid B)=0.9$, $P(C\mid\bar B)=0.2$. Find $P(C)$ by eliminating $A$ and then $B$.
>>> soluzione
**Out with $A$.** $P(B)=0.24+0.07=0.31$.
---
**Out with $B$.** $0.31\cdot0.9+0.69\cdot0.2=0.417$.
:::

::: esercizio Simulations needed for a rare event [base]
The clues have probability $0.5\%$. How many simulations are needed on average, by rejecting, to have $400$ useful cases? With $400$ cases, how large is the standard error of an estimate near $0.5$?
>>> soluzione
**The simulations.** $\tfrac{400}{0.005}=80\,000$.
---
**The error.** $\sqrt{\tfrac{0.25}{400}}=2.5$ percentage points.
:::

::: esercizio Factors produced by two orders [medio]
$A\to C$, $B\to C$, $C\to D$, $C\to E$, all two-valued. We ask for $P(E)$. Which is the largest new table eliminating in the order $C,A,B,D$? And in the order $A,B,D,C$?
>>> soluzione
**$C$ first.** It appears with $A,B,D,E$: a new table of $16$ rows.
---
**$A$ first.** It appears with $B$ and $C$: $4$ rows. Then $B$: a table on $C$, $2$ rows. $D$: sums to $1$ for every $C$. Finally $C$: a table on $E$.
:::

::: esercizio Nodes irrelevant to a query [medio]
Show that a node without children, which is neither asked about nor observed, can be deleted from the network before starting. What happens if the reasoning is repeated? In the alarm network, for $P(L\mid V)$, which node is removed?
>>> soluzione
**The reason.** The node appears only in its own table, and summing over its values that table gives $1$.
---
**Repeating.** After removing it other nodes are left without children, and fall too: only the nodes asked about, those observed and their ancestors are needed.
---
**The alarm.** The caretaker $C$ is removed.
:::

::: esercizio Hardness of exact inference [avanzato]
A logical formula is an “and” of clauses, each an “or” of three variables or their negations. Build a network in which a node $S$ is “yes” exactly when the formula is satisfied, with the variables drawn from fair coins. What does $P(S)$ reveal? What follows about the difficulty of the calculation?
>>> soluzione
**The network.** One coin per variable; one node per clause, with three parents and a table of zeros and ones; then a chain of “and” nodes with two parents each, up to $S$. The nodes are few and the tables small.
---
**The meaning.** $P(S)=\tfrac{\#\text{solutions}}{2^n}$: it is positive if and only if the formula has a solution.
---
**The consequence.** A fast method for every network would quickly solve 3-SAT, which is NP-complete. Counting the solutions is even harder. The useful networks are the lightly interwoven ones.
:::

## Did you get it? {#domande}

::: domanda Correctness of elimination
Why does elimination give the same result as the full table, with less work?
( ) Because it draws at random. | That is the other road, and gives an estimate.
( ) Because it neglects the improbable combinations. | It counts them all, each once.
(x) Because it performs the same sums taking out the common factors. | $ab+ac=a(b+c)$: two products become one.
:::

::: domanda Sampling with many pieces of evidence
You have thirty clues, and together they have a probability of one in a billion. Which way of drawing is impracticable?
(x) Rejecting. | On average a billion simulations are needed to keep one.
( ) Changing one node at a time. | It starts already in agreement with the clues and stays there.
( ) Weighting. | It is possible, although the weights may become very unequal.
:::

::: domanda Lack of convergence of two chains
Two runs of Gibbs' method, from different starts, give $0.15$ and $0.82$ after ten thousand rounds. What do you do?
( ) The mean: $0.485$. | If each stayed in one zone, the mean depends on where they started.
(x) You postpone the answer, because each chain has explored only a part of the cases. | We need more rounds, moves that change several nodes together, or an exact method.
( ) You keep the second, closer to one. | No reason makes it better.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- We eliminate one variable at a time, collecting the factors that contain it.
- The cost depends on the largest table, and so on the order and on the interweaving of the network.
- When it is too much we draw: by rejecting, weighting, or changing one node at a time.
- Next to every estimate we must say how many cases really count.
:::

**Before this lesson**: [Open paths and independence](unit:reti-bayesiane-2); [The Cook-Levin theorem](unit:p-np-e-np-completezza-3).

**After this lesson**: [Hidden Markov models and causal interventions](unit:reti-bayesiane-4).

**Further reading**: D. Koller, N. Friedman, *Probabilistic Graphical Models*, 2009, chapters 9 and 12; D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms*, 2003, available online.
