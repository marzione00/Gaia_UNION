---
unit: stima-2
titolo: Bias, variance, likelihood
sottotitolo: What we can ask of an estimator, and a source from which to derive them
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Divisor of the sample variance
The variance of a sample is calculated by dividing the sum of the squared deviations by $n-1$. The deviations are $n$, and the natural division would be by $n$. Every scientific calculator has two keys, one for each. Who is right? And, more generally, when the problem is new and nobody has already chosen the formula, where do we start to build an estimator?
:::

The first question leads to the requirements of a good estimator: being centred, being little spread, approaching the truth as the data grow. The second leads to an idea that produces estimators for almost every problem, the **likelihood**.

## The idea in words {#idea}

::: idea The sample is too close to its own mean
The variance measures how far the data are from the true mean $\mu$. That one is unknown, and in its place we use the sample mean. The sample mean, however, is the point nearest to those data: the sum of squares around it is smaller than around any other point, $\mu$ included. Dividing by $n$ therefore gives a value that is a little too low, and dividing by $n-1$ raises it by exactly the right amount.
:::

::: idea Which world makes the data less surprising
For every possible value of the parameter we ask: if it were this, how probable would the data I have seen be? The value that makes them most probable is the **maximum likelihood** estimate.
:::

It is the reasoning of someone who finds a puddle on the pavement. A sprinkler, a broken pipe, rain: each explanation makes the puddle more or less probable, and we start from the one that explains it best.

The analogy has two limits.

- A spaceship leaking water would explain the puddle very well. Likelihood compares how well the data follow from a hypothesis and is silent about how plausible the hypothesis was beforehand.
- The explanations of the puddle are three. The values of a parameter are usually infinitely many, and the comparison becomes the search for the maximum of a function.

## The guided experiment {#esperimento}

::: previsione Bias of the variance with divisor $n$
From a population with variance $1$ thousands of samples of five data are drawn. For each the two variances are calculated. What are they on average, and which of the two is wrong by less overall?
( ) On average both are $1$.
( ) The one with $n-1$ is $1$ on average, and has the smaller typical error.
(x) The one with $n-1$ is $1$ on average, and the other has the smaller typical error.
( ) The one with $n$ is $1$ on average.
>>> esito
Dividing by $n-1$ the mean is $1$, dividing by $n$ it is $\tfrac45$. The typical error, however, is $0.71$ for the first and $0.60$ for the second: the biased estimate fluctuates less, and the gain exceeds the bias. The right key depends on what we want. To combine many samples we need the absence of bias; for a single sample the difference is small compared with the uncertainty.
:::

::: laboratorio stime
{"vista":"gara","scelte":[{"nome":"Variance of a bell","problema":"varianza","n":5},{"nome":"Centre of a bell","problema":"centro","forma":"campana","n":10},{"nome":"Centre, with far data","problema":"centro","forma":"code","n":10},{"nome":"Centre of a flat law","problema":"centro","forma":"piatta","n":10}],"massimo":60}
---
In the first example increase $n$: at what number of data do the two variances become indistinguishable? In the other three the true value is always $0$. Find who wins among mean, median and midpoint between the extremes, for each of the three shapes.
:::

For the same task, finding a centre of symmetry, three different estimators win. With the bell the mean wins. With one datum in ten widely spread the median wins. With a flat law, which has sharp edges, the midpoint between the extremes wins. There is no absolutely best estimator: it depends on the law of the data, and it is the likelihood that points to it.

## The formalism {#formalismo}

::: definizione Consistency and efficiency
An estimator is **consistent** if it approaches the parameter as $n$ grows: $P(|\hat\theta_n-\theta|>\varepsilon)\to 0$ for every $\varepsilon>0$. It is enough that bias and variance tend to zero. Of two centred estimators the more **efficient** is the one with smaller variance; the ratio of the variances says how many more data the other needs.
:::

::: lettura Two ways of being wrong
{"w":428,"h":196,"items":[{"t":"circle","vuoto":true,"p":[106,88,72],"c":"muted"},{"t":"circle","vuoto":true,"p":[106,88,46],"c":"muted"},{"t":"circle","vuoto":true,"p":[106,88,20],"c":"muted"},{"t":"circle","p":[140,66,5],"c":"force2","parte":"b"},{"t":"circle","p":[148,58,5],"c":"force2","parte":"b"},{"t":"circle","p":[135,55,5],"c":"force2","parte":"b"},{"t":"circle","p":[145,71,5],"c":"force2","parte":"b"},{"t":"circle","p":[153,65,5],"c":"force2","parte":"b"},{"t":"circle","p":[139,61,5],"c":"force2","parte":"b"},{"t":"arrow","p":[106,88,138.3,66.7],"c":"accent","w":2.6,"parte":"d"},{"t":"text","p":[106,184],"s":"biased, little spread","size":15,"c":"force2","parte":"b"},{"t":"circle","vuoto":true,"p":[322,88,72],"c":"muted"},{"t":"circle","vuoto":true,"p":[322,88,46],"c":"muted"},{"t":"circle","vuoto":true,"p":[322,88,20],"c":"muted"},{"t":"circle","p":[278,106,5],"c":"force","parte":"v"},{"t":"circle","p":[352,130,5],"c":"force","parte":"v"},{"t":"circle","p":[330,38,5],"c":"force","parte":"v"},{"t":"circle","p":[300,60,5],"c":"force","parte":"v"},{"t":"circle","p":[374,82,5],"c":"force","parte":"v"},{"t":"circle","p":[298,112,5],"c":"force","parte":"v"},{"t":"text","p":[322,184],"s":"centred, much spread","size":15,"c":"force","parte":"v"}]}
---
$$E\big((\hat\theta-\theta)^2\big)=\parte{d}{b^2}+\parte{v}{\operatorname{Var}(\hat\theta)}$$

[b] $\text{first target}$ : shots grouped far from the centre; more shots do not help
[d] $b$ : the distance between the mean of the shots and the centre
[v] $\text{second target}$ : shots spread around the centre; their mean improves with more shots
:::

::: definizione Likelihood
Let $x_1,\dots,x_n$ be the data, independent, with law $f(x;\theta)$. The **likelihood** is their probability, or density, read as a function of the parameter: $L(\theta)=\prod_{i=1}^nf(x_i;\theta)$. Its logarithm is $\ell(\theta)=\sum_i\ln f(x_i;\theta)$.
:::

The formula is the same as that of probability; what stays fixed changes. In $f(x;\theta)$ as a probability $\theta$ is fixed and $x$ varies, and the sum over the values of $x$ is one. In the likelihood the data are fixed and $\theta$ varies, and the area under $L$ can be anything. **Ratios** matter: $\tfrac{L(\theta_1)}{L(\theta_2)}=8$ says that the data are eight times more probable in the first world than in the second.

| Law of the data | Maximum likelihood estimate of the centre |
|---|---|
| normal, $\propto e^{-(x-\theta)^2/2\sigma^2}$ | the mean |
| double exponential, $\propto e^{-|x-\theta|/s}$ | the median |
| uniform between $\theta-a$ and $\theta+a$, with $a$ unknown | the midpoint between the extremes |

The table explains the laboratory. Choosing an estimator amounts to choosing a hypothesis about how the data are spread, even when nobody writes it down.

::: approfondimento Ronald Fisher and likelihood
In $1912$ a mathematics student, Ronald Fisher, published an article of a few pages proposing to choose the parameter that maximises the probability of the data. The idea was already circulating, in various forms, from Lambert to Gauss. In ten years Fisher turned it into a theory: in $1922$ he gave it its present name, carefully separated likelihood from probability, defined consistency, efficiency and the amount of information contained in a sample. Much of the vocabulary of this station comes from that article.
:::

## The proofs {#dimostrazione}

**Why $n-1$.** With $\mu$ the true mean, we write $x_i-\mu=(x_i-\bar x)+(\bar x-\mu)$. Adding the squares, $\sum_i(x_i-\mu)^2=\sum_i(x_i-\bar x)^2+n(\bar x-\mu)^2$. Taking expected values, the first member is $n\sigma^2$ and the last term $n\cdot\tfrac{\sigma^2}n=\sigma^2$. So

$$E\Big(\sum_i(X_i-\bar X)^2\Big)=n\sigma^2-\sigma^2=(n-1)\,\sigma^2.\qquad\square$$

**The mean is the estimate for the bell.** With $\sigma$ fixed, $\ell(\theta)=-\tfrac1{2\sigma^2}\sum_i(x_i-\theta)^2+\text{constant}$. Maximising $\ell$ amounts to minimising the sum of squares, and that minimum is $\bar x$. $\square$

**The median for the double exponential.** Here $\ell(\theta)=-\tfrac1s\sum_i|x_i-\theta|+\text{constant}$, and the sum of distances is minimal at the median. Least squares and least absolute deviations are the same idea applied to two laws. $\square$

## Worked examples {#esempi}

::: esempio Likelihood of three hypotheses
In ten tosses seven heads come up. Compare the hypotheses $p=0.5$ and $p=0.7$. How favourable must the coin be for the data to be as probable as possible?

**The likelihood.** $L(p)=p^7(1-p)^3$. The binomial coefficient is the same for every $p$ and can be omitted.

**The comparison.** $L(0.5)=0.5^{10}\approx 0.000977$; $L(0.7)\approx 0.00222$. The ratio is about $2.3$: a weak clue.

**The maximum.** $\ell'(p)=\tfrac7p-\tfrac3{1-p}=0$ for $p=0.7$, the observed share.
:::

::: esempio Efficiency of the median
For a bell the median of $n$ data has variance about $\tfrac{\pi}2\cdot\tfrac{\sigma^2}n$. How many data does the median need to equal a mean made with $100$? And if the law is the double exponential, in which the variance of the mean is $\tfrac{2s^2}n$ and that of the median about $\tfrac{s^2}n$?

**The bell.** $\tfrac\pi2\approx 1.57$: $157$ data are needed.

**The double exponential.** The ratio is reversed: the median needs only $50$.

**The reading.** Robustness has a price if the data are clean, and saves if they have tails.
:::

The program calculates the likelihood of seven successes in ten along a grid, relative to its maximum.

```python A likelihood on a grid
def L(p, successes=7, trials=10):
    return p ** successes * (1 - p) ** (trials - successes)

grid = [k / 100 for k in range(1, 100)]
best = max(grid, key=L)
print("maximum at", best)
for p in (0.1, 0.3, 0.5, 0.7, 0.9):
    r = L(p) / L(best)
    print(p, f"{r:.3f}", "#" * round(30 * r))
area = sum(L(p) for p in grid) / 100
print("area under L", f"{area:.6f}")
>>> uscita
maximum at 0.7
0.1 0.000 
0.3 0.034 #
0.5 0.439 #############
0.7 1.000 ##############################
0.9 0.215 ######
area under L 0.000758
```

The last line reminds us that $L$ does not have the meaning of a density in $p$: the area under the curve is an arbitrary number, here $\tfrac1{1320}$. To obtain probabilities on the values of $p$ we need a starting opinion, as in the fourth lesson.

## Common mistakes {#errori}

::: errore Likelihood confused with probability
“$p=0.7$ has likelihood $0.0022$, so it is improbable.” It is the probability of the data if $p=0.7$, and it serves only to compare hypotheses on the same data.
:::

::: errore Mean used for every distribution
The mean is excellent for bell-shaped data. With far values or with sharp edges other estimators are wrong two or three times less, with the same data.
:::

::: errore Bias of the standard deviation
$s^2$ is centred for $\sigma^2$, yet $s$ underestimates $\sigma$: the square root of a mean exceeds the mean of the square roots. Bias depends on the scale in which we look.
:::

## Exercises {#esercizi}

::: esercizio Variance with two divisors [base]
For the data $4,6,8$ calculate the variance dividing by $n$ and by $n-1$. If the true mean were known and equal to $5$, which formula would you use?
>>> soluzione
**With the sample mean.** $\bar x=6$, squares $4,0,4$: $\tfrac83\approx 2.67$ and $\tfrac82=4$.
---
**With the true mean.** We use the deviations from $5$ and divide by $n$: $\tfrac{1+1+9}3\approx 3.67$. The minus one compensates for the use of $\bar x$ in place of $\mu$, and here that reason is missing.
:::

::: esercizio Likelihood ratio between two urns [base]
Urn A has $3$ red balls out of $10$, urn B has $6$ out of $10$. From one of the two five balls are drawn with repetition: four red and one white. How many times more probable are the data with B than with A?
>>> soluzione
**The likelihoods.** A: $0.3^4\cdot 0.7=0.00567$. B: $0.6^4\cdot 0.4=0.05184$.
---
**The ratio.** About $9.1$ in favour of B.
:::

::: esercizio Optimal combination of two estimates [medio]
Two centred and independent estimators of $\theta$ have variances $1$ and $4$. Among the combinations $w\hat\theta_1+(1-w)\hat\theta_2$ find the one with minimum variance. What is it?
>>> soluzione
**The variance.** $V(w)=w^2+4(1-w)^2$.
---
**The minimum.** $2w-8(1-w)=0$, $w=0.8$: weights proportional to the inverse of the variances.
---
**The value.** $0.64+4\cdot 0.04=0.8$, less than the better of the two. The simple mean would give $1.25$, worse than the first alone.
:::

::: esercizio Maximum likelihood at the boundary [medio]
The data $2;\ 3.5;\ 5$ come from a uniform law between $0$ and $\theta$. Write $L(\theta)$ and find the maximum. Why does setting the derivative to zero fail here?
>>> soluzione
**The likelihood.** Each datum has density $\tfrac1\theta$ if $\theta$ is at least the datum. $L(\theta)=\theta^{-3}$ for $\theta\ge 5$ and $0$ for $\theta<5$.
---
**The maximum.** $\theta^{-3}$ decreases, so the maximum lies at the leftmost allowed point: $\hat\theta=5$, the largest of the data.
---
**The derivative.** It is $-3\theta^{-4}$, always negative: the maximum lies on an edge where $L$ jumps. It is the case of the serial numbers, and the estimate is biased downwards.
:::

::: esercizio Divisor of minimum squared error [avanzato]
For normal data $S=\sum_i(X_i-\bar X)^2$ has mean $(n-1)\sigma^2$ and variance $2(n-1)\sigma^4$. Among the estimators $\tfrac Sk$ find the divisor $k$ with minimum squared error.
>>> soluzione
**The error.** $\tfrac{2(n-1)\sigma^4}{k^2}+\left(\tfrac{n-1}k-1\right)^2\sigma^4$. With $u=\tfrac1k$ and $g=n-1$ it becomes $\sigma^4\big((2g+g^2)u^2-2gu+1\big)$.
---
**The minimum.** $u=\tfrac{g}{2g+g^2}=\tfrac1{g+2}$, that is $k=n+1$.
---
**A check.** With $n=5$: dividing by $4$ the squared error is $\tfrac24=0.5$, by $5$ it is $0.36$, by $6$ it is $\tfrac13$, in units of $\sigma^4$.
---
**The reading.** Three divisors answer three requests: $n-1$ centres, $n$ maximises the likelihood, $n+1$ is wrong by least.
:::

## Did you get it? {#domande}

::: domanda Inconsistent mean
When does the mean of a sample stop approaching the centre of the population?
( ) When $n$ is odd. | The parity of $n$ is irrelevant.
(x) When the law has no expected value, as with certain heavy tails. | Now and then a huge value moves the mean as far as it likes, even after millions of data.
( ) When the data are skewed. | It still approaches the expected value.
:::

::: domanda Interpretation of a likelihood ratio
For the same data $L(\theta_1)=3\cdot 10^{-40}$ and $L(\theta_2)=10^{-40}$. What do we conclude?
( ) Both hypotheses are almost impossible. | With many data every precise sequence has a tiny probability, even under the true hypothesis.
( ) $\theta_1$ is three times more likely to be true. | We would need to know how plausible they were before the data.
(x) The data are three times more probable with $\theta_1$ than with $\theta_2$. | It is the information that the data bring on the comparison of the two values.
:::

::: domanda Robust estimator for contaminated data
The measurements of an instrument are usually precise, and one time in ten give a very far value. Which estimator of the centre is better?
(x) The median. | The far values count only for their place in the queue.
( ) The mean, because it uses all the information. | It also uses the wrong information, with its full weight.
( ) The midpoint between the extremes. | It is decided precisely by the farthest values.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- We divide by $n-1$ because the sample mean is too close to its own data.
- Consistent: with more data it approaches the truth. Efficient: with the same data it spreads less.
- The likelihood is the probability of the data read as a function of the parameter; ratios matter.
- Mean, median and midpoint are the right estimates for three different laws.
:::

**Before this lesson**: [Estimators and mean squared error](unit:stima-1).

**After this lesson**: [Maximum likelihood estimation](unit:stima-3).

**Further reading**: R. A. Fisher, “On the Mathematical Foundations of Theoretical Statistics”, *Philosophical Transactions of the Royal Society A*, 1922; Y. Pawitan, *In All Likelihood*, chapters 1 and 2.
