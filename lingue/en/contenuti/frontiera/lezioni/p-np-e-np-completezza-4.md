---
unit: p-np-e-np-completezza-4
titolo: Strategies for intractable problems
sottotitolo: Your computer solves NP-complete problems with thousands of variables every day: here is how it manages
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Dependency resolution of a program
You press "install". The program wants library A from version $2$ upwards, A wants B below $5$, another program already present wants B at least $4$, and so on for thousands of pieces. Finding versions that all agree is an **NP-complete** problem. And yet after a second it is done. Where has the difficulty gone?
:::

"NP-complete" speaks of a method that is at once **exact**, **fast** and valid for **every** input. It is enough to give up one of the three words, and many roads open.

## The idea in words {#idea}

::: idea Knots in the earphones
A nasty sailor can tie with a wire a knot that takes an afternoon to undo. The earphones you pull out of your pocket come undone in a minute. Saying "undoing knots is hard" describes the **worst** knot, prepared on purpose. The knots that happen have a structure: few crossings, free ends, stretches already straight. Whoever undoes them well learns to recognise it.
:::

The analogy has two limits.

- Terrible knots happen even without nasty sailors: among problems taken at random there is a narrow band in which almost all are laborious.
- Whoever undoes a wire sees the whole tangle. A program sees the constraints one at a time, and must discover the structure by searching.

## The guided experiment {#esperimento}

::: previsione Phase transition of 3-SAT
We take random formulas with $20$ variables and three literals per clause, and increase the number of clauses. When does the search meet the most dead ends?
( ) With very few clauses.
( ) With very many clauses.
(x) In between, where half the formulas have a solution.
( ) It is always the same.
>>> esito
With few clauses solutions are very many, and one is found at once. With many, every attempt soon runs into a contradiction, and the answer "no" comes quickly. In between solutions are few or none, and the wrong branches look good for a long time.
:::

::: laboratorio certificati
{"vista":"soglia","variabili":20,"prove":40,"rapporto":4.3}
---
Move the number of clauses per variable and watch the two curves. Then take the variables from $8$ to $30$: what happens to the descent of the first curve? And to the height of the second?
:::

With more variables the descent becomes steep. For very large formulas it becomes almost a step, around $4.27$ clauses per variable: like water freezing, a small shift changes everything.

## The formalism {#formalismo}

| What is given up | What is obtained | Example |
|---|---|---|
| guaranteed speed | the exact answer, often soon | programs for SAT |
| exactness | a close answer, with a guarantee | [twice the optimum](unit:progettazione-di-algoritmi-4) |
| every input | exactness and speed on a family | trees, 2-SAT |
| the size of **one** number | exactness and speed if that number is small | cover with $k$ nodes |

The last row deserves a definition.

::: definizione Fixed-parameter tractable
A problem with a parameter $k$ is **fixed-parameter tractable** if it is solved in time $f(k)\cdot n^c$, with $c$ independent of $k$. The explosion stays shut inside $f(k)$.
:::

::: legge Fixed-parameter vertex cover
In a graph with $m$ edges we decide whether there is a [cover](unit:p-np-e-np-completezza-2) with at most $k$ nodes in a number of steps proportional to $2^k\,m$.
:::

::: lettura One edge, two possibilities
{"w":464,"h":190,"items":[{"t":"line","p":[213.8,40.8,134.2,85.2],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[238.2,40.8,317.8,85.2],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[112.5,102.2,77.5,139.8],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[131.5,102.2,166.5,139.8],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[320.5,102.2,285.5,139.8],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[339.5,102.2,374.5,139.8],"c":"force2","w":2.4,"parte":"r"},{"t":"circle","p":[226,34,9],"c":"force","fill":"force","parte":"m"},{"t":"circle","p":[122,92,9],"c":"force","fill":"force","parte":"m"},{"t":"circle","p":[330,92,9],"c":"force","fill":"force","parte":"m"},{"t":"circle","p":[68,150,9],"c":"muted","fill":"muted","parte":"m"},{"t":"circle","p":[176,150,9],"c":"force3","fill":"force3","parte":"m"},{"t":"circle","p":[276,150,9],"c":"muted","fill":"muted","parte":"m"},{"t":"circle","p":[384,150,9],"c":"muted","fill":"muted","parte":"m"},{"t":"text","p":[158,58],"s":"take a","c":"force2","size":15,"a":"end","parte":"r"},{"t":"text","p":[296,58],"s":"take b","c":"force2","size":15,"a":"start","parte":"r"},{"t":"text","p":[82,122],"s":"c","c":"force2","size":15,"a":"end","parte":"r"},{"t":"text","p":[164,122],"s":"d","c":"force2","size":15,"a":"start","parte":"r"},{"t":"text","p":[290,122],"s":"c","c":"force2","size":15,"a":"end","parte":"r"},{"t":"text","p":[374,122],"s":"d","c":"force2","size":15,"a":"start","parte":"r"},{"t":"text","p":[226,18],"s":"edge ab uncovered","c":"force","size":14,"parte":"m"},{"t":"text","p":[176,178],"s":"all covered","c":"force3","size":14},{"t":"arrow","p":[430,34,430,150],"c":"force4","w":2.4,"parte":"k"},{"t":"text","p":[446,98],"s":"k","c":"force4","size":18,"parte":"k"}]}
---
$$\text{steps}\;\approx\;\parte{r}{2}^{\parte{k}{k}}\cdot\parte{m}{m}$$

[r] $2$ : of every edge we must take one end or the other
[k] $k$ : after $k$ nodes taken we stop: the depth of the tree
[m] $m$ : at every fork we look for an edge still uncovered
:::

::: legge Mean number of solutions
In a random formula with $n$ variables and $m$ clauses of three literals, the mean number of solutions is $2^n\left(\tfrac78\right)^m$. If $\tfrac mn>5.2$, as $n$ grows the probability that a solution exists tends to zero.
:::

::: approfondimento Pythagorean triples and SAT solvers
Can the integers be coloured with two colours so that no triple like $3,4,5$, with $a^2+b^2=c^2$, is of a single colour? In $2016$ Marijn Heule, Oliver Kullmann and Victor Marek translated the question into a formula and handed it to a program for SAT, for two days, on eight hundred processors. Up to $7824$ a colouring exists. With $7825$ it is impossible, and the proof of that "no" took up two hundred terabytes, checked by a second program. The secret of these programs, since the nineteen-nineties, is **learning from mistakes**: faced with a dead end they derive a new clause that explains the reason for it, and never enter that dead end again.
:::

## The proofs {#dimostrazione}

**Fixed-parameter vertex cover.** If all the edges are covered, the answer is yes. Otherwise take an uncovered edge $ab$: every cover contains $a$ or $b$. If there are nodes left to spend, we try with $a$ in the cover and then with $b$, each time with one node fewer available; if they have run out, the branch fails. The tree of trials has two branches per fork and depth at most $k$, hence at most $2^{k+1}$ nodes, and in each we run through the $m$ edges. $\square$

**Mean number of solutions.** Fix a choice of the values. A random clause with three different variables is false only if all three signs are wrong, with probability $\tfrac18$. The $m$ clauses are independent, so the choice satisfies them all with probability $\left(\tfrac78\right)^m$. The choices are $2^n$, and by the [linearity of the mean](unit:variabili-discrete-2) the mean number of solutions is

$$2^n\left(\tfrac78\right)^m=\left(2\left(\tfrac78\right)^{m/n}\right)^{n}.$$

The probability that there is at least one is at most this mean. The bracket is less than $1$ when $\tfrac mn>\frac{\log2}{\log(8/7)}\approx5.19$, and then the power tends to zero. $\square$

**And the true threshold?** Experiments put it at $4.27$, lower down. Between $4.27$ and $5.19$ the mean is large, because a few lucky formulas have a huge number of solutions, and all the others none.

## Worked examples {#esempi}

::: esempio Bounded search tree
A museum with $200$ rooms and $300$ corridors wants to know whether $12$ cameras are enough.

**Exhaustively.** The groups of $12$ rooms are $\binom{200}{12}\approx6.1\cdot10^{18}$: at a billion per second, almost two centuries.

**One edge at a time.** At most $2^{13}=8192$ nodes of the tree, times $300$ edges: two and a half million operations, a few thousandths of a second.

**What has changed.** The problem is still NP-complete. The number that matters, $k$, is small.
:::

The program hides a cover of $k$ nodes in a growing graph. First it finds it again, then it asks the more laborious question: are $k-1$ enough? The answer is no, and to be certain of it the **whole** tree must be walked.

```python The explosion shut inside k
import random
from math import comb

def cover(edges, k):
    """A cover with at most k nodes, or None. Counts the calls."""
    global calls
    calls += 1
    if not edges:
        return set()
    if k == 0:
        return None
    for v in edges[0]:
        rest = cover([e for e in edges if v not in e], k - 1)
        if rest is not None:
            return rest | {v}
    return None

random.seed(7825)
calls = 0
print("  n  k-1     calls  exhaustive")
for n, k in ((30, 6), (60, 6), (120, 6), (240, 6), (60, 8), (60, 10), (60, 12)):
    hidden = random.sample(range(n), k)
    edges = {tuple(sorted((random.choice(hidden), v))) for v in range(n) for _ in range(2)}
    edges = sorted((a, b) for a, b in edges if a != b)
    random.shuffle(edges)
    found = cover(edges, k)
    assert all(a in found or b in found for a, b in edges)
    calls = 0
    assert cover(edges, k - 1) is None
    print(f"{n:3}{k - 1:5}{calls:10}{comb(n, k - 1):12.1e}")
>>> uscita
  n  k-1     calls  exhaustive
 30    5        63     1.4e+05
 60    5        63     5.5e+06
120    5        63     1.9e+08
240    5        63     6.4e+09
 60    7       255     3.9e+08
 60    9      1023     1.5e+10
 60   11      4095     3.4e+11
```

In the first four rows the graph becomes eight times larger and the calls are always $63=2^6-1$: the whole tree of depth $5$. In the last three $k$ grows, and with every extra node the work doubles.

## Common mistakes {#errori}

::: errore Giving up in the face of NP-completeness
It is a statement about the worst case, as $n$ grows without limit. With $n=30$ we try everything; with $n=10\,000$ and a good structure it is often solved all the same. Before giving up we look at the real data.
:::

::: errore Heuristic mistaken for a guarantee
A method that has given good answers so far is a **heuristic**: it can fail tomorrow. An approximation algorithm carries with it a proof that the failure is limited. In a technical report the difference must be written down.
:::

::: errore Cryptography based on an NP-complete problem
Cryptography needs the cases **drawn at random** when a key is created to be hard. Many NP-complete problems have easy typical cases, and the first systems based on the knapsack were broken within a few years.
:::

## Exercises {#esercizi}

::: esercizio Choice of the strategy [base]
What would you recommend? (a) Assigning $9$ shifts once a year. (b) Deciding every morning the tour of $400$ deliveries. (c) Inviting as many employees as possible to a dinner, without a boss and a direct subordinate being there together.
>>> soluzione
**(a)** Try everything: $9!=362\,880$ orders, less than a second.
---
**(b)** An approximation or a heuristic: a good tour is needed soon, and the exact optimum is worth little more.
---
**(c)** The structure: the relations between bosses and subordinates form a tree, and on trees the independent set is easy (exercise $3$).
:::

::: esercizio Exponential in the parameter and in the size [base]
A network has $n=1000$ nodes and $m=1000$ edges, and we look for a cover with $k=20$ nodes. At a billion operations per second, how long does the algorithm with $2^k\,m$ steps take? And trying all the groups, which are $3.4\cdot10^{41}$?
>>> soluzione
**With the parameter.** $2^{20}\cdot1000\approx1.05\cdot10^9$: one second.
---
**Exhaustively.** Counting one operation per group, $3.4\cdot10^{32}$ seconds, about $10^{25}$ years.
:::

::: esercizio Independent set in a tree [medio]
In a tree, for every node $v$ let $s(v)$ be the largest number of guests in the subtree of $v$ if $v$ comes, and $a(v)$ if $v$ stays at home. Write the two rules and solve for a boss with two subordinates, each with three subordinates.
>>> soluzione
**The rules.** If $v$ comes, the children stay at home: $s(v)=1+\sum a(f)$. If $v$ is absent, each can do what is best: $a(v)=\sum\max(s(f),a(f))$.
---
**The leaves.** $s=1$, $a=0$. **The subordinates.** $s=1+0=1$, $a=3$.
---
**The boss.** $s=1+3+3=7$, $a=3+3=6$. We invite the boss and the six at the bottom: seven people. The work is proportional to the number of nodes.
:::

::: esercizio Forced nodes and kernelisation [medio]
You are looking for a cover with at most $k$ nodes. Prove that a node with more than $k$ edges must be taken. After taking all the nodes of this kind, a budget $k'$ remains: show that, if more than $k\,k'$ edges remain, the answer is no.
>>> soluzione
**The forced node.** Leaving it out, we need all its neighbours, which are more than $k$.
---
**The remaining edges.** Every remaining node has at most $k$ edges, and $k'$ nodes cover at most $k\,k'$. If there are more, some stay uncovered.
---
**The consequence.** After a quick cleaning, the problem reduces to a **kernel** with at most $k^2$ edges, whatever the size of the graph. $\square$
:::

::: esercizio Threshold for longer clauses [avanzato]
Repeat the reasoning on the mean number of solutions for clauses with $q$ literals. Prove that beyond $2^q\ln2$ clauses per variable random formulas are almost always without solution. Use $\ln(1-t)\le-t$.
>>> soluzione
**The mean.** A clause is false with probability $2^{-q}$: the mean number is $2^n(1-2^{-q})^{m}$.
---
**The logarithm.** With $r=\tfrac mn$: $\tfrac1n\ln(\text{mean})=\ln2+r\ln(1-2^{-q})\le\ln2-r\,2^{-q}$.
---
**The comparison.** If $r>2^q\ln2$ the last number is negative, and the mean tends to zero. For $q=3$ it gives $5.55$, a little worse than $5.19$. It is known that the true threshold, for large $q$, is very close to $2^q\ln2$. $\square$
:::

## Did you get it? {#domande}

::: domanda Conclusions allowed by NP-completeness
The problem of compatible versions is NP-complete, and your computer solves it in a second. How do the two things fit together?
(x) The difficulty concerns the worst cases, and the real ones usually have a favourable structure. | The program exploits it with forced deductions.
( ) The computer uses a secret algorithm for P equal to NP. | Nobody knows one.
( ) The answer found is only approximate. | The versions chosen respect all the constraints.
:::

::: domanda Fixed-parameter tractability
Two algorithms for the same problem take $2^k\,n$ and $n^k$ steps. With $n=10^6$ and $k=10$, which do you choose?
( ) The second, because it is a polynomial in $n$. | The exponent grows with $k$: $10^{60}$ steps.
( ) They are equivalent, since $k$ is fixed. | They differ by fifty-one orders of magnitude.
(x) The first: about a billion steps. | $2^{10}\cdot10^6\approx10^9$, against $10^{60}$.
:::

::: domanda Ease beyond the threshold
With eight clauses per variable almost no random formula has a solution. Why does the search meet less effort than near five?
( ) Because there are more solutions. | They have almost all vanished.
(x) Because every wrong choice is discovered earlier. | Many constraints soon produce a contradiction.
( ) Because the clauses are shorter. | They always have three literals.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- "NP-complete" rules out, as long as $P\ne NP$, a method that is exact, fast and always valid: one of the three can be given up.
- Programs for SAT are exact and, on real cases, often very fast.
- If the number $k$ that matters is small, the explosion can be shut inside a factor $f(k)$.
- Among random formulas the most laborious cases lie near the threshold between "almost always yes" and "almost always no".
:::

**Before this lesson**: [The Cook-Levin theorem](unit:p-np-e-np-completezza-3), [Approximation algorithms](unit:progettazione-di-algoritmi-4).

**After this lesson**: [Space complexity](unit:spazio-casualita-e-bqp-1); [QAOA and maximum cut](unit:metodi-variazionali-vqe-e-qaoa-3).

**Further reading**: M. J. H. Heule, O. Kullmann, V. W. Marek, *Solving and Verifying the Boolean Pythagorean Triples Problem via Cube-and-Conquer*, 2016; R. G. Downey, M. R. Fellows, *Fundamentals of Parameterized Complexity*, 2013.
