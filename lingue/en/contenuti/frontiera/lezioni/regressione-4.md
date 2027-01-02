---
unit: regressione-4
titolo: Model diagnostics
sottotitolo: What the residuals tell, and how much a single point counts
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Influence of a single point
Five measurements lie almost in a row, with slope $1$. The sixth is far away, on the right, and lower than expected. With six points the slope falls to $0.13$ and the test declares it compatible with zero. One point out of six has deleted an evident law. How do we realise that it has happened?
:::

The numerical summary is silent. Slope, standard error and $R^2$ can be calculated for any cloud, even when the line is the wrong shape or when a single observation decides it. The checks serve to know whether those numbers describe the data.

## The idea in words {#idea}

::: idea Looking at what is left over
If the model has captured everything there was to capture, the residuals are noise: scattered around zero, without shape. Every pattern recognised in them is information left outside. An arc says that a curve is missing, a fan that the spread grows, two separate clouds that a group is missing.
:::

::: idea Whoever stands far away commands
A line is like a seesaw balanced on the centre of the $x$. Whoever sits near the pivot can push as much as they like and barely tilt it. Whoever sits at the end moves it with a finger. This ability is called **leverage**, and it depends only on the position, even before looking at $y$.
:::

The analogy has two limits.

- On the seesaw we see who is pushing. A point with great leverage pulls the line towards itself, and its residual becomes small: it looks the most obedient.
- Whoever weighs on the seesaw disturbs the game. A point that is far away and in agreement with the others is precious, because it sharpens the slope more than any other.

## The guided experiment {#esperimento}

::: previsione Residuals masked by an influential point
In the six points of the problem we look at the list of residuals. That of the sixth point, which ruined the line, will be
( ) by far the largest.
(x) average: smaller than those of two innocent points.
( ) zero, because the line passes through it.
( ) the smallest of all.
>>> esito
The residuals are $-1.5;\ -0.8;\ 0.4;\ 0.8;\ 2.0;\ -1.0$. The sixth has pulled the line almost up to itself and has unloaded the errors on the others. If we calculate the line without it and then compare, it misses the target by $8.9$: this is the number that gives it away.
:::

::: laboratorio regressione
{"vista":"peso","coppie":[[1,2.1],[2,2.9],[3,4.2],[4,4.8],[5,6.1],[12,4]],"scelto":5,"guarda":"punti"}
---
Move the sixth point up and down and follow the line, then do the same with the third. Go to the residuals and to the leverages. Put the sixth point at $12.9$: what happens to its leverage, and what to the error of the slope?
:::

## The formalism {#formalismo}

The predictions are obtained from the data by multiplying by a matrix: $\hat y=Hy$, with $H=X(X^{\mathsf T}X)^{-1}X^{\mathsf T}$, which projects onto the plane of the columns.

::: definizione Leverage, standardised residual, Cook's distance
The **leverage** $h_i$ is the place $i$ on the diagonal of $H$: how much $\hat y_i$ moves if $y_i$ grows by one. For a line $h_i=\tfrac1n+\tfrac{(x_i-\bar x)^2}{S_{xx}}$. The leverages lie between $\tfrac1n$ and $1$ and their sum is $p$. The **standardised residual** is $r_i=\tfrac{e_i}{s\sqrt{1-h_i}}$. **Cook's distance** is $D_i=\tfrac{r_i^2}p\cdot\tfrac{h_i}{1-h_i}$: how much all the predictions move when datum $i$ is removed.
:::

As a practical rule we look closely at leverages beyond $\tfrac{2p}n$, standardised residuals beyond $2$ or $3$, Cook's distances close to or above $1$. The sixth point has leverage $0.89$ and distance $16$.

::: legge Leave-one-out residual
The prediction of $y_i$ made without datum $i$ is wrong by $\dfrac{e_i}{1-h_i}$.
:::

For the sixth point $\tfrac{-0.96}{1-0.8925}\approx -8.9$. The sum of the squares of these errors measures how well the model predicts data it has not seen, and costs as much as a single regression.

::: lettura Three charts of residuals
{"w":430,"h":146,"items":[{"t":"rect","vuoto":true,"p":[14,14,124,96],"c":"muted","parte":"o"},{"t":"line","p":[20,62,132,62],"c":"muted","w":1.6,"dash":true},{"t":"circle","p":[28,71,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[40,48,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[52,66,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[64,52,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[76,77,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[88,57,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[100,50,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[112,72,4.2],"c":"force3","parte":"o"},{"t":"circle","p":[124,59,4.2],"c":"force3","parte":"o"},{"t":"text","p":[76,134],"s":"in order","size":15,"c":"force3","parte":"o"},{"t":"rect","vuoto":true,"p":[154,14,124,96],"c":"muted","parte":"c"},{"t":"line","p":[160,62,272,62],"c":"muted","w":1.6,"dash":true},{"t":"circle","p":[168,40,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[180,54,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[192,67,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[204,75,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[216,78,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[228,74,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[240,66,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[252,54,4.2],"c":"force2","parte":"c"},{"t":"circle","p":[264,41,4.2],"c":"force2","parte":"c"},{"t":"text","p":[216,134],"s":"a curve","size":15,"c":"force2","parte":"c"},{"t":"rect","vuoto":true,"p":[294,14,124,96],"c":"muted","parte":"v"},{"t":"line","p":[300,62,412,62],"c":"muted","w":1.6,"dash":true},{"t":"circle","p":[308,59,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[320,66,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[332,56,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[344,71,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[356,49,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[368,77,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[380,42,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[392,87,4.2],"c":"force2","parte":"v"},{"t":"circle","p":[404,35,4.2],"c":"force2","parte":"v"},{"t":"text","p":[356,134],"s":"a fan","size":15,"c":"force2","parte":"v"}]}
---
$$e=y-\hat y\qquad\parte{o}{\operatorname{Var}(e_i)\approx\sigma^2}\quad\parte{c}{E(e_i)\ne 0}\quad\parte{v}{\operatorname{Var}(e_i)\ \text{varies}}$$

[o] $\text{in order}$ : no shape: the model has taken what there was
[c] $\text{a curve}$ : positive, negative, positive: a column is missing, for example $x^2$
[v] $\text{a fan}$ : the spread grows with the predicted value: often switching to logarithms is enough
:::

| What we see | What it falsifies | What to do |
|---|---|---|
| an arc | the predictions | add a column, or transform |
| a fan | the standard errors | logarithms, or weighted least squares |
| nearby residuals that resemble each other | the standard errors, too small | take [time](unit:serie-temporali-1) into account |
| heavy tails | the intervals with few data | resample, or robust estimators |

::: approfondimento Data before the Challenger launch
On $27$ January $1986$ the engineers who had built the rockets of the Shuttle Challenger asked for the launch to be postponed: a temperature close to zero was forecast, and they feared for the rubber seals. They showed a list of the flights in which the seals had been damaged, and in that list the temperature seemed irrelevant: damage at $12$ degrees and damage at $24$. The flights without damage were missing from the chart, judged to carry no information. The commission of inquiry put them back in their place. Below about $18$ degrees all four flights had suffered damage; above, three out of about twenty. The launch took place at about $2$ degrees, far outside the data, and the Shuttle broke up after $73$ seconds. The data for doubting existed, chosen in the wrong way.
:::

## The proofs {#dimostrazione}

**The sum of the leverages.** $\operatorname{tr}H=\operatorname{tr}\big((X^{\mathsf T}X)^{-1}X^{\mathsf T}X\big)=\operatorname{tr}I_p=p$. Since $H$ is a projection, $H=H^2$ and $h_i=\sum_jh_{ij}^2\ge h_i^2$, so $h_i\le 1$. $\square$

**The variance of a residual.** $e=(I-H)y$ and $I-H$ is still a projection, so $\operatorname{Var}(e)=\sigma^2(I-H)$: residual $i$ has variance $\sigma^2(1-h_i)$. Whoever has great leverage has small residuals by construction. $\square$

**The removed datum.** Let $\tilde y_i$ be the prediction for datum $i$ made without it. Replace $y_i$ with $\tilde y_i$ and redo the regression with all the data: the line calculated without $i$ stays the best, because now $i$ lies exactly on it. The prediction is linear in the data, and changing $y_i$ into $\tilde y_i$ it moves by $h_i(\tilde y_i-y_i)$. So $\tilde y_i=\hat y_i+h_i(\tilde y_i-y_i)$. Subtracting from $y_i$, $y_i-\tilde y_i=e_i+h_i(y_i-\tilde y_i)$, that is $y_i-\tilde y_i=\tfrac{e_i}{1-h_i}$. $\square$

## Worked examples {#esempi}

::: esempio Residuals of a curved model
Eight points have $x=1,\dots,8$ and $y=1.5;\ 3;\ 5.5;\ 9;\ 13.5;\ 19;\ 25.5;\ 33$. The line is $-6.5+4.5x$ with $R^2=0.95$. Is it all right?

**The residuals.** $3.5;\ 0.5;\ -1.5;\ -2.5;\ -2.5;\ -1.5;\ 0.5;\ 3.5$: a perfect arc.

**The correction.** With the column $x^2$ the data are $1+0.5x^2$, without remainder.

**The damage.** At $x=12$ the line predicts $47.5$ and the true law gives $73$. The $5\%$ of variance left outside contained all the shape.
:::

::: esempio Handling of an influential point
An analysis has an observation with $D=3$. Which ways are honest?

**Going back to the source.** A transcription error is corrected; a faulty instrument is excluded, saying so.

**Showing both analyses.** With and without: if the conclusions change, the result is that the data are not enough to decide.

**Asking whether it is right.** Perhaps the law changes beyond a certain $x$, and that point is the most interesting of all.

**The closed way.** Removing it because it spoils the result, in silence.
:::

The program calculates the leverages of the six points and checks the formula of the removed datum by redoing the line each time.

```python Who commands the line
x = [1, 2, 3, 4, 5, 12]
y = [2.1, 2.9, 4.2, 4.8, 6.1, 4.0]

def line(x, y):
    n = len(x)
    mx, my = sum(x) / n, sum(y) / n
    b = sum((u - mx) * (v - my) for u, v in zip(x, y)) / sum((u - mx) ** 2 for u in x)
    return my - b * mx, b

a, b = line(x, y)
m = sum(x) / 6
S = sum((u - m) ** 2 for u in x)
print("with all", f"{b:.2f}")
for i in range(6):
    h = 1 / 6 + (x[i] - m) ** 2 / S
    e = y[i] - a - b * x[i]
    a2, b2 = line(x[:i] + x[i + 1:], y[:i] + y[i + 1:])
    print(f"{x[i]:3} {h:.2f} {e:5.2f} {e / (1 - h):6.2f} {y[i] - a2 - b2 * x[i]:6.2f} {b2:5.2f}")
>>> uscita
with all 0.13
  1 0.32 -1.48  -2.19  -2.19  0.03
  2 0.25 -0.80  -1.07  -1.07  0.09
  3 0.20  0.37   0.46   0.46  0.13
  4 0.17  0.85   1.02   1.02  0.13
  5 0.17  2.02   2.43   2.43  0.11
 12 0.89 -0.96  -8.93  -8.93  0.99
```

The columns are $x$, the leverage, the residual, the error without that datum according to the formula, the same calculated by redoing the line, and the slope without that datum. The two central columns coincide, and only the last row changes the slope from $0.1$ to $1$.

## Common mistakes {#errori}

::: errore Influence sought among the large residuals
A very influential point hides its own residual. We look at the leverage and Cook's distance, or at the residuals with the datum removed.
:::

::: errore Reliance on $R^2$ alone
$R^2=0.95$ lives together with a wrong shape, and $R^2=0.10$ with a correct model in a noisy world. The chart of the residuals distinguishes the two cases at a glance.
:::

::: errore Apparent structures in few residuals
With few residuals the eye finds arcs and fans everywhere. Before changing the model it is best to look at a few clouds simulated with true noise, to know how strange one's own is.
:::

## Exercises {#esercizi}

::: esercizio Interpretation of three residual plots [base]
What does each of these charts of residuals suggest? (a) Negative on the left, positive in the middle, negative on the right. (b) Between $-1$ and $1$ for small predictions, between $-20$ and $20$ for large ones. (c) One residual of $9$, the others between $-1$ and $1$.
>>> soluzione
**(a)** A downward curvature: add $x^2$ or transform.
---
**(b)** Spread proportional to the value: switch to $\ln y$.
---
**(c)** An observation to be checked at the source. If its leverage is small the slope is safe, while $s$ turns out inflated.
:::

::: esercizio Computation of the leverages [base]
For $x=0,1,2,9$ calculate the leverages of a line and check that the sum is $2$.
>>> soluzione
**The basis.** $\bar x=3$, deviations $-3,-2,-1,6$, $S_{xx}=50$.
---
**The leverages.** $0.25+\tfrac9{50}=0.43$; $0.33$; $0.27$; $0.25+\tfrac{36}{50}=0.97$.
---
**The sum.** $2.00$. The fourth point decides almost alone: the line passes at a thirtieth of the distance that would separate it from the line without it.
:::

::: esercizio High leverage and low influence [medio]
In the six points, put the sixth at $12.9$, where the line of the other five, $1.05+0.99x$, would like it. By how much does the error of the slope improve compared with the five points alone, for the same $\sigma$? Use $S_{xx}=10$ and $S_{xx}=77.5$.
>>> soluzione
**The ratio.** $\sqrt{\tfrac{77.5}{10}}\approx 2.8$: the error becomes almost three times smaller.
---
**The reading.** The leverage is the same as before, $0.89$. In agreement with the others it is a gift, in disagreement an alarm.
:::

::: esercizio Cross-validation residuals [medio]
A model with $p=2$ and $n=5$ has residuals $1,-2,0,2,-1$ and leverages $0.6;\ 0.3;\ 0.2;\ 0.3;\ 0.6$. Calculate the sum of the squares of the residuals and that of the errors with the datum removed. What does the comparison say?
>>> soluzione
**The residuals.** $1+4+0+4+1=10$.
---
**The errors.** $2.5;\ -2.86;\ 0;\ 2.86;\ -2.5$: squares $6.25+8.16+0+8.16+6.25\approx 28.8$.
---
**The comparison.** On new data the model is wrong by much more than the residuals say: with five points and two coefficients every datum helps to predict itself.
:::

::: esercizio Transformation for increasing variance [avanzato]
The standard deviation of $y$ is proportional to the mean: $\sigma_y=c\,\mu$. Using $g(y)\approx g(\mu)+g'(\mu)(y-\mu)$ find a transformation $g$ that makes the spread constant. And if $\sigma_y=c\sqrt\mu$, as for Poisson counts?
>>> soluzione
**The rule.** The standard deviation of $g(y)$ is about $|g'(\mu)|\,\sigma_y$.
---
**The first case.** $g'(\mu)\cdot c\mu$ is constant if $g'(\mu)=\tfrac1\mu$: $g=\ln$.
---
**The second.** $g'(\mu)=\tfrac1{\sqrt\mu}$ gives $g=2\sqrt{\ }$. For a Poisson count $\sqrt y$ has standard deviation about $\tfrac12$ whatever the mean.
:::

## Did you get it? {#domande}

::: domanda Zero residual of an isolated point
A point far from all the others has a residual of almost zero. What do you deduce?
(x) Nothing yet: the prediction made without it must be calculated. | The residual alone confuses agreement and bullying.
( ) That it confirms the model. | It may have bent it to itself.
( ) That it can be removed without consequences. | With great leverage removing it may change everything.
:::

::: domanda Check of a model with high $R^2$
A model has $R^2=0.98$. Which check can still refute it?
( ) None: a value this high is enough. | The example of the parabola had $0.95$ with the wrong shape.
(x) The chart of the residuals against the predictions. | A recognisable shape indicates a different law, however small it is.
( ) A $p$ smaller than $0.001$ on the slope. | It would only say that the slope is different from zero.
:::

::: domanda Omitted cases without events
Why, in the case of the Challenger, was it important to show the flights that went well too?
(x) Because almost all were at high temperatures: the link lies in the comparison between damage and absence of damage. | By choosing the data according to the result the link disappears.
( ) To prove that the seals usually held. | It was known, and left the question about the cold open.
( ) To have a larger sample. | The number helps; the point is another.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The residuals of a good model have no shape: arcs, fans and groups indicate what is missing.
- Leverage measures how much a point can command; Cook's distance how much it really does.
- $\tfrac{e_i}{1-h_i}$ is the error that would be made without that datum.
- An influential point is investigated and declared; removing it in silence is falsifying.
:::

**Before this lesson**: [Multiple regression](unit:regressione-3).

**After this lesson**: [Variability between and within groups](unit:anova-e-test-non-parametrici-1).

**Further reading**: S. R. Dalal, E. B. Fowlkes and B. Hoadley, “Risk Analysis of the Space Shuttle”, *Journal of the American Statistical Association*, 1989; J. Fox, *Applied Regression Analysis and Generalized Linear Models*, chapters 11 and 12.
