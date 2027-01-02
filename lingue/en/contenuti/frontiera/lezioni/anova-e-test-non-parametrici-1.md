---
unit: anova-e-test-non-parametrici-1
titolo: Variability between and within groups
sottotitolo: How a comparison of variances decides whether means are different
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Comparison of three treatments
Thirty plants are divided at random into three groups: no treatment, treatment $1$, treatment $2$. At the end the mean dry weight is $5.03$, $4.66$ and $5.53$ grams. The three means are different, as would be any three means of ten plants. How different must they be to say that the treatment matters?
:::

With two groups Student's test is enough. With three we could repeat it for every pair, three times; with ten groups forty-five times, and the false alarms would pile up. The **analysis of variance** asks a single question: are the means more spread out than chance alone would spread them?

## The idea in words {#idea}

::: idea Two ways of measuring the same noise
Within each group the plants received the same treatment: their variety is pure noise, and it can be measured. The group means also fluctuate because of noise, and we know by how much: the variance of a mean of ten is a tenth of that of one plant. If the treatment is useless, the spread **between** the means, multiplied by ten, should give the same number found **within** the groups. If it is much larger, something else separates the means.
:::

It is like listening to three conversations in a café. How much chatter there is at each table can be measured by standing still. If the differences between one table and another greatly exceed that chatter, the tables are really talking about different things.

The analogy has two limits.

- The chatter may change from one table to another. The method supposes that the noise has the same variance in all the groups.
- By listening we understand who says what. The overall comparison signals a difference and is silent about which groups produce it.

## The guided experiment {#esperimento}

::: previsione Quantities that determine $F$
Let $F$ be the ratio between the spread between the groups and that within. In the plant data it is $4.8$. The deviations of every plant from the mean of its own group are doubled, leaving the means still. $F$ becomes
( ) $9.7$
( ) $4.8$, because the means are the same
( ) $2.4$
(x) $1.2$
>>> esito
Variances grow with the square: the denominator is multiplied by four and $F$ falls to $1.2$. The same three means, which were a convincing difference before, become ordinary noise. A distance between means is large or small only relative to the variety of the individuals.
:::

::: laboratorio varianza
{"vista":"gruppi","gruppi":[[4.17,5.58,5.18,6.11,4.5,4.61,5.17,4.53,5.33,5.14],[4.81,4.17,4.41,3.59,5.87,3.83,6.03,4.89,4.32,4.69],[6.31,5.12,5.54,5.5,5.37,5.29,4.92,6.15,5.8,5.26]],"nomi":["control","treatment 1","treatment 2"],"fra":1,"dentro":1}
---
One slider moves the means apart, the other widens the groups. Bring the means to coincide and see where $F$ goes. Then put them back and find by how much you must widen the groups for the difference to stop being convincing.
:::

It is enough to widen the groups by $21\%$ for $F$ to fall below $3.35$, the threshold at $5\%$ for these data: $\tfrac{4.85}{1.21^2}\approx 3.31$. The conclusion of the experiment is therefore less solid than the three means suggest, and a second harvest would be the best check.

## The formalism {#formalismo}

Let there be $k$ groups, with $n_i$ data in group $i$ and $N$ in all. We denote by $\bar y_i$ the mean of the group and by $\bar y$ that of all.

::: legge Decomposition of the dispersion
The total spread is the sum of two pieces:

$$\sum_{i,j}(y_{ij}-\bar y)^2=\sum_in_i(\bar y_i-\bar y)^2+\sum_{i,j}(y_{ij}-\bar y_i)^2.$$
:::

::: lettura Nine data, two kinds of deviation
{"w":430,"h":200,"items":[{"t":"line","p":[24,94.1,406,94.1],"c":"accent","w":2.2,"dash":true,"parte":"g"},{"t":"text","p":[20,86.1],"s":"overall mean","size":14,"c":"accent","a":"start","parte":"g"},{"t":"line","p":[52,136.0,142,136.0],"c":"force2","w":3.4,"parte":"f"},{"t":"line","p":[68,136.0,68,154],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[68,154,5.5],"c":"force","parte":"d"},{"t":"circle","p":[92,136,5.5],"c":"force","parte":"d"},{"t":"line","p":[116,136.0,116,118],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[116,118,5.5],"c":"force","parte":"d"},{"t":"arrow","p":[134,94.1,134,136.0],"c":"force2","w":2.6,"parte":"f"},{"t":"text","p":[92,188],"s":"A","size":16,"c":"muted"},{"t":"line","p":[176,82.0,266,82.0],"c":"force2","w":3.4,"parte":"f"},{"t":"line","p":[192,82.0,192,100],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[192,100,5.5],"c":"force","parte":"d"},{"t":"circle","p":[216,82,5.5],"c":"force","parte":"d"},{"t":"line","p":[240,82.0,240,64],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[240,64,5.5],"c":"force","parte":"d"},{"t":"arrow","p":[258,94.1,258,82.0],"c":"force2","w":2.6,"parte":"f"},{"t":"text","p":[216,188],"s":"B","size":16,"c":"muted"},{"t":"line","p":[300,64.0,390,64.0],"c":"force2","w":3.4,"parte":"f"},{"t":"line","p":[316,64.0,316,100],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[316,100,5.5],"c":"force","parte":"d"},{"t":"circle","p":[340,64,5.5],"c":"force","parte":"d"},{"t":"line","p":[364,64.0,364,28],"c":"force","w":2,"parte":"d"},{"t":"circle","p":[364,28,5.5],"c":"force","parte":"d"},{"t":"arrow","p":[382,94.1,382,64.0],"c":"force2","w":2.6,"parte":"f"},{"t":"text","p":[340,188],"s":"C","size":16,"c":"muted"}]}
---
$$F=\frac{\parte{f}{\text{between}}/(k-1)}{\parte{d}{\text{within}}/(N-k)}=\frac{\parte{f}{26}/2}{\parte{d}{12}/6}=6.5$$

[g] $\bar y=7.33$ : the mean of all nine data
[f] $\sum n_i(\bar y_i-\bar y)^2=26$ : the arrows: every mean counted three times, once per datum
[d] $\sum(y_{ij}-\bar y_i)^2=12$ : the deviations of each datum from the mean of its own group
:::

Each sum is divided by its own degrees of freedom: $k-1$ free means once the overall one is fixed, $N-k$ free deviations within the groups. If the true means are equal, numerator and denominator both estimate $\sigma^2$ and $F$ is close to $1$. If they are different, the numerator grows.

For the thirty plants: between the groups $3.77$ with $2$ degrees, within $10.49$ with $27$. $F=\tfrac{1.883}{0.389}\approx 4.85$, and with equal means such a value comes out $16$ times in a thousand.

**What is supposed.** Independent data; equal variance in the groups; bell-shaped deviations, which matter little if the groups are large enough. The first hypothesis is the most important, and is guaranteed by the way the data are collected.

::: approfondimento Origin of the analysis of variance
The method was born in the countryside. In $1919$ the agricultural station of Rothamsted, near London, hired Ronald Fisher to get something out of more than seventy years of registers: every summer, since $1843$, the wheat of plots fertilised in different ways had been weighed. The harvests varied because of the fertiliser, the rain, the soil, the weeds, all together. Fisher understood that the variance, unlike the standard deviation, can be added and therefore also divided: so much to the fertiliser, so much to the rain, so much to the rest. Then he went further, and asked how to arrange the plots so that the division would be clean. The art of designing experiments began there.
:::

## The proofs {#dimostrazione}

**Decomposition of the dispersion.** We write $y_{ij}-\bar y=(y_{ij}-\bar y_i)+(\bar y_i-\bar y)$ and square. Adding over $j$ the double product is $2(\bar y_i-\bar y)\sum_j(y_{ij}-\bar y_i)=0$, because the deviations of a group from its own mean add up to zero. $\square$

**What the two pieces estimate.** Within: each group gives $(n_i-1)\sigma^2$ on average, in all $(N-k)\sigma^2$. Between: let $\bar y_i=\mu_i+\bar\varepsilon_i$, with $\operatorname{Var}(\bar\varepsilon_i)=\tfrac{\sigma^2}{n_i}$, and let $\mu$ be the weighted mean of the $\mu_i$. The expected value is

$$E\Big(\sum_in_i(\bar y_i-\bar y)^2\Big)=\sum_in_i(\mu_i-\mu)^2+(k-1)\sigma^2.$$

The second term is $k\sigma^2$, the contribution of the $\bar\varepsilon_i$, minus $\sigma^2$, the contribution of the overall mean. Dividing by $k-1$ we find $\sigma^2$ plus a term that is zero only when the true means coincide. $\square$

## Worked examples {#esempi}

::: esempio Analysis of variance on nine data
Three groups: $4,5,6$; $7,8,9$; $7,9,11$. Carry out the analysis, knowing that the threshold at $5\%$ for $2$ and $6$ degrees is $5.14$.

**The means.** $5$, $8$, $9$; that of all $\tfrac{66}9\approx 7.33$.

**Within.** $2+2+8=12$, with six degrees: $2$.

**Between.** $3\,(5.44+0.44+2.78)=26$, with two degrees: $13$.

**The ratio.** $F=6.5$, beyond the threshold. The groups differ, and the test stops here.
:::

::: esempio Equivalence with the $t$ test
Show on the groups $4,5,6$ and $7,8,9$ that the analysis of variance repeats Student's test with common variance.

**Student.** Common variance $1$, standard error $\sqrt{\tfrac23}\approx 0.816$, $t=\tfrac{-3}{0.816}\approx -3.67$.

**Variance.** Between: $3\,(2.25+2.25)=13.5$ with one degree; within: $1$. $F=13.5$.

**The link.** $t^2=13.5$: with two groups $F=t^2$ and the $p$-values coincide.
:::

The program calculates $F$ for the plants, then shuffles the treatments twenty thousand times and counts how often chance does as much.

```python F and shuffling
import random

data = [4.17, 5.58, 5.18, 6.11, 4.50, 4.61, 5.17, 4.53, 5.33, 5.14,
        4.81, 4.17, 4.41, 3.59, 5.87, 3.83, 6.03, 4.89, 4.32, 4.69,
        6.31, 5.12, 5.54, 5.50, 5.37, 5.29, 4.92, 6.15, 5.80, 5.26]

def ratio(v, k=3):
    n = len(v) // k
    groups = [v[i * n:(i + 1) * n] for i in range(k)]
    m = sum(v) / len(v)
    means = [sum(g) / n for g in groups]
    between = n * sum((a - m) ** 2 for a in means)
    within = sum((y - a) ** 2 for g, a in zip(groups, means) for y in g)
    return between / (k - 1) / (within / (len(v) - k))

random.seed(10)
seen = ratio(data)
as_much = 0
for _ in range(20000):
    random.shuffle(data)
    as_much += ratio(data) >= seen
print(f"F = {seen:.2f}  p = {as_much / 20000:.3f}")
>>> uscita
F = 4.85  p = 0.015
```

Shuffling uses only the drawing of lots for the plants and gives almost the same $p$ as the theoretical law, $0.016$.

## Common mistakes {#errori}

::: errore Comparison of variances presumed from the name
The name deceives. Two estimates of the variance are used to decide about the **means**. To compare the spread of the groups other tests are needed.
:::

::: errore Difference extended to all groups
A large $F$ says that the true means are not all equal. One group out of place may be enough. Which are different is sought afterwards, with the due corrections.
:::

::: errore Pseudoreplication
Measuring ten leaves on each of three plants per treatment we have three observations, and thirty numbers. The leaves of the same plant resemble each other: using them as independent inflates the degrees of freedom and the false alarms.
:::

## Exercises {#esercizi}

::: esercizio Completion of an analysis-of-variance table [base]
Four groups of five data: spread between the groups $60$, total $140$. Find the degrees of freedom, the two mean squares and $F$. The threshold at $5\%$ is $3.24$.
>>> soluzione
**Within.** $140-60=80$.
---
**The degrees.** $3$ and $16$.
---
**The ratio.** $\tfrac{60}3=20$ and $\tfrac{80}{16}=5$: $F=4$, beyond the threshold.
:::

::: esercizio Qualitative prediction of $F$ [base]
Without complete calculations, say whether $F$ is zero, small or large: (a) $1,2,3$; $1,2,3$; $1,2,3$. (b) $1,2,3$; $11,12,13$; $21,22,23$. (c) $0,10,20$; $1,11,21$; $2,12,22$.
>>> soluzione
**(a)** Zero: the means coincide.
---
**(b)** Huge: means ten apart, internal spread one. $F=\tfrac{300}1=300$.
---
**(c)** Almost zero: means $10,11,12$ and internal variance $100$. $F=\tfrac3{100}=0.03$.
:::

::: esercizio Pairwise comparisons and false positives [medio]
With five groups how many pairwise comparisons exist? If they were independent and without real differences, with threshold $0.05$, what would be the probability of at least one false alarm? Why does the analysis of variance avoid the problem?
>>> soluzione
**The comparisons.** $\tfrac{5\cdot4}2=10$.
---
**The probability.** $1-0.95^{10}\approx 0.40$. The comparisons share the groups, and the exact number is slightly lower.
---
**The reason.** It asks a single question and spends the $5\%$ only once.
:::

::: esercizio Share of explained variance [medio]
The share $\eta^2=\tfrac{\text{between}}{\text{total}}$ says how much spread is to be attributed to the groups. Calculate it for the plants, with $3.77$ and $10.49$. Show that $F=\tfrac{\eta^2}{1-\eta^2}\cdot\tfrac{N-k}{k-1}$, and say what $F$ would be with the same share and three hundred plants.
>>> soluzione
**The share.** $\tfrac{3.77}{14.26}\approx 0.26$.
---
**The formula.** Between $=\eta^2T$ and within $=(1-\eta^2)T$: dividing each by its own degrees, $T$ cancels.
---
**Three hundred plants.** $0.359\cdot\tfrac{297}2\approx 53$. The share measures the effect, $F$ measures how certain it is.
:::

::: esercizio Analysis of variance as regression [avanzato]
Write the analysis with three groups as a regression with two indicator columns. What are the coefficients and the predictions? Why is the $F$ of the two columns the same as that of the decomposition?
>>> soluzione
**The model.** $y=b_0+b_1g_1+b_2g_2$, with $g_1$ and $g_2$ equal to one in the second and in the third group.
---
**The predictions.** Every group has a free value: least squares choose its mean. $b_0=\bar y_1$, $b_1=\bar y_2-\bar y_1$, $b_2=\bar y_3-\bar y_1$.
---
**The ratio.** The explained part is $\sum(\hat y-\bar y)^2=\sum n_i(\bar y_i-\bar y)^2$, the residuals are the deviations within the groups, with $p-1=2$ and $N-3$ degrees. It is the same right triangle as that of the [linear model](unit:regressione-2).
:::

## Did you get it? {#domande}

::: domanda $F$ ratio below one
An analysis gives $F=0.4$. How is it read?
( ) There is an error: $F$ is at least one. | It is about one on average, and often falls below.
(x) The means are less spread than noise would usually make them: no clue of differences. | With equal means it happens frequently.
( ) The means are proven equal. | The proof is missing: perhaps the experiment is too small.
:::

::: domanda Sample-size factor in the between-group spread
Why is the spread between the means multiplied by the number of data of the group?
(x) Because the mean of $n$ data has variance $\tfrac{\sigma^2}n$, and this way we return to $\sigma^2$. | The two estimates become comparable.
( ) To give more importance to large groups. | It does so, and it is a consequence.
( ) Because the sum must extend to all the data, by convention. | The sum shows it; the reason why the ratio works is another.
:::

::: domanda Critical assumption of the analysis
Which violation damages the analysis the most?
(x) Repeated observations on the same person treated as different people. | The data are far fewer than those counted.
( ) Groups with $18$, $20$ and $22$ data. | The formula admits groups of different size.
( ) Slightly asymmetric deviations, with twenty data per group. | The means are almost normal all the same.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The total spread divides exactly between groups and within groups.
- If the true means are equal the two mean squares estimate the same variance, and $F$ is close to one.
- A single question for many groups avoids the build-up of false alarms.
- $F$ says whether there is a difference; which groups and how much must be sought afterwards.
:::

**Before this lesson**: [Model diagnostics](unit:regressione-4); [Choice of the test](unit:test-di-ipotesi-3).

**After this lesson**: [The analysis of variance table and the F distribution](unit:anova-e-test-non-parametrici-2).

**Further reading**: R. A. Fisher, *Statistical Methods for Research Workers*, chapter 7; A. J. Dobson and A. G. Barnett, *An Introduction to Generalized Linear Models*, from which the weights of the plants come.
