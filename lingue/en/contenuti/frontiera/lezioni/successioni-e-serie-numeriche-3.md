---
unit: successioni-e-serie-numeriche-3
titolo: Convergence tests
sottotitolo: Four tests to be done in the right order, and an estimate of what is left out
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Stopping criterion for a series
A program calculates $e$ by adding $1+1+\tfrac12+\tfrac16+\tfrac1{24}+\dots$ After how many terms can it stop, with the guarantee of having ten correct digits? The same question, for $1+\tfrac14+\tfrac19+\tfrac1{16}+\dots$, has a very different answer. Why?
:::

For almost no series can we write the exact sum. What is needed in practice are two pieces of information: whether the sum exists, and how large the error is when stopping at term $n$. Both are obtained by comparing the series with one that is already known. The two reference series are the geometric one and that of the reciprocals of powers.

## The idea in words {#idea}

::: idea Measuring up against someone known
If every term lies below the corresponding one of a series that converges, the sum lies below too, and converges. If it lies above that of a series that diverges, it diverges. What counts are the terms from some point on, and the constants in front do not matter: what counts is the **speed** at which they fall.
:::

To find out how an unknown car behaves on the motorway we place it in line with a known one. If it stays behind one that stops, it stops. If it stays ahead of one that travels forever, it travels forever. If it stays behind one that travels forever, the comparison is silent.

The analogy has two limits.

- It holds for positive terms. With alternating signs the terms offset one another, and a sum can settle even if the series of absolute values runs away.
- The comparison car must be chosen well. A wrong choice leaves us without an answer, and it is a defect of the comparison, which must be redone.

## The guided experiment {#esperimento}

::: previsione Speed of convergence of three series
Which of these sums, stopped after ten terms, is closest to its final value?
( ) $\sum\tfrac1{n^2}$
( ) $\sum\tfrac1{2^n}$
(x) $\sum\tfrac1{n!}$
( ) They are about equal.
>>> esito
For $\tfrac1{n^2}$ about $0.095$ is still missing. For $\tfrac1{2^n}$ $0.001$ is missing. For $\tfrac1{n!}$ three hundred-millionths are missing. The factorial beats every power and every exponential: dividing each time by a larger number makes the terms collapse.
:::

::: laboratorio successioni
{"termine":"(-1)^(n+1)/n","vista":"somme","limite":0.6931,"eps":0.05,"quanti":40,"scelte":[{"nome":"(−1)ⁿ⁺¹/n","termine":"(-1)^(n+1)/n","limite":0.6931},{"nome":"1/(n·2ⁿ)","termine":"1/(n*2^n)","limite":0.6931},{"nome":"1/√n","termine":"1/sqrt(n)","limite":null}]}
---
The first two series have the same sum, $\ln2$. How many terms does each need to stay within $0.05$? And within $0.001$? The third has terms that tend to zero: look at what its sums do.
:::

The first oscillates around the limit, and the error is always smaller than the first neglected term. The second arrives at once. For the same number we can choose the fast series: computers do so for logarithms, sines and exponentials. The third grows roughly like $2\sqrt n$, without stopping.

## The formalism {#formalismo}

One reference series is needed more than all others: $\sum\tfrac1{n^p}$ converges if $p>1$ and diverges if $p\le1$.

::: legge Tests for numerical series
- **Term.** If $a_n$ does not tend to zero, the series diverges.
- **Limit comparison.** If $a_n,b_n>0$ and $\tfrac{a_n}{b_n}\to c$ with $0<c<\infty$, the two series behave in the same way.
- **Ratio.** If $\left|\tfrac{a_{n+1}}{a_n}\right|\to r$: it converges for $r<1$, diverges for $r>1$, is silent for $r=1$.
- **Leibniz.** If $b_n$ decreases to zero, $\sum(-1)^nb_n$ converges, and the error is less than the first neglected term.
:::

::: lettura The remainder of a fast series
{"w":412,"h":218,"items":[{"t":"line","p":[28,176,398,176],"c":"muted","w":1.4},{"t":"rect","p":[40,44,28,132],"c":"ax","r":2,"vuoto":true},{"t":"rect","p":[74,100,28,76],"c":"ax","r":2,"vuoto":true},{"t":"rect","p":[108,132,28,44],"c":"ax","r":2,"vuoto":true},{"t":"line","p":[139,22,139,184],"c":"muted","w":1.6,"dash":true},{"t":"rect","p":[142,151.4,28,24.6],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[142,151.4,28,24.6],"c":"force2","r":2,"parte":"a"},{"t":"rect","p":[176,156.3,28,19.7],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[176,159.0,28,17.0],"c":"force","r":2,"parte":"r"},{"t":"rect","p":[210,160.2,28,15.8],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[210,164.3,28,11.7],"c":"force","r":2,"parte":"r"},{"t":"rect","p":[244,163.4,28,12.6],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[244,168.0,28,8.0],"c":"force","r":2,"parte":"r"},{"t":"rect","p":[278,165.9,28,10.1],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[278,170.5,28,5.5],"c":"force","r":2,"parte":"r"},{"t":"rect","p":[312,167.9,28,8.1],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[312,172.2,28,3.8],"c":"force","r":2,"parte":"r"},{"t":"rect","p":[346,169.5,28,6.5],"c":"force3","r":2,"vuoto":true,"parte":"g"},{"t":"rect","p":[346,173.4,28,2.6],"c":"force","r":2,"parte":"r"},{"t":"text","p":[88.0,206],"s":"added","size":14.5,"c":"ax"},{"t":"text","p":[156.0,206],"s":"aₙ₊₁","size":15,"c":"force2","parte":"a"},{"t":"text","p":[286,206],"s":"the remainder","size":14.5,"c":"force","parte":"r"},{"t":"text","p":[176,118],"s":"the geometric ceiling","size":14.5,"c":"force3","a":"start","parte":"g"}]}
---
$$\parte{r}{R_n}\;\le\;\parte{a}{a_{n+1}}\,\parte{g}{\big(1+q+q^2+\dots\big)}=\frac{a_{n+1}}{1-q}$$

[r] $R_n$ : what is missing, everything that comes after term $n$
[a] $a_{n+1}$ : the first neglected term
[g] $1+q+q^2+\dots$ : if every term is at most $q$ times the previous one, the remainder lies below a geometric series
:::

::: definizione Absolute and conditional convergence
$\sum a_n$ converges **absolutely** if $\sum|a_n|$ converges; in that case $\sum a_n$ converges too, and the order of the terms is irrelevant. If only $\sum a_n$ converges, the convergence is **conditional**.
:::

The distinction matters in calculations: with absolute convergence the terms can be added in any order, even by several computers in parallel.

In practice we proceed like this.

| If you see | Try |
|---|---|
| terms that stay away from zero | the term test: it diverges |
| powers of $n$, roots, polynomials | comparison with $\tfrac1{n^p}$ |
| exponentials $c^n$, factorials | the ratio |
| alternating signs | absolute values first, then Leibniz |

Limit comparison deserves precedence, because it only asks us to see which term is in command. In $\tfrac{5n+\ln n}{n^3-2n}$ above it is $5n$ and below $n^3$: the series behaves like $\sum\tfrac5{n^2}$, and the $5$ is irrelevant. If there is a function inside that approaches zero, we replace it with its approximation: $\sin\tfrac1n$ is about $\tfrac1n$ and $1-\cos\tfrac1n$ about $\tfrac1{2n^2}$, hence the first series diverges and the second converges. Taylor's formula will give a general rule for these replacements.

To find our bearings a scale of speeds is enough. For large $n$, $\ln n\ll n^p\ll c^n\ll n!\ll n^n$, with $p>0$ and $c>1$: every quantity, divided by the next, tends to zero.

For powers too the remainder can be estimated in one line. For $\sum\tfrac1{n^p}$ with $p>1$, what is missing after term $n$ is about $\dfrac1{(p-1)\,n^{p-1}}$. With $p=2$ we find $\tfrac1n$: one more digit requires ten times more terms. With $p=4$ we find $\tfrac1{3n^3}$, and ten times more terms give three digits. The difference from a geometric series, where every digit costs a fixed number of terms, is enormous, and explains why for computing we look for series with exponentials or factorials.

::: approfondimento Rearrangement of a convergent series
$1-\tfrac12+\tfrac13-\tfrac14+\dots=\ln2\approx 0.693$. The same terms, taken in another order, two positive and one negative at a time, $1+\tfrac13-\tfrac12+\tfrac15+\tfrac17-\tfrac14+\dots$, give $\tfrac32\ln2\approx 1.040$. No term has been added or removed. Bernhard Riemann proved that a conditionally convergent series can be rearranged so as to give any sum we like: the positive part and the negative part are both infinite, and we can dose how much to take from each. With absolute convergence the phenomenon disappears. The commutative property, which seems part of the nature of addition, holds for finite sums and for absolutely convergent series.
:::

## The proofs {#dimostrazione}

**Powers.** We group the terms of $\sum\tfrac1{n^p}$ in blocks from $2^k$ to $2^{k+1}-1$. Every block has $2^k$ terms, each at most $\tfrac1{2^{kp}}$, hence it is worth at most $\left(2^{1-p}\right)^k$. If $p>1$ this is a geometric series with ratio less than $1$. If $p\le1$ the terms exceed those of the harmonic series. $\square$

**The ratio.** If $r<1$ we choose $q$ between $r$ and $1$. From some index on $|a_{n+1}|\le q|a_n|$, hence the series lies below a geometric one of ratio $q$. If $r>1$ the terms increase in absolute value, and the term test concludes. $\square$

**Leibniz.** The sums in even positions and those in odd positions are one increasing and the other decreasing, each bounded by the other. Both converge, and their difference $b_{n+1}$ tends to zero, hence the limit is the same. It always lies between two consecutive sums, hence the estimate of the error. $\square$

## Worked examples {#esempi}

::: esempio Application of three criteria
Study $\sum\tfrac{n+3}{n^3+1}$, $\sum\tfrac{n^2}{3^n}$ and $\sum\tfrac{2n}{5n+1}$.

**The first.** For large $n$ it resembles $\tfrac n{n^3}=\tfrac1{n^2}$, and the ratio to $\tfrac1{n^2}$ tends to $1$: it converges.

**The second.** $\tfrac{(n+1)^2}{3^{n+1}}\cdot\tfrac{3^n}{n^2}=\tfrac13\left(1+\tfrac1n\right)^2\to\tfrac13$: it converges.

**The third.** The terms tend to $\tfrac25$: it diverges.
:::

::: esempio Alternating series
Study $\sum\dfrac{(-1)^n}{\sqrt n}$ and $\sum\dfrac{(-1)^n\,n}{n^3+1}$.

**The absolute values of the first.** $\tfrac1{\sqrt n}$ has $p=\tfrac12$: it diverges. Absolute convergence is missing.

**Leibniz for the first.** $\tfrac1{\sqrt n}$ decreases to zero: it converges conditionally. The error after $n$ terms is below $\tfrac1{\sqrt{n+1}}$, so two digits need ten thousand.

**The second.** The absolute values resemble $\tfrac1{n^2}$: it converges absolutely, and Leibniz becomes superfluous.
:::

::: esempio Ten digits of the number $e$
How many terms of $\sum\tfrac1{n!}$ are needed for the error to be below $10^{-10}$?

**The remainder.** After $\tfrac1{n!}$, the first neglected term is $\tfrac1{(n+1)!}$ and each following one is at most $\tfrac1{n+2}$ times the previous one.

**The estimate.** $R_n\le\tfrac1{(n+1)!}\cdot\tfrac{n+2}{n+1}$. For $n=13$ it is $1.2\cdot 10^{-11}$, for $n=12$ it is $1.7\cdot 10^{-10}$.

**The result.** It is enough to reach $\tfrac1{13!}$: fourteen terms.
:::

::: esempio Correction of the remainder by an integral
Calculate $\sum\tfrac1{n^2}$ with ten terms and an error of one ten-thousandth.

**The partial sum.** $S_{10}\approx 1.5498$: a good deal is missing, almost one tenth.

**The remainder.** Every term $\tfrac1{n^2}$ is close to $\tfrac1{n-1/2}-\tfrac1{n+1/2}$, which collapses: the remainder is about $\tfrac1{10.5}\approx 0.0952$.

**The result.** $1.5498+0.0952=1.6450$, against $\tfrac{\pi^2}6=1.6449$. Estimating the remainder is worth as much as adding thousands of terms.
:::

The program stops by itself when the estimate of the remainder drops below the tolerance.

```python Stopping with a guarantee
from math import e

def compute(tolerance):
    term, s, n = 1.0, 1.0, 0
    while True:
        n += 1
        term /= n
        s += term
        following = term / (n + 1)
        if following * (n + 2) / (n + 1) < tolerance:
            return s, n

for tolerance in (1e-3, 1e-6, 1e-10):
    s, n = compute(tolerance)
    print(f"{tolerance:.0e}: n = {n:2}  {s:.11f}  guarantee met {abs(s - e) < tolerance}")
>>> uscita
1e-03: n =  6  2.71805555556  guarantee met True
1e-06: n =  9  2.71828152557  guarantee met True
1e-10: n = 13  2.71828182845  guarantee met True
```

## Common mistakes {#errori}

::: errore Ratio test on powers of $n$
For $\tfrac1n$ and for $\tfrac1{n^2}$ the ratio tends to $1$, and the first diverges while the second converges. When the limit is $1$ we change test.
:::

::: errore Comparison in the ineffective direction
Lying below a series that diverges, or above one that converges, leaves everything open. $\tfrac1{n^2}\le\tfrac1n$ is true and useless.
:::

::: errore Small term mistaken for a small remainder
In the series $\sum\tfrac1{n^2}$, when the term is $10^{-6}$ the error is $10^{-3}$: a thousand times more. A small term is a guarantee only together with an estimate of the remainder.
:::

## Exercises {#esercizi}

::: esercizio Study of four series [base]
Does it converge or diverge? $\sum\tfrac1{\sqrt{n^3}}$; $\sum\tfrac{3^n}{n!}$; $\sum\tfrac{n}{n^2+4}$; $\sum\left(1+\tfrac1n\right)$.
>>> soluzione
**The first two.** $p=\tfrac32>1$: it converges. Ratio $\tfrac3{n+1}\to0$: it converges.
---
**The others.** It resembles $\tfrac1n$: it diverges. The terms tend to $1$: it diverges.
:::

::: esercizio Remainder estimate for alternating signs [base]
How many terms of $1-\tfrac13+\tfrac15-\tfrac17+\dots=\tfrac\pi4$ are needed to know $\tfrac\pi4$ with error below $0.001$?
>>> soluzione
**Leibniz's test.** After $n$ terms the first neglected one is $\tfrac1{2n+1}$.
---
**The condition.** $\tfrac1{2n+1}<0.001$ gives $n\ge500$. It is an elegant series and a dreadful one for computing.
:::

::: esercizio Convergence set of a series [medio]
For which $x$ does $\sum\dfrac{x^n}{n}$ converge?
>>> soluzione
**The ratio.** $|x|\tfrac n{n+1}\to|x|$: it converges for $|x|<1$, diverges for $|x|>1$.
---
**The two ends.** $x=1$: harmonic series, it diverges. $x=-1$: it converges by Leibniz.
---
**The result.** $-1\le x<1$. All power series are studied in this way.
:::

::: esercizio Arithmetico-geometric series [medio]
Calculate $\sum_{n=1}^\infty\dfrac n{2^n}$ by writing it as a sum of geometric series.
>>> soluzione
**The idea.** $\tfrac n{2^n}$ is $\tfrac1{2^n}$ repeated $n$ times. We add the columns: the first is $\tfrac12+\tfrac14+\dots=1$.
---
**The other columns.** The second starts from $\tfrac14$ and is worth $\tfrac12$, the third $\tfrac14$, and so on.
---
**The total.** $1+\tfrac12+\tfrac14+\dots=2$: the mean number of tosses to obtain the first heads.
:::

::: esercizio Bertrand series [avanzato]
Study $\sum\dfrac1{n(\ln n)^p}$, from $n=2$, by grouping the terms by powers of two.
>>> soluzione
**The block.** Between $2^k$ and $2^{k+1}$ there are $2^k$ terms, each between $\dfrac1{2^{k+1}((k+1)\ln2)^p}$ and $\dfrac1{2^k(k\ln2)^p}$.
---
**The sum of the block.** It lies between $\dfrac{c_1}{(k+1)^p}$ and $\dfrac{c_2}{k^p}$, with two constants.
---
**The verdict.** It behaves like $\sum\tfrac1{k^p}$: it converges if $p>1$, diverges if $p\le1$. Hence $\sum\tfrac1{n\ln n}$ diverges, even more slowly than the harmonic series.
:::

## Did you get it? {#domande}

::: domanda Choice of the criterion
Which test is best for $\sum\dfrac{n^5}{2^n}$?
( ) The term test. | The terms tend to zero, so it is silent.
(x) The ratio. | $\tfrac12\left(1+\tfrac1n\right)^5\to\tfrac12<1$: it converges.
( ) Leibniz. | It is for alternating signs, which are absent here.
:::

::: domanda Inconclusive comparison with the harmonic series
For every $n$ we have $0\le a_n\le\tfrac1n$. The series $\sum a_n$:
( ) Converges, because $a_n\to0$. | $a_n=\tfrac1n$ too satisfies the condition, and diverges.
( ) Diverges, because $\sum\tfrac1n$ diverges. | $a_n=\tfrac1{n^2}$ too satisfies the condition, and converges.
(x) Can do either. | Lying below a divergent series leaves both possibilities open.
:::

::: domanda Absolute convergence and rearrangement
When can a series be freely rearranged without changing its sum?
(x) When it converges absolutely. | In that case what is left out is small however it is ordered.
( ) Always: addition is commutative. | It is for finite sums. With infinitely many terms the order can matter.
( ) When the signs alternate. | That is the typical case in which rearranging changes the sum.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- References: $\sum q^n$ with $|q|<1$, $\sum\tfrac1{n^p}$ with $p>1$.
- Powers: comparison. Exponentials and factorials: ratio. Alternating signs: Leibniz.
- For computing we need an estimate of the remainder.
- Absolute convergence: the order is irrelevant. Conditional: the order matters.
:::

**Before this lesson**: [Limit of a sequence](unit:successioni-e-serie-numeriche-2).

**After this lesson**: [Standard sums and the contraction theorem](unit:successioni-e-serie-numeriche-4).

**Further reading**: M. Spivak, *Calculus*, chapter 23; G. H. Hardy, *A Course of Pure Mathematics*, chapter VIII.
