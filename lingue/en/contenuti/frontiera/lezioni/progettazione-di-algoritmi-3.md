---
unit: progettazione-di-algoritmi-3
titolo: Paths, orders, flows
sottotitolo: Roads with negative weights, jobs that wait for other jobs, water in a network of pipes: three algorithms on graphs and the same idea
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Currency arbitrage
One euro is exchanged for $1.10$ dollars, one dollar for $150$ yen, one yen for $0.0061$ euros. Multiplying, $1.10\cdot150\cdot0.0061=1.0065$: whoever goes round comes back with more money than before. With three currencies it is seen at a glance. The currencies are over a hundred, the exchange rates thousands, and the possible rounds more than the stars of the galaxy. How does one find, in an instant, a round that gains?
:::

A logarithm turns products into sums, and the gain into a road of **negative** length. Dijkstra's algorithm goes wrong with negative weights. A more patient one is needed, which accepts correcting itself.

## The idea in words {#idea}

::: idea Rumours that correct themselves
In every village there is a sign with the distance from the sea, written in pencil. At first only the port has the right sign, $0$; the others say "I don't know". Every evening neighbouring villages phone each other: "from me it is $12$ km, between us there are $5$: you can write $17$", and whoever finds a better number erases and rewrites. The first evening the signs are right for those who reach the sea with one road; after $k$ evenings, for those who reach it with $k$ roads.
:::

It is the dynamic programming of the last lesson, made to run on a graph: the subproblem is "the best road with at most $k$ edges".

The analogy has two limits.

- The distances between villages are positive. Here an edge can have negative weight: a discount, a gain, energy recovered going downhill.
- The signs stop sooner or later. If there is a round of negative weight they improve for ever, and this is precisely how it is discovered.

## The guided experiment {#esperimento}

::: previsione Number of Bellman-Ford passes
A graph has $6$ nodes and no cycle of negative weight. Looking at **all** the edges at every round, after how many rounds are the distances certainly right, in the worst case?
( ) $1$.
( ) $3$.
(x) $5$.
( ) $36$.
>>> esito
A shortest path touches every node at most once, so it has at most $5$ edges, and every round settles at least one. If at the sixth round something still improves, a path with more edges pays: there is a negative cycle.
:::

::: laboratorio progetto
{"vista":"cammini","scelte":[{"nome":"a negative edge","nodi":{"A":[0,50],"B":[35,5],"C":[35,95],"D":[70,50],"E":[100,50]},"archi":[["D","E",2],["B","D",-3],["C","D",5],["C","B",1],["A","B",4],["A","C",2]],"da":"A"},{"nome":"euros, dollars, yen","nodi":{"€":[10,50],"$":[60,5],"¥":[90,90]},"archi":[["€","$",-10],["$","¥",-501],["¥","€",510]],"da":"€"}]}
---
In the first graph, how many times does the sign of $D$ change, and why? In the second the weights are $-100\ln$ of the rate, rounded: what happens to the sign of the euro?
:::

$D$ receives first $1$, passing through $B$ when $B$ was still worth $4$, and then $0$, when $B$ has gone down to $3$ thanks to $C$. The euro starts from $0$ and after a round is worth $-1$: coming home costs less than nothing, and the round gains.

## The formalism {#formalismo}

::: definizione Bellman-Ford algorithm
We set $d(s)=0$ for the start and $d(v)=\infty$ for the others. In every **round** we look at all the edges $u\to v$ of weight $w$: if $d(u)+w<d(v)$, we set $d(v)=d(u)+w$. After $n-1$ rounds, with $n$ nodes, the distances are the shortest, if no reachable cycle has negative weight. An improvement at round $n$ reveals one. Cost: $n\,m$, with $m$ edges.
:::

**The right order saves rounds.** If the graph has no cycles the nodes can be lined up so that every edge goes forward: it is a **topological order**. Each time we remove a node with no incoming edges. Looking at the edges in that order **one** round is enough, because when we start from a node its sign is already final. It is the order in which a program is compiled, courses are taken, a house is built.

::: definizione Flow in a network
Every edge has a **capacity** $c(u,v)$. A **flow** from $s$ to $t$ assigns to every edge a quantity between $0$ and the capacity, and at every intermediate node what enters equals what leaves. Its **value** is how much leaves $s$. A **cut** divides the nodes into two parts, $L$ with $s$ and the rest with $t$; its capacity is the sum of the edges that go from $L$ to the rest.
:::

::: lettura The bottleneck
{"w":400,"h":244,"items":[{"t":"arrow","p":[46.1,101.9,121.9,54.1],"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[68.0,70.0],"s":"8/8","c":"force2","size":15,"parte":"f"},{"t":"arrow","p":[46.1,122.1,121.9,169.9],"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[68.0,164.0],"s":"2/6","c":"force2","size":15,"parte":"f"},{"t":"arrow","p":[150.8,58.0,249.2,166.0],"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[178.0,126.0],"s":"4/5","c":"force2","size":15,"parte":"f"},{"t":"arrow","p":[157.0,44.0,243.0,44.0],"c":"force4","w":3,"parte":"t"},{"t":"text","p":[184.0,35.0],"s":"4/4","c":"force4","size":15,"parte":"t"},{"t":"arrow","p":[157.0,180.0,243.0,180.0],"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[200.0,200.0],"s":"2/4","c":"force2","size":15,"parte":"f"},{"t":"arrow","p":[278.1,54.1,353.9,101.9],"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[334.0,70.0],"s":"4/4","c":"force2","size":15,"parte":"f"},{"t":"arrow","p":[278.1,169.9,353.9,122.1],"c":"force4","w":3,"parte":"t"},{"t":"text","p":[336.0,162.0],"s":"6/6","c":"force4","size":15,"parte":"t"},{"t":"circle","p":[30,112,17],"c":"force3","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[30,117.6],"s":"S","c":"force3","size":16},{"t":"circle","p":[138,44,17],"c":"force3","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[138,49.6],"s":"A","c":"force3","size":16},{"t":"circle","p":[138,180,17],"c":"force3","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[138,185.6],"s":"B","c":"force3","size":16},{"t":"circle","p":[262,44,17],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[262,49.6],"s":"C","c":"ax","size":16},{"t":"circle","p":[262,180,17],"c":"force3","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[262,185.6],"s":"D","c":"force3","size":16},{"t":"circle","p":[370,112,17],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[370,117.6],"s":"T","c":"ax","size":16},{"t":"poly","pts":[[214,12],[216,74],[262,128],[316,172],[336,214]],"c":"force4","w":2,"dash":true,"parte":"t"},{"t":"text","p":[330,232],"s":"the cut: 4 + 6","c":"force4","size":14,"parte":"t"}]}
---
$$\parte{f}{\max_{\text{flows}}|f|}\;=\;\parte{t}{\min_{\text{cuts}}\;\sum_{u\in L,\;v\notin L}c(u,v)}$$

[f] $|f|$ : how much one manages to push through at most: here $10$
[t] $\min$ : the narrowest bottleneck: the edges cut by the line, $4+6$
:::

**How it is found.** We look for a path from $s$ to $t$ with free room and fill it. The trick is to allow also travelling along an edge **backwards**, up to the quantity that passes there: it means sending back a part of the flow and making it take another road. When no path is left, we are at the maximum.

::: laboratorio progetto
{"vista":"flusso","nodi":{"S":[0,50],"A":[35,5],"B":[35,95],"C":[68,5],"D":[68,95],"T":[100,50]},"archi":[["S","A",8],["S","B",6],["A","D",5],["A","C",4],["B","D",4],["C","T",4],["D","T",6]],"da":"S","a":"T"}
---
At the third step the flow is worth $9$ and no forward path has room. Which edge is travelled backwards? At the end, which edges form the bottleneck?
:::

::: approfondimento Harris and Ross on the Soviet railway network
In $1955$ two American researchers, Harris and the general Ross, wrote a secret report on the Soviet railway network towards Eastern Europe: forty-four nodes, a hundred and five stretches, each with the tons it could carry. They wanted to know how much could pass at most, and above all which stretches to hit to stop everything at the lowest cost. They found a bottleneck of $163\,000$ tons a day. Lester Ford and Delbert Fulkerson worked in the same institute, and from that problem they drew the theorem: the maximum quantity and the minimum bottleneck are the same number. The report was made public in $1999$. Today the theorem is used for transport, to assign shifts, to separate a figure from the background in a photograph, and to decide which team is already out of a championship.
:::

## The proofs {#dimostrazione}

**Bellman-Ford.** Invariant: after $k$ rounds $d(v)$ is at most the weight of the best path with at most $k$ edges, and is always the weight of some path. For $k=0$ it is true. The best path with at most $k+1$ edges ends with an edge $u\to v$, and the part up to $u$ has at most $k$: at the following round $d(v)$ becomes at most $d(u)+w$. Without negative cycles a shortest path has at most $n-1$ edges, so $n-1$ rounds are enough. $\square$

**If nothing improves, no cycle reached is negative.** Along a cycle $v_0,v_1,\dots,v_k=v_0$ we have $d(v_{i+1})\le d(v_i)+w_i$. Adding, the $d$ cancel and $0\le\sum w_i$ remains. $\square$

**Flow and cut.** All that goes from $s$ to $t$ crosses every cut, so $|f|\le$ the capacity of **any** cut. When the algorithm stops, let $L$ be the set of the nodes reachable from $s$ with free room. Every edge from $L$ to the rest is full, otherwise its arrival would be in $L$; every edge towards $L$ is empty, otherwise it would be travelled backwards. The flow equals the capacity of that cut. A flow that reaches a cut is maximum, and the cut is minimum. $\square$

## Worked examples {#esempi}

::: esempio Critical path of a project
Jobs in days: foundations $A$ $4$; walls $B$ $6$, after $A$; plumbing $C$ $3$, after $B$; roof $D$ $5$, after $B$; finishing $E$ $2$, after $C$ and $D$. How soon do we finish, working in parallel? Which jobs cannot be late?

**A topological order.** $A,B,C,D,E$.

**One pass.** End of each: the maximum of the ends of those before it, plus its duration. $4$, $10$, $13$, $15$, $17$.

**The critical jobs.** $A,B,D,E$ form the longest road: a day lost there is a day lost overall. $C$ may be late by $2$.
:::

::: esempio Shift assignment as a flow
Anna can do Monday or Tuesday, Bruno Monday, Carla Monday. Every day needs only one person. How many shifts are covered?

**The network.** From $s$ an edge of $1$ to every person; edges of $1$ from the people to the possible days; from every day an edge of $1$ to $t$.

**The flow.** Anna takes Monday. For Bruno we go back: Anna moves to Tuesday, and Bruno takes Monday. Value $2$.

**The proof that it is the maximum.** The days are two. The cut says it by itself, and shows who stays out: Bruno and Carla want the same day.
:::

The program looks for a round of exchanges that gains among five currencies, then finds the maximum flow of the network of the laboratory and its cut.

```python Exchanges and pipes
from collections import deque
from math import log, prod

rates = {
    ("EUR", "USD"): 1.10, ("USD", "JPY"): 150, ("JPY", "EUR"): 0.0061, ("EUR", "GBP"): 0.85,
    ("GBP", "USD"): 1.29, ("USD", "EUR"): 0.905, ("GBP", "CHF"): 1.10, ("CHF", "EUR"): 1.06,
}

def gaining_round(rates):
    nodes = {x for e in rates for x in e}
    d, before = dict.fromkeys(nodes, 0.0), {}
    for _ in nodes:
        x = None
        for (a, b), r in rates.items():
            if d[a] - log(r) < d[b] - 1e-12:
                d[b], before[b], x = d[a] - log(r), a, b
    if x is None:
        return None
    for _ in nodes:
        x = before[x]
    round_trip = [x]
    while round_trip[-1] != x or len(round_trip) == 1:
        round_trip.append(before[round_trip[-1]])
    return round_trip[::-1]

g = gaining_round(rates)
print(sorted(set(g)), round(prod(rates[e] for e in zip(g, g[1:])), 4))
rates["JPY", "EUR"] = 0.0060
print(gaining_round(rates))

def flow(edges, s, t):
    room = {}
    for a, b, c in edges:
        room.setdefault(a, {})[b] = c
        room.setdefault(b, {}).setdefault(a, 0)
    value = 0
    while True:
        da, q = {s: None}, deque([s])
        while q and t not in da:
            x = q.popleft()
            for y, c in room[x].items():
                if c and y not in da:
                    da[y] = x
                    q.append(y)
        if t not in da:
            return value, [(a, b) for a, b, _ in edges if a in da and b not in da]
        path, y = [], t
        while da[y] is not None:
            path.append((da[y], y))
            y = da[y]
        k = min(room[a][b] for a, b in path)
        for a, b in path:
            room[a][b] -= k
            room[b][a] += k
        value += k

network = [("S", "A", 8), ("S", "B", 6), ("A", "D", 5), ("A", "C", 4), ("B", "D", 4), ("C", "T", 4), ("D", "T", 6)]
print(flow(network, "S", "T"))
>>> uscita
['EUR', 'GBP', 'JPY', 'USD'] 1.0033
None
(10, [('A', 'C'), ('D', 'T')])
```

Lowering the yen rate by one ten-thousandth the round disappears. In real markets it happens by itself: whoever buys along the cycle moves the prices until the gain vanishes.

## Common mistakes {#errori}

::: errore Constant added to the weights
Adding $10$ to every edge penalises roads with many edges: a road with three edges pays $30$, one with a single edge $10$. The shortest path changes, and Dijkstra answers another question.
:::

::: errore Flow without return edges
If only forward paths are looked for one can get stuck below the maximum: in the network of the laboratory at $9$. The possibility of **going back** is what makes the method right.
:::

::: errore Longest path with changed signs
It works in graphs without cycles. With cycles, changing sign, the positive ones become negative and the minimum stops existing. Finding the longest path without repeating nodes is one of the hard problems.
:::

## Exercises {#esercizi}

::: esercizio Topological ordering of exams [base]
Analysis before Physics; Algebra before Physics and Statistics; Physics before Mechanics; Statistics before Data. Write a valid order. What happens if we add "Mechanics before Algebra"?
>>> soluzione
**An order.** Analysis, Algebra, Physics, Statistics, Mechanics, Data. There are others.
---
**With the extra constraint.** Algebra, Physics, Mechanics, Algebra: a cycle. After Analysis no exam is without pending precedences, and the algorithm stops saying that an order is missing.
:::

::: esercizio Execution of the Bellman-Ford algorithm [base]
Arcs, looked at in this order: $B\to C$ weight $-2$, $A\to B$ weight $4$, $A\to C$ weight $3$. Write the distances from $A$ after every round. How many rounds are needed? And looking at $A\to B$ first?
>>> soluzione
**First round.** $B\to C$ is still useless, because $B$ is worth $\infty$; $B=4$; $C=3$.
---
**Second round.** $C=4-2=2$. A third round leaves everything equal: two useful rounds.
---
**With the other order.** $A\to B$, $B\to C$, $A\to C$ is a topological order: $B=4$, $C=2$, and $3$ does not improve. One round is enough.
:::

::: esercizio Maximum flow of an aqueduct [medio]
Capacities: $S\to A$ $7$, $S\to B$ $5$, $A\to B$ $3$, $A\to T$ $4$, $B\to T$ $6$. Find a maximum flow and a cut that proves it. Which pipe is it worth widening?
>>> soluzione
**The flow.** $4$ through $S,A,T$; $5$ through $S,B,T$; $1$ through $S,A,B,T$: total $10$.
---
**The cut.** The two pipes towards $T$: $4+6=10$. No flow can exceed it.
---
**What to widen.** One of those of the cut. At most $12$ leave $S$, so we can get to $12$: widening $B\to T$ to $8$ another $2$ pass, from $A$ to $B$. Widening $S\to A$ alone is useless.
:::

::: esercizio Disjoint paths in a network [medio]
In a computer network we want as many roads as possible from $s$ to $t$, with no two using the same link. How are they found with a flow? What does the cut theorem then say?
>>> soluzione
**The capacities.** All equal to $1$. With integer capacities the algorithm gives an integer flow: every edge is used or free.
---
**The roads.** Starting from $s$ and following used edges, each once, we get to $t$: as many roads as the value of the flow.
---
**The theorem.** The maximum number of separate roads equals the minimum number of links to break to isolate $t$ from $s$. It is a result by Karl Menger, from $1927$: it measures how robust a network is.
:::

::: esercizio Systems of difference constraints [avanzato]
We look for numbers $x_1,\dots,x_n$ that satisfy conditions of the type $x_j-x_i\le c$. Draw an edge $i\to j$ of weight $c$ for each, plus a node $s$ with edges of weight $0$ to all. Prove that a solution exists if and only if the graph has no negative cycles, and that the distances from $s$ give one. Try with $x_2-x_1\le3$, $x_3-x_2\le-2$, $x_1-x_3\le-2$.
>>> soluzione
**If there are distances.** Without negative cycles $d$ exists, and for every edge $d(j)\le d(i)+c$: it is precisely the condition, with $x_i=d(i)$.
---
**If there is a negative cycle.** Adding the conditions along the cycle, on the left everything cancels: $0\le\sum c<0$, impossible. $\square$
---
**The trial.** $1\to2\to3\to1$ weighs $3-2-2=-1$: no solution. With $x_1-x_3\le-1$ the cycle weighs $0$, and the distances from $s$ are $d(2)=0$, $d(3)=-2$, $d(1)=-3$. Check: $0\le-3+3$, $-2\le0-2$, $-3\le-2-1$.
:::

## Did you get it? {#domande}

::: domanda Rationale of the repeated passes
Why do Bellman and Ford look at all the edges several times?
(x) Because an improved sign can improve those after it. | Every round lengthens by one edge the paths settled.
( ) Because the weights change during the calculation. | The weights stay fixed; the estimates change.
( ) To discover forgotten edges. | At the first round it has already seen them all.
:::

::: domanda Optimality certificate of a flow
In a network you find a flow of value $12$ and a cut of capacity $12$. What follows?
( ) That all the edges are full. | Those of the cut are, from the side of $s$ to the other.
( ) That the maximum may be even larger. | No flow exceeds a cut.
(x) That the flow is maximum and the cut is minimum. | Each is the proof of the other.
:::

::: domanda Distances with a single pass
In which case does a single pass over the edges give the right distances?
( ) The nodes are fewer than ten. | Even with three nodes two rounds may be needed.
(x) The graph has no cycles, and the edges are looked at in topological order. | When a node is left, its value is final.
( ) The weights are all positive. | The order of the edges can be unlucky all the same.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Bellman and Ford correct the distances in rounds, accept negative weights and discover negative cycles.
- In a graph without cycles topological order makes one pass enough.
- The maximum flow equals the minimum cut.
- To get there one must be able to send back what has already been sent.
:::

**Before this lesson**: [Dynamic programming](unit:progettazione-di-algoritmi-2), [Shortest paths, networks, PageRank](unit:grafi-e-alberi-4).

**After this lesson**: [Approximation algorithms](unit:progettazione-di-algoritmi-4).

**Further reading**: L. R. Ford and D. R. Fulkerson, *Flows in Networks*, 1962; A. Schrijver, *On the History of the Transportation and Maximum Flow Problems*, 2002.
