---
unit: classificazione-2
titolo: Logistic regression
sottotitolo: A curve that turns a score into a probability, and surprise as error
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Linear regression on a binary class
You code *versicolor* as $0$ and *virginica* as $1$, and fit a line to the width of the petal. For a petal of $2.5$ cm the line answers $1.3$. For one of $1.0$ it answers $-0.16$. What does it mean?
:::

Nothing: a probability lies between $0$ and $1$. We need a function that takes the score of a line, free to go anywhere, and turns it into a probability. And we need a way of measuring the error of someone who declares “$70\%$” and then finds out what happened.

## The idea in words {#idea}

::: idea The scales of clues
Every clue adds a weight to one pan or the other. A wide petal weighs in favour of *virginica*, a short one of *versicolor*. The needle marks the sum: it can go very far. A curved scale, under the needle, translates the sum into confidence. In the centre a small weight shifts a lot, towards the ends it is hardly noticed.
:::

The sum of the weights is a line, or a plane. The curved scale is the **logistic function**.

The analogy has two limits.

- Scales add independent weights. Two clues that say the same thing here share the weight, and the coefficients must be read together.
- Nobody knows the true weights: they are estimated, and bring their uncertainty.

## The guided experiment {#esperimento}

::: previsione Logistic function and score changes
The score of one flower goes from $0$ to $2$, and its probability of being *virginica* from $0.50$ to $0.88$. Another flower goes from $4$ to $6$. How much does its probability change?
( ) Also by $0.38$, because the step is the same.
(x) Very little: from $0.982$ to $0.998$.
( ) It exceeds $1$.
( ) It halves.
>>> esito
The same step in the score always multiplies the **odds** $\tfrac p{1-p}$ by the same number, here $e^2\approx 7.4$. Near $1$ the odds can grow a lot while the probability barely moves.
:::

::: laboratorio classifica
{"vista":"logistica"}
---
Move the line by hand and watch the mean surprise. Then let the calculation find it. Which flowers stay on the wrong side?
:::

The calculation finds the score $-45.3+5.75\,\ell+10.4\,w$, with length $\ell$ and width $w$ in centimetres. The border is the line where the score is zero. Three *versicolor* and three *virginica* stay on the wrong side: six out of a hundred, as many as the nearest-neighbour method, with three numbers in place of a hundred flowers to remember.

## The formalism {#formalismo}

::: lettura Logistic regression
{"w":420,"h":226,"items":[{"t":"line","p":[24,36,396,36],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[24,166,396,166],"c":"muted","w":1.4},{"t":"line","p":[210,166,210,28.2],"c":"muted","w":1.4},{"t":"poly","pts":[[24.0,165.7],[30.2,165.6],[36.4,165.5],[42.6,165.4],[48.8,165.3],[55.0,165.1],[61.2,164.9],[67.4,164.7],[73.6,164.4],[79.8,164.1],[86.0,163.7],[92.2,163.2],[98.4,162.5],[104.6,161.8],[110.8,160.9],[117.0,159.8],[123.2,158.5],[129.4,157.0],[135.6,155.2],[141.8,153.0],[148.0,150.5],[154.2,147.6],[160.4,144.2],[166.6,140.3],[172.8,135.9],[179.0,131.0],[185.2,125.7],[191.4,119.9],[197.6,113.8],[203.8,107.5],[210.0,101.0],[216.2,94.5],[222.4,88.2],[228.6,82.1],[234.8,76.3],[241.0,71.0],[247.2,66.1],[253.4,61.7],[259.6,57.8],[265.8,54.4],[272.0,51.5],[278.2,49.0],[284.4,46.8],[290.6,45.0],[296.8,43.5],[303.0,42.2],[309.2,41.1],[315.4,40.2],[321.6,39.5],[327.8,38.8],[334.0,38.3],[340.2,37.9],[346.4,37.6],[352.6,37.3],[358.8,37.1],[365.0,36.9],[371.2,36.7],[377.4,36.6],[383.6,36.5],[389.8,36.4],[396.0,36.3]],"c":"force","w":3.6,"parte":"s"},{"t":"line","p":[86,162,86,170],"c":"muted","w":1.4},{"t":"text","p":[86,186],"s":"-4","size":13.5,"c":"muted"},{"t":"line","p":[148,162,148,170],"c":"muted","w":1.4},{"t":"text","p":[148,186],"s":"-2","size":13.5,"c":"muted"},{"t":"line","p":[210,162,210,170],"c":"muted","w":1.4},{"t":"text","p":[210,186],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[272,162,272,170],"c":"muted","w":1.4},{"t":"text","p":[272,186],"s":"2","size":13.5,"c":"muted"},{"t":"line","p":[334,162,334,170],"c":"muted","w":1.4},{"t":"text","p":[334,186],"s":"4","size":13.5,"c":"muted"},{"t":"arrow","p":[210,201.1,272,201.1],"c":"force2","w":3,"parte":"z"},{"t":"text","p":[241,221.1],"s":"z = 2","size":16,"c":"force2","parte":"z"},{"t":"line","p":[272,166,272,51.5],"c":"force2","w":1.8,"dash":true,"parte":"z"},{"t":"line","p":[272,51.5,210,51.5],"c":"force","w":1.8,"dash":true,"parte":"s"},{"t":"circle","p":[272,51.5,6],"c":"force","parte":"s"},{"t":"text","p":[202,56.5],"s":"0.88","size":16,"c":"force","a":"end","parte":"s"},{"t":"circle","p":[210,101.0,5],"c":"accent"},{"t":"text","p":[200,106.0],"s":"0.5","size":15,"c":"accent","a":"end"},{"t":"text","p":[30,28],"s":"1","size":14,"c":"muted"}]}
---
A score of $2$ becomes a probability of $0.88$. A score of zero leaves the coin balanced.

$$P(y=1\mid x)=\sigma(z),\qquad \parte{z}{z=b_0+b_1x_1+\dots+b_px_p},\qquad \parte{s}{\sigma(z)=\frac1{1+e^{-z}}}$$

[z] score : a weighted sum of the measurements, which can be any number
[s] logistic function : it brings the score between $0$ and $1$, with $\sigma(0)=\tfrac12$
:::

Inverting we find $z=\ln\tfrac p{1-p}$: the score is the logarithm of the odds. Hence the meaning of the coefficients: increasing $x_j$ by one, with the other measurements fixed, the odds are **multiplied** by $e^{b_j}$.

**The loss.** Whoever declares probability $p$ for what then happens pays the surprise $-\ln p$: zero if they were sure and right, a great deal if they were sure and wrong. With $p_i=\sigma(z_i)$, we minimise

$$S(b)=-\frac1n\sum_i\big[y_i\ln p_i+(1-y_i)\ln(1-p_i)\big].$$

It is maximum likelihood, with the sign changed. It is also called **cross-entropy**.

::: legge Convexity of the loss
The gradient is $\nabla S=\tfrac1nX^{\mathsf T}(p-y)$, and the matrix of second derivatives is $\tfrac1nX^{\mathsf T}WX$ with $W$ diagonal with elements $p_i(1-p_i)$. So $S$ is convex: a single bottom, and going down we find it.
:::

The formula of the gradient is identical to that of least squares, with $p$ in place of the predicted values. A solution written in one line is missing, and we proceed by steps. Newton's method takes about ten.

**When the data can be divided.** If a line separates the two classes completely, doubling the coefficients lowers the surprise further: they grow without end, and the curve becomes a step. A brake like that of regression keeps them finite.

**How far we can trust it.** With many data the estimates are almost normal, and the inverse of $X^{\mathsf T}WX$, calculated at the minimum, contains their variances. For the petals the two coefficients are $5.75\pm2.31$ and $10.4\pm3.8$: both more than two standard errors away from zero, and still very uncertain. A hundred flowers fix the position of the border well and the steepness of the passage badly, because only the few flowers near the border speak of the latter.

| | Least squares | Logistic |
|---|---|---|
| answer | a number | a probability |
| loss | squared deviation | surprise |
| $+1$ in $x_j$ | adds $b_j$ | multiplies the odds by $e^{b_j}$ |
| solution | in one line | by steps |

::: approfondimento Verhulst and Berkson
The logistic curve was introduced by Pierre-François Verhulst between $1838$ and $1845$, to describe a population that grows fast and then slows down when resources run short. A century later Joseph Berkson proposed it for doses and responses of drugs, in place of the normal curve then in use, and coined the word *logit* for the logarithm of the odds. Many colleagues found it a conjuring trick. Today it is the final layer of most neural networks.
:::

## The proofs {#dimostrazione}

**The gradient.** We start from $\sigma'(z)=\sigma(z)(1-\sigma(z))$. For one case the loss is $\ell=-y\ln p-(1-y)\ln(1-p)$, with derivative with respect to $z$

$$\Big(-\frac yp+\frac{1-y}{1-p}\Big)p(1-p)=-y(1-p)+(1-y)p=p-y.$$

Since $\tfrac{\partial z}{\partial b_j}=x_j$, summing over the cases we find $\tfrac1nX^{\mathsf T}(p-y)$. $\square$

**The convexity.** Differentiating again, $\tfrac{\partial(p-y)}{\partial b_k}=p(1-p)x_k$, so the matrix is $\tfrac1n\sum_ip_i(1-p_i)x_ix_i^{\mathsf T}$. For every vector $v$ we have $v^{\mathsf T}Hv=\tfrac1n\sum_ip_i(1-p_i)(x_i^{\mathsf T}v)^2\ge0$. $\square$

**Two bells give a logistic.** If within every class $x$ is normal with the same variance $s^2$ and means $\mu_0$, $\mu_1$, the logarithm of the ratio between the densities is $\tfrac{(\mu_1-\mu_0)x}{s^2}-\tfrac{\mu_1^2-\mu_0^2}{2s^2}$: a line. By Bayes' theorem $P(1\mid x)$ is exactly a logistic. $\square$

## Worked examples {#esempi}

::: esempio Probability of a given flower
With the score $-45.272+5.7545\,\ell+10.4467\,w$, what probability does a petal of $5.0\times1.7$ have of being *virginica*? And one of $4.5\times1.5$?

**The first.** $z=-45.272+28.773+17.759=1.26$, so $p=\sigma(1.26)\approx 0.78$.

**The second.** $z=-45.272+25.895+15.670=-3.71$, so $p\approx 0.024$.

**The reading.** The first lies near the border, and the answer says so: “probably *virginica*” is different from “*virginica*”.
:::

::: esempio Interpretation of a coefficient as an odds ratio
By how much are the odds multiplied if the petal is one millimetre wider? And if it is one millimetre longer?

**Wider.** $e^{10.4467\cdot0.1}\approx 2.84$.

**Longer.** $e^{5.7545\cdot0.1}\approx 1.78$.

**The reading.** The comparison between the two coefficients holds because the units are the same, centimetres. With different units it would say little.
:::

::: esempio Comparison by log loss
Two forecasters give the probability of rain for three days: A declares $0.9$, $0.8$, $0.1$; B declares $0.99$, $0.99$, $0.30$. It rains on the first two days and also on the third. Who pays less?

**A.** $-\ln0.9-\ln0.8-\ln0.1\approx 0.105+0.223+2.303=2.63$.

**B.** $0.010+0.010+1.204=1.22$.

**The reading.** Almost all of A's bill comes from a single day. Surprise punishes misplaced confidence, far more than it rewards the right kind.
:::

```python Newton in a few lines
from math import exp, log

x = [1.0, 1.2, 1.3, 1.4, 1.5, 1.5, 1.6, 1.8, 1.8, 1.9, 2.0, 2.1, 2.3, 2.5]
y = [0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 1, 1, 1, 1]
a = b = 0.0
for step in range(1, 9):
    p = [1 / (1 + exp(-a - b * v)) for v in x]
    w = [q * (1 - q) for q in p]
    ga, gb = sum(q - t for q, t in zip(p, y)), sum((q - t) * v for q, t, v in zip(p, y, x))
    h0, h1, h2 = sum(w), sum(u * v for u, v in zip(w, x)), sum(u * v * v for u, v in zip(w, x))
    d = h0 * h2 - h1 * h1
    a, b = a - (h2 * ga - h1 * gb) / d, b - (h0 * gb - h1 * ga) / d
    p = [1 / (1 + exp(-a - b * v)) for v in x]
    s = -sum(log(q if t else 1 - q) for q, t in zip(p, y)) / len(x)
    if step in (1, 2, 4, 8):
        print(step, f"{a:8.3f} {b:7.3f} {s:.5f}")
print("border", f"{-a / b:.3f}")
>>> uscita
1   -6.145   3.599 0.37596
2   -9.893   5.838 0.32177
4  -13.289   7.873 0.31026
8  -13.355   7.913 0.31026
border 1.688
```

After eight steps the coefficients are still. Each step solves a weighted least-squares problem, with weights $p(1-p)$: the uncertain cases count more.

The probability goes from $0.1$ to $0.9$ when the score goes from $-2.2$ to $2.2$: with a slope of $7.9$ per centimetre six millimetres of petal are enough. Outside that band the answer is almost a certainty, inside it pays to look at a second clue.

## Common mistakes {#errori}

::: errore Coefficient read as a change in probability
$b_j=0.7$ does not mean “seventy per cent more”. The odds are multiplied by $e^{0.7}\approx 2$, and the probability changes by an amount that depends on the starting point.
:::

::: errore Diverging coefficients for separable classes
If the program returns coefficients of a few thousand, or warns that it has not stopped, the classes are separated by a line. The rule divides well, and the probabilities it declares are almost all $0$ or $1$, without justification.
:::

::: errore Shape of the decision boundary
The S-shaped curve is that of the probability. The border, where $p=\tfrac12$, is the line $z=0$. For a curved border we need curved columns, such as $x^2$.
:::

## Exercises {#esercizi}

::: esercizio Conversion between probability, odds and score [base]
Find odds and score for $p=0.5$, $0.8$, $0.99$. What probability corresponds to $z=-2$?
>>> soluzione
**Odds.** $1$, $4$, $99$. **Scores.** $0$, $\ln4\approx 1.39$, $\ln99\approx 4.60$.
---
**The other way.** $\sigma(-2)=\tfrac1{1+e^2}\approx 0.12$.
:::

::: esercizio Boundary and probability in one variable [base]
A model gives $z=-6+2x$. Find the border, the probability for $x=4$ and the effect of one more unit.
>>> soluzione
**The border.** $x=3$.
---
**At four.** $z=2$, $p\approx 0.88$. **One more unit** multiplies the odds by $e^2\approx 7.4$.
:::

::: esercizio Intercept-only model [medio]
With the constant $b_0$ alone, show that the smallest surprise is reached when $\sigma(b_0)$ is the share of ones among the data. With $30$ ones out of $100$, what are $b_0$ and the mean surprise?
>>> soluzione
**The gradient.** $\tfrac1n\sum(p-y_i)=p-\bar y=0$, so $p=\bar y$.
---
**The numbers.** $b_0=\ln\tfrac{0.3}{0.7}\approx -0.85$ and surprise $-0.3\ln0.3-0.7\ln0.7\approx 0.61$. It is the entropy of a loaded coin, and the score to beat.
:::

::: esercizio Gradient descent step [medio]
Two cases: $x=1$ with $y=1$ and $x=-1$ with $y=0$, without a constant. From $b=0$ take one step of descent of length $1$ on the mean surprise. What is $b$, and how much has the surprise fallen?
>>> soluzione
**The gradient.** With $p=\tfrac12$ for both, $\tfrac12\big[(\tfrac12-1)\cdot1+(\tfrac12-0)\cdot(-1)\big]=-\tfrac12$.
---
**The step.** $b=0+\tfrac12=0.5$. The surprise goes from $\ln2\approx 0.693$ to $\ln(1+e^{-0.5})\approx 0.474$.
---
**Going on.** The two cases are separated by a line: $b$ would grow forever.
:::

::: esercizio Log loss as a proper scoring rule [avanzato]
The true probability is $q$ and we declare $p$. Show that the mean surprise $-q\ln p-(1-q)\ln(1-p)$ is smallest for $p=q$. Does the same hold for $q(1-p)^2+(1-q)p^2$? And for the loss $|y-p|$?
>>> soluzione
**The surprise.** The derivative $-\tfrac qp+\tfrac{1-q}{1-p}$ vanishes for $p=q$, and is increasing.
---
**The square.** The derivative $-2q(1-p)+2(1-q)p=2(p-q)$: again $p=q$.
---
**The absolute value.** $q(1-p)+(1-q)p=q+p(1-2q)$ is a line in $p$: it pays to declare $1$ if $q>\tfrac12$. Such a loss teaches us to lie.
:::

## Did you get it? {#domande}

::: domanda Interpretation of a negative coefficient
In a model of the risk of failure the coefficient of the hours of maintenance is $-0.5$. What does it say?
(x) Every hour multiplies the odds of failure by about $0.61$. | $e^{-0.5}\approx 0.607$.
( ) Half the failures depend on maintenance. | The coefficient concerns the odds, and alone it is silent about causes.
( ) Every hour takes $50\%$ off the probability of failure. | The probability changes in different ways according to the starting point.
:::

::: domanda Cost of a wrong certainty
A model declares $p=0$ for something that then happens. What is its mean surprise over the thousand cases of the test?
(x) Infinite. | $-\ln0$ is infinite, and a mean with an infinite term is infinite.
( ) It depends on the other cases. | The others may be perfect: the bill stays infinite.
( ) It grows by a thousandth. | It would happen if we counted the errors, which all weigh the same.
:::

::: domanda Circular boundary with derived variables
One class lies inside a circle, the other outside. A logistic regression on $x_1$ and $x_2$ gets half the cases wrong. What do you do?
(x) You add the column $x_1^2+x_2^2$. | The score becomes a function of the distance from the centre, and the border a circle.
( ) You give up the logistic. | It is enough to give it the right columns.
( ) You increase the Newton steps. | The minimum is already reached: that is the best straight border.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A linear score, passed through the logistic, becomes a probability; the border stays a line.
- $e^{b_j}$ says by how much the odds are multiplied for every extra unit.
- Surprise $-\ln p$ rewards those who declare the true probabilities and punishes misplaced confidence.
- The minimum is unique and is reached by steps, unless the classes are completely separate.
:::

**Before this lesson**: [The Bayes rule and nearest neighbours](unit:classificazione-1); [Maximum likelihood estimation](unit:stima-3).

**After this lesson**: [Choice of the threshold and the ROC curve](unit:classificazione-3).

**Further reading**: G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, chapter 4; J. S. Cramer, *The Origins of Logistic Regression*, Tinbergen Institute, 2002.
