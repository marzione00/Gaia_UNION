---
unit: anova-e-test-non-parametrici-2
titolo: The analysis of variance table and the F distribution
sottotitolo: Reading a table, knowing the F law, knowing when to trust it
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Incomplete analysis-of-variance table
In an old report you find this table, with some of the boxes stained: “between the varieties of wheat: sum $180$, degrees $3$; within: sum illegible, degrees illegible; total: sum $420$, degrees $23$”. The text concludes that the varieties are different. Can you rebuild the rest and check?
:::

Yes, everything. The two columns of the sums and of the degrees behave like bookkeeping: each row is derived from the others. Only the last step is missing, knowing which ratio $F$ is too large to be chance, and the answer depends on the two numbers of degrees.

## The idea in words {#idea}

::: idea A balance sheet
Think of the total spread as a figure to be shared out. One item goes to the groups, the rest to the unknown. Beside every figure we write into how many independent parts it was divided, the degrees of freedom. The **mean square** is the figure per part: this is what we compare, as we compare the spending per person of two families of different size.
:::

The analogy has two limits.

- In a balance sheet the rest is a remainder without meaning. Here the rest is the measuring instrument: it says how much the noise is worth.
- An item in a balance sheet may be negative. A sum of squares is never so.

## The guided experiment {#esperimento}

::: previsione Critical value and sample size
With three groups of five data the threshold at $5\%$ for $F$ is $3.9$. With three groups of forty data it will be
( ) eight times larger
( ) about the same, because there are still three groups
(x) a little lower, about $3.1$
( ) close to zero
>>> esito
With more data the denominator of $F$ becomes almost a constant, and the ratios that are unusually large because of a small denominator become rare. The threshold falls from $3.89$ to $3.07$ and stops at around $3.00$. What changes a lot is $F$ itself: for the same true differences it grows with the number of data.
:::

::: laboratorio varianza
{"vista":"rapporto","gruppi":3,"dati":10,"F":4.85}
---
It is the law of $F$ when the groups are equal. Move the observed ratio and read the area to the right. Then change the number of groups: why with two groups is the curve very high near zero, and with ten does it have a hump near one?
:::

With two groups the numerator is a single squared deviation, and deviations close to zero are the most frequent. With ten groups it is the mean of nine squared deviations: they are rarely all small together, and the ratio gathers around one.

## The formalism {#formalismo}

| Source | Sum of squares | Degrees | Mean square | $F$ |
|---|---|---|---|---|
| between groups | $SQ_f=\sum n_i(\bar y_i-\bar y)^2$ | $k-1$ | $QM_f=\tfrac{SQ_f}{k-1}$ | $\tfrac{QM_f}{QM_d}$ |
| within groups | $SQ_d=\sum(y_{ij}-\bar y_i)^2$ | $N-k$ | $QM_d=\tfrac{SQ_d}{N-k}$ | |
| total | $SQ_t=\sum(y_{ij}-\bar y)^2$ | $N-1$ | | |

For the thirty plants of the previous lesson: $3.77$ with $2$ degrees, $10.49$ with $27$, $14.26$ with $29$.

::: definizione F distribution
If $U$ and $V$ are independent chi-squares with $a$ and $b$ degrees, $\dfrac{U/a}{V/b}$ follows the **$F$ law with $a$ and $b$ degrees**. It has mean $\tfrac b{b-2}$, close to one. For normal data with equal variance and equal true means, the ratio of the table follows the $F$ law with $k-1$ and $N-k$ degrees.
:::

::: lettura The law and the observed ratio
{"w":430,"h":200,"items":[{"t":"line","p":[34,170,420,170],"c":"muted","w":1.6},{"t":"poly","pts":[[221.1,170],[221.1,164.5],[225.8,164.9],[230.4,165.2],[235.1,165.6],[239.7,165.9],[244.4,166.2],[249.0,166.4],[253.7,166.7],[258.3,166.9],[263.0,167.1],[267.6,167.3],[272.3,167.5],[276.9,167.7],[281.6,167.8],[286.2,168.0],[290.9,168.1],[295.5,168.2],[300.2,168.3],[304.9,168.5],[309.5,168.6],[314.2,168.7],[318.8,168.7],[323.5,168.8],[328.1,168.9],[332.8,169.0],[337.4,169.0],[342.1,169.1],[346.7,169.2],[351.4,169.2],[356.0,169.3],[360.7,169.3],[365.3,169.3],[370.0,169.4],[374.6,169.4],[379.3,169.5],[383.9,169.5],[388.6,169.5],[393.2,169.6],[397.9,169.6],[402.5,169.6],[407.2,169.6],[407.2,170]],"close":true,"fill":true,"c":"accent","parte":"s"},{"t":"poly","pts":[[301.7,170],[301.7,168.4],[304.3,168.4],[307.0,168.5],[309.6,168.6],[312.2,168.6],[314.9,168.7],[317.5,168.7],[320.1,168.8],[322.8,168.8],[325.4,168.9],[328.1,168.9],[330.7,168.9],[333.3,169.0],[336.0,169.0],[338.6,169.0],[341.3,169.1],[343.9,169.1],[346.5,169.1],[349.2,169.2],[351.8,169.2],[354.4,169.2],[357.1,169.3],[359.7,169.3],[362.4,169.3],[365.0,169.3],[367.6,169.4],[370.3,169.4],[372.9,169.4],[375.5,169.4],[378.2,169.5],[380.8,169.5],[383.5,169.5],[386.1,169.5],[388.7,169.5],[391.4,169.5],[394.0,169.6],[396.6,169.6],[399.3,169.6],[401.9,169.6],[404.6,169.6],[407.2,169.6],[407.2,170]],"close":true,"fill":true,"c":"force2","parte":"v"},{"t":"poly","pts":[[40.0,32.0],[46.1,47.8],[52.2,61.6],[58.4,73.8],[64.5,84.5],[70.6,94.0],[76.7,102.3],[82.8,109.7],[89.0,116.2],[95.1,122.0],[101.2,127.1],[107.3,131.7],[113.4,135.7],[119.6,139.3],[125.7,142.5],[131.8,145.3],[137.9,147.8],[144.0,150.1],[150.2,152.1],[156.3,153.9],[162.4,155.5],[168.5,156.9],[174.6,158.2],[180.8,159.3],[186.9,160.4],[193.0,161.3],[199.1,162.1],[205.2,162.9],[211.4,163.5],[217.5,164.1],[223.6,164.7],[229.7,165.2],[235.8,165.6],[242.0,166.0],[248.1,166.4],[254.2,166.7],[260.3,167.0],[266.4,167.3],[272.6,167.5],[278.7,167.7],[284.8,167.9],[290.9,168.1],[297.0,168.3],[303.2,168.4],[309.3,168.6],[315.4,168.7],[321.5,168.8],[327.6,168.9],[333.8,169.0],[339.9,169.1],[346.0,169.1],[352.1,169.2],[358.2,169.3],[364.4,169.3],[370.5,169.4],[376.6,169.4],[382.7,169.5],[388.8,169.5],[395.0,169.6],[401.1,169.6],[407.2,169.6]],"c":"force","w":2.8,"parte":"c"},{"t":"line","p":[221.1,110,221.1,170],"c":"accent","w":2.2,"dash":true,"parte":"s"},{"t":"line","p":[301.7,128,301.7,170],"c":"force2","w":2.4,"parte":"v"},{"t":"text","p":[221.1,100],"s":"3.35","size":16,"c":"accent","parte":"s"},{"t":"text","p":[301.7,118],"s":"4.85","size":16,"c":"force2","parte":"v"},{"t":"text","p":[110.2,64],"s":"equal groups","size":15,"c":"force","a":"start","parte":"c"},{"t":"text","p":[40,190],"s":"0","size":13.5,"c":"muted"},{"t":"text","p":[94,190],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[148,190],"s":"2","size":13.5,"c":"muted"},{"t":"text","p":[202,190],"s":"3","size":13.5,"c":"muted"},{"t":"text","p":[256,190],"s":"4","size":13.5,"c":"muted"},{"t":"text","p":[310,190],"s":"5","size":13.5,"c":"muted"},{"t":"text","p":[364,190],"s":"6","size":13.5,"c":"muted"}]}
---
$$P\big(\parte{c}{F_{2,27}}\ge\parte{s}{3.35}\big)=0.05\qquad P\big(\parte{c}{F_{2,27}}\ge\parte{v}{4.85}\big)=0.016$$

[c] $F_{2,27}$ : the ratios that come out when the three groups are equal
[s] $3.35$ : the threshold: $5\%$ remains to the right
[v] $4.85$ : the ratio of the thirty plants
:::

The test looks at one tail only, the right one: different groups can only enlarge the numerator.

**The discovery and its measure.** Beside $F$ and $p$ we report the explained share $\eta^2=\tfrac{SQ_f}{SQ_t}$ and above all the means with their intervals, calculated with the common variance: $\bar y_i\pm t_{N-k}\sqrt{\tfrac{QM_d}{n_i}}$.

**When the variances are different.** With groups of the same size the test holds up well. With groups very different in number and in spread it can err in both directions: if the small group is the most spread, the false alarms greatly exceed $5\%$. In that case Welch's version is used.

::: approfondimento Origin of the letter $F$
Fisher never called the ratio $F$. He published the tables of $z=\tfrac12\ln F$, convenient because its law is almost symmetric. It was the American George Snedecor, in $1934$, who prepared tables of the ratio itself, easier to use without logarithms, and chose the letter in honour of Fisher. Snedecor directed in Ames, Iowa, one of the first university institutes of statistics, born to help those who studied maize and pigs. Fisher, it is said, would have preferred people to go on using his $z$. The letter won, as convenient notations usually do.
:::

## The proofs {#dimostrazione}

**The two pieces are independent.** In the space of the $N$ data we consider three perpendicular subspaces: the direction $(1,\dots,1)$; the vectors constant in each group and with sum zero, of dimension $k-1$; the vectors with sum zero within each group, of dimension $N-k$. $SQ_f$ and $SQ_d$ are the squares of the lengths of the projections on the last two.

For normal data of equal variance the coordinates in any perpendicular axes are normal and independent. With equal true means those of the two subspaces have mean zero. So $\tfrac{SQ_f}{\sigma^2}$ and $\tfrac{SQ_d}{\sigma^2}$ are independent chi-squares with $k-1$ and $N-k$ degrees, and in the ratio $\sigma^2$ cancels. $\square$

**Why $F_{1,b}$ is the square of Student.** With $a=1$ the numerator is the square $Z^2$ of a standard normal, and $\tfrac{Z^2}{V/b}=\left(\tfrac Z{\sqrt{V/b}}\right)^2=T^2$. $\square$

## Worked examples {#esempi}

::: esempio Reconstruction of a table
Complete the torn table and check the conclusion, knowing that the threshold at $5\%$ with $3$ and $20$ degrees is $3.10$.

**The differences.** Within: $420-180=240$, degrees $23-3=20$.

**The mean squares.** $60$ and $12$.

**The ratio.** $F=5$, beyond $3.10$: the conclusion holds. There were four varieties, and if the groups were equal each had six plots.
:::

::: esempio Sample size for a given effect
Three means $10$, $10$, $12$ with $\sigma=3$ are foreseen. How many data per group are needed for $F$ to be around $5$?

**The means.** The overall one is $10.67$, the sum of the squared deviations $0.44+0.44+1.78=2.67$.

**The expected numerator.** $\sigma^2+\tfrac{2.67\,n}2=9+1.33\,n$.

**The calculation.** $\tfrac{9+1.33\,n}9=5$ gives $n=27$. With ten per group we expect $F\approx 2.5$, below the threshold: the experiment would very probably be inconclusive.
:::

The program writes the table of the plants and then tests the threshold $3.35$ in three worlds without differences: equal variances, different variances with equal groups, different variances with groups of different size.

```python When to trust the threshold
import random

def table(groups):
    everyone = [y for g in groups for y in g]
    N, k = len(everyone), len(groups)
    m = sum(everyone) / N
    between = sum(len(g) * (sum(g) / len(g) - m) ** 2 for g in groups)
    within = sum((y - sum(g) / len(g)) ** 2 for g in groups for y in g)
    return between / (k - 1) / (within / (N - k))

random.seed(14)
worlds = {
    "equal variances": [(10, 1), (10, 1), (10, 1)],
    "one larger": [(10, 1), (10, 1), (10, 3)],
    "small and spread": [(4, 3), (13, 1), (13, 1)],
}
for name, shape in worlds.items():
    alarms = 0
    for _ in range(4000):
        groups = [[random.gauss(0, s) for _ in range(n)] for n, s in shape]
        alarms += table(groups) > 3.354
    print(f"{name:19} {alarms / 4000:.3f}")
>>> uscita
equal variances     0.048
one larger          0.069
small and spread    0.262
```

In all three cases the groups have the same mean, and every alarm is false. The third world shows the danger: a few very spread data move their mean, while the common variance, dominated by the large and compact groups, stays small.

## Common mistakes {#errori}

::: errore Sums of squares in place of mean squares
A sum of squares grows with the number of items it contains. Between the groups $20$ and within $80$ can be a huge effect, if there are $80$ degrees within.
:::

::: errore Wrong degrees of freedom
The degrees within the groups are $N-k$, one lost for each estimated mean. Writing $N-1$ mixes the “within” item with the total. The check is immediate: the degrees must add up.
:::

::: errore Result reduced to $F$ and $p$
The reader wants to know which means, how different, with what uncertainty. A table without the means is a verdict without the news.
:::

## Exercises {#esercizi}

::: esercizio Table for five diets [base]
Five diets, eight mice per diet. $SQ_f=48$, $SQ_d=105$. Complete the table and compare $F$ with the threshold $2.64$.
>>> soluzione
**The degrees.** $4$, $35$ and $39$.
---
**The mean squares.** $12$ and $3$.
---
**The ratio.** $F=4$, beyond the threshold. The explained share is $\tfrac{48}{153}\approx 0.31$.
:::

::: esercizio Intervals with pooled variance [base]
In the example of the plants $QM_d=0.389$ with $27$ degrees and $t_{27}=2.05$. Write the interval at $95\%$ for the mean of treatment $2$, $5.53$, with ten plants.
>>> soluzione
**The error.** $\sqrt{0.0389}\approx 0.197$.
---
**The interval.** $5.53\pm 0.40$: from $5.12$ to $5.93$. Using all three groups for the variance has taken the degrees from $9$ to $27$.
:::

::: esercizio Invariance of $F$ under linear transformations [medio]
We switch from grams to milligrams, then add to every weight the tare of $20$ milligrams. What changes in the table and what stays? Why?
>>> soluzione
**The tare.** It moves all the means by the same quantity: the deviations, and therefore the table, stay identical.
---
**The units.** Every sum of squares is multiplied by $1000^2$, mean squares included.
---
**The ratio.** $F$ is a ratio of quantities with the same unit and stays the same, like $p$ and $\eta^2$.
:::

::: esercizio Table from means and deviations [medio]
An article reports only the means and standard deviations of three groups of $12$: $20\pm4$, $23\pm5$, $26\pm4$. Rebuild $F$.
>>> soluzione
**Within.** With equal groups $QM_d$ is the mean of the variances: $\tfrac{16+25+16}3=19$, with $33$ degrees.
---
**Between.** The overall mean is $23$: $SQ_f=12\,(9+0+9)=216$, $QM_f=108$.
---
**The ratio.** $F\approx 5.7$, beyond the threshold $3.28$. Means, standard deviations and numbers are enough to redo someone else's calculation.
:::

::: esercizio Chi-squared limit of the $F$ distribution [avanzato]
Show that for $b\to\infty$ the law $F_{a,b}$ approaches that of $\tfrac{\chi^2_a}a$. Check with the threshold at $5\%$ of a chi-square with two degrees, which is found exactly from $P(\chi^2_2>x)=e^{-x/2}$.
>>> soluzione
**The denominator.** $\tfrac Vb$ is the mean of $b$ squares of standard normals: by the law of large numbers it tends to $1$.
---
**The limit.** There remains the numerator $\tfrac{U}a$, which has the stated law.
---
**The check.** $e^{-x/2}=0.05$ gives $x=5.99$, and $\tfrac{5.99}2\approx 3.00$: the threshold at which $F$ stops with three groups and very many data.
:::

## Did you get it? {#domande}

::: domanda Right tail of the $F$ test
Why does the $F$ test look only at the right tail, even though the means can differ in any direction?
( ) Because the $F$ law has only positive values. | It is true, and alone it would not explain which tail to look at.
(x) Any difference between the means enters squared and can only enlarge the numerator. | The direction is lost, the distance remains.
( ) To have more power, at the choice of the analyst. | There is no choice: the left tail collects means that are too similar.
:::

::: domanda Same $F$ with different sample sizes
Two experiments give $F=4$, the first with $N=15$ and the second with $N=1500$, three groups each. Where is the explained share larger?
( ) It is the same, because $F$ is the same. | The share also depends on the degrees of freedom.
(x) In the first: about $0.40$ against $0.005$. | With few data a large effect is needed to reach the same ratio.
( ) In the second, because there are more data. | With many data even a tiny effect reaches $F=4$.
:::

::: domanda Unequal variances and unbalanced sizes
A group of four observations is much more spread than the other two, of thirty. What is best?
( ) Use the usual table: the $F$ test is robust. | It is so with groups of similar size.
( ) Remove the four observations. | The information about that treatment would be thrown away.
(x) Use Welch's version, or ranks, and collect more data in that group. | The common variance would describe badly precisely the most uncertain group.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In the table sums and degrees add up; the mean squares are compared.
- $F$ follows a known law that depends on two numbers of degrees; with one degree in the numerator it is $t^2$.
- Beside the test we give means, intervals and explained share.
- The danger lies in small, widely spread groups.
:::

**Before this lesson**: [Variability between and within groups](unit:anova-e-test-non-parametrici-1).

**After this lesson**: [Comparisons, blocks, interactions](unit:anova-e-test-non-parametrici-3).

**Further reading**: G. W. Snedecor and W. G. Cochran, *Statistical Methods*, chapter 12; H. A. David, “First (?) Occurrence of Common Terms in Mathematical Statistics”, *The American Statistician*, 1995.
