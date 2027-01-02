---
unit: ordinamento-e-ricerca-4
titolo: Search engines and the inverted index
sottotitolo: How a search engine answers before you have finished waiting
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Inverted index of a search engine
You type "volcanoes Iceland" and in a fifth of a second the pages containing both words appear, among tens of billions. Reading a page takes at least a few microseconds: rereading them all at every question would take hours. What was prepared **beforehand**, and why does answering become so quick?
:::

The answer is the index, the one at the back of books. From every word it leads to the pages. With the pages **in order**, finding those common to two words becomes a stroll along two lists.

## The idea in words {#idea}

::: idea Two lists and two fingers
You have the list in alphabetical order of the members of the chess club and that of the theatre club, and look for who is in both. Put a finger at the top of each. If the names are equal, you have found one: note it and move both fingers down. If one comes first in the alphabet, **that one** cannot be in the other list: move only its finger down. In one pass you have finished.
:::

It is the same movement with which two sorted rows are merged. The order allows us to discard without looking: whoever has fallen behind is excluded for ever.

The analogy has two limits.

- Two class lists have similar lengths. "Iceland" is in millions of pages and "the" in billions: with lists so different it pays to **jump** instead of walking.
- With the members we want all the names. A search finds millions of pages and shows ten: one must also decide which.

## The guided experiment {#esperimento}

::: previsione Intersection of lists of different length
A rare word appears in a thousand pages, a common one in ten million. The two lists are sorted. Which method finds the common pages with fewest comparisons?
( ) The two fingers.
(x) Looking for each of the thousand in the long list, by halving.
( ) Looking for each of the ten million in the short list.
( ) They are equivalent.
>>> esito
The two fingers go through the whole long list: about ten million steps. Halving costs $24$ comparisons for every rare page: $24\,000$. The best method depends on the **ratio** between the lengths.
:::

::: laboratorio programma
{"scelte":[{"nome":"two fingers","codice":["a = [2, 5, 8, 12, 19]","b = [3, 5, 12, 13, 19, 20]","i = 0","j = 0","common = []","while i < len(a) and j < len(b):","    if a[i] == b[j]:","        common.append(a[i])","        i = i + 1","        j = j + 1","    elif a[i] < b[j]:","        i = i + 1","    else:","        j = j + 1","print(common)"],"visite":true},{"nome":"building the index","codice":["pages = [\"calm sea\", \"wind and sea\", \"calm wind\"]","index = {}","for n in range(len(pages)):","    for p in pages[n].split():","        index[p] = index.get(p, []) + [n]","print(index)"]}]}
---
In the first example how many times is the condition of the loop looked at? Is it ever possible to miss a common page? In the second, why do the lists come out already in order without sorting them?
:::

The pages are read in order of number, so every list grows in order. It is free work, and it is what everything else rests on.

## The formalism {#formalismo}

::: definizione Inverted index
Given $N$ numbered documents, the **inverted index** associates with every word $w$ the sorted list $L_w$ of the documents that contain it. Its length $n_w$ is the **frequency** of $w$. A question with several words asks for the intersection of their lists.
:::

::: lettura From the words to the pages
{"w":384,"h":186,"items":[{"t":"poly","pts":[[16,40],[90,40],[90,74],[16,74]],"close":true,"c":"force2","w":2,"parte":"a"},{"t":"text","p":[53,62],"s":"sea","c":"force2","size":16,"parte":"a"},{"t":"arrow","p":[94,57,122,57],"c":"force2","w":2.2,"parte":"a"},{"t":"poly","pts":[[128,40],[168,40],[168,74],[128,74]],"close":true,"c":"force2","w":1.8,"parte":"a"},{"t":"text","p":[148.0,62.6],"s":"2","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[168,40],[208,40],[208,74],[168,74]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[188.0,62.6],"s":"5","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[208,40],[248,40],[248,74],[208,74]],"close":true,"c":"force2","w":1.8,"parte":"a"},{"t":"text","p":[228.0,62.6],"s":"8","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[248,40],[288,40],[288,74],[248,74]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[268.0,62.6],"s":"12","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[288,40],[328,40],[328,74],[288,74]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[308.0,62.6],"s":"19","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[16,130],[90,130],[90,164],[16,164]],"close":true,"c":"force4","w":2,"parte":"b"},{"t":"text","p":[53,152],"s":"wind","c":"force4","size":16,"parte":"b"},{"t":"arrow","p":[94,147,122,147],"c":"force4","w":2.2,"parte":"b"},{"t":"poly","pts":[[128,130],[168,130],[168,164],[128,164]],"close":true,"c":"force4","w":1.8,"parte":"b"},{"t":"text","p":[148.0,152.6],"s":"3","c":"force4","size":16,"parte":"b"},{"t":"poly","pts":[[168,130],[208,130],[208,164],[168,164]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[188.0,152.6],"s":"5","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[208,130],[248,130],[248,164],[208,164]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[228.0,152.6],"s":"12","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[248,130],[288,130],[288,164],[248,164]],"close":true,"c":"force4","w":1.8,"parte":"b"},{"t":"text","p":[268.0,152.6],"s":"13","c":"force4","size":16,"parte":"b"},{"t":"poly","pts":[[288,130],[328,130],[328,164],[288,164]],"close":true,"c":"force","w":1.8,"parte":"x"},{"t":"text","p":[308.0,152.6],"s":"19","c":"force","size":16,"parte":"x"},{"t":"poly","pts":[[328,130],[368,130],[368,164],[328,164]],"close":true,"c":"force4","w":1.8,"parte":"b"},{"t":"text","p":[348.0,152.6],"s":"20","c":"force4","size":16,"parte":"b"},{"t":"line","p":[188,78,188,126],"c":"force","w":2.2,"dash":true,"parte":"x"},{"t":"line","p":[268,78,228,126],"c":"force","w":2.2,"dash":true,"parte":"x"},{"t":"line","p":[308,78,308,126],"c":"force","w":2.2,"dash":true,"parte":"x"}]}
---
$$\parte{a}{L_{\text{sea}}}\cap\parte{b}{L_{\text{wind}}}=\parte{x}{\{5,12,19\}}$$

[a] $L$ : the pages that contain the first word, in order
[b] $L$ : those that contain the second
[x] $\cap$ : the pages present in both: they are found by advancing in the two lists together
:::

**Three ways of intersecting**, with $m\le n$ the two lengths.

| Method | Steps | It pays |
|---|---|---|
| two fingers | at most $m+n-1$ | similar lengths |
| search by halves | $m\log_2n$ | $m$ very small |
| by jumps | about $2m\log_2\tfrac nm$ | almost always |

**By jumps.** From the position reached we try $1$, $2$, $4$, $8$ places further on, until the number sought is passed; then we halve in the last stretch. To advance by $g$ places about $2\log_2g$ comparisons are enough: few if the next is near, few even if it is far.

::: definizione Weight of a word and score
The **weight** of a word is $p_w=\log_2\tfrac N{n_w}$. The **score** of a document for a question is the sum of the weights of the words of the question it contains, corrected by other signals.
:::

A word present in one page out of two weighs $1$ bit, one present in one out of a million weighs almost twenty: finding it narrows things down much more. It is the same measure as the surprise of an event.

**The best ten.** With a heap of ten places the results are gone through only once, without sorting them. If the pages are divided among a thousand machines, each finds **its own** ten, and the true ten are among those ten thousand.

::: approfondimento Roberto Busa's concordances
In the thirteenth century a group of Dominican friars in Paris, led by Hugh of Saint-Cher, compiled by hand a list of the words of the Bible with the passages in which they appear: it was an inverted index, and served to prepare sermons for centuries. In $1949$ an Italian Jesuit, Roberto Busa, wanted to do the same with the works of Thomas Aquinas, about eleven million words. He went to New York and convinced Thomas Watson, the head of IBM, to lend him punched-card machines. The work lasted thirty years: the words passed from cards to tapes, and in $1980$ the printing of fifty-six volumes was completed. Many date from there the study of texts with computers. Today the same index is built in less than a minute on a phone, and can be queried online.
:::

## The proofs {#dimostrazione}

**The two fingers find everything.** Invariant: the common pages already found are all the common ones that come before the two marks. If $a_i=b_j$ we note it and advance on both sides. If $a_i<b_j$, every element of $b$ from $j$ on is at least $b_j>a_i$, and those before $j$ have already been examined: $a_i$ is foreign to $b$, and discarding it loses nothing. The other case is the same. Every round advances at least one mark: at most $m+n-1$ rounds. $\square$

**Jumps cost little.** Looking for the $m$ elements in a row we advance in the long list by $g_1,\dots,g_m$ places, with $\sum g_i\le n$. Every advance costs at most about $2\log_2g_i+2$ comparisons. The logarithm is concave: for a fixed sum, $\sum\log_2g_i$ is greatest when the jumps are all equal, and is worth $m\log_2\tfrac nm$. In all about $2m\bigl(\log_2\tfrac nm+1\bigr)$. $\square$

## Worked examples {#esempi}

::: esempio Intersection order and term weight
We look for pages with "the", "volcanoes", "Iceland", present in $9\cdot10^9$, $2\cdot10^7$ and $4\cdot10^7$ pages out of $10^{10}$. In what order does it pay to intersect? What weights do they have?

**The weights.** "the": $\log_2\tfrac{10}9\approx0.15$ bits. "volcanoes": $\log_2500\approx9$. "Iceland": $\log_2250\approx8$.

**The order.** First the two shortest lists. The result will have at most $2\cdot10^7$ pages, almost certainly many fewer, and against that we check "the".

**The shortcut.** "the" shifts the score by a tenth of a bit or so: it is often ignored altogether. The order of the best ten almost never changes.
:::

::: esempio Compression of a page list
A list of a million pages out of a billion uses $32$ bits per number: four megabytes. How is it squeezed?

**The differences.** The list is sorted: we keep the distance from the previous page, on average $1000$.

**The bits.** A number around a thousand fits in about $10$ bits, plus something to say where it ends: $11$ or $12$ instead of $32$.

**The double gain.** The index takes up a third, and reading it from disk takes a third of the time. Order also serves to write with fewer bits.
:::

The program builds an index, answers a question with the weights, and counts the steps of the three methods on lists of a thousand and of a million numbers.

```python A small search engine
import heapq
import random
from collections import defaultdict
from math import log2

pages = """the sea in winter
cold wind and rough sea
the lighthouse and the sea
recipes with the fish of the sea
the wind from the north
a lighthouse in the wind over the sea""".splitlines()

index = defaultdict(list)
for n, text in enumerate(pages):
    for p in set(text.split()):
        index[p].append(n)

def best(query, k=3):
    points = defaultdict(float)
    for p in query.split():
        for n in index.get(p, []):
            points[n] += log2(len(pages) / len(index[p]))
    return heapq.nlargest(k, ((round(x, 2), n) for n, x in points.items()))

for score, n in best("the lighthouse wind"):
    print(score, pages[n])

def fingers(a, b):
    i = j = steps = 0
    while i < len(a) and j < len(b):
        x, y, steps = a[i], b[j], steps + 1
        i, j = i + (x <= y), j + (y <= x)
    return steps

def jumps(a, b, from_scratch):
    j = steps = 0
    for x in a:
        low, high = (0, len(b)) if from_scratch else (j, j + 1)
        while not from_scratch and high <= len(b) and b[high - 1] < x:
            low, high, steps = high, 2 * high - j, steps + 1
        high = min(high, len(b))
        while low < high:
            m, steps = (low + high) // 2, steps + 1
            low, high = (m + 1, high) if b[m] < x else (low, m)
        j = low
    return steps

random.seed(1949)
b = sorted(random.sample(range(10**9), 10**6))
print("       m    fingers    halves     jumps")
for m in (100, 10_000, 1_000_000):
    a = sorted(random.sample(range(10**9), m))
    print(f"{m:8}{fingers(a, b):11}{jumps(a, b, True):10}{jumps(a, b, False):10}")
>>> uscita
2.85 a lighthouse in the wind over the sea
1.85 the lighthouse and the sea
1.26 the wind from the north
       m    fingers    halves     jumps
     100     999672      1993      2511
   10000    1009712    199524    117631
 1000000    1998991  19951406   2120856
```

With a hundred rare pages jumps cost a few thousand comparisons; with equally long lists they come back close to the two fingers. In the question, "the" counts almost nothing and the page with "lighthouse" and "wind" comes first.

## Common mistakes {#errori}

::: errore Page scan at every query
It is fine for a hundred files on one's own disk. When the questions are many and the texts change little, one pays once for building the index and always saves.
:::

::: errore Full sorting of the results
For the first ten a heap of ten elements is enough: almost all the candidates are discarded with **one** comparison.
:::

::: errore Presence in an index and reliability
An index says where the words appear. Whether the page is reliable is another question, and the score barely touches it, looking for example at who cites it.
:::

## Exercises {#esercizi}

::: esercizio Manual construction of an index [base]
Pages: $1$ "black cat", $2$ "dog and cat", $3$ "big black dog", $4$ "big cat". Write the lists of "cat", "dog", "black", "big" and answer "big dog".
>>> soluzione
**The lists.** "cat" $1,2,4$; "dog" $2,3$; "black" $1,3$; "big" $3,4$.
---
**The answer.** $\{2,3\}\cap\{3,4\}=\{3\}$.
:::

::: esercizio Intersection with two cursors [base]
Intersect $1,4,6,9,15$ and $2,4,5,9,10,11$ with the two fingers. Write the pairs compared. How many steps?
>>> soluzione
**The pairs.** $(1,2)$, $(4,2)$, $(4,4)$ found, $(6,5)$, $(6,9)$, $(9,9)$ found, $(15,10)$, $(15,11)$.
---
**The steps.** Eight, under the maximum $5+6-1=10$: every match moves two fingers together.
:::

::: esercizio Merging the results of a thousand machines [medio]
The pages are divided among a thousand machines, and each sends its own best ten. Prove that the best ten overall are among those received. Would nine per machine be enough?
>>> soluzione
**The proof.** If a page among the best ten were missing, its machine would have sent ten better than it. Then overall there would be at least ten better: a contradiction.
---
**Nine.** The best ten could all be on the same machine: the tenth would be lost.
---
**In practice.** With pages scattered at random it is almost impossible. One can ask less of each, accepting an extremely rare error, and save network.
:::

::: esercizio Search for an exact phrase [medio]
We look for the exact phrase "calm sea". Why are the lists of pages insufficient? What is added? Find the phrase with these positions, on page $7$: "calm" in $3,18,40$; "sea" in $12,19,33$.
>>> soluzione
**What is missing.** The page "calm the wind, rough the sea" contains both words, far from each other.
---
**The positions.** Next to every page we keep the places of the word in the text, in order.
---
**The search.** We intersect the first list, shifted by one, with the second: $4,19,41$ and $12,19,33$ have $19$ in common. The phrase starts at word $18$. It is the same algorithm, one level further down.
:::

::: esercizio Choice between scan and binary search [avanzato]
Two lists of lengths $m\le n$. The two fingers cost about $m+n$, the search by halves $m\log_2n$. For $n=10^6$ find the value of $m$ at which they are equal. Then show that no method by comparisons can do fewer than $\log_2\binom{m+n}m$ in the worst case, and compare that number with the cost by jumps for $m=1000$.
>>> soluzione
**The balance.** $m+10^6=19.93\,m$, $m\approx52\,800$: about a twentieth of $n$.
---
**The limit.** If the two lists have no common elements, the method must have established it, and to do so it must know how they interleave: two different interleavings with the same answers would leave two neighbouring elements never compared, which could be equal. The interleavings are $\binom{m+n}m$, and $p$ questions tell apart at most $2^p$. (A comparison with three outcomes would change the base: with disjoint lists the outcome "equal" never happens.)
---
**The comparison.** $\log_2\binom{1\,001\,000}{1000}\approx11\,400$. By jumps: $2\cdot1000\cdot(\log_21000+1)\approx21\,900$. Less than twice the absolute minimum, against the million of the two fingers.
:::

## Did you get it? {#domande}

::: domanda Advantage of sorted lists
What is gained by keeping the pages of every word in order?
( ) The most important pages on top. | The order is by page number; importance is another calculation.
(x) Intersections in one pass, jumps, and differences that take few bits. | Three advantages from the same property.
( ) Only a cleaner look. | Order allows discarding without looking.
:::

::: domanda Weight of a rare term
In a question with "of", "cat", "platypus", which word weighs most in the score?
( ) "of", because it appears most often. | It appears almost everywhere, so it distinguishes very little.
(x) "platypus", because it is the rarest. | $\log_2\tfrac N{n_w}$ grows when $n_w$ decreases.
( ) "cat", because it is in the middle. | The position in the question makes no difference.
:::

::: domanda Advancement of the cursors
The two fingers are on $30$ in the first list and on $45$ in the second. What can be concluded?
( ) $45$ is missing from the first list. | It could appear further on.
(x) $30$ is missing from the second list. | All that remains in the second is at least $45$.
( ) The two lists have no common pages. | The following pages are still to be examined.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The inverted index leads from every word to its pages, in order.
- Two sorted lists are intersected in one pass, or by jumps if they have very different lengths.
- A word weighs $\log_2\tfrac N{n_w}$ bits: the rare ones count more.
- For the best $k$ a heap of $k$ places is enough.
:::

**Before this lesson**: [Quicksort and counting sort](unit:ordinamento-e-ricerca-3), [Heaps and union-find structures](unit:strutture-dati-4).

**After this lesson**: [Order of growth](unit:costo-degli-algoritmi-1). How a page is marked by looking at who cites it is in [Shortest paths, networks, PageRank](unit:grafi-e-alberi-4).

**Further reading**: C. D. Manning, P. Raghavan and H. Schütze, *Introduction to Information Retrieval*, the first chapters; S. Brin and L. Page, *The Anatomy of a Large-Scale Hypertextual Web Search Engine*, 1998.
