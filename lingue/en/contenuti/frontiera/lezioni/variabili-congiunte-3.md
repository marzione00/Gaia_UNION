---
unit: variabili-congiunte-3
titolo: Sums, prediction, conditional mean
sottotitolo: Three tools for calculating when there is more than one variable
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Sum of a random number of addends
Forty customers a day enter a shop on average, sometimes twenty-five and sometimes fifty-five. Each spends fifteen euros on average, with large differences. How much will be taken tomorrow, and with what uncertainty?
:::

Chance acts twice, on the number of customers and on what each spends. For the mean intuition is enough: forty times fifteen. For the uncertainty we need a method that separates the two sources and puts them together again. The same method calculates the wear of a bridge, the claims of an insurance company, the energy deposited by a beam of particles. The lesson collects three tools: the sum of linked variables, prediction with a straight line, the calculation in stages.

## The idea in words {#idea}

::: idea Pretending to know, then averaging
When a problem depends on two uncertainties, we pretend to know one of them. With the number of customers fixed, the takings are an ordinary sum and the calculation is easy. The result depends on the number supposed. At that point we average over all the possible numbers, each with its probability.
:::

A cook preparing the shopping reasons like this. Every guest needs two potatoes, sometimes three. First they work out how many would be needed for ten, for fifteen, for twenty guests, then they ask how many will come.

The analogy has two limits.

- For the mean it is enough to chain the two calculations. For the uncertainty there are two stages, and forgetting one is the most frequent mistake.
- The cook assumes that one more guest eats like the others. If when it is crowded everyone spends less, the conditional calculation must take this into account.

## The guided experiment {#esperimento}

::: previsione Contributions to the variance of takings
The customers are Poisson with mean $40$; each purchase has mean $15$ euros and standard deviation $20$. Where does most of the variance of the takings come from?
( ) From the number of customers, almost entirely.
(x) From the different purchases, for about two thirds.
( ) Half and half, always.
( ) The two sources cancel out.
>>> esito
With $40$ fixed customers the variance would be $40\cdot 20^2=16\,000$. The variable number adds $40\cdot 15^2=9000$. In all $25\,000$: about two thirds come from the purchases, and the standard deviation is $158$ euros on mean takings of $600$.
:::

::: laboratorio congiunte
{"vista":"nuvola","rho":-0.6,"taglio":1.5}
---
Imagine that $X$ is the temperature and $Y$ the gas consumption, both in standard deviations. Move the strip from left to right: its centre runs along the green line. What is the slope of the line? And does the length of the bar change?
:::

The centre of the strip is at $-0.6\,x$: with $x=1.5$ the predicted consumption is $0.9$ standard deviations below the mean. The bar has length $0.8$ in every position, because $\sqrt{1-0.36}=0.8$. In a normal cloud the prediction is therefore a line with constant error, and five numbers are enough to describe everything: two means, two standard deviations and the correlation. Going back to the true units, the slope $-0.6$ must be multiplied by $\tfrac{\sigma_Y}{\sigma_X}$.

## The formalism {#formalismo}

::: definizione Conditional expectation
$E(Y\mid X=x)=\sum_y y\,p(y\mid x)$, or $\int y\,f(y\mid x)\,dy$. As $x$ varies it is a function; evaluated at $X$ it is a new random variable, $E(Y\mid X)$.
:::

::: legge Total expectation and variance
$E(Y)=E\big(E(Y\mid X)\big)$ and $\operatorname{Var}(Y)=E\big(\operatorname{Var}(Y\mid X)\big)+\operatorname{Var}\big(E(Y\mid X)\big)$.
:::

The first term of the variance is the mean uncertainty that remains when $X$ is known; the second is that due to $X$ being unknown.

::: lettura A sum with a random number of terms
{"w":424,"h":242,"items":[{"t":"line","p":[24,210,400,210],"c":"ax","w":1.6},{"t":"circle","p":[86.9,133.1,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[99.7,97.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[91.6,139.5,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[80.6,132.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[99.7,108.2,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[66.5,98.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[80.8,135.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[85.0,161.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[62.5,138.5,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[98.7,151.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[92.6,155.2,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[67.6,166.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[86.7,135.9,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[96.9,135.9,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[70.4,147.8,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[96.9,193.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[73.6,160.4,3.4],"c":"force2","parte":"d"},{"t":"line","p":[48,135.0,116,135.0],"c":"force","w":3.4,"parte":"f"},{"t":"text","p":[82,230],"s":"25 customers","size":14.5,"c":"muted"},{"t":"circle","p":[213.1,83.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[194.2,120.0,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[224.7,78.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[221.7,84.0,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[192.6,109.0,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[191.8,106.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[210.1,97.1,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[186.1,81.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[198.4,72.9,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[218.7,71.8,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[205.2,92.2,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[214.2,143.4,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[186.9,110.0,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[216.0,92.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[217.5,86.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[200.6,87.5,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[187.9,88.7,3.4],"c":"force2","parte":"d"},{"t":"line","p":[172,90.0,240,90.0],"c":"force","w":3.4,"parte":"f"},{"t":"text","p":[206,230],"s":"40 customers","size":14.5,"c":"muted"},{"t":"circle","p":[317.2,58.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[340.2,41.1,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[347.2,63.0,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[324.2,38.1,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[331.0,46.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[339.9,35.1,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[341.9,48.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[347.8,40.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[313.6,29.4,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[346.7,69.3,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[323.6,68.4,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[322.5,32.9,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[322.7,48.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[316.0,52.6,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[337.6,57.5,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[311.9,44.7,3.4],"c":"force2","parte":"d"},{"t":"circle","p":[349.5,24.0,3.4],"c":"force2","parte":"d"},{"t":"line","p":[296,45.0,364,45.0],"c":"force","w":3.4,"parte":"f"},{"t":"text","p":[330,230],"s":"55 customers","size":14.5,"c":"muted"},{"t":"line","p":[116,135,172,90],"c":"force","w":1.8,"dash":true,"parte":"f"},{"t":"line","p":[240,90,296,45],"c":"force","w":1.8,"dash":true,"parte":"f"},{"t":"text","p":[30,24],"s":"takings","size":14.5,"c":"muted","a":"start"}]}
---
$$\operatorname{Var}(S)=\parte{d}{E(N)\,\sigma^2}+\parte{f}{\operatorname{Var}(N)\,\mu^2}$$

[d] $E(N)\,\sigma^2$ : inside each column: purchases vary even with the customers fixed
[f] $\operatorname{Var}(N)\,\mu^2$ : between one column and another: the customers change from day to day
:::

The two formulas hold for any pair, discrete or continuous, linked in any way. The practical gain lies in the choice of the variable to fix: we take the one which, once known, makes the rest of the problem ordinary. In the shop it is the number of customers, in a queue the number of people ahead, in a game the outcome of the first move.

::: legge Line of minimum mean squared error
Among all lines, the one that minimises the mean squared error $E\big((Y-a-bX)^2\big)$ is $\hat Y=E(Y)+\rho\,\dfrac{\sigma_Y}{\sigma_X}\,(X-E(X))$, with error $\sigma_Y^2(1-\rho^2)$. If the pair is normal, it is also the best among all functions.
:::

For the distribution of the sum of two independent variables we go through all the ways of obtaining the same total: $P(X+Y=s)=\sum_xp_X(x)\,p_Y(s-x)$, and in the continuous case $f_{X+Y}(s)=\int f_X(x)\,f_Y(s-x)\,dx$. The operation is called **convolution**.

| We want | Tool |
|---|---|
| mean of a sum | linearity, with no assumptions |
| variance of a sum | variances plus twice the covariances |
| distribution of a sum | convolution, with independence |
| quantity that depends on another uncertain one | condition, then average |

::: approfondimento Convolution
The sum of two dice has a triangular profile, from two to twelve with its peak at seven: it is the convolution of two rectangles. Adding a third die the profile rounds off, with ten it is an almost perfect bell. Every convolution smooths the corners, and this is a first explanation of the normal, whose shape convolutions leave unchanged. The same operation blurs a photograph, where every point is spread over its neighbours, and makes a sound reverberate in a cathedral. In the neural networks that analyse images the weights of the convolution are learned from the data, and the name of the method has stayed the same.
:::

## The proofs {#dimostrazione}

**The variance in stages.** Let $M=E(Y\mid X)$. From the mean in stages, $E(Y^2)=E\big(E(Y^2\mid X)\big)=E\big(\operatorname{Var}(Y\mid X)+M^2\big)$. Subtracting $E(Y)^2=E(M)^2$ leaves $E\big(\operatorname{Var}(Y\mid X)\big)+E(M^2)-E(M)^2$, and the last two terms are $\operatorname{Var}(M)$. $\square$

**The random sum.** Let $S=X_1+\dots+X_N$ with terms independent of one another and of $N$, with mean $\mu$ and variance $\sigma^2$. Given $N=n$, the mean is $n\mu$ and the variance $n\sigma^2$. Hence $E(S)=E(N)\mu$ and $\operatorname{Var}(S)=E(N)\sigma^2+\operatorname{Var}(N)\mu^2$. $\square$

**The line.** With centred variables the error is $E((Y-bX)^2)=\sigma_Y^2-2b\operatorname{Cov}(X,Y)+b^2\sigma_X^2$, a parabola in $b$ with its minimum at $b=\tfrac{\operatorname{Cov}(X,Y)}{\sigma_X^2}=\rho\tfrac{\sigma_Y}{\sigma_X}$. Substituting, the minimum equals $\sigma_Y^2-\rho^2\sigma_Y^2$. $\square$

## Worked examples {#esempi}

::: esempio Mean and variance of a random sum
Customers Poisson with mean $40$, purchases with mean $15$ and standard deviation $20$. How likely are takings below $300$ euros, if the takings are roughly normal?

**The mean.** $40\cdot 15=600$.

**The variance.** $40\cdot 400+40\cdot 225=25\,000$; $\sigma\approx 158$.

**The probability.** $z=\tfrac{300-600}{158}\approx -1.90$, and $\Phi(-1.90)\approx 0.029$: one day in thirty-five.
:::

::: esempio Linear prediction of weight
In a group height has mean $175$ cm and standard deviation $7$; weight has mean $72$ kg and standard deviation $10$; the correlation is $0.5$. What weight is predicted for a person of $189$ cm?

**The slope.** $0.5\cdot\tfrac{10}7\approx 0.714$ kg per centimetre.

**The prediction.** $72+0.714\cdot 14=82$ kg, with standard deviation $10\sqrt{0.75}\approx 8.7$ kg.

**In reverse.** For a person of $82$ kg we predict $175+0.5\cdot 0.7\cdot 10=178.5$ cm. The two lines are different, because they answer different questions.
:::

::: esempio Density of the sum of two uniforms
$X$ and $Y$ are uniform between $0$ and $1$, independent. Find the density of $S=X+Y$ and $P(S\le 0.5)$.

**The convolution.** For $s\le 1$, $x$ can go from $0$ to $s$: $f(s)=s$. For $s$ between $1$ and $2$, $x$ goes from $s-1$ to $1$: $f(s)=2-s$.

**The shape.** A triangle with its vertex at $1$, as for the two dice.

**The probability.** $\tfrac{0.5^2}2=0.125$, the area of the triangle under the line $x+y=0.5$ in the square.
:::

The program simulates twenty thousand days of the shop and splits the variance into the two parts.

```python The takings, simulated
import random
from math import exp

def poisson(m):
    k, p, limit = 0, random.random(), exp(-m)
    while p > limit:
        k, p = k + 1, p * random.random()
    return k

random.seed(2)
days = []
for _ in range(20_000):
    n = poisson(40)
    # every purchase: 5 euros, or 55 one time in five (mean 15, variance 400)
    days.append(sum(5 if random.random() < 0.8 else 55 for _ in range(n)))

m = sum(days) / len(days)
v = sum((x - m) ** 2 for x in days) / len(days)
print("mean", round(m, -1), " deviation", round(v ** 0.5, -1))
print("formula:", 40 * 15, round((40 * 400 + 40 * 225) ** 0.5, -1))
print("below 300 euros:", round(sum(x < 300 for x in days) / len(days), 2))
>>> uscita
mean 600.0  deviation 160.0
formula: 600 160.0
below 300 euros: 0.02
```

The mean and the standard deviation agree. Below three hundred euros the simulation finds about two days in a hundred, the bell predicted almost three: with such different purchases the distribution is slightly asymmetric, and the tail on the left is shorter.

## Common mistakes {#errori}

::: errore Number of addends treated as constant
$\operatorname{Var}(S)=E(N)\sigma^2$ forgets that $N$ varies too. In the shop it would give a standard deviation of $126$ euros instead of $158$.
:::

::: errore Inversion of the prediction line
Solving $\hat y=a+bx$ for $x$ to predict $X$ from $Y$ gives a line that is too steep. We swap the roles in the formula, and the slope becomes $\rho\tfrac{\sigma_X}{\sigma_Y}$.
:::

::: errore Sum of the densities
$f_X+f_Y$ has area two and describes something else. The density of $X+Y$ is the convolution.
:::

## Exercises {#esercizi}

::: esercizio Mean and variance of a two-stage experiment [base]
A coin is tossed: with heads three dice are thrown, with tails only one. What is the mean total score?
>>> soluzione
**The two stages.** With heads $10.5$, with tails $3.5$.
---
**The mean.** $\tfrac{10.5+3.5}2=7$, that is two dice on average times $3.5$.
:::

::: esercizio Prediction line and residual error [base]
$E(X)=10$, $\sigma_X=2$, $E(Y)=50$, $\sigma_Y=8$, $\rho=0.75$. Write the prediction line for $Y$ and the typical error. What is predicted for $X=14$?
>>> soluzione
**The line.** Slope $0.75\cdot\tfrac82=3$: $\hat Y=50+3(X-10)$.
---
**The prediction.** $62$, with error $8\sqrt{1-0.5625}\approx 5.3$.
:::

::: esercizio Monthly cost of random repairs [medio]
In a month the failures are Poisson with mean $5$. Every repair costs $200$ euros on average with standard deviation $100$. Calculate the mean and standard deviation of the monthly expense.
>>> soluzione
**The mean.** $5\cdot 200=1000$ euros.
---
**The variance.** $5\cdot 100^2+5\cdot 200^2=250\,000$.
---
**The standard deviation.** $500$ euros. Here the number of failures dominates: four fifths of the variance.
:::

::: esercizio Mean escape time from a maze [medio]
A mouse chooses at random among three doors. The first leads out after $2$ minutes; the second brings it back to the starting point after $3$; the third after $5$. Each time it chooses again at random. How long does it take on average to get out?
>>> soluzione
**Conditioning on the first choice.** $m=\tfrac13\cdot 2+\tfrac13(3+m)+\tfrac13(5+m)$.
---
**The equation.** $3m=10+2m$, hence $m=10$ minutes.
---
**The check.** On average it makes three choices, each taking $\tfrac{10}3$ minutes on average.
:::

::: esercizio Slopes of the two regression lines [avanzato]
For the same cloud the line that predicts $Y$ from $X$ has slope $b=1.2$, and the one that predicts $X$ from $Y$ has slope $b'=0.3$. Find the correlation and the ratio between the standard deviations. Can there be a cloud with $b=2$ and $b'=1$?
>>> soluzione
**The product.** $b\,b'=\rho\tfrac{\sigma_Y}{\sigma_X}\cdot\rho\tfrac{\sigma_X}{\sigma_Y}=\rho^2$: $0.36$, hence $\rho=0.6$, with the sign of the slopes.
---
**The ratio.** $\tfrac{b}{b'}=\tfrac{\sigma_Y^2}{\sigma_X^2}=4$: $\sigma_Y=2\sigma_X$.
---
**The impossible.** With $b=2$ and $b'=1$ we would have $\rho^2=2$, more than one: no cloud has these two lines.
:::

## Did you get it? {#domande}

::: domanda Decomposition of the variance
$Y$ depends on $X$. If you knew $X$ with certainty every time, which part of $\operatorname{Var}(Y)$ would remain?
( ) $\operatorname{Var}\big(E(Y\mid X)\big)$. | This is the part that disappears, because it comes from not knowing $X$.
(x) $E\big(\operatorname{Var}(Y\mid X)\big)$. | It is the variability of $Y$ inside each slice.
( ) None. | This would be so only if $Y$ were a function of $X$.
:::

::: domanda Prediction with zero correlation
If $\rho=0$, the best prediction line is:
( ) Vertical. | The slope is $\rho\tfrac{\sigma_Y}{\sigma_X}=0$.
( ) Impossible to calculate. | The formula works, and gives a constant.
(x) Horizontal, at the height of the mean of $Y$. | Without a linear link we predict the mean, with error $\sigma_Y$.
:::

::: domanda Effect of a fixed number of customers
The shop moves to appointments: the customers are exactly $40$ every day, with the same purchases. The variance of the takings:
(x) Drops from $25\,000$ to $16\,000$. | The term $\operatorname{Var}(N)\mu^2$ disappears.
( ) Goes to zero. | The purchases of the single customers go on varying.
( ) Stays the same, because the mean is the same. | The mean stays $600$; the variance also depends on regularity.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With two uncertainties: we fix the first, calculate, average.
- The total variance is that within the slices plus that between the slices.
- The prediction line has slope $\rho\tfrac{\sigma_Y}{\sigma_X}$ and error $\sigma_Y\sqrt{1-\rho^2}$.
- The distribution of a sum of independent variables is the convolution of the distributions.
:::

**Before this lesson**: [Covariance and independence](unit:variabili-congiunte-2).

**After this lesson**: [Correlation, causation, confounding](unit:variabili-congiunte-4).

**Further reading**: J. K. Blitzstein and J. Hwang, *Introduction to Probability*, chapter 9; S. Ross, *Introduction to Probability Models*, the chapter on conditioning.
