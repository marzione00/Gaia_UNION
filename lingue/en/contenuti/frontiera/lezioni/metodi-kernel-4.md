---
unit: metodi-kernel-4
titolo: Gaussian processes
sottotitolo: A curve and the band of what it does not know
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Estimate of a deposit from few measurements
A drilling costs a fortune. You have made four along a line of ten kilometres, and in each you have measured the grade of the ore. You want to estimate it at every other point, and above all to know **how far to trust** the estimate. Where is the fifth drilling worth making?
:::

A curve that passes through the four points answers the first question and is silent on the second. Near a drilling we know a lot, three kilometres away almost nothing: a good method must say so by itself.

## The idea in words {#idea}

::: idea All the possible curves
Imagine drawing thousands of smooth curves, at random. Then the measurements arrive, and you erase all those that do not pass close enough to the points. The survivors lie close to each other where there are data, and open like a fan where data are missing. Their mean is the prediction. The width of the fan is the uncertainty.
:::

The analogy has two limits.

- Nobody really draws the curves. A formula gives the mean and the width of the fan at one stroke.
- The fan depends on which curves had been imagined at the beginning. If reality is rougher, the band is too narrow.

## The guided experiment {#esperimento}

::: previsione Uncertainty and distance from the data
The measurements are at $1$, $2$, $3.4$ and $7$. At which of these points is the prediction most uncertain?
( ) At $2.5$, between two measurements.
( ) At $5$, in the middle of the largest gap.
(x) At $10$, three kilometres from the last measurement.
( ) It is the same everywhere: the instruments are the same.
>>> esito
At $2.5$ we read $0.86\pm0.39$, at $5$ we read $0.14\pm2.00$. At $10$ the prediction is back almost to zero, and the band of $\pm2.35$ is the starting one: there the measurements have taught very little.
:::

::: laboratorio margine
{"vista":"gauss"}
---
Tap the drawing to add a measurement where the band is widest. Then change the distance at which two points resemble each other, and ask for the most credible one.
:::

## The formalism {#formalismo}

A **Gaussian process** is a probability law on functions: the values at any number of points follow a joint normal. The starting mean is zero, and a kernel gives the covariance.

::: lettura The kernel as a covariance
{"w":412,"h":228,"items":[{"t":"line","p":[56,176,400.4,176],"c":"muted","w":1.4},{"t":"line","p":[56,176,56,23.7],"c":"muted","w":1.4},{"t":"poly","pts":[[56.0,40.0],[61.6,40.3],[67.2,41.2],[72.8,42.7],[78.4,44.8],[84.0,47.3],[89.6,50.5],[95.2,54.0],[100.8,58.0],[106.4,62.4],[112.0,67.1],[117.6,72.1],[123.2,77.2],[128.8,82.6],[134.4,88.0],[140.0,93.5],[145.6,99.0],[151.2,104.4],[156.8,109.8],[162.4,115.0],[168.0,120.1],[173.6,125.0],[179.2,129.6],[184.8,134.0],[190.4,138.2],[196.0,142.1],[201.6,145.7],[207.2,149.1],[212.8,152.2],[218.4,155.0],[224.0,157.6],[229.6,159.9],[235.2,162.0],[240.8,163.9],[246.4,165.6],[252.0,167.1],[257.6,168.4],[263.2,169.5],[268.8,170.5],[274.4,171.4],[280.0,172.1],[285.6,172.8],[291.2,173.3],[296.8,173.8],[302.4,174.2],[308.0,174.5],[313.6,174.8],[319.2,175.0],[324.8,175.2],[330.4,175.3],[336.0,175.5],[341.6,175.6],[347.2,175.7],[352.8,175.7],[358.4,175.8],[364.0,175.8],[369.6,175.9],[375.2,175.9],[380.8,175.9],[386.4,175.9],[392.0,176.0]],"c":"force","w":3.6},{"t":"line","p":[56,40,170,40],"c":"force2","w":1.8,"dash":true,"parte":"a"},{"t":"text","p":[48,46],"s":"a²","size":18,"c":"force2","a":"end","parte":"a"},{"t":"line","p":[140,176,140,93.5],"c":"accent","w":2,"dash":true,"parte":"l"},{"t":"circle","p":[140,93.5,6],"c":"accent","parte":"l"},{"t":"text","p":[152,91.5],"s":"0.61 a²","size":16,"c":"accent","a":"start","parte":"l"},{"t":"text","p":[140,197],"s":"ℓ","size":18,"c":"accent","parte":"l"},{"t":"text","p":[224,197],"s":"2ℓ","size":15,"c":"muted"},{"t":"text","p":[308,197],"s":"3ℓ","size":15,"c":"muted"},{"t":"text","p":[316.4,154.2],"s":"almost strangers","size":15,"c":"muted"},{"t":"text","p":[230,220],"s":"distance between the two points","size":14,"c":"muted"}]}
---
At distance $\ell$ the covariance has fallen to $61\%$ of $a^2$, at distance $3\ell$ to $1\%$.

$$\operatorname{Cov}\big(f(x),f(x')\big)=K(x,x')=\parte{a}{a^2}\,e^{-\frac{(x-x')^2}{2\,\parte{l}{\ell^2}}}$$

[a] amplitude : how far the curves move from the mean, before seeing the data
[l] length : the distance beyond which two values stop resembling each other
:::

The measurements are $y_i=f(x_i)+\varepsilon_i$, with noise of deviation $s$. Let $K$ be the table of kernels among the data, and $k$ the column of kernels between the data and the new point $x$.

::: legge Prediction and uncertainty
$$m(x)=k^{\mathsf T}(K+s^2I)^{-1}y,\qquad v(x)=K(x,x)-k^{\mathsf T}(K+s^2I)^{-1}k$$
:::

The first formula is a sum of bells, one per datum: the same as in regression with kernels, with $\lambda=s^2$. The second starts from the initial uncertainty $a^2$ and removes what the data have taught. It contains **where** we measured and ignores the values found: a campaign of measurements can be designed before starting it.

**Choosing $\ell$, $a$, $s$.** For every choice we calculate the probability the model assigns to the observed data, the **credibility**:

$$\ln p(y)=-\tfrac12y^{\mathsf T}(K+s^2I)^{-1}y-\tfrac12\ln\det(K+s^2I)-\tfrac n2\ln2\pi.$$

The first term rewards fitting the data, the second punishes models able to fit anything. The brake is included in the price. For the four drillings the most credible length is $1.8$ kilometres.

| length | prediction at $5$ | logarithm of the credibility |
|---|---|---|
| $0.3$ | $0.00\pm2.35$ | $-5.30$ |
| $1.2$ | $0.14\pm2.00$ | $-4.88$ |
| $1.8$ | $0.23\pm1.07$ | $-4.65$ |
| $5$ | $0.66\pm0.21$ | $-19.8$ |

The credibility has a simple reading. A model that admits curves of every kind spreads its probability over very many outcomes, and each gets little. A rigid one concentrates it on a few, and risks having bet elsewhere. The winner is the one that had foreseen data like these, with the least freedom necessary. **The price.** We must solve a system with $n$ equations: the work grows as $n^3$. With a thousand data it is an instant, with a hundred thousand approximations are needed.

::: approfondimento Danie Krige and kriging
In $1951$ Danie Krige, a mining engineer, studied how to estimate the gold grade of the Witwatersrand deposits from few samples, taking into account how much nearby samples resemble each other. The French mathematician Georges Matheron made it a theory and in his honour called it *krigeage*, kriging. The same formulas, rediscovered by those who studied machine learning, today guide experiments: a program chooses the next alloy, or the next settings of a model, where the prediction is promising or very uncertain. It is called Bayesian optimisation.
:::

## The proofs {#dimostrazione}

**With a single measurement.** Let $f$ and $y$ be normal with mean zero, variances $A$ and $B$ and covariance $c$. The variable $u=f-\tfrac cBy$ has covariance $c-\tfrac cBB=0$ with $y$, so it is independent of it. Then, given $y$, $f=\tfrac cBy+u$ has mean $\tfrac cBy$ and variance $A-\tfrac{c^2}B$. $\square$

**With many measurements.** The same argument with $u=f-k^{\mathsf T}M^{-1}y$, where $M=K+s^2I$ is the covariance of $y$. We have $\operatorname{Cov}(u,y)=k^{\mathsf T}-k^{\mathsf T}M^{-1}M=0$, and the variance of $u$ is

$$K(x,x)-2k^{\mathsf T}M^{-1}k+k^{\mathsf T}M^{-1}MM^{-1}k=K(x,x)-k^{\mathsf T}M^{-1}k.\qquad\square$$

**Measuring never increases the uncertainty.** Since $M^{-1}$ is positive definite, the term removed is $\ge0$. Adding a measurement we condition again, and for the same reason the variance falls or stays the same. $\square$

## Worked examples {#esempi}

::: esempio Prediction from a single measurement
With $a=1$, $\ell=1$ and a perfect instrument, we measure $y=2$ at $x=0$. What do we predict at $x=1$? And if the instrument has noise $s=0.5$?

**Perfect instrument.** $k=e^{-0.5}\approx 0.607$: mean $1.21$, variance $1-0.368=0.632$, deviation $0.80$.

**With noise.** $B=1.25$: mean $\tfrac{0.607}{1.25}\cdot2\approx 0.97$, variance $1-\tfrac{0.368}{1.25}\approx 0.706$, deviation $0.84$.

**The reading.** A less certain datum moves the prediction less and leaves more uncertainty.
:::

::: esempio Choice of the next measurement
With four measurements at $1$, $2$, $3.4$, $7$, $\ell=1.2$ and $a=1.2$, the deviation is largest at the far edges: at $10$ it is $1.20$. Is it worth measuring right there?

**The calculation.** We try every position and calculate the mean variance that would be left along the whole line. Today it is $0.51$. With the fifth measurement at $10$ it falls to $0.35$, at $9$ to $0.28$, at $5$ to $0.34$.

**The reading.** A point a little further in lights up both sides. And we decided without knowing the value we shall find.
:::

::: esempio Excessive length scale
With $\ell=5$ the prediction at $5$ is $0.66\pm0.21$, a very narrow band. Is it the best?

**The credibility.** The logarithm is $-19.8$ against $-4.65$: the data are about $e^{15}$, three million times less probable.

**The reading.** Curves this smooth cannot climb from $-0.6$ to $1.1$ in two and a half kilometres. The band is narrow because the model is wrong, and it does not know it.
:::

```python A whole Gaussian process
from math import exp, log, pi, sqrt

x, y = [1, 2, 3.4, 7], [-0.6, 0.4, 1.1, -0.9]
a, s = 1.2, 0.1

def prepare(length):
    K = lambda u, v: a * a * exp(-((u - v) ** 2) / (2 * length ** 2))
    L = [[0.0] * len(x) for _ in x]
    for i in range(len(x)):
        for j in range(i + 1):
            r = K(x[i], x[j]) + (s * s if i == j else 0) - sum(L[i][k] * L[j][k] for k in range(j))
            L[i][j] = sqrt(r) if i == j else r / L[j][j]
    return K, L

def forward(L, b):
    z = []
    for i, r in enumerate(L):
        z.append((b[i] - sum(r[k] * z[k] for k in range(i))) / r[i])
    return z

for length in (0.3, 1.2, 1.8, 5):
    K, L = prepare(length)
    u = forward(L, y)
    credible = -sum(v * v for v in u) / 2 - sum(log(L[i][i]) for i in range(4)) - 2 * log(2 * pi)
    row = []
    for p in (2.5, 5, 10):
        z = forward(L, [K(v, p) for v in x])
        m, d = sum(b * c for b, c in zip(z, u)), sqrt(a * a - sum(b * b for b in z))
        row.append(f"{m:5.2f} +- {1.96 * d:.2f}")
    print(length, f"{credible:7.2f}  ", "  ".join(row))
>>> uscita
0.3   -5.30    0.11 +- 2.28   0.00 +- 2.35  -0.00 +- 2.35
1.2   -4.88    0.86 +- 0.39   0.14 +- 2.00  -0.04 +- 2.35
1.8   -4.65    0.80 +- 0.22   0.23 +- 1.07  -0.25 +- 2.28
5  -19.80    0.63 +- 0.13   0.66 +- 0.21  -3.03 +- 0.91
```

With $K+s^2I=LL^{\mathsf T}$ mean and variance become products of columns solved “forwards”, one row at a time. It is how they are really calculated. In the last row the model that is too smooth prolongs the descent at $10$ down to $-3$ and declares itself sure: the credibility had already unmasked it, without any need to drill there.

## Common mistakes {#errori}

::: errore Neglected prior mean
Far from the data the prediction goes back to zero. If we predict temperatures around $15$ degrees, first we remove the mean, or a trend, and at the end we put it back.
:::

::: errore Uncertainty of the function and measurement noise
$v(x)$ concerns the function $f$, and falls with the data. A future measurement will also have the noise of the instrument, variance $v(x)+s^2$, which no amount of data removes.
:::

::: errore Band understood as a guarantee
The $95\%$ holds if the kernel describes reality well. We check by leaving out some measurements and counting how many fall inside the band.
:::

## Exercises {#esercizi}

::: esercizio Prediction at a given distance [base]
With $a=2$ and a perfect instrument we measure $y=3$. What do we predict at distance $\ell$, and with what deviation? And at distance $3\ell$?
>>> soluzione
**At distance $\ell$.** The ratio $k/a^2$ is $e^{-0.5}\approx 0.607$: mean $1.82$, variance $4(1-0.368)=2.53$, deviation $1.59$.
---
**At distance $3\ell$.** $e^{-4.5}\approx 0.011$: mean $0.03$, deviation $2.00$. It is as if we had not measured.
:::

::: esercizio Intervals for the function and for a measurement [base]
At a point the prediction is $12$ with deviation $1.5$ and the noise of the instrument is $2$. Give the $95\%$ interval for the function and the one for a new measurement.
>>> soluzione
**The function.** $12\pm1.96\cdot1.5=12\pm2.94$.
---
**The measurement.** The deviation is $\sqrt{1.5^2+2^2}=2.5$: $12\pm4.9$.
:::

::: esercizio Repeated measurements at the same point [medio]
At the same point we measure $n$ times, with $a=1$ and noise $s$. Show that the prediction there is $\tfrac n{n+s^2}\bar y$, with variance $\tfrac{s^2}{n+s^2}$. Calculate for $s=0.5$, with $n=1$ and $n=2$.
>>> soluzione
**The calculation.** The mean of the measurements $\bar y$ has variance $1+\tfrac{s^2}n$ and covariance $1$ with $f$. With the formula for one measurement: mean $\tfrac{\bar y}{1+s^2/n}$, variance $1-\tfrac1{1+s^2/n}$.
---
**The numbers.** $n=1$: $0.8\,\bar y$ and $0.2$. $n=2$: $0.889\,\bar y$ and $0.111$.
:::

::: esercizio Sequential design of the measurements [medio]
You have measurements at $0$ and $4$, with $\ell=1$, $a=1$, a perfect instrument. Where, between $0$ and $4$, is the variance largest, and what is it roughly? Why are the positions enough to answer?
>>> soluzione
**In the middle.** At $x=2$ the two kernels are $e^{-2}\approx 0.135$, and the measurements are almost independent of each other ($e^{-8}$): $v\approx1-2\cdot0.0183\approx 0.96$.
---
**The reason.** In $v(x)=K(x,x)-k^{\mathsf T}M^{-1}k$ the values $y$ do not appear.
:::

::: esercizio Equivalence with kernel ridge regression [avanzato]
Look for $f(x)=\sum_ic_iK(x_i,x)$ that minimises $\sum_i(y_i-f(x_i))^2+\lambda\,c^{\mathsf T}Kc$. Show that we find the mean of the Gaussian process again, with $\lambda=s^2$. What is missing, along this road?
>>> soluzione
**In matrices.** $\lVert y-Kc\rVert^2+\lambda c^{\mathsf T}Kc$ has gradient $-2K(y-Kc)+2\lambda Kc$.
---
**The minimum.** It vanishes for $(K+\lambda I)c=y$, so $f(x)=k^{\mathsf T}(K+\lambda I)^{-1}y$.
---
**What is missing.** The band of uncertainty, and the credibility with which to choose $\ell$. The brake $\lambda$ here is a knob; in the Gaussian process it is the variance of the instrument.
:::

## Did you get it? {#domande}

::: domanda Updating after a surprising value
The fifth drilling finds a much higher grade than predicted. Keeping $\ell$, $a$ and $s$ fixed, what happens there to the band of uncertainty, compared with before drilling?
(x) It narrows as with any other value. | What counts is where we measured. The value moves the mean.
( ) It stays the same. | One more measurement removes uncertainty around there.
( ) It widens: the model now knows it was wrong. | The formula of the variance ignores the values. What signals the surprise is the credibility.
:::

::: domanda Prediction far from the data
You ask the model for the grade a hundred kilometres from the last drilling. What does it answer?
( ) An enormous value, like a polynomial of high degree. | A sum of distant bells is almost zero.
(x) The starting mean, with the starting uncertainty. | There the data say nothing, and the model admits it.
( ) It prolongs the trend of the last points. | That is what a line would do. With this kernel the influence of the data fades.
:::

::: domanda Comparison of two models
Model A gives $0.2\pm0.4$ and credibility $-20$; model B gives $0.2\pm1.6$ and credibility $-5$. Which do you use to decide whether to invest?
( ) Either one: the prediction is the same. | The risk changes: with B the true value may be very different.
(x) B, because the data make it much more credible. | Fifteen units of logarithm are a factor of about three million.
( ) A, because it is more precise. | A narrow band is worth as much as the assumptions that produce it, and the data contradict them.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A Gaussian process predicts with a mean and a band, wide where data are missing.
- The kernel says how much two values resemble each other according to the distance.
- The uncertainty depends on where we measure and ignores the values found: measurements are designed beforehand.
- Length, amplitude and noise are chosen with the credibility, which already contains the brake.
:::

**Before this lesson**: [The kernel trick](unit:metodi-kernel-2); [Sums, prediction, conditional mean](unit:variabili-congiunte-3).

**After this lesson**: [Variability within and between clusters](unit:raggruppamento-1); [Quantum kernels](unit:apprendimento-automatico-quantistico-2).

**Further reading**: C. E. Rasmussen, C. K. I. Williams, *Gaussian Processes for Machine Learning*, 2006, available online; D. G. Krige, “A Statistical Approach to Some Basic Mine Valuation Problems on the Witwatersrand”, 1951.
