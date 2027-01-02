---
unit: classificazione-3
titolo: Choice of the threshold and the ROC curve
sottotitolo: False alarms, missed cases and what they cost
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Trade-off between false alarms and misses
A screening gives every person a score: the higher it is, the more likely the disease. With a low threshold you find almost all the ill and call back hundreds of healthy people. With a high one you call back few healthy people and let many ill ones go. Which is the right threshold?
:::

The data alone are silent. The answer depends on how much the two errors cost, and that is decided by whoever will use the screening. Statistics can do two things: show all the possible trades, and find the best one once the costs are stated.

## The idea in words {#idea}

::: idea The fishing net
A net with a fine mesh catches all the large fish and very many small ones to throw back. One with a wide mesh catches only large fish and lets half of them escape. No mesh is right in absolute terms. It depends on how much a large fish is worth and how much effort it takes to throw back the small ones.
:::

A better net, made of another material, can catch more large ones **and** fewer small ones. Changing the mesh is moving the threshold. Changing the material is improving the score.

The analogy has two limits.

- The fisherman sees what he has caught. Whoever uses a screening often will never know who escaped.
- In the sea the large fish are always in similar proportion. The frequency of a disease changes from place to place, and with it the meaning of an alarm.

## The guided experiment {#esperimento}

::: previsione Threshold with asymmetric costs
In the laboratory there are a hundred ill people and four hundred healthy ones. If a missed case costs as much as a false alarm, the best threshold is $1.63$. What happens if it costs twenty times as much?
( ) It rises, to be surer of every alarm.
( ) It stays the same: the score is the same.
(x) It falls a lot, and we accept many more false alarms.
( ) It falls slightly, because the ill are few.
>>> esito
It falls to $0.11$. The missed cases go from $49$ to $3$, the false alarms from $12$ to $186$: at those costs it is a good bargain.
:::

::: laboratorio classifica
{"vista":"soglia"}
---
Move the threshold and follow the point on the curve. Then change the cost of a missed case and have the cheapest threshold found for you. At what cost does it pay to declare almost everyone ill?
:::

## The formalism {#formalismo}

With a threshold $t$ we declare positive whoever has score $s\ge t$. Every case falls into one of four boxes.

| | declared positive | declared negative |
|---|---|---|
| **positive** | true positives, $VP$ | false negatives, $FN$ |
| **negative** | false positives, $FP$ | true negatives, $VN$ |

::: lettura Three questions, three shares
{"w":392,"h":218,"items":[{"t":"poly","pts":[[166,176],[166.0,131.7],[170.6,128.2],[175.2,125.0],[179.8,122.1],[184.4,119.7],[189.0,117.6],[193.6,116.2],[198.2,115.3],[202.8,115.0],[207.4,115.3],[212.0,116.2],[216.6,117.6],[221.2,119.7],[225.8,122.1],[230.4,125.0],[235.0,128.2],[239.6,131.7],[244.2,135.3],[248.8,139.0],[253.4,142.7],[258.0,146.3],[262.6,149.8],[267.2,153.1],[271.8,156.2],[276.4,159.0],[281.0,161.6],[285.6,163.9],[290.2,166.0],[294.8,167.7],[299.4,169.3],[304.0,170.6],[308.6,171.7],[313.2,172.6],[317.8,173.3],[322.4,173.9],[327.0,174.4],[331.6,174.8],[336.2,175.1],[340.8,175.3],[345.4,175.5],[350.0,175.6],[350,176]],"close":true,"fill":true,"c":"force","parte":"r"},{"t":"poly","pts":[[166,176],[166.0,110.2],[168.8,114.1],[171.5,118.0],[174.3,121.9],[177.0,125.7],[179.8,129.4],[182.6,133.0],[185.3,136.4],[188.1,139.7],[190.8,142.8],[193.6,145.8],[196.4,148.6],[199.1,151.3],[201.9,153.7],[204.6,156.0],[207.4,158.2],[210.2,160.1],[212.9,161.9],[215.7,163.5],[218.4,165.0],[221.2,166.4],[224.0,167.6],[226.7,168.6],[229.5,169.6],[232.2,170.5],[235.0,171.2],[237.8,171.9],[240.5,172.5],[243.3,173.0],[246.0,173.5],[248.8,173.8],[251.6,174.2],[254.3,174.5],[257.1,174.7],[259.8,174.9],[262.6,175.1],[265.4,175.3],[268.1,175.4],[270.9,175.5],[273.6,175.6],[276.4,175.7],[276.4,176]],"close":true,"fill":true,"c":"force2","parte":"f"},{"t":"line","p":[14,176,380,176],"c":"muted","w":1.6},{"t":"poly","pts":[[14.2,168.3],[18.7,166.4],[23.2,164.1],[27.8,161.5],[32.3,158.4],[36.8,154.8],[41.3,150.9],[45.9,146.4],[50.4,141.5],[54.9,136.1],[59.4,130.4],[64.0,124.3],[68.5,118.0],[73.0,111.6],[77.5,105.1],[82.1,98.8],[86.6,92.7],[91.1,86.9],[95.6,81.7],[100.1,77.1],[104.7,73.4],[109.2,70.4],[113.7,68.5],[118.2,67.6],[122.8,67.7],[127.3,68.8],[131.8,71.0],[136.3,74.1],[140.9,78.1],[145.4,82.8],[149.9,88.2],[154.4,94.0],[158.9,100.2],[163.5,106.6],[168.0,113.0],[172.5,119.4],[177.0,125.7],[181.6,131.7],[186.1,137.3],[190.6,142.6],[195.1,147.4],[199.7,151.8],[204.2,155.7],[208.7,159.1],[213.2,162.1],[217.8,164.7],[222.3,166.8],[226.8,168.7],[231.3,170.2],[235.8,171.4],[240.4,172.5],[244.9,173.3],[249.4,173.9],[253.9,174.4],[258.5,174.8],[263.0,175.1],[267.5,175.4],[272.0,175.5],[276.6,175.7],[281.1,175.8],[285.6,175.8]],"c":"force2","w":3},{"t":"poly","pts":[[55.6,175.6],[60.8,175.5],[66.0,175.3],[71.2,175.0],[76.5,174.6],[81.7,174.1],[86.9,173.4],[92.1,172.6],[97.3,171.6],[102.5,170.3],[107.7,168.8],[112.9,166.9],[118.2,164.8],[123.4,162.3],[128.6,159.4],[133.8,156.2],[139.0,152.7],[144.2,148.9],[149.4,144.9],[154.7,140.7],[159.9,136.5],[165.1,132.4],[170.3,128.4],[175.5,124.8],[180.7,121.6],[185.9,118.9],[191.1,116.9],[196.4,115.6],[201.6,115.0],[206.8,115.2],[212.0,116.2],[217.2,117.9],[222.4,120.3],[227.6,123.2],[232.9,126.7],[238.1,130.5],[243.3,134.6],[248.5,138.7],[253.7,142.9],[258.9,147.0],[264.1,150.9],[269.3,154.6],[274.6,157.9],[279.8,160.9],[285.0,163.6],[290.2,166.0],[295.4,168.0],[300.6,169.6],[305.8,171.0],[311.1,172.2],[316.3,173.1],[321.5,173.8],[326.7,174.4],[331.9,174.8],[337.1,175.1],[342.3,175.4],[347.5,175.6],[352.8,175.7],[358.0,175.8],[363.2,175.9],[368.4,175.9]],"c":"force","w":3},{"t":"line","p":[166,30,166,188],"c":"accent","w":3,"parte":"p"},{"t":"text","p":[166,20],"s":"threshold","size":15.5,"c":"accent","parte":"p"},{"t":"text","p":[51.0,56],"s":"healthy","size":16,"c":"force2"},{"t":"text","p":[267.2,98],"s":"ill","size":16,"c":"force"},{"t":"arrow","p":[174,204,262,204],"c":"accent","w":2.4,"parte":"p"},{"t":"text","p":[270,209],"s":"alarm","size":15,"c":"accent","a":"start","parte":"p"}]}
---
A value measured in the healthy and in the ill. To the right of the threshold the alarm goes off: under the bell of the ill we count those found, under that of the healthy those disturbed.

$$\parte{r}{\text{recall}=\frac{VP}{VP+FN}}\qquad \parte{f}{\text{false alarms}=\frac{FP}{FP+VN}}\qquad \parte{p}{\text{precision}=\frac{VP}{VP+FP}}$$

[r] recall : among the ill, how many I find
[f] false alarms : among the healthy, how many I disturb
[p] precision : among the alarms, how many are true
:::

Recall and false alarms are calculated inside a single group, so they stay the same if the frequency of the ill changes. Precision mixes the two groups and is strongly affected by it, as Bayes' theorem already taught.

**The curve of all the trades.** Lowering the threshold from $+\infty$ to $-\infty$, the point (false alarms, recall) climbs from $(0,0)$ to $(1,1)$. The path is called the **ROC** curve. A useless score gives the diagonal. A perfect one passes through the corner $(0,1)$.

::: legge Probabilistic interpretation of the area
The area under the ROC curve is the probability that a positive taken at random has a higher score than a negative taken at random, counting ties as one half.
:::

::: legge Minimum-cost threshold
Let $p$ be the probability that a case is positive, $c_M$ the cost of a missed case, $c_A$ that of a false alarm. It pays to raise the alarm when $p>\tfrac{c_A}{c_A+c_M}$.
:::

With equal costs the threshold is $\tfrac12$. If missing costs nine times as much, it is $\tfrac1{10}$. The rule asks for reliable probabilities; if we have only a score, we try every threshold on the choosing data and keep the one with the lowest total cost.

**A single number?** The area summarises all the thresholds, even those nobody would use. The harmonic mean of precision and recall, $F_1=\tfrac{2VP}{2VP+FP+FN}$, ignores the true negatives and gives the same weight to the two shares. Both are useful for a quick comparison. To decide we go back to the costs.

::: approfondimento Origin of the ROC curve
During the Second World War whoever sat in front of a radar had to decide whether a blob on the screen was an aircraft or a disturbance. In the fifties engineers formalised the problem as the detection of a signal in noise, and the curve took the name of *receiver operating characteristic*. Psychologists used it at once to separate two things that were being confused: how well a person hears a faint sound, and how inclined they are to say “I heard it”. The first is the curve, the second is the point chosen on it.
:::

## The proofs {#dimostrazione}

**The area.** Let $n_1$ be the positives and $n_0$ the negatives, with all scores different. Going through the cases from the highest score, at every positive the curve rises by $\tfrac1{n_1}$, at every negative it advances by $\tfrac1{n_0}$. The area is the sum of the strips created by the negatives: each is $\tfrac1{n_0}$ wide and as high as the share of positives already met, that is with a higher score. In all we have $\tfrac{1}{n_0n_1}$ times the number of pairs in which the positive exceeds the negative. $\square$

**The threshold.** Raising the alarm costs on average $(1-p)c_A$, staying silent costs $p\,c_M$. The alarm pays if $(1-p)c_A<p\,c_M$, that is $p>\tfrac{c_A}{c_A+c_M}$. $\square$

**The right slope.** With a share $\pi$ of positives, the cost per case is $c_M\pi(1-R)+c_A(1-\pi)F$, where $R$ is the recall and $F$ the share of false alarms. The points of equal cost lie on lines of slope $\tfrac{c_A(1-\pi)}{c_M\pi}$: the best point is the one where the curve touches the highest of them. $\square$

## Worked examples {#esempi}

::: esempio Measures from the confusion matrix
With threshold $1$, among a hundred ill people and four hundred healthy ones, the laboratory's screening gives $77$ true positives, $62$ false positives, $23$ false negatives, $338$ true negatives. What are the three shares?

**Recall.** $\tfrac{77}{100}=77\%$. **False alarms.** $\tfrac{62}{400}=15.5\%$.

**Precision.** $\tfrac{77}{139}\approx 55\%$: almost half the alarms are false.

**The reading.** The right answers are $83\%$. Telling everyone “healthy” would give $80\%$ without finding a single ill person.
:::

::: esempio Precision and prevalence
With those same shares, $77\%$ and $15.5\%$, the screening is used where the ill are $1$ in $200$. What is the precision?

**Out of a thousand people.** Five ill, of whom $3.85$ are found. Of the $995$ healthy ones, $154$ are alarmed.

**The precision.** $\tfrac{3.85}{158}\approx 2.4\%$.

**The reading.** The screening is the same. An alarm, here, almost always asks only for a second test.
:::

::: esempio Area under the curve as a count of pairs
Three positives have scores $0.9$, $0.6$, $0.4$. Four negatives have $0.7$, $0.4$, $0.3$, $0.1$. What is the area?

**The wins.** $0.9$ beats four, $0.6$ beats three, $0.4$ beats two and ties with one.

**The area.** $\tfrac{4+3+2.5}{12}\approx 0.79$.

**The reading.** The count is the same as that of Mann and Whitney for comparing two groups: the curve and that test measure the same thing.
:::

```python The cheapest threshold
from random import Random

chance = Random(4)
ill = [chance.gauss(1.8, 1) for _ in range(100)]
healthy = [chance.gauss(0, 1) for _ in range(400)]

wins = sum(m > s for m in ill for s in healthy)
print("area", f"{wins / 40000:.3f}")
for cost in (1, 5, 20):
    def bill(t):
        return cost * sum(m < t for m in ill) + sum(s >= t for s in healthy)
    t = min(ill + healthy, key=bill)
    missed = sum(m < t for m in ill)
    alarms = sum(s >= t for s in healthy)
    print(f"{cost:2} -> {t:5.2f}   {missed:3} {alarms:4}")
>>> uscita
area 0.887
 1 ->  1.53    36   36
 5 ->  0.77    11   96
20 ->  0.21     4  171
```

For every cost the program tries all the possible thresholds: between one score and the next the four boxes stay the same, so it is enough to try the scores themselves.

## Common mistakes {#errori}

::: errore Accuracy with unbalanced classes
If the positives are $1\%$, always saying “negative” is right $99\%$ of the time. With groups this different that share must be read next to recall and precision.
:::

::: errore Recall confused with precision
“It finds $95\%$ of the ill” and “$95\%$ of those who receive the alarm are ill” are different sentences. The first has the ill in the denominator, the second the alarms.
:::

::: errore Default threshold
Many programs declare positive whoever exceeds $0.5$. It is the right choice only if the two errors cost the same and the probabilities are reliable.
:::

## Exercises {#esercizi}

::: esercizio Computation of recall and precision [base]
$VP=40$, $FN=10$, $FP=30$, $VN=120$. Calculate recall, false alarms, precision and $F_1$.
>>> soluzione
**The first ones.** Recall $\tfrac{40}{50}=0.80$; false alarms $\tfrac{30}{150}=0.20$.
---
**The others.** Precision $\tfrac{40}{70}\approx 0.57$; $F_1=\tfrac{80}{120}\approx 0.67$.
:::

::: esercizio Optimal thresholds from the costs [base]
Find the threshold on the probability when (a) the two errors cost the same; (b) missing costs $4$ times a false alarm; (c) a false alarm costs $9$ times missing.
>>> soluzione
**(a)** $0.5$. **(b)** $\tfrac1{1+4}=0.2$.
---
**(c)** $\tfrac9{9+1}=0.9$. It is the case of someone blocking a payment: we want near certainty.
:::

::: esercizio Choice between crossing curves [medio]
Screening A passes through $(0.05,\,0.60)$ and $(0.30,\,0.80)$, screening B through $(0.05,\,0.40)$ and $(0.30,\,0.95)$. The positives are $20\%$. Which do you choose if missing costs as much as a false alarm? And if it costs $10$ times as much?
>>> soluzione
**The cost per case.** $c_M\cdot0.2(1-R)+0.8F$.
---
**Equal costs.** A: $0.08+0.04=0.12$ and $0.04+0.24=0.28$. B: $0.12+0.04=0.16$ and $0.01+0.24=0.25$. A wins at the first point.
---
**Ten to one.** A: $0.84$ and $0.64$. B: $1.24$ and $0.34$. B wins at the second point. The better screening depends on the use.
:::

::: esercizio Invariance under monotone transformations [medio]
In place of the score $s$ we use $s^3$, or $\sigma(s)$, or $-s$. What happens to the curve and to the area?
>>> soluzione
**The first two** are increasing: the order of the cases stays, and with it the curve and the area. Only the values of the thresholds change.
---
**The third** reverses the order: the area becomes $1$ minus the previous one. An area of $0.2$ points to a good score read the wrong way round.
:::

::: esercizio Area under the curve for two normals [avanzato]
The scores of the negatives are $N(0,1)$, those of the positives $N(d,1)$. Show that the area is $\Phi\big(\tfrac d{\sqrt2}\big)$ and calculate it for $d=1.8$. Which $d$ is needed to reach $0.95$?
>>> soluzione
**The difference.** Positive minus negative is normal with mean $d$ and variance $2$, so it is positive with probability $\Phi\big(\tfrac d{\sqrt2}\big)$.
---
**The value.** $\Phi(1.273)\approx 0.898$. The laboratory's five hundred cases give $0.900$.
---
**The other way.** $\Phi^{-1}(0.95)\approx 1.645$, so $d\approx 2.33$.
:::

## Did you get it? {#domande}

::: domanda Measures dependent on prevalence
The same screening, with the same threshold, moves from a hospital to a test for everyone, where the ill are much rarer. Which share changes most?
( ) Recall. | It is calculated among the ill alone, and is not affected by how many are healthy.
( ) The share of false alarms among the healthy. | It concerns the healthy alone: it stays the same.
(x) Precision. | With few ill people, almost all the alarms come from the healthy.
:::

::: domanda Meaning of an area of one half
A score has area $0.5$. What does it mean?
( ) It gets half the cases right, so it is fine for half the people. | The area concerns pairs of cases, and one half is what chance gives.
(x) It puts a positive ahead of a negative one time in two, like a coin. | A different score may work; this one does not order.
( ) The threshold is wrong. | The area looks at all the thresholds together.
:::

::: domanda Effects of a lower threshold
Lowering the threshold, what can we say with certainty?
(x) Recall and false alarms rise, or stay the same. | Whoever was already declared positive stays so, and others are added.
( ) Precision falls. | Usually yes, and it may rise if almost all the newly declared are ill.
( ) The area under the curve grows. | The curve stays the same: we move along it.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A score becomes a decision with a threshold, and the threshold depends on the costs.
- Recall and false alarms describe the screening; precision also depends on how many ill people there are.
- The ROC curve shows all the trades; its area is the probability of ordering a pair correctly.
- With reliable probabilities we raise the alarm above $\tfrac{c_A}{c_A+c_M}$.
:::

**Before this lesson**: [Logistic regression](unit:classificazione-2); [Trees, tables, likelihood ratios](unit:probabilita-e-teorema-di-bayes-3).

**After this lesson**: [Multiclass classification](unit:classificazione-4).

**Further reading**: T. Fawcett, “An Introduction to ROC Analysis”, *Pattern Recognition Letters*, 2006; D. M. Green, J. A. Swets, *Signal Detection Theory and Psychophysics*, 1966.
