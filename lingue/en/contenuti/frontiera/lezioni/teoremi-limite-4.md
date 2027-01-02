---
unit: teoremi-limite-4
titolo: The Monte Carlo method and sample bias
sottotitolo: Chance as a tool of calculation, and the cases in which the mean deceives
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Estimate of an area with random points
A lake of irregular shape lies inside a square field of known area. You have only some stones and a helicopter. How can you estimate its surface? And with what precision?
:::

We drop the stones at random and count the splashes: the share of stones that end up in the water, multiplied by the area of the field, is the estimate. The method looks like a game and is one of the most widely used tools of calculation in the world, from physics to finance to film graphics. It works because of the law of large numbers, and the central theorem gives its error. The same lesson shows where those theorems are betrayed: badly chosen samples and tails that are too heavy.

## The idea in words {#idea}

::: idea Turning a calculation into a mean
If the quantity to calculate can be written as the expected value of something we know how to draw at random, it is enough to draw many times and average. Areas, volumes, failure probabilities, prices, paths of light become means. The error shrinks like $\tfrac1{\sqrt n}$ in any case, whether the problem has two variables or two thousand.
:::

This is how a taster estimates the contents of a barrel: taking samples at different points and averaging them, without emptying it.

The analogy has two limits.

- The taster draws where the pipette reaches. The method requires every point to have the right probability, otherwise the mean converges with confidence to the wrong number.
- If in a corner of the barrel there is a drop of extremely strong essence, a hundred tastings can all miss it. Rare and huge contributions make the mean deceptive.

## The guided experiment {#esperimento}

::: previsione Cost of one digit of precision
We estimate $\pi$ by throwing random points into a square and counting those inside the circle. With ten thousand points we get about two correct digits. How many are needed for one more digit?
( ) Twenty thousand.
( ) A hundred thousand.
(x) One million.
( ) A hundred million.
>>> esito
One more digit means an error ten times smaller, and the error goes like $\tfrac1{\sqrt n}$: we need a hundred times more points. For $\pi$ there are immensely better methods. Chance pays off when the other methods get stuck, for example in many dimensions.
:::

::: laboratorio campioni
{"vista":"corse","sorgente":"pesante","n":1000}
---
This source has no expected value. Take $n$ up to ten thousand and press “Draw again” many times. Do the five means approach one another? Compare with the rare event, which does have an expected value.
:::

The means of the heavy tail jump even after thousands of draws. A quiet stretch gives the impression that the estimate is ready, and a single value contradicts it. In real data the extreme case is rare, the intermediate one is common: the expected value exists, the variance is huge, and the mean settles with a slowness that nobody suspects from looking at the first data.

## The formalism {#formalismo}

::: definizione Monte Carlo estimate
To calculate $I=E(g(X))$ we draw $X_1,\dots,X_n$ independently and use $\hat I_n=\tfrac1n\sum_ig(X_i)$. The standard error is $\dfrac{s}{\sqrt n}$, where $s$ is the standard deviation of the values $g(X_i)$.
:::

An integral is an expected value: $\int_0^1g(x)\,dx=E(g(U))$ with $U$ uniform. A probability is the expected value of an indicator. The method supplies both the estimate and its error, which is rare among methods of calculation.

::: lettura Four times the share in the quarter circle
{"w":420,"h":232,"items":[{"t":"rect","vuoto":true,"p":[34,24,190,190],"c":"muted","r":1},{"t":"poly","pts":[[224.0,214.0],[223.4,199.1],[221.7,184.3],[218.8,169.6],[214.7,155.3],[209.5,141.3],[203.3,127.7],[196.0,114.7],[187.7,102.3],[178.5,90.6],[168.4,79.6],[157.4,69.5],[145.7,60.3],[133.3,52.0],[120.3,44.7],[106.7,38.5],[92.7,33.3],[78.4,29.2],[63.7,26.3],[48.9,24.6],[34.0,24.0]],"c":"ax","w":2.4},{"t":"circle","p":[77.1,31.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[58.0,80.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[50.2,167.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[223.8,174.2,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[156.0,126.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[120.1,120.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[70.5,56.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[51.0,169.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[37.8,163.3,3.2],"c":"force","parte":"d"},{"t":"circle","p":[111.5,42.6,3.2],"c":"force","parte":"d"},{"t":"circle","p":[106.0,192.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[83.1,25.6,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[46.0,96.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[105.7,88.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[98.3,82.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[128.5,90.6,3.2],"c":"force","parte":"d"},{"t":"circle","p":[205.3,103.5,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[61.0,201.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[213.7,121.2,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[70.8,34.3,3.2],"c":"force","parte":"d"},{"t":"circle","p":[144.0,75.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[201.4,159.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[101.8,47.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[59.6,68.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[52.5,82.9,3.2],"c":"force","parte":"d"},{"t":"circle","p":[167.4,33.5,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[194.3,118.3,3.2],"c":"force","parte":"d"},{"t":"circle","p":[71.6,185.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[134.5,117.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[47.6,42.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[130.4,80.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[75.8,167.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[36.3,148.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[84.7,133.6,3.2],"c":"force","parte":"d"},{"t":"circle","p":[105.6,55.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[203.4,180.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[109.3,182.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[160.0,28.8,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[72.3,68.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[91.0,211.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[179.2,149.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[66.3,131.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[78.0,136.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[118.8,134.6,3.2],"c":"force","parte":"d"},{"t":"circle","p":[145.8,159.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[52.1,197.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[54.2,115.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[102.4,60.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[129.9,79.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[220.2,202.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[37.2,187.3,3.2],"c":"force","parte":"d"},{"t":"circle","p":[107.4,105.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[175.3,147.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[217.3,213.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[192.8,174.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[200.3,207.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[217.4,69.7,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[222.2,103.8,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[67.8,29.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[117.9,198.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[149.0,119.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[123.9,184.6,3.2],"c":"force","parte":"d"},{"t":"circle","p":[57.2,103.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[120.0,190.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[117.5,76.2,3.2],"c":"force","parte":"d"},{"t":"circle","p":[169.9,124.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[108.8,145.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[76.8,176.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[118.8,193.4,3.2],"c":"force","parte":"d"},{"t":"circle","p":[171.8,79.4,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[150.2,209.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[103.2,131.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[51.7,30.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[177.6,118.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[168.0,175.9,3.2],"c":"force","parte":"d"},{"t":"circle","p":[77.6,114.1,3.2],"c":"force","parte":"d"},{"t":"circle","p":[175.4,91.0,3.2],"c":"force","parte":"d"},{"t":"circle","p":[35.3,97.5,3.2],"c":"force","parte":"d"},{"t":"circle","p":[206.7,72.8,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[210.2,27.5,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[76.5,157.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[138.0,28.4,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[104.2,35.1,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[195.6,115.9,3.2],"c":"force","parte":"d"},{"t":"circle","p":[152.8,32.2,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[182.8,157.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[194.7,176.8,3.2],"c":"force","parte":"d"},{"t":"circle","p":[104.3,31.9,3.2],"c":"force2","parte":"n"},{"t":"circle","p":[194.9,154.7,3.2],"c":"force","parte":"d"},{"t":"circle","p":[89.2,97.5,3.2],"c":"force","parte":"d"},{"t":"text","p":[250,84],"s":"75 inside","size":16,"c":"force","a":"start","parte":"d"},{"t":"text","p":[250,110],"s":"90 in all","size":16,"c":"force2","a":"start","parte":"n"},{"t":"text","p":[250,142],"s":"4 · 75 / 90 ≈ 3.33","size":16,"c":"accent","a":"start","parte":"q"}]}
---
$$\hat\pi=\parte{q}{4}\cdot\frac{\parte{d}{\text{inside}}}{\parte{n}{n}}$$

[d] $\text{inside}$ : the points with $x^2+y^2\le 1$
[n] $n$ : all the points thrown into the square
[q] $4$ : the quarter circle has area $\tfrac\pi4$
:::

::: legge Variance reduction
If two variables have the same expected value $I$, the one with the smaller variance is better: for the same error the number of draws is proportional to the variance.
:::

For a survey the points are the people, and the difficulty lies in really drawing them at random. The total error has two parts, the random one, which decreases with $n$, and the bias, which remains: $E\big((\hat I-I)^2\big)=\tfrac{\sigma^2}n+b^2$.

| Tail of $P(X>x)$ | Mean | Variance | Examples |
|---|---|---|---|
| like $e^{-x}$ or faster | finite | finite | waits, measurement errors |
| like $x^{-\alpha}$, $\alpha>2$ | finite | finite | some insurance losses |
| like $x^{-\alpha}$, $1<\alpha\le 2$ | finite | infinite | file sizes, cities |
| like $x^{-\alpha}$, $\alpha\le 1$ | infinite | infinite | energy of some earthquakes |

::: approfondimento Literary Digest poll
In 1936 the American magazine *Literary Digest* mailed ten million ballots and received more than two million back. It predicted that Roosevelt would lose the election with $43\%$ of the vote. He took $61\%$. George Gallup, with a sample of about fifty thousand people, had predicted the victory. The magazine's addresses came from telephone directories and car registers, that is from the better-off families, and those who replied were the most discontented. The random error, with two million answers, was three hundredths of a point; the bias, eighteen points. The magazine closed shortly afterwards. The question “how many are they?” always comes after the question “how did they get here?”.
:::

## The proofs {#dimostrazione}

**The error of $\hat\pi$.** Every point is worth $4$ with probability $p=\tfrac\pi4\approx 0.785$ and $0$ otherwise. Mean $\pi$, variance $16\,p(1-p)\approx 2.70$, standard deviation $1.64$. With $n=10\,000$ the standard error is $0.016$. $\square$

**The dimension is absent.** The variance of $\hat I_n$ is $\tfrac{\operatorname{Var}(g(X))}n$, whatever the number of components of $X$. A grid with ten values per variable instead requires $10^d$ points in dimension $d$: with twenty variables, $10^{20}$. $\square$

**The total error.** Let $m=E(\hat I)$ and $b=m-I$. Then $E((\hat I-I)^2)=E((\hat I-m)^2)+2b\,E(\hat I-m)+b^2$, and the middle term is zero. $\square$

## Worked examples {#esempi}

::: esempio Comparison of Monte Carlo estimates
$\pi$ can also be written as $\int_0^1 4\sqrt{1-x^2}\,dx$. Compare the estimate by averaging $4\sqrt{1-U^2}$ with the counting of points.

**The variance of the mean.** $E(16(1-U^2))-\pi^2=16\cdot\tfrac23-\pi^2\approx 0.797$.

**The ratio.** $\tfrac{2.70}{0.797}\approx 3.4$: for the same error less than a third of the draws are enough.

**The reason.** The second method uses the exact height of the curve instead of drawing it at random: every part that we know how to calculate should be taken away from chance.
:::

::: esempio Reserve of an insurance company
A company has $10\,000$ independent policies; each, with probability $0.01$, costs $10\,000$ euros. How much capital covers the losses in $99\%$ of years? And a company with $100$ policies?

**The large one.** Claims: mean $100$, standard deviation $\sqrt{99}\approx 9.95$. At $99\%$: $100+2.33\cdot 9.95\approx 123$, that is $1.23$ million, $123$ euros per policy.

**The small one.** One claim on average. With Poisson of mean $1$, $P(X\le 4)\approx 0.996$: four claims must be covered, $400$ euros per policy.

**The reading.** Risk shared among many costs almost as much as the mean loss. The delicate assumption is independence: a flood hits a thousand houses together.
:::

::: esempio Concentration in a power law
The sizes of the files on a server have $P(X>x)=x^{-1.2}$ for $x\ge 1$, in megabytes. What does a file weigh on average? What part of the space is taken by the files beyond a hundred megabytes?

**The mean.** The density is $1.2\,x^{-2.2}$, and $\int_1^\infty 1.2\,x^{-1.2}dx=\tfrac{1.2}{0.2}=6$ megabytes.

**The large ones.** They are $100^{-1.2}\approx 0.4\%$ of the files, and take up $100^{-0.2}\approx 40\%$ of the space.

**The consequence.** A sample of two hundred files contains less than one of them on average, and almost always underestimates the total space.
:::

The program compares the two ways of estimating $\pi$, each with its own standard error.

```python Two estimates of pi
import random
from math import pi, sqrt

def estimate(f, n):
    v = [f() for _ in range(n)]
    m = sum(v) / n
    s = sqrt(sum((x - m) ** 2 for x in v) / n)
    return m, s / sqrt(n)

count = lambda: 4.0 * (random.random() ** 2 + random.random() ** 2 <= 1)
height = lambda: 4 * sqrt(1 - random.random() ** 2)

random.seed(1)
for n in (100, 10_000, 1_000_000):
    for name, f in (("points", count), ("heights", height)):
        m, e = estimate(f, n)
        print(f"{n:8} {name:7} predicted error {e:.4f}   within 3: {abs(m - pi) < 3 * e}")
>>> uscita
     100 points  predicted error 0.1600   within 3: True
     100 heights predicted error 0.1032   within 3: True
   10000 points  predicted error 0.0164   within 3: True
   10000 heights predicted error 0.0090   within 3: True
 1000000 points  predicted error 0.0016   within 3: True
 1000000 heights predicted error 0.0009   within 3: True
```

At every step the points are multiplied by a hundred and the error is divided by ten, in both methods. The second starts with an advantage and keeps it.

## Common mistakes {#errori}

::: errore Estimate without uncertainty
$\hat\pi=3.16$ alone is unusable. $3.16\pm 0.02$ says that the true value is reasonably close. The standard error costs one line of program.
:::

::: errore Bias and sample size
Ten times more answers from the same wrong list tighten the net around the wrong number.
:::

::: errore Rare event never observed
For a probability of one in a million, a million simulations produce one on average. For an error of $10\%$ we need a hundred million, or a method that forces the event and corrects the weights.
:::

## Exercises {#esercizi}

::: esercizio Number of points for estimating $\pi$ [base]
With the method of points, how many are needed for two standard errors to equal $0.001$?
>>> soluzione
**The condition.** $\tfrac{2\cdot 1.64}{\sqrt n}=0.001$, $\sqrt n=3280$.
---
**The number.** About $1.1\cdot 10^7$.
:::

::: esercizio Area of a lake [base]
The field measures $4$ km²; out of $400$ stones $130$ end up in the water. Estimate the area of the lake and its standard error.
>>> soluzione
**The estimate.** $\hat p=0.325$; area $1.30$ km².
---
**The error.** $4\sqrt{\tfrac{0.325\cdot 0.675}{400}}\approx 0.094$ km².
:::

::: esercizio Trade-off between bias and variance [medio]
Method A has bias $0.03$ and standard deviation per observation $0.5$; method B has no bias and standard deviation $1$. With $n=100$ which has the smaller mean squared error? And with $n=2500$?
>>> soluzione
**With a hundred.** A: $0.0025+0.0009=0.0034$. B: $0.01$. A is better.
---
**With two thousand five hundred.** A: $0.0001+0.0009=0.001$. B: $0.0004$. B is better.
---
**The reading.** A small bias can be worthwhile with few data, and dominates when the data are many.
:::

::: esercizio Moments of a power law [medio]
$P(X>x)=x^{-\alpha}$ for $x\ge 1$. For which $\alpha$ does the mean exist, and what is it? For which does the variance exist? Calculate the mean for $\alpha=1.5$ and $\alpha=3$.
>>> soluzione
**The mean.** $\int_1^\infty\alpha x^{-\alpha}dx=\tfrac{\alpha}{\alpha-1}$ if $\alpha>1$: $3$ and $1.5$.
---
**The variance.** $E(X^2)=\int_1^\infty\alpha x^{1-\alpha}dx$ is finite if $\alpha>2$.
---
**The reading.** With $\alpha=1.5$ the mean exists and samples reach it extremely slowly.
:::

::: esercizio Importance sampling [avanzato]
We want to estimate $p=P(X>10)$ for $X$ exponential with mean $1$, that is $e^{-10}\approx 4.5\cdot 10^{-5}$. Instead of drawing $X$, we draw $Y$ exponential with mean $10$ and average $w(Y)=\dfrac{e^{-Y}}{\frac1{10}e^{-Y/10}}$ when $Y>10$, zero otherwise. Why is the expected value $p$? How many useful draws do we get out of a thousand?
>>> soluzione
**The expected value.** $\int_{10}^\infty w(y)\,\tfrac1{10}e^{-y/10}dy=\int_{10}^\infty e^{-y}dy=p$: the weight corrects the wrong density.
---
**The useful draws.** $P(Y>10)=e^{-1}\approx 0.37$: about $370$ out of a thousand, against $0.045$ with the direct method.
---
**The error.** $E(w^2)=\int_{10}^\infty 10\,e^{-2y+y/10}dy=\tfrac{10}{1.9}e^{-19}\approx 2.9\cdot 10^{-8}$. With a thousand draws the standard error is about $5.2\cdot 10^{-6}$, about one ninth of the value sought.
---
**The name.** This is importance sampling. The direct method would need about $1.7$ million draws for the same precision.
:::

## Did you get it? {#domande}

::: domanda Monte Carlo in high dimension
Why in twenty dimensions does the Monte Carlo method beat a regular grid?
( ) Its error decreases faster with $n$. | It always goes like $\tfrac1{\sqrt n}$, which in one dimension is slow.
(x) Its error ignores the dimension, while the points of a grid grow like $10^{20}$. | The variance depends on $g$, regardless of the number of variables.
( ) It is always exact. | It gives an estimate with a random error.
:::

::: domanda Large voluntary sample
A website collects three million voluntary answers. Is the result reliable?
( ) Yes: with three million the error is tiny. | It is the random error that is tiny; the bias stays whole.
( ) Yes, if the website is serious. | The seriousness of the site leaves the selection of those who answer intact.
(x) It describes those who visit the site and choose to answer. | For the whole country we need a sample drawn at random.
:::

::: domanda Unstable mean and heavy tails
After a thousand observations the mean of the losses is stable; the thousand and first doubles it. What does this suggest?
(x) A heavy tail: the mean is dominated by a few huge cases. | The single observation is worth as much as the other thousand together.
( ) A transcription error, to be removed. | It should be checked, and in these phenomena such values are expected.
( ) Nothing: the next one will compensate. | Future observations ignore past ones.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A calculation written as an expected value is estimated with a mean, and the mean brings its own error with it.
- The error goes like $\tfrac{\sigma}{\sqrt n}$ in every dimension: it pays to reduce $\sigma$.
- Bias ignores the number of data.
- With heavy tails the mean can be extremely slow, or have no limit.
:::

**Before this lesson**: [Sample size](unit:teoremi-limite-3); [Transformation and generation of variables](unit:variabili-continue-3).

**After this lesson**: [Surprise and entropy](unit:entropia-e-informazione-1).

**Further reading**: A. B. Owen, *Monte Carlo Theory, Methods and Examples*, the first two chapters; D. Freedman, R. Pisani and R. Purves, *Statistics*, the chapter on sample surveys.
