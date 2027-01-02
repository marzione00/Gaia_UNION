---
unit: regressione-2
titolo: The linear model
sottotitolo: Curves, powers and seasons with the same calculation as the line
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Kepler's third law
Of eight planets you know the distance from the Sun and the length of the year. The chart is a curve that rises faster and faster. Least squares, so far, have fitted lines. Do we need a new method for every curve?
:::

It is almost always enough to change the columns. If in place of distance and length we write their logarithms, the eight planets line up on an almost perfect line. A single calculation serves for lines, parabolas, powers, waves and differences between groups, and brings with it the standard errors of every coefficient.

## The idea in words {#idea}

::: idea A mixture of columns
A linear model is a palette. Every column of numbers is a base colour: all ones, the $x$, the $x^2$, a wave. The coefficients say how much of each to put in. Least squares look for the mixture that comes closest to the column of the data.
:::

“Linear” concerns the coefficients: we multiply and add. The columns can be as curved as we like.

The analogy has two limits.

- A painter removes a colour only by covering it. Here a coefficient can be negative.
- Adding colours brings us ever closer to the desired shade. Adding columns brings us ever closer to the data seen, chance included, and may take us further from the future ones.

## The guided experiment {#esperimento}

::: previsione Precision of the slope and range of $x$
Ten values of $y$ are measured with $x$ between $0$ and $10$, then another ten with $x$ between $2.5$ and $7.5$. The noise is the same. What happens to the standard error of the slope?
( ) It stays the same, because $n$ is the same.
( ) It halves, because the points are closer together.
(x) It doubles.
( ) It quadruples.
>>> esito
The error is $\tfrac\sigma{\sqrt{S_{xx}}}$ and $S_{xx}$ is divided by four: it doubles. To make up for it with numbers we would need forty measurements in place of ten. Choosing well where to measure is free, measuring more costs.
:::

::: laboratorio regressione
{"vista":"ventaglio","intercetta":2,"pendenza":0.8,"rumore":1.5,"n":10,"ampiezza":1}
---
The drawing shows forty lines calculated on forty different samples. Narrow the $x$ and watch the fan open. Then find three different ways of halving its opening.
:::

The three ways are written in the formula: halving $\sigma$ with a better instrument, quadrupling the data, doubling the range of the $x$. They have very different costs, and the third is decided before starting. With more columns the same principle holds: what matters is how long the columns are and how well they can be told apart.

## The formalism {#formalismo}

With $n$ observations and $p$ columns, the ones included, we write $y=X\beta+\varepsilon$: $X$ has one row per observation and one column for every explanation.

::: legge Estimate and uncertainty
If the columns of $X$ are independent, $b=(X^{\mathsf T}X)^{-1}X^{\mathsf T}y$. If the deviations have mean zero, equal variance $\sigma^2$ and are uncorrelated, then $E(b)=\beta$ and $\operatorname{Var}(b)=\sigma^2(X^{\mathsf T}X)^{-1}$. The standard error of $b_j$ is $s\sqrt{c_{jj}}$, with $c_{jj}$ the place $j$ on the diagonal of $(X^{\mathsf T}X)^{-1}$ and $s^2=\tfrac{\sum e_i^2}{n-p}$.
:::

| Model | Columns | The coefficient says |
|---|---|---|
| line | $1,\ x$ | how much $y$ grows per unit of $x$ |
| parabola | $1,\ x,\ x^2$ | how much it curves |
| power $y=ax^k$ | $1,\ \ln x$, with $\ln y$ | the exponent $k$ |
| growth $y=ae^{kx}$ | $1,\ x$, with $\ln y$ | the rate $k$ |
| wave of period $T$ | $1,\ \sin\tfrac{2\pi t}T,\ \cos\tfrac{2\pi t}T$ | amplitude and phase |

::: lettura A right triangle among the data
{"w":430,"h":212,"items":[{"t":"poly","pts":[[60,210],[22,146],[366,146],[410,210]],"close":true,"fill":true,"c":"muted"},{"t":"line","p":[330,178,330,48],"c":"force2","w":4,"parte":"e"},{"t":"line","p":[44,178,330,178],"c":"force3","w":4,"parte":"m"},{"t":"line","p":[44,178,330,48],"c":"force","w":4,"parte":"t"},{"t":"poly","pts":[[316,178],[316,164],[330,164]],"c":"text","w":1.8},{"t":"text","p":[40,72],"s":"deviations from the mean","size":15,"c":"force","a":"start","parte":"t"},{"t":"text","p":[186,199],"s":"explained part","size":15,"c":"force3","parte":"m"},{"t":"text","p":[342,118],"s":"residuals","size":15,"c":"force2","a":"start","parte":"e"}]}
---
$$\parte{t}{\sum(y_i-\bar y)^2}=\parte{m}{\sum(\hat y_i-\bar y)^2}+\parte{e}{\sum e_i^2}\qquad R^2=\frac{\parte{m}{\text{explained}}}{\parte{t}{\text{total}}}$$

[t] $y-\bar y$ : how far the data move away from their mean
[m] $\hat y-\bar y$ : the shadow on the plane of the columns, the part the model reproduces
[e] $e=y-\hat y$ : what remains, perpendicular to all the columns
:::

**Are the columns really needed?** If they were useless, the explained part would be only noise projected on $p-1$ directions. The ratio between the two pieces, each divided by the number of its own directions,

$$F=\frac{\sum(\hat y_i-\bar y)^2/(p-1)}{\sum e_i^2/(n-p)},$$

would be close to $1$, with a known law that bears the name of Fisher. With a single column $F=t^2$.

**The price of a column.** $R^2$ always rises, even with a column of random numbers. The adjusted $R^2$, $1-(1-R^2)\tfrac{n-1}{n-p}$, charges for every column and falls when the gain is less than chance.

::: approfondimento Von Neumann's elephant
In $1953$ the young Freeman Dyson went to Chicago to show Enrico Fermi some calculations that reproduced his experiments well. Fermi asked how many free parameters he had used. Four, answered Dyson. Fermi recalled a quip of his friend John von Neumann: with four parameters he was able to draw an elephant, and with five he made it move its trunk. The conversation ended there, and Dyson said he was grateful to him for the rest of his life, because that theory was indeed wrong. An agreement is worth little if the model was free to bend in every direction.
:::

## The proofs {#dimostrazione}

**Mean and variance of b.** With $A=(X^{\mathsf T}X)^{-1}X^{\mathsf T}$ we have $b=Ay=\beta+A\varepsilon$, because $AX=I$. So $E(b)=\beta$ and $\operatorname{Var}(b)=\sigma^2AA^{\mathsf T}=\sigma^2(X^{\mathsf T}X)^{-1}$. $\square$

**Gauss and Markov: among the linear centred ones none does better.** Let $\tilde b=(A+D)y$ be another linear estimator, centred for every $\beta$. From $(A+D)X=I$ it follows that $DX=0$, so $DA^{\mathsf T}=DX(X^{\mathsf T}X)^{-1}=0$ and

$$\operatorname{Var}(\tilde b)=\sigma^2(A+D)(A+D)^{\mathsf T}=\sigma^2AA^{\mathsf T}+\sigma^2DD^{\mathsf T}.$$

On the diagonal $DD^{\mathsf T}$ has sums of squares: every variance grows or stays the same. The bells were never needed. $\square$

**The triangle.** The residuals are perpendicular to all the columns, hence to $\hat y$ and to the column of ones. Therefore $\hat y-\bar y$ and $e$ are perpendicular, and Pythagoras' theorem holds. $\square$

## Worked examples {#esempi}

::: esempio Regression on a logarithmic scale
For the eight planets we fit $\ln T=b_0+b_1\ln d$, with the distance in astronomical units and the period in years. The program below gives $b_1=1.4998$ with error $0.0001$. Which law is it?

**The exponent.** $T\propto d^{1.5}$, that is $T^2\propto d^3$: Kepler's third law.

**The height.** $b_0\approx 0$, because in the units chosen the Earth has $d=1$ and $T=1$.

**The reading.** The linear model finds the exponent without anyone suggesting it. The reason for that exponent is another matter, and Newton gave it.
:::

::: esempio Harmonic regression
Twelve mean monthly temperatures follow a wave with a period of twelve months. With the columns $1$, $\sin\tfrac{2\pi t}{12}$, $\cos\tfrac{2\pi t}{12}$ least squares give the coefficients $13$, $-5$, $-8$. What is the range, and in which month does the minimum fall?

**The amplitude.** $\sqrt{5^2+8^2}\approx 9.4$ degrees: the temperature goes from about $3.6$ to $22.4$.

**The minimum.** The wave is written $13-9.4\cos\tfrac{2\pi(t-t_0)}{12}$ with $\tan\tfrac{2\pi t_0}{12}=\tfrac58$, so $t_0\approx 1.07$: in January, if $t=1$ denotes that month.

**The reading.** Amplitude and delay are unknown and appear inside the cosine, a curved problem. Written as a sum of sine and cosine they become two linear coefficients.
:::

::: esempio Additional variable and adjusted $R^2$
With twenty observations and two explanations $R^2=0.50$. Adding a third column $R^2=0.505$. Is it worth it?

**Before.** $1-0.5\cdot\tfrac{19}{17}\approx 0.44$.

**After.** $1-0.495\cdot\tfrac{19}{16}\approx 0.41$: it falls.

**The reading.** A random column would raise $R^2$ on average by $\tfrac{0.5}{17}\approx 0.03$. This one brought $0.005$: less than noise.
:::

```python The eight planets
from math import exp, log, sqrt

distance = [0.387, 0.723, 1.000, 1.524, 5.203, 9.537, 19.19, 30.07]
year = [0.2408, 0.6152, 1.0000, 1.8808, 11.862, 29.447, 84.017, 164.79]
x = [log(d) for d in distance]
y = [log(t) for t in year]
n = len(x)
mx, my = sum(x) / n, sum(y) / n
Sxx = sum((v - mx) ** 2 for v in x)
b1 = sum((v - mx) * (w - my) for v, w in zip(x, y)) / Sxx
b0 = my - b1 * mx
s = sqrt(sum((w - b0 - b1 * v) ** 2 for v, w in zip(x, y)) / (n - 2))
print("exponent", f"{b1:.4f}", "+/-", f"{s / sqrt(Sxx):.4f}")
print("factor", f"{exp(b0):.4f}")
print("Ceres, at 2.77", f"{exp(b0) * 2.77 ** b1:.2f}")
>>> uscita
exponent 1.4998 +/- 0.0001
factor 1.0001
Ceres, at 2.77 4.61
```

The last line predicts the year of Ceres, a body outside the list: the observed value is $4.60$. A successful prediction on a new case is worth more than any $R^2$.

## Common mistakes {#errori}

::: errore Linearity in the coefficients
$y=b_0+b_1x+b_2x^2$ is linear in the coefficients and is a parabola. $y=\tfrac{a\,x}{c+x}$ is outside the family: $c$ is in the denominator, and the minimum must be sought step by step.
:::

::: errore Choice of the model with maximum $R^2$
The one with more columns always wins. The comparison is made on the adjusted $R^2$, on the $F$ of the added columns, or better on data left aside.
:::

::: errore Relative errors on the logarithmic scale
By fitting $\ln y$ we minimise the relative errors: $10\%$ more weighs the same on $5$ and on $5000$. If the measurement errors are absolute, the small data end up counting too much.
:::

## Exercises {#esercizi}

::: esercizio Recognition of linear models [base]
Which models can be fitted with linear least squares, even after a transformation? (a) $y=a+\tfrac bx$; (b) $y=a\,e^{bx}$; (c) $y=a+b\ln x$; (d) $y=a+e^{bx}$.
>>> soluzione
**The first three.** (a) with the column $\tfrac1x$; (b) by switching to $\ln y$; (c) with the column $\ln x$.
---
**The fourth.** The sum prevents the logarithm from separating the two pieces: it stays outside.
:::

::: esercizio Exponential growth model [base]
For a culture of bacteria $\ln y=2.0+0.10\,x$, with $x$ in hours. By how much does it grow every hour, as a percentage? How long does it take to double?
>>> soluzione
**Every hour.** The factor is $e^{0.10}\approx 1.105$: $10.5\%$.
---
**The doubling.** $\tfrac{\ln2}{0.10}\approx 6.9$ hours.
:::

::: esercizio Decomposition of the sums of squares [medio]
For the five points $(1,2),(2,4),(3,5),(4,4),(5,5)$ the line is $2.2+0.6x$. Check the relation between the three sums of squares, calculate $R^2$, $F$ and compare $F$ with $t^2$.
>>> soluzione
**The sums.** Total: $4+0+1+0+1=6$. Explained: $0.6^2\cdot 10=3.6$. Residuals: $2.4$.
---
**The ratios.** $R^2=0.6$ and $F=\tfrac{3.6/1}{2.4/3}=4.5$.
---
**The comparison.** $t=\tfrac{0.6}{0.283}\approx 2.12$, and $2.12^2\approx 4.5$.
:::

::: esercizio Factorial design with four trials [medio]
A cook wants to estimate the effect of salt and oven with four trials. Code the two levels $-1$ and $1$. Design A: $(-1,-1),(-1,1),(1,-1),(1,1)$. Design B: two trials with everything at $-1$, one with only the salt at $1$, one with only the oven at $1$. Find the variance of the effect of salt in the two designs, with $c_{jj}=\tfrac38$ in the second.
>>> soluzione
**Design A.** The three columns are perpendicular: $X^{\mathsf T}X=4I$ and the variance is $\tfrac{\sigma^2}4=0.25\,\sigma^2$.
---
**Design B.** $0.375\,\sigma^2$.
---
**The reading.** Changing one thing at a time seems tidier and wastes information. In design A every trial works for both effects.
:::

::: esercizio Weighted least squares [avanzato]
Every $y_i$ is the mean of $m_i$ measurements, so it has variance $\tfrac{\sigma^2}{m_i}$. Show that by multiplying row $i$ of $X$ and of $y$ by $\sqrt{m_i}$ we return to the hypotheses of the theorem, and write the sum that is minimised.
>>> soluzione
**The deviations.** $\sqrt{m_i}\,\varepsilon_i$ has variance $m_i\cdot\tfrac{\sigma^2}{m_i}=\sigma^2$, the same for all.
---
**The sum.** $\sum_im_i\,(y_i-x_i^{\mathsf T}\beta)^2$: **weighted** least squares. Whoever has more measurements behind attracts the line more.
---
**The solution.** $b=(X^{\mathsf T}WX)^{-1}X^{\mathsf T}Wy$, with $W$ diagonal with weights $m_i$. With the column of ones alone we find again the weighted mean of the studies.
:::

## Did you get it? {#domande}

::: domanda Variable unrelated to $y$
You add to the model a column of numbers drawn at random. What do $R^2$ and the prediction error on new data do?
( ) Both stay the same, because the column is useless. | They would be the same only if its coefficient were exactly zero.
(x) $R^2$ rises slightly, the error usually gets worse. | The column chases the noise of the data seen.
( ) $R^2$ falls, the error rises. | $R^2$ cannot fall when a column is added.
:::

::: domanda Hypotheses of the Gauss-Markov theorem
What is needed for least squares to be the best among the linear centred estimators?
( ) That the deviations are normal. | It is needed for tests with few data, and the theorem does without it.
(x) That the deviations have mean zero, equal variance and no link between them. | If one fails, the right weights are different.
( ) That the columns are perpendicular. | It is convenient, and it is enough that they are independent.
:::

::: domanda Interpretation of an exponent
For animals we find $\ln(\text{consumption})=b_0+0.75\,\ln(\text{mass})$. If the mass is multiplied by $16$, the consumption is multiplied by
( ) $16$ | It would happen with exponent $1$.
( ) $12$ | It is $0.75\cdot 16$: in a power the exponent does not multiply.
(x) $8$ | $16^{0.75}=2^3$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A linear model is a sum of weighted columns: lines, curves, powers and waves use the same calculation.
- $\sigma^2(X^{\mathsf T}X)^{-1}$ contains the uncertainty of every coefficient and depends on where we measure.
- Total, explained and residuals form a right triangle; $F$ compares its legs.
- $R^2$ grows with every column: alone it is a bad judge.
:::

**Before this lesson**: [Simple linear regression](unit:regressione-1); [Regression, calibration, uncertainty](unit:ortogonalita-e-minimi-quadrati-4).

**After this lesson**: [Multiple regression](unit:regressione-3).

**Further reading**: J. J. Faraway, *Linear Models with R*, chapters 2 to 4; F. Dyson, “A Meeting with Enrico Fermi”, *Nature*, 2004.
