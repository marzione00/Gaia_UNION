---
unit: stima-1
titolo: Estimators and mean squared error
sottotitolo: From a few serial numbers to how many there are
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Number of taxis in a city
You have just arrived in a city whose taxis are numbered from $1$ upwards, without gaps. In the first hour you see four of them: number $19$, $40$, $42$ and $60$. How many taxis are there in all? Sixty is the least possible. You need a single number, the best you can give.
:::

The number of taxis exists, it is fixed, and nobody tells you. You have four data taken at random and must turn them into an answer. Every recipe that does this job is called an **estimator**, and there are many recipes. The interesting question is how to choose among them before knowing the truth.

## The idea in words {#idea}

::: idea Judging the recipe, leaving the dish aside
With four numbers every recipe can be lucky or unlucky, and a single case says little. So we judge the recipe: we imagine using it in a thousand cities whose answer is known, and look at where the thousand estimates fall. A good recipe gathers them near the truth.
:::

This is how an archer is chosen. One arrow in the centre may be a stroke of luck. A hundred arrows show whether the shooting is centred and whether it is tight, two different qualities: an archer may send all the arrows to the same spot, twenty centimetres to the right of the target.

The analogy has two limits.

- The archer sees the target and can correct. Whoever estimates sees a single arrow, and the target stays covered.
- The archer's hundred arrows are real. The thousand samples of a recipe usually exist only in the calculation or in the simulation.

## The guided experiment {#esperimento}

::: previsione Comparison of three estimators
Whoever sees $19,40,42,60$ proposes three recipes. First: the largest number seen. Second: twice the mean, minus one, because the mean of $1,\dots,N$ is $\tfrac{N+1}2$. Third: the largest, stretched by the mean distance between the numbers. Which will be wrong by less, when used many times?
( ) The first, because it uses a number really seen.
( ) The second, because it uses all the data.
(x) The third.
( ) They are equivalent: they see the same data.
>>> esito
The first is always wrong on the same side: the largest seen is at most the largest that exists. The second is centred and widely spread, and sometimes gives absurd answers, smaller than a number already seen. The third corrects the first using the gaps between the numbers. The laboratory measures the differences.
:::

::: laboratorio stime
{"vista":"gara","problema":"numeri","vero":100,"n":4,"massimo":40}
---
The city has a hundred taxis and four are seen, two thousand times over. Compare the three rows of columns: which is centred on the dashed line? Which is narrower? Increase the number of data to twenty: which estimator improves the most?
:::

With four taxis the largest seen lies on average twenty places below the truth. Twice the mean is centred and is wrong by about $28$. The stretched maximum is centred and is wrong by about $20$. With twenty taxis the error of twice the mean is still about $12$, that of the stretched maximum has fallen to little more than $4$.

## The formalism {#formalismo}

::: definizione Parameter, estimator, estimate
A **parameter** $\theta$ is a fixed and unknown number describing the population. An **estimator** $\hat\theta=t(X_1,\dots,X_n)$ is a function of the data, hence a random variable. An **estimate** is the number obtained with the data seen.
:::

The law of $\hat\theta$ as the samples vary is called the **sampling distribution**. Everything we say about the quality of an estimator concerns it.

::: definizione Bias and mean squared error
The **bias** is $b=E(\hat\theta)-\theta$. The **mean squared error** is $E\big((\hat\theta-\theta)^2\big)=\operatorname{Var}(\hat\theta)+b^2$. Its square root is the typical error, in the same unit as $\theta$.
:::

For serial numbers from $1$ to $N$, drawn without repetition, let $M$ be the largest of the $n$ seen. We have $E(M)=\dfrac{n\,(N+1)}{n+1}$, so the estimator

$$\hat N=M\left(1+\frac1n\right)-1$$

has zero bias.

::: lettura The largest and the gap that follows it
{"w":426,"h":176,"items":[{"t":"line","p":[22.0,96,408.1,96],"c":"muted","w":2},{"t":"line","p":[22.0,92.0,22.0,100.0],"c":"muted","w":1.4},{"t":"text","p":[22.0,116.0],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[121.0,92.0,121.0,100.0],"c":"muted","w":1.4},{"t":"text","p":[121.0,116.0],"s":"20","size":13.5,"c":"muted"},{"t":"line","p":[220.0,92.0,220.0,100.0],"c":"muted","w":1.4},{"t":"text","p":[220.0,116.0],"s":"40","size":13.5,"c":"muted"},{"t":"line","p":[319.0,92.0,319.0,100.0],"c":"muted","w":1.4},{"t":"text","p":[319.0,116.0],"s":"60","size":13.5,"c":"muted"},{"t":"circle","p":[116.0,96,7],"c":"force","parte":"x"},{"t":"text","p":[116.0,78],"s":"19","size":15,"c":"force","parte":"x"},{"t":"circle","p":[220.0,96,7],"c":"force","parte":"x"},{"t":"text","p":[211.0,78],"s":"40","size":15,"c":"force","parte":"x"},{"t":"circle","p":[229.9,96,7],"c":"force","parte":"x"},{"t":"text","p":[238.9,78],"s":"42","size":15,"c":"force","parte":"x"},{"t":"circle","p":[319.0,96,7],"c":"force","parte":"x"},{"t":"text","p":[319.0,78],"s":"60","size":15,"c":"force","parte":"x"},{"t":"line","p":[319.0,140,388.3,140],"c":"accent","w":4,"parte":"g"},{"t":"text","p":[353.7,162],"s":"mean stretch 14","size":15,"c":"accent","parte":"g"},{"t":"line","p":[388.3,46,388.3,140],"c":"force3","w":2.6,"dash":true,"parte":"n"},{"t":"text","p":[388.3,36],"s":"74","size":18,"c":"force3","parte":"n"},{"t":"line","p":[319.0,104,319.0,140],"c":"accent","w":1.4,"dash":true,"parte":"g"}]}
---
$$\parte{n}{\hat N}=\parte{x}{60}+\parte{g}{\left(\frac{60}4-1\right)}=60+\parte{g}{14}=\parte{n}{74}$$

[x] $19,40,42,60$ : the numbers seen divide the row into stretches
[g] $\tfrac Mn-1$ : how many numbers are missing on average in each stretch before a number seen
[n] $\hat N$ : after the largest we add one mean stretch
:::

| Estimator | With $19,40,42,60$ | Bias | Typical error, $N=100$ |
|---|---|---|---|
| $M$ | $60$ | $-19.2$ | $25.0$ |
| $2\bar x-1$ | $79.5$ | $0$ | $28.4$ |
| $M(1+\tfrac1n)-1$ | $74$ | $0$ | $20.1$ |

Bias alone deceives in both directions. Twice the mean is centred and is the worst of the three. The plain maximum is heavily biased and still beats twice the mean, because it is less spread out.

::: approfondimento German tank problem
During the Second World War the Allies wanted to know how many tanks Germany was producing. Spies spoke of about $1400$ a month. A group of statisticians studied the serial numbers stamped on the parts of captured tanks and, with the method of this lesson, estimated about $250$. After the war the German records proved the statisticians right, with a difference of a few tanks. The lesson also holds for those who publish numbers in sequence: progressive identifiers of orders, invoices or users tell anyone how big a company is.
:::

## The proofs {#dimostrazione}

**The expected value of the maximum.** The $n$ numbers seen divide the other $N-n$ into $n+1$ stretches: before the smallest, between two consecutive ones, after the largest. The choices of $n$ numbers out of $N$ are all equally likely, and exchanging one stretch with another turns one choice into another. The stretches therefore have the same law and the same mean, $\tfrac{N-n}{n+1}$. After the largest there remain $N-M$ numbers, so

$$E(M)=N-\frac{N-n}{n+1}=\frac{n(N+1)}{n+1}.\qquad\square$$

**The centred estimator.** $E\!\left(M\,\tfrac{n+1}n-1\right)=(N+1)-1=N$. $\square$

**The squared error.** Let $m=E(\hat\theta)$. Expanding $(\hat\theta-m+m-\theta)^2$ and taking the mean, the double product is $2(m-\theta)E(\hat\theta-m)=0$. The variance and $b^2$ remain. $\square$

## Worked examples {#esempi}

::: esempio Estimate below an observed value
Taxis $2$, $5$, $8$ and $57$ are seen. What do the three estimators answer?

**The maximum.** $57$.

**Twice the mean.** $\bar x=18$, so $2\cdot 18-1=35$. It is impossible: there is a taxi number $57$.

**The stretched maximum.** $57\cdot 1.25-1=70.25$, that is about $70$.

**The reading.** The mean uses all the data and uses them badly. For this problem all the information about $N$ lies in the number of data and in the largest.
:::

::: esempio Bias and spread of two instruments
Two thermometers measure the same temperature. The first reads on average $0.5$ degrees too much, with standard deviation $0.2$. The second is centred, with standard deviation $1$. Which is better with a single reading? And averaging $25$ readings?

**One reading.** Typical errors: $\sqrt{0.2^2+0.5^2}\approx 0.54$ against $1$. The first is better.

**Twenty-five.** The standard deviations are divided by $5$: $\sqrt{0.04^2+0.5^2}\approx 0.50$ against $0.2$. The second is better.

**The reading.** Averaging cures the spread and leaves the bias intact. If the bias is known, however, it is enough to subtract it, and the first is again the better one.
:::

The program tests the three estimators on twenty thousand imaginary cities with a hundred taxis.

```python The contest of the three estimators
import random
from math import sqrt

recipes = {
    "maximum": lambda v: max(v),
    "double": lambda v: 2 * sum(v) / len(v) - 1,
    "stretched": lambda v: max(v) * (1 + 1 / len(v)) - 1,
}
random.seed(2)
N, n, trials = 100, 4, 20000
samples = [random.sample(range(1, N + 1), n) for _ in range(trials)]
for name, f in recipes.items():
    estimates = [f(v) for v in samples]
    mean = sum(estimates) / trials
    error = sqrt(sum((s - N) ** 2 for s in estimates) / trials)
    print(f"{name:9} {f([19, 40, 42, 60]):5.1f} {mean:6.1f} {error:5.1f}")
>>> uscita
maximum    60.0   80.7  25.2
double     79.5  100.1  28.4
stretched  74.0   99.9  20.2
```

The columns are the answer with the four taxis seen, the mean of the twenty thousand estimates and the typical error. The two centred estimators have a mean close to a hundred; the best has the smallest error.

## Common mistakes {#errori}

::: errore Estimator judged from a single estimate
“Twice the mean gave $101$, so it is excellent.” A lucky arrow. The quality lies in the sampling distribution, which is calculated or simulated.
:::

::: errore Unbiasedness as the first criterion
A centred estimator can be terrible, a slightly biased one excellent. The overall error matters, and bias is one of its two parts.
:::

::: errore Ignored data-collection mechanism
If the taxis with high numbers work mostly at night, whoever watches them by day underestimates the total, whatever formula they use. The calculation assumes that every taxi has the same probability of passing.
:::

## Exercises {#esercizi}

::: esercizio Estimate of the number of tickets [base]
The tickets are numbered from $1$ to $N$. You see five: $12,31,58,77,120$. Calculate the three estimates of $N$.
>>> soluzione
**The maximum.** $120$.
---
**Twice the mean.** The sum is $298$, the mean $59.6$: $118.2$, less than the largest number seen.
---
**The stretched maximum.** $120\cdot 1.2-1=143$.
:::

::: esercizio Decomposition of the squared error [base]
An estimator has variance $9$ and bias $-4$. What is the typical error? And that of a centred estimator with variance $16$?
>>> soluzione
**The first.** $\sqrt{9+16}=5$.
---
**The second.** $\sqrt{16}=4$: it is wrong by less, although it is more spread out.
:::

::: esercizio Sample size for a given relative error [medio]
The variance of the stretched maximum is $\dfrac{(N+1)(N-n)}{n(n+2)}$. Calculate the typical error for $N=100$ with $n=4$ and with $n=16$. How much does it improve when the data are quadrupled? Compare it with the improvement of a mean.
>>> soluzione
**With four.** $\tfrac{101\cdot 96}{24}=404$, square root $20.1$.
---
**With sixteen.** $\tfrac{101\cdot 84}{288}\approx 29.5$, square root $5.4$.
---
**The comparison.** The error is divided by $3.7$, almost four. That of a mean is divided by $\sqrt4=2$. The maximum learns like $\tfrac1n$ because the edge of a population is found faster than its centre.
:::

::: esercizio Variance of twice the mean [medio]
A number drawn at random between $1$ and $N$ has variance $\tfrac{N^2-1}{12}$. For draws with repetition calculate the variance of $2\bar X-1$ and the typical error with $N=100$, $n=4$. Why does the table say $28.4$, a little less?
>>> soluzione
**The variance.** $4\cdot\tfrac{N^2-1}{12n}=\tfrac{N^2-1}{3n}$.
---
**The error.** $\sqrt{\tfrac{9999}{12}}\approx 28.9$.
---
**The difference.** Without repetition the variance must be multiplied by $\tfrac{N-n}{N-1}=\tfrac{96}{99}$: $\sqrt{\tfrac{101\cdot 96}{12}}\approx 28.4$. Whoever has already passed cannot pass again, and every new taxi brings a little more information.
:::

::: esercizio Advantageous bias [avanzato]
In the continuous case, $X_1,\dots,X_n$ uniform between $0$ and $\theta$, the maximum $M$ has $E(M)=\tfrac{n}{n+1}\theta$ and $E(M^2)=\tfrac{n}{n+2}\theta^2$. Among the estimators $cM$ find the one with minimum squared error. Is it centred?
>>> soluzione
**The error.** $E((cM-\theta)^2)=\theta^2\left(\tfrac{c^2n}{n+2}-\tfrac{2cn}{n+1}+1\right)$.
---
**The minimum.** The derivative in $c$ vanishes for $c=\tfrac{n+2}{n+1}$. The centred estimator instead has $c=\tfrac{n+1}n$, slightly larger.
---
**The values.** With $c=\tfrac{n+2}{n+1}$ the squared error is $\tfrac{\theta^2}{(n+1)^2}$; with the centred one $\tfrac{\theta^2}{n(n+2)}$, just a little larger.
---
**The reading.** By accepting a small bias we reduce the overall error. It is a trade-off that returns throughout machine learning.
:::

## Did you get it? {#domande}

::: domanda Randomness of the estimator
“The estimator $\hat N$ is a random variable.” What changes at random?
(x) The sample, and with it the result of the recipe. | Another hour of observation would give four other numbers and another estimate.
( ) The true number of taxis. | It is fixed: we do not know it, and it stays the same.
( ) The formula. | It is decided in advance and stays the same for every sample.
:::

::: domanda Correction of the sample maximum
Why does the largest number seen almost always underestimate the total?
( ) Because there are fewer taxis with a high number. | Every number appears only once, whether high or low.
(x) It equals the total only if the very last one is among the few seen. | In all the other cases it stays below, and never above.
( ) Because four data are too few to calculate a maximum. | The maximum can be calculated with any number of data; the bias decreases as $n$ grows and stays negative.
:::

::: domanda Comparison of laboratories
Laboratory A is centred with standard deviation $3$. Laboratory B has bias $1$ and standard deviation $2$. You need a single measurement. Which do you choose?
( ) A, because it is centred. | Its typical error is $3$.
(x) B. | $\sqrt{2^2+1^2}\approx 2.24$ is less than $3$.
( ) They are equal. | $\sqrt{4+1}$ and $3$ are different.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An estimator is a recipe; it is judged on all the samples that might have come out.
- The overall error joins variance and the square of the bias.
- Different recipes use the same data with very different effectiveness.
- For serial numbers we take the largest seen and add one mean stretch.
:::

**Before this lesson**: [Measures of location and spread](unit:statistica-descrittiva-1); [Stability of the sample mean](unit:teoremi-limite-1).

**After this lesson**: [Bias, variance, likelihood](unit:stima-2).

**Further reading**: R. Ruggles and H. Brodie, “An Empirical Approach to Economic Intelligence in World War II”, *Journal of the American Statistical Association*, 1947; L. Wasserman, *All of Statistics*, chapter 6.
