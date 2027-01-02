---
unit: metodi-kernel-1
titolo: Maximum-margin classifiers
sottotitolo: Among all the borders that divide, the one with most space around it
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Choice among infinitely many separating lines
Two groups of points are well separated. Infinitely many lines pass between them, and all make zero errors. Do you choose one at random? A new point will arrive, near the edge of one group, and a line that grazes that group will get it wrong.
:::

The error on the data seen has stopped speaking: it is zero for all. We need another criterion, one that says how **cautious** a border is.

## The idea in words {#idea}

::: idea A road between two villages
Between two villages we want to build a straight road, as wide as possible, without knocking down houses. We widen it until it touches the nearest houses on both sides. At that point a few houses decide everything: the road is wedged between them. The others, farther away, could move without anyone noticing.
:::

The centre line is the border. The houses touched are called **support vectors**.

The analogy has two limits.

- Houses stand still. The data are a sample: with other flowers the houses on the edge would be different.
- If the villages mix, the road without houses does not exist. The third lesson deals with this.

## The guided experiment {#esperimento}

::: previsione Removal of a support vector
In the laboratory there are twelve points, and the widest road touches three. If you remove one of the other nine and recalculate, what changes?
(x) Nothing: the road is identical.
( ) The road widens a little.
( ) The road moves towards the removed point.
( ) It depends on how far away it was.
>>> esito
With logistic regression every point pulls the border a little. Here only the three that touch the edge count: removing $(5,\,3.2)$ the road goes from $2.37$ to $2.83$.
:::

::: laboratorio margine
{"vista":"strada"}
---
Turn the road with your own hands and look for the greatest width. Then compare it with the calculated one. How many houses stop it?
:::

## The formalism {#formalismo}

The classes are written $y=\pm1$. The border is $w\cdot x+b=0$, and the rule declares the sign of $f(x)=w\cdot x+b$.

Multiplying $w$ and $b$ by the same number leaves the border the same. We use this freedom to fix the scale: the nearest points have $f=\pm1$. Then the distance of those points from the border is $\tfrac1{\lVert w\rVert}$, and the road is $\tfrac2{\lVert w\rVert}$ wide.

::: lettura The maximum margin border
{"w":430,"h":222,"items":[{"t":"line","p":[13.2,13.4,173.0,213.1],"c":"accent","w":3,"parte":"w"},{"t":"line","p":[115.2,11.7,275.0,211.5],"c":"accent","w":3,"parte":"w"},{"t":"line","p":[64.2,12.6,224.0,212.3],"c":"accent","w":2,"dash":true},{"t":"circle","p":[54,159.6,6],"c":"force","parte":"v"},{"t":"circle","p":[74.4,112,6],"c":"force","parte":"v"},{"t":"circle","p":[101.6,180,6],"c":"force","parte":"v"},{"t":"circle","vuoto":true,"p":[108.4,132.4,12],"c":"ax","parte":"v"},{"t":"circle","p":[108.4,132.4,6],"c":"force","parte":"v"},{"t":"circle","p":[47.2,78,6],"c":"force","parte":"v"},{"t":"circle","vuoto":true,"p":[135.6,166.4,12],"c":"ax","parte":"v"},{"t":"circle","p":[135.6,166.4,6],"c":"force","parte":"v"},{"t":"circle","p":[162.8,50.8,6],"c":"force2","parte":"v"},{"t":"circle","vuoto":true,"p":[190,105.2,12],"c":"ax","parte":"v"},{"t":"circle","p":[190,105.2,6],"c":"force2","parte":"v"},{"t":"circle","p":[217.2,64.4,6],"c":"force2","parte":"v"},{"t":"circle","p":[149.2,10,6],"c":"force2","parte":"v"},{"t":"circle","p":[237.6,125.6,6],"c":"force2","parte":"v"},{"t":"circle","p":[203.6,16.8,6],"c":"force2","parte":"v"},{"t":"arrow","p":[157.7,129.3,189.2,104.1],"c":"ax","w":2.2,"parte":"w"},{"t":"arrow","p":[157.7,129.3,126.2,154.5],"c":"ax","w":2.2,"parte":"w"},{"t":"text","p":[308,60],"s":"2 / ‖w‖ = 2.37","size":16,"c":"accent","a":"start","parte":"w"},{"t":"text","p":[308,104],"s":"circled: the three","size":14.5,"c":"ax","a":"start","parte":"v"},{"t":"text","p":[308,122],"s":"that stop it","size":14.5,"c":"ax","a":"start","parte":"v"}]}
---
The village of the laboratory with its widest road, $2.37$. Three points stop it, two on one side and one on the other.

$$\min_{w,b}\ \parte{w}{\tfrac12\lVert w\rVert^2}\qquad\text{with}\qquad\parte{v}{y_i\,(w\cdot x_i+b)\ge1}\quad\text{for every }i$$

[w] wide road : making $w$ small is equivalent to widening the road $2/\lVert w\rVert$
[v] no house on the road : every point is on its own side, at least on the edge
:::

It is a convex problem with linear constraints: the solution is unique, if a road exists.

::: legge Support vectors
The solution has the form

$$w=\sum_i\alpha_iy_ix_i,\qquad \alpha_i\ge0,\qquad \sum_i\alpha_iy_i=0,$$

and $\alpha_i>0$ only for the points that touch the edge.
:::

Substituting, the rule becomes $f(x)=\sum_i\alpha_iy_i\,(x_i\cdot x)+b$. The data appear only through **dot products**: it is the observation on which the next lesson rests.

**Why wide is better.** If the measurements have an error up to $\tfrac1{\lVert w\rVert}$, no point seen changes side. There is also a guarantee on validation: removing a point that is not a support vector the solution stays the same, and that point is classified correctly. So the errors leaving one datum out at a time are at most as many as the support vectors.

**How it is calculated.** There are as many multipliers as data, and the constraint $\sum\alpha_iy_i=0$ forbids changing a single one. We move two at a time, chosen among those that most violate the optimality conditions: with two numbers only the problem is a parabola, and its minimum is written in one line. A few dozen moves are enough for the laboratory, many thousands for a large archive.

| | Logistic | Maximum margin |
|---|---|---|
| who decides | all the points, little or much | the support vectors alone |
| answers with | a probability | a side and a distance |
| separated classes | endless coefficients | a single solution |

::: approfondimento Vapnik and Chervonenkis, 1963
Vladimir Vapnik and Alexey Chervonenkis were working in the laboratory of Aleksandr Lerner, at the Institute of Control Sciences in Moscow, when, at the beginning of the sixties, they described the border with the widest margin. The idea remained almost unknown in the West. In the same years they were looking for an answer to a more general question: when does the error on the data seen say something about the future one? Their measure of the richness of a family of models, the VC dimension, is a pillar of the theory. The wide road became famous thirty years later, when Vapnik was working in the United States and the method challenged neural networks in reading postal codes.
:::

## The proofs {#dimostrazione}

**The width.** Let $x_+$ and $x_-$ be two points on the two edges: $w\cdot x_++b=1$ and $w\cdot x_-+b=-1$. Subtracting, $w\cdot(x_+-x_-)=2$. The distance between the edges is the projection of the difference on the unit vector of $w$, that is $\tfrac2{\lVert w\rVert}$. $\square$

**The form of the solution.** With multipliers $\alpha_i\ge0$ we write

$$\mathcal L=\tfrac12\lVert w\rVert^2-\sum_i\alpha_i\big[y_i(w\cdot x_i+b)-1\big].$$

Setting to zero the derivatives with respect to $w$ and $b$ we find the two sums of the law. At the optimum every product $\alpha_i\big[y_if(x_i)-1\big]$ is zero: if a point is far from the edge the bracket is positive, so $\alpha_i=0$. $\square$

**The problem seen from the points.** Putting $w$ back into the formula it remains to maximise $\sum_i\alpha_i-\tfrac12\sum_{i,j}\alpha_i\alpha_jy_iy_j\,x_i\cdot x_j$, with $\alpha_i\ge0$ and $\sum_i\alpha_iy_i=0$. At the optimum $\sum_i\alpha_i=\lVert w\rVert^2$. $\square$

## Worked examples {#esempi}

::: esempio Computation of the maximum margin
The three points that touch the edge are $(2.6,\,2.4)$ and $(3.4,\,1.4)$ on one side, $(5,\,3.2)$ on the other. Find the border and the width.

**The direction.** The edge passes through the first two, along $(0.8,\,-1)$. The perpendicular is $(5,4)$.

**The edges.** $5x+4y$ is $22.6$ on the first two and $37.8$ on the third. The width is $\tfrac{37.8-22.6}{\sqrt{41}}\approx 2.37$.

**The border.** Halfway: $5x+4y=30.2$. With the right scale $f=\tfrac{5x+4y-30.2}{7.6}$, so $w\approx(0.658,\,0.526)$.
:::

::: esempio Maximum margin in one dimension
Class $-1$ at $1$ and $2$, class $+1$ at $5$ and $7$. Find border, width, $w$, $b$.

**The border.** Halfway between $2$ and $5$: $3.5$. **The width** is $3$.

**The numbers.** $2/|w|=3$ gives $w=\tfrac23$, and $b=-3.5\cdot\tfrac23=-\tfrac73$. Indeed $f(2)=-1$ and $f(5)=1$.

**The reading.** The points at $1$ and $7$ could be anywhere, provided farther out.
:::

::: esempio Error bound from the support vectors
With $200$ data separated by a road, there are $8$ support vectors. What can we say about the error?

**The bound.** Leaving out one datum at a time the errors are at most $8$ out of $200$, $4\%$, without redoing a single calculation.

**The reading.** It is an upper bound, often generous. It holds for data taken like these.
:::

```python Any line, and the widest
from math import hypot
from random import Random

A = [(1, 1.6), (1.6, 3), (2.4, 1), (2.6, 2.4), (0.8, 4), (3.4, 1.4)]
B = [(4.2, 4.8), (5, 3.2), (5.8, 4.4), (3.8, 6), (6.4, 2.6), (5.4, 5.8)]

def width(u, v):
    a = max(u * x + v * y for x, y in A)
    b = min(u * x + v * y for x, y in B)
    return (b - a) / hypot(u, v)

chance = Random(1)
for trial in range(4):
    data = [(p, -1) for p in A] + [(p, 1) for p in B]
    chance.shuffle(data)
    u = v = c = 0.0
    corrections = 0
    again = True
    while again:
        again = False
        for (x, y), s in data:
            if s * (u * x + v * y + c) <= 0:
                u, v, c = u + s * x, v + s * y, c + s
                corrections += 1
                again = True
    print(corrections, f"{width(u, v):.3f}")
print("the widest", f"{width(5, 4):.3f}")
>>> uscita
37 2.236
84 2.175
38 1.754
62 1.262
the widest 2.374
```

The program uses the **perceptron**: at every error it moves the line towards the wrong point, and stops when all are in place. It finds a right line, different according to the order of the data, with a road that is often narrow.

## Common mistakes {#errori}

::: errore Non-standardised variables
The width is a distance, so it mixes the measurements. With one in metres and one in millimetres the second rules alone. First all must be brought to the same scale.
:::

::: errore Score read as a probability
$f(x)=0.8$ says that the point is inside the road, on the positive side. It works as a score. To make it a probability we need one more step, for example a logistic fitted on data kept aside.
:::

::: errore Sufficiency of the support vectors alone
A few points decide, and to know which they are we must have seen them all. Throwing away the distant data before starting means guessing the answer.
:::

## Exercises {#esercizi}

::: esercizio Distance of three points from a line [base]
The border is $3x+4y-10=0$. How far from it are $(3,4)$, $(2,1)$, $(0,0)$? On which side do they lie?
>>> soluzione
**The values.** $f=15$, $0$, $-10$; $\lVert w\rVert=5$.
---
**The distances.** $3$ on the positive side, $0$ on the border, $2$ on the negative side.
:::

::: esercizio Canonical normalisation [base]
A border has $w=(3,4)$, $b=-10$, and the point nearest to it has $|f|=5$. Find $w$ and $b$ on the scale of the margin, and the width of the road.
>>> soluzione
**The scale.** We divide by $5$: $w=(0.6,\,0.8)$, $b=-2$.
---
**The width.** $\lVert w\rVert=1$: the road is $2$ wide, provided the nearest point of the other class is at the same distance.
:::

::: esercizio Maximum margin for three points [medio]
Class $-1$ at $(0,0)$ and $(0,2)$, class $+1$ at $(4,1)$. Find $w$, $b$ and the three multipliers.
>>> soluzione
**The border.** By symmetry $x=2$, with a road $4$ wide: $w=(\tfrac12,0)$, $b=-1$.
---
**The multipliers.** From $w=\sum\alpha_iy_ix_i$: $4\alpha_3=\tfrac12$ and $\alpha_3-2\alpha_2=0$. So $\alpha_3=\tfrac18$, $\alpha_2=\tfrac1{16}$, and $\alpha_1=\alpha_3-\alpha_2=\tfrac1{16}$.
---
**The check.** $\sum\alpha_i=\tfrac14=\lVert w\rVert^2$.
:::

::: esercizio Margin and convex hulls [medio]
Stretch a rubber band around each group of points. Explain why the widest road is as wide as the distance between the two bands, and use the idea to find $2.37$ again with the segment between $(2.6,\,2.4)$ and $(3.4,\,1.4)$.
>>> soluzione
**The idea.** A strip that leaves the points on the two sides also leaves their weighted means, that is the filled bands: it is at most as wide as their distance. The strip perpendicular to the shortest segment between the two reaches it.
---
**The calculation.** The distance of $(5,\,3.2)$ from the line $5x+4y=22.6$ is $\tfrac{15.2}{\sqrt{41}}\approx 2.37$.
---
**The check.** The foot of the perpendicular is $\big(5-\tfrac{76}{41},\,3.2-\tfrac{60.8}{41}\big)\approx(3.15,\,1.72)$, inside the segment.
:::

::: esercizio Perceptron convergence theorem [avanzato]
A border through the origin separates the data at a distance of at least $\gamma$ from every point, and all the points lie within $R$ of the origin. The perceptron starts from $w=0$ and at every error does $w\leftarrow w+y_ix_i$. Show that the corrections are at most $(R/\gamma)^2$.
>>> soluzione
**It gets closer.** Let $u$ be the unit vector of the good border: $y_i\,u\cdot x_i\ge\gamma$. After $k$ corrections $u\cdot w\ge k\gamma$.
---
**It grows slowly.** $\lVert w+y_ix_i\rVert^2=\lVert w\rVert^2+2y_iw\cdot x_i+\lVert x_i\rVert^2\le\lVert w\rVert^2+R^2$, because the point was wrong. After $k$ corrections $\lVert w\rVert\le R\sqrt k$.
---
**Together.** $k\gamma\le u\cdot w\le\lVert w\rVert\le R\sqrt k$, from which $k\le(R/\gamma)^2$. A wide road makes the problem easy, however many the measurements.
:::

## Did you get it? {#domande}

::: domanda Addition of points far from the margin
You add a million points, all on the right side and far from the road. Does the border change?
(x) No. | Their multipliers are zero: the road is stopped by the same points.
( ) Yes, the road widens. | Adding constraints the road can only stay the same or narrow.
( ) Yes, it moves towards the larger group. | It happens with methods in which every point weighs.
:::

::: domanda New point inside the margin
A new case falls halfway between the centre line and the positive edge. What does the rule declare?
( ) Nothing: the road is forbidden. | It was forbidden to the data used to build it.
(x) The positive class, with $f=0.5$: less sure than any case seen. | All the data used have $|f|\ge1$.
( ) The negative class, to be cautious. | The sign of $f$ decides, and here it is positive.
:::

::: domanda Sensitivity to an outlier
A single positive point, perhaps badly transcribed, lies very close to the negative group. What happens to the road?
( ) It stays the same: it is a single point. | A single point, if it is the nearest, decides.
( ) It leaves it on the wrong side. | The constraints forbid it: zero errors, at any cost.
(x) It narrows and turns around it. | The method trusts the nearest points blindly. The third lesson remedies this.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Among the borders without errors we choose the one with the widest road, $2/\lVert w\rVert$.
- It is decided only by the points that touch the edge, the support vectors.
- Their number bounds the errors of leave-one-out validation.
- The data enter the calculations only through dot products.
:::

**Before this lesson**: [Logistic regression](unit:classificazione-2); [Lagrange multipliers](unit:ottimizzazione-libera-e-vincolata-3).

**After this lesson**: [The kernel trick](unit:metodi-kernel-2).

**Further reading**: V. N. Vapnik, *The Nature of Statistical Learning Theory*, 1995; T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, chapters 4 and 12.
