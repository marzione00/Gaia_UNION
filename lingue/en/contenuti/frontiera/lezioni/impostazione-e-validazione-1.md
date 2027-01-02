---
unit: impostazione-e-validazione-1
titolo: Generalisation and overfitting
sottotitolo: How to recognise a machine that has learned
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Memorisation and generalisation
Two students prepare on the same fifty solved exercises. At the check, on the same fifty, the first gets them all right and the second gets six wrong. Which of the two would you choose to solve exercise fifty-one?
:::

With these data alone it is impossible to say. The first may have understood everything, or may have learned the solutions by heart. To find out we need an exercise that neither has seen. A machine that learns from data must be judged in the same way, and its memory is far better than a student's.

## The idea in words {#idea}

::: idea Three piles of exercises
Before starting, the data are divided into three piles. On the first the machine **learns**. With the second we **choose** among different machines, as with the tests during the year. The third stays in a sealed envelope and is opened only once, at the end: it is the **exam**.
:::

The machine here is a recipe: it receives examples and returns a rule. The rule takes a new case and gives an answer: a number, a category, a probability. The whole chapter studies a single question: how much will the rule err on the cases to come?

The analogy with school has two limits.

- A student notices that they have only memorised. The machine gives no signal, and its score on the data seen is excellent.
- At school the exam exercises resemble those in the book because a teacher writes them. In the world future cases may come from a different place, and no sealed envelope protects against that.

## The guided experiment {#esperimento}

::: previsione Error and flexibility of the model
Twelve points follow a wave, with a little noise. To them we fit a polynomial of degree $0$, then $1$, $2$, up to $11$. What happens to the errors on the twelve points seen and on two hundred new points?
( ) Both fall, ever more slowly.
(x) The first falls to zero, the second falls and then rises.
( ) They fall together and then rise together.
( ) The first falls, the second stays constant.
>>> esito
With twelve coefficients the curve passes through all twelve points, noise included. Between one point and the next it thrashes about, and on the new points it errs thousands of times more than the best one.
:::

::: laboratorio validazione
{"vista":"gradi","scelte":[{"nome":"wave","curva":"onda","n":12,"rumore":0.25,"seme":2},{"nome":"hump","curva":"gobba","n":12,"rumore":0.15,"seme":4},{"nome":"step","curva":"gradino","n":20,"rumore":0.2,"seme":3}],"grado":1}
---
Raise the degree one step at a time and watch the two lines at the bottom. Then, with the degree at $9$, increase the points from $12$ to $60$: what does the thrashing curve do?
:::

With twelve points degree $3$ errs least of all on the new points: $0.10$ on average, against $1.09$ for degree $9$. With sixty points degree $9$ drops to $0.07$, almost level with degree $3$. The right amount of freedom depends on how many data we have: many points hold even a flexible curve still.

## The formalism {#formalismo}

The examples are pairs $(x_i,y_i)$, drawn one by one, with no link between them, from the same population $P$. A **rule** $f$ gives the answer $f(x)$. A **loss** $L(y,f(x))$ says how much an error costs: $(y-f(x))^2$ for numbers; $1$ if the category is wrong and $0$ if it is right, for classifications.

::: lettura True risk and seen risk
{"w":420,"h":234,"items":[{"t":"line","p":[44,44.0,400,44.0],"c":"muted","w":1},{"t":"text","p":[36,49.0],"s":"1","size":13.5,"c":"muted","a":"end"},{"t":"line","p":[44,106.0,400,106.0],"c":"muted","w":1},{"t":"text","p":[36,111.0],"s":"0.1","size":13.5,"c":"muted","a":"end"},{"t":"line","p":[44,168.0,400,168.0],"c":"muted","w":1},{"t":"text","p":[36,173.0],"s":"0.01","size":13.5,"c":"muted","a":"end"},{"t":"poly","pts":[[44,52.8],[82,76.5],[120,76.5],[158,120.4],[196,121.9],[234,134.9],[272,138.4],[310,148.0],[348,182.2],[386,187.2]],"c":"force","w":2.6,"parte":"s"},{"t":"circle","p":[44,52.8,4.5],"c":"force","parte":"s"},{"t":"circle","p":[82,76.5,4.5],"c":"force","parte":"s"},{"t":"circle","p":[120,76.5,4.5],"c":"force","parte":"s"},{"t":"circle","p":[158,120.4,4.5],"c":"force","parte":"s"},{"t":"circle","p":[196,121.9,4.5],"c":"force","parte":"s"},{"t":"circle","p":[234,134.9,4.5],"c":"force","parte":"s"},{"t":"circle","p":[272,138.4,4.5],"c":"force","parte":"s"},{"t":"circle","p":[310,148.0,4.5],"c":"force","parte":"s"},{"t":"circle","p":[348,182.2,4.5],"c":"force","parte":"s"},{"t":"circle","p":[386,187.2,4.5],"c":"force","parte":"s"},{"t":"poly","pts":[[44,58.2],[82,77.7],[120,77.8],[158,105.5],[196,103.5],[234,95.1],[272,87.7],[310,79.4],[348,57.4],[386,41.7]],"c":"force2","w":2.6,"parte":"v"},{"t":"circle","p":[44,58.2,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[82,77.7,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[120,77.8,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[158,105.5,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[196,103.5,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[234,95.1,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[272,87.7,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[310,79.4,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[348,57.4,4.5],"c":"force2","parte":"v"},{"t":"circle","p":[386,41.7,4.5],"c":"force2","parte":"v"},{"t":"text","p":[44,206],"s":"0","size":13.5,"c":"muted"},{"t":"text","p":[82,206],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[120,206],"s":"2","size":13.5,"c":"muted"},{"t":"text","p":[158,206],"s":"3","size":13.5,"c":"muted"},{"t":"text","p":[196,206],"s":"4","size":13.5,"c":"muted"},{"t":"text","p":[234,206],"s":"5","size":13.5,"c":"muted"},{"t":"text","p":[272,206],"s":"6","size":13.5,"c":"muted"},{"t":"text","p":[310,206],"s":"7","size":13.5,"c":"muted"},{"t":"text","p":[348,206],"s":"8","size":13.5,"c":"muted"},{"t":"text","p":[386,206],"s":"9","size":13.5,"c":"muted"},{"t":"text","p":[222,226],"s":"degree of the polynomial","size":14,"c":"muted"},{"t":"text","p":[340,36],"s":"new points","size":15.5,"c":"force2","a":"end","parte":"v"},{"t":"text","p":[234,158],"s":"points seen","size":15.5,"c":"force","parte":"s"}]}
---
The twelve points of the wave, degree by degree. At every horizontal line, going down, the error becomes ten times smaller. The new points estimate the true risk.

$$R(f)=\parte{v}{E_P\,[L(y,f(x))]}\qquad \hat R(f)=\parte{s}{\frac1n\sum_{i=1}^nL(y_i,f(x_i))}$$

[v] true risk : the average error over all possible cases, the one that matters and that nobody can calculate
[s] seen risk : the average error over the $n$ examples available
:::

Choosing the rule with the smallest seen risk seems natural. It is also what least squares do. The trouble is that the rule chosen and the yardstick that measures it are made with the same numbers.

::: legge Estimate of the risk on new data
If $f$ was chosen without looking at the $m$ examples in the sealed envelope, its seen risk on them has mean $R(f)$ and variance $\tfrac{\operatorname{Var}(L)}m$. For a classification with a share of errors $e$, the standard error of the measurement is $\sqrt{\tfrac{e(1-e)}m}$.
:::

The gap between the two risks is called **overfitting** when the rule does much better on the data seen than on new ones. If it does badly on both, the rule is too rigid: **underfitting**.

| On the data seen | On new data | What is happening | What to try |
|---|---|---|---|
| badly | badly | rule too rigid | more freedom, better columns |
| well | badly | noise learned by heart | less freedom, more data |
| well | well | the rule works, on this population | try it elsewhere |
| badly | well | usually chance, or a mistake in the calculations | check everything again |

**The price of choosing.** The second pile wears out too. Whoever tries a hundred rules and keeps the best on the choosing pile receives too generous a score: luck won as well. This is why the third pile is opened only once.

::: legge Uniform bound over a finite set of rules
If we compare $M$ rules decided in advance, with losses between $0$ and $1$, on $n$ examples, then with probability at least $1-\delta$ for all of them together $R(f)\le\hat R(f)+\sqrt{\tfrac{\ln(M/\delta)}{2n}}$.
:::

The number of rules enters through a logarithm: trying a hundred instead of one, with a thousand examples and $\delta=0.05$, widens the margin from $0.039$ to $0.062$. The number of examples enters through a root in the denominator: halving the margin takes four times as many.

::: approfondimento Vapnik, Chervonenkis and learning theory
At the end of the nineteen-sixties Vladimir Vapnik and Alexey Chervonenkis asked when the seen risk approaches the true one even if the rules to choose from are infinitely many. The answer is a measure of flexibility: the largest number of points that the family of rules manages to divide in every possible way. The lines of the plane divide three points in every way, never four. If that number is finite, with enough data the two risks come close, whatever the population. Today's neural networks have an enormous flexibility and work all the same: understanding why is still an open question.
:::

## The proofs {#dimostrazione}

**The sealed envelope is honest.** The rule $f$ is fixed before opening the envelope, so the losses $L_1,\dots,L_m$ are independent variables with the same law and mean $R(f)$. The mean of $m$ independent copies has the same mean and variance divided by $m$. For a loss worth $0$ or $1$ the variance is $e(1-e)$. $\square$

**Why on the data seen the measure is generous.** Let $\hat f$ be the rule with the smallest seen risk in a family, and $f^*$ the one with the smallest true risk. Then $\hat R(\hat f)\le\hat R(f^*)$, and taking means $E[\hat R(\hat f)]\le R(f^*)\le E[R(\hat f)]$. On average the seen risk lies below that of the best rule, and the true one lies above. $\square$

**Many rules together.** For a single rule Hoeffding's inequality says that $P(R(f)-\hat R(f)>\varepsilon)\le e^{-2n\varepsilon^2}$. The probability that it happens for at least one of the $M$ rules is at most the sum, $M\,e^{-2n\varepsilon^2}$. Setting it equal to $\delta$ we find $\varepsilon=\sqrt{\tfrac{\ln(M/\delta)}{2n}}$. $\square$

## Worked examples {#esempi}

::: esempio Comparison of two rules on four points
The examples are $(0,1)$, $(1,2)$, $(2,2)$, $(3,4)$. One rule is the least-squares line, the other is the cubic that passes through all four. How much do they err on the data seen, and what do they predict for $x=4$?

**The line.** $f(x)=0.9+0.9\,x$, with mean squared error $0.175$. It predicts $4.5$.

**The cubic.** Zero error on the data seen. It predicts $11$ for $x=4$ and $26$ for $x=5$.

**The reading.** The zero error only says that four coefficients are enough to chase four numbers. If the fifth point were $(4,5)$, the line would be off by $0.5$ and the cubic by $6$.
:::

::: esempio Uncertainty of an estimated error
A rule gets $12$ cases wrong out of $100$ set aside. What is its true risk? And if the cases were $1000$, with $120$ errors?

**With a hundred cases.** The standard error is $\sqrt{\tfrac{0.12\cdot0.88}{100}}\approx 0.032$: the risk lies roughly between $6\%$ and $18\%$.

**With a thousand.** $\sqrt{\tfrac{0.12\cdot0.88}{1000}}\approx 0.010$: between $10\%$ and $14\%$.

**The reading.** Two rules with $12$ and $14$ errors out of a hundred cannot be told apart. Advantages this small call for much larger envelopes.
:::

::: esempio Rule of pure memory
A rule keeps the list of the examples. If the case is in the list it gives the answer written there, otherwise it always answers “no”. The cases with answer “yes” are $30\%$. What is its risk?

**On the data seen.** Zero.

**On new cases.** It gets every “yes” wrong: $30\%$, as much as a rule that ignores the case and always says “no”.

**The reading.** Every comparison starts from here. A risk of $28\%$ looks fair until we discover that always saying “no” gives $30\%$.
:::

```python Three piles and two rules
from math import pi, sin
from random import Random

chance = Random(7)

def measure(n):
    x = [chance.random() for _ in range(n)]
    return [(v, sin(2 * pi * v) + chance.gauss(0, 0.3)) for v in x]

def neighbours(examples, k):
    def rule(x):
        chosen = sorted(examples, key=lambda e: abs(e[0] - x))[:k]
        return sum(y for _, y in chosen) / k
    return rule

def risk(f, data):
    return sum((y - f(x)) ** 2 for x, y in data) / len(data)

learn, choose, exam = measure(60), measure(200), measure(200)
scores = {}
for k in (1, 3, 7, 15, 40):
    f = neighbours(learn, k)
    scores[k] = risk(f, choose)
    print(k, f"{risk(f, learn):.3f}", f"{scores[k]:.3f}")
best = min(scores, key=scores.get)
print("chosen", best)
print("exam", f"{risk(neighbours(learn, best), exam):.3f}")
>>> uscita
1 0.000 0.160
3 0.087 0.127
7 0.103 0.103
15 0.144 0.128
40 0.306 0.305
chosen 7
exam 0.095
```

The rule of the neighbours answers with the mean of the $k$ nearest examples. With $k=1$ every example is its own neighbour, and the error on the data seen is zero. The choice is made by looking at the second column, and the final number comes from data never used before.

## Common mistakes {#errori}

::: errore Error measured on the training data
“The model is $99\%$ accurate” is an empty sentence until we know the pile on which it was measured. On the data seen even a telephone directory reaches $100\%$.
:::

::: errore Repeated use of the test data
After a disappointing exam we change something and try again on the same envelope. At the third attempt that envelope has become a choosing pile, and its score is as generous as all the others.
:::

::: errore Ignored source population
The guarantee holds for cases drawn from the same population. A rule learned on photographs taken by day may be excellent on the envelope, also by day, and useless at night.
:::

## Exercises {#esercizi}

::: esercizio Diagnosis of overfitting and underfitting [base]
Three rules have these errors (seen, new): A $(2\%,25\%)$, B $(22\%,24\%)$, C $(9\%,11\%)$. Always saying the most frequent category gives $25\%$. What would you say of each?
>>> soluzione
**A** has learned by heart: excellent on the data seen, on the new ones it is worth as much as always saying the same thing.
---
**B** is too rigid: the two errors are close, and little better than the fixed answer.
---
**C** is the only one that has learned something that holds elsewhere too.
:::

::: esercizio Size of the test set [base]
You expect a risk close to $10\%$ and want a standard error of $0.01$. How many cases do you put in the envelope? And for $0.005$?
>>> soluzione
**The calculation.** $m=\tfrac{0.1\cdot0.9}{0.01^2}=900$.
---
**Half.** $3600$: four times as many.
:::

::: esercizio Training error of the nearest neighbour [medio]
A rule answers with the category of the nearest example. At every point there are two categories, with probabilities $0.8$ and $0.2$, and position does not matter. What is the error on the data seen, the one on new data, and that of the rule that always says the frequent category?
>>> soluzione
**On the seen.** Zero: every example finds itself.
---
**On the new.** We err when case and example have different categories: $2\cdot0.8\cdot0.2=0.32$.
---
**The comparison.** The fixed rule errs $0.20$ of the time. Following the neighbour means imitating the odd cases too.
:::

::: esercizio Selection bias among fifty rules [medio]
With two hundred choosing examples you compare $50$ rules, decided before looking at them. The best has a seen error of $0.18$. With $\delta=0.05$, how high can its true risk be? And what margin would you have with a single rule?
>>> soluzione
**Fifty.** $\sqrt{\tfrac{\ln(1000)}{400}}\approx 0.131$, so at most $0.31$.
---
**One.** $\sqrt{\tfrac{\ln(20)}{400}}\approx 0.087$, so at most $0.27$.
---
**The reading.** The formula is cautious, because it holds for any population. Its message remains: the margin grows with the number of trials, slowly, and falls with the data, slowly too.
:::

::: esercizio Optimism of the training error [avanzato]
The rule is a constant, the mean $\bar y$ of $n$ examples with variance $\sigma^2$. Find the mean of the seen risk $\tfrac1n\sum(y_i-\bar y)^2$ and that of the true risk $E(y-\bar y)^2$ on a new case. What is the difference?
>>> soluzione
**The seen.** $E\big[\sum(y_i-\bar y)^2\big]=(n-1)\sigma^2$, so on average $\sigma^2\big(1-\tfrac1n\big)$.
---
**The true.** The new case is independent of $\bar y$: the variances add up, $\sigma^2\big(1+\tfrac1n\big)$.
---
**The difference.** $\tfrac{2\sigma^2}n$. With $p$ coefficients instead of one it becomes $\tfrac{2p\,\sigma^2}n$, if the $x$ stay the same: every coefficient buys the same share of generosity.
:::

## Did you get it? {#domande}

::: domanda Function of the validation data
Why, besides the one for the exam, do we keep a pile for choosing?
(x) Because whoever was chosen with some data receives a generous score from those data. | The choice uses up the honesty of the pile; the exam must stay intact.
( ) Because two measurements are more precise than one. | Precision depends on how many cases there are, and a single larger pile would do better.
( ) Because the machine must learn twice. | On the second pile the machine only answers.
:::

::: domanda Meaning of a zero error
A rule has zero error on the thousand examples it learned from. What does this tell us about its true risk?
(x) Almost nothing, until it is tried on new cases. | It depends on how much freedom it had and how much noise there was.
( ) It is high: the rule has certainly learned the noise. | If there is no noise, a correct rule has zero error.
( ) It is zero, or very close. | A list that remembers everything has zero error and may be wrong everywhere else.
:::

::: domanda Choice between more data and more flexibility
A rule errs $30\%$ of the time on the data seen and $31\%$ on the new ones. You can collect ten times more data. Is it worth it?
( ) No, coefficients should be removed. | Removing freedom from a rule that is already too rigid makes it worse.
(x) First a freer rule is better, or more informative columns. | The limit is rigidity, and more data do not cure it.
( ) Yes, more data always improve a rule. | Here the two errors are already close: more data can remove at most that one point of distance.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- What matters is the error on future cases; the one on the data seen is on average too optimistic.
- Three piles: for learning, for choosing, for the exam. The last is opened only once.
- Too much freedom chases the noise, too little ignores the pattern: the right amount depends on the data.
- The first opponent of every rule is the fixed answer, the one that ignores the case.
:::

**Before this lesson**: [The linear model](unit:regressione-2); [Regression, calibration, uncertainty](unit:ortogonalita-e-minimi-quadrati-4).

**After this lesson**: [Bias, variance, noise](unit:impostazione-e-validazione-2).

**Further reading**: G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, chapter 2; S. Shalev-Shwartz, S. Ben-David, *Understanding Machine Learning*, chapters 2 to 6.
