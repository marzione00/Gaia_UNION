---
unit: analisi-delle-componenti-principali-3
titolo: Choice of the number of components
sottotitolo: A hundred and seventy-eight wines, thirteen measurements, and the comparison with chance
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Chemical analyses of three wines
Of a hundred and seventy-eight wines from Piedmont, made with grapes of three varieties, a laboratory measured alcohol, acids, phenols, colour, proline: thirteen numbers per bottle. You want to draw them on a sheet. How many new dimensions are needed, and what happens if the measurements have very different units?
:::

Proline is measured in hundreds, phenols in tenths. Before choosing **how many** components to keep we must decide on which scale to look. Then we need a way of telling a real component from one that would appear even in data without any relation.

## The idea in words {#idea}

::: idea A jury of thirteen people
Thirteen judges give a mark to every wine. One uses marks from $300$ to $1700$, the others from $0$ to $20$. If you add the marks, that one decides alone. To give everyone the same weight every judge is brought to the same scale: how far they moved from **their** mean, in units of **their** variability.
:::

Now every judge brings one unit of variance. A component that gathers almost five speaks for many judges together. One that gathers half says less than a single judge.

The analogy has two limits.

- Putting everyone on a par is a choice. If the measurements already have the same unit, like the squares of an image, it may be wrong.
- Even thirteen judges voting at random, on few wines, now and then seem to agree.

## The guided experiment {#esperimento}

::: previsione Dominance of a non-standardised variable
You calculate the components on the numbers as they are. How much variance does the first keep, and what does it represent?
( ) About $36\%$: the richness in phenols.
( ) About $8\%$, one thirteenth.
(x) $99.8\%$: proline.
( ) $100\%$: the wines are all the same.
>>> esito
Proline has a deviation of $315$, alcohol of $0.8$. On the raw numbers the first axis is proline under another name, and the other twelve measurements disappear.
:::

::: laboratorio componenti
{"vista":"vini"}
---
Remove and restore the common scale, and watch the three varieties separate. How many components exceed those born from chance?
:::

With the common scale the first two components keep $55\%$ of the variance, and in the drawing the three varieties form three almost separate clouds. The method was unaware of their existence.

## The formalism {#formalismo}

**The common scale.** Every measurement becomes $z_{ij}=\tfrac{x_{ij}-\bar x_j}{s_j}$. The covariances of the $z$ are the **correlations** of the measurements, and the total variance is $p$, the number of measurements.

When is it worth it? If the units are different, almost always. If they are the same and the differences in variance have a meaning, it is better to leave them.

::: definizione Stopping criteria
With eigenvalues $\lambda_1\ge\lambda_2\ge\dots$ we keep

1. enough components to reach a fixed share, for example $80\%$;
2. those with $\lambda_k>1$, on the common scale: longer than a single measurement;
3. those with $\lambda_k$ larger than what is obtained by **shuffling** every column on its own.
:::

The third is called **parallel analysis**. Shuffling a column its values stay the same, and every tie with the others is broken. The eigenvalues of that table show how much chance can do with these $n$ and $p$.

::: lettura The test on the wines
{"w":418,"h":224,"items":[{"t":"line","p":[40,178,408,178],"c":"muted","w":1.6},{"t":"rect","p":[50.8,18.0,20,160.0],"c":"force","r":1,"parte":"l"},{"t":"text","p":[60.8,196],"s":"1","size":13.5,"c":"muted"},{"t":"rect","p":[78.8,93.1,20,84.9],"c":"force","r":1,"parte":"l"},{"t":"text","p":[88.8,196],"s":"2","size":13.5,"c":"muted"},{"t":"rect","p":[106.8,128.8,20,49.2],"c":"force","r":1,"parte":"l"},{"t":"text","p":[116.8,196],"s":"3","size":13.5,"c":"muted"},{"t":"rect","p":[134.8,146.8,20,31.2],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[144.8,196],"s":"4","size":13.5,"c":"muted"},{"t":"rect","p":[162.8,149.0,20,29.0],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[172.8,196],"s":"5","size":13.5,"c":"muted"},{"t":"rect","p":[190.8,156.2,20,21.8],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[200.8,196],"s":"6","size":13.5,"c":"muted"},{"t":"rect","p":[218.8,159.3,20,18.7],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[228.8,196],"s":"7","size":13.5,"c":"muted"},{"t":"rect","p":[246.8,166.2,20,11.8],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[256.8,196],"s":"8","size":13.5,"c":"muted"},{"t":"rect","p":[274.8,168.2,20,9.8],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[284.8,196],"s":"9","size":13.5,"c":"muted"},{"t":"rect","p":[302.8,169.5,20,8.5],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[312.8,196],"s":"10","size":13.5,"c":"muted"},{"t":"rect","p":[330.8,170.3,20,7.7],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[340.8,196],"s":"11","size":13.5,"c":"muted"},{"t":"rect","p":[358.8,172.3,20,5.7],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[368.8,196],"s":"12","size":13.5,"c":"muted"},{"t":"rect","p":[386.8,174.5,20,3.5],"c":"muted","r":1,"parte":"l"},{"t":"text","p":[396.8,196],"s":"13","size":13.5,"c":"muted"},{"t":"poly","pts":[[60.6,124.4],[88.6,129.5],[116.6,132.4],[144.6,136.2],[172.6,138.4],[200.6,140.7],[228.6,142.8],[256.6,145.2],[284.6,148.0],[312.6,149.7],[340.6,151.8],[368.6,153.1],[396.6,155.3]],"c":"accent","w":3,"parte":"c"},{"t":"circle","p":[60.6,124.4,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[88.6,129.5,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[116.6,132.4,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[144.6,136.2,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[172.6,138.4,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[200.6,140.7,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[228.6,142.8,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[256.6,145.2,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[284.6,148.0,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[312.6,149.7,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[340.6,151.8,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[368.6,153.1,3.6],"c":"accent","parte":"c"},{"t":"circle","p":[396.6,155.3,3.6],"c":"accent","parte":"c"},{"t":"text","p":[78.8,31.8],"s":"4.71","size":15.5,"c":"force","a":"start","parte":"l"},{"t":"text","p":[109.6,99.8],"s":"2.50","size":15.5,"c":"force","a":"start","parte":"l"},{"t":"text","p":[230,113.4],"s":"shuffled columns","size":15.5,"c":"accent","a":"start","parte":"c"},{"t":"text","p":[224,216],"s":"component","size":14,"c":"muted"}]}
---
The thirteen measurements give thirteen eigenvalues. We keep component $k$ as long as

$$\parte{l}{\lambda_k}>\parte{c}{\lambda_k^{\text{chance}}}$$

[l] eigenvalue of the wines : the variance gathered by the component; the first three lie above the line
[c] eigenvalue from chance : exceeded in only $5\%$ of the tables with shuffled columns
:::

| component | eigenvalue | from chance, at $95\%$ | share gathered |
|---|---|---|---|
| $1$ | $4.71$ | $1.58$ | $36\%$ |
| $2$ | $2.50$ | $1.43$ | $55\%$ |
| $3$ | $1.45$ | $1.34$ | $67\%$ |
| $4$ | $0.92$ | $1.23$ | $74\%$ |
| $5$ | $0.85$ | $1.17$ | $80\%$ |

The last two rules say three. The first, with $80\%$, wants five. Which to follow depends on the purpose. For a drawing two are enough; to say how many different things the data tell we use the third; to prepare another model we choose with cross-validation, like every knob.

::: legge Interpretation of a component
On the common scale the correlation between measurement $j$ and component $k$ is $\sqrt{\lambda_k}\,u_{jk}$. Its square is the share of the variance of that measurement told by that component.
:::

On the first axis flavonoids ($0.42$), total phenols ($0.40$) and absorbance ($0.38$) weigh: it can be read as richness in phenols. On the second colour ($0.53$), alcohol ($0.48$) and proline ($0.37$): a sturdy wine. Barolo is high on both, Barbera low on the first and high on the second, Grignolino low on the second.

::: approfondimento Spearman and the factors of intelligence
In $1904$ Charles Spearman noticed that children good at one school test tend to be good at the others, and proposed a common factor. Since then the question “how many factors?” has divided psychology: two, seven, eight. The delicate point is that the calculations do not decide it alone. The same table of correlations can be told with axes turned in different ways, all equally precise. In $1965$ John Horn proposed comparing the eigenvalues with those of data without ties: for forty years comparison studies have named it among the most reliable rules, and programs often offer as default the rule of one, which keeps too many.
:::

## The proofs {#dimostrazione}

**The sum is $p$.** On the common scale every measurement has variance $1$, and the sum of the eigenvalues is the trace of the correlation matrix, that is $p$. On average an eigenvalue is $1$. $\square$

**Correlation between measurement and component.** With $t_k=\sum_mz_mu_{mk}$ we have $\operatorname{Cov}(z_j,t_k)=\sum_mR_{jm}u_{mk}=\lambda_ku_{jk}$. The deviation of $t_k$ is $\sqrt{\lambda_k}$ and that of $z_j$ is $1$, so the correlation is $\sqrt{\lambda_k}u_{jk}$. Adding the squares over all $k$ we obtain $\sum_k\lambda_ku_{jk}^2=R_{jj}=1$. $\square$

**Chance spreads the eigenvalues.** With data without ties the true matrix is the identity, and every true eigenvalue is $1$. Those calculated on $n$ rows scatter: for large $n$ and $p$ they lie between $\big(1-\sqrt{p/n}\big)^2$ and $\big(1+\sqrt{p/n}\big)^2$, a result by Marčenko and Pastur. With $p=13$ and $n=178$ the upper limit is $1.61$: the rule of one promotes many components born from chance. Here the proof is only recalled.

## Worked examples {#esempi}

::: esempio Correlations from the first component
The first eigenvalue is $4.71$, the weights of flavonoids and of ashes are $0.423$ and $-0.002$. How much of the variance of each measurement does the first axis tell?

**The flavonoids.** Correlation $\sqrt{4.71}\cdot0.423\approx 0.92$, squared $84\%$.

**The ashes.** Almost zero: for them another axis is needed.

**The reading.** A component summarises some measurements well and ignores others. Looking only at the total share hides it.
:::

::: esempio Clustering on the components
With $3$-means the wines are divided into three groups. The agreement with the varieties is $0.37$ on the raw numbers, $0.90$ on the common scale with all the measurements, $0.90$ with two components only. What do we get from it?

**The scale** matters a great deal: without it, the method groups by proline.

**The two components** are enough to find the varieties almost as well as thirteen measurements: six wines out of $178$ in the wrong group against six.

**The reading.** The discarded part, $45\%$ of the variance, was talking about something else.
:::

::: esempio Comparison of three stopping rules
A questionnaire with ten questions and $100$ people has eigenvalues $3.1$, $1.6$, $1.15$, $1.02$, $0.8$ and then smaller. How many factors?

**The rule of one** says four.

**Chance.** The upper limit is $\big(1+\sqrt{0.1}\big)^2\approx 1.73$, and the following ones a little less: about $1.5$ for the second and $1.35$ for the third. Two remain.

**The reading.** The third and the fourth factor would have had a name and a chapter, and would have vanished with another hundred people.
:::

```python Shuffling the columns
from math import sqrt
from random import Random

chance = Random(8)
n, p = 80, 6
X = []
for _ in range(n):
    a, b = chance.gauss(0, 1), chance.gauss(0, 1)
    X.append([a, a, a, b, b, 0])
X = [[v + chance.gauss(0, 0.8) for v in r] for r in X]

def eigenvalues(X):
    C = []
    for c in zip(*X):
        m = sum(c) / n
        s = sqrt(sum((v - m) ** 2 for v in c) / (n - 1))
        C.append([(v - m) / s for v in c])
    S = [[sum(a * b for a, b in zip(c, d)) / (n - 1) for d in C] for c in C]
    L = []
    for _ in range(p):
        v = [1 + 0.1 * j for j in range(p)]
        for _ in range(200):
            w = [sum(a * b for a, b in zip(r, v)) for r in S]
            l = sqrt(sum(c * c for c in w))
            v = [c / l for c in w]
        L.append(l)
        S = [[S[j][k] - l * v[j] * v[k] for k in range(p)] for j in range(p)]
    return sorted(L, reverse=True)

real = eigenvalues(X)
trials = []
for _ in range(40):
    C = [list(c) for c in zip(*X)]
    for c in C:
        chance.shuffle(c)
    trials.append(eigenvalues(list(zip(*C))))
for k in range(p):
    threshold = sorted(r[k] for r in trials)[37]
    print(k + 1, f"{real[k]:.2f} {threshold:.2f}", "keep" if real[k] > threshold else "-")
>>> uscita
1 2.29 1.60 keep
2 1.54 1.31 keep
3 0.99 1.11 -
4 0.60 1.02 -
5 0.34 0.89 -
6 0.24 0.75 -
```

Six measurements, two hidden causes. The comparison with the shuffled columns finds both. The rule of one would have been in doubt about the third.

## Common mistakes {#errori}

::: errore Unjustified standardisation
In an image a square that is almost always white has a tiny variance. Bringing it to variance one, its noise counts as much as the centre of the picture.
:::

::: errore Fixed variance threshold
With very noisy measurements $80\%$ contains mostly noise. With almost twin measurements one component reaches $95\%$ and the second may contain the news.
:::

::: errore Components with close eigenvalues
The last components have close eigenvalues, so unstable axes: with other wines their weights would change completely.
:::

## Exercises {#esercizi}

::: esercizio Three rules for eight variables [base]
On the common scale eight measurements give eigenvalues $3.2$, $1.8$, $1.1$, $0.7$, $0.5$, $0.3$, $0.25$, $0.15$. How many components do the rule of one and that of $80\%$ keep?
>>> soluzione
**The rule of one.** Three.
---
**The eighty.** The sum is $8$. The gathered shares: $40\%$, $62.5\%$, $76.3\%$, $85\%$. Four.
:::

::: esercizio Components of two standardised variables [base]
Two measurements with correlation $r$ are brought to the common scale. Find the eigenvalues and the axes. How much variance does the first keep for $r=0.5$ and $r=0.9$?
>>> soluzione
**The eigenvalues.** Of $\begin{pmatrix}1&r\\r&1\end{pmatrix}$ they are $1+r$ and $1-r$, with axes $\tfrac{(1,1)}{\sqrt2}$ and $\tfrac{(1,-1)}{\sqrt2}$.
---
**The shares.** $\tfrac{1+r}2$: $75\%$ and $95\%$. The axis is always at $45°$, whatever the measurements.
:::

::: esercizio Marchenko-Pastur bound [medio]
Calculate the upper limit of Marčenko and Pastur for $p=20$ with $n=50$, $n=200$, $n=2000$. How many rows are needed for it to be below $1.2$? What does it say about the rule of one?
>>> soluzione
**The values.** $(1+0.632)^2\approx 2.66$; $(1+0.316)^2\approx 1.73$; $(1.1)^2=1.21$.
---
**How many rows.** $\sqrt{p/n}<\sqrt{1.2}-1\approx 0.0954$: $n>\tfrac{20}{0.00911}\approx 2196$.
---
**The rule of one** is reasonable only with very many rows for every measurement.
:::

::: esercizio Principal component regression [medio]
In place of $p$ correlated columns we use the first $q$ components as columns of a regression. What do we gain in estimating the coefficients? What do we risk? How do we choose $q$?
>>> soluzione
**The gain.** The columns are uncorrelated, so every coefficient is estimated on its own. We avoid the directions with almost no variance, where the standard error explodes.
---
**The risk.** The direction the answer needs may be among those discarded.
---
**The choice.** With cross-validation on the prediction error, recalculating mean, scale and axes in every fold.
:::

::: esercizio Communality of a variable [avanzato]
On the common scale the sum $\sum_{k\le q}\lambda_ku_{jk}^2$ is the share of the variance of measurement $j$ told by the first $q$ components. Show that the mean of these shares over the measurements is the total share of variance kept. For the wines, with two components, the total share is $55\%$: can there be a measurement told at $90\%$ and one at $5\%$? Check it for flavonoids (weights $0.423$ and $-0.003$) and magnesium ($0.142$ and $0.300$).
>>> soluzione
**The mean.** $\tfrac1p\sum_j\sum_{k\le q}\lambda_ku_{jk}^2=\tfrac1p\sum_{k\le q}\lambda_k$, because every axis has length one. It is the total share, since $p=\sum_k\lambda_k$.
---
**The flavonoids.** $4.71\cdot0.179+2.50\cdot0.00001\approx 0.84$.
---
**The magnesium.** $4.71\cdot0.0202+2.50\cdot0.09\approx 0.32$. A mean of $55\%$ may hide large differences, so it pays to look measurement by measurement.
:::

## Did you get it? {#domande}

::: domanda Sensors with the same unit
Four equal sensors measure temperature in four rooms, in degrees. You want the components. Do you bring everything to the same scale?
(x) Probably not: that one room varies more than the others is information. | If we care only about which vary together, the other choice is possible too, provided we say so.
( ) It makes no difference: the axes are the same. | They change, unless the variances are already equal.
( ) Yes, always. | With the same units the choice is open, and the differences in variance may be the news.
:::

::: domanda Eigenvalues compatible with noise
On twelve measurements on a common scale the eigenvalues go from $1.25$ to $0.8$, with a thousand rows. What do you get from it?
( ) That the first six components are enough. | They would keep little more than half the variance, without any structure.
( ) That there is a calculation error. | It is what we expect from measurements without ties: the limit of chance is $1.23$.
(x) That the measurements are almost uncorrelated, and there is little to summarise. | An almost round cloud has shadows all alike.
:::

::: domanda Visible clusters and known classes
In the drawing of the first two components of the wines three clouds appear, and nobody gave the varieties to the method. What can be stated?
( ) That the other eleven components are noise. | They may tell the vintage, the area, the cellar.
(x) That the directions in which the wines vary most are also those in which the varieties differ. | It is a property of these data, and it could have been otherwise.
( ) That principal components always find the groups. | They look for variance. Groups appear when they are an important cause of it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With different units every measurement is brought to variance one; otherwise whoever has the largest numbers rules.
- The components to keep are chosen according to the purpose; by shuffling the columns we see what chance would do.
- The weights, multiplied by $\sqrt{\lambda_k}$, are correlations: they serve to read the axes.
- A high total share may leave out whole measurements.
:::

**Data**: M. Forina and others, *Wine*, UCI Machine Learning Repository, CC BY 4.0 licence.

**Before this lesson**: [Principal components and eigenvectors](unit:analisi-delle-componenti-principali-2); [Choice of the number of clusters](unit:raggruppamento-4).

**After this lesson**: [Nonlinear dimensionality reduction](unit:analisi-delle-componenti-principali-4).

**Further reading**: J. L. Horn, “A Rationale and Test for the Number of Factors in Factor Analysis”, *Psychometrika*, 1965; I. T. Jolliffe, *Principal Component Analysis*, 2002.
