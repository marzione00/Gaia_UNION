---
unit: progettazione-di-algoritmi-2
titolo: Dynamic programming
sottotitolo: A table in which every box is calculated only once, and the last is the answer
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Edit distance between words
You type "icce" and the phone suggests "ice". To do so it measures **how much** the two words resemble each other: the minimum number of letters to add, remove or change to go from one to the other. Between two words of ten letters the ways of transforming the first into the second are more than eight million, and between two pages a number with thousands of digits. The phone answers for every word of the dictionary in an instant. How does it find the best without trying them?
:::

The ways are very many, but the different **subproblems** are few: "the first three letters of one and the first four of the other" comes back in countless roads. It is enough to solve it once and remember the result.

## The idea in words {#idea}

::: idea The journey and the stop on the way
To go from Milan to Palermo as fast as possible passing through Rome, the part from Milan to Rome must **in turn** be the fastest. If a better one existed you would use it, and the whole journey would improve. So, if somebody has already calculated the best times for every city as far as Rome, you only have to add the last stretch and choose.
:::

It is the **principle of optimality**: a best solution is made of best pieces. When it holds, we start from the smallest problems, write the answers in a table, and every new box is calculated by looking at a few boxes already full.

The analogy has two limits.

- The stops of a journey are places on the map. Here the subproblems must be **invented**, and it is the difficult part: "the first $i$ objects with capacity $c$" is a choice of the designer.
- If the journey has a single tank of petrol, the fastest part as far as Rome may leave you dry. The principle fails when the pieces influence each other, and is repaired by adding the missing information.

## The guided experiment {#esperimento}

::: previsione Knapsack with whole items
A knapsack carries $8$ kg. Objects: tent $4$ kg, value $10$; stove $3$ kg, $7$; rope $5$ kg, $11$; book $2$ kg, $3$. Which choice is worth most?
( ) Tent and stove.
(x) Rope and stove.
( ) Tent and book.
( ) Tent, stove and book.
>>> esito
Rope and stove weigh $8$ kg and are worth $18$; tent and stove $17$. The greedy method by value per kilo takes tent ($2.5$) and stove ($2.33$) and stops at $17$. The three objects of the last choice weigh $9$ kg: too much.
:::

::: laboratorio progetto
{"vista":"tabella","scelte":[{"nome":"two words","problema":"parole","a":"kitten","b":"sitting"},{"nome":"the knapsack","problema":"zaino","oggetti":[["tent",4,10],["stove",3,7],["rope",5,11],["book",2,3]],"capienza":8}]}
---
Advance one box at a time: which boxes already full does each need? At the end follow the lit path backwards: what does it tell?
:::

Every box of the words looks at three neighbours: on the left, above, diagonally. Every box of the knapsack looks at two in the row above. The number at the end is the answer, and the path backwards says **which** choices realise it.

## The formalism {#formalismo}

::: metodo Scheme of dynamic programming
1. **The subproblems.** A family of questions with few parameters, which includes the initial one.
2. **The recurrence.** The last decision has few possibilities; each leads to a smaller subproblem.
3. **The order.** The table is filled so that every box finds ready those it needs.
4. **The way back.** From the last box we climb back asking where every value came from.
:::

The **cost** is the number of boxes times the work of each.

::: lettura Distance between two words
{"w":400,"h":226,"items":[{"t":"text","p":[149.0,28],"s":"j − 1","c":"muted","size":14},{"t":"text","p":[235.8,28],"s":"j","c":"muted","size":14},{"t":"text","p":[102,75.96000000000001],"s":"i − 1","c":"muted","size":14,"a":"end"},{"t":"text","p":[102,162.76],"s":"i","c":"muted","size":14,"a":"end"},{"t":"poly","pts":[[118,40],[180,40],[180,102],[118,102]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[149.0,78],"s":"2","c":"force3","size":20,"parte":"c"},{"t":"poly","pts":[[206,40],[268,40],[268,102],[206,102]],"close":true,"c":"force4","w":2.4,"parte":"t"},{"t":"text","p":[237.0,78],"s":"3","c":"force4","size":20,"parte":"t"},{"t":"poly","pts":[[118,128],[180,128],[180,190],[118,190]],"close":true,"c":"force","w":2.4,"parte":"m"},{"t":"text","p":[149.0,166],"s":"2","c":"force","size":20,"parte":"m"},{"t":"poly","pts":[[206,128],[268,128],[268,190],[206,190]],"close":true,"c":"force2","w":3},{"t":"text","p":[237.0,166],"s":"2","c":"force2","size":22},{"t":"arrow","p":[183,105,203,125],"c":"force3","w":2.6,"parte":"c"},{"t":"arrow","p":[237.0,105,237.0,125],"c":"force4","w":2.4,"parte":"t"},{"t":"arrow","p":[183,159.0,203,159.0],"c":"force","w":2.4,"parte":"m"},{"t":"text","p":[280,76.0],"s":"remove: 3 + 1","c":"force4","size":14,"a":"start","parte":"t"},{"t":"text","p":[131.0,212],"s":"add: 2 + 1","c":"force","size":14,"parte":"m"},{"t":"text","p":[280,153.0],"s":"equal letters:","c":"force3","size":14,"a":"start","parte":"c"},{"t":"text","p":[280,173.0],"s":"2 + 0","c":"force3","size":14,"a":"start","parte":"c"}]}
---
$$D(i,j)=\min\begin{cases}\parte{t}{D(i-1,j)+1}\\\parte{m}{D(i,j-1)+1}\\\parte{c}{D(i-1,j-1)+[x_i\ne y_j]}\end{cases}$$

[t] $D(i-1,j)+1$ : the letter $x_i$ is removed from the first word
[m] $D(i,j-1)+1$ : the letter $y_j$ is added
[c] $[x_i\ne y_j]$ : the two letters are put side by side: cost $0$ if they are equal, $1$ if they must be changed
:::

$D(i,j)$ is the distance between the first $i$ letters of $x$ and the first $j$ of $y$. At the borders, $D(i,0)=i$ and $D(0,j)=j$. For words of $m$ and $n$ letters the boxes are $(m+1)(n+1)$: with ten letters, $121$ in place of eight million roads.

::: definizione Knapsack problem
With objects of weight $p_i$ and value $v_i$ and capacity $C$, let $V(i,c)$ be the best value using the first $i$ objects and at most $c$ kilos. Object $i$ is left or taken:

$$V(i,c)=\max\bigl\{V(i-1,c),\;V(i-1,c-p_i)+v_i\bigr\},$$

with the second term only if $p_i\le c$, and $V(0,c)=0$.
:::

The boxes are $(n+1)(C+1)$. **Beware of the parameter $C$**: it is a number, and writing it takes only $\log_{10}C$ digits. Adding a digit to the capacity multiplies the work by ten. With small weights the method is excellent; with weights of twenty digits it is unusable.

::: approfondimento Origin of the name dynamic programming
In the Fifties Richard Bellman studied decisions in several steps for a military research centre. The head of Defence, he told, felt a pathological fear and hatred of the word "research", and all the more of the word "mathematics". He needed a name nobody could object to. "Programming" meant planning, and sounded practical. "Dynamic" had a precise physical sense, and he had discovered that it is impossible to use it in a pejorative way. Thus was born a term that has confused students ever since: it has little to do with writing programs. Vladimir Levenshtein defined the distance between words in $1965$, thinking of transmission errors, and the same table has compared sequences of proteins and DNA since $1970$.
:::

## The proofs {#dimostrazione}

**The recurrence of the distance is right.** A transformation of $x$ into $y$ is drawn by placing the two words side by side with gaps: every column is a letter above another, or a letter and a gap, and the cost is the number of different columns. Look at the **last** column. The cases are three: $x_i$ above a gap, a gap above $y_j$, $x_i$ above $y_j$.

Removing the last column, a pairing of two shorter words remains, and it must be **optimal**: if there were a better one, putting the last column back would improve the whole. So the minimum cost with that last column is the value of the corresponding box plus its cost, and $D(i,j)$ is the smallest of the three. $\square$

**The knapsack.** An optimal choice among the first $i$ objects with capacity $c$ excludes object $i$, and then it is optimal for $(i-1,c)$; or it contains it, and then the rest is optimal for $(i-1,c-p_i)$, for the same reason. $\square$

## Worked examples {#esempi}

::: esempio Distance table for two words
Fill the table for the Italian words $x=$ "gatto" (cat) and $y=$ "gelato" (ice cream) and find the changes.

**The table.** Rows g, a, t, t, o; columns g, e, l, a, t, o.

|  | · | g | e | l | a | t | o |
|---|---|---|---|---|---|---|---|
| · | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| g | $1$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| a | $2$ | $1$ | $1$ | $2$ | $2$ | $3$ | $4$ |
| t | $3$ | $2$ | $2$ | $2$ | $3$ | $2$ | $3$ |
| t | $4$ | $3$ | $3$ | $3$ | $3$ | $3$ | $3$ |
| o | $5$ | $4$ | $4$ | $4$ | $4$ | $4$ | $3$ |

**One box.** Row a, column a: above $3$, on the left $2$, diagonally $2$. The letters are equal, so $\min(4,3,2)=2$.

**The answer.** At the bottom right there is $3$. Climbing back: "e" and "l" are added, one "t" is removed.
:::

::: esempio Knapsack table
Objects: tent $(4,10)$, stove $(3,7)$, rope $(5,11)$, with capacity $8$. Fill the rows and climb back.

| capacity | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
|---|---|---|---|---|---|---|
| tent | $0$ | $10$ | $10$ | $10$ | $10$ | $10$ |
| and stove | $7$ | $10$ | $10$ | $10$ | $17$ | $17$ |
| and rope | $7$ | $10$ | $11$ | $11$ | $17$ | $18$ |

**The last box.** Without the rope $17$. With the rope $3$ kg remain, and the row above says $7$: $7+11=18$.

**The way back.** $18\ne17$: the rope is taken. We go to capacity $3$ in the row of the stove: $7\ne0$, taken. At capacity $0$ we are done.
:::

The program measures distances, suggests corrections from a small dictionary, shows the pairing and solves the knapsack.

```python Spell checker and knapsack
def table(x, y):
    D = [[i + j if 0 in (i, j) else 0 for j in range(len(y) + 1)] for i in range(len(x) + 1)]
    for i in range(1, len(x) + 1):
        for j in range(1, len(y) + 1):
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (x[i - 1] != y[j - 1]))
    return D

def pair_up(x, y):
    D, i, j, top, bottom = table(x, y), len(x), len(y), "", ""
    while i or j:
        if i and j and D[i][j] == D[i - 1][j - 1] + (x[i - 1] != y[j - 1]):
            i, j, a, b = i - 1, j - 1, x[i - 1], y[j - 1]
        elif i and D[i][j] == D[i - 1][j] + 1:
            i, a, b = i - 1, x[i - 1], "-"
        else:
            j, a, b = j - 1, "-", y[j - 1]
        top, bottom = a + top, b + bottom
    return top, bottom

distance = lambda x, y: table(x, y)[-1][-1]
dictionary = "ice kitten sitting mitten nice rice dice".split()
for p in "icce mittten sittin".split():
    print(p, "->", min(dictionary, key=lambda v: distance(p, v)))
print("\n".join(pair_up("kitten", "sitting")))

def knapsack(objects, C):
    V = [[0] * (C + 1)]
    for _, p, v in objects:
        V.append([max(V[-1][c], V[-1][c - p] + v if p <= c else 0) for c in range(C + 1)])
    taken, c = [], C
    for i in range(len(objects), 0, -1):
        if V[i][c] != V[i - 1][c]:
            taken.append(objects[i - 1][0])
            c -= objects[i - 1][1]
    return V[-1][C], taken

gear = [("tent", 4, 10), ("stove", 3, 7), ("rope", 5, 11), ("book", 2, 3)]
print(knapsack(gear, 8), knapsack(gear, 11))
>>> uscita
icce -> ice
mittten -> mitten
sittin -> sitting
kitten-
sitting
(18, ['rope', 'stove']) (24, ['book', 'rope', 'tent'])
```

The right words come first, and the knapsack also lists what to carry. In both cases the way back used the table already prepared, without further calculations.

## Common mistakes {#errori}

::: errore Incomplete state of a subproblem
"The best value with the first $i$ objects", without saying how much space is left, prevents the recurrence from being written. If a box does not know what is needed to decide, a parameter is added.
:::

::: errore Full table in place of two rows
If only the final value is needed, two rows are enough: the current one and the previous. With words of a million letters it is the difference between a few megabytes and a thousand billion boxes. To rebuild the choices the whole table is needed, or a cleverer method.
:::

::: errore Table without repeated subproblems
In merge sort no piece is repeated: keeping the results takes up memory and saves nothing. The gain comes from the **repetitions**.
:::

## Exercises {#esercizi}

::: esercizio Updating a cell [base]
A box has $4$ above, $3$ on the left, $3$ diagonally. What is it worth if the letters are equal? And if they are different? Which changes does it tell, in the two cases?
>>> soluzione
**Equal.** $\min(5,4,3)=3$: we pass diagonally, for free.
---
**Different.** $\min(5,4,4)=4$: on a tie, changing the letter or adding one. There can be more than one optimal transformation.
:::

::: esercizio Maximum sum without adjacent elements [base]
In a row of vases with values $5,1,2,9,4$ we choose some, never two neighbours, for the maximum value. Write the recurrence for $M(i)$, the best with the first $i$, and calculate.
>>> soluzione
**The recurrence.** The last is left or taken: $M(i)=\max\{M(i-1),\,M(i-2)+x_i\}$, with $M(0)=0$, $M(1)=x_1$.
---
**The values.** $5$; $\max(5,1)=5$; $\max(5,7)=7$; $\max(7,14)=14$; $\max(14,11)=14$. We take $5$ and $9$.
:::

::: esercizio Longest increasing subsequence [medio]
In the row $3,1,4,1,5,9,2,6$ some numbers are deleted so that those left increase strictly. How many can remain at most? Define $L(i)$, the longest climb that **ends** at $x_i$, write the recurrence and calculate. How much does it cost?
>>> soluzione
**The recurrence.** $L(i)=1+\max\{L(j):j<i,\ x_j<x_i\}$, with maximum $0$ if no $j$ will do.
---
**The values.** $1,1,2,1,3,4,2,4$. The maximum is $4$: for example $3,4,5,9$ or $1,4,5,6$.
---
**The cost.** $n$ boxes, each looks at the previous ones: $\Theta(n^2)$. The word "ends" in the definition is what makes the recurrence possible.
:::

::: esercizio Knapsack with a single row [medio]
The knapsack can be solved with a single row $V[0..C]$, updated for every object. Why must the capacity be gone through **from top to bottom**? Try with a single object of $3$ kg, value $7$, capacity $6$, in the two directions. What does the "wrong" direction solve?
>>> soluzione
**From the top.** $V[6]=\max(0,V[3]+7)=7$, with $V[3]$ still $0$. Then $V[5]=V[4]=V[3]=7$. The object is used once.
---
**From the bottom.** $V[3]=7$, and when we get to $6$ box $3$ already contains the object: $V[6]=14$. It has been put in twice.
---
**What it solves.** The knapsack with **unlimited copies** of every object, the same problem as the coins. The direction decides whether the box read belongs to the old row or to the new one.
:::

::: esercizio Weighted activity selection [avanzato]
Now every engagement has a profit, and we want the maximum total. In order of end: $1$–$4$ is worth $5$; $3$–$5$, $1$; $0$–$6$, $8$; $4$–$7$, $4$; $3$–$8$, $6$; $5$–$9$, $3$; $6$–$10$, $2$; $8$–$11$, $4$. Find the recurrence and the solution. How much does it cost for $n$ engagements?
>>> soluzione
**The recurrence.** Let $q(k)$ be the last engagement that ends by the start of the $k$-th. $G(k)=\max\{G(k-1),\,v_k+G(q(k))\}$.
---
**The values.** $q=0,0,0,1,0,2,3,5$. $G=5,5,8,9,9,9,10,13$.
---
**The way back.** $13=4+G(5)$, $G(5)=G(4)=4+G(1)$: the engagements $1$–$4$, $4$–$7$, $8$–$11$. The engagement worth $8$, the richest, stays out.
---
**The cost.** Sorting, and for every $k$ finding $q(k)$ by halving: $\Theta(n\log n)$. One parameter fewer than the knapsack, because the room has a single "capacity": the time when it becomes free.
:::

## Did you get it? {#domande}

::: domanda Condition for dynamic programming
What makes a table of subproblems useful?
( ) The problem has a single solution. | It can have many, and an optimal one is found.
(x) The same subproblems appear many times. | They are calculated once, and then read.
( ) The subproblems are all different. | Then remembering them is useless.
:::

::: domanda Pseudo-polynomial cost
In the knapsack the capacity goes from $1000$ to $10\,000$. What happens to the work of the table?
( ) It increases by one digit, so by a little. | One more digit in the datum is worth ten times the columns.
( ) It stays the same: the objects are the same. | The columns are as many as the kilos.
(x) It is multiplied by ten. | The boxes are $(n+1)(C+1)$.
:::

::: domanda Principle of optimality
What does the principle of optimality say?
(x) That every piece of an optimal solution is optimal for its subproblem. | Otherwise it would be replaced, improving the whole.
( ) That the best choice of the moment is always right. | It is the hope of greedy methods, and at times it is vain.
( ) That two optimal solutions coincide. | They can be different, with the same value.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- We choose a family of subproblems and look at the last decision.
- Every box is calculated once, from a few boxes already prepared.
- The cost is the number of boxes times the work of each.
- Climbing back up the table we rebuild the choices.
:::

**Before this lesson**: [Greedy algorithms](unit:progettazione-di-algoritmi-1), [Recursive design of algorithms](unit:ricorsione-3).

**After this lesson**: [Paths, orders, flows](unit:progettazione-di-algoritmi-3).

**Further reading**: R. Bellman, *Dynamic Programming*, 1957; J. Kleinberg and É. Tardos, *Algorithm Design*, the chapter on dynamic programming.
