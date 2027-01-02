---
unit: p-np-e-np-completezza-3
titolo: The Cook-Levin theorem
sottotitolo: A drawing made of triangles that thinks like a formula, and the first problem to which all the others reduce
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Satisfiability with three literals
A party is being organised. Every guest expresses three wishes, such as "let there be music", "no fireworks", "let us eat outdoors", and is happy if **at least one** is respected. With four guests an agreement is found by eye. With two hundred guests and sixty decisions to take, can everybody be made happy? And what does this party have to do with a group of people without quarrels, that is with a drawing of points and lines?
:::

In the [previous lesson](unit:p-np-e-np-completezza-2) a single reduction was enough, starting from a problem already NP-complete. Here we see the most famous reduction and then the starting point of the whole chain.

## The idea in words {#idea}

::: idea One witness per guest
To prove that everybody is happy it is enough to point out, for **every** guest, **one** respected wish: one witness each. The witnesses must agree with one another, because the music is either there or missing. So we draw a triangle for every guest, with the three wishes at the vertices, and draw a line between every wish and its opposite. Choosing one vertex per triangle without touching two ends of the same line **is** organising the party.
:::

The analogy has two limits.

- A real party allows half measures, such as music at low volume. A logical variable has two values.
- The organiser knows the guests and can bargain. The reduction translates **every** formula, even the most twisted, without understanding its meaning.

## The guided experiment {#esperimento}

::: previsione Unsatisfiable formula of four clauses
The four requests are $x\lor y$, $x\lor\neg y$, $\neg x\lor y$, $\neg x\lor\neg y$. In the drawing there are four groups of two nodes. How many nodes can be chosen with no two connected?
( ) Two.
(x) Three.
( ) Four.
( ) It depends on where we start.
>>> esito
With $x$ and $y$ true the first three are pleased, and three nodes are chosen. The fourth is always missing: any pair of values violates exactly one of the four requests. The drawing shows it without mentioning logic: no set of four nodes is free of edges.
:::

::: laboratorio certificati
{"vista":"riduzione","scelte":[{"nome":"three clauses","clausole":[["x","y","z"],["!x","!y","z"],["!x","y","!z"]]},{"nome":"four clauses","clausole":[["x","y","!z"],["!x","!y","z"],["x","!y","!z"],["!x","y","z"]]},{"nome":"an impossible party","clausole":[["x","y"],["x","!y"],["!x","y"],["!x","!y"]]}],"scelti":[]}
---
Choose one node per group and read the values that the choice imposes. In the third case, what blocks you every time?
:::

## The formalism {#formalismo}

From [logic](unit:logica-4) we take up the **literals**, the **clauses** and the conjunctive normal form. A formula is an "and" of clauses, every clause is an "or" of literals, and the **SAT** problem asks whether there are values that make it true.

::: definizione 3-SAT problem
It is the SAT problem restricted to the formulas in which every clause has at most **three** literals.
:::

::: legge Cook-Levin theorem
SAT is NP-complete, and so is 3-SAT.
:::

::: legge Reduction from 3-SAT to independent set
To the formula $\varphi$ with $m$ clauses we associate the graph $G_\varphi$ with one node for every literal of every clause, an edge between the nodes of the same clause and an edge between every literal and its opposite. Then

$$\varphi\text{ is satisfiable}\iff G_\varphi\text{ has an independent set of }m\text{ nodes}.$$
:::

::: lettura A computation written as a formula
{"w":440,"h":206,"items":[{"t":"text","p":[34,37],"s":"t = 0","c":"muted","size":14},{"t":"poly","pts":[[74,14],[110,14],[110,50],[74,50]],"close":true,"c":"force","w":1.8,"parte":"i"},{"t":"text","p":[92.0,37.25],"s":"A1","c":"force","size":15,"parte":"i"},{"t":"poly","pts":[[110,14],[146,14],[146,50],[110,50]],"close":true,"c":"force","w":1.8,"parte":"i"},{"t":"text","p":[128.0,37.25],"s":"0","c":"force","size":15,"parte":"i"},{"t":"poly","pts":[[146,14],[182,14],[182,50],[146,50]],"close":true,"c":"force","w":1.8,"parte":"i"},{"t":"text","p":[164.0,37.25],"s":"1","c":"force","size":15,"parte":"i"},{"t":"poly","pts":[[182,14],[218,14],[218,50],[182,50]],"close":true,"c":"force","w":1.8,"parte":"i"},{"t":"text","p":[200.0,37.25],"s":"_","c":"force","size":15,"parte":"i"},{"t":"text","p":[34,73],"s":"t = 1","c":"muted","size":14},{"t":"poly","pts":[[74,50],[110,50],[110,86],[74,86]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[92.0,73.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[110,50],[146,50],[146,86],[110,86]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[128.0,73.25],"s":"A0","c":"ax","size":15},{"t":"poly","pts":[[146,50],[182,50],[182,86],[146,86]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[164.0,73.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[182,50],[218,50],[218,86],[182,86]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[200.0,73.25],"s":"_","c":"ax","size":15},{"t":"text","p":[34,109],"s":"t = 2","c":"muted","size":14},{"t":"poly","pts":[[74,86],[110,86],[110,122],[74,122]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[92.0,109.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[110,86],[146,86],[146,122],[110,122]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[128.0,109.25],"s":"0","c":"ax","size":15},{"t":"poly","pts":[[146,86],[182,86],[182,122],[146,122]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[164.0,109.25],"s":"A1","c":"ax","size":15},{"t":"poly","pts":[[182,86],[218,86],[218,122],[182,122]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[200.0,109.25],"s":"_","c":"ax","size":15},{"t":"text","p":[34,145],"s":"t = 3","c":"muted","size":14},{"t":"poly","pts":[[74,122],[110,122],[110,158],[74,158]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[92.0,145.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[110,122],[146,122],[146,158],[110,158]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[128.0,145.25],"s":"0","c":"ax","size":15},{"t":"poly","pts":[[146,122],[182,122],[182,158],[146,158]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[164.0,145.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[182,122],[218,122],[218,158],[182,158]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[200.0,145.25],"s":"A_","c":"ax","size":15},{"t":"text","p":[34,181],"s":"t = 4","c":"muted","size":14},{"t":"poly","pts":[[74,158],[110,158],[110,194],[74,194]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[92.0,181.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[110,158],[146,158],[146,194],[110,194]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[128.0,181.25],"s":"0","c":"ax","size":15},{"t":"poly","pts":[[146,158],[182,158],[182,194],[146,194]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[164.0,181.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[182,158],[218,158],[218,194],[182,194]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[200.0,181.25],"s":"yes","c":"ax","size":15},{"t":"poly","pts":[[74,50],[182,50],[182,122],[74,122]],"close":true,"c":"force2","w":3.4,"parte":"f"},{"t":"poly","pts":[[182,158],[218,158],[218,194],[182,194]],"close":true,"c":"force3","w":3.4,"parte":"s"},{"t":"text","p":[236,38],"s":"the input and the certificate","c":"force","size":14,"a":"start","parte":"i"},{"t":"text","p":[236,82],"s":"a 2 × 3 window:","c":"force2","size":14,"a":"start","parte":"f"},{"t":"text","p":[236,102],"s":"an allowed step","c":"force2","size":14,"a":"start","parte":"f"},{"t":"text","p":[236,182],"s":"the accepting state","c":"force3","size":14,"a":"start","parte":"s"}]}
---
$$\varphi=\parte{i}{\varphi_{\text{start}}}\land\parte{f}{\varphi_{\text{windows}}}\land\parte{s}{\varphi_{\text{yes}}}\land\varphi_{\text{cells}}$$

[i] $\varphi_{\text{start}}$ : the first row contains the input and a free certificate
[f] $\varphi_{\text{windows}}$ : every window of two rows and three columns is allowed by the rules of the machine
[s] $\varphi_{\text{yes}}$ : somewhere the accepting state appears
:::

It is the idea of the theorem: the history of a computation is a **table**, and the rules of a [Turing machine](unit:macchine-di-turing-1) are local. To know whether the table is honest it is enough to look at it in small pieces, and every piece is a small formula.

::: approfondimento Independent discovery by Cook and Levin
Stephen Cook presented the theorem at a conference in May $1971$, in Shaker Heights, Ohio. Leonid Levin arrived at it in Moscow in those same years and published two pages in $1973$, with six problems in place of one; in the West the news arrived very late. The year after Cook's paper, Karp showed how contagious it was. Today the theorem is used every day **in the opposite direction** to the one it was born for: instead of saying "this problem is as hard as SAT", people translate their own problem into SAT and hand it to a specialised program. It is the subject of the [next lesson](unit:p-np-e-np-completezza-4).
:::

## The proofs {#dimostrazione}

**From the formula to the graph.** Suppose that certain values make $\varphi$ true. In every clause there is at least one true literal: choose one. They are $m$ nodes, one per group, hence with no edges inside the groups. Two opposite literals are never true together, so there are no edges between groups either.

**From the graph to the formula.** Suppose there are $m$ independent nodes. Every group contains at most one, because its nodes are all connected, and the groups are $m$: it contains **exactly** one. Make those literals true. It is possible, because there are no two opposites among them. The variables left free take any value. Every clause has a true literal. $\square$

**SAT is NP-complete, the idea.** Let $V$ be the verifier of a problem of NP, which takes at most $p(n)$ steps. In $p(n)$ steps the head visits at most $p(n)$ cells on each side: the history fits in a table with about $2\,p(n)^2$ cells. For every cell and every possible symbol (the content, or the state with the content) there is a variable: "at time $t$ cell $c$ contains $s$". We write four groups of clauses.

- **Cells**: each contains one symbol, and one only.
- **Start**: the first row has the input $x$; the cells of the certificate stay free.
- **Windows**: every block of $2\times3$ cells is among those compatible with the table of $V$. The possible blocks are a fixed number, which depends on $V$ and stays the same for every $x$.
- **Yes**: in one of the cells the accepting state appears.

The formula is written in polynomial time. If it is satisfiable, the free cells contain an accepted certificate, and the rest of the table is the computation that accepts it. If a certificate exists, the computation of $V$ provides the values. So the starting problem reduces to SAT. $\square$

**From SAT to 3-SAT.** A long clause $a_1\lor a_2\lor\dots\lor a_k$ is split with new variables:

$$\begin{gathered}(a_1\lor a_2\lor u_1)\land(\neg u_1\lor a_3\lor u_2)\\{}\land(\neg u_2\lor a_4\lor u_3)\land\dots\\{}\land(\neg u_{k-3}\lor a_{k-1}\lor a_k).\end{gathered}$$

If some $a_i$ is true, we make the $u$ before it true and those after it false. If all the $a_i$ are false, the first clause imposes $u_1$, the second $u_2$, and so on up to the last, which stays false. $\square$

## Worked examples {#esempi}

::: esempio Reduction of a given formula
$\varphi=(x\lor y\lor z)\land(\neg x\lor\neg y\lor z)$.

**The nodes.** Six: $x_1,y_1,z_1$ and $\bar x_2,\bar y_2,z_2$.

**The edges.** Three per triangle, plus $x_1\bar x_2$ and $y_1\bar y_2$: eight. Between $z_1$ and $z_2$ there is no edge, because the same literal can testify twice.

**A choice.** $\{z_1,z_2\}$ gives $z$ true, and $x$, $y$ free. $\{x_1,\bar y_2\}$ gives $x$ true, $y$ false.
:::

The program takes random formulas, turns them into graphs and asks the method of the previous lesson for the largest independent set. Alongside it tries all the values of the variables.

```python A formula solved by a graph
import random
from itertools import combinations, product

def graph(formula):
    nodes = [(k, s) for k, clause in enumerate(formula) for s in clause]
    A = [set() for _ in nodes]
    for a, b in combinations(range(len(nodes)), 2):
        if nodes[a][0] == nodes[b][0] or nodes[a][1] == -nodes[b][1]:
            A[a].add(b)
            A[b].add(a)
    return A

def independent(A):
    def search(free):
        picked = max(free, key=lambda v: len(A[v] & free), default=None)
        if picked is None or not A[picked] & free:
            return len(free)
        rest = free - {picked}
        return max(search(rest), 1 + search(rest - A[picked]))
    return search(set(range(len(A))))

def satisfiable(formula, n):
    return any(all(any(v[abs(s) - 1] == (s > 0) for s in c) for c in formula)
               for v in product((False, True), repeat=n))

random.seed(1971)
n = 3
for m in (4, 8, 12, 16):
    agree = true_ones = 0
    for _ in range(25):
        formula = [tuple(random.choice((v, -v)) for v in random.sample(range(1, n + 1), 3)) for _ in range(m)]
        from_graph = independent(graph(formula)) == m
        agree += from_graph == satisfiable(formula, n)
        true_ones += from_graph
    print(f"{m:2} clauses, {3 * m:2} nodes: {true_ones:2} true formulas out of 25, {agree} agreements")
>>> uscita
 4 clauses, 12 nodes: 25 true formulas out of 25, 25 agreements
 8 clauses, 24 nodes: 25 true formulas out of 25, 25 agreements
12 clauses, 36 nodes: 23 true formulas out of 25, 25 agreements
16 clauses, 48 nodes: 16 true formulas out of 25, 25 agreements
```

The two methods agree every time. With few clauses the formulas are always satisfiable, and as clauses are added this happens less and less often. With many variables the passage becomes abrupt, and we shall measure it in the next lesson.

## Common mistakes {#errori}

::: errore Edges between equal literals
Two nodes with the same label $z$ in different groups must be left **without** an edge: they can testify together. The edges between groups join only a literal to its opposite.
:::

::: errore Difference between 2-SAT and 3-SAT
With two literals per clause the problem is in P. $a\lor b$ means "if $a$ is false then $b$", that is two arrows, and the formula is satisfiable when no variable reaches its opposite and comes back: a visit of the graph. The third literal changes everything.
:::

::: errore Clause splitting without auxiliary variables
$(a\lor b\lor c\lor d)$ differs from $(a\lor b)\land(c\lor d)$: with $a$ true and the rest false the first is true and the second is false. We need the variable $u$ that carries the promise from one piece to the other.
:::

## Exercises {#esercizi}

::: esercizio Size of the graph of a formula [base]
For $(x\lor y\lor\neg z)\land(\neg x\lor y\lor z)\land(x\lor\neg y\lor z)$ how many nodes and how many edges does the graph have? Find three independent nodes.
>>> soluzione
**The nodes.** $3\cdot3=9$.
---
**The edges.** In the triangles $9$. Between groups: $x$ appears twice positive and once negated, so $2$; the same for $y$ and for $z$. In all $9+6=15$.
---
**Three nodes.** $x$ in the first, $y$ in the second, $x$ in the third: with $x$ and $y$ true the clauses are satisfied.
:::

::: esercizio Clauses with five literals [base]
Rewrite $(a\lor b\lor c\lor d\lor e)$ as clauses with three literals. Check the case in which only $d$ is true.
>>> soluzione
**The clauses.** $(a\lor b\lor u)\land(\neg u\lor c\lor v)\land(\neg v\lor d\lor e)$.
---
**Only $d$ true.** $u$ true satisfies the first, $v$ true the second, $d$ the third.
:::

::: esercizio Colouring expressed as a formula [medio]
Reduce "can this graph be coloured with three colours?" to SAT. How many variables and how many clauses are needed for $n$ nodes and $m$ edges?
>>> soluzione
**The variables.** $c_{v,k}$: node $v$ has colour $k$. They are $3n$.
---
**One colour per node.** $(c_{v,1}\lor c_{v,2}\lor c_{v,3})$: $n$ clauses. If a node has two, we keep either one.
---
**Different neighbours.** For every edge $vw$ and colour $k$: $(\neg c_{v,k}\lor\neg c_{w,k})$. They are $3m$, in all $n+3m$ clauses.
:::

::: esercizio Integer programming [medio]
**Integer programming**: are there integers that satisfy a system of linear inequalities? Reduce 3-SAT to this problem.
>>> soluzione
**The unknowns.** For every variable an integer with $0\le x\le1$: $1$ means true.
---
**The clauses.** $\neg x$ becomes $1-x$, and every clause asks for a sum of at least $1$. For example $x\lor\neg y\lor z$ becomes $x+(1-y)+z\ge1$.
---
**The double arrow.** The sum is at least $1$ when at least one term equals $1$, that is when a literal is true. With real numbers in place of integers the system is solved quickly: it is the obligation to be integers that makes it hard.
:::

::: esercizio Gadget for the disjunction [avanzato]
A graph has a base triangle with the colours T (true), F (false), N. The "or" piece for $a$, $b$ has three new nodes $p,q,r$ connected to one another, with the edges $ap$ and $bq$. The nodes $a$, $b$ are T or F. Prove that $r$ can be coloured T when at least one of $a$ and $b$ is T, and is forced to F when both are F.
>>> soluzione
**Both F.** $p$ and $q$ differ from F, and from each other: they take T and N. F is left for $r$.
---
**At least one T.** If $a$ is T, we colour $p$ with F and $q$ with N, allowed whatever $b$ is. T is left for $r$.
---
**What it is for.** Putting two pieces in a row we obtain the "or" of three literals. Connecting the output to F and to N we force it to be T. So 3-SAT reduces to colouring with three colours, which is NP-complete. $\square$
:::

## Did you get it? {#domande}

::: domanda Function of the triangles in the reduction
What is the edge between two literals of the same clause for?
( ) To prevent both from being true. | They may be; the graph chooses one as witness.
( ) To remember the order of the literals. | The order makes no difference.
(x) To make every clause give at most one node. | So $m$ nodes force all the clauses to be covered.
:::

::: domanda Certificate in the Cook-Levin table
In the proof of Cook and Levin, where does the search for the certificate hide?
( ) In the number of steps $p(n)$. | It is a measure fixed beforehand.
( ) In the $2\times3$ windows. | Those check that every step follows the rules.
(x) In the cells of the first row left free. | Satisfying the formula means filling them in well.
:::

::: domanda Reduction to SAT
A colleague reduces her timetable problem to SAT in polynomial time. What has she proved?
(x) That timetables can be handed to a program for SAT. | It is the most common practical use.
( ) That SAT is easy. | From timetables nothing is learned about SAT.
( ) That the timetable problem is NP-hard. | The arrow goes the wrong way.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- 3-SAT asks whether all the clauses can be pleased, each with one of its three literals.
- One group of nodes per clause and an edge between every literal and its opposite turn the formula into a graph.
- Every polynomial computation is written as a table, and the table as a formula: this is why SAT is the first NP-complete problem.
- With two literals per clause the problem is easy, with three it is as hard as all of NP.
:::

**Before this lesson**: [Polynomial reductions](unit:p-np-e-np-completezza-2), [Circuits, constraints and satisfiability](unit:logica-4), [Definition of a Turing machine](unit:macchine-di-turing-1).

**After this lesson**: [Strategies for intractable problems](unit:p-np-e-np-completezza-4).

**Further reading**: S. A. Cook, *The Complexity of Theorem-Proving Procedures*, 1971; L. A. Levin, *Universal Search Problems*, 1973.
