---
unit: impostazione-e-validazione-3
titolo: Cross-validation
sottotitolo: Every data point learns and every data point judges, in turn
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Model choice with twenty measurements
You have twenty measurements, expensive ones, and want to choose the degree of a curve. If you set five aside, you learn from fifteen and judge with five: too little for both. Is there a way to use all twenty for learning and all twenty for judging?
:::

There is, provided no measurement does both things at the same moment. We divide the group into parts and hold as many exams as there are parts: each time one stays out and judges the others.

## The idea in words {#idea}

::: idea The round of examiners
In a class divided into five teams, in turn one writes the questions and the other four study. After five turns every team has studied four times and examined once, and the mean of the five marks uses everyone's work.
:::

The mark concerns the **recipe**, that is the method with its knobs, more than a single curve: in five turns there are five curves. Once the knob is chosen, we learn one last time from all the data.

The analogy has two limits.

- The teams study on their own. Here any two turns share most of the data, and the marks resemble one another more than separate exams would.
- A class can be divided at random without harm. Data collected over time, or taken several times from the same person, must be divided with care.

## The guided experiment {#esperimento}

::: previsione Number of folds
With twenty measurements you can make two parts of ten or twenty parts of one. What changes in the estimate of the error?
(x) With two parts we learn from only ten data, and the estimated error is usually too high.
( ) With two parts the estimate is more precise, because every exam has ten questions.
( ) With twenty parts the estimated error is zero.
( ) Nothing, because in both cases every measurement judges once.
>>> esito
Every measurement always judges only once. What changes is how many we learn from: ten in the first case, nineteen in the second. A rule learned from ten data is worse than the one we shall use in the end, learned from twenty.
:::

::: laboratorio validazione
{"vista":"pieghe","curva":"onda","n":20,"rumore":0.35,"seme":2,"k":5,"manopola":"grado","valore":3}
---
Change the part left out and watch the curve shift. Then bring the parts from $5$ to $2$: what happens to the high degrees? Finally switch to the knob of the brake.
:::

With five parts the best mark goes to degree $4$, with $0.161\pm0.037$. Degree $3$ has $0.197$: within the uncertainty they are level, and the simpler of the two is enough. On two thousand new data degree $3$ errs $0.163$ and degree $4$ errs $0.187$. This time caution was right.

## The formalism {#formalismo}

::: lettura Cross-validation
{"w":416,"h":222,"items":[{"t":"rect","p":[24,30,47,24],"c":"accent","parte":"e"},{"t":"rect","p":[76,30,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[128,30,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[180,30,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[232,30,47,24],"c":"force","parte":"f","vuoto":true},{"t":"arrow","p":[288,42,316,42],"c":"muted","w":1.8},{"t":"text","p":[334,48],"s":"E","sub":"1","size":17,"c":"accent","i":true,"parte":"e"},{"t":"rect","p":[24,62,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[76,62,47,24],"c":"accent","parte":"e"},{"t":"rect","p":[128,62,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[180,62,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[232,62,47,24],"c":"force","parte":"f","vuoto":true},{"t":"arrow","p":[288,74,316,74],"c":"muted","w":1.8},{"t":"text","p":[334,80],"s":"E","sub":"2","size":17,"c":"accent","i":true,"parte":"e"},{"t":"rect","p":[24,94,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[76,94,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[128,94,47,24],"c":"accent","parte":"e"},{"t":"rect","p":[180,94,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[232,94,47,24],"c":"force","parte":"f","vuoto":true},{"t":"arrow","p":[288,106,316,106],"c":"muted","w":1.8},{"t":"text","p":[334,112],"s":"E","sub":"3","size":17,"c":"accent","i":true,"parte":"e"},{"t":"rect","p":[24,126,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[76,126,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[128,126,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[180,126,47,24],"c":"accent","parte":"e"},{"t":"rect","p":[232,126,47,24],"c":"force","parte":"f","vuoto":true},{"t":"arrow","p":[288,138,316,138],"c":"muted","w":1.8},{"t":"text","p":[334,144],"s":"E","sub":"4","size":17,"c":"accent","i":true,"parte":"e"},{"t":"rect","p":[24,158,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[76,158,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[128,158,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[180,158,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[232,158,47,24],"c":"accent","parte":"e"},{"t":"arrow","p":[288,170,316,170],"c":"muted","w":1.8},{"t":"text","p":[334,176],"s":"E","sub":"5","size":17,"c":"accent","i":true,"parte":"e"},{"t":"line","p":[356,32,356,182],"c":"force3","w":3,"parte":"m"},{"t":"text","p":[384,104],"s":"mean","size":15.5,"c":"force3","parte":"m"},{"t":"text","p":[384,124],"s":"CV","size":16,"c":"force3","parte":"m"},{"t":"text","p":[154,18],"s":"the five parts of the data","size":14,"c":"muted"},{"t":"text","p":[154,212],"s":"filled: the part that judges","size":14.5,"c":"accent","parte":"e"}]}
---
We divide the indices into $k$ parts $I_1,\dots,I_k$ of almost equal size. Let $\hat f^{(-j)}$ be the rule learned without part $j$. The mark of the recipe is

$$\mathrm{CV}=\parte{m}{\frac1k\sum_{j=1}^k}\ \parte{e}{\frac1{|I_j|}\sum_{i\in I_j}}\,L\big(y_i,\parte{f}{\hat f^{(-j)}}(x_i)\big)$$

[f] rule of the round : learned from the empty parts of the row, without looking at the filled one
[e] mark of the round, $E_j$ : the average error on the part left out, which judges only once
[m] mean of the rounds : in the end every observation has judged, and none has judged a rule that knew it
:::

Its uncertainty is estimated by $\tfrac{s_E}{\sqrt k}$, where $s_E$ is the deviation of the $k$ marks.

That uncertainty is an indication, a slightly optimistic one: the marks use data in common, and the calculation treats them as independent.

| Parts | We learn from | Advantage | Price |
|---|---|---|---|
| $2$ | half the data | only two fits | pessimistic mark |
| $5$ or $10$ | $80\%$ or $90\%$ | good compromise, the most used | five to ten fits |
| $n$ | all but one | no chance in the division | $n$ fits, barring shortcuts |

::: legge Validation formula for linear models
With least squares, the error we would make on observation $i$ by learning from all the others is $\tfrac{e_i}{1-h_i}$, where $e_i$ is the usual residual and $h_i$ its leverage. A single fit is enough for all $n$ exams.
:::

**The rule of sobriety.** Among nearly equal marks we choose the simplest recipe whose mark lies within one uncertainty of the best. It is a healthy habit more than a theorem: the exact minimum depends on the luck of the division.

**One round inside another.** The mark of the winning recipe is generous, because it was used to choose it. If a sealed envelope is missing, we make an outer round: each time one part is left out, on the others the whole choice is made again with an inner round, and we judge on the part left out.

**Dividing with care.**

- Rare categories: every part must contain the same share of them.
- Several measurements of the same person, or the same device: they all go in the same part.
- Data in time: we learn from the past and judge on what comes after.

::: approfondimento Origin of cross-validation
The idea of leaving out part of the data is old, and until the seventies it was little practised: every round was a fit to be done by hand or on a shared computer. In $1974$ Mervyn Stone and in $1975$ Seymour Geisser, each on his own, made it a general method for choosing and judging predictions. Shortcuts like the one with leverage were born in those years, to obtain $n$ exams for the price of one.
:::

## The proofs {#dimostrazione}

**The shortcut.** Let $b_{(i)}$ be the estimate without observation $i$, and let us replace $y_i$ with $y_i^*=x_i^{\mathsf T}b_{(i)}$, that is precisely with the value predicted by the others. The estimate on these corrected data is still $b_{(i)}$: the other observations already have their minimum there, and the $i$-th adds an error equal to zero.

The fitted values are linear in the $y$, with coefficients $h_{ij}$. Changing only $y_i$ the fitted value in $i$ changes by $h_i(y_i-y_i^*)$, so $\hat y_i-y_i^*=h_i(y_i-y_i^*)$. Subtracting from $y_i-y_i^*$ we find $e_i=(1-h_i)(y_i-y_i^*)$. $\square$

**What the mark estimates.** Every $E_j$ is an honest exam for a rule learned from $n-|I_j|$ data: its mean is the average risk of the recipe with that number of data. The same holds for the mean of the $k$ marks. The resemblance between the marks changes the variance, never the mean. $\square$

## Worked examples {#esempi}

::: esempio Leave-one-out validation
For the points $(0,1)$, $(1,2)$, $(2,2)$, $(3,4)$ the line is $0.9+0.9x$, with residuals $0.1$, $0.2$, $-0.7$, $0.4$ and leverages $0.7$, $0.3$, $0.3$, $0.7$. What is the error leaving out one point at a time?

**The errors.** $\tfrac{0.1}{0.3}\approx 0.33$; $\tfrac{0.2}{0.7}\approx 0.29$; $\tfrac{-0.7}{0.7}=-1$; $\tfrac{0.4}{0.3}\approx 1.33$.

**The mean of the squares.** About $0.74$, against $0.175$ on the data seen.

**The reading.** With four points and two coefficients the line follows the data closely. The point at the end weighs more, and leaving it out is costly.
:::

::: esempio One-standard-error rule
With ten parts five recipes, from the simplest to the freest, receive $0.31$, $0.24$, $0.21$, $0.20$, $0.23$. The uncertainty of the best is $0.02$. Which one do we choose?

**The threshold.** $0.20+0.02=0.22$.

**The choice.** The simplest one below the threshold is the third, with $0.21$.

**The reading.** The advantage of the fourth is half the uncertainty: with a new division it might vanish.
:::

::: esempio Number of fits required
You want to choose among nine values of a knob with five parts, and to judge the result honestly with an outer round of five parts. How many times must the machine learn?

**The inner round.** $9\cdot5=45$ times, plus one to refit the chosen rule: $46$.

**The outer round.** $5\cdot46=230$.

**The reading.** For a line it is an instant. For a machine that takes a day to learn it is seven and a half months: there we go back to the three piles.
:::

```python Testing the shortcut
from statistics import fmean

x = [1, 2, 3, 4, 5, 6, 7, 8, 9, 14]
y = [2.1, 2.9, 4.2, 4.8, 6.1, 6.9, 8.2, 8.8, 10.1, 13.0]

def line(x, y):
    mx, my = fmean(x), fmean(y)
    b = sum((u - mx) * (v - my) for u, v in zip(x, y)) / sum((u - mx) ** 2 for u in x)
    return my - b * mx, b

a, b = line(x, y)
mx, S = fmean(x), sum((u - fmean(x)) ** 2 for u in x)
seen = long = short = 0
for i in range(len(x)):
    e = y[i] - a - b * x[i]
    h = 1 / len(x) + (x[i] - mx) ** 2 / S
    c, d = line(x[:i] + x[i + 1:], y[:i] + y[i + 1:])
    seen += e ** 2 / len(x)
    long += (y[i] - c - d * x[i]) ** 2 / len(x)
    short += (e / (1 - h)) ** 2 / len(x)
print("on the data seen", f"{seen:.4f}")
print("ten lines", f"{long:.4f}")
print("one line only", f"{short:.4f}")
>>> uscita
on the data seen 0.1803
ten lines 0.5602
one line only 0.5602
```

The two ways give the same number. The second fits a single line.

## Common mistakes {#errori}

::: errore Validation error used as the final error
The mark of the chosen recipe is the smallest of many, and part of the credit goes to luck. It must be declared as a choosing mark, and the exam is held elsewhere.
:::

::: errore Random splitting of dependent measurements
If ten beats of the same heart end up in different parts, the machine learns to recognise that heart. The mark promises a precision that vanishes with a new person.
:::

::: errore Rule from a single fold kept
When the turns are over, some people keep the rule with the best mark. That mark is good partly because the part to judge was easy. We learn again from all the data, with the chosen knob.
:::

## Exercises {#esercizi}

::: esercizio Role of the data in the folds [base]
With $60$ data and $6$ parts, how many data do we learn from at each turn? How many times does each point judge, and how many times does it help to learn?
>>> soluzione
**At each turn** we learn from $50$ data and judge with $10$.
---
**Every point** judges once and helps to learn five times.
:::

::: esercizio Mean and standard error of validation [base]
Five parts give the marks $0.20$, $0.26$, $0.18$, $0.30$, $0.21$. Calculate the mark of the recipe and its uncertainty.
>>> soluzione
**The mean.** $\tfrac{1.15}5=0.23$.
---
**The uncertainty.** The squared deviations add up to $0.0096$: $s_E=\sqrt{\tfrac{0.0096}4}\approx 0.049$, and $\tfrac{0.049}{\sqrt5}\approx 0.022$.
:::

::: esercizio Shortcut formula for the mean [medio]
The rule is the mean of the data. Find the error on $y_i$ when it is left out, as a function of the deviation $y_i-\bar y$. Check with $1$, $2$, $6$.
>>> soluzione
**The formula.** For the model with the constant alone every leverage is $\tfrac1n$, so the error is $\tfrac{n}{n-1}(y_i-\bar y)$.
---
**The check.** $\bar y=3$ and $n=3$. Without the $6$ the mean is $1.5$ and the error $4.5=\tfrac32\cdot3$.
:::

::: esercizio Validation of the nearest neighbour [medio]
In the nearest-neighbour rule every point is its own neighbour. Say what the error on the data seen is and how to obtain the $n$ exams without learning $n$ times.
>>> soluzione
**On the data seen.** Zero, unless there are two identical cases with different answers.
---
**The exams.** For every point we look for the neighbour excluding the point itself: it is the same search, with one comparison fewer.
:::

::: esercizio Datum with unit leverage [avanzato]
What happens to the shortcut if $h_i=1$? Find an example with a line and explain what it means for the exam of that point.
>>> soluzione
**The formula.** Also $e_i=0$, and the ratio $\tfrac00$ is meaningless.
---
**An example.** Four points with $x=1$ and one with $x=5$: the fifth decides the slope on its own, and the line passes through it.
---
**The meaning.** Without that point the $x$ are all equal and the slope is undetermined. The exam cannot be held: no other point speaks of what happens away from $1$.
:::

## Did you get it? {#domande}

::: domanda Object of cross-validation
The mark obtained with ten parts concerns
( ) the rule learned from all the data. | That rule has never been examined: the rules judged are ten, learned from $90\%$ of the data.
(x) the recipe: method and knob, with about that number of data. | It is what we want to know before learning one last time.
( ) the best of the ten rules. | The mark is a mean, and none of the ten is rewarded.
:::

::: domanda Validation of a time series
You have three years of daily consumption and want to predict the next day. How do you divide?
( ) We set aside all the Mondays. | The neighbouring days stay among the data seen, and Mondays may have peculiar consumption.
( ) Into ten parts at random, so each contains every season. | We would learn from the future: the day before and the day after are almost always among the data seen.
(x) We learn up to a date and judge on the following days, moving the date forward. | It is the same situation in which the rule will be used.
:::

::: domanda Instability of the choice
Making the division into five parts again, the best recipe goes from degree $4$ to degree $3$. What do we conclude?
( ) There is a mistake in the calculations. | The division is random, and a little variation is normal.
(x) The two marks are close compared with their uncertainty, and we can choose the simpler. | Repeating the division several times and taking the mean makes the comparison steadier.
( ) The data should be thrown away. | They are too few to tell those two degrees apart, and enough to rule out degree $1$ and degree $8$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In turn every part stays out and judges: all the data learn, all judge, never at the same moment.
- The mark concerns the recipe. After the choice we learn again, from all the data.
- Among nearly equal marks the simplest recipe wins.
- People, places and time decide how to divide.
:::

**Before this lesson**: [Bias, variance, noise](unit:impostazione-e-validazione-2); [Model diagnostics](unit:regressione-4).

**After this lesson**: [Data leakage and distribution shift](unit:impostazione-e-validazione-4).

**Further reading**: G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, chapter 5; M. Stone, “Cross-Validatory Choice and Assessment of Statistical Predictions”, *Journal of the Royal Statistical Society B*, 1974.
