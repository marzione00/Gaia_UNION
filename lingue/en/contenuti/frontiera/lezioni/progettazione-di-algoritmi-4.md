---
unit: progettazione-di-algoritmi-4
titolo: Approximation algorithms
sottotitolo: The travelling salesman's tour and the art of giving something up knowing exactly what
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Travelling salesman problem
A courier leaves the depot, makes nineteen deliveries and comes back. In what order, to travel least? The possible tours are $\tfrac{19!}2$, about sixty million billion: checking a billion a second it takes two years. With ten more deliveries, the time far exceeds the age of the universe. Nobody has ever found a fast method that **always** gives the best tour, and it is thought that none exists. And yet couriers leave every morning. What is done?
:::

We give something up. There are three possibilities: time, optimality, guarantee. This lesson tries all three on the same problem.

## The idea in words {#idea}

::: idea Three ways of packing a suitcase
The perfect suitcase exists, and looking for it by trying every arrangement would make you miss the train. You can be **clever**: you discard whole groups of attempts at once as soon as you understand that they will end up worse than what you already have. You can settle **with a certificate**: a suitcase at most twice as large as the best one, and you know it for certain. Or you trust **experience**: you throw everything in, then swap two things as long as it closes better. It usually works very well, without promises.
:::

They are the search with **pruning**, the **approximation** algorithm and the **heuristic**.

The analogy has two limits.

- One can see at a glance whether a suitcase is well packed. Not so with a tour of a hundred cities: to say how good it is we need a **comparison** with a number that the optimum cannot beat.
- A slightly larger suitcase costs little. For a company with a thousand vans one per cent less road is worth millions.

## The guided experiment {#esperimento}

::: previsione Nearest-neighbour heuristic
From the depot you go to the nearest delivery, from there to the nearest among those left, and so on, then you come back. With a thousand deliveries scattered at random, how is the tour, usually?
( ) The best possible.
(x) About a quarter longer than the best, with a very long way back.
( ) Ten times longer.
( ) As long as a random tour.
>>> esito
The first stages are short. At the end the cities left behind remain, scattered in the corners, and everything is paid at once. On many random points the excess is on average around twenty-five per cent, on about ten it is smaller, and in purpose-built cases it grows without limit.
:::

::: laboratorio progetto
{"vista":"giro","citta":[[65,75],[40,30],[10,15],[5,80],[65,10],[25,85],[30,10],[30,45],[75,55]],"scelte":[{"nome":"always to the nearest","metodo":"vicino"},{"nome":"following the tree","metodo":"albero"}]}
---
Go forward: at every step two stretches are replaced by two shorter ones. From which start do we reach the best tour? Try moving a city: does the same always happen?
:::

From the first start we go down from $28\%$ more to $1.4\%$, and there we stop: every exchange of two stretches makes it worse, and yet a better tour exists. It is a **local minimum**. From the second, which started better, we get to the bottom. With other cities it can go the other way round.

## The formalism {#formalismo}

::: definizione Approximation algorithm
In a minimum problem, a fast algorithm is a **$\rho$-approximation** if on every input it gives a solution of cost at most $\rho$ times the optimal one, $OPT$. A **heuristic** gives usually good solutions, without a proved factor.
:::

To prove a factor without knowing $OPT$ we need a **limit from below** that is easy to calculate. For tours there is a beautiful one: removing a stretch from a tour leaves a tree that connects all the cities, so $OPT$ is at least the weight of the tree of **minimum** cost, which is found in a moment.

::: lettura From the tree to the tour
{"w":400,"h":196,"items":[{"t":"line","p":[28.3,106.6,65.7,91.4],"c":"force3","w":3,"parte":"a"},{"t":"line","p":[27.6,114.8,76.4,145.2],"c":"force3","w":3,"parte":"a"},{"t":"line","p":[78.1,80.0,97.9,42.0],"c":"force3","w":3,"parte":"a"},{"t":"line","p":[83.0,88.9,147.0,95.1],"c":"force3","w":3,"parte":"a"},{"t":"circle","p":[20,110,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[74,88,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[84,150,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[102,34,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[156,96,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[88,182],"s":"the tree","c":"force3","size":15,"parte":"a"},{"t":"line","p":[252.3,106.6,289.7,91.4],"c":"muted","w":1.6,"dash":true,"parte":"a"},{"t":"line","p":[251.6,114.8,300.4,145.2],"c":"muted","w":1.6,"dash":true,"parte":"a"},{"t":"line","p":[302.1,80.0,321.9,42.0],"c":"muted","w":1.6,"dash":true,"parte":"a"},{"t":"line","p":[307.0,88.9,371.0,95.1],"c":"muted","w":1.6,"dash":true,"parte":"a"},{"t":"arrow","p":[251.41600935399035,101.56852299522625,286.8160093539903,87.16852299522624],"c":"force","w":2.4,"parte":"g"},{"t":"arrow","p":[298.16271244126443,76.79555231756274,316.9627124412644,40.59555231756274],"c":"force","w":2.4,"parte":"g"},{"t":"arrow","p":[333.2,42.3,372.8,87.7],"c":"force","w":2.4,"parte":"g"},{"t":"arrow","p":[371.2,102.6,316.8,143.4],"c":"force","w":2.4,"parte":"g"},{"t":"arrow","p":[298.7,144.2,253.3,115.8],"c":"force","w":2.4,"parte":"g"},{"t":"circle","p":[244,110,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[298,88,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[308,150,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[326,34,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[380,96,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[312,182],"s":"the tour","c":"force","size":15,"parte":"g"},{"t":"arrow","p":[178,100,226,100],"c":"muted","w":2.2,"parte":"d"}]}
---
$$\parte{a}{\text{tree}}\;\le\;OPT\;\le\;\parte{g}{\text{tour}}\;\le\;\parte{d}{2\cdot\text{tree}}$$

[a] $\text{tree}$ : the tree of minimum cost: it lies below every tour
[d] $2$ : walking around the tree every branch is travelled twice
[g] $\text{tour}$ : we jump straight to the next city never seen: a shortcut is always shorter
:::

::: legge Factor-two approximation
If the distances respect the **triangle inequality**, $d(a,c)\le d(a,b)+d(b,c)$, the tour obtained by visiting the tree of minimum cost depth-first and skipping the cities already seen is at most $2\,OPT$ long.
:::

**Improving with exchanges.** We remove two stretches $a\to b$ and $c\to d$, reverse the piece in between, and restitch with $a\to c$ and $b\to d$. If it shortens we keep it. We go on until no pair helps. In practice we get to five per cent from the optimum, and richer versions go below two.

**Being exact and clever.** We build the tour one city at a time, like a tree of choices. At every point we calculate a limit from below: the road travelled, plus the least that remains. If it exceeds the best tour already found, that whole branch is **pruned**. The worst case stays terrible, and pruning takes us from twenty to a few hundred cities; with much more refined ideas tens of thousands have been reached.

| Method | Time | What it promises |
|---|---|---|
| all the tours | $\tfrac{(n-1)!}2$ | the optimum |
| table over subsets | $n^22^n$ | the optimum |
| tree and shortcuts | $n^2$ | at most $2\,OPT$ |
| the nearest, then exchanges | a few times $n^2$ | nothing, and it does well |

::: approfondimento Forty-nine-city problem
In $1954$ George Dantzig, Delbert Fulkerson and Selmer Johnson took a city for each of the States of the Union at the time, plus Washington: forty-nine. They stretched a string on a map and found a good tour. Then they wrote inequalities that every tour must respect, and by hand, adding a few at a time, proved that that string was the shortest possible. In $2006$ the same method, grown over fifty years, found the optimal tour among $85\,900$ points of a circuit. On the side of guarantees, Nicos Christofides went down in $1976$ from $2$ to $\tfrac32$. For forty-four years nobody did better. In $2020$ three researchers lowered that factor by a number with thirty-five zeros after the point: almost nothing, and a door believed closed has opened.
:::

## The proofs {#dimostrazione}

**The tree lies below.** An optimal tour without a stretch is a path that touches all the cities: a tree that connects them. Its weight is at least that of the minimum tree $A$. Hence $A\le OPT$. $\square$

**The tour lies not far above.** Walking around the tree, keeping a hand on the wall, every branch is travelled once on the way out and once on the way back: $2A$. This walk touches every city, some of them several times. Reading the cities in the order of the **first** visit and going straight from one to the next we replace every stretch of the walk with a direct line. By the triangle inequality, applied several times, the direct line is at most as long as the stretch. The tour costs at most $2A\le2\,OPT$. $\square$

## Worked examples {#esempi}

::: esempio Estimate of the quality of a solution
On thirty cities the minimum tree weighs $410$ km. With exchanges you have found a tour of $498$ km. How far can it be from the best?

**The limit.** $OPT\ge410$.

**The ratio.** $\tfrac{498}{410}\approx1.215$: at most $21.5\%$ more, guaranteed.

**In reality.** The tree usually lies well below the best tour, so the true excess is much smaller. A higher limit from below would give a finer certificate, **with the same tour**: half the work on hard problems is improving the limits.
:::

::: esempio Load balancing between machines
Jobs of duration $5,5,4,4,3,3,3$ on $3$ equal machines. Every job is given to the freest machine. When do we finish? How far wrong can we go?

**In this order.** $5,5,4$; then $4$ to the third ($8$), $3$ and $3$ to the first two ($8,8$), $3$ to any of them: $11$.

**The limits.** The total is $27$: at least $9$ hours. The optimum reaches them: $5+4$, $5+4$, $3+3+3$.

**The guarantee.** The machine that finishes last was the freest when it received the last job: up to then it had at most the average, which is $\le OPT$, and that job is $\le OPT$. In all at most $2\,OPT$. Here the ratio is $\tfrac{11}9$.
:::

The program compares the methods with the true optimum on forty groups of nine cities, and counts how many branches the search with pruning visits.

```python How much is lost
import random
from math import dist, factorial

def length(g, C):
    return sum(dist(C[a], C[b]) for a, b in zip(g, g[1:] + g[:1]))

def nearest(C):
    g, rest = [0], set(range(1, len(C)))
    while rest:
        g.append(min(rest, key=lambda k: dist(C[g[-1]], C[k])))
        rest.remove(g[-1])
    return g

def tree(C):
    children, outside, weight = {0: []}, set(range(1, len(C))), 0
    while outside:
        a, b = min(((a, b) for a in children for b in outside), key=lambda t: dist(C[t[0]], C[t[1]]))
        children[a].append(b)
        children[b] = []
        outside.remove(b)
        weight += dist(C[a], C[b])
    visit = lambda a: [a] + [x for b in children[a] for x in visit(b)]
    return visit(0), weight

def exchanges(g, C):
    n, better = len(g), True
    while better:
        better = False
        for i in range(n - 1):
            for j in range(i + 1, n):
                h = g[: i + 1] + g[i + 1 : j + 1][::-1] + g[j + 1 :]
                if length(h, C) < length(g, C) - 1e-9:
                    g, better = h, True
    return g

def exact(C, best):
    branches, n = 0, len(C)

    def explore(g, done):
        nonlocal best, branches
        branches += 1
        rest = [k for k in range(n) if k not in g]
        if not rest:
            best = min(best, done + dist(C[g[-1]], C[0]))
            return
        limit = done + sum(min(dist(C[a], C[b]) for b in range(n) if b != a) for a in rest)
        if limit < best - 1e-9:
            for k in sorted(rest, key=lambda k: dist(C[g[-1]], C[k])):
                explore(g + [k], done + dist(C[g[-1]], C[k]))

    explore([0], 0)
    return best, branches

random.seed(1954)
S = dict.fromkeys(["minimum tree", "the nearest", "tour of the tree", "then exchanges"], 0)
seen = 0
for _ in range(40):
    C = [(random.random(), random.random()) for _ in range(9)]
    v, (a, weight) = nearest(C), tree(C)
    s = length(exchanges(v, C), C)
    optimum, r = exact(C, s)
    seen += r
    for k, x in zip(S, (weight, length(v, C), length(a, C), s)):
        S[k] += x / optimum / 40
for k, x in S.items():
    print(f"{k:18}{x:6.3f}")
print("branches visited:", seen // 40, "out of", sum(factorial(8) // factorial(8 - k) for k in range(9)))
>>> uscita
minimum tree       0.713
the nearest        1.104
tour of the tree   1.138
then exchanges     1.002
branches visited: 12469 out of 109601
```

The tree lies below the optimum, the two quick tours a little above, the exchanges almost touch it. Pruning looks at a small part of the tree of choices, and gives certainty.

## Common mistakes {#errori}

::: errore Quality claimed without a bound
A tour of $498$ km can be excellent or terrible. Without a limit from below, or another method, the number alone is mute.
:::

::: errore Local minimum believed global
When no exchange helps, we are at the bottom of **one** valley. We start again from other tours, or accept now and then an uphill step, and keep the best found.
:::

::: errore Triangle inequality not verified
With air fares a direct flight can cost more than two flights with a stopover. Then the guarantee of twice falls, because shortcuts can lengthen.
:::

## Exercises {#esercizi}

::: esercizio Number of closed tours [base]
How many different tours are there among $5$ cities? And among $10$? At a billion per second, how long does it take for $15$?
>>> soluzione
**The formula.** With the start fixed, $(n-1)!$ orders, and every tour is counted in both directions: $\tfrac{(n-1)!}2$. Hence $12$ and $181\,440$.
---
**Fifteen.** $\tfrac{14!}2\approx4.36\cdot10^{10}$: forty-four seconds.
:::

::: esercizio Unfavourable case of the nearest neighbour [base]
The cities are at kilometres $0,1,-2,5$ of a straight road, and we start from $0$. How long is the tour of the nearest? And the best? Find the general rule.
>>> soluzione
**The nearest.** $0\to1\to-2\to5\to0$: $1+3+7+5=16$. From $1$ the city at $-2$ is $3$ away, that at $5$ is $4$ away.
---
**The best.** To one end, then to the other, then home: $2\cdot7=14$. In general twice the distance between the ends, because every intermediate point must be crossed at least twice.
:::

::: esercizio Order of the jobs and maximum load [medio]
On the machines of the example try the jobs in the order $3,3,3,4,4,5,5$, always to the freest machine. When do we finish? Why does it pay to start with the long jobs?
>>> soluzione
**From the small ones.** $3,3,3$; $4$ and $4$: $7,7,3$; $5$ to the third: $8$; $5$ to one at $7$: $12$.
---
**The comparison.** $12$ against $11$ of the decreasing order, and $9$ of the optimum.
---
**Why.** The damage is done by a long job arriving at the end, when the machines are level. Putting the large ones first the last job is small: the guarantee improves from $2$ to $\tfrac43$, and it is proved.
:::

::: esercizio Removal of a crossing [medio]
In a tour in the plane two stretches $a\to b$ and $c\to d$ cross at a point $x$. Prove that replacing them with $a\to c$ and $b\to d$ the tour gets shorter. What follows about the best tour?
>>> soluzione
**The inequalities.** $|ac|<|ax|+|xc|$ and $|bd|<|bx|+|xd|$, strict because the points are not aligned.
---
**The sum.** $|ac|+|bd|<|ax|+|xb|+|cx|+|xd|=|ab|+|cd|$. Reversing the piece between $b$ and $c$ the tour stays a single tour.
---
**The consequence.** The best tour in the plane has no crossings. The converse is false: a tour without crossings can be long.
:::

::: esercizio Inapproximability without the triangle inequality [avanzato]
A **Hamiltonian cycle** of a graph is a tour that touches every node only once, using only edges of the graph. Deciding whether it exists is a problem for which nobody knows a fast method. Suppose there is a fast $\rho$-approximation for tours with **arbitrary** distances. Build distances that make it decide whether a graph has a Hamiltonian cycle. What do you conclude?
>>> soluzione
**The distances.** Between two nodes connected in the graph $1$, between the others $\rho n+1$.
---
**The two cases.** If the cycle exists, $OPT=n$, and the algorithm gives a tour at most $\rho n$ long. If the cycle is missing, every tour uses at least one large distance and costs more than $\rho n$.
---
**The decision.** It is enough to look at whether the result exceeds $\rho n$: the hard problem would be solved quickly. So such an approximation, for any $\rho$, is as impossible as a fast method for Hamiltonian cycles. It is a **reduction**, the argument on which all theoretical computer science rests. $\square$
:::

## Did you get it? {#domande}

::: domanda Meaning of an approximation factor
An algorithm is a $\tfrac32$-approximation for a minimum problem. What is certain?
(x) That the cost found is always at most one and a half times the optimal one. | Even if the optimum remains unknown.
( ) That it is always wrong by $50\%$. | It is the worst case, and it often does much better.
( ) That it finds the optimum in two cases out of three. | The factor concerns the cost, and holds on every input.
:::

::: domanda Usefulness of a lower bound
You have a tour of $120$ km and know that every tour is at least $100$ long. What can you say?
( ) That there is a tour of $110$. | Neither piece of information ensures it.
( ) That the best is $100$ km long. | The limit may be unreachable.
(x) That yours is at most $20\%$ above the best. | $OPT\ge100$, hence $\tfrac{120}{OPT}\le1.2$.
:::

::: domanda Pruning in exact search
When can the exact search abandon a group of tours without examining them?
( ) When the first stretches look long. | A long start can end well.
( ) When it has already seen enough. | It would lose the guarantee of the optimum.
(x) When a limit from below for the whole group exceeds the best known tour. | None of them can win.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- For certain problems nobody knows a fast and exact method: we choose what to give up.
- An approximation has a proved factor, thanks to a limit from below.
- Local exchanges improve a lot, and stop at local minima.
- Pruning stays exact and looks at a small part of the cases.
:::

**Before this lesson**: [Paths, orders, flows](unit:progettazione-di-algoritmi-3), [Traversals, spanning trees, colourings](unit:grafi-e-alberi-3).

**After this lesson**: [Minima and critical points](unit:ottimizzazione-libera-e-vincolata-1) shows local minima in the continuous case.

**Further reading**: W. J. Cook, *In Pursuit of the Traveling Salesman*, 2012; V. V. Vazirani, *Approximation Algorithms*, the first chapters.
