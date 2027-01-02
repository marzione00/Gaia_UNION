---
unit: basi-di-dati-3
titolo: Indexes and query plans
sottotitolo: How a row is found among a billion with four reads, and how the machine chooses among roads that give the same answer
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Search in a hundred million rows
A table has a hundred million orders. The question "the orders of customer $4\,711$" takes ten seconds. Somebody writes one line, `CREATE INDEX`, waits a few minutes, and the same question answers in ten milliseconds. The table is identical, the question is identical. What has been built? And why then not do it for every column?
:::

A second structure has been built, which contains the customers **in order** and for each says where its rows are. Finding a number in a sorted list is easy. The hard part is keeping it sorted while a thousand orders per second arrive, without rewriting it every time.

## The idea in words {#idea}

::: idea An archive that grows upwards
In an archive every drawer contains at most a hundred cards in order. On the first drawer of every group a sign says from which name it begins. When a drawer is full it is divided into two half-empty ones, and a sign is added. When the board of signs is full it too is divided, and above it a board of boards is born. The other drawers stay where they are.
:::

The result is a low and very wide tree. Every insertion touches a single road from top to bottom, and the height grows only when the top is divided: this is why all the drawers stay at the **same** depth.

The analogy has two limits.

- An archivist sees the drawers in a row. Here the nodes are scattered on the disk, and each contains the address of its children.
- An archive serves one order only. A table can have several indexes, one by customer and one by date, and every new order must be added to all of them.

## The guided experiment {#esperimento}

::: previsione Node splitting
A tree has at most three keys per node, and is empty. We insert $10$, $20$, $30$, $40$. What happens at the fourth insertion?
( ) A second root is born.
(x) The node divides into two, and above it a new one with a sign is born.
( ) $40$ goes into a child node of $30$.
( ) The node widens to four keys.
>>> esito
$10,20$ stay on the left, $30,40$ go to the right, and a new node carries the sign $30$: "from here up, to the right". The tree has grown by one level upwards, and the two leaves are at the same depth.
:::

::: laboratorio tabelle
{"vista":"albero","scelte":[{"nome":"scattered keys","chiavi":[5,12,20,8,15,30,25,3,18,40,33,28,22],"massimo":3,"cerca":28},{"nome":"keys in order","chiavi":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],"massimo":3,"cerca":11},{"nome":"larger nodes","chiavi":[5,12,20,8,15,30,25,3,18,40,33,28,22],"massimo":6,"cerca":28}]}
---
Insert the keys one at a time and wait for a node to divide. Which key goes up? At the last step of the first example two nodes divide: why? Then compare with nodes of six keys: how many levels remain?
:::

Inserting $22$ fills a leaf, the leaf divides and sends up a sign, the root is full and divides too: the tree goes to three levels. With six keys per node the same data fit in two levels. Real nodes, with a few hundred keys, hold billions of rows in four.

## The formalism {#formalismo}

::: definizione B+ tree
A **B+ tree** of order $m$ is a tree in which every node has at most $m$ keys in order, and every node except the root has at least about $\tfrac m2$. An internal node with keys $k_1<\dots<k_r$ has $r+1$ children: the one in place $i$ contains the keys from $k_i$, included, to $k_{i+1}$, excluded. All the keys are in the **leaves**, all at the same depth and linked in a row.
:::

::: lettura Looking for twenty-eight
{"w":420,"h":198,"items":[{"t":"poly","pts":[[165,34],[195,34],[195,64],[165,64]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[180.0,54],"s":"12","c":"force","size":15,"parte":"r"},{"t":"poly","pts":[[195,34],[225,34],[225,64],[195,64]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[210.0,54],"s":"20","c":"force","size":15,"parte":"r"},{"t":"poly","pts":[[225,34],[255,34],[255,64],[225,64]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[240.0,54],"s":"30","c":"force","size":15,"parte":"r"},{"t":"text","p":[210,24],"s":"root: signs","c":"force","size":14,"parte":"r"},{"t":"arrow","p":[165,66,55,124],"c":"muted","w":1.4,"parte":"f"},{"t":"poly","pts":[[10,128],[40,128],[40,158],[10,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[25.0,148],"s":"3","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[40,128],[70,128],[70,158],[40,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[55.0,148],"s":"5","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[70,128],[100,128],[100,158],[70,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[85.0,148],"s":"8","c":"muted","size":15,"parte":"f"},{"t":"arrow","p":[101,143,113,143],"c":"force3","w":2,"parte":"l"},{"t":"arrow","p":[195,66,159,124],"c":"muted","w":1.4,"parte":"f"},{"t":"poly","pts":[[114,128],[144,128],[144,158],[114,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[129.0,148],"s":"12","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[144,128],[174,128],[174,158],[144,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[159.0,148],"s":"15","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[174,128],[204,128],[204,158],[174,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[189.0,148],"s":"18","c":"muted","size":15,"parte":"f"},{"t":"arrow","p":[205,143,217,143],"c":"force3","w":2,"parte":"l"},{"t":"arrow","p":[225,66,263,124],"c":"force2","w":2.6,"parte":"v"},{"t":"poly","pts":[[218,128],[248,128],[248,158],[218,158]],"close":true,"c":"force2","w":2,"parte":"v"},{"t":"text","p":[233.0,148],"s":"20","c":"force2","size":15,"parte":"v"},{"t":"poly","pts":[[248,128],[278,128],[278,158],[248,158]],"close":true,"c":"force2","w":2,"parte":"v"},{"t":"text","p":[263.0,148],"s":"25","c":"force2","size":15,"parte":"v"},{"t":"poly","pts":[[278,128],[308,128],[308,158],[278,158]],"close":true,"c":"force2","w":2,"parte":"v"},{"t":"text","p":[293.0,148],"s":"28","c":"force2","size":15,"parte":"v"},{"t":"arrow","p":[309,143,321,143],"c":"force3","w":2,"parte":"l"},{"t":"arrow","p":[255,66,367,124],"c":"muted","w":1.4,"parte":"f"},{"t":"poly","pts":[[322,128],[352,128],[352,158],[322,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[337.0,148],"s":"30","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[352,128],[382,128],[382,158],[352,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[367.0,148],"s":"33","c":"muted","size":15,"parte":"f"},{"t":"poly","pts":[[382,128],[412,128],[412,158],[382,158]],"close":true,"c":"muted","w":2,"parte":"f"},{"t":"text","p":[397.0,148],"s":"40","c":"muted","size":15,"parte":"f"},{"t":"text","p":[210,186],"s":"leaves: all the keys, in a row","c":"force3","size":14,"parte":"l"},{"t":"text","p":[270,54],"s":"20 ≤ 28 < 30","c":"force2","size":15,"a":"start","parte":"v"}]}
---
$$\parte{r}{[12,20,30]}\;\to\;\parte{v}{20\le28<30}\;\to\;\parte{v}{[20,25,\mathbf{28}]}\qquad\parte{l}{\text{leaf}\to\text{leaf}}$$

[r] $[12,20,30]$ : the root contains signs, copies of keys that are also below
[v] $20\le28<30$ : a single child is chosen: one node read per level
[f] other leaves : the data that the search can ignore
[l] $\to$ : the links between leaves: for "from $12$ to $28$" we go down once and then go on in a row
:::

::: legge Height of the tree
If every internal node has at least $b$ children, a tree with $h$ levels and $N$ keys satisfies about $h\le1+\log_b\!\big(\tfrac N2\big)$. With $b=200$, four levels are enough for over a billion keys.
:::

**When an index pays.** Finding the rows is cheap, fetching them is not: they are scattered in the table, and each may cost a journey. If the question concerns few of them the index wins. If it concerns $10\%$, reading the whole table in order is quicker, as was seen in [Memory and performance limits](unit:memoria-e-cache-4). The fraction of rows chosen is called **selectivity**. And every index slows down insertions, because it must be updated.

**Joining two tables.** The join is the most expensive operation, and has three classic realisations. With $R$ and $S$ rows in the two tables:

| Method | How it works | Comparisons |
|---|---|---|
| nested loops | for every row of one, the whole other is looked at | $R\cdot S$ |
| loops with an index | for every row of one, the index of the other is searched | $R\cdot h$ |
| with a dictionary | the smaller is put into a dictionary, the other is run through | $R+S$ |

The machine estimates how many rows remain after every step, with statistics gathered on the columns, calculates the cost of the possible plans and chooses the smallest. `EXPLAIN` in front of the question shows the chosen plan.

::: approfondimento Origin of the B-tree
In 1970 Rudolf Bayer and Edward McCreight were working at the Boeing research laboratories, and had to keep sorted files too large for memory. Their article, published in 1972, calls the structure "B-tree" and does not explain the letter. Balanced, broad, Boeing, Bayer: the hypotheses are many. McCreight, many years later, answered that the more one thinks about it, the better one understands B-trees. The idea of making them grow from the root, instead of the leaves, is so effective that since then almost every database and almost every disk in the world contains one. A recent variant does the opposite: it gathers the writes in memory, pours them sorted into files that are never touched again, and merges them now and then. It writes much faster and reads a little slower, and is used where rivers of data arrive.
:::

## The proofs {#dimostrazione}

**The leaves stay at the same depth.** At the beginning there is one node only. An insertion adds a key to an existing leaf, or divides a node into two **side by side**, at the same level. The only way of adding a level is dividing the root, and in that case every leaf goes down by one. If the depths were equal before, they are equal after. $\square$

**Height of the tree.** The root has at least $2$ children, every other internal node at least $b$. At level $h$, that of the leaves, the nodes are at least $2b^{h-2}$, and every leaf has at least $b$ keys if $b\approx\tfrac m2$. Hence $N\ge2b^{h-1}$, from which $h\le1+\log_b\tfrac N2$. $\square$

**The join with a dictionary is correct.** Two rows are joined if they have the same value $v$ in the common column. The row of the small table is in the dictionary under $v$, and when we reach the row of the large one with the same $v$ we find it. Every pair appears once, when its second half is run through. The method requires an **equality**: for a condition such as $a<b$ the dictionary is useless. $\square$

## Worked examples {#esempi}

::: esempio Construction of a B+ tree
With at most three keys per node we insert $10,20,30,40,50,60,70$. Draw the final tree. What changes with respect to an insertion in scattered order?

**The divisions.** At $40$: leaves $[10,20]$ and $[30,40]$, root $[30]$. At $60$: the leaf $[30,40,50,60]$ divides, and the root becomes $[30,50]$. $70$ finds room.

**The result.** $[30,50]$ above $[10,20]$, $[30,40]$, $[50,60,70]$.

**In order.** The divided leaves stay half full, because no key goes back. This is why, when loading many data already sorted, it pays to build the index at the end, filling the leaves from left to right.
:::

::: esempio Comparison of three execution plans
"Names of the customers from Lecce with an order above a thousand euros." The customers are $10^6$, of which $1000$ from Lecce; the orders $10^8$, a hundred per customer. There is an index on the orders by customer and one on the customers by city. How many rows are touched?

**Dictionary on everything.** $10^6+10^8$, about a hundred million.

**First the city, then the orders.** The index gives $1000$ customers; for each, the other index gives $100$ orders: a hundred thousand rows, a thousand times fewer.

**If the city were Rome.** With $50\,000$ customers they would be five million **scattered** rows, and reading everything in order might win. The best plan depends on the value looked for.
:::

The program builds a B+ tree with a hundred thousand keys, counts the nodes read, and compares the three ways of joining two tables.

```python An index and three joins
import random
from bisect import bisect_right, insort

class Tree:
    def __init__(self, m):
        self.m, self.root = m, [[], None]

    def path(self, k):
        n, way = self.root, []
        while n:
            way.append(n)
            n = n[1][bisect_right(n[0], k)] if n[1] else None
        return way

    def insert(self, k):
        way = self.path(k)
        insort(way[-1][0], k)
        while len(way[-1][0]) > self.m:
            n = way.pop()
            h = (len(n[0]) + 1) // 2
            right = [n[0][h:], None]
            if n[1]:
                up = n[0][h - 1]
                n[0], right[1], n[1] = n[0][: h - 1], n[1][h:], n[1][:h]
            else:
                up, n[0] = right[0][0], n[0][:h]
            if not way:
                self.root = [[], [n]]
                way.append(self.root)
            i = bisect_right(way[-1][0], up)
            way[-1][0].insert(i, up)
            way[-1][1].insert(i + 1, right)

random.seed(1)
keys = random.sample(range(10**6), 100_000)
for m in (3, 20, 200):
    A = Tree(m)
    for k in keys:
        A.insert(k)
    way = A.path(keys[500])
    print(m, "nodes read:", len(way), "found:", keys[500] in way[-1][0])

R = [(random.randrange(500), i) for i in range(2000)]
S = [(c, f"c{c}") for c in range(500)]
nested = sorted((r, s) for r in R for s in S if r[0] == s[0])
dictionary = {s[0]: s for s in S}
quick = sorted((r, dictionary[r[0]]) for r in R if r[0] in dictionary)
print(nested == quick, len(R) * len(S), len(R) + len(S))
>>> uscita
3 nodes read: 11 found: True
20 nodes read: 5 found: True
200 nodes read: 3 found: True
True 1000000 2500
```

With three keys per node many reads are needed, with two hundred only three: the same structure, wider nodes. The two ways of joining give the same result, one with a million comparisons and the other with two thousand five hundred steps.

## Common mistakes {#errori}

::: errore Indexes on every column
Every index takes room and must be updated at every write: ten indexes, eleven writes per row. They are created for the questions that are really asked, looking at the plans.
:::

::: errore Column enclosed in a function
`WHERE year(date) = 2026` forces the year of every row to be calculated, and the index on the date stays unused. Written as `date >= '2026-01-01' AND date < '2027-01-01'` the same condition is an interval, and the index finds it.
:::

::: errore Column order in a composite index
An index on (surname, name) is a telephone directory: it finds at once all the Smiths, and the Smiths named Ada. To find all the Adas it must be leafed through whole.
:::

## Exercises {#esercizi}

::: esercizio Search and range in a B+ tree [base]
In the tree of the figure, which nodes are read to look for $15$? And to find all the keys from $15$ to $33$?
>>> soluzione
**Fifteen.** The root, where $12\le15<20$, then the leaf $[12,15,18]$: two nodes.
---
**The interval.** We go down to the leaf of $15$ and go on in a row: $[20,25,28]$, $[30,33,40]$. Four nodes in all, and the descent is made once.
:::

::: esercizio Height of a B+ tree [base]
Every node takes a block of $8$ kB, and every key with its address $20$ bytes. How many keys fit in a full node? How many rows does a tree of three full levels reach? And of four?
>>> soluzione
**Per node.** $8000/20=400$.
---
**Three levels.** $400^3=64$ million. **Four:** $25.6$ billion. One more level multiplies by four hundred.
:::

::: esercizio Choice of the join algorithm [medio]
$A$ has $1000$ rows, $B$ has $10^7$ and an index of height $4$ on the common column. Compare nested loops, loops with an index and dictionary. And if the rows of $A$ were $5\cdot10^6$?
>>> soluzione
**A thousand rows.** Nested $10^{10}$; with an index $4000$ reads, plus the rows found; dictionary $10^7$. The index wins.
---
**Five million.** With an index $2\cdot10^7$ scattered reads; dictionary $1.5\cdot10^7$ steps in order, much cheaper. The dictionary wins.
:::

::: esercizio Estimation error for correlated columns [medio]
The machine estimates that $10\%$ of the customers are from Milan and $10\%$ have prefix $02$, which is that of Milan. How many rows does it expect out of a million for "Milan and prefix $02$"? How many are there really? What harm can the mistake do?
>>> soluzione
**The estimate.** Assuming the two conditions independent, $0.1\cdot0.1=1\%$: ten thousand.
---
**The reality.** They are almost the same condition: almost a hundred thousand.
---
**The harm.** Expecting few rows it chooses loops with an index, and does ten times the expected work. Over several joins the errors multiply. Systems allow statistics to be gathered on pairs of columns.
:::

::: esercizio Amortised cost of insertions [avanzato]
Prove that in a B+ tree with at most $m$ keys per node, built with $N$ insertions, the divisions are in all at most about $\tfrac{2N}m\cdot\tfrac{1}{1-2/m}$. What is the conclusion for $m=200$?
>>> soluzione
**The leaves.** Every division of a leaf creates one, and every leaf has at least $\tfrac m2$ keys: the leaves are at most $\tfrac{2N}m$, and so are the divisions of leaves.
---
**The higher levels.** The nodes of the level above have at least $\tfrac m2$ children, hence are at most $\tfrac{2N}m\cdot\tfrac2m$; and so on. A geometric series of ratio $\tfrac2m$.
---
**The sum.** $\tfrac{2N}m\big(1+\tfrac2m+\tfrac4{m^2}+\dots\big)=\tfrac{2N}m\cdot\tfrac1{1-2/m}$.
---
**With two hundred.** About one division every hundred insertions: almost always it is enough to rewrite a single leaf. $\square$
:::

## Did you get it? {#domande}

::: domanda Links between the leaves
What are the links from one leaf to the next for?
( ) To keep the tree balanced. | The balance comes from the divisions.
( ) To find a single key faster. | For one key the descent from the root is enough.
(x) To read an interval of keys without climbing back. | We go down once and go on sideways.
:::

::: domanda Low-selectivity index
There is an index on the column `sex`, and the machine reads the whole table all the same. Why?
( ) Because the index is broken. | The choice is reasonable.
(x) Because every value concerns about half of the rows. | Fetching them one by one would cost more than reading everything.
( ) Because indexes work only on numbers. | They work on any value that can be sorted.
:::

::: domanda Equivalence and different plans
Two equivalent questions take very different times. What should be looked at first?
( ) The version of the language. | The question is accepted in both forms.
( ) The length of the text. | The text is read in an instant.
(x) The query plan, with `EXPLAIN`. | It says which indexes are used and how many rows are touched.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A B+ tree grows from the root, and the leaves all stay at the same depth.
- With hundreds of keys per node, four reads find a row among billions.
- An index pays when the wanted rows are few, and costs at every write.
- The machine estimates, compares equivalent plans and chooses; `EXPLAIN` shows it.
:::

**Before this lesson**: [Functional dependencies and normal forms](unit:basi-di-dati-2), [Memory and performance limits](unit:memoria-e-cache-4).

**After this lesson**: [Transactions](unit:basi-di-dati-4).

**Further reading**: R. Bayer and E. McCreight, *Organization and Maintenance of Large Ordered Indexes*, 1972; M. Winand, *SQL Performance Explained*.
