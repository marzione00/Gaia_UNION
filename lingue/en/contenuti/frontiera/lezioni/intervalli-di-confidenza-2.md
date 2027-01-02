---
unit: intervalli-di-confidenza-2
titolo: Student's t distribution
sottotitolo: When the width of the net must be guessed too
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Coverage with an estimated deviation
For the journey of the eight mornings the formula asks for $\sigma$, the true standard deviation, and nobody knows it. It comes naturally to put in that of the sample, $s=3.1$ minutes, and keep the multiplier $1.96$. With only four data, however, a net built this way catches the post $85$ times out of a hundred, instead of $95$. Where are the other ten lost?
:::

In the sample the mean is uncertain, and the standard deviation is uncertain too. When by chance the four data are close to one another, $s$ is small, the net comes out narrow, and the mean may be far away. We need a larger multiplier, which takes the second doubt into account.

## The idea in words {#idea}

::: idea A rubber ruler
With $\sigma$ known we measure the distance between $\bar x$ and $\mu$ with a rigid ruler. With $s$ in its place the ruler is made of rubber: sometimes it shortens, and the same distance looks enormous. Distances measured this way have a law with heavier tails than the bell. The more data we have, the stiffer the rubber becomes.
:::

In the same way a tailor who takes measurements with a new tape each time, slightly longer or shorter, leaves a margin of cloth. The margin depends on how much he trusts the tape.

The analogy has two limits.

- The tailor could check the tape against a standard metre. Here the tape and the thing measured come from the same data.
- The error of the tape and that of the measurement could be related. For bell-shaped data $\bar x$ and $s$ are independent, and it is this stroke of luck that makes the calculation simple.

## The guided experiment {#esperimento}

::: previsione Multiplier for small samples
With four data, to get the $95\%$ back, which multiplier must take the place of $1.96$?
( ) About $2.0$: the difference is a detail.
(x) About $3.2$.
( ) About $12.7$.
( ) It depends on $\sigma$.
>>> esito
The multiplier is $3.18$, more than one and a half times that of the bell. With only two data it would be $12.7$; with twenty $2.09$; with a hundred $1.98$. It depends only on the number of data: the true standard deviation has vanished from the calculation, and that is precisely what makes it usable.
:::

::: laboratorio intervalli
{"vista":"reti","scelte":[{"nome":"Four data, multiplier 1.96","n":4,"moltiplicatore":"campana","forma":"campana"},{"nome":"Four data, Student","n":4,"moltiplicatore":"student","forma":"campana"},{"nome":"Ten very skewed data, Student","n":10,"moltiplicatore":"student","forma":"storta"}],"livello":0.95}
---
Throw the nets of the first example and count the failures, then those of the second. In the first look at the nets that miss: are they usually wide or narrow? The third example uses very asymmetric data: on which side do the nets fail?
:::

The nets that miss are almost always narrow: samples with data close together, which give an impression of precision. With very skewed data not even Student keeps the promise in full: with ten data it succeeds $90$ times out of a hundred, with thirty $93$, with a hundred $94$.

## The formalism {#formalismo}

::: definizione Student's t distribution
If $X_1,\dots,X_n$ are normal, the quantity $T=\dfrac{\bar X-\mu}{s/\sqrt n}$ has a law that depends only on $n$. It is called **Student's law** with $n-1$ **degrees of freedom**. It is symmetric, has heavier tails than the bell and merges with it as $n$ grows.
:::

The degrees of freedom count the deviations that are really free: the $n$ deviations from the mean add up to zero, so knowing $n-1$ of them the last is forced. $T$ is a pivot, and isolating $\mu$ we obtain

$$\bar x\pm t_{n-1}\,\frac s{\sqrt n}.$$

::: lettura How much is left outside 1.96
{"w":430,"h":204,"items":[{"t":"line","p":[5,172,425,172],"c":"muted","w":1.6},{"t":"poly","pts":[[5,172],[5.0,170.4],[8.2,170.3],[11.4,170.2],[14.6,170.1],[17.8,170.0],[21.0,169.9],[24.2,169.8],[27.3,169.6],[30.5,169.5],[33.7,169.3],[36.9,169.1],[40.1,169.0],[43.3,168.8],[46.5,168.6],[49.7,168.3],[52.9,168.1],[56.1,167.8],[59.3,167.5],[62.5,167.2],[65.6,166.9],[68.8,166.5],[72.0,166.1],[75.2,165.7],[78.4,165.2],[81.6,164.7],[84.8,164.1],[88.0,163.5],[91.2,162.8],[94.4,162.1],[97.6,161.3],[100.8,160.4],[104.0,159.4],[107.1,158.3],[110.3,157.2],[113.5,155.9],[116.7,154.5],[119.9,153.0],[123.1,151.3],[126.3,149.4],[129.5,147.4],[132.7,145.1],[132.7,172]],"close":true,"fill":true,"c":"force2","parte":"o"},{"t":"poly","pts":[[297.3,172],[297.3,145.1],[300.5,147.4],[303.7,149.4],[306.9,151.3],[310.1,153.0],[313.3,154.5],[316.5,155.9],[319.7,157.2],[322.9,158.3],[326.0,159.4],[329.2,160.4],[332.4,161.3],[335.6,162.1],[338.8,162.8],[342.0,163.5],[345.2,164.1],[348.4,164.7],[351.6,165.2],[354.8,165.7],[358.0,166.1],[361.2,166.5],[364.4,166.9],[367.5,167.2],[370.7,167.5],[373.9,167.8],[377.1,168.1],[380.3,168.3],[383.5,168.6],[386.7,168.8],[389.9,169.0],[393.1,169.1],[396.3,169.3],[399.5,169.5],[402.7,169.6],[405.8,169.8],[409.0,169.9],[412.2,170.0],[415.4,170.1],[418.6,170.2],[421.8,170.3],[425.0,170.4],[425,172]],"close":true,"fill":true,"c":"force2","parte":"o"},{"t":"poly","pts":[[21.8,172.0],[28.2,172.0],[34.7,172.0],[41.1,172.0],[47.6,171.9],[54.0,171.9],[60.4,171.8],[66.9,171.7],[73.3,171.5],[79.8,171.2],[86.2,170.6],[92.6,169.8],[99.1,168.6],[105.5,166.9],[112.0,164.5],[118.4,161.2],[124.8,156.9],[131.3,151.2],[137.7,144.1],[144.2,135.4],[150.6,125.2],[157.0,113.5],[163.5,100.6],[169.9,86.8],[176.4,72.7],[182.8,59.0],[189.2,46.4],[195.7,35.6],[202.1,27.4],[208.6,22.2],[215.0,20.4],[221.4,22.2],[227.9,27.4],[234.3,35.6],[240.8,46.4],[247.2,59.0],[253.6,72.7],[260.1,86.8],[266.5,100.6],[273.0,113.5],[279.4,125.2],[285.8,135.4],[292.3,144.1],[298.7,151.2],[305.2,156.9],[311.6,161.2],[318.0,164.5],[324.5,166.9],[330.9,168.6],[337.4,169.8],[343.8,170.6],[350.2,171.2],[356.7,171.5],[363.1,171.7],[369.6,171.8],[376.0,171.9],[382.4,171.9],[388.9,172.0],[395.3,172.0],[401.8,172.0],[408.2,172.0]],"c":"force","w":2.6,"parte":"c"},{"t":"poly","pts":[[5.0,170.4],[12.0,170.2],[19.0,170.0],[26.0,169.7],[33.0,169.3],[40.0,169.0],[47.0,168.5],[54.0,168.0],[61.0,167.4],[68.0,166.6],[75.0,165.7],[82.0,164.6],[89.0,163.3],[96.0,161.7],[103.0,159.7],[110.0,157.3],[117.0,154.4],[124.0,150.8],[131.0,146.3],[138.0,140.9],[145.0,134.3],[152.0,126.4],[159.0,116.9],[166.0,105.9],[173.0,93.4],[180.0,79.9],[187.0,66.0],[194.0,53.0],[201.0,42.1],[208.0,34.9],[215.0,32.3],[222.0,34.9],[229.0,42.1],[236.0,53.0],[243.0,66.0],[250.0,79.9],[257.0,93.4],[264.0,105.9],[271.0,116.9],[278.0,126.4],[285.0,134.3],[292.0,140.9],[299.0,146.3],[306.0,150.8],[313.0,154.4],[320.0,157.3],[327.0,159.7],[334.0,161.7],[341.0,163.3],[348.0,164.6],[355.0,165.7],[362.0,166.6],[369.0,167.4],[376.0,168.0],[383.0,168.5],[390.0,169.0],[397.0,169.3],[404.0,169.7],[411.0,170.0],[418.0,170.2],[425.0,170.4]],"c":"force2","w":2.8,"parte":"s"},{"t":"line","p":[132.7,96,132.7,172],"c":"accent","w":2,"dash":true,"parte":"z"},{"t":"text","p":[132.7,192],"s":"−1.96","size":15,"c":"accent","parte":"z"},{"t":"line","p":[297.3,96,297.3,172],"c":"accent","w":2,"dash":true,"parte":"z"},{"t":"text","p":[297.3,192],"s":"1.96","size":15,"c":"accent","parte":"z"},{"t":"text","p":[254.9,34],"s":"bell","size":16,"c":"force","a":"start","parte":"c"},{"t":"text","p":[307.4,92],"s":"Student, n = 4","size":16,"c":"force2","a":"start","parte":"s"},{"t":"text","p":[378.8,136],"s":"7%","size":16,"c":"force2","parte":"o"},{"t":"text","p":[51.2,136],"s":"7%","size":16,"c":"force2","parte":"o"}]}
---
$$P\Big(|\parte{s}{T}|>\parte{z}{1.96}\Big)\approx\parte{o}{0.145}\qquad P\Big(|\parte{c}{Z}|>\parte{z}{1.96}\Big)=0.05$$

[c] $Z=\tfrac{\bar X-\mu}{\sigma/\sqrt n}$ : the distance measured with the true standard deviation
[s] $T=\tfrac{\bar X-\mu}{s/\sqrt n}$ : the distance measured with that of the sample, three degrees of freedom
[z] $1.96$ : the right multiplier for the bell
[o] $\text{tails}$ : the samples lost using $1.96$ with four data, $7\%$ on each side
:::

| Data $n$ | $t_{n-1}$ at $95\%$ | Success using $1.96$ |
|---|---|---|
| $2$ | $12.71$ | $70\%$ |
| $4$ | $3.18$ | $86\%$ |
| $8$ | $2.36$ | $91\%$ |
| $20$ | $2.09$ | $94\%$ |
| $100$ | $1.98$ | $95\%$ |

With the same data two more questions are answered.

::: definizione Intervals for the standard deviation and for prediction
For normal data $\dfrac{(n-1)s^2}{\sigma^2}$ follows the **chi-square** law with $n-1$ degrees of freedom: isolating $\sigma$ we have an interval for the standard deviation. A new observation falls with probability $95\%$ in $\bar x\pm t_{n-1}\,s\sqrt{1+\tfrac1n}$, the **prediction interval**.
:::

For the journey: the mean duration lies between $28.4$ and $33.6$ minutes, tomorrow's journey between $23.2$ and $38.8$. Whoever must catch a train looks at the second.

::: approfondimento William Gosset and the $t$ distribution
William Gosset worked for Guinness in Dublin and had to judge barley and malt from very few trials, because each cost a harvest. The methods of the time were designed for hundreds of data. In $1908$ he published the law that bears his pseudonym: the company allowed employees to publish only under another name, and he chose “Student”. He found the formula partly by intuition, and checked it by shuffling by hand three thousand cards with the measurements of as many prisoners, divided into groups of four. It was one of the first simulations in statistics. The complete proof came a few years later, from Fisher.
:::

## The proofs {#dimostrazione}

**Mean and deviations are independent.** We rotate the axes in the space of the $n$ data so that the first points in the direction $(1,1,\dots,1)$. For normal data of equal variance the law is symmetric under rotation, so the new coordinates are still normal and independent. The first is $\sqrt n\,\bar X$. The other $n-1$ describe the deviations, and the sum of their squares is $(n-1)s^2$. Hence the independence of $\bar X$ and $s$, and the chi-square law with $n-1$ degrees. $\square$

**The true standard deviation cancels.** Dividing above and below by $\sigma$,

$$T=\frac{(\bar X-\mu)/(\sigma/\sqrt n)}{s/\sigma}=\frac Z{\sqrt{V/g}},\qquad g=n-1,$$

with $Z$ standard normal and $V$ chi-square with $g$ degrees, independent: nothing depends on $\mu$ or on $\sigma$. $\square$

**The density.** With $V=v$ fixed, $T$ is normal with standard deviation $\sqrt{g/v}$. Averaging over $v$ we integrate $\int_0^\infty v^{\frac{g+1}2-1}e^{-\frac v2\left(1+\frac{t^2}g\right)}dv$, which is proportional to $\left(1+\tfrac{t^2}g\right)^{-\frac{g+1}2}$. The tails fall like a power, whereas those of the bell fall like $e^{-t^2/2}$. $\square$

## Worked examples {#esempi}

::: esempio Interval for paired differences
One of Gosset's two examples: ten patients try two sleeping substances. The extra hours of sleep of the second compared with the first are $1.2;\ 2.4;\ 1.3;\ 1.3;\ 0;\ 1.0;\ 1.8;\ 0.8;\ 4.6;\ 1.4$. What is the mean advantage?

**The summaries.** $\bar x=1.58$, $s=1.23$, standard error $\tfrac{1.23}{\sqrt{10}}\approx 0.389$.

**The interval.** With nine degrees $t=2.26$: $1.58\pm 0.88$, from $0.70$ to $2.46$ hours.

**The next patient.** $1.58\pm 2.26\cdot 1.23\cdot\sqrt{1.1}$: from $-1.3$ to $4.5$ hours. On average there is an advantage; for a single person it may be missing.
:::

::: esempio Interval for the standard deviation
For the same ten data find the interval at $95\%$ for $\sigma$. The quantiles of the chi-square law with nine degrees are $2.70$ and $19.02$.

**The pivot.** $2.70\le\tfrac{9\,s^2}{\sigma^2}\le 19.02$, with $9s^2\approx 13.6$.

**The interval.** $\sigma$ lies between $\sqrt{\tfrac{13.6}{19.02}}\approx 0.85$ and $\sqrt{\tfrac{13.6}{2.70}}\approx 2.25$ hours.

**The reading.** With ten data the standard deviation is known to within a factor of almost three. It is this ignorance that Student puts into the calculation. The interval is also asymmetric, and for data far from the bell it is much less reliable than that for the mean.
:::

The program repeats Gosset's experiment with forty thousand groups of four, and compares the two multipliers.

```python Gosset's experiment
import random
from math import sqrt
from statistics import mean, stdev

random.seed(6)
groups, n = 40000, 4
distances, narrow = [], 0
for _ in range(groups):
    v = [random.gauss(0, 1) for _ in range(n)]
    s = stdev(v)
    t = abs(mean(v)) / (s / sqrt(n))
    distances.append(t)
    narrow += t > 1.96 and s < 1
for q in (1.96, 3.182):
    caught = sum(t <= q for t in distances)
    print(q, f"{caught / groups:.3f}")
missed = sum(t > 1.96 for t in distances)
print("among the missed, with small s", f"{narrow / missed:.2f}")
>>> uscita
1.96 0.857
3.182 0.951
among the missed, with small s 0.95
```

The last line confirms what we see in the laboratory: almost all the nets that miss the target come from samples with a standard deviation smaller than the true one.

## Common mistakes {#errori}

::: errore Normal quantile with few data
The number holds for $\sigma$ known or for large samples. With six data the multiplier is $2.57$, and the difference changes the conclusions.
:::

::: errore Standard error confused with standard deviation
$s$ describes how much the single data vary and stays about the same when $n$ grows. $\tfrac s{\sqrt n}$ describes how uncertain the mean is and decreases. A chart with error bars must say which of the two it shows.
:::

::: errore Precision of the mean extended to the individual
“With this treatment you sleep $0.7$ to $2.5$ hours more” holds for the mean of many patients. For a single one we need the prediction interval, here more than three times wider.
:::

## Exercises {#esercizi}

::: esercizio $t$ interval for five measurements [base]
The measurements are $12,15,11,14,13$. Calculate mean, standard deviation and interval at $95\%$ for the mean, with $t_4=2.776$.
>>> soluzione
**The summaries.** $\bar x=13$; squared deviations $1,4,4,1,0$, sum $10$; $s=\sqrt{2.5}\approx 1.58$.
---
**The interval.** $\tfrac{1.58}{\sqrt5}\approx 0.707$ and $2.776\cdot 0.707\approx 1.96$: from $11.04$ to $14.96$.
:::

::: esercizio Choice among three intervals [base]
For each situation choose between interval for the mean, for the standard deviation and for prediction: (a) guaranteeing the duration of the next battery; (b) comparing the mean duration of two brands; (c) deciding whether a machine has become less regular.
>>> soluzione
**The next battery.** Prediction: it concerns a single item.
---
**The two brands.** Mean, or rather the difference of two means, as in the next lesson.
---
**The regularity.** Standard deviation: the mean may have stayed the same.
:::

::: esercizio Interval for the deviation of five measurements [medio]
For the data of the first exercise build the interval at $95\%$ for $\sigma$. The quantiles of the chi-square with four degrees are $0.484$ and $11.14$. Comment on the width.
>>> soluzione
**The pivot.** $4s^2=10$, so $\tfrac{10}{11.14}\le\sigma^2\le\tfrac{10}{0.484}$.
---
**The interval.** From $0.95$ to $4.55$.
---
**The comment.** A factor of almost five between the ends. Five data say little about the spread, and that little depends on the hypothesis that they are normal.
:::

::: esercizio Reduction of the width with one more datum [medio]
With $n=3$ the multiplier is $4.30$, with $n=4$ it is $3.18$. For the same $s$, by how much does the interval shorten when the fourth datum is added? And going from $30$ to $31$, with $2.045$ and $2.042$?
>>> soluzione
**From three to four.** $\tfrac{4.30}{\sqrt3}\approx 2.48$ and $\tfrac{3.18}2=1.59$: $36\%$ less.
---
**From thirty to thirty-one.** $0.3734$ and $0.3668$: less than $2\%$.
---
**The reading.** At the beginning every datum is worth a great deal, because it helps twice: it sharpens the mean and stiffens the ruler.
:::

::: esercizio $t$ distribution with two data [avanzato]
With $n=2$ show that $T=\dfrac{X_1+X_2-2\mu}{|X_1-X_2|}$. Knowing that $\tfrac{X_1+X_2-2\mu}{X_1-X_2}$ is the ratio of two independent normals of equal variance, that is the tangent of a uniform angle, recover the multiplier $12.7$.
>>> soluzione
**The formula.** $\bar X-\mu=\tfrac{X_1+X_2-2\mu}2$ and $s=\tfrac{|X_1-X_2|}{\sqrt2}$, so $\tfrac s{\sqrt2}=\tfrac{|X_1-X_2|}2$. The ratio is the one written.
---
**The angle.** With $T=\tan\Theta$ and $\Theta$ uniform between $-\tfrac\pi2$ and $\tfrac\pi2$, $P(|T|\le t)=\tfrac2\pi\arctan t$.
---
**The multiplier.** $\tfrac2\pi\arctan t=0.95$ gives $t=\tan(85.5°)\approx 12.7$. With two bell-shaped data the net exists, and it is extremely long.
:::

## Did you get it? {#domande}

::: domanda Origin of the heavy tails
Why does $T$ take far values more often than $Z$?
( ) Because the data are asymmetric. | The law holds for bell-shaped, symmetric data.
(x) Because $s$ is sometimes very small by chance, and it is in the denominator. | A ruler that shortens makes the same distance look large.
( ) Because the mean of few data is more uncertain. | $\sqrt n$, the same in both, already accounts for this.
:::

::: domanda Meaning of error bars
A chart shows two groups with error bars of length $s$. In the next version the bars have length $\tfrac s{\sqrt n}$, with $n=100$. What has changed?
( ) Nothing: they are two ways of saying the same thing. | One describes the individuals, the other the mean.
(x) The question they answer: first the variety of the individuals, then the uncertainty of the mean. | The bars are ten times shorter without any new datum.
( ) The data have become more precise. | They are the same data.
:::

::: domanda $t$ interval with skewed data
With $12$ incomes, very asymmetric, a Student interval at $95\%$ is calculated. What should we expect?
( ) A meaningless interval. | It remains a useful approximation, with a slightly weakened promise.
( ) Exactly $95\%$: Student always holds. | The proof uses normal data.
(x) A success rate somewhat below $95\%$, to be improved with more data or by switching to logarithms. | The central limit theorem helps, and twelve skewed data are few.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Replacing $\sigma$ with $s$ adds a second doubt, and the multiplier grows.
- Student's law depends only on the degrees of freedom, $n-1$.
- With the same data we also estimate the standard deviation, with the chi-square, and the next value.
- The interval for the mean narrows with the data; the prediction interval stops at the variety of the individuals.
:::

**Before this lesson**: [Meaning of a confidence interval](unit:intervalli-di-confidenza-1).

**After this lesson**: [Proportions, differences, resampling](unit:intervalli-di-confidenza-3).

**Further reading**: Student, “The Probable Error of a Mean”, *Biometrika*, 1908; S. T. Ziliak, “Retrospectives: Guinnessometrics”, *Journal of Economic Perspectives*, 2008.
