---
unit: raggruppamento-4
titolo: Choice of the number of clusters
sottotitolo: Comparing with chance, with oneself and with those who know the field
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Checking a customer segmentation
A consultant presents four types of customers, each with a name and a colour. The data were a single cloud, without any division. The method gave four because four had been asked for. How could this have been noticed before the meeting?
:::

The questions are two. How many groups are best, if there are groups? And above all: are there any? No formula answers with certainty. There are however tests that an invented clustering struggles to pass.

## The idea in words {#idea}

::: idea Constellations
People have always seen figures in the stars. Different peoples, before the same sky, have drawn different figures: a sign that the figures are in the eyes. The Pleiades, instead, have been seen by almost everyone. To know whether a group of stars is really a group we can scatter the same number of stars at random, many times, and count how often one so dense appears.
:::

Two tests, then: the comparison with chance, and the agreement between different observers.

The analogy has two limits.

- “At random” may mean many things. We must say which cloud without groups is used as the term of comparison.
- The Pleiades have a physical explanation: they were born together. That, in the end, is what convinces.

## The guided experiment {#esperimento}

::: previsione Inertia and number of clusters
On a cloud of eighty points you try from one to eighty groups and keep the number with the lowest inertia. Which wins?
( ) The true number.
( ) One.
( ) It depends on the shape of the cloud.
(x) Eighty.
>>> esito
With one centre per point the inertia is zero. It is the same deception as the polynomial that passes through all the data: a score that always improves must be compared with how much it would improve by itself.
:::

::: laboratorio raggruppa
{"vista":"quanti"}
---
Change the cloud and the number of groups, and see what the silhouette and the comparison with chance advise. On which clouds are they both wrong?
:::

## The formalism {#formalismo}

**The elbow.** We draw the inertia $W_k$ as a function of $k$. Up to the right number it falls fast, then slowly: the point where it bends suggests the answer. Often the elbow is doubtful, and everyone sees it where they like.

::: lettura The silhouette
{"w":420,"h":186,"items":[{"t":"line","p":[142,92,62,60],"c":"force","w":2.2,"parte":"a"},{"t":"line","p":[142,92,52,108],"c":"force","w":2.2,"parte":"a"},{"t":"line","p":[142,92,92,132],"c":"force","w":2.2,"parte":"a"},{"t":"line","p":[142,92,104,44],"c":"force","w":2.2,"parte":"a"},{"t":"line","p":[142,92,300,60],"c":"force2","w":1.6,"dash":true,"parte":"b"},{"t":"line","p":[142,92,330,96],"c":"force2","w":1.6,"dash":true,"parte":"b"},{"t":"line","p":[142,92,296,130],"c":"force2","w":1.6,"dash":true,"parte":"b"},{"t":"line","p":[142,92,352,58],"c":"force2","w":1.6,"dash":true,"parte":"b"},{"t":"line","p":[142,92,362,128],"c":"force2","w":1.6,"dash":true,"parte":"b"},{"t":"circle","p":[62,60,7],"c":"force"},{"t":"circle","p":[52,108,7],"c":"force"},{"t":"circle","p":[92,132,7],"c":"force"},{"t":"circle","p":[104,44,7],"c":"force"},{"t":"circle","p":[300,60,7],"c":"force2"},{"t":"circle","p":[330,96,7],"c":"force2"},{"t":"circle","p":[296,130,7],"c":"force2"},{"t":"circle","p":[352,58,7],"c":"force2"},{"t":"circle","p":[362,128,7],"c":"force2"},{"t":"circle","p":[142,92,9],"c":"accent"},{"t":"text","p":[80,172],"s":"a: distance from home","size":15,"c":"force","parte":"a"},{"t":"text","p":[306,172],"s":"b: distance from neighbours","size":15,"c":"force2","parte":"b"},{"t":"text","p":[200,26],"s":"s = 0.60","size":17,"c":"accent"}]}
---
For the point in the middle of the drawing the members of its own group are much closer than the others, and the silhouette is $0.60$.

$$s_i=\frac{\parte{b}{b_i}-\parte{a}{a_i}}{\max(a_i,b_i)}$$

[a] distance from home : the mean distance of the point from the others of its group
[b] distance from the neighbours : the mean distance from the nearest of the other groups
:::

$s_i$ lies between $-1$ and $1$. Near $1$ the point is well placed, near $0$ it is on a border, below zero it would be better elsewhere. We choose the $k$ with the highest mean silhouette. With a single group the silhouette does not exist, so this method always advises at least two groups.

::: definizione Gap statistic
We scatter many clouds of $n$ uniform points in the same rectangle as the data, and for each we calculate the best inertia. The gap is

$$G_k=\overline{\ln W_k^{\,\text{chance}}}-\ln W_k.$$

We take the smallest $k$ whose gap reaches the highest, within its uncertainty.
:::

| groups | three clouds: silhouette | gap from chance | one cloud: silhouette | gap from chance |
|---|---|---|---|---|
| $1$ | missing | $0.11$ | missing | $0.52\pm0.06$ |
| $2$ | $0.47$ | $0.15$ | $0.38$ | $0.54\pm0.06$ |
| $3$ | $0.66$ | $0.95$ | $0.35$ | $0.37$ |
| $4$ | $0.55$ | $0.72$ | $0.37$ | $0.27$ |

On the three clouds the two methods agree. On the single one the gap answers **one**, and the silhouette proposes some anyway, with low values.

**With the bells** there is one more road. The likelihood rises with the number of bells, and every parameter is paid for: the criterion $\mathrm{BIC}=p\ln n-2\ln L$, with $p$ parameters, is to be made as small as possible.

**The agreement between two divisions.** We count the pairs of points on which they agree, together in both or apart in both, and take away what chance would do. The index is $1$ if they coincide and on average $0$ if one is random. It is useful in two ways: to compare the groups with known labels, and to measure **stability**, by redoing the clustering on subsamples.

::: approfondimento Cell types and clustering
Today we can read which genes are switched on in every single cell, for hundreds of thousands of cells. By clustering them cell types never described before are discovered. In $2018$ two research groups found in this way, in the airways, a rare cell: less than one in a hundred, very rich in the gene that fails in cystic fibrosis. With a different number of groups it would have stayed hidden inside a commoner type. To believe it other evidence was needed: staining it under the microscope, finding it in different laboratories, seeing what happens when it is missing.
:::

## The proofs {#dimostrazione}

**The best inertia never rises with $k$.** From the best division into $k$ groups we detach any point, which becomes a group on its own with zero inertia. Removing a point from a group lowers its inertia, or leaves it equal. So there is a division into $k+1$ groups with inertia not larger, and the best does at least as well. $\square$

**How much it falls without groups.** Dividing $n$ uniform points on a segment of length $\ell$ into $k$ equal parts, each has $\tfrac nk$ points with variance $\tfrac{(\ell/k)^2}{12}$: in all $W_k\approx\tfrac{n\ell^2}{12k^2}$. In two dimensions the fall is like $\tfrac1k$, in $p$ dimensions like $k^{-2/p}$. A curve that falls like this follows chance. $\square$

**The corrected index.** Let $I$ be the pairs together in both divisions, $A$ and $B$ the pairs together in the first and in the second, $N=\binom n2$. If the names of the second are shuffled at random, the mean value of $I$ is $\tfrac{AB}N$. The index is

$$\frac{I-\tfrac{AB}N}{\tfrac{A+B}2-\tfrac{AB}N},$$

which is $1$ if $I=A=B$ and zero when $I$ is what chance expects. $\square$

## Worked examples {#esempi}

::: esempio Computation of the silhouette
Groups $\{1,2,3\}$ and $\{8,10\}$. Find the silhouette of $3$ and that of $8$.

**The $3$.** $a=\tfrac{2+1}2=1.5$, $b=\tfrac{5+7}2=6$: $s=\tfrac{4.5}6=0.75$.

**The $8$.** $a=2$, $b=\tfrac{7+6+5}3=6$: $s=\tfrac46\approx 0.67$.

**The reading.** Both are well where they are. A value of $0.2$ would call them borderline.
:::

::: esempio Choice by the BIC criterion
To the hundred widths without a name we fit one, two, three bells. The likelihoods, in logarithm, are $-55.77$, $-47.97$, $-45.08$. How many does the BIC advise?

**The parameters.** $2$, $5$, $8$: two per bell, plus the shares.

**The calculation.** $\ln100\approx 4.605$: $9.2+111.5\approx 120.8$; $23.0+95.9\approx 119.0$; $36.8+90.2\approx 127.0$.

**The reading.** Two wins, which is the truth, and it wins narrowly. With fifty flowers instead of a hundred the answer could be one.
:::

::: esempio Error common to several criteria
A wide cloud of ninety points has beside it two dense little clouds of fourteen. The silhouette advises $2$ groups, the gap from chance $7$. Why?

**The common cause.** Both judge divisions made with $k$-means, which cut the wide cloud and never find the right triple.

**The remedy.** Change method: a mixture of bells with different widths, or density.

**The reading.** A criterion on the number of groups is worth as much as the method that builds them.
:::

```python The comparison with chance
from math import log
from random import Random

chance = Random(11)
def d2(p, q):
    return (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2

def best(P, k):
    w = 1e18
    for _ in range(6):
        C = chance.sample(P, k)
        for _ in range(15):
            G = [[] for _ in C]
            for p in P:
                G[min(range(k), key=lambda m: d2(p, C[m]))].append(p)
            C = [(sum(p[0] for p in g) / len(g), sum(p[1] for p in g) / len(g)) if g else c for g, c in zip(G, C)]
        w = min(w, sum(min(d2(p, c) for c in C) for p in P))
    return log(w)

def cloud(centres, n, s):
    return [(chance.gauss(a, s), chance.gauss(b, s)) for a, b in centres for _ in range(n)]

for name, P in (("three", cloud([(0, 0), (5, 0), (2, 4)], 20, 0.8)), ("one", cloud([(0, 0)], 60, 2))):
    sides = [(min(c), max(c)) for c in zip(*P)]
    fake = [[tuple(chance.uniform(a, b) for a, b in sides) for _ in P] for _ in range(12)]
    gaps = [sum(best(F, k) for F in fake) / 12 - best(P, k) for k in range(1, 6)]
    print(name, " ".join(f"{s:.2f}" for s in gaps))
>>> uscita
three -0.11 -0.01 0.96 0.83 0.64
one 0.59 0.34 0.44 0.31 0.27
```

The columns go from one to five groups. In the first row the jump is at three. In the second no number leaves the first behind: the cloud is one.

## Common mistakes {#errori}

::: errore Criterion chosen according to the result
There are dozens, and on doubtful data they advise different numbers. We choose beforehand which to use, and report the disagreement too.
:::

::: errore Stability mistaken for proof
Cutting an elongated cloud in half is a very stable result, and the groups are still invented. An unstable result must be discarded; a stable one still has to be defended.
:::

::: errore True number and useful number of clusters
To reduce the colours of an image, or divide the city into delivery zones, what counts is the cost. With eight vans the groups are eight.
:::

## Exercises {#esercizi}

::: esercizio Interpretation of the inertia curve [base]
The inertias from one to six groups are $900$, $420$, $130$, $112$, $98$, $87$. Where is the elbow? How much does it fall in proportion at every step?
>>> soluzione
**The ratios.** $0.47$; $0.31$; $0.86$; $0.88$; $0.89$.
---
**The elbow** is at three: up to there every extra group halves the inertia or does better, then it takes away little more than a tenth.
:::

::: esercizio Negative silhouette [base]
Groups $\{0,1,6\}$ and $\{7,8\}$. Find the silhouette of $6$. What does it suggest?
>>> soluzione
**The calculation.** $a=\tfrac{6+5}2=5.5$, $b=\tfrac{1+2}2=1.5$: $s=\tfrac{1.5-5.5}{5.5}\approx-0.73$.
---
**The suggestion.** The $6$ would be much better with $7$ and $8$.
:::

::: esercizio Adjusted Rand index [medio]
Six points: the first division is $(a,a,a,b,b,b)$, the second $(c,c,d,d,d,d)$. Count the pairs together in both, and calculate the index corrected for chance.
>>> soluzione
**The pairs.** In the first $3+3=6$; in the second $1+6=7$; in both $1$ (the first two) plus $3$ (the last three) $=4$. The total pairs are $15$.
---
**The index.** Expected $\tfrac{42}{15}=2.8$: $\tfrac{4-2.8}{6.5-2.8}\approx 0.32$.
---
**The reading.** A single point changes place, and with six points the agreement falls a lot.
:::

::: esercizio Gap statistic on uniform data [medio]
Uniform points in a square: how much does $\ln W_k$ fall going from $k$ to $2k$? And with ten independent measurements? Why is the elbow harder to see with many measurements?
>>> soluzione
**The square.** $W_k\propto\tfrac1k$: it falls by $\ln2\approx 0.69$.
---
**Ten measurements.** $W_k\propto k^{-1/5}$: it falls by $\tfrac{\ln2}5\approx 0.14$.
---
**The elbow.** In many dimensions the curve is almost flat and the points are all almost equidistant: a real division moves the inertia little.
:::

::: esercizio Cost of an additional component [avanzato]
Adding one bell on a line costs three parameters. With the BIC, by how much must $\ln L$ grow for it to pay, with $n=100$ and with $n=10\,000$? If two real bells give a gain of $0.078$ per datum, from which $n$ onwards does the criterion see them?
>>> soluzione
**The condition.** $2\,\Delta\ln L>3\ln n$: $\Delta>6.9$ and $\Delta>13.8$.
---
**The threshold.** $0.156\,n>3\ln n$. With $n=80$: $12.5<13.1$. With $n=90$: $14.0>13.5$. The two are equal at about $85$.
---
**The reading.** The gain grows like $n$ and the price like $\ln n$: with enough data every real difference comes to the surface.
:::

## Did you get it? {#domande}

::: domanda Interpretation of a low silhouette
The mean silhouette is largest for $k=5$ and is $0.28$. What do you think?
(x) Perhaps real groups are missing: we need the comparison with chance. | Values around $0.3$ appear even where the cloud is one.
( ) There are five groups. | There is always a maximum, even in a single cloud.
( ) We should try with a larger $k$. | More groups divide more, without making the structure more real.
:::

::: domanda Replicability on split data
You split the data in half, cluster each half, and compare how they assign the same points. The agreement is $0.15$. What do you do?
( ) You keep the half with the lower inertia. | The problem is that the two halves tell different stories.
(x) You give up giving those groups a meaning. | An agreement near zero is that of two random divisions.
( ) You average the centres. | Centres of different groups have a meaningless mean.
:::

::: domanda External validation of the clusters
Three criteria advise four groups. What is missing to maintain that the groups exist?
(x) A difference between the groups in something the method has not used. | Another measurement, another collection, a cause: as with the gamma-ray flashes.
( ) A fourth criterion. | It would be calculated on the same data, with the same limits.
( ) Nothing: three out of three are enough. | Criteria built on the same distances are often wrong together.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The inertia always falls with the number of groups: alone it cannot choose it.
- The silhouette compares the distance from home with that from the neighbours; the gap from chance can answer “one”.
- Stability discards the fragile groups, without proving the others.
- A clustering is a hypothesis: confirmation comes from measurements it has not used.
:::

**Before this lesson**: [Hierarchical and density-based methods](unit:raggruppamento-3); [Cross-validation](unit:impostazione-e-validazione-3).

**After this lesson**: [Direction of maximum variance](unit:analisi-delle-componenti-principali-1).

**Further reading**: R. Tibshirani, G. Walther, T. Hastie, “Estimating the Number of Clusters in a Data Set via the Gap Statistic”, *Journal of the Royal Statistical Society B*, 2001; P. J. Rousseeuw, “Silhouettes”, *Journal of Computational and Applied Mathematics*, 1987.
