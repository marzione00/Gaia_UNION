---
unit: alberi-ed-ensemble-3
titolo: The opinion of many
sottotitolo: Random forests: why it pays for the trees to disagree
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema A hundred unstable trees
A tree changes its face as soon as a few data change. It looks like a defect without remedy. What if instead of one tree you grew a hundred, each on slightly different data, and had them vote?
:::

The data, however, are what they are: a hundred flowers, once only. And a hundred almost equal trees almost always vote together, so the vote adds little. We need to obtain **different** trees from a single set of data.

## The idea in words {#idea}

::: idea The weight of the ox
At a country fair hundreds of people bet on the weight of an ox. The estimates go from ridiculous to excellent. Yet the middle estimate is wrong by less than one per cent. Those who exaggerate and those who underestimate balance out, **provided each is wrong on their own account**. If everyone had listened to the same expert before betting, the crowd would be worth as much as the expert.
:::

The analogy has two limits.

- The trees look at the same data. Their errors resemble each other, and the balancing is partial.
- The crowd balances random errors. An error common to everyone stays whole.

## The guided experiment {#esperimento}

::: previsione Less choice, better result?
Every tree grows on a hundred points drawn again at random. At every cut it may choose between the two available measurements, or must use one drawn at random. In which case does the vote of a hundred trees err less?
( ) When it can choose: every tree is better.
(x) When the measurement is drawn at random: every tree is a little worse, and they are more different.
( ) It is the same, because there are a hundred trees.
( ) Both err more than a single tree.
>>> esito
On the thousand new points a single tree errs on average $17.6\%$ with free choice and $18.3\%$ with the measurement at random. The vote of a hundred trees reaches $16.4\%$ in the first case and $13.4\%$ in the second.
:::

::: laboratorio alberi
{"vista":"foresta"}
---
Add trees and watch the border lose its corners. Then allow a single measurement at every cut, and compare the two errors.
:::

## The formalism {#formalismo}

::: definizione Random forest
For every tree, from $1$ to $B$:

1. we draw $n$ cases with replacement from the $n$ available;
2. we grow a large tree, and at every node we choose at random $m$ measurements out of $p$, among which to look for the best question.

For a new case the trees vote. If we predict a number, we take the mean.
:::

With $m=p$ the method is called **bagging**, from *bootstrap aggregating*. Usually we take $m\approx\sqrt p$ for classes and $m\approx\tfrac p3$ for numbers.

::: legge The mean of predictions that resemble each other
$$\operatorname{Var}(\bar T)=\parte{r}{\rho\,\sigma^2}+\parte{b}{\frac{1-\rho}{B}\,\sigma^2}$$

[r] parte che resta : part that stays : the common errors, which no number of trees removes
[b] parte che sparisce : part that vanishes : it falls as $1/B$ and with a few hundred trees is almost zero
:::

Here $\sigma^2$ is the variance of one tree and $\rho$ the correlation between two trees. Choosing few measurements at every node raises $\sigma^2$ a little and lowers $\rho$. In the laboratory the correlation between the errors falls from $0.54$ to $0.44$, and it is enough to win.

**The free test.** Drawing $n$ cases again, about $37\%$ stays out of every tree. For every case only the trees that have not seen it vote: it is the **out-of-bag** error, a validation that costs no extra data.

**Which measurements matter.** The forest is not read like a tree. We can however shuffle one column at random and see how much the out-of-bag error worsens: it is permutation importance. If two columns say the same thing, shuffling only one does little harm, and both seem useless.

| | One tree | A forest |
|---|---|---|
| bias | low, if it is large | the same |
| variance | high | much lower |
| readable | yes | hardly |
| choices to make | how much to prune | $m$, and enough trees |

::: approfondimento Vox populi
In $1907$ Francis Galton collected the tickets of a competition at the cattle fair in Plymouth: $787$ people had estimated the weight of a slaughtered ox. The middle estimate was $1207$ pounds, the weight $1198$. Galton, sceptical about the judgement of ordinary people, was struck by it and wrote so. In $1996$ Leo Breiman made it a method for unstable models. The idea of drawing the measurements at random too came from Tin Kam Ho in $1995$, and in $2001$ Breiman joined the two in today's random forests.
:::

## The proofs {#dimostrazione}

**The variance of the mean.** With $B$ predictions of variance $\sigma^2$ and pairwise covariance $\rho\sigma^2$,

$$\operatorname{Var}(\bar T)=\frac1{B^2}\big[B\sigma^2+B(B-1)\rho\sigma^2\big]=\rho\sigma^2+\frac{1-\rho}B\sigma^2.\qquad\square$$

**Who stays out.** A case escapes one draw with probability $1-\tfrac1n$, and all of them with $\big(1-\tfrac1n\big)^n\to e^{-1}\approx 0.368$. $\square$

**The mean is never worse than the individuals, on average.** For a true value $y$, and predictions $t_b$ with mean $\bar t$,

$$(\bar t-y)^2=\frac1B\sum_b(t_b-y)^2-\frac1B\sum_b(t_b-\bar t)^2.$$

We obtain it by expanding $(t_b-\bar t+\bar t-y)^2$, where the cross term vanishes in the sum. The error of the group is the mean error of the individuals **minus their disagreement**. $\square$

## Worked examples {#esempi}

::: esempio An independent jury
Every juror errs with probability $0.3$, and on their own account. How often is the majority of $3$, of $11$, of $101$ wrong?

**Three.** $3\cdot0.3^2\cdot0.7+0.3^3=0.216$.

**Eleven and a hundred and one.** Summing the binomial terms: $0.078$ and about $0.00001$.

**The reading.** With independent jurors the error plummets. It is Condorcet's jury theorem, of $1785$. A forest falls much more slowly, because its trees resemble each other.
:::

::: esempio More trees or more different trees
A tree has variance $1$ and the correlation is $0.5$. What is the variance with $10$, $100$, infinitely many trees? And if we lower the correlation to $0.3$ paying a variance of $1.1$, with $100$ trees?

**With $\rho=0.5$.** $0.55$; $0.505$; $0.5$.

**With $\rho=0.3$.** $1.1\cdot\big(0.3+\tfrac{0.7}{100}\big)\approx 0.338$.

**The reading.** Beyond a hundred trees we gain almost nothing. Diversity, instead, moves the floor.
:::

::: esempio Two estimates of the same error
In the laboratory, with a hundred trees and one measurement at random, the out-of-bag error is $9\%$ and that on the thousand new points $13.4\%$. Do they contradict each other?

**The uncertainty.** The first comes from a hundred cases: the standard error is $\sqrt{\tfrac{0.09\cdot0.91}{100}}\approx 2.9$ points. The second from a thousand: about $1.1$.

**The gap.** $4.4$ points against $\sqrt{2.9^2+1.1^2}\approx 3.1$: one standard error and a half.

**The reading.** They are compatible. The free test is honest, and with few data stays as uncertain as any other.
:::

```python A jury that copies
from math import comb

def majority(n, p):
    return sum(comb(n, k) * p**k * (1 - p)**(n - k) for k in range(n // 2 + 1, n + 1))

p = 0.3
print("copies n=1  n=11  n=101  n=1001")
for c in (0, 0.1, 0.3, 0.5):
    row = []
    for n in (1, 11, 101, 1001):
        rumour_wrong = majority(n, c + (1 - c) * p)
        rumour_right = majority(n, (1 - c) * p)
        row.append(p * rumour_wrong + (1 - p) * rumour_right)
    print(f"{c:4.0%}  ", "  ".join(f"{r:.3f}" for r in row))
>>> uscita
copies n=1  n=11  n=101  n=1001
  0%   0.300  0.078  0.000  0.000
 10%   0.300  0.090  0.001  0.000
 30%   0.300  0.169  0.174  0.221
 50%   0.300  0.257  0.300  0.300
```

Every juror, with probability $c$, repeats a common rumour instead of judging. The rumour too is wrong three times out of ten. With half of them copying, a thousand jurors are worth as much as the rumour. In the row of $30\%$ something curious happens: a thousand jurors do worse than eleven. When the rumour is wrong, every juror is wrong with probability $0.51$, and a large crowd turns that extra point into an almost certain verdict. A small crowd, noisier, is sometimes saved.

## Common mistakes {#errori}

::: errore Fearing too many trees
Adding trees does not lead to learning by heart: the error settles. The limit is computing time. What may be too large are the individual trees, and the mean usually forgives it.
:::

::: errore Expecting a crowd from a hundred copies
A hundred models trained on the same data in the same way give the same answer. The gain comes from disagreement, so it must be provoked.
:::

::: errore Predicting outside the data
A forest averages leaves, and every leaf is a mean of data seen. However far away we ask, the answer stays inside the range of the observed values.
:::

## Exercises {#esercizi}

::: esercizio Three jurors [base]
Three independent jurors each err with probability $0.2$. How often is the majority wrong? And if they err with probability $0.6$?
>>> soluzione
**Good ones.** $3\cdot0.04\cdot0.8+0.008=0.104$: about half.
---
**Worse than a coin.** $3\cdot0.36\cdot0.4+0.216=0.648$: the vote amplifies incompetence too.
:::

::: esercizio Who judges whom [base]
A forest of $300$ trees grows on $1000$ cases. On average, how many different cases does a tree see? How many trees judge a case in the out-of-bag test?
>>> soluzione
**The cases.** $1000\,(1-0.999^{1000})\approx 632$.
---
**The trees.** $300\cdot0.368\approx 110$.
:::

::: esercizio A bossy measurement [medio]
Among $16$ measurements one is much more useful than the others. In bagging, from which question do almost all the trees begin? With $m=4$ measurements at random, in how many trees is the strong measurement available at the root? Why can it be a good thing?
>>> soluzione
**In bagging** almost all begin from the strong measurement: very similar trees, high $\rho$.
---
**With $m=4$.** It is available with probability $\tfrac4{16}=25\%$. Three trees out of four begin from another question.
---
**The good.** The weak measurements can speak, and the errors resemble each other less. Lower down the strong measurement will have other chances.
:::

::: esercizio How many trees are enough [medio]
With $\rho=0.4$ and $\sigma^2=1$, how many trees are needed for the variance to exceed its limit by less than $5\%$? With which $\rho$ is the limit halved?
>>> soluzione
**The limit** is $0.4$. We need $\tfrac{0.6}B<0.05\cdot0.4=0.02$, that is $B>30$.
---
**Halving.** With $\rho=0.2$, if $\sigma^2$ stays the same: no number of trees would do it alone.
:::

::: esercizio The value of disagreement [avanzato]
Three models predict $8$, $11$, $14$; the true value is $12$. Check that the squared error of the mean is the mean error minus the disagreement. Then show with an example that for the **vote** between classes a similar guarantee is missing.
>>> soluzione
**The individuals.** $16$, $1$, $4$: on average $7$. **The mean** is $11$, with error $1$.
---
**The disagreement.** $\tfrac{9+0+9}3=6$, and $7-6=1$.
---
**The vote.** On three cases, model 1 gets only the first right, 2 only the second, 3 only the third. Each is wrong two times out of three, the majority always. The individuals need to be better than chance.
:::

## Did you get it? {#domande}

::: domanda From a hundred to ten thousand trees
With a hundred trees the error has settled at $12\%$. What happens with ten thousand?
( ) It falls towards zero. | It would happen with independent errors, as in Condorcet's jury.
(x) Almost nothing. | The common part of the errors, $\rho\sigma^2$, remains, plus the bias and the noise.
( ) It rises, because the model is a hundred times more complex. | The mean of trees settles: adding more changes less and less.
:::

::: domanda The strength of the vote
For a patient $51$ trees out of $100$ say “ill”. How do we read it?
( ) Ill, with the confidence of a majority vote. | There is a majority, and it is of a single vote.
( ) The forest is broken. | A split vote is information: the case lies near the border.
(x) The case is uncertain, and the share of votes signals it. | As a score, $0.51$ is worth much more than the verdict alone.
:::

::: domanda Two twin columns
Shuffling the column “height in cm” the error stays the same. In the data there is also “height in inches”. What do you conclude?
( ) Height is irrelevant. | The two columns cover for each other.
( ) Centimetres are worse than inches. | For a tree the two columns are identical.
(x) Nothing about height, as long as the other column stays in place. | They must be shuffled together, or only one should be kept.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Many unstable trees, made to vote, give a stable model.
- The gain comes from disagreement: we obtain it by drawing the data again and by drawing the measurements at every cut.
- The variance falls to $\rho\sigma^2$, and stops there.
- The cases left out, about $37\%$, give a test without extra data.
:::

**Before this lesson**: [What a question is worth](unit:alberi-ed-ensemble-2); [Bias, variance, noise](unit:impostazione-e-validazione-2).

**After this lesson**: [Learning from errors](unit:alberi-ed-ensemble-4).

**Further reading**: L. Breiman, “Random Forests”, *Machine Learning*, 2001; F. Galton, “Vox Populi”, *Nature*, 1907.
