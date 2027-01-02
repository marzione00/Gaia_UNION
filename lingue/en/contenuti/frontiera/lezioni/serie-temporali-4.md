---
unit: serie-temporali-4
titolo: Spurious correlations
sottotitolo: Two wandering series almost always find something in common
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Yule's correlation between marriages and mortality
Between $1866$ and $1911$, in England and Wales, the share of marriages celebrated in the Church of England and the mortality rate had a correlation of $0.95$. Forty-six years of data, an almost perfect link. To live longer is it better to marry elsewhere?
:::

The example is by George Udny Yule, who in $1926$ presented it to his colleagues with a question: why do we sometimes get absurd correlations between time series? “Both have fallen” is half of the answer. The other half is more surprising: even series without any trend, born of different dice, continually show strong correlations, provided each remembers its own past. Today they are called **spurious correlations**.

## The idea in words {#idea}

::: idea Two hikers who do not know each other
Two people walk at random on two different mountains. After a hundred steps each is far from the starting point, higher or lower. If by chance both have climbed, their paths resemble each other for the whole duration: a single coincidence, the direction, is counted a hundred times. The correlation believes it has a hundred proofs and has one or two.
:::

Comparing the **steps** in place of the heights changes everything. At every step the coincidence starts afresh, and in a hundred steps the chance agreements balance out.

The analogy has two limits.

- On the mountain there is a summit, and sooner or later we stop climbing. A random walk can move away as far as it likes.
- Two hikers tied by a long rope move differently step by step and still stay close. Some series are like this, and looking only at the steps would hide the rope.

## The guided experiment {#esperimento}

::: previsione Correlation between independent random walks
Thousands of pairs of independent random walks of a hundred steps are generated. In how many does the correlation turn out “significant” at $5\%$, with the usual formula?
( ) About $5\%$.
( ) About $20\%$.
( ) About half.
(x) About three out of four.
>>> esito
$76\%$. In four cases out of ten the correlation exceeds $0.5$ in absolute value. Lengthening the series makes things worse: with three hundred steps the false alarms rise to $86\%$, because the formula believes it has more and more proofs. Calculated on the changes, the share returns to $5\%$.
:::

::: laboratorio serie
{"vista":"vaganti","memoria":1,"n":100,"variazioni":false,"quale":0}
---
Scroll through the pairs: how many would convince you, seen in a newspaper? Then lower the memory to $0.9$ and to $0.5$ and watch the histogram of the correlations narrow. Finally switch to the changes.
:::

The problem concerns every series with memory, to a different extent. With $\varphi=0.5$ the false alarms are $13\%$, with $0.8$ $36\%$, with $0.9$ half.

## The formalism {#formalismo}

The formula for the error of a correlation, about $\tfrac1{\sqrt n}$, holds for $n$ independent pairs. For two stationary series, unconnected with each other, with autocorrelations $\rho_h$ and $\rho'_h$, the variance of the sample correlation is about

$$\frac1n\Big(1+2\sum_{h\ge1}\rho_h\,\rho'_h\Big),\qquad n_{\text{eff}}=n\,\frac{1-\varphi\varphi'}{1+\varphi\varphi'}$$

where the second formula concerns two autoregressions. If one of the two is pure noise, the product is zero and the usual formula is fine: to create imaginary correlations **two** memories are needed.

::: legge Correlation of the changes
Let $x_t$ and $y_t$ be two independent walks. The correlation between $\Delta x_t=x_t-x_{t-1}$ and $\Delta y_t=y_t-y_{t-1}$ tends to zero as $n$ grows. That between $x_t$ and $y_t$ has no limit: it stays scattered between $-1$ and $1$, however long the series.
:::

::: lettura The same data, two questions
{"w":430,"h":272,"items":[{"t":"line","p":[20,160,412,160],"c":"muted","w":1.4},{"t":"poly","pts":[[24.0,140.0],[28.8,140.6],[33.6,146.1],[38.4,144.1],[43.2,141.1],[48.0,141.5],[52.8,146.2],[57.6,148.3],[62.4,143.3],[67.2,137.7],[72.0,129.1],[76.8,124.5],[81.6,119.1],[86.4,107.3],[91.2,107.9],[96.0,119.6],[100.8,126.4],[105.6,131.2],[110.4,132.7],[115.2,127.3],[120.0,116.6],[124.8,127.6],[129.6,120.6],[134.4,124.7],[139.2,122.2],[144.0,122.4],[148.8,128.0],[153.6,122.4],[158.4,121.9],[163.2,119.6],[168.0,110.5],[172.8,103.9],[177.6,107.0],[182.4,103.3],[187.2,98.7],[192.0,101.4],[196.8,113.4],[201.6,103.9],[206.4,99.9],[211.2,107.7],[216.0,95.6],[220.8,104.5],[225.6,102.2],[230.4,110.4],[235.2,117.5],[240.0,120.7],[244.8,115.3],[249.6,111.4],[254.4,102.3],[259.2,110.5],[264.0,103.2],[268.8,104.9],[273.6,80.4],[278.4,76.1],[283.2,77.2],[288.0,70.2],[292.8,79.1],[297.6,72.8],[302.4,91.3],[307.2,99.2],[312.0,102.1],[316.8,93.9],[321.6,84.3],[326.4,84.8],[331.2,81.7],[336.0,87.2],[340.8,87.0],[345.6,85.2],[350.4,78.3],[355.2,68.2],[360.0,68.7],[364.8,68.1],[369.6,76.9],[374.4,79.8],[379.2,83.3],[384.0,81.1],[388.8,78.9],[393.6,81.1],[398.4,77.6],[403.2,82.4],[408.0,67.3]],"c":"force","w":2.4,"parte":"v"},{"t":"poly","pts":[[24.0,140.0],[28.8,129.4],[33.6,141.8],[38.4,137.2],[43.2,133.2],[48.0,136.8],[52.8,137.8],[57.6,130.7],[62.4,138.8],[67.2,138.3],[72.0,127.0],[76.8,138.8],[81.6,149.1],[86.4,152.9],[91.2,139.4],[96.0,138.4],[100.8,141.3],[105.6,135.7],[110.4,132.5],[115.2,143.8],[120.0,144.8],[124.8,148.7],[129.6,140.8],[134.4,139.3],[139.2,131.1],[144.0,123.3],[148.8,127.7],[153.6,121.7],[158.4,116.6],[163.2,110.3],[168.0,105.8],[172.8,107.8],[177.6,123.8],[182.4,122.8],[187.2,135.3],[192.0,138.5],[196.8,131.2],[201.6,139.4],[206.4,126.3],[211.2,118.4],[216.0,104.3],[220.8,111.1],[225.6,101.6],[230.4,106.2],[235.2,97.5],[240.0,92.5],[244.8,83.4],[249.6,80.2],[254.4,76.0],[259.2,79.0],[264.0,77.1],[268.8,74.6],[273.6,74.1],[278.4,70.1],[283.2,60.7],[288.0,57.0],[292.8,47.1],[297.6,46.9],[302.4,46.5],[307.2,47.3],[312.0,52.4],[316.8,50.8],[321.6,56.9],[326.4,46.3],[331.2,50.8],[336.0,54.2],[340.8,48.4],[345.6,42.2],[350.4,40.5],[355.2,34.4],[360.0,34.8],[364.8,39.3],[369.6,38.1],[374.4,33.2],[379.2,31.6],[384.0,34.2],[388.8,38.6],[393.6,32.1],[398.4,31.3],[403.2,25.5],[408.0,40.4]],"c":"force2","w":2.4,"parte":"v"},{"t":"text","p":[30,30],"s":"the values: r = 0.85","size":15,"c":"force3","a":"start","parte":"v"},{"t":"text","p":[30,184],"s":"the changes: r = −0.03","size":15,"c":"accent","a":"start","parte":"d"},{"t":"poly","pts":[[28.8,214.5],[33.6,218.7],[38.4,212.3],[43.2,211.4],[48.0,214.3],[52.8,218.1],[57.6,215.8],[62.4,209.7],[67.2,209.2],[72.0,206.7],[76.8,210.0],[81.6,209.4],[86.4,203.9],[91.2,214.5],[96.0,224.0],[100.8,219.8],[105.6,218.2],[110.4,215.2],[115.2,209.5],[120.0,204.8],[124.8,223.4],[129.6,208.0],[134.4,217.5],[139.2,211.9],[144.0,214.1],[148.8,218.7],[153.6,209.3],[158.4,213.6],[163.2,212.0],[168.0,206.2],[172.8,208.3],[177.6,216.7],[182.4,210.8],[187.2,210.0],[192.0,216.3],[196.8,224.3],[201.6,205.8],[206.4,210.6],[211.2,220.7],[216.0,203.6],[220.8,221.6],[225.6,212.0],[230.4,221.0],[235.2,220.1],[240.0,216.7],[244.8,209.3],[249.6,210.7],[254.4,206.2],[259.2,221.0],[264.0,207.7],[268.8,215.5],[273.6,192.9],[278.4,210.3],[283.2,215.0],[288.0,208.0],[292.8,221.6],[297.6,208.6],[302.4,229.9],[307.2,220.8],[312.0,216.4],[316.8,207.1],[321.6,205.7],[326.4,214.5],[331.2,211.3],[336.0,218.8],[340.8,213.8],[345.6,212.4],[350.4,208.1],[355.2,205.4],[360.0,214.4],[364.8,213.4],[369.6,221.6],[374.4,216.5],[379.2,217.0],[384.0,212.1],[388.8,212.1],[393.6,216.0],[398.4,210.9],[403.2,218.2],[408.0,201.0]],"c":"force","w":1.8,"parte":"d"},{"t":"poly","pts":[[28.8,240.9],[33.6,260.7],[38.4,246.0],[43.2,246.6],[48.0,253.2],[52.8,250.8],[57.6,243.9],[62.4,257.0],[67.2,249.6],[72.0,240.3],[76.8,260.1],[81.6,258.8],[86.4,253.3],[91.2,238.3],[96.0,249.2],[100.8,252.5],[105.6,245.2],[110.4,247.2],[115.2,259.7],[120.0,250.8],[124.8,253.3],[129.6,243.2],[134.4,248.7],[139.2,243.0],[144.0,243.3],[148.8,253.7],[153.6,244.9],[158.4,245.6],[163.2,244.6],[168.0,246.1],[172.8,251.7],[177.6,263.7],[182.4,249.1],[187.2,260.7],[192.0,252.7],[196.8,243.8],[201.6,257.1],[206.4,238.7],[211.2,243.3],[216.0,237.9],[220.8,255.8],[225.6,241.9],[230.4,253.9],[235.2,242.5],[240.0,245.8],[244.8,242.2],[249.6,247.2],[254.4,246.4],[259.2,252.6],[264.0,248.4],[268.8,247.8],[273.6,249.6],[278.4,246.5],[283.2,242.0],[288.0,246.8],[292.8,241.5],[297.6,249.8],[302.4,249.7],[307.2,250.7],[312.0,254.4],[316.8,248.6],[321.6,255.2],[326.4,240.9],[331.2,253.8],[336.0,253.0],[340.8,245.1],[345.6,244.7],[350.4,248.6],[355.2,244.8],[360.0,250.3],[364.8,253.9],[369.6,249.1],[374.4,245.7],[379.2,248.7],[384.0,252.2],[388.8,253.8],[393.6,244.4],[398.4,249.3],[403.2,245.0],[408.0,262.7]],"c":"force2","w":1.8,"parte":"d"}]}
---
$$\parte{v}{r(x_t,\,y_t)=0.85}\qquad\parte{d}{r(\Delta x_t,\,\Delta y_t)=-0.03}$$

[v] $x_t,\ y_t$ : two walks of eighty steps born of different random numbers; both have climbed
[d] $\Delta x_t,\ \Delta y_t$ : their steps: no trace of a link
:::

| Situation | What to do |
|---|---|
| two trends | remove them, or correlate the changes |
| the same season in both | adjust, or compare with a year before |
| memory without trend | use $n_{\text{eff}}$, or resample in blocks |
| two wandering series that stay close | check that their distance is stationary |
| a link with a delay | correlate $x_{t-h}$ with $y_t$, declaring how many delays are tried |

Once these checks are passed, the usual question remains: a true correlation may come from a [common cause](unit:variabili-congiunte-4).

::: approfondimento Granger and Newbold
Yule's warning was forgotten. For decades economists published regressions between growing series, with $R^2$ close to one. In $1974$ Clive Granger and Paul Newbold redid the experiment with the computer: they took independent random walks, regressed one on the other, and found a “significant” link in three cases out of four. They suggested an alarm bell: a very high $R^2$ accompanied by residuals with strong memory. Granger also understood the other side of the coin, that is how to recognise two wandering series tied by a rope, and for this he had the Nobel prize for economics in $2003$.
:::

## The proofs {#dimostrazione}

**Two trends are enough.** Let $x_t=at+\varepsilon_t$ and $y_t=bt+\eta_t$, with $a,b>0$ and independent noises of variance $\sigma^2$ and $\tau^2$. The variance of $t$ over $n$ instants is $V=\tfrac{n^2-1}{12}$. For large $n$ the sample covariance is close to $abV$ and the variances to $a^2V+\sigma^2$ and $b^2V+\tau^2$, so

$$r\approx\frac1{\sqrt{\left(1+\frac{\sigma^2}{a^2V}\right)\left(1+\frac{\tau^2}{b^2V}\right)}}\longrightarrow 1.$$

The correlation tends to one for any pair of growing series, because $V$ grows like $n^2$ and the noise stays the same. $\square$

**The changes of two walks.** $\Delta x_t=\varepsilon_t$ and $\Delta y_t=\eta_t$ are independent of each other and in time: it is the case of independent pairs, with sample correlation of standard deviation about $\tfrac1{\sqrt n}$. $\square$

**Why the values stay scattered.** Dividing the time by $n$ and the heights by $\sqrt n$, a long walk resembles a continuous random curve, whose shape has the same law for every $n$. The correlation ignores the scales, so its law stabilises instead of concentrating: collecting more steps enlarges the drawing and leaves the doubt intact. $\square$

## Worked examples {#esempi}

::: esempio Correlation of levels and of changes
$x$ is $10,12,15,19$ and $z$ is $50,55,59,62$. Calculate the correlation of the values and that of the changes.

**The values.** Deviations $-4,-2,1,5$ and $-6.5;\,-1.5;\ 2.5;\ 5.5$: $r=\tfrac{59}{\sqrt{46\cdot 81}}\approx 0.97$.

**Correlation of the changes.** $2,3,4$ and $5,4,3$: $r=-1$.

**The reading.** When $x$ accelerates $z$ slows down. The two correlations answer different questions, and both are right.
:::

::: esempio Significance threshold with memory
Two daily series of a hundred values both have $\varphi=0.9$ and correlation $0.45$. Is it a clue?

**Naive.** The threshold at $5\%$ would be $\tfrac{1.96}{10}\approx 0.20$: evident link.

**Corrected.** $\varphi\varphi'=0.81$ and $n_{\text{eff}}=100\cdot\tfrac{0.19}{1.81}\approx 10.5$. The threshold becomes $\tfrac{1.96}{\sqrt{10.5}}\approx 0.60$.

**The reading.** $0.45$ is a value that two unconnected series often reach.
:::

The program counts the imaginary correlations, on the values and on the changes, for longer and longer series.

```python Three out of four
import random
from math import sqrt

def r(a, b):
    n = len(a)
    ma, mb = sum(a) / n, sum(b) / n
    ab = sum((x - ma) * (y - mb) for x, y in zip(a, b))
    return ab / sqrt(sum((x - ma) ** 2 for x in a) * sum((y - mb) ** 2 for y in b))

random.seed(17)
for n in (25, 100, 400):
    values = steps = 0
    for _ in range(1000):
        da = [random.gauss(0, 1) for _ in range(n)]
        db = [random.gauss(0, 1) for _ in range(n)]
        a, b = [0.0], [0.0]
        for u, v in zip(da, db):
            a.append(a[-1] + u)
            b.append(b[-1] + v)
        values += abs(r(a, b)) > 1.96 / sqrt(n)
        steps += abs(r(da, db)) > 1.96 / sqrt(n)
    print(f"{n:4} {values / 1000:.2f} {steps / 1000:.2f}")
>>> uscita
  25 0.53 0.07
 100 0.76 0.06
 400 0.88 0.05
```

The column of the values rises with the length, that of the changes stays around $5\%$.

## Common mistakes {#errori}

::: errore Overlay of double-axis charts
By choosing the scales we can make almost any pair of growing curves match. The eye sees a link built by whoever drew the axes.
:::

::: errore Search for the most favourable lag
Trying twenty delays between two series with memory we almost always find a peak. The delay is chosen beforehand, with a reason, or confirmed on another period.
:::

::: errore Differencing applied always
A slow link, for example between incomes and consumption, may disappear in the monthly changes, dominated by noise. We decide by looking at how the series are made and at which question is asked.
:::

## Exercises {#esercizi}

::: esercizio Choice of the remedy [base]
For each pair indicate the suspicion and the first remedy: (a) ice creams sold and drownings, by month; (b) the share prices of two publishers, by day; (c) world population and number of websites, by year.
>>> soluzione
**(a)** The common season: adjust, or compare with the same month of the year before.
---
**(b)** Two walks: correlate the daily returns.
---
**(c)** Two trends: correlate the growths, knowing that the yearly data are few.
:::

::: esercizio Correlation produced by two trends [base]
$x_t=2t$ plus noise with standard deviation $10$, $y_t=0.5t$ plus noise with standard deviation $3$, independent, with $n=50$. Estimate the correlation with the formula of the proof, using $V\approx 208$.
>>> soluzione
**The factors.** $1+\tfrac{100}{4\cdot 208}\approx 1.12$ and $1+\tfrac9{0.25\cdot 208}\approx 1.17$.
---
**The correlation.** $\tfrac1{\sqrt{1.12\cdot 1.17}}\approx 0.87$, without any link.
:::

::: esercizio Partial correlation with respect to time [medio]
Two series have correlation $0.81$ with each other and $0.9$ each with time. The correlation net of time is $\dfrac{r_{xy}-r_{xt}r_{yt}}{\sqrt{(1-r_{xt}^2)(1-r_{yt}^2)}}$. Calculate it and interpret it. With which regression technique is the same result obtained?
>>> soluzione
**The value.** $\tfrac{0.81-0.81}{0.19}=0$.
---
**The sense.** All the correlation passed through the calendar.
---
**The technique.** Adding time as a column, or correlating the residuals of the two lines on time: it is the [property](unit:regressione-3) of coefficients among the others.
:::

::: esercizio Memory in only one of the two series [medio]
One series has $\varphi=0.95$, the other is pure noise. What is $n_{\text{eff}}$ for their correlation, with $n=100$? And if the second has $\varphi'=0.5$? Why is it enough to “whiten” one of the two, that is replace it with its shocks?
>>> soluzione
**With noise.** Product zero: $n_{\text{eff}}=100$.
---
**With $0.5$.** $100\cdot\tfrac{1-0.475}{1+0.475}\approx 36$.
---
**Whitening.** The shocks have zero memory, and the product of the memories vanishes. The usual formula becomes valid again.
:::

::: esercizio Cointegration [avanzato]
$w_t$ is a random walk, $x_t=w_t+u_t$ and $y_t=2w_t+v_t$, with $u$ and $v$ independent noises. Show that $x$ and $y$ wander and that a stationary combination exists. Why does correlating the changes underestimate their link?
>>> soluzione
**They wander.** They contain $w_t$, whose variance grows with $t$.
---
**The combination.** $y_t-2x_t=v_t-2u_t$: the walk has disappeared and stationary noise remains. It is the rope.
---
**Correlation of the changes.** $\Delta x_t=\varepsilon_t+u_t-u_{t-1}$ and $\Delta y_t=2\varepsilon_t+v_t-v_{t-1}$ share only $\varepsilon_t$: if the noises are large compared with $\varepsilon$ the correlation is small, although the two series stay close for ever. Granger called these series **cointegrated**.
:::

## Did you get it? {#domande}

::: domanda Spurious correlation and series length
The correlation between two indices over ten years of monthly data is $0.8$. The colleague proposes to extend to thirty years to be sure. Is that enough?
( ) Yes: with more data chance is reduced. | It holds for independent data.
(x) No: if they wander, longer series give more frequent false alarms. | The question must be changed, switching to the changes or to a check of their distance.
( ) Yes, provided the correlation stays above $0.5$. | It happens in four pairs out of ten without any link.
:::

::: domanda Signs of a spurious regression
A regression between two series has $R^2=0.97$ and residuals that stay above zero for years and then below for years. What do you suspect?
( ) A rounding error. | It would leave tiny and disordered residuals.
(x) A regression between wandering series, with worthless standard errors. | It is the signal pointed out by Granger and Newbold.
( ) An excellent model with a small defect. | The defect concerns precisely the independence on which the errors rest.
:::

::: domanda Explanation of Yule's correlation
How is the correlation $0.95$ between church weddings and mortality explained?
( ) Religious marriage shortens life. | Nothing in the steps, year by year, suggests it.
(x) Both series fell slowly, for different reasons, in a country that was changing. | Forty-six years contain a single coincidence: two descents.
( ) Pure chance, which with forty-six years is extremely rare. | With two falling series such a high value is almost forced.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Two series with memory, unconnected, easily give strong correlations; if they wander, three times out of four they seem significant.
- Lengthening the series makes the deception worse.
- Remedies: remove trend and season, correlate the changes, count the equivalent data.
- Two series can also wander together, tied by a stationary distance.
:::

**Before this lesson**: [Forecasting and exponential smoothing](unit:serie-temporali-3); [Correlation, causation, confounding](unit:variabili-congiunte-4).

**Further reading**: G. U. Yule, “Why Do We Sometimes Get Nonsense-Correlations between Time-Series?”, *Journal of the Royal Statistical Society*, 1926; C. W. J. Granger and P. Newbold, “Spurious Regressions in Econometrics”, *Journal of Econometrics*, 1974.
