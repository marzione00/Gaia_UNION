---
unit: stima-3
titolo: Maximum likelihood estimation
sottotitolo: Finding the maximum of the likelihood and reading how sharp it is
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Lifetime estimated from censored data
Eight lamps of the same type are switched on together. The test lasts ten months. Six fail, after $1.2$, $2.5$, $3.1$, $4.7$, $6.0$ and $8.5$ months. The other two, at the end, are still on. How long does a lamp of this type last on average?
:::

The mean of the six failures is $4.3$ months and discards precisely the two best lamps. Counting the two survivors as failed in the tenth month gives $5.75$, still too little: they will last longer, and nobody knows how much. We need a method that accepts information of the type “at least ten”. The likelihood does this without any trick.

## The idea in words {#idea}

::: idea The position of the peak and its shape
The likelihood curve carries two messages. The **position** of the maximum is the estimate. The **shape** around the maximum says how much to trust it: a narrow peak excludes the nearby values, a broad one leaves almost all of them in the race.
:::

Imagine looking for the highest point of a landscape in the fog, with an imprecise altimeter. On a spire you find it to the metre. On a plateau you may be a hundred metres away and read almost the same height.

The analogy has two limits.

- The landscape exists before whoever explores it. The likelihood curve is born of the data: with other data it changes entirely, peak included.
- The altimeter is imprecise, whereas $L$ is calculated exactly. The uncertainty lies in the chance that produced the data.

## The guided experiment {#esperimento}

::: previsione Precision and amount of data
With $7$ successes out of $10$ the estimate is $0.7$. With $28$ out of $40$ it is still $0.7$. What changes in the curve of $\ln L$?
( ) Nothing: the estimate is the same.
( ) The peak moves slightly towards $0.5$.
(x) The peak stays there and becomes about half as wide.
( ) The peak becomes a quarter as wide.
>>> esito
Logarithms add up, so four copies of the same data multiply the depth of the curve by four at every point. A parabola four times deeper reaches the same level at half the distance from the peak. It is the usual square root of $n$, read off the shape of the curve.
:::

::: laboratorio stime
{"vista":"verosimiglianza","scelte":[{"nome":"Seven successes out of ten","modello":"moneta","dati":[1,1,0,1,1,0,1,1,1,0],"valore":0.5},{"nome":"The eight lamps","modello":"attese","dati":[1.2,2.5,3.1,4.7,6,8.5,-10,-10],"valore":4},{"nome":"Arrivals in eight minutes","modello":"arrivi","dati":[2,4,3,1,5,3,2,4],"valore":2}]}
---
Move the trial value and look for the peak. Then add copies of the data and watch the band of values that are still credible. In the lamps the two open bars are those still on: which side of the peak descends more slowly?
:::

For the lamps the peak lies at $7.7$ months. The values that the likelihood leaves in the race go from $3.8$ to $19.3$: the band is much longer on the right. Six failures are enough to exclude very short durations and say little about long ones, because the best lamps left the test before showing what they were worth.

## The formalism {#formalismo}

::: definizione Maximum likelihood estimate
$\hat\theta$ is the value that maximises $\ell(\theta)=\ln L(\theta)$. If the maximum is interior and $\ell$ is differentiable, it solves $\ell'(\hat\theta)=0$. The derivative $\ell'$ is called the **score**.
:::

::: definizione Fisher information
It is the mean curvature of the peak: $I(\theta)=-E\big(\ell''(\theta)\big)$. For $n$ independent data with the same law it is $n$ times that of a single datum. The **standard error** of the estimate is about $\dfrac1{\sqrt{I(\hat\theta)}}$.
:::

::: lettura One threshold, two widths
{"w":420,"h":208,"items":[{"t":"line","p":[54.0,178,397.2,178],"c":"muted","w":1.6},{"t":"text","p":[98.0,197],"s":"0.3","size":13.5,"c":"muted"},{"t":"text","p":[186.0,197],"s":"0.5","size":13.5,"c":"muted"},{"t":"text","p":[274.0,197],"s":"0.7","size":13.5,"c":"muted"},{"t":"text","p":[362.0,197],"s":"0.9","size":13.5,"c":"muted"},{"t":"poly","pts":[[81.3,159.4],[86.4,151.6],[91.6,144.3],[96.7,137.3],[101.9,130.7],[107.1,124.4],[112.2,118.5],[117.4,112.8],[122.5,107.4],[127.7,102.2],[132.8,97.3],[138.0,92.6],[143.1,88.2],[148.3,83.9],[153.5,79.9],[158.6,76.0],[163.8,72.4],[168.9,68.9],[174.1,65.6],[179.2,62.5],[184.4,59.6],[189.5,56.8],[194.7,54.2],[199.9,51.7],[205.0,49.4],[210.2,47.3],[215.3,45.3],[220.5,43.5],[225.6,41.8],[230.8,40.3],[235.9,38.9],[241.1,37.7],[246.3,36.7],[251.4,35.8],[256.6,35.1],[261.7,34.5],[266.9,34.2],[272.0,34.0],[277.2,34.0],[282.3,34.3],[287.5,34.7],[292.6,35.4],[297.8,36.3],[303.0,37.4],[308.1,38.9],[313.3,40.6],[318.4,42.6],[323.6,45.0],[328.7,47.9],[333.9,51.1],[339.0,54.9],[344.2,59.2],[349.4,64.2],[354.5,70.0],[359.7,76.7],[364.8,84.6],[370.0,93.9],[375.1,105.2],[380.3,119.0],[385.4,136.5],[390.6,159.9]],"c":"force","w":3,"parte":"d"},{"t":"poly","pts":[[176.3,155.0],[179.2,148.1],[182.1,141.4],[185.0,135.0],[187.9,128.7],[190.8,122.6],[193.7,116.8],[196.5,111.1],[199.4,105.6],[202.3,100.4],[205.2,95.3],[208.1,90.4],[211.0,85.8],[213.9,81.3],[216.8,77.0],[219.7,72.9],[222.5,69.0],[225.4,65.4],[228.3,61.9],[231.2,58.6],[234.1,55.5],[237.0,52.6],[239.9,49.9],[242.8,47.4],[245.7,45.1],[248.6,43.0],[251.4,41.1],[254.3,39.4],[257.2,38.0],[260.1,36.7],[263.0,35.7],[265.9,34.9],[268.8,34.4],[271.7,34.1],[274.6,34.0],[277.4,34.2],[280.3,34.6],[283.2,35.3],[286.1,36.2],[289.0,37.5],[291.9,39.0],[294.8,40.8],[297.7,43.0],[300.6,45.4],[303.5,48.2],[306.3,51.3],[309.2,54.8],[312.1,58.7],[315.0,62.9],[317.9,67.6],[320.8,72.8],[323.7,78.4],[326.6,84.5],[329.5,91.1],[332.3,98.3],[335.2,106.1],[338.1,114.6],[341.0,123.7],[343.9,133.7],[346.8,144.4],[349.7,156.1]],"c":"force2","w":3,"parte":"q"},{"t":"line","p":[71.6,91.6,392.8,91.6],"c":"accent","w":1.8,"dash":true,"parte":"s"},{"t":"line","p":[274.0,34,274.0,178],"c":"force3","w":1.8,"dash":true,"parte":"m"},{"t":"text","p":[124.4,78],"s":"n = 10","size":16,"c":"force","parte":"d"},{"t":"text","p":[172.8,150],"s":"n = 40","size":16,"c":"force2","a":"end","parte":"q"},{"t":"text","p":[274.0,22],"s":"0.7","size":16,"c":"force3","parte":"m"}]}
---
$$\parte{m}{\ell(\hat\theta)}-\ell(\theta)\approx\frac{I(\hat\theta)}2\,(\theta-\hat\theta)^2\le\parte{s}{1.92}$$

[m] $\hat\theta=0.7$ : the peak is in the same place for the two curves
[d] $n=10$ : little information, broad curve: the values between $0.39$ and $0.92$ remain credible
[q] $n=40$ : four times the information: between $0.55$ and $0.83$
[s] $1.92$ : the threshold, half of $1.96^2$: below it the data are more than $6.8$ times less probable than at the peak
:::

| Data | Estimate $\hat\theta$ | Information |
|---|---|---|
| $k$ successes out of $n$ | $\tfrac kn$ | $\tfrac{n}{p(1-p)}$ |
| Poisson counts | $\bar x$ | $\tfrac n\lambda$ |
| normal, $\sigma$ known | $\bar x$ | $\tfrac n{\sigma^2}$ |
| exponential durations, $d$ failures | $\tfrac{\text{total time}}d$ | $\tfrac d{\theta^2}$ |

For large $n$, under conditions that the laws of the table satisfy, the maximum likelihood estimate has four properties.

- It is **consistent**: it approaches the true value.
- It is **almost normal**, with centre $\theta$ and variance $\tfrac1{I(\theta)}$.
- It is **efficient**: no centred estimator has variance smaller than $\tfrac1{I(\theta)}$, as we shall see in the next lesson.
- It **follows changes of variable**: the estimate of $g(\theta)$ is $g(\hat\theta)$. If a lamp lasts $7.7$ months on average, the estimated failure rate is $\tfrac1{7.7}$ per month.

::: approfondimento Abraham Wald and survivorship bias
In $1943$ Abraham Wald, a mathematician who had fled Austria, was working in New York in a group of statisticians serving the American armed forces and faced a problem of incomplete data. The bullet holes on the aircraft that returned were known, and nothing about those shot down. Wald wrote the probability of everything that was seen, missing aircraft included, and derived from it how dangerous a hit was in each area. The parts with few holes on the returning aircraft were the most vulnerable: those hit there usually did not return. The reasoning is that of the lamps still on. What is missing from the data has a probability, and that probability enters the calculation.
:::

## The proofs {#dimostrazione}

**The score has mean zero.** For every $\theta$ we have $\int f(x;\theta)\,dx=1$. Differentiating with respect to $\theta$ under the integral sign, $\int f'\,dx=0$. Since $f'=f\cdot(\ln f)'$, we obtain $E\big((\ln f)'\big)=0$.

**The information is the variance of the score.** Differentiating $\int f\cdot(\ln f)'\,dx=0$ again we find $\int f\cdot\big((\ln f)'\big)^2dx+\int f\cdot(\ln f)''\,dx=0$. The first term is the variance of the score, the second the mean curvature with its sign changed.

**Why the estimate is almost normal.** Near the true value $\theta$, $0=\ell'(\hat\theta)\approx\ell'(\theta)+(\hat\theta-\theta)\,\ell''(\theta)$, so $\hat\theta-\theta\approx\dfrac{\ell'(\theta)}{-\ell''(\theta)}$. The numerator is a sum of $n$ independent terms with mean zero and total variance $I$: by the central limit theorem it is almost normal. The denominator is a sum of $n$ terms and concentrates around $I$. The quotient has variance about $\tfrac{I}{I^2}=\tfrac1I$. $\square$

**The threshold.** In that approximation $2\big(\ell(\hat\theta)-\ell(\theta)\big)\approx I\,(\hat\theta-\theta)^2$ is the square of a standard normal, less than $1.96^2=3.84$ in $95\%$ of the samples. Dividing by two we find $1.92$. $\square$

## Worked examples {#esempi}

::: esempio Maximum-likelihood estimate of a lifetime
With exponential durations of mean $\theta$, a lamp that failed at time $t$ contributes the density $\tfrac1\theta e^{-t/\theta}$, one still on at time $t$ the probability $e^{-t/\theta}$ of lasting longer. Find the estimate and its error.

**The curve.** With $d$ failures and total time $T$ switched on, $\ell(\theta)=-d\ln\theta-\tfrac T\theta$.

**The peak.** $-\tfrac d\theta+\tfrac T{\theta^2}=0$ gives $\hat\theta=\tfrac Td$. Here $T=26+20=46$ months and $d=6$: $\hat\theta\approx 7.67$.

**The error.** $\tfrac{\hat\theta}{\sqrt d}\approx 3.1$ months. What counts is the failures seen, six, and the number of lamps enters only through the total time.
:::

::: esempio Wald interval and likelihood interval
For the lamps compare $\hat\theta\pm 1.96\cdot\text{error}$ with the band of the threshold $1.92$.

**The first.** $7.67\pm 6.13$: from $1.5$ to $13.8$ months.

**The second.** From $3.8$ to $19.3$ months.

**The reading.** The first assumes a peak in the shape of a parabola, and with six failures the curve is lopsided: $1.5$ months is an entirely incredible value, given that six lamps out of eight passed three months. The second reads the curve as it is.
:::

Many problems lack a formula for the maximum. A proofreader records the errors only of the pages that have at least one: sixty pages, from one to five errors. With Poisson counts lacking the zero, the peak solves $\dfrac{\lambda}{1-e^{-\lambda}}=\bar x$, and the program looks for it by bisection.

```python A maximum without a formula
from math import exp

pages = {1: 30, 2: 18, 3: 8, 4: 3, 5: 1}
n = sum(pages.values())
mean = sum(k * q for k, q in pages.items()) / n

low, high = 0.001, 20.0
while high - low > 1e-9:
    middle = (low + high) / 2
    if middle / (1 - exp(-middle)) < mean:
        low = middle
    else:
        high = middle
zero = exp(-low)
print("mean seen", f"{mean:.3f}")
print("estimate", f"{low:.3f}")
print("pages without errors", round(n * zero / (1 - zero)))
>>> uscita
mean seen 1.783
estimate 1.295
pages without errors 23
```

The mean of the pages seen exaggerates the error rate, because the clean pages have vanished from the data. The estimate corrects it and, as a gift, says roughly how many clean pages there were.

## Common mistakes {#errori}

::: errore Censored data discarded
The lamps still on, the patients still alive, the customers still subscribed are information. Removing them shortens every estimated duration.
:::

::: errore Estimate without uncertainty
“The mean duration is $7.67$ months” promises a precision that six failures do not have. Beside the estimate goes the error, or better the band of credible values.
:::

::: errore Model accepted without checking
The peak exists even when the model is wrong: it is the least bad among the values of that model. Lamps that age have durations far from exponential, and the formula would still give a number.
:::

## Exercises {#esercizi}

::: esercizio Estimate of the Poisson mean [base]
In nine hours $36$ messages arrive in all, with Poisson counts. Estimate the hourly rate and its standard error.
>>> soluzione
**The estimate.** $\hat\lambda=\bar x=4$.
---
**The error.** $\sqrt{\tfrac{\hat\lambda}n}=\sqrt{\tfrac49}\approx 0.67$ messages per hour.
:::

::: esercizio Lifetime of batteries in a truncated test [base]
Twenty batteries work for $100$ hours each, or until failure. Four fail, after $30,50,70,90$ hours. With exponential durations, estimate the mean duration.
>>> soluzione
**The total time.** $240+16\cdot 100=1840$ hours.
---
**The estimate.** $\tfrac{1840}4=460$ hours, with error $\tfrac{460}{\sqrt4}=230$. The mean of the failures alone, $60$, would be wrong by almost eight times.
:::

::: esercizio Invariance of the maximum-likelihood estimate [medio]
For the lamps of the problem estimate the probability that one lasts more than a year. Why is it enough to substitute $\hat\theta$?
>>> soluzione
**The formula.** For an exponential duration $P(T>12)=e^{-12/\theta}$.
---
**The value.** $e^{-12/7.67}\approx 0.21$.
---
**The reason.** Every value of $\theta$ corresponds to a single value of $q=e^{-12/\theta}$ with the same likelihood. The peak is therefore at the corresponding point. The band is carried over too: from $e^{-12/3.78}\approx 0.04$ to $e^{-12/19.3}\approx 0.54$.
:::

::: esercizio Fisher information of a proportion [medio]
The information of $n$ tosses is $\tfrac n{p(1-p)}$. For which $p$ is it minimal? How many tosses are needed for an error of $0.01$ with $p=\tfrac12$ and with $p=0.02$? What remains awkward in the second case?
>>> soluzione
**The minimum.** $p(1-p)$ is largest at $\tfrac12$, where the information is $4n$.
---
**The tosses.** $n=\tfrac{p(1-p)}{0.01^2}$: $2500$ and $196$.
---
**The awkward part.** With $p=0.02$ an error of $0.01$ is half of the value to be estimated. For small shares what matters is the relative error, $\sqrt{\tfrac{1-p}{np}}$, which depends on the expected number of successes $np$.
:::

::: esercizio Joint estimate of mean and variance [avanzato]
For $n$ normal data with $\mu$ and $\sigma^2$ unknown find the maximum likelihood estimates. Is the estimate of $\sigma^2$ centred?
>>> soluzione
**The curve.** $\ell=-\tfrac n2\ln\sigma^2-\tfrac1{2\sigma^2}\sum_i(x_i-\mu)^2$, up to a constant.
---
**The mean.** For every $\sigma^2$ the maximum in $\mu$ is $\bar x$.
---
**The variance.** With $v=\sigma^2$: $-\tfrac n{2v}+\tfrac S{2v^2}=0$, so $\hat v=\tfrac Sn$, with $S=\sum_i(x_i-\bar x)^2$.
---
**The bias.** $E(\hat v)=\tfrac{n-1}n\sigma^2$: the estimate is slightly low. Maximum likelihood promises consistency and efficiency for large $n$, and leaves a small bias that vanishes like $\tfrac1n$.
:::

## Did you get it? {#domande}

::: domanda Precision and number of failures
In the lamp test the relative error is $\tfrac1{\sqrt d}$, with $d$ failures. What reduces it?
( ) Stopping the test at the first failure. | With a single failure the relative error is one hundred per cent.
( ) Measuring the times to the second. | The precision of the clock is already well beyond what the six failures allow.
(x) More lamps, or a longer test: both produce more failures. | What counts is how many failures are seen in all, however they are obtained.
:::

::: domanda Flat likelihood
The curve $\ell(\theta)$ is almost horizontal between $2$ and $9$, with the maximum at $5$. What do you write in the report?
( ) $\theta=5$. | It hides that almost every value between $2$ and $9$ explains the data equally well.
(x) An estimate of $5$, with credible values from about $2$ to $9$. | Position and width of the peak together.
( ) That the method has failed. | The method has worked: it has shown that the data are not very informative.
:::

::: domanda Estimate of a function of the parameter
The maximum likelihood estimate of an area is $\hat A=49$ square metres. What is that of the side of the square?
( ) A little less than $7$, because of the bias. | There may be a bias, and the definition of maximum stays the same: $7$.
( ) The calculation must be redone with the raw data. | It would give $7$ again, because the two curves have the same height at corresponding points.
(x) $7$ metres. | The estimate follows every invertible change of variable.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The maximum likelihood estimate is the peak of the curve; the error is its width.
- The Fisher information is the curvature of the peak and grows in proportion to the data.
- An incomplete datum enters the calculation with its probability.
- When the curve is lopsided it is better to read the band of the threshold $1.92$.
:::

**Before this lesson**: [Bias, variance, likelihood](unit:stima-2).

**After this lesson**: [Bayesian estimation and the Cramér-Rao bound](unit:stima-4).

**Further reading**: M. Mangel and F. J. Samaniego, “Abraham Wald's Work on Aircraft Survivability”, *Journal of the American Statistical Association*, 1984; Y. Pawitan, *In All Likelihood*, chapters 2 and 11.
