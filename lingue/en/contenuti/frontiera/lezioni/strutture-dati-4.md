---
unit: strutture-dati-4
titolo: Heaps and union-find structures
sottotitolo: The most urgent, the group one belongs to, the last used, the prefix: four questions and four made-to-measure shapes
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Priority queue in an emergency department
In an emergency department people arrive with different urgencies. At every moment we need to know who is the **most urgent**, and only that one: the order of the others will still change. A sorted list would do too much work, any old list too little. Is there a structure that keeps just enough order?
:::

The question holds in general. A structure that answers everything pays for everything. When the program asks **one** question only, a structure built for that one pays. This lesson presents four.

## The idea in words {#idea}

::: idea A tournament that remembers only the winner
At the end of a knockout tournament the champion is known. Who is second remains uncertain: he could have lost in the first round precisely against the champion. The matches have produced a **partial** order: everyone is weaker than whoever beat him. If the champion withdraws, a few matches, along his road, are enough to find the new one.
:::

The **heap** is this tournament always kept up to date. On top the smallest, under every node two larger ones, and no promise between siblings.

The analogy has two limits.

- In a tournament the matches are all played at the beginning. In the heap arrivals continue, and each plays only against those met while going up.
- A player has a strength that changes from one day to the next. Here the comparison always gives the same answer, and this is what allows us not to play again.

## The guided experiment {#esperimento}

::: previsione Position of the maximum in a heap
In a heap with the **minimum** on top there are $15$ different numbers, on four full levels. In how many places can the largest number be?
( ) In one only, the last.
( ) In fourteen: anywhere except on top.
(x) In eight.
( ) In two.
>>> esito
The maximum cannot have children, which would have to be larger than it. So it lies among the nodes without children, which on the last level are eight, and can be in any of them. A heap answers "who is the minimum?" at once and for the maximum must look at half the nodes.
:::

::: laboratorio strutture
{"vista":"mucchio","scelte":[{"nome":"arrivals and departures","mosse":[9,5,7,2,8,"togli",3,"togli"],"passo":8},{"nome":"all going up","mosse":[7,6,5,4,3,2,1],"passo":5},{"nome":"sorting with the heap","mosse":[4,1,3,2,"togli","togli","togli","togli"],"passo":11}]}
---
Look at the tree and the row of boxes together: the left child of place $k$ is at $2k+1$. When the minimum is removed, who takes its place, and why precisely the last?
:::

Removing the top, the tree must lose a node, and the only one that can be removed without leaving gaps is the last. We put it on top and make it go down, exchanging it each time with the **smaller** of its two children.

## The formalism {#formalismo}

::: definizione Heap
A **heap** is an array $v$ of length $n$ in which $v[k]\le v[2k+1]$ and $v[k]\le v[2k+2]$, whenever those places exist. It is read as a tree filled level by level, from left to right.
:::

::: lettura A tree without arrows
{"w":384,"h":240,"items":[{"t":"line","p":[136.2,39.5,103.8,66.5],"c":"force3","w":2.4,"parte":"g"},{"t":"line","p":[163.8,39.5,196.2,66.5],"c":"muted","w":1.6},{"t":"line","p":[79.5,92.6,64.5,113.4],"c":"force2","w":2.4,"parte":"f"},{"t":"line","p":[100.5,92.6,115.5,113.4],"c":"force2","w":2.4,"parte":"f"},{"t":"line","p":[200.7,93.4,189.3,112.6],"c":"muted","w":1.6},{"t":"circle","p":[150,28,17],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"g"},{"t":"text","p":[150,33.6],"s":"2","c":"force3","size":16,"parte":"g"},{"t":"poly","pts":[[20,172],[66,172],[66,208],[20,208]],"close":true,"c":"force3","w":1.8,"parte":"g"},{"t":"text","p":[43.0,195.95],"s":"2","c":"force3","size":17,"parte":"g"},{"t":"text","p":[43,226],"s":"0","c":"force3","size":13,"parte":"g"},{"t":"circle","p":[90,78,17],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"k"},{"t":"text","p":[90,83.6],"s":"5","c":"force","size":16,"parte":"k"},{"t":"poly","pts":[[66,172],[112,172],[112,208],[66,208]],"close":true,"c":"force","w":1.8,"parte":"k"},{"t":"text","p":[89.0,195.95],"s":"5","c":"force","size":17,"parte":"k"},{"t":"text","p":[89,226],"s":"1","c":"force","size":13,"parte":"k"},{"t":"circle","p":[210,78,17],"c":"muted","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[210,83.6],"s":"3","c":"muted","size":16},{"t":"poly","pts":[[112,172],[158,172],[158,208],[112,208]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[135.0,195.95],"s":"3","c":"muted","size":17},{"t":"text","p":[135,226],"s":"2","c":"muted","size":13},{"t":"circle","p":[54,128,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"f"},{"t":"text","p":[54,133.6],"s":"9","c":"force2","size":16,"parte":"f"},{"t":"poly","pts":[[158,172],[204,172],[204,208],[158,208]],"close":true,"c":"force2","w":1.8,"parte":"f"},{"t":"text","p":[181.0,195.95],"s":"9","c":"force2","size":17,"parte":"f"},{"t":"text","p":[181,226],"s":"3","c":"force2","size":13,"parte":"f"},{"t":"circle","p":[126,128,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"f"},{"t":"text","p":[126,133.6],"s":"6","c":"force2","size":16,"parte":"f"},{"t":"poly","pts":[[204,172],[250,172],[250,208],[204,208]],"close":true,"c":"force2","w":1.8,"parte":"f"},{"t":"text","p":[227.0,195.95],"s":"6","c":"force2","size":17,"parte":"f"},{"t":"text","p":[227,226],"s":"4","c":"force2","size":13,"parte":"f"},{"t":"circle","p":[180,128,17],"c":"muted","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[180,133.6],"s":"8","c":"muted","size":16},{"t":"poly","pts":[[250,172],[296,172],[296,208],[250,208]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[273.0,195.95],"s":"8","c":"muted","size":17},{"t":"text","p":[273,226],"s":"5","c":"muted","size":13},{"t":"text","p":[306,195],"s":"the values","c":"muted","size":13,"a":"start"},{"t":"text","p":[306,226],"s":"the places","c":"muted","size":13,"a":"start"}]}
---
$$\parte{g}{\Bigl\lfloor\frac{k-1}2\Bigr\rfloor}\;\longleftarrow\;\parte{k}{k}\;\longrightarrow\;\parte{f}{2k+1,\;2k+2}$$

[k] $k$ : a place in the row, counting from zero
[g] $\lfloor\tfrac{k-1}2\rfloor$ : the place of the parent: it is calculated, and no arrow has to be stored
[f] $2k+1$ : the places of the two children
:::

The tree always has $\lfloor\log_2n\rfloor+1$ levels: the shape is fixed by $n$. Adding means putting at the end and letting it rise; removing the minimum, putting the last on top and letting it sink. Both cost at most about $\log_2n$ exchanges.

::: definizione Union-find structure
A **union-find** structure keeps a division of $n$ objects into groups. `find(x)` says the representative of the group of $x$; `union(x, y)` merges two groups. Every group is a tree in which each points to its parent and the root is the representative.
:::

Two devices keep it low. The root of the **smaller** group is hung under that of the larger. While climbing to look for the root, every node met is **reattached** directly to it.

::: laboratorio strutture
{"vista":"gruppi","nomi":"ABCDEFGH","scelte":[{"nome":"as it comes","basso":false,"accorcia":false,"legami":["BA","CB","DC","ED","FE","GF","HG"]},{"nome":"the small under the large","basso":true,"accorcia":false,"legami":["AB","CD","EF","GH","AC","EG","AE","HD"]},{"nome":"shortening the road","basso":true,"accorcia":true,"legami":["AB","CD","EF","GH","AC","EG","AE","HD"]}]}
---
In the first case the links arrive in a row: how long is the road from $A$ to the root? In the other two, when two groups of four are merged, how tall does the tree become? The last link, between $H$ and $D$, is useless: what does it change all the same in the third case?
:::

::: legge Height of the trees of the groups
Always hanging the smaller group under the larger, a node lies at a distance of at most $\log_2n$ from the root.
:::

The four questions and their structures:

| Question | Structure | Cost |
|---|---|---|
| who is the minimum? | heap | reading $1$, changing $\log_2n$ |
| are $x$ and $y$ in the same group? | union-find | almost $1$ |
| who has gone unused the longest? | hash table and double list | $1$ on average |
| which words begin like this? | prefix tree | the length of the prefix |

::: approfondimento Inverse Ackermann function
The idea of groups connected to the root dates from $1964$, by Bernard Galler and Michael Fischer. Programmers soon added the two devices, because they worked very well, without knowing how well. It took eleven years. In $1975$ Robert Tarjan proved that the average cost of an operation grows like the inverse of the Ackermann function: a function worth at most $4$ for any number of objects that could ever be put in a computer, and which nevertheless tends to infinity. It looked like a defect of the proof, and some tried to lower it to a constant. In $1989$ it was proved impossible: no structure can do better. A ten-line program hides one of the slowest functions in mathematics.
:::

## The proofs {#dimostrazione}

**The top is the minimum.** From every place $k>0$ we climb to the parent, which is smaller or equal, and whose index is smaller. After a finite number of steps we get to $0$: $v[0]\le v[k]$. $\square$

**Rising repairs everything.** After putting $x$ at the end the only relation that can be missing is that between $x$ and its parent $p$. If $x<p$ they are exchanged. The other child of that place was $\ge p>x$: fine. Below, $p$ has as children those that were of $x$ before, and that were already under $p$. The only doubtful relation is now one level up, and at the top it ends. $\square$

**The groups stay low.** A node $x$ moves one step away from the root only when its group is hung under one at least as large: the group of $x$ at least doubles. Starting from $1$ and without exceeding $n$, it can double at most $\log_2n$ times. $\square$

## Worked examples {#esempi}

::: esempio LRU cache in constant time
A program keeps in memory the last $100$ pages seen. When a new one is needed and there is no room left, we throw away the one **unused for the longest time**. How is it done in a fixed number of steps?

**The list.** The pages lie in a list with arrows both ways: at the head the last used, at the tail the oldest. Removing a node whose address is known changes two arrows, and so does putting it back at the head.

**The table.** To have the address, a hash table associates its node with every name.

**Together.** The list alone would know whom to throw away and would waste time searching; the table alone the opposite. United, they do both. Almost all made-to-measure structures are two simple structures that cover each other's defects.
:::

::: esempio Prefix tree
A phone must suggest the words that begin with "ma" among two hundred thousand. What changes if the words are put in a tree in which every arrow is a letter?

**The descent.** From the root we follow `m`, then `a`: two steps. All the words looked for are under that node.

**The cost.** It depends on the length of what has been typed. The number of words in the dictionary makes no difference.

**In addition.** Every node can remember the three most frequent words of its branch: the suggestion is ready as soon as we arrive.
:::

The program uses the two structures of the lesson. With the groups it builds a maze: it knocks down a random wall only if it separates two areas still divided. With a heap of ten places it finds the ten largest numbers among a million that go by only once.

```python A maze and a podium
import heapq
import random
from math import log

def root(p, x):
    while p[x] != x:
        p[x] = p[p[x]]
        x = p[x]
    return x

def maze(rows, columns):
    n = rows * columns
    p, open_walls = list(range(n)), set()
    walls = [(x, x + 1) for x in range(n) if (x + 1) % columns]
    walls += [(x, x + columns) for x in range(n - columns)]
    random.shuffle(walls)
    for a, b in walls:
        ra, rb = root(p, a), root(p, b)
        if ra != rb:
            p[ra] = rb
            open_walls.add((a, b))
    return open_walls

random.seed(1964)
R, C = 6, 15
open_walls = maze(R, C)
print(" " + "_" * (2 * C - 1))
for r in range(R):
    x = range(r * C, r * C + C)
    print("|" + "".join((" " if (k, k + C) in open_walls else "_") + (" " if (k, k + 1) in open_walls else "|") for k in x))
print("walls knocked down:", len(open_walls))

n, k, changes = 1_000_000, 10, 0
podium = []
for _ in range(n):
    x = random.random()
    if len(podium) < k:
        heapq.heappush(podium, x)
    elif x > podium[0]:
        heapq.heapreplace(podium, x)
    else:
        continue
    changes += 1
print("changes:", changes, " expected:", round(k * (1 + log(n / k))))
>>> uscita
 _____________________________
|_   _| |_    | | |  _ _ _|_  |
|_   _ _   _|_|  _  |   |  _ _|
|    _| |   |_   _|  _|_| | | |
| |_|_  |_| |_ _| |  _   _| | |
| |_   _ _   _     _ _|_ _   _|
|_|_ _ _|_ _|_ _|_ _|_ _ _ _ _|
walls knocked down: 89
changes: 146  expected: 125
```

Ninety rooms, eighty-nine walls knocked down: the maze is a tree, and between two rooms there is a single road. The podium changes fewer than a hundred and fifty times in a million arrivals, because beating the ten best becomes rarer and rarer.

## Common mistakes {#errori}

::: errore Heap read as a sorted list
$[1,5,2,9,6,3]$ is a heap, and the third element is smaller than the second. Only the first place is guaranteed. To have everything in order the minimum must be removed $n$ times.
:::

::: errore Wrong heap for the largest values
To keep the ten **largest** we need a heap with the **minimum** on top: it is the tenth on the podium, the one to beat and to send away.
:::

::: errore Splitting of groups with union-find
Union-find can only merge. If links can also be broken another structure is needed, much more complicated. Before choosing it we check whether it is enough to read the events backwards: a break seen in reverse is a union.
:::

## Exercises {#esercizi}

::: esercizio Recognition of a heap [base]
Which of these rows are heaps with the minimum on top: $[2,4,3,7,5,9]$; $[2,6,3,7,5,9]$; $[1,1,1]$? Where are the children of place $2$ in the first?
>>> soluzione
**The first.** $2\le4,3$; $4\le7,5$; $3\le9$: yes.
---
**The others.** In the second place $1$ has $6$ and a child $5$: no. The third yes, because the relation admits equality.
---
**The children.** Places $5$ and $6$: only the first exists, with $9$.
:::

::: esercizio Components of a network of links [base]
Eight people, and the links $AB$, $CD$, $BC$, $EF$, $AD$, $GF$. How many groups remain? Which link was useless? How many more are needed, at least, to unite everybody?
>>> soluzione
**The groups.** $\{A,B,C,D\}$, $\{E,F,G\}$, $\{H\}$: three.
---
**The useless link.** $AD$: when it arrives the two are already together. Indeed $8-5=3$, with five true unions.
---
**Needed.** Two: every union removes a group.
:::

::: esercizio LRU policy with three slots [medio]
A memory holds $3$ pages and throws away the one unused for the longest time. The requests $A,B,C,A,D,B,A,C$ arrive. How many pages must be reloaded? And with four places?
>>> soluzione
**With three.** $A,B,C$ loaded: $3$. $A$ present. $D$ throws out $B$: $4$. $B$ throws out $C$: $5$. $A$ present. $C$ throws out $D$: $6$. Six loadings.
---
**With four.** $A,B,C,D$ loaded once, all the other requests find the page: four.
---
**Remark.** With this rule one more place never makes things worse. The three most recent pages are always among the four most recent.
:::

::: esercizio Median of a data stream [medio]
The numbers arrive one at a time and at every arrival we want the median. Describe a method with two heaps, one with the maximum on top and one with the minimum. Follow it on $5,2,9,4,7$.
>>> soluzione
**The idea.** The lower half in a heap with the maximum on top, the upper half in one with the minimum. The sizes differ by at most one: if they get out of balance, the top of the larger moves to the other.
---
**On the example.** $5$: median $5$. $2$: halves $\{2\},\{5\}$, median $3.5$. $9$: $\{2\},\{5,9\}$, median $5$. $4$: $\{2,4\},\{5,9\}$, $4.5$. $7$: $\{2,4\},\{5,7,9\}$, $5$.
---
**The cost.** At most a fixed number of heap operations for every arrival, about $\log_2n$ each; reading the median is immediate.
:::

::: esercizio Linear-time heap construction [avanzato]
We start from any array of $n$ elements and, from place $\lfloor\tfrac n2\rfloor-1$ down to $0$, make every element **sink**. Why is it a heap at the end? Prove that the exchanges are fewer than $n$. How many can they be, instead, inserting the elements one at a time?
>>> soluzione
**It is a heap.** Invariant: after treating place $k$, every place $\ge k$ respects the rule with its children. The places from the middle on have no children. When $k$ is treated the two branches below are already heaps, and the sinking repairs the only missing relation.
---
**How many exchanges.** A node with $j$ levels below it sinks by at most $j$. With $n=2^p-1$ the nodes with $j$ levels below are $2^{p-1-j}$:

$$\sum_{j=0}^{p-1}j\,2^{p-1-j}=2^p-p-1<n.$$

Almost all the nodes are at the bottom, and sink little. For any $n$ the sum of the heights stays less than $n$. $\square$
---
**One at a time.** With data in decreasing order each rises to the top, and those at the bottom have the longest road: $\sum_k\lfloor\log_2(k+1)\rfloor\approx n\log_2n-2n$. With a million elements, about eighteen million exchanges against fewer than one.
:::

## Did you get it? {#domande}

::: domanda Position of the second minimum
In a heap with the minimum on top and different numbers, where is the second smallest?
(x) At place $1$ or at place $2$. | Its parent is smaller than it, and only the top is smaller.
( ) At place $1$, always. | It can also be the other child of the top.
( ) Anywhere except on top. | Lower down it would have at least two smaller ancestors.
:::

::: domanda Choice of the structure for the links
Millions of friendships are read, one at a time, and at times it is asked whether two people are connected by a chain. Which structure pays?
( ) A heap with the people in order of arrival. | The order of arrival is foreign to the question.
(x) Union-find. | Every friendship merges, every question compares two roots.
( ) A visit of the graph at every question. | It works, and rereads a large part of the graph every time.
:::

::: domanda Combination of table and list
In the memory of the last pages, what happens if we remove the hash table and keep the list?
( ) The order of use is lost. | The order is precisely what the list keeps.
(x) To know whether a page is present we go through the list. | The rule stays right, the time grows with the number of pages.
( ) Nothing: the table is superfluous. | Without it every request costs a search.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A heap keeps the minimum on top, inside an array, and is repaired in $\log_2n$ steps.
- Union-find says whether two objects are in the same group, almost for free.
- Made-to-measure structures unite simple structures that cover each other's defects.
- First one writes the list of the frequent operations, then one chooses.
:::

**Before this lesson**: [Arrays, lists, stacks and queues](unit:strutture-dati-1), [Balanced search trees](unit:strutture-dati-3).

**After this lesson**: [Elementary sorts and inversions](unit:ordinamento-e-ricerca-1). The groups serve Kruskal's algorithm, in [Traversals, spanning trees, colourings](unit:grafi-e-alberi-3).

**Further reading**: R. Sedgewick and K. Wayne, *Algorithms*, the sections on priority queues and union-find; T. H. Cormen and others, *Introduction to Algorithms*, the chapter on disjoint sets.
