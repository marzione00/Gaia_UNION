---
unit: progettazione-di-algoritmi-1
titolo: Greedy algorithms
sottotitolo: When taking the best chance at once leads to the optimum, and how to prove it
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Selection of compatible activities
A rehearsal room receives twenty requests for Saturday, each with a start and an end time. Many overlap. The manager wants to satisfy **as many groups as possible**. Trying all the combinations means examining over a million, and with forty requests a thousand billion. Is there a simple rule, to be applied looking at one request at a time, that always gives the maximum?
:::

Several rules come to mind: whoever starts first, whoever lasts least, whoever disturbs the others least. They all seem reasonable. Only one works, and the fun is understanding why.

## The idea in words {#idea}

::: idea The money changer without second thoughts
To give $67$ cents in change you take the largest coin that fits, $50$; then $10$, $5$, $2$. Four coins, and you never go back on a choice. It is a **greedy** algorithm: at every step it takes what at that moment looks best, and goes on. It is very simple and fast. With euro coins it always gives the minimum number. With other coins, at times, it is wrong.
:::

The question for every greedy method is this: does the best choice **now** leave open the road to a solution best of all? At times it does, and it is proved. Otherwise a counterexample is found, often a tiny one.

The analogy has two limits.

- The money changer already knows all the coins. In other problems the order in which to look at the possibilities is precisely what must be invented.
- In life one settles for a good choice. Here we ask for the **optimum**, and "almost always" is a different answer.

## The guided experiment {#esperimento}

::: previsione Greedy coin choice
In a country there are coins of $1$, $10$ and $25$. To give $30$ in change, how many coins does the greedy method use? And how many are enough?
( ) $3$, and they are the minimum.
(x) $6$, and $3$ are enough.
( ) $6$, and they are the minimum.
( ) $4$, and $3$ are enough.
>>> esito
The greedy method takes $25$, then five coins of $1$. Three coins of $10$ do better. The first choice, blameless when looked at on its own, has spoiled the rest.
:::

::: laboratorio progetto
{"vista":"intervalli","impegni":[["A",0,9],["B",1,4],["C",3,5],["D",4,8],["E",8,11],["F",9,12]],"scelte":[{"nome":"who ends first","regola":"fine"},{"nome":"who starts first","regola":"inizio"},{"nome":"who lasts least","regola":"durata"}]}
---
How many engagements are saved with each rule? Which engagement, chosen first, spoiled everything in the two rules that lose?
:::

"Who ends first" saves three: $B$, $D$, $E$. The one who starts first, $A$, takes up almost the whole day. The shortest, $C$, straddles two good engagements and eliminates both. Whoever **ends** first leaves free as much time as possible: it is the only thing that matters for the others.

## The formalism {#formalismo}

::: definizione Greedy algorithm
An optimisation problem asks, among the **feasible** sets of objects, for the one with maximum value or minimum cost. A **greedy** algorithm sorts the objects by a criterion, examines them only once, and keeps each if the set stays feasible. A choice made is final.
:::

Two engagements are compatible if one ends before the other begins, or at that very moment. The algorithm sorts by end and keeps the engagement if it begins after the end of the last one kept: $n\log_2n$ to sort, then one pass.

::: lettura The exchange
{"w":400,"h":266,"items":[{"t":"text","p":[16,30],"s":"an optimum","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[66,42],[158,42],[158,72],[66,72]],"close":true,"c":"force2","w":2.2,"parte":"o"},{"t":"text","p":[112.0,63],"s":"o₁","c":"force2","size":16,"parte":"o"},{"t":"poly","pts":[[176,42],[256,42],[256,72],[176,72]],"close":true,"c":"force3","w":2.2,"parte":"r"},{"t":"text","p":[216.0,63],"s":"o₂","c":"force3","size":16,"parte":"r"},{"t":"poly","pts":[[276,42],[372,42],[372,72],[276,72]],"close":true,"c":"force3","w":2.2,"parte":"r"},{"t":"text","p":[324.0,63],"s":"o₃","c":"force3","size":16,"parte":"r"},{"t":"text","p":[16,104],"s":"the greedy one","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[44,116],[118,116],[118,146],[44,146]],"close":true,"c":"force","w":2.2,"parte":"g"},{"t":"text","p":[81.0,137],"s":"g₁","c":"force","size":16,"parte":"g"},{"t":"line","p":[118,148,118,164],"c":"force","w":1.6,"dash":true,"parte":"g"},{"t":"line","p":[158,74,158,190],"c":"force2","w":1.6,"dash":true,"parte":"o"},{"t":"text","p":[16,180],"s":"after the exchange","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[44,192],[118,192],[118,222],[44,222]],"close":true,"c":"force","w":2.2,"parte":"g"},{"t":"text","p":[81.0,213],"s":"g₁","c":"force","size":16,"parte":"g"},{"t":"poly","pts":[[176,192],[256,192],[256,222],[176,222]],"close":true,"c":"force3","w":2.2,"parte":"r"},{"t":"text","p":[216.0,213],"s":"o₂","c":"force3","size":16,"parte":"r"},{"t":"poly","pts":[[276,192],[372,192],[372,222],[276,222]],"close":true,"c":"force3","w":2.2,"parte":"r"},{"t":"text","p":[324.0,213],"s":"o₃","c":"force3","size":16,"parte":"r"},{"t":"arrow","p":[24,240,384,240],"c":"muted","w":1.8},{"t":"text","p":[384,258],"s":"time","c":"muted","size":13,"a":"end"}]}
---
$$\parte{o}{\{o_1,o_2,\dots,o_k\}}\;\longrightarrow\;\{\parte{g}{g_1},\parte{r}{o_2,\dots,o_k}\}$$

[o] $o_1$ : the first engagement of any optimal solution
[g] $g_1$ : the one chosen by the greedy method: it ends before all, so not after $o_1$
[r] $o_2,\dots$ : they begin after the end of $o_1$, so also after that of $g_1$: the exchange is allowed, and the number stays $k$
:::

::: legge Optimality of the greedy rule
Choosing each time, among the engagements compatible with those already taken, the one that ends first, we obtain the maximum number of engagements.
:::

The **exchange** technique is the standard way of proving a greedy method. We take an optimal solution, modify it so that it contains the first greedy choice, check that it stays feasible and equally good. The rest is the same problem, smaller.

**To refute a greedy method** one case is enough. It pays to look for a small one, with two or three objects in which the attractive choice blocks two decent ones.

::: approfondimento Matroids
In $1935$ Hassler Whitney noticed that the independent columns of a matrix and the sets of edges without cycles of a graph obey the same rules, in particular one: if an independent set is smaller than another, it can always be lengthened by taking something from the other. He called **matroid** any family with this property. Many years later Richard Rado and Jack Edmonds discovered that it is precisely the property that makes the greedy method right: on a matroid, taking each time the heaviest object that stays feasible gives the optimum **for any choice of the weights**, and if the property is missing there exist weights that deceive it. It is the common reason behind the minimum-cost tree of a graph and the heaviest basis of a space. Engagements in a room stay outside this theory, and are saved with a made-to-measure exchange.
:::

## The proofs {#dimostrazione}

**The first choice.** Let $g_1$ be the engagement that ends before all, and $O=\{o_1,\dots,o_k\}$ an optimal solution in order of time. The end of $g_1$ is less than or equal to that of $o_1$. Every $o_j$ with $j\ge2$ begins after the end of $o_1$, so after that of $g_1$. The set $\{g_1,o_2,\dots,o_k\}$ is feasible and has $k$ elements: it is optimal too.

**The rest.** Having removed $g_1$ and all those that overlap it, an equal problem with fewer engagements remains, and $o_2,\dots,o_k$ is a solution of it. By induction the greedy method finds one with at least $k-1$ elements. In all at least $k$. $\square$

## Worked examples {#esempi}

::: esempio Minimum number of rooms
Now all the requests must be accepted, and we want the smallest number of rooms. Engagements: $1$–$4$, $2$–$5$, $3$–$7$, $4$–$6$, $6$–$9$.

**The floor.** At $3.5$ three are in progress: at least $3$ rooms are needed.

**The greedy method.** In order of **start**, every engagement goes to a free room, if there is one. $1$–$4$ in I, $2$–$5$ in II, $3$–$7$ in III, $4$–$6$ in I, $6$–$9$ in I. Three rooms.

**Why it is optimal.** Room $s$ is opened only when the other $s-1$ are occupied, that is when $s$ engagements are in progress together. Here the proof is a **limit from below** that is reached.
:::

::: esempio Jobs with deadlines
A craftsman has jobs of $3,2,1$ days with deadlines on days $6,3,4$. One at a time. He wants the largest delay to be as small as possible.

**The rule.** First whoever is due first: $2$ days (due at $3$), $1$ (at $4$), $3$ (at $6$). Ends: $2,3,6$. No delay.

**Another rule.** First the long jobs: ends $3,5,6$ for deadlines $6,3,4$. The second is late by $2$, the third by $2$.

**The exchange.** If two neighbouring jobs are in inverse order of deadline, exchanging them does not worsen the maximum delay. The one with the distant deadline takes the other's end time, and had more margin.
:::

The program tests the three rules on thousands of random days, comparing them with the true optimum. Then it looks for which systems of coins deceive the money changer.

```python Three rules and three bags of coins
import random
from itertools import combinations

def greedy(engagements, key):
    chosen = []
    for a, b in sorted(engagements, key=key):
        if all(b <= c or d <= a for c, d in chosen):
            chosen.append((a, b))
    return len(chosen)

def optimum(engagements):
    for k in range(len(engagements), 0, -1):
        for g in combinations(sorted(engagements), k):
            if all(x[1] <= y[0] for x, y in zip(g, g[1:])):
                return k

rules = {"end": lambda t: t[1], "start": lambda t: t[0], "length": lambda t: t[1] - t[0]}
random.seed(1935)
right = dict.fromkeys(rules, 0)
for _ in range(2000):
    day = [(a, a + random.randint(1, 8)) for a in random.choices(range(20), k=8)]
    best = optimum(day)
    for name, r in rules.items():
        right[name] += greedy(day, r) == best
print(right)

for coins in ((1, 2, 5, 10, 20, 50), (1, 10, 25), (1, 7, 10)):
    minimum, errors = [0], []
    for r in range(1, 201):
        minimum.append(1 + min(minimum[r - m] for m in coins if m <= r))
        how_many, rest = 0, r
        for m in reversed(coins):
            how_many, rest = how_many + rest // m, rest % m
        if how_many > minimum[r]:
            errors.append(r)
    print(coins, len(errors), errors[:4])
>>> uscita
{'end': 2000, 'start': 1327, 'length': 1909}
(1, 2, 5, 10, 20, 50) 0 []
(1, 10, 25) 70 [30, 31, 32, 33]
(1, 7, 10) 57 [14, 15, 16, 24]
```

The rule of length is right almost always, and "almost always" is precisely the danger: on ten random trials it would look right.

## Common mistakes {#errori}

::: errore Correctness inferred from examples
A wrong greedy method usually does well in easy cases. A proof is needed, or the systematic hunt for the counterexample by comparing it with brute force on small cases.
:::

::: errore Unchanged rule for a weighted problem
If every engagement brings a different profit and we want the greatest takings, "who ends first" stops working: it may prefer two rehearsals at ten euros to a concert at a thousand. The methods of the next lesson are needed.
:::

::: errore Unspecified ties
At times the order among equals makes no difference, at times it decides. In the proof we check: here two engagements with the same end are interchangeable.
:::

## Exercises {#esercizi}

::: esercizio Maximum number of engagements in a day [base]
Engagements: $A$ $9$–$11$, $B$ $10$–$12$, $C$ $11$–$13$, $D$ $12$–$15$, $E$ $13$–$14$, $F$ $14$–$16$. Apply the rule of the end.
>>> soluzione
**The order.** $A$ (11), $B$ (12), $C$ (13), $E$ (14), $D$ (15), $F$ (16).
---
**The choices.** $A$; $B$ overlaps; $C$; $E$; $D$ overlaps; $F$. Four engagements, from $9$ to $16$ without gaps.
:::

::: esercizio Non-canonical coin system [base]
With coins of $1$, $7$, $10$ how many does the greedy method use for $14$? What is the minimum? Find another amount under $30$ on which it is wrong.
>>> soluzione
**The greedy method.** $10+1+1+1+1$: five.
---
**The minimum.** $7+7$: two. Another case is $15=7+7+1$, three instead of six; also $16$, $24$, $25$, $26$.
:::

::: esercizio Service order and total waiting time [medio]
Four customers need $8,3,10,1$ minutes at a single counter. In what order should they be served so that the total wait, from arrival to the end of one's own service, is minimum? What is it worth? And in the given order? Prove the rule with an exchange.
>>> soluzione
**The rule.** First the shortest: $1,3,8,10$. Ends $1,4,12,22$: total $39$.
---
**The given order.** Ends $8,11,21,22$: total $62$.
---
**The exchange.** If two neighbouring customers have times $x>y$ in this order, exchanging them the first ends $y$ minutes later and the second $x$ minutes earlier, and the others stay as they were. The total decreases by $x-y>0$. An order different from the increasing one always has such a pair. $\square$
:::

::: esercizio Fractional knapsack [medio]
A knapsack carries $10$ kg. There are sacks of sand: gold $4$ kg for $400$, silver $6$ kg for $300$, copper $5$ kg for $200$ euros. One may also take a **part** of a sack. What is the best choice? And with whole objects of $6$ kg for $300$ and two of $5$ kg for $200$?
>>> soluzione
**Per kilo.** Gold $100$, silver $50$, copper $40$. We take all the gold, then silver as long as it fits: $4+6=10$ kg, $700$ euros.
---
**Why it is optimal.** Replacing a gram of material with one worth less per gram always lowers the total.
---
**With whole objects.** The greedy method per kilo takes the $6$ kg one, $300$ euros, and then is stuck. The two of $5$ kg give $400$. When one can only take or leave, something else is needed.
:::

::: esercizio Optimality of the euro system [avanzato]
Prove that with coins of $1$, $2$, $5$, $10$ the greedy method always uses the minimum number of coins. Hint: how many coins of $1$, $2$, $5$ can an **optimal** payment contain?
>>> soluzione
**The limits.** In an optimal payment there is at most one coin of $1$, because two are changed for a $2$. At most two of $2$: three make $6=5+1$, one fewer. Two of $2$ and one of $1$ together make $5$: forbidden. At most one of $5$.
---
**What stays below.** The coins smaller than $2$ are worth at most $1$; those smaller than $5$ at most $4$; those smaller than $10$ at most $5+4=9$.
---
**The conclusion.** In an optimum the part without the $10$s is worth less than $10$, so the number of $10$s is $\lfloor\tfrac n{10}\rfloor$, as for the greedy method. On the rest the argument is repeated with the $5$s, the $2$s, the $1$s: the optimum is only one, and coincides with the greedy one. $\square$
:::

## Did you get it? {#domande}

::: domanda Definition of a greedy algorithm
Which description corresponds to a greedy method?
(x) It makes the best choice of the moment and keeps it. | Without second thoughts: this is why it is fast.
( ) It divides the problem into two equal halves. | It is divide and conquer.
( ) It tries all the possibilities and keeps the best. | It is brute force.
:::

::: domanda Meaning of the exchange argument
What does the exchange argument show?
(x) That there is an optimal solution containing the first greedy choice. | Then we repeat on the remaining problem.
( ) That the greedy method finds all the optimal solutions. | It finds one, and others may exist.
( ) That every solution is optimal. | The two losing rules say the opposite.
:::

::: domanda Greedy rule to be checked
Someone proposes: "choose the engagement that overlaps the fewest others". How do you judge it?
( ) It is wrong, because it is slow to calculate. | Speed is another matter.
( ) It is right, because it is the most cautious. | Caution is an intuition, and here it deceives.
(x) I look for a small case in which it loses, or a proof. | The counterexample exists, with eleven engagements.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A greedy algorithm chooses the best of the moment and goes on without going back.
- For the maximum number of engagements we choose whoever ends first.
- It is proved with an exchange, or by reaching a limit from below.
- A small counterexample is enough to refute it.
:::

**Before this lesson**: [Elementary sorts and inversions](unit:ordinamento-e-ricerca-1), [Specification and correctness of a program](unit:fondamenti-di-programmazione-2).

**After this lesson**: [Dynamic programming](unit:progettazione-di-algoritmi-2). Other greedy methods: the minimum-cost tree in [Traversals, spanning trees, colourings](unit:grafi-e-alberi-3) and Huffman's code in [Lossless coding](unit:entropia-e-informazione-3).

**Further reading**: J. Kleinberg and É. Tardos, *Algorithm Design*, the chapter on greedy algorithms; J. Edmonds, *Matroids and the Greedy Algorithm*, 1971.
