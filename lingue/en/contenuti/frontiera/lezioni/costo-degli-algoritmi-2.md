---
unit: costo-degli-algoritmi-2
titolo: O, Omega, Theta
sottotitolo: Saying how much a cost grows leaving out what depends on the machine, and without leaving out too much
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Cost of a growing list
A list in Python grows by one element at a time with `append`. Memory comes in blocks: when the block is full a larger one must be taken and **everything copied**. With a million elements, a single addition can cost a million copies. And yet the manuals say that `append` has constant cost. Who is right?
:::

Both are right, and to understand it a precise language is needed. "Constant cost", "linear cost", "at most", "at least", "on average over the operations" are different statements, and confusing them leads to wrong choices.

## The idea in words {#idea}

::: idea The map and the scale
To say that a city is far one can answer "three hours", and the number depends on the vehicle. Or "farther than Bologna and nearer than Naples": it is less precise and holds for everybody. The $O$ notation does the second thing with costs. It takes a few known growths, $\log n$, $n$, $n\log n$, $n^2$, and says between which ours falls, up to a factor.
:::

Three letters, three sentences. $O$: "it grows **at most** like". $\Omega$: "it grows **at least** like". $\Theta$: "it grows **just** like", both together.

The analogy has two limits.

- Between Bologna and Naples there are also Florence and Rome. Between $n$ and $n^2$ there are infinitely many growths, and at times one must be invented.
- The position of a city is fixed. A growth is judged **from a certain $n$ on**: before, anything can happen.

## The guided experiment {#esperimento}

::: previsione Total number of copies
A list starts with one place and **doubles** every time it is full. Adding $1025$ elements, how many copies are made in all?
( ) About half a million.
( ) About $10\,000$.
(x) $2047$.
( ) $11$.
>>> esito
We copy when the list has $1,2,4,\dots,1024$ elements: the sum is $2^{11}-1=2047$. Divided by $1025$ additions they make about two copies each. The last costs $1024$ on its own, and those to come, up to $2048$, are free.
:::

::: laboratorio crescita
{"vista":"lista","scelte":[{"nome":"doubles","quanti":65,"crescita":"doppio"},{"nome":"eight more places","quanti":65,"crescita":8},{"nome":"one more place","quanti":65,"crescita":1}]}
---
Look at the line of the average cost per addition in the three cases. In which does it stop? Lengthen the list: what happens with eight more places at a time?
:::

With doubling the average cost stays under $3$ for ever. Adding a **fixed** number of places the copies form a regular staircase and the average grows without limit: eight places instead of one divide it by eight, and the growth stays the same.

## The formalism {#formalismo}

::: definizione O, Omega, Theta
Let $f,g$ be positive functions. We write $f=O(g)$ if there exist $c>0$ and $n_0$ with $f(n)\le c\,g(n)$ for every $n\ge n_0$. We write $f=\Omega(g)$ if there exist $c>0$ and $n_0$ with $f(n)\ge c\,g(n)$ for every $n\ge n_0$. We write $f=\Theta(g)$ if both hold.
:::

::: lettura Between two multiples of the same curve
{"w":400,"h":220,"items":[{"t":"line","p":[40,190,348,190],"c":"muted","w":1.6},{"t":"line","p":[40,190,40,26],"c":"muted","w":1.6},{"t":"poly","pts":[[40.0,190.0],[43.0,190.0],[46.0,189.9],[49.0,189.9],[52.0,189.8],[55.0,189.6],[58.0,189.5],[61.0,189.3],[64.0,189.1],[67.0,188.8],[70.0,188.6],[73.0,188.3],[76.0,188.0],[79.0,187.6],[82.0,187.2],[85.0,186.8],[88.0,186.4],[91.0,185.9],[94.0,185.4],[97.0,184.9],[100.0,184.3],[103.0,183.7],[106.0,183.1],[109.0,182.5],[112.0,181.8],[115.0,181.1],[118.0,180.4],[121.0,179.6],[124.0,178.9],[127.0,178.0],[130.0,177.2],[133.0,176.3],[136.0,175.4],[139.0,174.5],[142.0,173.6],[145.0,172.6],[148.0,171.6],[151.0,170.5],[154.0,169.5],[157.0,168.4],[160.0,167.2],[163.0,166.1],[166.0,164.9],[169.0,163.7],[172.0,162.5],[175.0,161.2],[178.0,159.9],[181.0,158.6],[184.0,157.2],[187.0,155.9],[190.0,154.4],[193.0,153.0],[196.0,151.5],[199.0,150.1],[202.0,148.5],[205.0,147.0],[208.0,145.4],[211.0,143.8],[214.0,142.2],[217.0,140.5],[220.0,138.8],[223.0,137.1],[226.0,135.3],[229.0,133.6],[232.0,131.8],[235.0,129.9],[238.0,128.1],[241.0,126.2],[244.0,124.2],[247.0,122.3],[250.0,120.3],[253.0,118.3],[256.0,116.3],[259.0,114.2],[262.0,112.1],[265.0,110.0],[268.0,107.9],[271.0,105.7],[274.0,103.5],[277.0,101.3],[280.0,99.0],[283.0,96.7],[286.0,94.4],[289.0,92.0],[292.0,89.7],[295.0,87.3],[298.0,84.8],[301.0,82.4],[304.0,79.9],[307.0,77.4],[310.0,74.8],[313.0,72.2],[316.0,69.6],[319.0,67.0],[322.0,64.4],[325.0,61.7],[328.0,58.9],[331.0,56.2],[334.0,53.4],[337.0,50.6],[340.0,47.8]],"c":"force4","w":2.2,"parte":"a"},{"t":"poly","pts":[[40.0,190.0],[43.0,190.0],[46.0,190.0],[49.0,189.9],[52.0,189.9],[55.0,189.8],[58.0,189.7],[61.0,189.7],[64.0,189.5],[67.0,189.4],[70.0,189.3],[73.0,189.1],[76.0,189.0],[79.0,188.8],[82.0,188.6],[85.0,188.4],[88.0,188.2],[91.0,187.9],[94.0,187.7],[97.0,187.4],[100.0,187.2],[103.0,186.9],[106.0,186.6],[109.0,186.2],[112.0,185.9],[115.0,185.6],[118.0,185.2],[121.0,184.8],[124.0,184.4],[127.0,184.0],[130.0,183.6],[133.0,183.2],[136.0,182.7],[139.0,182.3],[142.0,181.8],[145.0,181.3],[148.0,180.8],[151.0,180.3],[154.0,179.7],[157.0,179.2],[160.0,178.6],[163.0,178.0],[166.0,177.5],[169.0,176.9],[172.0,176.2],[175.0,175.6],[178.0,175.0],[181.0,174.3],[184.0,173.6],[187.0,172.9],[190.0,172.2],[193.0,171.5],[196.0,170.8],[199.0,170.0],[202.0,169.3],[205.0,168.5],[208.0,167.7],[211.0,166.9],[214.0,166.1],[217.0,165.3],[220.0,164.4],[223.0,163.5],[226.0,162.7],[229.0,161.8],[232.0,160.9],[235.0,160.0],[238.0,159.0],[241.0,158.1],[244.0,157.1],[247.0,156.1],[250.0,155.2],[253.0,154.2],[256.0,153.1],[259.0,152.1],[262.0,151.1],[265.0,150.0],[268.0,148.9],[271.0,147.8],[274.0,146.7],[277.0,145.6],[280.0,144.5],[283.0,143.4],[286.0,142.2],[289.0,141.0],[292.0,139.8],[295.0,138.6],[298.0,137.4],[301.0,136.2],[304.0,134.9],[307.0,133.7],[310.0,132.4],[313.0,131.1],[316.0,129.8],[319.0,128.5],[322.0,127.2],[325.0,125.8],[328.0,124.5],[331.0,123.1],[334.0,121.7],[337.0,120.3],[340.0,118.9]],"c":"force3","w":2.2,"parte":"b"},{"t":"poly","pts":[[40.0,152.1],[43.0,154.6],[46.0,156.9],[49.0,159.0],[52.0,160.8],[55.0,162.4],[58.0,163.9],[61.0,165.2],[64.0,166.5],[67.0,167.6],[70.0,168.8],[73.0,170.0],[76.0,171.2],[79.0,172.4],[82.0,173.6],[85.0,174.8],[88.0,176.1],[91.0,177.2],[94.0,178.4],[97.0,179.4],[100.0,180.3],[103.0,181.0],[106.0,181.5],[109.0,181.8],[112.0,181.8],[115.0,181.6],[118.0,181.1],[121.0,180.3],[124.0,179.3],[127.0,178.0],[130.0,176.6],[133.0,175.1],[136.0,173.5],[139.0,172.0],[142.0,170.5],[145.0,169.1],[148.0,167.9],[151.0,166.9],[154.0,166.2],[157.0,165.8],[160.0,165.7],[163.0,165.8],[166.0,166.3],[169.0,167.0],[172.0,167.9],[175.0,168.9],[178.0,169.9],[181.0,170.9],[184.0,171.7],[187.0,172.4],[190.0,172.8],[193.0,172.6],[196.0,172.0],[199.0,171.0],[202.0,169.6],[205.0,167.7],[208.0,165.4],[211.0,162.9],[214.0,160.0],[217.0,157.0],[220.0,153.9],[223.0,150.8],[226.0,147.7],[229.0,144.9],[232.0,142.2],[235.0,139.9],[238.0,137.9],[241.0,136.3],[244.0,135.0],[247.0,134.2],[250.0,133.7],[253.0,133.6],[256.0,133.7],[259.0,134.1],[262.0,134.6],[265.0,135.1],[268.0,135.6],[271.0,136.0],[274.0,136.2],[277.0,136.0],[280.0,135.6],[283.0,134.8],[286.0,133.5],[289.0,131.8],[292.0,129.7],[295.0,127.1],[298.0,124.2],[301.0,121.0],[304.0,117.5],[307.0,113.8],[310.0,110.1],[313.0,106.4],[316.0,102.7],[319.0,99.3],[322.0,96.0],[325.0,93.1],[328.0,90.5],[331.0,88.3],[334.0,86.5],[337.0,85.1],[340.0,84.1]],"c":"force2","w":3,"parte":"f"},{"t":"line","p":[207.99999999999997,190,207.99999999999997,92.04],"c":"muted","w":1.6,"dash":true,"parte":"n"},{"t":"text","p":[207.99999999999997,209],"s":"n₀","c":"force","size":15,"parte":"n"},{"t":"text","p":[344,209],"s":"n","c":"muted","size":15},{"t":"text","p":[348,51.79999999999998],"s":"c₂ g","c":"force4","size":15,"a":"start","parte":"a"},{"t":"text","p":[348,88.07852915362548],"s":"f","c":"force2","size":17,"a":"start","parte":"f"},{"t":"text","p":[348,126.89999999999999],"s":"c₁ g","c":"force3","size":15,"a":"start","parte":"b"}]}
---
$$\parte{b}{c_1\,g(n)}\;\le\;\parte{f}{f(n)}\;\le\;\parte{a}{c_2\,g(n)}\qquad\text{for every}\ \parte{n}{n\ge n_0}$$

[f] $f$ : the true cost, with all its irregularities
[a] $c_2\,g$ : the ceiling: it is the $O$ half of the statement
[b] $c_1\,g$ : the floor: it is the $\Omega$ half
[n] $n_0$ : before here the band may be broken, and nobody minds
:::

The sign $=$ is a historical habit: $O(g)$ is a **set** of functions, and $f=O(g)$ means that $f$ belongs to it. So $n=O(n^2)$ is true, and written the other way round is meaningless.

**Practical rules.** If $\tfrac{f}{g}$ tends to a finite positive number, $f=\Theta(g)$; if it tends to $0$, $f=O(g)$ without being $\Theta$. In a sum the largest term remains: $3n^2+50n+7=\Theta(n^2)$. The base of logarithms disappears, because $\log_an=\tfrac{\log_bn}{\log_ba}$. In **exponents** the base matters: $4^n=(2^n)^2$ is another growth.

**What we are talking about.** The three letters apply to a **function**, and first we must say which. Insertion costs $\Theta(n^2)$ in the worst case, $\Theta(n)$ in the best. The sentence "it is $O(n^2)$" said of the whole algorithm is true, and keeps silent about the rest.

::: definizione Amortised cost
A structure has **amortised cost** at most $c$ if every sequence of $m$ operations, starting from the empty structure, costs at most $c\,m$ in all. No probability is involved: it holds for **every** sequence.
:::

Now the initial problem has an answer: `append` costs $\Theta(n)$ in the worst case, and amortised $O(1)$. Whoever writes a million lines in a file can rely on the second; whoever controls the brakes of a car must look at the first.

::: approfondimento Origin of big O notation
The $O$ was born in $1894$ in a book on number theory by Paul Bachmann, to say how large an error can be, and was made popular by Edmund Landau. For eighty years it stayed with the mathematicians. When computer scientists took it, they began to use it for everything, even to say "at least". In $1976$ Donald Knuth, tired of the confusion, wrote a short letter to a journal with a playful title, in which he proposed $\Omega$ for limits from below and $\Theta$ for exact ones. He had searched old texts for whoever had already used those symbols, and had asked the opinion of many colleagues by post. The proposal concluded that, failing objections, journals should adopt it. So it went, and in conversation $O$ goes on being used even where $\Theta$ is meant.
:::

## The proofs {#dimostrazione}

**Doubling costs little.** For $m$ additions the copies take place when the list has $1,2,4,\dots,2^k$ elements, with $2^k<m$. The sum is $2^{k+1}-1<2m$. With the $m$ writings the total is less than $3m$: amortised cost at most $3$. $\square$

**The same, with a piggy bank.** Every addition pays $3$ coins: one for writing, two set aside. When the list goes from $2^k$ to $2^{k+1}$ places, the last $2^{k-1}$ to arrive have two coins each: $2^k$, enough to copy them all. The piggy bank never goes below zero, so the true cost never exceeds what was paid. $\square$

**A fixed increase is quadratic.** With $d$ more places each time, the copies are $d'+(d'+d)+(d'+2d)+\dots$, about $\tfrac md$ terms up to $m$: the sum is about $\tfrac{m^2}{2d}$. Hence $\Theta(m)$ per addition, whatever $d$ is. $\square$

## Worked examples {#esempi}

::: esempio Proof with the constants
Prove from the definition that $3n^2+50n+7=\Theta(n^2)$.

**The floor.** $3n^2+50n+7\ge3n^2$ for every $n\ge1$: $c_1=3$.

**The ceiling.** For $n\ge1$ we have $50n\le50n^2$ and $7\le7n^2$: $c_2=60$, $n_0=1$.

**A narrower band.** $c_2=4$ requires $50n+7\le n^2$, true from $n_0=51$. A lower ceiling, a more distant $n_0$. For the definition finding one is enough.
:::

::: esempio Amortised cost of a binary counter
A counter of $k$ bits starts from zero and increases by one $m$ times. An increase can change up to $k$ bits. How many does it change on average?

**Column by column.** Bit $0$ changes every time, bit $1$ once in two, bit $j$ once every $2^j$.

**The sum.** $\sum_j\lfloor\tfrac m{2^j}\rfloor<m(1+\tfrac12+\tfrac14+\dots)=2m$.

**The conclusion.** Worst case $\Theta(k)$, amortised less than $2$. The long changes, as from $01111$ to $10000$, are as rare as they are expensive.
:::

The program counts the copies of a list that grows in four ways, then asks Python when the block of memory of one of its lists really changes.

```python What adding costs
import sys

def copies(m, widen):
    slots = 1
    total = 0
    for n in range(m):
        if n == slots:
            total += n
            slots = widen(slots)
    return total

ways = {
    "double": lambda p: 2 * p,
    "one eighth more": lambda p: p + p // 8 + 6,
    "+1000": lambda p: p + 1000,
    "+1": lambda p: p + 1,
}
print("copies per addition")
for name, f in ways.items():
    print(f"{name:17}", *(f"{copies(m, f) / m:10.2f}" for m in (1_000, 10_000, 100_000)))

v, last, changes = [], 0, 0
for k in range(100_000):
    v.append(k)
    if sys.getsizeof(v) != last:
        last, changes = sys.getsizeof(v), changes + 1
print("block changes in a Python list:", changes)
>>> uscita
copies per addition
double                  1.02       1.64       1.31
one eighth more         7.05       7.81       8.46
+1000                   0.00       4.50      49.50
+1                    499.50    4999.50   49999.50
block changes in a Python list: 66
```

Widening by an eighth costs more copies than doubling, and the average stops all the same: what matters is that the increase is **in proportion**. Python does so, and over a hundred thousand additions it changes block a few dozen times.

## Common mistakes {#errori}

::: errore Upper bound used as an exact estimate
"This method is $O(n^3)$, that one is $O(n^2)$, so the second is faster": the first could cost $n$, and the sentence would be true. To compare we need $\Theta$, or a limit from below on the first.
:::

::: errore Big O tied to the worst case
$O$ and $\Omega$ are relations between functions. The worst case, the average and the best are three functions, and of each all three letters can be said.
:::

::: errore Constant neglected when it matters
Two $\Theta(n)$ methods can differ by a thousand times. The notation serves to choose between different growths; for equal growth we measure.
:::

## Exercises {#esercizi}

::: esercizio Check of four relations [base]
Decide: (a) $5n+3=O(n^2)$; (b) $n^2=O(5n+3)$; (c) $\log_2n=\Theta(\log_{10}n)$; (d) $2^{n+1}=O(2^n)$; (e) $2^{2n}=O(2^n)$.
>>> soluzione
**True.** (a), (c) with factor $\log_210\approx3.32$, (d) with factor $2$.
---
**False.** (b): $\tfrac{n^2}{5n+3}$ grows without limit. (e): $\tfrac{2^{2n}}{2^n}=2^n$, no constant contains it.
:::

::: esercizio Simplification with Theta [base]
Write with $\Theta$, in the simplest way: $7n\log_2n+n^2$; $\tfrac{n(n-1)}2$; $3\sqrt n+\log_2n$; $\log_2(n^5)$; $n+n\,(1+\tfrac12+\dots+\tfrac1n)$.
>>> soluzione
**The first.** $\Theta(n^2)$; $\Theta(n^2)$; $\Theta(\sqrt n)$.
---
**The others.** $5\log_2n=\Theta(\log n)$; the harmonic sum is $\Theta(\log n)$, hence $\Theta(n\log n)$.
:::

::: esercizio Cost for a generic growth factor [medio]
A list widens each time by a factor $\varphi>1$. Show that the copies per addition are at most about $\tfrac{\varphi}{\varphi-1}$ right after a copy. How much is it for $\varphi=2$, $1.5$, $1.125$? How much memory stays empty, at most?
>>> soluzione
**The sum.** The copies are $m+\tfrac m\varphi+\tfrac m{\varphi^2}+\dots\le m\,\tfrac1{1-1/\varphi}=m\,\tfrac\varphi{\varphi-1}$, where $m$ are the elements of the last copy.
---
**The values.** $2$; $3$; $9$.
---
**The space.** Just widened, the list uses $\tfrac1\varphi$ of the places: the fraction $1-\tfrac1\varphi$ stays empty, that is $50\%$, $33\%$, $11\%$. Fewer copies or less waste: one chooses.
:::

::: esercizio Thrashing in resizing [medio]
A list doubles when it is full and is halved as soon as it is half full. Find a sequence of additions and removals that costs $\Theta(n)$ **every** time. Why does halving when it is a quarter full solve it?
>>> soluzione
**The sequence.** With $n=2^k$ full places, add one: it doubles, $n$ copies. Remove one: it is half full, it is halved, $n$ copies. Add, remove, and so on.
---
**The remedy.** After a change the list is half full. To fill it $\tfrac n2$ more are needed, with $n$ the number of places; to go down to a quarter, $\tfrac n4$ fewer.
---
**The cost.** Every change is preceded by at least $\tfrac n4$ operations and copies at most $n$ elements: four coins per operation are enough. Amortised $O(1)$.
:::

::: esercizio Incomparable functions [avanzato]
Find two increasing positive functions $f,g$ for which $f=O(g)$ and $g=O(f)$ are both false. Then prove that $\log_2n!=\Theta(n\log n)$ without Stirling's formula.
>>> soluzione
**Two staggered staircases.** Build two staircases that in turn stay still while the other explodes. $f$ is constant on the odd-numbered intervals and $g$ on the even-numbered ones; when it moves, each rises to $n$ times the value of the other. For example $f(n)=k!$ with $k$ the largest even number $\le n$, $g(n)=k!$ with $k$ the largest odd number $\le n$.
---
**The check.** For $n$ even $\tfrac fg=\tfrac{n!}{(n-1)!}=n$, for $n$ odd $\tfrac gf=n$: no constant contains either ratio. $\square$
---
**The factorial.** Ceiling: $n!\le n^n$, hence $\log_2n!\le n\log_2n$. Floor: at least $\tfrac n2$ factors are $\ge\tfrac n2$, hence $\log_2n!\ge\tfrac n2\log_2\tfrac n2=\tfrac n2(\log_2n-1)\ge\tfrac n4\log_2n$ for $n\ge4$. $\square$
:::

## Did you get it? {#domande}

::: domanda Interpretation of an upper bound
An algorithm has cost $O(n^2)$ in the worst case. Which sentence is guaranteed?
( ) Doubling $n$ the time quadruples. | It could grow less: $O$ is a ceiling.
( ) On some input it makes at least $n^2$ operations. | It would be a statement with $\Omega$.
(x) For $n$ large enough no input costs more than $c\,n^2$. | With a certain constant $c$, the same for all.
:::

::: domanda Average cost and amortised cost
How does amortised cost differ from average cost on random data?
(x) It holds for every sequence of operations, without hypotheses about chance. | It is a guaranteed total, divided by the number of operations.
( ) It ensures that every operation is fast. | A single operation can cost a great deal.
( ) It is always smaller. | The two quantities answer different questions.
:::

::: domanda Change of base and growth
Which change of base changes the growth?
( ) From $\log_2n$ to $\log_{10}n$. | They differ by the factor $3.32$.
( ) From $n\log_2n$ to $n\ln n$. | Here too there is only a factor.
(x) From $2^n$ to $10^n$. | The ratio is $5^n$, which grows without limit.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $O$ is a ceiling, $\Omega$ a floor, $\Theta$ both: up to a factor, from a certain $n$ on.
- First we say which cost we are describing, then we use the letter.
- Widening in proportion makes the amortised cost of an addition $O(1)$.
- Amortised cost is a guaranteed total; a single operation can be expensive.
:::

**Before this lesson**: [Order of growth](unit:costo-degli-algoritmi-1), [Arrays, lists, stacks and queues](unit:strutture-dati-1).

**After this lesson**: [Recurrences and the master theorem](unit:costo-degli-algoritmi-3).

**Further reading**: D. E. Knuth, *Big Omicron and Big Omega and Big Theta*, 1976; T. H. Cormen and others, *Introduction to Algorithms*, the chapters on the growth of functions and on amortised analysis.
