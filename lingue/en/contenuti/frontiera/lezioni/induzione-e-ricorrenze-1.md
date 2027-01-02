---
unit: induzione-e-ricorrenze-1
titolo: The principle of induction
sottotitolo: Proving infinitely many cases with two checks: the first one, and the passage from each to the next
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Regions of a circle cut by chords
Points are marked on a circle and joined in pairs by all the chords, so that no three chords pass through the same interior point. With $1,2,3,4,5$ points the disk is divided into $1,2,4,8,16$ regions. And with six points?
:::

One would say $32$. Counting patiently we find $31$. Five agreeing cases suggested the wrong rule, and the sixth refuted it. In mathematics rules that hold "for every $n$" are met all the time, and almost always they are born like this, by looking at the first cases. We need a way to tell the true ones from those about to give way, without checking infinitely many.

## The idea in words {#idea}

::: idea From one case to the next
Instead of checking the formula for every $n$, look at **what changes** in passing from $n$ to $n+1$. If the formula grows exactly as much as the thing it describes, and if it was right at the start, it will stay right forever. The checks are two: the start and the step.
:::

It is like comparing two clocks. If they show the same time at noon and advance at the same speed, they will agree at any hour, and nobody needs to watch them all day.

The analogy has two limits.

- Two real clocks drift apart little by little. Here the step must be exact: an error of one unit, even once, makes the formula false from there on.
- Clocks can be checked at any moment. Induction proves a formula already written, and finding it is a different job: we look, we try, we guess.

## The guided experiment {#esperimento}

::: previsione Sum of the first odd numbers
We add the first hundred odd numbers, $1+3+5+\dots+199$. What is the result?
( ) $5050$
(x) $10\,000$
( ) $9900$
( ) $19\,900$
>>> esito
The first sums are $1,4,9,16,25$: perfect squares. With a hundred terms we find $100^2$. The laboratory shows why: the next odd number is the layer that turns one square into the following one.
:::

::: laboratorio ricorrenze
{"vista":"figure","figura":"dispari","n":5,"scelte":[{"nome":"1 + 3 + 5 + …","figura":"dispari","n":5},{"nome":"1 + 2 + 3 + …","figura":"triangolari","n":5}]}
---
Move the slider one layer at a time. How many squares does the yellow layer have, as a function of $n$? In the second example the dark squares are an upside-down copy of the staircase: how large is the whole rectangle?
:::

Layer number $n$ goes around a square of side $n-1$: it has $n-1$ squares above, $n-1$ at the side and one in the corner, in all $2n-1$. It is exactly the $n$-th odd number. In the second example the staircase and its copy fill a rectangle $n\times(n+1)$, so the staircase is worth half.

## The formalism {#formalismo}

Let $P(n)$ be a sentence that depends on the natural number $n$, for example "$1+3+\dots+(2n-1)=n^2$".

::: legge Principle of induction
If $P(n_0)$ is true (**base case**) and if for every $n\ge n_0$ $P(n+1)$ follows from $P(n)$ (**step**), then $P(n)$ is true for every $n\ge n_0$.
:::

In the step the sentence $P(n)$ is called the **induction hypothesis**. It is supposed true for an arbitrary $n$, and serves to prove the next one. The step asserts $P(n)\to P(n+1)$, and by itself is silent about the truth of either.

::: lettura The step, drawn
{"w":420,"h":236,"items":[{"t":"rect","p":[62,176,28,28],"c":"force","parte":"q"},{"t":"rect","p":[62,144,28,28],"c":"force","parte":"q"},{"t":"rect","p":[62,112,28,28],"c":"force","parte":"q"},{"t":"rect","p":[62,80,28,28],"c":"force","parte":"q"},{"t":"rect","p":[62,48,28,28],"c":"force","parte":"q"},{"t":"rect","p":[62,16,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[94,176,28,28],"c":"force","parte":"q"},{"t":"rect","p":[94,144,28,28],"c":"force","parte":"q"},{"t":"rect","p":[94,112,28,28],"c":"force","parte":"q"},{"t":"rect","p":[94,80,28,28],"c":"force","parte":"q"},{"t":"rect","p":[94,48,28,28],"c":"force","parte":"q"},{"t":"rect","p":[94,16,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[126,176,28,28],"c":"force","parte":"q"},{"t":"rect","p":[126,144,28,28],"c":"force","parte":"q"},{"t":"rect","p":[126,112,28,28],"c":"force","parte":"q"},{"t":"rect","p":[126,80,28,28],"c":"force","parte":"q"},{"t":"rect","p":[126,48,28,28],"c":"force","parte":"q"},{"t":"rect","p":[126,16,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[158,176,28,28],"c":"force","parte":"q"},{"t":"rect","p":[158,144,28,28],"c":"force","parte":"q"},{"t":"rect","p":[158,112,28,28],"c":"force","parte":"q"},{"t":"rect","p":[158,80,28,28],"c":"force","parte":"q"},{"t":"rect","p":[158,48,28,28],"c":"force","parte":"q"},{"t":"rect","p":[158,16,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[190,176,28,28],"c":"force","parte":"q"},{"t":"rect","p":[190,144,28,28],"c":"force","parte":"q"},{"t":"rect","p":[190,112,28,28],"c":"force","parte":"q"},{"t":"rect","p":[190,80,28,28],"c":"force","parte":"q"},{"t":"rect","p":[190,48,28,28],"c":"force","parte":"q"},{"t":"rect","p":[190,16,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,176,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,144,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,112,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,80,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,48,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,16,28,28],"c":"force2","parte":"s"},{"t":"poly","pts":[[57,11],[255,11],[255,209],[57,209]],"close":true,"c":"force3","w":2.4,"parte":"t"},{"t":"text","p":[140.0,230],"s":"n","c":"force","size":18,"i":true,"parte":"q"},{"t":"text","p":[40,132.0],"s":"n","c":"force","size":18,"i":true,"parte":"q"},{"t":"text","p":[274,42],"s":"two arms of n","c":"force2","size":15,"a":"start","parte":"s"},{"t":"text","p":[274,62],"s":"and a corner","c":"force2","size":15,"a":"start","parte":"s"},{"t":"text","p":[274,110],"s":"side n + 1","c":"force3","size":15,"a":"start","parte":"t"}]}
---
$$\parte{q}{n^2}+\parte{s}{(2n+1)}=\parte{t}{(n+1)^2}$$

[q] $n^2$ : the induction hypothesis: the first $n$ odd numbers fill the square
[s] $2n+1$ : the next odd number: two arms of length $n$ and a corner
[t] $(n+1)^2$ : the thesis: the square of side $n+1$
:::

A proof by induction is always written with the same four moves.

| Move | For the sum of the odd numbers |
|---|---|
| declare $P(n)$ | $1+3+\dots+(2n-1)=n^2$, for $n\ge1$ |
| base case | $n=1$: $1=1^2$ |
| step | $\underbrace{1+3+\dots+(2n-1)}_{n^2}+(2n+1)=n^2+2n+1=(n+1)^2$ |
| conclusion | $P(n)$ holds for every $n\ge1$ |

The same technique proves the sums that are met most often. In each of them the step consists in adding one term to both sides and factoring: if the formula is right, the factoring always succeeds.

::: legge Standard sums
$1+2+\dots+n=\dfrac{n(n+1)}2,\qquad 1^2+2^2+\dots+n^2=\dfrac{n(n+1)(2n+1)}6,\qquad 1+2+4+\dots+2^{n}=2^{n+1}-1$
:::

It also works for inequalities and divisibility, and there the step requires a little attention. For an inequality $f(n)<g(n)$ it is enough that $g$ grow at least as much as $f$. For divisibility, rewrite case $n+1$ so that case $n$ appears in it, plus something that divides on its own.

It remains to understand where a formula comes from, before proving it. A simple method is to look at the **differences** between neighbouring terms. If they are constant, the formula is of first degree; if the differences of the differences are constant, it is of second degree, and so on. For the squares $1,4,9,16,25$ the differences are $3,5,7,9$ and the next ones $2,2,2$. For the sum of the squares $1,5,14,30,55$ we find $4,9,16,25$, then $5,7,9$, then $2,2$: three passages, hence a polynomial of third degree, and its coefficients are obtained from four values. If instead the differences reproduce the starting sequence, as in $1,2,4,8,16$, we have an exponential before us. The method suggests, and the proof decides.

::: approfondimento Formula for the regions of the circle
The regions are counted by reasoning about additions, as in induction. We start from the whole disk, one region. Every new chord crosses some zones and cuts them in two: it adds one region, plus one for every chord it meets. In the end the regions are $1$, plus the number of chords, plus the number of meeting points. The chords are as many as the pairs of points; the meetings are as many as the groups of four points, because four points give a single crossing, that of the diagonals. With six points: $1+15+15=31$. The general formula, $1+\binom n2+\binom n4$, agrees with $2^{n-1}$ as long as $n\le5$, and for a precise reason: $\binom n2+\binom n4+1$ is the sum of the first five numbers of a row of Pascal's triangle, which up to the fifth is the whole row. The station on combinatorics explains these words.
:::

## The proofs {#dimostrazione}

**Why the principle works.** Suppose that base case and step hold, and that $P$ fails for some number $\ge n_0$. Among the numbers where it fails there is a **smallest** one, $m$. By the base case $m\neq n_0$, so $m-1\ge n_0$, and by the choice of $m$ the sentence $P(m-1)$ is true. The step then gives $P(m)$, against the hypothesis. $\square$

**The sum of the squares.** Base case: $1=\tfrac{1\cdot2\cdot3}6$. Step: $\tfrac{n(n+1)(2n+1)}6+(n+1)^2=\tfrac{(n+1)\left(2n^2+n+6n+6\right)}6=\tfrac{(n+1)(n+2)(2n+3)}6$, which is the formula with $n+1$ in place of $n$. $\square$

## Worked examples {#esempi}

::: esempio Divisibility of $n^3-n$ by three
Prove that $n^3-n$ is divisible by $3$ for every $n\ge0$.

**Base case.** $0^3-0=0$, divisible.

**Step.** $(n+1)^3-(n+1)=n^3+3n^2+3n+1-n-1=(n^3-n)+3(n^2+n)$.

**The reading.** The first piece is divisible by the induction hypothesis, the second because it has a factor $3$. $\square$
:::

::: esempio Inequality valid from a certain index
For which $n$ does $2^n>n^2$ hold?

**The first cases.** True for $n=0,1$, false for $2,3,4$, true for $5$: $32>25$. We conjecture $n\ge5$.

**The step.** If $2^n>n^2$, then $2^{n+1}>2n^2$, and $2n^2\ge(n+1)^2$ when $n^2-2n-1\ge0$, that is for $n\ge3$.

**The base case decides.** The step works already from $3$; the sentence is true from $5$, and from there we start. $\square$
:::

::: esempio Regions of the plane cut by lines
With $n$ straight cuts, how many parts can be obtained at most?

**The step in a drawing.** A new cut meets at most the $n$ previous ones, and is divided by them into $n+1$ pieces. Every piece splits one part in two: $n+1$ are added.

**The formula.** $1+1+2+\dots+n=1+\tfrac{n(n+1)}2$: $2,4,7,11,16$ parts with $1,2,3,4,5$ cuts.

**Induction is hidden.** "$n+1$ are added" is the step, and the sum of the first $n$ numbers gathers all the steps.
:::

The program compares three conjectures with the true values, and finds where the first gives way.

```python Conjectures put to the test
from math import comb

tests = {
    "chords in a disk, 2^(n-1)": (lambda n: 1 + comb(n, 2) + comb(n, 4), lambda n: 2**(n - 1)),
    "sum of the squares": (lambda n: sum(k * k for k in range(1, n + 1)),
                          lambda n: n * (n + 1) * (2 * n + 1) // 6),
    "sum of the cubes": (lambda n: sum(k**3 for k in range(1, n + 1)),
                       lambda n: (n * (n + 1) // 2)**2),
}
for name, (actual, formula) in tests.items():
    wrong = next((n for n in range(1, 1001) if actual(n) != formula(n)), None)
    print(f"{name:27}", f"fails at n = {wrong}" if wrong else "holds up to 1000: to be proved")
>>> uscita
chords in a disk, 2^(n-1)   fails at n = 6
sum of the squares          holds up to 1000: to be proved
sum of the cubes            holds up to 1000: to be proved
```

The third line hides a surprise: the sum of the first $n$ cubes is the **square** of the sum of the first $n$ numbers. The program suggests it, induction proves it, and the fifth exercise asks you to do so.

## Common mistakes {#errori}

::: errore Omission of the base case
For $P(n)$: "$n=n+1$" the step works, because from $n=n+1$ follows $n+1=n+2$. The sentence is false for every $n$. Without a base case the chain of implications is correct and has no starting point.
:::

::: errore Thesis assumed in the inductive step
In the step we suppose $P(n)$ and arrive at $P(n+1)$. Writing $P(n+1)$ at once and manipulating it into something true reverses the argument. It is better to start from the left-hand side of case $n+1$ and transform it.
:::

::: errore Step that does not use the hypothesis
If the induction hypothesis is never needed, either the proof was direct and induction superfluous, or a mistake has slipped through. It is worth marking the exact point at which $P(n)$ comes into play.
:::

## Exercises {#esercizi}

::: esercizio Sum of the powers of two [base]
Prove by induction that $1+2+4+\dots+2^n=2^{n+1}-1$ for every $n\ge0$.
>>> soluzione
**Base case.** $n=0$: $1=2-1$.
---
**Step.** $\big(2^{n+1}-1\big)+2^{n+1}=2\cdot2^{n+1}-1=2^{n+2}-1$. $\square$
---
**In binary.** The formula says that $111\dots1$, with $n+1$ digits, is the number that precedes $1000\dots0$.
:::

::: esercizio Application of the standard sums [base]
Calculate $1+2+\dots+200$; $51+52+\dots+100$; $1^2+2^2+\dots+20^2$.
>>> soluzione
**The first.** $\tfrac{200\cdot201}2=20\,100$.
---
**The second.** $5050-1275=3775$, the sum up to $100$ minus the one up to $50$.
---
**The third.** $\tfrac{20\cdot21\cdot41}6=2870$.
:::

::: esercizio Divisibility of $8^n-1$ [medio]
Prove that $8^n-1$ is divisible by $7$ for every $n\ge0$. For which $k$ does the same idea show that $k$ divides $10^n-1$?
>>> soluzione
**Base case.** $8^0-1=0$.
---
**Step.** $8^{n+1}-1=8\cdot8^n-8+7=8(8^n-1)+7$: a sum of two multiples of $7$. $\square$
---
**In general.** $a^{n+1}-1=a(a^n-1)+(a-1)$: $a-1$ divides it. For $10^n-1$ it is $k=9$, and indeed we obtain $99\dots9$.
:::

::: esercizio Bernoulli's inequality [medio]
Prove that $(1+x)^n\ge1+nx$ for every $x\ge-1$ and every $n\ge0$. Where is $x\ge-1$ used?
>>> soluzione
**Base case.** $1\ge1$.
---
**Step.** $(1+x)^{n+1}=(1+x)^n(1+x)\ge(1+nx)(1+x)$. To multiply an inequality by $1+x$ we need $1+x\ge0$: here is the hypothesis.
---
**Expand.** $1+(n+1)x+nx^2\ge1+(n+1)x$, because $nx^2\ge0$. $\square$
---
**What it says.** Compound interest always exceeds simple interest, at the same rate.
:::

::: esercizio Sum of the cubes [avanzato]
Prove that $1^3+2^3+\dots+n^3=\left(\dfrac{n(n+1)}2\right)^2$. Then find how much must be added to the square of $T_n=\tfrac{n(n+1)}2$ to obtain that of $T_{n+1}$, without expanding the cubes.
>>> soluzione
**Base case.** $1=1^2$.
---
**Step.** $\dfrac{n^2(n+1)^2}4+(n+1)^3=\dfrac{(n+1)^2\left(n^2+4n+4\right)}4=\dfrac{(n+1)^2(n+2)^2}4$. $\square$
---
**In a drawing.** $T_{n+1}^2-T_n^2=(T_{n+1}-T_n)(T_{n+1}+T_n)$, another layer around a square. The difference is $n+1$.
---
**The sum.** $T_{n+1}+T_n=\tfrac{(n+1)(n+2+n)}2=(n+1)^2$. The product is $(n+1)^3$: the layer is a cube.
:::

## Did you get it? {#domande}

::: domanda Permitted assumption in the inductive step
In the induction step what may be used?
( ) That $P(n)$ is true for every $n$. | It is the whole thesis.
(x) That $P(n)$ is true for the $n$ under discussion. | From here $P(n+1)$ is derived, and nothing more.
( ) That $P(n+1)$ is true. | It is what must be proved.
:::

::: domanda Base case different from zero
It is proved that $P(7)$ is true and that $P(n)\to P(n+1)$ for every $n\ge4$. What can be concluded?
( ) $P(n)$ for every $n\ge4$. | Between $4$ and $6$ there is no base case, and the step only goes forward.
(x) $P(n)$ for every $n\ge7$. | We start from the base case and use the step from there on.
( ) Nothing, base case and step must start together. | It is enough that the step hold from the base case onwards.
:::

::: domanda Apparent regularity of a sequence
What does the sequence $1,2,4,8,16,31$ teach?
(x) A few agreeing cases suggest a formula, and the step decides it. | On trying the step we discover that the added regions double only at the beginning.
( ) Formulas with powers of two are unreliable. | $1+2+\dots+2^n=2^{n+1}-1$ is a theorem.
( ) At least ten cases are needed before trusting. | There are rules that give way after millions of cases.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Two checks are enough for infinitely many cases: the base case and the step.
- In the step we look at what is added in going from $n$ to $n+1$.
- $1+2+\dots+n=\tfrac{n(n+1)}2$; $1+3+\dots+(2n-1)=n^2$; $1+2+\dots+2^n=2^{n+1}-1$.
- Induction proves. To find the formula we need examples, drawings and prudence.
:::

**Before this lesson**: [Proof techniques](unit:logica-3).

**After this lesson**: [Strong induction and the least element principle](unit:induzione-e-ricorrenze-2); for programs, [Recursion and induction](unit:ricorsione-2).

**Further reading**: R. Courant and H. Robbins, *What Is Mathematics?*, chapter 1; G. Pólya, *Mathematical Discovery*.
