---
unit: teoremi-limite-1
titolo: Stability of the sample mean
sottotitolo: Why a thousand people are enough to describe millions, and why halving the error costs four times as much
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Margin of error of a poll
A survey interviews a thousand people and announces that $52\%$ are in favour of a proposal, with an error of three points. The inhabitants are fifty million. How can a sample of one in fifty thousand say anything serious? And where does that three come from?
:::

The answer lies in two facts about means, among the most important in all applied mathematics. The first: averaging many independent observations, the fluctuations compensate and the result settles. The second: the way it settles is always the same, a bell, whatever the phenomenon we start from. Without these two facts measuring, surveying and simulating would be activities without guarantees.

## The idea in words {#idea}

::: idea Errors drown one another
Every observation is the truth plus a random error. Adding a hundred of them, the hundred truths grow together, while the errors go in different directions and largely cancel. What remains of the errors grows only like ten, the square root of a hundred. Dividing by a hundred, the error of the mean is one tenth of the starting one.
:::

It is the murmur of a crowd. A single voice is perfectly clear; a thousand people talking about different things produce an even sound, without words. If a thousand people sing the same note, that one is heard above everything.

The analogy has two limits.

- The crowd compensates if everyone speaks independently. If one shouts and the others repeat, the voices add up and the murmur becomes a chorus: errors common to all stay intact in the mean.
- One extremely powerful voice can cover a thousand others. If single observations can be enormous, the mean stays at the mercy of the largest.

## The guided experiment {#esperimento}

::: previsione Sample size to halve the error
With a thousand people interviewed the error is about three points. How many people are needed to get down to one and a half?
( ) $1500$.
( ) $2000$.
(x) $4000$.
( ) It depends on how many inhabitants the country has.
>>> esito
The error decreases like $\tfrac1{\sqrt n}$: to divide it by two we must multiply $n$ by four. The size of the country matters very little, as long as the sample is a small part of it.
:::

::: laboratorio campioni
{"vista":"corse","sorgente":"dado","n":100}
---
Five people each throw a die and keep the running mean. Increase $n$ and watch the five lines enter the light area. Press “Draw again” several times: how often does a line leave it? Then try the rare event source and, last, the one with the heavy tail.
:::

The light area is two standard deviations of the mean wide on each side, and narrows like $\tfrac1{\sqrt n}$: with $n=100$ the standard deviation is $0.171$, with $n=10\,000$ it is $0.0171$. The lines leave it about one time in twenty. With the heavy tail something else happens. The mean seems to settle, then a single huge value shifts it abruptly, and so on for ever: that distribution has no expected value, and the compensation fails.

## The formalism {#formalismo}

Let $X_1,X_2,\dots$ be independent observations, all with the same distribution, of mean $\mu$ and standard deviation $\sigma$. Their mean is $\bar X_n=\tfrac{X_1+\dots+X_n}n$.

::: legge Mean and standard deviation of the mean
$E(\bar X_n)=\mu$ and the standard deviation of $\bar X_n$ is $\dfrac{\sigma}{\sqrt n}$.
:::

::: legge Statements of the two theorems
**Law of large numbers**: as $n$ grows the probability that $\bar X_n$ is further from $\mu$ than a fixed amount, however small, tends to zero. **Central limit theorem**: if $\sigma$ is finite, for large $n$ $\bar X_n$ is approximately normal with mean $\mu$ and standard deviation $\tfrac{\sigma}{\sqrt n}$, whatever the starting distribution.
:::

::: lettura The three per cent of the survey
{"w":412,"h":246,"items":[{"t":"poly","pts":[[133.3,176],[133.3,158.7],[137.0,154.9],[140.6,150.7],[144.2,145.8],[147.9,140.4],[151.5,134.4],[155.1,128.0],[158.8,121.0],[162.4,113.7],[166.0,106.1],[169.7,98.4],[173.3,90.6],[176.9,83.1],[180.6,75.8],[184.2,69.1],[187.8,63.0],[191.5,57.8],[195.1,53.6],[198.7,50.5],[202.4,48.6],[206.0,48.0],[209.6,48.6],[213.3,50.5],[216.9,53.6],[220.5,57.8],[224.2,63.0],[227.8,69.1],[231.4,75.8],[235.1,83.1],[238.7,90.6],[242.3,98.4],[246.0,106.1],[249.6,113.7],[253.2,121.0],[256.9,128.0],[260.5,134.4],[264.1,140.4],[267.8,145.8],[271.4,150.7],[275.0,154.9],[278.7,158.7],[278.7,176]],"close":true,"fill":true,"c":"body"},{"t":"poly","pts":[[60.6,176.0],[64.3,175.9],[67.9,175.9],[71.5,175.9],[75.2,175.8],[78.8,175.7],[82.4,175.6],[86.1,175.4],[89.7,175.2],[93.3,175.0],[97.0,174.6],[100.6,174.1],[104.2,173.5],[107.9,172.7],[111.5,171.6],[115.2,170.4],[118.8,168.8],[122.4,166.9],[126.1,164.6],[129.7,161.9],[133.3,158.7],[137.0,154.9],[140.6,150.7],[144.2,145.8],[147.9,140.4],[151.5,134.4],[155.1,128.0],[158.8,121.0],[162.4,113.7],[166.0,106.1],[169.7,98.4],[173.3,90.6],[176.9,83.1],[180.6,75.8],[184.2,69.1],[187.8,63.0],[191.5,57.8],[195.1,53.6],[198.7,50.5],[202.4,48.6],[206.0,48.0],[209.6,48.6],[213.3,50.5],[216.9,53.6],[220.5,57.8],[224.2,63.0],[227.8,69.1],[231.4,75.8],[235.1,83.1],[238.7,90.6],[242.3,98.4],[246.0,106.1],[249.6,113.7],[253.2,121.0],[256.9,128.0],[260.5,134.4],[264.1,140.4],[267.8,145.8],[271.4,150.7],[275.0,154.9],[278.7,158.7],[282.3,161.9],[285.9,164.6],[289.6,166.9],[293.2,168.8],[296.8,170.4],[300.5,171.6],[304.1,172.7],[307.8,173.5],[311.4,174.1],[315.0,174.6],[318.7,175.0],[322.3,175.2],[325.9,175.4],[329.6,175.6],[333.2,175.7],[336.8,175.8],[340.5,175.9],[344.1,175.9],[347.7,175.9],[351.4,176.0]],"c":"ax","w":2.6},{"t":"line","p":[40,176,372,176],"c":"muted","w":1.6},{"t":"line","p":[114.0,176,114.0,182],"c":"muted","w":1.6},{"t":"text","p":[114.0,198],"s":"46%","size":13.5,"c":"muted"},{"t":"line","p":[160.0,176,160.0,182],"c":"muted","w":1.6},{"t":"text","p":[160.0,198],"s":"48%","size":13.5,"c":"muted"},{"t":"line","p":[206.0,176,206.0,182],"c":"muted","w":1.6},{"t":"text","p":[206.0,198],"s":"50%","size":13.5,"c":"muted"},{"t":"line","p":[252.0,176,252.0,182],"c":"muted","w":1.6},{"t":"text","p":[252.0,198],"s":"52%","size":13.5,"c":"muted"},{"t":"line","p":[298.0,176,298.0,182],"c":"muted","w":1.6},{"t":"text","p":[298.0,198],"s":"54%","size":13.5,"c":"muted"},{"t":"arrow","p":[206,212,278.7,212],"c":"force","w":3,"parte":"d"},{"t":"arrow","p":[206,212,133.3,212],"c":"force","w":3,"parte":"d"},{"t":"text","p":[206,234],"s":"two standard deviations each side: 3.2 points","size":14,"c":"force","parte":"d"},{"t":"text","p":[252.3,84],"s":"n = 1000","size":15,"c":"force3","a":"start","parte":"n"}]}
---
$$\text{error}\approx \parte{d}{2}\cdot\frac{\parte{s}{\sqrt{p(1-p)}}}{\parte{n}{\sqrt{n}}}=2\cdot\frac{0.5}{\sqrt{1000}}\approx 0.032$$

[d] $2$ : two standard deviations: in the bell they contain $95\%$ of the cases
[s] $\sqrt{p(1-p)}$ : the standard deviation of one yes or no answer; at most it equals $0.5$
[n] $\sqrt n$ : the square root of the number of people interviewed
:::

Every answer is a variable worth one for “in favour” and zero otherwise. Its mean is the share $p$ we are looking for, and the mean of the sample is the announced percentage. The number of inhabitants is absent from the formula: just as a spoonful of soup is enough to taste a cup or a cauldron, provided it has been stirred well.

| People interviewed | Error at two standard deviations |
|---|---|
| $100$ | $10$ points |
| $400$ | $5$ points |
| $1000$ | $3.2$ points |
| $10\,000$ | $1$ point |

For a small share, for example $5\%$, the standard deviation of one answer drops to $\sqrt{0.05\cdot 0.95}\approx 0.22$ and the absolute error is smaller. In proportion to the value sought, however, the error is larger: with a thousand people a $5\%$ is known within $1.4$ points, that is with an uncertainty of over a quarter.

::: approfondimento Gambler's fallacy
After a run of heads many people expect more tails, because “in the end the accounts must balance”. The accounts balance in the proportion, while the difference between heads and tails grows. After a hundred tosses the typical gap is ten, after ten thousand it is a hundred, after a million it is a thousand. As a percentage, however, those gaps are ten points, one point, a tenth of a point. The coin reaches one half by diluting the initial advantage in an ever larger number of tosses, without ever giving it back. John Kerrich, a prisoner in Denmark during the Second World War, tossed a coin ten thousand times to pass the time: he obtained $5067$ heads, $67$ more than half, an entirely ordinary gap.
:::

## The proofs {#dimostrazione}

**The standard deviation of the mean.** The means add: $E(\bar X_n)=\tfrac1n\cdot n\mu=\mu$. By independence the variances add, and the factor $\tfrac1n$ comes out squared: $\operatorname{Var}(\bar X_n)=\tfrac1{n^2}\cdot n\sigma^2=\tfrac{\sigma^2}n$. The square root gives $\tfrac{\sigma}{\sqrt n}$. $\square$

**Why independence is needed.** If all the observations have pairwise correlation $\rho>0$, $\operatorname{Var}(\bar X_n)=\tfrac{\sigma^2}n+\tfrac{n-1}n\rho\sigma^2$. The second term stays about $\rho\sigma^2$ for any $n$: the common part of the error survives the averaging. $\square$

## Worked examples {#esempi}

::: esempio Uncertain outcome of a poll
Out of $1000$ people $520$ are in favour. Can we say that the majority of the country is?

**The standard deviation.** If the country were exactly divided, the share would have standard deviation $\tfrac{0.5}{\sqrt{1000}}\approx 0.0158$.

**The distance.** $\tfrac{0.52-0.50}{0.0158}\approx 1.26$ standard deviations.

**The reading.** In a country split in half a result of at least $520$ happens about one time in ten. It is a clue, still a weak one. With $4000$ people and the same percentage the distance would be $2.5$ standard deviations.
:::

::: esempio Precision of the mean of a hundred weighings
A scale has a random error of standard deviation $5$ grams. How many independent weighings are needed for the mean to have standard deviation $0.5$? And if the scale were out of calibration by two grams?

**The weighings.** $\tfrac5{\sqrt n}=0.5$ gives $n=100$.

**The miscalibration.** The two grams are the same in all the weighings and stay in the mean. A thousand weighings would give, with great precision, a wrong value.

**The distinction.** Random error is reduced by repeating, systematic error by comparing with a known standard.
:::

::: esempio Risk of the casino and of the player
At roulette every euro on red returns $-0.027$ on average, with standard deviation about $1$. Compare a hundred bets with a million.

**A hundred.** Mean $-2.7$ euros, standard deviation $10$: we end up winning about two times in five.

**A million.** Mean $-27\,000$, standard deviation $1000$: twenty-seven standard deviations below zero.

**The reading.** The same game is uncertain for those who play a little and certain for those who play a lot. The house plays a lot.
:::

## Common mistakes {#errori}

::: errore Law of small numbers
In a hospital with ten births a day the days with at least seven boys are far more numerous than in one with a hundred births and at least seventy boys. Extreme percentages almost always come from small groups.
:::

::: errore Compensation expected from future outcomes
Future chance ignores past chance. The mean settles because the new observations are many, and the old ones weigh less and less.
:::

::: errore Large sample and biased selection
The formula holds if every person has the same probability of being chosen. A million voluntary answers on a website describe those who visit that site and feel like answering.
:::

## Exercises {#esercizi}

::: esercizio Sample size for a given margin [base]
How many people must be interviewed for an error of two points, at two standard deviations, in the worst case $p=\tfrac12$?
>>> soluzione
**The formula.** $2\cdot\tfrac{0.5}{\sqrt n}=0.02$.
---
**The number.** $\sqrt n=50$, $n=2500$.
:::

::: esercizio Mean of thirty-six dice [base]
Thirty-six dice are thrown. What are the mean and standard deviation of the average score? In what interval does it fall about $95\%$ of the time?
>>> soluzione
**One die.** $\mu=3.5$, $\sigma\approx 1.71$.
---
**The average.** Standard deviation $\tfrac{1.71}6\approx 0.285$.
---
**The interval.** $3.5\pm 0.57$: between $2.93$ and $4.07$.
:::

::: esercizio Variability and number of births [medio]
One hospital has $15$ births a day, another $45$. In which are days with more than $60\%$ boys more frequent? Compare the standard deviations of the shares.
>>> soluzione
**The standard deviations.** $\tfrac{0.5}{\sqrt{15}}\approx 0.129$ and $\tfrac{0.5}{\sqrt{45}}\approx 0.075$.
---
**The distance of 60%.** $0.77$ standard deviations in the small one, $1.34$ in the large one.
---
**The answer.** In the small one. The question, by Kahneman and Tversky, misleads most people who read it for the first time.
:::

::: esercizio Absolute and relative deviation [medio]
After $n$ tosses of a fair coin let $D$ be the number of heads minus that of tails. Find the standard deviation of $D$ and of $\tfrac Dn$, and calculate them for $n=10\,000$.
>>> soluzione
**One toss.** It is $+1$ or $-1$, with mean $0$ and variance $1$.
---
**The sum.** $\sigma_D=\sqrt n$, which grows; $\sigma_{D/n}=\tfrac1{\sqrt n}$, which shrinks.
---
**The numbers.** $100$ and $0.01$.
:::

::: esercizio Errors with a common component [avanzato]
A hundred observers estimate a quantity. Every error is the sum of a common part, of standard deviation $1$, and a personal one, of standard deviation $3$, all independent. What is the standard deviation of the mean? What value does it tend to with infinitely many observers?
>>> soluzione
**The mean of the errors.** The common part stays whole; the personal ones become $\tfrac{3}{\sqrt{100}}=0.3$.
---
**The sum.** $\sqrt{1^2+0.3^2}\approx 1.04$.
---
**The limit.** $1$. After about twenty observers adding more is of little use.
---
**The remedy.** It is better to look for observers who err for different reasons: diversity is worth more than number.
:::

## Did you get it? {#domande}

::: domanda Independence of the population size
The same survey of $1000$ people is made in a country of one million inhabitants and in one of a hundred million. The error:
( ) Is a hundred times larger in the second. | The population is absent from the formula: what counts is the number of people interviewed.
(x) Is practically the same. | The sample is a tiny part in both cases.
( ) Is ten times larger in the second. | The square root concerns the size of the sample.
:::

::: domanda Standard deviation with nine times the data
Nine times as many independent measurements are collected. The standard deviation of the mean:
( ) Is divided by nine. | This would happen if the errors cancelled perfectly.
( ) Stays the same. | What stays the same is the standard deviation of the single measurement.
(x) Is divided by three. | $\tfrac{\sigma}{\sqrt{9n}}=\tfrac13\cdot\tfrac{\sigma}{\sqrt n}$.
:::

::: domanda Rankings of small groups
The schools with the highest mean results in a region are almost all small. So are those with the lowest. The simplest explanation?
(x) In small schools the mean fluctuates more. | The standard deviation of the mean is $\tfrac{\sigma}{\sqrt n}$: with few pupils extremes are frequent.
( ) Small schools teach better. | This would explain the top places and leave the bottom ones without a reason.
( ) Large schools hide the data. | Their means are near the centre because they contain many pupils.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The mean of $n$ independent observations has standard deviation $\tfrac{\sigma}{\sqrt n}$.
- It settles around the expected value, with fluctuations in the shape of a bell.
- Halving the error costs four times as much data.
- Errors common to all the observations stay in the mean.
:::

**Before this lesson**: [Variance and the main discrete distributions](unit:variabili-discrete-2).

**After this lesson**: [The law of large numbers and the central limit](unit:teoremi-limite-2).

**Further reading**: D. Spiegelhalter, *The Art of Statistics*; L. Mlodinow, *The Drunkard's Walk*.
