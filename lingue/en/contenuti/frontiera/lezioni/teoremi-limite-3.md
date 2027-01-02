---
unit: teoremi-limite-3
titolo: Sample size
sottotitolo: Intervals, approximations and guarantees to calculate before starting
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Tests without failures
A part has passed three hundred tests out of three hundred. The maker writes “probability of failure: zero”. Which statement would be correct? And how many tests are needed to declare one failure in ten thousand?
:::

The limit theorems say that the mean approaches the true value. Whoever works with data must know how close it is now, with the data available, or how many to collect to reach the desired precision. We need quick formulas for the ordinary case, corrections for the cases in which the bell is inaccurate, and guarantees for when an error is expensive. The lesson lines up the tools and says when to pick each.

## The idea in words {#idea}

::: idea A net around the true value
The sample mean falls near the true value, within two standard deviations in $95\%$ of cases. Reversing the point of view: building around the observed mean an interval two standard deviations wide on each side, in $95\%$ of cases the interval contains the true value. The true value stays still; it is the net that changes place from one sample to another.
:::

Someone who throws a ring around a peg rings it nineteen times out of twenty. After a single throw, with eyes closed, they can say how reliable their own arm is.

The analogy has two limits.

- The thrower knows their own arm from a thousand throws. Here the reliability comes from a theorem, and is worth as much as its assumptions.
- The ring always has the same size. The interval is calculated from the data, and with few data it can be too narrow without warning.

## The guided experiment {#esperimento}

::: previsione Rule of three
Three hundred tests, no failures. What probability of failure is still compatible with this result, if we accept being wrong at most one time in twenty?
( ) Only zero.
( ) Up to $\tfrac1{300}$.
(x) Up to about $\tfrac1{100}$.
( ) Up to $5\%$.
>>> esito
With probability of failure $p$, three hundred successes in a row have probability $(1-p)^{300}$. For $p=0.01$ it is $0.049$, about one time in twenty. The rule of thumb is “three divided by the number of trials”. To declare at most one in ten thousand we need thirty thousand tests without failures.
:::

::: laboratorio campioni
{"vista":"forma","sorgente":"raro","n":100}
---
Every mean is the share of rare events in a hundred trials, with true probability $0.05$. Does the bell follow the columns? Look at the left tail: where does the true one stop, and where does the bell reach? Then take $n$ to $20$ and to $200$.
:::

With $n=20$ we expect a single event, and the columns are very few, huddled against zero: the bell assigns probability to negative shares. With $n=200$ the expected events are ten and the resemblance is good. The rule in use asks for at least about ten expected successes and ten expected failures, $np\ge 10$ and $n(1-p)\ge 10$. What counts is therefore the number of events observed more than the size of the sample.

## The formalism {#formalismo}

::: definizione Confidence interval
For large $n$, the interval $\bar x\pm z\,\dfrac{s}{\sqrt n}$, with $s$ the standard deviation of the sample, contains $\mu$ in a share of samples close to $2\Phi(z)-1$. With $z=1.96$ the share is $95\%$. For a proportion $s=\sqrt{\hat p(1-\hat p)}$.
:::

::: legge Sample size
To have an error $\varepsilon$ at the chosen level we need about $n=\left(\dfrac{z\,\sigma}{\varepsilon}\right)^2$ observations.
:::

::: lettura From the requirement to the number
{"w":412,"h":226,"items":[{"t":"line","p":[212,16,212,196],"c":"force3","w":2.4,"dash":true},{"t":"line","p":[154,26.0,242,26.0],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[198,26.0,3.4],"c":"force","parte":"s"},{"t":"line","p":[177,38.2,265,38.2],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[221,38.2,3.4],"c":"force","parte":"s"},{"t":"line","p":[190,50.4,278,50.4],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[234,50.4,3.4],"c":"force","parte":"s"},{"t":"line","p":[163,62.6,251,62.6],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[207,62.6,3.4],"c":"force","parte":"s"},{"t":"line","p":[137,74.8,225,74.8],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[181,74.8,3.4],"c":"force","parte":"s"},{"t":"line","p":[180,87.0,268,87.0],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[224,87.0,3.4],"c":"force","parte":"s"},{"t":"line","p":[171,99.2,259,99.2],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[215,99.2,3.4],"c":"force","parte":"s"},{"t":"line","p":[226,111.4,314,111.4],"c":"force4","w":2.4,"parte":"e"},{"t":"circle","p":[270,111.4,3.4],"c":"force4","parte":"s"},{"t":"line","p":[148,123.6,236,123.6],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[192,123.6,3.4],"c":"force","parte":"s"},{"t":"line","p":[185,135.8,273,135.8],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[229,135.8,3.4],"c":"force","parte":"s"},{"t":"line","p":[159,148.0,247,148.0],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[203,148.0,3.4],"c":"force","parte":"s"},{"t":"line","p":[194,160.2,282,160.2],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[238,160.2,3.4],"c":"force","parte":"s"},{"t":"line","p":[166,172.4,254,172.4],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[210,172.4,3.4],"c":"force","parte":"s"},{"t":"line","p":[144,184.6,232,184.6],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[188,184.6,3.4],"c":"force","parte":"s"},{"t":"text","p":[212,214],"s":"true value","size":14.5,"c":"force3"},{"t":"text","p":[330,115],"s":"missed","size":14.5,"c":"force4","a":"start","parte":"z"}]}
---
$$n=\left(\frac{\parte{z}{z}\;\parte{s}{\sigma}}{\parte{e}{\varepsilon}}\right)^{2}$$

[z] $z$ : how sure we want to be: $1.96$ for $95\%$, $2.58$ for $99\%$
[s] $\sigma$ : how much a single observation varies
[e] $\varepsilon$ : the half-width of the net: the precision required
:::

When the bell is not enough we use inequalities valid for every $n$. For observations between $0$ and $1$ the most convenient is Hoeffding's: $P(|\bar X_n-\mu|\ge\varepsilon)\le 2e^{-2n\varepsilon^2}$.

| Method | $n$ for $\varepsilon=0.03$ at $95\%$ | When it is used |
|---|---|---|
| bell | $1068$ | ordinary cases, large $n$ |
| Hoeffding | $2050$ | guarantee for data between $0$ and $1$ |
| Chebyshev | $5556$ | only the variance is known |

For counts there is a useful adjustment. A variable that takes whole values has bars of width one, and the bar of $60$ goes from $59.5$ to $60.5$. Using these edges, the **continuity correction**, the bell improves a great deal.

Before collecting the data it is therefore best to take three steps. We establish what error is acceptable for the decision to be made. We estimate $\sigma$, with a small trial or with the worst case. We calculate $n$, and ask whether it can be reached. If it is too large, it is better to know at once: we can accept a larger error, reduce the variability of the measurements, or give up without wasting time.

::: approfondimento Interpretation of confidence
A calculated interval, for example between $0.49$ and $0.55$, either contains the true value or does not. The $95\%$ describes the procedure: applied to many samples, it hits nineteen times out of twenty. Saying “there is a $95\%$ probability that the value lies here” requires one more step, assigning a probability to the possible values before seeing the data, as in the station on Bayes' theorem. With many data and no strong initial opinion the two readings give almost equal numbers. With few data they can part a great deal, and it is best to declare which one is being used.
:::

## The proofs {#dimostrazione}

**The interval.** By the central theorem $P\!\left(-z\le\tfrac{\bar X_n-\mu}{\sigma/\sqrt n}\le z\right)\approx 2\Phi(z)-1$. The two inequalities, solved for $\mu$, say $\bar X_n-z\tfrac{\sigma}{\sqrt n}\le\mu\le\bar X_n+z\tfrac{\sigma}{\sqrt n}$. Replacing $\sigma$ with $s$ introduces an error that vanishes for large $n$. $\square$

**The rule of three.** Zero events in $n$ trials: $(1-p)^n=0.05$ gives $n\ln(1-p)=-3.00$. For small $p$, $\ln(1-p)\approx -p$, hence $p\approx\tfrac3n$. $\square$

**The worst case of a proportion.** $p(1-p)=\tfrac14-\left(p-\tfrac12\right)^2\le\tfrac14$. With no information on $p$ we use $\sigma=\tfrac12$, and for $95\%$ we get the quick formula $n\approx\tfrac1{\varepsilon^2}$. $\square$

## Worked examples {#esempi}

::: esempio Continuity correction
With a fair coin, how likely is it to get at least $60$ heads in $100$ tosses?

**The simple bell.** Mean $50$, standard deviation $5$: $z=2$, and $1-\Phi(2)\approx 0.0228$.

**With the correction.** “At least $60$” starts at $59.5$: $z=1.9$, and $1-\Phi(1.9)\approx 0.0287$.

**The exact value.** $0.0284$, adding up the binomial. Half a point of care has reduced the error twentyfold.
:::

::: esempio Comparison of two proportions
Version A of a page is seen by $10\,000$ people and $300$ buy; B by another $10\,000$ and $340$ buy. Is B better?

**The difference.** $0.034-0.030=0.004$.

**Its standard deviation.** The variances add: $\sqrt{\tfrac{0.030\cdot 0.970}{10\,000}+\tfrac{0.034\cdot 0.966}{10\,000}}\approx 0.0025$.

**The verdict.** $\tfrac{0.004}{0.0025}\approx 1.6$ standard deviations: the $95\%$ interval, from $-0.001$ to $0.009$, contains zero. The data are insufficient.

**How many were needed.** To bring that difference to $1.96$ standard deviations, about $15\,000$ visits per version. This calculation should have been made beforehand.
:::

::: esempio Interval for a mean time
In $144$ intervals the mean response time is $20$ ms, with standard deviation $6$ ms. Confidence interval at $95\%$ and at $99\%$?

**The standard deviation of the mean.** $\tfrac6{12}=0.5$ ms.

**The intervals.** $20\pm 0.98$ and $20\pm 1.29$.

**The doubt.** Intervals close in time resemble one another. If the slowdown at ten o'clock also concerns one minute past ten, the effective observations are fewer than $144$ and the true net is wider.
:::

The program calculates how often the $95\%$ net really catches a proportion, by adding up the binomial.

```python The true coverage of an interval
from math import comb, sqrt

def coverage(n, p):
    total = 0.0
    for k in range(n + 1):
        q = k / n
        radius = 1.96 * sqrt(q * (1 - q) / n)
        if q - radius <= p <= q + radius:
            total += comb(n, k) * p ** k * (1 - p) ** (n - k)
    return total

for n, p in [(100, 0.5), (100, 0.1), (100, 0.02), (1000, 0.02)]:
    print(f"n = {n:4}  p = {p:4}  coverage {coverage(n, p):.3f}")
>>> uscita
n =  100  p =  0.5  coverage 0.943
n =  100  p =  0.1  coverage 0.932
n =  100  p = 0.02  coverage 0.866
n = 1000  p = 0.02  coverage 0.950
```

With $p=0.02$ and a hundred trials the net claims $95$ and catches $87$: the expected events are two, too few. With a thousand trials it becomes honest again.

## Common mistakes {#errori}

::: errore Interval confused with the spread of the data
$20\pm 0.98$ ms concerns the mean. The single times, with standard deviation $6$, go from about $8$ to $32$ ms.
:::

::: errore Early stopping of a trial
Looking at the data every day and ending the trial as soon as the difference exceeds two standard deviations leads to false discoveries much more often than $5\%$. The number of observations is fixed beforehand, or we use methods designed for repeated checks.
:::

::: errore Normal approximation with few events
If the events observed are few we use the binomial or Poisson directly. The computer adds up a hundred terms in an instant.
:::

## Exercises {#esercizi}

::: esercizio Upper limit for a risk [base]
A drone has completed $1500$ flights without accidents. What probability of an accident per flight can be excluded, with $95\%$ confidence?
>>> soluzione
**The rule.** $\tfrac3{1500}=0.002$.
---
**The reading.** Probabilities above two in a thousand are excluded. Daily use requires much more.
:::

::: esercizio Sample size for a mean [base]
The standard deviation of a process is $0.08$ mm. How many parts must be measured to estimate the mean diameter within $0.01$ mm at $95\%$? And at $99\%$?
>>> soluzione
**At 95%.** $\left(\tfrac{1.96\cdot 0.08}{0.01}\right)^2=15.68^2\approx 246$.
---
**At 99%.** $\left(2.58\cdot 8\right)^2\approx 426$.
:::

::: esercizio Binomial approximated with and without correction [medio]
With the bell, with and without the correction, calculate the probability of getting between $45$ and $55$ heads, ends included, in $100$ tosses. The exact value is $0.7287$.
>>> soluzione
**Without.** $z=\pm1$: $0.683$.
---
**With.** From $44.5$ to $55.5$, $z=\pm 1.1$: $0.7287$.
---
**The reason.** The two half bars at the ends are worth almost five hundredths.
:::

::: esercizio Sample size for comparing two treatments [medio]
We want to find out whether a drug raises recovery from $50\%$ to $60\%$. With two groups of $n$ people, what $n$ makes the difference equal to $2.8$ standard deviations, the value generally used to have an $80\%$ probability of noticing it?
>>> soluzione
**The variance of the difference.** $\tfrac{0.25+0.24}n=\tfrac{0.49}n$.
---
**The condition.** $0.1=2.8\cdot\tfrac{0.7}{\sqrt n}$, hence $\sqrt n=19.6$.
---
**The number.** $n\approx 385$ per group. For a difference of five points about four times as many would be needed.
:::

::: esercizio Simultaneous confidence [avanzato]
A thousand proportions are estimated on the same $n$ data, and we want all of them to have an error below $0.05$ with probability at least $95\%$. With Hoeffding what must $n$ be? And for a single proportion?
>>> soluzione
**A single one.** $2e^{-2n\cdot 0.0025}\le 0.05$: $n\ge\tfrac{\ln 40}{0.005}\approx 738$.
---
**A thousand.** The probability that at least one is wrong is at most the sum: $2000\,e^{-0.005n}\le 0.05$, $n\ge\tfrac{\ln 40\,000}{0.005}\approx 2120$.
---
**The reading.** A thousand questions cost less than three times one, because the number of questions enters a logarithm. The theory of machine learning rests on this fact.
:::

## Did you get it? {#domande}

::: domanda Width and confidence level
With the same data we go from $95\%$ to $99\%$. The interval:
(x) Widens. | $z$ goes from $1.96$ to $2.58$: certainty is paid for in precision.
( ) Narrows. | A narrower net would miss the target more often.
( ) Stays the same. | What stays the same is the centre.
:::

::: domanda Correct reading of an interval
A $95\%$ interval is $[0.49,\,0.55]$. Which reading is correct?
( ) $95\%$ of the data lie between $0.49$ and $0.55$. | The interval concerns the mean; the data are much more spread out.
( ) The next sample will give a mean in that interval in $95\%$ of cases. | The next sample fluctuates too, around the true value and away from this centre.
(x) The procedure used contains the true value in about $95$ samples out of $100$. | The percentage describes the reliability of the method.
:::

::: domanda Choice of the distribution for rare events
Out of $50\,000$ people $4$ cases of a disease are observed. Why is the formula with the bell unreliable?
( ) The sample is too small. | The sample is huge; it is the events that are few.
(x) The events are too few. | With four cases the distribution is asymmetric: Poisson is better.
( ) The disease is unknown. | The calculation uses only the numbers.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Mean plus or minus $1.96$ times $\tfrac s{\sqrt n}$: the $95\%$ net.
- The number of data is calculated beforehand: $n=(z\sigma/\varepsilon)^2$.
- Zero events in $n$ trials: the largest credible value is about $\tfrac3n$.
- With fewer than about ten expected events we leave the bell and use the exact distribution.
:::

**Before this lesson**: [The law of large numbers and the central limit](unit:teoremi-limite-2).

**After this lesson**: [The Monte Carlo method and sample bias](unit:teoremi-limite-4).

**Further reading**: L. Wasserman, *All of Statistics*, chapters 4, 5 and 6; D. Freedman, R. Pisani and R. Purves, *Statistics*, the chapters on confidence intervals.
