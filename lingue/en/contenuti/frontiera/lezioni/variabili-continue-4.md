---
unit: variabili-continue-4
titolo: Measurements, reliability, queues
sottotitolo: Why the bus always seems late and a chain breaks before its links
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Inspection paradox
Buses pass every ten minutes on average, but the traffic scatters them at random. Someone who reaches the stop at any moment expects to wait five minutes. After a year of notes they discover that their mean wait is ten. The company tells the truth and so does the passenger. How is this possible?
:::

The phenomenon is called the inspection paradox, and it acts whenever a system is observed from inside: classes seem more crowded than the declared mean, trains fuller, queues longer. This lesson uses the continuous distributions in three fields where hasty reasoning is expensive: lifetimes of devices, combination of measurements, waits.

## The idea in words {#idea}

::: idea It is easier to fall into long intervals
Buses divide the day into intervals, some of two minutes, others of twenty-five. Whoever arrives at random is more likely to land in a long one, simply because it takes up more time. The interval experienced by the passenger is therefore longer than the mean interval seen by the company.
:::

It is like throwing a dart at a ruler divided into unequal pieces: it will almost always hit the large pieces, even if the small ones are far more numerous.

The analogy has two limits.

- The dart hits a point and that is all. The wait counts only the part of the interval that remains after the arrival, on average half.
- If the buses were perfectly punctual all the pieces would be equal, and the wait would go back to five minutes. The effect comes from variability, and is measured by the variance.

## The guided experiment {#esperimento}

::: previsione Mean lifetime of a series system
Two components have independent exponential lifetimes, with means of $1000$ and $1500$ hours. The device stops when the first of the two breaks. How long does it last on average?
( ) $1250$ hours, the mean of the two.
( ) $1000$ hours, the lifetime of the weaker one.
(x) $600$ hours.
( ) $2500$ hours.
>>> esito
The failure rates add up: $\tfrac1{1000}+\tfrac1{1500}=\tfrac{3+2}{3000}=\tfrac1{600}$. The chain is more fragile than its weakest link, because the other one can also give way first.
:::

::: laboratorio leggi
{"legge":"esponenziale","m":10,"intervallo":[0,10],"scelte":["esponenziale","uniforme"]}
---
Every interval between two buses follows this distribution, with mean ten minutes. Read the share of intervals shorter than ten minutes and that of intervals longer than twenty. Then imagine the day: which take up most of the time?
:::

The intervals shorter than the mean are $63\%$, those beyond twenty minutes only $13.5\%$. In hours occupied the parts are reversed: the short intervals cover $26\%$ of the day, those beyond twenty minutes $41\%$. Whoever arrives at random ends up two times in five in a very long interval, and the interval they experience lasts twenty minutes on average. Half of twenty is ten: the passenger's sum is right.

## The formalism {#formalismo}

::: legge Mean wait and the inspection paradox
If the intervals $T$ between two passages are independent with mean $E(T)$, the mean wait of someone arriving at a random instant is $\dfrac{E(T^2)}{2E(T)}=\dfrac{E(T)}2+\dfrac{\operatorname{Var}(T)}{2E(T)}$.
:::

With regular intervals the variance is zero and the wait is $5$ minutes. With exponential intervals of mean $10$ the variance is $100$, and the wait becomes $5+\tfrac{100}{20}=10$.

::: lettura The part due to disorder
{"w":432,"h":212,"items":[{"t":"text","p":[26,30],"s":"punctual","size":14.5,"c":"force","a":"start","parte":"m"},{"t":"line","p":[26,50,406,50],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[26,41,26,59],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[102.0,41,102.0,59],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[178.0,41,178.0,59],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[254.0,41,254.0,59],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[330.0,41,330.0,59],"c":"force","w":2.4,"parte":"m"},{"t":"line","p":[406,41,406,59],"c":"force","w":2.4,"parte":"m"},{"t":"text","p":[26,108],"s":"random, same mean","size":14.5,"c":"force3","a":"start","parte":"v"},{"t":"line","p":[26,128,406,128],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[26,119,26,137],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[45.0,119,45.0,137],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[75.4,119,75.4,137],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[261.6,119,261.6,137],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[292.0,119,292.0,137],"c":"force3","w":2.4,"parte":"v"},{"t":"line","p":[406,119,406,137],"c":"force3","w":2.4,"parte":"v"},{"t":"arrow","p":[170.4,178,170.4,136],"c":"accent","w":3},{"t":"text","p":[170.4,197],"s":"a random arrival falls here","size":14.5,"c":"accent"}]}
---
$$\text{wait}=\parte{m}{\frac{E(T)}{2}}+\parte{v}{\frac{\operatorname{Var}(T)}{2E(T)}}$$

[m] $\tfrac{E(T)}2$ : the wait if the buses were punctual
[v] $\tfrac{\operatorname{Var}(T)}{2E(T)}$ : the extra due to irregularity, with the same number of buses per day
:::

::: definizione Failure rate
For a lifetime $T$ with density $f$ and cumulative function $F$, the **failure rate** is $h(t)=\dfrac{f(t)}{1-F(t)}$: the probability per unit of time of failing now, knowing that we have got this far.
:::

| Behaviour of $h$ | What it describes | What to do |
|---|---|---|
| decreasing | manufacturing defects, which show at once | running in before delivery |
| constant | accidental failures: exponential | replace only what breaks |
| increasing | wear | replace before the break |

::: legge Systems in series and in parallel
With independent lifetimes $T_1,\dots,T_n$: in series $P(\min T_i>t)=\prod_iP(T_i>t)$; in parallel $P(\max T_i\le t)=\prod_iP(T_i\le t)$. If the lifetimes are exponential with rates $\lambda_i$, the minimum is exponential with rate $\lambda_1+\dots+\lambda_n$.
:::

For measurements the rule is another. If a quantity is measured with independent instruments of standard deviations $\sigma_1$ and $\sigma_2$, the best estimate is the weighted mean with weights proportional to $\tfrac1{\sigma_i^2}$, and its variance is $\left(\tfrac1{\sigma_1^2}+\tfrac1{\sigma_2^2}\right)^{-1}$, smaller than both.

::: approfondimento Size-biased sampling
The same mechanism produces other surprises. Someone running at average speed in a race with scattered starts sees almost only people much faster and much slower, because those with the same speed always stay at the same distance. In a social network your friends have on average more friends than you: a person with many contacts appears in many lists. A school with classes of ten and of thirty pupils has a mean of twenty, and interviewing the pupils it turns out to be twenty-five. Before trusting a mean observed from inside it is best to ask how much each case weighs in the sample. The answer is often “in proportion to its own size”.
:::

## The proofs {#dimostrazione}

**The wait.** Over a long time with $n$ intervals the total time is about $n\,E(T)$. Someone who lands in an interval of length $t$ waits $\tfrac t2$ on average, and that interval collects arrivals in proportion to $t$: its contribution is $t\cdot\tfrac t2$. Adding and dividing, the mean wait is $\dfrac{n\,E(T^2/2)}{n\,E(T)}$. With $E(T^2)=\operatorname{Var}(T)+E(T)^2$ we get the second form. $\square$

**The minimum of exponentials.** $P(\min(T_1,T_2)>t)=e^{-\lambda_1t}e^{-\lambda_2t}=e^{-(\lambda_1+\lambda_2)t}$. $\square$

**The weighted mean.** The estimate $wX_1+(1-w)X_2$ has variance $w^2\sigma_1^2+(1-w)^2\sigma_2^2$. Differentiating with respect to $w$ and setting to zero, $w=\tfrac{\sigma_2^2}{\sigma_1^2+\sigma_2^2}=\tfrac{1/\sigma_1^2}{1/\sigma_1^2+1/\sigma_2^2}$. Substituting, the variance is $\tfrac{\sigma_1^2\sigma_2^2}{\sigma_1^2+\sigma_2^2}$. $\square$

## Worked examples {#esempi}

::: esempio Lifetime of two components in parallel
The two lifetimes, of mean $1000$ and $1500$ hours, are now in parallel: the device works as long as at least one is left. How long does it last on average?

**The trick.** $\min+\max=T_1+T_2$, always.

**The mean.** $E(\max)=1000+1500-600=1900$ hours.

**The comparison.** The second part adds $900$ hours to the first, although alone it lasts $1500$. Redundancy yields less than the sum promises, and a lot if what counts is the probability of reaching a fixed date.
:::

::: esempio Combination of two measurements
A precise thermometer, with standard deviation $0.3$ degrees, shows $21.0$; a cheap one, with standard deviation $0.6$, shows $21.9$. What is the best estimate?

**The weights.** $\tfrac1{0.09}:\tfrac1{0.36}=4:1$.

**The estimate.** $\tfrac{4\cdot 21.0+21.9}{5}=21.18$.

**The precision.** Variance $\tfrac{0.09\cdot 0.36}{0.45}=0.072$, standard deviation $\approx 0.27$: even the worse instrument helps a little.
:::

::: esempio Mean wait with irregular intervals
The intervals are uniform between $5$ and $15$ minutes. What is the mean wait?

**Mean and variance.** $10$ and $\tfrac{10^2}{12}\approx 8.33$.

**The wait.** $5+\tfrac{8.33}{20}\approx 5.42$ minutes.

**The reading.** Reducing irregularity shortens the waits without adding services. This is why some lines hold back buses that are early.
:::

The simulation generates two hundred thousand intervals and sends one passenger, at a random moment, for every two and a half minutes of service.

```python The bus paradox
import random
from bisect import bisect_right

def wait(interval, n=200_000):
    times, t = [0.0], 0.0
    for _ in range(n):
        t += interval()
        times.append(t)
    total, k = 0.0, int(t / 2.5)
    for _ in range(k):
        arrival = random.random() * t
        total += times[bisect_right(times, arrival)] - arrival
    return t / n, total / k

random.seed(5)
for name, f in [("punctual", lambda: 10.0),
                ("5 to 15", lambda: random.uniform(5, 15)),
                ("random", lambda: random.expovariate(1 / 10))]:
    mean, a = wait(f)
    print(f"{name:11} interval {mean:4.1f}   wait {a:4.1f}")
>>> uscita
punctual    interval 10.0   wait  5.0
5 to 15     interval 10.0   wait  5.4
random      interval 10.0   wait 10.0
```

The three lines have the same number of services and the same mean interval. Only the disorder changes.

## Common mistakes {#errori}

::: errore Mean of the lifetimes in a series system
In series the rates add up, and the mean lifetime is shorter than that of the weakest part. With a hundred parts of $100\,000$ hours the device lasts $1000$ hours on average.
:::

::: errore Preventive replacement without wear
If the failure rate is constant, an old part is as good as a new one, and changing it early wastes money. Prevention is useful when $h$ grows.
:::

::: errore Unweighted mean of different measurements
The simple mean of the two thermometers has standard deviation $\tfrac{\sqrt{0.09+0.36}}2\approx 0.34$: worse than the precise instrument alone.
:::

## Exercises {#esercizi}

::: esercizio Reliability of three components in series [base]
Three exponential components have mean lifetimes of $600$, $1200$ and $400$ hours. How long does the device in series last on average? How likely is it to exceed $200$ hours?
>>> soluzione
**The rate.** $\tfrac1{600}+\tfrac1{1200}+\tfrac1{400}=\tfrac{2+1+3}{1200}=\tfrac1{200}$: two hundred hours.
---
**The probability.** $e^{-1}\approx 0.37$.
:::

::: esercizio Mean class size [base]
A school has one class of $10$ pupils and one of $30$. What is the mean size for the school? And that reported by the pupils interviewed?
>>> soluzione
**For the school.** $\tfrac{10+30}2=20$.
---
**For the pupils.** Ten say $10$, thirty say $30$: $\tfrac{100+900}{40}=25$.
:::

::: esercizio Increasing failure rate [medio]
A lifetime has $P(T>t)=e^{-t^2/100}$, with $t$ in years. Find the failure rate and compare a new part with a five-year-old one in the probability of lasting another five years.
>>> soluzione
**The rate.** $f(t)=\tfrac{t}{50}e^{-t^2/100}$, hence $h(t)=\tfrac t{50}$: it grows with age.
---
**The new one.** $e^{-25/100}\approx 0.78$.
---
**The old one.** $\tfrac{e^{-100/100}}{e^{-25/100}}=e^{-0.75}\approx 0.47$. Here preventive replacement makes sense.
:::

::: esercizio Probability of the first failure [medio]
Two independent exponential components have rates $\lambda_1$ and $\lambda_2$. How likely is the first to fail before the second? Apply the result to mean lifetimes of $1000$ and $1500$ hours.
>>> soluzione
**The integral.** $\int_0^\infty\lambda_1e^{-\lambda_1t}\,e^{-\lambda_2t}\,dt=\tfrac{\lambda_1}{\lambda_1+\lambda_2}$: the first fails at $t$ while the second is still alive.
---
**The numbers.** $\tfrac{1/1000}{1/600}=0.6$.
---
**The reading.** In four failures out of ten the blame lies with the “better” part.
:::

::: esercizio Comparison of parallel and standby [avanzato]
Two identical lamps, exponential with mean $m$. Is it better to turn both on together and keep the one that remains, or to use one and turn on the second when the first goes out? Compare the mean lifetimes and the variances.
>>> soluzione
**One after the other.** Mean $2m$, variance $2m^2$.
---
**Together.** The first failure comes on average after $\tfrac m2$; from there, without memory, the survivor lasts another $m$: in all $\tfrac32m$.
---
**The variance together.** The two stretches are independent: $\tfrac{m^2}4+m^2=\tfrac54m^2$.
---
**The choice.** The spare kept off lasts longer. The one kept on is better when the switch from one to the other must be instantaneous, as in a server.
:::

## Did you get it? {#domande}

::: domanda Irregularity and waiting time
Two lines have the same number of buses per day. On one the wait is longer. What sets it apart?
(x) More irregular intervals. | With the same mean the wait grows with the variance of the intervals.
( ) A longer mean interval. | With the same number of services the mean interval is the same.
( ) More passengers. | The number of passengers leaves each one's wait the same, as long as the buses have room.
:::

::: domanda Component with a constant rate
A component has a constant failure rate and has been working for ten years. Should it be replaced as a precaution?
( ) Yes, because it has exceeded the mean lifetime. | The mean concerns new parts; for something without memory the count restarts at every instant.
(x) No, a new one would be equally reliable. | It is the lack of memory of the exponential.
( ) No, because it has now proved to be sturdier. | With a constant rate past experience has no effect in either direction.
:::

::: domanda Precision of a mean of measurements
An instrument has standard deviation $3$. With the mean of nine independent measurements the standard deviation becomes:
( ) $\tfrac13$. | We divide by the square root of the number of measurements, and here we have divided by nine.
( ) $3$, because the instrument is the same. | Independent errors compensate in the mean.
(x) $1$. | $\tfrac{3}{\sqrt9}=1$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Whoever observes from inside meets the cases in proportion to their size.
- Irregularity lengthens the waits even when the number of services stays the same.
- In series the failure rates add up; in parallel the probabilities of failing multiply.
- Measurements are combined with weights inverse to the variances.
:::

**Before this lesson**: [Transformation and generation of variables](unit:variabili-continue-3).

**After this lesson**: [Joint and conditional distributions](unit:variabili-congiunte-1).

**Further reading**: A. B. Downey, *Probably Overthinking It*, on the inspection paradox; J. R. Taylor, *An Introduction to Error Analysis*, on weighted means.
