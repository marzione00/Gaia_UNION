---
unit: metodi-kernel-3
titolo: Soft margin
sottotitolo: When the groups mix: the price of every wrong
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Non-separable classes and soft margin
Between the two species of iris the road without flowers does not exist: some *versicolor* have the petal of a *virginica*. The method of the widest road, with its rule of zero errors, refuses to answer. And even when the road exists, a single badly transcribed datum may reduce it to a path.
:::

We need a compromise: some houses may stand on the road, by paying. How much every metre of intrusion costs is a choice, and that choice decides which model we get.

## The idea in words {#idea}

::: idea A proportional fine
The mayor wants a wide road and accepts a few canopies that stick out. Whoever sticks out pays a fine proportional to the metres occupied. If the fine is very high the road becomes very narrow again, so as to avoid every canopy. If it is low the road widens and passes over many gardens. The level of the fine decides the character of the town.
:::

In the method the fine per unit is called $C$.

The analogy has two limits.

- The fine is paid even on the right side, if one is too close to the centre line.
- The mayor knows the value of a garden. Here $C$ is chosen by trying, with validation.

## The guided experiment {#esperimento}

::: previsione Effect of the parameter $C$
On the petals we go from $C=0.1$ to $C=100$. What happens to the road and to the points that decide it?
( ) It widens, and the support points increase.
(x) It narrows, and the support points decrease.
( ) It stays the same, the errors change.
( ) The errors fall to zero.
>>> esito
The width goes from $1.31$ to $0.22$ centimetres and the support points from $50$ to $12$. The errors on the flowers seen are $5$ in the first case and $6$ in the second: the fine counts metres, and a model may pay less by getting one more flower wrong.
:::

::: laboratorio margine
{"vista":"morbido","dati":"lune","kernel":"gauss"}
---
With the bell kernel move $C$ and $\gamma$. Look for the pair that errs least on the points never seen, and see what shape the border has.
:::

## The formalism {#formalismo}

::: lettura Soft margin
{"w":424,"h":214,"items":[{"t":"rect","p":[150,18,140,164],"c":"accent","vuoto":true,"r":0,"parte":"w"},{"t":"line","p":[220,18,220,182],"c":"accent","w":2,"dash":true},{"t":"arrow","p":[220,32,289,32],"c":"accent","w":2,"parte":"w"},{"t":"arrow","p":[220,32,151,32],"c":"accent","w":2,"parte":"w"},{"t":"circle","p":[60,60,6],"c":"force"},{"t":"circle","p":[100,120,6],"c":"force"},{"t":"circle","p":[44,150,6],"c":"force"},{"t":"circle","p":[150,96,6],"c":"force"},{"t":"circle","p":[120,40,6],"c":"force"},{"t":"circle","p":[84,86,6],"c":"force"},{"t":"circle","p":[330,60,6],"c":"force2"},{"t":"circle","p":[360,130,6],"c":"force2"},{"t":"circle","p":[312,160,6],"c":"force2"},{"t":"circle","p":[290,118,6],"c":"force2"},{"t":"circle","p":[386,84,6],"c":"force2"},{"t":"circle","p":[340,100,6],"c":"force2"},{"t":"arrow","p":[150,66,178,66],"c":"ax","w":2,"parte":"x"},{"t":"circle","p":[185,66,6.5],"c":"force","parte":"x"},{"t":"text","p":[185,53],"s":"0.5","size":15,"c":"ax","parte":"x"},{"t":"arrow","p":[150,140,241,140],"c":"ax","w":2,"parte":"x"},{"t":"circle","p":[248,140,6.5],"c":"force","parte":"x"},{"t":"text","p":[248,127],"s":"1.4","size":15,"c":"ax","parte":"x"},{"t":"arrow","p":[290,88,248,88],"c":"ax","w":2,"parte":"x"},{"t":"circle","p":[241,88,6.5],"c":"force2","parte":"x"},{"t":"text","p":[241,75],"s":"0.7","size":15,"c":"ax","parte":"x"},{"t":"text","p":[220,204],"s":"fine = intrusion × C","size":15.5,"c":"ax","parte":"c"}]}
---
Three points out of place. Measured in half roads, the intrusions are $0.5$, $0.7$ and $1.4$: the last has passed the middle, and is on the wrong side.

$$\min_{w,b,\xi}\ \parte{w}{\tfrac12\lVert w\rVert^2}+\parte{c}{C}\sum_i\parte{x}{\xi_i}\qquad\text{with}\quad y_i(w\cdot x_i+b)\ge1-\xi_i,\quad \xi_i\ge0$$

[w] wide road : the same term as before, which pushes to widen
[c] price : how much one unit of intrusion costs; with $C\to\infty$ we are back to the road without errors
[x] intrusion : zero for whoever is in place, between $0$ and $1$ for whoever is on the road on the right side, above $1$ for whoever is on the wrong side
:::

At the optimum $\xi_i=\max(0,\,1-y_if(x_i))$. So the problem can be rewritten as a loss plus a brake:

$$\min_{w,b}\ \sum_i\max\big(0,\,1-y_if(x_i)\big)+\frac1{2C}\lVert w\rVert^2.$$

The loss is called **hinge**, from the shape of its graph. The logistic with a brake has the same structure, with $\ln(1+e^{-yf})$ in place of the hinge. A large $C$ corresponds to a light brake.

::: legge Coefficients and position of the points
In the solution $w=\sum\alpha_iy_ix_i$ we have $0\le\alpha_i\le C$, and

- $\alpha_i=0$: the point lies off the road, on the right side;
- $0<\alpha_i<C$: the point lies exactly on the edge;
- $\alpha_i=C$: the point lies on the road or on the wrong side.
:::

No point can weigh more than $C$: an absurd datum has a limited influence.

| $C$ | width | support points | errors on those seen | leaving one out |
|---|---|---|---|---|
| $0.1$ | $1.31$ | $50$ | $5$ | $7$ |
| $1$ | $0.64$ | $24$ | $5$ | $5$ |
| $10$ | $0.36$ | $15$ | $5$ | $6$ |
| $100$ | $0.22$ | $12$ | $6$ | $7$ |

**With a kernel** there are two knobs. The $\gamma$ of the bell fixes the distance beyond which points ignore each other, $C$ how strict we are. They are tried together, on a grid of powers of ten, with cross-validation. Some programs use as a name $\lambda=1/C$, others divide by the number of data: it must be checked.

**More than two classes.** We train one border for every pair of classes, $\tfrac{K(K-1)}2$ in all, and have them vote. With ten digits there are $45$ borders, each on one fifth of the data.

::: approfondimento Cortes and Vapnik, 1995
In $1995$ Corinna Cortes and Vladimir Vapnik published the soft margin, testing it on handwritten digits taken from postal envelopes. In the same year, at Bell Labs, Vapnik and his boss Larry Jackel signed two bets, with a dinner at stake. Jackel held that by $2000$ people would have understood why large neural networks work. Vapnik, that by $2005$ no one in their right mind would use networks like those of the time. The witness was Yann LeCun. Both lost. Support vector machines ruled for fifteen years, and then the networks came back.
:::

## The proofs {#dimostrazione}

**The hinge.** With $w$ and $b$ fixed, every $\xi_i$ must be at least $0$ and at least $1-y_if(x_i)$, and it costs. The smallest value is best, that is the larger of the two. Substituting and dividing by $C$ we find the form with the loss. $\square$

**The three kinds.** With multipliers $\alpha_i$ for the margins and $\mu_i$ for $\xi_i\ge0$, the derivative with respect to $\xi_i$ gives $C=\alpha_i+\mu_i$: so $0\le\alpha_i\le C$. At the optimum $\alpha_i[y_if(x_i)-1+\xi_i]=0$ and $\mu_i\xi_i=0$.

If $\xi_i>0$ then $\mu_i=0$ and $\alpha_i=C$. If $0<\alpha_i<C$ then $\mu_i>0$, $\xi_i=0$ and $y_if(x_i)=1$. If $\alpha_i=0$ then $\xi_i=0$ and $y_if(x_i)\ge1$. $\square$

**A ceiling on the errors.** Every wrong point has $\xi_i\ge1$, so the sum of the intrusions is a ceiling on the number of errors. Making it small keeps the errors low, without making them minimal. $\square$

## Worked examples {#esempi}

::: esempio Slack variables on the petals
With $C=1$ on the petals $f=-14.415+2.183\,\ell+2.254\,w$. How much do a *virginica* of $5.0\times1.7$ and a *versicolor* with the same measurements pay? And a *versicolor* of $4.5\times1.5$?

**The first point.** $f\approx 0.33$. If it is *virginica*, $\xi=1-0.33=0.67$: on the right side, on the road. If it is *versicolor*, $\xi=1.33$: on the wrong side.

**The second.** $f\approx-1.21$: for a *versicolor* $yf=1.21\ge1$, nothing to pay.

**The reading.** Of the hundred flowers, $25$ are on the edge or beyond. The other seventy-five could be missing.
:::

::: esempio Grid search over $C$ and $\gamma$
On the laboratory's two arcs, with ten folds on a hundred points, the errors are $15$ for $(\gamma=0.1,\,C=0.1)$, $8$ for $(1,1)$, $18$ for $(30,\,0.1)$, $18$ for $(30,100)$. Which pair do you keep?

**The choice.** $(1,1)$. On the thousand new points that pair errs $10.2\%$ of the time, the others $18.7\%$, $19.3\%$ and $15.6\%$.

**The reading.** At the two extremes we err for opposite reasons. With a small $\gamma$ the border is almost straight; with a large $\gamma$ every point has its own little circle.
:::

::: esempio Unbalanced classes and weights
With classes this different the model may pay the ten fines and declare everyone healthy. How do we remedy it?

**Two prices.** We use $C_+$ for the ill and $C_-$ for the healthy, for example $C_+=9C_-$: this way the two groups weigh the same.

**The reading.** It is like copying every ill person nine times. The ratio between the prices should then be decided by the real costs of the errors, as for the threshold.
:::

```python Trying all the roads
x = [0, 1, 1, 2, 4, 5]
y = [-1, -1, -1, 1, 1, 1]

def cost(w, b, C):
    return w * w / 2 + C * sum(max(0, 1 - s * (w * v + b)) for v, s in zip(x, y))

for C in (0.3, 1, 1.5, 2, 10):
    best = None
    for k in range(1, 3001):
        w = k / 1000
        # for every w, the best b puts a point on the edge
        for v, s in zip(x, y):
            b = s - w * v
            c = cost(w, b, C)
            if best is None or c < best[0] - 1e-12:
                best = (c, w, b)
    c, w, b = best
    print(f"C={C:<4} width {2 / w:5.2f}  border {-b / w:5.2f}  f(2) = {w * 2 + b:5.2f}")
>>> uscita
C=0.3  width  3.00  border  2.50  f(2) = -0.33
C=1    width  2.00  border  2.00  f(2) =  0.00
C=1.5  width  1.33  border  1.67  f(2) =  0.50
C=2    width  1.00  border  1.50  f(2) =  1.00
C=10   width  1.00  border  1.50  f(2) =  1.00
```

The point at $2$ is positive, very close to the negatives. With a large $C$ the road squeezes in beside it. Lowering $C$ it widens, and the point ends up on the border, then beyond.

## Common mistakes {#errori}

::: errore Default parameters
$C=1$ and $\gamma=1$ are nothing special. Changing the unit of a measurement, the same $\gamma$ becomes a hundred times too large or too small.
:::

::: errore Choice by the training error
With a large $\gamma$ it always falls to zero. A warning sign is the number of support points: if they are almost all of them, the model is a list of data.
:::

::: errore Value of $C$ and quality of the prediction
A high $C$ is strict with the data seen, including the badly transcribed ones. On new data it may err more.
:::

## Exercises {#esercizi}

::: esercizio Computation of the hinge loss [base]
Four points have $yf=2$, $1$, $0.4$, $-0.5$. Find the intrusions, how many are wrong, and the total cost with $C=2$ and $\lVert w\rVert=1$.
>>> soluzione
**The intrusions.** $0$, $0$, $0.6$, $1.5$. Only the last is wrong.
---
**The cost.** $\tfrac12+2\cdot2.1=4.7$.
:::

::: esercizio Position of the points from the multipliers [base]
With $C=1$ three points have $\alpha=0$, $0.3$, $1$. Where do they lie with respect to the road? Which one, removed, leaves everything the same?
>>> soluzione
**The places.** Off it, on the right side. On the edge. On the road or beyond.
---
**The useless one** is the first.
:::

::: esercizio Solution in one dimension [medio]
One negative at $0$, two at $1$; positives at $2$, $4$, $5$. The negative edge passes through $1$. Write the cost as a function of $w$ for $\tfrac23\le w\le2$, and find the best road for every $C$ between $\tfrac23$ and $2$. For which $C$ does the point at $2$ lie on the border?
>>> soluzione
**The cost.** $f(x)=w(x-1)-1$, so $f(2)=w-1$ and $\xi=2-w$. The other positives are in place if $3w-1\ge1$. The cost is $\tfrac12w^2+C(2-w)$.
---
**The minimum.** The derivative $w-C$ vanishes at $w=C$: the road is $\tfrac2C$ wide. From $C=2$ on we have the road without errors, $1$ wide.
---
**On the border.** $f(2)=0$ for $w=1$, that is $C=1$.
:::

::: esercizio Cost of the multi-class case [medio]
With $K$ classes of $m$ cases each we train one border per pair. The time of a training grows as the square of the cases. Compare the work with that of $K$ “one against all” borders.
>>> soluzione
**In pairs.** $\tfrac{K(K-1)}2\,(2m)^2\approx2K^2m^2$.
---
**One against all.** $K\,(Km)^2=K^3m^2$: with ten classes about five times as much. Many small problems cost less than a few large ones.
:::

::: esercizio Minimum of the expected hinge loss [avanzato]
At a point class $+1$ has probability $p$. Find the $f$ that makes the mean loss smallest with the hinge and with the logistic $\ln(1+e^{-yf})$. Which of the two lets us recover $p$?
>>> soluzione
**The hinge.** Between $-1$ and $1$ the mean is $p(1-f)+(1-p)(1+f)=1+(1-2p)f$, a line; outside it grows. The minimum is at $f=1$ if $p>\tfrac12$, at $f=-1$ if $p<\tfrac12$.
---
**The logistic.** Setting $-p\,\sigma(-f)+(1-p)\,\sigma(f)$ to zero we find $f=\ln\tfrac p{1-p}$.
---
**The reading.** The hinge aims straight at the decision and forgets the probability. Whoever needs it uses the logistic, or calibrates the scores afterwards.
:::

## Did you get it? {#domande}

::: domanda Limit of infinite $C$
What happens with $C\to\infty$ when the classes are mixed?
( ) The model always declares the larger class. | If anything it happens with a very small $C$.
(x) Only the sum of the intrusions counts, and the width stops weighing. | The brake disappears, and with a rich kernel the model chases every point.
( ) We obtain the widest road without errors. | With mixed classes that road does not exist.
:::

::: domanda Many support vectors
A model with a bell kernel has zero errors on the data seen and $96$ support points out of $100$. What do you suspect?
( ) That $C$ is too small. | With a small $C$ many points are on the road, and errors on those seen usually appear.
( ) That the data are few and fine as they are. | The count of support points speaks about the model.
(x) That $\gamma$ is too large: every point decides only for itself. | In the laboratory, with $\gamma=100$, on new points the error is $20\%$.
:::

::: domanda Influence of a recording error
A *versicolor* has been recorded with enormous measurements, deep in the *virginica* zone. Which method suffers least from it?
(x) The soft margin with a moderate $C$. | Its $\alpha$ is at most $C$, however far it is.
( ) The road without errors. | With that datum the road ceases to exist.
( ) Least squares on the classes $\pm1$. | The square of an enormous deviation dominates the sum.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The soft margin allows intrusions and makes them pay $C$ per unit.
- It is a hinge loss plus a brake: a large $C$ means a light brake.
- The points on the edge and beyond count; none weighs more than $C$.
- With the bell, $C$ and $\gamma$ are chosen together, with cross-validation.
:::

**Before this lesson**: [The kernel trick](unit:metodi-kernel-2); [Cross-validation](unit:impostazione-e-validazione-3).

**After this lesson**: [Gaussian processes](unit:metodi-kernel-4).

**Further reading**: C. Cortes, V. Vapnik, “Support-Vector Networks”, *Machine Learning*, 1995; G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, chapter 9.
