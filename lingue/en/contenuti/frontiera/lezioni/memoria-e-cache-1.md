---
unit: memoria-e-cache-1
titolo: The principle of locality
sottotitolo: A processor spends much of its time waiting for memory, and keeping close what will be needed is half of its job
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Traversal order of a matrix
A table has $4096$ rows and $4096$ columns of numbers. It is added up twice. The first time going through one row after another, the second one column after another. The additions are the same, about seventeen million, and the result is identical. On a test machine the first takes $0.6$ nanoseconds per number and the second $9.5$. What does the processor do in that time?
:::

It waits. An addition lasts a third of a nanosecond, and fetching a datum from main memory costs a hundred. Between calculation and data there is a distance, and hiding it is the most successful feat of those who design computers. The second program, without meaning to, has laid it bare.

## The idea in words {#idea}

::: idea The desk, the shelf, the storehouse
Someone studying keeps on the desk the two books in use. On the shelf nearby there are a hundred, one step away. In the storehouse, half an hour away, there are a million. When a book from the storehouse is needed it pays to take away a **whole box**, because the neighbours of that book will be needed soon, and it pays to leave it on the shelf, because the same book will be needed again.
:::

The two habits have a name. What has been used recently will be reused soon: it is **temporal locality**. What lies close to a datum just used will be needed soon: it is **spatial locality**. Almost all programs respect them without knowing, because they do loops and run through lists.

The analogy has two limits.

- A reader chooses what to keep close. In the processor a circuit decides, with a fixed rule, and the program can only behave in such a way as to make it work well.
- The book taken from the storehouse leaves it. Here a **copy** is brought, and when the copy is modified the original must be remembered and updated.

## The guided experiment {#esperimento}

::: previsione Traversal by rows and by columns
A $16\times16$ table is written in memory row after row. The near memory contains eight blocks, and every block four consecutive values. Reading **by columns**, how many of the $256$ reads find the value already close?
( ) $192$, three out of four.
( ) $128$, half.
(x) None.
( ) $240$
>>> esito
Going down a column sixteen different blocks are touched, one per row. Eight fit: when we return to the first row, for the next column, its block has long gone. The journey is paid every time. By rows every journey brings four values, which are all used at once: three reads out of four are free.
:::

::: laboratorio cache
{"vista":"griglia","lato":16,"byte":4,"blocco":16,"blocchi":8,"scelte":[{"nome":"by rows","ordine":"righe"},{"nome":"by columns","ordine":"colonne"},{"nome":"by tiles","ordine":"quadretti"}]}
---
Press "forward" and watch the pattern that forms: green if the value was already close, red if we had to wait. Which pattern is seen by rows? And by columns? Then double the blocks in the cache, from $8$ to $16$: which of the two roads changes, and why exactly at $16$?
:::

By rows one column in four is red. By columns everything is red, until sixteen blocks fit in the cache, one per row: then the whole column stays close and the next three come as a gift. Between "all bad" and "all good" lies a thin threshold.

## The formalism {#formalismo}

The memory of a computer is made of levels. The closer a level is to the processor, the faster, smaller and more expensive it is.

::: lettura The levels of memory
{"w":420,"h":256,"items":[{"t":"text","p":[10,20],"s":"how much fits","c":"muted","size":14,"a":"start"},{"t":"text","p":[410,20],"s":"how long we wait","c":"muted","size":14,"a":"end"},{"t":"poly","pts":[[10,34],[94,34],[94,64],[10,64]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[18,54],"s":"registers","c":"force","size":15,"a":"start","parte":"r"},{"t":"text","p":[102,54],"s":"128 B","c":"muted","size":13,"a":"start"},{"t":"text","p":[410,54],"s":"0.3 ns","c":"ax","size":14,"a":"end","parte":"r"},{"t":"poly","pts":[[10,70],[140,70],[140,100],[10,100]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[18,90],"s":"L1","c":"force2","size":15,"a":"start","parte":"c"},{"t":"text","p":[148,90],"s":"48 KiB","c":"muted","size":13,"a":"start"},{"t":"text","p":[410,90],"s":"1 ns","c":"ax","size":14,"a":"end","parte":"c"},{"t":"poly","pts":[[10,106],[186,106],[186,136],[10,136]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[18,126],"s":"L2","c":"force2","size":15,"a":"start","parte":"c"},{"t":"text","p":[194,126],"s":"2 MiB","c":"muted","size":13,"a":"start"},{"t":"text","p":[410,126],"s":"5 ns","c":"ax","size":14,"a":"end","parte":"c"},{"t":"poly","pts":[[10,142],[232,142],[232,172],[10,172]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[18,162],"s":"L3","c":"force2","size":15,"a":"start","parte":"c"},{"t":"text","p":[222,162],"s":"tens of MiB","c":"muted","size":13,"a":"end"},{"t":"text","p":[410,162],"s":"20 ns","c":"ax","size":14,"a":"end","parte":"c"},{"t":"poly","pts":[[10,178],[284,178],[284,208],[10,208]],"close":true,"c":"force3","w":2,"parte":"m"},{"t":"text","p":[18,198],"s":"memory","c":"force3","size":15,"a":"start","parte":"m"},{"t":"text","p":[274,198],"s":"tens of GiB","c":"muted","size":13,"a":"end"},{"t":"text","p":[410,198],"s":"100 ns","c":"ax","size":14,"a":"end","parte":"m"},{"t":"poly","pts":[[10,214],[340,214],[340,244],[10,244]],"close":true,"c":"force4","w":2,"parte":"d"},{"t":"text","p":[18,234],"s":"disk","c":"force4","size":15,"a":"start","parte":"d"},{"t":"text","p":[330,234],"s":"thousands of GiB","c":"muted","size":13,"a":"end"},{"t":"text","p":[410,234],"s":"0.1 ms","c":"ax","size":14,"a":"end","parte":"d"}]}
---
$$\parte{r}{0.3}\;<\;\parte{c}{1,\,5,\,20}\;<\;\parte{m}{100}\;\ll\;\parte{d}{100\,000}\quad\text{ns}$$

[r] $0.3$ : the registers: sixteen numbers, available at once
[c] $1,5,20$ : three levels of **cache**, called L1, L2, L3, managed by the processor
[m] $100$ : main memory: in that time three hundred additions could be done
[d] $100\,000$ : a solid-state disk; a mechanical one takes a hundred times longer
:::

The numbers are orders of magnitude, and change from one machine to another. The ratios have been stable for decades.

::: definizione Cache, block, hit, miss
A **cache** is a small and fast memory that contains copies of some parts of a larger one. Data move in **blocks** of fixed size, usually $64$ bytes. A read is a **hit** if the block looked for is in the cache; otherwise it is a **miss**, and the whole block is brought from the level below, sending out another block if there is no room.
:::

::: legge Mean access time
If a level answers in a time $t$ and a fraction $m$ of the reads misses, the mean time is $T=t+m\cdot T_{\text{below}}$, where $T_{\text{below}}$ is the mean time of the level below.
:::

The formula is applied from the bottom up. Its message is that a few misses weigh a lot: with $t=1$ ns and memory at $100$ ns, going from $5\%$ to $1\%$ of misses takes the mean time from $6$ to $2$ ns. Three times faster, changing four reads out of a hundred.

::: approfondimento Gap between processor and memory
Around 1980 a processor and its memory went at the same pace, and caches were a rarity. In the following twenty years processors became faster by about a half every year, memories by less than a tenth. Two exponential growths with different bases move apart exponentially: in 1995 William Wulf and Sally McKee published a few pages with a title announcing the collision with the memory wall. Since then a growing share of transistors has been devoted to caches: in today's processors they often take more area than the circuits that calculate. The reason for the slowness is physical. A cell is a tiny capacitor: it gives up little charge and must be read with patience, and a signal crossing the board already takes a few nanoseconds.
:::

## The proofs {#dimostrazione}

**The formula for the mean time.** Out of $N$ reads, all pay $t$ for looking in the first level. Those that miss, $mN$, also pay the mean time of the level below. In all $Nt+mN\,T_{\text{below}}$; dividing by $N$ we have the law. $\square$

**Reading by rows.** A table of $n$ values written in sequence occupies $n/B$ blocks, if a block contains $B$ of them. Reading it in order every block is loaded once and its $B$ values are used before moving on: the misses are $n/B$, whatever the size of the cache, provided it contains one block. $\square$

**Reading by columns.** With $R$ rows, between two reads of the same block $R-1$ other blocks are touched. If the cache contains fewer than $R$ and sends out the least recently used, on return the block has already gone: every read misses, $n$ in all. The ratio to the previous case is $B$. $\square$

## Worked examples {#esempi}

::: esempio Mean access time with three levels
L1 answers in $4$ clock ticks and misses $5\%$ of the reads. L2 answers in $12$ and misses $20\%$ of those it receives. L3 answers in $40$ and misses half of them. Memory costs $200$ ticks. What is the mean time?

**From the bottom.** For those reaching L3: $40+0.5\cdot200=140$. For those reaching L2: $12+0.2\cdot140=40$.

**At the top.** $4+0.05\cdot40=6$ ticks. Memory is at two hundred, and on average it seems almost as close as L1.

**Who reaches the bottom.** $0.05\cdot0.2\cdot0.5=0.005$: five reads out of a thousand reach memory.
:::

::: esempio Number of misses of two traversals
In the table of the problem the numbers are of $4$ bytes and the blocks of $64$. How many reads miss in the two orders?

**By rows.** A block contains $16$ numbers: one miss every $16$, about a million. Moreover the processor notices that we are going in order and asks for the next blocks in advance.

**By columns.** One column touches $4096$ blocks, $256$ KiB: too many for L1, which holds fewer than a thousand. All seventeen million reads miss, served in part by L2. The measured ratio, sixteen, here coincides with the numbers per block; in general it depends on the other levels too.
:::

The program simulates a cache that sends out the least recently used block, and counts the misses for three reading orders and several sizes.

```python Counting the misses
from collections import OrderedDict

def misses(places, blocks, per_block=4):
    cache, m = OrderedDict(), 0
    for p in places:
        b = p // per_block
        if b in cache:
            cache.move_to_end(b)
        else:
            m += 1
            cache[b] = True
            if len(cache) > blocks:
                cache.popitem(last=False)
    return m

L = 16
rows = [i * L + j for i in range(L) for j in range(L)]
columns = [i * L + j for j in range(L) for i in range(L)]
tiles = [i * L + j for r in range(0, L, 4) for c in range(0, L, 4)
             for i in range(r, r + 4) for j in range(c, c + 4)]
for blocks in (4, 8, 15, 16):
    print(blocks, [misses(o, blocks) for o in (rows, columns, tiles)])

time = 200
for t, m in ((40, 0.5), (12, 0.2), (4, 0.05)):
    time = t + m * time
print("mean time:", time)
>>> uscita
4 [64, 256, 64]
8 [64, 256, 64]
15 [64, 256, 64]
16 [64, 64, 64]
mean time: 6.0
```

With fifteen blocks the road by columns always misses, with sixteen it does as well as the others: the threshold of the proof. The order by tiles does well already with four blocks, and the third lesson explains what it is for.

## Common mistakes {#errori}

::: errore Uniform cost of accesses
Counting the operations is enough to compare algorithms very different from one another. Between two programs that do the same operations the time can vary by ten times, and what decides is the order in which they touch the data.
:::

::: errore Cache size as a general remedy
A larger cache is also slower, and further away. This is why the levels are many. And a program that jumps at random over a billion data misses almost always, with any cache.
:::

::: errore Hit rate instead of misses
$97\%$ and $99\%$ look almost equal. In misses they are $3\%$ and $1\%$: three times as many, and it is the misses that cost. It always pays to reason on the small part.
:::

## Exercises {#esercizi}

::: esercizio Computation of the mean access time [base]
A cache answers in $2$ ns and memory in $80$ ns. What is the mean time with $4\%$ of misses? What percentage of misses would take it to $3$ ns?
>>> soluzione
**The time.** $2+0.04\cdot80=5.2$ ns.
---
**The percentage.** $2+80m=3$ gives $m=\tfrac1{80}=1.25\%$.
:::

::: esercizio Number of blocks read [base]
An array of $1000$ integers of $8$ bytes begins at the start of a $64$-byte block. How many misses are there reading it all, starting from an empty cache? And reading one element in eight? And one in sixteen?
>>> soluzione
**All.** $8000/64=125$ blocks, $125$ misses out of $1000$ reads.
---
**One in eight.** $125$ reads, each in a new block: $125$ misses. An eighth of the work, the same journey.
---
**One in sixteen.** The reads are $63$, and so are the misses.
:::

::: esercizio Temporal and spatial locality [medio]
The loop `for (i = 0; i < n; i++) s = s + v[i] * v[i];` touches `s`, `i`, `v[i]` and its own instructions. For each say which locality it exploits.
>>> soluzione
**`s` and `i`.** In time: the same two values at every round. A compiler keeps them in registers.
---
**`v[i]`.** In space, because the elements are visited in order; in time for the second read of the same element.
---
**The instructions.** Both: they are in sequence, and are read again at every round. For them too there is an L1 cache, separate from that of the data.
:::

::: esercizio Advantage of a larger cache [medio]
Today L1 answers in $4$ ticks and misses $5\%$; after L1 the mean time is $40$. Doubling it the misses go down to $4\%$ and the time goes up to $5$ ticks. Does it pay? And if the level below cost $140$ ticks?
>>> soluzione
**Today.** $4+0.05\cdot40=6$. Doubled: $5+0.04\cdot40=6.6$. It gets worse.
---
**With $140$.** $4+7=11$ against $5+5.6=10.6$: it pays. The longer the journey, the more it is worth avoiding.
:::

::: esercizio Unfavourable case of the LRU policy [avanzato]
A cache contains $k$ blocks and sends out the least recently used. A program visits in a circle $k+1$ blocks, many times. Prove that every visit misses. How many misses would someone make who knew the future and always chose the best block to send out?
>>> soluzione
**Always a miss.** When a block is reached, since its last visit $k$ others have been touched, all different. They are the $k$ most recent, they fill the cache, and the one looked for is out of it. $\square$
---
**Knowing the future.** It pays to send away the one that will be needed latest, that is the one visited just before the current one. After a miss, the next $k-1$ blocks are all present: one miss every $k$ visits.
---
**The moral.** The rule "least recently used" bets that the past resembles the future. On a circle just larger than the cache the bet is always lost.
:::

## Did you get it? {#domande}

::: domanda Rationale of block transfers
Why does memory deliver $64$ bytes even when one has been asked for?
( ) For simplicity: a single byte is too small to be carried. | It could be done, and the journey would cost almost the same.
(x) Because its neighbours will probably be needed soon too. | It is spatial locality, turned into a circuit.
( ) To check that the byte is right. | Error checks exist, and are another matter.
:::

::: domanda Insufficient temporal locality
A program rereads the same value after a billion other reads, scattered all over memory. Does it find it in the cache?
(x) Almost certainly not. | Its block left a long time ago.
( ) Yes, because it has already been read once. | A cache keeps what is recent, and in the meantime it has filled with other things.
( ) It depends on the value. | The content is irrelevant: the address counts.
:::

::: domanda Priorities in reducing the mean time
A program has $98$ reads out of $100$ that hit, at $1$ ns, and two that miss, at $100$ ns. What should be improved?
( ) It makes no difference. | The two weights are different: $98$ ns against $200$ every hundred reads.
(x) The misses. | Two reads cost twice as much as all the others together.
( ) The hits, which are almost all of them. | Halving their time would gain a sixth of the total; removing the misses, two thirds.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- From the registers to memory time grows hundreds of times: this is why there are levels.
- Temporal locality: reuse. Spatial locality: the neighbours are used.
- $T=t+m\,T_{\text{below}}$: the misses count, even when they are few.
- The same calculation in another order can cost ten times less.
:::

**Before this lesson**: [Memory, comparisons, loops](unit:istruzioni-e-assembly-2).

**After this lesson**: [Blocks, sets, tags](unit:memoria-e-cache-2).

**Further reading**: R. Bryant and D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, chapter 6; W. Wulf and S. McKee, *Hitting the Memory Wall*, 1995.
