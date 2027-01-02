---
unit: successioni-e-serie-numeriche-1
titolo: Series and partial sums
sottotitolo: Infinite lists that aim at a number, and infinite sums that sometimes give a result
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Total distance of a bouncing ball
A ball falls from one metre and at every bounce rises to three quarters of the previous height. The bounces are infinitely many. How much ground does it cover in all? And how long does it take to stop?
:::

The sum has infinitely many terms, and common sense would suggest an infinite result. Zeno of Elea concluded that motion is impossible. The ball, however, stops, after seven metres of path and a little more than six seconds. Some infinite sums give a number and others grow without bound, even when the terms become tiny in both. Telling the two cases apart is the theme of this station, and it is needed every time a calculation repeats: interest, medicines, algorithms, signals.

## The idea in words {#idea}

::: idea A target and a tolerance
A sequence is a numbered list that goes on forever. It has limit $L$ if, once a tolerance as small as we like is chosen, from a certain position onwards all the terms lie within the tolerance. A **series** is a sum with infinitely many terms. We look at it as a sequence: the sums of the first terms, one after another. If those sums approach a number, that number is the sum of the series.
:::

Fill a glass by pouring each time half of what is missing: a half, a quarter, an eighth. The level always rises and the brim stays above. The sum of all the pourings is one full glass, the number towards which the level tends.

The analogy has two limits.

- The glass has a brim in sight. Usually the limit is unknown, and we must understand whether it exists before knowing it.
- Pouring a half, a third, a quarter, a fifth, the glass overflows, even though every pouring is smaller than the one before. Shrinking terms are necessary, and by themselves not sufficient.

## The guided experiment {#esperimento}

::: previsione Harmonic series
We add $1+\tfrac12+\tfrac13+\tfrac14+\dots$ without ever stopping. What happens?
( ) The sum settles near $2$.
( ) The sum settles near $15$.
(x) The sum exceeds any number.
( ) The result depends on the order.
>>> esito
After a million terms the sum is barely $14.39$, and it seems still. And yet it exceeds $100$, after about $1.5\cdot 10^{43}$ terms, then $1000$, and so on. The growth is extremely slow and has no ceiling. No numerical experiment can reveal it: an argument is needed.
:::

::: laboratorio successioni
{"termine":"1/n","vista":"somme","limite":null,"quanti":40,"scelte":[{"nome":"1/n","termine":"1/n","limite":null},{"nome":"1/n²","termine":"1/n^2","limite":1.6449},{"nome":"1/2ⁿ","termine":"1/2^n","limite":1}]}
---
The sticks are the terms, the points the sums. Compare the three series with $40$ and with $5000$ terms. In which do the sums stop moving? For the second, tighten the band: how many terms are needed for an error of one thousandth?
:::

The terms of the three series all go to zero, at different speeds. Those of $\tfrac1{2^n}$ halve at every step, and ten terms are enough for three decimals. Those of $\tfrac1{n^2}$ fall slowly: for an error of one thousandth about a thousand terms are needed. Those of $\tfrac1n$ fall too slowly, and the sum runs away. The speed at which the terms shrink decides everything.

## The formalism {#formalismo}

A sequence is written $a_1,a_2,a_3,\dots$ and its limit $\lim_{n\to\infty}a_n=L$, or $a_n\to L$. When the limit exists and is a number, the sequence **converges**. If the terms exceed every number we write $a_n\to+\infty$: the sequence **diverges**. It can also oscillate forever, like $1,-1,1,-1,\dots$

::: definizione Series and partial sums
The **partial sum** $S_n=a_1+a_2+\dots+a_n$ is the sum of the first $n$ terms. The series $\sum_{n=1}^{\infty}a_n$ converges if the sequence $S_n$ has a limit $S$, and $S$ is its sum.
:::

::: legge Geometric series
$1+q+q^2+q^3+\dots=\dfrac1{1-q}$ if $|q|<1$. For $|q|\ge 1$ the series has no finite sum.
:::

::: lettura The square filled by halves, halves, halves
{"w":412,"h":232,"items":[{"t":"rect","vuoto":true,"p":[106,16,200,200],"c":"accent","r":1,"parte":"t"},{"t":"rect","p":[106,16,100.0,200],"c":"force","r":1,"vuoto":true,"parte":"a"},{"t":"text","p":[156.0,122.0],"s":"½","size":30,"c":"force","parte":"a"},{"t":"rect","p":[206.0,16,100.0,100.0],"c":"force2","r":1,"vuoto":true,"parte":"b"},{"t":"text","p":[256.0,72.0],"s":"¼","size":26,"c":"force2","parte":"b"},{"t":"rect","p":[206.0,116.0,50.0,100.0],"c":"force3","r":1,"vuoto":true,"parte":"c"},{"t":"text","p":[231.0,172.0],"s":"⅛","size":21,"c":"force3","parte":"c"},{"t":"rect","p":[256.0,116.0,50.0,50.0],"c":"force4","r":1,"vuoto":true},{"t":"text","p":[281.0,147.0],"s":"1/16","size":13,"c":"force4"},{"t":"rect","p":[256.0,166.0,25.0,50.0],"c":"ax","r":1,"vuoto":true},{"t":"rect","p":[281.0,166.0,25.0,25.0],"c":"muted","r":1,"vuoto":true},{"t":"rect","p":[281.0,191.0,12.5,25.0],"c":"body","r":1,"vuoto":true}]}
---
$$\parte{a}{\frac12}+\parte{b}{\frac14}+\parte{c}{\frac18}+\dots=\parte{t}{1}$$

[a] $\tfrac12$ : the first half of the square
[b] $\tfrac14$ : half of what is missing
[c] $\tfrac18$ : half of the rest again
[t] $1$ : the whole square: what is missing drops below every threshold
:::

| Sequence | Behaviour | Series of the same terms |
|---|---|---|
| $\tfrac1{2^n}$ | tends to $0$ | converges to $1$ |
| $\tfrac1{n^2}$ | tends to $0$ | converges to $\tfrac{\pi^2}6\approx 1.645$ |
| $\tfrac1n$ | tends to $0$ | diverges |
| $\tfrac n{n+1}$ | tends to $1$ | diverges |
| $(-1)^n$ | oscillates | oscillates |

The fourth row contains a useful warning. If the terms approach a number different from zero, at every step we add almost that number, and the sum grows without bound. For a series to converge its terms must tend to zero; the third row shows that this may not be enough.

Two convergent series can be added term by term and multiplied by a number, and the results behave as expected. Removing or changing a finite number of terms modifies the sum and leaves convergence intact: what decides is always the tail, that is what happens from some point on.

::: approfondimento Zeno's paradox
Achilles chases the tortoise. When he reaches the point where it was, it is already a little ahead, and so on to infinity. The story lists infinitely many stages, and all together they last a finite time, because the times form a geometric series. Mathematics therefore solves one part of the paradox: the sum exists and can be calculated. The physical question remains: can space and time really be divided without end? No measurement has ever verified it below $10^{-19}$ metres. Analysis describes motion with a line without holes because it works excellently; that nature is made in this way is another claim.
:::

## The proofs {#dimostrazione}

**The geometric sum.** Let $S_n=1+q+\dots+q^{n-1}$. Then $qS_n=q+q^2+\dots+q^n$, and subtracting $(1-q)S_n=1-q^n$. If $q\neq1$, $S_n=\tfrac{1-q^n}{1-q}$. If $|q|<1$ the term $q^n$ tends to zero, and $\tfrac1{1-q}$ remains. $\square$

**The harmonic series diverges.** We group the terms in blocks: $\tfrac13+\tfrac14>\tfrac24$, then $\tfrac15+\dots+\tfrac18>\tfrac48$, then eight terms that exceed $\tfrac8{16}$. Every block, twice as long as the previous one, is worth more than $\tfrac12$. The blocks are infinitely many, hence the sum exceeds every number. The argument is Nicole Oresme's, from the fourteenth century. $\square$

## Worked examples {#esempi}

::: esempio Sum of a geometric series
The ball falls from $1$ m and rises every time to three quarters.

**The path.** One metre down, then every bounce counts twice: $1+2\left(\tfrac34+\tfrac9{16}+\dots\right)=1+2\cdot\dfrac{3/4}{1-3/4}=7$ m.

**The time.** A fall from height $h$ lasts $\sqrt{2h/g}$: the first $0.45$ s, and every duration is $\sqrt{0.75}\approx 0.866$ times the previous one.

**The sum.** $0.4515\cdot\dfrac{1+0.866}{1-0.866}\approx 6.3$ s. Infinitely many bounces in a little more than six seconds.
:::

::: esempio Accumulation of a drug
A medicine has a half-life of $6$ hours: in that time the quantity in the blood halves. $200$ mg are taken every $8$ hours. At what level does it settle?

**The ratio.** After $8$ hours the fraction $q=2^{-8/6}\approx 0.397$ remains.

**The build-up.** Just after a dose we have $200(1+q+q^2+\dots)=\dfrac{200}{1-q}\approx 332$ mg.

**The oscillation.** Just before the next dose $132$ remain. The level oscillates between the two values: it is the calculation behind the interval between one tablet and the next. The dosage is decided by the doctor, who also knows the rest.
:::

::: esempio Overhang of a stack of books
Stacking equal books, how far can the top one stick out from the edge?

**The rule.** The top book sticks out by $\tfrac12$ of its own length over the second, the second by $\tfrac14$ over the third, the third by $\tfrac16$, and so on.

**The sum.** $\tfrac12\left(1+\tfrac12+\tfrac13+\dots\right)$: with four books $1.04$ lengths, with thirty-one $2.01$.

**The limit.** There is none: with enough books we can stick out as far as we like. For ten lengths about $270$ million are needed.
:::

The program counts how many terms the harmonic series needs to pass some thresholds.

```python The series that grows slowly
from math import exp

s, n = 0.0, 0
for threshold in (2, 4, 8, 12, 16):
    while s <= threshold:
        n += 1
        s += 1 / n
    print(f"beyond {threshold:2}: {n:9,} terms, predicted {exp(threshold - 0.5772):12,.0f}")
>>> uscita
beyond  2:         4 terms, predicted            4
beyond  4:        31 terms, predicted           31
beyond  8:     1,674 terms, predicted        1,674
beyond 12:    91,380 terms, predicted       91,382
beyond 16: 4,989,191 terms, predicted    4,989,269
```

Every four more units require about fifty-five times more terms, that is $e^4$: the sum grows like a logarithm.

## Common mistakes {#errori}

::: errore Vanishing addends and convergence
The harmonic series is the counterexample to remember. The terms must tend to zero **fast enough**, and the third lesson measures how fast.
:::

::: errore Convergence inferred from a numerical computation
After a million terms the harmonic sum changes in the sixth decimal digit. A computer in floating point would end up stopping it for real, and the reason would be rounding.
:::

::: errore Geometric formula outside its domain
With $q=2$ the formula would give $1+2+4+\dots=-1$. Before applying it we check that $|q|<1$.
:::

## Exercises {#esercizi}

::: esercizio Limits of elementary sequences [base]
For every sequence find the limit, if it exists: $\tfrac{3n+5}{n}$; $\tfrac{(-1)^n}n$; $2^n$; $\cos(\pi n)$.
>>> soluzione
**The first two.** $3+\tfrac5n\to3$. The second changes sign and flattens on $0$.
---
**The others.** $2^n\to+\infty$. $\cos(\pi n)=(-1)^n$ oscillates between $1$ and $-1$: no limit.
:::

::: esercizio Sums of three geometric series [base]
Calculate $1+\tfrac13+\tfrac19+\dots$; $\tfrac12-\tfrac14+\tfrac18-\dots$; $0.3+0.03+0.003+\dots$
>>> soluzione
**The first.** $q=\tfrac13$: $\tfrac1{1-1/3}=\tfrac32$.
---
**The second.** We take out $\tfrac12$, with $q=-\tfrac12$: $\tfrac12\cdot\tfrac1{3/2}=\tfrac13$.
---
**The third.** $\tfrac{0.3}{0.9}=\tfrac13$: it is the decimal expansion of one third.
:::

::: esercizio Repeated division into equal parts [medio]
Three friends divide a cake into four parts and take one each. With the leftover part they repeat the game, and so on. How much cake does each one get? Check with a series.
>>> soluzione
**The quick argument.** The shares are always equal to one another, and the leftover tends to zero: $\tfrac13$.
---
**The series.** $\tfrac14+\tfrac1{16}+\tfrac1{64}+\dots=\dfrac{1/4}{1-1/4}=\tfrac13$.
:::

::: esercizio Telescoping series [medio]
Calculate $\sum_{n=1}^\infty\dfrac1{n(n+1)}$ by observing that $\dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1}$.
>>> soluzione
**The partial sums.** $\left(1-\tfrac12\right)+\left(\tfrac12-\tfrac13\right)+\dots+\left(\tfrac1n-\tfrac1{n+1}\right)=1-\tfrac1{n+1}$.
---
**The limit.** $1$. Since $\tfrac1{(n+1)^2}<\tfrac1{n(n+1)}$, it follows that $\sum\tfrac1{n^2}$ stays below $2$.
:::

::: esercizio Harmonic series without one digit [avanzato]
From the harmonic series we delete all the terms whose denominator contains the digit $9$. Prove that the remaining series converges.
>>> soluzione
**Counting by length.** The numbers with $k$ digits without the $9$ are $8\cdot 9^{k-1}$: eight choices for the first digit, nine for the others.
---
**Bounding.** Each is at least $10^{k-1}$, hence the block is worth at most $8\left(\tfrac9{10}\right)^{k-1}$.
---
**Adding the blocks.** $8\cdot\dfrac1{1-0.9}=80$: the sum stays below $80$.
---
**The surprise.** Among extremely long numbers almost all contain a $9$: the deleted terms are the great majority.
:::

## Did you get it? {#domande}

::: domanda Limits of a numerical check
A program adds a billion terms of a series and the result now changes only in the ninth digit. What can we conclude?
( ) The series converges. | The harmonic series behaves in this way too.
(x) Nothing certain about convergence. | We need an argument about the speed at which the terms fall.
( ) The sum is right to the ninth digit. | The remaining terms are infinitely many, and together they can weigh a lot.
:::

::: domanda Necessary condition for convergence
The terms of a series tend to $0.1$. The series:
( ) Converges to $0.1$. | $0.1$ is the limit of the terms; the sums take another path.
( ) Converges if the terms decrease. | Even decreasing, at every step at least one tenth is added.
(x) Diverges. | From some point on every ten terms the sum grows by almost one.
:::

::: domanda Ratio of a series from its sum
Which geometric series has sum $4$, with first term $1$?
(x) The one with $q=\tfrac34$. | $\tfrac1{1-q}=4$ gives $1-q=\tfrac14$.
( ) The one with $q=\tfrac14$. | The sum would be $\tfrac43$.
( ) The one with $q=4$. | With $q\ge 1$ the sum grows without bound.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Limit: from a certain position onwards all the terms lie within the chosen tolerance.
- A series is the sequence of its partial sums.
- Geometric series: $\tfrac1{1-q}$, if $|q|<1$.
- The terms must tend to zero, and fast enough: the harmonic series diverges.
:::

**Before this lesson**: [Completeness of the real numbers](unit:numeri-reali-e-complessi-1).

**After this lesson**: [Limit of a sequence](unit:successioni-e-serie-numeriche-2).

**Further reading**: R. Courant and H. Robbins, *What Is Mathematics?*, chapter 6; W. Dunham, *Journey through Genius*.
