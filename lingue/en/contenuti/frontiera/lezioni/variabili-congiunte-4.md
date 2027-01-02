---
unit: variabili-congiunte-4
titolo: Correlation, causation, confounding
sottotitolo: How two numbers can go together for the wrong reason
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Comparison of two treatments for kidney stones
Two treatments for kidney stones were compared on seven hundred patients. Treatment A was more successful for small stones, and also for large ones. In the total treatment B was more successful. The figures were correct. Which treatment should be chosen?
:::

The case, published in 1986, is a real example of a paradox that bears the name of Edward Simpson. Joint tables explain it in a few lines, and show why a correlation, even a very strong one, can point in the opposite direction to a cause. Whoever analyses data meets three recurring traps: a third variable that moves the other two, a selection that creates links out of nothing, a noise that hides them.

## The idea in words {#idea}

::: idea Who pulls the strings
When two puppets move together, three explanations are possible. The first pulls the second; the second pulls the first; a hidden puppeteer moves them both. Correlation records the common movement and says nothing about who produces it. To find out we must intervene: hold one puppet still and see whether the other stops.
:::

Ice creams and drownings grow in the same months. Banning ice cream would leave the sea as it is: the puppeteer is the summer.

The analogy has two limits.

- There is a fourth possibility, which the theatre ignores: the audience sees only some scenes. If only selected cases are observed, two independent quantities can look linked.
- Holding a puppet still is easy, assigning an illness or an income at random is impossible or unjust. In those cases we look for comparisons between similar groups, with caution.

## The guided experiment {#esperimento}

::: previsione Simpson's paradox
Treatment A succeeds in $93\%$ of small stones and $73\%$ of large ones; treatment B in $87\%$ and $69\%$. Can B have a better total?
( ) No, it is arithmetically impossible.
(x) Yes, if B was used mostly in the easy cases.
( ) Yes, but only with small samples.
( ) Yes, but then B really is better.
>>> esito
The total is a weighted mean, and the weights are different. A was used on $87$ small and $263$ large cases, B on $270$ small and $80$ large. The overall percentages are $\tfrac{273}{350}=78\%$ for A and $\tfrac{289}{350}\approx 83\%$ for B: the comparison mostly measures how difficult the cases were.
:::

::: laboratorio congiunte
{"righe":[0,1],"colonne":[0,1],"pesi":[[77,273],[61,289]]}
---
It is the overall table: row $0$ is treatment A, row $1$ treatment B; column $1$ the successes. Touch one row at a time and read the probability of success. Then open “Change the weights of the cells” and enter only the small stones: $6$ and $81$ for A, $36$ and $234$ for B.
:::

In the total the success rate is $0.78$ for A and $0.8257$ for B, and the correlation between treatment B and success is positive. With the small stones alone it becomes $0.931$ against $0.8667$: the correlation changes sign. With the large ones, $192$ successes out of $263$ and $55$ out of $80$, A wins again. Whoever has to choose knows the size of their own stone, and so reads the right row: treatment A.

## The formalism {#formalismo}

::: definizione Confounder
$Z$ is a **confounder** for the link between $X$ and $Y$ if it influences both $X$ and $Y$. Within each value of $Z$ the link can be different from, or opposite to, that in the total.
:::

::: legge Adjustment for a confounder
If $Z$ is the only confounder, the effect of setting $X=x$ is calculated by weighting every group with its frequency in the whole population: $\sum_z P(Y=1\mid X=x,Z=z)\,P(Z=z)$.
:::

In the naive total, instead, the weights are $P(Z=z\mid X=x)$: the composition of the group that received that treatment. The whole difference lies here.

::: lettura Redoing the mean with the same weights
{"w":440,"h":248,"items":[{"t":"line","p":[20,196,424,196],"c":"ax","w":1.6},{"t":"rect","vuoto":true,"p":[31.8,42.4,22.5,153.6],"c":"force","r":3,"parte":"p"},{"t":"text","p":[43,34.4],"s":"93%","size":14,"c":"force","parte":"p"},{"t":"text","p":[43,188],"s":"A","size":14,"c":"force"},{"t":"rect","vuoto":true,"p":[76.9,52.9,40.2,143.1],"c":"force2","r":3},{"t":"text","p":[97,44.9],"s":"87%","size":14,"c":"force2"},{"t":"text","p":[97,188],"s":"B","size":14,"c":"force2"},{"t":"text","p":[70,216],"s":"small","size":14.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[153.2,75.5,39.5,120.5],"c":"force","r":3,"parte":"g"},{"t":"text","p":[173,67.5],"s":"73%","size":14,"c":"force","parte":"g"},{"t":"text","p":[173,188],"s":"A","size":14,"c":"force"},{"t":"rect","vuoto":true,"p":[216.1,82.5,21.8,113.5],"c":"force2","r":3},{"t":"text","p":[227,74.5],"s":"69%","size":14,"c":"force2"},{"t":"text","p":[227,188],"s":"B","size":14,"c":"force2"},{"t":"text","p":[200,216],"s":"large","size":14.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[283.0,67.3,48.0,128.7],"c":"force","r":3},{"t":"text","p":[307,59.3],"s":"78%","size":14,"c":"force"},{"t":"text","p":[307,188],"s":"A","size":14,"c":"force"},{"t":"rect","vuoto":true,"p":[337.0,59.7,48.0,136.3],"c":"force2","r":3},{"t":"text","p":[361,51.7],"s":"83%","size":14,"c":"force2"},{"t":"text","p":[361,188],"s":"B","size":14,"c":"force2"},{"t":"text","p":[334,216],"s":"total","size":14.5,"c":"muted"},{"t":"text","p":[222,238],"s":"the width is the number of patients","size":13.5,"c":"muted"}]}
---
$$\begin{aligned}\text{A: }&\parte{p}{0.931}\cdot\parte{w}{0.51}+\parte{g}{0.730}\cdot\parte{w}{0.49}\approx 0.83\\ \text{B: }&0.867\cdot 0.51+0.688\cdot 0.49\approx 0.78\end{aligned}$$

[p] $0.931$ : the success of A in small stones
[g] $0.730$ : the success of A in large stones
[w] $0.51,\ 0.49$ : the shares of small and large stones among all patients, the same for the two treatments
:::

The best way to remove confounders, known and unknown, is random assignment. If a coin decides who receives the treatment, the two groups have on average the same composition, and the comparison of the totals is honest. It is the principle of controlled clinical trials and of A/B tests on websites.

| Trap | What happens | Remedy |
|---|---|---|
| confounder | $Z$ moves $X$ and $Y$ | separate the groups, or assign at random |
| selection | only certain combinations of $X$ and $Y$ are observed | ask who is missing from the data |
| measurement noise | the observed correlation is weaker than the true one | measure better, or repeat |
| many trials | among a thousand pairs some look linked | check on new data |

::: legge Attenuation
If we observe $X'=X+\varepsilon$, with independent noise of variance $\sigma_\varepsilon^2$, then $\rho(X',Y)=\rho(X,Y)\,\sqrt{\dfrac{\sigma_X^2}{\sigma_X^2+\sigma_\varepsilon^2}}$.
:::

::: approfondimento Berkson's paradox
In 1946 Joseph Berkson noticed that among the patients of a hospital two independent diseases can look linked. To be admitted one is enough: whoever is in hospital without the first almost certainly has the second, and a negative correlation arises. The entrance door selects, and the selection produces the link. The same happens between talent and luck in those who have been successful, between beauty and skill in famous actors, between speed and accuracy in the programs that people go on using. Outside the door the link vanishes. Before interpreting a correlation it is best to ask how those data arrived on the table.
:::

## The proofs {#dimostrazione}

**The paradox requires different weights.** Let $a_z=P(Y=1\mid A,z)$ and $b_z$ the same for B, with $a_z>b_z$ in every group. With the same weights $w_z$ we have $\sum_zw_za_z-\sum_zw_zb_z=\sum_zw_z(a_z-b_z)>0$. If the total is reversed, the weights of the two treatments are different, and the composition of the groups depends on the treatment. $\square$

**The attenuation.** $\operatorname{Cov}(X+\varepsilon,Y)=\operatorname{Cov}(X,Y)$, because the noise is independent of $Y$. The variance instead grows to $\sigma_X^2+\sigma_\varepsilon^2$. Dividing, $\rho(X',Y)=\tfrac{\operatorname{Cov}(X,Y)}{\sigma_Y\sqrt{\sigma_X^2+\sigma_\varepsilon^2}}=\rho(X,Y)\tfrac{\sigma_X}{\sqrt{\sigma_X^2+\sigma_\varepsilon^2}}$. $\square$

**A single confounder.** If $X=aZ+\varepsilon_1$ and $Y=bZ+\varepsilon_2$, with independent noises, then $\operatorname{Cov}(X,Y)=ab\operatorname{Var}(Z)$, different from zero although neither of the two acts on the other. With $Z$ fixed, only the noises remain and the covariance disappears. $\square$

## Worked examples {#esempi}

::: esempio Mortality and severity of the patients
A large hospital has a mortality of $3\%$, a small one of $2\%$. In the large one $600$ patients in a thousand are serious, with mortality $4.5\%$, and the others have mortality $0.75\%$; in the small one the serious are $100$ in a thousand, with mortality $6.5\%$, and the others have mortality $1.5\%$. Which is safer?

**The totals.** Large: $27+3=30$ in a thousand. Small: $6.5+13.5=20$ in a thousand.

**The right comparison.** For a serious patient $4.5\%$ against $6.5\%$; for a mild one $0.75\%$ against $1.5\%$. The large one is safer for everybody.

**The reading.** A ranking based on the totals would reward whoever treats easy cases, and would push hospitals to avoid serious ones.
:::

::: esempio Attenuation due to measurement noise
Hours of sleep and quickness of reflexes have correlation $0.6$. Sleep is measured with an imprecise questionnaire: the error has the same variance as the quantity. What correlation is observed?

**The factor.** $\sqrt{\tfrac{1}{1+1}}\approx 0.707$.

**The correlation.** $0.6\cdot 0.707\approx 0.42$; the variance explained drops from $36\%$ to $18\%$.

**The remedy.** With the mean of four independent measurements the variance of the error drops to a quarter, and the observed correlation climbs back to $0.6\sqrt{0.8}\approx 0.54$.
:::

::: esempio Spurious correlations in multiple comparisons
A thousand pairs of quantities that in reality ignore each other are compared, and every pair with a link so strong that it would occur by chance one time in a hundred is called “interesting”. How many turn up?

**The mean.** $1000\cdot 0.01=10$ discoveries, all false.

**At least one.** $1-0.99^{1000}\approx 0.99996$: practically certain.

**The remedy.** Repeat the check of the ten on new data: on average one survives for every ten series of this kind.
:::

The program draws independent talent and luck and looks only at those with a high sum.

```python A selection creates a link
import random

def correlation(pairs):
    n = len(pairs)
    mx = sum(x for x, _ in pairs) / n
    my = sum(y for _, y in pairs) / n
    c = sum((x - mx) * (y - my) for x, y in pairs)
    vx = sum((x - mx) ** 2 for x, _ in pairs)
    vy = sum((y - my) ** 2 for _, y in pairs)
    return c / (vx * vy) ** 0.5

random.seed(4)
everyone = [(random.gauss(0, 1), random.gauss(0, 1)) for _ in range(100_000)]
famous = [(x, y) for x, y in everyone if x + y > 2]
print("everyone:", len(everyone), abs(round(correlation(everyone), 1)))
print("famous:  ", round(len(famous) / 1000), "%", round(correlation(famous), 1))
>>> uscita
everyone: 100000 0.0
famous:   8 % -0.7
```

In the population there is no link. Among the famous those with little talent have had a lot of luck, and the correlation is strongly negative.

## Common mistakes {#errori}

::: errore Stratification by a consequence
Separating by $Z$ helps if $Z$ is a common cause. If $Z$ is a consequence of $X$ and $Y$, like admission to hospital, separating creates the link we wanted to avoid. The choice depends on how the phenomenon works, and the numbers alone leave it open.
:::

::: errore Correlation confused with effect size
A correlation of $0.95$ can accompany a tiny effect, measured with great precision. The size is in the slope of the line.
:::

::: errore Absence of cause inferred from a weak correlation
Measurement noise lowers it, and an effect that is strong in a few cases is diluted in the mean.
:::

## Exercises {#esercizi}

::: esercizio Identification of a common cause [base]
Propose a plausible common cause for each pair. (a) Number of firefighters called and damage from the fire. (b) Children's shoe size and reading ability. (c) Number of storks and of births in the regions of Europe.
>>> soluzione
**(a)** The size of the fire.
---
**(b)** Age.
---
**(c)** The area of the region, and life in the countryside: large territories have more of everything.
:::

::: esercizio Standardisation of a comparison [base]
Method A succeeds in $18$ easy cases out of $20$ and in $40$ hard ones out of $80$; B in $64$ easy out of $80$ and in $8$ hard out of $20$. Compare the totals and the single groups, then recalculate with equal weights for easy and hard.
>>> soluzione
**The totals.** A: $58\%$. B: $72\%$.
---
**The groups.** Easy $90\%$ against $80\%$; hard $50\%$ against $40\%$: A wins in both.
---
**With equal weights.** A $70\%$, B $60\%$.
:::

::: esercizio Correlation produced by a confounder [medio]
$Z$, $\varepsilon_1$, $\varepsilon_2$ are independent with variance $1$; $X=Z+\varepsilon_1$ and $Y=Z+\varepsilon_2$. What is the correlation between $X$ and $Y$? And with $X=2Z+\varepsilon_1$?
>>> soluzione
**The first case.** Covariance $1$, variances $2$ and $2$: $\rho=\tfrac12$.
---
**The second.** Covariance $2$, variances $5$ and $2$: $\tfrac2{\sqrt{10}}\approx 0.63$.
---
**The reading.** A considerable correlation, and neither of the two acts on the other.
:::

::: esercizio Correlation induced by selection [medio]
Two independent diseases each affect $10\%$ of people. Whoever has at least one is admitted to hospital. Among the patients, how likely is it to have the second for those who have the first? And for those without the first?
>>> soluzione
**Those with the first.** They are admitted anyway: the second has probability $10\%$.
---
**Those without the first.** They are in hospital only if they have the second: $100\%$.
---
**The conclusion.** Inside the hospital the first disease seems to protect from the second. Outside they are independent.
:::

::: esercizio Construction of a Simpson reversal [avanzato]
In easy cases A succeeds with probability $0.9$ and B with $0.8$; in hard ones $0.5$ and $0.4$. Let $f$ be the share of easy cases treated with A and $g$ that with B. For which $f$ and $g$ does the total of B exceed that of A?
>>> soluzione
**The totals.** A: $0.5+0.4f$. B: $0.4+0.4g$.
---
**The condition.** $0.4g>0.1+0.4f$, that is $g-f>0.25$.
---
**In general.** The reversal needs an imbalance in composition larger than the advantage of the treatment divided by the difference in difficulty between the groups: $\tfrac{0.1}{0.4}$.
---
**The use.** If we estimate how unbalanced an unknown confounder can be, we understand whether it is enough to explain the observed effect.
:::

## Did you get it? {#domande}

::: domanda Function of random assignment
In a study the treatment is assigned by tossing a coin. Why?
( ) To have two groups of the same size. | Equal size can also be obtained by choosing; chance is for something else.
(x) To make the composition of the groups similar, even for what no one has measured. | Chance ignores every characteristic of the patients, and so breaks the links with the confounders.
( ) To rule out that the result is due to chance. | Random fluctuations remain, and are assessed with statistics.
:::

::: domanda Conditioning on a common effect
Among the graduates of a very selective course those who studied less turn out to be more gifted. In the population the two traits are independent. The explanation?
( ) Studying reduces talent. | The link comes from the selection, and is absent outside the course.
( ) Talent takes away the wish to study. | It is possible, and the data can be explained without it.
(x) Those who graduate have enough of one or the other. | Among those selected, little study reveals a lot of talent.
:::

::: domanda Effect of noise on the correlation
A noisy instrument measures $X$. Compared with the true correlation, on average the observed one is:
(x) Closer to zero. | Noise increases the variance of $X$ and leaves the covariance the same.
( ) Larger. | Noise independent of $Y$ adds only spread.
( ) The same: the errors compensate. | They compensate in the mean of $X$, while the variance grows.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A total can reverse the verdict of all its groups, if the composition is different.
- For a common cause we compare under equal conditions, or assign at random.
- Selection creates links, measurement noise weakens them.
- Correlation is a clue to be interpreted with an idea of how the data came about.
:::

**Before this lesson**: [Sums, prediction, conditional mean](unit:variabili-congiunte-3).

**After this lesson**: [Stability of the sample mean](unit:teoremi-limite-1).

**Further reading**: J. Pearl and D. Mackenzie, *The Book of Why*; C. R. Charig and others, “Comparison of treatment of renal calculi”, *British Medical Journal*, 1986, the source of the data on kidney stones.
