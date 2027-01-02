---
unit: teoremi-limite-2
titolo: The law of large numbers and the central limit
sottotitolo: What they state, under which assumptions, and when they are silent
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Convergence to the normal distribution
A die has six equally probable values: its graph is flat. The sum of two dice has a triangular graph, that of ten a bell. If we start from a very lopsided distribution, such as an exponential wait, the bell arrives all the same, more slowly. Why do all roads lead to the same curve?
:::

The previous lesson stated the two theorems in words. Here they become precise statements, with assumptions to check. The assumptions matter: the first requires an expected value, the second a finite variance, both observations that influence one another little. When they are missing the conclusions fall, and phenomena such as earthquakes, fortunes and file sizes show it every day.

## The idea in words {#idea}

::: idea Forgetting the details
Adding many independent variables we lose almost all the information about their shape. Asymmetries, gaps, steps mix and vanish. Of the starting distribution two numbers survive: where the centre is and how wide it is. The normal is the shape that remains when everything else has been forgotten.
:::

A river that gathers a hundred streams loses their colours. At the mouth all that counts is how much water they brought in all.

The analogy has two limits.

- If one stream is larger than all the others together, the river takes its colour. No term must dominate the sum.
- The colour vanishes in the middle before it does at the edges. The tails of the sum remember the starting distribution for a long time, and predictions about very rare events call for caution.

## The guided experiment {#esperimento}

::: previsione Shape of the mean of ten waiting times
We average ten exponential waits with mean $1$, and repeat four thousand times. What shape does the histogram of the means have?
( ) That of an exponential, narrower.
( ) A perfect bell.
(x) Almost a bell, still slightly lopsided to the right.
( ) Flat.
>>> esito
With ten terms the centre is already bell-shaped, and the right tail is slightly longer than the left. The asymmetry of a mean decreases like $\tfrac1{\sqrt n}$: with a hundred terms it is a third of that with ten.
:::

::: laboratorio campioni
{"vista":"forma","sorgente":"attesa","n":1}
---
Start with a single draw per mean: you see the starting distribution. Increase $n$ one step at a time and look at the bell drawn over it. Repeat with the rare event, which equals one in five cases out of a hundred: what $n$ is needed for a similar shape? Finally try the heavy tail.
:::

For the wait with $n=30$ the difference is barely visible. For the rare event with $n=30$ the possible means are few, $0,\tfrac1{30},\tfrac2{30},\dots$, and the column at zero collects $0.95^{30}\approx 21\%$ of the cases; we need an $n$ of a few hundred. With the heavy tail the histogram stays identical for every $n$: the mean of two hundred draws is as spread out as a single one. “Thirty observations are enough”, found in many textbooks, is a rule for distributions that are already fairly symmetric.

## The formalism {#formalismo}

::: legge Chebyshev's inequality
If $X$ has mean $\mu$ and standard deviation $\sigma$, for every $k>0$ we have $P(|X-\mu|\ge k\sigma)\le\dfrac1{k^2}$.
:::

It holds for any distribution, and pays for this generality with loose estimates: at two standard deviations it guarantees at most $25\%$, where the normal gives $4.6\%$.

::: legge Weak law of large numbers
If $X_1,X_2,\dots$ are independent with the same distribution and finite mean $\mu$, for every $\varepsilon>0$ we have $P(|\bar X_n-\mu|>\varepsilon)\to 0$ as $n\to\infty$.
:::

::: legge Central limit theorem
If moreover the variance $\sigma^2$ is finite and positive, for every $z$ we have $P\!\left(\dfrac{\bar X_n-\mu}{\sigma/\sqrt n}\le z\right)\to\Phi(z)$.
:::

::: lettura Magnifying while it narrows
{"w":400,"h":290,"items":[{"t":"line","p":[14,150,130,150],"c":"muted","w":1.4},{"t":"poly","pts":[[14.0,149.7],[16.5,149.5],[18.9,149.3],[21.3,149.0],[23.7,148.7],[26.1,148.2],[28.5,147.6],[30.9,146.9],[33.4,145.9],[35.8,144.8],[38.2,143.5],[40.6,142.0],[43.0,140.3],[45.4,138.3],[47.9,136.3],[50.3,134.1],[52.7,131.8],[55.1,129.5],[57.5,127.4],[59.9,125.3],[62.3,123.5],[64.8,122.0],[67.2,120.9],[69.6,120.2],[72.0,120.0],[74.4,120.2],[76.8,120.9],[79.2,122.0],[81.7,123.5],[84.1,125.3],[86.5,127.4],[88.9,129.5],[91.3,131.8],[93.7,134.1],[96.2,136.3],[98.6,138.3],[101.0,140.3],[103.4,142.0],[105.8,143.5],[108.2,144.8],[110.6,145.9],[113.1,146.9],[115.5,147.6],[117.9,148.2],[120.3,148.7],[122.7,149.0],[125.1,149.3],[127.5,149.5],[130.0,149.7]],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[72,170],"s":"n = 10","size":14,"c":"muted"},{"t":"line","p":[14,258,130,258],"c":"muted","w":1.4},{"t":"poly","pts":[[18.0,257.4],[20.2,257.2],[22.5,256.8],[24.8,256.3],[27.0,255.7],[29.2,254.9],[31.5,253.9],[33.8,252.6],[36.0,251.0],[38.2,249.0],[40.5,246.8],[42.8,244.1],[45.0,241.1],[47.2,237.8],[49.5,234.2],[51.8,230.4],[54.0,226.5],[56.2,222.5],[58.5,218.7],[60.8,215.2],[63.0,212.1],[65.2,209.5],[67.5,207.6],[69.8,206.4],[72.0,206.0],[74.2,206.4],[76.5,207.6],[78.8,209.5],[81.0,212.1],[83.2,215.2],[85.5,218.7],[87.8,222.5],[90.0,226.5],[92.2,230.4],[94.5,234.2],[96.8,237.8],[99.0,241.1],[101.2,244.1],[103.5,246.8],[105.8,249.0],[108.0,251.0],[110.2,252.6],[112.5,253.9],[114.8,254.9],[117.0,255.7],[119.2,256.3],[121.5,256.8],[123.8,257.2],[126.0,257.4]],"c":"accent","w":2.4,"parte":"z"},{"t":"arrow","p":[72,176,72,198],"c":"force3","w":2.6,"parte":"s"},{"t":"line","p":[142,150,258,150],"c":"muted","w":1.4},{"t":"poly","pts":[[171.0,149.3],[172.2,149.0],[173.4,148.6],[174.6,148.1],[175.8,147.4],[177.1,146.4],[178.3,145.2],[179.5,143.7],[180.7,141.9],[181.9,139.7],[183.1,137.0],[184.3,134.0],[185.5,130.5],[186.7,126.7],[187.9,122.5],[189.1,118.1],[190.3,113.6],[191.5,109.1],[192.8,104.7],[194.0,100.6],[195.2,97.1],[196.4,94.1],[197.6,91.8],[198.8,90.5],[200.0,90.0],[201.2,90.5],[202.4,91.8],[203.6,94.1],[204.8,97.1],[206.0,100.6],[207.2,104.7],[208.5,109.1],[209.7,113.6],[210.9,118.1],[212.1,122.5],[213.3,126.7],[214.5,130.5],[215.7,134.0],[216.9,137.0],[218.1,139.7],[219.3,141.9],[220.5,143.7],[221.7,145.2],[222.9,146.4],[224.2,147.4],[225.4,148.1],[226.6,148.6],[227.8,149.0],[229.0,149.3]],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[200,170],"s":"n = 40","size":14,"c":"muted"},{"t":"line","p":[142,258,258,258],"c":"muted","w":1.4},{"t":"poly","pts":[[146.0,257.4],[148.2,257.2],[150.5,256.8],[152.8,256.3],[155.0,255.7],[157.2,254.9],[159.5,253.9],[161.8,252.6],[164.0,251.0],[166.2,249.0],[168.5,246.8],[170.8,244.1],[173.0,241.1],[175.2,237.8],[177.5,234.2],[179.8,230.4],[182.0,226.5],[184.2,222.5],[186.5,218.7],[188.8,215.2],[191.0,212.1],[193.2,209.5],[195.5,207.6],[197.8,206.4],[200.0,206.0],[202.2,206.4],[204.5,207.6],[206.8,209.5],[209.0,212.1],[211.2,215.2],[213.5,218.7],[215.8,222.5],[218.0,226.5],[220.2,230.4],[222.5,234.2],[224.8,237.8],[227.0,241.1],[229.2,244.1],[231.5,246.8],[233.8,249.0],[236.0,251.0],[238.2,252.6],[240.5,253.9],[242.8,254.9],[245.0,255.7],[247.2,256.3],[249.5,256.8],[251.8,257.2],[254.0,257.4]],"c":"accent","w":2.4,"parte":"z"},{"t":"arrow","p":[200,176,200,198],"c":"force3","w":2.6,"parte":"s"},{"t":"line","p":[270,150,386,150],"c":"muted","w":1.4},{"t":"poly","pts":[[313.5,148.7],[314.1,148.1],[314.7,147.3],[315.3,146.2],[315.9,144.7],[316.5,142.8],[317.1,140.5],[317.7,137.5],[318.3,133.8],[318.9,129.3],[319.5,124.0],[320.2,118.0],[320.8,111.0],[321.4,103.4],[322.0,95.1],[322.6,86.3],[323.2,77.2],[323.8,68.2],[324.4,59.4],[325.0,51.3],[325.6,44.1],[326.2,38.1],[326.8,33.7],[327.4,30.9],[328.0,30.0],[328.6,30.9],[329.2,33.7],[329.8,38.1],[330.4,44.1],[331.0,51.3],[331.6,59.4],[332.2,68.2],[332.8,77.2],[333.4,86.3],[334.0,95.1],[334.6,103.4],[335.2,111.0],[335.8,118.0],[336.5,124.0],[337.1,129.3],[337.7,133.8],[338.3,137.5],[338.9,140.5],[339.5,142.8],[340.1,144.7],[340.7,146.2],[341.3,147.3],[341.9,148.1],[342.5,148.7]],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[328,170],"s":"n = 160","size":14,"c":"muted"},{"t":"line","p":[270,258,386,258],"c":"muted","w":1.4},{"t":"poly","pts":[[274.0,257.4],[276.2,257.2],[278.5,256.8],[280.8,256.3],[283.0,255.7],[285.2,254.9],[287.5,253.9],[289.8,252.6],[292.0,251.0],[294.2,249.0],[296.5,246.8],[298.8,244.1],[301.0,241.1],[303.2,237.8],[305.5,234.2],[307.8,230.4],[310.0,226.5],[312.2,222.5],[314.5,218.7],[316.8,215.2],[319.0,212.1],[321.2,209.5],[323.5,207.6],[325.8,206.4],[328.0,206.0],[330.2,206.4],[332.5,207.6],[334.8,209.5],[337.0,212.1],[339.2,215.2],[341.5,218.7],[343.8,222.5],[346.0,226.5],[348.2,230.4],[350.5,234.2],[352.8,237.8],[355.0,241.1],[357.2,244.1],[359.5,246.8],[361.8,249.0],[364.0,251.0],[366.2,252.6],[368.5,253.9],[370.8,254.9],[373.0,255.7],[375.2,256.3],[377.5,256.8],[379.8,257.2],[382.0,257.4]],"c":"accent","w":2.4,"parte":"z"},{"t":"arrow","p":[328,176,328,198],"c":"force3","w":2.6,"parte":"s"},{"t":"text","p":[14,18],"s":"the error of the mean","size":14,"c":"force","a":"start","parte":"d"},{"t":"text","p":[14,280],"s":"the same error, magnified by √n","size":14,"c":"accent","a":"start","parte":"z"}]}
---
$$\parte{z}{Z_n}=\frac{\parte{d}{\bar X_n-\mu}}{\parte{s}{\sigma/\sqrt n}}$$

[d] $\bar X_n-\mu$ : the error of the mean, which tends to zero
[s] $\tfrac{\sigma}{\sqrt n}$ : the lens: it becomes small at the same speed
[z] $Z_n$ : the magnified error, which always has mean $0$ and standard deviation $1$
:::

The two theorems look at the same object from different distances. The first says that the error vanishes. The second magnifies it by $\sqrt n$, just enough to keep it visible, and describes its shape.

| Assumption | If it is missing |
|---|---|
| finite mean | the sample mean jumps without settling |
| finite variance | it settles, more slowly than $\tfrac1{\sqrt n}$, and the limiting shape is different |
| independence | the common part of the errors remains |
| no dominant term | the sum resembles the largest |

The central theorem says nothing about speed. A result by Berry and Esseen makes it precise: the error of the approximation is at most proportional to $\tfrac1{\sqrt n}$, with a constant that grows with the asymmetry of the starting distribution. This is why the rare event requires much larger samples than the die.

::: approfondimento Types of convergence
“The mean tends to $\mu$” can mean different things. In the weak law we fix a large $n$ and state that a considerable gap is unlikely. The strong law says more: with probability one the whole sequence of means, followed to infinity, converges to $\mu$, like the lines of the laboratory left running for ever. The central theorem concerns only the distributions: the cumulative curves approach $\Phi$, while the values of $Z_n$ go on fluctuating without ever settling. Telling the three ways apart avoids a common mistake, that of believing that $Z_n$ “tends” to a number.
:::

## The proofs {#dimostrazione}

**Chebyshev.** Let $D=(X-\mu)^2$, which is positive and has mean $\sigma^2$. Counting only the cases in which $D\ge k^2\sigma^2$ we have $\sigma^2=E(D)\ge k^2\sigma^2\,P(D\ge k^2\sigma^2)$. Dividing, $P(|X-\mu|\ge k\sigma)\le\tfrac1{k^2}$. $\square$

**The weak law, with finite variance.** $\bar X_n$ has standard deviation $\tfrac{\sigma}{\sqrt n}$. Chebyshev with $k=\tfrac{\varepsilon\sqrt n}{\sigma}$ gives $P(|\bar X_n-\mu|\ge\varepsilon)\le\tfrac{\sigma^2}{n\varepsilon^2}\to 0$. $\square$

**The central theorem, the idea of the calculation.** Let the terms have mean $0$ and variance $1$, and $M(t)=E(e^{tX})$, which we assume finite near zero. The expansion is $M(t)=1+\tfrac{t^2}2+\dots$, with later terms of order $t^3$. For $Z_n=\tfrac{X_1+\dots+X_n}{\sqrt n}$ independence turns the sum into a product: $E(e^{tZ_n})=M\!\left(\tfrac t{\sqrt n}\right)^n=\left(1+\tfrac{t^2}{2n}+\dots\right)^n\to e^{t^2/2}$, which is the same function as that of the standard normal. The terms of order $t^3$, which contain the details of the shape, become $\tfrac{t^3}{n^{3/2}}$ and are lost. A theorem of Lévy guarantees that the convergence of these functions brings with it that of the distributions. $\square$

## Worked examples {#esempi}

::: esempio Chebyshev and normal approximation
A quantity has mean $100$ and standard deviation $10$. How likely is the mean of $25$ observations to be more than $5$ away from $100$?

**The standard deviation of the mean.** $\tfrac{10}5=2$; the threshold is at $2.5$ standard deviations.

**With Chebyshev.** At most $\tfrac1{6.25}=16\%$, for any distribution.

**With the bell.** $2\,(1-\Phi(2.5))\approx 1.2\%$, if the distribution is reasonable.

**The choice.** The first is a guarantee, the second a good estimate. For a bridge we use the first, or study the tails.
:::

::: esempio Load of a lift
A lift carries $900$ kg and twelve people. People have mean weight $70$ kg with standard deviation $12$. How likely are twelve random people to exceed the load?

**The sum.** Mean $840$, standard deviation $12\sqrt{12}\approx 41.6$.

**The bell.** $z=\tfrac{60}{41.6}\approx 1.44$, and $1-\Phi(1.44)\approx 7.5\%$.

**The assumption.** “At random” excludes the rugby team. Passengers who travel together resemble one another, and the true variance is larger.
:::

::: esempio Lognormal distribution
A capital grows or shrinks every year by a random independent factor. What shape does it have after many years?

**The logarithm.** The logarithm of the capital is the sum of the logarithms of the factors: by the central theorem it is approximately normal.

**The distribution.** The capital follows a **lognormal** distribution, asymmetric, with a long tail on the right.

**The consequence.** The mean is dragged by a few very lucky cases, and the typical capital is below the mean. This is why incomes and cities have distributions of this kind.
:::

## Common mistakes {#errori}

::: errore Normality attributed to the data
Collecting more incomes the histogram of the incomes stays asymmetric. What becomes normal is the mean of many samples.
:::

::: errore Normal approximation in the tails
The approximation is good at the centre. At five or six standard deviations the relative error can be enormous, even with large $n$.
:::

::: errore Hypotheses of the theorems not checked
A calculated mean always exists, because it is enough to add and divide. Whether it approaches something depends on the distribution.
:::

## Exercises {#esercizi}

::: esercizio Application of Chebyshev's inequality [base]
A quantity has mean $50$ and standard deviation $4$. What share of the values certainly lies between $38$ and $62$, whatever the distribution?
>>> soluzione
**The standard deviations.** $12=3\cdot 4$, hence $k=3$.
---
**The share.** Outside at most $\tfrac19$; inside at least $\tfrac89\approx 89\%$.
:::

::: esercizio Mean time of sixty-four responses [base]
The response time of a service has mean $200$ ms and standard deviation $80$ ms. How likely is the mean of $64$ requests to exceed $220$ ms?
>>> soluzione
**The standard deviation.** $\tfrac{80}8=10$ ms.
---
**The bell.** $z=2$: about $2.3\%$.
:::

::: esercizio Equality in Chebyshev's inequality [medio]
$X$ equals $-2$ and $2$ with probability $\tfrac18$ each, and $0$ otherwise. Calculate $\sigma$ and $P(|X|\ge 2\sigma)$, and compare with the inequality.
>>> soluzione
**The variance.** $\tfrac14\cdot 4=1$, $\sigma=1$.
---
**The probability.** $P(|X|\ge 2)=\tfrac14=\tfrac1{2^2}$: exact equality.
---
**The reading.** Without other assumptions the estimate is the best possible.
:::

::: esercizio Sum of bank roundings [medio]
Every transaction is rounded to the cent, with an error uniform between $-0.5$ and $0.5$ cents. After $120\,000$ transactions how likely is a total gap larger than two euros?
>>> soluzione
**The variance.** $\tfrac{120\,000}{12}=10\,000$; standard deviation $100$ cents, one euro.
---
**The bell.** Two euros are two standard deviations: about $4.6\%$, counting both signs.
---
**The comparison.** If we always rounded down the gap would be $600$ euros, with no uncertainty worth mentioning.
:::

::: esercizio Cauchy distribution [avanzato]
A lamp rotates in front of a wall at distance $1$, and flashes at an angle $\Theta$ uniform between $-\tfrac\pi2$ and $\tfrac\pi2$. The illuminated point is $X=\tan\Theta$. Find the density of $X$ and show that there is no expected value.
>>> soluzione
**The cumulative function.** $P(X\le x)=\tfrac12+\tfrac1\pi\arctan x$.
---
**The density.** $f(x)=\dfrac1{\pi(1+x^2)}$, the Cauchy distribution: it is the “heavy tail” source of the laboratory.
---
**The expected value.** $\int_0^A\tfrac{x}{\pi(1+x^2)}dx=\tfrac1{2\pi}\ln(1+A^2)$ grows without limit: $E(|X|)$ is infinite.
---
**The centre.** The point in front of the lamp is found with the median, which exists and settles very well.
:::

## Did you get it? {#domande}

::: domanda Object of the central limit theorem
The fortunes of ten thousand families are measured. What does the central limit theorem predict?
( ) The histogram of the fortunes is a bell. | The histogram reproduces the distribution of the fortunes, which is very asymmetric.
(x) The mean fortune, from one sample to another, fluctuates according to a bell. | The theorem concerns the mean, if the variance is finite.
( ) The mean fortune equals the true one. | It comes close, with an error whose shape the theorem describes.
:::

::: domanda Choice of the scale factor
Why is $\bar X_n-\mu$ divided by $\tfrac{\sigma}{\sqrt n}$?
(x) To magnify the error just enough to see its shape. | Without the division the distribution collapses onto a point.
( ) To make it smaller. | Dividing by a small number magnifies.
( ) To remove the asymmetry. | The asymmetry disappears by adding many terms, whatever the scale.
:::

::: domanda General guarantee and approximate estimate
For an unknown distribution we want a guarantee on the probability of straying beyond three standard deviations. Which number can we state?
( ) $0.3\%$. | This is the value of the normal, and the distribution is unknown.
( ) None, without knowing the distribution. | Finite mean and variance are enough for Chebyshev.
(x) At most $11\%$. | $\tfrac1{3^2}\approx 0.111$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Chebyshev: outside $k$ standard deviations at most $\tfrac1{k^2}$, for every distribution.
- Large numbers: with a finite mean, the sample mean approaches $\mu$.
- Central limit: with finite variance, the error magnified by $\sqrt n$ has a normal shape.
- The speed depends on the starting asymmetry, and the tails are the last to conform.
:::

**Before this lesson**: [Stability of the sample mean](unit:teoremi-limite-1).

**After this lesson**: [Sample size](unit:teoremi-limite-3).

**Further reading**: G. Grimmett and D. Stirzaker, *Probability and Random Processes*, chapter 5; W. Feller, *An Introduction to Probability Theory and Its Applications*, volume 1, chapters VII and X.
