---
unit: stima-4
titolo: Bayesian estimation and the Cramér-Rao bound
sottotitolo: Counting what hides and using what was already known
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Comparison of ratings with few reviews
Two shops sell the same object. The first has $3$ reviews, all positive: $100\%$. The second has $100$, of which $92$ are positive. The maximum likelihood estimate puts the first on top. Where would you buy?
:::

Almost everyone chooses the second, and the reason is instructive: three reviews are few, and even before reading them we knew that perfect shops are rare. The likelihood speaks only of the data. This lesson adds two tools: a way to bring what was known into the calculation, and a limit below which no centred estimator can go.

## The idea in words {#idea}

::: idea Starting opinions as imaginary data
What was known beforehand can be written as a small heap of data already seen. “Usually eight customers out of ten are happy” becomes ten imaginary reviews, eight positive and two negative. Then we add the real ones and calculate the share of all. With three real reviews the imaginary ones weigh; with a hundred the real ones do.
:::

It is the way a coach judges a new player. At the first match with two goals he thinks of a good day, because he knows hundreds of strikers and how much they score. After a year he looks at that player's numbers and leaves the others aside.

The analogy has two limits.

- The coach may be influenced by sympathies. In the calculation the starting opinion must be written openly, and whoever finds it wrong can change it and redo the sum.
- Imaginary data have a number. Whoever puts in a thousand has already decided the result.

## The guided experiment {#esperimento}

::: previsione Convergence of two prior distributions
Before the data, Anna considers every share between $0$ and $1$ equally plausible. Bruno is almost certain that the share is close to $\tfrac12$: his opinion is worth forty data. $7$ successes out of $10$ come out, then $70$ out of $100$. How do their estimates change?
( ) Bruno stays at $\tfrac12$: he is already certain.
( ) They coincide at once, because the data are the same.
(x) With ten data they stay apart, with a hundred they come closer.
( ) They move further and further apart.
>>> esito
With ten data Anna estimates $0.67$ and Bruno $0.54$. With a hundred $0.70$ and $0.64$. Real data accumulate, imaginary ones stay as many as they were: with enough trials all reasonable starting opinions lead to the same place. An opinion that gives probability zero to a value is the exception: no datum can move it there.
:::

::: laboratorio stime
{"vista":"aggiorna","scelte":[{"nome":"Three reviews, no idea","prima":[1,1],"successi":3,"prove":3},{"nome":"Three reviews, usually eight out of ten","prima":[8,2],"successi":3,"prove":3},{"nome":"A hundred reviews, usually eight out of ten","prima":[8,2],"successi":92,"prove":100},{"nome":"A coin, almost certain it is fair","prima":[20,20],"successi":7,"prove":10}],"massimo":100}
---
Compare the first three situations: where does the final curve fall, and how wide is it? Then, in the last, increase the trials and find how many are needed for the final curve to detach itself from the starting one.
:::

With the opinion “eight out of ten” the first shop goes down from $1$ to $0.85$ and the second passes from $0.92$ to $0.91$. The ranking has reversed, in agreement with common sense. The curve of the first is also much wider: it is the shop of which less is known.

## The formalism {#formalismo}

::: definizione Prior and posterior distributions
The **prior** law $\pi(\theta)$ describes what was believed about $\theta$ before the data. The **posterior** law is $\pi(\theta\mid x)\propto L(\theta)\,\pi(\theta)$: likelihood times starting opinion, divided by the constant that makes the area equal to one.
:::

For a share the **beta** law is convenient, $\pi(\theta)\propto\theta^{a-1}(1-\theta)^{b-1}$, with mean $\tfrac a{a+b}$. After $k$ successes in $n$ trials

$$\text{Beta}(a,b)\ \longrightarrow\ \text{Beta}(a+k,\ b+n-k).$$

Updating an opinion is an addition. The new mean is a middle way between the old one and the observed share:

$$\frac{a+k}{a+b+n}=\frac{w}{w+n}\cdot\frac aw+\frac n{w+n}\cdot\frac kn,\qquad w=a+b.$$

::: lettura The small ones trust the mean
{"w":424,"h":190,"items":[{"t":"line","p":[30,160,414,160],"c":"muted","w":1.6},{"t":"line","p":[30,156,30,164],"c":"muted","w":1.4},{"t":"text","p":[30,180],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[110,156,110,164],"c":"muted","w":1.4},{"t":"text","p":[110,180],"s":"5","size":13.5,"c":"muted"},{"t":"line","p":[190,156,190,164],"c":"muted","w":1.4},{"t":"text","p":[190,180],"s":"10","size":13.5,"c":"muted"},{"t":"line","p":[270,156,270,164],"c":"muted","w":1.4},{"t":"text","p":[270,180],"s":"15","size":13.5,"c":"muted"},{"t":"line","p":[350,156,350,164],"c":"muted","w":1.4},{"t":"text","p":[350,180],"s":"20","size":13.5,"c":"muted"},{"t":"line","p":[190,22,190,160],"c":"force3","w":2.2,"dash":true,"parte":"m"},{"t":"text","p":[198,20],"s":"overall mean","size":15,"c":"force3","a":"start","parte":"m"},{"t":"circle","p":[382,56,6.5],"c":"force","parte":"p"},{"t":"arrow","p":[374,56,254,56],"c":"force","w":2.8,"parte":"p"},{"t":"text","p":[386,42],"s":"500 people","size":14.5,"c":"force","a":"end","parte":"p"},{"t":"circle","p":[62,90,6.5],"c":"force","parte":"p"},{"t":"arrow","p":[70,90,146.8,90],"c":"force","w":2.8,"parte":"p"},{"t":"text","p":[54,114],"s":"500 people","size":14.5,"c":"force","a":"start","parte":"p"},{"t":"circle","p":[254,124,6.5],"c":"force2","parte":"g"},{"t":"circle","vuoto":true,"p":[241.6,124,6.5],"c":"force2","parte":"g"},{"t":"text","p":[268,129],"s":"10,000 people","size":14.5,"c":"force2","a":"start","parte":"g"}]}
---
$$\frac{\parte{m}{10\cdot 1000}+\parte{p}{22\cdot 500}}{1000+500}=14\qquad\frac{\parte{m}{10\cdot 1000}+\parte{g}{14\cdot 10\,000}}{1000+10\,000}\approx 13.6$$

[m] $w=1000$ : the starting opinion, ten cases per thousand, is worth a thousand imaginary inhabitants
[p] $n=500$ : in small towns the observed rate fluctuates a lot, and the estimate moves two thirds of the way towards the mean
[g] $n=10\,000$ : in the large town the data speak for themselves
:::

This movement is called **shrinkage**. Each estimate becomes slightly biased, and overall the error decreases. Maps of disease rates, product rankings and many methods of machine learning use it every day.

::: legge Cramér and Rao bound
For every centred estimator $\hat\theta$, under regularity conditions, $\operatorname{Var}(\hat\theta)\ge\dfrac1{I(\theta)}$, where $I$ is the Fisher information of all the data.
:::

The theorem closes a search. For a share $\tfrac1I=\tfrac{p(1-p)}n$, which is the variance of $\tfrac kn$: no centred recipe, however ingenious, can do better than the simple frequency. Whoever wants to go below must accept a bias, that is information coming from outside.

::: approfondimento Fisher-Rao metric
The shares $0.50$ and $0.60$ differ by $0.10$, like $0.01$ and $0.11$. Telling the first two apart, however, requires many more tosses. Fisher information suggests a distance that takes this into account: we travel the stretch between the two values counting each step in units of the local error. For a share the distance is $2\,|\arcsin\sqrt{p_1}-\arcsin\sqrt{p_2}|$, that is $0.20$ in the first case and $0.48$ in the second. In the $1945$ article in which he proved the bound, the Indian statistician C. R. Rao also proposed this idea: probability laws form a curved surface, and information is its metre. Today that field is called information geometry.
:::

## The proofs {#dimostrazione}

**The update.** $L(\theta)\,\pi(\theta)\propto\theta^k(1-\theta)^{n-k}\cdot\theta^{a-1}(1-\theta)^{b-1}=\theta^{a+k-1}(1-\theta)^{b+n-k-1}$: the form is that of a beta with the new parameters, and the area one fixes the constant. $\square$

**The Cramér and Rao bound.** Let $U=\ell'(\theta)$ be the score, with $E(U)=0$ and $\operatorname{Var}(U)=I$. Since $\hat\theta$ is centred, $\int\hat\theta(x)\,f(x;\theta)\,dx=\theta$. Differentiating with respect to $\theta$ and using $f'=fU$ we have $E(\hat\theta\,U)=1$, that is $\operatorname{Cov}(\hat\theta,U)=1$. The correlation between two variables is at most one in absolute value, so

$$1=\operatorname{Cov}(\hat\theta,U)^2\le\operatorname{Var}(\hat\theta)\cdot I(\theta).\qquad\square$$

Equality holds when $\hat\theta-\theta$ is proportional to the score, as for the mean of normal data and for the frequency of a share. The serial numbers of the first lesson escape the theorem: there the range of possible values depends on $N$, differentiation under the integral is forbidden, and the error falls like $\tfrac1n$.

## Worked examples {#esempi}

::: esempio Capture-recapture method
$100$ fish are caught, marked and released. A week later $60$ are caught, and $12$ bear the mark. How many fish does the lake have, and with what error?

**The idea.** The share of marked fish in the second net, $\tfrac{12}{60}$, mimics that of the lake, $\tfrac{100}N$. So $\hat N=\tfrac{100\cdot 60}{12}=500$.

**The error.** The $12$ recaptured fish decide. The relative error is about $\sqrt{\tfrac{1}{12}\cdot\tfrac{48}{60}}\approx 0.26$, that is $130$ fish.

**The conditions.** Nobody enters or leaves the lake, the marks last, the marked ones mix and let themselves be caught as much as the others.
:::

::: esempio Estimate with zero observed events
A new drone has flown $20$ times without accidents. The observed frequency is zero. What probability of accident can be put in a quotation?

**With a flat opinion.** $\text{Beta}(1,1)$ becomes $\text{Beta}(1,21)$, with mean $\tfrac1{22}\approx 0.045$. It is Laplace's rule of succession: one imaginary success and one imaginary failure.

**With experience.** If a hundred similar models have had on average one accident every two hundred flights, $\text{Beta}(1,199)$ becomes $\text{Beta}(1,219)$, mean $0.0045$. Twenty flights have added little to what was known, and the result depends on the opinion chosen: it must be declared.
:::

The program creates four hundred towns of five hundred inhabitants with different true rates, and compares two estimates: the observed rate and the one shrunk towards the mean.

```python Shrinkage put to the test
import random
from math import sqrt

random.seed(5)
n, towns = 500, 400
raw = shrunk = 0.0
better = 0
for _ in range(towns):
    true = random.betavariate(10, 990)
    cases = sum(random.random() < true for _ in range(n))
    a = cases / n - true
    b = (10 + cases) / (1000 + n) - true
    raw += a * a
    shrunk += b * b
    better += abs(b) < abs(a)
print("error of the observed rate", f"{1000 * sqrt(raw / towns):.1f}")
print("error of the shrunk rate", f"{1000 * sqrt(shrunk / towns):.1f}")
print("towns where it is better", better)
>>> uscita
error of the observed rate 4.5
error of the shrunk rate 2.5
towns where it is better 251
```

The errors are in cases per thousand inhabitants. Shrinkage almost halves the overall error and in a minority of towns makes the estimate worse: they are those with a truly unusual rate, which is partly mistaken for chance.

## Common mistakes {#errori}

::: errore Ranking of samples of different size
At the top and at the bottom end up the smallest groups, through the effect of chance alone. Before sorting we shrink the estimates, or show for each the band of credible values.
:::

::: errore Undeclared prior distribution
A Bayesian result is worth as much as the prior it contains. We write which it is, where it comes from, and how much the result changes with a different choice.
:::

::: errore Captures with unequal probabilities
If some animals fall into the trap more willingly than others, in the second catch the marked ones abound and the population turns out too small. The independence of the two catches must be thought about before casting the net.
:::

## Exercises {#esercizi}

::: esercizio Updating of a beta distribution [base]
The starting opinion is $\text{Beta}(3,7)$. $14$ successes out of $20$ follow. Find the final law and its mean, and compare it with the two starting shares.
>>> soluzione
**The law.** $\text{Beta}(17,13)$.
---
**The mean.** $\tfrac{17}{30}\approx 0.57$, between $0.3$ and $0.7$, closer to the second because twenty trials weigh twice as much as ten imaginary data.
:::

::: esercizio Estimate of the errors missed by two proofreaders [base]
Two proofreaders read the same book without talking to each other. The first finds $40$ errors, the second $30$, and $24$ are in common. How many errors does the book have? How many remain to be found?
>>> soluzione
**The total.** The second found again $24$ of the $40$ errors “marked” by the first: he sees about $60\%$ of the errors. $\hat N=\tfrac{40\cdot 30}{24}=50$.
---
**The missing ones.** $40+30-24=46$ have been seen. About $4$ errors remain.
:::

::: esercizio Independence of the order of the data [medio]
Start from $\text{Beta}(a,b)$. First come $k_1$ successes out of $n_1$, then $k_2$ out of $n_2$. Show that the result is equal to that obtained with all the data together or in reverse order. Which property of the likelihood guarantees it in general?
>>> soluzione
**The calculation.** After the first group $\text{Beta}(a+k_1,b+n_1-k_1)$, after the second $\text{Beta}(a+k_1+k_2,\ b+n_1+n_2-k_1-k_2)$. The expression is symmetric in the two groups.
---
**The property.** For independent data the total likelihood is the product of the two, and the product is commutative: $L_1L_2\,\pi=L_2L_1\,\pi$. Today's final opinion is tomorrow's starting one.
:::

::: esercizio Cramér-Rao bound for the Poisson distribution [medio]
For $n$ Poisson counts with mean $\lambda$ calculate the Fisher information and check that the sample mean reaches the Cramér and Rao bound.
>>> soluzione
**The curve.** $\ell(\lambda)=-n\lambda+\sum_ix_i\ln\lambda+c$, with $c$ independent of $\lambda$.
---
**The information.** $\ell''=-\tfrac{\sum x_i}{\lambda^2}$, with mean $-\tfrac{n\lambda}{\lambda^2}$: $I=\tfrac n\lambda$.
---
**The comparison.** $\operatorname{Var}(\bar X)=\tfrac\lambda n=\tfrac1I$. Equality: among the centred estimators the mean cannot be beaten.
:::

::: esercizio Optimal shrinkage [avanzato]
A datum $x$ has mean $\theta$ and variance $\sigma^2$. The parameter $\theta$ is in turn drawn from a law with mean $m$ and variance $\tau^2$. Among the estimates $cx+(1-c)m$ find the $c$ that minimises $E\big((cx+(1-c)m-\theta)^2\big)$. What is the error obtained compared with that of $x$?
>>> soluzione
**The decomposition.** $cx+(1-c)m-\theta=c(x-\theta)-(1-c)(\theta-m)$. The two pieces have zero covariance.
---
**The error.** $c^2\sigma^2+(1-c)^2\tau^2$.
---
**The minimum.** $c=\tfrac{\tau^2}{\sigma^2+\tau^2}$: the more the cases really differ from one another, the more the datum is trusted.
---
**The gain.** The squared error becomes $\tfrac{\sigma^2\tau^2}{\sigma^2+\tau^2}=c\,\sigma^2$, always smaller than $\sigma^2$.
:::

## Did you get it? {#domande}

::: domanda Crude rates and population
In the map of the raw rates of a rare disease the highest values are almost all in mountain towns with a few hundred inhabitants. The lowest values too. What do you suspect?
( ) That mountain doctors get diagnoses wrong. | Possible, and superfluous: chance is enough.
( ) That altitude makes people ill. | It would explain the high values and leave the low ones a mystery.
(x) That small towns fluctuate more by chance. | With a few hundred inhabitants one or two extra cases change the whole rate.
:::

::: domanda Biased estimators and the Cramér-Rao bound
A colleague has found an estimator with squared error smaller than $\tfrac1{I(\theta)}$. Is it possible?
( ) No: the theorem forbids it. | The theorem concerns centred estimators.
( ) Yes, with enough data. | With more data the error and the bound go down together.
(x) Yes, if the estimator is biased. | Shrinkage does it, when the mean towards which it pushes is close to the truth.
:::

::: domanda Loss of the marks
In the lake a third of the marks came off before the second catch. The estimate of $N$ turns out
( ) too small. | It would happen if the marked ones let themselves be caught more than the others.
(x) too large. | Fewer marked fish are found, and $\tfrac{100\cdot 60}m$ grows when $m$ decreases.
( ) the same, because the loss is random. | It is random and always in the same direction: it removes marked fish, and never adds any.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A prior law can be read as a group of data already seen; the update is a sum.
- With few data it pays to shrink towards the overall mean: we pay a bias and gain in error.
- No centred estimator goes below $\tfrac1I$.
- To count a hidden population we compare two independent catches.
:::

**Before this lesson**: [Maximum likelihood estimation](unit:stima-3); [Trees, tables, likelihood ratios](unit:probabilita-e-teorema-di-bayes-3).

**After this lesson**: [Meaning of a confidence interval](unit:intervalli-di-confidenza-1).

**Further reading**: B. Efron and C. Morris, “Stein's Paradox in Statistics”, *Scientific American*, 1977; C. R. Rao, “Information and the Accuracy Attainable in the Estimation of Statistical Parameters”, *Bulletin of the Calcutta Mathematical Society*, 1945.
