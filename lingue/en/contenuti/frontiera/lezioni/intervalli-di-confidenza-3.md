---
unit: intervalli-di-confidenza-3
titolo: Proportions, differences, resampling
sottotitolo: Three cases in which the formula for the mean is not enough, and how to get out of them
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Upper limit with zero defects
You have tested twenty parts from a new supplier and they all work. The observed share of defects is $0$. The recipe “estimate plus or minus $1.96$ standard errors” answers $0\pm 0$: absolute certainty of zero defects, after twenty trials. Nobody would believe it. What can really be said?
:::

The fault lies in the recipe: it uses the standard error calculated at the estimate, and there it is zero. This lesson repairs the case of shares, moves on to the difference between two groups, and closes with a method that does without formulas: resampling from one's own sample.

## The idea in words {#idea}

::: idea Questioning every value
Instead of starting from the estimate and widening, we go through all the possible values of $p$, and ask each: if you were the true one, would zero defects out of twenty be a surprise? The values that are not surprised stay in the interval. With $p=0.10$ zero defects happen one time in eight: it stays. With $p=0.30$ one time in a thousand: out.
:::

::: idea The sample in place of the population
To know how much a statistic fluctuates we would need many samples from the population. We have only one. We treat it as a small population and draw from it, each time putting the datum back in the bag, many new samples. Their variety mimics the one we wanted to know.
:::

It is like estimating how much hands of cards vary having seen only one deck: we shuffle and deal a thousand times.

The analogy has two limits.

- The cards dealt are all different. Here every datum goes back into the bag, and it may appear two or three times in the same sample.
- The deck contains all the cards that exist. The sample lacks the rare values, and no shuffling can invent them.

## The guided experiment {#esperimento}

::: previsione Coverage of the Wald interval
We use $\hat p\pm 1.96\sqrt{\tfrac{\hat p(1-\hat p)}n}$ with $n=20$, and the true share is $0.1$. How many times out of a hundred does the interval contain it?
( ) $95$, as declared.
(x) About $88$.
( ) About $99$, because it is cautious.
( ) About $50$.
>>> esito
It succeeds $88$ times out of a hundred, and with ten trials it goes down to $65$. The blame lies mostly with the samples with zero successes, in which the interval shrinks to a point. Wilson's interval, with twenty trials, succeeds $96$ times out of a hundred.
:::

::: laboratorio intervalli
{"vista":"quote","n":20,"metodo":"semplice","quota":0.1}
---
The chart shows, for every true share, how often the interval catches it. Find the areas where the simple recipe fails, then switch to Wilson and to the exact method. How many data are needed for the simple recipe to become acceptable at $p=0.1$?
:::

The second bench resamples. The ten data are the expenses of ten customers, with one much higher than the others: for their median no simple formula would give the error.

::: laboratorio intervalli
{"vista":"ripesca","valori":[4,6,7,8,9,11,14,18,27,60],"statistica":"mediana","quante":1000}
---
Look at the shape of the thousand medians: is it a bell? Then choose the mean: which datum decides whether the mean of a resampled sample is high or low?
:::

## The formalism {#formalismo}

**A share.** We keep the $p$ for which $|\hat p-p|\le z\sqrt{\tfrac{p(1-p)}n}$, with the error calculated at $p$ and leaving $\hat p$ aside. It is a quadratic inequality, and the solution is **Wilson's interval**:

$$\frac{\hat p+\frac{z^2}{2n}\pm z\sqrt{\frac{\hat p(1-\hat p)}n+\frac{z^2}{4n^2}}}{1+\frac{z^2}n}.$$

The **exact** method of Clopper and Pearson uses the binomial law in place of the bell, and guarantees at least $95\%$ at the price of slightly wider intervals.

| Data | Simple recipe | Wilson | Exact |
|---|---|---|---|
| $0$ out of $20$ | $0$ – $0$ | $0$ – $0.16$ | $0$ – $0.17$ |
| $18$ out of $20$ | $0.77$ – $1.03$ | $0.70$ – $0.97$ | $0.68$ – $0.99$ |
| $520$ out of $1000$ | $0.489$ – $0.551$ | $0.489$ – $0.551$ | $0.489$ – $0.551$ |

**A difference.** For two independent groups the variances add up, and the standard error of $\bar x-\bar y$ is $\sqrt{\tfrac{s_x^2}{n_x}+\tfrac{s_y^2}{n_y}}$. The multiplier is Student's with the degrees of freedom calculated by **Welch**, between $\min(n_x,n_y)-1$ and $n_x+n_y-2$.

::: definizione Resampling, or bootstrap
From a sample $x_1,\dots,x_n$ we draw with repetition $n$ values, and recalculate the statistic on them: $\hat\theta^*$. We repeat $B$ times. The standard deviation of the $\hat\theta^*$ estimates the standard error of $\hat\theta$; their quantiles at $2.5\%$ and $97.5\%$ give an approximate interval.
:::

::: lettura From the sample to the samples
{"w":430,"h":186,"items":[{"t":"text","p":[74,22],"s":"the sample","size":15,"c":"force","parte":"c"},{"t":"rect","vuoto":true,"p":[52,31,44,25],"c":"force","parte":"c"},{"t":"text","p":[74,49],"s":"4","size":15,"c":"text","parte":"c"},{"t":"rect","vuoto":true,"p":[52,61,44,25],"c":"force","parte":"c"},{"t":"text","p":[74,79],"s":"7","size":15,"c":"text","parte":"c"},{"t":"rect","vuoto":true,"p":[52,91,44,25],"c":"force","parte":"c"},{"t":"text","p":[74,109],"s":"9","size":15,"c":"text","parte":"c"},{"t":"rect","vuoto":true,"p":[52,121,44,25],"c":"force","parte":"c"},{"t":"text","p":[74,139],"s":"14","size":15,"c":"text","parte":"c"},{"t":"rect","vuoto":true,"p":[52,151,44,25],"c":"force","parte":"c"},{"t":"text","p":[74,169],"s":"26","size":15,"c":"text","parte":"c"},{"t":"text","p":[262,22],"s":"resampled","size":15,"c":"force2","parte":"r"},{"t":"text","p":[398,22],"s":"means","size":15,"c":"force3","parte":"m"},{"t":"arrow","p":[104,104,164,54],"c":"muted","w":1.8},{"t":"rect","vuoto":true,"p":[172,40,33,27],"c":"force2","parte":"r"},{"t":"text","p":[188.5,59],"s":"7","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[208,40,33,27],"c":"force2","parte":"r"},{"t":"text","p":[224.5,59],"s":"7","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[244,40,33,27],"c":"force2","parte":"r"},{"t":"text","p":[260.5,59],"s":"26","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[280,40,33,27],"c":"force2","parte":"r"},{"t":"text","p":[296.5,59],"s":"4","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[316,40,33,27],"c":"force2","parte":"r"},{"t":"text","p":[332.5,59],"s":"9","size":14.5,"c":"text","parte":"r"},{"t":"text","p":[398,59],"s":"10.6","size":16,"c":"force3","parte":"m"},{"t":"arrow","p":[104,104,164,104],"c":"muted","w":1.8},{"t":"rect","vuoto":true,"p":[172,90,33,27],"c":"force2","parte":"r"},{"t":"text","p":[188.5,109],"s":"14","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[208,90,33,27],"c":"force2","parte":"r"},{"t":"text","p":[224.5,109],"s":"4","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[244,90,33,27],"c":"force2","parte":"r"},{"t":"text","p":[260.5,109],"s":"4","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[280,90,33,27],"c":"force2","parte":"r"},{"t":"text","p":[296.5,109],"s":"9","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[316,90,33,27],"c":"force2","parte":"r"},{"t":"text","p":[332.5,109],"s":"7","size":14.5,"c":"text","parte":"r"},{"t":"text","p":[398,109],"s":"7.6","size":16,"c":"force3","parte":"m"},{"t":"arrow","p":[104,104,164,154],"c":"muted","w":1.8},{"t":"rect","vuoto":true,"p":[172,140,33,27],"c":"force2","parte":"r"},{"t":"text","p":[188.5,159],"s":"26","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[208,140,33,27],"c":"force2","parte":"r"},{"t":"text","p":[224.5,159],"s":"14","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[244,140,33,27],"c":"force2","parte":"r"},{"t":"text","p":[260.5,159],"s":"26","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[280,140,33,27],"c":"force2","parte":"r"},{"t":"text","p":[296.5,159],"s":"9","size":14.5,"c":"text","parte":"r"},{"t":"rect","vuoto":true,"p":[316,140,33,27],"c":"force2","parte":"r"},{"t":"text","p":[332.5,159],"s":"7","size":14.5,"c":"text","parte":"r"},{"t":"text","p":[398,159],"s":"16.4","size":16,"c":"force3","parte":"m"}]}
---
$$\parte{m}{\hat\theta^*}-\parte{c}{\hat\theta}\quad\text{mimics}\quad\parte{c}{\hat\theta}-\theta$$

[c] $\hat\theta$ : the statistic on the real sample; here the mean is $12$
[r] $x^*$ : five values resampled with repetition: some double, others absent
[m] $\hat\theta^*$ : the statistic of each resampled sample; their variety measures the uncertainty
:::

::: approfondimento Origin of the bootstrap
Bradley Efron proposed the method in $1979$ and called it “bootstrap”, from the loop on the back of a boot: in English pulling yourself up by your own bootstraps means managing an impossible feat relying only on yourself, like Baron Münchhausen who gets out of the swamp by pulling his own hair. The name confesses the suspicion everyone feels the first time: where does the new information come from? There is none. The method shows how much uncertainty was already in the data, and in place of a formula it uses thousands of calculations. This is why it was born when computers became fast enough.
:::

## The proofs {#dimostrazione}

**Wilson's interval.** Squaring, $(\hat p-p)^2\le\tfrac{z^2}n(p-p^2)$, that is $\left(1+\tfrac{z^2}n\right)p^2-\left(2\hat p+\tfrac{z^2}n\right)p+\hat p^2\le 0$. A parabola opening upwards is negative between its roots: the quadratic formula gives the ends written above. $\square$

**The variance of a difference.** For independent variables $\operatorname{Var}(\bar X-\bar Y)=\operatorname{Var}(\bar X)+(-1)^2\operatorname{Var}(\bar Y)$: the minus sign disappears in the square, and uncertainty grows even when we subtract. $\square$

**Why resampling works.** The law of $\hat\theta-\theta$ depends on the distribution $F$ of the population. The sample has its own, $F_n$, which puts weight $\tfrac1n$ on each datum, and for large $n$ $F_n$ approaches $F$ at every point. If the law of the error depends continuously on $F$, replacing $F$ with $F_n$ changes little. Resampling is the way to calculate that replaced law without formulas. When continuity is missing the method fails: the maximum of a resampled sample coincides with the old one two times out of three, and its variety says little about that of the true maximum. $\square$

## Worked examples {#esempi}

::: esempio Difference of two means
Eight mornings on the first route give mean $24.5$ minutes and $s=2.45$; ten on the second mean $29.5$ and $s=3.37$. How much is saved with the first?

**The standard error.** $\sqrt{\tfrac{2.45^2}8+\tfrac{3.37^2}{10}}=\sqrt{0.75+1.14}\approx 1.37$.

**The multiplier.** Welch's degrees are $15.9$, and $t\approx 2.12$.

**The interval.** $5\pm 2.9$: from $2.1$ to $7.9$ minutes. There is a saving, and its size remains uncertain.
:::

::: esempio Paired data and independent groups
In the sleep data each patient had tried both substances. What happens if the twenty measurements are treated as two groups of different patients? The means are $0.75$ and $2.33$ hours, the standard deviations $1.79$ and $2.00$.

**As groups.** The standard error is $\sqrt{\tfrac{1.79^2+2.00^2}{10}}\approx 0.85$, and the interval goes from $-0.2$ to $3.4$: zero is inside.

**As pairs.** From $0.7$ to $2.5$. Whoever sleeps little sleeps little with both substances: by taking the difference within each person that variety disappears.

**The reading.** When the data are paired we work on the differences, and each person is their own comparison.
:::

The program resamples the median of the ten expenses, without any formula.

```python The error of a median
import random
from statistics import mean, median, stdev

expenses = [4, 6, 7, 8, 9, 11, 14, 18, 27, 60]
random.seed(9)

def resample(statistic, B=10000):
    v = sorted(statistic(random.choices(expenses, k=10)) for _ in range(B))
    return stdev(v), v[round(0.025 * B)], v[round(0.975 * B)]

for name, f in (("median", median), ("mean", mean)):
    error, a, b = resample(f)
    print(f"{name:8} {f(expenses):5.1f} {error:5.1f} {a:6.1f} {b:6.1f}")
>>> uscita
median    10.0   3.6    7.0   20.5
mean      16.4   5.0    8.5   27.5
```

The columns are the estimate, the standard error and the two ends. The median, $10$, has an interval that is asymmetric upwards, like the data. Changing statistic costs one word in the program: it is the reason for the method's success.

## Common mistakes {#errori}

::: errore Impossible endpoints for a proportion
An interval for a share that reaches $1.03$ or goes below zero signals that the simple recipe is outside its field. Cutting it at $1$ hides the symptom; it is better to use Wilson.
:::

::: errore Replicates confused with new data
Ten thousand resampled samples describe the uncertainty of ten data, and the information stays that of ten. Increasing $B$ makes the histogram smooth and leaves the error as it is.
:::

::: errore Resampling of dependent data
With paired data we resample the whole pair; with data in a time sequence we resample blocks. Breaking the links deletes precisely the variety to be measured.
:::

## Exercises {#esercizi}

::: esercizio Wilson interval for a proportion [base]
Out of $150$ students $45$ walk to school. Find the interval at $95\%$ with the simple recipe. Is it legitimate to use it here?
>>> soluzione
**The error.** $\hat p=0.30$ and $\sqrt{\tfrac{0.3\cdot 0.7}{150}}\approx 0.037$.
---
**The interval.** $0.30\pm 0.073$: from $0.23$ to $0.37$.
---
**The check.** $45$ successes and $105$ failures: both well over ten or so, and the recipe is fine.
:::

::: esercizio Interval for the difference of two classes [base]
A class of $40$ has mean $72$ and $s=8$, one of $50$ mean $68$ and $s=9$. Find the interval at $95\%$ for the difference, with multiplier $1.99$.
>>> soluzione
**The error.** $\sqrt{\tfrac{64}{40}+\tfrac{81}{50}}=\sqrt{3.22}\approx 1.79$.
---
**The interval.** $4\pm 3.57$: from $0.4$ to $7.6$ points.
:::

::: esercizio Wilson interval with zero successes [medio]
Show that with zero successes Wilson's upper end is $\tfrac{z^2}{n+z^2}$. Calculate it for $n=20$ and compare it with the rule of three, $\tfrac3n$.
>>> soluzione
**The formula.** With $\hat p=0$ the numerator is $\tfrac{z^2}{2n}+z\cdot\tfrac z{2n}=\tfrac{z^2}n$; dividing by $1+\tfrac{z^2}n$ we obtain $\tfrac{z^2}{n+z^2}$. The lower end is zero.
---
**The value.** $\tfrac{3.84}{23.84}\approx 0.161$.
---
**The comparison.** $\tfrac3{20}=0.15$. The rule of three gives a one-sided limit, and therefore a slightly lower one. For large $n$ the two become $\tfrac{3.84}n$ and $\tfrac3n$.
:::

::: esercizio Values left out of a bootstrap sample [medio]
In a resampled sample of $n$ values, with what probability is a given datum missing? Calculate it for $n=10$ and for large $n$. How many different data appear on average?
>>> soluzione
**The probability.** Each draw avoids it with probability $1-\tfrac1n$: in all $\left(1-\tfrac1n\right)^n$.
---
**The values.** $0.9^{10}\approx 0.349$; for large $n$ $e^{-1}\approx 0.368$.
---
**The different ones.** On average $63\%$ of the data, six or seven out of ten. The absent ones are useful: in machine learning they serve to test a model on data it has not seen.
:::

::: esercizio Bootstrap variance of the mean [avanzato]
Show that the variance of the resampled mean is $\tfrac1{n^2}\sum_i(x_i-\bar x)^2$ and compare it with $\tfrac{s^2}n$. For the ten expenses, with $s=16.75$, what standard error should we expect from the program with an enormous $B$?
>>> soluzione
**One value.** Drawn at random from the data it has mean $\bar x$ and variance $\tfrac1n\sum_i(x_i-\bar x)^2$.
---
**The mean of $n$.** The draws are independent: the variance is divided by $n$.
---
**The comparison.** It is $\tfrac{n-1}n\cdot\tfrac{s^2}n$: resampling divides by $n$ and loses the “minus one”.
---
**The number.** $\tfrac{16.75}{\sqrt{10}}\cdot\sqrt{0.9}\approx 5.03$. With few data the method is slightly optimistic.
:::

## Did you get it? {#domande}

::: domanda Limit of the Wald interval
Why does the simple recipe give an interval of zero width with zero successes?
( ) Because the true share is really zero. | Zero out of twenty happens easily even with a share of $5\%$.
( ) Because $n$ is too small to calculate $\hat p$. | $\hat p$ can always be calculated; it is its error that is badly estimated.
(x) Because it calculates the standard error at $\hat p=0$, where $p(1-p)$ vanishes. | Wilson calculates it at every $p$ it examines.
:::

::: domanda Advantage of the paired comparison
Two brands of tyres are each fitted on one wheel of ten cars. How is the wear compared?
( ) With Welch's formula on two groups of ten. | It leaves in the error the difference between drivers, which is huge.
( ) With the interval of a share. | Wear is a measurement, and a share counts successes.
(x) With Student's interval on the ten differences. | Each car compares the two brands under the same conditions.
:::

::: domanda Number of replicates and uncertainty
With eight data and $B=1000$ the resampled standard error is $3.1$. With $B=1\,000\,000$ what happens?
( ) It becomes the true value. | It remains an approximation based on eight data.
(x) It settles near $3.1$. | The replications remove the noise of the simulation and leave that of the sample.
( ) It goes down towards zero. | It would go down by increasing the data.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An interval gathers the values of the parameter that the data do not refute.
- For shares, especially small ones or with few data, we use Wilson or the exact method.
- In a difference the variances add up; with paired data we work on the differences.
- Resampling from the sample measures the error of almost any statistic; the information stays that of the data.
:::

**Before this lesson**: [Student's t distribution](unit:intervalli-di-confidenza-2).

**After this lesson**: [Interpretation of the margin of error](unit:intervalli-di-confidenza-4).

**Further reading**: B. Efron, “Bootstrap Methods: Another Look at the Jackknife”, *The Annals of Statistics*, 1979; L. D. Brown, T. T. Cai and A. DasGupta, “Interval Estimation for a Binomial Proportion”, *Statistical Science*, 2001.
