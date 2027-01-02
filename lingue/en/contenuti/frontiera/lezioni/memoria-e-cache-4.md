---
unit: memoria-e-cache-4
titolo: Memory and performance limits
sottotitolo: Lists, searches and sorts measured in journeys, from the cache to disks with trillions of bytes
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Contiguous array and linked list
Ten million numbers can be kept in a row, one next to the other, or in a chain: every number is wherever it happens to be and carries with it the address of the next. Adding them up requires ten million steps in both cases. On a test machine the first list costs $0.6$ nanoseconds per number, the second $162$. A count of the operations would declare them equal. What should be counted?
:::

The **journeys** should be counted, that is the blocks moved from one level to another. It is a way of measuring algorithms born for disks, when a journey lasted a hundredth of a second, and which today serves at every level of memory.

## The idea in words {#idea}

::: idea Paying the journey, giving away the visit
Imagine a library in which consulting a book is free and every request to the storehouse costs one euro, with a box of a hundred books at a time. Whoever reads the books in order pays one cent per book. Whoever follows the references from one book to another, scattered everywhere, pays one euro each. Whoever looks for a title in a sorted catalogue can choose: opening the catalogue in the middle, then in the middle of the middle, paying a box for every jump, or using an index made for the purpose, in which a single box contains a hundred road signs.
:::

The lesson is always the same: every journey must bring as much useful information as possible.

The analogy has two limits.

- In the library consulting is really free. In a computer calculations cost little, and for small problems they count more than the journeys again.
- Here there is one storehouse only. Real machines have four or five one behind the other, with different boxes and prices.

## The guided experiment {#esperimento}

::: previsione Search in an on-disk archive
A billion sorted numbers are on a disk, in blocks of $512$ numbers. Halving the interval every time about thirty comparisons are needed. With an index in which every block contains $512$ signs, how many blocks are read?
( ) $30$, one per comparison.
(x) $4$
( ) $512$
( ) $15$
>>> esito
A block with $512$ signs divides the elements into $513$ groups, and one is chosen. After four choices $513^4$ elements are told apart, almost seventy billion. Three would not be enough: $513^3\approx1.35\cdot10^8$. The comparisons within the blocks are still about thirty in all, and they are free.
:::

::: laboratorio cache
{"vista":"accessi","blocco":16,"bit":8,"politica":"lru","insiemi":1,"vie":4,"scelte":[{"nome":"going in order","indirizzi":[0,4,8,12,16,20,24,28,32,36]},{"nome":"searching by halving","indirizzi":[124,60,28,12,20,124,188,220,204,196,200]},{"nome":"a scattered chain","indirizzi":[0,144,32,208,80,176,16,112]}]}
---
The second example looks for two numbers in a list of $64$: every address is the centre of the remaining interval. When do the first hits appear, and why precisely there? In the third, change "Places per block": is it of any use?
:::

Halving we jump far, and a new block is needed at every step; only the last comparisons fall in the same block. From the scattered chain no arrangement of the cache can save us: they are all first visits.

## The formalism {#formalismo}

::: definizione Two-level memory model
An internal memory contains $M$ elements, an external one as many as we like. Data pass from one to the other in blocks of $B$ elements. The **cost** of an algorithm is the number of blocks transferred; calculations in internal memory are free.
:::

The model applies to every pair of levels: L1 and L2, memory and disk, disk and network. Only $M$ and $B$ change.

| Problem on $N$ elements | Operations | Journeys |
|---|---|---|
| going in order | $N$ | $N/B$ |
| following a scattered chain | $N$ | $N$ |
| searching by halving | $\log_2N$ | about $\log_2(N/B)$ |
| searching with a block index | $\log_2N$ | about $\log_{B+1}N$ |
| sorting | about $N\log_2N$ | about $\dfrac{2N}B\Big(1+\log_{M/B}\dfrac NM\Big)$ |

**Sorting what does not fit.** We read $M$ elements at a time, sort them in memory and write them back: $N/M$ sorted pieces are obtained, called **runs**. Then we merge them. Of every run it is enough to keep one block in memory: the smallest remaining element is at the head of one of them. When a block is used up the next of the same run is loaded.

::: lettura Merging pieces already sorted
{"w":420,"h":172,"items":[{"t":"text","p":[14,22],"s":"on disk: pieces already sorted","c":"force","size":14,"a":"start","parte":"d"},{"t":"poly","pts":[[14,34],[48,34],[48,66],[14,66]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[31.0,55.95],"s":"2","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[48,34],[82,34],[82,66],[48,66]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[65.0,55.95],"s":"7","c":"force","size":17,"parte":"d"},{"t":"poly","pts":[[82,34],[116,34],[116,66],[82,66]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[99.0,55.95],"s":"9","c":"force","size":17,"parte":"d"},{"t":"arrow","p":[118,50,196,98],"c":"force2","w":1.8,"parte":"t"},{"t":"poly","pts":[[14,78],[48,78],[48,110],[14,110]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[31.0,99.95],"s":"1","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[48,78],[82,78],[82,110],[48,110]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[65.0,99.95],"s":"4","c":"force","size":17,"parte":"d"},{"t":"poly","pts":[[82,78],[116,78],[116,110],[82,110]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[99.0,99.95],"s":"8","c":"force","size":17,"parte":"d"},{"t":"arrow","p":[118,94,196,98],"c":"force2","w":1.8,"parte":"t"},{"t":"poly","pts":[[14,122],[48,122],[48,154],[14,154]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[31.0,143.95],"s":"3","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[48,122],[82,122],[82,154],[48,154]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[65.0,143.95],"s":"5","c":"force","size":17,"parte":"d"},{"t":"poly","pts":[[82,122],[116,122],[116,154],[82,154]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[99.0,143.95],"s":"6","c":"force","size":17,"parte":"d"},{"t":"arrow","p":[118,138,196,98],"c":"force2","w":1.8,"parte":"t"},{"t":"poly","pts":[[200,72],[290,72],[290,124],[200,124]],"close":true,"c":"force2","w":2.4,"parte":"m"},{"t":"text","p":[245,94],"s":"memory","c":"force2","size":14,"parte":"m"},{"t":"text","p":[245,113],"s":"the smallest","c":"force2","size":13,"parte":"m"},{"t":"arrow","p":[292,98,330,98],"c":"force3","w":2.2,"parte":"u"},{"t":"poly","pts":[[334,82],[360,82],[360,114],[334,114]],"close":true,"c":"force3","w":1.8,"parte":"u"},{"t":"text","p":[347.0,103.6],"s":"1","c":"force3","size":16,"parte":"u"},{"t":"poly","pts":[[360,82],[386,82],[386,114],[360,114]],"close":true,"c":"force3","w":1.8,"parte":"u"},{"t":"text","p":[373.0,103.6],"s":"2","c":"force3","size":16,"parte":"u"},{"t":"poly","pts":[[386,82],[412,82],[412,114],[386,114]],"close":true,"c":"force3","w":1.8,"parte":"u"},{"t":"text","p":[399.0,103.6],"s":"3","c":"force3","size":16,"parte":"u"},{"t":"text","p":[373,134],"s":"sorted","c":"force3","size":14,"parte":"u"}]}
---
$$\parte{d}{\tfrac NM\;\text{runs}}\;\to\;\parte{m}{\min}\big(\parte{t}{2,1,3}\big)=1\;\to\;\parte{u}{1,2,3,\dots}$$

[d] $\tfrac NM$ : the runs on disk, each in increasing order
[t] $2,1,3$ : the heads of the runs: the minimum of all is necessarily one of these
[m] $\min$ : in memory only the heads are compared
[u] $1,2,3$ : the output, written in whole blocks
:::

In one pass about $M/B$ runs are merged together. With gigabytes of memory and blocks of a few megabytes they are thousands, and one pass is almost always enough: the data are read twice and written twice, whatever their size.

::: approfondimento Energy of memory transfers
Moving a datum costs more energy than using it. According to a much cited estimate by Mark Horowitz, of 2014, adding two $32$-bit integers uses about $0.1$ picojoules, reading them from the nearest cache a few dozen times as much, reading them from main memory thousands of times as much. Most of the electricity of a scientific calculation, or of the training of a neural network, serves to carry numbers. From here come the circuits that put the memory on top of the processor, glued in layers, and those that do the calculations inside the memory. An algorithm with fewer journeys is faster and uses less, and for once the two aims agree.
:::

## The proofs {#dimostrazione}

**The merging is correct.** The runs are sorted, hence the head of each is its smallest element. The minimum among the heads is the minimum of all the remaining elements. It is written, its run advances, and the property is preserved. Every element written is greater than or equal to the previous one, which was the minimum of a larger set. $\square$

**Searching by comparisons, fewer journeys than this is impossible.** At the beginning the possible places are $N$. A block brings $B$ elements, and comparing them with the one looked for we discover in which of the $B+1$ intervals it falls: one of them contains at least a fraction $\tfrac1{B+1}$ of the remaining places, and in the worst case it is the right one. After $v$ journeys at least $N/(B+1)^v$ places remain possible. To arrive at a single one $v\ge\log_{B+1}N$ is needed. The block index reaches this limit. $\square$

## Worked examples {#esempi}

::: esempio Tree index for a billion records
The cards are sorted by number on a disk that delivers any block in $0.1$ ms. How long does a search by halving take, and how long with an index of $512$ signs per block?

**By halving.** $\log_2(10^9/512)\approx21$ journeys: $2.1$ ms.

**With the index.** Four journeys, $0.4$ ms. The two top levels of the index have a few hundred blocks and always stay in memory: the real journeys are two.

**Per second.** A single program goes from $480$ to $5000$ searches per second, with the same disk.
:::

::: esempio External sorting of a terabyte
A file of $10^{12}$ bytes must be sorted with $16$ GiB of memory and blocks of $4$ MiB. The disk reads and writes $2$ GB per second. How much time is needed?

**The runs.** $10^{12}/(16\cdot2^{30})\approx58.2$: $59$ are needed.

**The merging.** $4096$ blocks fit in memory, many more than $59$: a single pass.

**The time.** Two reads and two writes of the file: $4\cdot10^{12}/(2\cdot10^9)=2000$ seconds, a little more than half an hour. With scattered reads of $0.1$ ms, one for every $100$-byte element, ten billion reads would require eleven days.
:::

The program sorts $3840$ numbers with a memory of $256$ and blocks of $16$, counting every block read or written, and compares the two searches.

```python Sorting and searching counting the journeys
import random
from math import ceil, log

N, M, B = 3840, 256, 16
random.seed(1)
disk = [random.randrange(10**6) for _ in range(N)]
journeys = 0

runs = []
for i in range(0, N, M):
    runs.append(sorted(disk[i : i + M]))
    journeys += 2 * M // B
print("runs:", len(runs), "journeys:", journeys)

place = [0] * len(runs)
output = []
journeys += len(runs)
while len(output) < N:
    c = min((c for c in range(len(runs)) if place[c] < M), key=lambda c: runs[c][place[c]])
    output.append(runs[c][place[c]])
    place[c] += 1
    if place[c] % B == 0 and place[c] < M:
        journeys += 1
    if len(output) % B == 0:
        journeys += 1
print(output == sorted(disk), journeys, 4 * N // B)

for n in (10**6, 10**9, 10**12):
    print(n, ceil(log(n / 512, 2)), ceil(log(n, 513)))
>>> uscita
runs: 15 journeys: 480
True 960 960
1000000 11 3
1000000000 21 4
1000000000000 31 5
```

The journeys are exactly $4N/B$: two reads and two writes of every block. In the last lines the data grow a million times and the block index goes from three to five journeys.

## Common mistakes {#errori}

::: errore Choice based on the number of operations alone
Inserting in the middle of a chain requires two writes, in an array moving half of the elements. For a few thousand elements the array wins all the same: it moves neighbouring bytes at billions per second, while the chain pays a journey for every step made looking for the point.
:::

::: errore Many small reads
Asking a disk for a million reads of a hundred bytes costs almost as much as asking for a million of four thousand. If the data are close together we read a large piece and consume it at leisure; libraries do it by themselves, provided we go through them.
:::

::: errore Testing with data that are too small
With ten thousand elements everything fits in the cache, and the scattered chain looks as good as the array. The collapse comes when the data exceed the cache, often only in service. An honest test uses data of the real size.
:::

## Exercises {#esercizi}

::: esercizio Scan and search times [base]
An array is traversed at $0.6$ ns per element, a scattered chain at $160$ ns. How long do they take on $50$ million elements? With how many elements does the chain take one second?
>>> soluzione
**The times.** $0.03$ seconds and $8$ seconds.
---
**One second.** $1/(160\cdot10^{-9})\approx6.25$ million.
:::

::: esercizio Height of an index [base]
In an index every block has $99$ signs. How many journeys are needed, at most, to find an element among $10^4$? And among $10^8$? And among $10^9$?
>>> soluzione
**The rule.** With $99$ signs one chooses among $100$ branches: $v$ journeys tell $100^v=10^{2v}$ elements apart.
---
**The numbers.** $2$, then $4$, then $5$.
:::

::: esercizio Random access and full scan [medio]
A disk delivers any block in $0.1$ ms and reads in order $2$ GB per second. Of a $10$ GB file a small part is needed, scattered in blocks of $4$ kB. Up to which fraction of the blocks does it pay to jump, instead of reading everything?
>>> soluzione
**Everything.** $10/2=5$ seconds.
---
**By jumps.** In $5$ seconds $50\,000$ jumps are made. The blocks are $10^{10}/4000=2.5$ million.
---
**The threshold.** $2\%$. Beyond that, reading everything and throwing away the superfluous is quicker. Databases do this calculation before deciding whether to use an index.
:::

::: esercizio Passes of an external sort [medio]
We sort $N=10^{10}$ elements with a memory of $M=10^6$ and blocks of $B=10^4$. How many runs are formed? How many are merged together? How many merging passes are needed, and how many journeys in all?
>>> soluzione
**The runs.** $10^{10}/10^6=10^4$.
---
**Together.** $100$ blocks fit in memory; one is needed for the output: $99$.
---
**The passes.** After the first $\lceil10^4/99\rceil=102$ runs remain, after the second $2$, after the third one: three passes.
---
**The journeys.** Every round reads and writes everything, $2\cdot10^6$ blocks; with the formation of the runs they are four rounds: $8\cdot10^6$. With a memory just a little larger the passes would go down to two.
:::

::: esercizio Reordering of a linked list [avanzato]
A chain of $N$ elements is randomly scattered. We want to rewrite it so that consecutive elements are close together, with far fewer than $N$ journeys. Suppose that every element already knows its own position $p$ in the chain. How is it done, and how much does it cost? Why is finding $p$ the difficult part?
>>> soluzione
**With known positions.** Sort the elements by $p$, by runs and merging: about $\tfrac{4N}B$ journeys when one pass is enough. Then run through in order.
---
**Finding $p$.** Following the chain one journey per step is paid, $N$ in all.
---
**An idea.** The steps are doubled. Every element knows the distance to its successor; pairing every element with its successor, with two sorts, it learns the successor of the successor and the distance to it. After $k$ rounds it sees at distance $2^k$, and after $\log_2N$ rounds it knows its own distance from the end. The cost is a logarithmic number of sorts: it pays when $B$ is larger than $\log_2N$ times a constant, that is almost always on disk. $\square$
:::

## Did you get it? {#domande}

::: domanda Cost in the two-level model
In the two-level model, two algorithms make respectively $10^9$ comparisons with $10^3$ blocks read and $10^6$ comparisons with $10^6$ blocks read. Which costs less?
( ) They are equal. | They differ a thousandfold in the quantity that the model measures.
( ) The second, with a thousand times fewer comparisons. | Comparisons in internal memory are free in the model.
(x) The first. | The blocks count. On a disk they are $0.1$ seconds against $100$, and the billion comparisons add a few seconds.
:::

::: domanda High degree of index nodes
Why does every node of an index on disk have hundreds of branches, when two would be enough?
( ) To take less room. | The space is similar; the height changes.
(x) Because a block is paid for whole, and it pays to fill it with signs. | In this way every journey excludes a much larger fraction of the data.
( ) To make fewer comparisons. | The comparisons remain about $\log_2N$.
:::

::: domanda Minimum memory for a merge
To merge $50$ sorted runs, how much memory is needed at least?
(x) One block per run, plus one for the output. | It is enough to know the head of each.
( ) Enough for the longest run. | The length of the runs is irrelevant: they are loaded in pieces.
( ) Enough for all the whole runs. | Then we could sort directly in memory.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With large data we count the blocks transferred, and calculations take second place.
- In order $N/B$ journeys, by jumps $N$: a factor $B$ between two programs with the same operations.
- An index with $B$ signs per block finds in $\log_{B+1}N$ journeys, and it is the minimum.
- Runs and merging sort enormous data reading them twice.
:::

**Before this lesson**: [Optimisation of memory accesses](unit:memoria-e-cache-3).

**After this lesson**: [Processes and context switching](unit:sistemi-operativi-1). The tree index is built in [Indexes and query plans](unit:basi-di-dati-3).

**Further reading**: M. Horowitz, *Computing's Energy Problem (and what we can do about it)*, 2014; A. Aggarwal and J. Vitter, *The Input/Output Complexity of Sorting and Related Problems*, 1988.
