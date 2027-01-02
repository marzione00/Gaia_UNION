---
unit: memoria-e-cache-2
titolo: Blocks, sets, tags
sottotitolo: How a cache finds a datum in a billionth of a second without searching for it, and why at times it throws it away too soon
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Locating a block in the cache
A cache contains $768$ blocks taken here and there from a memory of billions of bytes. The processor asks for address $68$. Is the block that contains it there or not? And if it is, in which of the $768$ places? The answer must arrive in a nanosecond, for every read, four billion times per second.
:::

Looking at all the places one after the other would require hundreds of comparisons. An idea is needed that makes the search superfluous: deciding **beforehand** where every block can be.

## The idea in words {#idea}

::: idea A cloakroom with numbers
A theatre has a cloakroom with a hundred hooks. If every coat is hung on the hook given by the last two digits of the ticket, whoever looks for coat $4\,568$ goes straight to hook $68$. On the hook is a label with the remaining digits, $45$: if it matches, the coat is that one, otherwise it is somebody else's.
:::

The system is lightning fast and has a weak point. Tickets $4\,568$ and $1\,268$ want the same hook, and the second to arrive has the first removed, even if around there are ninety empty hooks. The remedy is to put more hooks per number: two, four, twelve. We still look in one place only, and there a few labels are compared together.

The analogy has two limits.

- A coat removed from its hook must be handed to somebody. A block that leaves the cache can often be forgotten, because the original is still in memory.
- The theatre's tickets are random numbers. The addresses of a program are regular, and an unlucky regularity sends them all to the same hook.

## The guided experiment {#esperimento}

::: previsione Conflict between two addresses
A cache has four places of $16$ bytes, numbered from $0$ to $3$; block number $k$ goes to place $k\bmod4$. A program reads alternately addresses $0$, $64$, $0$, $64$, $0$, $64$. How many reads hit?
( ) $4$, all except the first two.
( ) $3$
(x) None.
( ) $5$
>>> esito
Address $0$ is in block $0$, $64$ in block $4$, and $4\bmod4=0$: the same place. Every read drives out the other block, while three places stay empty. With two sets of two places each the two blocks live together and the hits become four.
:::

::: laboratorio cache
{"vista":"accessi","blocco":16,"bit":8,"politica":"lru","scelte":[{"nome":"a bit of everything","indirizzi":[0,4,8,12,16,64,0,68,4,128],"insiemi":4,"vie":1},{"nome":"two that drive each other out","indirizzi":[0,64,0,64,0,64],"insiemi":4,"vie":1},{"nome":"a circle too long","indirizzi":[0,16,32,48,64,0,16,32,48,64],"insiemi":4,"vie":1}]}
---
For every address find first the set by looking at the two middle bits, then say whether it will hit. Change "Places per block": the size of the cache is always the same, what changes is how much freedom every block has. In the third example does complete freedom do better or worse?
:::

In the first two examples freedom helps. In the third the opposite happens: with forced places three reads out of ten hit, with complete freedom none. It is the circle just larger than the cache, already met in the last exercise of the previous lesson.

## The formalism {#formalismo}

::: definizione Sets, ways, tag
A cache has $S$ **sets**, each with $E$ places, called **ways**, and blocks of $B$ bytes; $S$ and $B$ are powers of two. Address $x$ is in block number $\lfloor x/B\rfloor$, which can only be in set $\lfloor x/B\rfloor\bmod S$. Next to every block its **tag** is kept, $\lfloor x/(BS)\rfloor$, which distinguishes it from the others of the same set.
:::

Divisions by powers of two are free: it is enough to cut the row of bits. The address is divided into three pieces, and every piece does one job.

::: lettura The address in three pieces
{"w":420,"h":226,"items":[{"t":"text","p":[54,32],"s":"68 =","c":"ax","size":18},{"t":"poly","pts":[[92,14],[122,14],[122,42],[92,42]],"close":true,"c":"force","w":1.8,"parte":"e"},{"t":"text","p":[107.0,33.95],"s":"0","c":"force","size":17,"parte":"e"},{"t":"poly","pts":[[122,14],[152,14],[152,42],[122,42]],"close":true,"c":"force","w":1.8,"parte":"e"},{"t":"text","p":[137.0,33.95],"s":"1","c":"force","size":17,"parte":"e"},{"t":"poly","pts":[[152,14],[182,14],[182,42],[152,42]],"close":true,"c":"force2","w":1.8,"parte":"i"},{"t":"text","p":[167.0,33.95],"s":"0","c":"force2","size":17,"parte":"i"},{"t":"poly","pts":[[182,14],[212,14],[212,42],[182,42]],"close":true,"c":"force2","w":1.8,"parte":"i"},{"t":"text","p":[197.0,33.95],"s":"0","c":"force2","size":17,"parte":"i"},{"t":"poly","pts":[[212,14],[242,14],[242,42],[212,42]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[227.0,33.95],"s":"0","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[242,14],[272,14],[272,42],[242,42]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[257.0,33.95],"s":"1","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[272,14],[302,14],[302,42],[272,42]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[287.0,33.95],"s":"0","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[302,14],[332,14],[332,42],[302,42]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[317.0,33.95],"s":"0","c":"force3","size":17,"parte":"s"},{"t":"text","p":[122,62],"s":"tag","c":"force","size":14,"parte":"e"},{"t":"text","p":[182,62],"s":"set","c":"force2","size":14,"parte":"i"},{"t":"text","p":[272,62],"s":"place in block","c":"force3","size":14,"parte":"s"},{"t":"text","p":[26,112],"s":"0","c":"force2","size":16,"parte":"i"},{"t":"poly","pts":[[44,92],[104,92],[104,120],[44,120]],"close":true,"c":"force2","w":2,"parte":"i"},{"t":"poly","pts":[[104,92],[360,92],[360,120],[104,120]],"close":true,"c":"force2","w":2,"parte":"i"},{"t":"text","p":[26,144],"s":"1","c":"muted","size":16},{"t":"poly","pts":[[44,124],[104,124],[104,152],[44,152]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[104,124],[360,124],[360,152],[104,152]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[26,176],"s":"2","c":"muted","size":16},{"t":"poly","pts":[[44,156],[104,156],[104,184],[44,184]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[104,156],[360,156],[360,184],[104,184]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[26,208],"s":"3","c":"muted","size":16},{"t":"poly","pts":[[44,188],[104,188],[104,216],[44,216]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[104,188],[360,188],[360,216],[104,216]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[74,112],"s":"01","c":"force","size":17,"parte":"e"},{"t":"line","p":[120,92,120,120],"c":"muted","w":0.8},{"t":"line","p":[136,92,136,120],"c":"muted","w":0.8},{"t":"line","p":[152,92,152,120],"c":"muted","w":0.8},{"t":"line","p":[168,92,168,120],"c":"muted","w":0.8},{"t":"line","p":[184,92,184,120],"c":"muted","w":0.8},{"t":"line","p":[200,92,200,120],"c":"muted","w":0.8},{"t":"line","p":[216,92,216,120],"c":"muted","w":0.8},{"t":"line","p":[232,92,232,120],"c":"muted","w":0.8},{"t":"line","p":[248,92,248,120],"c":"muted","w":0.8},{"t":"line","p":[264,92,264,120],"c":"muted","w":0.8},{"t":"line","p":[280,92,280,120],"c":"muted","w":0.8},{"t":"line","p":[296,92,296,120],"c":"muted","w":0.8},{"t":"line","p":[312,92,312,120],"c":"muted","w":0.8},{"t":"line","p":[328,92,328,120],"c":"muted","w":0.8},{"t":"line","p":[344,92,344,120],"c":"muted","w":0.8},{"t":"rect","p":[169,94,14,24],"c":"force3","parte":"s"},{"t":"text","p":[386,112],"s":"64…79","c":"muted","size":13},{"t":"text","p":[74,144],"s":"00","c":"muted","size":16},{"t":"text","p":[386,144],"s":"16…31","c":"muted","size":13}]}
---
$$68=\parte{e}{01}\,\parte{i}{00}\,\parte{s}{0100}_2\qquad B=16=2^4,\quad S=4=2^2$$

[s] $0100$ : the last $\log_2B$ bits: the place within the block, the fourth starting from zero
[i] $00$ : the next $\log_2S$ bits: the set to look in
[e] $01$ : the remaining bits: the tag, to be compared with the stored one; it matches, hence the read hits
:::

The size of the cache is $S\cdot E\cdot B$. A $48$ KiB L1 with $64$-byte blocks and $12$ ways has $48\cdot1024/(64\cdot12)=64$ sets: six bits for the place in the block, six for the set, all the others for the tag. Twelve comparisons made together give the answer.

If $E=1$ every block has a forced place, and the cache is called **direct-mapped**. If $S=1$ every block can go anywhere, and it is called **fully associative**: all the tags are compared, and for this reason it is used only when small.

When a set is full somebody must leave. The most common rule sends away the block **least recently used**, LRU.

::: legge Classification of misses
- **First visit.** The block enters for the first time: no cache can avoid it.
- **Lack of space.** The block would miss even in a fully associative cache of the same size.
- **Contended place.** In a fully associative cache it would still be there: a companion of the same set drove it out.
:::

Telling them apart serves to choose the remedy: larger blocks or reads in advance for the first, more compact data or larger caches for the second, more ways or better arranged addresses for the third.

**Writing.** When a datum in the cache is modified, the original becomes old. Almost all caches postpone: they mark the block as **modified** and take it back to memory only when it leaves. A thousand writes to the same block thus cost a single journey.

::: approfondimento Cache coherence
A processor of today contains several computing cores, each with its own L1. If two of them hold a copy of the same block and one writes, the other has an old value in hand. A protocol prevents it. Before writing, a core announces the block to the others, which throw away their copy; at the next read they will have to ask for it again. Correctness is guaranteed, and the price is hidden. If two parallel programs modify two **different** variables that happen to live in the same $64$-byte block, the block bounces from one core to the other at every write, and adding cores slows everything down. The remedy is bizarre and simple: leaving some empty room between the two variables.
:::

## The proofs {#dimostrazione}

**The tag is enough.** Let $x$ and $y$ be two addresses with the same tag and the same set. The block number is written $q=S\cdot\text{tag}+\text{set}$, in one way only, because the set is the remainder of the division by $S$. Hence $x$ and $y$ are in the same block. Comparing the tags within a set is equivalent to comparing the whole block numbers. $\square$

**With LRU a larger fully associative cache never does worse.** After every read a fully associative cache of $k$ blocks contains the $k$ different blocks used most recently. The one of $k+1$ contains those same ones and one more. Hence every hit in the first is also a hit in the second. $\square$

It seems obvious, and for other rules it is false: with "the oldest leaves" a larger memory can miss more, as will be seen in [Page replacement policies](unit:sistemi-operativi-3).

**When conflicts are impossible.** If a program uses at most $E$ blocks per set, after the first visit none of them leaves any more, because the set contains them all. In particular $S\cdot E$ **consecutive** blocks in memory fill the cache exactly, $E$ per set. $\square$

## Worked examples {#esempi}

::: esempio Ten reads in a direct-mapped cache
A cache with four sets, one way, blocks of $16$ bytes. We read $0,4,8,12,16,64,0,68,4,128$. What happens?

**The blocks.** The numbers are $0,0,0,0,1,4,0,4,0,8$, and the sets $0,0,0,0,1,0,0,0,0,0$.

**The first ones.** $0$ misses, then $4,8,12$ hit. $16$ misses, at its first visit.

**The contention.** $64$ misses at its first visit and drives out block $0$. Then $0$, $68$ and $4$ miss for the contended place. $128$ is a first visit.

**The balance.** Three hits, seven misses: four first visits and three contentions. With two sets of two ways the contentions disappear, and the hits are six.
:::

::: esempio Memory stride and conflicts
The table of the previous lesson has rows of $4096$ numbers of $4$ bytes. Going down by columns in an L1 with $64$ sets, $12$ ways and $64$-byte blocks, how many sets are used?

**The step.** Between one row and the next there are $16\,384$ bytes, that is $256$ blocks. $256$ is a multiple of $64$: all the blocks of the column fall in the **same** set.

**The consequence.** Of the $768$ places of the cache $12$ are used. Even a column of only thirteen rows would always miss.

**The remedy.** Lengthening every row by a few unused elements. With $4112$ numbers per row the step is $257$ blocks, and the $64$ sets are used in turn.
:::

The program follows a cache with sets and tells the three reasons apart with a fully associative cache alongside.

```python The reasons for the misses
def follow(addresses, S, E, B):
    sets = [[] for _ in range(S)]
    free, seen = [], set()
    count = {"hit": 0, "first visit": 0, "no space": 0, "contended": 0}
    for x in addresses:
        b = x // B
        here = sets[b % S]
        if b in here:
            outcome = "hit"
        elif b not in seen:
            outcome = "first visit"
        else:
            outcome = "contended" if b in free else "no space"
        count[outcome] += 1
        seen.add(b)
        for places, limit in ((here, E), (free, S * E)):
            if b in places:
                places.remove(b)
            places.append(b)
            if len(places) > limit:
                places.pop(0)
    return list(count.values())

ten = [0, 4, 8, 12, 16, 64, 0, 68, 4, 128]
print(follow(ten, 4, 1, 16), follow(ten, 2, 2, 16))
circle = [0, 16, 32, 48, 64] * 2
print(follow(circle, 4, 1, 16), follow(circle, 1, 4, 16))
for width in (4096, 4112):
    columns = [4 * (i * width + j) for j in range(16) for i in range(512)]
    print(width, follow(columns, 64, 12, 64))
>>> uscita
[3, 4, 0, 3] [6, 4, 0, 0]
[3, 5, 2, 0] [0, 5, 5, 0]
4096 [0, 512, 0, 7680]
4112 [7680, 512, 0, 0]
```

The four numbers are, in order: hits, first visit, lack of space, contended place. In the last two lines the table has $512$ rows, and its blocks would fit comfortably in the cache. With $4096$ columns every read misses, almost always through contention. With sixteen more columns only the first visits miss.

## Common mistakes {#errori}

::: errore Set chosen by the most significant bits
If the set were given by the leftmost bits, a whole array would fall in a single set, because neighbouring addresses have the same first bits. With the middle bits neighbouring blocks are spread over different sets.
:::

::: errore Single remedy for every kind of miss
Doubling the cache leaves the first visits intact, and doubling the ways is useless when space is lacking. Before changing anything the three kinds are counted, with a simulator or with the processor's counters.
:::

::: errore Power-of-two dimensions
Tables $1024$ or $4096$ elements wide seem natural, and are precisely those that send every column to the same set. If columns matter, a slightly different width can change the times tenfold.
:::

## Exercises {#esercizi}

::: esercizio Decomposition of an address [base]
With $8$-bit addresses, blocks of $16$ bytes and four sets, find tag, set and place for $108$ and for $44$. Can they be in the cache together, with one way?
>>> soluzione
**The first.** $108=01\,10\,1100$: tag $1$, set $2$, place $12$.
---
**The second.** $44=00\,10\,1100$: tag $0$, set $2$, place $12$.
---
**Together.** Same set, different tags: with a single way they drive each other out.
:::

::: esercizio Parameters of a cache [base]
A $32$ KiB cache has blocks of $64$ bytes and $8$ ways. How many blocks does it contain? How many sets does it have? With $48$-bit addresses, how many bits does the tag have?
>>> soluzione
**The blocks.** $32\,768/64=512$.
---
**The sets.** $512/8=64$.
---
**The tag.** $48-6-6=36$ bits.
:::

::: esercizio Associativity and number of misses [medio]
We read $12,44,13,108,40,15$, with blocks of $16$ bytes and four places in all. Follow the accesses with four sets of one way, then with two sets of two ways and the LRU rule. Which of the two misses less?
>>> soluzione
**The blocks.** $0,2,0,6,2,0$.
---
**Four sets.** Sets $0,2,0,2,2,0$. $0$, $2$, $6$ miss and then $2$, driven out by $6$. The two returns of $0$ hit: four misses.
---
**Two sets.** They are all even, hence in set $0$. $0$ and $2$ enter; $0$ hits; $6$ sends out $2$; $2$ sends out $0$; $0$ misses. Five misses. More freedom usually helps, and here it does not.
:::

::: esercizio Conflicts between three arrays [medio]
The loop `c[i] = a[i] + b[i]` works on three arrays of $8$-byte numbers, each at the start of a block and at a distance of exactly $32$ KiB from the previous one. The cache has $32$ KiB, blocks of $64$ bytes, and two ways. How many misses are there for every eight elements? And with four ways?
>>> soluzione
**The set.** $32$ KiB is a multiple of $S\cdot B=16$ KiB: `a[i]`, `b[i]`, `c[i]` fall in the same set.
---
**Two ways.** Three blocks in two places, visited in a circle: it always misses. $3\cdot8=24$ misses every eight elements.
---
**Four ways.** The three blocks live together: three misses every eight elements, one per array.
:::

::: esercizio Estimate of the parameters from access times [avanzato]
A program reads many times in a circle $n$ addresses $d$ bytes apart and measures the mean time. With which experiment is the size of a block discovered? And the number of ways, knowing that the cache has $S\cdot B\le4096$? Explain why they work.
>>> soluzione
**The block.** Read an area much larger than the cache, with step $d=8,16,32,\dots$ As long as $d<B$ several reads fall in the same block and the fraction of misses is $d/B$: the time grows with $d$. When $d\ge B$ every read misses and the time stops growing: the knee is at $d=B$.
---
**The ways.** With $d=4096$, a multiple of $S\cdot B$, all the addresses fall in the same set. With $n\le E$ after the first round they always hit. With $n=E+1$ and the LRU rule they always miss: the time jumps between $n=E$ and $n=E+1$. $\square$
---
**In practice.** We read by following addresses kept in memory, because otherwise the processor anticipates regular reads and the measurement misleads.
:::

## Did you get it? {#domande}

::: domanda Function of the tag
In a set the place is occupied. What does the tag say?
(x) Which of the many blocks that can be there is present. | Together with the set number it identifies the block.
( ) Whether the block has been modified. | Another bit says so, kept alongside.
( ) Which byte of the block is needed. | The last bits of the address say so.
:::

::: domanda Associativity and compulsory misses
In a program almost all the misses are first visits. We move to a cache four times larger. What changes?
( ) The misses become a quarter. | It happens when the reason is space.
(x) Almost nothing. | A block never seen misses in any cache.
( ) The misses increase, because there are more sets. | The extra sets leave the first visits as they are.
:::

::: domanda Set of a block
A cache has $128$ sets. Which one does block number $1000$ go to?
( ) $7$ | It is the quotient, that is the tag.
( ) $1000$ | The sets are numbered from $0$ to $127$.
(x) $104$ | $1000=7\cdot128+104$; the $7$ is the tag.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The address is cut into tag, set, place in the block; the size is $S\cdot E\cdot B$.
- Only one set is looked at and its tags are compared.
- First visit, lack of space, contended place: three reasons and three remedies.
- A step that is a multiple of $S\cdot B$ uses a single set.
:::

**Before this lesson**: [The principle of locality](unit:memoria-e-cache-1), [Binary notation](unit:rappresentazione-dellinformazione-1).

**After this lesson**: [Optimisation of memory accesses](unit:memoria-e-cache-3).

**Further reading**: J. Hennessy and D. Patterson, *Computer Architecture: A Quantitative Approach*, chapter 2.
