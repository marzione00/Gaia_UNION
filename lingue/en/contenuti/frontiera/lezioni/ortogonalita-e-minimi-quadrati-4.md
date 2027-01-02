---
unit: ortogonalita-e-minimi-quadrati-4
titolo: Regression, calibration, uncertainty
sottotitolo: The regression line at work, and the ways in which it can deceive
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Calibration of a temperature sensor
A cheap sensor reads $2$, $12$, $21$, $33$, $42$ degrees when a reference thermometer shows $0$, $10$, $20$, $30$, $40$. We want to use it all the same. If tomorrow it reads $27$, what is the true temperature? How far can we trust the answer, and what would happen if it read $90$?
:::

Finding the best line is a calculation, and the previous lesson solved it. Using it well is another skill. We need to know how much of the data the line explains, recognise a point that drags it off course, distinguish a prediction inside the measured interval from a gamble outside it. The calculation always returns a line, even when the data would want a curve or nothing at all.

## The idea in words {#idea}

::: idea Every point votes, and those far away vote more
The least squares line passes through the point of the means, like a seesaw on its pivot. Every data point pulls towards itself, and its influence on the slope grows with the horizontal distance from the pivot. A point in the centre barely moves the line, one at the ends can make it rotate. Before believing a slope it is best to ask who decided it.
:::

On a real seesaw a child sitting at the end lifts an adult sitting near the centre. Leverage counts as much as weight.

The analogy has two limits.

- The seesaw rotates about a fixed pivot. Here the pivot is the point of the means, and an anomalous point moves that too.
- On a seesaw the weight is a property of the child. In least squares the push is proportional to the residual: the further a point is from the line, the harder it pulls, which is why a gross error counts so much.

## The guided experiment {#esperimento}

::: previsione Influence of an outlier
Four points lie exactly on the line $y=x+1$: $(1,2)$, $(2,3)$, $(3,4)$, $(4,5)$. The fifth, $(5,6)$, is copied wrongly and becomes $(5,2)$. How does the slope of the best line change?
( ) It stays almost $1$, because four points out of five are right.
( ) It drops to about $0.8$, one fifth less.
(x) It collapses to $0.2$.
( ) It becomes negative.
>>> esito
With the wrong data $\sum y=16$ and $\sum xy=50$; from the normal equations $m=\tfrac{5\cdot50-15\cdot16}{5\cdot55-15^2}=\tfrac{10}{50}=0.2$. A single point, placed at one end, has erased the trend of the other four. The copying error is $4$ units, and squared it weighs as much as sixteen errors of one unit.
:::

::: laboratorio minimi
{"punti":[[1,2],[2,3],[3,4],[4,5],[5,2]],"retta":[1,1]}
---
Find the best line, then drag the last point from $2$ to $6$ and look for it again. Repeat moving the third point, the central one, by the same amount, and compare the two effects.
:::

Moving the central point the line rises or falls as a whole, and the slope stays the same: $x=3$ is the mean of the x-coordinates, the lever arm is zero. Moving the last one the line rotates. The laboratory also shows a trap. With the wrong point the largest residuals are $-1.6$ for the erroneous value and $1.6$ for the correct one next to it: the line has moved towards the culprit, and an innocent point looks suspicious. Looking only at the residuals can therefore be misleading; it is best to repeat the calculation removing one point at a time and see how much the result changes.

## The formalism {#formalismo}

Let $\bar x$ and $\bar y$ be the means of the data, and measure everything from them.

::: legge Regression line
The least squares line is $y=\bar y+m(x-\bar x)$, with $m=\dfrac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$.
:::

::: lettura The slope is a mean of slopes
{"w":440,"h":252,"items":[{"t":"axes","o":[44,222],"x":[330,"x"],"y":[204,"y"],"sx":58,"sy":30,"xt":[[1,"1"],[3,"3"],[5,"5"]],"yt":[[2,"2"],[4,"4"],[6,"6"]]},{"t":"line","p":[55.6,186.0,351.4,33.0],"c":"muted","w":2,"dash":true},{"t":"line","p":[55.6,142.8,363.0,111.0],"c":"accent","w":3},{"t":"line","p":[218,126.0,102,162],"c":"force","w":1.8,"parte":"s"},{"t":"line","p":[218,126.0,160,132],"c":"force","w":1.8,"parte":"s"},{"t":"line","p":[218,126.0,276,72],"c":"force","w":1.8,"parte":"s"},{"t":"line","p":[218,126.0,334,162],"c":"force","w":1.8,"parte":"s"},{"t":"circle","p":[102,162,9],"c":"force2","parte":"w"},{"t":"circle","p":[160,132,5.5],"c":"force2","parte":"w"},{"t":"circle","p":[218,102,3.5],"c":"force2","parte":"w"},{"t":"circle","p":[276,72,5.5],"c":"force2","parte":"w"},{"t":"circle","p":[334,162,9],"c":"force3","parte":"w"},{"t":"circle","p":[218,126.0,5.5],"c":"accent"},{"t":"text","p":[342,190],"s":"wrong value","size":14,"c":"force3","parte":"w"},{"t":"text","p":[385.4,43.0],"s":"y = x + 1","size":14,"i":true,"c":"muted"},{"t":"text","p":[395.0,113.0],"s":"m = 0.2","size":15,"i":true,"c":"accent"},{"t":"text","p":[222,150.0],"s":"means","size":13.5,"c":"accent"}]}
---
$$m=\frac{\sum\parte{w}{(x_i-\bar x)^2}\;\parte{s}{m_i}}{\sum\parte{w}{(x_i-\bar x)^2}},\qquad \parte{s}{m_i}=\frac{y_i-\bar y}{x_i-\bar x}$$

[s] $m_i$ : the slope of the segment joining point $i$ to the point of the means
[w] $(x_i-\bar x)^2$ : the weight of the vote: four times larger at double the distance
:::

How good is the line? We compare the total spread of the data with what remains after removing the line.

::: definizione Coefficient of determination
Let $S_{\text{tot}}=\sum(y_i-\bar y)^2$ and $S_{\text{res}}=\sum r_i^2$. The **coefficient of determination** is $R^2=1-\dfrac{S_{\text{res}}}{S_{\text{tot}}}$. For the regression line it lies between $0$ and $1$, and is the square of the correlation between $x$ and $y$.
:::

$R^2$ close to $1$ says that the line reproduces the observed values well. It is silent about three things: whether the relation really is a line, whether $x$ is the cause of $y$, whether the prediction holds far from the data.

::: legge Variance of the slope
If the values $y_i$ have independent errors with the same variance $\sigma^2$, the variance of the slope is $\dfrac{\sigma^2}{\sum(x_i-\bar x)^2}$.
:::

The result is advice for whoever plans the measurements: widening the interval of the $x$ values is worth more than repeating many close readings. Doubling the width halves the uncertainty, and to obtain the same effect by repetition four times as much data would be needed.

| What the residuals show | Suspicion | What to do |
|---|---|---|
| mixed signs, similar size | none | use the line |
| first positive, then negative, then positive | the relation is curved | add a column, for example $x^2$ |
| size growing with $x$ | the precision changes | weight the measurements |
| one much larger than the others | a mistake, or a rare and interesting case | check the source before removing it |

::: approfondimento Overfitting
Adding columns to $A$ the column space grows and the error on the data always decreases. With as many unknowns as there are points it vanishes: a polynomial of degree $6$ passes through any seven points. The advantage is illusory, because that curve has also learned the measurement errors, and between one point and the next it oscillates. The remedy is simple: hide one data point, build the model with the others, compare the prediction with the hidden value. Repeating for every point we obtain an honest judgement, and usually a model with few columns wins. The program of this lesson carries out the test.
:::

## The proofs {#dimostrazione}

**The formula for the slope.** Using $u_i=x_i-\bar x$ in place of $x_i$, the columns $(1,\dots,1)$ and $(u_1,\dots,u_n)$ are orthogonal, because $\sum u_i=0$. Each unknown is therefore found with its own projection: the intercept is $\bar y$ and the slope $m=\tfrac{\sum u_iy_i}{\sum u_i^2}$. Since $\sum u_i\bar y=0$, in the numerator we can write $\sum u_i(y_i-\bar y)$. $\square$

**The splitting of the spread.** The vector with components $y_i-\bar y$ splits into $mu_i$, the part along $\vect{u}$, and $r_i$, the residual, orthogonal to $\vect{u}$. By Pythagoras $S_{\text{tot}}=m^2\sum u_i^2+S_{\text{res}}$. Hence $0\le S_{\text{res}}\le S_{\text{tot}}$ and $0\le R^2\le 1$. Moreover $R^2=\tfrac{m^2\sum u_i^2}{S_{\text{tot}}}=\tfrac{(\sum u_i(y_i-\bar y))^2}{\sum u_i^2\;S_{\text{tot}}}$, the square of the cosine between the two vectors of the deviations from the mean. $\square$

**The uncertainty of the slope.** $m=\sum c_iy_i$ with $c_i=\tfrac{u_i}{\sum u_j^2}$. The variance of a sum of independent terms is the sum of the variances, and a constant factor comes out squared: $\sigma^2\sum c_i^2=\sigma^2\tfrac{\sum u_i^2}{(\sum u_j^2)^2}=\tfrac{\sigma^2}{\sum u_i^2}$. $\square$

## Worked examples {#esempi}

::: esempio Calibration line
Find the line that links the reading $y$ to the true temperature $x$ and correct the reading $27$.

**The means.** $\bar x=20$, $\bar y=22$. The deviations from them are $u=(-20,-10,0,10,20)$ and $(-20,-10,-1,11,20)$.

**The slope.** $m=\tfrac{400+100+0+110+400}{1000}=1.01$, and the line is $y=22+1.01(x-20)=1.8+1.01x$.

**The correction.** We invert the relation: $x=\tfrac{27-1.8}{1.01}\approx 24.95$ degrees.

**The confidence.** The residuals are $0.2$; $0.1$; $-1$; $0.9$; $-0.2$: we can expect an error of around one degree. For a reading of $90$ the formula would give $87.3$, outside the tested interval. The sensor might behave in a completely different way, and the only serious answer is to measure.
:::

::: esempio Computation of $R^2$
Calculate $R^2$ for the points $(1,1)$, $(2,3)$, $(3,2)$, $(4,5)$ and the line $y=1.1x$.

**The total spread.** $\bar y=2.75$ and $S_{\text{tot}}=3.0625+0.0625+0.5625+5.0625=8.75$.

**What remains.** $S_{\text{res}}=0.01+0.64+1.69+0.36=2.7$.

**The ratio.** $R^2=1-\tfrac{2.7}{8.75}\approx 0.69$. The line accounts for about seven tenths of the spread. With four points this is a weak indication: only two data points would always give $R^2=1$, whatever the phenomenon.
:::

::: esempio Robust slope estimate
For the five points of the experiment, with the wrong value $(5,2)$, calculate the slopes of all the pairs and take their median.

**The pairs.** Among the four correct points the six slopes all equal $1$. With the fifth we get $0$, $-\tfrac13$, $-1$, $-3$.

**The median.** In order: $-3,-1,-\tfrac13,0,1,1,1,1,1,1$. The two central values are $1$ and $1$: the median is $1$.

**The comparison.** Least squares gave $0.2$. This method ignores the error, and in exchange is less precise when the data are all good. The choice depends on how much we trust the collection.
:::

```python An honest mark for a model
from fractions import Fraction as F

def fit(xs, ys, g):
    n = g + 1                                # normal equations for a polynomial of degree g
    M = [[F(sum(x ** (i + j) for x in xs)) for j in range(n)]
         + [sum(y * x ** i for x, y in zip(xs, ys))] for i in range(n)]
    for k in range(n):
        p = next(i for i in range(k, n) if M[i][k])
        M[k], M[p] = M[p], M[k]
        M[k] = [v / M[k][k] for v in M[k]]
        for i in range(n):
            if i != k:
                M[i] = [a - M[i][k] * b for a, b in zip(M[i], M[k])]
    return [r[-1] for r in M]

def value(c, x):
    return sum(a * x ** i for i, a in enumerate(c))

xs = [0, 1, 2, 3, 4, 5, 6]
ys = [F(v, 10) for v in (10, 34, 47, 73, 88, 109, 131)]
print("degree  on data  on hidden")
for g in (0, 1, 2, 3, 4, 5):
    c = fit(xs, ys, g)
    data = sum((y - value(c, x)) ** 2 for x, y in zip(xs, ys)) / 7
    hidden = 0
    for i in range(7):                       # hide one point at a time
        d = fit(xs[:i] + xs[i + 1:], ys[:i] + ys[i + 1:], g)
        hidden += (ys[i] - value(d, xs[i])) ** 2 / 7
    print(g, f"{float(data):11.4f} {float(hidden):12.4f}")
>>> uscita
degree  on data  on hidden
0     15.7135      21.3878
1      0.0545       0.0951
2      0.0534       0.1702
3      0.0474       0.2339
4      0.0472       2.3827
5      0.0357      68.2210
```

## Common mistakes {#errori}

::: errore Correlation mistaken for causation
Ice cream sales and drownings rise together, because both increase in summer. The line describes the common trend and is silent about the reason. To establish a cause we need an experiment in which a single thing is changed.
:::

::: errore Inversion of the regression line
The best line for predicting $y$ from $x$ minimises the vertical residuals. The one for predicting $x$ from $y$ minimises the horizontal residuals, and is a different line, except when $R^2=1$. The product of the two slopes equals $R^2$.
:::

::: errore Extrapolation beyond the data
A child grows by about $6$ centimetres a year between the ages of four and ten. The same line would assign him almost four metres at the age of fifty. The data guarantee the shape only where they were collected.
:::

## Exercises {#esercizi}

::: esercizio Predictions from a regression line [base]
A regression line is $y=4+1.5x$, found with $x$ between $0$ and $20$. Predict $y$ for $x=8$ and calculate the residual if the observed value is $15.2$.
>>> soluzione
**The prediction.** $4+12=16$.
---
**The residual.** $15.2-16=-0.8$: the data point lies below the line. The point $x=8$ is inside the interval, so the prediction is legitimate.
:::

::: esercizio Line from the means and centred sums [base]
For the points $(2,1)$, $(4,4)$, $(6,4)$, $(8,7)$ find the line with the formula of the means.
>>> soluzione
**The means.** $\bar x=5$, $\bar y=4$. Residuals from them: $(-3,-1,1,3)$ and $(-3,0,0,3)$.
---
**The slope.** $m=\tfrac{9+0+0+9}{9+1+1+9}=\tfrac{18}{20}=0.9$.
---
**The line.** $y=4+0.9(x-5)=0.9x-0.5$.
:::

::: esercizio Coefficient of determination in two ways [medio]
Calculate $R^2$ for the previous exercise in two ways.
>>> soluzione
**With the residuals.** Predicted values: $1.3$; $3.1$; $4.9$; $6.7$. Residuals: $-0.3$; $0.9$; $-0.9$; $0.3$. $S_{\text{res}}=1.8$, $S_{\text{tot}}=18$, so $R^2=0.9$.
---
**With the cosine.** $\tfrac{18^2}{20\cdot 18}=0.9$.
:::

::: esercizio Effect of a change of units [medio]
A line $y=q+mx$ links the height $x$ in centimetres to the mass $y$ in kilograms. How do $q$, $m$ and $R^2$ change if the heights are measured in metres?
>>> soluzione
**The substitution.** If $z$ is the height in metres, $x=100z$ and $y=q+100m\,z$.
---
**The coefficients.** $q$ stays the same, the slope is multiplied by $100$.
---
**The quality.** The column space is the same, and so are the projection, the residuals and $R^2$. A large slope depends on the units, and by itself says little about the strength of the link.
:::

::: esercizio Design of an experiment [avanzato]
Six measurements can be made with $x$ between $0$ and $10$. Compare the uncertainty on the slope if we choose $0,2,4,6,8,10$ or three measurements at $0$ and three at $10$. What is the price of the second choice?
>>> soluzione
**Equally spaced.** $\bar x=5$ and $\sum(x_i-\bar x)^2=25+9+1+1+9+25=70$.
---
**At the ends.** $6\cdot 25=150$.
---
**The comparison.** The variances are in the ratio of $\tfrac1{70}$ to $\tfrac1{150}$, the uncertainties of $\sqrt{\tfrac{150}{70}}\approx 1.46$: the first choice is almost one and a half times more uncertain.
---
**The price.** With measurements only at the ends a curvature in the middle would stay invisible. The second choice is better for whoever is already sure that the relation is a line.
:::

## Did you get it? {#domande}

::: domanda Effect of an outlier at the centre
An anomalous data point has x-coordinate equal to the mean $\bar x$. What effect does it have on the slope?
(x) None. | Its weight in the formula is $(x_i-\bar x)^2=0$. It shifts the line vertically.
( ) The greatest, because it lies at the most important point. | The influence grows with the distance from the centre, which here is zero.
( ) It depends on how anomalous it is. | Multiplying by a zero weight, any anomaly disappears from the slope.
:::

::: domanda Interpretation of $R^2=1$
A polynomial of degree $9$ built on ten points has $R^2=1$. What do we deduce?
( ) That it describes the phenomenon perfectly. | Any group of ten points with different x-coordinates would give the same result, even numbers chosen at random.
(x) Nothing about the phenomenon. | Ten unknowns always pass through ten points. The judgement requires data that the model did not know.
( ) That the data are free of errors. | The errors have been absorbed by the curve together with everything else.
:::

::: domanda Systematic structure in the residuals
The residuals of a line are $+3,0,-1,-2,-2,-1,0,+3$, in the order of the $x$ values. What do they suggest?
( ) That the line is good, because the sum is zero. | The sum is zero for every regression line with an intercept.
( ) That the first value should be removed. | It is among the largest, and is part of a regular pattern shared by all.
(x) That a curved term is needed. | The signs change in an orderly way: at the sides the data lie above, in the centre below. Adding $x^2$ would capture the pattern.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The line passes through the point of the means, and the slope is decided above all by the data far from it.
- $R^2$ measures how much spread the line explains, and is silent about causes and the shape of the relation.
- The residuals should be looked at in order: a regular pattern calls for another model.
- An anomalous value is checked, discussed, and only then decided upon.
- A model is judged on data it has not seen.
:::

**Before this lesson**: [The Gram-Schmidt process and least squares](unit:ortogonalita-e-minimi-quadrati-3).

**After this lesson**: [Quadratic forms in two variables](unit:teorema-spettrale-e-forme-quadratiche-1).

**Further reading**: F. J. Anscombe, “Graphs in Statistical Analysis”, *The American Statistician*, 1973, four data sets with the same line and very different shapes; G. James et al., *An Introduction to Statistical Learning*, the chapter on regression.
