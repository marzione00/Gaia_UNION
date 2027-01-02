---
unit: statistica-descrittiva-3
titolo: Histograms and density estimation
sottotitolo: The shape of a distribution, and who draws it
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Waiting times of Old Faithful
At Yellowstone the geyser Old Faithful erupts several times a day. A visitor asks how long one waits, on average, between one eruption and the next. Forty measured waits give about seventy minutes. The visitor sits down and expects to get up after seventy minutes. Waits near seventy, however, are among the rarest. What did the mean hide, and which drawing would have shown it?
:::

A drawing shows what nobody had thought of asking: two humps, a gap, a tail, an impossible value. The drawing, however, is made by someone, with some choices. In this lesson we learn to make them, and to understand when the shape comes from the data and when it comes from whoever drew them.

## The idea in words {#idea}

::: idea Collecting into boxes just wide enough
We divide the axis into equal stretches, the **classes**, and count how many data fall into each: this is the histogram. With classes that are too narrow every datum stays alone and we see a comb. With classes that are too wide everything ends up in one heap and the shape disappears. Between the two extremes there is a width that lets the structure be seen and turns off the noise.
:::

It resembles focusing a photograph. At too short a distance we see the grains of the film, at too great a distance a blur. The figure appears when the scale of the lens agrees with that of the subject.

The analogy has two limits.

- An out-of-focus photograph is recognised at once. A histogram with the wrong classes looks perfectly sharp.
- The subject of the photograph is there. The distribution from which the data come is invisible, and every sample is an uncertain image of it.

## The guided experiment {#esperimento}

::: previsione Number of modes and class width
The same forty waiting times are divided first into classes of ten minutes and then into classes of twenty-five. What happens to the number of visible peaks?
( ) It stays the same: the data are the same.
(x) It decreases: two humps become a single climb.
( ) It increases: wide classes make the differences stand out.
( ) It depends on the order in which they were collected.
>>> esito
With classes of ten minutes we see one hump between $50$ and $60$ and another between $70$ and $90$. With classes of twenty-five the valley in the middle fills up, and the histogram seems just to climb. The number of humps we see depends also on the width, and a single width is a single opinion.
:::

::: laboratorio dati
{"vista":"istogramma","valori":[79,54,74,62,85,55,88,85,51,85,54,84,78,47,83,52,62,84,52,79,51,47,78,69,74,83,55,76,78,79,73,77,66,80,74,52,48,80,59,90],"larghezze":[1,2,3,5,7,10,15,20,25],"largo":10,"spostate":0,"curva":false}
---
These are forty real waits, in minutes. Slide the width from $1$ to $25$. Then fix $10$ and shift the start of the classes: how many peaks do you see in each position? Turn on the density curve and compare.
:::

With width one almost every wait has its own column. Between five and ten the two humps appear whatever the start, and this makes them credible. A structure that disappears when we shift the edges by half a class was probably an effect of the edges.

## The formalism {#formalismo}

::: definizione Histogram
Having chosen a start $a$ and a width $h$, class $j$ is $[a+jh,\ a+(j+1)h)$ and contains $n_j$ data. The height of the column is $\hat f_j=\dfrac{n_j}{n\,h}$, so the area of each column is the share of data it contains, and the total area is $1$.
:::

With equal classes we can also put the count $n_j$ on the vertical axis: the drawing is the same. With classes of different widths only the density is honest, because the eye reads areas.

::: lettura The same data, two widths
{"w":446,"h":218,"items":[{"t":"rect","vuoto":true,"p":[55.0,136.8,24.5,31.19999999999999],"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[81.0,64.0,24.5,104.0],"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[107.0,126.4,24.5,41.599999999999994],"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[133.0,43.2,24.5,124.8],"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[159.0,64.0,24.5,104.0],"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[185.0,157.6,24.5,10.400000000000006],"c":"force","parte":"s"},{"t":"line","p":[16,168,211,168],"c":"muted","w":1.4},{"t":"text","p":[114,20],"s":"classes of 10","size":15.5,"c":"force","parte":"s"},{"t":"text","p":[55.0,188],"s":"40","size":13.5,"c":"muted"},{"t":"text","p":[107.0,188],"s":"60","size":13.5,"c":"muted"},{"t":"text","p":[159.0,188],"s":"80","size":13.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[236.0,155.5,63.5,12.5],"c":"force2","parte":"g"},{"t":"rect","vuoto":true,"p":[301.0,93.1,63.5,74.9],"c":"force2","parte":"g"},{"t":"rect","vuoto":true,"p":[366.0,89.0,63.5,79.0],"c":"force2","parte":"g"},{"t":"line","p":[236,168,431,168],"c":"muted","w":1.4},{"t":"text","p":[334,20],"s":"classes of 25","size":15.5,"c":"force2","parte":"g"},{"t":"text","p":[275.0,188],"s":"40","size":13.5,"c":"muted"},{"t":"text","p":[327.0,188],"s":"60","size":13.5,"c":"muted"},{"t":"text","p":[379.0,188],"s":"80","size":13.5,"c":"muted"},{"t":"text","p":[222,208],"s":"minutes of waiting","size":14,"c":"muted"}]}
---
$$\hat f_j=\frac{n_j}{n\,h}\qquad\parte{s}{\frac{12}{40\cdot 10}=0.030}\qquad\parte{g}{\frac{19}{40\cdot 25}=0.019}$$

[s] $h=10$ : the column from $70$ to $80$, with twelve waits out of forty; the valley between $60$ and $70$ is visible
[g] $h=25$ : the column from $75$ to $100$, with nineteen waits; the valley has ended up inside a class
:::

::: legge Class width
The rule of Freedman and Diaconis proposes $h=\dfrac{2\,(Q_3-Q_1)}{\sqrt[3]{n}}$. It is a starting point: on data with several humps it tends to give classes that are too wide.
:::

The start of the classes is an awkward choice, and we can do without it. We place a small bell on each datum and take the mean of the bells.

::: definizione Kernel density estimate
Let $K$ be a symmetric density, for example the standard normal. The estimate is $\hat f(x)=\dfrac1{n\,b}\sum_{i=1}^nK\!\left(\dfrac{x-x_i}b\right)$, where $b$ is the width of the bells.
:::

The width $b$ has the same role as $h$: small gives a nervous curve, large flattens everything. A common proposal, by Silverman, is $b=0.9\,\min\!\left(s,\tfrac{Q_3-Q_1}{1.34}\right)n^{-1/5}$, which is $5.9$ minutes for the forty waits.

Finally, there is a drawing without any choice. The **empirical distribution function** $\hat F(x)$ is the share of data at most equal to $x$: a staircase that climbs by $\tfrac1n$ at each datum. It is harder to read than a histogram and has no parameters to adjust; quantiles are found by entering from the vertical axis.

| Drawing | Choices | Shows well | Hides |
|---|---|---|---|
| points in a row | none | few data, one by one | the shape, with many data |
| histogram | $h$ and start | humps, tails, gaps | details below $h$ |
| density | $b$ | the comparison of two groups | sharp edges |
| box | none | many groups together | humps |
| cumulative curve | none | quantiles | humps, to an untrained eye |

::: approfondimento Distributions visible in wear
There are histograms that nobody has drawn. The stone threshold of an ancient church is worn in the centre and almost intact at the sides: every footstep removed a few grains at the point where it fell, and the profile that remains is the histogram of all the footsteps. The same goes for the keys of a telephone, for the path that cuts across a lawn, for the edges of the most read pages of a manual. Those who look for data before collecting any would do well to see where the world has already been worn away.
:::

## The proofs {#dimostrazione}

**Why a best width exists.** Let $f$ be the true density, smooth, and let $x$ be inside a class of width $h$. The number of data in the class is binomial with probability $p\approx h\,f(x)$, so $\hat f=\tfrac{n_j}{nh}$ has variance about $\tfrac{f(x)}{nh}$: narrow classes, much noise. Its expected value is the mean of $f$ over the class, which differs from $f(x)$ by at most about $h\,|f'(x)|$: wide classes, much bias.

The mean squared error therefore has the form $\tfrac{A}{nh}+B\,h^2$. The derivative vanishes when $-\tfrac A{nh^2}+2Bh=0$, that is for $h=\left(\tfrac{A}{2B\,n}\right)^{1/3}$: the ideal width decreases like $n^{-1/3}$, and this is the cube root that appears in the rule of Freedman and Diaconis. The squared error then falls like $n^{-2/3}$, more slowly than the $n^{-1}$ of a mean. $\square$

**The area of the estimated density.** Each bell $\tfrac1bK\!\left(\tfrac{x-x_i}b\right)$ has area $1$ by the change of variable $u=\tfrac{x-x_i}b$. The mean of $n$ curves of area $1$ has area $1$. $\square$

## Worked examples {#esempi}

::: esempio Freedman-Diaconis rule
The forty waits have $Q_1=54.75$ and $Q_3=80$. What width does the rule propose? How many classes are needed, and what do we see?

**The calculation.** $\sqrt[3]{40}\approx 3.42$, so $h\approx\tfrac{2\cdot 25.25}{3.42}\approx 14.8$ minutes.

**The classes.** The data go from $47$ to $90$: three or four classes, too few to show two humps.

**The reason.** Here the interquartile range measures the distance between the humps, much larger than the width of each. We start from the rule, then try with half and with double.
:::

::: esempio Histogram with classes of different width
A survey of a hundred families reports the distance from the supermarket: $40$ within $1$ kilometre, $30$ between $1$ and $3$, $30$ between $3$ and $13$. Draw the histogram.

**The densities.** $\tfrac{0.4}{1}=0.4$; $\tfrac{0.3}{2}=0.15$; $\tfrac{0.3}{10}=0.03$ per kilometre.

**The comparison.** With the counts on the vertical axis the last two columns would have the same height, and the third, five times as wide, would seem to contain many more families. With the densities the areas are $0.4$, $0.3$ and $0.3$.
:::

The program draws the histogram of the waits with characters, for two widths.

```python A histogram of asterisks
waits = [79, 54, 74, 62, 85, 55, 88, 85, 51, 85, 54, 84, 78, 47,
          83, 52, 62, 84, 52, 79, 51, 47, 78, 69, 74, 83, 55, 76,
          78, 79, 73, 77, 66, 80, 74, 52, 48, 80, 59, 90]

def draw(v, h):
    counts = {}
    for x in v:
        j = x // h
        counts[j] = counts.get(j, 0) + 1
    for j in range(min(counts), max(counts) + 1):
        print(f"{j * h:3}-{(j + 1) * h:<3}", "*" * counts.get(j, 0))

draw(waits, 10)
print()
draw(waits, 25)
>>> uscita
 40-50  ***
 50-60  **********
 60-70  ****
 70-80  ************
 80-90  **********
 90-100 *

 25-50  ***
 50-75  ******************
 75-100 *******************
```

In the first drawing the valley between $60$ and $70$ separates two kinds of wait. In the second it disappears. The mean, $69.55$ minutes, falls right in the valley.

## Common mistakes {#errori}

::: errore Default width accepted without examination
Programs choose a width and apply it without saying so. Always try at least three: a true structure withstands reasonable choices.
:::

::: errore Estimated density mistaken for the true density
The estimated density goes beyond the data: with waits between $47$ and $90$ it gives positive probability even to $40$ minutes, and with positive quantities it can go below zero. The curve is a drawing, and its weakest part lies at the edges.
:::

::: errore Modes of a small sample
With twenty data drawn from a single bell, two or three humps often appear by chance. Before telling a story we collect more data, or check whether the hump comes back in a second sample.
:::

## Exercises {#esercizi}

::: esercizio Construction of two histograms [base]
Data: $1,2,2,3,5,6,6,7,7,8$. Build the histograms with classes of width $2$ starting from $0$ and from $1$. Do the two shapes coincide?
>>> soluzione
**From zero.** $[0,2)$: $1$; $[2,4)$: $3$; $[4,6)$: $1$; $[6,8)$: $4$; $[8,10)$: $1$.
---
**From one.** $[1,3)$: $3$; $[3,5)$: $1$; $[5,7)$: $3$; $[7,9)$: $3$.
---
**The comparison.** The valley around $4$ appears in both; the isolated peak between $6$ and $8$ only in the first.
:::

::: esercizio Frequency from a density histogram [base]
In a density histogram the column between $20$ and $25$ is $0.06$ high. What share of the data does it contain? If the data are $200$, how many are they?
>>> soluzione
**The share.** $5\cdot 0.06=0.30$.
---
**The number.** $0.30\cdot 200=60$.
:::

::: esercizio Empirical distribution function [medio]
Write $\hat F$ for the data $2,3,3,7$. What is $\hat F(3)$? And $\hat F(5)$? Read the median off the graph.
>>> soluzione
**The steps.** $0$ before $2$; $\tfrac14$ from $2$ to $3$; $\tfrac34$ from $3$ to $7$; $1$ from $7$ on. At $3$ the jump is double because there are two equal data.
---
**The values.** $\hat F(3)=\hat F(5)=0.75$.
---
**The median.** The staircase crosses the level $0.5$ at $x=3$.
:::

::: esercizio Sample size and class width [medio]
The ideal width goes like $n^{-1/3}$. With a hundred data you used classes of $4$ minutes. Which width is appropriate with eight hundred? How many data are needed to go down to one minute?
>>> soluzione
**With eight hundred.** There are eight times as many data and $\sqrt[3]8=2$: classes of $2$ minutes.
---
**For one minute.** We must divide the width by $4$, so multiply the data by $4^3=64$: $6400$.
---
**The reading.** The detail of a distribution costs much more than its mean.
:::

::: esercizio Bimodality of a mixture of normals [avanzato]
A population is a mixture in equal parts of two normals with the same standard deviation $\sigma$ and means $-d$ and $d$. For which $d$ does the density have two maxima?
>>> soluzione
**The density.** $f(x)\propto e^{-(x-d)^2/2\sigma^2}+e^{-(x+d)^2/2\sigma^2}$. By symmetry $f'(0)=0$: at zero there is a maximum if there is one hump, a minimum if there are two.
---
**The second derivative.** The second derivative of $e^{-(x-d)^2/2\sigma^2}$ at $0$ is $\tfrac{d^2-\sigma^2}{\sigma^4}\,e^{-d^2/2\sigma^2}$, the same for the other term.
---
**The condition.** It is positive, that is, zero is a minimum, when $d>\sigma$: the centres must be more than two standard deviations apart.
---
**The reading.** Men and women together often give a single hump of heights: the difference between the means, about thirteen centimetres, is at most two standard deviations. A single hump may contain two populations.
:::

## Did you get it? {#domande}

::: domanda Height and area of the columns
In a histogram with classes of different widths, what represents the share of data of a class?
( ) The width of the column. | It is chosen by whoever draws, before counting.
( ) The height of the column. | A wide class can contain many data and be low.
(x) The area of the column. | The height is a density: share divided by width.
:::

::: domanda Bandwidth too small
A kernel density estimate has a narrow peak on almost every datum. What should we do?
( ) Remove the farthest data. | The curve would stay nervous: the problem is the width.
( ) Accept it: every peak is a feature of the population. | With another sample the peaks would fall elsewhere.
(x) Widen the bells. | With a larger $b$ every bell merges with its neighbours and the common structure remains.
:::

::: domanda Information hidden by a box plot
The forty waits of the geyser are drawn with a box with whiskers. What is lost?
(x) The existence of two groups of waits. | The five numbers are compatible with one hump or with two.
( ) The median. | It is the line inside the box.
( ) The spread. | The width of the box shows it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In a histogram the share of data is the area of the column.
- Narrow classes give noise, wide classes hide: we try several widths and several starts.
- The kernel density removes the start of the classes and keeps the choice of the width.
- The empirical distribution function is the only drawing without choices, and quantiles are read from it.
:::

**Before this lesson**: [Quantiles, deviations, skewness](unit:statistica-descrittiva-2); [Probability density](unit:variabili-continue-1).

**After this lesson**: [Graphical representation of data](unit:statistica-descrittiva-4).

**Further reading**: A. Azzalini and A. W. Bowman, “A look at some data on the Old Faithful geyser”, *Applied Statistics*, 1990, from which the data come; B. W. Silverman, *Density Estimation for Statistics and Data Analysis*.
