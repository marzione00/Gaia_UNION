---
unit: serie-temporali-3
titolo: Forecasting and exponential smoothing
sottotitolo: Simple methods, honest tests on the past and bands that widen
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Forecast of airline passengers
It is the end of $1953$. An airline knows the number of international passengers in every month of the last five years and must decide how many flights to schedule in January. A consultant proposes a very elaborate method, which reproduces the sixty past months almost perfectly. Is that enough to trust it?
:::

Reproducing the past and predicting the future are two different trades. A method that has already seen the answers can imitate them. To judge it we must put it in the situation in which it will work: give it the data up to a certain month, ask for the next one, and only afterwards look.

## The idea in words {#idea}

::: idea Beating the laziest method
The simplest method says: “tomorrow like today”. It is the **naive forecast**, costs nothing, and for many series is hard to beat. Every other method must prove that it does better, on the same data and with the same rules. If it fails, its cost is wasted.
:::

An experienced fisherman looks at the sky, the wind, the waves. Before paying him for his advice we check whether he guesses more often than someone who always says “tomorrow the same weather as today”.

The analogy has two limits.

- The fisherman can explain his reasoning. A method is judged on its errors, and a good story is worth little.
- We bet on tomorrow's weather once a day. On a series we can redo dozens of past bets in a second, provided none peeks at the future.

## The guided experiment {#esperimento}

::: previsione Comparison of forecasting methods
The passengers grow year after year and have a peak every summer. One month at a time is predicted. Which of these methods is most wrong?
( ) Repeating the last month.
( ) Repeating the same month of the year before.
(x) Using the mean of all the past months.
( ) Updating level, growth and season at every step.
>>> esito
The mean errors are $15.5$ for the last month, $28.4$ for the same month of the year before, $45.5$ for the mean, about $9$ for the method that follows level, growth and season. In a series that grows the mean of the whole past describes a world that will not return. The second is surprising too: it knows the season and ignores the growth, and pays more than one that ignores the season.
:::

::: laboratorio serie
{"vista":"previsione","valori":[112,118,132,129,121,135,148,148,136,119,104,118,115,126,141,135,125,149,170,170,158,133,114,140,145,150,178,163,172,178,199,199,184,162,146,166,171,180,193,181,183,218,230,242,209,191,172,194,196,196,236,235,229,243,264,272,237,211,180,201],"periodo":12,"inizio":24,"metodo":"ultimo","alfa":0.5,"passi":12}
---
Thousands of passengers per month, from $1949$ to $1953$. Try all the methods and compare the error with that of repeating the last value. For the smoothing method, which readiness gives the smallest error, and what does it mean?
:::

## The formalism {#formalismo}

A forecast made at time $n$ for $h$ steps later is written $\hat y_{n+h}$. The error is $y_{n+h}-\hat y_{n+h}$, and is summarised with the mean of the absolute values.

| Method | $\hat y_{n+1}$ | Suited to |
|---|---|---|
| naive | $y_n$ | wandering series |
| seasonal naive | $y_{n+1-s}$ | strong season, still level |
| mean | $\bar y$ | noise around a level |
| smoothing | $\ell_n$ | level that moves slowly |
| autoregression | $\mu+\varphi\,(y_n-\mu)$ | return towards a level |

::: definizione Exponential smoothing
We keep a **level** and correct it at every datum by a share $\alpha$ of the error made: $\ell_t=\ell_{t-1}+\alpha\,(y_t-\ell_{t-1})$. The forecast is the last level. With $\alpha$ close to $1$ we chase the last datum, with $\alpha$ close to $0$ we almost take a mean.
:::

Adding a slope and a season, updated with the same rule, we obtain the method of **Holt and Winters**, the one that wins in the laboratory.

**The rolling origin test.** For every $t$ from a certain point on we predict $y_{t+1}$ with only $y_1,\dots,y_t$, and collect the errors. Shuffling the data before splitting them, as is done with independent observations, would put the future in the hands of the forecaster.

::: lettura Two ways of not knowing the future
{"w":430,"h":214,"items":[{"t":"line","p":[30,142,414,142],"c":"muted","w":1.6},{"t":"line","p":[150,14,150,206],"c":"muted","w":1.6,"dash":true},{"t":"poly","pts":[[50,130.5],[70,138.2],[90,123.8],[110,131.4],[130,117.0],[150,103.6]],"c":"text","w":2.6},{"t":"text","p":[144,204],"s":"today","size":14,"c":"muted","a":"end"},{"t":"poly","pts":[[150,103.6],[170,103.6],[190,103.6],[210,103.6],[230,103.6],[250,103.6],[270,103.6],[290,103.6],[310,103.6],[330,103.6],[350,103.6],[370,103.6],[390,103.6]],"c":"force2","w":2.6,"parte":"v"},{"t":"poly","pts":[[150,103.6],[170,122.4],[190,130.2],[210,136.2],[230,141.2],[250,145.7],[270,149.7],[290,153.4],[310,156.8],[330,160.0],[350,163.1],[370,166.0],[390,168.8]],"c":"force2","w":2,"dash":true,"parte":"v"},{"t":"poly","pts":[[150,103.6],[170,84.8],[190,77.0],[210,71.0],[230,66.0],[250,61.5],[270,57.5],[290,53.8],[310,50.4],[330,47.2],[350,44.1],[370,41.2],[390,38.4]],"c":"force2","w":2,"dash":true,"parte":"v"},{"t":"poly","pts":[[150,103.6],[170,111.3],[190,117.4],[210,122.3],[230,126.3],[250,129.4],[270,131.9],[290,133.9],[310,135.6],[330,136.8],[350,137.9],[370,138.7],[390,139.4]],"c":"force","w":2.6,"parte":"m"},{"t":"poly","pts":[[150,103.6],[170,130.1],[190,141.5],[210,149.3],[230,154.9],[250,159.0],[270,162.2],[290,164.6],[310,166.5],[330,167.9],[350,169.1],[370,169.9],[390,170.6]],"c":"force","w":2,"dash":true,"parte":"m"},{"t":"poly","pts":[[150,103.6],[170,92.5],[190,93.3],[210,95.4],[230,97.7],[250,99.8],[270,101.7],[290,103.3],[310,104.6],[330,105.8],[350,106.7],[370,107.5],[390,108.1]],"c":"force","w":2,"dash":true,"parte":"m"},{"t":"text","p":[408,22],"s":"a wandering series","size":15,"c":"force2","a":"end","parte":"v"},{"t":"text","p":[408,202],"s":"a series with memory","size":15,"c":"force","a":"end","parte":"m"}]}
---
$$\parte{m}{\pm1.96\,\sigma\sqrt{\tfrac{1-\varphi^{2h}}{1-\varphi^2}}}\qquad\parte{v}{\pm1.96\,\sigma\sqrt h}$$

[m] $|\varphi|<1$ : the forecast returns towards the mean and the band stops growing
[v] $\varphi=1$ : the forecast stays on the last value and the band widens without limit
:::

A forecast without a band is half an answer. The calculated band also supposes that the model is right and that the world stays as it is: the true one is wider.

::: approfondimento Makridakis competitions
In $1982$ Spyros Makridakis published the results of a contest: twenty-four forecasting methods tested on $1001$ real series, from economics, industry and population, without showing the final values. The most refined methods did not beat the simple ones, and exponential smoothing behaved very well. Joining the forecasts of several methods often gave better results than any of them. Some statisticians were offended. The contest has been repeated several times with tens of thousands of series; complex methods began to win only when they could learn from very many series together. The basic rule has remained: first beat the lazy method, then we can talk.
:::

## The proofs {#dimostrazione}

**What smoothing weighs.** Substituting repeatedly, $\ell_n=\alpha y_n+\alpha(1-\alpha)y_{n-1}+\alpha(1-\alpha)^2y_{n-2}+\dots$: a weighted mean of the past, with weights that fall by a constant factor and add up to one. $\square$

**The best forecast.** Among all the functions $g$ of the past, the one that minimises $E\big((y_{n+1}-g)^2\big)$ is the mean of $y_{n+1}$ conditional on the past: for every fixed past, the number that minimises the mean squared deviation is the mean. For the autoregression it is $\varphi x_n$. $\square$

**The band.** $x_{n+h}=\varphi^hx_n+\sum_{k=0}^{h-1}\varphi^k\varepsilon_{n+h-k}$. The forecast error is the sum, with variance $\sigma^2(1+\varphi^2+\dots+\varphi^{2(h-1)})$. The geometric series gives $\sigma^2\tfrac{1-\varphi^{2h}}{1-\varphi^2}$, and with $\varphi=1$ it gives $h\sigma^2$. $\square$

## Worked examples {#esempi}

::: esempio Exponential smoothing of four values
The values are $10,12,11,13$. With $\alpha=0.5$ and initial level $10$, find the one-step forecasts, their errors and the final forecast.

**The levels.** After $12$: $10+0.5\cdot 2=11$. After $11$: $11$. After $13$: $12$.

**The errors.** $12-10=2$; $11-11=0$; $13-11=2$: on average $1.33$.

**The comparison.** The naive method is wrong by $2,1,2$: $1.67$. The next value predicted is $12$, against $13$.
:::

::: esempio Forecast horizon
A series has $\varphi=0.8$, mean zero, $\sigma=1$, and today it is $4$. Give the forecast and the band at $95\%$ after one, two and ten steps.

**One step.** $3.2\pm 1.96$.

**Two steps.** $2.56\pm 1.96\sqrt{1.64}\approx 2.56\pm 2.51$.

**Ten steps.** $0.43\pm 3.25$: almost the same answer that would be given ignoring today's value, $0\pm 3.27$.

**The reading.** The useful horizon is the length of the memory. Beyond it, there remains the mean with its variety.
:::

The program carries out the rolling origin test on the passengers, with three methods written in one line each. The third takes the same month of the year before and multiplies it by the growth of the last year.

```python The rolling origin test
y = [112, 118, 132, 129, 121, 135, 148, 148, 136, 119, 104, 118,
     115, 126, 141, 135, 125, 149, 170, 170, 158, 133, 114, 140,
     145, 150, 178, 163, 172, 178, 199, 199, 184, 162, 146, 166,
     171, 180, 193, 181, 183, 218, 230, 242, 209, 191, 172, 194,
     196, 196, 236, 235, 229, 243, 264, 272, 237, 211, 180, 201]

methods = {
    "last month": lambda p: p[-1],
    "a year before": lambda p: p[-12],
    "with growth": lambda p: p[-12] * sum(p[-12:]) / sum(p[-24:-12]),
}
for name, f in methods.items():
    errors = [abs(y[t] - f(y[:t])) for t in range(24, 60)]
    print(f"{name:16} {sum(errors) / 36:5.1f}   {f(y):6.1f}")
>>> uscita
last month        15.5    201.0
a year before     28.4    196.0
with growth       10.5    223.9
```

The first column is the mean error, the second the forecast for January $1954$. The true value was $204$. Two obvious ideas, the season and the growth, put together in one line reduce the mean error of the naive method by a third. And yet in that very January the naive one came closest of all: a single trial says little, thirty-six begin to speak.

## Common mistakes {#errori}

::: errore Method evaluated on the fitting data
A polynomial of high enough degree passes through all sixty months and predicts an absurd number for January. The error that matters is the one on data the method did not know.
:::

::: errore Forecast without an interval
“In January $224$ thousand passengers.” To decide how many planes to prepare we need to know whether the true value can be $200$. We always give the two ends.
:::

::: errore Forecast beyond the memory of the series
Beyond a few times the length of the memory, every honest method answers with the mean and the usual variety. A detailed long-term forecast describes the model, and little of the future.
:::

## Exercises {#esercizi}

::: esercizio Level and forecast [base]
Values $20,24,22,30$, initial level $20$. Find the final forecast with $\alpha=0.25$ and with $\alpha=1$. Which method is the second?
>>> soluzione
**With $0.25$.** $20+1=21$; $21+0.25=21.25$; $21.25+2.19\approx 23.44$.
---
**With $1$.** $30$: the naive method.
:::

::: esercizio Mean absolute error of two methods [base]
For the series $5,7,6,9,8$ calculate the mean absolute error, from the second value on, of the naive method and of the one that uses the mean of the previous values.
>>> soluzione
**Naive.** $2,1,3,1$: mean $1.75$.
---
**Mean.** Forecasts $5;\ 6;\ 6;\ 6.75$. Errors $2;\ 0;\ 3;\ 1.25$: mean $1.56$.
---
**The reading.** The mean wins by a little. With four trials the difference is worth as much as the toss of a coin.
:::

::: esercizio Mean age of the data in smoothing [medio]
In smoothing the datum of $k$ steps ago weighs $\alpha(1-\alpha)^k$. Show that the weights add up to one and that the mean age of the data is $\tfrac{1-\alpha}\alpha$. Which $\alpha$ has the same mean age as a moving average of the last $N$ values?
>>> soluzione
**The sum.** $\alpha\sum(1-\alpha)^k=\alpha\cdot\tfrac1\alpha=1$.
---
**The age.** It is the mean of a geometric law starting from zero, with probability $\alpha$: $\tfrac{1-\alpha}\alpha$.
---
**The comparison.** The moving average has age $\tfrac{N-1}2$. Setting them equal, $\alpha=\tfrac2{N+1}$: with $N=9$, $\alpha=0.2$.
:::

::: esercizio Interval for a random walk [medio]
The price of a commodity behaves like a random walk with daily shocks of standard deviation $1\%$. How wide is the band at $95\%$ after $4$, $25$ and $250$ days? What forecast is given?
>>> soluzione
**The bands.** $\pm1.96\%\sqrt h$: $\pm3.9\%$, $\pm9.8\%$, $\pm31\%$.
---
**The forecast.** Today's price, always. Only the width of the band is useful.
:::

::: esercizio Combination of forecasts [avanzato]
Two methods have errors with mean zero, equal variance $v$ and correlation $r$. Find the variance of the error of the mean of the two forecasts. When is joining worthwhile? What happens with $r=0.5$?
>>> soluzione
**The variance.** $\tfrac14(v+v+2rv)=\tfrac{1+r}2\,v$.
---
**The convenience.** It is smaller than $v$ for every $r<1$: joining is worthwhile whenever the two methods err in an at least slightly different way.
---
**With $0.5$.** $0.75\,v$: the typical error falls by $13\%$, without any new datum. With different variances we use different weights, as for the studies.
:::

## Did you get it? {#domande}

::: domanda Fitting error and forecast error
A method reproduces the past data with mean error $2$. In the rolling origin test it has error $19$, and the naive method $15.5$. What do we conclude?
(x) It has learned the noise of the past, and for predicting the naive method is better. | The low error on the data seen is the sign that it imitated them.
( ) It is excellent, and the test was unlucky. | Over dozens of forecasts luck averages out.
( ) The two methods are equivalent. | The error is over $20\%$ higher.
:::

::: domanda Smoothing parameter close to one
On a series the smoothing with the smallest error has $\alpha=0.98$. What does it say about the series?
( ) That it has a strong season. | Simple smoothing ignores it, whatever $\alpha$ is.
( ) That it is noise around a fixed level. | In that case a very small $\alpha$ would win.
(x) That it wanders: almost all the useful information is in the last value. | The method reduces to the naive one.
:::

::: domanda Limiting width of the band
For a stationary series the forecast band stops widening. Why?
(x) Because old shocks are forgotten while new ones arrive. | The band reaches the usual variety of the series.
( ) Because after a while the forecast becomes precise. | It is the opposite: the forecast has stopped knowing anything special.
( ) Because the future shocks are smaller. | They always have the same variance.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A method is judged by predicting values it did not know, one at a time, in the order of time.
- The first opponent is “tomorrow like today”.
- Smoothing updates a level with a share of the last error; slope and season are updated in the same way.
- The band of a series with memory stops, that of a walk grows like $\sqrt h$.
:::

**Before this lesson**: [Autocorrelation and autoregressive models](unit:serie-temporali-2).

**After this lesson**: [Spurious correlations](unit:serie-temporali-4).

**Further reading**: S. Makridakis and others, “The Accuracy of Extrapolation (Time Series) Methods: Results of a Forecasting Competition”, *Journal of Forecasting*, 1982; R. J. Hyndman and G. Athanasopoulos, *Forecasting: Principles and Practice*, chapters 5 and 8.
