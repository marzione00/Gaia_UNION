---
unit: costo-degli-algoritmi-1
titolo: Order of growth
sottotitolo: What happens to the time when the data double: the question that separates programs that hold from those that stop
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
---
## The problem {#problema}

::: problema Quadratic growth of a running time
A program looks for duplicate photographs by comparing them two by two. With a hundred photos it finishes in an instant, and is delivered. A customer has a hundred thousand: after a day the program is still working. No line is wrong. What should one have asked beforehand, and why would a computer ten times faster help very little?
:::

The right question is always the same: if the data **double**, what happens to the work? The answer is a property of the algorithm, and no machine changes it.

## The idea in words {#idea}

::: idea A row, a square, a chessboard
To paint a fence twice as long twice the paint is needed. For a square lawn with twice the side **four** times the seed is needed. For a cubic room with twice the side, eight times the air. And there are jobs in which adding **a single** element doubles everything: guessing a password by trying every combination, one more binary character each time.
:::

How many times does the work grow when $n$ doubles? Two, four, eight, or a number that itself grows: it is the fingerprint of an algorithm.

The analogy has two limits.

- Paint and seed are always consumed in the same measure. An algorithm may work little on lucky data and a lot on others: we always say **which** case is counted.
- A lawn as big as an exercise book is sown with one's fingers, without thinking about it. With small data other things matter, and the simple algorithm often wins.

## The guided experiment {#esperimento}

::: previsione Machine speed and exponential cost
A program tries all the $2^n$ subsets of $n$ objects, and in an hour gets to $n=40$. With a machine **a thousand times** faster, to which $n$ does it get in an hour?
( ) $40\,000$.
( ) $400$.
( ) $80$.
(x) About $50$.
>>> esito
Every extra object doubles the work, and $2^{10}\approx1000$: a thousand times more power is worth ten more objects. With a quadratic algorithm we would get to data $\sqrt{1000}\approx32$ times larger, with a linear one a thousand.
:::

::: laboratorio crescita
{"vista":"curve","scelte":[{"nome":"the slow and the middling","curve":["log","radice","lineare","nlogn"],"n":64,"logaritmi":false},{"nome":"the fast ones arrive","curve":["lineare","nlogn","quadrato","cubo","esponenziale"],"n":16,"logaritmi":false},{"nome":"logarithmic axes","curve":["log","radice","lineare","nlogn","quadrato","cubo"],"n":1024,"logaritmi":true}]}
---
In the second case lengthen $n$ and watch who squashes the others. Move to logarithmic axes: which curves become straight lines, and what does their slope say?
:::

On logarithmic axes $n^p$ is a straight line of slope $p$: doubling $n$ is always the same step to the right, and the work rises by $p$ steps. It is the quickest way to read a measurement.

## The formalism {#formalismo}

::: definizione Cost of an algorithm
We choose a **size** $n$ of the data and an operation to count. The **worst-case cost** $T(n)$ is the maximum number of operations on an input of size $n$. The **average cost** is the average over the inputs, according to a declared probability.
:::

::: lettura Doubling
{"w":424,"h":248,"items":[{"t":"text","p":[74,22],"s":"n = 3","c":"muted","size":15},{"t":"text","p":[272,22],"s":"n = 6","c":"muted","size":15},{"t":"text","p":[16,54],"s":"n","c":"force2","size":17,"a":"start","parte":"a"},{"t":"line","p":[52,40,100,40],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[52,56,100,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[52,40,52,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[68,40,68,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[84,40,84,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[100,40,100,56],"c":"force2","w":1.6,"parte":"a"},{"t":"text","p":[110,53],"s":"3","c":"force2","size":15,"a":"start","parte":"a"},{"t":"line","p":[212,40,308,40],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[212,56,308,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[212,40,212,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[228,40,228,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[244,40,244,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[260,40,260,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[276,40,276,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[292,40,292,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[308,40,308,56],"c":"force2","w":1.6,"parte":"a"},{"t":"text","p":[318,53],"s":"6","c":"force2","size":15,"a":"start","parte":"a"},{"t":"arrow","p":[150,48,200,48],"c":"muted","w":2},{"t":"text","p":[16,94],"s":"n²","c":"force","size":17,"a":"start","parte":"q"},{"t":"line","p":[52,80,100,80],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[52,96,100,96],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[52,112,100,112],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[52,128,100,128],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[52,80,52,128],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[68,80,68,128],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[84,80,84,128],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[100,80,100,128],"c":"force","w":1.6,"parte":"q"},{"t":"text","p":[110,93],"s":"9","c":"force","size":15,"a":"start","parte":"q"},{"t":"line","p":[212,80,308,80],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,96,308,96],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,112,308,112],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,128,308,128],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,144,308,144],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,160,308,160],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,176,308,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,80,212,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[228,80,228,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[244,80,244,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[260,80,260,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[276,80,276,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[292,80,292,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[308,80,308,176],"c":"force","w":1.6,"parte":"q"},{"t":"text","p":[318,93],"s":"36","c":"force","size":15,"a":"start","parte":"q"},{"t":"arrow","p":[150,88,200,88],"c":"muted","w":2},{"t":"text","p":[16,206],"s":"2ⁿ","c":"force4","size":17,"a":"start","parte":"e"},{"t":"line","p":[52,192,116,192],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[52,208,116,208],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[52,224,116,224],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[52,192,52,224],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[68,192,68,224],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[84,192,84,224],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[100,192,100,224],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[116,192,116,224],"c":"force4","w":1.6,"parte":"e"},{"t":"text","p":[126,205],"s":"8","c":"force4","size":15,"a":"start","parte":"e"},{"t":"line","p":[212,192,372,192],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[212,202,372,202],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[212,212,372,212],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[212,222,372,222],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[212,232,372,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[212,192,212,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[222,192,222,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[232,192,232,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[242,192,242,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[252,192,252,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[262,192,262,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[272,192,272,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[282,192,282,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[292,192,292,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[302,192,302,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[312,192,312,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[322,192,322,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[332,192,332,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[342,192,342,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[352,192,352,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[362,192,362,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[372,192,372,232],"c":"force4","w":1.6,"parte":"e"},{"t":"text","p":[382,205],"s":"64","c":"force4","size":15,"a":"start","parte":"e"},{"t":"arrow","p":[150,200,200,200],"c":"muted","w":2}]}
---
$$n\to2n:\qquad\parte{a}{n\to2n}\qquad\parte{q}{n^2\to4n^2}\qquad\parte{e}{2^n\to2^n\cdot2^n}$$

[a] $n$ : a row twice as long: the work doubles
[q] $n^2$ : a square with twice the side: four times as much; $n^3$ gives eight
[e] $2^n$ : every extra element doubles it: doubling $n$ the work is **squared**
:::

**Counting the lines of a program.** Four rules are almost always enough.

- Blocks in a row: the costs **add up**, and the largest wins.
- Loops one inside the other: they **multiply**, if the number of inner rounds is always the same.
- Variable inner rounds: they are **added** one by one. $1+2+\dots+n=\tfrac{n(n+1)}2$.
- A quantity that is halved at every round: about $\log_2n$ rounds.

**Memory is counted too.** How many extra boxes are needed, beyond the data? Insertion uses a fixed number, merging $n$, the search for duplicates with a table $n$. Often memory is exchanged for time: keeping the results in order to calculate them only once. And memory runs out suddenly, while time merely gets longer.

How large can $n$ be, making a billion operations per second?

| Cost | in one second | in a thousand seconds | if $n$ doubles |
|---|---|---|---|
| $n$ | $10^9$ | $10^{12}$ | $\times2$ |
| $n\log_2n$ | $4\cdot10^7$ | $2.9\cdot10^{10}$ | little more than $\times2$ |
| $n^2$ | $31\,622$ | $10^6$ | $\times4$ |
| $n^3$ | $1000$ | $10\,000$ | $\times8$ |
| $2^n$ | $29$ | $39$ | squared |
| $n!$ | $12$ | $14$ | enormous |

The last two lines explain why certain problems remain out of reach: a thousand times more time adds ten objects, or two.

::: legge Asymptotic comparison of costs
If $\tfrac{f(n)}{g(n)}\to0$, then for every factor $c$ there exists an $n_0$ beyond which $c\,f(n)<g(n)$.
:::

It is the definition of limit. The factor $c$ includes the machine, the language, the skill of the programmer: it shifts $n_0$, and leaves the winner the same.

::: approfondimento Origins of the analysis of algorithms
Charles Babbage never saw his analytical engine finished, and already in $1864$ he wrote that, as soon as one existed, the question would become by what road to reach the result in the shortest time. In $1948$ Alan Turing, studying how to solve large systems of equations, proposed measuring the work by counting multiplications and writings, without naming any machine. In $1965$ Jack Edmonds, presenting a method for matching the nodes of a graph, noticed that he needed a word to say "good": he called so the algorithms whose work grows like a power of $n$, as opposed to those that grow exponentially. Many colleagues found the distinction strange: for small $n$ an exponential can win. Today it is one of the most important borderlines in computer science.
:::

## Worked examples {#esempi}

::: esempio Step count of three loops
How many times is the body run? (a) `for i in range(n)`, inside `for j in range(i)`. (b) `while n > 1: n = n // 2`. (c) `for i in range(1, n+1)`, inside `for j in range(i, n+1, i)`.

**(a)** $0+1+\dots+(n-1)=\tfrac{n(n-1)}2$. Doubling $n$, four times as much.

**(b)** $\lfloor\log_2n\rfloor$. Doubling $n$, one more round.

**(c)** For every $i$ the multiples up to $n$ are about $\tfrac ni$: $n(1+\tfrac12+\dots+\tfrac1n)\approx n\ln n$. Two nested loops and an almost linear cost: the look of the code can deceive.
:::

::: esempio Time of all pairwise comparisons
Comparing two photos takes a tenth of a millisecond. How long does the method by pairs last with $100$ photos and with $100\,000$? Calculating a fingerprint of the photo and looking it up in a table takes $5$ milliseconds per photo: from how many photos does it pay?

**By pairs.** $\tfrac{100\cdot99}2=4950$ comparisons: half a second. With a hundred thousand they are $5\cdot10^9$: $5\cdot10^5$ seconds, almost six days.

**With fingerprints.** Half a second for a hundred, eight minutes for a hundred thousand.

**The overtaking.** $0.1\cdot\tfrac{n(n-1)}2>5n$ when $n>101$. Precisely where the program had been tried the two methods are level: the test was made at the point that says least.
:::

The program counts the operations of four loop patterns for sizes that double, and prints by how much the work grows at every doubling.

```python The fingerprint of doubling
def halve(n):
    c = 0
    while n > 1:
        n, c = n // 2, c + 1
    return c

def multiples(n):
    return sum(1 for i in range(1, n + 1) for j in range(i, n + 1, i))

def pairs(n):
    return sum(1 for i in range(n) for j in range(i))

def triples(n):
    return sum(1 for i in range(n) for j in range(i) for k in range(j))

patterns = {"halve": halve, "multiples": multiples, "pairs": pairs, "triples": triples}
print("n".rjust(9), *(f"{n:9}" for n in (32, 64, 128, 256)), "  ratios")
for name, f in patterns.items():
    c = [f(n) for n in (32, 64, 128, 256)]
    print(name.rjust(9), *(f"{x:9}" for x in c), " ", *(round(b / a, 2) for a, b in zip(c, c[1:])))
>>> uscita
        n        32        64       128       256   ratios
    halve         5         6         7         8   1.2 1.17 1.14
multiples       119       280       645      1466   2.35 2.3 2.27
    pairs       496      2016      8128     32640   4.06 4.03 4.02
  triples      4960     41664    341376   2763520   8.4 8.19 8.1
```

The pairs quadruple, the triples go towards eight, the multiples stay a little above two, the halving goes up by one. The fingerprint is read without knowing the program.

## Common mistakes {#errori}

::: errore Cost inferred from the number of loops
Two nested loops suggest $n^2$. If the inner one makes $n$ rounds in all, because its mark always advances without going back, the cost is linear: it happens with two fingers on sorted lists.
:::

::: errore Loop hidden in a statement
`x in some_list`, `v.pop(0)`, `text + "a"` look like one step and make up to $n$. Inside a loop, the work becomes quadratic without being seen.
:::

::: errore Choice based on small data
With $n=20$ almost everything is instantaneous. A useful test doubles $n$ several times and looks at the **ratio** between the times.
:::

## Exercises {#esercizi}

::: esercizio Prediction of a time for larger data [base]
A quadratic algorithm takes $2$ seconds with $n=1000$. How long does it take with $n=10\,000$? And a cubic one? And a linear one?
>>> soluzione
**Quadratic.** Ten times the data, a hundred times the work: $200$ seconds.
---
**The others.** Cubic: $2000$ seconds, more than half an hour. Linear: $20$ seconds.
:::

::: esercizio Order of growth from measurements [base]
Three programs have these times for $n=1000,2000,4000$: $A$: $3$, $12$, $48$; $B$: $5$, $10.9$, $23.6$; $C$: $7$, $7.7$, $8.4$. What growth do they have?
>>> soluzione
**A.** Ratio $4$: quadratic.
---
**B.** Ratios $2.18$ and $2.17$: little more than two, $n\log n$. Indeed $\tfrac{2000\log_22000}{1000\log_21000}=2.2$.
---
**C.** It always increases by $0.7$: logarithmic.
:::

::: esercizio Crossover between two methods [medio]
One method costs $n^2$ steps, another $100\,n\log_2n$. From which $n$ does the second pay? If the first runs on a machine a hundred times faster, from which?
>>> soluzione
**The balance.** $n=100\log_2n$. Trying: $n=1000$ gives $997$, $n=996$ gives $996$. From about a thousand on the second pays.
---
**With the fast machine.** $\tfrac{n^2}{100}=100\,n\log_2n$, that is $n=10^4\log_2n$: $n\approx1.7\cdot10^5$, because $\log_2(1.7\cdot10^5)\approx17.4$.
---
**Reading.** The balance point moves, and is always there. Beyond a million the algorithm wins, whichever of the two machines it is.
:::

::: esercizio Cost of a loop over multiples [medio]
In loop (c) of the example, how many rounds are made with $n=10$? What does every round really count? Use the answer to say how many divisors a number up to $1000$ has on average.
>>> soluzione
**Ten.** $10+5+3+2+2+1+1+1+1+1=27$.
---
**What it counts.** Every round is a pair $i,j$ with $i$ a divisor of $j$: the total is the sum of the numbers of divisors from $1$ to $n$.
---
**The average.** For $n=1000$ the sum of the $\lfloor\tfrac{1000}i\rfloor$ is $7069$: about $7.1$ divisors each, close to $\ln1000\approx6.9$.
:::

::: esercizio Comparison of logarithms and powers [avanzato]
Prove that every power of the logarithm grows less than every power of $n$: $\tfrac{(\log_2n)^a}{n^b}\to0$ for $a,b>0$. Then find from which $n$ on $(\log_2n)^{10}<n$. What does it teach?
>>> soluzione
**The change of variable.** With $n=2^L$ the ratio is $\tfrac{L^a}{2^{bL}}$: a power of $L$ against an exponential in $L$.
---
**The limit.** Passing from $L$ to $L+1$ the ratio is multiplied by $(1+\tfrac1L)^a2^{-b}$, which tends to $2^{-b}<1$. From a certain point on it decreases like a geometric progression: it tends to $0$. $\square$
---
**The number.** $L^{10}=2^L$, that is $L=10\log_2L$. Starting from $L=60$ and repeating: $59.07$, $58.84$, $\dots$, $58.77$. Hence $n\approx2^{58.77}\approx4.9\cdot10^{17}$.
---
**What it teaches.** A limit says who wins in the end, and the end may be beyond any existing data. The comparison between growths must be accompanied by the numbers. (For tiny $n$, below about $2.1$, the inequality holds again: the last crossing is what matters.)
:::

## Did you get it? {#domande}

::: domanda Effect of a machine a hundred times faster
We move to a computer a hundred times faster. For a quadratic algorithm, in the same time we handle data
( ) a hundred times larger. | It would hold for a linear algorithm.
( ) twice as large. | Doubling the data costs only four times.
(x) ten times larger. | $(10n)^2=100\,n^2$.
:::

::: domanda Cost of two nested loops
A program has two loops one inside the other. How much does it cost?
(x) It depends on how many rounds the inner one makes in all. | It can be $n$, $n\log n$, $n^2$ or something else.
( ) $2n$. | Two loops in a row add up; nested, the rounds multiply.
( ) Always $n^2$. | It holds if the inner one always makes $n$ rounds.
:::

::: domanda Slope on logarithmic axes
On logarithmic axes the measurements of a program lie on a straight line of slope $3$. What does it mean?
(x) The time grows like $n^3$. | $\log T=3\log n+\text{constant}$.
( ) The time increases by three seconds for every element. | It would be a straight line on ordinary axes.
( ) The time is $3^n$. | An exponential on these axes bends upwards.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The cost is a number of operations as a function of the size of the data.
- Doubling $n$ reveals the growth: $\times2$, $\times4$, $\times8$, squared.
- A faster machine moves the balance, and the algorithm decides who wins.
- Rounds are counted by adding, without trusting the look of the code.
:::

**Before this lesson**: [Elementary sorts and inversions](unit:ordinamento-e-ricerca-1), [Limit of a sequence](unit:successioni-e-serie-numeriche-2).

**After this lesson**: [O, Omega, Theta](unit:costo-degli-algoritmi-2).

**Further reading**: J. Bentley, *Programming Pearls*, the chapters on performance; J. Edmonds, *Paths, Trees, and Flowers*, 1965.
