---
unit: insiemi-e-relazioni-4
titolo: Databases, orders, paradoxes
sottotitolo: Relations at work: querying tables, lining up tasks, discovering the limits of the word "set"
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Installation order of components
A program needs six components. Graphics requires the mathematics library and the window system; the window system requires the core; mathematics too requires the core; the application requires graphics and the network; the network requires the core. In what order should they be installed?
:::

The core goes first and the application last. Between mathematics and windows, on the other hand, the order is irrelevant: neither needs the other. The precedences form a relation that lines up some pairs and leaves others free. Relations like this govern compilations, building sites, study plans. Other relations, made of rows and columns, are what a database keeps. The properties studied in the previous lessons say what can be asked of them.

## The idea in words {#idea}

::: idea First write the relation, then question it
A table is a set of rows, and every row is a true sentence: "Ada got $28$ in physics". Questions are operations between sets: choosing rows, keeping columns, joining tables that have a column in common. An order is a table with two columns, "comes before" and "comes after", and the question is how to arrange everyone without violating it.
:::

Getting dressed in the morning is a partial order. Socks come before shoes, the shirt before the jacket, and between socks and shirt everyone does as they please. The correct mornings are many, and the wrong ones are recognised at once.

The analogy has two limits.

- Clothes are visible, and an impossible order is obvious. Among thousands of components a cycle of requests, $A$ asks for $B$ which asks for $C$ which asks for $A$, hides well, and must be looked for with an algorithm.
- Every wardrobe is a set without surprises. If sets may be formed with any description whatsoever, however, we reach a contradiction, and the end of the lesson shows it.

## The guided experiment {#esperimento}

::: previsione Number of compatible orderings
The six components of the problem can be installed in many correct orders. How many?
( ) $1$
( ) $2$
(x) $8$
( ) $720$
>>> esito
The core in first place and the application in last. In between are mathematics, windows, graphics and network, with graphics after mathematics and windows. Without the network the orders are two; the network can be inserted in each of the four places: $2\cdot 4=8$. Without constraints they would be $6!=720$.
:::

::: laboratorio relazioni
{"vista":"proprieta","scelte":[{"nome":"the direct requests","righe":["011100","000010","000010","000001","000001","000000"],"nomi":["N","M","F","R","G","A"]},{"nome":"divides","righe":["111111","010111","001011","000101","000011","000001"],"nomi":["1","2","3","4","6","12"]},{"nome":"a cycle","righe":["1100","0110","1010","0001"],"nomi":["A","B","C","D"]}]}
---
An arrow from $a$ to $b$ says that $a$ comes before $b$. In the first example $N$ is the core, $M$ mathematics, $F$ windows, $R$ the network, $G$ graphics, $A$ the application. Add what is missing for reflexivity and transitivity: a possible line appears. Do the same with the cycle: why does antisymmetry break?
:::

The closure turns the direct requests into the complete ones: the application needs the core even though nobody wrote it down. In the cycle the closure adds the return arrows, and $A$ would come both before and after $B$. A cycle of precedences is an impossible order, and the laboratory signals it with a mutual pair.

## The formalism {#formalismo}

**Tables.** A relation can have more than two columns: a set of triples, of quadruples. Edgar Codd proposed in 1970 to see databases this way, and to query them with a few operations.

| Operation | Symbol | What it does | In SQL |
|---|---|---|---|
| selection | $\sigma_{c}(R)$ | keeps the rows that satisfy $c$ | `WHERE` |
| projection | $\pi_{X}(R)$ | keeps the columns in $X$, without duplicates | `SELECT DISTINCT` |
| join | $R\bowtie S$ | merges the rows that agree on the common columns | `JOIN` |
| union, difference | $\cup$, $\setminus$ | between tables with the same columns | `UNION`, `EXCEPT` |

Every operation takes tables and returns a table, so questions are composed like formulas. "The names of those who passed physics" is $\pi_{\text{name}}\big(\sigma_{\text{course}=\text{physics}}(\text{Students}\bowtie\text{Exams})\big)$.

**Orders.** The comparison between two elements may be missing, and the definition takes this into account.

::: definizione Partial and total order
A reflexive, antisymmetric and transitive relation on $A$ is a **partial order**, written $a\preceq b$. If moreover any two elements are comparable, $a\preceq b$ or $b\preceq a$, the order is **total**.
:::

The numbers with $\le$ have a total order. Inclusion $\subseteq$ between sets and divisibility between numbers are partial orders: $\{1\}$ and $\{2\}$ are incomparable, and so are $4$ and $6$.

::: lettura The divisors of twelve
{"w":420,"h":256,"items":[{"t":"line","p":[196.6,210.6,163.4,177.4],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[223.4,210.6,256.6,177.4],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[137.0,150.1,103.0,113.9],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[163.0,150.1,197.0,113.9],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[257.0,150.1,223.0,113.9],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[103.0,86.1,137.0,49.9],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[197.0,86.1,163.0,49.9],"c":"force3","w":2.6,"parte":"i"},{"t":"line","p":[112,100,188,100],"c":"force4","w":1.8,"dash":true,"parte":"n"},{"t":"circle","p":[210,224,19],"c":"body","parte":"m"},{"t":"poly","pts":[[229.0,224.0],[228.9,222.3],[228.7,220.7],[228.4,219.1],[227.9,217.5],[227.2,216.0],[226.5,214.5],[225.6,213.1],[224.6,211.8],[223.4,210.6],[222.2,209.4],[220.9,208.4],[219.5,207.5],[218.0,206.8],[216.5,206.1],[214.9,205.6],[213.3,205.3],[211.7,205.1],[210.0,205.0],[208.3,205.1],[206.7,205.3],[205.1,205.6],[203.5,206.1],[202.0,206.8],[200.5,207.5],[199.1,208.4],[197.8,209.4],[196.6,210.6],[195.4,211.8],[194.4,213.1],[193.5,214.5],[192.8,216.0],[192.1,217.5],[191.6,219.1],[191.3,220.7],[191.1,222.3],[191.0,224.0],[191.1,225.7],[191.3,227.3],[191.6,228.9],[192.1,230.5],[192.8,232.0],[193.5,233.5],[194.4,234.9],[195.4,236.2],[196.6,237.4],[197.8,238.6],[199.1,239.6],[200.5,240.5],[202.0,241.2],[203.5,241.9],[205.1,242.4],[206.7,242.7],[208.3,242.9],[210.0,243.0],[211.7,242.9],[213.3,242.7],[214.9,242.4],[216.5,241.9],[218.0,241.2],[219.5,240.5],[220.9,239.6],[222.2,238.6],[223.4,237.4],[224.6,236.2],[225.6,234.9],[226.5,233.5],[227.2,232.0],[227.9,230.5],[228.4,228.9],[228.7,227.3],[228.9,225.7],[229.0,224.0]],"close":true,"c":"force","w":2.2,"parte":"m"},{"t":"text","p":[210,229.5],"s":"1","c":"force","size":18,"parte":"m"},{"t":"circle","p":[150,164,19],"c":"body","parte":"i"},{"t":"poly","pts":[[169.0,164.0],[168.9,162.3],[168.7,160.7],[168.4,159.1],[167.9,157.5],[167.2,156.0],[166.5,154.5],[165.6,153.1],[164.6,151.8],[163.4,150.6],[162.2,149.4],[160.9,148.4],[159.5,147.5],[158.0,146.8],[156.5,146.1],[154.9,145.6],[153.3,145.3],[151.7,145.1],[150.0,145.0],[148.3,145.1],[146.7,145.3],[145.1,145.6],[143.5,146.1],[142.0,146.8],[140.5,147.5],[139.1,148.4],[137.8,149.4],[136.6,150.6],[135.4,151.8],[134.4,153.1],[133.5,154.5],[132.8,156.0],[132.1,157.5],[131.6,159.1],[131.3,160.7],[131.1,162.3],[131.0,164.0],[131.1,165.7],[131.3,167.3],[131.6,168.9],[132.1,170.5],[132.8,172.0],[133.5,173.5],[134.4,174.9],[135.4,176.2],[136.6,177.4],[137.8,178.6],[139.1,179.6],[140.5,180.5],[142.0,181.2],[143.5,181.9],[145.1,182.4],[146.7,182.7],[148.3,182.9],[150.0,183.0],[151.7,182.9],[153.3,182.7],[154.9,182.4],[156.5,181.9],[158.0,181.2],[159.5,180.5],[160.9,179.6],[162.2,178.6],[163.4,177.4],[164.6,176.2],[165.6,174.9],[166.5,173.5],[167.2,172.0],[167.9,170.5],[168.4,168.9],[168.7,167.3],[168.9,165.7],[169.0,164.0]],"close":true,"c":"ax","w":2.2,"parte":"i"},{"t":"text","p":[150,169.5],"s":"2","c":"ax","size":18,"parte":"i"},{"t":"circle","p":[270,164,19],"c":"body","parte":"i"},{"t":"poly","pts":[[289.0,164.0],[288.9,162.3],[288.7,160.7],[288.4,159.1],[287.9,157.5],[287.2,156.0],[286.5,154.5],[285.6,153.1],[284.6,151.8],[283.4,150.6],[282.2,149.4],[280.9,148.4],[279.5,147.5],[278.0,146.8],[276.5,146.1],[274.9,145.6],[273.3,145.3],[271.7,145.1],[270.0,145.0],[268.3,145.1],[266.7,145.3],[265.1,145.6],[263.5,146.1],[262.0,146.8],[260.5,147.5],[259.1,148.4],[257.8,149.4],[256.6,150.6],[255.4,151.8],[254.4,153.1],[253.5,154.5],[252.8,156.0],[252.1,157.5],[251.6,159.1],[251.3,160.7],[251.1,162.3],[251.0,164.0],[251.1,165.7],[251.3,167.3],[251.6,168.9],[252.1,170.5],[252.8,172.0],[253.5,173.5],[254.4,174.9],[255.4,176.2],[256.6,177.4],[257.8,178.6],[259.1,179.6],[260.5,180.5],[262.0,181.2],[263.5,181.9],[265.1,182.4],[266.7,182.7],[268.3,182.9],[270.0,183.0],[271.7,182.9],[273.3,182.7],[274.9,182.4],[276.5,181.9],[278.0,181.2],[279.5,180.5],[280.9,179.6],[282.2,178.6],[283.4,177.4],[284.6,176.2],[285.6,174.9],[286.5,173.5],[287.2,172.0],[287.9,170.5],[288.4,168.9],[288.7,167.3],[288.9,165.7],[289.0,164.0]],"close":true,"c":"ax","w":2.2,"parte":"i"},{"t":"text","p":[270,169.5],"s":"3","c":"ax","size":18,"parte":"i"},{"t":"circle","p":[90,100,19],"c":"body","parte":"n"},{"t":"poly","pts":[[109.0,100.0],[108.9,98.3],[108.7,96.7],[108.4,95.1],[107.9,93.5],[107.2,92.0],[106.5,90.5],[105.6,89.1],[104.6,87.8],[103.4,86.6],[102.2,85.4],[100.9,84.4],[99.5,83.5],[98.0,82.8],[96.5,82.1],[94.9,81.6],[93.3,81.3],[91.7,81.1],[90.0,81.0],[88.3,81.1],[86.7,81.3],[85.1,81.6],[83.5,82.1],[82.0,82.8],[80.5,83.5],[79.1,84.4],[77.8,85.4],[76.6,86.6],[75.4,87.8],[74.4,89.1],[73.5,90.5],[72.8,92.0],[72.1,93.5],[71.6,95.1],[71.3,96.7],[71.1,98.3],[71.0,100.0],[71.1,101.7],[71.3,103.3],[71.6,104.9],[72.1,106.5],[72.8,108.0],[73.5,109.5],[74.4,110.9],[75.4,112.2],[76.6,113.4],[77.8,114.6],[79.1,115.6],[80.5,116.5],[82.0,117.2],[83.5,117.9],[85.1,118.4],[86.7,118.7],[88.3,118.9],[90.0,119.0],[91.7,118.9],[93.3,118.7],[94.9,118.4],[96.5,117.9],[98.0,117.2],[99.5,116.5],[100.9,115.6],[102.2,114.6],[103.4,113.4],[104.6,112.2],[105.6,110.9],[106.5,109.5],[107.2,108.0],[107.9,106.5],[108.4,104.9],[108.7,103.3],[108.9,101.7],[109.0,100.0]],"close":true,"c":"force4","w":2.2,"parte":"n"},{"t":"text","p":[90,105.5],"s":"4","c":"force4","size":18,"parte":"n"},{"t":"circle","p":[210,100,19],"c":"body","parte":"n"},{"t":"poly","pts":[[229.0,100.0],[228.9,98.3],[228.7,96.7],[228.4,95.1],[227.9,93.5],[227.2,92.0],[226.5,90.5],[225.6,89.1],[224.6,87.8],[223.4,86.6],[222.2,85.4],[220.9,84.4],[219.5,83.5],[218.0,82.8],[216.5,82.1],[214.9,81.6],[213.3,81.3],[211.7,81.1],[210.0,81.0],[208.3,81.1],[206.7,81.3],[205.1,81.6],[203.5,82.1],[202.0,82.8],[200.5,83.5],[199.1,84.4],[197.8,85.4],[196.6,86.6],[195.4,87.8],[194.4,89.1],[193.5,90.5],[192.8,92.0],[192.1,93.5],[191.6,95.1],[191.3,96.7],[191.1,98.3],[191.0,100.0],[191.1,101.7],[191.3,103.3],[191.6,104.9],[192.1,106.5],[192.8,108.0],[193.5,109.5],[194.4,110.9],[195.4,112.2],[196.6,113.4],[197.8,114.6],[199.1,115.6],[200.5,116.5],[202.0,117.2],[203.5,117.9],[205.1,118.4],[206.7,118.7],[208.3,118.9],[210.0,119.0],[211.7,118.9],[213.3,118.7],[214.9,118.4],[216.5,117.9],[218.0,117.2],[219.5,116.5],[220.9,115.6],[222.2,114.6],[223.4,113.4],[224.6,112.2],[225.6,110.9],[226.5,109.5],[227.2,108.0],[227.9,106.5],[228.4,104.9],[228.7,103.3],[228.9,101.7],[229.0,100.0]],"close":true,"c":"force4","w":2.2,"parte":"n"},{"t":"text","p":[210,105.5],"s":"6","c":"force4","size":18,"parte":"n"},{"t":"circle","p":[150,36,19],"c":"body","parte":"x"},{"t":"poly","pts":[[169.0,36.0],[168.9,34.3],[168.7,32.7],[168.4,31.1],[167.9,29.5],[167.2,28.0],[166.5,26.5],[165.6,25.1],[164.6,23.8],[163.4,22.6],[162.2,21.4],[160.9,20.4],[159.5,19.5],[158.0,18.8],[156.5,18.1],[154.9,17.6],[153.3,17.3],[151.7,17.1],[150.0,17.0],[148.3,17.1],[146.7,17.3],[145.1,17.6],[143.5,18.1],[142.0,18.8],[140.5,19.5],[139.1,20.4],[137.8,21.4],[136.6,22.6],[135.4,23.8],[134.4,25.1],[133.5,26.5],[132.8,28.0],[132.1,29.5],[131.6,31.1],[131.3,32.7],[131.1,34.3],[131.0,36.0],[131.1,37.7],[131.3,39.3],[131.6,40.9],[132.1,42.5],[132.8,44.0],[133.5,45.5],[134.4,46.9],[135.4,48.2],[136.6,49.4],[137.8,50.6],[139.1,51.6],[140.5,52.5],[142.0,53.2],[143.5,53.9],[145.1,54.4],[146.7,54.7],[148.3,54.9],[150.0,55.0],[151.7,54.9],[153.3,54.7],[154.9,54.4],[156.5,53.9],[158.0,53.2],[159.5,52.5],[160.9,51.6],[162.2,50.6],[163.4,49.4],[164.6,48.2],[165.6,46.9],[166.5,45.5],[167.2,44.0],[167.9,42.5],[168.4,40.9],[168.7,39.3],[168.9,37.7],[169.0,36.0]],"close":true,"c":"force2","w":2.2,"parte":"x"},{"t":"text","p":[150,41.5],"s":"12","c":"force2","size":18,"parte":"x"},{"t":"text","p":[182,42],"s":"maximum","c":"force2","size":15,"a":"start","parte":"x"},{"t":"text","p":[246,230],"s":"minimum","c":"force","size":15,"a":"start","parte":"m"}]}
---
$$\parte{m}{1}\;\mid\;\parte{i}{2}\;\mid\;\parte{i}{6}\;\mid\;\parte{x}{12}\qquad\parte{n}{4\nmid 6,\;\;6\nmid 4}$$

[m] $1$ : the **minimum**: it divides them all
[x] $12$ : the **maximum**: it is a multiple of them all
[i] $2\mid6$ : a stroke joins two elements if the first precedes the second and none lies in between; the rest is obtained by climbing
[n] $4,6$ : no climb connects them: they are incomparable
:::

An element is **minimal** if no other precedes it. There can be many minimal elements, while the minimum, which precedes all, is at most one. Among the divisors of $12$ other than $1$, the minimal ones are $2$ and $3$, and the minimum is missing.

::: legge Topological sorting
Every partial order on a finite set can be extended to a total order: choose a minimal element, put it in the line, remove it, and repeat.
:::

::: approfondimento Russell's paradox
For Cantor a set was any collection of objects described by a property. In 1901 Bertrand Russell tried the property "not belonging to itself". Let $R=\{x : x\notin x\}$. Does $R$ belong to $R$? If yes, it must satisfy the property, and hence $R\notin R$. If no, it satisfies it, and hence $R\in R$. In short $R\in R\leftrightarrow R\notin R$, a contradiction. It is the diagonal argument turned against the set of all sets. The remedy, built by Zermelo and others in the first decades of the twentieth century, is to limit the rules of formation: a property can **carve out** a set from one already given, $\{x\in A : P(x)\}$, and by itself is insufficient to create one. With this caution Russell's argument changes nature: it proves that $\{x\in A : x\notin x\}$ is outside $A$, hence that no set contains everything. A contradiction has become a theorem.
:::

## The proofs {#dimostrazione}

**A minimal element always exists.** Let $A$ be a finite set with at least one element, equipped with a partial order. Start from any $a_0$. If it has a predecessor other than itself, move to that one, and so on: $a_0\succ a_1\succ a_2\succ\dots$ The elements met are all different: if one came back, by transitivity it would precede and follow its neighbour, against antisymmetry. $A$ is finite, so the walk stops, and it stops at a minimal element. $\square$

**The sorting is correct.** Every element enters the line when it is minimal among those left, that is when all its predecessors have already entered. Hence $a\preceq b$ with $a\neq b$ implies that $a$ comes before $b$. $\square$

## Worked examples {#esempi}

::: esempio Querying two tables
Students $=\{(1,\text{Ada}),(2,\text{Bo}),(3,\text{Cy})\}$, Exams $=\{(1,\text{F},28),(1,\text{M},30),(2,\text{M},24)\}$. Who has taken mathematics and never physics?

**Two selections.** Codes with M: $\{1,2\}$. Codes with F: $\{1\}$.

**The difference.** $\{1,2\}\setminus\{1\}=\{2\}$, and the join with the students gives Bo.

**The wrong shortcut.** Selecting the rows with course other than F would keep $(1,\text{M},30)$, hence Ada too. "Never" concerns all the rows of a student, and one row at a time it is impossible to see.
:::

::: esempio Size of a join
A table of $1000$ customers and one of $50\,000$ orders, each with the code of its customer.

**Product and join.** $1000\times50\,000$ pairs, fifty million. Those that agree on the code are $50\,000$: every order finds a single customer, because from order to customer there is a **function**.

**The key.** A column that identifies the rows is called a key: on it the projection is injective.

**If the key is missing.** Two customers with the same code would double the rows of their orders, and the totals would be silently wrong.
:::

::: esempio Total orderings of a partial order
Socks before shoes, shirt before jacket: in how many orders can one get dressed?

**All the orders.** $4!=24$.

**The symmetries.** In half of the orders socks precede shoes, and in half of these the shirt precedes the jacket. $24:4=6$ remain.

**One more constraint.** If the shoes must also go after the shirt, counting by symmetry stops working, and it is better to list: the orders are $5$.
:::

The program performs a join with one line of Python, then lines up the components and recognises a cycle.

```python A join and a line
students = {(1, "Ada"), (2, "Bo"), (3, "Cy")}
exams = {(1, "F", 28), (1, "M", 30), (2, "M", 24)}
join = {(n, c, v) for i, n in students for j, c, v in exams if i == j}
print(sorted(join))

def line_up(needs):
    needs, out = {k: set(v) for k, v in needs.items()}, []
    while needs:
        free = sorted(k for k, v in needs.items() if not v)
        if not free:
            return out, "cycle among " + " ".join(sorted(needs))
        k = free[0]
        out.append(k)
        del needs[k]
        for v in needs.values():
            v.discard(k)
    return out, "complete"

components = {"N": "", "M": "N", "F": "N", "R": "N", "G": "MF", "A": "GR"}
print(*line_up(components))
print(*line_up(components | {"M": "NG"}))
>>> uscita
[('Ada', 'F', 28), ('Ada', 'M', 30), ('Bo', 'M', 24)]
['N', 'F', 'M', 'G', 'R', 'A'] complete
['N', 'F', 'R'] cycle among A G M
```

In the second case mathematics asks for graphics, which asks for mathematics. The program installs what it can and stops, naming the components still blocked: the group contains the cycle, together with whoever is waiting for it.

## Common mistakes {#errori}

::: errore Maximum confused with maximal
"The best phone" is a maximum that usually does not exist. If we compare price and battery, a phone is beaten when another is better in both; those never beaten are many, and choosing among them requires a further criterion.
:::

::: errore Incomparable elements treated as equal
$4$ and $6$ are incomparable by divisibility, and so are $4$ and $3$; but $3$ divides $6$. Incomparability lacks transitivity, so grouping incomparable elements into classes is impossible.
:::

::: errore Duplicate rows in a table
In theory a relation is a set. Real systems keep repeated rows until `DISTINCT` is written, and counting rows or counting people gives different numbers.
:::

## Exercises {#esercizi}

::: esercizio Recognition of partial and total orders [base]
Which are partial orders, and which total? Among words, alphabetical order; among people, "is an ancestor of, or is the same person"; among people, "is at least as tall as"; among sets, $\subseteq$.
>>> soluzione
**Alphabetical.** Total: two different words can always be compared.
---
**Ancestors.** Partial: two cousins are incomparable.
---
**Height.** Antisymmetry is missing: two different people can be equally tall.
---
**Inclusion.** Partial, as soon as the starting set has two elements.
:::

::: esercizio Relational algebra expressions [base]
From the two tables of the example obtain with selections, projections and joins: the names of those with a mark of $28$ or more; the courses taken by Ada; the students without exams.
>>> soluzione
**The first.** Rows with mark $\ge28$: both with code $1$. Join and projection on the name: Ada, once only.
---
**The second.** Selection on the name after the join, projection on the course: F and M.
---
**The third.** All the codes minus those present in the exams: $\{1,2,3\}\setminus\{1,2\}=\{3\}$, Cy.
:::

::: esercizio Hasse diagram of the divisors of $30$ [medio]
Draw the divisibility order on the divisors of $30$ and compare it with inclusion among the subsets of $\{2,3,5\}$.
>>> soluzione
**The divisors.** $1$; $2,3,5$; $6,10,15$; $30$. Eight on four floors, and every stroke multiplies by a prime.
---
**The comparison.** To every divisor associate the set of its prime factors: $6\mapsto\{2,3\}$, $1\mapsto\varnothing$. It is bijective.
---
**The order is preserved.** $a\mid b$ if and only if the factors of $a$ are among those of $b$. The two diagrams are the same cube. With $12=2^2\cdot 3$ the trick fails, because $2$ appears twice.
:::

::: esercizio Topological orderings of the divisors of $12$ [medio]
In how many ways can the divisors of $12$ be lined up so that each comes after all its divisors?
>>> soluzione
**The ends.** $1$ first, $12$ last. What remains is $2,3,4,6$ with $2$ before $4$ and $6$, $3$ before $6$.
---
**List according to the last one.** If $6$ closes: $2,3,4$ with $2$ before $4$, three ways. If $4$ closes: $2,3,6$ with $6$ after both, two ways.
---
**The total.** $5$ lines.
:::

::: esercizio Barber paradox [avanzato]
A barber shaves all and only the inhabitants of the village who do not shave themselves. Show that such a barber, an inhabitant of the village, is impossible. A librarian then wants to compile the catalogue of all catalogues that do not list themselves: does it work?
>>> soluzione
**As a formula.** With $S(x,y)$ "$x$ shaves $y$": $\exists b\,\forall x\,\big(S(b,x)\leftrightarrow\lnot S(x,x)\big)$.
---
**The fatal case.** For $x=b$ it reads $S(b,b)\leftrightarrow\lnot S(b,b)$, a contradiction. The barber does not exist, and nothing strange: the description was inconsistent.
---
**The catalogue.** It is the same scheme: on reaching the line of the catalogue itself, writing it and omitting it are both mistakes. For sets the conclusion is identical, and this is why existence must be guaranteed by an axiom.
:::

## Did you get it? {#domande}

::: domanda Cyclic constraints
A work plan contains: $A$ before $B$, $B$ before $C$, $C$ before $A$. What can be done?
( ) Start from $A$, which is written first. | $A$ is waiting for $C$.
(x) Remove at least one request. | In the cycle there is no minimal element to start from.
( ) Look patiently for a correct order. | Antisymmetry is violated: there are no correct orders.
:::

::: domanda Result of a natural join
Table $R$ with rows $(1,a)$, $(2,b)$ and table $S$ with $(1,x)$, $(1,y)$, $(3,z)$. The join on the first column has:
(x) $2$ rows. | $(1,a,x)$ and $(1,a,y)$; $2$ and $3$ have no partner.
( ) $6$ rows. | It is the Cartesian product, before comparing the codes.
( ) $3$ rows. | The row $(3,z)$ stays out: in $R$ there is no $3$.
:::

::: domanda Restrictions on set formation
What does Russell's paradox teach about the word "set"?
( ) That infinite sets are contradictory. | Infinity plays no role in the argument.
( ) That logic has an error. | The argument is valid: what falls is the hypothesis it starts from.
(x) That a description by itself may have no corresponding set. | A property carves out of a set already given.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A table is a relation; selection, projection and join query it.
- Partial order: reflexive, antisymmetric, transitive. Some pairs may be incomparable.
- A finite ordered set always has a minimal element: removing them one at a time gives a correct line.
- A property carves a set out of another. Used without limits it leads to Russell's paradox.
:::

**Before this lesson**: [Relations, functions, classes](unit:insiemi-e-relazioni-2), [Cardinality of infinite sets](unit:insiemi-e-relazioni-3).

**After this lesson**: [The principle of induction](unit:induzione-e-ricorrenze-1), [Degrees, paths, trees](unit:grafi-e-alberi-2).

**Further reading**: B. Russell, *Introduction to Mathematical Philosophy*; R. Ramakrishnan and J. Gehrke, *Database Management Systems*.
