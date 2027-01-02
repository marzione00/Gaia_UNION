---
unit: variabili-continue-3
titolo: Transformation and generation of variables
sottotitolo: How a density changes when the variable changes, and how to obtain any distribution from one random number
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Generation of variables with a given distribution
A computer produces random numbers uniform between zero and one, and nothing else. A traffic simulator needs exponential waits, a video game normal heights, a physicist directions in space. How are they obtained from that single source?
:::

The way is to transform: we apply a function to the uniform number and obtain a number with another distribution. To choose the right function we must know how a density is deformed when the variable is stretched, compressed or bent. The same question arises whenever we change units, or go from speed to travel time, or from radius to volume.

## The idea in words {#idea}

::: idea A rubber band with paint
Let us paint a rubber band uniformly and pull it unevenly. Where it stretches a lot the paint thins out, where it stays short the paint stays dense. The amount of paint between two marks is always the same, because the marks move together with the paint. Probability behaves like this: the weight between two points is preserved, and the density changes to compensate for the stretching.
:::

To obtain a wanted shape it is enough to pull the band in the right way. The cumulative function of the desired distribution says exactly how.

The analogy has two limits.

- A rubber band is pulled without overlapping. A function such as the square sends two points to the same one, and there the two amounts of paint add up.
- Paint can be seen. Of the transformation only the numerical result matters, and different functions can produce the same distribution.

## The guided experiment {#esperimento}

::: previsione Distribution of the square of a uniform variable
$U$ is uniform between $0$ and $1$. How likely is $U^2$ to be less than $0.25$?
( ) $0.25$, because $U^2$ too lies between $0$ and $1$.
(x) $0.5$.
( ) $0.0625$.
( ) $0.75$.
>>> esito
$U^2<0.25$ happens when $U<0.5$. The square squashes towards zero, and half of the paint ends up in the first quarter. Lying between zero and one describes the range of the values, and leaves open how they are distributed.
:::

::: laboratorio leggi
{"legge":"esponenziale","m":2,"cumulata":true,"intervallo":[0,1.39]}
---
The curve is the cumulative function of a wait with mean $2$. Read it in reverse: choose a height on the vertical axis, follow the dashes to the curve and go down. The height $0.5$ corresponds to about $1.39$. What corresponds to $0.9$?
:::

At the height $0.9$ we find $4.61$, because $1-e^{-t/2}=0.9$ gives $t=2\ln 10$. Choosing the heights at random, uniformly, the values found on the horizontal axis follow exactly the distribution drawn. Where the curve is steep many heights fall in a short stretch, and the values crowd together; where it is almost flat few heights cover a long stretch. The opening problem is solved: it is enough to read the cumulative function from the vertical axis to the horizontal one.

## The formalism {#formalismo}

::: legge Change of variable
Let $X$ have density $f_X$ and let $Y=g(X)$, with $g$ increasing or decreasing and differentiable. If $x=g^{-1}(y)$, then $f_Y(y)=f_X(x)\,\left|\dfrac{dx}{dy}\right|$.
:::

The practical rule always goes through the cumulative function: we write $P(Y\le y)$, translate it into a condition on $X$, differentiate. It also works when $g$ goes up and down.

::: legge Inverse method
If $F$ is a continuous, strictly increasing cumulative function and $U$ is uniform between $0$ and $1$, then $X=F^{-1}(U)$ has cumulative function $F$.
:::

::: lettura From the vertical axis to the horizontal one
{"w":440,"h":250,"items":[{"t":"axes","o":[52,206],"x":[362,"x"],"y":[190,"u"],"sx":44,"sy":170,"xt":[[2,"2"],[4,"4"],[6,"6"]],"yt":[[0.5,"0.5"],[1,"1"]]},{"t":"poly","pts":[[52.0,206.0],[60.8,189.8],[69.6,175.2],[78.4,161.9],[87.2,150.0],[96.0,139.1],[104.8,129.3],[113.6,120.4],[122.4,112.4],[131.2,105.1],[140.0,98.5],[148.8,92.6],[157.6,87.2],[166.4,82.3],[175.2,77.9],[184.0,73.9],[192.8,70.3],[201.6,67.1],[210.4,64.1],[219.2,61.4],[228.0,59.0],[236.8,56.8],[245.6,54.8],[254.4,53.0],[263.2,51.4],[272.0,50.0],[280.8,48.6],[289.6,47.4],[298.4,46.3],[307.2,45.4],[316.0,44.5],[324.8,43.7],[333.6,42.9],[342.4,42.3],[351.2,41.7],[360.0,41.1],[368.8,40.6],[377.6,40.2],[386.4,39.8],[395.2,39.4],[404.0,39.1]],"c":"ax","w":3},{"t":"arrow","p":[52,155.0,81.4,155.0],"c":"force","w":2.4,"parte":"u"},{"t":"arrow","p":[83.4,155.0,83.4,204],"c":"force3","w":2.4,"parte":"x"},{"t":"arrow","p":[52,121.0,111.0,121.0],"c":"force","w":2.4,"parte":"u"},{"t":"arrow","p":[113.0,121.0,113.0,204],"c":"force3","w":2.4,"parte":"x"},{"t":"arrow","p":[52,70.0,191.6,70.0],"c":"force","w":2.4,"parte":"u"},{"t":"arrow","p":[193.6,70.0,193.6,204],"c":"force3","w":2.4,"parte":"x"},{"t":"text","p":[254.4,100.6],"s":"mean 2","size":15,"c":"accent","a":"start","parte":"m"}]}
---
$$\parte{x}{x}=F^{-1}(\parte{u}{u})=-\parte{m}{m}\,\ln(1-\parte{u}{u})$$

[u] $u$ : the uniform number supplied by the computer, a height between $0$ and $1$
[x] $x$ : the wait obtained by going down from the curve
[m] $m$ : the mean of the exponential: it stretches everything in proportion
:::

| We want | Recipe from uniform $U$ | Reason |
|---|---|---|
| uniform on $[a,b]$ | $a+(b-a)U$ | stretch and shift |
| event with probability $p$ | $U<p$ | the length of the stretch is $p$ |
| six-sided die | whole part of $6U$, plus $1$ | six equal stretches |
| exponential with mean $m$ | $-m\ln(1-U)$ | inverse of the cumulative function |
| normal $\mu,\sigma$ | $\mu+\sigma Z$, with $Z$ standard | standardising in reverse |

The “random” numbers of the computer come in fact from a deterministic formula: starting from an initial value, the seed, each number is obtained from the previous one. The same seed gives back the same sequence, and this makes it possible to repeat an experiment and to look for a mistake. For simulations and games it is enough that the sequence passes many statistical tests. Cryptographic keys need more: whoever observes some numbers must be unable to predict the next ones, and different generators are used.

::: approfondimento Box-Muller method
The normal cumulative function has no simple inverse, and in 1958 George Box and Mervin Muller found a shortcut. Two independent normals, seen as coordinates of a point of the plane, have a density that depends only on the distance from the centre. The direction is therefore uniform, and the square of the distance is exponential with mean $2$. From two uniform numbers we build the distance, $\sqrt{-2\ln(1-U_1)}$, and the angle, $2\pi U_2$; going back to Cartesian coordinates we obtain two independent standard normals. It is one of the cases in which the problem in two dimensions is easier than the one in one. The laboratory of joint variables draws its clouds in this way.
:::

## The proofs {#dimostrazione}

**The change of variable.** If $g$ is increasing, $F_Y(y)=P(g(X)\le y)=P(X\le g^{-1}(y))=F_X(g^{-1}(y))$. Differentiating with the chain rule, $f_Y(y)=f_X(g^{-1}(y))\,\tfrac{d}{dy}g^{-1}(y)$. If $g$ is decreasing the inequality is reversed, $F_Y(y)=1-F_X(g^{-1}(y))$, and the derivative changes sign like that of $g^{-1}$: the absolute value covers both cases. $\square$

**The inverse method.** $P(F^{-1}(U)\le x)=P(U\le F(x))=F(x)$, because for a variable uniform between $0$ and $1$ the probability of being below $c$ is $c$. $\square$

**In reverse.** If $X$ has a continuous, strictly increasing cumulative function $F$, then $F(X)$ is uniform: $P(F(X)\le u)=P(X\le F^{-1}(u))=u$. Applying the assumed cumulative function to the data and checking that the results are uniform is a good way of testing a model. $\square$

## Worked examples {#esempi}

::: esempio Density of $U^2$
$U$ is uniform between $0$ and $1$ and $Y=U^2$. Find the density and mean of $Y$.

**The cumulative function.** $P(U^2\le y)=P(U\le\sqrt y)=\sqrt y$.

**The density.** $f_Y(y)=\tfrac1{2\sqrt y}$, very high near zero and equal to $\tfrac12$ at $1$.

**The mean.** Without going through the density: $E(U^2)=\int_0^1u^2du=\tfrac13$. For a mean it is enough to integrate $g(u)$ with the starting density.
:::

::: esempio Mean time at random speed
A route of $120$ km is covered at a speed uniform between $60$ and $120$ km per hour. How long does the trip take on average?

**The temptation.** Mean speed $90$, time $\tfrac{120}{90}\approx 1.33$ hours.

**The calculation.** $E\!\left(\tfrac{120}{V}\right)=\int_{60}^{120}\tfrac{120}{v}\cdot\tfrac1{60}\,dv=2\ln 2\approx 1.386$ hours.

**The reading.** Three minutes more: the slow trips weigh more than the fast ones recover. For a curved function the mean of the function and the function of the mean are different.
:::

::: esempio Uniform points in a disc
We want uniform points in a circle of radius $1$. How is the distance from the centre generated?

**The cumulative function.** In proportion to the area, $F(r)=r^2$.

**The inverse.** $R=\sqrt U$. The angle is $2\pi U'$, with a second number.

**The typical mistake.** With $R=U$ half of the points would fall within half the radius, that is in a quarter of the area: we would see a cluster at the centre.
:::

The program generates a hundred thousand waits with the inverse method and compares them with the theory.

```python Exponential waits from uniform numbers
import random
from math import exp, log

random.seed(3)
m, N = 2.0, 100_000
waits = [-m * log(1 - random.random()) for _ in range(N)]

mean = sum(waits) / N
print("mean:", round(mean, 1))
for t in (1, 2, 5):
    share = sum(x > t for x in waits) / N
    print(f"P(T > {t}) = {share:.2f}   theory {exp(-t / m):.2f}")
>>> uscita
mean: 2.0
P(T > 1) = 0.61   theory 0.61
P(T > 2) = 0.37   theory 0.37
P(T > 5) = 0.08   theory 0.08
```

We use $1-U$ instead of $U$ because many generators can return zero, and the logarithm of zero would stop the program.

## Common mistakes {#errori}

::: errore Omitted transformation factor
Substituting $x=g^{-1}(y)$ into $f_X$ and leaving out $\left|\tfrac{dx}{dy}\right|$ gives a curve whose area differs from one. The area is the quickest check.
:::

::: errore Exchange of mean and function
$E(g(X))=g(E(X))$ holds for linear functions. For the reciprocal, the square, the logarithm the difference can be large.
:::

::: errore Omitted branch in a transformation
With $Y=X^2$ and $X$ also negative, $P(Y\le y)=P(-\sqrt y\le X\le\sqrt y)$. The two branches both contribute to the density.
:::

::: errore Reuse of the same random number
The distance and angle of a random point need two different numbers. With the same $U$ for both, the points line up on a spiral.
:::

## Exercises {#esercizi}

::: esercizio Transformations of a uniform variable [base]
From $U$ uniform between $0$ and $1$ build a number uniform between $5$ and $8$ and an event of probability $0.35$. What do they give for $U=0.2$?
>>> soluzione
**The number.** $5+3U$, which for $U=0.2$ is $5.6$.
---
**The event.** $U<0.35$: with $0.2$ it happens.
:::

::: esercizio Inversion method [base]
$X$ has cumulative function $F(x)=\tfrac{x^2}{16}$ between $0$ and $4$. Write the recipe for generating it and the value obtained from $U=0.25$.
>>> soluzione
**The inverse.** $u=\tfrac{x^2}{16}$ gives $x=4\sqrt u$.
---
**The value.** $4\cdot 0.5=2$, the point below which a quarter of the area lies.
:::

::: esercizio Exponential of an exponential variable [medio]
$X$ is exponential with rate $1$. Find the density of $Y=e^X$. Does its expected value exist?
>>> soluzione
**The tail.** For $y\ge 1$, $P(Y>y)=P(X>\ln y)=e^{-\ln y}=\tfrac1y$.
---
**The density.** $f_Y(y)=\tfrac1{y^2}$ for $y\ge 1$.
---
**The mean.** $\int_1^\infty y\cdot\tfrac1{y^2}dy=\int_1^\infty\tfrac{dy}y$ diverges: there is no expected value. The exponential of an ordinary wait already produces a heavy tail.
:::

::: esercizio Chi-squared distribution with one degree of freedom [medio]
$Z$ is standard normal and $Y=Z^2$. Calculate $P(Y\le 1)$, $P(Y\le 4)$ and $E(Y)$.
>>> soluzione
**The probabilities.** $P(-1\le Z\le 1)\approx 0.683$ and $P(-2\le Z\le 2)\approx 0.954$.
---
**The mean.** $E(Z^2)=\operatorname{Var}(Z)+E(Z)^2=1$.
---
**The name.** It is the chi-square distribution with one degree of freedom, widely used in statistical tests.
:::

::: esercizio Rejection method [avanzato]
We want the density $f(x)=6x(1-x)$ between $0$ and $1$, which is at most $\tfrac32$. We draw $x$ uniform between $0$ and $1$ and a height $h$ uniform between $0$ and $\tfrac32$; if $h\le f(x)$ we keep $x$, otherwise we start again. Why does it work? How many attempts are needed on average?
>>> soluzione
**The picture.** $(x,h)$ is a random point in a rectangle of area $\tfrac32$, and we keep the points under the curve.
---
**The distribution.** Among the points kept, those with $x$ in a stretch are in proportion to the area under the curve over that stretch: this is the definition of density $f$.
---
**The attempts.** We accept with probability $\tfrac{1}{3/2}=\tfrac23$. The wait is geometric: on average $1.5$ attempts.
---
**When it suits.** It only requires being able to calculate $f$, even when the cumulative function has no inverse. It becomes slow if the curve is narrow and the rectangle large.
:::

## Did you get it? {#domande}

::: domanda Density after a change of units
$X$ in metres has density $f$. In centimetres, $Y=100X$, the density at $y$ is:
( ) $f\!\left(\tfrac y{100}\right)$. | The factor is missing: the area would become $100$.
( ) $100\,f(100y)$. | This is the opposite change, from centimetres to metres.
(x) $\tfrac1{100}f\!\left(\tfrac y{100}\right)$. | The stretch is a hundred times longer, the height a hundred times lower.
:::

::: domanda Values that generate long waits
Applying $-m\ln(1-U)$, from which values of $U$ do the longest waits come?
(x) From the values near $1$. | There $1-U$ is tiny and the logarithm very negative.
( ) From the values near $0$. | With $U=0$ the wait is zero.
( ) From all of them equally. | The function is increasing: every larger $U$ gives a longer wait.
:::

::: domanda Jensen's inequality for the reciprocal
$X$ is positive and varies. Compared with $\tfrac1{E(X)}$, the value of $E\!\left(\tfrac1X\right)$ is:
( ) Equal. | This holds only if $X$ is constant.
(x) Greater. | The curve $\tfrac1x$ is convex: the small values of $X$ raise the mean more than the large ones lower it.
( ) Smaller. | This happens with concave functions, such as the logarithm.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In a transformation the weight between two points is preserved, and the density is corrected by $\left|\tfrac{dx}{dy}\right|$.
- In doubtful cases we go through the cumulative function and differentiate.
- $F^{-1}(U)$ generates any distribution whose cumulative function we can invert.
- The mean of a curved function differs from the function of the mean.
:::

**Before this lesson**: [Exponential and normal distributions](unit:variabili-continue-2).

**After this lesson**: [Measurements, reliability, queues](unit:variabili-continue-4).

**Further reading**: L. Devroye, *Non-Uniform Random Variate Generation*, chapter 2; J. K. Blitzstein and J. Hwang, *Introduction to Probability*, chapter 8.
