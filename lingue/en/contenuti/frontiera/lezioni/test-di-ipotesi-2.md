---
unit: test-di-ipotesi-2
titolo: Type I and type II errors
sottotitolo: False alarms, missed effects and how many data are needed to see
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema False alarms and missed alarms
A very sensitive smoke detector sounds every time you toast bread. A less sensitive one lets you sleep even when the kitchen is on fire. Both are wrong, in two different ways, and lowering one error raises the other. How do we choose the point at which it should go off?
:::

A test has the same choice to make. The threshold on $p$ controls the false alarms. Of the missed fires the previous lesson said little, and most experiments that are too small are born of this omission.

## The idea in words {#idea}

::: idea Two worlds and one line
We imagine two worlds. In the first the effect is absent, in the second it is there, of a certain size. In each the test statistic has its own bell. The threshold is a vertical line that cuts both: to the right we declare the effect, to the left we are silent. The area of the first world to the right of the line is the **false alarms**; the area of the second to the left is the **missed effects**.
:::

Moving the line turns one error into the other. To reduce both together the two bells must be separated, and only more data, more precise measurements or a larger effect do this.

With a telescope the same happens: to see a faint star a larger aperture is needed. Raising the contrast of the image also makes stars appear that are not there.

The analogy has two limits.

- The astronomer can go back and look at the same point. An experiment that ended without a result often remains the last.
- The minimum brightness of a telescope is written in the manual. That of an experiment must be calculated beforehand, by whoever designs it.

## The guided experiment {#esperimento}

::: previsione Power of a typical experiment
Twenty observations, threshold $0.05$, and a true effect of half a standard deviation, which anyone would notice. How many times out of a hundred does the test realise it?
( ) $95$
( ) $80$
(x) About $60$.
( ) $5$
>>> esito
About $61$. The number $95$ concerns the other world, the one without effect. With twenty observations and an effect of $0.2$ standard deviations the frequency falls to $15$ in a hundred: the experiment almost always fails, even though the effect exists.
:::

::: laboratorio verifica
{"vista":"potenza","effetto":0.5,"n":20,"alfa":0.05,"code":2,"massimo":200}
---
Move the threshold of the allowed false alarms and watch the two coloured areas. Then leave it at $5\%$ and increase the observations until the effect is seen $80$ times out of $100$. Repeat with an effect of $0.2$: how many are needed?
:::

To see an effect of $0.5$ standard deviations $80$ times out of $100$ we need $32$ observations; for one of $0.2$ we need $197$. An effect two and a half times smaller costs six times as much.

## The formalism {#formalismo}

| | $H_0$ true | $H_0$ false |
|---|---|---|
| **The effect is declared** | false alarm, $\alpha$ | discovery, $1-\beta$ |
| **We are silent** | right silence, $1-\alpha$ | missed effect, $\beta$ |

::: definizione Level and power
The **level** $\alpha$ is the probability of declaring an effect that is absent, the error of the **first kind**. $\beta$ is the probability of being silent when the effect is there, the error of the **second kind**. The **power** $1-\beta$ is the probability of noticing an effect of a given size.
:::

The effect is measured in standard deviations: $\delta=\tfrac{\mu-\mu_0}\sigma$. With $n$ observations the statistic $z=\tfrac{\bar x-\mu_0}{\sigma/\sqrt n}$ is a bell centred at $0$ in the first world and at $\delta\sqrt n$ in the second.

::: lettura One line, two areas
{"w":430,"h":208,"items":[{"t":"line","p":[16,172,414,172],"c":"muted","w":1.6},{"t":"poly","pts":[[85.6,172],[85.6,171.6],[88.4,171.5],[91.2,171.4],[94.0,171.2],[96.9,171.1],[99.7,170.9],[102.5,170.6],[105.3,170.3],[108.1,170.0],[110.9,169.6],[113.8,169.1],[116.6,168.5],[119.4,167.9],[122.2,167.1],[125.0,166.3],[127.8,165.3],[130.7,164.2],[133.5,162.9],[136.3,161.5],[139.1,159.9],[141.9,158.1],[144.7,156.1],[147.6,153.9],[150.4,151.5],[153.2,148.8],[156.0,145.9],[158.8,142.8],[161.6,139.5],[164.4,135.9],[167.3,132.0],[170.1,128.0],[172.9,123.7],[175.7,119.2],[178.5,114.6],[181.3,109.8],[184.2,104.8],[187.0,99.8],[189.8,94.7],[192.6,89.6],[195.4,84.5],[198.2,79.5],[198.2,172]],"close":true,"fill":true,"c":"accent","parte":"m"},{"t":"poly","pts":[[198.2,172],[198.2,152.7],[200.0,154.2],[201.8,155.6],[203.7,157.0],[205.5,158.2],[207.3,159.4],[209.1,160.4],[210.9,161.5],[212.7,162.4],[214.5,163.3],[216.3,164.1],[218.1,164.8],[219.9,165.5],[221.7,166.1],[223.5,166.7],[225.3,167.2],[227.1,167.7],[228.9,168.1],[230.7,168.5],[232.5,168.9],[234.3,169.2],[236.1,169.5],[237.9,169.8],[239.7,170.1],[241.5,170.3],[243.3,170.5],[245.1,170.6],[246.9,170.8],[248.8,170.9],[250.6,171.1],[252.4,171.2],[254.2,171.3],[256.0,171.4],[257.8,171.5],[259.6,171.5],[261.4,171.6],[263.2,171.6],[265.0,171.7],[266.8,171.7],[268.6,171.8],[270.4,171.8],[270.4,172]],"close":true,"fill":true,"c":"force2","parte":"a"},{"t":"poly","pts":[[15.2,160.3],[19.7,157.4],[24.3,153.9],[28.8,149.9],[33.4,145.3],[37.9,140.1],[42.5,134.2],[47.0,127.7],[51.6,120.7],[56.1,113.2],[60.7,105.3],[65.2,97.2],[69.8,89.0],[74.3,80.8],[78.9,72.9],[83.4,65.4],[87.9,58.6],[92.5,52.7],[97.0,47.7],[101.6,44.0],[106.1,41.5],[110.7,40.4],[115.2,40.7],[119.8,42.4],[124.3,45.4],[128.9,49.7],[133.4,55.1],[138.0,61.4],[142.5,68.5],[147.1,76.1],[151.6,84.2],[156.1,92.4],[160.7,100.6],[165.2,108.7],[169.8,116.4],[174.3,123.7],[178.9,130.5],[183.4,136.7],[188.0,142.3],[192.5,147.3],[197.1,151.7],[201.6,155.5],[206.2,158.7],[210.7,161.4],[215.3,163.6],[219.8,165.5],[224.3,166.9],[228.9,168.1],[233.4,169.1],[238.0,169.8],[242.5,170.4],[247.1,170.8],[251.6,171.1],[256.2,171.4],[260.7,171.6],[265.3,171.7],[269.8,171.8],[274.4,171.9],[278.9,171.9],[283.5,171.9],[288.0,172.0]],"c":"force","w":2.8,"parte":"z"},{"t":"poly","pts":[[76.8,171.8],[82.2,171.7],[87.7,171.5],[93.1,171.3],[98.5,170.9],[103.9,170.5],[109.4,169.8],[114.8,168.9],[120.2,167.7],[125.6,166.1],[131.1,164.0],[136.5,161.4],[141.9,158.1],[147.3,154.1],[152.8,149.2],[158.2,143.5],[163.6,136.9],[169.1,129.5],[174.5,121.2],[179.9,112.2],[185.3,102.7],[190.8,92.9],[196.2,83.1],[201.6,73.6],[207.0,64.7],[212.5,56.8],[217.9,50.1],[223.3,45.1],[228.7,41.8],[234.2,40.4],[239.6,41.0],[245.0,43.6],[250.5,48.0],[255.9,54.1],[261.3,61.6],[266.7,70.2],[272.2,79.5],[277.6,89.2],[283.0,99.1],[288.4,108.7],[293.9,117.9],[299.3,126.4],[304.7,134.2],[310.1,141.1],[315.6,147.2],[321.0,152.3],[326.4,156.7],[331.9,160.2],[337.3,163.1],[342.7,165.3],[348.1,167.1],[353.6,168.5],[359.0,169.5],[364.4,170.2],[369.8,170.8],[375.3,171.2],[380.7,171.4],[386.1,171.6],[391.5,171.8],[397.0,171.8],[402.4,171.9]],"c":"force3","w":2.8,"parte":"u"},{"t":"line","p":[198.2,30,198.2,180],"c":"text","w":2,"dash":true,"parte":"s"},{"t":"text","p":[198.2,20],"s":"1.96","size":15,"c":"text","parte":"s"},{"t":"text","p":[112,30],"s":"no effect","size":15,"c":"force","parte":"z"},{"t":"text","p":[257.2,30],"s":"effect","size":15,"c":"force3","a":"start","parte":"u"},{"t":"text","p":[160.4,196],"s":"β","size":17,"c":"accent","parte":"m"},{"t":"text","p":[218.5,196],"s":"α/2","size":16,"c":"force2","a":"start","parte":"a"}]}
---
$$1-\parte{m}{\beta}\approx P\big(\parte{u}{Z+\delta\sqrt n}>\parte{s}{z_{\alpha/2}}\big)=\Phi\big(\parte{u}{\delta\sqrt n}-\parte{s}{z_{\alpha/2}}\big)$$

[z] $Z$ : the statistic in the world without effect
[u] $Z+\delta\sqrt n$ : in the world with the effect the bell moves
[s] $z_{\alpha/2}=1.96$ : the threshold of the two-sided test at $5\%$
[a] $\tfrac\alpha2$ : the false alarms on the right side
[m] $\beta$ : the missed effects
:::

To have power $1-\beta$ the second bell must lie $z_{\alpha/2}+z_\beta$ units to the right of the first, so

$$n=\left(\frac{z_{\alpha/2}+z_\beta}\delta\right)^2.$$

With $\alpha=0.05$ and power $0.8$ the numerator is $1.96+0.84=2.80$, and $n\approx\tfrac{7.85}{\delta^2}$. When comparing two groups, each must have $\tfrac{15.7}{\delta^2}$ observations, because the second also has its own error.

| Effect $\delta$ | One mean, power $80\%$ | Two groups, in each |
|---|---|---|
| $0.2$ | $197$ | $393$ |
| $0.5$ | $32$ | $63$ |
| $0.8$ | $13$ | $25$ |

Which threshold to choose depends on how much the two errors cost. A test preceding a risky operation wants few false alarms. A first screening followed by more precise tests can afford many, provided it misses few sick people.

::: approfondimento Underpowered studies
In $2013$ a group led by Katherine Button and Marcus Munafò examined dozens of collections of neuroscience studies and calculated their power. The median value was about $21\%$: for effects of that size, a typical study would have seen them one time in five. There are two consequences. The first is waste. The second is subtler: if a small effect becomes significant only when chance inflates it, published effects are systematically too large, and whoever tries to find them again is disappointed. The program of this lesson shows by how much.
:::

## The proofs {#dimostrazione}

**The number of observations.** Neglecting the left tail, tiny when $\delta>0$, the power is $\Phi(\delta\sqrt n-z_{\alpha/2})$. Setting it equal to $1-\beta=\Phi(z_\beta)$ we have $\delta\sqrt n=z_{\alpha/2}+z_\beta$. $\square$

**The best test (Neyman and Pearson, 1933).** Two precise worlds, with densities $f_0$ and $f_1$. Among all the tests of level $\alpha$ the most powerful declares the effect in the region $R$ where $\tfrac{f_1(x)}{f_0(x)}>c$, with $c$ chosen so that $\int_Rf_0=\alpha$. Let $S$ be the region of another test with $\int_Sf_0\le\alpha$. Removing the common part, on $R\setminus S$ we have $f_1>cf_0$ and on $S\setminus R$ we have $f_1\le cf_0$:

$$\int_Rf_1-\int_Sf_1=\int_{R\setminus S}f_1-\int_{S\setminus R}f_1$$

$$\ge c\left(\int_{R\setminus S}f_0-\int_{S\setminus R}f_0\right)=c\left(\alpha-\int_Sf_0\right)\ge 0.\qquad\square$$

It is the likelihood, again: we fill the allowance of false alarms with the data that most favour the second world. For two bells of equal width the ratio increases with $x$, and the best region is everything to the right of a line.

## Worked examples {#esempi}

::: esempio Sample size for a given power
A diet matters if it makes people lose at least $2$ kilos on average. The changes in weight have standard deviation $5$ kilos. How many people per group are needed to notice it $80$ times out of $100$? And $90$?

**The effect.** $\delta=\tfrac25=0.4$.

**At $80\%$.** $\tfrac{15.7}{0.16}\approx 98.1$: $99$ per group.

**At $90\%$.** The numerator becomes $2\,(1.96+1.28)^2\approx 21.0$: $132$ per group.

**The reading.** Whoever starts with twenty volunteers already knows that, very probably, they will come back empty-handed.
:::

::: esempio Optimal threshold with unequal costs
A factory tests every batch. Stopping a good batch costs $100$ euros, shipping a defective one $2000$. One batch in ten is defective. With threshold A: $\alpha=5\%$ and power $60\%$. With threshold B: $\alpha=20\%$ and power $90\%$. Which costs less?

**Threshold A.** $0.9\cdot 0.05\cdot 100+0.1\cdot 0.40\cdot 2000=4.5+80=84.5$ euros per batch.

**Threshold B.** $0.9\cdot 0.20\cdot 100+0.1\cdot 0.10\cdot 2000=18+20=38$ euros.

**The reading.** The $5\%$ is a habit. When missing a defect costs twenty times a false alarm, it pays to sound often.
:::

The program repeats the same experiment twenty thousand times, with a true effect of $0.2$, and looks only at the significant results: those that would be published.

```python The winner's curse
import random
from math import sqrt

random.seed(3)
true, trials = 0.2, 20000
for n in (20, 50, 197, 500):
    estimates = [random.gauss(true, 1 / sqrt(n)) for _ in range(trials)]
    published = [e for e in estimates if abs(e) * sqrt(n) > 1.96]
    power = len(published) / trials
    mean = sum(abs(e) for e in published) / len(published)
    sign = sum(e < 0 for e in published) / len(published)
    print(f"{n:4} {power:.2f} {mean:.2f} {sign:.3f}")
>>> uscita
  20 0.15 0.55 0.016
  50 0.29 0.37 0.002
 197 0.80 0.23 0.000
 500 0.99 0.20 0.000
```

The columns are the observations, the power, the mean size of the published effects and the share of those with the wrong sign. With twenty observations the significant effects are on average almost three times the true one, and a few even have the opposite sign.

## Common mistakes {#errori}

::: errore Non-rejection read as absence of effect
“The test is not significant, so the effect is absent.” With power $20\%$ silence was the most probable result in any case. Before concluding we look at what the experiment was able to see.
:::

::: errore Power computed with the observed effect
Done afterwards, the calculation repeats what $p$ already says: a result at the limit of the threshold always has “observed” power of about $50\%$. Power is calculated beforehand, with the smallest effect that would be of interest.
:::

::: errore $p$-value confused with effect size
With a million observations an effect of $0.01$ standard deviations has $z=10$. It is certain, and may be entirely negligible.
:::

## Exercises {#esercizi}

::: esercizio Recognition of the two types of error [base]
For each case say which kind of error it is: (a) a filter moves a friend's message into the junk mail; (b) a security check lets a bomb through; (c) a jury convicts an innocent person, if the null hypothesis is innocence.
>>> soluzione
**The filter.** The null hypothesis is “normal message”: false alarm, first kind.
---
**The check.** Missed effect, second kind.
---
**The jury.** First kind. “Beyond any reasonable doubt” is a very small $\alpha$, paid for with more guilty people acquitted.
:::

::: esercizio Power and halving of the effect [base]
An experiment with $50$ observations has power $80\%$ for a certain effect. How many observations are needed, with the same threshold and the same power, for an effect half as large? And a third as large?
>>> soluzione
**The rule.** $n$ is proportional to $\tfrac1{\delta^2}$.
---
**The numbers.** Half the effect: $200$. A third: $450$.
:::

::: esercizio Computation of the power of a test [medio]
A machine must fill $500$ grams, with $\sigma=5$. With $25$ packs and a two-sided threshold of $5\%$, how probable is it to notice that the mean has fallen to $497$?
>>> soluzione
**The effect.** $\delta=\tfrac35=0.6$, shift $0.6\cdot 5=3$.
---
**The power.** $\Phi(3-1.96)=\Phi(1.04)\approx 0.85$.
:::

::: esercizio Advantage of a one-sided test [medio]
A one-sided test at $5\%$ uses the threshold $1.645$. How many fewer observations does it need, for the same power $80\%$? When is it legitimate?
>>> soluzione
**The ratio.** $\left(\tfrac{1.645+0.842}{1.960+0.842}\right)^2=\left(\tfrac{2.487}{2.802}\right)^2\approx 0.79$: $21\%$ fewer.
---
**The legitimacy.** When an effect in the opposite direction would lead to the same action as no effect, and this is declared beforehand. For a drug it is rare: a worsening is news.
:::

::: esercizio Neyman-Pearson lemma [avanzato]
A count $x$ is Poisson, with mean $2$ in the first world and $5$ in the second. Show that the most powerful test declares the effect for $x$ large enough. Find the threshold with $\alpha\le 0.06$ and calculate the power. Use $P_2(X\ge5)\approx 0.053$, $P_2(X\ge4)\approx 0.143$, $P_5(X\ge 5)\approx 0.560$.
>>> soluzione
**The ratio.** $\dfrac{e^{-5}5^x/x!}{e^{-2}2^x/x!}=e^{-3}\left(\tfrac52\right)^x$, which increases with $x$: exceeding a constant is equivalent to exceeding a certain count.
---
**The threshold.** With $x\ge4$ the false alarms are $14\%$, with $x\ge5$ $5.3\%$: we choose $5$.
---
**The power.** $0.56$. With discrete data the level reached stays slightly below the one allowed.
:::

## Did you get it? {#domande}

::: domanda Simultaneous reduction of the two errors
Which change reduces false alarms and missed effects together?
( ) Using a one-sided test. | It moves the line: it gains power on one side and loses it on the other.
(x) Collecting more observations and then choosing a stricter threshold. | The two bells separate, and the line can move to the right losing less.
( ) Lowering the threshold from $0.05$ to $0.01$. | It reduces the former and increases the latter.
:::

::: domanda Effect overestimated in a small study
A study with $12$ people finds a huge effect, $p=0.03$. What should we expect from a replication with $300$?
( ) A larger effect, because there are more data. | The size of the effect does not grow with $n$.
(x) Probably a smaller effect, perhaps none. | With twelve people only inflated estimates pass the threshold.
( ) The same effect, with a smaller $p$. | It would happen if the first estimate were free of selection.
:::

::: domanda Time of the power calculation
When should the power of a study be calculated?
( ) At the end, to explain why the result is not significant. | It would repeat the $p$-value in another form.
( ) Only if the result is significant. | At that point the error of the second kind is no longer possible.
(x) Before collecting the data, for the smallest effect of interest. | It decides whether the study is worth the cost.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A false alarm declares what is absent; a missed effect is silent about what exists.
- The threshold trades one error for the other; data reduce both.
- About $\tfrac{8}{\delta^2}$ observations are needed to see an effect $\delta$ eight times out of ten, and twice as many in each of two groups.
- With little power the declared effects are inflated.
:::

**Before this lesson**: [The null hypothesis and the p-value](unit:test-di-ipotesi-1).

**After this lesson**: [Choice of the test](unit:test-di-ipotesi-3).

**Further reading**: K. S. Button and others, “Power Failure: Why Small Sample Size Undermines the Reliability of Neuroscience”, *Nature Reviews Neuroscience*, 2013; J. Cohen, *Statistical Power Analysis for the Behavioral Sciences*, chapters 1 and 2.
