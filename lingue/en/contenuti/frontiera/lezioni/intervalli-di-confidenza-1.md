---
unit: intervalli-di-confidenza-1
titolo: Meaning of a confidence interval
sottotitolo: What the 95% really promises
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Interval estimate of a mean duration
For eight mornings you measure the time of your journey: $31,28,34,30,27,33,29,36$ minutes. The mean is $31$. Another week would give a slightly different mean. You want to write a stretch, from a minimum to a maximum, that contains the true mean duration, and you want to be able to say how often a stretch built this way succeeds.
:::

An estimate alone, $31$, is almost certainly slightly wrong. A stretch that is too wide, from $0$ to $1000$, is always right and entirely useless. The **confidence interval** fixes in advance how many times out of a hundred the method must succeed, and then chooses the shortest stretch that keeps the promise.

## The idea in words {#idea}

::: idea The post stands still, the net flies
The true value is a post driven into the ground: it is always in the same place and you are blindfolded. Every sample throws a net. Some nets fall on the post, others beside it. “Confidence of $95\%$” is a property of the throw: out of a hundred nets thrown this way, about ninety-five catch the post.
:::

When you have the data, the net has already fallen. It has caught the post or missed it, and the blindfold stays on. You trust your net because you know the arm that threw it.

The analogy has two limits.

- Real nets all have the same width. An interval also calculates its own width from the data, and so some are wide and others narrow.
- After a real throw we take off the blindfold and look. The true value usually stays unknown forever.

## The guided experiment {#esperimento}

::: previsione Coverage of a hundred intervals
A hundred nets at $95\%$ are thrown, each with a new sample. What do you expect to see?
( ) Exactly five miss the target.
( ) All of them catch it: the $95\%$ concerns how close they get.
(x) About five miss, sometimes two, sometimes nine.
( ) The ones with the wrong sample miss, and they can be recognised by looking at the data.
>>> esito
The number of nets missing the post is itself random: it follows a binomial law with mean $5$ and typical deviation a little over $2$. And nothing in the data of a net reveals whether it is among the unlucky ones: the misleading sample looks entirely normal.
:::

::: laboratorio intervalli
{"vista":"reti","n":8,"livello":0.95,"moltiplicatore":"student","forma":"campana"}
---
Throw a hundred nets several times and count those that miss the line. Then switch to the level $80\%$ and to $99\%$: what do we buy with a higher confidence, and at what price? Finally quadruple the data and look at the width.
:::

Confidence is paid for in width. Going from $95\%$ to $99\%$ widens the net by a third or more; to narrow it without giving up confidence we need data, and to halve it we need four times as many.

## The formalism {#formalismo}

::: definizione Confidence interval
An interval $[A,B]$, with $A$ and $B$ calculated from the data, has **confidence level** $1-\alpha$ if $P(A\le\theta\le B)=1-\alpha$ whatever $\theta$ is. The probability concerns $A$ and $B$, which change from one sample to another; $\theta$ is fixed. The share of samples for which the interval contains $\theta$ is called **coverage**.
:::

To build it we need a quantity that contains the parameter and has a known law, the same for every value of the parameter: it is called a **pivot**. For the mean of bell-shaped data with known standard deviation $\sigma$ it is $Z=\tfrac{\bar X-\mu}{\sigma/\sqrt n}$. From $P(-1.96\le Z\le 1.96)=0.95$ we isolate $\mu$:

$$\bar X-1.96\,\frac\sigma{\sqrt n}\ \le\ \mu\ \le\ \bar X+1.96\,\frac\sigma{\sqrt n}.$$

::: lettura Twelve nets, one post
{"w":430,"h":214,"items":[{"t":"line","p":[202,26,202,206],"c":"force3","w":2.4,"dash":true,"parte":"v"},{"t":"text","p":[202,17],"s":"true value","size":15,"c":"force3","parte":"v"},{"t":"line","p":[126.4,38,310.0,38],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[218.2,38,4],"c":"force","parte":"r"},{"t":"line","p":[88.6,52,239.8,52],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[164.2,52,4],"c":"force","parte":"r"},{"t":"line","p":[104.8,66,310.0,66],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[207.4,66,4],"c":"force","parte":"r"},{"t":"line","p":[175.0,80,347.8,80],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[261.4,80,4],"c":"force","parte":"r"},{"t":"line","p":[121.0,94,261.4,94],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[191.2,94,4],"c":"force","parte":"r"},{"t":"line","p":[153.4,108,347.8,108],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[250.6,108,4],"c":"force","parte":"r"},{"t":"line","p":[56.2,122,218.2,122],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[137.2,122,4],"c":"force","parte":"r"},{"t":"line","p":[164.2,136,293.8,136],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[229.0,136,4],"c":"force","parte":"r"},{"t":"line","p":[245.2,150,412.6,150],"c":"force2","w":3,"parte":"x"},{"t":"circle","p":[328.9,150,4],"c":"force2","parte":"x"},{"t":"line","p":[77.8,164,283.0,164],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[180.4,164,4],"c":"force","parte":"r"},{"t":"line","p":[137.2,178,288.4,178],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[212.8,178,4],"c":"force","parte":"r"},{"t":"line","p":[61.6,192,245.2,192],"c":"force","w":3,"parte":"r"},{"t":"circle","p":[153.4,192,4],"c":"force","parte":"r"},{"t":"text","p":[376,172],"s":"misses","size":15,"c":"force2","parte":"x"}]}
---
$$P\Big(\parte{r}{\bar X-1.96\tfrac\sigma{\sqrt n}}\le\parte{v}{\mu}\le\parte{r}{\bar X+1.96\tfrac\sigma{\sqrt n}}\Big)=1-\parte{x}{0.05}$$

[v] $\mu$ : the true value, the same for all the rows
[r] $[A,B]$ : the interval of one sample; the dot is its mean
[x] $\alpha=0.05$ : the share of samples whose interval misses the true value
:::

| Level | Multiplier | Width, with that of $95\%$ equal to $1$ |
|---|---|---|
| $80\%$ | $1.28$ | $0.65$ |
| $90\%$ | $1.645$ | $0.84$ |
| $95\%$ | $1.96$ | $1$ |
| $99\%$ | $2.576$ | $1.31$ |
| $99.9\%$ | $3.29$ | $1.68$ |

The $95\%$ is a convention. A higher level pays when missing the true value is expensive, a lower one when only a rough idea is needed.

::: approfondimento Jerzy Neyman and confidence
In $1934$ the Polish mathematician Jerzy Neyman presented in London a new way of building intervals and called them “confidence” intervals. At the end of the meeting the economist Arthur Bowley, who was to thank him, wondered aloud whether that “confidence” was a “confidence trick”, a swindle. The doubt was serious: the sentence “the parameter is here with probability $95\%$” was precisely what everyone would have liked to say, and Neyman's construction spoke of something else, namely how often the method works. Ninety years later the misunderstanding is still the most common in statistics.
:::

## The proofs {#dimostrazione}

**From the pivot to the interval.** The event $-z\le\tfrac{\bar X-\mu}{\sigma/\sqrt n}\le z$ is equivalent, multiplying by $\tfrac\sigma{\sqrt n}$ and changing sign, to $\bar X-z\tfrac\sigma{\sqrt n}\le\mu\le\bar X+z\tfrac\sigma{\sqrt n}$. They are the same set of samples, so they have the same probability. $\square$

**Why symmetric.** We could choose two different limits $-z_1$ and $z_2$, with the same area between them. The interval has length $(z_1+z_2)\tfrac\sigma{\sqrt n}$. For the same area $\Phi(z_2)-\Phi(-z_1)$, moving the stretch slightly pays as long as the density at the two ends is different: we gain area where it is higher. The shortest has $\varphi(z_1)=\varphi(z_2)$, that is $z_1=z_2$. $\square$

**Carrying an interval over.** If $g$ is increasing, $A\le\theta\le B$ is equivalent to $g(A)\le g(\theta)\le g(B)$: the interval for $g(\theta)$ is $[g(A),g(B)]$ with the same level. $\square$

## Worked examples {#esempi}

::: esempio Interval with known variance
A scale has bell-shaped errors with standard deviation $\sigma=2$ grams, measured over years of use. Four weighings of a parcel give on average $503$ grams. Find the interval at $95\%$. How many weighings are needed for a net $2$ grams wide in all?

**The interval.** The standard error is $\tfrac2{\sqrt4}=1$: $503\pm 1.96$, from $501.04$ to $504.96$.

**The weighings.** We need $1.96\cdot\tfrac2{\sqrt n}\le 1$, that is $n\ge 15.4$: sixteen weighings.
:::

::: esempio Expected errors in twenty intervals
A report contains twenty intervals at $95\%$, calculated on independent data. With what probability do they all contain their true value?

**The calculation.** $0.95^{20}\approx 0.36$.

**The reading.** It is more probable that at least one is wrong. If we want $95\%$ for all together, twenty at $99.75\%$ would be enough: by the union inequality, the probability of at least one error is at most $20\cdot 0.0025=0.05$.
:::

The program throws twenty thousand nets of sixteen data and counts how many catch the true value, for four levels.

```python How many nets catch the post
import random
from math import sqrt
from statistics import NormalDist

random.seed(4)
mu, sigma, n, throws = 50, 8, 16, 20000
means = [random.gauss(mu, sigma / sqrt(n)) for _ in range(throws)]
for level in (0.80, 0.90, 0.95, 0.99):
    z = NormalDist().inv_cdf((1 + level) / 2)
    e = z * sigma / sqrt(n)
    caught = sum(m - e <= mu <= m + e for m in means)
    print(level, f"{2 * e:.2f}", f"{caught / throws:.3f}")
>>> uscita
0.8 5.13 0.801
0.9 6.58 0.901
0.95 7.84 0.950
0.99 10.30 0.990
```

The second column is the width of the net, the third the frequency of successes. The program draws the mean directly, which for bell-shaped data has a normal law with standard deviation $\tfrac\sigma{\sqrt n}$.

## Common mistakes {#errori}

::: errore Confidence read as a probability of the parameter
After seeing the data, the interval contains the true value or misses it. The $95\%$ is the frequency with which the method succeeds. For a probability on the parameter we need a starting opinion, as in the update of the [lesson on estimates](unit:stima-4).
:::

::: errore Interval referred to the individual data
The interval for the mean narrows as much as we like as $n$ increases. The data stay as spread as before. With a thousand mornings the mean is known to within a few seconds, and tomorrow's journey is as uncertain as today.
:::

::: errore Interval referred to a replication
The mean of a replication falls in the old $95\%$ interval about $83$ times out of $100$: both the first and the second mean fluctuate, and their distance has an error larger by a factor $\sqrt2$.
:::

## Exercises {#esercizi}

::: esercizio Interval and sample size for a mean [base]
A machine fills bottles with known standard deviation $\sigma=6$ millilitres. In $36$ bottles the mean is $498$. Write the intervals at $90\%$ and at $99\%$. Is the value $500$ inside?
>>> soluzione
**The standard error.** $\tfrac6{\sqrt{36}}=1$.
---
**The intervals.** At $90\%$: from $496.36$ to $499.65$, and $500$ is outside. At $99\%$: from $495.42$ to $500.58$, and $500$ is inside.
:::

::: esercizio Correct statements about an interval [base]
An interval at $95\%$ for the mean height of the students of a course is $[168,172]$. Which sentences are correct? (a) $95\%$ of the students are between $168$ and $172$ tall. (b) A method that succeeds $95$ times out of $100$ has produced this stretch. (c) Doubling the students measured halves the width.
>>> soluzione
**The first.** False: it concerns the mean, and the individual heights are much more spread out.
---
**The second.** True: it is the definition.
---
**The third.** False: the width is divided by $\sqrt2\approx 1.41$.
:::

::: esercizio One-sided confidence bound [medio]
Of a cable we only care that it is strong enough. With $\sigma=4$, $n=16$ and mean $52$ build a lower limit: a number $A$ with $P(A\le\mu)=0.95$. Why is it higher than the left end of the two-sided interval?
>>> soluzione
**The pivot.** $P(Z\le 1.645)=0.95$ is equivalent to $P\big(\mu\ge\bar X-1.645\tfrac\sigma{\sqrt n}\big)=0.95$.
---
**The value.** $52-1.645\approx 50.36$.
---
**The comparison.** With two sides the end is $50.04$. By giving up saying anything about the maximum, the whole $5\%$ of error is spent on one side only.
:::

::: esercizio Capture probability of a replication [medio]
Check the number $83\%$ of the common errors. Two independent means have the same known standard error $s$. With what probability does the second fall in $\bar X_1\pm 1.96\,s$?
>>> soluzione
**The distance.** $\bar X_2-\bar X_1$ has mean zero and standard deviation $s\sqrt2$.
---
**The probability.** $P\big(|Z|\le\tfrac{1.96}{\sqrt2}\big)=P(|Z|\le 1.386)\approx 0.834$.
:::

::: esercizio Interval for the maximum of a uniform distribution [avanzato]
$X_1,\dots,X_n$ are uniform between $0$ and $\theta$ and $M$ is the largest. Show that $\tfrac M\theta$ is a pivot and build an interval at $95\%$ for $\theta$ starting from $M$. Apply it to $n=4$, $M=60$.
>>> soluzione
**The law.** $P\big(\tfrac M\theta\le u\big)=u^n$ for $0\le u\le 1$: all the data must lie below $u\theta$. The parameter has vanished, so it is a pivot.
---
**The interval.** $P\big(\tfrac M\theta\ge 0.05^{1/n}\big)=0.95$, that is $M\le\theta\le\dfrac M{0.05^{1/n}}$.
---
**The numbers.** $0.05^{1/4}\approx 0.473$: from $60$ to about $127$. For the taxis of the previous station four numbers still leave a lot of uncertainty.
:::

## Did you get it? {#domande}

::: domanda Object of the confidence
In the phrase “confidence of $95\%$”, what does the $95\%$ refer to?
(x) To the share of samples for which the method produces an interval that contains the true value. | It is the frequency with which the throw succeeds.
( ) To the share of data inside the interval. | With many data the interval contains very few of them.
( ) To the probability that $\mu$ lies in this interval already calculated. | $\mu$ is fixed and by now so is the interval: only the throw is random.
:::

::: domanda Width and reliability
Two groups publish intervals at $95\%$ for the same quantity, one $2$ wide and one $10$ wide. What can you say?
(x) The first used more data, or less spread data. | For the same level the width depends on $\tfrac\sigma{\sqrt n}$.
( ) The wider one is more cautious, so more reliable. | The declared reliability is identical.
( ) The narrower one is more likely to contain the true value. | The level is the same: they succeed with the same frequency.
:::

::: domanda Confidence of one hundred per cent
Why does nobody use $100\%$ intervals for the mean?
( ) Because the calculation is too long. | The result is immediate and useless.
( ) Because infinite data would be needed. | Even with very many data a finite net fails with some probability, however small we want it.
(x) Because they would go from minus infinity to plus infinity. | The bell has endless tails: an infallible net covers everything.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The true value stands still; the interval changes from one sample to another.
- The confidence level is the frequency with which the method succeeds.
- We start from a pivot with a known law and isolate the parameter.
- More confidence widens; quadrupling the data halves.
:::

**Before this lesson**: [Bayesian estimation and the Cramér-Rao bound](unit:stima-4); [Sample size](unit:teoremi-limite-3).

**After this lesson**: [Student's t distribution](unit:intervalli-di-confidenza-2).

**Further reading**: J. Neyman, “On the Two Different Aspects of the Representative Method”, *Journal of the Royal Statistical Society*, 1934; L. Wasserman, *All of Statistics*, chapter 6.
