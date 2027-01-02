---
unit: impostazione-e-validazione-2
titolo: Bias, variance, noise
sottotitolo: The three pieces of every error, and how they trade places
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Variability between different samples
Ten teams repeat the same experiment, each with twelve measurements of its own, and fit a curve. With lines the ten answers almost coincide, and are all far from the truth. With polynomials of degree seven the truth lies in the middle, and the ten curves all differ from one another. Which method would you choose, if you could run the experiment only once?
:::

They are two different defects, and a single team can see neither of them. This lesson separates them, measures their weight and shows that it often pays to accept a little of the first in order to remove a lot of the second.

## The idea in words {#idea}

::: idea The centre and the scatter
Imagine doing everything again many times: new data, a new rule. At every point the rules give a scatter of answers. The **bias** is the distance between the centre of the scatter and the truth. The **variance** is how wide the scatter is. The **noise** is what would remain even knowing the truth, because two measurements of the same case differ.
:::

A rigid rule has a narrow scatter around the wrong place. A free rule has a wide scatter around the right place. The average error counts both things.

The picture of the scatter has two limits.

- Whoever shoots at a target sees where the shots land and corrects the aim. Whoever has a single sample sees a single shot, and the target stays covered.
- Bias and variance change from point to point: a curve may be precise in the centre and unreliable at the edges.

## The guided experiment {#esperimento}

::: previsione Degree of minimum error
In the laboratory two hundred teams fit polynomials to the same wave, with twelve points and plenty of noise. Going from degree $1$ to degree $7$, what do bias and variance do?
( ) Both fall, because the curve is ever more suitable.
( ) The bias rises and the variance falls.
(x) The bias collapses almost to zero and the variance grows without pause.
( ) The variance stays the same, because the noise is the same.
>>> esito
From degree $3$ onwards the family contains a curve very close to the wave, and the bias is almost nil. Every extra coefficient has to be estimated with the same twelve points, and brings its own uncertainty with it.
:::

::: laboratorio validazione
{"vista":"scomposta","curva":"onda","n":12,"rumore":0.4,"grado":1}
---
The thin lines are the curves of the teams, the thick one is their mean. Find the degree with the smallest total error, then double the points and look for it again.
:::

Between degree $1$ and degree $2$ the bias stays the same: a whole wave is symmetric around its centre, and a parabola does not help. The term that is needed arrives at degree $3$. Adding freedom at random costs variance and may give nothing in return.

## The formalism {#formalismo}

The truth is $y=g(x)+\varepsilon$, with $E(\varepsilon)=0$ and $\operatorname{Var}(\varepsilon)=\sigma^2$. The rule $\hat f$ depends on the sample it was learned from: it is a random variable. We look at a fixed point $x$, and at a new case independent of the sample.

::: lettura The three pieces of the error
{"w":412,"h":236,"items":[{"t":"line","p":[24,190,300,190],"c":"muted","w":1.6},{"t":"rect","p":[32,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[32,60.8,28,73.1],"c":"force2","r":1,"parte":"b"},{"t":"rect","p":[32,50.7,28,10.2],"c":"force","r":1,"parte":"v"},{"t":"text","p":[46,208],"s":"1","size":13.5,"c":"muted"},{"t":"rect","p":[70,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[70,60.8,28,73.1],"c":"force2","r":1,"parte":"b"},{"t":"rect","p":[70,46.2,28,14.7],"c":"force","r":1,"parte":"v"},{"t":"text","p":[84,208],"s":"2","size":13.5,"c":"muted"},{"t":"rect","p":[108,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[108,131.9,28,2.1],"c":"force2","r":1,"parte":"b"},{"t":"rect","p":[108,112.0,28,19.9],"c":"force","r":1,"parte":"v"},{"t":"text","p":[122,208],"s":"3","size":13.5,"c":"muted"},{"t":"rect","p":[146,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[146,131.6,28,2.5],"c":"force2","r":1,"parte":"b"},{"t":"rect","p":[146,102.8,28,28.7],"c":"force","r":1,"parte":"v"},{"t":"text","p":[160,208],"s":"4","size":13.5,"c":"muted"},{"t":"rect","p":[184,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[184,95.5,28,38.5],"c":"force","r":1,"parte":"v"},{"t":"text","p":[198,208],"s":"5","size":13.5,"c":"muted"},{"t":"rect","p":[222,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[222,81.5,28,52.5],"c":"force","r":1,"parte":"v"},{"t":"text","p":[236,208],"s":"6","size":13.5,"c":"muted"},{"t":"rect","p":[260,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[260,29.4,28,104.3],"c":"force","r":1,"parte":"v"},{"t":"text","p":[274,208],"s":"7","size":13.5,"c":"muted"},{"t":"text","p":[162,228],"s":"degree","size":14,"c":"muted"},{"t":"text","p":[312,168],"s":"noise","size":15.5,"c":"muted","a":"start","parte":"r"},{"t":"text","p":[312,84],"s":"variance","size":15.5,"c":"force","a":"start","parte":"v"},{"t":"text","p":[110,66],"s":"squared","size":15.5,"c":"force2","a":"start","parte":"b"},{"t":"text","p":[110,85],"s":"bias","size":15.5,"c":"force2","a":"start","parte":"b"}]}
---
The wave with twelve points and noise $0.4$: two hundred simulated samples for every degree. The height of the column is the expected error.

$$E\big[(y-\hat f(x))^2\big]=\parte{r}{\sigma^2}+\parte{b}{\big(E[\hat f(x)]-g(x)\big)^2}+\parte{v}{\operatorname{Var}\big(\hat f(x)\big)}$$

[r] noise : it remains even with the perfect rule
[b] squared bias : how wrong the mean of the rules is
[v] variance : how much the rule changes when the sample changes
:::

Rigidity and freedom are set with a knob, different for every method: the degree of a polynomial, the number of neighbours, the depth of a tree. Turning it, one piece falls and the other rises.

**The brake.** We can keep a rule with many coefficients and make them stay small. In regression we minimise

$$\sum_i(y_i-x_i^{\mathsf T}b)^2+\lambda\sum_jb_j^2,\qquad b_\lambda=(X^{\mathsf T}X+\lambda I)^{-1}X^{\mathsf T}y.$$

With $\lambda=0$ we find least squares again, with $\lambda$ very large the coefficients are switched off. This is called *ridge*; putting $\sum|b_j|$ in place of the squares gives the *lasso*, which brings many coefficients exactly to zero. The constant is left free, and the columns are first brought to the same scale.

::: legge Advantage of shrinkage
Let $t$ be an unbiased estimate of $\theta\ne0$, with variance $v$. Multiplying it by $c$, the mean squared error is $(1-c)^2\theta^2+c^2v$, smallest for $c=\tfrac{\theta^2}{\theta^2+v}<1$. The smallest value is $\tfrac{\theta^2v}{\theta^2+v}<v$.
:::

The ideal brake depends on $\theta$, which is unknown: this is why $\lambda$ is chosen with data set aside, as in the next lesson.

**The mean of many rules.** The other way leaves every rule free and takes their mean. If $B$ rules have variance $v$ and correlation $\rho$ with one another, the mean has the same bias as each one and variance

$$\rho\,v+\frac{1-\rho}B\,v.$$

The second piece vanishes with many rules, the first remains. So it pays to make them unlike one another: it is the idea of forests, a few lessons ahead.

| Knob | Towards rigidity | Towards freedom |
|---|---|---|
| degree of the polynomial | low | high |
| neighbours to listen to | many | one |
| brake $\lambda$ | large | zero |
| depth of the tree | small | large |

::: approfondimento Stein's paradox
In $1956$ Charles Stein proved something that many statisticians found hard to believe. If we have to estimate at least three quantities with no link between them, each measured once with the same error, using the measurements as they are is a choice that can be beaten: there is a recipe with a smaller average total error, whatever the true values. With Willard James, in $1961$, he wrote it explicitly: it is enough to pull all the measurements towards the same point, the more so the closer they are to that point. Any single quantity may come off worse. The whole always gains, because the variance removed exceeds the bias added.
:::

## The proofs {#dimostrazione}

**The three pieces.** Let $m=E[\hat f(x)]$. We write $y-\hat f=\varepsilon+(g-m)+(m-\hat f)$. Squaring and taking means, the cross terms vanish: $\varepsilon$ has mean zero and is independent of $\hat f$, and $m-\hat f$ has mean zero. What remains is $\sigma^2$, $(g-m)^2$ and $\operatorname{Var}(\hat f)$. $\square$

**The ideal brake.** $ct$ has mean $c\theta$ and variance $c^2v$, so its error is $h(c)=(1-c)^2\theta^2+c^2v$. The derivative $-2(1-c)\theta^2+2cv$ vanishes for $c=\tfrac{\theta^2}{\theta^2+v}$. Substituting, $h=\tfrac{v^2\theta^2+\theta^4v}{(\theta^2+v)^2}=\tfrac{\theta^2v}{\theta^2+v}$. $\square$

**The mean of many.** The variance of the sum is $Bv+B(B-1)\rho v$. Dividing by $B^2$ we get $\tfrac vB+\tfrac{B-1}B\rho v=\rho v+\tfrac{1-\rho}Bv$. $\square$

## Worked examples {#esempi}

::: esempio Decomposition of the expected error
With twelve equally spaced points on the wave and noise $\sigma=0.4$, repeating the experiment four hundred times gives these average values.

| Degree | Bias² | Variance | Noise | Total |
|---|---|---|---|---|
| $1$ | $0.208$ | $0.024$ | $0.160$ | $0.393$ |
| $3$ | $0.006$ | $0.058$ | $0.160$ | $0.224$ |
| $7$ | $0.001$ | $0.275$ | $0.160$ | $0.436$ |

**The reading.** Degree $1$ errs almost only out of rigidity, degree $7$ out of freedom, and the two totals look alike. Nobody goes below $0.16$.

**The cures.** The line needs another shape. Degree $7$ needs more data, or a brake.
:::

::: esempio Optimal number of neighbours
Near $x=0$ the truth is $g(x)=x^2$. The examples are $0.1$ apart, symmetric around zero, with noise $\sigma=0.3$. The rule is the mean of the $k$ nearest. Which $k$, among $1$, $5$ and $15$?

**The bias.** The mean of the squares of the positions is $0.01\cdot\tfrac{k^2-1}{12}$: it is $0$, $0.02$ and $0.187$.

**The variance.** $\tfrac{0.09}k$: it is $0.09$, $0.018$ and $0.006$.

**The sum.** Squared bias plus variance: $0.090$, $0.018$, $0.041$. The winner is $k=5$.
:::

::: esempio Mean of correlated rules
Every rule has variance $1$. What is the variance of the mean of ten rules, if they are uncorrelated, and if they have correlation $0.6$? And with a hundred?

**Ten.** $0.10$ if they are uncorrelated, $0.6+\tfrac{0.4}{10}=0.64$ if they are alike.

**A hundred.** $0.01$ and $0.604$.

**The reading.** A hundred opinions copied from one another are worth little more than one. What counts is how different they are.
:::

```python Repeating the experiment many times
from math import pi, sin
from random import Random
from statistics import fmean, pvariance

chance = Random(3)
wave = lambda x: sin(2 * pi * x)
places = [(i + 0.5) / 30 for i in range(30)]
tests = [j / 40 for j in range(41)]

def neighbours(y, k, x):
    chosen = sorted(range(30), key=lambda i: abs(places[i] - x))[:k]
    return fmean(y[i] for i in chosen)

print("  k  bias        variance  sum")
for k in (1, 5, 9, 21):
    answers = []
    for _ in range(400):
        y = [wave(x) + chance.gauss(0, 0.4) for x in places]
        answers.append([neighbours(y, k, x) for x in tests])
    columns = list(zip(*answers))
    b2 = fmean((fmean(c) - wave(x)) ** 2 for c, x in zip(columns, tests))
    v = fmean(pvariance(c) for c in columns)
    print(f"{k:3}  {b2:11.3f}  {v:8.3f}  {b2 + v:5.3f}")
>>> uscita
  k  bias        variance  sum
  1        0.003     0.163  0.166
  5        0.021     0.032  0.052
  9        0.059     0.017  0.076
 21        0.215     0.007  0.223
```

An experiment like this can be done only where the truth is known, because we wrote it. With real data we measure the sum of the three pieces, never each one alone.

## Common mistakes {#errori}

::: errore Unbiasedness as the only goal
An unbiased estimate with an enormous variance is far off almost every time, and its correct mean is little comfort to someone with a single sample. What matters is the sum of the two pieces.
:::

::: errore Variance confused with noise
The noise $\sigma^2$ belongs to the world, and no method removes it. The variance belongs to the rule: it falls with more data, with a brake, with a mean.
:::

::: errore Penalty on non-standardised variables
The brake $\lambda\sum b_j^2$ compares coefficients with one another. If a length goes from metres to millimetres its coefficient is divided by a thousand and the brake stops seeing it. First we divide every column by its deviation.
:::

## Exercises {#esercizi}

::: esercizio Effect of a change on the three components [base]
Say whether each of these moves acts mainly on bias, variance or noise: (a) collecting twice the data; (b) adding the square of a column that is needed; (c) using a better measuring instrument for $y$; (d) raising $\lambda$.
>>> soluzione
**(a)** Variance: the rule swings less. **(b)** Bias: the family contains a shape closer to the truth, and the variance rises slightly.
---
**(c)** Noise, and with it the variance too, which is proportional to it. **(d)** Variance down, bias up.
:::

::: esercizio Comparison of three methods [base]
With noise $\sigma^2=1$, three methods have at one point bias and variance: A $(0,\,0.9)$, B $(0.5,\,0.3)$, C $(1.2,\,0.05)$. Order their average errors.
>>> soluzione
**The totals.** A: $1+0+0.9=1.9$. B: $1+0.25+0.3=1.55$. C: $1+1.44+0.05=2.49$.
---
**The order.** B, A, C. The unbiased method comes second.
:::

::: esercizio Optimal shrinkage factor [medio]
An unbiased estimate of $\theta=2$ has variance $1$. Find the best factor $c$, the resulting error and the gain with respect to $c=1$. What happens with $c=0.5$?
>>> soluzione
**The best.** $c=\tfrac45=0.8$, with error $\tfrac{4\cdot1}{5}=0.8$: $20\%$ less.
---
**With one half.** $0.25\cdot4+0.25\cdot1=1.25$: worse than leaving it alone. The brake must be measured out.
:::

::: esercizio Ridge regression with one variable [medio]
With a single column and no constant, find the $b$ that minimises $\sum(y_i-bx_i)^2+\lambda b^2$. Show that it is the least-squares estimate multiplied by $\tfrac{S}{S+\lambda}$, with $S=\sum x_i^2$. With $S=20$ and $\lambda=5$, how much does it shrink?
>>> soluzione
**The derivative.** $-2\sum x_i(y_i-bx_i)+2\lambda b=0$, that is $b(S+\lambda)=\sum x_iy_i$.
---
**The factor.** Least squares give $\tfrac{\sum x_iy_i}S$, so $b_\lambda=\tfrac S{S+\lambda}\cdot b$.
---
**The numbers.** $\tfrac{20}{25}=0.8$: $20\%$ less. With more data $S$ grows and the brake is felt less.
:::

::: esercizio Ridge regression along the principal axes [avanzato]
Let $X^{\mathsf T}X=V\operatorname{diag}(d_1,\dots,d_p)V^{\mathsf T}$, with $V$ orthogonal. Write $b_\lambda$ in the coordinates $a=V^{\mathsf T}b$ and say which directions the brake shortens most. What happens if some $d_j$ is almost zero?
>>> soluzione
**The coordinates.** $X^{\mathsf T}X+\lambda I=V\operatorname{diag}(d_j+\lambda)V^{\mathsf T}$, so $a_{\lambda,j}=\tfrac{d_j}{d_j+\lambda}\,a_j$.
---
**The most shortened.** Those with small $d_j$, where the data vary little.
---
**Almost equal columns.** Without a brake the variance of $a_j$ is $\tfrac{\sigma^2}{d_j}$, enormous. With the brake it becomes $\tfrac{\sigma^2d_j}{(d_j+\lambda)^2}$, small: the direction that the data cannot decide is left at zero.
:::

## Did you get it? {#domande}

::: domanda Amount of data and model error
A line is fitted to data that follow a curve. If we double the data, spread in the same way, what happens?
( ) Bias and variance both halve. | The bias depends on the shape chosen, and the shape is still a line.
( ) The bias halves, the variance stays. | It is the other way round: the data steady the rule, without bending it.
(x) The variance roughly halves, the bias stays. | Many teams with more data would give lines more alike, all far from the curve.
:::

::: domanda Irreducible error
On new cases the best rule you know has mean squared error $0.17$, and two repeated measurements of the same case differ with variance $0.32$. Is there still much to gain?
(x) Almost nothing: the noise is $0.16$. | The difference of two measurements has variance $2\sigma^2$.
( ) Yes, we can go down to zero with a free enough rule. | On new cases the noise remains, whatever the rule.
( ) It is impossible: the error should be at least $0.32$. | $0.32$ is the variance of a difference, twice that of one measurement.
:::

::: domanda Mean of rules with the same bias
A hundred very rigid rules all err in the same direction. What do we get by taking their mean?
(x) The same error as before, or almost. | The mean removes variance, and here the defect is the bias.
( ) An almost perfect rule, because the errors cancel. | Errors of different sign cancel, and here the sign is the same.
( ) A freer rule. | The mean of lines is still a line.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The error on a new case is noise plus squared bias plus variance.
- More freedom removes bias and adds variance; the minimum of the sum lies in between.
- A brake shortens the coefficients: it errs a little on purpose so as to swing much less.
- The mean of many free rules removes variance, the more so the less they resemble one another.
:::

**Before this lesson**: [Generalisation and overfitting](unit:impostazione-e-validazione-1); [Bias, variance, likelihood](unit:stima-2).

**After this lesson**: [Cross-validation](unit:impostazione-e-validazione-3).

**Further reading**: T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, chapters 3 and 7; B. Efron, C. Morris, “Stein's Paradox in Statistics”, *Scientific American*, 1977.
