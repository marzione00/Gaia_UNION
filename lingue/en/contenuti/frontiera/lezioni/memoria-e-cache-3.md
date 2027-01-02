---
unit: memoria-e-cache-3
titolo: Optimisation of memory accesses
sottotitolo: Changing the order of the loops, working by tiles, arranging the data: three moves that leave the result the same and change the time
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Loop order in a matrix product
The product of two matrices is written with three loops, one inside the other. With $1024\times1024$ matrices the textbook version takes $7.15$ seconds on a test machine. Exchanging the last two `for` lines, and nothing else, it takes $0.50$. The multiplications are the same, over a billion. How is the good order found without trying all six?
:::

We look at the innermost loop and ask, for every matrix, how the address moves from one round to the next. The answer is one of three: it stays still, it advances by one place, it jumps by a whole row. Paper and pencil are enough.

## The idea in words {#idea}

::: idea Shopping sensibly
Every trip to the storehouse brings back a box with eight neighbouring products. Someone who buys following the order of the list, one product here and one there, makes eight trips and throws away seven eighths of every box. Someone who reorders the list according to the shelves makes one trip. The purchases are the same.
:::

If the list serves several recipes, there is a second way of saving: finishing everything that uses a box **before** giving it back. It is working by tiles. We take a small piece of the problem, one that fits entirely on the desk, exhaust it, and go on to the next.

The analogy has two limits.

- The order of shopping is always free. In a program some operations must wait for the result of others, and the order can be changed only where none is waiting.
- The shopper knows how large the desk is. A program runs on different machines, and the right tile for one can be wrong for another.

## The guided experiment {#esperimento}

::: previsione Memory strides of the inner loop
In the product $c_{ij}=\sum_k a_{ik}b_{kj}$ the innermost loop runs over $k$. The matrices are written row after row. Which of the three is read in the worst way?
( ) $c$, because it is written.
( ) $a$, because $k$ is its second index.
(x) $b$, because $k$ is its first index.
( ) All in the same way.
>>> esito
When $k$ grows by one, $c_{ij}$ stays still, $a_{ik}$ advances by one place along the row, $b_{kj}$ goes down to the next row: a jump of a whole row, and a new block at every round. A billion unlucky reads, all due to one matrix only.
:::

::: laboratorio cache
{"vista":"griglia","lato":16,"byte":8,"scelte":[{"nome":"columns, small cache","ordine":"colonne","blocco":32,"blocchi":8},{"nome":"tiles, small cache","ordine":"quadretti","blocco":32,"blocchi":8},{"nome":"rows, larger blocks","ordine":"righe","blocco":64,"blocchi":4}]}
---
Compare the first two examples: same cache, same data. How many blocks are needed **at the same time** to finish a $4\times4$ tile? And to finish a column? Reduce the blocks in the cache and find the minimum number with which the tiles still do well.
:::

A $4\times4$ tile touches four blocks, whatever the width of the table; a column touches one per row. The tile has a **fixed** requirement, and this is its merit: it is chosen once and stays suitable even when the table grows.

## The formalism {#formalismo}

Let $B$ be the number of elements in a block and let $n$ be large enough that a column of blocks does not fit in the cache. Every round of the innermost loop costs, for each matrix, one of these numbers of misses.

| The innermost index is | The address | Misses per round |
|---|---|---|
| absent | stays still | $0$ |
| the last index of the matrix | advances by one place | $1/B$ |
| another index | jumps a row | $1$ |

::: legge Misses in matrix multiplication
For $c_{ij}\leftarrow c_{ij}+a_{ik}b_{kj}$, over the $n^3$ rounds the misses are about:

- with $k$ innermost, $n^3\big(1+\tfrac1B\big)$: $c$ still, $a$ in order, $b$ by jumps;
- with $j$ innermost, $n^3\cdot\tfrac2B$: $a$ still, $b$ and $c$ in order;
- with $i$ innermost, $2n^3$: $b$ still, $a$ and $c$ by jumps.
:::

The order $i,k,j$ is the best, and reads the rows as they are written. It is the **second** reading of the matrix product, the one that combines rows: [Product, inverse, determinant](unit:matrici-e-determinanti-2) presents it for quite another reason.

::: lettura Three roads on a table
{"w":420,"h":190,"items":[{"t":"text","p":[72,22],"s":"by rows","c":"force3","size":15,"parte":"r"},{"t":"poly","pts":[[12,34],[72,34],[72,49],[12,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,34],[132,34],[132,49],[72,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,49],[72,49],[72,64],[12,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,49],[132,49],[132,64],[72,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,64],[72,64],[72,79],[12,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,64],[132,64],[132,79],[72,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,79],[72,79],[72,94],[12,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,79],[132,79],[132,94],[72,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,94],[72,94],[72,109],[12,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,94],[132,94],[132,109],[72,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,109],[72,109],[72,124],[12,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,109],[132,109],[132,124],[72,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,124],[72,124],[72,139],[12,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,124],[132,124],[132,139],[72,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,139],[72,139],[72,154],[12,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,139],[132,139],[132,154],[72,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[19.5,41.5],[34.5,41.5],[49.5,41.5],[64.5,41.5],[79.5,41.5],[94.5,41.5],[109.5,41.5],[124.5,41.5],[19.5,56.5],[34.5,56.5],[49.5,56.5],[64.5,56.5],[79.5,56.5],[94.5,56.5],[109.5,56.5],[124.5,56.5],[19.5,71.5],[34.5,71.5],[49.5,71.5],[64.5,71.5],[79.5,71.5],[94.5,71.5],[109.5,71.5],[124.5,71.5],[19.5,86.5],[34.5,86.5],[49.5,86.5],[64.5,86.5],[79.5,86.5],[94.5,86.5],[109.5,86.5],[124.5,86.5],[19.5,101.5],[34.5,101.5],[49.5,101.5],[64.5,101.5],[79.5,101.5],[94.5,101.5],[109.5,101.5],[124.5,101.5],[19.5,116.5],[34.5,116.5],[49.5,116.5],[64.5,116.5],[79.5,116.5],[94.5,116.5],[109.5,116.5],[124.5,116.5],[19.5,131.5],[34.5,131.5],[49.5,131.5],[64.5,131.5],[79.5,131.5],[94.5,131.5],[109.5,131.5],[124.5,131.5],[19.5,146.5],[34.5,146.5],[49.5,146.5],[64.5,146.5],[79.5,146.5],[94.5,146.5],[109.5,146.5],[124.5,146.5]],"c":"force3","w":2,"parte":"r"},{"t":"circle","p":[19.5,41.5,4],"c":"force3","parte":"r"},{"t":"text","p":[210,22],"s":"by columns","c":"force4","size":15,"parte":"c"},{"t":"poly","pts":[[150,34],[210,34],[210,49],[150,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,34],[270,34],[270,49],[210,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,49],[210,49],[210,64],[150,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,49],[270,49],[270,64],[210,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,64],[210,64],[210,79],[150,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,64],[270,64],[270,79],[210,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,79],[210,79],[210,94],[150,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,79],[270,79],[270,94],[210,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,94],[210,94],[210,109],[150,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,94],[270,94],[270,109],[210,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,109],[210,109],[210,124],[150,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,109],[270,109],[270,124],[210,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,124],[210,124],[210,139],[150,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,124],[270,124],[270,139],[210,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,139],[210,139],[210,154],[150,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,139],[270,139],[270,154],[210,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[157.5,41.5],[157.5,56.5],[157.5,71.5],[157.5,86.5],[157.5,101.5],[157.5,116.5],[157.5,131.5],[157.5,146.5],[172.5,41.5],[172.5,56.5],[172.5,71.5],[172.5,86.5],[172.5,101.5],[172.5,116.5],[172.5,131.5],[172.5,146.5],[187.5,41.5],[187.5,56.5],[187.5,71.5],[187.5,86.5],[187.5,101.5],[187.5,116.5],[187.5,131.5],[187.5,146.5],[202.5,41.5],[202.5,56.5],[202.5,71.5],[202.5,86.5],[202.5,101.5],[202.5,116.5],[202.5,131.5],[202.5,146.5],[217.5,41.5],[217.5,56.5],[217.5,71.5],[217.5,86.5],[217.5,101.5],[217.5,116.5],[217.5,131.5],[217.5,146.5],[232.5,41.5],[232.5,56.5],[232.5,71.5],[232.5,86.5],[232.5,101.5],[232.5,116.5],[232.5,131.5],[232.5,146.5],[247.5,41.5],[247.5,56.5],[247.5,71.5],[247.5,86.5],[247.5,101.5],[247.5,116.5],[247.5,131.5],[247.5,146.5],[262.5,41.5],[262.5,56.5],[262.5,71.5],[262.5,86.5],[262.5,101.5],[262.5,116.5],[262.5,131.5],[262.5,146.5]],"c":"force4","w":2,"parte":"c"},{"t":"circle","p":[157.5,41.5,4],"c":"force4","parte":"c"},{"t":"text","p":[348,22],"s":"by tiles","c":"force2","size":15,"parte":"q"},{"t":"poly","pts":[[288,34],[348,34],[348,49],[288,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,34],[408,34],[408,49],[348,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,49],[348,49],[348,64],[288,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,49],[408,49],[408,64],[348,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,64],[348,64],[348,79],[288,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,64],[408,64],[408,79],[348,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,79],[348,79],[348,94],[288,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,79],[408,79],[408,94],[348,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,94],[348,94],[348,109],[288,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,94],[408,94],[408,109],[348,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,109],[348,109],[348,124],[288,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,109],[408,109],[408,124],[348,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,124],[348,124],[348,139],[288,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,124],[408,124],[408,139],[348,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,139],[348,139],[348,154],[288,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,139],[408,139],[408,154],[348,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[295.5,41.5],[310.5,41.5],[325.5,41.5],[340.5,41.5],[295.5,56.5],[310.5,56.5],[325.5,56.5],[340.5,56.5],[295.5,71.5],[310.5,71.5],[325.5,71.5],[340.5,71.5],[295.5,86.5],[310.5,86.5],[325.5,86.5],[340.5,86.5],[355.5,41.5],[370.5,41.5],[385.5,41.5],[400.5,41.5],[355.5,56.5],[370.5,56.5],[385.5,56.5],[400.5,56.5],[355.5,71.5],[370.5,71.5],[385.5,71.5],[400.5,71.5],[355.5,86.5],[370.5,86.5],[385.5,86.5],[400.5,86.5],[295.5,101.5],[310.5,101.5],[325.5,101.5],[340.5,101.5],[295.5,116.5],[310.5,116.5],[325.5,116.5],[340.5,116.5],[295.5,131.5],[310.5,131.5],[325.5,131.5],[340.5,131.5],[295.5,146.5],[310.5,146.5],[325.5,146.5],[340.5,146.5],[355.5,101.5],[370.5,101.5],[385.5,101.5],[400.5,101.5],[355.5,116.5],[370.5,116.5],[385.5,116.5],[400.5,116.5],[355.5,131.5],[370.5,131.5],[385.5,131.5],[400.5,131.5],[355.5,146.5],[370.5,146.5],[385.5,146.5],[400.5,146.5]],"c":"force2","w":2,"parte":"q"},{"t":"circle","p":[295.5,41.5,4],"c":"force2","parte":"q"},{"t":"text","p":[210,178],"s":"every rectangle is a block: four neighbouring values","c":"muted","size":14}]}
---
$$\parte{r}{\tfrac{n^2}{B}}\qquad\parte{c}{n^2}\qquad\parte{q}{\tfrac{n^2}{B}\;\text{with}\;q\;\text{blocks}}$$

[r] $\tfrac{n^2}B$ : by rows: every block is loaded once and exhausted at once
[c] $n^2$ : by columns: a new block at every step, if the cache holds fewer than $n$
[q] $q$ : by tiles of side $q$: as by rows, and moreover we stay **close in both directions**, which helps when another matrix is read by columns
:::

::: legge Blocked algorithm
Divide the matrices into $q\times q$ tiles and carry out the product tile by tile, with six loops. If three tiles fit together in the cache, $3q^2\le Z$ elements, the misses are at most $\dfrac{3n^3}{qB}$.
:::

With respect to the order $i,k,j$ a factor close to $q$ is gained. Numerical libraries use tiles within tiles, one for every level of cache.

**Arranging the data.** The other half of the work is choosing what to put near what. A list of particles can be written one particle after another, with position, velocity, mass and name, or with all the positions in a row, then all the velocities. If a calculation uses only the positions, the second arrangement fills the blocks with useful data.

::: approfondimento Cache-oblivious algorithms
Choosing $q$ requires knowing how large the cache is, and the levels are three. An idea of the late Nineties gets round the problem. The matrix is divided into four parts, and for each we repeat, until the pieces are tiny. At a certain point of the descent the pieces fit in L3, further down in L2, further still in L1: every level gets its own tile, and the program ignores which one it is. The number of misses is of the same order as that obtained with the best $q$, on **every** cache. These algorithms are called cache-oblivious, and recursion, usually studied for its elegance, here wins for practical reasons.
:::

## The proofs {#dimostrazione}

**The tiles.** The product by tiles carries out $(n/q)^3$ small products. For each, three tiles of $q^2$ elements are needed. With $q$ a multiple of $B$ and matrices that begin at the start of a block, each takes $q^2/B$ blocks. If all three fit in the cache, every block is loaded at most once per small product. In all $\big(\tfrac nq\big)^3\cdot\tfrac{3q^2}B=\tfrac{3n^3}{qB}$. $\square$

**When it is lawful to exchange two loops.** The exchange changes the order of the rounds and leaves the same set of operations. The result stays the same if, every time a round uses a value written by another, the order between those two is preserved. In the product every $c_{ij}$ is a sum, and reordering its terms leaves it unchanged: all six orders are correct. In floating point the last digits change. $\square$

## Worked examples {#esempi}

::: esempio Blocked transposition
We copy $a_{ij}$ into $b_{ji}$ for a $32\times32$ matrix. A block holds $8$ elements and the cache $16$ blocks. How many misses are there?

**Directly.** $a$ is read in order: $1024/8=128$ misses. $b$ is written by jumps: going down one of its columns touches $32$ blocks, too many, and all $1024$ writes miss. In all $1152$. Exchanging the loops moves the trouble from $b$ to $a$.

**By $8\times8$ tiles.** $8$ blocks of $a$ and $8$ of $b$ are needed together: sixteen, they fit. Every block is loaded once: $128+128=256$ misses, four and a half times fewer.
:::

::: esempio Structures of arrays and arrays of structures
A particle takes $64$ bytes: three coordinates, three velocities, mass and a code, of $8$ bytes each. We add up the first coordinate of a million particles.

**One after another.** Every particle fills a block, and $8$ bytes out of $64$ of it are used: a million misses.

**Separate coordinates.** Eight useful values per block: $125\,000$ misses. If instead the calculation always used all the fields of a particle taken at random, the first arrangement would be the best.
:::

The program counts the misses of the product for three orders of the loops and for three tiles, with $32\times32$ matrices, blocks of $8$ elements and a cache of $32$ blocks.

```python One product, six roads
from collections import OrderedDict

n, B, BLOCKS = 32, 8, 32

def misses(rounds):
    cache, m = OrderedDict(), 0
    for i, j, k in rounds:
        for x in (i * n + k, n * n + k * n + j, 2 * n * n + i * n + j):
            b = x // B
            if b in cache:
                cache.move_to_end(b)
                continue
            m += 1
            cache[b] = True
            if len(cache) > BLOCKS:
                cache.popitem(last=False)
    return m

R = range(n)
print("i j k", misses((i, j, k) for i in R for j in R for k in R))
print("i k j", misses((i, j, k) for i in R for k in R for j in R))
print("j k i", misses((i, j, k) for j in R for k in R for i in R))
for q in (4, 8, 16):
    Q = range(0, n, q)
    rounds = ((i, j, k) for a in Q for b in Q for c in Q
            for i in range(a, a + q) for k in range(b, b + q) for j in range(c, c + q))
    print("tiles", q, misses(rounds), "at most", 3 * n**3 // (q * B))
>>> uscita
i j k 33024
i k j 4352
j k i 66560
tiles 4 2176 at most 3072
tiles 8 1152 at most 1536
tiles 16 4608 at most 768
```

The formulas are confirmed: $n^3=32\,768$, and the three orders are close to $1$, $\tfrac18$ and $2$ times that number, because some rows stay in the cache longer than the prudent estimate allows. With $q=16$ three tiles are $96$ blocks, the cache has $32$, the condition fails and the misses exceed the estimate.

## Common mistakes {#errori}

::: errore Optimisation of data already in cache
With $30\times30$ matrices everything fits in L1 and the order of the loops hardly matters. Tiles only add complications. First compare the size of the data with that of the cache.
:::

::: errore Exchange of dependent loops
In `a[i][j] = a[i-1][j+1] + 1` round $(i,j)$ uses a value written by round $(i-1,j+1)$. With $i$ outermost that round comes first. With $j$ outermost it would come later, and the result would change. The exchange is forbidden.
:::

::: errore Block as large as the cache
Filling the cache to the brim leaves out everything else: variables, other programs' data, blocks sent to the same set. In practice a tile smaller than the limit is chosen and measured.
:::

## Exercises {#esercizi}

::: esercizio Reordering of a loop over a table [base]
A table `t[1000][500]` of $8$-byte numbers is added up with `for (j…) for (i…) s += t[i][j]`. What must be changed? From how many to how many misses do we go, with blocks of $64$ bytes and a cache of $512$ blocks?
>>> soluzione
**The change.** Exchange the loops, with $i$ outermost. It is a sum, hence it is lawful.
---
**Before.** A column touches $1000$ blocks, more than $512$: all $500\,000$ reads miss.
---
**After.** Eight numbers per block: $62\,500$.
:::

::: esercizio Alignment and unused space [base]
In C an $8$-byte field must begin at an address multiple of $8$, and the whole structure has a length multiple of $8$. How much does a structure take with the fields, in order, `char`, `long`, `char`? And putting `long` first? How many fit in a $64$-byte block in the two cases?
>>> soluzione
**The first order.** $1$ byte and $7$ empty, then $8$, then $1$ and $7$ empty: $24$ bytes.
---
**The second.** $8$, then $1$ and $1$, then $6$ empty: $16$ bytes.
---
**In a block.** $2$ whole ones in the first case, $4$ in the second.
:::

::: esercizio Fusion of two loops [medio]
A program goes through an array of $10^7$ numbers of $8$ bytes to find its maximum, then goes through it again to find its minimum. The cache holds one megabyte. How many misses does a single pass save? And if the second calculation needed the maximum already found?
>>> soluzione
**The count.** The array is $80$ MB: at the second pass the beginning has already left. Every pass costs $80\cdot10^6/64=1.25\cdot10^6$ misses, and joining them saves half.
---
**With the dependency.** The maximum is known only at the end of the first pass: for example, subtracting it from every element requires a second one.
:::

::: esercizio Update of a grid [medio]
A simulation updates every point of an $n\times n$ grid with the average of its four neighbours, reading from an old grid and writing into a new one, by rows. How many rows of the old one must fit in the cache so that every block is loaded once only? How many misses are there then per point?
>>> soluzione
**The rows.** Point $(i,j)$ uses rows $i-1$, $i$, $i+1$. A row is needed for three consecutive values of $i$: three must stay, plus the one being written.
---
**The misses.** For every point one new element of the old grid enters, that of row $i+1$, and one of the new: $\tfrac2B$.
---
**If the rows are too long.** Work in vertical strips, just narrow enough for three pieces of row to fit.
:::

::: esercizio Optimal block size [avanzato]
With a cache of $Z$ elements, choose $q$ to minimise the estimate $\tfrac{3n^3}{qB}$. How many misses result? If the cache becomes four times larger, by how much do they fall? Compare with what happens to the order $i,k,j$.
>>> soluzione
**The choice.** The estimate falls as $q$ grows, and the constraint is $3q^2\le Z$: the best is $q=\sqrt{Z/3}$.
---
**The result.** $\dfrac{3\sqrt3\,n^3}{B\sqrt Z}$.
---
**Cache four times larger.** $\sqrt{4Z}=2\sqrt Z$: the misses are halved. The order $i,k,j$ stays at $\tfrac{2n^3}B$ until the whole matrix fits: the extra cache is useless to it. It can be proved that no reordering of the $n^3$ products does better than the order of magnitude $\tfrac{n^3}{B\sqrt Z}$. $\square$
:::

## Did you get it? {#domande}

::: domanda Invariants of loop exchange
Exchanging two loops of a matrix product, which of these quantities changes?
( ) The value of $c_{ij}$ with integers. | A sum of integers does not care about the order.
(x) The number of blocks loaded from memory. | It depends on how the addresses move.
( ) The number of multiplications. | It stays $n^3$ in every order.
:::

::: domanda Block larger than the cache
Doubling the side of the tile, three tiles no longer fit in the cache. What is to be expected?
( ) Nothing changes. | The advantage comes precisely from the reuse within the cache.
( ) The misses are halved, as the formula says. | The formula holds only if the three tiles fit.
(x) The misses increase a lot. | The blocks leave before being reused.
:::

::: domanda Layout of a customer archive
A program opens one customer at a time, chosen by the user, and shows all their data. Which arrangement pays?
( ) One list for every field. | It helps when a calculation uses one field only of all the customers.
( ) It makes no difference. | The number of blocks to be loaded at every request changes.
(x) All the fields of a customer close together. | The data used together are in the same blocks.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Look at the innermost index: still $0$, in order $1/B$, by jumps $1$.
- In the matrix product the good order is $i,k,j$.
- By tiles with $3q^2\le Z$ the misses go down to $3n^3/(qB)$.
- What is used together is to be written close together.
:::

**Before this lesson**: [Blocks, sets, tags](unit:memoria-e-cache-2).

**After this lesson**: [Memory and performance limits](unit:memoria-e-cache-4).

**Further reading**: R. Bryant and D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, chapter 6; U. Drepper, *What Every Programmer Should Know About Memory*, 2007.
