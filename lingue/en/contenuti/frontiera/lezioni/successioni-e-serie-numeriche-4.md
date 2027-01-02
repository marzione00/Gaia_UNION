---
unit: successioni-e-serie-numeriche-4
titolo: Standard sums and the contraction theorem
sottotitolo: Mortgages, growing memories, algorithms that split, calculations that correct themselves
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Cost of a dynamic list
A list in memory takes up a fixed space. When it is full, we must take a larger one and copy everything into it. Adding a million elements one at a time, how many copies are made if each time a single place is added? And if each time the space is doubled?
:::

In the first case the copies are about five hundred billion. In the second about a million. The whole difference lies between the sum $1+2+3+\dots$ and the sum $1+2+4+8+\dots$, and it decides whether a program answers in an instant or in hours. The sequences and series of the previous lessons govern the instalment of a mortgage, the cost of an algorithm, the stopping of an iterative calculation. In each of these cases there is a single useful question: what happens in the long run, and at what speed?

## The idea in words {#idea}

::: idea In a geometric sum a single term is in command
When every term is a fixed multiple of the previous one, the whole sum is proportional to the largest term. $1+2+4+\dots+2^k$ is less than twice $2^k$. $1+\tfrac12+\tfrac14+\dots$ is twice $1$. All the rest, however long, weighs as much as that term or less.
:::

A knockout tournament with a thousand players has $500$ matches in the first round, $250$ in the second, and so on. In all they are about a thousand, twice the first round. Whoever organises it books the courts thinking of the first day.

The analogy has two limits.

- The factor must be far from $1$. With ratio $0.99$ the sum is worth a hundred times the first term.
- If the terms are all equal none is in command, and what counts is how many they are. This is the case of sorting, where every level costs the same.

## The guided experiment {#esperimento}

::: previsione Discounted sum of rewards
A program learning to play receives one point at every move, and gives every future point a weight reduced by $1\%$ for each move of waiting. What is playing forever worth to it?
( ) Infinite
( ) $99$ points
(x) $100$ points
( ) $1.01$ points
>>> esito
$1+0.99+0.99^2+\dots=\tfrac1{1-0.99}=100$. The discount factor turns an infinite future into a finite number, and sets its horizon: after about a hundred moves the rewards count for little. Reinforcement learning algorithms use precisely this series.
:::

::: laboratorio successioni
{"termine":"0.9^n","vista":"somme","da":0,"limite":10,"eps":1,"quanti":40}
---
With discount $0.9$ the sum tends to $10$. After how many terms is less than ten per cent missing? Divide $\varepsilon$ by ten: how many more terms? And by ten again?
:::

Every division by ten costs about twenty-two terms, always the same: $\tfrac{\ln10}{-\ln0.9}\approx21.9$. An error that shrinks by a fixed factor at every step is called **linear convergence**, because the number of correct digits grows in proportion to the steps. It is the pace of most iterative methods.

## The formalism {#formalismo}

::: legge Standard sums
$1+2+\dots+n=\dfrac{n(n+1)}2$; $\quad1+q+\dots+q^{n-1}=\dfrac{1-q^n}{1-q}$; $\quad1+\tfrac12+\dots+\tfrac1n\approx\ln n+0.577$.
:::

An algorithm that divides a problem of size $n$ into two halves, and spends $c\,n$ on dividing and recombining, has a tree of levels. Every level has twice the problems, each half as large.

| Calls on $\tfrac n2$ | Cost of the levels | Sum | Example |
|---|---|---|---|
| one | $n,\tfrac n2,\tfrac n4,\dots$ | about $2n$ | finding the median |
| two | $n,n,n,\dots$ | $n\log_2n$ | sorting |
| four | $n,2n,4n,\dots$ | about $2n^2$ | multiplying numbers in blocks |

In the first row the top is in command, in the third the bottom, in the second all the levels weigh the same.

::: definizione Contraction and fixed point
A function $f$ is a **contraction** if for some $q<1$ we have $|f(x)-f(y)|\le q|x-y|$ for all $x,y$. A **fixed point** is a $c$ with $f(c)=c$.
:::

::: lettura How much is missing, from what can be seen
{"w":330,"h":250,"items":[{"t":"line","p":[48.0,218,258.6,218],"c":"muted","w":1.4},{"t":"line","p":[48.0,218,48.0,22.5],"c":"muted","w":1.4},{"t":"line","p":[48.0,218,239.8,26.2],"c":"ax","w":2},{"t":"poly","pts":[[48.0,30.0],[53.2,30.1],[58.3,30.3],[63.5,30.6],[68.7,31.1],[73.8,31.8],[79.0,32.6],[84.2,33.5],[89.4,34.5],[94.5,35.7],[99.7,37.1],[104.9,38.5],[110.0,40.1],[115.2,41.9],[120.4,43.8],[125.6,45.8],[130.7,47.9],[135.9,50.2],[141.1,52.6],[146.2,55.1],[151.4,57.7],[156.6,60.5],[161.7,63.4],[166.9,66.4],[172.1,69.5],[177.2,72.7],[182.4,76.0],[187.6,79.5],[192.8,83.0],[197.9,86.7],[203.1,90.4],[208.3,94.3],[213.4,98.2],[218.6,102.2],[223.8,106.4],[229.0,110.6],[234.1,114.8],[239.3,119.2],[244.5,123.6],[249.6,128.1],[254.8,132.7]],"c":"force3","w":2.6},{"t":"poly","pts":[[236.0,218],[236.0,116.4],[149.6,116.4],[149.6,56.8],[209.2,56.8],[209.2,95.0],[171.0,95.0],[171.0,68.8],[197.2,68.8],[197.2,86.1],[179.9,86.1],[179.9,74.4],[191.6,74.4]],"c":"force","w":2},{"t":"circle","p":[186.9,79.1,5],"c":"accent"},{"t":"line","p":[186.9,79.1,186.9,218],"c":"accent","w":1.8,"dash":true,"parte":"m"},{"t":"text","p":[186.9,238],"s":"c","size":18,"i":true,"c":"accent","parte":"m"},{"t":"text","p":[240.0,238],"s":"x₀","size":16,"i":true,"c":"force","parte":"p"},{"t":"text","p":[60.0,24],"s":"y = f(x)","size":15,"i":true,"c":"force3","a":"start"},{"t":"text","p":[247.8,34.2],"s":"y = x","size":15,"i":true,"c":"ax","a":"start"},{"t":"arrow","p":[149.6,206.7,209.2,206.7],"c":"force2","w":2.6,"parte":"p"},{"t":"text","p":[143.6,211.7],"s":"one step","size":14,"c":"force2","a":"end","parte":"p"}]}
---
$$\parte{m}{|x_n-c|}\;\le\;\frac{q}{1-q}\,\parte{p}{|x_n-x_{n-1}|}$$

[m] $|x_n-c|$ : the distance from the value sought, which is unknown
[p] $|x_n-x_{n-1}|$ : the last step, which can be seen
:::

::: legge Contraction theorem
If $f$ is a contraction of $\mathbb R$, or of a closed interval into itself, it has a single fixed point $c$, and the sequence $x_{n+1}=f(x_n)$ tends to $c$ from any starting point.
:::

The theorem also guarantees robustness: an error made at one step is reduced by the following steps. The calculation corrects itself.

::: approfondimento PageRank algorithm
Google's first search engine ranked pages with a circular definition: a page is important if important pages link to it. The circle is broken with a fixed point. We imagine a visitor who with probability $0.85$ follows a link at random, and otherwise jumps to any page. The importance is the probability of finding the visitor there in the long run. The rule that updates the probabilities is a contraction with $q=0.85$ in the distance that adds the absolute values of the differences, hence the fixed point exists, is unique, and is reached from any start. The error after $k$ steps is at most $2\cdot0.85^k$: for one millionth $90$ steps are enough, for a billion pages as for ten. The random jump is there precisely to guarantee that factor less than one.
:::

## The proofs {#dimostrazione}

**The contraction theorem.** The steps shrink: $|x_{n+1}-x_n|\le q|x_n-x_{n-1}|\le\dots\le q^n|x_1-x_0|$. Between $x_n$ and $x_m$, with $m>n$, the distance is at most $|x_1-x_0|(q^n+q^{n+1}+\dots)=\tfrac{q^n}{1-q}|x_1-x_0|$, which tends to zero: the sequence is a Cauchy sequence and converges to a number $c$. Since $|f(x_n)-f(c)|\le q|x_n-c|\to0$, we have $f(c)=c$. Two fixed points $c$ and $d$ would give $|c-d|\le q|c-d|$, possible only if $c=d$. $\square$

**The instalment.** A debt $P$ with monthly rate $r$ is paid off in $n$ instalments $R$. The instalment paid after $k$ months is worth $\tfrac R{(1+r)^k}$ today. The sum of today's values must make $P$: $P=R\cdot\dfrac{1-(1+r)^{-n}}r$, hence $R=\dfrac{Pr}{1-(1+r)^{-n}}$. $\square$

## Worked examples {#esempi}

::: esempio Amortised cost of doubling
What does adding an element cost on average, if the space doubles every time it is full?

**The copies.** They happen when the elements are $1,2,4,8,\dots$ and cost as many: $1+2+4+\dots+2^k<2\cdot2^k$.

**With a million.** $1\,048\,575$ copies in all, about one per element. Now and then one addition is extremely slow, and on average it costs one copy.

**One place at a time.** $1+2+\dots+999\,999\approx 5\cdot 10^{11}$. One more place or a thousand more places give the same quadratic trend; a factor is needed, even $1.1$.
:::

::: esempio Instalment of a mortgage
$150\,000$ euros at $3\%$ a year, monthly instalments for twenty years. What is the instalment? How much interest is paid?

**The monthly rate.** $r=0.0025$, $n=240$.

**The instalment.** $\dfrac{150\,000\cdot0.0025}{1-1.0025^{-240}}\approx831.90$ euros.

**The interest.** $240\cdot831.90-150\,000\approx49\,655$ euros, a third of the debt. In the first month $375$ euros of the instalment are interest, in the last month about $2$.
:::

::: esempio Fixed point of the cosine
Pressing repeatedly the $\cos$ key of a calculator in radians, the number settles at $0.739085$. Why?

**The contraction.** After the first step we stay between $\cos1\approx0.54$ and $1$, and there the cosine brings two points closer by a factor of at most $\sin1\approx0.84$.

**The fixed point.** It is the only solution of $\cos c=c$.

**The speed.** Near $c$ the factor is $\sin c\approx0.674$: about every six steps we gain a digit.
:::

The program follows the cosine sequence and compares the true error with the guarantee calculated from the last step.

```python How much is really missing
from math import cos, sin

q = sin(1)
c = 0.7390851332151607
x = 1.0
for n in range(1, 41):
    previous, x = x, cos(x)
    if n in (5, 10, 20, 40):
        guarantee = q / (1 - q) * abs(x - previous)
        print(f"n = {n:2}  x = {x:.9f}  error {abs(x - c):.1e}  guarantee {guarantee:.1e}")
>>> uscita
n =  5  x = 0.701368774  error 3.8e-02  guarantee 4.9e-01
n = 10  x = 0.744237355  error 5.2e-03  guarantee 6.8e-02
n = 20  x = 0.739184400  error 9.9e-05  guarantee 1.3e-03
n = 40  x = 0.739085170  error 3.7e-08  guarantee 4.8e-07
```

The guarantee is cautious, about thirteen times the true error, and is calculated without knowing the result.

## Common mistakes {#errori}

::: errore Stopping based on the step size
With $q=0.99$ the error can be $99$ times the last step. The factor $\tfrac q{1-q}$ must always be taken into account.
:::

::: errore Sum of amounts at different dates
A thousand euros in ten years' time and a thousand euros today can be compared only after discounting them to the same instant.
:::

::: errore Cost inferred from the depth alone
A tree of depth $\log_2n$ can cost $2n$, $n\log_2n$ or $2n^2$. What decides is the ratio between the cost of one level and that of the previous one.
:::

## Exercises {#esercizi}

::: esercizio Present value of a perpetuity [base]
What is an income of $1000$ euros a year, forever, worth today, with a rate of $4\%$ and first payment in one year? What part of the value comes from the first fifty years?
>>> soluzione
**The series.** $\dfrac{1000}{1.04}+\dfrac{1000}{1.04^2}+\dots=\dfrac{1000}{0.04}=25\,000$ euros.
---
**The first fifty.** $25\,000\,(1-1.04^{-50})\approx21\,482$: $86\%$. The remaining eternity is worth $14\%$.
:::

::: esercizio Number of comparisons in merge sort [base]
To sort we divide the list into two halves, sort them, and merge them with at most $n$ comparisons. How many comparisons for $n=1024$? How many would a method that compares all pairs make?
>>> soluzione
**The levels.** $\log_21024=10$ levels, each at most $1024$ comparisons: $10\,240$.
---
**All the pairs.** $\tfrac{1024\cdot1023}2=523\,776$, fifty times as many.
:::

::: esercizio Linear cost of selection [medio]
An algorithm for the median examines $n$ elements, discards a quarter of them on average and starts again on the rest. How many elements does it examine in all, on average?
>>> soluzione
**The series.** $n+\tfrac34n+\left(\tfrac34\right)^2n+\dots$
---
**The sum.** $\dfrac n{1-3/4}=4n$. The cost stays proportional to $n$, without the logarithm of sorting.
---
**If it discarded one hundredth.** $100n$: still linear, with an awkward constant.
:::

::: esercizio Iteration without contraction [medio]
To solve $x^2=5$ someone proposes $x_{n+1}=\tfrac5{x_n}$. Why does it fail? How can it be repaired with a mean?
>>> soluzione
**The fault.** From $x_0=2$: $2.5$, then $2$, then $2.5$. Applied twice the function returns the starting point: no contraction.
---
**The repair.** $x_{n+1}=\tfrac12\left(x_n+\tfrac5{x_n}\right)$: $2.25$; $2.2361$; $2.236068$.
---
**Why it is so fast.** The new error is proportional to the square of the previous one. The correct digits double at every step.
:::

::: esercizio Choice of the growth factor [avanzato]
A full list goes from $m$ to $gm$ places, with $g>1$. How many copies per element are made at most, in the long run? And how much memory can stay empty? What do we choose?
>>> soluzione
**The copies.** If the last copy moved $m$ elements, the previous ones moved $\tfrac mg,\tfrac m{g^2},\dots$: in all $\dfrac m{1-1/g}=\dfrac{g}{g-1}m$. The elements are at least $m$, hence at most $\tfrac g{g-1}$ copies each.
---
**The empty memory.** Just after a copy the space is $g$ times what is used: the empty part reaches $1-\tfrac1g$.
---
**The trade-off.** $g=2$: two copies, half empty. $g=1.5$: three copies, one third empty. $g=1.125$: nine copies, one ninth empty. Languages choose different values in this range.
:::

## Did you get it? {#domande}

::: domanda Dominant term of a geometric sum
$1+3+9+\dots+3^{20}$ is about:
(x) One and a half times $3^{20}$. | $\tfrac{3^{21}-1}2\approx1.5\cdot3^{20}$.
( ) Twenty times $3^{20}$. | It would be so if the terms were all as large as the last.
( ) $3^{210}$ | That is the product of the terms, because the exponents add up.
:::

::: domanda Independence of the initial value
A method based on a contraction starts from a value very far from the solution. What happens?
( ) It may arrive at a different solution. | The fixed point of a contraction is unique.
( ) It may diverge. | The distance from the fixed point shrinks at every step.
(x) It arrives at the same solution, with a few more steps. | The additional steps grow like the logarithm of the initial distance.
:::

::: domanda Geometric growth and arithmetic growth
A list grows by a thousand places every time it is full. For a million elements the copies are about:
( ) One million | Growth by a fixed factor would be needed.
(x) Five hundred million | $1000+2000+\dots+999\,000=1000\cdot\tfrac{999\cdot1000}2$: it improves a thousandfold, and stays quadratic.
( ) A thousand | That is how many times we copy; each time all the elements are copied.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In a geometric sum the largest term is in command.
- Growing by a factor costs little on average; growing by fixed additions costs quadratically.
- A contraction has a single fixed point, and repeating it finds it from anywhere.
- The error is estimated from the last step, multiplied by $\tfrac q{1-q}$.
:::

**Before this lesson**: [Convergence tests](unit:successioni-e-serie-numeriche-3).

**After this lesson**: [The notions of limit and continuity](unit:limiti-e-continuita-1).

**Further reading**: T. H. Cormen, C. E. Leiserson, R. L. Rivest and C. Stein, *Introduction to Algorithms*, the chapters on recurrences and on amortised analysis; R. L. Graham, D. E. Knuth and O. Patashnik, *Concrete Mathematics*, chapter 2.
