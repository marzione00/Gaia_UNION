---
unit: strutture-dati-3
titolo: Balanced search trees
sottotitolo: Searching, inserting and keeping in order, all in a few steps: search trees and the rotations that save them
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Continuously updated ranking
An online game has a million players. Every second thousands of scores change, and every player wants to know who is just above and just below. A sorted list answers the questions quickly and suffers at every insertion, because it moves half a million elements. A hash table inserts at once and ignores the order. Can we have everything together?
:::

We can. The idea is to keep the **questions** of the search by halves inside the structure itself: every node is a question, and the two answers lead to two branches.

## The idea in words {#idea}

::: idea Guess the number, drawn
Playing at guessing a number you ask "is it $50$?", and if it is smaller "is it $25$?". Draw all the possible questions: $50$ on top, below on the left $25$, on the right $75$, and so on. You have a tree in which to the left of every node are the smaller numbers, to the right the larger ones. Searching is going down. Adding is going down to an empty place and hanging a node: a single arrow changes.
:::

How far one goes down depends on the **shape**. With a million keys the best tree has twenty levels, the worst has a million. The second half of the lesson teaches how to keep it close to the best.

The analogy has two limits.

- In the game you choose the questions, always in the middle. In a tree the questions are the keys that arrived, in the order in which they arrived.
- The game ends. The tree lives for years, and a good shape can be ruined one insertion at a time.

## The guided experiment {#esperimento}

::: previsione Insertion of sorted keys
The keys $10,20,30,40,50,60,70$ are inserted, in this order, in a search tree without corrections. How many levels does it have at the end?
( ) $3$, the minimum for seven nodes.
( ) $4$.
(x) $7$.
( ) It depends on the program.
>>> esito
Every key is larger than all the previous ones: it always goes down to the right and hangs at the bottom. The tree is a crooked list, and looking for $70$ reads seven nodes. Data that are **already sorted**, the most common in the world, are the worst case.
:::

::: laboratorio strutture
{"vista":"albero","chiavi":[10,20,30,40,50,60,70],"scelte":[{"nome":"without corrections","pari":false},{"nome":"with rotations","pari":true}]}
---
Insert the keys one at a time in the two ways. With rotations, at which keys does the tree straighten up? Look at the order of the nodes from left to right: does it ever change?
:::

The tree corrects itself when one branch exceeds the other by two levels: at the arrival of $30$, of $50$, of $60$, of $70$. A **rotation** lifts a node and lowers its parent. From left to right one always reads $10,20,30,\dots$: the order stays intact, only who is above changes.

## The formalism {#formalismo}

::: definizione Search tree, height, balance
A **search tree** has a key in every node. The keys of the left branch are smaller, those of the right branch larger, at every node. The **height** $h$ is the number of levels, with $h=0$ for the empty tree. It is **balanced** in the sense of Adelson-Velsky and Landis, or **AVL**, if at every node the heights of the two branches differ by at most $1$.
:::

Searching, inserting, finding the minimum, finding the successor: each of these operations follows a single descent and costs at most $h$ comparisons. Reading everything in order is done by visiting the left branch, the node, the right branch.

::: lettura A rotation
{"w":440,"h":208,"items":[{"t":"line","p":[100.1,43.5,77.9,68.5],"c":"muted","w":1.6},{"t":"circle","p":[112,30,17],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"y"},{"t":"text","p":[112,35.6],"s":"y","c":"force4","size":16,"parte":"y"},{"t":"circle","p":[66,82,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"x"},{"t":"text","p":[66,87.6],"s":"x","c":"force2","size":16,"parte":"x"},{"t":"line","p":[56.1,97.1,32,134],"c":"muted","w":1.6,"parte":"a"},{"t":"poly","pts":[[32,134],[12,196],[52,196]],"close":true,"c":"force3","w":2,"parte":"a"},{"t":"text","p":[32,184],"s":"A","c":"force3","size":15,"parte":"a"},{"t":"line","p":[75.9,97.1,100,134],"c":"muted","w":1.6,"parte":"b"},{"t":"poly","pts":[[100,134],[80,180],[120,180]],"close":true,"c":"force","w":2,"parte":"b"},{"t":"text","p":[100,168],"s":"B","c":"force","size":15,"parte":"b"},{"t":"line","p":[123.9,43.5,158,82],"c":"muted","w":1.6,"parte":"c"},{"t":"poly","pts":[[158,82],[138,128],[178,128]],"close":true,"c":"accent2","w":2,"parte":"c"},{"t":"text","p":[158,116],"s":"C","c":"accent2","size":15,"parte":"c"},{"t":"line","p":[345.9,43.5,368.1,68.5],"c":"muted","w":1.6},{"t":"circle","p":[334,30,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"x"},{"t":"text","p":[334,35.6],"s":"x","c":"force2","size":16,"parte":"x"},{"t":"circle","p":[380,82,17],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"y"},{"t":"text","p":[380,87.6],"s":"y","c":"force4","size":16,"parte":"y"},{"t":"line","p":[322.1,43.5,288,82],"c":"muted","w":1.6,"parte":"a"},{"t":"poly","pts":[[288,82],[268,144],[308,144]],"close":true,"c":"force3","w":2,"parte":"a"},{"t":"text","p":[288,132],"s":"A","c":"force3","size":15,"parte":"a"},{"t":"line","p":[370.1,97.1,346,134],"c":"muted","w":1.6,"parte":"b"},{"t":"poly","pts":[[346,134],[326,180],[366,180]],"close":true,"c":"force","w":2,"parte":"b"},{"t":"text","p":[346,168],"s":"B","c":"force","size":15,"parte":"b"},{"t":"line","p":[389.9,97.1,414,134],"c":"muted","w":1.6,"parte":"c"},{"t":"poly","pts":[[414,134],[394,180],[434,180]],"close":true,"c":"accent2","w":2,"parte":"c"},{"t":"text","p":[414,168],"s":"C","c":"accent2","size":15,"parte":"c"},{"t":"arrow","p":[196,58,262,58],"c":"ax","w":2.4},{"t":"text","p":[229,48],"s":"rotate","c":"muted","size":14}]}
---
$$\parte{a}{A}<\parte{x}{x}<\parte{b}{B}<\parte{y}{y}<\parte{c}{C}$$

[x] $x$ : it was a child of $y$ and becomes its parent: it goes up one level
[y] $y$ : goes down one level and keeps $C$
[b] $B$ : changes parent: it contains the keys **between** $x$ and $y$, so it can lie to the right of $x$ or to the left of $y$
[a] $A$ : goes up with $x$: it was the branch that was too long
[c] $C$ : goes down with $y$
:::

If the branch that is too long is the middle one, $B$, a single rotation leaves it as it was. First we rotate inside the child, then at the node: two rotations. After an insertion it is enough to correct a single point, the lowest one out of balance.

::: legge Height of an AVL tree
An AVL tree with $n$ keys has height

$$h<1.4405\,\log_2(n+2).$$
:::

With a million keys they are at most $28$ levels, against the $20$ of a perfect tree. Every search and every insertion stay under that number, whatever the order of arrival.

| Operation | Sorted list | Hash table | AVL tree |
|---|---|---|---|
| searching | $\log_2n$ | $1$ on average | $\log_2n$ |
| inserting | $n$ | $1$ on average | $\log_2n$ |
| successor | $1$ | $n$ | $\log_2n$ |
| keys between two values | $\log_2n+r$ | $n$ | $\log_2n+r$ |

The numbers are orders of magnitude, and $r$ is how many keys are returned.

::: approfondimento Origin of AVL and red-black trees
In $1962$ Georgy Adelson-Velsky and Evgenii Landis, mathematicians in Moscow, published four pages with the first structure that stays balanced by itself. Adelson-Velsky was also looking for a way of making a machine play chess, and a few years later the program of his group won a match by telegraph against an American one. The AVL tree is strict, and a deletion can cost it a rotation at every level. In $1978$ Leonidas Guibas and Robert Sedgewick described a more tolerant rule, with nodes of two colours. Red was chosen, Sedgewick has told, because it was the best looking that came out of the laboratory's new printer. **Red-black** trees are today behind the ordered maps of C++ and Java, and in the kernel of Linux they keep in line the processes waiting for their turn.
:::

## The proofs {#dimostrazione}

**The rotation preserves the order.** Before: $y$ on top, with $x$ on the left and $C$ on the right; under $x$, $A$ and $B$. The rules say $A<x<B$ and all of this $<y<C$, that is $A<x<B<y<C$. After: $x$ on top with $A$ on the left; on the right $y$, with $B$ and $C$. The rules required are $A<x$, $x<B,y,C$, $B<y<C$: they all follow from the same chain. $\square$

**The thinnest AVL tree.** Let $N(h)$ be the minimum number of nodes with height $h$. $N(1)=1$, $N(2)=2$. For $h\ge3$ there is the root, a branch of height $h-1$, and the other of height at least $h-2$:

$$N(h)=1+N(h-1)+N(h-2).$$

Setting $M(h)=N(h)+1$ we have $M(h)=M(h-1)+M(h-2)$, with $M(1)=2$, $M(2)=3$: they are the Fibonacci numbers, $M(h)=F_{h+2}$. Hence $n\ge F_{h+2}-1$.

**The height.** $F_k>\tfrac{\varphi^k}{\sqrt5}-1$ with $\varphi=\tfrac{1+\sqrt5}2$. Then $n+2>\tfrac{\varphi^{h+2}}{\sqrt5}$, and since $\varphi^2>\sqrt5$, $n+2>\varphi^h$. Taking logarithms, $h<\tfrac{\log_2(n+2)}{\log_2\varphi}$, and $\tfrac1{\log_2\varphi}\approx1.4404$. $\square$

## Worked examples {#esempi}

::: esempio Double rotation in an AVL tree
Into an empty AVL tree go $30$, $10$, $20$. What happens? Why is a single rotation useless?

**The shape.** $30$ on top, $10$ on the left, $20$ to the right of $10$: an elbow. The left branch of $30$ has height $2$, the right $0$.

**A single one.** Lifting $10$ we get $10$ on top, $30$ on the right, $20$ to the left of $30$: an elbow again, on the other side.

**Two.** First $20$ is lifted above $10$: the line $30,20,10$ is straight. Then $20$ is lifted above $30$. $20$ remains on top, with $10$ and $30$ at the sides.
:::

::: esempio Order-statistic trees
The ranking must also say **in what place** a player is. What is added to the nodes? How much does it cost to keep it up to date?

**The extra datum.** Every node remembers how many nodes its branch has, itself included.

**The question.** To know how many keys are smaller than $k$ we go down towards $k$. Every time we go right we add the node and the whole of its left branch. A single descent.

**The update.** An insertion increases by $1$ the counts along the road travelled; a rotation recalculates two nodes. The cost stays proportional to the height.
:::

The program builds trees with keys in order and at random, with and without rotations, and compares the heights with those of the perfect tree and with the limit proved.

```python Crooked trees and low trees
import random
import sys
from math import ceil, log2

sys.setrecursionlimit(5000)

def h(t):
    return t[3] if t else 0

def node(k, s, d):
    return (k, s, d, 1 + max(h(s), h(d)))

def lift_left(t):
    k, (x, a, b, _), c, _ = t
    return node(x, a, node(k, b, c))

def lift_right(t):
    k, a, (x, b, c, _), _ = t
    return node(x, node(k, a, b), c)

def balance(t):
    k, s, d, _ = t
    if h(s) > h(d) + 1:
        return lift_left(node(k, lift_right(s) if h(s[2]) > h(s[1]) else s, d))
    if h(d) > h(s) + 1:
        return lift_right(node(k, s, lift_left(d) if h(d[1]) > h(d[2]) else d))
    return t

def insert(t, k, avl):
    if not t:
        return node(k, None, None)
    r, s, d, _ = t
    t = node(r, insert(s, k, avl), d) if k < r else node(r, s, insert(d, k, avl))
    return balance(t) if avl else t

def height(keys, avl):
    t = None
    for k in keys:
        t = insert(t, k, avl)
    return h(t)

random.seed(1962)
n = 2000
sorted_keys, shuffled = list(range(n)), random.sample(range(n), n)
print("in order:", height(sorted_keys, False), height(sorted_keys, True))
print("at random:", height(shuffled, False), height(shuffled, True))
print("perfect:", ceil(log2(n + 1)), " limit:", round(1.4405 * log2(n + 2), 2))
>>> uscita
in order: 2000 11
at random: 27 14
perfect: 11  limit: 15.8
```

With keys in order the tree without corrections has two thousand levels, the one with rotations is perfect. With random keys the first also gets by: bad luck is rare, and order is common.

## Common mistakes {#errori}

::: errore Local check of the search property
A tree in which every left child is smaller than its parent and every right one is larger can be wrong: $50$, on the left $30$, to the right of $30$ the number $60$. The rule holds for **the whole branch**. The right check carries with it an interval of admitted values.
:::

::: errore Mean height with sorted insertions
"On average a random tree is low" is true for random keys. Dates, invoice numbers, names from a list arrive in order. The worst case here is the everyday case.
:::

::: errore Tree used in place of a hash table
If only "is it there?" and "add" are needed, the hash table costs less. The tree has a price, and is chosen for the order: successor, intervals, places.
:::

## Exercises {#esercizi}

::: esercizio Construction and traversal of a tree [base]
Insert $50,30,70,20,40,60,80$ in a tree without corrections. How many levels does it have? Which nodes are read when looking for $60$? And looking for $45$?
>>> soluzione
**The shape.** $50$ on top; $30$ and $70$; $20,40,60,80$. Three levels: perfect.
---
**The searches.** $60$: $50,70,60$. $45$: $50,30,40$, then the right branch of $40$ is empty and the key is missing.
:::

::: esercizio Successor of a key [base]
In the previous tree which key comes right after $40$? And after $50$? Give a rule to find it without reading everything.
>>> soluzione
**After $50$.** $60$: we go right once, then left as long as we can.
---
**After $40$.** $50$. The right branch of $40$ is empty: the successor is the last node, going down from the root, at which we turned **left**.
:::

::: esercizio Rotations with increasing keys [medio]
In an AVL tree $1,2,3,4,5,6$ are inserted. Draw the shape after every rotation. How many rotations in all?
>>> soluzione
**$3$ arrives.** $1$ is out of balance: $2$ goes up, with $1$ and $3$ at the sides.
---
**$5$ arrives.** $4$ is to the right of $3$, $5$ to the right of $4$. The lowest point out of balance is $3$: $4$ goes up. Now $2$ has $4$ on the right, with $3$ and $5$.
---
**$6$ arrives.** The right branch of $2$ has height $3$, the left $1$. $4$ goes up: on the left $2$ with $1$ and $3$, on the right $5$ with $6$. Node $3$ has changed parent. Three rotations in all.
:::

::: esercizio Minimum number of nodes of an AVL tree [medio]
How many nodes at least does an AVL tree of height $5$ have? And of height $10$? With a thousand keys, what maximum height is possible? Use $N(h)=F_{h+2}-1$.
>>> soluzione
**Height $5$.** $N$: $1,2,4,7,12$. Twelve nodes, against the $31$ of the full tree.
---
**Height $10$.** $F_{12}=144$: $143$ nodes.
---
**A thousand keys.** $F_{15}-1=609$, height $13$; $F_{16}-1=986$, height $14$; $F_{17}-1=1596$ is too much. At most $14$ levels, against the $10$ of a perfect tree.
:::

::: esercizio Mean height of a random tree [avanzato]
The keys $1,\dots,n$ enter in random order into a tree without corrections. Prove that $j$ is an ancestor of $i$ with probability $\tfrac1{|i-j|+1}$. Deduce that on average a search reads fewer than $2\ln n+3$ nodes. What is it worth for a million?
>>> soluzione
**The ancestors.** Consider the keys from $i$ to $j$, ends included: they are $|i-j|+1$. As long as none has entered, all would follow the same descent. The first to enter divides them. If it is $j$, $i$ will end up below it. If it is $i$, $i$ will be above $j$. If it is one in between, $i$ and $j$ go into different branches. Hence $j$ is an ancestor of $i$ exactly when it enters first, and each has the same probability of doing so. $\square$
---
**The average.** The nodes read when looking for $i$ are itself and its ancestors: on average

$$1+\sum_{j\ne i}\frac1{|i-j|+1}<1+2\sum_{k=2}^n\frac1k=2H_n-1<2\ln n+1.$$

The limit asked for is respected with room to spare.
---
**A million.** $2\ln10^6\approx27.6$: fewer than $29$ nodes on average, against the $20$ of the best case. $2\ln n=1.386\log_2n$: chance costs about $39\%$ more than perfection.
:::

## Did you get it? {#domande}

::: domanda Invariants of a rotation
After a rotation what has stayed the same?
( ) The height of every branch. | We rotate precisely to change it.
( ) The root of the tree. | If we rotate at the top, the root changes.
(x) The order of the keys read from left to right. | Only the family relations change.
:::

::: domanda Height and number of keys
An AVL tree goes from a million to a billion keys. How much does the maximum number of levels grow?
( ) It doubles. | To double, a thousand billion keys would be needed.
(x) By about $14$: from $28$ to $42$. | $1.44\cdot\log_2 1000\approx14.4$.
( ) A thousand times. | The height follows the logarithm of the keys.
:::

::: domanda Choice of the structure for a diary
An electronic diary must add appointments and show those between two dates. What pays?
(x) A balanced search tree. | We go down to the first date and carry on in order.
( ) A hash table with the date as key. | The interval would force us to read it all.
( ) A list in order of insertion. | Every question would go through all of it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In a search tree every node is a question: smaller on the left, larger on the right.
- Every operation costs as much as the height, which without care can reach $n$.
- A rotation changes the shape and preserves the order.
- An AVL tree never exceeds $1.44\log_2(n+2)$ levels.
:::

**Before this lesson**: [Hash tables](unit:strutture-dati-2), [Degrees, paths, trees](unit:grafi-e-alberi-2). Fibonacci numbers are in [Linear recurrences](unit:induzione-e-ricorrenze-3).

**After this lesson**: [Heaps and union-find structures](unit:strutture-dati-4). Wide trees, made for disks, are in [Indexes and query plans](unit:basi-di-dati-3).

**Further reading**: D. E. Knuth, *The Art of Computer Programming*, volume 3, the section on balanced trees; R. Sedgewick and K. Wayne, *Algorithms*, the chapter on searching.
