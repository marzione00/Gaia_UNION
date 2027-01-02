---
unit: successioni-e-serie-numeriche-2
titolo: Limit of a sequence
sottotitolo: The definition that removes all ambiguity, and the theorems that let us use it rarely
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Operational meaning of a limit
“The temperature of the oven tends to $200$ degrees.” A technician asks: “How long before it is within one degree, and stays there?”. And then: “Within a tenth? Within a thousandth?”. What must we be able to answer for the first sentence to be true?
:::

For almost two centuries infinitesimal calculus worked by leaning on phrases such as “infinitely small quantities” and “drawing as near as we like”. The results were right and the doubts grew. The solution came in the nineteenth century with Cauchy and Weierstrass, and consists in turning that conversation with the technician into a definition: for every tolerance requested, a time from which the promise is kept forever.

## The idea in words {#idea}

::: idea A game for two
One chooses the tolerance $\varepsilon$, as small as desired. The other answers with an index $N$ and guarantees that from there onwards all the terms are closer than $\varepsilon$ to the limit. If the second has an answer for any request, that is the limit. If there is a single tolerance that puts them in difficulty, the proposed limit is wrong.
:::

It is how a supply contract is written: the client sets the quality, the supplier declares from when it is met. The contract is valid if it covers all possible qualities and all the following days.

The analogy has two limits.

- In a contract a few exceptions are tolerated. Here after $N$ exceptions are forbidden; before $N$ anything is allowed.
- The supplier wants to deliver early. For the definition any $N$ that works is enough, even an enormous one. Finding the smallest is a separate problem, useful when computing.

## The guided experiment {#esperimento}

::: previsione Dependence of $N$ on the tolerance
For $a_n=\tfrac1{\sqrt n}$ the tolerance $0.1$ requires $N=101$. Which index is needed for the tolerance $0.01$?
( ) About $200$
( ) About $1000$
(x) About $10\,000$
( ) About $100\,000$
>>> esito
$\tfrac1{\sqrt n}<0.01$ means $n>10\,000$. The link between $\varepsilon$ and $N$ says how fast the convergence is: here $N\approx\tfrac1{\varepsilon^2}$, the same trend as the error of a survey. For $\tfrac1{2^n}$ three or four more steps would be enough.
:::

::: laboratorio successioni
{"termine":"1+(-1)^n/n","limite":1,"eps":0.2,"quanti":40,"scelte":[{"nome":"1 + (−1)ⁿ/n","termine":"1+(-1)^n/n","limite":1},{"nome":"(−1)ⁿ","termine":"(-1)^n","limite":1},{"nome":"ln n / n","termine":"ln(n)/n","limite":0}]}
---
Play the part of the one who chooses $\varepsilon$. For the first sequence does the index $N$ always exist? Go to the second, which is $1$ at every other term: with which $\varepsilon$ does the proposal $L=1$ fail?
:::

The first approaches $1$ jumping from one side to the other: approaching always from the same side is optional. The second returns to the value $1$ infinitely many times, and as many times moves $2$ away from it: for $\varepsilon<2$ no index holds it. The third rises until $n=3$ and then slowly falls to zero. The initial behaviour is irrelevant, what counts is the final one.

## The formalism {#formalismo}

::: definizione Limit of a sequence
$a_n\to L$ if for every $\varepsilon>0$ there is an index $N$ such that $|a_n-L|<\varepsilon$ for all $n\ge N$. We write $a_n\to+\infty$ if for every $M$ there is $N$ such that $a_n>M$ for all $n\ge N$.
:::

::: lettura Four symbols, four roles
{"w":412,"h":234,"items":[{"t":"poly","pts":[[44,86],[392,86],[392,138],[44,138]],"close":true,"fill":true,"c":"body"},{"t":"line","p":[44,112,392,112],"c":"force3","w":2,"dash":true,"parte":"l"},{"t":"line","p":[44,86,392,86],"c":"force2","w":1.8,"parte":"e"},{"t":"line","p":[44,138,392,138],"c":"force2","w":1.8,"parte":"e"},{"t":"line","p":[44,204,392,204],"c":"muted","w":1.4},{"t":"circle","p":[64,110.4,4.8],"c":"force4","parte":"a"},{"t":"circle","p":[84,171.0,4.8],"c":"force4","parte":"a"},{"t":"circle","p":[104,143.8,4.8],"c":"force4","parte":"a"},{"t":"circle","p":[124,88.4,4.8],"c":"force4","parte":"a"},{"t":"circle","p":[144,78.1,4.8],"c":"force4","parte":"a"},{"t":"circle","p":[164,110.4,4.8],"c":"force","parte":"a"},{"t":"circle","p":[184,134.3,4.8],"c":"force","parte":"a"},{"t":"circle","p":[204,124.7,4.8],"c":"force","parte":"a"},{"t":"circle","p":[224,103.4,4.8],"c":"force","parte":"a"},{"t":"circle","p":[244,98.9,4.8],"c":"force","parte":"a"},{"t":"circle","p":[264,111.0,4.8],"c":"force","parte":"a"},{"t":"circle","p":[284,120.4,4.8],"c":"force","parte":"a"},{"t":"circle","p":[304,117.0,4.8],"c":"force","parte":"a"},{"t":"circle","p":[324,108.9,4.8],"c":"force","parte":"a"},{"t":"circle","p":[344,107.0,4.8],"c":"force","parte":"a"},{"t":"circle","p":[364,111.5,4.8],"c":"force","parte":"a"},{"t":"line","p":[164,14,164,204],"c":"accent","w":2.2,"dash":true,"parte":"n"},{"t":"text","p":[164,224],"s":"N","size":18,"i":true,"c":"accent","parte":"n"},{"t":"text","p":[34,118],"s":"L","size":18,"i":true,"c":"force3","a":"end","parte":"l"},{"t":"arrow","p":[384,112,384,87],"c":"force2","w":2,"parte":"e"},{"t":"text","p":[374,105],"s":"ε","size":17,"i":true,"c":"force2","a":"end","parte":"e"}]}
---
$$|\parte{a}{a_n}-\parte{l}{L}|<\parte{e}{\varepsilon}\qquad\text{for every }n\ge\parte{n}{N}$$

[e] $\varepsilon$ : the tolerance, chosen by whoever puts to the test
[n] $N$ : the answer: from here onwards the promise always holds
[a] $a_n$ : the terms: free before $N$, inside the band afterwards
[l] $L$ : the limit, at the centre of the band
:::

The definition is rarely used directly. With it we prove some rules, and then we use the rules.

::: legge Algebra of limits
If $a_n\to a$ and $b_n\to b$: $a_n+b_n\to a+b$; $a_nb_n\to ab$; $\tfrac{a_n}{b_n}\to\tfrac ab$ if $b\neq0$. If $a_n\le c_n\le b_n$ and $a=b$, then $c_n\to a$: this is the **squeeze theorem**.
:::

The rules are silent about **indeterminate forms**, $\tfrac00$, $\tfrac\infty\infty$, $\infty-\infty$, $0\cdot\infty$, $1^\infty$: there the result depends on the case, and the expression must be transformed.

::: legge Convergence of monotonic sequences
An increasing sequence that is bounded above converges, and its limit is the supremum of the values.
:::

This theorem says that a limit exists before we know it. One of its consequences for series: with positive terms, the partial sums increase, so the series converges if and only if it stays below a ceiling.

A **subsequence** is obtained by choosing infinitely many terms in the order in which they stand, for example those in even positions. If a sequence tends to $L$, all its subsequences tend to $L$. Read the other way round, this sentence is the quickest tool for ruling out a limit: it is enough to find two subsequences that go to different places. For $(-1)^n$ the even terms give $1$ and the odd ones $-1$, and the discussion is over.

For indeterminate forms with powers the first move to try is to take out the term that grows most. In $\tfrac{4n^3-n}{2n^3+7n^2}$ we take out $n^3$ above and below, and $\tfrac{4-1/n^2}{2+7/n}\to2$ remains. The neglected quantities have disappeared because, divided by the dominant one, they tend to zero.

| Result | What it asks | What it gives |
|---|---|---|
| squeeze | two sequences that tighten | the limit |
| bounded monotonic | a direction and a ceiling | existence |
| Bolzano-Weierstrass | only a fence | a convergent subsequence |
| Cauchy's criterion | terms close to one another | existence, without knowing the limit |

::: approfondimento Cauchy sequences
A sequence is a **Cauchy sequence** if for every $\varepsilon$ there is an $N$ beyond which any two terms are less than $\varepsilon$ apart. The limit is absent from the sentence: we look only at the terms among themselves. In the real numbers every Cauchy sequence converges, and this property is equivalent to completeness. Among fractions alone it fails: the values $1$; $1.4$; $1.41$; $1.414$ tighten among themselves and aim at a hole. The criterion has a very concrete use. A program that looks for a solution by trial stops when two successive trials almost coincide, because the solution is unknown to it. The rule asks for more, that **all** the following terms be close, and the harmonic series shows the danger: its steps become tiny and the sum keeps moving away.
:::

## The proofs {#dimostrazione}

**The limit is unique.** If there were two, $L\neq M$, take $\varepsilon=\tfrac{|L-M|}2$. From some point on $|a_n-L|<\varepsilon$ and $|a_n-M|<\varepsilon$, hence $|L-M|\le|L-a_n|+|a_n-M|<2\varepsilon=|L-M|$: a contradiction. $\square$

**The sum.** Given $\varepsilon$, we ask $a_n$ for the tolerance $\tfrac\varepsilon2$ and obtain $N_1$, and the same of $b_n$ to obtain $N_2$. Beyond the larger of the two, $|a_n+b_n-a-b|\le|a_n-a|+|b_n-b|<\varepsilon$. $\square$

**Monotonic and bounded.** Let $s=\sup\{a_n\}$. Given $\varepsilon$, some term $a_N$ exceeds $s-\varepsilon$. The sequence increases, hence for $n\ge N$ we have $s-\varepsilon<a_N\le a_n\le s$. $\square$

**Bolzano-Weierstrass.** The sequence lies in an interval. We divide it in half: infinitely many terms fall in one of the two halves. We repeat. The nested intervals tighten on a point $c$, and choosing a term in each, with increasing indices, we obtain a subsequence that tends to $c$. $\square$

## Worked examples {#esempi}

::: esempio Verification of a limit from the definition
Prove that $\tfrac{2n+1}{n+3}\to2$ and find $N$ for $\varepsilon=0.01$.

**The distance.** $\left|\tfrac{2n+1}{n+3}-2\right|=\tfrac5{n+3}$.

**The condition.** $\tfrac5{n+3}<\varepsilon$ is equivalent to $n>\tfrac5\varepsilon-3$: an index exists for every $\varepsilon$.

**The number.** With $0.01$: $n>497$, hence $N=498$.
:::

::: esempio Convergence of the sequence defining $e$
Show that $a_n=\left(1+\tfrac1n\right)^n$ converges.

**It increases.** Expanding the binomial, the term in position $k$ is $\tfrac1{k!}\left(1-\tfrac1n\right)\cdots\left(1-\tfrac{k-1}n\right)$: every bracket increases with $n$, and the terms grow in number.

**It is bounded.** Every term is at most $\tfrac1{k!}\le\tfrac1{2^{k-1}}$, and the sum stays below $1+1+\tfrac12+\tfrac14+\dots=3$.

**The conclusion.** The limit exists and lies between $2$ and $3$: it is called $e$. It is the growth factor of a capital at $100\%$ a year with interest compounded at every instant.
:::

::: esempio Sequence defined by recurrence
$a_1=1$ and $a_{n+1}=\sqrt{2+a_n}$. Does it converge? To what?

**The ceiling.** If $a_n<2$, then $a_{n+1}<\sqrt4=2$: we always stay below $2$.

**The direction.** $a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(1+a_n)>0$: it increases.

**The value.** The limit exists and satisfies $L=\sqrt{2+L}$, that is $L^2-L-2=0$: $L=2$. The last step alone would be dangerous, because it assumes that the limit is there.
:::

The program looks for the index $N$ for three sequences and ever tighter tolerances.

```python From epsilon to N
from math import e

sequences = {
    "(1 + 1/n)^n": (lambda n: (1 + 1 / n) ** n, e),
    "1 / 2^n": (lambda n: 0.5 ** n, 0),
    "(2n+1)/(n+3)": (lambda n: (2 * n + 1) / (n + 3), 2),
}
for name, (a, L) in sequences.items():
    row = []
    for eps in (0.3, 0.03, 0.003):
        n = 1
        while abs(a(n) - L) >= eps:
            n += 1
        row.append(n)
    print(f"{name:13} N = {row}")
>>> uscita
(1 + 1/n)^n   N = [4, 45, 453]
1 / 2^n       N = [2, 6, 9]
(2n+1)/(n+3)  N = [14, 164, 1664]
```

These three sequences draw nearer and nearer, so the first good index holds for all the following ones. With a sequence that oscillates the search would have to start from the end.

## Common mistakes {#errori}

::: errore Swapping the quantifiers
“There is an $N$ that works for every $\varepsilon$” describes a sequence that from some point on is equal to $L$. In the definition $\varepsilon$ comes first, and $N$ may depend on it.
:::

::: errore Infinity treated as a number
$\infty-\infty$ is indeterminate: $(n+3)-n\to3$, $n^2-n\to+\infty$, $n-n^2\to-\infty$. Before concluding we factor or rationalise.
:::

::: errore Limit computed without proving its existence
With $a_{n+1}=2a_n+1$ and $a_1=1$, the equation $L=2L+1$ gives $L=-1$, while the sequence flies off to $+\infty$. First we prove that the limit exists.
:::

## Exercises {#esercizi}

::: esercizio Limits of rational functions of $n$ [base]
Calculate the limits of $\tfrac{3n^2-n}{2n^2+5}$, $\tfrac{n+7}{n^2}$ and $\tfrac{n^3}{100n^2+1}$.
>>> soluzione
**The method.** We divide by the highest power of the denominator.
---
**The values.** $\tfrac{3-1/n}{2+5/n^2}\to\tfrac32$; $\tfrac1n+\tfrac7{n^2}\to0$; $\tfrac n{100+1/n^2}\to+\infty$.
:::

::: esercizio Squeeze theorem [base]
Find the limit of $\tfrac{\sin n}{n}$ and that of $\tfrac{n+\cos n}{2n}$.
>>> soluzione
**The first.** $-\tfrac1n\le\tfrac{\sin n}n\le\tfrac1n$: the limit is $0$.
---
**The second.** $\tfrac12+\tfrac{\cos n}{2n}\to\tfrac12$.
:::

::: esercizio Difference of roots [medio]
Calculate $\lim\left(\sqrt{n^2+3n}-n\right)$.
>>> soluzione
**Rationalise.** Multiplying and dividing by the sum: $\dfrac{3n}{\sqrt{n^2+3n}+n}$.
---
**Divide by $n$.** $\dfrac3{\sqrt{1+3/n}+1}\to\tfrac32$.
:::

::: esercizio Convergence of the Babylonian method [medio]
Let $x_1=2$ and $x_{n+1}=\tfrac12\left(x_n+\tfrac2{x_n}\right)$. Prove that it converges to $\sqrt2$.
>>> soluzione
**It stays above.** $x_{n+1}^2-2=\tfrac14\left(x_n-\tfrac2{x_n}\right)^2\ge0$, hence $x_n\ge\sqrt2$ for every $n$.
---
**It decreases.** $x_n-x_{n+1}=\dfrac{x_n^2-2}{2x_n}\ge0$.
---
**The limit.** Decreasing and bounded below: it converges, and $L=\tfrac12\left(L+\tfrac2L\right)$ gives $L^2=2$.
:::

::: esercizio Cesàro means [avanzato]
If $a_n\to L$, prove that $m_n=\tfrac{a_1+\dots+a_n}n\to L$ too. Is the converse true?
>>> soluzione
**Split in two.** Given $\varepsilon$, let $N$ be the index from which $|a_k-L|<\tfrac\varepsilon2$. Then $|m_n-L|\le\tfrac1n\sum_{k<N}|a_k-L|+\tfrac1n\sum_{k=N}^n\tfrac\varepsilon2$.
---
**The first part.** It is a fixed number divided by $n$: from some point on it is less than $\tfrac\varepsilon2$. The second is at most $\tfrac\varepsilon2$.
---
**The converse.** False: for $(-1)^n$ the means tend to $0$ and the sequence oscillates. The mean forgets the oscillations.
:::

## Did you get it? {#domande}

::: domanda Irrelevance of the first terms
The first thousand terms of a sequence that tends to $5$ are changed. The limit:
(x) Remains $5$. | The definition looks only at what happens from some index onwards.
( ) Changes, if the new terms are far from $5$. | For every tolerance it is enough to choose $N$ greater than a thousand.
( ) May disappear. | A finite number of terms has no effect.
:::

::: domanda Infinitely many terms and almost all terms
For every $\varepsilon$ infinitely many terms are closer than $\varepsilon$ to $L$. Then:
( ) $a_n\to L$. | $(-1)^n$ is equal to $1$ infinitely often, without having a limit.
(x) A subsequence tends to $L$. | For the limit all the terms, from some index on, would have to lie in the band.
( ) The sequence is constant. | The other terms are free.
:::

::: domanda Convergence of monotone sequences
A sequence increases and stays below $10$. What can be stated?
( ) It tends to $10$. | $10$ is a ceiling, and there might be a lower one.
( ) Nothing, without the formula. | Increasing and bounded is enough for existence.
(x) It has a limit, less than or equal to $10$. | The limit is the supremum of the terms.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- For every $\varepsilon$ an index $N$, and from there onwards no exceptions.
- Limits respect sums, products, quotients; indeterminate forms must be transformed.
- Increasing and bounded: the limit exists.
- In sequences defined by themselves, existence first, then the equation.
:::

**Before this lesson**: [Series and partial sums](unit:successioni-e-serie-numeriche-1); [Least upper bound and completeness axiom](unit:numeri-reali-e-complessi-2).

**After this lesson**: [Convergence tests](unit:successioni-e-serie-numeriche-3).

**Further reading**: M. Spivak, *Calculus*, chapter 22; W. Rudin, *Principles of Mathematical Analysis*, chapter 3.
