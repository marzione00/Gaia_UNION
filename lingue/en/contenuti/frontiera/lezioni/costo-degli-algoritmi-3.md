---
unit: costo-degli-algoritmi-3
titolo: Recurrences and the master theorem
sottotitolo: Does dividing pay? It depends on who works more, the top of the tree or its leaves
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Strassen's algorithm
To multiply two $2\times2$ matrices, following the definition, $8$ products of numbers are needed. In $1969$ Volker Strassen showed how to do it with $7$, adding several sums. It looks like a curiosity: one product fewer and more work around it. And yet used **recursively** it beats the school method by as much as one likes, with matrices large enough. Where does such a large gain come from, out of such a small saving?
:::

An algorithm that divides opens a tree of smaller problems. The total cost is the sum over all the levels, and it is enough to understand **which level weighs most**.

## The idea in words {#idea}

::: idea The director, the managers, the workers
A company receives a job. The director does a part and divides the rest among $a$ managers; every manager does his part and divides among $a$ assistants; and so on down to the workers. Who works most in total? If the pieces shrink fast and the subordinates are few, almost all the work is the **director's**. If the subordinates multiply faster than the pieces shrink, almost all of it is the **workers'**. In the case of a tie every level works equally.
:::

The theorem of this lesson says only this, with a formula to decide in which of the three cases we are.

The analogy has two limits.

- In a company the levels work together. Here the count is the **total** work, done by a single machine.
- Real managers receive different tasks. The theorem asks for pieces all equal, a fraction $\tfrac1b$ of the problem.

## The guided experiment {#esperimento}

::: previsione Cost of four halved subproblems
An algorithm on $n$ data makes $n$ steps and then solves **four** problems of size $\tfrac n2$. How does the cost grow?
( ) Like $n$.
( ) Like $n\log n$.
(x) Like $n^2$.
( ) Like $4^n$.
>>> esito
At level $k$ there are $4^k$ problems of $\tfrac n{2^k}$: work $4^k\cdot\tfrac n{2^k}=2^kn$, twice as much at every level. The last wins, that of the leaves, with $k=\log_2n$: $4^{\log_2n}=n^2$ leaves. With **two** halves it would have been $n\log n$, with only one $n$.
:::

::: laboratorio crescita
{"vista":"livelli","n":64,"scelte":[{"nome":"merging","a":2,"b":2,"p":1},{"nome":"the leaves win","a":4,"b":2,"p":1},{"nome":"the root wins","a":2,"b":2,"p":2},{"nome":"matrices, school","a":8,"b":2,"p":2},{"nome":"Strassen","a":7,"b":2,"p":2}]}
---
Compare the two lines about matrices: by how much does the work grow from one level to the next? Change $a$ from $8$ to $4$ with $p=2$: what happens to the bars?
:::

For matrices every level works $\tfrac84=2$ times the previous one; with Strassen $\tfrac74=1.75$. A small difference, raised to the number of levels. With $a=4$ the ratio is $1$ and all the bars are equal.

## The formalism {#formalismo}

::: definizione Division recurrence
An algorithm that on a problem of size $n$ solves $a\ge1$ of size $\tfrac nb$, with $b>1$, and works $n^p$ to divide and combine, has cost

$$T(n)=a\,T\!\left(\tfrac nb\right)+n^p,\qquad T(1)=1.$$
:::

::: lettura Who weighs most
{"w":400,"h":204,"items":[{"t":"rect","p":[10.0,44,108.0,18],"c":"force2","r":3,"parte":"k"},{"t":"rect","p":[37.0,70,54.0,18],"c":"force2","r":3,"parte":"k"},{"t":"rect","p":[50.5,96,27.0,18],"c":"force2","r":3,"parte":"k"},{"t":"rect","p":[57.2,122,13.5,18],"c":"force2","r":3,"parte":"k"},{"t":"text","p":[64,168],"s":"the root wins","c":"force2","size":14,"parte":"r"},{"t":"text","p":[64,190],"s":"a < bᵖ","c":"ax","size":15,"parte":"r"},{"t":"rect","p":[146.0,44,108.0,18],"c":"force","r":3,"parte":"k"},{"t":"rect","p":[146.0,70,108.0,18],"c":"force","r":3,"parte":"k"},{"t":"rect","p":[146.0,96,108.0,18],"c":"force","r":3,"parte":"k"},{"t":"rect","p":[146.0,122,108.0,18],"c":"force","r":3,"parte":"k"},{"t":"text","p":[200,168],"s":"a tie","c":"force","size":14,"parte":"r"},{"t":"text","p":[200,190],"s":"a = bᵖ","c":"ax","size":15,"parte":"r"},{"t":"rect","p":[329.2,44,13.5,18],"c":"force4","r":3,"parte":"k"},{"t":"rect","p":[322.5,70,27.0,18],"c":"force4","r":3,"parte":"k"},{"t":"rect","p":[309.0,96,54.0,18],"c":"force4","r":3,"parte":"k"},{"t":"rect","p":[282.0,122,108.0,18],"c":"force4","r":3,"parte":"k"},{"t":"text","p":[336,168],"s":"the leaves win","c":"force4","size":14,"parte":"r"},{"t":"text","p":[336,190],"s":"a > bᵖ","c":"ax","size":15,"parte":"r"},{"t":"text","p":[8,22],"s":"the work of every level","c":"muted","size":14,"a":"start"}]}
---
$$\parte{k}{a^k\Bigl(\frac n{b^k}\Bigr)^p}=n^p\,\parte{r}{\Bigl(\frac a{b^p}\Bigr)^k}\qquad\qquad\parte{c}{c=\log_ba}$$

[k] $k$ : the work of level $k$: $a^k$ problems, each of size $\tfrac n{b^k}$
[r] $\tfrac a{b^p}$ : the ratio between one level and the previous one: less than, equal to or greater than $1$
[c] $\log_ba$ : the exponent of the leaves: there are $a^{\log_bn}=n^{\log_ba}$ of them
:::

::: legge Master theorem
With $c=\log_ba$, the recurrence $T(n)=a\,T(\tfrac nb)+n^p$ has solution

$$T(n)=\begin{cases}\Theta(n^p)&c<p\\\Theta(n^p\log n)&c=p\\\Theta(n^c)&c>p.\end{cases}$$
:::

Two exponents are compared: $p$, the work of the top, and $c$, the number of leaves. The larger wins; on a tie all the levels count, and the logarithm appears.

| Algorithm | $a$ | $b$ | $p$ | $c$ | Cost |
|---|---|---|---|---|---|
| search by halves | $1$ | $2$ | $0$ | $0$ | $\log n$ |
| merging | $2$ | $2$ | $1$ | $1$ | $n\log n$ |
| Karatsuba's product | $3$ | $2$ | $1$ | $1.585$ | $n^{1.585}$ |
| matrices, school | $8$ | $2$ | $2$ | $3$ | $n^3$ |
| matrices, Strassen | $7$ | $2$ | $2$ | $2.807$ | $n^{2.807}$ |

**A quick check.** When the leaves win, multiplying $n$ by $b$ multiplies the cost by $a$: with Strassen's seven calls every doubling of the side costs seven times as much. When the root wins the cost is multiplied by $b^p$. It is the fingerprint of doubling, read on the recurrence even before writing the program.

**What stays out.** Pieces of different sizes, as in quicksort, and works that lie between one power and another, like $n\log n$. In those cases we go back to the tree and add the levels by hand: the theorem is a shortcut for that calculation.

::: approfondimento Volker Strassen and the presumed bound
Strassen, who worked on probability, was trying to prove that eight products are necessary. To understand the problem he reduced it to the poorest case, numbers worth only $0$ and $1$, and looked by hand for all the combinations. He found one with seven. The article he published is three pages long. Since then the exponent has gone down several times: under $2.5$ in $1981$, under $2.38$ in $1990$, and then by a few thousandths at a time, with methods that become convenient for matrices larger than any existing matrix. The known limit from below is $2$, because at least everything must be read. Between $2$ and $2.37$ nobody knows where the truth lies. In $2022$ a program that learns by playing found new recipes for small matrices, and set the research in motion again.
:::

## The proofs {#dimostrazione}

Let $n=b^m$: the levels go from $0$ to $m=\log_bn$. Level $k$ costs $n^pr^k$, with $r=\tfrac a{b^p}$. Hence

$$T(n)=n^p\,(1+r+r^2+\dots+r^m).$$

**Case $r<1$**, that is $a<b^p$, $c<p$. The sum lies between $1$ and $\tfrac1{1-r}$, which is a constant: $T(n)=\Theta(n^p)$.

**Case $r=1$**, that is $c=p$. The sum is worth $m+1=\log_bn+1$: $T(n)=\Theta(n^p\log n)$.

**Case $r>1$**, that is $c>p$. The sum is $\tfrac{r^{m+1}-1}{r-1}$, between $r^m$ and $r^m\tfrac r{r-1}$. And $n^pr^m=n^p\tfrac{a^m}{b^{pm}}=a^m=n^{\log_ba}$: $T(n)=\Theta(n^c)$. $\square$

If $n$ falls between two powers of $b$, $T(n)$ lies between the values at the two powers, which differ by a fixed factor: the growth is the same.

## Worked examples {#esempi}

::: esempio Gain for matrices of order $1024$
Two $1024\times1024$ matrices. How many products of numbers with the school method? And with Strassen all the way down? And if we stop at blocks of $64$?

**School.** $1024^3=2^{30}\approx1.07\cdot10^9$, that is $8^{10}$.

**Strassen.** $7^{10}\approx2.82\cdot10^8$: almost four times fewer.

**Half-way.** Four divisions lead to $7^4=2401$ blocks of $64$, each $64^3=262\,144$ products: $6.3\cdot10^8$. In practice it is done this way: below a certain size Strassen's eighteen sums cost more than the product saved.
:::

::: esempio Comparison of three recurrences
Three ways of solving the same problem. $A$: five problems half as large, work $n$. $B$: two problems of size $n-1$, constant work. $C$: nine problems a third as large, work $n^2$. Which do you choose?

**A.** $c=\log_25\approx2.32>1$: $\Theta(n^{2.32})$.

**B.** The pieces shrink by one: the theorem is silent, and the tree has $n$ levels that double, $\Theta(2^n)$.

**C.** $c=\log_39=2=p$: $\Theta(n^2\log n)$. $C$ wins, which at first sight looked like the one with most work.
:::

The program multiplies two matrices with Strassen's seven recipes, checks the result and counts the products. Then it adds the levels of some recurrences and compares them with the theorem.

```python Seven products
import random
from math import log

products = 0

def add(A, B, s=1):
    return [[x + s * y for x, y in zip(r, t)] for r, t in zip(A, B)]

def strassen(A, B):
    global products
    n = len(A)
    if n == 1:
        products += 1
        return [[A[0][0] * B[0][0]]]
    h = n // 2
    a, b, c, d = ([r[j : j + h] for r in A[i : i + h]] for i in (0, h) for j in (0, h))
    e, f, g, k = ([r[j : j + h] for r in B[i : i + h]] for i in (0, h) for j in (0, h))
    p1 = strassen(add(a, d), add(e, k))
    p2 = strassen(add(c, d), e)
    p3 = strassen(a, add(f, k, -1))
    p4 = strassen(d, add(g, e, -1))
    p5 = strassen(add(a, b), k)
    p6 = strassen(add(c, a, -1), add(e, f))
    p7 = strassen(add(b, d, -1), add(g, k))
    top_l = add(add(p1, p4), add(p7, p5, -1))
    bottom_r = add(add(p1, p2, -1), add(p3, p6))
    top = [x + y for x, y in zip(top_l, add(p3, p5))]
    return top + [x + y for x, y in zip(add(p2, p4), bottom_r)]

random.seed(1969)
n = 32
A, B = ([[random.randrange(-9, 10) for _ in range(n)] for _ in range(n)] for _ in range(2))
school = [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(n)] for i in range(n)]
print(strassen(A, B) == school, products, n**3)

def T(a, b, p, n):
    return 1 if n <= 1 else a * T(a, b, p, n // b) + n**p

for a, b, p in ((2, 2, 1), (4, 2, 1), (7, 2, 2), (2, 2, 2)):
    c = log(a) / log(b)
    theorem = lambda n: n**p * log(n, b) if abs(c - p) < 1e-9 else n ** max(c, p)
    print((a, b, p), *(round(T(a, b, p, 2**k) / theorem(2**k), 3) for k in (4, 8, 16, 32)))
>>> uscita
True 16807 32768
(2, 2, 1) 1.25 1.125 1.062 1.031
(4, 2, 1) 1.938 1.996 2.0 2.0
(7, 2, 2) 2.191 2.318 2.333 2.333
(2, 2, 2) 1.938 1.996 2.0 2.0
```

Every line approaches a fixed number: it is the factor that $\Theta$ hides, and the predicted growth is right.

## Common mistakes {#errori}

::: errore Division believed always advantageous
Dividing a problem into four halves with linear work gives $n^2$, like the naive method. We gain when the pieces are **fewer** than those that would be needed, or when combining costs little.
:::

::: errore Theorem applied to a unit reduction
$T(n)=2T(n-1)+1$ has $n$ levels, against the $\log n$ of a division. The theorem asks for $\tfrac nb$ with fixed $b>1$.
:::

::: errore Neglected copying cost
Copying the pieces at every call adds $n$ to the work: a search by halves that copies half the list becomes $T(\tfrac n2)+n=\Theta(n)$, and the logarithm is lost.
:::

## Exercises {#esercizi}

::: esercizio Application of the master theorem [base]
Apply the theorem to $T(n)=4T(\tfrac n2)+n^2$, $T(n)=T(\tfrac n2)+n$, $T(n)=3T(\tfrac n3)+1$.
>>> soluzione
**The first.** $c=2=p$: $\Theta(n^2\log n)$.
---
**The second.** $c=0<1$: $\Theta(n)$. Indeed $n+\tfrac n2+\tfrac n4+\dots<2n$.
---
**The third.** $c=1>0$: $\Theta(n)$. The $n$ leaves count.
:::

::: esercizio Sum of the levels of a recurrence [base]
For $T(n)=3T(\tfrac n2)+n$ with $T(1)=1$ write the work of every level with $n=8$ and the total. What fraction belongs to the leaves?
>>> soluzione
**The levels.** $8$; $3\cdot4=12$; $9\cdot2=18$; $27\cdot1=27$. Total $65$.
---
**The fraction.** $\tfrac{27}{65}\approx42\%$, and tends to $1-\tfrac1r=\tfrac13$ as $n$ grows, with $r=\tfrac32$. The rest lies in the levels just above: for the growth they count the same.
:::

::: esercizio Recurrence with a logarithmic factor [medio]
$T(n)=2T(\tfrac n2)+n\log_2n$, with $T(1)=1$. Why does the theorem not apply? Add the levels for $n=2^m$ and find the growth.
>>> soluzione
**Why.** $n\log_2n$ is different from every power $n^p$: it grows more than $n$ and less than $n^{1+\varepsilon}$.
---
**The levels.** At level $k$ there are $2^k$ pieces of $2^{m-k}$, each with work $2^{m-k}(m-k)$: $n(m-k)$ in all.
---
**The sum.** $n\bigl(m+(m-1)+\dots+1\bigr)+n=n\tfrac{m(m+1)}2+n$, hence $\Theta(n\log^2n)$.
:::

::: esercizio Block product of order three [medio]
We look for a method for matrices that divides into $3\times3$ blocks with extra work $n^2$. With how many block products, at most, would it beat Strassen? How many does the naive method use?
>>> soluzione
**The condition.** $\log_3a<\log_27\approx2.807$, that is $a<3^{2.807}\approx21.85$.
---
**The answer.** At most $21$. The naive one uses $27$.
---
**A curiosity.** The best known uses $23$, since $1976$. Nobody knows whether one can go lower, and $19$ is the proved limit from below.
:::

::: esercizio Deterministic linear-time selection [avanzato]
To choose a safe pivot we divide the row into groups of $5$, find the median of each, and take the median of those medians, calling the same method. Show that at least about $\tfrac3{10}$ of the elements lie on each side of the pivot. Deduce $T(n)\le T(\tfrac n5)+T(\tfrac{7n}{10})+dn$ and prove that $T(n)=O(n)$. What happens with groups of $3$?
>>> soluzione
**How many on each side.** Half of the $\tfrac n5$ groups have the median less than or equal to the pivot, and in each of those groups three elements are less than or equal to the median: $3\cdot\tfrac n{10}$. The same on the other side. The remaining stretch thus has at most $\tfrac{7n}{10}$ elements, neglecting rounding.
---
**The sum of the levels.** The theorem wants equal pieces, so we go back to the tree. At every level the total size is multiplied by at most $\tfrac15+\tfrac7{10}=\tfrac9{10}$. The work is at most $dn\,(1+\tfrac9{10}+\tfrac{81}{100}+\dots)=10\,dn$. $\square$
---
**With groups of three.** At most $\tfrac{2n}3$ elements remain, and $\tfrac13+\tfrac23=1$: the sum of the levels stops decreasing and the limit becomes $n\log n$. Five is the smallest odd group for which the argument works. The method dates from $1973$, and among the five authors there is Robert Floyd again.
:::

## Did you get it? {#domande}

::: domanda Dominant term of a recurrence
In $T(n)=5T(\tfrac n2)+n^2$, which part of the tree decides the growth?
( ) All the levels in the same way. | It would happen with $a=4$.
(x) The leaves: $\log_25\approx2.32>2$. | Every level works $\tfrac54$ of the previous one.
( ) The root: $n^2$ is the largest work of a single node. | The nodes at the bottom are small and very many.
:::

::: domanda Number of subproblems and exponent
Why does going from $8$ to $7$ products change the exponent?
( ) Because Strassen's sums are free. | They cost $n^2$ per level, and stay below the leaves.
(x) Because the saving is repeated at every level. | $(\tfrac78)^{\log_2n}=n^{\log_27-3}$, a power of $n$.
( ) Because the work decreases by an eighth. | An eighth less once only would leave $n^3$.
:::

::: domanda Condition for the logarithmic factor
When does a logarithm appear in the solution?
( ) Every time we divide in two. | $T(\tfrac n2)+n$ gives $\Theta(n)$, without logarithm.
(x) When every level costs the same. | Then the total is the cost of a level times their number.
( ) When the leaves are more than the root. | Then only $n^{\log_ba}$ remains.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A division opens a tree, and the cost is the sum of its levels.
- We compare $p$, the work at the top, and $\log_ba$, the exponent of the leaves.
- On a tie a logarithm appears.
- A small saving repeated at every level changes the exponent.
:::

**Before this lesson**: [O, Omega, Theta](unit:costo-degli-algoritmi-2), [Recursive design of algorithms](unit:ricorsione-3).

**After this lesson**: [Experimental measurement of performance](unit:costo-degli-algoritmi-4). Recurrences that go down by one are in [Linear recurrences](unit:induzione-e-ricorrenze-3).

**Further reading**: V. Strassen, *Gaussian Elimination is not Optimal*, 1969; T. H. Cormen and others, *Introduction to Algorithms*, the chapter on divide and conquer.
