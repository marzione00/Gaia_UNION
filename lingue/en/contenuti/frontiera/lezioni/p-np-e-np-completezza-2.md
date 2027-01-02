---
unit: p-np-e-np-completezza-2
titolo: Polynomial reductions
sottotitolo: Three problems on the same graph turn into one another, and some carry all the others inside them
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Three equivalent graph problems
A museum has rooms connected by corridors. **First**: put as few cameras as possible in the rooms, so that every corridor has one at one end. **Second**: invite to dinner as many people as possible, without any two of them being at odds. **Third**: find the largest group of friends who all know one another. Three different offices have been working on this for months. One day one of them finds a fast method. Should the other two close down, or celebrate?
:::

With [reductions](unit:indecidibilita-e-riduzioni-3) we transported impossibility. Here we transport **speed**, and the translation too must be fast.

## The idea in words {#idea}

::: idea An adapter for the socket
You have a razor with one plug and a wall with another socket. An adapter costing a few euros solves it: everything that works with that socket now works with your razor. The adapter produces no current, it **transforms** the shape. The same happens between problems: a quick translation of the questions lets us use for the first every method invented for the second. And if it turns out that all the plugs in the world, with an adapter, fit into a single socket, that socket becomes extremely important.
:::

Those universal sockets exist, and are called **NP-complete** problems.

The analogy has two limits.

- An adapter lets the current through as it is. A reduction can make the question **longer**: that is fine, provided the length grows like a polynomial.
- The adapter works one way, and often another is needed to go back. Reductions too have a direction, and confusing it is the most common mistake.

## The guided experiment {#esperimento}

::: previsione Complement of an independent set
In a graph choose a group of nodes in which **no** pair is connected. What can be said of the nodes left out?
( ) They are all connected to one another.
( ) There are no edges among them either.
(x) They touch all the edges of the graph.
( ) Nothing precise.
>>> esito
Every edge has two ends. The chosen group contains at most one of them, so at least one is left out. So those outside cover every edge. The converse holds too. The dinner guests and the rooms with a camera are the two halves of the same drawing.
:::

::: laboratorio certificati
{"vista":"insiemi","scelte":[{"nome":"six nodes","nodi":{"A":[50,6],"B":[90,34],"C":[76,84],"D":[24,84],"E":[10,34],"F":[50,46]},"archi":["AB","BC","CD","DE","EA","FA","FC","FD"]},{"nome":"a grid","nodi":{"A":[10,10],"B":[50,10],"C":[90,10],"D":[10,85],"E":[50,85],"F":[90,85]},"archi":["AB","BC","DE","EF","AD","BE","CF"]},{"nome":"a star and a triangle","nodi":{"A":[22,48],"B":[4,8],"C":[4,90],"D":[42,8],"E":[62,48],"F":[94,16],"G":[94,82]},"archi":["AB","AC","AD","AE","EF","FG","GE"]}],"domanda":"indipendente"}
---
Choose nodes with no edges in common, as many as you can. Then change the question: the choice turns by itself into an answer to the other two. What has happened to the edges when you look at the group "all connected"?
:::

## The formalism {#formalismo}

In a graph $G$ with $n$ nodes:

- an **independent set** is a group of nodes with no edges among them;
- a **vertex cover** is a group of nodes that touches every edge;
- a **clique** is a group of nodes all connected to one another.

The three problems ask: is there one with at least $k$ nodes (at most $k$, for the cover)?

::: legge Equivalence of three graph problems
For a group $S$ of nodes these are equivalent: $S$ is independent in $G$; the nodes outside $S$ are a cover of $G$; $S$ is a clique in the reversed graph $\overline G$, which has an edge exactly where $G$ has none.
:::

::: definizione Polynomial reduction
$A\le_pB$ if a function $f$, computable in **polynomial** time, satisfies $x\in A\iff f(x)\in B$.
:::

::: definizione NP-complete
$B$ is **NP-hard** if every problem of NP reduces to $B$ in polynomial time. It is **NP-complete** if in addition it is in NP.
:::

::: lettura The geography of NP, if P is different
{"w":452,"h":236,"items":[{"t":"poly","pts":[[434.0,118.0],[433.2,127.1],[430.8,136.1],[426.9,144.9],[421.5,153.6],[414.5,162.0],[406.1,170.0],[396.4,177.7],[385.3,184.8],[373.1,191.5],[359.7,197.7],[345.3,203.2],[330.0,208.1],[313.9,212.3],[297.1,215.7],[279.8,218.5],[262.1,220.4],[244.1,221.6],[226.0,222.0],[207.9,221.6],[189.9,220.4],[172.2,218.5],[154.9,215.7],[138.1,212.3],[122.0,208.1],[106.7,203.2],[92.3,197.7],[78.9,191.5],[66.7,184.8],[55.6,177.7],[45.9,170.0],[37.5,162.0],[30.5,153.6],[25.1,144.9],[21.2,136.1],[18.8,127.1],[18.0,118.0],[18.8,108.9],[21.2,99.9],[25.1,91.1],[30.5,82.4],[37.5,74.0],[45.9,66.0],[55.6,58.3],[66.7,51.2],[78.9,44.5],[92.3,38.3],[106.7,32.8],[122.0,27.9],[138.1,23.7],[154.9,20.3],[172.2,17.5],[189.9,15.6],[207.9,14.4],[226.0,14.0],[244.1,14.4],[262.1,15.6],[279.8,17.5],[297.1,20.3],[313.9,23.7],[330.0,27.9],[345.3,32.8],[359.7,38.3],[373.1,44.5],[385.3,51.2],[396.4,58.3],[406.1,66.0],[414.5,74.0],[421.5,82.4],[426.9,91.1],[430.8,99.9],[433.2,108.9]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[226,42],"s":"NP","c":"force2","size":20,"parte":"n"},{"t":"poly","pts":[[182.0,130.0],[181.7,134.5],[180.9,139.0],[179.5,143.5],[177.7,147.8],[175.3,152.0],[172.4,156.0],[169.0,159.8],[165.2,163.4],[160.9,166.8],[156.3,169.8],[151.3,172.6],[146.0,175.0],[140.4,177.1],[134.6,178.9],[128.6,180.2],[122.5,181.2],[116.3,181.8],[110.0,182.0],[103.7,181.8],[97.5,181.2],[91.4,180.2],[85.4,178.9],[79.6,177.1],[74.0,175.0],[68.7,172.6],[63.7,169.8],[59.1,166.8],[54.8,163.4],[51.0,159.8],[47.6,156.0],[44.7,152.0],[42.3,147.8],[40.5,143.5],[39.1,139.0],[38.3,134.5],[38.0,130.0],[38.3,125.5],[39.1,121.0],[40.5,116.5],[42.3,112.2],[44.7,108.0],[47.6,104.0],[51.0,100.2],[54.8,96.6],[59.1,93.2],[63.7,90.2],[68.7,87.4],[74.0,85.0],[79.6,82.9],[85.4,81.1],[91.4,79.8],[97.5,78.8],[103.7,78.2],[110.0,78.0],[116.3,78.2],[122.5,78.8],[128.6,79.8],[134.6,81.1],[140.4,82.9],[146.0,85.0],[151.3,87.4],[156.3,90.2],[160.9,93.2],[165.2,96.6],[169.0,100.2],[172.4,104.0],[175.3,108.0],[177.7,112.2],[179.5,116.5],[180.9,121.0],[181.7,125.5]],"close":true,"c":"force3","w":2.2,"parte":"p"},{"t":"text","p":[110,122],"s":"P","c":"force3","size":20,"parte":"p"},{"t":"text","p":[110,146],"s":"sorting, paths","c":"force3","size":12,"parte":"p"},{"t":"poly","pts":[[416.0,130.0],[415.7,134.5],[414.7,139.0],[413.1,143.5],[410.9,147.8],[408.1,152.0],[404.7,156.0],[400.8,159.8],[396.3,163.4],[391.4,166.8],[386.0,169.8],[380.2,172.6],[374.0,175.0],[367.5,177.1],[360.7,178.9],[353.7,180.2],[346.6,181.2],[339.3,181.8],[332.0,182.0],[324.7,181.8],[317.4,181.2],[310.3,180.2],[303.3,178.9],[296.5,177.1],[290.0,175.0],[283.8,172.6],[278.0,169.8],[272.6,166.8],[267.7,163.4],[263.2,159.8],[259.3,156.0],[255.9,152.0],[253.1,147.8],[250.9,143.5],[249.3,139.0],[248.3,134.5],[248.0,130.0],[248.3,125.5],[249.3,121.0],[250.9,116.5],[253.1,112.2],[255.9,108.0],[259.3,104.0],[263.2,100.2],[267.7,96.6],[272.6,93.2],[278.0,90.2],[283.8,87.4],[290.0,85.0],[296.5,82.9],[303.3,81.1],[310.3,79.8],[317.4,78.8],[324.7,78.2],[332.0,78.0],[339.3,78.2],[346.6,78.8],[353.7,79.8],[360.7,81.1],[367.5,82.9],[374.0,85.0],[380.2,87.4],[386.0,90.2],[391.4,93.2],[396.3,96.6],[400.8,100.2],[404.7,104.0],[408.1,108.0],[410.9,112.2],[413.1,116.5],[414.7,121.0],[415.7,125.5]],"close":true,"c":"force4","w":2.2,"parte":"c"},{"t":"text","p":[332,116],"s":"NP-complete","c":"force4","size":16,"parte":"c"},{"t":"text","p":[332,138],"s":"cover, clique,","c":"force4","size":12,"parte":"c"},{"t":"text","p":[332,154],"s":"tours, formulas","c":"force4","size":12,"parte":"c"},{"t":"text","p":[222,194],"s":"A","c":"ax","size":17},{"t":"circle","p":[222,170,4],"c":"ax"},{"t":"arrow","p":[228,164,256,150],"c":"ax","w":2}]}
---
$$\parte{p}{P}\subseteq\parte{n}{NP},\qquad\parte{c}{\text{NP-complete}}\subseteq\parte{n}{NP},\qquad A\le_p\parte{c}{B}$$

[p] $P$ : solved quickly
[n] $NP$ : a yes is checked quickly
[c] $\text{NP-complete}$ : the hardest of NP: every other problem $A$ reduces to them
:::

::: legge Consequences of completeness
- If $A\le_pB$ and $B\in P$, then $A\in P$.
- If one NP-complete problem is in $P$, then $P=NP$.
- If $B$ is NP-hard and $B\le_pC$, $C$ too is NP-hard.
:::

The third line is the practical recipe: to add a problem to the list **one** reduction is enough, from a problem already there. The first of the list, though, must be conquered without help, and is the subject of the [next lesson](unit:p-np-e-np-completezza-3).

::: approfondimento Karp's list and the Garey-Johnson book
In $1972$ Richard Karp took Cook's result on formulas and showed, with a chain of reductions, that twenty-one famous problems, the knapsack, the cover, the tours, the colouring, were all NP-complete. Problems studied by communities that did not talk to one another turned out to be the same one. In $1979$ Michael Garey and David Johnson gathered more than three hundred cases in a book that has a cartoon in its first pages: an employee tells the boss that a fast algorithm has escaped both him and the whole queue of celebrities behind him. It is exactly the practical value of a proof of NP-completeness: it says where to stop searching. Today the known problems on the list are thousands.
:::

## The proofs {#dimostrazione}

**Equivalence of three graph problems.** $S$ is independent when no edge has both ends in $S$, that is when every edge has at least one end outside $S$: it is the definition of cover for the nodes outside. Moreover "between $a$ and $b$ an edge is missing in $G$" means "there is an edge in $\overline G$": $S$ is independent in $G$ when every pair of it is connected in $\overline G$. $\square$

**One for all, first line.** Let $f$ be the reduction, computed in time $p(n)$, and $D$ the algorithm for $B$, which takes $q(m)$ steps on inputs $m$ long. The text of $f(x)$ is at most $p(n)$ long, because in $p(n)$ steps no more can be written. The program "compute $f(x)$, then use $D$" takes at most $p(n)+q(p(n))$ steps: a polynomial. $\square$

**Second line.** If $B$ is NP-complete and is in P, every $A\in NP$ has $A\le_pB$, so $A\in P$ by the first line. $\square$

**Third line.** For every $A\in NP$ we have $A\le_pB\le_pC$, and composing the two functions the time stays polynomial, as above. $\square$

## Worked examples {#esempi}

::: esempio Vertex cover and independent set
The museum has $7$ rooms and we ask whether $3$ cameras are enough.

**The translation.** Same graph, threshold $7-3=4$: are there $4$ rooms no two of which have a direct corridor?

**The double arrow.** A cover with at most $3$ nodes leaves out at least $4$, independent. Four independent ones leave out $3$ nodes that cover.

**The cost.** We copy the graph and do a subtraction. The two offices of the museum can celebrate together.
:::

::: esempio Partition problem
**Partition**: can some numbers be divided into two groups with the same sum? It reduces to the [fixed sum](unit:p-np-e-np-completezza-1).

**The translation.** If the total $s$ is even, the same numbers and target $\tfrac s2$. If it is odd, we produce a question whose answer is no, for example numbers $\{2\}$ and target $1$.

**The check.** A group that makes $\tfrac s2$ leaves in the other $s-\tfrac s2=\tfrac s2$.
:::

The program has a **single** search method, for independent sets, and solves with it the other two problems too. Then it checks the answers by trying everything.

```python One method, three problems
import random
from itertools import combinations

def independent(n, A):
    """The largest set without edges: a node with neighbours is taken or left."""
    def search(free):
        picked = max(free, key=lambda v: len(A[v] & free), default=None)
        if picked is None or not A[picked] & free:
            return free
        without = search(free - {picked})
        with_it = {picked} | search(free - {picked} - A[picked])
        return max(without, with_it, key=len)
    return search(set(range(n)))

def cover(n, A):
    return set(range(n)) - independent(n, A)

def clique(n, A):
    reversed_graph = [set(range(n)) - A[v] - {v} for v in range(n)]
    return independent(n, reversed_graph)

random.seed(1972)
for n, p in ((8, 0.3), (9, 0.5), (10, 0.7)):
    edges = [e for e in combinations(range(n), 2) if random.random() < p]
    A = [{b for a, b in edges if a == v} | {a for a, b in edges if b == v} for v in range(n)]
    groups = [set(g) for k in range(n + 1) for g in combinations(range(n), k)]
    truth = (
        max(len(g) for g in groups if not any({a, b} <= g for a, b in edges)),
        min(len(g) for g in groups if all(a in g or b in g for a, b in edges)),
        max(len(g) for g in groups if all(b in A[a] for a, b in combinations(sorted(g), 2))),
    )
    found = tuple(len(f(n, A)) for f in (independent, cover, clique))
    print(n, "nodes,", len(edges), "edges:", found, found == truth)
>>> uscita
8 nodes, 14 edges: (4, 4, 3) True
9 nodes, 15 edges: (4, 5, 3) True
10 nodes, 33 edges: (3, 7, 4) True
```

The first two numbers of every triple add up to the number of nodes: it is the first equivalence, read on the data.

## Common mistakes {#errori}

::: errore Wrong direction of a reduction
It shows that the new one is at most as hard as the other. To say that it is **at least** as hard the arrow starts from the known NP-complete problem and arrives at the new one.
:::

::: errore Equivalence proved in one direction only
Turning solutions into solutions is half the work. We must also show that, when the translated question has answer yes, the starting one had it too.
:::

::: errore Approximability of equivalent problems
A cover at most **twice** as large as the best is found at once. For independent sets no such guarantee is possible, if $P\ne NP$. With $100$ nodes, covers of $49$ and of $98$ leave out $51$ and $2$ nodes: a factor of two has become twenty-five.
:::

## Exercises {#esercizi}

::: esercizio Three parameters of a cycle [base]
In a cycle of $5$ nodes find the size of the largest independent set, of the smallest cover, of the largest clique. And in a cycle of $6$?
>>> soluzione
**Five.** Independent: $2$. Cover: $5-2=3$. Clique: $2$, an edge.
---
**Six.** Every other node: $3$. Cover $3$. Clique $2$.
:::

::: esercizio Use of a known NP-complete problem [base]
You know that $X$ is NP-complete. Which statement proves that $Y$ is NP-hard: $X\le_pY$ or $Y\le_pX$? And which follows from the mere fact that $Y\in NP$?
>>> soluzione
**NP-hard.** $X\le_pY$: whoever solves $Y$ solves $X$, and hence all of NP.
---
**From merely being in NP.** $Y\le_pX$, because every problem of NP reduces to an NP-complete problem.
:::

::: esercizio Subgraph isomorphism [medio]
**Subgraph**: given two graphs $G$ and $M$, is there a copy of $M$ inside $G$ (different nodes, with at least the edges of $M$)? Prove that it is NP-complete, knowing that clique is.
>>> soluzione
**In NP.** Certificate: to which node of $G$ each node of $M$ corresponds. We check the edges.
---
**The reduction.** From the question "does $G$ have a clique of $k$ nodes?" we pass to $\langle G,M\rangle$, with $M$ the graph of $k$ nodes all connected to one another. It is built in time $k^2$.
---
**The double arrow.** A copy of $M$ in $G$ is a clique of $k$ nodes, and vice versa.
:::

::: esercizio Vertex cover within factor two [medio]
While an uncovered edge remains, take **both** its ends. Prove that the cover obtained has at most twice as many nodes as the best.
>>> soluzione
**The chosen edges.** Two edges chosen at different moments have no ends in common: the second was uncovered. Let them be $m$: the cover has $2m$ nodes.
---
**The limit.** Any cover must touch each of those $m$ edges, and a node touches at most one: at least $m$ nodes are needed.
---
**The ratio.** $2m\le2\cdot OPT$. $\square$
:::

::: esercizio Reduction from subset sum to partition [avanzato]
Reduce the fixed sum (positive numbers $a_1,\dots,a_n$, target $T$, total $s\ge T$) to partition, adding two numbers. Prove the double arrow.
>>> soluzione
**The two numbers.** $u=2s-T$ and $v=s+T$. The new total is $s+2s-T+s+T=4s$: every group must make $2s$.
---
**If the sum T exists.** Those numbers with $u$ make $T+2s-T=2s$. The others with $v$ make $s-T+s+T=2s$.
---
**If the partition exists.** $u+v=3s>2s$: they are in different groups. In the group of $u$ the other numbers make $2s-(2s-T)=T$. $\square$
:::

## Did you get it? {#domande}

::: domanda Consequences of a polynomial algorithm
Someone finds a polynomial algorithm for the cover of a graph. What follows?
( ) That undecidable problems become decidable. | They stay out: NP contains only decidable problems.
( ) That independent set is fast too, and nothing else. | Cover is NP-complete: much more follows.
(x) That every problem of NP is in P. | Each one reduces to cover.
:::

::: domanda Requirements of a polynomial reduction
Which conditions must $f$ respect for $A\le_pB$?
(x) To preserve the answer in both directions and be computed in polynomial time. | They are the two parts of the definition.
( ) To turn only the yes into yes. | The no must become no as well.
( ) To be invertible. | It can send different questions to the same one.
:::

::: domanda Practical use of NP-completeness
Your boss asks you for a fast and exact method for a problem, and you prove that it is NP-complete. What have you told them?
( ) That every concrete case of the problem is intractable. | Many real cases are solved well.
( ) That the method is impossible. | Nobody has proved it: it depends on P and NP.
(x) That finding it would also solve thousands of other problems on which people have been searching for decades. | It is wiser to settle for something less.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Independent set, vertex cover and clique are the same question, seen from three sides.
- A polynomial reduction transports fast algorithms backwards and difficulty forwards.
- An NP-complete problem is in NP and receives reductions from every problem of NP.
- Solving one of them quickly would mean $P=NP$.
:::

**Before this lesson**: [The classes P and NP](unit:p-np-e-np-completezza-1), [Reductions and Rice's theorem](unit:indecidibilita-e-riduzioni-3).

**After this lesson**: [The Cook-Levin theorem](unit:p-np-e-np-completezza-3).

**Further reading**: M. R. Garey, D. S. Johnson, *Computers and Intractability*, 1979; R. M. Karp, *Reducibility among Combinatorial Problems*, 1972.
