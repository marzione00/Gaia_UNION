---
unit: numeri-reali-e-complessi-2
titolo: Least upper bound and completeness axiom
sottotitolo: What tells the real numbers from fractions, and four consequences used every day
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Bounded set without a maximum
A car accelerates and at every second its speed is $\tfrac{n}{n+1}$ of the declared top speed. What is the highest speed it reaches? If the answer “none” seems awkward, how can we describe the ceiling that holds it back?
:::

The values $\tfrac12,\tfrac23,\tfrac34,\dots$ all have a larger successor: the maximum is missing. And yet there is a ceiling, and it is $1$. We need a word for the ceiling that is grazed without being touched. That word, supremum, lets us say precisely what distinguishes the reals from the fractions, and from there we derive the tools of the whole of analysis.

## The idea in words {#idea}

::: idea Lowering the ceiling until it touches
An **upper bound** is a ceiling under which the whole set lies. There are infinitely many ceilings: if $5$ will do, so will $6$. The **supremum** is the lowest possible ceiling. Lower it even slightly, and someone sticks out.
:::

In a lift full of people, the lowest possible ceiling is at the height of the tallest. If the people are infinitely many, it may happen that each has someone taller beside them, and that all are below two metres. The ceiling can be placed at two metres, without anyone's hair brushing it.

The analogy has two limits.

- People are always finite in number, and among finitely many there is always a tallest. The distinction between maximum and supremum arises with infinite sets.
- A real ceiling stops when it touches. The mathematical one exists by axiom, and with fractions alone it can be missing.

## The guided experiment {#esperimento}

::: previsione Irrational supremum
Consider all the positive fractions whose square is less than $2$. What is their lowest ceiling, looking for it among the fractions?
( ) $1.41$
( ) $1.5$
( ) $\tfrac{17}{12}$
(x) It is missing: every rational ceiling can be lowered.
>>> esito
$1.41$ is too low, because $1.414$ still has a square less than $2$. $1.5$ and $\tfrac{17}{12}$ are ceilings, and below each there is another, for example $\tfrac{577}{408}$. The lowest ceiling is $\sqrt2$, which is absent among the fractions. In the reals the problem disappears.
:::

::: laboratorio successioni
{"termine":"n/(n+1)","limite":1,"eps":0.1,"quanti":40}
---
The green line is the ceiling. Try lowering it to $0.9$: from which term onwards do the points stick out? Put it back to $1$ and tighten $\varepsilon$: is there always a point closer than $\varepsilon$ to the ceiling?
:::

With the ceiling at $0.9$ all the terms from the tenth onwards stick out. With the ceiling at $1$ nobody does, and at every distance $\varepsilon$, however small, some term comes closer. These two observations together are the definition that follows.

## The formalism {#formalismo}

::: definizione Supremum
A set $A$ is **bounded above** if it has an upper bound. The **supremum** $s=\sup A$ is the smallest of the upper bounds: no element of $A$ exceeds $s$, and for every $\varepsilon>0$ there is $a\in A$ with $a>s-\varepsilon$. If $s$ belongs to $A$ it is the **maximum**. The **infimum** $\inf A$ is the greatest of the lower bounds.
:::

::: legge Axiom of completeness
Every non-empty set of real numbers that is bounded above has a real supremum.
:::

::: lettura The two halves of the definition
{"w":412,"h":232,"items":[{"t":"line","p":[30,214,392,214],"c":"muted","w":1.4},{"t":"line","p":[30,38,392,38],"c":"force","w":3,"parte":"m"},{"t":"text","p":[44,29],"s":"s","size":18,"i":true,"c":"force","parte":"m"},{"t":"line","p":[30,73.2,392,73.2],"c":"force2","w":2.2,"dash":true,"parte":"e"},{"t":"text","p":[34,66.2],"s":"s − ε","size":16,"i":true,"c":"force2","a":"start","parte":"e"},{"t":"circle","p":[104,126.0,4.6],"c":"ax","parte":"m"},{"t":"circle","p":[128,96.7,4.6],"c":"ax","parte":"m"},{"t":"circle","p":[152,82.0,4.6],"c":"ax","parte":"m"},{"t":"circle","p":[176,73.2,4.6],"c":"ax","parte":"m"},{"t":"circle","p":[200,67.3,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[224,63.1,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[248,60.0,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[272,57.6,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[296,55.6,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[320,54.0,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[344,52.7,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[368,51.5,4.6],"c":"force3","parte":"e"}]}
---
$$\parte{m}{a\le s}\;\text{for every }a\in A,\qquad \parte{e}{s-\varepsilon<a}\;\text{for some }a\in A$$

[m] $a\le s$ : nobody sticks out: $s$ is a ceiling
[e] $s-\varepsilon<a$ : lowering the ceiling by $\varepsilon$, someone sticks out
:::

If a set is unbounded we write $\sup A=+\infty$. It is a way of saying “no number acts as a ceiling”: $+\infty$ denotes a behaviour and stays outside the numbers.

| Set | Supremum | Maximum | Infimum | Minimum |
|---|---|---|---|---|
| $[0,1)$ | $1$ | missing | $0$ | $0$ |
| $\left\{\tfrac1n\right\}$ | $1$ | $1$ | $0$ | missing |
| $\{x: x^2<2\}$ | $\sqrt2$ | missing | $-\sqrt2$ | missing |
| $\mathbb N$ | $+\infty$ | missing | $0$ | $0$ |

From the axiom follow four facts in constant use.

1. **Archimedes.** For every real $x$ there is a larger integer. Hence $\tfrac1n$ drops below any $\varepsilon>0$.
2. **Density.** Between two different reals there is a rational, and also an irrational.
3. **Roots.** Every positive real has an $n$-th root.
4. **Nested intervals.** Closed intervals, each inside the previous one, have a point in common.

::: approfondimento Dedekind cuts
The axiom can also be proved, provided we build the real numbers starting from the fractions. Richard Dedekind did it in 1872 with a simple idea: cutting the line of the fractions into two parts, one entirely to the left of the other. If the cut falls on a fraction, it denotes that fraction. If it falls in a hole, the cut itself is promoted to a number. $\sqrt2$ becomes the pair of sets “fractions that are negative or whose square is less than $2$” and “all the others”. Operations are defined on the cuts, and the supremum of a set of numbers is the union of their left parts. Dedekind wrote that what had driven him was the discomfort of teaching differential calculus while leaning, at the decisive points, on a drawing.
:::

## The proofs {#dimostrazione}

**Archimedes.** Suppose $\mathbb N$ is bounded above, and let $s=\sup\mathbb N$. Then $s-1$ is too low, hence there is an integer $n>s-1$. It follows that $n+1>s$, and $n+1$ is an integer above the ceiling: a contradiction. $\square$

**Density of the rationals.** Let $a<b$. By Archimedes there is $n$ with $\tfrac1n<b-a$. The multiples of $\tfrac1n$ advance in steps shorter than the interval $(a,b)$, hence the first one to exceed $a$ falls before $b$. $\square$

**Nested intervals.** Let $[a_n,b_n]$ be the intervals. Every $b_m$ is an upper bound of all the $a_n$. Let $s=\sup\{a_n\}$: then $a_n\le s$ for every $n$, and $s\le b_m$ for every $m$, because $s$ is the smallest of the upper bounds. Hence $s$ lies in all the intervals. $\square$

**The root of two exists.** Let $s=\sup\{x:x^2<2\}$. If $s^2<2$, a small increase $h<1$ with $h<\tfrac{2-s^2}{2s+1}$ would give $(s+h)^2=s^2+h(2s+h)<2$, and $s$ would cease to be a ceiling. If $s^2>2$, a small decrease would give a lower ceiling. There remains $s^2=2$. $\square$

## Worked examples {#esempi}

::: esempio Computation and proof of a supremum
Find $\sup$ and $\inf$ of $A=\left\{\tfrac{3n+1}{n+2}: n\ge 1\right\}$.

**Rewrite.** $\tfrac{3n+1}{n+2}=3-\tfrac5{n+2}$: it increases with $n$, and stays below $3$.

**The infimum.** The first term, $\tfrac43$, is the minimum.

**The supremum.** $3$ is an upper bound. Given $\varepsilon$, we need $\tfrac5{n+2}<\varepsilon$, that is $n>\tfrac5\varepsilon-2$, and such an $n$ exists by Archimedes. Hence $\sup A=3$, and the maximum is missing.
:::

::: esempio Bisection method
Find a solution of $x^3=x+1$ to three decimals.

**The starting interval.** $f(x)=x^3-x-1$: $f(1)=-1$, $f(2)=5$. The curve goes from below to above zero.

**The step.** We look at the midpoint and keep the half in which the sign changes: $[1,\,1.5]$, $[1.25,\,1.5]$, $[1.25,\,1.375]$ and so on.

**How many steps.** After $n$ steps the interval has length $2^{-n}$. With $n=11$ it is less than $0.0005$, and we find $1.325$.

**What guarantees the result.** The intervals are nested: completeness ensures that they tighten on a true number.
:::

::: esempio Asymptotic estimate of a running time
An algorithm on $n$ data takes $T(n)=5n+20\sqrt n$ operations. What is the smallest constant $C$ for which $T(n)\le C\,n$ for every $n\ge 1$? And for $n\ge 100$?

**A supremum.** The best constant is $\sup\tfrac{T(n)}n=\sup\left(5+\tfrac{20}{\sqrt n}\right)$.

**The values.** The quantity decreases: the maximum is at the first value. $C=25$ from $n=1$, $C=7$ from $n=100$.

**The other side.** The infimum is $5$, never reached: no constant below $5$, and not even $5$, can be enough.
:::

The program runs bisection with decimal numbers and counts the steps.

```python Bisection
def bisection(f, a, b, tolerance):
    steps = 0
    while b - a > tolerance:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
        steps += 1
    return (a + b) / 2, steps

for tolerance in (1e-3, 1e-6, 1e-12):
    x, n = bisection(lambda x: x ** 3 - x - 1, 1, 2, tolerance)
    print(f"{tolerance:.0e}  {n:2} steps  {x:.12f}")
>>> uscita
1e-03  10 steps  1.324707031250
1e-06  20 steps  1.324717998505
1e-12  40 steps  1.324717957245
```

Ten steps for every three digits: it is slow and safe. The ancient method of the previous lesson is much faster and asks to start close by.

## Common mistakes {#errori}

::: errore Supremum mistaken for a maximum
$[0,1)$ has supremum $1$ and no maximum. In an optimisation problem the difference matters: the best value may be approached without any choice achieving it.
:::

::: errore Partial check of the definition
“$3$ is an upper bound” makes it a ceiling, one among infinitely many. To say that it is the lowest we must show that below it, at distance $\varepsilon$, someone sticks out.
:::

::: errore Nested open intervals
The intervals $\left(0,\tfrac1n\right)$ are nested and ever shorter, and no number lies in all of them. The missing point is precisely the end, $0$, which open intervals exclude.
:::

## Exercises {#esercizi}

::: esercizio Bounds, maximum and minimum of four sets [base]
Find supremum, infimum, maximum and minimum of $(2,5]$, $\left\{(-1)^n\right\}$, $\left\{1-\tfrac1n\right\}$ and $\{x:|x-1|<3\}$.
>>> soluzione
**The first two.** $(2,5]$: $\sup=\max=5$, $\inf=2$, no minimum. $\{(-1)^n\}$: maximum $1$, minimum $-1$.
---
**The others.** $\left\{1-\tfrac1n\right\}$: minimum $0$, $\sup=1$, no maximum. The last is $(-2,4)$: $\sup=4$, $\inf=-2$, neither maximum nor minimum.
:::

::: esercizio Term beyond which a tolerance holds [base]
For $\tfrac n{n+1}$ find the first $n$ that comes within less than $0.001$ of $1$.
>>> soluzione
**The distance.** $1-\tfrac n{n+1}=\tfrac1{n+1}$.
---
**The condition.** $\tfrac1{n+1}<0.001$ gives $n>999$, hence $n=1000$.
:::

::: esercizio Supremum of a sum of sets [medio]
Prove that $\sup(A+B)=\sup A+\sup B$, where $A+B$ contains all the sums $a+b$. Does the same hold for $\sup(f+g)$ of two functions?
>>> soluzione
**It is a ceiling.** $a\le\sup A$ and $b\le\sup B$ give $a+b\le\sup A+\sup B$.
---
**It is the lowest.** Given $\varepsilon$, choose $a>\sup A-\tfrac\varepsilon2$ and $b>\sup B-\tfrac\varepsilon2$: the sum exceeds $\sup A+\sup B-\varepsilon$.
---
**For functions.** Only $\sup(f+g)\le\sup f+\sup g$ holds, because $x$ is the same for both. With $f=\sin x$ and $g=-\sin x$: $0$ against $2$.
:::

::: esercizio Search for a value through thresholds [medio]
A sensor can only say whether the temperature exceeds a threshold that you choose. The temperature is between $0$ and $100$ degrees. How many measurements are needed to know it within an interval of $0.1$ degrees? And of $0.01$?
>>> soluzione
**The length.** After $n$ measurements the interval has length $\tfrac{100}{2^n}$.
---
**The numbers.** $2^n\ge 1000$ gives $n=10$; $2^n\ge 10\,000$ gives $n=14$.
---
**A link.** Every measurement carries one bit: it is the same calculation as the yes-or-no questions in the station on entropy.
:::

::: esercizio Fixed point of an increasing function [avanzato]
A function $f$ from $[0,1]$ to $[0,1]$ is increasing, possibly with jumps: $x\le y$ implies $f(x)\le f(y)$. Prove that there is $c$ with $f(c)=c$.
>>> soluzione
**The right set.** Let $A=\{x:x\le f(x)\}$. It contains $0$ and is bounded by $1$: there is $c=\sup A$.
---
**First half.** For every $x\in A$ we have $x\le c$, hence $x\le f(x)\le f(c)$. So $f(c)$ is an upper bound of $A$, and $c\le f(c)$.
---
**Second half.** From $c\le f(c)$ it follows that $f(c)\le f(f(c))$, hence $f(c)\in A$ and $f(c)\le c$. The two together give $f(c)=c$.
---
**Where it returns.** The same idea gives meaning to recursive programs and loops, as the least fixed point of a transformation.
:::

## Did you get it? {#domande}

::: domanda Gaps in the rational numbers
Why is the set of fractions with square less than $2$ the typical example?
( ) It is unbounded. | It lies entirely below $1.5$.
(x) It is bounded, and among the fractions the smallest upper bound is missing. | Its supremum is $\sqrt2$.
( ) It is empty. | It contains $1$, $1.4$ and infinitely many other fractions.
:::

::: domanda Upper bound and supremum
No element of $A$ exceeds $7$. What else is needed to say $\sup A=7$?
( ) That $7$ belongs to $A$. | It would be enough, and it asks too much: then $7$ would be the maximum.
( ) That $A$ is infinite. | $\{7\}$ is finite and has supremum $7$.
(x) That for every $\varepsilon>0$ there is an element of $A$ greater than $7-\varepsilon$. | In this way every lower ceiling fails.
:::

::: domanda Archimedean property
Is there a positive real number smaller than $\tfrac1n$ for every integer $n$?
(x) No. | If $x>0$, by Archimedes an integer exceeds $\tfrac1x$, and then $\tfrac1n<x$.
( ) Yes, $0.000\dots1$ with infinitely many zeros. | A digit after infinitely many zeros has no place: in the decimal expansion every digit has a finite position.
( ) Yes, the infimum of those numbers. | The infimum is $0$, and zero lies outside the positive numbers.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The supremum is the lowest ceiling: nobody exceeds it, and any $\varepsilon$ below it someone sticks out.
- The maximum is a supremum that belongs to the set.
- Completeness: non-empty bounded set, real supremum.
- From here come Archimedes, roots, bisection.
:::

**Before this lesson**: [Completeness of the real numbers](unit:numeri-reali-e-complessi-1).

**After this lesson**: [Powers, roots, complex exponentials](unit:numeri-reali-e-complessi-3).

**Further reading**: W. Rudin, *Principles of Mathematical Analysis*, chapter 1; M. Spivak, *Calculus*, chapter 8.
