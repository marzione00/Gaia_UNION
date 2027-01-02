---
unit: alberi-ed-ensemble-4
titolo: Gradient boosting
sottotitolo: Small trees in a row, each on the errors left
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Combination of weak models
A tree with a single question can do very little: it divides the data into two and answers with two numbers. A forest of such trees stays weak, because the mean of rough answers is rough. Can we build an excellent model using only mediocre pieces?
:::

Yes, if they work **in a row** instead of in parallel. Every new tree looks only at the errors left by those before it. The method is called **boosting**.

## The idea in words {#idea}

::: idea The sculptor
A sculptor reaches the finished shape by degrees. They remove a large block, step back, see where the statue is still far from the model, and there give the next blow. Every blow is simple. The sum of hundreds of blows, each given where it is needed, is a face.
:::

The blows must be light. Whoever corrects everything at once also follows the random veins of the stone.

The analogy has two limits.

- The sculptor sees the true model. The algorithm sees only data with noise, and at some point begins to sculpt that.
- The marble removed is lost. A tree, instead, may correct the previous ones in the opposite direction.

## The guided experiment {#esperimento}

::: previsione Overfitting in boosting
We add small trees with one question, each taken at three tenths. The error on the points seen always falls. What does the one on the three hundred new points do?
( ) It always falls too, as in a forest.
( ) It stays still after the first small tree.
(x) It falls until about fifty small trees, then slowly rises again.
( ) It rises at once.
>>> esito
The minimum is $0.098$ with $50$ small trees; with $300$ we are back to $0.116$, while on those seen we have fallen to $0.012$. Here the number of trees must be chosen, by validation.
:::

::: laboratorio alberi
{"vista":"spinta"}
---
Add one small tree at a time and look below at the errors left. Then change the share: with a small share how many are needed?
:::

## The formalism {#formalismo}

::: lettura Boosting with least squares
{"w":428,"h":202,"items":[{"t":"line","p":[24,172,226,172],"c":"muted","w":1.4},{"t":"line","p":[45.0,96,224.4,96],"c":"muted","w":2.4,"dash":true},{"t":"line","p":[68,96,68,153],"c":"force2","w":3,"parte":"r"},{"t":"circle","p":[68,153,5.5],"c":"ax"},{"t":"line","p":[114,96,114,134],"c":"force2","w":3,"parte":"r"},{"t":"circle","p":[114,134,5.5],"c":"ax"},{"t":"line","p":[160,96,160,58],"c":"force2","w":3,"parte":"r"},{"t":"circle","p":[160,58,5.5],"c":"ax"},{"t":"line","p":[206,96,206,39],"c":"force2","w":3,"parte":"r"},{"t":"circle","p":[206,39,5.5],"c":"ax"},{"t":"poly","pts":[[45.0,119.8],[137.0,119.8],[137.0,72.2],[224.4,72.2]],"c":"accent","w":3,"parte":"n"},{"t":"text","p":[118,194],"s":"before, and after half a step","size":14,"c":"muted"},{"t":"text","p":[72,52],"s":"residuals","size":15,"c":"force2","parte":"r"},{"t":"line","p":[248,98,414,98],"c":"muted","w":1.4},{"t":"circle","p":[278,155,5],"c":"force2","parte":"r"},{"t":"circle","p":[318,136,5],"c":"force2","parte":"r"},{"t":"circle","p":[358,60,5],"c":"force2","parte":"r"},{"t":"circle","p":[398,41,5],"c":"force2","parte":"r"},{"t":"poly","pts":[[258.0,145.5],[338.0,145.5],[338.0,50.5],[414.0,50.5]],"c":"force","w":3,"parte":"h"},{"t":"text","p":[334,194],"s":"the small tree","size":14,"c":"force","parte":"h"},{"t":"text","p":[282.0,131.5],"s":"−2.5","size":15,"c":"force","parte":"h"},{"t":"text","p":[378.0,30.5],"s":"+2.5","size":15,"c":"force","parte":"h"}]}
---
We start from $F_0=\bar y$. At every step $t$ we calculate the residuals, fit a small tree $h_t$, update:

$$\parte{r}{r_i=y_i-F_{t-1}(x_i)},\qquad F_t=F_{t-1}+\parte{n}{\nu}\,\parte{h}{h_t}$$

In the drawing the data are $1$, $2$, $6$, $7$ and the share is $\tfrac12$: the prediction goes from $4$ to $2.75$ on the first two and to $5.25$ on the others.
[r] residual : what so far escapes the model
[h] small tree : from one to four questions in a row, fitted to the residuals
[n] share : between $0$ and $1$, how much of the correction we accept
:::

**Three knobs.** The number of trees $T$, the share $\nu$, the size of the trees. A small share and many trees usually give the best result, at the price of time. The size decides how many measurements can act together: with a single question the model is a sum of functions of one measurement at a time.

| share | best number of trees | error on new ones | error at $300$ trees |
|---|---|---|---|
| $1$ | $12$ | $0.114$ | $0.148$ |
| $0.3$ | $50$ | $0.098$ | $0.116$ |
| $0.1$ | $133$ | $0.101$ | $0.104$ |
| $0.05$ | $285$ | $0.102$ | $0.102$ |

The noise in the data is $0.25^2=0.0625$: no model would go below that floor.

::: legge Gradient descent in function space
For a loss $L(y,F)$ every tree is fitted to $-\tfrac{\partial L}{\partial F}$, calculated at every datum. With least squares it is the residual. With the surprise of the logistic it is $y-p$.
:::

It is the gradient descent already seen for the coefficients, with one difference: here what changes is the prediction, and the tree carries the correction to points never seen too.

**Weighting the errors.** The first version, AdaBoost, gives every datum a weight. A weak classifier with weighted error $\varepsilon<\tfrac12$ receives a vote $\alpha=\tfrac12\ln\tfrac{1-\varepsilon}\varepsilon$. Then the wrong data gain weight by $e^{\alpha}$, the right ones lose by $e^{-\alpha}$. The next classifier concentrates on what is still wrong.

| | Forest | Boosting |
|---|---|---|
| the trees | large, independent | small, in a row |
| mainly reduces | the variance | the bias |
| too many trees | no harm | the noise is learned |
| calculated | in parallel | one step after another |

::: approfondimento From Kearns and Valiant's theory to AdaBoost
At the end of the eighties Michael Kearns and Leslie Valiant asked whether a method slightly better than a coin could be turned into one as precise as we like. Robert Schapire answered yes in $1990$, with a construction nobody would have used in practice. With Yoav Freund, a few years later, he drew AdaBoost from it, which can be written in ten lines. In $2001$ Paul Viola and Michael Jones used it to find faces in an image in real time: it is the frame that for years appeared on the screens of cameras. In the same year Jerome Friedman reread it as a gradient descent.
:::

## The proofs {#dimostrazione}

**The residual is a gradient.** With $L=\tfrac12(y-F)^2$ we have $-\tfrac{\partial L}{\partial F}=y-F$. With $p=\sigma(F)$ and the surprise, from the lesson on the logistic, $-\tfrac{\partial L}{\partial F}=y-p$. $\square$

**The error on the data seen falls at every step.** A tree answers in every leaf with the mean of the residuals, so the vector $h$ of its answers is the projection of $r$ on the functions constant in the leaves, and $r\cdot h=\lVert h\rVert^2$. Then

$$\lVert r-\nu h\rVert^2=\lVert r\rVert^2-\nu(2-\nu)\lVert h\rVert^2,$$

smaller than $\lVert r\rVert^2$ for $0<\nu<2$, as long as $h\ne0$. $\square$

**AdaBoost evens out the wrongs.** After the update the total weight of the wrong data is $\varepsilon e^{\alpha}=\sqrt{\varepsilon(1-\varepsilon)}$, that of the right ones $(1-\varepsilon)e^{-\alpha}=\sqrt{\varepsilon(1-\varepsilon)}$. They are equal: for the next step the classifier just used is worth a coin. $\square$

## Worked examples {#esempi}

::: esempio Two boosting steps
Data: $x=1,2,3,4$ and $y=1,2,6,7$. We use a small tree with one question. What is left after one step with $\nu=1$? And with $\nu=0.5$?

**The beginning.** $F_0=4$, residuals $-3,-2,2,3$. The best cut is at $2.5$, with answers $-2.5$ and $2.5$.

**With $\nu=1$.** Residuals $-0.5,\,0.5,\,-0.5,\,0.5$: the sum of squares goes from $26$ to $1$.

**With $\nu=0.5$.** Residuals $-1.75,\,-0.75,\,0.75,\,1.75$: sum $7.25$, that is $26-0.75\cdot25$.

**The reading.** The formula of the proof works out, with $\lVert h\rVert^2=25$.
:::

::: esempio Weight update in AdaBoost
Ten data of weight $0.1$. A classifier gets three wrong. What is its vote worth, and what are the new weights?

**The vote.** $\varepsilon=0.3$, $\alpha=\tfrac12\ln\tfrac{0.7}{0.3}\approx 0.424$.

**The weights.** The three wrong ones: $0.1\cdot1.528$; the seven right ones: $0.1\cdot0.655$. The sum is $0.917$. Dividing we have $\tfrac16$ and $\tfrac1{14}$.

**The reading.** Three data out of ten are now worth half the total.
:::

::: esempio Choice between forest and boosting
You have $500$ cases, many useless measurements, little time to try settings. A colleague has $200\,000$ and a week of computing. What suits each of you?

**For you** a forest: it does well almost without adjustments and gives the free test of the out-of-bag cases.

**For them** boosting, with a small share and a choosing set to stop: on tabular data it is often the most precise method.

**The reading.** Such a forecast must be checked on one's own data, with cross-validation.
:::

```python A hundred blows of the chisel
from math import pi, sin
from random import Random

chance = Random(5)
def measurements(n):
    x = sorted(chance.random() for _ in range(n))
    return x, [sin(2 * pi * v) + chance.gauss(0, 0.25) for v in x]

def stump(x, r):
    best = None
    for k in range(1, len(x)):
        a, b = sum(r[:k]) / k, sum(r[k:]) / (len(x) - k)
        g = k * a * a + (len(x) - k) * b * b
        if best is None or g > best[0]:
            best = (g, (x[k - 1] + x[k]) / 2, a, b)
    return best[1:]

x, y = measurements(40)
xn, yn = measurements(1000)
F, G, share = [0.0] * 40, [0.0] * 1000, 0.2
for t in range(1, 1001):
    s, a, b = stump(x, [v - f for v, f in zip(y, F)])
    F = [f + share * (a if v <= s else b) for v, f in zip(x, F)]
    G = [f + share * (a if v <= s else b) for v, f in zip(xn, G)]
    if t in (1, 10, 30, 100, 300, 1000):
        seen = sum((v - f)**2 for v, f in zip(y, F)) / 40
        new = sum((v - f)**2 for v, f in zip(yn, G)) / 1000
        print(f"{t:5} {seen:.3f} {new:.3f}")
>>> uscita
    1 0.396 0.406
   10 0.146 0.149
   30 0.077 0.105
  100 0.037 0.090
  300 0.023 0.093
 1000 0.010 0.101
```

The first column of errors always falls, as the proof says. The second has a minimum.

## Common mistakes {#errori}

::: errore Trees added without control
In a forest it is harmless. In boosting every extra tree works on the residuals left, which in the end are only noise. We stop when the error on the choosing data stops falling.
:::

::: errore High learning rate
With $\nu=1$ a few steps are enough, and the result is usually worse: every small tree decides alone too large a part of the model.
:::

::: errore Wrong labels
A datum with its class written wrongly stays wrong at every step, and its weight grows. After many steps the model devotes itself mostly to it. It pays to look at the heaviest data: often they are transcription errors.
:::

## Exercises {#esercizi}

::: esercizio Boosting step with rate $0.5$ [base]
With $x=1,2,3,4$ and $y=2,4,9,13$, take one step with $\nu=0.5$ and a small tree. What are the new predictions?
>>> soluzione
**The residuals.** $F_0=7$: $-5,-3,2,6$.
---
**The cut.** At $2.5$, answers $-4$ and $4$, sum of squares left $10$; at $1.5$ it would be $40.7$, at $3.5$ it would be $26$.
---
**The predictions.** $7\mp0.5\cdot4$: $5,5,9,9$.
:::

::: esercizio Steps to reduce a residual [base]
A datum is alone in its leaf at every step and has residual $8$. After how many steps does the residual fall below $1$, with $\nu=0.1$? And with $\nu=0.3$?
>>> soluzione
**The rule.** At every step the residual is multiplied by $1-\nu$.
---
**The steps.** $8\cdot0.9^k<1$ for $k\ge20$; $8\cdot0.7^k<1$ for $k\ge6$.
:::

::: esercizio Optimal rate for a single step [medio]
From the formula $\lVert r\rVert^2-\nu(2-\nu)\lVert h\rVert^2$ find the share that lowers the error most in one step. What happens with $\nu=2$, and with $\nu=2.5$? Why then do we use $0.1$?
>>> soluzione
**The maximum** of $\nu(2-\nu)$ is at $\nu=1$: the whole $\lVert h\rVert^2$ is removed.
---
**Beyond.** With $\nu=2$ the error stays the same, with $2.5$ it grows by $1.25\lVert h\rVert^2$.
---
**The reason.** The formula speaks of the data seen. Small steps let many different trees take part, and their sum is smoother on new data.
:::

::: esercizio Gradient of other loss functions [medio]
Find what every tree must learn with $L=|y-F|$, and with the surprise of the logistic for $(y=1,p=0.9)$ and $(y=0,p=0.9)$. Which loss best resists an absurd datum?
>>> soluzione
**The absolute value.** $-\tfrac{\partial L}{\partial F}=\operatorname{sgn}(y-F)$: only $+1$ or $-1$.
---
**The logistic.** $1-0.9=0.1$ and $0-0.9=-0.9$.
---
**The absurd.** With squares a very distant datum gives an enormous residual. With the absolute value it weighs as much as the others.
:::

::: esercizio Convergence of AdaBoost [avanzato]
Every weak classifier has weighted error $\varepsilon_t$. It can be shown that the final error on the data seen is at most $\prod_t2\sqrt{\varepsilon_t(1-\varepsilon_t)}$. With $\varepsilon_t=0.3$ always and a hundred data, after how many steps is the error certainly zero? Explain where the product comes from.
>>> soluzione
**The steps.** $2\sqrt{0.21}\approx 0.9165$. The error is a multiple of $\tfrac1{100}$: it is enough to go below $0.01$, that is $T>\tfrac{\ln100}{0.0872}\approx 52.8$. Fifty-three steps.
---
**The product.** With classes $\pm1$, the weight of datum $i$ before the divisions is $\tfrac1ne^{-y_iF(x_i)}$, with $F=\sum_t\alpha_th_t$. The total is the product of the sums $Z_t=2\sqrt{\varepsilon_t(1-\varepsilon_t)}$ used to normalise.
---
**The bound.** A wrong datum has $y_iF\le0$, so $e^{-y_iF}\ge1$: the share of errors is at most that total.
:::

## Did you get it? {#domande}

::: domanda Parallelism of forests and boosting
You have a hundred processors. Which method lends itself best to using them all, one tree each?
( ) It is the same, the number of trees is the same. | What counts is the order in which they are needed, which in boosting is forced.
(x) The forest. | Its trees do not need each other.
( ) Boosting. | Tree $t$ needs the residuals left by tree $t-1$.
:::

::: domanda Limits of single-split trees
A boosting uses only trees with one question. What can it never learn?
( ) A smooth curve. | With many small steps we can get as close as we like.
( ) A decreasing relationship. | Every step may go up or down.
(x) A chessboard, where the combination of two measurements counts. | A sum of functions of one measurement at a time sees it as flat.
:::

::: domanda Residuals without structure
After eighty trees the residuals on the data seen look like pure noise, and the error on the choosing data has been still for thirty steps. What do you do?
( ) You go on until the residuals are zero. | What is left to learn is the noise, which in new data will be different.
( ) You move to larger trees, to finish sooner. | They would learn the noise faster.
(x) You stop, and keep the number of trees with the lowest choosing error. | It is early stopping: the number of steps acts as a brake.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Boosting adds small trees in a row, each fitted to the errors left.
- It is a gradient descent in which, instead of the coefficients, the prediction changes.
- A small share, many trees, and a choosing set to decide when to stop.
- The forest reduces the variance, boosting the bias: and boosting can learn the noise.
:::

**Before this lesson**: [Random forests](unit:alberi-ed-ensemble-3); [Minima and critical points](unit:ottimizzazione-libera-e-vincolata-1).

**After this lesson**: [Maximum-margin classifiers](unit:metodi-kernel-1).

**Further reading**: J. H. Friedman, “Greedy Function Approximation: A Gradient Boosting Machine”, *Annals of Statistics*, 2001; R. E. Schapire, Y. Freund, *Boosting: Foundations and Algorithms*, 2012.
