---
unit: regressione-1
titolo: Simple linear regression
sottotitolo: How uncertain a slope is, and how far we can predict
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Prediction of an eruption
The geyser Old Faithful has just finished erupting. The eruption lasted two minutes, and a visitor asks when the next will be. Forty pairs of data show that after a long eruption the wait is longer. [Least squares](unit:ortogonalita-e-minimi-quadrati-4) give the best line: wait $=33.2+11.0\times$ length. With another forty eruptions the line would have been slightly different. By how much?
:::

The least squares line is an estimate, like a mean. It has a standard error on the slope, one on the height, and two different questions to answer: how long the wait is **on average** after two minutes of eruption, and how long it will be **this time**.

## The idea in words {#idea}

::: idea A plank on two supports
Think of a plank resting on the data, swaying a little because every support is uncertain. In the middle, where the data hold it on both sides, it moves little. At the ends the movement is amplified. If the supports are close together the plank wobbles a lot; if they are far apart it stays still.
:::

Hence the three things that make a slope secure: data little spread around the line, many data, and above all well-spaced values of $x$.

The analogy has two limits.

- The plank is straight by construction. The phenomenon might be curved, and no standard error says so.
- A still plank holds whoever walks on it. A very secure line may still leave the single data far from it.

## The guided experiment {#esperimento}

::: previsione Band for the mean and prediction band
Around the geyser line two bands at $95\%$ are drawn: one for the mean wait after eruptions of three minutes, one for the wait of a single time. How wide are they?
( ) They are the same band.
(x) The first about $\pm 2$ minutes, the second about $\pm 11$.
( ) The first about $\pm 11$, the second about $\pm 2$.
( ) Both about $\pm 5$, the standard deviation of the residuals.
>>> esito
Forty data fix the mean well: $66.3\pm 1.8$ minutes. The single wait also has its own variety, with standard deviation $5.4$ minutes, which no number of observations can remove: $66.3\pm 11.1$. The visitor is interested in the second.
:::

::: laboratorio regressione
{"vista":"fasce","coppie":[[3.6,79],[1.8,54],[3.33,74],[2.28,62],[4.53,85],[2.88,55],[4.7,88],[3.6,85],[1.95,51],[4.35,85],[1.83,54],[3.92,84],[4.2,78],[1.75,47],[4.7,83],[2.17,52],[1.75,62],[4.8,84],[1.6,52],[4.25,79],[1.8,51],[1.75,47],[3.45,78],[3.07,69],[4.53,74],[3.6,83],[1.97,55],[4.08,76],[3.85,78],[4.43,79],[4.3,73],[4.47,77],[3.37,66],[4.03,80],[3.83,74],[2.02,52],[1.87,48],[4.83,80],[1.83,59],[4.78,90]],"nomi":["length (min)","wait (min)"],"guarda":2}
---
Move the point at which you look. Where is the narrow band thinnest? Count how many data fall outside the wide band: how many do you expect out of forty? Then take the point outside the data and watch what grows.
:::

The narrow band has a thin waist above the mean of the lengths, $3.3$ minutes, and opens at the sides, like the plank. The wide band is almost parallel to the line, because the variety of the individuals dominates everything else. Out of forty eruptions we expect two to fall outside the wide band; here only one does, that of $3.6$ minutes followed by a wait of $85$. A band containing all the data would be as suspicious as one leaving ten outside: the first exaggerates the doubt, the second hides it.

## The formalism {#formalismo}

::: definizione Simple linear model
$y_i=\beta_0+\beta_1x_i+\varepsilon_i$, with independent deviations $\varepsilon_i$, of mean zero and equal standard deviation $\sigma$. For the intervals we also suppose that they are normal. $\beta_0$, $\beta_1$ and $\sigma$ are unknown; $b_0$, $b_1$ and $s$ estimate them, with

$$b_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{S_{xx}},\qquad s^2=\frac{\sum e_i^2}{n-2},\qquad S_{xx}=\sum(x_i-\bar x)^2.$$
:::

We divide by $n-2$ because the line has already used the data twice, for the slope and for the height. The standard error of the slope is

$$\operatorname{es}(b_1)=\frac s{\sqrt{S_{xx}}},\qquad b_1\pm t_{n-2}\operatorname{es}(b_1).$$

::: lettura Two bands around a line
{"w":430,"h":260,"items":[{"t":"line","p":[70,212,416,212],"c":"muted","w":1.6},{"t":"line","p":[76,24,76,216],"c":"muted","w":1.6},{"t":"poly","pts":[[80.8,223.1],[86.3,221.0],[91.7,219.0],[97.2,216.9],[102.6,214.9],[108.1,212.9],[113.6,210.8],[119.0,208.8],[124.5,206.8],[129.9,204.7],[135.4,202.7],[140.9,200.7],[146.3,198.7],[151.8,196.6],[157.2,194.6],[162.7,192.6],[168.2,190.6],[173.6,188.6],[179.1,186.6],[184.5,184.6],[190.0,182.6],[195.5,180.6],[200.9,178.6],[206.4,176.6],[211.8,174.6],[217.3,172.6],[222.8,170.6],[228.2,168.6],[233.7,166.6],[239.1,164.7],[244.6,162.7],[250.1,160.7],[255.5,158.7],[261.0,156.8],[266.4,154.8],[271.9,152.8],[277.4,150.9],[282.8,148.9],[288.3,146.9],[293.7,145.0],[299.2,143.0],[304.7,141.1],[310.1,139.1],[315.6,137.2],[321.0,135.2],[326.5,133.3],[332.0,131.4],[337.4,129.4],[342.9,127.5],[348.3,125.5],[353.8,123.6],[359.3,121.7],[364.7,119.8],[370.2,117.8],[375.6,115.9],[381.1,114.0],[386.6,112.1],[392.0,110.2],[397.5,108.3],[402.9,106.4],[408.4,104.4]],"c":"force2","w":2.4,"parte":"d"},{"t":"poly","pts":[[80.8,159.6],[86.3,157.7],[91.7,155.8],[97.2,153.9],[102.6,152.0],[108.1,150.1],[113.6,148.2],[119.0,146.3],[124.5,144.4],[129.9,142.4],[135.4,140.5],[140.9,138.6],[146.3,136.7],[151.8,134.8],[157.2,132.8],[162.7,130.9],[168.2,129.0],[173.6,127.0],[179.1,125.1],[184.5,123.2],[190.0,121.2],[195.5,119.3],[200.9,117.3],[206.4,115.4],[211.8,113.4],[217.3,111.5],[222.8,109.5],[228.2,107.6],[233.7,105.6],[239.1,103.7],[244.6,101.7],[250.1,99.7],[255.5,97.8],[261.0,95.8],[266.4,93.8],[271.9,91.8],[277.4,89.8],[282.8,87.9],[288.3,85.9],[293.7,83.9],[299.2,81.9],[304.7,79.9],[310.1,77.9],[315.6,75.9],[321.0,73.9],[326.5,71.9],[332.0,69.9],[337.4,67.9],[342.9,65.9],[348.3,63.9],[353.8,61.9],[359.3,59.9],[364.7,57.8],[370.2,55.8],[375.6,53.8],[381.1,51.8],[386.6,49.8],[392.0,47.7],[397.5,45.7],[402.9,43.7],[408.4,41.6]],"c":"force2","w":2.4,"parte":"d"},{"t":"poly","pts":[[80.8,201.3],[86.3,199.1],[91.7,196.9],[97.2,194.7],[102.6,192.5],[108.1,190.3],[113.6,188.1],[119.0,185.9],[124.5,183.7],[129.9,181.5],[135.4,179.3],[140.9,177.1],[146.3,175.0],[151.8,172.8],[157.2,170.6],[162.7,168.5],[168.2,166.3],[173.6,164.1],[179.1,162.0],[184.5,159.8],[190.0,157.7],[195.5,155.6],[200.9,153.5],[206.4,151.4],[211.8,149.3],[217.3,147.2],[222.8,145.1],[228.2,143.1],[233.7,141.0],[239.1,139.0],[244.6,137.0],[250.1,135.0],[255.5,133.0],[261.0,131.0],[266.4,129.1],[271.9,127.1],[277.4,125.2],[282.8,123.3],[288.3,121.4],[293.7,119.5],[299.2,117.7],[304.7,115.8],[310.1,114.0],[315.6,112.1],[321.0,110.3],[326.5,108.5],[332.0,106.7],[337.4,104.9],[342.9,103.1],[348.3,101.3],[353.8,99.5],[359.3,97.8],[364.7,96.0],[370.2,94.2],[375.6,92.5],[381.1,90.7],[386.6,89.0],[392.0,87.2],[397.5,85.5],[402.9,83.7],[408.4,82.0]],"c":"force3","w":2.4,"parte":"m"},{"t":"poly","pts":[[80.8,181.3],[86.3,179.6],[91.7,177.8],[97.2,176.1],[102.6,174.4],[108.1,172.6],[113.6,170.9],[119.0,169.1],[124.5,167.4],[129.9,165.6],[135.4,163.9],[140.9,162.1],[146.3,160.4],[151.8,158.6],[157.2,156.8],[162.7,155.1],[168.2,153.3],[173.6,151.5],[179.1,149.7],[184.5,147.9],[190.0,146.1],[195.5,144.3],[200.9,142.4],[206.4,140.6],[211.8,138.7],[217.3,136.9],[222.8,135.0],[228.2,133.1],[233.7,131.2],[239.1,129.3],[244.6,127.4],[250.1,125.4],[255.5,123.5],[261.0,121.5],[266.4,119.5],[271.9,117.5],[277.4,115.5],[282.8,113.4],[288.3,111.4],[293.7,109.3],[299.2,107.3],[304.7,105.2],[310.1,103.1],[315.6,101.0],[321.0,98.8],[326.5,96.7],[332.0,94.6],[337.4,92.4],[342.9,90.3],[348.3,88.1],[353.8,86.0],[359.3,83.8],[364.7,81.6],[370.2,79.4],[375.6,77.3],[381.1,75.1],[386.6,72.9],[392.0,70.7],[397.5,68.5],[402.9,66.3],[408.4,64.1]],"c":"force3","w":2.4,"parte":"m"},{"t":"poly","pts":[[80.8,191.3],[86.3,189.4],[91.7,187.4],[97.2,185.4],[102.6,183.4],[108.1,181.5],[113.6,179.5],[119.0,177.5],[124.5,175.6],[129.9,173.6],[135.4,171.6],[140.9,169.6],[146.3,167.7],[151.8,165.7],[157.2,163.7],[162.7,161.8],[168.2,159.8],[173.6,157.8],[179.1,155.8],[184.5,153.9],[190.0,151.9],[195.5,149.9],[200.9,148.0],[206.4,146.0],[211.8,144.0],[217.3,142.0],[222.8,140.1],[228.2,138.1],[233.7,136.1],[239.1,134.2],[244.6,132.2],[250.1,130.2],[255.5,128.2],[261.0,126.3],[266.4,124.3],[271.9,122.3],[277.4,120.4],[282.8,118.4],[288.3,116.4],[293.7,114.4],[299.2,112.5],[304.7,110.5],[310.1,108.5],[315.6,106.5],[321.0,104.6],[326.5,102.6],[332.0,100.6],[337.4,98.7],[342.9,96.7],[348.3,94.7],[353.8,92.7],[359.3,90.8],[364.7,88.8],[370.2,86.8],[375.6,84.9],[381.1,82.9],[386.6,80.9],[392.0,78.9],[397.5,77.0],[402.9,75.0],[408.4,73.0]],"c":"text","w":2.4,"parte":"r"},{"t":"circle","p":[282.4,101.8,4],"c":"force","parte":"p"},{"t":"circle","p":[131.2,170.5,4],"c":"force","parte":"p"},{"t":"circle","p":[259.7,115.5,4],"c":"force","parte":"p"},{"t":"circle","p":[171.5,148.5,4],"c":"force","parte":"p"},{"t":"circle","p":[360.5,85.2,4],"c":"force","parte":"p"},{"t":"circle","p":[221.9,167.8,4],"c":"force","parte":"p"},{"t":"circle","p":[374.8,77.0,4],"c":"force","parte":"p"},{"t":"circle","p":[143.8,178.8,4],"c":"force","parte":"p"},{"t":"circle","p":[345.4,85.2,4],"c":"force","parte":"p"},{"t":"circle","p":[127.0,189.8,4],"c":"force","parte":"p"},{"t":"circle","p":[269.8,104.5,4],"c":"force","parte":"p"},{"t":"circle","p":[383.2,88.0,4],"c":"force","parte":"p"},{"t":"circle","p":[162.3,176.0,4],"c":"force","parte":"p"},{"t":"circle","p":[322.7,110.0,4],"c":"force","parte":"p"},{"t":"circle","p":[114.4,176.0,4],"c":"force","parte":"p"},{"t":"circle","p":[337.0,101.8,4],"c":"force","parte":"p"},{"t":"circle","p":[237.9,129.2,4],"c":"force","parte":"p"},{"t":"circle","p":[133.7,156.8,4],"c":"force","parte":"p"},{"t":"text","p":[148,230],"s":"2","size":13.5,"c":"muted"},{"t":"text","p":[232,230],"s":"3","size":13.5,"c":"muted"},{"t":"text","p":[316,230],"s":"4","size":13.5,"c":"muted"},{"t":"text","p":[400,230],"s":"5","size":13.5,"c":"muted"},{"t":"text","p":[68,186.5],"s":"50","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[68,131.5],"s":"70","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[68,76.5],"s":"90","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[244,250],"s":"length of the eruption, minutes","size":14,"c":"muted"},{"t":"text","p":[84,20],"s":"wait, minutes","size":14,"c":"muted","a":"start"}]}
---
$$\parte{r}{b_0+b_1x}\ \pm\ t\,s\sqrt{\parte{d}{1}+\parte{m}{\frac1n+\frac{(x-\bar x)^2}{S_{xx}}}}$$

[p] $\text{dots}$ : some of the forty eruptions
[r] $b_0+b_1x$ : the estimated line, $33.2+11.0\,x$
[m] $\tfrac1n+\tfrac{(x-\bar x)^2}{S_{xx}}$ : the doubt about the line, smallest above the mean of the $x$; alone it gives the narrow band
[d] $1$ : the variety of a single datum around the line; added, it gives the wide band
:::

**Is there really a link?** With $\beta_1=0$ the ratio $t=\tfrac{b_1}{\operatorname{es}(b_1)}$ follows Student's law with $n-2$ degrees. For the geyser $t=\tfrac{11.03}{0.755}\approx 14.6$: no doubt. The interval says more: every minute of eruption brings from $9.5$ to $12.6$ minutes of waiting.

**Outside the data.** The bands widen with $(x-\bar x)^2$ and go on supposing that the line continues straight. An eruption of eight minutes, never seen, would have a predicted wait of $121\pm 13$ minutes: a precision that concerns the formula, and nobody knows whether it concerns the geyser.

::: approfondimento Changes of Old Faithful over time
The Yellowstone rangers really do announce the time of the next eruption by looking at how long the last one lasted. Their rule has changed over time. At the end of the nineteen-thirties the mean interval was about $66$ minutes; today it exceeds ninety. The earthquakes of the area have modified the underground conduits and the geyser has adapted. The line calculated on data from the nineteen-eighties is still the best for that period of observation, and is very wrong for a visitor of today. The prediction interval holds as long as the model holds, and the model has an expiry date that no formula prints.
:::

## The proofs {#dimostrazione}

**The error of the slope.** We write $b_1=\sum_ic_iy_i$ with $c_i=\tfrac{x_i-\bar x}{S_{xx}}$. Since $\sum c_i=0$ and $\sum c_ix_i=1$, we have $E(b_1)=\beta_1$: the slope is centred. The variance is $\sigma^2\sum c_i^2=\tfrac{\sigma^2}{S_{xx}}$. $\square$

**The error of the height.** The line passes through $(\bar x,\bar y)$, so at $x$ it is $\bar y+b_1(x-\bar x)$. $\operatorname{Cov}(\bar y,b_1)=\tfrac{\sigma^2}n\sum c_i=0$, and the two variances add up: $\sigma^2\left(\tfrac1n+\tfrac{(x-\bar x)^2}{S_{xx}}\right)$. $\square$

**A new datum.** Its deviation $\varepsilon$ is independent of the data used for the line and brings another $\sigma^2$: the variance of the prediction error is $\sigma^2\left(1+\tfrac1n+\tfrac{(x-\bar x)^2}{S_{xx}}\right)$. $\square$

## Worked examples {#esempi}

::: esempio Least-squares line for five points
The points are $(1,2),(2,4),(3,5),(4,4),(5,5)$. Find the line and the interval at $95\%$ for the slope, with $t_3=3.18$.

**The line.** $\bar x=3$, $\bar y=4$, $S_{xx}=10$, sum of the products $6$: $b_1=0.6$, $b_0=2.2$.

**The residuals.** $-0.8;\ 0.6;\ 1.0;\ -0.6;\ -0.2$. The squares add up to $2.4$, and $s=\sqrt{\tfrac{2.4}3}\approx 0.89$.

**The interval.** $\operatorname{es}=\tfrac{0.89}{\sqrt{10}}\approx 0.28$: $0.6\pm 0.9$, from $-0.3$ to $1.5$. With five points a slope that looks evident to the eye is compatible with zero.
:::

::: esempio Predictions with uncertainty
After an eruption of two minutes, and after one of four and a half, when should one be ready?

**Two minutes.** $33.2+22.1=55.3$, with wide band $\pm 11.3$: between $44$ and $67$ minutes.

**Four and a half.** $82.8\pm 11.2$: between $72$ and $94$ minutes.

**The reading.** The two intervals do not touch. Without looking at the length we could only say “between $42$ and $97$”, with the overall standard deviation of $13.7$ minutes.
:::

The program generates ten thousand samples from a known line, with the same $x$, and checks the two formulas: the standard deviation of the slopes and the success of the intervals.

```python Ten thousand lines
import random
from math import sqrt
from statistics import stdev

random.seed(12)
x = list(range(1, 11))
m = sum(x) / 10
Sxx = sum((v - m) ** 2 for v in x)
slopes, caught = [], 0
for _ in range(10000):
    y = [2 + 0.8 * v + random.gauss(0, 1.5) for v in x]
    b = sum((v - m) * w for v, w in zip(x, y)) / Sxx
    a = sum(y) / 10 - b * m
    s = sqrt(sum((w - a - b * v) ** 2 for v, w in zip(x, y)) / 8)
    slopes.append(b)
    caught += abs(b - 0.8) <= 2.306 * s / sqrt(Sxx)
print("formula", f"{1.5 / sqrt(Sxx):.4f}")
print("found", f"{stdev(slopes):.4f}")
print("successful intervals", f"{caught / 10000:.3f}")
>>> uscita
formula 0.1651
found 0.1632
successful intervals 0.954
```

The number $2.306$ is Student's multiplier with eight degrees of freedom, ten data minus two.

## Common mistakes {#errori}

::: errore Mean band used for predictions
A chart with the line and a thin strip around it suggests that new data will fall there. That strip concerns the mean. For a single case we need the wide band.
:::

::: errore Extrapolation of the line
A plant that grows two centimetres a day for a month would reach seven metres in a year. Outside the range of the observed $x$ the model is a hypothesis without data.
:::

::: errore Slope confused with strength of the relationship
The slope depends on the units: in seconds it would be sixty times smaller. How secure the link is comes from the ratio between the slope and its error.
:::

## Exercises {#esercizi}

::: esercizio Interpretation of a fitted line [base]
For $27$ flats, price in thousands of euros $=40+2.8\times$ area in square metres, with standard error of the slope $0.35$ and $t_{25}=2.06$. Find the interval for the slope and explain it in words.
>>> soluzione
**The interval.** $2.8\pm 0.72$: from $2.1$ to $3.5$.
---
**In words.** Between two flats that differ by one square metre, the mean price differs by a figure between $2100$ and $3500$ euros.
:::

::: esercizio Design of the measurements for a slope [base]
You can take four measurements to estimate a slope, with $x$ between $0$ and $10$. Compare $S_{xx}$ for the choices $4,5,5,6$; $0,3,7,10$; $0,0,10,10$. Which gives the smallest error, and what does it hide?
>>> soluzione
**The values.** $2$; $58$; $100$.
---
**The best.** The third: error seven times smaller than the first, $\sqrt{50}\approx 7.1$.
---
**The drawback.** With only two values of $x$ a curve goes unnoticed. The second is a reasonable compromise.
:::

::: esercizio Computation of the two bands [medio]
For the five points of the example calculate at $95\%$ the band of the mean and that of a new datum at $x=3$ and at $x=5$.
>>> soluzione
**At $x=3$.** Under the root $\tfrac15+0$: mean $4\pm 3.18\cdot 0.894\cdot 0.447\approx 4\pm 1.27$. With the one: $\sqrt{1.2}$, $4\pm 3.12$.
---
**At $x=5$.** $\tfrac15+\tfrac4{10}=0.6$: mean $5.2\pm 2.20$, new datum $5.2\pm 3.60$.
:::

::: esercizio Relation between the $t$ statistic and correlation [medio]
Show that $t=\tfrac{b_1}{\operatorname{es}(b_1)}=\tfrac{r\sqrt{n-2}}{\sqrt{1-r^2}}$, with $r$ the correlation. Check it for the five points, with $r^2=0.6$.
>>> soluzione
**The two pieces.** $b_1=r\sqrt{\tfrac{S_{yy}}{S_{xx}}}$ and $\sum e_i^2=(1-r^2)S_{yy}$, so $s=\sqrt{\tfrac{(1-r^2)S_{yy}}{n-2}}$.
---
**The ratio.** $\dfrac{b_1\sqrt{S_{xx}}}s=\dfrac{r\sqrt{S_{yy}}\sqrt{n-2}}{\sqrt{(1-r^2)S_{yy}}}$, and $S_{yy}$ cancels.
---
**The numbers.** $\sqrt{\tfrac{0.6\cdot 3}{0.4}}\approx 2.12$, equal to $\tfrac{0.6}{0.283}$.
:::

::: esercizio Inverse regression [avanzato]
With the geyser data we want to estimate how long the eruption had lasted knowing that the wait was $80$ minutes. One classmate solves $80=33.2+11.0\,x$; another calculates the line of $x$ on $y$. With $r^2=0.849$, what slope does the second have, written as $y$ as a function of $x$? Which is needed here?
>>> soluzione
**The two slopes.** That of $x$ on $y$ is $b'=\tfrac{r\,s_x}{s_y}$, so $b_1\,b'=r^2$. Drawn in the same plane it has slope $\tfrac1{b'}=\tfrac{b_1}{r^2}\approx 13.0$.
---
**Which to use.** To predict $x$ from $y$ in cases similar to those observed we need the second: it minimises the deviations of $x$. The first, read backwards, exaggerates the deviations from the mean.
---
**The numbers.** With $\bar x=3.30$ and $\bar y=69.55$: $3.30+\tfrac{10.45}{13.0}\approx 4.10$ minutes, against $4.24$ of the first method.
:::

## Did you get it? {#domande}

::: domanda Width of the bands and sample size
Collecting four hundred eruptions, what happens to the two bands around the line?
( ) Both narrow by about three times. | The wide one contains the one under the root, which stays.
(x) The narrow one becomes about three times thinner, the wide one hardly changes. | The variety of the single waits belongs to the geyser.
( ) Neither changes: the slope is already certain. | The sign is certain; the value can still be sharpened.
:::

::: domanda Interval of a slope containing zero
The slope is $0.9$ with interval $[-0.1;\ 1.9]$. What do we write?
(x) “The data suggest growth and are also compatible with none; more observations are needed.” | It states both the estimate and how uncertain it is.
( ) “$y$ grows by $0.9$ per unit of $x$.” | It is silent about a doubt as large as the estimate.
( ) “There is no link at all between $x$ and $y$.” | The interval also admits strong links.
:::

::: domanda Point of maximum precision of the line
Why is the band of the mean narrowest above $\bar x$?
(x) There an error in the slope does not move the line. | The line always passes through $(\bar x,\bar y)$ and rotates around that point.
( ) The residuals are smaller there. | The model supposes the same spread everywhere.
( ) There are more data there. | In the case of the geyser there are few near the mean, and the band is narrow all the same.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The slope is an estimate with error $\tfrac s{\sqrt{S_{xx}}}$: how spread the $x$ are matters.
- Two bands: the narrow one for the mean, the wide one for a single datum.
- The band opens far from the mean of the $x$.
- Beyond the data the formulas go on giving numbers, and the model stops guaranteeing them.
:::

**Before this lesson**: [Regression, calibration, uncertainty](unit:ortogonalita-e-minimi-quadrati-4); [Student's t distribution](unit:intervalli-di-confidenza-2).

**After this lesson**: [The linear model](unit:regressione-2).

**Further reading**: D. A. Freedman, R. Pisani and R. Purves, *Statistics*, chapters 10 to 12; A. Azzalini and A. W. Bowman, “A Look at Some Data on the Old Faithful Geyser”, *Applied Statistics*, 1990.
