---
unit: anova-e-test-non-parametrici-4
titolo: Rank-based tests
sottotitolo: What remains of a test when of the numbers we keep only the place in the queue
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Effect of an outlier on the $t$ test
Two groups of five measurements: $3.1;\ 4.2;\ 5.0;\ 6.4;\ 7.7$ and $5.6;\ 6.9;\ 8.1;\ 9.3;\ 12$. The second is higher, and Student's test gives $p=0.055$. If the last value were $60$ in place of $12$ the difference between the means would be much larger, and Student's $p$ would rise to $0.29$. One more clue in favour has weakened the conclusion. Why?
:::

The far value moves the mean, and inflates the standard deviation even more. The test interprets it as noise. Whoever looked only at the order would see the same thing in the two cases: the largest number is in the second group, how large is irrelevant.

## The idea in words {#idea}

::: idea A race in which the finishing order counts
In a cross-country race between two teams the finishing places of the runners are added up, and the gaps stay out of the count. Whoever gets lost in the wood and arrives an hour later takes the last place, as if they had arrived a minute after the last but one. The stronger team occupies the low places. If the teams are equal, the places are distributed as by a draw, and a draw can be counted.
:::

The analogy has two limits.

- In the race the rules decide that places count. In the data the analyst decides it, and gives up knowing by how much one group exceeds the other in the original units.
- Two runners rarely arrive together. In rounded data ties are common, and all are given the mean of the places occupied.

## The guided experiment {#esperimento}

::: previsione Invariance of the ranks
The values are replaced with their places in the queue, from $1$ to $10$, and the sums of the places of the two groups are compared. Going from the last value $12$ to $60$, the $p$ of the test on the places
(x) stays identical.
( ) falls, because the difference is larger.
( ) rises like Student's.
( ) becomes impossible to calculate.
>>> esito
It stays $0.056$. The value occupies the tenth place in both cases. With clean data the test on the places gives almost the same result as Student's, and a value gone mad leaves it unmoved.
:::

::: laboratorio varianza
{"vista":"posti","gruppi":[[3.1,4.2,5,6.4,7.7],[5.6,6.9,8.1,9.3,12]],"nomi":["A","B"],"estremo":null,"massimo":60}
---
Move the largest value away and compare the two $p$. Then bring it back until it passes the others one at a time: when do the places change? Count the pairs, one from A and one from B, in which A wins.
:::

## The formalism {#formalismo}

The **rank** of a datum is its place in the queue of all the data, starting from the smallest; those that tie receive the mean of the places occupied.

::: definizione Mann-Whitney test
Given two groups of $n$ and $m$ observations, $U$ is the number of pairs, one per group, in which the first wins; ties count a half. With $R$ the sum of the ranks of the first group, $U=R-\tfrac{n(n+1)}2$. If the two populations are equal, all the $\binom{n+m}n$ arrangements of the places are equally probable.
:::

::: lettura From the values to the places
{"w":430,"h":200,"items":[{"t":"line","p":[24,48,414,48],"c":"muted","w":1.6},{"t":"line","p":[24,150,414,150],"c":"muted","w":1.6},{"t":"text","p":[24,24],"s":"the values","size":14,"c":"muted","a":"start"},{"t":"text","p":[24,192],"s":"the ranks","size":14,"c":"muted","a":"start"},{"t":"line","p":[69.4,54,42.0,144],"c":"force","w":1.8,"parte":"a"},{"t":"circle","p":[69.4,48,5.5],"c":"force","parte":"a"},{"t":"circle","p":[42.0,150,5.5],"c":"force","parte":"a"},{"t":"text","p":[42.0,172],"s":"1","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[91.2,54,81.5,144],"c":"force","w":1.8,"parte":"a"},{"t":"circle","p":[91.2,48,5.5],"c":"force","parte":"a"},{"t":"circle","p":[81.5,150,5.5],"c":"force","parte":"a"},{"t":"text","p":[81.5,172],"s":"2","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[107.0,54,121.0,144],"c":"force","w":1.8,"parte":"a"},{"t":"circle","p":[107.0,48,5.5],"c":"force","parte":"a"},{"t":"circle","p":[121.0,150,5.5],"c":"force","parte":"a"},{"t":"text","p":[121.0,172],"s":"3","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[118.9,54,160.5,144],"c":"force2","w":1.8,"parte":"b"},{"t":"circle","p":[118.9,48,5.5],"c":"force2","parte":"b"},{"t":"circle","p":[160.5,150,5.5],"c":"force2","parte":"b"},{"t":"text","p":[160.5,172],"s":"4","size":14.5,"c":"force2","parte":"b"},{"t":"line","p":[134.7,54,200.0,144],"c":"force","w":1.8,"parte":"a"},{"t":"circle","p":[134.7,48,5.5],"c":"force","parte":"a"},{"t":"circle","p":[200.0,150,5.5],"c":"force","parte":"a"},{"t":"text","p":[200.0,172],"s":"5","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[144.6,54,239.5,144],"c":"force2","w":1.8,"parte":"b"},{"t":"circle","p":[144.6,48,5.5],"c":"force2","parte":"b"},{"t":"circle","p":[239.5,150,5.5],"c":"force2","parte":"b"},{"t":"text","p":[239.5,172],"s":"6","size":14.5,"c":"force2","parte":"b"},{"t":"line","p":[160.5,54,279.0,144],"c":"force","w":1.8,"parte":"a"},{"t":"circle","p":[160.5,48,5.5],"c":"force","parte":"a"},{"t":"circle","p":[279.0,150,5.5],"c":"force","parte":"a"},{"t":"text","p":[279.0,172],"s":"7","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[168.4,54,318.5,144],"c":"force2","w":1.8,"parte":"b"},{"t":"circle","p":[168.4,48,5.5],"c":"force2","parte":"b"},{"t":"circle","p":[318.5,150,5.5],"c":"force2","parte":"b"},{"t":"text","p":[318.5,172],"s":"8","size":14.5,"c":"force2","parte":"b"},{"t":"line","p":[192.1,54,358.0,144],"c":"force2","w":1.8,"parte":"b"},{"t":"circle","p":[192.1,48,5.5],"c":"force2","parte":"b"},{"t":"circle","p":[358.0,150,5.5],"c":"force2","parte":"b"},{"t":"text","p":[358.0,172],"s":"9","size":14.5,"c":"force2","parte":"b"},{"t":"line","p":[404.0,54,397.5,144],"c":"force2","w":1.8,"parte":"b"},{"t":"circle","p":[404.0,48,5.5],"c":"force2","parte":"b"},{"t":"circle","p":[397.5,150,5.5],"c":"force2","parte":"b"},{"t":"text","p":[397.5,172],"s":"10","size":14.5,"c":"force2","parte":"b"},{"t":"text","p":[404.0,32],"s":"20","size":15,"c":"force2","parte":"b"}]}
---
$$U=\parte{a}{(1+2+3+5+7)}-\frac{5\cdot 6}2=3\qquad\frac U{\parte{a}{5}\cdot\parte{b}{5}}=0.12$$

[a] $\text{first group}$ : places $1,2,3,5,7$: it wins $3$ pairs out of $25$
[b] $\text{second group}$ : places $4,6,8,9,10$; the value $20$ is only the tenth
:::

For large groups $U$ is almost normal, with mean $\tfrac{nm}2$ and variance $\tfrac{nm(n+m+1)}{12}$. The share $\tfrac U{nm}$ is a measure of the effect that is easy to read: the probability that a datum of the first group exceeds one of the second.

| With the values | With the ranks |
|---|---|
| Student, two groups | Mann and Whitney |
| Student, pairs | Wilcoxon: ranks of the differences without sign, then those of the positive ones are added |
| analysis of variance | Kruskal and Wallis |
| correlation | Spearman: the correlation between the ranks |

**How much it costs to give up the values.** Less than it seems. For bell-shaped data the test on the ranks has an efficiency of $\tfrac3\pi\approx 0.955$: $105$ data are needed where Student wants $100$. For data with heavy tails it is much better, and in no case does the efficiency fall below $0.864$.

**What it tests.** “The two populations are equal.” If one differs only by a shift, the test also concerns the medians. If the shapes are different it may signal a difference even with equal medians.

::: approfondimento Frank Wilcoxon
Frank Wilcoxon was a chemist and tested insecticides and fungicides for an American company. He had to compare treatments by the dozen, and Student's calculations by hand were long. In $1945$ he proposed in four pages to replace the numbers with their places and add those: a pencil and a small table were enough. He was convinced he had found a somewhat rough shortcut. Two years later Henry Mann and his student Donald Whitney studied the same idea with the tools of mathematics, and in the following years it was discovered that the shortcut loses very little when Student is at its best, and often beats it when it is in difficulty.
:::

## The proofs {#dimostrazione}

**The law of $U$ is the same for all data.** If the $N=n+m$ observations are independent and with the same continuous law, every order is equally probable, by symmetry. So the set of the places of the first group is a subset of $n$ elements out of $N$ chosen at random, whatever the law of the data. $\square$

**Mean and variance.** A place taken at random has mean $\tfrac{N+1}2$ and variance $\tfrac{N^2-1}{12}$. The sum $R$ of $n$ places drawn without repetition has mean $\tfrac{n(N+1)}2$, and variance $n\cdot\tfrac{N^2-1}{12}\cdot\tfrac{N-n}{N-1}=\tfrac{nm(N+1)}{12}$. Subtracting $\tfrac{n(n+1)}2$ the mean becomes $\tfrac{n(N+1)}2-\tfrac{n(n+1)}2=\tfrac{nm}2$. $\square$

**Why $R$ counts the pairs won.** The place of a datum of the first group is one, plus the teammates it exceeds, plus the opponents it exceeds. Adding over the data of the first group, the first two pieces give $1+2+\dots+n$, the third $U$. $\square$

## Worked examples {#esempi}

::: esempio Application of the Mann-Whitney test
Carry out the Mann and Whitney test on the two groups of the problem, counting the arrangements.

**The pairs.** $6.4$ beats $5.6$; $7.7$ beats $5.6$ and $6.9$; the other three values of A always lose. $U=3$ out of $25$.

**The arrangements.** They are $\binom{10}5=252$. Those with $U=0,1,2,3$ are $1,1,2,3$: in all $7$.

**The p-value.** With the two tails $\tfrac{14}{252}\approx 0.056$.
:::

::: esempio Signed-rank test
Darwin's fifteen differences had $p=0.050$ with Student and $0.007$ with the signs alone. What does Wilcoxon's test say?

**The ranks.** The differences are sorted without sign. The two negative ones, $-6.0$ and $-8.375$, occupy places $10$ and $14$: sum $24$. The positive ones have the rest, $120-24=96$.

**The p-value.** Among the $2^{15}$ ways of assigning the signs, those at least this unbalanced give $p\approx 0.041$.

**The reading.** The signs ignore that the two defeats are among the largest; Student feels them in full; the ranks lie in between. Choosing the test after seeing the three $p$ would be cheating.
:::

The program lists the $252$ arrangements, and then shows that an extreme value leaves the result still.

```python Counting the pairs won
from itertools import combinations

def won(a, b):
    return sum((x > y) + (x == y) / 2 for x in a for y in b)

def exact(a, b):
    everyone, n = a + b, len(a)
    centre = n * len(b) / 2
    seen = abs(won(a, b) - centre)
    cases = extremes = 0
    for s in combinations(range(len(everyone)), n):
        p = [everyone[i] for i in s]
        q = [everyone[i] for i in range(len(everyone)) if i not in s]
        cases += 1
        extremes += abs(won(p, q) - centre) >= seen
    return won(a, b), extremes, cases, round(extremes / cases, 3)

A = [3.1, 4.2, 5.0, 6.4, 7.7]
print(exact(A, [5.6, 6.9, 8.1, 9.3, 12]))
print(exact(A, [5.6, 6.9, 8.1, 9.3, 60]))
print(exact([1, 2, 3], [4, 5, 6]))
>>> uscita
(3.0, 14, 252, 0.056)
(3.0, 14, 252, 0.056)
(0.0, 2, 20, 0.1)
```

The last line shows the limit of tiny samples: with three against three even perfect separation has $p=0.1$.

## Common mistakes {#errori}

::: errore Rank test with invalid data
Ranks defend against far values and strange shapes. Observations linked to one another or badly chosen groups deceive them as much as Student.
:::

::: errore $p$-value without an effect size
A test on the ranks is silent about the size of the effect. Beside it we write the medians, the typical difference and the share of pairs won.
:::

::: errore Complete absence of assumptions presumed
The hypothesis of the bell falls. There remain the independence of the data and, to speak of medians, that the two shapes are similar.
:::

## Exercises {#esercizi}

::: esercizio Assignment of ranks with ties [base]
Assign the ranks to $3;\ 5;\ 5;\ 8;\ 1$. What is their sum, and why does it stay the same even with ties?
>>> soluzione
**The ranks.** $2;\ 3.5;\ 3.5;\ 5;\ 1$.
---
**The sum.** $15=\tfrac{5\cdot6}2$. Giving two data the mean of places $3$ and $4$ keeps their sum.
:::

::: esercizio Computation of the $U$ statistic [base]
For $A=\{2,4,5\}$ and $B=\{1,3,6\}$ calculate $U$ by counting the pairs and then with the formula of the ranks. What share of pairs does A win?
>>> soluzione
**The pairs.** $2$ beats $1$; $4$ beats $1$ and $3$; $5$ beats $1$ and $3$: $U=5$.
---
**The ranks.** The places of A are $2,4,5$: $11-6=5$.
---
**The share.** $\tfrac59\approx 0.56$: almost even.
:::

::: esercizio Minimum attainable $p$-value [medio]
Calculate the minimum two-tailed $p$ for $3$ against $3$, $4$ against $4$ and $5$ against $5$. From which number can an experiment get below $0.05$? And below $0.01$?
>>> soluzione
**The minimums.** $\tfrac2{20}=0.10$; $\tfrac2{70}\approx 0.029$; $\tfrac2{252}\approx 0.0079$.
---
**The answers.** From four per group, and from five.
:::

::: esercizio Wilcoxon test on six differences [medio]
The differences of six pairs are $1.2;\ -0.4;\ 2.1;\ 0.9;\ 3.0;\ 0.7$. Carry out Wilcoxon's test counting the possible signs.
>>> soluzione
**The ranks.** In absolute value: $0.4\to1$, $0.7\to2$, $0.9\to3$, $1.2\to4$, $2.1\to5$, $3.0\to6$. The sum of the negative ones is $1$.
---
**The cases.** Among the $64$ ways of choosing the signs, the sum of the negative ones is at most $1$ in two: no negative one, or only the smallest.
---
**The p-value.** $\tfrac{2\cdot 2}{64}\approx 0.063$.
:::

::: esercizio Spearman's coefficient [avanzato]
Without ties show that the correlation between two lists of ranks is $1-\dfrac{6\sum d_i^2}{n(n^2-1)}$, with $d_i$ the difference of the places. Calculate it for the orders $1,2,3,4,5$ and $2,1,4,3,5$.
>>> soluzione
**The basis.** The two lists contain the same numbers from $1$ to $n$, so they have the same mean and the same sum of squared deviations, $S=\tfrac{n(n^2-1)}{12}$.
---
**The differences.** With $u_i$ and $v_i$ the deviations from the mean, $\sum d_i^2=\sum(u_i-v_i)^2=2S-2\sum u_iv_i$.
---
**The correlation.** $\tfrac{\sum u_iv_i}S=1-\tfrac{\sum d_i^2}{2S}$, which is the formula.
---
**The example.** $\sum d_i^2=1+1+1+1+0=4$: $1-\tfrac{24}{120}=0.8$.
:::

## Did you get it? {#domande}

::: domanda Settings favourable to ranks
In which situation is the test on the ranks clearly preferable to Student's?
( ) Two groups of three observations. | With three against three ranks cannot go below $0.1$.
(x) Fifteen waiting times per group, with a few huge values. | The huge values inflate the standard deviation and leave the places still.
( ) A thousand almost normal measurements per group. | The two tests would give the same answer, and means are easier to tell.
:::

::: domanda Ordinal data
The customers answer “poor, fair, good, excellent”. Why are ranks suitable?
( ) The answers are words, and with words every calculation is forbidden. | They can be counted and, here, ordered.
( ) Because there are no ties. | With four answers there are very many ties, and the formula corrects for them.
(x) The answers have an order, and nobody knows whether the step from fair to good is worth as much as that from good to excellent. | Ranks use only what is known.
:::

::: domanda Monotone transformations and ranks
The logarithm of all the data, positive, is taken. What happens to $U$ and to Student's $t$?
(x) $U$ stays the same, $t$ changes. | The logarithm is increasing and keeps the order; the distances change.
( ) Both stay the same. | Means and standard deviations of the logarithms are different.
( ) Both change. | The order stays the same, and $U$ with it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Replacing the values with the places, a far datum counts as much as the last in the queue.
- If the groups are equal all the arrangements are equally probable, and $p$ is obtained by counting.
- We lose very little with bell-shaped data and gain with heavy tails.
- The share of pairs won says how large the effect is.
:::

**Before this lesson**: [Comparisons, blocks, interactions](unit:anova-e-test-non-parametrici-3); [Quantiles, deviations, skewness](unit:statistica-descrittiva-2).

**After this lesson**: [Decomposition of a series](unit:serie-temporali-1).

**Further reading**: F. Wilcoxon, “Individual Comparisons by Ranking Methods”, *Biometrics Bulletin*, 1945; M. Hollander, D. A. Wolfe and E. Chicken, *Nonparametric Statistical Methods*, chapters 3 and 4.
