---
unit: variabili-discrete-2
titolo: Variance and the main discrete distributions
sottotitolo: Counting successes, waiting for the first, counting arrivals
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Different questions on the same process
A control room receives three calls a minute on average. Of twenty sensors each can fail in a day with probability $0.05$. A modem retries its connection until it succeeds, one time in five. How many calls will the next minute bring? How many sensors will fail today? How many attempts will be needed?
:::

The three answers are unpredictable whole numbers, and each has a recognisable probability distribution: Poisson, binomial, geometric. Three formulas cover a surprising part of real counts. First we need two tools that hold for every variable: the mean of a sum and the variance, which measures how far we stray from the mean.

## The idea in words {#idea}

::: idea Means add up, deviations compensate
The total of two days has as its mean the sum of the two means, whatever link there is between them. If we expect three calls today and five tomorrow, for the two days together we expect eight. Uncertainty follows another rule: when the days are independent, a lucky day often compensates an unlucky one, and the total swings by less than twice as much as a single one.
:::

Think of two friends walking in the dark, each with an error of about one step to the right or left. The overall error of the two paths, one after the other, is about a step and a half: sometimes the deviations add, sometimes they cancel.

The analogy has two limits.

- It holds if the errors are independent. If the second friend follows the voice of the first, he errs on the same side and the steps add up in full.
- “A step and a half” hides a square: what adds is the variances, $1+1=2$, and the typical error is the root, $\sqrt2\approx 1.41$.

## The guided experiment {#esperimento}

::: previsione Probability of a minute without calls
With a mean of three calls a minute, how likely is it that exactly three arrive in the next minute?
( ) Almost certain.
( ) About $50\%$.
(x) About $22\%$.
( ) About $5\%$.
>>> esito
The Poisson formula, explained shortly, gives $e^{-3}\,\tfrac{3^3}{3!}=0.0498\cdot 4.5\approx 0.224$. It is the same probability as receiving two. A completely empty minute happens five times in a hundred.
:::

::: laboratorio leggi
{"legge":"poisson","m":3,"intervallo":[0,2],"scelte":["poisson","binomiale","geometrica"]}
---
The coloured interval is “at most two calls”. Read the probability. Then choose the binomial with $n=30$ and $p=0.1$, which has the same mean, and compare the shape and the same interval. Finally look at the geometric with $p=0.2$.
:::

At most two calls: $0.4232$ with Poisson and $0.4114$ with the binomial. The two shapes almost coincide, and with $n=60$ and $p=0.05$ the binomial rises to $0.4174$. Many occasions, each unlikely, always lead there. The geometric looks different: the most probable value is the first, and the bars drop by a fifth at every step. Its mean is five, yet five attempts are enough only two times out of three.

## The formalism {#formalismo}

::: legge Linearity of expectation
$E(aX+b)=a\,E(X)+b$ and $E(X+Y)=E(X)+E(Y)$, even if $X$ and $Y$ are dependent.
:::

::: definizione Variance and standard deviation
$\operatorname{Var}(X)=E\big((X-E(X))^2\big)=E(X^2)-E(X)^2$. The **standard deviation** is $\sigma=\sqrt{\operatorname{Var}(X)}$, in the same unit as $X$.
:::

We have $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$: shifting everything leaves the spread intact, doubling the scale makes it four times as large. If $X$ and $Y$ are independent, $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$.

| Distribution | What it counts | $P(X=k)$ | Mean | Variance |
|---|---|---|---|---|
| binomial | successes in $n$ independent trials | $\binom nk p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| geometric | trials up to the first success | $(1-p)^{k-1}p$ | $\tfrac1p$ | $\tfrac{1-p}{p^2}$ |
| Poisson | rare independent arrivals in an interval | $e^{-\lambda}\tfrac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |

Mean and variance are enough to get an idea of the shape. In most of the distributions we meet, about two results out of three fall within one standard deviation of the mean, and almost all within three. With a mean of three calls the standard deviation is $\sqrt3\approx 1.7$: a minute with a single call or with five is ordinary, one with nine deserves attention. The binomial with small $p$ has a variance almost equal to its mean, and when the observed variance is very different from the mean it is best to look for another explanation.

::: lettura The binomial formula, piece by piece
{"w":450,"h":214,"items":[{"t":"rect","vuoto":true,"p":[28,24,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[52,47],"s":"yes","size":15,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[86,24,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[110,47],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[144,24,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[168,47],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[202,24,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[226,47],"s":"yes","size":15,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[260,24,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[284,47],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[28,74,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[52,97],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[86,74,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[110,97],"s":"yes","size":15,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[144,74,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[168,97],"s":"yes","size":15,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[202,74,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[226,97],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[260,74,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[284,97],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[28,124,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[52,147],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[86,124,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[110,147],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[144,124,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[168,147],"s":"yes","size":15,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[202,124,48,36],"c":"force2","r":7,"parte":"f"},{"t":"text","p":[226,147],"s":"no","size":15,"c":"force2","parte":"f"},{"t":"rect","vuoto":true,"p":[260,124,48,36],"c":"force","r":7,"parte":"s"},{"t":"text","p":[284,147],"s":"yes","size":15,"c":"force","parte":"s"},{"t":"text","p":[52,196],"s":"…","size":20,"c":"muted"},{"t":"text","p":[110,196],"s":"…","size":20,"c":"muted"},{"t":"text","p":[168,196],"s":"…","size":20,"c":"muted"},{"t":"text","p":[226,196],"s":"…","size":20,"c":"muted"},{"t":"text","p":[284,196],"s":"…","size":20,"c":"muted"},{"t":"line","p":[330,26,330,196],"c":"accent","w":2.4,"parte":"c"},{"t":"text","p":[342,106],"s":"10 sequences","size":15,"c":"accent","a":"start","parte":"c"},{"t":"text","p":[342,126],"s":"with two yes","size":15,"c":"accent","a":"start","parte":"c"}]}
---
$$P(X=2)=\parte{c}{\binom52}\,\parte{s}{p^2}\,\parte{f}{(1-p)^3}$$

[c] $\binom52=10$ : in how many ways the places of the two successes can be chosen among five
[s] $p^2$ : two successes, each with probability $p$
[f] $(1-p)^3$ : three failures; every sequence with two successes has this same weight
:::

::: approfondimento Bortkiewicz's data
In 1898 Ladislaus von Bortkiewicz counted the Prussian soldiers killed by the kick of a horse, army corps by army corps and year by year. In two hundred observations the deaths were $122$, on average $0.61$. The Poisson distribution with this mean predicts about $109$ observations with no deaths, $66$ with one, $20$ with two, $4$ with three; the records showed $109$, $65$, $22$ and $3$, plus one with four. No special cause explained the worst years: many occasions, a tiny risk in each, and chance alone produces the clusters. The same comparison is used today to understand whether a group of illnesses or failures really needs an explanation.
:::

## The proofs {#dimostrazione}

**Linearity.** We sum over the outcomes $\omega$, each with its weight: $E(X+Y)=\sum_\omega\big(X(\omega)+Y(\omega)\big)P(\omega)$. The sum splits in two, with no assumption needed on $X$ and $Y$. $\square$

**The two forms of the variance.** With $m=E(X)$, $E\big((X-m)^2\big)=E(X^2)-2m\,E(X)+m^2=E(X^2)-m^2$. $\square$

**The binomial.** $X=B_1+\dots+B_n$, where $B_i$ is $1$ if trial $i$ succeeds and $0$ otherwise. Each $B_i$ has mean $p$ and variance $p-p^2=p(1-p)$, because $B_i^2=B_i$. The means always add, the variances because the trials are independent. $\square$

**The geometric.** After the first trial either we have finished, with probability $p$, or we start afresh with one trial more. Hence $m=1+(1-p)\,m$, from which $m=\tfrac1p$. $\square$

**From binomial to Poisson.** With $p=\tfrac\lambda n$ and $k$ fixed, $\binom nk\tfrac{\lambda^k}{n^k}\left(1-\tfrac\lambda n\right)^{n-k}$. For large $n$, $\binom nk\tfrac1{n^k}\to\tfrac1{k!}$, $\left(1-\tfrac\lambda n\right)^n\to e^{-\lambda}$, and $\left(1-\tfrac\lambda n\right)^{-k}\to 1$. The limit is $e^{-\lambda}\tfrac{\lambda^k}{k!}$. $\square$

## Worked examples {#esempi}

::: esempio Binomial distribution for twenty sensors
Twenty independent sensors, each failing with probability $0.05$. How likely is it that at most one fails?

**The distribution.** Binomial with $n=20$, $p=0.05$; the mean is $1$.

**The calculation.** $0.95^{20}+20\cdot 0.05\cdot 0.95^{19}\approx 0.358+0.377=0.736$.

**With Poisson.** $e^{-1}(1+1)\approx 0.736$: with rare events the two distributions give almost the same answer.
:::

::: esempio Geometric distribution for attempts
Every attempt succeeds with probability $0.2$. How many are needed on average, and how likely is it that five are not enough?

**The mean.** $\tfrac1{0.2}=5$.

**Beyond five.** Five failures in a row: $0.8^5\approx 0.328$.

**The spread.** $\sigma=\sqrt{\tfrac{0.8}{0.04}}=\sqrt{20}\approx 4.5$, almost as much as the mean: very long waits are normal.
:::

::: esempio Mean and deviation of a sum of dice
The scores of ten dice are added. What are the mean and standard deviation of the total?

**One die.** Mean $3.5$; variance $\tfrac{91}{6}-3.5^2=\tfrac{35}{12}\approx 2.92$.

**Ten dice.** Mean $35$; variance $\tfrac{350}{12}\approx 29.2$; $\sigma\approx 5.4$.

**The comparison.** Throwing a single die and multiplying by ten the mean is still $35$, and the standard deviation is $10\cdot 1.71=17.1$: there is no compensation.
:::

::: esempio Change of scale in the Poisson distribution
Calls average three a minute. How likely is it that half a minute passes in silence? How many calls arrive in an hour, and with what uncertainty?

**Half a minute.** The mean is proportional to the time: $\lambda=1.5$, and $P(0)=e^{-1.5}\approx 0.223$. It happens more than one time in five.

**An hour.** $\lambda=180$, with standard deviation $\sqrt{180}\approx 13.4$.

**The comparison.** In a minute the swing is $1.7$ out of $3$, more than half; in an hour it is $13$ out of $180$, about seven per cent. The work of an hour can be planned, that of a minute has to be endured. This is why services with many customers are steadier than those with few, even with the same load per worker.

**The assumption.** The mean must stay the same throughout the hour. If calls double at lunchtime, we use two Poisson distributions, one per period, and add the means.
:::

## Common mistakes {#errori}

::: errore Sum of the standard deviations
With independent variables it is the variances that add. Two errors of $3$ and $4$ give an error of $5$, like the legs and the hypotenuse.
:::

::: errore Binomial distribution for dependent trials
When drawing five cards from the same pack the probability changes at every draw. The binomial holds if the card is put back or if the pack is much larger than the number of draws.
:::

::: errore Memory attributed to the geometric distribution
The geometric has no memory: after ten failures the mean remaining wait is still $\tfrac1p$. The past matters only if it changes our mind about $p$.
:::

## Exercises {#esercizi}

::: esercizio Linear transformation of mean and deviation [base]
A temperature in degrees Celsius has mean $20$ and standard deviation $5$. What are the mean and standard deviation in degrees Fahrenheit, $F=1.8\,C+32$?
>>> soluzione
**The mean.** $36+32=68$.
---
**The standard deviation.** $1.8\cdot 5=9$: the term $32$ shifts everything together and leaves the deviations the same.
:::

::: esercizio Misprints and the Poisson distribution [base]
A book has two misprints per page on average, distributed according to Poisson. How likely is a page with none? And one with at least four?
>>> soluzione
**None.** $e^{-2}\approx 0.135$.
---
**At least four.** $1-e^{-2}\left(1+2+2+\tfrac43\right)=1-0.1353\cdot 6.333\approx 0.143$.
:::

::: esercizio Memorylessness of the geometric distribution [medio]
Prove that for the geometric $P(X>m+n\mid X>m)=P(X>n)$.
>>> soluzione
**The tail.** $X>n$ means $n$ initial failures: $P(X>n)=(1-p)^n$.
---
**The quotient.** $\dfrac{P(X>m+n)}{P(X>m)}=\dfrac{(1-p)^{m+n}}{(1-p)^m}=(1-p)^n$.
:::

::: esercizio Random answers to a questionnaire [medio]
A quiz has ten questions with four alternatives. Answering at random, how likely is it to guess at least five? How many are guessed on average?
>>> soluzione
**The distribution.** Binomial with $n=10$ and $p=\tfrac14$: on average $2.5$.
---
**The opposite.** $P(X\le 4)\approx 0.056+0.188+0.282+0.250+0.146=0.922$.
---
**The answer.** About $0.078$: it happens to eight people in a hundred.
:::

::: esercizio Sum of Poisson variables [avanzato]
$X$ and $Y$ are independent, Poisson with means $\lambda$ and $\mu$. Prove that $X+Y$ is Poisson with mean $\lambda+\mu$.
>>> soluzione
**The cases.** $P(X+Y=n)=\sum_{k=0}^{n}P(X=k)\,P(Y=n-k)=e^{-\lambda-\mu}\sum_{k=0}^{n}\dfrac{\lambda^k\mu^{n-k}}{k!\,(n-k)!}$.
---
**The binomial theorem.** Multiplying and dividing by $n!$ the sum becomes $\tfrac1{n!}\sum_k\binom nk\lambda^k\mu^{n-k}=\tfrac{(\lambda+\mu)^n}{n!}$.
---
**The reading.** The calls of two telephone lines, put together, still follow the same distribution. This is why we can go from a minute to an hour by multiplying the mean by sixty.
:::

## Did you get it? {#domande}

::: domanda Choice of the distribution
Light bulbs are checked one after another until a defective one is found. How many are checked?
( ) Binomial. | The binomial counts the successes in a number of trials fixed beforehand.
(x) Geometric. | It is the number of trials up to the first event.
( ) Poisson. | Poisson counts events in an interval, with no maximum number.
:::

::: domanda Deviation of an independent sum
$X$ and $Y$ are independent, both with standard deviation $2$. The standard deviation of $X-Y$ is:
( ) $0$. | The means are subtracted; the errors of the two variables both remain.
( ) $4$. | It is the sum of the standard deviations; it is the variances that must be added.
(x) $2\sqrt2$. | $\operatorname{Var}(X-Y)=4+(-1)^2\cdot 4=8$.
:::

::: domanda Variance greater than the mean
In a hundred minutes the calls have mean $4$ and variance $12$. What does the comparison with Poisson suggest?
(x) The arrivals come in groups, or the mean changes from minute to minute. | In a Poisson distribution the variance equals the mean; here it is three times as large.
( ) The arrivals are too regular. | Excessive regularity would give a variance smaller than the mean.
( ) Nothing: the variance can be anything. | For a Poisson distribution it is determined by the mean.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Means always add; variances when there is independence.
- The standard deviation of a sum of $n$ independent terms grows like $\sqrt n$.
- Binomial: successes in $n$ trials. Geometric: trials up to the first success. Poisson: arrivals in an interval.
- Many rare occasions lead to the Poisson distribution, with variance equal to the mean.
:::

**Before this lesson**: [Random variables and expected value](unit:variabili-discrete-1).

**After this lesson**: [Choice of the probability model](unit:variabili-discrete-3).

**Further reading**: S. Ross, *A First Course in Probability*, the chapter on discrete variables; J. K. Blitzstein and J. Hwang, *Introduction to Probability*, chapters 3 and 4.
