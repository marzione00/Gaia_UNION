---
unit: ordinamento-e-ricerca-3
titolo: Quicksort and counting sort
sottotitolo: Dividing with a random choice, finding the median without sorting, sorting without comparing
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Median of a very large set
A statistics office has the incomes of thirty million people and wants the **median**: the value that leaves half of them below and half above. Sorting everything costs more than seven hundred million comparisons, and of the complete order a single element is of interest. Can the middle one be found without lining up the others?
:::

Yes, with fewer than a hundred and fifty million. The idea is the same as that of the most used sort in the world: choose an element, divide the others into smaller and larger, and notice that we already know **where** the chosen one lies.

## The idea in words {#idea}

::: idea In line by height
To line up a class by height, call a student at random and send to the left those who are shorter, to the right those who are taller. He is **already in his place**, for ever. Two smaller groups remain, which do the same thing each on its own. Nobody on the left will ever have to compare with anybody on the right.
:::

The student called is said to be the **pivot**. If it always falls towards the centre the groups are halved and we finish soon. If it always happens to be the shortest, each time only one is settled and the work becomes quadratic again.

The analogy has two limits.

- The students all move together. The program looks at one at a time, with $n-1$ comparisons for every division.
- At a glance one would choose somebody of average height. Finding the middle element is precisely the problem: we rely on **chance**, and it works.

## The guided experiment {#esperimento}

::: previsione Worst case of the first element as pivot
The **first** element is always chosen as pivot. On which row of a thousand numbers is the method slowest?
( ) On a row shuffled at random.
(x) On a row already in order.
( ) On a row with the maximum at the head.
( ) It makes no difference.
>>> esito
In a sorted row the first is the minimum: nobody on the left, all the others on the right. We make $999+998+\dots+1=499\,500$ comparisons, against the eleven thousand or so of a random row. The disaster happens precisely on the most common data. Choosing the pivot at random, no row is unluckier than the others.
:::

::: laboratorio ordina
{"vista":"passi","algoritmo":"rapido","scelte":[{"nome":"a random row","dati":[5,2,7,4,6,1,3],"perno":"primo"},{"nome":"in order, first as pivot","dati":[1,2,3,4,5,6,7],"perno":"primo"},{"nome":"in order, middle as pivot","dati":[1,2,3,4,5,6,7],"perno":"mezzo"}]}
---
Which elements stay still after every division? Compare the total comparisons in the second and in the third case.
:::

With the first as pivot they are $6+5+4+3+2+1=21$, all the pairs. With the middle one $6+2+2=10$: the pivot $4$ separates two triplets, which will never meet again.

## The formalism {#formalismo}

::: definizione Partition and quicksort
The **partition** of a stretch of the row around a pivot $x$ moves to the left the elements smaller than $x$ and to the right the others, with one pass and $m-1$ comparisons if the stretch is $m$ long. **Quicksort** chooses a pivot, divides, and repeats on the two stretches, until they have at most one element.
:::

::: lettura What it costs on average
{"w":364,"h":236,"items":[{"t":"text","p":[20,26],"s":"before","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[20,36],[66,36],[66,82],[20,82]],"close":true,"c":"force","w":1.8,"parte":"q"},{"t":"text","p":[43.0,65.3],"s":"5","c":"force","size":18,"parte":"q"},{"t":"poly","pts":[[66,36],[112,36],[112,82],[66,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[89.0,65.3],"s":"2","c":"ax","size":18},{"t":"poly","pts":[[112,36],[158,36],[158,82],[112,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[135.0,65.3],"s":"7","c":"ax","size":18},{"t":"poly","pts":[[158,36],[204,36],[204,82],[158,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[181.0,65.3],"s":"4","c":"ax","size":18},{"t":"poly","pts":[[204,36],[250,36],[250,82],[204,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[227.0,65.3],"s":"6","c":"ax","size":18},{"t":"poly","pts":[[250,36],[296,36],[296,82],[250,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[273.0,65.3],"s":"1","c":"ax","size":18},{"t":"poly","pts":[[296,36],[342,36],[342,82],[296,82]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[319.0,65.3],"s":"3","c":"ax","size":18},{"t":"text","p":[43,104],"s":"the pivot","c":"force","size":14,"parte":"q"},{"t":"arrow","p":[204,92,204,134],"c":"muted","w":2.2},{"t":"text","p":[216,118],"s":"6 comparisons","c":"force4","size":14,"a":"start","parte":"c"},{"t":"text","p":[20,142],"s":"after","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[20,152],[66,152],[66,198],[20,198]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[43.0,181.3],"s":"2","c":"force2","size":18},{"t":"poly","pts":[[66,152],[112,152],[112,198],[66,198]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[89.0,181.3],"s":"4","c":"force2","size":18},{"t":"poly","pts":[[112,152],[158,152],[158,198],[112,198]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[135.0,181.3],"s":"1","c":"force2","size":18},{"t":"poly","pts":[[158,152],[204,152],[204,198],[158,198]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[181.0,181.3],"s":"3","c":"force2","size":18},{"t":"poly","pts":[[204,152],[250,152],[250,198],[204,198]],"close":true,"c":"force","w":1.8,"parte":"q"},{"t":"text","p":[227.0,181.3],"s":"5","c":"force","size":18,"parte":"q"},{"t":"poly","pts":[[250,152],[296,152],[296,198],[250,198]],"close":true,"c":"force3","w":1.8},{"t":"text","p":[273.0,181.3],"s":"7","c":"force3","size":18},{"t":"poly","pts":[[296,152],[342,152],[342,198],[296,198]],"close":true,"c":"force3","w":1.8},{"t":"text","p":[319.0,181.3],"s":"6","c":"force3","size":18},{"t":"text","p":[112,222],"s":"smaller","c":"force2","size":14},{"t":"text","p":[228,222],"s":"in place","c":"force","size":14,"parte":"q"},{"t":"text","p":[304,222],"s":"larger","c":"force3","size":14}]}
---
$$\parte{c}{C_n}=\sum_{i<j}\parte{q}{\frac2{j-i+1}}=2(n+1)\parte{h}{H_n}-4n\approx1.39\,n\log_2n$$

[q] $\tfrac2{j-i+1}$ : the probability that the $i$-th and the $j$-th in size are ever compared
[h] $H_n$ : the sum $1+\tfrac12+\dots+\tfrac1n$, about $\ln n+0.577$
[c] $C_n$ : the average comparisons, if the pivot is chosen at random, on **any** row of different values
:::

They are $39\%$ more than the theoretical minimum, and in practice this method is often the fastest: it works in place, reads memory in a row, and every step is very short.

**Finding the $k$-th.** After a partition we know in what place the pivot is. If it is the $k$-th, it is over. Otherwise the element sought is in **one** of the two stretches, and the other is abandoned. The work becomes $n+\tfrac n2+\tfrac n4+\dots$ in the good case, and on average stays below $4n$.

::: definizione Counting sort and radix sort
If the keys are integers from $0$ to $b-1$, we count how many times each appears, add up the counts to know where each group begins, and copy every element to its place: $n+b$ steps, no comparison. With keys of $d$ digits in base $b$ we repeat for every digit, **from the least significant**, using a stable method: $d(n+b)$ steps.
:::

::: laboratorio ordina
{"vista":"gara","quanti":256,"scelte":[{"nome":"at random","disposizione":"caso","perno":"caso"},{"nome":"in order, first as pivot","disposizione":"ordinata","perno":"primo"},{"nome":"in order, random pivot","disposizione":"ordinata","perno":"caso"},{"nome":"many equal values","disposizione":"ripetuta","perno":"caso"}]}
---
Which method changes most from one arrangement to another? Which is insensitive to everything? Why does counting sort have zero comparisons?
:::

::: approfondimento Tony Hoare and quicksort
In $1959$ Tony Hoare, twenty-five years old, was in Moscow to study machine translation from Russian. The dictionary was on a magnetic tape, in alphabetical order: before looking up the words of a sentence it paid to put them in order, to read the tape only once. He thought of insertion, found it slow, and invented the division around a pivot. Back in England he was asked to program another method, already known. He said he knew a faster one, and his boss bet sixpence that he was wrong. Hoare won. A clear way of writing it was missing, however, until a course on the new language Algol made him discover that a procedure can call itself: he published the algorithm in a few lines in $1961$. He is the same Hoare of the triples on correct programs.
:::

## The proofs {#dimostrazione}

**The probability of a comparison.** Let $z_1<z_2<\dots<z_n$ be the elements in order. Consider $z_i,z_{i+1},\dots,z_j$. As long as the pivot is outside this group, the group stays all on the same side. The first pivot chosen **inside** the group decides: if it is $z_i$ or $z_j$, the two are compared; if it is one in the middle they end up in different stretches and never meet again. The candidates are $j-i+1$, equally likely, and the favourable ones two. $\square$

**The sum.** The pairs at distance $\delta=j-i$ are $n-\delta$, hence

$$C_n=\sum_{\delta=1}^{n-1}(n-\delta)\frac2{\delta+1}=2(n+1)\sum_{\delta=1}^{n-1}\frac1{\delta+1}-2(n-1)=2(n+1)(H_n-1)-2(n-1),$$

where we wrote $n-\delta=(n+1)-(\delta+1)$. Rearranging, $C_n=2(n+1)H_n-4n$. $\square$

**The digits, from the least important.** Invariant: after $t$ passes the row is in order with respect to the last $t$ digits. The following pass sorts by digit $t+1$; when that is equal, stability preserves the previous order, which is that of the last $t$. $\square$

## Worked examples {#esempi}

::: esempio Selection of the median of nine numbers
Find the fifth in size among $7,2,9,4,1,8,3,6,5$ always taking the first as pivot.

**Pivot $7$.** Smaller: $2,4,1,3,6,5$, six. $7$ is seventh: we look for the fifth among the smaller. Eight comparisons.

**Pivot $2$.** Smaller: $1$. $2$ is second: we look for the third among $4,3,6,5$. Five comparisons.

**Pivot $4$.** Smaller: $3$; it is second. The first among $6,5$ remains. Three comparisons, then one: $5$. $17$ in all, and $1,3$ stayed where they were, without order.
:::

::: esempio Sorting of postal codes
A million letters with five-digit codes. How many steps by digits? How many comparisons with a method by comparisons?

**One digit at a time.** $b=10$, $d=5$: five passes of a million, about $5\cdot10^6$ steps.

**All together.** $b=10^5$, $d=1$: $1.1\cdot10^6$ steps and a hundred thousand counters.

**By comparisons.** At least $\log_2(10^6!)\approx18.5\cdot10^6$. The limit is respected: whoever counts uses the **value** of the key as an address, a move that comparisons ignore.
:::

The program measures the comparisons of quicksort and of the search for the median, puts them next to the formulas, and sorts two hundred thousand numbers by digits.

```python Chance helps
import random

def split(v, x):
    return [a for a in v if a < x], [a for a in v if a > x]

def quick(v, choose):
    """The comparisons to sort different values."""
    count, stack = 0, [v]
    while stack:
        v = stack.pop()
        if len(v) > 1:
            count += len(v) - 1
            stack += split(v, choose(v))
    return count

def k_th(v, k):
    count = 0
    while True:
        x = random.choice(v)
        a, b = split(v, x)
        count += len(v) - 1
        if k == len(a):
            return x, count
        v, k = (a, k) if k < len(a) else (b, k - len(a) - 1)

random.seed(1961)
n = 3000
ordered, shuffled = list(range(n)), random.sample(range(n), n)
first = lambda v: v[0]
formula = 2 * (n + 1) * sum(1 / k for k in range(1, n + 1)) - 4 * n
print("random row:", quick(shuffled, first), " in order:", quick(ordered, first))
trials = [quick(ordered, random.choice) for _ in range(100)]
print("in order, random pivot:", sum(trials) // 100, " formula:", round(formula))
trials = [k_th(shuffled, n // 2) for _ in range(300)]
print("median:", trials[0][0], " comparisons over n:", round(sum(c for _, c in trials) / 300 / n, 2))

v = [random.randrange(10**6) for _ in range(200_000)]
w = v[:]
for digit in range(3):
    buckets = [[] for _ in range(100)]
    for x in w:
        buckets[x // 100**digit % 100].append(x)
    w = [x for s in buckets for x in s]
print("by digits:", w == sorted(v))
>>> uscita
random row: 39838  in order: 4498500
in order, random pivot: 39343  formula: 39520
median: 1500  comparisons over n: 3.39
by digits: True
```

With the first as pivot a sorted row costs a hundred times a random row. With a random pivot the difference disappears, and the median requires little more than three comparisons per element.

## Common mistakes {#errori}

::: errore Partition with equal values
If all the elements are equal and the partition sends them all to one side, the cost is quadratic. We divide into **three**: smaller, equal, larger. The equal ones are already in place.
:::

::: errore Reversed order of the digits
Starting from the first digit and continuing with passes over the whole row, the second pass undoes the work of the first. We start from the least important, with a stable method.
:::

::: errore Counting over too wide a range
Counting has a term $b$. To sort ten numbers between $0$ and a billion a billion counters would be needed. It pays when $b$ is at most of the order of $n$.
:::

## Exercises {#esercizi}

::: esercizio Trace of a partition [base]
Divide $6,2,8,5,9,1$ around $6$. How many comparisons? In what place does $6$ end up? Which pairs will never be compared again?
>>> soluzione
**The groups.** Smaller $2,5,1$; larger $8,9$. Five comparisons. $6$ is in fourth place.
---
**The pairs.** Every smaller with every larger: $3\cdot2=6$ pairs, plus all those with $6$, already compared.
:::

::: esercizio Counting sort step by step [base]
Sort $2,0,2,1,0,2,1$ by counting. Write the counts, the place where every group begins, and the result.
>>> soluzione
**The counts.** Two zeros, two ones, three twos.
---
**The starts.** $0$, $2$, $4$: every start is the sum of the previous counts. Result $0,0,1,1,2,2,2$, with $7+3$ steps.
:::

::: esercizio Radix sort in three passes [medio]
Sort by digits $329,457,657,839,436,720,355$, starting from the units. Write the row after every pass. At what point is stability decisive?
>>> soluzione
**Units.** $720,355,436,457,657,329,839$.
---
**Tens.** $720,329,436,839,355,457,657$.
---
**Hundreds.** $329,355,436,457,657,720,839$. $329$ and $355$ have the same hundreds digit: they stay in the order of the tens because the last pass is stable.
:::

::: esercizio Unbalanced partitions in constant ratio [medio]
If every partition always divides in the ratio $\tfrac1{10}$ and $\tfrac9{10}$, how many levels does the tree of divisions have, about, for $n=10^6$? How many comparisons in all, at most? What does it say about the need to choose the pivot well?
>>> soluzione
**The levels.** The longest branch has $n(\tfrac9{10})^p=1$: $p=\tfrac{\ln10^6}{\ln(10/9)}\approx131$.
---
**The comparisons.** Every level costs at most $n$: fewer than $131\cdot10^6$, about $6.6\,n\log_2n$.
---
**What it says.** Even very unbalanced divisions give a number of levels proportional to the logarithm. To ruin everything very bad pivots are needed **almost always**, and chance makes it unlikely.
:::

::: esercizio Expected time of randomised selection [avanzato]
Call **good** a pivot that leaves in every stretch at most $\tfrac34$ of the elements. With what probability is a random pivot good? Prove that the search for the $k$-th makes on average at most $8n$ comparisons.
>>> soluzione
**The probability.** Good are those in the central half in size: about $\tfrac12$, and never less, counting the ends properly.
---
**The phases.** Phase $j$ lasts as long as the remaining elements are between $(\tfrac34)^{j+1}n$ and $(\tfrac34)^jn$. A good pivot closes it. Waiting for an event of probability at least $\tfrac12$ takes on average at most $2$ attempts.
---
**The sum.** Every attempt of phase $j$ costs fewer than $(\tfrac34)^jn$ comparisons. On average $\sum_j2(\tfrac34)^jn=2n\cdot\tfrac1{1-3/4}=8n$. A finer calculation gives $3.39\,n$ for the median, and the program confirms it. $\square$
:::

## Did you get it? {#domande}

::: domanda Guarantee provided by a partition
After the first partition, what is certain?
(x) The pivot is in its final place. | On the left there are exactly the smaller elements.
( ) The two stretches are sorted. | Inside them the order is arbitrary.
( ) The two stretches have the same length. | It depends on the pivot chosen.
:::

::: domanda Advantage of the random pivot choice
Choosing the pivot at random, what is obtained?
(x) The average cost is the same for every initial row. | Bad luck depends on the draws, and the data cannot provoke it.
( ) The comparisons go below $\log_2n!$. | That limit holds for the average too.
( ) The worst case becomes impossible. | It remains possible, with negligible probability.
:::

::: domanda Data suited to counting sort
Which list is it best to sort by counting?
(x) The ages of ten million people. | Little more than a hundred possible values.
( ) A hundred phone numbers. | The possible values are billions.
( ) A thousand measurements with many decimal places. | The keys must first be reduced to a few integers.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A partition puts the pivot in its place and separates two independent problems.
- With a random pivot quicksort makes on average $1.39\,n\log_2n$ comparisons, on every row.
- For the $k$-th a single stretch is followed, and the average time is linear.
- With small keys we count, without comparisons.
:::

**Before this lesson**: [The lower bound on comparisons](unit:ordinamento-e-ricerca-2), [Variance and the main discrete distributions](unit:variabili-discrete-2). The same calculation appears in the random trees of [Balanced search trees](unit:strutture-dati-3).

**After this lesson**: [Search engines and the inverted index](unit:ordinamento-e-ricerca-4).

**Further reading**: C. A. R. Hoare, *Quicksort*, 1962; R. Sedgewick and K. Wayne, *Algorithms*, the sections on quicksort and on radix sort.
