---
unit: variabili-continue-2
titolo: Exponential and normal distributions
sottotitolo: Why two curves, one for waits and one for sums, turn up everywhere
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Residual lifetime of two bulbs
A new light bulb lasts a thousand hours on average. An identical one has already been on for a thousand hours and still works. Which of the two will last longer? And if there were two cars instead of the bulbs?
:::

The answer depends on how objects fail. A car wears out, and after ten years it is closer to the end. A component that breaks only because of a sudden surge ignores its own age. The two situations have different distributions, and learning to tell them apart avoids expensive mistakes. This lesson presents the two most widely used continuous distributions: that of waits without memory and that of errors that add up.

## The idea in words {#idea}

::: idea Two shapes, two stories
The **exponential** tells of a wait in which every instant offers the same small chance: it starts high and always falls, because to get far we must have escaped all the previous occasions. The **normal** tells of a sum of many small independent contributions: values near the mean are reached in a great many ways, those far away in few, and a bell comes out.
:::

Think of someone fishing and of someone shooting with a bow. The wait for the fish starts afresh every minute. The arrow receives a thousand tiny pushes, from the wind, the hand, the wood, and almost always lands near the point aimed at.

The analogy has two limits.

- The expert angler learns, and a lake empties. The exponential holds as long as the chance per minute stays the same.
- If a single push dominates the others, for example a gust, the bell disappears. The normal requires many contributions, none of them decisive.

## The guided experiment {#esperimento}

::: previsione Survival beyond the mean lifetime
For a bulb with an exponential lifetime of mean a thousand hours, how likely is one that has been on for a thousand hours to last another thousand?
( ) Almost zero: it has already reached the mean.
( ) Half the probability of a new one.
(x) The same as a new one, about $37\%$.
( ) $50\%$.
>>> esito
$P(T>1000)=e^{-1}\approx 0.368$, and the exponential has no memory: $P(T>2000\mid T>1000)=\tfrac{e^{-2}}{e^{-1}}=e^{-1}$. For a car, which ages, this distribution would be wrong.
:::

::: laboratorio leggi
{"legge":"esponenziale","m":10,"intervallo":[0,10],"scelte":["esponenziale","normale"]}
---
The mean is $10$. Read the probability of being below the mean: is it one half? Then switch to the normal with mean $0$ and standard deviation $1$, and measure the areas between $-1$ and $1$, between $-2$ and $2$, between $-3$ and $3$.
:::

Below the mean fall $63.2\%$ of the exponential waits: many short waits and a few very long ones. One half is reached at $6.93$, that is the mean multiplied by $\ln 2$. For the normal the three areas are $68.3\%$, $95.4\%$ and $99.7\%$, and they stay the same for any mean and any standard deviation, provided we count in standard deviations. These three numbers are used from memory in all the sciences.

## The formalism {#formalismo}

::: definizione Exponential distribution
$T$ is exponential with rate $\lambda>0$ if $f(t)=\lambda e^{-\lambda t}$ for $t\ge 0$. Then $P(T>t)=e^{-\lambda t}$, $E(T)=\tfrac1\lambda$ and $\operatorname{Var}(T)=\tfrac1{\lambda^2}$.
:::

The rate is the mean number of events per unit of time. If the arrivals in an hour follow a Poisson distribution with mean $\lambda$, the time between one arrival and the next is exponential with the same $\lambda$: they are two ways of looking at the same phenomenon.

::: definizione Normal distribution
$X$ is normal with mean $\mu$ and standard deviation $\sigma$ if $f(x)=\dfrac1{\sigma\sqrt{2\pi}}\,e^{-\frac12\left(\frac{x-\mu}{\sigma}\right)^2}$. With $\mu=0$ and $\sigma=1$ it is called **standard**, and its cumulative function is denoted by $\Phi$.
:::

::: lettura Counting in standard deviations
{"w":430,"h":256,"items":[{"t":"poly","pts":[[28.4,196],[28.4,195.1],[34.2,194.7],[40.0,194.3],[45.8,193.7],[51.6,192.9],[57.4,191.9],[63.2,190.7],[69.0,189.2],[74.8,187.3],[80.6,185.0],[86.4,182.2],[92.2,178.8],[98.0,174.9],[103.8,170.4],[109.6,165.2],[115.4,159.3],[121.2,152.7],[127.0,145.5],[132.8,137.6],[138.6,129.2],[144.4,120.3],[150.2,111.0],[156.0,101.6],[161.8,92.2],[167.6,83.0],[173.4,74.2],[179.2,66.0],[185.0,58.7],[190.8,52.4],[196.6,47.3],[202.4,43.5],[208.2,41.2],[214.0,40.4],[219.8,41.2],[225.6,43.5],[231.4,47.3],[237.2,52.4],[243.0,58.7],[248.8,66.0],[254.6,74.2],[260.4,83.0],[266.2,92.2],[272.0,101.6],[277.8,111.0],[283.6,120.3],[289.4,129.2],[295.2,137.6],[301.0,145.5],[306.8,152.7],[306.8,152.7],[306.8,196]],"close":true,"fill":true,"c":"body"},{"t":"poly","pts":[[28.4,195.1],[34.2,194.7],[40.0,194.3],[45.8,193.7],[51.6,192.9],[57.4,191.9],[63.2,190.7],[69.0,189.2],[74.8,187.3],[80.6,185.0],[86.4,182.2],[92.2,178.8],[98.0,174.9],[103.8,170.4],[109.6,165.2],[115.4,159.3],[121.2,152.7],[127.0,145.5],[132.8,137.6],[138.6,129.2],[144.4,120.3],[150.2,111.0],[156.0,101.6],[161.8,92.2],[167.6,83.0],[173.4,74.2],[179.2,66.0],[185.0,58.7],[190.8,52.4],[196.6,47.3],[202.4,43.5],[208.2,41.2],[214.0,40.4],[219.8,41.2],[225.6,43.5],[231.4,47.3],[237.2,52.4],[243.0,58.7],[248.8,66.0],[254.6,74.2],[260.4,83.0],[266.2,92.2],[272.0,101.6],[277.8,111.0],[283.6,120.3],[289.4,129.2],[295.2,137.6],[301.0,145.5],[306.8,152.7],[312.6,159.3],[318.4,165.2],[324.2,170.4],[330.0,174.9],[335.8,178.8],[341.6,182.2],[347.4,185.0],[353.2,187.3],[359.0,189.2],[364.8,190.7],[370.6,191.9],[376.4,192.9],[382.2,193.7],[388.0,194.3],[393.8,194.7],[399.6,195.1]],"c":"ax","w":2.6},{"t":"line","p":[22,196,408,196],"c":"muted","w":1.6},{"t":"line","p":[214,196,214,40.4],"c":"force","w":2.4,"dash":true,"parte":"m"},{"t":"text","p":[214,216],"s":"μ","size":18,"i":true,"c":"force","parte":"m"},{"t":"arrow","p":[214,101.6,272,101.6],"c":"force2","w":3,"parte":"s"},{"t":"text","p":[243.0,92.6],"s":"σ","size":18,"i":true,"c":"force2","parte":"s"},{"t":"line","p":[306.8,196,306.8,152.7],"c":"force3","w":2.6,"parte":"z"},{"t":"text","p":[306.8,216],"s":"x","size":18,"i":true,"c":"force3","parte":"z"},{"t":"arrow","p":[214,232,306.8,232],"c":"force3","w":3,"parte":"z"},{"t":"text","p":[260.4,250],"s":"z · σ","size":16,"i":true,"c":"force3","parte":"z"}]}
---
$$P(X\le x)=\Phi(z),\qquad \parte{z}{z}=\frac{x-\parte{m}{\mu}}{\parte{s}{\sigma}}$$

[m] $\mu$ : the mean, where the bell is highest
[s] $\sigma$ : the standard deviation, the distance between the mean and the point where the curve changes its bend
[z] $z$ : how many standard deviations separate $x$ from the mean
:::

The integral of $e^{-x^2/2}$ has no formula in terms of elementary functions. This is why we standardise and read $\Phi$ from a table or with a program.

| $z$ | $0$ | $1$ | $1.28$ | $1.645$ | $1.96$ | $2.33$ | $3$ |
|---|---|---|---|---|---|---|---|
| $\Phi(z)$ | $0.5$ | $0.841$ | $0.900$ | $0.950$ | $0.975$ | $0.990$ | $0.9987$ |

The values of $\Phi$ for negative $z$ follow from symmetry: $\Phi(-z)=1-\Phi(z)$. This table answers almost all practical questions, read in both directions: from a value to its probability, and from a probability to the value that marks it off.

::: legge Sums of normals
If $X$ and $Y$ are normal and independent, $X+Y$ is normal, with mean $\mu_X+\mu_Y$ and variance $\sigma_X^2+\sigma_Y^2$. Also $aX+b$ is normal, with mean $a\mu_X+b$ and standard deviation $|a|\sigma_X$.
:::

::: approfondimento History of the normal distribution
The bell appeared in 1733 in a pamphlet by Abraham de Moivre, who was approximating the probabilities of many coin tosses. Gauss found it again in 1809 while looking for the law of errors for which the arithmetic mean is the best estimate, and used it to follow the asteroid Ceres. The $\pi$ in the constant is surprising, because there is no circle in sight. The circle appears when two independent errors are considered together: the density of a pair $(x,y)$ depends only on $x^2+y^2$, hence on the distance from the centre, and the level curves are circles. The constant is calculated in just this way, by moving to polar coordinates.
:::

## The proofs {#dimostrazione}

**The exponential has no memory.** $P(T>s+t\mid T>s)=\dfrac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}=P(T>t)$. $\square$

**Its mean.** By parts, $\int_0^\infty t\,\lambda e^{-\lambda t}dt=\left[-t\,e^{-\lambda t}\right]_0^\infty+\int_0^\infty e^{-\lambda t}dt=0+\tfrac1\lambda$. $\square$

**Poisson and exponential.** The first arrival comes after $t$ when in a time $t$ there are zero arrivals. Their number is Poisson with mean $\lambda t$, hence $P(T>t)=e^{-\lambda t}$. $\square$

**The constant of the normal.** Let $I=\int_{-\infty}^\infty e^{-x^2/2}dx$. Then $I^2=\iint e^{-(x^2+y^2)/2}dx\,dy=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2/2}\,r\,dr\,d\theta=2\pi\left[-e^{-r^2/2}\right]_0^\infty=2\pi$, and $I=\sqrt{2\pi}$. $\square$

## Worked examples {#esempi}

::: esempio Interval between two requests
A server receives thirty requests a minute on average. How likely is it that more than five seconds pass without requests?

**The rate.** $\lambda=0.5$ per second, mean wait two seconds.

**The probability.** $e^{-0.5\cdot 5}=e^{-2.5}\approx 0.082$.

**The reading.** A silence of five seconds happens one wait in twelve. One of thirty seconds would have probability $e^{-15}\approx 3\cdot 10^{-7}$, and signals a fault.
:::

::: esempio Fraction of parts within tolerance
The diameter of a pin is normal with mean $10$ mm and standard deviation $0.02$ mm. It is accepted between $9.95$ and $10.05$. How many are rejected?

**In standard deviations.** $z=\tfrac{0.05}{0.02}=2.5$ on both sides.

**The area.** $\Phi(2.5)\approx 0.9938$: outside remain $2\cdot 0.0062=0.0124$.

**If the machine drifts.** With mean $10.02$ the two limits are at $1.5$ and $3.5$ standard deviations, and the rejects rise to about $6.7\%$: drifting by one standard deviation multiplies them by five.
:::

::: esempio Difference of two normal variables
The weight of a full box is normal with mean $500$ g and standard deviation $6$; that of the empty box is normal with mean $50$ g and standard deviation $2.5$, independent of the contents. What is the weight $S$ of the contents alone, knowing that full equals empty plus contents?

**The mean.** $500-50=450$ g.

**The variance.** From the sum: $36=6.25+\sigma_S^2$, hence $\sigma_S=\sqrt{29.75}\approx 5.5$ g.

**The caution.** The full weight and the empty weight are dependent, and adding $36$ and $6.25$ would be wrong. The independence is between empty box and contents.
:::

::: esempio Departure time for a given risk
The journey to the station takes $35$ minutes on average with standard deviation $5$, and the delays come from many lights and junctions: the normal is reasonable. The train leaves at nine. What time should you leave home to miss it at most one time in a hundred?

**The threshold.** $\Phi(2.33)\approx 0.990$: we need $35+2.33\cdot 5\approx 46.7$ minutes.

**The time.** At $8{:}13$. Leaving at $8{:}25$, with exactly the mean time, you would miss the train one time in two.

**The limit of the model.** The bell ignores the accident that blocks the road for an hour. Rare catastrophes need a second hypothesis, with its own probability, to be added to the first with the rule of total probability.
:::

## Common mistakes {#errori}

::: errore Rate confused with mean
A rate of $0.5$ per second corresponds to a mean wait of $2$ seconds. Many programs ask for one, others for the other: it is best to check with an easy probability.
:::

::: errore Normal distribution applied to skewed data
Incomes, durations, file sizes have long tails on one side only. A bell fitted to those data assigns probability to negative incomes and judges impossible values that are seen every day.
:::

::: errore Standardisation by the variance
$z=\tfrac{x-\mu}{\sigma}$ uses the standard deviation. If the problem gives a variance of $25$, we divide by $5$.
:::

## Exercises {#esercizi}

::: esercizio Exponential service time [base]
The service time at a till is exponential with mean $4$ minutes. How likely is it to exceed $8$ minutes? And to be below one minute?
>>> soluzione
**Beyond eight.** $e^{-8/4}=e^{-2}\approx 0.135$.
---
**Below one.** $1-e^{-1/4}\approx 0.221$.
:::

::: esercizio Percentages of a normal distribution [base]
The heights in a group are normal with mean $175$ cm and standard deviation $7$ cm. How many people exceed $189$ cm? How many are between $168$ and $182$?
>>> soluzione
**Beyond 189.** $z=2$: half of what lies outside two standard deviations, $\tfrac{1-0.954}{2}\approx 2.3\%$.
---
**Between 168 and 182.** One standard deviation on both sides: $68.3\%$.
:::

::: esercizio Median and half-life [medio]
Find the median of an exponential with rate $\lambda$. An isotope has a half-life of $5730$ years: what is the mean lifetime of one of its atoms?
>>> soluzione
**The median.** $e^{-\lambda t}=\tfrac12$ gives $t=\tfrac{\ln 2}{\lambda}$.
---
**The mean lifetime.** $\tfrac1\lambda=\tfrac{5730}{0.693}\approx 8270$ years.
---
**The reading.** This is carbon $14$. The mean exceeds the median because some atoms last a very long time.
:::

::: esercizio Score corresponding to a percentile [medio]
A test has normal scores with mean $60$ and standard deviation $12$. We want to reward the best $10\%$. From what score?
>>> soluzione
**From the table.** $\Phi(1.28)\approx 0.900$.
---
**The score.** $60+1.28\cdot 12\approx 75.4$.
:::

::: esercizio Inflection points of the normal density [avanzato]
Prove that the standard normal density has inflection points at $z=\pm 1$, and that for $z>0$ the tail satisfies $1-\Phi(z)<\tfrac1z\,\varphi(z)$, where $\varphi$ is the density. Compare with the true value for $z=3$.
>>> soluzione
**The inflections.** $\varphi'(z)=-z\varphi(z)$ and $\varphi''(z)=(z^2-1)\varphi(z)$, which changes sign at $z=\pm1$.
---
**The tail.** For $t>z$ we have $1<\tfrac tz$, hence $\int_z^\infty\varphi(t)dt<\tfrac1z\int_z^\infty t\varphi(t)dt=\tfrac1z\varphi(z)$.
---
**The comparison.** $\varphi(3)\approx 0.00443$ and the bound is $0.00148$; the true value is $0.00135$.
---
**The reading.** The tail dies out faster than any exponential. At six standard deviations one billionth remains.
:::

## Did you get it? {#domande}

::: domanda Choice between exponential and normal distribution
Which of these quantities is best described by an exponential?
( ) The age at which a car breaks down. | Wear makes failure more likely with age, and memory matters.
(x) The time between two radioactive decays. | Atoms ignore how much time has passed.
( ) The sum of the errors of a hundred measurements. | A sum of many contributions leads to the normal.
:::

::: domanda Comparison of standardised scores
In an exam with mean $24$ and standard deviation $2$ you scored $27$; in one with mean $20$ and standard deviation $4$ you scored $25$. Where did you do better compared with the others?
(x) In the first: $z=1.5$ against $1.25$. | What counts is the distance from the mean in standard deviations.
( ) In the second, because you are five points above the mean. | Five points are a lot where marks are close together, less where they are spread out.
( ) It is the same: both are above the mean. | The distances in standard deviations are different.
:::

::: domanda Fraction below the mean
What part of the exponential waits is shorter than the mean?
( ) Half. | This holds for symmetric distributions, such as the normal.
( ) It depends on the mean. | The ratio to the mean is the same for every rate.
(x) About $63\%$. | $1-e^{-1}\approx 0.632$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Exponential: waits without memory, with $P(T>t)=e^{-\lambda t}$ and mean $\tfrac1\lambda$.
- Normal: sum of many small contributions, determined by mean and standard deviation.
- $68\%$, $95\%$, $99.7\%$ within one, two, three standard deviations.
- We standardise: $z=\tfrac{x-\mu}\sigma$ makes different quantities comparable.
:::

**Before this lesson**: [Probability density](unit:variabili-continue-1).

**After this lesson**: [Transformation and generation of variables](unit:variabili-continue-3).

**Further reading**: J. K. Blitzstein and J. Hwang, *Introduction to Probability*, chapter 5; S. M. Stigler, *The History of Statistics*, on the birth of the normal curve.
