---
unit: grafi-e-alberi-2
titolo: Degrees, paths, trees
sottotitolo: The vocabulary of graphs, the table that describes them, and the most economical way of keeping everything connected
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Twenty towns to be connected
Twenty mountain towns have no roads. We want to build **as few roads as possible**, each between two towns, so that from every town every other can be reached, possibly passing through intermediate towns. How many are needed? And does it depend on how they are chosen?
:::

They can be put in a line, in a star around the most central one, in clusters. The possible drawings are a number with twenty-four digits. And yet the answer is the same for all, and is found without looking at a single one. To find it we need the right words: path, cycle, connected, tree.

## The idea in words {#idea}

::: idea Connecting without waste
A network has no waste when every edge is indispensable: removing any one splits it in two. An edge is superfluous when its ends are already joined by another road, that is when it lies on a **closed loop**. A connected network without loops is called a **tree**.
:::

The name comes from branches. An ant on a branch can reach every leaf, and the road is forced: two branches that have separated stay separate up to the tip.

The analogy has two limits.

- A plant has a base from which everything begins. In a tree of mathematics every node can act as the root, and the choice is ours.
- In nature two branches may graft together. Here a single graft is enough, and the network stops being a tree.

## The guided experiment {#esperimento}

::: previsione How many roads
What is the smallest number of roads that connects the twenty towns?
( ) $10$, one for every two towns.
(x) $19$
( ) $20$, one per town.
( ) $190$, one for every pair.
>>> esito
At the beginning there are twenty separate groups, one per town. A new road joins at most two groups, hence it removes at most one. To go from twenty groups to one at least nineteen are needed. And nineteen are enough, provided each joins two different groups.
:::

::: laboratorio grafi
{"vista":"albero","nodi":{"A":[6,48],"B":[36,10],"C":[72,10],"D":[36,88],"E":[72,74],"F":[96,42]},"archi":[["A","B",4],["A","D",2],["B","D",1],["B","C",5],["D","E",8],["B","E",6],["C","E",2],["C","F",6],["E","F",3]],"scelte":[{"nome":"Six towns","archi":[["A","B",4],["A","D",2],["B","D",1],["B","C",5],["D","E",8],["B","E",6],["C","E",2],["C","F",6],["E","F",3]]},{"nome":"Other costs","archi":[["A","B",1],["A","D",3],["B","D",2],["B","C",6],["D","E",5],["B","E",4],["C","E",7],["C","F",9],["E","F",8]]}]}
---
The roads are offered from the cheapest. Before every step predict: will it be taken or discarded? Count the separate groups, that is the colours, at every road taken and at every road discarded. Then change the costs: how many roads remain at the end?
:::

Every road taken makes one colour disappear, every road discarded leaves them as they were. With six towns five are always taken. The costs decide **which**, the number of towns decides **how many**.

## The formalism {#formalismo}

A **simple graph** $G=(V,E)$ has a finite set $V$ of $n$ nodes and a set $E$ of $m$ edges, each formed by two different nodes. Two nodes joined by an edge are called **adjacent**, or neighbours.

::: definizione Walks, paths, cycles
- A **walk** of length $k$ is a sequence $v_0,v_1,\dots,v_k$ of nodes, each adjacent to the next.
- A **path** is a walk without repeated nodes. A **cycle** returns to its starting point, has at least three nodes and repeats only the first.
- The **distance** between two nodes is the length of the shortest path that joins them.
:::

"Being joined by a walk" is an equivalence relation: its classes are the **connected components**. A graph is connected if it has only one.

Some families recur often. In the **complete** graph $K_n$ all are neighbours of all, and the edges are $\binom n2$. In a **bipartite** graph the nodes are divided into two teams and every edge goes from one to the other: people and jobs, students and courses.

A computer sees no drawings. We give it a table: the **adjacency matrix** $A$, with $a_{ij}=1$ if $i$ and $j$ are neighbours and $0$ otherwise.

::: lettura One row, one node
{"w":420,"h":244,"items":[{"t":"line","p":[40.0,77.0,40.0,159.0],"c":"force2","w":2.4,"parte":"s"},{"t":"line","p":[52.9,71.0,95.1,107.0],"c":"force","w":3.4,"parte":"r"},{"t":"line","p":[52.9,165.0,95.1,129.0],"c":"force","w":3.4,"parte":"r"},{"t":"line","p":[117.1,103.7,140.9,66.3],"c":"force","w":3.4,"parte":"r"},{"t":"line","p":[158.8,66.5,181.2,103.5],"c":"force2","w":2.4,"parte":"s"},{"t":"circle","p":[40,60,17],"c":"body","parte":"n"},{"t":"poly","pts":[[57.0,60.0],[56.9,58.5],[56.7,57.0],[56.4,55.6],[56.0,54.2],[55.4,52.8],[54.7,51.5],[53.9,50.2],[53.0,49.1],[52.0,48.0],[50.9,47.0],[49.8,46.1],[48.5,45.3],[47.2,44.6],[45.8,44.0],[44.4,43.6],[43.0,43.3],[41.5,43.1],[40.0,43.0],[38.5,43.1],[37.0,43.3],[35.6,43.6],[34.2,44.0],[32.8,44.6],[31.5,45.3],[30.2,46.1],[29.1,47.0],[28.0,48.0],[27.0,49.1],[26.1,50.2],[25.3,51.5],[24.6,52.8],[24.0,54.2],[23.6,55.6],[23.3,57.0],[23.1,58.5],[23.0,60.0],[23.1,61.5],[23.3,63.0],[23.6,64.4],[24.0,65.8],[24.6,67.2],[25.3,68.5],[26.1,69.8],[27.0,70.9],[28.0,72.0],[29.1,73.0],[30.2,73.9],[31.5,74.7],[32.8,75.4],[34.2,76.0],[35.6,76.4],[37.0,76.7],[38.5,76.9],[40.0,77.0],[41.5,76.9],[43.0,76.7],[44.4,76.4],[45.8,76.0],[47.2,75.4],[48.5,74.7],[49.8,73.9],[50.9,73.0],[52.0,72.0],[53.0,70.9],[53.9,69.8],[54.7,68.5],[55.4,67.2],[56.0,65.8],[56.4,64.4],[56.7,63.0],[56.9,61.5],[57.0,60.0]],"close":true,"c":"ax","w":2.2,"parte":"n"},{"t":"text","p":[40,65.5],"s":"1","c":"ax","size":16,"parte":"n"},{"t":"circle","p":[40,176,17],"c":"body","parte":"n"},{"t":"poly","pts":[[57.0,176.0],[56.9,174.5],[56.7,173.0],[56.4,171.6],[56.0,170.2],[55.4,168.8],[54.7,167.5],[53.9,166.2],[53.0,165.1],[52.0,164.0],[50.9,163.0],[49.8,162.1],[48.5,161.3],[47.2,160.6],[45.8,160.0],[44.4,159.6],[43.0,159.3],[41.5,159.1],[40.0,159.0],[38.5,159.1],[37.0,159.3],[35.6,159.6],[34.2,160.0],[32.8,160.6],[31.5,161.3],[30.2,162.1],[29.1,163.0],[28.0,164.0],[27.0,165.1],[26.1,166.2],[25.3,167.5],[24.6,168.8],[24.0,170.2],[23.6,171.6],[23.3,173.0],[23.1,174.5],[23.0,176.0],[23.1,177.5],[23.3,179.0],[23.6,180.4],[24.0,181.8],[24.6,183.2],[25.3,184.5],[26.1,185.8],[27.0,186.9],[28.0,188.0],[29.1,189.0],[30.2,189.9],[31.5,190.7],[32.8,191.4],[34.2,192.0],[35.6,192.4],[37.0,192.7],[38.5,192.9],[40.0,193.0],[41.5,192.9],[43.0,192.7],[44.4,192.4],[45.8,192.0],[47.2,191.4],[48.5,190.7],[49.8,189.9],[50.9,189.0],[52.0,188.0],[53.0,186.9],[53.9,185.8],[54.7,184.5],[55.4,183.2],[56.0,181.8],[56.4,180.4],[56.7,179.0],[56.9,177.5],[57.0,176.0]],"close":true,"c":"ax","w":2.2,"parte":"n"},{"t":"text","p":[40,181.5],"s":"2","c":"ax","size":16,"parte":"n"},{"t":"circle","p":[108,118,17],"c":"body","parte":"r"},{"t":"poly","pts":[[125.0,118.0],[124.9,116.5],[124.7,115.0],[124.4,113.6],[124.0,112.2],[123.4,110.8],[122.7,109.5],[121.9,108.2],[121.0,107.1],[120.0,106.0],[118.9,105.0],[117.8,104.1],[116.5,103.3],[115.2,102.6],[113.8,102.0],[112.4,101.6],[111.0,101.3],[109.5,101.1],[108.0,101.0],[106.5,101.1],[105.0,101.3],[103.6,101.6],[102.2,102.0],[100.8,102.6],[99.5,103.3],[98.2,104.1],[97.1,105.0],[96.0,106.0],[95.0,107.1],[94.1,108.2],[93.3,109.5],[92.6,110.8],[92.0,112.2],[91.6,113.6],[91.3,115.0],[91.1,116.5],[91.0,118.0],[91.1,119.5],[91.3,121.0],[91.6,122.4],[92.0,123.8],[92.6,125.2],[93.3,126.5],[94.1,127.8],[95.0,128.9],[96.0,130.0],[97.1,131.0],[98.2,131.9],[99.5,132.7],[100.8,133.4],[102.2,134.0],[103.6,134.4],[105.0,134.7],[106.5,134.9],[108.0,135.0],[109.5,134.9],[111.0,134.7],[112.4,134.4],[113.8,134.0],[115.2,133.4],[116.5,132.7],[117.8,131.9],[118.9,131.0],[120.0,130.0],[121.0,128.9],[121.9,127.8],[122.7,126.5],[123.4,125.2],[124.0,123.8],[124.4,122.4],[124.7,121.0],[124.9,119.5],[125.0,118.0]],"close":true,"c":"force","w":2.2,"parte":"r"},{"t":"text","p":[108,123.5],"s":"3","c":"force","size":16,"parte":"r"},{"t":"circle","p":[150,52,17],"c":"body","parte":"n"},{"t":"poly","pts":[[167.0,52.0],[166.9,50.5],[166.7,49.0],[166.4,47.6],[166.0,46.2],[165.4,44.8],[164.7,43.5],[163.9,42.2],[163.0,41.1],[162.0,40.0],[160.9,39.0],[159.8,38.1],[158.5,37.3],[157.2,36.6],[155.8,36.0],[154.4,35.6],[153.0,35.3],[151.5,35.1],[150.0,35.0],[148.5,35.1],[147.0,35.3],[145.6,35.6],[144.2,36.0],[142.8,36.6],[141.5,37.3],[140.2,38.1],[139.1,39.0],[138.0,40.0],[137.0,41.1],[136.1,42.2],[135.3,43.5],[134.6,44.8],[134.0,46.2],[133.6,47.6],[133.3,49.0],[133.1,50.5],[133.0,52.0],[133.1,53.5],[133.3,55.0],[133.6,56.4],[134.0,57.8],[134.6,59.2],[135.3,60.5],[136.1,61.8],[137.0,62.9],[138.0,64.0],[139.1,65.0],[140.2,65.9],[141.5,66.7],[142.8,67.4],[144.2,68.0],[145.6,68.4],[147.0,68.7],[148.5,68.9],[150.0,69.0],[151.5,68.9],[153.0,68.7],[154.4,68.4],[155.8,68.0],[157.2,67.4],[158.5,66.7],[159.8,65.9],[160.9,65.0],[162.0,64.0],[163.0,62.9],[163.9,61.8],[164.7,60.5],[165.4,59.2],[166.0,57.8],[166.4,56.4],[166.7,55.0],[166.9,53.5],[167.0,52.0]],"close":true,"c":"ax","w":2.2,"parte":"n"},{"t":"text","p":[150,57.5],"s":"4","c":"ax","size":16,"parte":"n"},{"t":"circle","p":[190,118,17],"c":"body","parte":"n"},{"t":"poly","pts":[[207.0,118.0],[206.9,116.5],[206.7,115.0],[206.4,113.6],[206.0,112.2],[205.4,110.8],[204.7,109.5],[203.9,108.2],[203.0,107.1],[202.0,106.0],[200.9,105.0],[199.8,104.1],[198.5,103.3],[197.2,102.6],[195.8,102.0],[194.4,101.6],[193.0,101.3],[191.5,101.1],[190.0,101.0],[188.5,101.1],[187.0,101.3],[185.6,101.6],[184.2,102.0],[182.8,102.6],[181.5,103.3],[180.2,104.1],[179.1,105.0],[178.0,106.0],[177.0,107.1],[176.1,108.2],[175.3,109.5],[174.6,110.8],[174.0,112.2],[173.6,113.6],[173.3,115.0],[173.1,116.5],[173.0,118.0],[173.1,119.5],[173.3,121.0],[173.6,122.4],[174.0,123.8],[174.6,125.2],[175.3,126.5],[176.1,127.8],[177.0,128.9],[178.0,130.0],[179.1,131.0],[180.2,131.9],[181.5,132.7],[182.8,133.4],[184.2,134.0],[185.6,134.4],[187.0,134.7],[188.5,134.9],[190.0,135.0],[191.5,134.9],[193.0,134.7],[194.4,134.4],[195.8,134.0],[197.2,133.4],[198.5,132.7],[199.8,131.9],[200.9,131.0],[202.0,130.0],[203.0,128.9],[203.9,127.8],[204.7,126.5],[205.4,125.2],[206.0,123.8],[206.4,122.4],[206.7,121.0],[206.9,119.5],[207.0,118.0]],"close":true,"c":"ax","w":2.2,"parte":"n"},{"t":"text","p":[190,123.5],"s":"5","c":"ax","size":16,"parte":"n"},{"t":"poly","pts":[[238,104],[402,104],[402,140],[238,140]],"close":true,"c":"force","w":2.6,"parte":"r"},{"t":"text","p":[226,64],"s":"1","c":"muted","size":14},{"t":"text","p":[256,33],"s":"1","c":"muted","size":14},{"t":"text","p":[256,64],"s":"0","c":"muted","size":17},{"t":"text","p":[288,64],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[320,64],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[352,64],"s":"0","c":"muted","size":17},{"t":"text","p":[384,64],"s":"0","c":"muted","size":17},{"t":"text","p":[226,96],"s":"2","c":"muted","size":14},{"t":"text","p":[288,33],"s":"2","c":"muted","size":14},{"t":"text","p":[256,96],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[288,96],"s":"0","c":"muted","size":17},{"t":"text","p":[320,96],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[352,96],"s":"0","c":"muted","size":17},{"t":"text","p":[384,96],"s":"0","c":"muted","size":17},{"t":"text","p":[226,128],"s":"3","c":"muted","size":14},{"t":"text","p":[320,33],"s":"3","c":"muted","size":14},{"t":"text","p":[256,128],"s":"1","c":"force","size":17,"parte":"r"},{"t":"text","p":[288,128],"s":"1","c":"force","size":17,"parte":"r"},{"t":"text","p":[320,128],"s":"0","c":"muted","size":17},{"t":"text","p":[352,128],"s":"1","c":"force","size":17,"parte":"r"},{"t":"text","p":[384,128],"s":"0","c":"muted","size":17},{"t":"text","p":[226,160],"s":"4","c":"muted","size":14},{"t":"text","p":[352,33],"s":"4","c":"muted","size":14},{"t":"text","p":[256,160],"s":"0","c":"muted","size":17},{"t":"text","p":[288,160],"s":"0","c":"muted","size":17},{"t":"text","p":[320,160],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[352,160],"s":"0","c":"muted","size":17},{"t":"text","p":[384,160],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[226,192],"s":"5","c":"muted","size":14},{"t":"text","p":[384,33],"s":"5","c":"muted","size":14},{"t":"text","p":[256,192],"s":"0","c":"muted","size":17},{"t":"text","p":[288,192],"s":"0","c":"muted","size":17},{"t":"text","p":[320,192],"s":"0","c":"muted","size":17},{"t":"text","p":[352,192],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[384,192],"s":"0","c":"muted","size":17},{"t":"text","p":[320.0,232],"s":"1 + 1 + 0 + 1 + 0 = 3","c":"force","size":15,"parte":"r"}]}
---
$$\parte{r}{\sum_{j}a_{3j}=\deg(3)=3}\qquad\parte{s}{a_{ij}=a_{ji}}$$

[r] $\deg(3)=3$ : row $3$ lists the neighbours of node $3$, and its sum is the degree
[s] $a_{ij}=a_{ji}$ : every edge appears twice, on the two sides of the diagonal: the table is symmetric
[n] $1,\dots,5$ : the nodes, in the order chosen for rows and columns
:::

::: legge Counting walks with a product
Entry $(i,j)$ of $A^k$ is the number of walks of length $k$ from $i$ to $j$.
:::

It is a surprising law: the product of matrices, born to compose transformations, counts roads. The reason is in the formula $(A^2)_{ij}=\sum_\ell a_{i\ell}a_{\ell j}$, which adds $1$ for every intermediate stop $\ell$ adjacent to both.

::: definizione Tree
A **tree** is a connected graph without cycles. The nodes of degree $1$ are called **leaves**.
:::

::: legge Four ways of saying tree
For a graph with $n$ nodes the following statements are equivalent.

- It is connected and without cycles.
- It is connected and has $n-1$ edges.
- It is without cycles and has $n-1$ edges.
- Between any two nodes there is a path, and only one.
:::

Inside every connected graph there is a tree that touches all its nodes: remove an edge from a cycle, then from another, until the cycles run out. It is called a **spanning tree**, and it is the skeleton of the network.

::: approfondimento Drawing without crossings
A graph is **planar** if it can be drawn without the edges cutting one another. The drawing divides the sheet into $f$ regions, counting the outer one too. Euler found that for a connected graph $n-m+f=2$ always holds. With trees we see why. A tree has $m=n-1$ and a single region: $n-(n-1)+1=2$. Every added edge closes a cycle and cuts a region in two: $m$ and $f$ grow together, and the total remains $2$. It holds for solids too, where a cube has $8-12+6=2$. The formula has a practical consequence: a printed circuit on a single layer can realise only planar graphs, and with $n\ge3$ nodes those have at most $3n-6$ edges. Five components all connected to one another ask for $10$, one more than the $9$ allowed: a second layer is needed.
:::

## The proofs {#dimostrazione}

**Edges and groups.** Start from $n$ nodes without edges and add the edges one at a time. If the two ends are in different components, the edge merges them and the components decrease by one. If they are in the same one, they were already joined by a path, which with the new edge forms a cycle, and the components remain as many as they were. Thus a graph with $c$ components has $m\ge n-c$ edges, with equality exactly when there are no cycles. $\square$

**The equivalences.** From the previous count, any two among "connected", "without cycles" and "$m=n-1$" give the third: it is the equality $m=n-c$ with $c=1$. The single path remains. If between two nodes there were two different paths, following one on the way out and the other on the way back, from the point where they separate to the one where they meet again, a cycle would be closed. Conversely a cycle offers two roads between two of its nodes. $\square$

**The walks.** By induction on $k$. For $k=1$ it is the definition of $A$. A walk of $k+1$ steps from $i$ to $j$ is one of $k$ steps up to a node $\ell$, followed by an edge from $\ell$ to $j$: in all $\sum_\ell(A^k)_{i\ell}\,a_{\ell j}=(A^{k+1})_{ij}$. $\square$

**Bipartite graphs and odd cycles.** A graph is bipartite if and only if all its cycles have even length. In a bipartite graph every step changes team, and to return to one's own an even number of steps is needed. Conversely, in every component fix a node and put in one team the nodes at even distance, in the other those at odd distance. An edge between two nodes of the same team would close, together with the two shortest paths, a loop of odd length, which contains an odd cycle. $\square$

## Worked examples {#esempi}

::: esempio Triangles and three-step tours
The graph of the reading has the edges $12,13,23,34,45$. How many two-step walks start from $3$ and return to $3$? How many triangles does it contain?

**There and back.** $(A^2)_{33}=1+1+0+1+0=3$. They are $3\,1\,3$, $3\,2\,3$, $3\,4\,3$: on the diagonal of $A^2$ we read the degrees.

**Three steps.** The diagonal of $A^3$ is $2,2,2,0,0$. The three-step tours are $6$.

**The triangles.** Every triangle is travelled starting from three nodes and in two directions, hence it counts six times: there is $1$. In social networks the same count measures how much friends are friends with one another.
:::

::: esempio Why propane is $\mathrm{C_3H_8}$
In alkanes the atoms form a tree. Every carbon has four bonds, every hydrogen one. How many hydrogens are there with $c$ carbon atoms?

**The nodes and the edges.** The nodes are $c+h$. In a tree the edges are $c+h-1$.

**The degrees.** Their sum is $4c+h$, and equals twice the edges: $4c+h=2(c+h-1)$.

**The result.** $h=2c+2$. Methane $\mathrm{CH_4}$, ethane $\mathrm{C_2H_6}$, propane $\mathrm{C_3H_8}$. The formula holds for every branched shape, because it uses only the fact that the molecule is a tree. With a ring, as in cyclohexane, there is one more edge and two fewer hydrogens.
:::

The program counts the components as the edges arrive, reads the powers of the matrix, and for few nodes lists all the possible trees.

```python Components, walks, trees
from itertools import combinations

def components(n, edges):
    group = list(range(n))
    for a, b in edges:
        gone, kept = group[a], group[b]
        group = [kept if g == gone else g for g in group]
    return len(set(group))

edges = [(0, 1), (0, 2), (1, 2), (2, 3), (3, 4)]
print("components:", [components(5, edges[:k]) for k in range(6)])

def times(A, B):
    return [[sum(x * y for x, y in zip(row, col)) for col in zip(*B)] for row in A]

A = [[int((i, j) in edges or (j, i) in edges) for j in range(5)] for i in range(5)]
A2 = times(A, A)
A3 = times(A2, A)
print("degrees:", [A2[i][i] for i in range(5)])
print("triangles:", sum(A3[i][i] for i in range(5)) // 6)

for n in range(2, 7):
    all_edges = list(combinations(range(n), 2))
    trees = sum(components(n, s) == 1 for s in combinations(all_edges, n - 1))
    print(n, trees, n ** (n - 2))
>>> uscita
components: [5, 4, 3, 3, 2, 1]
degrees: [2, 2, 3, 2, 1]
triangles: 1
2 1 1
3 3 3
4 16 16
5 125 125
6 1296 1296
```

The components go down from five to three, then the third edge closes the triangle and the number stays still. The last lines confirm a formula of Arthur Cayley: with $n$ numbered nodes the trees are $n^{n-2}$. For twenty towns it makes $20^{18}$, about $2.6\cdot10^{23}$.

## Common mistakes {#errori}

::: errore Deducing the tree from the number of edges alone
A triangle and an isolated node have $n=4$, $m=3=n-1$. The count is right, and yet there is a cycle and one node is cut off. Besides the number one of the other two properties is needed.
:::

::: errore Counting walks as paths
$A^k$ also counts whoever retraces their steps. In the graph of the example $(A^3)_{34}=4$, and yet there is only one path from $3$ to $4$. Counting the paths without repetitions is much harder, and no power of a matrix does it.
:::

::: errore Believing that a network without waste is the best
In a tree every failure isolates someone. Power grids and network links keep some extra edges on purpose: the cycles are the spare road.
:::

## Exercises {#esercizi}

::: esercizio From the table to the drawing [base]
An adjacency matrix has the rows $0\,1\,0\,1$, $\;1\,0\,1\,0$, $\;0\,1\,0\,1$, $\;1\,0\,1\,0$. Find the degrees, the number of edges and the drawing. Is it a tree? Is it bipartite?
>>> soluzione
**The numbers.** Every row adds up to $2$: degrees $2,2,2,2$ and $\tfrac82=4$ edges.
---
**The drawing.** $12,14,23,34$: a square.
---
**The answers.** It has a cycle and $4>3$ edges: the condition for a tree fails. The cycle is even: the teams are $\{1,3\}$ and $\{2,4\}$.
:::

::: esercizio Forests [base]
A network of $30$ computers is made of $4$ separate parts, all without cycles. How many cables does it have? How many are missing, at least, to connect everything? How many more cables could be added afterwards, at most?
>>> soluzione
**The cables.** $m=n-c=26$.
---
**To connect.** Every cable removes at most one component: $3$ are needed.
---
**The maximum.** The complete graph has $\binom{30}2=435$ edges. After laying $29$, $406$ remain.
:::

::: esercizio Counting the leaves [medio]
A tree has three nodes of degree $4$, two of degree $2$, and all the others are leaves. How many leaves does it have? Then prove that every tree with at least two nodes has at least two leaves.
>>> soluzione
**The count.** With $\ell$ leaves the nodes are $5+\ell$. The sum of the degrees is $12+4+\ell=2(5+\ell-1)$, hence $16+\ell=8+2\ell$ and $\ell=8$.
---
**In general.** The sum of the degrees is $2n-2$. If at most one node had degree $1$, the others would have at least $2$ and the sum would be at least $2(n-1)+1=2n-1$. Too much. $\square$
:::

::: esercizio The chess knight [medio]
The knight moves two squares in one direction and one in the other. Can it visit all the squares of a $5\times5$ board, each once, and with the last move return to the starting one?
>>> soluzione
**The graph.** The nodes are the $25$ squares, the edges the moves. Every move changes colour: the graph is bipartite, with white and black squares.
---
**The tour.** It would be a cycle of length $25$, odd. In a bipartite graph it is impossible. $\square$
---
**What remains possible.** An open tour, ending elsewhere: on $5\times5$ it exists, starting from a square of the more numerous colour.
:::

::: esercizio Three houses and three utilities [avanzato]
Three houses must each be connected to water, electricity and gas, without the pipes crossing. Prove that in the plane it is impossible, using $n-m+f=2$.
>>> soluzione
**The numbers.** $n=6$, $m=9$. If the drawing existed, it would have $f=2-6+9=5$ regions.
---
**The borders.** The graph is bipartite, houses on one side and utilities on the other: the cycles have at least $4$ edges, and so does the border of every region.
---
**Counting twice.** Every edge is on the border of at most two regions: $4f\le2m$, that is $20\le18$. Absurd. $\square$
---
**A way out.** On a doughnut the formula becomes $n-m+f=0$, and the drawing succeeds. On a circuit board one goes to the other side.
:::

## Did you get it? {#domande}

::: domanda Adding an edge
An edge is added to a tree between two nodes already present. How many cycles appear?
( ) None, if the nodes are far apart. | Between two nodes of a tree there is always a path, near or far.
(x) Exactly one. | The path between the two nodes was unique, and the new edge closes it.
( ) It depends on the degree of the two nodes. | The degree is irrelevant: what counts is how many paths joined them.
:::

::: domanda An entry of $A^2$
In a network of friendships $(A^2)_{ij}=4$ with $i\neq j$. What does it mean?
(x) $i$ and $j$ have four friends in common. | Every two-step walk goes through a friend of both.
( ) $i$ and $j$ have been friends for four years. | The matrix knows only who is adjacent to whom.
( ) The distance between $i$ and $j$ is four. | The distance is at most two, because two steps are enough.
:::

::: domanda Recognising a tree
A graph has $50$ nodes and $49$ edges. What can be concluded?
( ) It is a tree. | It could have a cycle on one side and an isolated node on the other.
( ) It is connected. | It holds only if we know there are no cycles.
(x) It is connected exactly when it has no cycles. | With $m=n-1$ the two properties go together.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Adjacency matrix: the rows give the degrees, the powers count walks.
- Every new edge removes a component or closes a cycle.
- Tree: connected, without cycles, $n-1$ edges, a single path between two nodes.
- Bipartite is equivalent to "no odd cycle".
:::

**Before this lesson**: [Bridges, friendships, routes](unit:grafi-e-alberi-1), [Product, inverse, determinant](unit:matrici-e-determinanti-2).

**After this lesson**: [Visiting, connecting, colouring](unit:grafi-e-alberi-3).

**Further reading**: R. Diestel, *Graph Theory*, chapter 1; M. Aigner and G. Ziegler, *Proofs from THE BOOK*, the four proofs of Cayley's formula.
