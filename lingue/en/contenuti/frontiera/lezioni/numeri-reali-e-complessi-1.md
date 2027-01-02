---
unit: numeri-reali-e-complessi-1
titolo: Completeness of the real numbers
sottotitolo: Why fractions are not enough for measuring, and what is added to reach the real numbers
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Diagonal of the square and irrational numbers
A square tile has a side of one metre. How long is the diagonal? A folding ruler measures it very well. Is there a fraction that states that number exactly?
:::

Fractions are extremely dense: between any two there is always another. It seems impossible that they leave empty places. And yet the diagonal falls in one of those places, and the Pythagoreans, who discovered it, were shaken. The real numbers are born to fill the holes, and the whole of analysis rests on this fact. Without it, a simple equation can remain without a solution, a maximum can be missing, a sum that settles can head towards nothing.

## The idea in words {#idea}

::: idea An address that grows precise forever
A real number is a point of the line, and we reach it by tightening. It lies between $1$ and $2$; between $1.4$ and $1.5$; between $1.41$ and $1.42$; every extra digit divides the interval by ten. Fractions supply the posts of the fence. **Completeness** guarantees that, however we tighten, a point always remains inside.
:::

Think of a postal address written in pieces: country, city, street, number, floor, door. Every piece narrows the area, and in the end there is a single home.

The analogy has two limits.

- A postal address ends. That of a number such as $\sqrt2$ continues without end and without repeating.
- A postman can arrive at an empty plot. On the real line this is forbidden: to every well-built address there corresponds an inhabitant. With fractions alone many addresses lead to an empty plot.

## The guided experiment {#esperimento}

::: previsione Sequence of fractions with an irrational limit
We calculate $\left(1+\tfrac1n\right)^n$ for $n=1$, $2$, $3$ and so on. Every value is a fraction. What do these values do?
( ) They grow beyond every bound.
( ) They approach $1$, because the base approaches $1$.
( ) They approach a fraction.
(x) They approach a number that no fraction expresses.
>>> esito
The number is $e=2.71828\dots$. Every term is a fraction, they all increase and stay below $3$, and yet the point they tend to lies outside the fractions. A world made only of fractions would have here a sequence tightening around an empty place.
:::

::: laboratorio successioni
{"termine":"(1+1/n)^n","limite":2.7183,"eps":0.2,"quanti":40}
---
The green line is the proposed value, the band is $\varepsilon$ wide on each side. Tighten the band: from which index do the points stay inside? Then try proposing $2.6$ or $3$ and see what happens with a narrow band.
:::

With $\varepsilon=0.2$ a few terms are enough, with $\varepsilon=0.01$ more than a hundred. With a wrong value the wide band deceives and the narrow one unmasks: sooner or later all the points leave it. The number to which a sequence tends is the one that withstands every band, however thin. The station on sequences will turn this sentence into a definition.

## The formalism {#formalismo}

The sets of numbers widen every time an operation is left without an answer.

| Set | Born to | What is still missing |
|---|---|---|
| naturals $\mathbb N$ | count | $3-5$ |
| integers $\mathbb Z$ | subtract | $3:5$ |
| rationals $\mathbb Q$ | divide | the diagonal of the square |
| reals $\mathbb R$ | measure and take limits | $\sqrt{-1}$ |
| complexes $\mathbb C$ | solve every polynomial equation | order |

::: definizione Rational and irrational
A number is **rational** if it is the quotient of two integers. In decimal digits its expansion ends or repeats from some point on. A real number without this property is **irrational**.
:::

::: legge Nested interval property
Take closed intervals, each contained in the previous one, with lengths that shrink towards zero. There is one real number, and only one, that belongs to all of them. This is the **nested interval property**.
:::

::: lettura Writing a number is tightening
{"w":420,"h":212,"items":[{"t":"line","p":[46,44,374,44],"c":"force","w":3.4,"parte":"u"},{"t":"line","p":[46.0,35,46.0,53],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[78.8,39,78.8,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[111.6,39,111.6,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[144.4,39,144.4,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[177.2,39,177.2,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[210.0,39,210.0,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[242.8,39,242.8,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[275.6,39,275.6,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[308.4,39,308.4,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[341.2,39,341.2,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[374.0,35,374.0,53],"c":"force","w":1.8,"parte":"u"},{"t":"text","p":[46,28],"s":"1","size":15,"c":"force","parte":"u"},{"t":"text","p":[374,28],"s":"2","size":15,"c":"force","parte":"u"},{"t":"circle","p":[181.9,44,5],"c":"force4"},{"t":"line","p":[177.2,55,103.7,82],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[210.0,55,301.8,82],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[46,118,374,118],"c":"force2","w":3.4,"parte":"d"},{"t":"line","p":[46.0,109,46.0,127],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[78.8,113,78.8,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[111.6,113,111.6,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[144.4,113,144.4,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[177.2,113,177.2,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[210.0,113,210.0,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[242.8,113,242.8,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[275.6,113,275.6,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[308.4,113,308.4,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[341.2,113,341.2,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[374.0,109,374.0,127],"c":"force2","w":1.8,"parte":"d"},{"t":"text","p":[46,102],"s":"1.4","size":15,"c":"force2","parte":"d"},{"t":"text","p":[374,102],"s":"1.5","size":15,"c":"force2","parte":"d"},{"t":"circle","p":[92.6,118,5],"c":"force4"},{"t":"line","p":[78.8,129,60.4,156],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[111.6,129,258.5,156],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[46,192,374,192],"c":"force3","w":3.4,"parte":"c"},{"t":"line","p":[46.0,183,46.0,201],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[78.8,187,78.8,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[111.6,187,111.6,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[144.4,187,144.4,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[177.2,187,177.2,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[210.0,187,210.0,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[242.8,187,242.8,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[275.6,187,275.6,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[308.4,187,308.4,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[341.2,187,341.2,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[374.0,183,374.0,201],"c":"force3","w":1.8,"parte":"c"},{"t":"text","p":[46,176],"s":"1.41","size":15,"c":"force3","parte":"c"},{"t":"text","p":[374,176],"s":"1.42","size":15,"c":"force3","parte":"c"},{"t":"circle","p":[184.2,192,5],"c":"force4"},{"t":"text","p":[180,18],"s":"√2","size":17,"c":"force4"}]}
---
$$\sqrt2=\parte{u}{1}+\parte{d}{\frac4{10}}+\parte{c}{\frac1{100}}+\frac4{1000}+\dots$$

[u] $1$ : the number lies between $1$ and $2$
[d] $\tfrac4{10}$ : it lies between $1.4$ and $1.5$, because $1.4^2=1.96$ and $1.5^2=2.25$
[c] $\tfrac1{100}$ : it lies between $1.41$ and $1.42$
:::

The distance between two points of the line is the **absolute value** of the difference, $|a-b|$. The inequality $|x-a|<\varepsilon$ says that $x$ lies between $a-\varepsilon$ and $a+\varepsilon$: it is the band of the laboratory, written in symbols, and it will return in every lesson of analysis. The **triangle inequality** holds too, $|a+b|\le|a|+|b|$: going from one point to another through a third makes the way longer, or leaves it equal.

An irrational can still be named precisely: through an equation, like $\sqrt2$, a procedure that produces its digits, or a figure. Its infinite decimal expansion is only one of the possible descriptions.

::: approfondimento Uncountability of the reals
The fractions can be lined up and numbered: first those whose numerator and denominator add up to $2$, then to $3$, and so on. The reals cannot. Georg Cantor proved it with an idea that can be told in three lines. Suppose we have a list of all the numbers between $0$ and $1$, written in digits. We build a number whose first digit differs from the first digit of the first number, the second from the second of the second, and so on, using only the digits $4$ and $5$. This number differs from each of those listed, so the list was incomplete. Infinities have different sizes, and that of the reals is larger than that of the fractions. The same idea, applied to programs, will prove that there are problems no computer solves.
:::

## The proofs {#dimostrazione}

**$\sqrt2$ is irrational.** Suppose $\sqrt2=\tfrac pq$ with the fraction in lowest terms. Then $p^2=2q^2$, hence $p^2$ is even, and so is $p$: $p=2k$. Substituting, $4k^2=2q^2$, that is $q^2=2k^2$, and $q$ is even too. The fraction could be simplified by $2$, against the assumption. $\square$

**An expansion that repeats is a fraction.** Let $x=0.272727\dots$. Multiplying by $100$ the period lines up: $100x-x=27$, hence $x=\tfrac{27}{99}=\tfrac3{11}$. The same holds for every period. Conversely, dividing $p$ by $q$ the possible remainders are $q$: after at most $q$ steps a remainder reappears, and from there the digits repeat. $\square$

## Worked examples {#esempi}

::: esempio Babylonian method for roots
A method almost four thousand years old: for $\sqrt2$, if $x$ is too large then $\tfrac2x$ is too small, and their mean does better than both.

**Start.** $x=\tfrac32$. Then $\tfrac2x=\tfrac43$, and the mean is $\tfrac{17}{12}\approx 1.41667$.

**Second round.** $\tfrac{577}{408}\approx 1.4142157$: five correct decimals.

**Third round.** $\tfrac{665857}{470832}$: eleven correct decimals. Every value is a fraction, the number sought stays outside all of them.
:::

::: esempio Double writing of a decimal number
Many people feel that $0.999\dots$ is slightly less than $1$. How much less?

**The calculation.** If $x=0.999\dots$, then $10x-x=9$, hence $x=1$.

**The intervals.** The number lies between $0.9$ and $1$, between $0.99$ and $1$, and so on. By completeness the common point is only one, and $1$ belongs to all of them.

**The reading.** A number can have two decimal expansions. The number is the point, the digits are its address.
:::

::: esempio Propagation of a measurement error
A length is $x=12.4$ cm with an error of at most $0.05$; another is $y=7.8$ cm with the same error. How wrong can the sum be? And the difference?

**In symbols.** If $a$ and $b$ are the true values, $|x-a|\le 0.05$ and $|y-b|\le 0.05$.

**The sum.** $|(x+y)-(a+b)|\le|x-a|+|y-b|\le 0.1$.

**The difference.** The same bound, $0.1$: the errors add up even when the measurements are subtracted. On a difference of $4.6$ cm it weighs more than on a sum of $20.2$.
:::

The program applies the ancient method with exact fractions and prints by how much every square exceeds $2$.

```python Roots of two with fractions
from fractions import Fraction

x = Fraction(3, 2)
for turn in range(5):
    excess = x * x - 2
    digits = len(str(x.denominator))
    print(f"turn {turn}: denominator with {digits:2} digits, excess {float(excess):.1e}")
    x = (x + 2 / x) / 2
>>> uscita
turn 0: denominator with  1 digits, excess 2.5e-01
turn 1: denominator with  2 digits, excess 6.9e-03
turn 2: denominator with  3 digits, excess 6.0e-06
turn 3: denominator with  6 digits, excess 4.5e-12
turn 4: denominator with 12 digits, excess 2.5e-24
```

The correct digits double at every turn, and the excess never reaches zero.

## Common mistakes {#errori}

::: errore Equality in place of an approximation
$\sqrt2=1.41$ is false, $\sqrt2\approx 1.41$ is true. In a long calculation it is best to keep $\sqrt2$ to the end and round only once.
:::

::: errore Density confused with completeness
Between two fractions there is always another, and the holes remain. Density concerns pairs, completeness concerns processes that tighten without end.
:::

::: errore Root of a square and absolute value
$\sqrt{x^2}=|x|$. With $x=-3$ it is $3$. Writing $\sqrt{x^2}=x$ works on half of the line.
:::

## Exercises {#esercizi}

::: esercizio Fraction of a repeating decimal [base]
Write as fractions $0.454545\dots$ and $0.1666\dots$.
>>> soluzione
**The first.** $100x-x=45$, hence $x=\tfrac{45}{99}=\tfrac5{11}$.
---
**The second.** $100x-10x=16.666\dots-1.666\dots=15$, hence $x=\tfrac{15}{90}=\tfrac16$.
:::

::: esercizio Inequalities with the absolute value [base]
Describe as intervals the $x$ for which $|x-3|<0.5$ and those for which $|2x+1|\le 5$.
>>> soluzione
**The first.** Distance from $3$ less than $0.5$: $2.5<x<3.5$.
---
**The second.** $-5\le 2x+1\le 5$, hence $-3\le x\le 2$. It is the zone at distance at most $\tfrac52$ from $-\tfrac12$.
:::

::: esercizio Sum of rationals and irrationals [medio]
Can the sum of a rational and an irrational be rational? And the sum of two irrationals?
>>> soluzione
**The first.** If $r+x=s$ with $r$ and $s$ rational, then $x=s-r$ is rational. Hence never.
---
**The second.** Yes: $\sqrt2+(3-\sqrt2)=3$. It can also be irrational, like $\sqrt2+\sqrt2$.
:::

::: esercizio Irrationality of $\sqrt3$ [medio]
Prove that $\sqrt3$ is irrational. Where does the proof get stuck if we try it with $\sqrt4$?
>>> soluzione
**The fact needed.** If $3$ divides $p^2$, it divides $p$: a number with remainder $1$ or $2$ has a square with remainder $1$.
---
**The proof.** $p^2=3q^2$ gives $p=3k$, then $q^2=3k^2$, and $q$ too is a multiple of $3$: the fraction could be simplified.
---
**With four.** From $p^2=4q^2$ it follows only that $p$ is even: $2^2$ is divisible by $4$ and $2$ is not. The step stops, as it must, because $\sqrt4=2$.
:::

::: esercizio Dirichlet's approximation theorem [avanzato]
Prove that for every real $x$ and every positive integer $N$ there is a fraction $\tfrac pq$ with $1\le q\le N$ and $\left|x-\tfrac pq\right|\le\tfrac1{qN}$.
>>> soluzione
**The fractional parts.** Consider the fractional parts of $0,x,2x,\dots,Nx$: they are $N+1$ numbers between $0$ and $1$.
---
**The drawers.** Divide $[0,1)$ into $N$ equal parts. Two of those numbers fall in the same part: the fractional parts of $ix$ and $jx$, with $i<j$, are less than $\tfrac1N$ apart.
---
**The fraction.** With $q=j-i$ there is an integer $p$ for which $|qx-p|<\tfrac1N$. Dividing by $q$ we conclude.
---
**An example.** For $\pi$ and $N=7$ we find $\tfrac{22}7$, with error $0.0013$, much less than $\tfrac1{49}\approx 0.02$.
:::

## Did you get it? {#domande}

::: domanda Recognition of a rational number
Which of these numbers is rational?
( ) $\sqrt{10}$ | $10$ has no whole root, and its root is irrational.
(x) $0.123123123\dots$ | The digits repeat: it is $\tfrac{123}{999}=\tfrac{41}{333}$.
( ) $0.101001000100001\dots$ | There is a rule, and the blocks of zeros grow longer: no period.
:::

::: domanda Properties exclusive to the reals
Which statement is true for the reals and false for the rationals?
( ) Between two different numbers there is always another. | It holds in both: the mean is enough.
( ) Every number different from zero has an inverse. | It holds in both.
(x) Closed intervals, one inside the other and ever shorter, have a point in common. | With fractions the intervals around $\sqrt2$ tighten on an empty place.
:::

::: domanda Triangle inequality
$|x-2|<0.1$ and $|y-2|<0.1$. How far apart can $x$ and $y$ be at most?
(x) Less than $0.2$. | $|x-y|\le|x-2|+|2-y|$: we go through the centre.
( ) Less than $0.1$. | They can lie on the two opposite sides of $2$.
( ) Less than $0.01$. | Distances add up; the product is another matter.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Fractions are extremely dense and leave holes; $\sqrt2$, $\pi$ and $e$ sit in the holes.
- A decimal expansion that ends or repeats is a fraction, and conversely.
- Completeness: every process that tightens finds a point.
- $|x-a|<\varepsilon$ is the band around $a$, the brick of the whole of analysis.
:::

**After this lesson**: [Least upper bound and completeness axiom](unit:numeri-reali-e-complessi-2).

**Further reading**: R. Courant and H. Robbins, *What Is Mathematics?*, chapter 2; T. Dantzig, *Number: The Language of Science*.
