---
unit: serie-temporali-1
titolo: Decomposition of a series
sottotitolo: Separating what grows, what returns and what is left
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Gas consumption and seasonality
In the third quarter of $1967$ the United Kingdom consumed $112$ million therms of gas, against $176$ in the second: $36\%$ less. A headline would say “consumption collapses”. And yet in those years consumption was growing. What must be removed from the number to know how things were really going?
:::

In summer there is less heating, every year. The comparison between two neighbouring quarters mixes the calendar with the news. So far the data of this course could be shuffled like cards without losing anything; here the order is half of the information. A sequence of measurements in time is called a **time series**.

## The idea in words {#idea}

::: idea Three overlapping stories
A series can be thought of as the sum of three stories. A slow one, the **trend**: where we are going. One that repeats, the **season**: what winter always does. An unpredictable one, the **remainder**: what happened this time. Separating them allows us to answer three different questions, and to recognise the real news, which usually lies in the remainder.
:::

A musician does the same with a song: recognises the bass that moves slowly, the rhythm that returns at every bar, and above them the voice that improvises.

The analogy has two limits.

- In the song the parts were really played by three people. In a series the separation is a choice of the analyst, and another method would do it slightly differently.
- The rhythm of a song is constant. The season may change over the years, for example when gas passes from cookers to radiators.

## The guided experiment {#esperimento}

::: previsione Width of a moving average
To bring out the trend every value is replaced with the mean of its neighbours. The data are quarterly. How many quarters is it best to average?
( ) Two, to stay close to the data.
( ) Three, because an odd number has a centre.
(x) Four.
( ) As many as possible.
>>> esito
Four: every window contains one winter, one spring, one summer and one autumn, and the season cancels itself out. With three quarters one is always missing, and the mean goes on waving. With very many the trend would disappear too.
:::

::: laboratorio serie
{"vista":"scomposta","valori":[160.1,129.7,84.8,120.1,160.1,124.9,84.8,116.9,169.7,140.9,89.7,123.3,187.3,144.1,92.9,120.1,176.1,147.3,89.7,123.3,185.7,155.3,99.3,131.3,200.1,161.7,102.5,136.1,204.9,176.1,112.1,140.9],"periodo":4,"massimo":14,"unita":"million therms"}
---
They are thirty-two quarters, from $1960$ to $1967$. Change the period from $4$ to $3$, then to $5$, and look at the trend and the remainder. With the right period, which quarter has the largest remainder? Find it in the original series: could it be seen?
:::

The season is worth $+45$ in winter, $+11$ in spring, $-43$ in summer, $-13$ in autumn. The remainder, with standard deviation $4.4$, is ten times smaller. Once the season is removed, the two quarters of the headline become $165$ and $156$: a modest decline, after an unusually high second quarter.

## The formalism {#formalismo}

Let $y_1,\dots,y_n$ be the values in order and $s$ the **period**, the number of observations in a cycle: $4$ for quarters, $12$ for months, $7$ for the days of the week.

::: definizione Decomposition models
**Additive**: $y_t=T_t+S_t+R_t$. The trend $T_t$ is the **moving average** centred on one period. The season $S_t$ is the mean of the deviations $y_t-T_t$ in the same place of the cycle, corrected so that its $s$ values add up to zero. The remainder is what is left over.
:::

With $s$ odd the moving average is that of the neighbours. With $s$ even a window of $s$ values has its centre between two instants: we take $s+1$ and give half weight to the two ends, which fall in the same season. For quarters

$$T_t=\tfrac14\left(\tfrac12y_{t-2}+y_{t-1}+y_t+y_{t+1}+\tfrac12y_{t+2}\right).$$

::: lettura The gas, quarter by quarter
{"w":430,"h":176,"items":[{"t":"line","p":[40,146,410,146],"c":"muted","w":1.6},{"t":"poly","pts":[[40.0,58.3],[55.6,84.5],[71.2,123.1],[86.8,92.7],[102.4,58.3],[118.0,88.6],[133.6,123.1],[149.2,95.5],[164.8,50.1],[180.4,74.8],[196.0,118.9],[211.6,90.0],[227.2,34.9],[242.8,72.1],[258.4,116.1],[274.0,92.7],[289.6,44.6],[305.2,69.3],[320.8,118.9],[336.4,90.0],[352.0,36.3],[367.6,62.4],[383.2,110.6],[398.8,83.1]],"c":"force","w":2.4,"parte":"s"},{"t":"poly","pts":[[71.2,89.6],[86.8,90.2],[102.4,90.7],[118.0,91.0],[133.6,90.3],[149.2,87.6],[164.8,85.3],[180.4,84.1],[196.0,81.5],[211.6,79.3],[227.2,78.6],[242.8,78.6],[258.4,80.2],[274.0,81.0],[289.6,81.0],[305.2,81.0],[320.8,79.6],[336.4,77.8],[352.0,75.9],[367.6,74.0]],"c":"force2","w":3.4,"parte":"t"},{"t":"circle","p":[40.0,58.3,3.6],"c":"force","parte":"s"},{"t":"circle","p":[55.6,84.5,3.6],"c":"force","parte":"s"},{"t":"circle","p":[71.2,123.1,3.6],"c":"force","parte":"s"},{"t":"circle","p":[86.8,92.7,3.6],"c":"force","parte":"s"},{"t":"circle","p":[102.4,58.3,3.6],"c":"force","parte":"s"},{"t":"circle","p":[118.0,88.6,3.6],"c":"force","parte":"s"},{"t":"circle","p":[133.6,123.1,3.6],"c":"force","parte":"s"},{"t":"circle","p":[149.2,95.5,3.6],"c":"force","parte":"s"},{"t":"circle","p":[164.8,50.1,3.6],"c":"force","parte":"s"},{"t":"circle","p":[180.4,74.8,3.6],"c":"force","parte":"s"},{"t":"circle","p":[196.0,118.9,3.6],"c":"force","parte":"s"},{"t":"circle","p":[211.6,90.0,3.6],"c":"force","parte":"s"},{"t":"circle","p":[227.2,34.9,3.6],"c":"force","parte":"s"},{"t":"circle","p":[242.8,72.1,3.6],"c":"force","parte":"s"},{"t":"circle","p":[258.4,116.1,3.6],"c":"force","parte":"s"},{"t":"circle","p":[274.0,92.7,3.6],"c":"force","parte":"s"},{"t":"circle","p":[289.6,44.6,3.6],"c":"force","parte":"s"},{"t":"circle","p":[305.2,69.3,3.6],"c":"force","parte":"s"},{"t":"circle","p":[320.8,118.9,3.6],"c":"force","parte":"s"},{"t":"circle","p":[336.4,90.0,3.6],"c":"force","parte":"s"},{"t":"circle","p":[352.0,36.3,3.6],"c":"force","parte":"s"},{"t":"circle","p":[367.6,62.4,3.6],"c":"force","parte":"s"},{"t":"circle","p":[383.2,110.6,3.6],"c":"force","parte":"s"},{"t":"circle","p":[398.8,83.1,3.6],"c":"force","parte":"s"},{"t":"line","p":[102.4,87.7,102.4,63.3],"c":"force3","w":2.4,"dash":true,"parte":"c"},{"t":"line","p":[164.8,82.3,164.8,55.1],"c":"force3","w":2.4,"dash":true,"parte":"c"},{"t":"line","p":[227.2,75.6,227.2,39.9],"c":"force3","w":2.4,"dash":true,"parte":"c"},{"t":"line","p":[289.6,78.0,289.6,49.6],"c":"force3","w":2.4,"dash":true,"parte":"c"},{"t":"line","p":[352.0,72.9,352.0,41.3],"c":"force3","w":2.4,"dash":true,"parte":"c"},{"t":"text","p":[40.0,165],"s":"1960","size":13,"c":"muted"},{"t":"text","p":[102.4,165],"s":"1961","size":13,"c":"muted"},{"t":"text","p":[164.8,165],"s":"1962","size":13,"c":"muted"},{"t":"text","p":[227.2,165],"s":"1963","size":13,"c":"muted"},{"t":"text","p":[289.6,165],"s":"1964","size":13,"c":"muted"},{"t":"text","p":[352.0,165],"s":"1965","size":13,"c":"muted"}]}
---
$$\parte{s}{y_t}=\parte{t}{T_t}+\parte{c}{S_t}+R_t$$

[s] $y_t$ : the quarterly consumption, with a peak every winter
[t] $T_t$ : the moving average over four quarters; at the edges two values are missing on each side
[c] $S_t$ : the deviation of winter, almost the same every year: about $45$
:::

The **seasonally adjusted** value is $y_t-S_t$. It is what statistical institutes publish for employment and production, so that two neighbouring months become comparable.

**When the wave grows.** If in winter $30\%$ more is always consumed, the amplitude of the season grows with the level. We use the **multiplicative** form $y_t=T_t\cdot S_t\cdot R_t$, which with logarithms becomes a sum again.

| Drawing of the series | What it suggests |
|---|---|
| waves of constant amplitude | additive decomposition |
| waves that grow with the level | logarithms, then additive |
| a sudden step | something has changed: method, law, definition |
| a remainder that waves for long above and then below zero | there is [memory](unit:serie-temporali-2) between neighbouring observations |

::: approfondimento Keeling curve
In March $1958$ Charles David Keeling began to measure the carbon dioxide in the air on the volcano Mauna Loa, in Hawaii. The first year he found a wave: the value falls from May to September, when the forests of the northern hemisphere grow, and rises again in winter. The second year the wave was the same and slightly higher. Since then the season has stayed at about $6$ parts per million, while the trend has passed from $315$ to over $420$. A short series would have shown only the breathing of the forests. A long one was needed, kept alive for decades against budget cuts, to see the other story.
:::

## The proofs {#dimostrazione}

**The moving average cancels the season.** Let $S_t$ be periodic with period $s$ and sum zero over a cycle. A window of $s$ consecutive values contains every place of the cycle exactly once, and the sum is zero. With the window of $s+1$ values and half weights at the ends, the two ends are the same place of the cycle and together count as one: still zero. $\square$

**And preserves lines.** If $T_t=a+bt$, the weighted mean with weights symmetric around $t$ is $a+bt$: the terms $bk$ and $-bk$ cancel. A curve instead is slightly flattened: for $T_t=t^2$ there remains in addition $\sum_kw_kk^2$, which for quarters is $\tfrac14(2+1+1+2)=1.5$. $\square$

**It reduces the noise.** With independent remainders of variance $\sigma^2$ the moving average has variance $\sigma^2\sum w_k^2$: for quarters $\tfrac{1}{16}\left(\tfrac14+1+1+1+\tfrac14\right)\sigma^2\approx 0.22\,\sigma^2$. $\square$

## Worked examples {#esempi}

::: esempio Decomposition of a quarterly series
Decompose the quarterly series $10,14,8,12,14,18,12,16$.

**The trend.** At the third quarter: $\tfrac14(5+14+8+12+7)=11.5$. Then $12.5;\ 13.5;\ 14.5$: it grows by one per quarter.

**The deviations.** $8-11.5=-3.5$; $12-12.5=-0.5$; $14-13.5=0.5$; $18-14.5=3.5$. They already add up to zero: they are the season.

**The remainder.** Zero everywhere: the series was a line plus a cycle.
:::

::: esempio Seasonally adjusted data
Rewrite the news of the third quarter of $1967$ with the seasonally adjusted data, and compare it with the same quarter of the year before, $102.5$.

**Seasonally adjusted.** $176.1-10.9=165.2$ and $112.1+43.4=155.5$: $-6\%$.

**Over a year.** $\tfrac{112.1}{102.5}\approx 1.094$: $+9\%$.

**The news.** “Consumption up $9\%$ on the year, slightly down from an exceptional spring.”
:::

The program decomposes the gas series and looks for the most unusual quarter.

```python Trend, season, remainder
y = [160.1, 129.7, 84.8, 120.1, 160.1, 124.9, 84.8, 116.9,
     169.7, 140.9, 89.7, 123.3, 187.3, 144.1, 92.9, 120.1,
     176.1, 147.3, 89.7, 123.3, 185.7, 155.3, 99.3, 131.3,
     200.1, 161.7, 102.5, 136.1, 204.9, 176.1, 112.1, 140.9]
T = {t: (y[t - 2] / 2 + y[t - 1] + y[t] + y[t + 1] + y[t + 2] / 2) / 4
     for t in range(2, len(y) - 2)}
raw = []
for q in range(4):
    v = [y[t] - T[t] for t in T if t % 4 == q]
    raw.append(sum(v) / len(v))
S = [g - sum(raw) / 4 for g in raw]
print("season", [round(s, 1) for s in S])
R = {t: y[t] - T[t] - S[t % 4] for t in T}
t = max(R, key=lambda t: abs(R[t]))
print("largest remainder", 1960 + t // 4, "quarter", t % 4 + 1, round(R[t], 1))
print("trend", round(T[2], 1), "->", round(T[29], 1))
>>> uscita
season [45.1, 10.9, -43.4, -12.6]
largest remainder 1960 quarter 4 9.6
trend 123.7 -> 157.9
```

The largest remainder falls in the first quarters, when the season was less wide than the average one: a sign that over the years the wave was widening.

## Common mistakes {#errori}

::: errore Consecutive months compared without adjustment
Ice cream sales down in October, unemployment up in January: it happens every year. We compare with the same month of the year before, or use seasonally adjusted data.
:::

::: errore Trend at the ends of the series
The centred moving average stops before the edges. The methods that extend it to today must guess the missing data, and revise it when they arrive. The turning point announced on the last point is often an effect of this.
:::

::: errore Cycles produced by smoothing
The moving average of pure noise produces slow and regular waves. Before giving them a name we check whether they also appear with another method.
:::

## Exercises {#esercizi}

::: esercizio Seasonal adjustment of two months [base]
A shop sells $240$ in December and $150$ in January. The season is worth $+80$ in December and $-20$ in January. Net of the calendar, did sales rise or fall?
>>> soluzione
**The values.** $240-80=160$ and $150+20=170$.
---
**The answer.** They rose, by about $6\%$, while the raw numbers show a fall of $37\%$.
:::

::: esercizio Moving average of period seven [base]
The daily visits to a site have a weekly cycle. How many days must the moving average contain? Is the trick of the half weights needed? How many values of the trend are missing with $30$ days of data?
>>> soluzione
**The window.** Seven days, an odd number: no half weights.
---
**The edges.** Three values are missing at the beginning and three at the end: $24$ remain.
:::

::: esercizio Seasonal difference [medio]
Let $y_t=a+bt+S_t+R_t$ with $S$ of period $s$. Calculate $y_t-y_{t-s}$. What has disappeared, what remains, and what happens to the variance of the noise?
>>> soluzione
**The calculation.** $bs+(S_t-S_{t-s})+(R_t-R_{t-s})=bs+R_t-R_{t-s}$.
---
**What remains.** The growth of a whole cycle. Level and season have disappeared without estimating them.
---
**The noise.** With independent remainders the variance doubles: it is the price of the method, and explains why yearly changes jump about.
:::

::: esercizio Additive model and multiplicative model [medio]
In $1949$ the passengers of international flights go from $104$ to $148$ thousand per month, in $1960$ from $390$ to $622$. Which decomposition is best? Check with the difference and the ratio between maximum and minimum.
>>> soluzione
**The differences.** $44$ and $232$: five times as much.
---
**The ratios.** $1.42$ and $1.59$: much more stable.
---
**The choice.** Multiplicative, that is additive on the logarithms. The ratio also grows a little: people travelled more and more in summer.
:::

::: esercizio Autocorrelation induced by a moving average [avanzato]
The $e_t$ are independent noise with variance $\sigma^2$, and $m_t=\tfrac{e_{t-1}+e_t+e_{t+1}}3$. Calculate the covariance between $m_t$ and $m_{t+1}$, $m_{t+2}$, $m_{t+3}$ and the correlations. What does someone looking at the chart of $m$ see?
>>> soluzione
**The common terms.** $m_t$ and $m_{t+1}$ share two, $m_{t+2}$ one, $m_{t+3}$ none. Covariances $\tfrac{2\sigma^2}9$, $\tfrac{\sigma^2}9$, $0$; variance $\tfrac{3\sigma^2}9$.
---
**The correlations.** $\tfrac23$, $\tfrac13$, $0$.
---
**The chart.** Stretches that rise and fall gently, like an economic cycle. Slutsky and Yule noticed it in the nineteen-twenties: smoothing creates resemblance between neighbours, and the eye calls it a wave.
:::

## Did you get it? {#domande}

::: domanda Seasonal peak and news
An airport announces a record number of passengers in August. The trend has been growing for years and August is always the highest month. In which part of the decomposition do we look for the news?
( ) In the season. | August is the maximum every year.
( ) In the trend. | If it has been growing for years, the record of every August was expected.
(x) In the remainder. | It is the part that calendar and usual growth leave without explanation.
:::

::: domanda Window different from the period
With monthly data and a yearly cycle a moving average of ten months is used. What do we see in the trend?
( ) The same as with twelve months, slightly rougher. | Two months would always be missing, different ones each time.
(x) A residual yearly wave. | The season cancels only if the window contains whole cycles.
( ) A line. | It would be if the series had no curves.
:::

::: domanda Importance of time order
What stays the same if the thirty-two quarters are shuffled at random?
( ) The season. | Every place of the cycle would receive any quarters.
( ) The trend. | It would become an almost flat line with random undulations.
(x) Mean, standard deviation and histogram. | They ignore the order, and for this reason alone they say little about a series.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In a series the order is information: trend, season, remainder.
- The moving average over a whole period cancels the season and preserves lines.
- To compare neighbouring months we remove the season; or we compare with a year before.
- Waves that grow with the level call for logarithms.
:::

**Before this lesson**: [Model diagnostics](unit:regressione-4); [The linear model](unit:regressione-2).

**After this lesson**: [Autocorrelation and autoregressive models](unit:serie-temporali-2).

**Further reading**: R. J. Hyndman and G. Athanasopoulos, *Forecasting: Principles and Practice*, chapter 3; J. Durbin and S. J. Koopman, *Time Series Analysis by State Space Methods*, from which the gas data come.
