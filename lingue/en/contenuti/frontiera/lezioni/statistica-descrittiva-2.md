---
unit: statistica-descrittiva-2
titolo: Quantiles, deviations, skewness
sottotitolo: Describing a whole distribution with a few numbers that withstand
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Logarithmic scale for very different masses
You want to compare the mass of three groups of mammals: rodents, carnivores, ungulates. Between a mouse and a giraffe there is a factor of sixty thousand. If you draw the masses on a common axis, the rodents become a single point squashed against zero. If you give mean and standard deviation, the deviation exceeds the mean, and it looks as if there were animals of negative mass. How do we describe such a distribution?
:::

Mean and standard deviation describe well the data that gather symmetrically around a centre. For all the others we need tools that follow the shape of the data: quantiles, which count instead of measuring, and the change of scale.

## The idea in words {#idea}

::: idea Cutting the queue into equal parts
Put the data in a queue and cut the queue into four parts with the same number of people. The three cutting points are called **quartiles**, and the middle one is the median. The central half of the data lies between the first and the third. With the two extremes we have five numbers, and in five numbers we read where the data are, how much they spread and which way they lean.
:::

This is the way a child's growth is read. The paediatrician says that the girl is “at the seventy-fifth percentile” of height, that is, that seventy-five girls out of a hundred of her age are shorter. No formula, no assumption about the shape of the distribution: a place in the queue.

The analogy has two limits.

- The place in the queue is silent about distances. Between the ninetieth and the ninety-first percentile there may be two millimetres or a million euros.
- With few data the cut falls between two people, and a convention is needed to choose the number. Libraries use more than one.

## The guided experiment {#esperimento}

::: previsione Effect of a typing error
In a list of a hundred heights, a person of $172$ centimetres is typed as $1720$. Which summary stays practically the same?
( ) The mean.
( ) The standard deviation.
(x) The distance between the first and the third quartile.
( ) The maximum.
>>> esito
The mean rises by about fifteen centimetres, the standard deviation goes from about ten centimetres to more than a hundred and fifty, the maximum becomes the error itself. The quartiles move at most by one place in the queue. A measure that bears wrong data is called **robust**.
:::

::: laboratorio dati
{"vista":"confronto","unita":"kg","gruppi":[{"nome":"rodents","valori":[0.02,0.3,0.35,4,20,50]},{"nome":"carnivores","valori":[0.07,4,6,40,190,450]},{"nome":"ungulates","valori":[25,60,160,500,800,1200]}]}
---
These are typical masses, in kilograms, of six species per group. Turn on the axis in powers of ten. Which group has the widest box on the ordinary axis? And on the new one? Has the table below changed?
:::

On the ordinary axis the ungulates look like the most varied group. On the axis in powers of ten the most varied are rodents and carnivores, whose species differ by factors of thousands. The table stays identical: quantiles follow the transformation, because the order of the data is the same.

## The formalism {#formalismo}

::: definizione Quantile
Let $x_{(1)}\le x_{(2)}\le\dots\le x_{(n)}$ be the data in order. The **quantile** of level $p$ leaves about a share $p$ of the data to its left. The convention most used in programs takes the position $h=1+(n-1)p$ and, if $h$ falls between two places, interpolates between the two values.
:::

The **quartiles** $Q_1,Q_2,Q_3$ are the quantiles of level $0.25$, $0.5$, $0.75$; percentiles have level $\tfrac k{100}$. The **interquartile range** $Q_3-Q_1$ measures the width of the central half.

::: lettura The box with whiskers
{"w":430,"h":176,"items":[{"t":"circle","p":[64,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[98,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[115,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[149,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[166,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[183,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[217,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[234,34,6.5],"c":"force","parte":"d"},{"t":"circle","p":[404,34,6.5],"c":"force2","parte":"d"},{"t":"line","p":[64,84,115,84],"c":"force3","w":2,"parte":"q"},{"t":"line","p":[217,84,234,84],"c":"force3","w":2,"parte":"q"},{"t":"rect","vuoto":true,"p":[115,67.0,102,34],"c":"force3","parte":"q"},{"t":"line","p":[166,67.0,166,101.0],"c":"force3","w":4,"parte":"q"},{"t":"circle","vuoto":true,"p":[404,84,6],"c":"force2","parte":"l"},{"t":"text","p":[115,124],"s":"Q₁","size":17,"c":"force3","i":true,"parte":"q"},{"t":"text","p":[166,124],"s":"Q₂","size":17,"c":"force3","i":true,"parte":"q"},{"t":"text","p":[217,124],"s":"Q₃","size":17,"c":"force3","i":true,"parte":"q"},{"t":"line","p":[115,142,217,142],"c":"accent","w":3,"parte":"i"},{"t":"text","p":[166,162],"s":"interquartile range 6","size":15,"c":"accent","parte":"i"},{"t":"text","p":[404,112],"s":"far off","size":15,"c":"force2","parte":"l"}]}
---
$$\parte{i}{Q_3-Q_1}=11-5=6\qquad\parte{l}{22}>\parte{q}{Q_3}+1.5\cdot\parte{i}{6}=20$$

[d] $\text{data}$ : nine values in order, $2,4,5,7,8,9,11,12,22$
[q] $Q_1,Q_2,Q_3$ : the edges of the box and the line of the median
[i] $Q_3-Q_1$ : the interquartile range, the width of the box
[l] $22$ : beyond one and a half times the box the datum is drawn on its own, and the whisker stops at $12$
:::

The rule of one and a half times is a convention of John Tukey's. On bell-shaped data it flags about seven values in a thousand, so an isolated point in a large sample is normal. An isolated point asks to be looked at, and is removed only when an error is discovered.

::: definizione Median absolute deviation
The **median absolute deviation** is the median of the distances from the median. On bell-shaped data it is about $0.67\,\sigma$, so $1.48$ times the median absolute deviation is an estimate of $\sigma$ that withstands errors.
:::

To know how robust a measure is we compute its **breakdown point**: the share of data that must be falsified to take it wherever we like. For the mean and the standard deviation it is zero, a single datum is enough. For the interquartile range it is a quarter. For the median and the median absolute deviation it is half, and more is impossible: beyond half, the false data are the majority.

::: definizione Skewness and scores
The **standard score** of a datum is $z_i=\dfrac{x_i-\bar x}{s}$, how many standard deviations it lies from the mean. The **skewness** is the mean of the cubes $z_i^3$, computed with $n$ in place of $n-1$: positive if the long tail lies to the right, negative if it lies to the left.
:::

Many quantities arise from multiplications: masses, incomes, times, concentrations. For them the natural scale is that of logarithms, where a factor becomes a distance. The natural centre is the **geometric mean** $\sqrt[n]{x_1x_2\cdots x_n}$, that is, the exponential of the mean of the logarithms.

::: approfondimento John Tukey and exploratory analysis
In $1977$ John Tukey published *Exploratory Data Analysis*, a book of methods to be done with paper and pencil. Its thesis: before asking the data to confirm an idea we must let them speak, with quick drawings that also show what we were not looking for. The box with whiskers comes from there. Tukey was also an excellent inventor of words: the first time “bit” appeared in a published text, an article by Shannon, it was credited to him.
:::

## The proofs {#dimostrazione}

**Quantiles follow increasing transformations.** Let $g$ be increasing. The order of $g(x_1),\dots,g(x_n)$ is the same as that of $x_1,\dots,x_n$, so the datum in place $k$ goes to the datum in place $k$. When the cut falls on a datum, the median of the logarithms is the logarithm of the median. If it falls between two data the equality is approximate, because interpolating before or after the transformation gives slightly different numbers. $\square$

**The geometric mean is at most the arithmetic one.** The logarithm is concave, so the mean of the logarithms is at most the logarithm of the mean: $\tfrac1n\sum_i\ln x_i\le\ln\bar x$. It is enough to take the exponential. Equality holds only when all the data are equal. $\square$

**The breakdown point of the median.** If the false data are fewer than half, at least one true datum lies to the left of the centre of the queue and at least one to the right, or the centre is a true datum: the median stays between the minimum and the maximum of the true data. If they are more than half they also occupy the centre, and the median goes where they want. $\square$

## Worked examples {#esempi}

::: esempio Computation of the quartiles
The masses of the carnivores are $0.07;\ 4;\ 6;\ 40;\ 190;\ 450$ kilograms. Calculate quartiles, mean and geometric mean.

**The positions.** With $n=6$: $h=1+5p$, that is $2.25$, $3.5$ and $4.75$.

**The values.** $Q_1=4+0.25\cdot 2=4.5$. $Q_2=\tfrac{6+40}2=23$. $Q_3=40+0.75\cdot 150=152.5$.

**The means.** The arithmetic one is $115$ kilograms, more than four species out of six. The geometric one is about $13.4$, close to the centre of the queue.
:::

::: esempio Comparison of standardised scores
Anna gets $28$ in an exam with mean $24$ and standard deviation $2$. Bruno gets $29$ in an exam with mean $26$ and standard deviation $3$. Who stood out more with respect to their own course?

**The scores.** Anna: $z=\tfrac{28-24}2=2$. Bruno: $z=\tfrac{29-26}3=1$.

**The reading.** Anna lies two standard deviations above her group, Bruno one. If the marks had a bell shape, about $2\%$ of the classmates would be above Anna, $16\%$ above Bruno.

**The limit.** The calculation of the percentages uses the bell. With asymmetric data we look directly at the percentile.
:::

The program dirties a list of measurements with a typing error and compares the two families of summaries.

```python One error, two families of summaries
from statistics import mean, median, quantiles, stdev

def summarise(v):
    q1, _, q3 = quantiles(v, n=4, method="inclusive")
    m = median(v)
    spread = median(abs(x - m) for x in v)
    return mean(v), stdev(v), m, q3 - q1, 1.4826 * spread

heights = [158, 161, 163, 165, 167, 168, 170, 171, 172, 174, 177, 183]
dirty = [1720 if x == 172 else x for x in heights]
for v in (heights, dirty):
    print(*(f"{x:7.1f}" for x in summarise(v)))
>>> uscita
  169.1     7.0   169.0     8.0     6.7
  298.1   447.8   169.0    10.2     8.2
```

The first two columns are mean and standard deviation, the others median, interquartile range and corrected median absolute deviation. The error destroys the first and barely touches the others. Comparing the two families is a quick way to discover suspicious data.

## Common mistakes {#errori}

::: errore Removal of outliers
The whisker rule flags, and leaves the decision to us. A far value may be a typing error, a failure of the instrument or the most interesting discovery of the collection. We check where it comes from, and we write down what was done.
:::

::: errore Symmetric interval for skewed data
For the carnivores it would give an interval from about $-240$ to $470$ kilograms. For positive quantities with a long tail we use quantiles, or we move to logarithms.
:::

::: errore Percentiles treated as measurements
Going from the fiftieth to the sixtieth percentile may take one centimetre, from the ninetieth to the hundredth twenty. Differences between places in the queue are worth different distances at different points.
:::

## Exercises {#esercizi}

::: esercizio Box-and-whisker plot [base]
Draw the box with whiskers of $3,5,6,7,8,9,10,12,25$. Is there an isolated value?
>>> soluzione
**The quartiles.** $n=9$, positions $3$, $5$, $7$: $Q_1=6$, $Q_2=8$, $Q_3=10$.
---
**The limits.** The range is $4$. The limits are $6-6=0$ and $10+6=16$.
---
**The drawing.** The whiskers go from $3$ to $12$; $25$ is drawn on its own.
:::

::: esercizio Standard scores and values [base]
In a test the mean is $500$ and the standard deviation $100$. What is the standard score of someone who gets $630$? What score did someone get who lies $1.5$ standard deviations below the mean?
>>> soluzione
**Forwards.** $z=\tfrac{630-500}{100}=1.3$.
---
**Backwards.** $500-1.5\cdot 100=350$.
:::

::: esercizio Geometric mean of returns [medio]
An investment grows by $50\%$ in the first year and loses $40\%$ in the second. What is the mean yearly growth? Compare it with the arithmetic mean of the percentages.
>>> soluzione
**The factors.** The capital is multiplied by $1.5$ and then by $0.6$, in all $0.9$.
---
**The right mean.** The constant yearly factor is $\sqrt{0.9}\approx 0.949$: a loss of $5.1\%$ per year.
---
**The comparison.** The arithmetic mean, $+5\%$, promises a gain to someone who has lost $10\%$ of the capital.
:::

::: esercizio Fraction of outliers in a normal distribution [medio]
For a normal law $Q_1$ and $Q_3$ lie at $\pm 0.674\,\sigma$ from the mean. Where do the limits of Tukey's rule fall? How many isolated points do you expect in a sample of a thousand data?
>>> soluzione
**The limits.** The range is $1.349\,\sigma$. The upper limit is $0.674+1.5\cdot 1.349\approx 2.70$ standard deviations.
---
**The share.** $P(|Z|>2.70)\approx 0.007$: about seven in a thousand.
---
**The reading.** In a large sample the small circles beyond the whiskers are expected, and their number grows with $n$.
:::

::: esercizio Median absolute deviation of a normal distribution [avanzato]
Prove that for a normal law the median absolute deviation equals $q\,\sigma$ with $\Phi(q)=0.75$. Derive the factor $1.4826$ of the program.
>>> soluzione
**The median.** By symmetry it is $\mu$. The median absolute deviation is the number $d$ for which $P(|X-\mu|\le d)=\tfrac12$.
---
**The probability.** With $d=q\sigma$ we have $P(|Z|\le q)=2\Phi(q)-1=\tfrac12$, that is $\Phi(q)=0.75$ and $q\approx 0.6745$.
---
**The factor.** $\sigma=\tfrac dq\approx\tfrac d{0.6745}=1.4826\,d$. It holds for the bell; for other shapes the factor changes.
:::

## Did you get it? {#domande}

::: domanda Median and monotone transformations
Nine concentrations have median $100$. What is the median of their base-ten logarithms?
( ) All the data are needed. | They would be needed for the mean; the median depends only on the central value.
(x) $2$ | The fifth value of the queue stays the fifth after the logarithm too.
( ) $\log_{10}$ of the mean. | The mean of the data and their median are different things.
:::

::: domanda Skewness read from a box plot
In a box with whiskers the median is close to $Q_1$ and the right whisker is very long. What shape do the data have?
( ) Symmetric, with few data on the right. | In a symmetric distribution the median lies in the centre of the box.
( ) With two humps. | The box would hide it: to see it we must draw the data.
(x) Skewed, with the long tail on the right. | Each quarter of the data towards the right takes up a longer stretch than the previous one.
:::

::: domanda Resistant measures for a faulty sensor
A sensor now and then gives absurd values, at most in one case out of ten. Which pair best describes the good measurements?
( ) Minimum and maximum. | They are the first to be occupied by the absurd values.
(x) Median and median absolute deviation. | They hold as long as the absurd values are fewer than half.
( ) Mean and standard deviation. | A single absurd value can move both as far as it likes.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Quantiles cut the queue of the data: they count places, and follow every increasing transformation.
- Median, quartiles and extremes fit in a box with whiskers; isolated points must be looked at.
- Median and median absolute deviation withstand as long as the wrong data are fewer than half.
- For quantities that arise from multiplications we use logarithms and the geometric mean.
:::

**Before this lesson**: [Measures of location and spread](unit:statistica-descrittiva-1).

**After this lesson**: [Histograms and density estimation](unit:statistica-descrittiva-3).

**Further reading**: J. W. Tukey, *Exploratory Data Analysis*; R. A. Maronna, R. D. Martin and V. J. Yohai, *Robust Statistics*, the introductory chapter.
