---
unit: classificazione-4
titolo: Multiclass classification
sottotitolo: From the scores to ten probabilities, and how far to believe them
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Recognition of a handwritten digit
A handwritten digit arrives as a grid of eight by eight squares, each with seventeen shades of grey. The possible answers are ten. A single logistic tells two species apart. How do we move to ten, and what does “it is a $5$ at $62\%$” mean?
:::

These are two questions. The first is technical, and has an elegant solution. The second concerns trust: a model can often guess right and declare the wrong degrees of confidence.

## The idea in words {#idea}

::: idea Ten judges with a stencil
Ten judges, one for each digit. Each has a transparent stencil on which they have marked where they expect ink and where they find it suspicious. They lay it on the sheet and give a mark. The ten marks then turn into ten shares that add up to one hundred: whoever leaves the others behind takes almost everything, two marks close together split the cake.
:::

The stencil is the list of coefficients of one class, one per square. The model learns all ten together.

The analogy has two limits.

- The judges are not experts in digits. A drawing shifted by one square changes all the marks, while for the eye the digit is the same.
- The shares add up to one hundred even in front of a blot or a letter A: somebody wins anyway.

## The guided experiment {#esperimento}

::: previsione Effect of temperature on the probabilities
Before turning them into shares, we divide the ten marks by $2$. How many of the two hundred answers change?
( ) Half of them.
( ) The most uncertain ones.
(x) None.
( ) All of them.
>>> esito
The highest mark stays the highest. What changes is the declared confidence, which on average falls from $91\%$ to $70\%$: the number of errors is the same, eleven, and the trust to give each answer is different.
:::

::: laboratorio classifica
{"vista":"cifre"}
---
Look only at the wrong digits: how many would you have got wrong too? Then look for the temperature that makes the mean surprise smallest.
:::

The model learned on three hundred digits and recognises $189$ out of two hundred new ones. It declares on average a confidence of $90.6\%$ and is right $94.5\%$ of the time: it is a little too modest. Dividing the marks by $0.7$ the mean surprise falls from $0.194$ to $0.179$.

## The formalism {#formalismo}

::: lettura From scores to probabilities
{"w":424,"h":176,"items":[{"t":"text","p":[34,60],"s":"z = 2","size":16,"c":"force"},{"t":"arrow","p":[62,54,88,54],"c":"muted","w":1.8},{"t":"rect","p":[96,40,110.8,28],"c":"force","r":2,"parte":"e"},{"t":"text","p":[212.83584148395977,60],"s":"7.39","size":15,"c":"force","a":"start","parte":"e"},{"t":"text","p":[34,104],"s":"z = 1","size":16,"c":"force2"},{"t":"arrow","p":[62,98,88,98],"c":"muted","w":1.8},{"t":"rect","p":[96,84,40.8,28],"c":"force2","r":2,"parte":"e"},{"t":"text","p":[142.77422742688566,104],"s":"2.72","size":15,"c":"force2","a":"start","parte":"e"},{"t":"text","p":[34,148],"s":"z = 0","size":16,"c":"force3"},{"t":"arrow","p":[62,142,88,142],"c":"muted","w":1.8},{"t":"rect","p":[96,128,15.0,28],"c":"force3","r":2,"parte":"e"},{"t":"text","p":[117.0,148],"s":"1.00","size":15,"c":"force3","a":"start","parte":"e"},{"t":"rect","p":[262,78,99.8,36],"c":"force","r":1,"parte":"p"},{"t":"text","p":[311.89307168311166,134],"s":"0.665","size":14.5,"c":"force","parte":"p"},{"t":"rect","p":[361.8,78,36.7,36],"c":"force2","r":1,"parte":"p"},{"t":"text","p":[380.14077869533315,134],"s":"0.245","size":14.5,"c":"force2","parte":"p"},{"t":"rect","p":[398.5,78,13.5,36],"c":"force3","r":1,"parte":"p"},{"t":"text","p":[398,72],"s":"0.090","size":14.5,"c":"force3","parte":"p"},{"t":"text","p":[150,22],"s":"exponentials","size":14,"c":"muted"},{"t":"text","p":[337,22],"s":"divided by the sum","size":14,"c":"muted"},{"t":"text","p":[337,44],"s":"11.11","size":17,"c":"accent","parte":"s"},{"t":"arrow","p":[337,50,337,72],"c":"accent","w":2,"parte":"s"}]}
---
The scores $2$, $1$ and $0$ become $7.39$, $2.72$ and $1$. Divided by their sum they give the three shares.

$$z_k=b_k+w_k^{\mathsf T}x,\qquad \parte{p}{p_k}=\frac{\parte{e}{e^{z_k}}}{\parte{s}{\sum_je^{z_j}}}$$

[p] probability of the class : positive, and the $K$ probabilities add up to $1$
[e] weight : the exponential of the score; one more point multiplies the share by $e$ with respect to the others
[s] sum of the weights : over all the classes, the cake to divide
:::

The function is called **softmax**: it is a softened maximum. With two classes and a single free score it gives back the logistic. The loss is still the mean surprise $-\tfrac1n\sum_i\ln p_{y_i}(x_i)$, and the gradient has the form already seen: for class $k$ it is the mean of $(p_k-[y=k])\,x$.

For the digits there are $10\times(64+1)=650$ coefficients, with three hundred examples. We need a brake, the same as in regression.

::: legge Geometry of the decision regions
The border between two classes is the hyperplane $z_j=z_k$, and the region of every class is a convex polyhedron. If two digits $5$ are recognised, every weighted mean of their grids is.
:::

**The confusion table.** One row for every true digit, one column for every declared digit. On the diagonal the right answers. Off it, the swaps, which are hardly ever symmetric: here three $8$s are taken for $1$ and two $5$s for $9$. A single share of errors hides all this.

**Calibration.** A model is **calibrated** if, among the cases to which it gives $70\%$, it is right about $70\%$ of the time. We gather the predictions in bands of confidence, and in every band we compare the mean confidence with the share of right answers. The mean of the gaps, weighted by the cases, is the calibration error.

**The temperature.** In place of $z$ we use $z/T$, and $T$ is chosen on data kept aside, making the surprise smallest. With $T>1$ the probabilities move closer to each other, with $T<1$ further apart. The order of the classes stays, so the errors stay.

| temperature | mean confidence | surprise | calibration error | right |
|---|---|---|---|---|
| $0.5$ | $96.5\%$ | $0.202$ | $2.0\%$ | $189$ |
| $1$ | $90.6\%$ | $0.194$ | $3.9\%$ | $189$ |
| $2$ | $69.9\%$ | $0.434$ | $24.6\%$ | $189$ |

::: approfondimento Boltzmann distribution and softmax
In statistical physics a system at temperature $T$ occupies a state of energy $E$ with probability proportional to $e^{-E/k_BT}$: it is Boltzmann's law. With $z=-E$ and units in which $k_B=1$, the formula is identical to today's. At high temperature all the states become equally probable, at a temperature near zero only the one of lowest energy remains. The name *softmax* arrived around $1990$ with John Bridle, who was looking for a way of reading the outputs of a neural network as probabilities.
:::

## The proofs {#dimostrazione}

**The gradient.** For a case of class $y$ the loss is $\ell=-z_y+\ln\sum_je^{z_j}$. Differentiating with respect to $z_k$ we get

$$-[y=k]+\frac{e^{z_k}}{\sum_je^{z_j}}=p_k-[y=k],$$

and with $\tfrac{\partial z_k}{\partial w_k}=x$ the formula follows. $\square$

**Two classes.** With $K=2$ we have $p_1=\tfrac{e^{z_1}}{e^{z_0}+e^{z_1}}=\sigma(z_1-z_0)$: what counts is the difference of the scores, which is still a weighted sum of the measurements. $\square$

**The convex regions.** Class $k$ wins where $z_k-z_j\ge0$ for every $j$. Every condition is a half-space, and the intersection of half-spaces is convex. $\square$

**The best temperature.** Let $\beta=\tfrac1T$. The mean surprise is $\tfrac1n\sum_i\big[-\beta z_{y_i}+\ln\sum_je^{\beta z_j}\big]$, convex in $\beta$, with derivative $\tfrac1n\sum_i\big[\sum_jp_jz_j-z_{y_i}\big]$. At the minimum the score the model expects is equal, on average, to that of the true class. $\square$

## Worked examples {#esempi}

::: esempio Softmax of three scores
The scores of three classes are $2$, $1$, $0$. What probabilities do they give? And with $T=2$, and with $T=0.5$?

**Temperature one.** $e^2+e+1\approx 11.11$: $0.665$, $0.245$, $0.090$.

**Temperature two.** $e+e^{0.5}+1\approx 5.37$: $0.506$, $0.307$, $0.186$.

**Temperature one half.** $e^4+e^2+1\approx 62.99$: $0.867$, $0.117$, $0.016$.

**The reading.** The order is always the same. What changes is how far the first leaves the others behind.
:::

::: esempio Data from different writers
The laboratory's five hundred digits come from a collection written by thirteen people, mixed between learning and testing. Does $94.5\%$ hold for anyone's handwriting?

**The part of chance.** With two hundred cases the standard error is $\sqrt{\tfrac{0.945\cdot0.055}{200}}\approx 1.6\%$.

**The part of people.** Every hand appears in both groups: the model has already seen how that person writes a $7$. For a new hand we expect less.

**The reading.** Those who collected the data knew it, and kept the people apart: thirty for learning and thirteen others for testing.
:::

::: esempio Calibration check
A model gives $40$ cases a mean confidence of $95\%$ and gets $36$ right; it gives another $60$ one of $65\%$ and gets $42$ right. What is the calibration error?

**The bands.** $\tfrac{36}{40}=90\%$, a gap of $5$ points. $\tfrac{42}{60}=70\%$, a gap of $5$ points.

**The mean.** $0.4\cdot5+0.6\cdot5=5$ points.

**The reading.** On average the confidence is $77\%$ and the right answers are $78\%$: looking only at the means the model seems perfect.
:::

```python Three classes, a thousand steps
from math import exp, log
from random import Random

chance = Random(2)
centres = [(0, 0), (3, 0), (1.5, 2.2)]
def cloud(n):
    return [((chance.gauss(a, 1), chance.gauss(b, 1), 1), k)
            for k, (a, b) in enumerate(centres) for _ in range(n)]

def shares(W, x):
    z = [sum(w * v for w, v in zip(r, x)) for r in W]
    e = [exp(v - max(z)) for v in z]
    return [v / sum(e) for v in e]

data, new = cloud(60), cloud(200)
W = [[0.0] * 3 for _ in range(3)]
for step in range(1001):
    P = [shares(W, x) for x, _ in data]
    if step in (0, 10, 100, 1000):
        s = -sum(log(p[k]) for p, (_, k) in zip(P, data)) / len(data)
        print(f"{step:4} {s:.4f}")
    for k in range(3):
        for j in range(3):
            g = sum((p[k] - (c == k)) * x[j] for p, (x, c) in zip(P, data))
            W[k][j] -= 0.5 * g / len(data)
T = [[0] * 3 for _ in range(3)]
for x, c in new:
    p = shares(W, x)
    T[c][p.index(max(p))] += 1
for row in T:
    print(row)
>>> uscita
   0 1.0986
  10 0.5071
 100 0.3607
1000 0.3542
[167, 13, 20]
[11, 174, 15]
[10, 17, 173]
```

At step zero all the shares are one third, and the surprise is $\ln3\approx 1.0986$: it is the starting point of any model with three balanced classes.

## Common mistakes {#errori}

::: errore Normalised outputs read as probabilities
Ten positive numbers that add up to one have the form of probabilities. Whether they really are is checked on the data, with calibration. A large network, trained for a long time, is often too sure of itself.
:::

::: errore Out-of-distribution inputs and model confidence
In front of a letter, the digit model may declare “$7$, at $98\%$”. The shares compare the ten classes with each other. None of them means “none of the ten”.
:::

::: errore Numerical overflow in the softmax
With scores around $1000$, $e^{1000}$ exceeds every representable number. We first subtract the maximum: the probabilities stay the same, and the largest exponent becomes zero.
:::

## Exercises {#esercizi}

::: esercizio Probabilities from logarithmic scores [base]
The scores are $0$, $\ln2$, $\ln5$. Find the three probabilities and the surprise if the true class is the second.
>>> soluzione
**The shares.** $1$, $2$, $5$ out of $8$: $0.125$, $0.25$, $0.625$.
---
**The surprise.** $-\ln0.25\approx 1.39$.
:::

::: esercizio Recall and precision by class [base]
True rows, declared columns: cat $(40,8,2)$, fox $(5,30,5)$, wolf $(0,4,6)$. Find the share of right answers, the recall of every class and the precision of “wolf”.
>>> soluzione
**In all.** $\tfrac{40+30+6}{100}=76\%$. **Recalls.** $\tfrac{40}{50}=80\%$, $\tfrac{30}{40}=75\%$, $\tfrac6{10}=60\%$.
---
**The precision of “wolf”.** $\tfrac6{2+5+6}\approx 46\%$: more than half the wolves announced are something else.
:::

::: esercizio Non-uniqueness of the weights [medio]
Show that adding the same vector to all the stencils $w_k$ leaves the probabilities the same. How many coefficients are really enough for $K$ classes and $p$ measurements? What does the brake do, in this case?
>>> soluzione
**The calculation.** Every score grows by the same amount $c=v^{\mathsf T}x$, and $\tfrac{e^{z_k+c}}{\sum e^{z_j+c}}=\tfrac{e^{z_k}}{\sum e^{z_j}}$.
---
**How many.** We can set one stencil to zero: $(K-1)(p+1)$ coefficients are enough, $585$ for the digits.
---
**The brake** chooses, among the infinitely many equivalent solutions, the one with the smallest coefficients: the sum of the stencils is zero.
:::

::: esercizio One-versus-all classifiers [medio]
Three separate logistics answer “is it a cat?” $0.6$, “is it a fox?” $0.5$, “is it a wolf?” $0.1$. What is wrong if we read them as a distribution? What answer do you give? When are three separate questions the right choice?
>>> soluzione
**The sum** is $1.2$. Every model was fitted on its own, and none knew about the others.
---
**The answer.** The highest score: cat. To have shares we can divide by the sum, or fit the three classes together.
---
**Separate** ones are fine when the labels can hold together, such as “there is a tree” and “there is a house” in the same photo.
:::

::: esercizio Temperature for an always correct model [avanzato]
On the choosing data a model always puts the true class first. Which temperature makes the surprise smallest? And if it gets one case in a thousand wrong? What does it teach about how to calibrate?
>>> soluzione
**Always right.** The derivative with respect to $\beta$ is the mean of $\sum_jp_jz_j-z_y$. If $z_y$ is always the maximum, every term is negative: it pays to take $\beta\to\infty$, that is $T\to0$. The declared confidence goes to $100\%$.
---
**One error in a thousand.** For that case $z_y$ is below the maximum, and with large $\beta$ its term tends to $\max z-z_y>0$, while the others go to zero: there is a minimum with $T>0$.
---
**The lesson.** Calibrating on the data learned from, where the model is almost always right, pushes towards excessive confidence. The temperature is chosen on new cases.
:::

## Did you get it? {#domande}

::: domanda Meaning of calibration
A well-calibrated model declares $60\%$ for a hundred different cases. How many does it get wrong, roughly?
( ) It depends on the number of classes. | The promise concerns the declared answer, however the other shares are divided.
(x) Forty. | It is what calibration promises: it is right six times out of ten.
( ) None: $60\%$ is enough to win over the other classes. | Winning over the other classes decides the answer, and the answer may be wrong.
:::

::: domanda Effects of temperature on errors and confidence
A model has too many errors and declares confidences that are too high. What can we correct with the temperature?
( ) The errors. | For those we need other measurements, other data or another model.
(x) The confidences. | The order of the scores stays, and the answers with it.
( ) Both. | Dividing all the scores by the same number leaves ahead whoever was ahead.
:::

::: domanda Addition of a residual class
You add to the digit model an eleventh class, “other”, with examples of letters. In front of a drawing of a cat are you safe?
( ) Yes, provided the confidence is high. | Far from the examples a linear model is often even more confident.
( ) Yes: everything foreign ends up in “other”. | “Other” has learned letters, and a cat may fall anywhere.
(x) No: the model knows only the strangers it has seen. | It helps with letters. For the rest we need a check of how much the case resembles the data.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With many classes we give each one a score, and softmax turns it into shares that add up to one.
- The confusion table says which classes are confused, and in which direction.
- A model is calibrated if the confidence it declares matches the frequency with which it is right.
- The temperature corrects the confidence and leaves the answers the same.
:::

**Data**: E. Alpaydin, C. Kaynak, *Optical Recognition of Handwritten Digits*, UCI Machine Learning Repository, CC BY 4.0 licence.

**Before this lesson**: [Logistic regression](unit:classificazione-2); [Data leakage and distribution shift](unit:impostazione-e-validazione-4).

**After this lesson**: [Decision trees](unit:alberi-ed-ensemble-1); [Principal components and eigenvectors](unit:analisi-delle-componenti-principali-2).

**Further reading**: T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, chapter 4; C. Guo and others, “On Calibration of Modern Neural Networks”, *ICML*, 2017.
