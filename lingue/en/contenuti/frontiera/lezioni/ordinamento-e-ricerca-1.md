---
unit: ordinamento-e-ricerca-1
titolo: Elementary sorts and inversions
sottotitolo: Two methods that everybody knows, and the number that measures how disordered a list is
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Sorting of a nearly sorted list
A teacher collects a hundred papers already in alphabetical order. Three students hand in late and their sheets end up at the bottom. Putting three sheets back in place is a matter of a minute. A program that sorts from scratch would make almost five thousand comparisons. How does one write a method that notices the work already done?
:::

Sorting is perhaps the most frequent task of computers: you sort once, and then searching, removing duplicates, finding the first or the hundredth become easy. We start from two methods used with cards in one's hand, and ask how much work they **really** do.

## The idea in words {#idea}

::: idea Two ways of holding cards
You have a deck spread on the table. First way: you look for the smallest, put it on the left; look for the smallest among those left, put it next to it. It is **selection** sort. Second way: you take one card at a time and slip it into its place among those already in your hand, sliding the larger ones. It is **insertion** sort.
:::

With the cards already in order the difference is plain to see. The first way goes on looking for the smallest by looking at **all** of them, at every round. The second takes a card, sees that it goes at the end, and moves on to the next.

The analogy has two limits.

- The eye takes in many cards together. A program compares two elements at a time, and every comparison is counted.
- Slipping in a card moves the others with a single gesture. In an array each moves by one box, and this is counted too.

## The guided experiment {#esperimento}

::: previsione Insertion sort on sorted data
A thousand numbers are **already** in increasing order. How many comparisons does selection sort make?
( ) Zero.
( ) $999$.
(x) $499\,500$.
( ) A million.
>>> esito
To know that the first is the smallest it must compare it with all the others, $999$. Then $998$, $997$, and so on: $\tfrac{1000\cdot999}2=499\,500$, whatever the initial order. Insertion would make $999$.
:::

::: laboratorio ordina
{"vista":"passi","scelte":[{"nome":"selection, at random","algoritmo":"selezione","dati":[5,2,4,6,1,3]},{"nome":"insertion, at random","algoritmo":"inserimento","dati":[5,2,4,6,1,3]},{"nome":"insertion, almost in order","algoritmo":"inserimento","dati":[1,2,4,3,5,6]},{"nome":"insertion, backwards","algoritmo":"inserimento","dati":[6,5,4,3,2,1]}]}
---
Compare the two counters in the four cases. For insertion, count in your head the pairs in which a larger number comes before a smaller one: what do you notice?
:::

The number of misplaced pairs is $9$ in the second case, $1$ in the third, $15$ in the fourth. The counter of moves shows twice as many, because every exchange of neighbours writes two boxes. Insertion works **exactly** in proportion to the disorder.

## The formalism {#formalismo}

::: definizione Inversion
In a row $v_1,\dots,v_n$ a pair of places $j<k$ is an **inversion** if $v_j>v_k$. The number of inversions $I(v)$ measures the disorder: it is worth $0$ for a sorted row and $\tfrac{n(n-1)}2$ for a reversed one with different values.
:::

::: lettura Counting the crossings
{"w":456,"h":206,"items":[{"t":"text","p":[20,58],"s":"as it is","c":"muted","size":14,"a":"start"},{"t":"text","p":[20,178],"s":"in order","c":"muted","size":14,"a":"start"},{"t":"line","p":[143.2,65.0,252.8,159.0],"c":"force2","w":2.2,"parte":"p"},{"t":"circle","p":[128,52,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[128,57.95],"s":"3","c":"force2","size":17,"parte":"p"},{"t":"circle","p":[268,172,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[268,177.95],"s":"3","c":"force2","size":17,"parte":"p"},{"t":"line","p":[187.9,69.3,138.1,154.7],"c":"muted","w":2.2},{"t":"circle","p":[198,52,18],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[198,57.95],"s":"1","c":"ax","size":17},{"t":"circle","p":[128,172,18],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[128,177.95],"s":"1","c":"ax","size":17},{"t":"line","p":[278.1,69.3,327.9,154.7],"c":"muted","w":2.2},{"t":"circle","p":[268,52,18],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[268,57.95],"s":"4","c":"ax","size":17},{"t":"circle","p":[338,172,18],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[338,177.95],"s":"4","c":"ax","size":17},{"t":"line","p":[322.8,65.0,213.2,159.0],"c":"force2","w":2.2,"parte":"p"},{"t":"circle","p":[338,52,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[338,57.95],"s":"2","c":"force2","size":17,"parte":"p"},{"t":"circle","p":[198,172,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[198,177.95],"s":"2","c":"force2","size":17,"parte":"p"},{"t":"circle","p":[174.7,92.0,7],"c":"force","w":2.4,"vuoto":true,"fill":"none","parte":"i"},{"t":"circle","p":[233.0,142.0,7],"c":"force","w":2.4,"vuoto":true,"fill":"none","parte":"x"},{"t":"circle","p":[291.3,92.0,7],"c":"force","w":2.4,"vuoto":true,"fill":"none","parte":"i"},{"t":"text","p":[368,118],"s":"3 crossings","c":"force","size":15,"a":"start","parte":"i"}]}
---
$$\parte{i}{I(v)}=\#\{\,\parte{p}{j<k}\ :\ \parte{x}{v_j>v_k}\,\}$$

[p] $j<k$ : two elements of the row, in the order in which they are read
[x] $v_j>v_k$ : they are out of place with respect to each other: their threads cross
[i] $I(v)$ : the number of crossings between the row as it is and the sorted row
:::

| Method | Comparisons | Moves | On sorted data |
|---|---|---|---|
| selection | $\tfrac{n(n-1)}2$, always | at most $n-1$ exchanges | no advantage |
| insertion | between $I$ and $I+n-1$ | $I$ boxes | $n-1$ comparisons |

::: legge Cost of insertion sort
Insertion sort moves the elements by $I(v)$ boxes in all, and makes between $I(v)$ and $I(v)+n-1$ comparisons. Any method that exchanges only **neighbouring** elements needs at least $I(v)$ exchanges.
:::

For a random row the inversions are on average $\tfrac{n(n-1)}4$. With a million elements it makes $250$ billion: too many. To go lower the elements must be moved **far** in a single go, and this is what the methods of the following lessons do.

The two methods have a trade all the same. Selection writes little, and pays when writing is expensive. Insertion is unbeatable under twenty elements or so and on almost sorted data.

::: approfondimento Timsort
In $2002$ Tim Peters wrote a sort for Python starting from an observation: real data contain stretches already in order. His program looks for these stretches, lengthens the shorter ones **by insertion**, and then merges them in pairs. It worked so well that it passed to Java and to Android phones. In $2015$ a group led by Stijn de Gouw tried to prove the Java version correct, with the help of a program for proofs. The proof always stopped at the same point: the invariant that the code declared on certain lengths was false, in extremely rare cases. They built a list that made the most used method in the world fail, and proposed the correction. Thirteen years of tests had seen billions of successful sorts. The mistake was found by those who were trying to write **why** it works.
:::

## The proofs {#dimostrazione}

**Insertion moves $I(v)$ boxes.** When $v_k$ is inserted, before it there are the same elements as at the start, put in order. Those that slide by one box are precisely the ones larger than $v_k$, that is the $j<k$ with $v_j>v_k$: the inversions that end at $k$. Adding over $k$ we get $I(v)$. Every element that slides has cost one comparison, and at most one more comparison, a failed one, stops the descent. $\square$

**An exchange of neighbours changes $I$ by one.** Exchanging $v_k$ and $v_{k+1}$, every other pair keeps its mutual order. The only one to change is that of the two neighbours: $I$ increases or decreases by $1$. To get from $I(v)$ to $0$ at least $I(v)$ exchanges are needed. $\square$

**The average.** Pair every row with its reverse. Every pair of elements is an inversion in one of the two and in order in the other: together they have $\tfrac{n(n-1)}2$ inversions. On average each has $\tfrac{n(n-1)}4$. $\square$

## Worked examples {#esempi}

::: esempio Comparisons and moves of two methods
Sort $5,2,4,6,1,3$ with both. Count comparisons and moves.

**Selection.** The minimum $1$ is exchanged with $5$: $1,2,4,6,5,3$. Then $2$ stays. $3$ is exchanged with $4$: $1,2,3,6,5,4$. $4$ with $6$: $1,2,3,4,5,6$. Three exchanges, and $5+4+3+2+1=15$ comparisons.

**Insertion.** $2$ climbs over one; $4$ climbs over one; $6$ none; $1$ four; $3$ three. Nine boxes.

**The comparisons.** One for each climbed over, plus one that stops, except for $2$ and $1$, which got to the head: $1+2+1+4+4=12$.
:::

::: esempio Distance between two rankings
Anna ranks five films $A,B,C,D,E$. Bruno ranks them $B,A,D,E,C$. How is their disagreement measured?

**The numbers.** In place of Bruno's films we write the places they have for Anna: $2,1,4,5,3$.

**The inversions.** $(2,1)$, $(4,3)$, $(5,3)$: three pairs out of ten on which the two have opposite preferences.

**The measure.** $1-2\cdot\tfrac3{10}=0.4$: it is worth $1$ if they agree on everything, $-1$ if they are opposite. Statisticians call it Kendall's $\tau$.
:::

The program counts the comparisons of the two methods on a thousand numbers in three conditions, and counts the inversions in two ways: by insertion and by **merging** sorted halves, which is much faster.

```python Work and disorder
import random

def selection(v):
    v, c = v[:], 0
    for i in range(len(v) - 1):
        m = i
        for j in range(i + 1, len(v)):
            c += 1
            if v[j] < v[m]:
                m = j
        v[i], v[m] = v[m], v[i]
    return c

def insertion(v):
    v, c, s = v[:], 0, 0
    for i in range(1, len(v)):
        x, j = v[i], i
        while j > 0:
            c += 1
            if v[j - 1] <= x:
                break
            v[j] = v[j - 1]
            j, s = j - 1, s + 1
        v[j] = x
    return c, s

def inversions(v):
    """Sorts by merging and counts: whoever passes from the right climbs over those left on the left."""
    if len(v) < 2:
        return v, 0
    m = len(v) // 2
    (a, x), (b, y) = inversions(v[:m]), inversions(v[m:])
    row, i, j, n = [], 0, 0, x + y
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            row.append(a[i])
            i += 1
        else:
            row.append(b[j])
            j, n = j + 1, n + len(a) - i
    return row + a[i:] + b[j:], n

random.seed(2002)
n = 1000
shuffled = random.sample(range(n), n)
nearly = list(range(3, n)) + [2, 0, 1]
print("                 selection  insertion  boxes  inversions")
for name, v in (("random", shuffled), ("three at the end", nearly), ("in order", list(range(n)))):
    c, s = insertion(v)
    print(f"{name:17}{selection(v):9}{c:12}{s:10}{inversions(v)[1]:11}")
>>> uscita
                 selection  insertion  boxes  inversions
random              499500      245606    244608     244608
three at the end    499500        3990      2993       2993
in order            499500         999         0          0
```

The column of the boxes and that of the inversions are equal, as proved. With three elements out of place insertion does a hundredth of the work.

## Common mistakes {#errori}

::: errore Worst case extended to every input
"Insertion is quadratic" describes the average and the worst case. On almost sorted data it is linear, and in real libraries it sorts the short stretches inside the fast methods.
:::

::: errore Cost limited to comparisons
If every element is a heavy object, moving it costs more than comparing it. Selection makes at most $n-1$ exchanges, and on certain data it is the right choice. Before counting we decide what costs.
:::

::: errore Full sorting for the minimum alone
For the minimum one pass is enough, $n-1$ comparisons. We sort when the order will be needed several times, or when we want the whole list.
:::

## Exercises {#esercizi}

::: esercizio Trace of an insertion sort [base]
Sort $3,1,4,2$ by insertion, writing the row after every card. How many boxes in all? List the inversions and check.
>>> soluzione
**The rows.** $1,3,4,2$ (one box); $1,3,4,2$ (none); $1,2,3,4$ (two).
---
**The inversions.** $(3,1)$, $(3,2)$, $(4,2)$: three, like the boxes.
:::

::: esercizio Cost of adding a few elements [base]
A list of $100$ names is sorted, and $3$ are added at the end. How many comparisons does insertion make at most? And selection, on the $103$?
>>> soluzione
**Insertion.** The first $100$ cost $99$ comparisons. The three new ones climb over at most $100$, $101$, $102$ names: $99+303=402$.
---
**Selection.** $\tfrac{103\cdot102}2=5253$, in any case.
:::

::: esercizio Elements close to their final position [medio]
In a row every element is at most $1$ place away from the one it will have at the end. How many inversions are there at most? How much does insertion work? What shape do these rows have?
>>> soluzione
**The shape.** The smallest is at place $1$ or $2$. If it is at $2$, at place $1$ there is someone who must go to $2$: they are two exchanged neighbours. Having removed them, we repeat on the rest.
---
**The inversions.** One for every exchanged pair, and the pairs are separate: at most $\lfloor\tfrac n2\rfloor$.
---
**The work.** At most $\tfrac n2+n-1$ comparisons: linear. It is the case of data that arrive from a network with small delays.
:::

::: esercizio Insertion with binary search [medio]
To find the place of $v_k$ in the part already sorted we can use the search by halves. How many comparisons are needed in all with $n=1000$, at most? What stays quadratic?
>>> soluzione
**The comparisons.** Inserting among $k-1$ elements requires at most $\lceil\log_2k\rceil$. The sum from $2$ to $1000$ is less than $1000\cdot10=10\,000$; the exact count gives $8977$.
---
**What remains.** The boxes moved, always $I(v)$: on average $249\,750$.
---
**When it pays.** If comparing is expensive and moving almost free, for example long texts of which only the addresses are moved.
:::

::: esercizio Minimum swaps and cycles of a permutation [avanzato]
Now any two elements **whatever** can be exchanged. Draw an arrow from every place to the place where its element must go: cycles are formed. Prove that at least $n-c$ exchanges are needed, where $c$ is the number of cycles, counting also those of a single place, and that they are enough. How many for $3,1,2,5,4$?
>>> soluzione
**An exchange.** Exchanging two elements of the same cycle, the cycle splits into two. Exchanging two of different cycles, the cycles merge. So $c$ changes by $1$.
---
**How many are needed.** A sorted row has $n$ cycles, one per place. Starting from $c$ and going up by at most one at a time at least $n-c$ are needed. $\square$
---
**They are enough.** Every exchange of selection sends an element to its place, creating a cycle of a single place: $c$ goes up by one at every true exchange. For $3,1,2,5,4$ the cycles are $1\to3\to2\to1$ and $4\to5\to4$: $c=2$, three exchanges.
:::

## Did you get it? {#domande}

::: domanda Choice of the method for nearly sorted data
A file with a million lines is already sorted, except for two neighbouring lines exchanged. Which method ends in about a million comparisons?
( ) Selection. | It makes five hundred billion, in any case.
( ) Neither. | Insertion exploits the order already present.
(x) Insertion. | $I=1$: the comparisons are at most $n$.
:::

::: domanda Maximum number of inversions
How many inversions does the row $5,4,3,2,1$ have?
( ) $5$. | One per element would be too few.
( ) $4$. | They are the pairs of neighbours only.
(x) $10$. | All the pairs: $\tfrac{5\cdot4}2$.
:::

::: domanda Limit of swaps between adjacent elements
Why is a method that exchanges only neighbouring elements slow on random data?
(x) Because every exchange removes at most one inversion. | And on average there are $\tfrac{n(n-1)}4$.
( ) Because it uses too much memory. | It works in place, without other memory.
( ) Because it compares the same elements several times. | Even avoiding this the limit would remain.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Selection always makes $\tfrac{n(n-1)}2$ comparisons and few exchanges.
- Insertion works as much as the inversions: very little on almost sorted data.
- Inversions measure disorder, and the disagreement between two rankings.
- To go faster one must move far.
:::

**Before this lesson**: [Specification and correctness of a program](unit:fondamenti-di-programmazione-2), [Arrangements, combinations, coefficients](unit:combinatoria-2).

**After this lesson**: [The lower bound on comparisons](unit:ordinamento-e-ricerca-2). Merge sort is in [Recursive design of algorithms](unit:ricorsione-3).

**Further reading**: D. E. Knuth, *The Art of Computer Programming*, volume 3, the first sections on sorting; S. de Gouw and others, *OpenJDK's java.utils.Collection.sort() Is Broken*, 2015.
