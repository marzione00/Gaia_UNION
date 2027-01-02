---
unit: ordinamento-e-ricerca-2
titolo: The lower bound on comparisons
sottotitolo: Why nobody will ever sort an arbitrary list with fewer than log₂ n! questions
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Existence of a lower bound
Sorting a million elements by insertion costs on average $250$ billion comparisons. By merging fewer than twenty million are enough. One hopes that an even better idea will ask for ten, or two. How far down can we go? And how does one prove something about **all** algorithms, including those nobody has invented yet?
:::

It seems impossible to reason about unknown programs. And yet it is enough to look at what they have in common: they ask questions with two answers, and at the end they must tell one case from another.

## The idea in words {#idea}

::: idea The game of twenty questions
A friend thinks of an object and you may ask yes or no questions. With one question you tell two objects apart, with two at most four, with twenty at most $2^{20}$, about a million. If the possible objects are two million, twenty questions are **too few**, however skilful you are. Two objects will have received the same twenty answers.
:::

Sorting is this game. The mysterious object is the **order** in which the elements arrived, and there are $n!$ possible orders. Every comparison is a question.

The analogy has two limits.

- In the game you can invent any question. A sort by comparisons can only ask "which of these two is smaller?", and at times this forces one more question.
- The friend has chosen one object. Here the limit concerns the **worst** case: with luck one can finish earlier.

## The guided experiment {#esperimento}

::: previsione Comparisons for three elements
Three different numbers in unknown order. Are two comparisons always enough to sort them?
( ) Yes, choosing well which ones.
(x) No, at times three are needed.
( ) No, three are always needed.
( ) Six are needed, one for each possible order.
>>> esito
Two comparisons have at most four outcomes, and the possible orders are six: some would stay undistinguished. With luck two are enough: if $a<b$ and $b<c$ it is over. In the worst case three are needed, and three are enough.
:::

::: laboratorio ordina
{"vista":"decisioni","scelte":[{"nome":"20, 10, 30","valori":[20,10,30]},{"nome":"30, 20, 10","valori":[30,20,10]},{"nome":"10, 20, 30","valori":[10,20,30]}]}
---
Follow the lit road from the top. How many questions does each row ask? Count the leaves of the tree: why are there exactly six?
:::

Every algorithm that sorts three elements can be drawn this way: a node per comparison, two branches for the answers, a leaf for every order. The leaves must be at least six, one per order, and a tree with six leaves has at least three levels of questions.

## The formalism {#formalismo}

::: definizione Decision tree
The **decision tree** of a sort by comparisons on $n$ elements has at every internal node a comparison $a_i<a_j$, with a branch for every answer, and at every leaf a final order. The comparisons made on a certain input are the internal nodes along its road; in the worst case they are the height of the tree.
:::

::: lettura Why log₂ n!
{"w":440,"h":218,"items":[{"t":"line","p":[220,41,120,67],"c":"force2","w":2,"parte":"p"},{"t":"line","p":[220,41,320,67],"c":"force2","w":2,"parte":"p"},{"t":"line","p":[120,97,166,123],"c":"force2","w":2,"parte":"p"},{"t":"line","p":[320,97,366,123],"c":"force2","w":2,"parte":"p"},{"t":"line","p":[120,97,44,123],"c":"muted","w":1.8,"parte":"f"},{"t":"line","p":[166,153,120,179],"c":"muted","w":1.8,"parte":"f"},{"t":"line","p":[166,153,196,179],"c":"muted","w":1.8,"parte":"f"},{"t":"line","p":[320,97,274,123],"c":"muted","w":1.8,"parte":"f"},{"t":"line","p":[366,153,328,179],"c":"muted","w":1.8,"parte":"f"},{"t":"line","p":[366,153,404,179],"c":"muted","w":1.8,"parte":"f"},{"t":"poly","pts":[[186,11],[254,11],[254,41],[186,41]],"close":true,"c":"force2","w":2,"parte":"p"},{"t":"text","p":[220,31],"s":"a < b","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[86,67],[154,67],[154,97],[86,97]],"close":true,"c":"force2","w":2,"parte":"p"},{"t":"text","p":[120,87],"s":"b < c","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[286,67],[354,67],[354,97],[286,97]],"close":true,"c":"force2","w":2,"parte":"p"},{"t":"text","p":[320,87],"s":"a < c","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[132,123],[200,123],[200,153],[132,153]],"close":true,"c":"force2","w":2,"parte":"p"},{"t":"text","p":[166,143],"s":"a < c","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[332,123],[400,123],[400,153],[332,153]],"close":true,"c":"force2","w":2,"parte":"p"},{"t":"text","p":[366,143],"s":"b < c","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[20,124],[68,124],[68,152],[20,152]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[44,143],"s":"abc","c":"force","size":15,"parte":"f"},{"t":"poly","pts":[[96,180],[144,180],[144,208],[96,208]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[120,199],"s":"acb","c":"force","size":15,"parte":"f"},{"t":"poly","pts":[[172,180],[220,180],[220,208],[172,208]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[196,199],"s":"cab","c":"force","size":15,"parte":"f"},{"t":"poly","pts":[[250,124],[298,124],[298,152],[250,152]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[274,143],"s":"bac","c":"force","size":15,"parte":"f"},{"t":"poly","pts":[[304,180],[352,180],[352,208],[304,208]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[328,199],"s":"bca","c":"force","size":15,"parte":"f"},{"t":"poly","pts":[[380,180],[428,180],[428,208],[380,208]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[404,199],"s":"cba","c":"force","size":15,"parte":"f"},{"t":"text","p":[158,46],"s":"yes","c":"muted","size":13},{"t":"text","p":[284,46],"s":"no","c":"muted","size":13},{"t":"text","p":[14,178],"s":"3 questions","c":"force3","size":14,"a":"start","parte":"r"}]}
---
$$\parte{p}{2^{\,p}}\;\ge\;\text{leaves}\;\ge\;\parte{f}{n!}\qquad\Longrightarrow\qquad\parte{r}{p\ge\log_2n!}$$

[p] $2^p$ : with $p$ questions one after the other at most $2^p$ cases are told apart
[f] $n!$ : the cases to tell apart: if two orders ended up in the same leaf, one of the two would come out wrong
[r] $\log_2n!$ : hence in the worst case at least so many questions are needed
:::

::: legge Lower bound for sorting
Every algorithm that sorts $n$ elements using only comparisons makes, in the worst case, at least

$$\lceil\log_2n!\rceil\;\ge\;n\log_2n-1.443\,n.$$
:::

| $n$ | $\lceil\log_2n!\rceil$ | merging, worst case | insertion |
|---|---|---|---|
| $3$ | $3$ | $3$ | $3$ |
| $5$ | $7$ | $8$ | $10$ |
| $10$ | $22$ | $25$ | $45$ |
| $1000$ | $8530$ | $8977$ | $499\,500$ |

Merge sort stays within a few percentage points of the limit: the "even better" idea cannot exist, as long as comparisons are made.

**Sorting without comparisons.** The theorem has a hypothesis, and whoever breaks it goes below. If the keys are numbers between $0$ and $99$ we count how many times each appears: no comparison, one pass. The next lesson puts it to the test.

::: definizione Stable sort
A sort is **stable** if two elements with the same key come out in the order in which they went in.
:::

Stability allows sorting by several criteria: first by name, then by city with a stable method, and inside every city the names stay in order. Merging and insertion are stable; selection, which exchanges distant elements, can reverse two equal ones.

::: approfondimento Ford-Johnson sorting
In his book of mathematical games the Pole Hugo Steinhaus asked how to rank tennis players with as few matches as possible, and conjectured the answer. In $1959$ Lester Ford and Selmer Johnson found a method that did better: pair everybody, sort the winners, and slip in the others choosing each time groups of the right size. With $12$ players it uses $30$ matches, while $\lceil\log_212!\rceil$ is $29$. Who was right, the limit or the method? In $1965$ Mark Wells had a computer explore all the trees, and the answer was $30$: the limit says how many questions are needed **at least**, and at times no tree reaches it. For larger numbers of players the exact answer has been known only thanks to enormous computer searches, and beyond a certain point it is still unknown.
:::

## The proofs {#dimostrazione}

**The leaves.** A tree in which every node has at most two branches and the longest road has $p$ internal nodes has at most $2^p$ leaves: true for $p=0$, and adding a question on top joins two trees with at most $2^{p-1}$ leaves each.

**One leaf per order.** Suppose that two different arrival orders of the same $n$ values follow the same road to the same leaf. The algorithm has received the same answers, so it moves the elements in the same way. The same moves applied to two different rows give two different rows, and only one can be sorted. The algorithm is wrong on the other. Therefore $2^p\ge n!$. $\square$

**What the logarithm is worth.** From the series of the exponential $e^n>\tfrac{n^n}{n!}$, that is $n!>\bigl(\tfrac ne\bigr)^n$. Hence $\log_2n!>n\log_2n-n\log_2e$, and $\log_2e\approx1.4427$. $\square$

## Worked examples {#esempi}

::: esempio Five elements in seven comparisons
$\log_2120\approx6.9$: at least $7$ comparisons are needed. Merging in the worst case uses $8$. Find a method with $7$.

**First three.** Compare $a$ with $b$ and $c$ with $d$: let $a<b$, $c<d$. Compare $b$ with $d$: let $b<d$. Now $a<b<d$ and $c<d$.

**The fifth.** Slip $e$ into the chain $a<b<d$ starting from $b$: two comparisons. Now four elements are in line.

**The last.** $c$ comes before $d$, and in front of $d$ there are at most three elements, $a$, $b$ and perhaps $e$: two more comparisons. $3+2+2=7$ in all. The trick is to slip in among $3$ elements, which exploits two questions to the full.
:::

::: esempio Maximum and second maximum
To find the maximum of $n$ elements $n-1$ comparisons are needed: each of the others must lose at least once. How many to have also the **second**?

**As a tournament.** With $n=8$ we play a knockout: $4+2+1=7$ matches.

**Who can be second.** Only those who lost to the champion, that is his $3$ opponents. Another $2$ matches: $9$ in all.

**In general.** $n-1+\lceil\log_2n\rceil-1$, and it is proved that fewer is impossible. The naive method uses $2n-3=13$.
:::

The program builds for small $n$ the best possible tree, trying all the strategies, and compares it with $\log_2n!$ and with merging.

```python The best possible tree
from functools import cache
from itertools import combinations, permutations
from math import ceil, factorial, log2

@cache
def minimum(cases):
    """Questions needed, in the worst case, to tell these orders apart."""
    if len(cases) <= 1:
        return 0
    n, best = len(next(iter(cases))), 99
    threshold = ceil(log2(len(cases)))
    cuts = []
    for i, j in combinations(range(n), 2):
        yes = frozenset(p for p in cases if p[i] < p[j])
        cuts.append((max(len(yes), len(cases) - len(yes)), i, j, yes))
    for largest, _, _, yes in sorted(cuts, key=lambda t: t[:3]):
        if largest == len(cases) or 1 + ceil(log2(largest)) >= best:
            continue
        best = min(best, 1 + max(minimum(yes), minimum(cases - yes)))
        if best == threshold:
            break
    return best

def merging(n):
    return 0 if n < 2 else merging(n // 2) + merging(n - n // 2) + n - 1

print("n  log2 n!  tree    merging")
for n in range(2, 7):
    print(f"{n}{log2(factorial(n)):9.2f}{minimum(frozenset(permutations(range(n)))):8}{merging(n):9}")
print([ceil(sum(log2(k) for k in range(1, n + 1))) for n in (10, 100, 1000)], [merging(n) for n in (10, 100, 1000)])
>>> uscita
n  log2 n!  tree    merging
2     1.00       1        1
3     2.58       3        3
4     4.58       5        5
5     6.91       7        8
6     9.49      10       11
[22, 525, 8530] [25, 573, 8977]
```

Up to six elements the best tree reaches the rounded limit. Merging pays something more from five on.

## Common mistakes {#errori}

::: errore Lower bound read as a guarantee
$\log_2n!$ says that below that number it is impossible to go in the worst case. That it can be reached must be proved separately, by showing an algorithm; for twelve elements it is false.
:::

::: errore Neglected hypothesis of the bound
"Sorting costs at least $n\log_2n$" holds for those who use **only comparisons**. A count on small keys is faster, and the theorem stays true.
:::

::: errore Worst case confused with generic case
On data already in order insertion makes $n-1$ comparisons, fewer than $\log_2n!$. No contradiction: the longest road of the tree is another one.
:::

## Exercises {#esercizi}

::: esercizio Bound for four elements [base]
How many comparisons are needed at least to sort four elements in the worst case? How many does merging use? Is it optimal?
>>> soluzione
**The limit.** $4!=24$ and $2^4=16<24\le32=2^5$: at least $5$.
---
**Merging.** Two pairs, one comparison each; merging two rows of two costs at most $3$. Total $5$: optimal.
:::

::: esercizio Stability of selection sort [base]
Sort by selection the pairs $(2,a),(2,b),(1,c)$ looking only at the number. In what order do $a$ and $b$ come out? And by insertion?
>>> soluzione
**Selection.** The minimum $(1,c)$ is exchanged with the first: $(1,c),(2,b),(2,a)$. The two equal ones have been reversed.
---
**Insertion.** $(2,b)$ stops after $(2,a)$, because $2$ is not greater than $2$. Then $(1,c)$ passes in front of both: $(1,c),(2,a),(2,b)$. Stable.
:::

::: esercizio False coin among nine [medio]
Among $9$ coins one is lighter. With a two-pan balance, which has **three** outcomes, how many weighings are needed at least? Find a method that reaches them. And if the counterfeit is one among $13$, lighter **or** heavier: can three weighings always say which it is and how it differs?
>>> soluzione
**The limit.** $p$ weighings tell apart at most $3^p$ cases: $3^2=9$, at least two.
---
**The method.** Three against three: we know in which triplet the counterfeit is. Then one against one inside the triplet.
---
**Thirteen.** The cases are $26$ and $3^3=27$: the count leaves the door open. Let us look at the first weighing, $k$ against $k$. If it tilts $2k$ cases remain, and two weighings tell apart $9$: $k\le4$. If it stays level at least $5$ are left over, that is $10$ cases: too many. Three weighings are too few. The limit of the count is necessary, and here it is insufficient.
:::

::: esercizio Simultaneous minimum and maximum [medio]
Find the minimum and maximum of $8$ numbers with $10$ comparisons. How many are needed in general with the same method, for $n$ even? How much is saved compared with two separate searches?
>>> soluzione
**The method.** We compare in pairs: $4$ comparisons. The maximum is among the $4$ winners, $3$ comparisons; the minimum among the $4$ losers, another $3$. Total $10$.
---
**In general.** $\tfrac n2+2(\tfrac n2-1)=\tfrac{3n}2-2$.
---
**The saving.** Two searches cost $2n-2$: about a third more than needed. The first comparison of every pair works for both questions.
:::

::: esercizio Lower bound in the average case [avanzato]
Can an algorithm be slow in the worst case and fast almost always? Prove that, on equally likely orders, the average number of comparisons is at least $\log_2n!$. Hint: for the depths $p_1,\dots,p_m$ of the leaves $\sum2^{-p_i}\le1$ holds.
>>> soluzione
**The inequality.** Going down at random, with a coin at every node, we get to leaf $i$ with probability $2^{-p_i}$. The probabilities add up to at most $1$.
---
**The average.** Let $m=n!$ be the leaves reached, each with weight $\tfrac1m$. The function $2^{-x}$ is convex, hence $2^{-\bar p}\le\tfrac1m\sum2^{-p_i}\le\tfrac1m$, where $\bar p$ is the average depth.
---
**The conclusion.** $2^{\bar p}\ge m$, that is $\bar p\ge\log_2n!$. The worst case and the average one have the same limit: no method by comparisons is very fast "almost always". It is the same calculation that gives the entropy of $n!$ equally likely cases. $\square$
:::

## Did you get it? {#domande}

::: domanda Number of leaves of a decision tree
Why must a tree that sorts $n$ elements have at least $n!$ leaves?
( ) Because it makes $n!$ comparisons. | The comparisons are the internal nodes of a road, far fewer.
(x) Because different arrival orders require different moves. | In the same leaf they would receive the same treatment.
( ) Because every element can end up in $n$ places. | It would give $n^n$, which also counts repeated places.
:::

::: domanda Performance incompatible with the bound
A company announces a method that sorts any list of a million elements with ten million comparisons. What do you answer?
( ) It must be tried on many lists. | No test can refute a theorem.
(x) It is impossible: at least $18.5$ million are needed in the worst case. | $\log_2(10^6!)\approx18.49$ million.
( ) It is plausible with fast enough computers. | The limit concerns the number of questions, and speed has nothing to do with it.
:::

::: domanda Usefulness of stability
A list is sorted by date. It is sorted again by customer with a stable method. What is obtained?
( ) The dates in order throughout the list. | The second sort takes precedence.
( ) The customers in order, and the dates of each jumbled. | It would happen with an unstable method.
(x) The customers in order, and for each the dates in order. | For equal customers the previous order remains.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With $p$ yes or no questions at most $2^p$ cases are told apart.
- Sorting by comparisons requires at least $\log_2n!\approx n\log_2n-1.44\,n$ questions.
- A lower bound speaks of all algorithms, under a precise hypothesis.
- A stable sort preserves the order of equal elements.
:::

**Before this lesson**: [Elementary sorts and inversions](unit:ordinamento-e-ricerca-1), [Surprise and entropy](unit:entropia-e-informazione-1).

**After this lesson**: [Quicksort and counting sort](unit:ordinamento-e-ricerca-3).

**Further reading**: D. E. Knuth, *The Art of Computer Programming*, volume 3, the section on minimum-comparison sorting; T. H. Cormen and others, *Introduction to Algorithms*, the chapter on sorting in linear time.
