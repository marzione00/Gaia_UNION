---
unit: serie-temporali-2
titolo: Autocorrelation and autoregressive models
sottotitolo: How much today resembles yesterday, and why a hundred data may be worth ten
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Uncertainty of a mean with dependent data
For four months the deviation of the temperature from the mean of the period is recorded every day. With a hundred and twenty data the standard error of the mean should be small, $\tfrac s{\sqrt{120}}$. But after a warm day there almost always comes another warm one. Do those hundred and twenty numbers really contain a hundred and twenty pieces of information?
:::

Almost all the formulas of the previous stations have asked for independent data. In series independence is the exception. We need a measure of memory, and a way of correcting the calculations.

## The idea in words {#idea}

::: idea An echo that fades
Clap your hands in a large hall: the sound returns slightly weaker, then weaker still, until it disappears. In a series with memory every surprise leaves an echo: tomorrow a part of it remains, the day after a part of that part. If the part is $80\%$, after ten days $11\%$ remains. If it is $100\%$ the echo never fades, and the series carries with it all the surprises of its history.
:::

The analogy has two limits.

- An echo returns equal to itself. In a series the echoes of many surprises add up, and none can be told from the others.
- In a hall the sound can only fall. A series can have negative memory: after a high value comes a low one, as in a warehouse that overcorrects its stock.

## The guided experiment {#esperimento}

::: previsione Effective number of observations
Every day keeps $80\%$ of the deviation of the day before, plus a new shock. To estimate the mean, the hundred and twenty days are worth as much as
( ) $120$ independent data
( ) $96$, that is $80\%$
( ) $24$, the new $20\%$ of every day
(x) about $13$
>>> esito
About $13$: the factor is $\tfrac{1-0.8}{1+0.8}=\tfrac19$. The true standard error is three times the one written by the usual formula, and a “$95\%$” interval calculated ignoring the memory contains the true mean only $47$ times out of $100$.
:::

::: laboratorio serie
{"vista":"memoria","memoria":0.8,"n":120,"ritardi":20}
---
The chart below shows how much the series resembles itself shifted by one, two, three steps. Take the memory to $0$, then to $-0.7$, then to $1$. With which value does the series stop returning towards the line? With zero memory, how many bars still leave the band?
:::

Between $0.95$ and $1$ the drawing of the series changes little and its character changes completely. Below $1$ there is a level to which the series returns, perhaps after a long time. At $1$ that level disappears: every position reached becomes the new starting point. With a few dozen observations the two cases are hard to tell apart, and it is one of the most difficult problems of the whole subject.

## The formalism {#formalismo}

::: definizione Autocorrelation
At lag $h$ it is the correlation between the series and itself shifted by $h$ steps:

$$r_h=\frac{\sum_{t=h+1}^n(y_t-\bar y)(y_{t-h}-\bar y)}{\sum_{t=1}^n(y_t-\bar y)^2}.$$

The chart of $r_h$ is called the **correlogram**. If the data are independent the bars are almost all within $\pm\tfrac{1.96}{\sqrt n}$.
:::

A series is **stationary** if mean, variance and autocorrelations are the same in every stretch. Trend and season are removed first: otherwise the correlogram shows them.

::: definizione First-order autoregression
$x_t=\varphi\,x_{t-1}+\varepsilon_t$, with independent shocks $\varepsilon_t$ of variance $\sigma^2$. With $|\varphi|<1$ it is stationary, with variance $\tfrac{\sigma^2}{1-\varphi^2}$ and autocorrelations $\varphi^h$. With $\varphi=1$ it is a **random walk**: the variance after $t$ steps is $t\sigma^2$ and grows without limit.
:::

::: lettura Two echoes
{"w":430,"h":276,"items":[{"t":"line","p":[40,84,410,84],"c":"muted","w":1.6},{"t":"line","p":[58,84,58,24.0],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[58,24.0,5],"c":"force","parte":"l"},{"t":"line","p":[98,84,98,36.0],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[98,36.0,5],"c":"force","parte":"l"},{"t":"line","p":[138,84,138,45.6],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[138,45.6,5],"c":"force","parte":"l"},{"t":"line","p":[178,84,178,53.3],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[178,53.3,5],"c":"force","parte":"l"},{"t":"line","p":[218,84,218,59.4],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[218,59.4,5],"c":"force","parte":"l"},{"t":"line","p":[258,84,258,64.3],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[258,64.3,5],"c":"force","parte":"l"},{"t":"line","p":[298,84,298,68.3],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[298,68.3,5],"c":"force","parte":"l"},{"t":"line","p":[338,84,338,71.4],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[338,71.4,5],"c":"force","parte":"l"},{"t":"line","p":[378,84,378,73.9],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[378,73.9,5],"c":"force","parte":"l"},{"t":"text","p":[408,42],"s":"φ = 0.8","size":16,"c":"force","a":"end","parte":"l"},{"t":"line","p":[40,178,410,178],"c":"muted","w":1.6},{"t":"line","p":[58,178,58,118.0],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[58,118.0,5],"c":"force2","parte":"a"},{"t":"text","p":[58,246],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[98,178,98,220.0],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[98,220.0,5],"c":"force2","parte":"a"},{"t":"text","p":[98,246],"s":"1","size":13.5,"c":"muted"},{"t":"line","p":[138,178,138,148.6],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[138,148.6,5],"c":"force2","parte":"a"},{"t":"text","p":[138,246],"s":"2","size":13.5,"c":"muted"},{"t":"line","p":[178,178,178,198.6],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[178,198.6,5],"c":"force2","parte":"a"},{"t":"text","p":[178,246],"s":"3","size":13.5,"c":"muted"},{"t":"line","p":[218,178,218,163.6],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[218,163.6,5],"c":"force2","parte":"a"},{"t":"text","p":[218,246],"s":"4","size":13.5,"c":"muted"},{"t":"line","p":[258,178,258,188.1],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[258,188.1,5],"c":"force2","parte":"a"},{"t":"text","p":[258,246],"s":"5","size":13.5,"c":"muted"},{"t":"line","p":[298,178,298,170.9],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[298,170.9,5],"c":"force2","parte":"a"},{"t":"text","p":[298,246],"s":"6","size":13.5,"c":"muted"},{"t":"line","p":[338,178,338,182.9],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[338,182.9,5],"c":"force2","parte":"a"},{"t":"text","p":[338,246],"s":"7","size":13.5,"c":"muted"},{"t":"line","p":[378,178,378,174.5],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[378,174.5,5],"c":"force2","parte":"a"},{"t":"text","p":[378,246],"s":"8","size":13.5,"c":"muted"},{"t":"text","p":[408,136],"s":"φ = −0.7","size":16,"c":"force2","a":"end","parte":"a"},{"t":"text","p":[222,266],"s":"lag","size":14,"c":"muted"}]}
---
$$\parte{l}{r_h=0.8^h}\qquad\parte{a}{r_h=(-0.7)^h}$$

[l] $\varphi=0.8$ : the resemblance falls by a fifth at every step; high values follow high values
[a] $\varphi=-0.7$ : neighbours are on opposite sides, those two steps apart on the same side
:::

$\varphi$ is estimated with the [line](unit:regressione-1) of every value on the previous one. The number of equivalent independent data, to estimate a mean, is about

$$n_{\text{eff}}=n\,\frac{1-\varphi}{1+\varphi}.$$

| Correlogram | Series | What to do |
|---|---|---|
| all within the band | noise | nothing to predict beyond the mean |
| falls like a power | short memory | autoregression |
| falls very slowly, almost in a straight line | wanders, or has a trend | switch to differences |
| peaks every $12$ | season left over | remove it |

::: approfondimento Yule and sunspots
Sunspots increase and decrease every eleven years or so, without ever repeating exactly. Until $1927$ people looked for perfect waves hidden in the noise. George Udny Yule proposed another image. Think of a pendulum in a room, he said, and of boys pelting it with peas from every side: it goes on swinging with its own rhythm, and every hit changes for ever its amplitude and its timing. The disturbance is part of the motion, instead of being superimposed. To describe it he wrote every value as a function of the two previous ones plus a shock. Autoregressions were born.
:::

## The proofs {#dimostrazione}

**The variance and the autocorrelations.** In the steady state $\operatorname{Var}(x_t)=\varphi^2\operatorname{Var}(x_{t-1})+\sigma^2$ with the two variances equal: $\operatorname{Var}(x)=\tfrac{\sigma^2}{1-\varphi^2}$. Applying the rule $h$ times, $x_t=\varphi^hx_{t-h}+(\text{shocks after }t-h)$. The later shocks are independent of $x_{t-h}$, so $\operatorname{Cov}(x_t,x_{t-h})=\varphi^h\operatorname{Var}(x)$. $\square$

**What the mean is worth.** With $\operatorname{Var}(x)=v$ and autocorrelations $\rho_h$,

$$\operatorname{Var}(\bar x)=\frac1{n^2}\sum_{s,t}\operatorname{Cov}(x_s,x_t)=\frac vn\left(1+2\sum_{h=1}^{n-1}\Big(1-\frac hn\Big)\rho_h\right).$$

For large $n$ and $\rho_h=\varphi^h$ the bracket tends to $1+\tfrac{2\varphi}{1-\varphi}=\tfrac{1+\varphi}{1-\varphi}$. $\square$

**The walk moves away.** With $\varphi=1$ and $x_0=0$, $x_t=\varepsilon_1+\dots+\varepsilon_t$: variance $t\sigma^2$, typical deviation $\sigma\sqrt t$. A different variance at every instant: the series is not stationary. $\square$

## Worked examples {#esempi}

::: esempio Computation of a correlogram
For the series $1,3,5,3,1,3,5,3$ calculate $r_1$, $r_2$ and $r_4$.

**The deviations.** The mean is $3$: $-2,0,2,0,-2,0,2,0$. Sum of the squares $16$.

**Lag one.** Every product contains a zero: $r_1=0$.

**Lag two.** Three products equal to $-4$ and the others zero: $r_2=-0.75$.

**Lag four.** $4+0+4+0=8$: $r_4=0.5$. With a perfect cycle we would expect $1$; four products out of eight are missing, because the sum loses the terms beyond the edge.
:::

::: esempio Standard error corrected for memory
The hundred and twenty deviations have mean $0.4$ degrees, standard deviation $1.7$ and $\varphi=0.8$. Was the period warmer than usual?

**Naive.** Error $\tfrac{1.7}{\sqrt{120}}\approx 0.155$: $0.4$ is $2.6$ errors away, and the result looks clear.

**Corrected.** $n_{\text{eff}}\approx 13.3$, error $\tfrac{1.7}{\sqrt{13.3}}\approx 0.47$: less than one standard error.

**The reading.** A couple of warm weeks are enough to move the mean by so little.
:::

::: esempio Uncertainty of the autoregressive coefficient
In a hundred deviations $\sum x_tx_{t-1}=36$ and $\sum x_{t-1}^2=48$. Estimate $\varphi$ with its error, about $\sqrt{\tfrac{1-\varphi^2}n}$, and the time in which an echo halves.

**The estimate.** $\hat\varphi=\tfrac{36}{48}=0.75$, with error $\sqrt{\tfrac{0.4375}{100}}\approx 0.066$: between $0.62$ and $0.88$.

**The halving.** $\tfrac{\ln0.5}{\ln\varphi}$ goes from $1.5$ to $5.4$ steps, with central value $2.4$.

**The reading.** An interval that looks narrow on $\varphi$ becomes wide on the length of the memory. It is best to carry the ends over and declare the interval of the quantity that really matters.
:::

The program creates three thousand series of a hundred and twenty days with true mean zero, and checks how often the two intervals contain it.

```python The interval that trusts too much
import random
from math import sqrt
from statistics import mean, stdev

random.seed(21)
n, fi, trials = 120, 0.8, 3000
naive = corrected = 0
for _ in range(trials):
    x = [random.gauss(0, 1 / sqrt(1 - fi ** 2))]
    while len(x) < n:
        x.append(fi * x[-1] + random.gauss(0, 1))
    m, s = mean(x), stdev(x)
    f = sum((a - m) * (b - m) for a, b in zip(x, x[1:])) / sum((a - m) ** 2 for a in x)
    worth = n * (1 - f) / (1 + f)
    naive += abs(m) <= 1.98 * s / sqrt(n)
    corrected += abs(m) <= 1.98 * s / sqrt(worth)
print("naive", f"{naive / trials:.2f}")
print("corrected", f"{corrected / trials:.2f}")
>>> uscita
naive 0.48
corrected 0.90
```

The correction brings the success rate back close to the promised one. It stays slightly below, because with thirteen equivalent data the estimated memory is uncertain too.

## Common mistakes {#errori}

::: errore Apparent sample size of dense measurements
Measuring the temperature every second we have $86\,400$ data a day and very little more information than measuring it every hour. What counts is how much time has passed, compared with the length of the memory.
:::

::: errore Regression with autocorrelated residuals
If the residuals have positive memory, the standard errors of the regression are too small. The check is quick: we calculate $r_1$ of the residuals.
:::

::: errore Lags significant by chance
With twenty lags and pure noise, one bar exceeds the band on average. It is the problem of [many tests](unit:test-di-ipotesi-4): we look at the overall shape.
:::

## Exercises {#esercizi}

::: esercizio Equivalent independent observations [base]
A series of $400$ values has $\varphi=0.6$. How many independent data is it worth for estimating the mean? And with $\varphi=-0.6$? How is the second result explained?
>>> soluzione
**Positive memory.** $400\cdot\tfrac{0.4}{1.6}=100$.
---
**Negative memory.** $400\cdot\tfrac{1.6}{0.4}=1600$: more than the data collected.
---
**The reason.** Every high value is followed by a low one that compensates for it, and the mean settles faster.
:::

::: esercizio One- and two-step forecasts [base]
The deviation of the temperature has $\varphi=0.7$. Today it is $+6$ degrees. What deviation do we expect tomorrow, in three days and in ten?
>>> soluzione
**The values.** $4.2$; $6\cdot 0.343\approx 2.1$; $6\cdot 0.028\approx 0.17$.
---
**The reading.** In ten days today's temperature has stopped being information.
:::

::: esercizio Half-life of a shock [medio]
After how many steps does the echo of a shock halve? Find the formula and calculate it for $\varphi=0.5;\ 0.8;\ 0.95;\ 0.99$.
>>> soluzione
**The formula.** $\varphi^h=\tfrac12$ gives $h=\tfrac{\ln\frac12}{\ln\varphi}$.
---
**The values.** $1$; $3.1$; $13.5$; $69$.
---
**The reading.** Between $0.95$ and $0.99$ the numbers seem close, and the memory is five times longer.
:::

::: esercizio Diagnosis of a random walk [medio]
Of a series $x_t$ the correlogram falls very slowly. That of the differences $x_t-x_{t-1}$ is all within the band. What model do they suggest? What prediction does it give for tomorrow? And if the differences had mean $0.2$?
>>> soluzione
**The model.** A random walk: the changes are noise.
---
**The prediction.** Today's value.
---
**With mean $0.2$.** A walk with drift: today plus $0.2$, and plus $0.2h$ in $h$ days.
:::

::: esercizio Moving-average model of order one [avanzato]
Let $x_t=\varepsilon_t+\theta\,\varepsilon_{t-1}$. Calculate the variance and the autocorrelations. What is the maximum of $r_1$? How is it distinguished in the correlogram from an autoregression?
>>> soluzione
**The variance.** $(1+\theta^2)\sigma^2$.
---
**The autocorrelations.** $x_t$ and $x_{t-1}$ share only $\varepsilon_{t-1}$: covariance $\theta\sigma^2$, so $\rho_1=\tfrac\theta{1+\theta^2}$. From two steps on, zero.
---
**The maximum.** $\tfrac12$, for $\theta=1$.
---
**The difference.** Here the correlogram stops abruptly after one lag; in the autoregression it fades little by little.
:::

## Did you get it? {#domande}

::: domanda Sampling frequency and information
We go from one measurement a day to one an hour, for the same month. What happens to the uncertainty about the mean of the month?
( ) It increases. | More information, even a little, can only help.
( ) It is divided by $\sqrt{24}$. | It would hold for independent data.
(x) It decreases little: neighbouring measurements repeat almost the same information. | The memory between one hour and the next is very strong.
:::

::: domanda Recognition of stationarity
Which of these series is stationary?
(x) The daily error of a clock that is reset every evening. | It always fluctuates in the same way around the same value.
( ) The position of a drunkard along a street. | It is a walk: the variance grows with time.
( ) The population of a country. | It has a trend.
:::

::: domanda Seasonal autocorrelation
The correlogram of a monthly series has a peak of $0.7$ at lag $12$ and values close to zero at lag $6$. What does it indicate?
( ) A memory that lasts twelve months. | It would also last at six, and the value at six is almost zero.
( ) A calculation error: autocorrelations must decrease. | They decrease in the autoregression; with a season they rise again.
(x) A yearly cycle still present in the data. | Every month resembles the same month of the year before.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Autocorrelation measures how much a series resembles itself at a distance of $h$ steps.
- In the autoregression the echo of a shock is reduced by a factor $\varphi$ at every step; with $\varphi=1$ it stays for ever.
- With positive memory $n$ data are worth $n\,\tfrac{1-\varphi}{1+\varphi}$, and the usual intervals are too narrow.
- Before looking at the memory we remove trend and season.
:::

**Before this lesson**: [Decomposition of a series](unit:serie-temporali-1).

**After this lesson**: [Forecasting and exponential smoothing](unit:serie-temporali-3).

**Further reading**: G. U. Yule, “On a Method of Investigating Periodicities in Disturbed Series”, *Philosophical Transactions of the Royal Society A*, 1927; C. Chatfield, *The Analysis of Time Series*, chapters 2 to 4.
