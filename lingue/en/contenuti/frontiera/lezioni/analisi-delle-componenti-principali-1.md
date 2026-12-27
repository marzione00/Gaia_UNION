---
unit: analisi-delle-componenti-principali-1
titolo: The longest shadow
sottotitolo: Reducing two numbers to one while losing as little as possible
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema One number in place of two
Of a hundred petals you have length and width. The two numbers almost always go together: whoever is long is also wide. You may keep only one per flower. Which? The length throws something away, so does the width. Perhaps a **new** number is better, a mixture of the two.
:::

With thirteen measurements, or sixty-four, the question becomes practical: a cloud in sixty-four dimensions cannot be looked at. Finding the two directions that show most of it is the only way of making a drawing of it.

## The idea in words {#idea}

::: idea The shadow of a pencil
Hold a pencil near a lamp. As you turn it, its shadow on the wall is long, or a dot. The long shadow lets you understand what object it is. The dot tells almost nothing. An elongated cloud of data is like the pencil: the direction from which to look at it is the one in which its shadow is **most spread out**.
:::

The analogy has two limits.

- The longest shadow shows where the data vary most. What you are looking for may lie in the short direction.
- If you stretch a measurement by changing its unit, the shadow turns with it.

## The guided experiment {#esperimento}

::: previsione Spread or close
You turn an axis around the centre of the cloud. At every angle you measure two things: how spread out the shadows of the points on the axis are, and how far the points are from the axis. When the shadows are most spread out, how are the distances?
( ) They too are largest.
(x) Smallest.
( ) They are independent.
( ) It depends on the cloud.
>>> esito
The variance of the shadows and the mean squared distance always add up to the same number, $0.862$ for the petals. Looking for the longest shadow or for the nearest line is the same problem.
:::

::: laboratorio componenti
{"vista":"ombra"}
---
Turn the axis and look for the angle with the highest variance. Then compare it with the one found by the calculation.
:::

For the petals the longest shadow is at $24.5°$: the new number is $0.91\,\ell+0.42\,w$, with length and width measured from the mean. It keeps $94\%$ of the total variance. The length alone would keep $79\%$ of it.

## The formalism {#formalismo}

We centre the data, subtracting its mean from every measurement. A direction is a vector $u$ of length one. The shadow of the point $x_i$ is the number $x_i\cdot u$.

::: definizione First principal component
$$\parte{u}{u_1}=\arg\max_{\lVert u\rVert=1}\ \parte{v}{\frac1{n-1}\sum_i(x_i\cdot u)^2}=\arg\max_{\lVert u\rVert=1}\ u^{\mathsf T}\parte{s}{S}\,u$$

[u] asse : axis : the direction of the most spread-out shadow; its numbers say how much every measurement counts
[v] varianza dell'ombra : variance of the shadow : how spread out the values are along the direction
[s] matrice delle covarianze : covariance matrix : the variances on the diagonal, the covariances off it
:::

::: legge Eigenvectors and variances
The axis we look for is the eigenvector of $S$ with the largest eigenvalue, and that eigenvalue is the variance of the shadow. The second axis is the next eigenvector, perpendicular to the first, and so on. The sum of the eigenvalues is the total variance.
:::

With two measurements we do it by hand. If $S=\begin{pmatrix}a&b\\b&c\end{pmatrix}$, the shadow at an angle $\theta$ has variance $a\cos^2\theta+2b\sin\theta\cos\theta+c\sin^2\theta$, largest for $\tan2\theta=\tfrac{2b}{a-c}$.

**Going back.** From the shadow $t_i=x_i\cdot u$ we rebuild the point $\bar x+t_iu$: the point of the axis nearest to the true one. The mean squared error is the variance left out.

**Three different lines.** The regression of $y$ on $x$ minimises the **vertical** distances: it treats $x$ as known and $y$ as to be predicted. That of $x$ on $y$ uses the horizontal ones. The principal component uses the **perpendicular** distances, and treats the two measurements as equals. For the petals the slopes are $0.42$, $0.62$ and $0.46$.

**How uncertain the axis is.** A hundred flowers are a sample, and with another hundred the angle would be a little different. For almost normal data its standard error is about $\sqrt{\tfrac{\lambda_1\lambda_2}{n(\lambda_1-\lambda_2)^2}}$ radians: for the petals $0.026$, that is a degree and a half. The formula also says when to worry. If the two eigenvalues are close the denominator collapses, and the axis may point almost anywhere.

**What the new number is for.** To order the flowers by size, to draw them on a line, to feed them to another method with one column fewer. It is also useful to discover strange cases: a flower may have a normal length and a normal width, and be unusual in the combination. The **second** component reveals it, which for almost all the flowers is small and for that one is large. With two measurements the saving is modest. The real gain comes when there are dozens of measurements and they tell, in the end, only two or three things: it is the situation of the next lesson, where sixty-four squares are reduced to twenty numbers.

::: approfondimento Maps of genes
Karl Pearson described the line nearest to a cloud in $1901$; Harold Hotelling, in $1933$, gave it the name we use, studying school tests. In $1978$ Paolo Menozzi, Alberto Piazza and Luca Cavalli-Sforza summarised the frequencies of dozens of genes in Europe with a few components, and drew them on a map. The first shaded from the Middle East towards the north-west, like the arrival of agriculture. Thirty years later it was shown that similar waves appear even in data simulated without any migration: it is enough that neighbouring peoples resemble each other. The component was real. The story it told had to be proved with other evidence, and in part it has been, with ancient DNA.
:::

## The proofs {#dimostrazione}

**Spread or close.** For a centred point $x$ and a unit vector $u$, Pythagoras gives $\lVert x\rVert^2=(x\cdot u)^2+\lVert x-(x\cdot u)u\rVert^2$. Adding over the data the left-hand side does not depend on $u$. So making the first sum largest is equivalent to making the second smallest. $\square$

**Why the eigenvectors.** $S$ is symmetric: $S=\sum_k\lambda_ku_ku_k^{\mathsf T}$, with $u_k$ perpendicular of length one and $\lambda_1\ge\lambda_2\ge\dots\ge0$. For a unit vector $u$ let $c_k=u\cdot u_k$, with $\sum c_k^2=1$. Then

$$u^{\mathsf T}Su=\sum_k\lambda_kc_k^2\ \le\ \lambda_1,$$

with equality for $u=u_1$. Asking $u$ to be perpendicular to $u_1$ we have $c_1=0$, and the maximum becomes $\lambda_2$. $\square$

## Worked examples {#esempi}

::: esempio The petals, by hand
The covariance matrix is $\begin{pmatrix}0.6816&0.2887\\0.2887&0.1804\end{pmatrix}$. Find the eigenvalues, the angle and the share of variance of the first axis.

**The eigenvalues.** Sum $0.8620$, product $0.1230-0.0833=0.0396$: $0.431\pm\sqrt{0.1858-0.0396}$, that is $0.813$ and $0.049$.

**The angle.** $\tan2\theta=\tfrac{0.5774}{0.5012}\approx 1.152$: $\theta\approx 24.5°$.

**The share.** $\tfrac{0.813}{0.862}\approx 94\%$.
:::

::: esempio One flower, one number
The means are $4.906$ and $1.676$, the axis $(0.910,\,0.415)$. Which number describes the petal $4.7\times1.4$? Which petal is rebuilt?

**The shadow.** $-0.206\cdot0.910-0.276\cdot0.415\approx-0.302$.

**The way back.** $4.906-0.302\cdot0.910=4.63$ and $1.676-0.302\cdot0.415=1.55$.

**The reading.** A slightly narrow petal comes back with the typical width of its size. What is lost is precisely its peculiarity.
:::

::: esempio When the long shadow deceives
Two classes have the same elongated shape, $10$ of deviation horizontally and $0.5$ vertically, and centres separated by $4$ vertically. What does the first component show?

**The variances.** Horizontally $100$. Vertically $0.25+2^2=4.25$.

**The shadow.** The axis is horizontal, keeps $96\%$ of the variance, and mixes the two classes completely. The short direction separates them at a glance.

**The reading.** The method ignores the labels. Large variance and useful information are different things.
:::

```python Turning the axis
from math import atan2, cos, degrees, radians, sin

P = [(1.0, 0.8), (2.1, 1.1), (2.9, 1.9), (4.2, 2.0), (5.0, 3.1), (6.1, 2.8), (7.0, 3.9), (7.7, 4.0)]
n = len(P)
mx, my = sum(x for x, _ in P) / n, sum(y for _, y in P) / n
Q = [(x - mx, y - my) for x, y in P]

for g in range(0, 180, 30):
    u, v = cos(radians(g)), sin(radians(g))
    shadows = [x * u + y * v for x, y in Q]
    variance = sum(t * t for t in shadows) / (n - 1)
    away = sum((x - t * u) ** 2 + (y - t * v) ** 2 for (x, y), t in zip(Q, shadows)) / (n - 1)
    print(f"{g:3} {variance:6.3f} {away:6.3f} {variance + away:6.3f}")

a = sum(x * x for x, _ in Q) / (n - 1)
b = sum(x * y for x, y in Q) / (n - 1)
c = sum(y * y for _, y in Q) / (n - 1)
t = atan2(2 * b, a - c) / 2
print("axis", f"{degrees(t):.1f}", f"{a * cos(t) ** 2 + 2 * b * sin(t) * cos(t) + c * sin(t) ** 2:.3f}")
>>> uscita
  0  5.709  1.443  7.151
 30  7.055  0.097  7.151
 60  4.922  2.230  7.151
 90  1.443  5.709  7.151
120  0.097  7.055  7.151
150  2.230  4.922  7.151
axis 26.3 7.084
```

The third column is always the same: what a shadow gains, the distances lose.

## Common mistakes {#errori}

::: errore Forgetting to centre
Without subtracting the mean, the axis points from the origin towards the centre of the cloud, and describes where the data are instead of how they vary.
:::

::: errore Using it as a regression
To predict the width from the length we need regression. The principal component distributes the error over both, and its predictions are worse.
:::

::: errore Naming the axis too quickly
$0.91\,\ell+0.42\,w$ may be called “size”. With thirteen measurements and mixed signs the name is an interpretation, and should be presented as such.
:::

## Exercises {#esercizi}

::: esercizio Simple shadows [base]
Project $(3,4)$ on the directions $(1,0)$, $(0.6,\,0.8)$ and $(0.8,\,-0.6)$. Find the shadow and the distance from the axis in every case, and check Pythagoras.
>>> soluzione
**The shadows.** $3$; $5$; $0$.
---
**The distances.** $4$; $0$; $5$. The sum of the squares is always $25$.
:::

::: esercizio Variance at thirty degrees [base]
With $S=\begin{pmatrix}4&0\\0&1\end{pmatrix}$ find the variance of the shadow at $0°$, $30°$, $90°$. Which is the first component?
>>> soluzione
**The values.** $4$; $4\cdot0.75+0.25=3.25$; $1$.
---
**The first component** is the horizontal axis, with $80\%$ of the variance.
:::

::: esercizio A full matrix [medio]
$S=\begin{pmatrix}5&2\\2&2\end{pmatrix}$. Find eigenvalues, axes, share of the first, and the variance of the shadow at $45°$.
>>> soluzione
**The eigenvalues.** Sum $7$, product $6$: $6$ and $1$.
---
**The axes.** $\tfrac{(2,1)}{\sqrt5}$ and $\tfrac{(-1,2)}{\sqrt5}$. Share $\tfrac67\approx 86\%$.
---
**At $45°$.** $\tfrac{5+4+2}2=5.5$, below the maximum $6$.
:::

::: esercizio Three lines [medio]
With variances $a=0.682$, $c=0.180$ and covariance $b=0.289$ find the slopes of the two regressions and of the principal component. Show that the third always lies between the other two, if $b>0$.
>>> soluzione
**The regressions.** $\tfrac ba\approx 0.42$; that of $x$ on $y$, drawn in the same plane, has slope $\tfrac cb\approx 0.62$.
---
**The component.** $\tan24.5°\approx 0.46$.
---
**Always in between.** From the first row of $Su=\lambda u$: $a+bm=\lambda$ with $m$ the slope, from the second $b+cm=\lambda m$. So $m=\tfrac{b+cm}{a+bm}$, which is a weighted mean of $\tfrac ba$ and $\tfrac cb$ with weights $a$ and $bm$.
:::

::: esercizio The best plane [avanzato]
Show that among all the pairs of perpendicular directions $u,v$ the one with the largest sum of variances is given by the first two eigenvectors, and that the sum is $\lambda_1+\lambda_2$.
>>> soluzione
**The weights.** With $w_k=(u\cdot u_k)^2+(v\cdot u_k)^2$ the sum of the variances is $\sum_k\lambda_kw_k$.
---
**The constraints.** $w_k$ is the squared length of the shadow of $u_k$ on the plane, so $0\le w_k\le1$; and $\sum_kw_k=\lVert u\rVert^2+\lVert v\rVert^2=2$.
---
**The maximum.** It pays to give weight one to the two largest eigenvalues. The plane of the first two eigenvectors does it, however it is turned within itself.
:::

## Did you get it? {#domande}

::: domanda A round cloud
The cloud is perfectly round: the eigenvalues are equal. Which is the first component?
(x) Any direction: the shadows are all equally spread out. | When two eigenvalues are almost equal, the axes are uncertain.
( ) The horizontal axis, by convention. | A program returns one, and another would give a different one.
( ) No direction has variance. | All have some, and the same.
:::

::: domanda Millimetres for one measurement only
You write the width of the petals in millimetres and leave the length in centimetres. What happens to the axis?
( ) It lengthens and stays in the same direction. | It lengthens in one direction only, so it turns.
( ) It stays the same: the flowers are the same. | The numbers have changed, and the method sees those.
(x) It turns almost entirely towards the width. | Its variance has become a hundred times larger.
:::

::: domanda The sign of the axis
Your program gives the axis $(0.91,\,0.42)$, a colleague's $(-0.91,\,-0.42)$. Who is right?
(x) Both: it is the same line, travelled in the two directions. | The scores all change sign together.
( ) Neither: a third program is needed. | The orientation is a convention.
( ) You: variances are positive. | The variance of the shadow is the same for the two orientations.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The first component is the direction in which the shadow of the data is most spread out.
- It is also the line nearest to the points, measuring perpendicularly.
- It is the first eigenvector of the covariance matrix, and the eigenvalue is the variance it shows.
- It depends on the units of measurement and ignores the labels.
:::

**Before this lesson**: [Vibrations, inertia, clouds of data](unit:teorema-spettrale-e-forme-quadratiche-4); [Covariance and independence](unit:variabili-congiunte-2).

**After this lesson**: [The axes of a cloud](unit:analisi-delle-componenti-principali-2).

**Further reading**: I. T. Jolliffe, *Principal Component Analysis*, 2002; J. Novembre, M. Stephens, “Interpreting Principal Component Analyses of Spatial Population Genetic Variation”, *Nature Genetics*, 2008.
