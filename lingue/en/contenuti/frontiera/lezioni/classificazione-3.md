---
unit: classificazione-3
titolo: Choosing the threshold
sottotitolo: False alarms, missed cases and what they cost
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema An alarm that is too cautious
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

::: previsione A missed case costs twenty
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

::: definizione Three questions, three shares
$$\parte{r}{\text{recall}=\frac{VP}{VP+FN}}\qquad \parte{f}{\text{false alarms}=\frac{FP}{FP+VN}}\qquad \parte{p}{\text{precision}=\frac{VP}{VP+FP}}$$

[r] richiamo : recall : among the ill, how many I find
[f] falsi allarmi : false alarms : among the healthy, how many I disturb
[p] precisione : precision : among the alarms, how many are true
:::

Recall and false alarms are calculated inside a single group, so they stay the same if the frequency of the ill changes. Precision mixes the two groups and is strongly affected by it, as Bayes' theorem already taught.

**The curve of all the trades.** Lowering the threshold from $+\infty$ to $-\infty$, the point (false alarms, recall) climbs from $(0,0)$ to $(1,1)$. The path is called the **ROC** curve. A useless score gives the diagonal. A perfect one passes through the corner $(0,1)$.

::: legge The area under the curve is a probability
The area under the ROC curve is the probability that a positive taken at random has a higher score than a negative taken at random, counting ties as one half.
:::

::: legge The cheapest threshold
Let $p$ be the probability that a case is positive, $c_M$ the cost of a missed case, $c_A$ that of a false alarm. It pays to raise the alarm when $p>\tfrac{c_A}{c_A+c_M}$.
:::

With equal costs the threshold is $\tfrac12$. If missing costs nine times as much, it is $\tfrac1{10}$. The rule asks for reliable probabilities; if we have only a score, we try every threshold on the choosing data and keep the one with the lowest total cost.

**A single number?** The area summarises all the thresholds, even those nobody would use. The harmonic mean of precision and recall, $F_1=\tfrac{2VP}{2VP+FP+FN}$, ignores the true negatives and gives the same weight to the two shares. Both are useful for a quick comparison. To decide we go back to the costs.

::: approfondimento A curve born to listen for aircraft
During the Second World War whoever sat in front of a radar had to decide whether a blob on the screen was an aircraft or a disturbance. In the fifties engineers formalised the problem as the detection of a signal in noise, and the curve took the name of *receiver operating characteristic*. Psychologists used it at once to separate two things that were being confused: how well a person hears a faint sound, and how inclined they are to say “I heard it”. The first is the curve, the second is the point chosen on it.
:::

## The proofs {#dimostrazione}

**The area.** Let $n_1$ be the positives and $n_0$ the negatives, with all scores different. Going through the cases from the highest score, at every positive the curve rises by $\tfrac1{n_1}$, at every negative it advances by $\tfrac1{n_0}$. The area is the sum of the strips created by the negatives: each is $\tfrac1{n_0}$ wide and as high as the share of positives already met, that is with a higher score. In all we have $\tfrac{1}{n_0n_1}$ times the number of pairs in which the positive exceeds the negative. $\square$

**The threshold.** Raising the alarm costs on average $(1-p)c_A$, staying silent costs $p\,c_M$. The alarm pays if $(1-p)c_A<p\,c_M$, that is $p>\tfrac{c_A}{c_A+c_M}$. $\square$

**The right slope.** With a share $\pi$ of positives, the cost per case is $c_M\pi(1-R)+c_A(1-\pi)F$, where $R$ is the recall and $F$ the share of false alarms. The points of equal cost lie on lines of slope $\tfrac{c_A(1-\pi)}{c_M\pi}$: the best point is the one where the curve touches the highest of them. $\square$

## Worked examples {#esempi}

::: esempio Reading the four boxes
With threshold $1$, among a hundred ill people and four hundred healthy ones, the laboratory's screening gives $77$ true positives, $62$ false positives, $23$ false negatives, $338$ true negatives. What are the three shares?

**Recall.** $\tfrac{77}{100}=77\%$. **False alarms.** $\tfrac{62}{400}=15.5\%$.

**Precision.** $\tfrac{77}{139}\approx 55\%$: almost half the alarms are false.

**The reading.** The right answers are $83\%$. Telling everyone “healthy” would give $80\%$ without finding a single ill person.
:::

::: esempio The same screening, elsewhere
With those same shares, $77\%$ and $15.5\%$, the screening is used where the ill are $1$ in $200$. What is the precision?

**Out of a thousand people.** Five ill, of whom $3.85$ are found. Of the $995$ healthy ones, $154$ are alarmed.

**The precision.** $\tfrac{3.85}{158}\approx 2.4\%$.

**The reading.** The screening is the same. An alarm, here, almost always asks only for a second test.
:::

::: esempio The area by counting pairs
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

::: errore Judging by the share of right answers
If the positives are $1\%$, always saying “negative” is right $99\%$ of the time. With groups this different that share must be read next to recall and precision.
:::

::: errore Confusing recall and precision
“It finds $95\%$ of the ill” and “$95\%$ of those who receive the alarm are ill” are different sentences. The first has the ill in the denominator, the second the alarms.
:::

::: errore Leaving the threshold at one half
Many programs declare positive whoever exceeds $0.5$. It is the right choice only if the two errors cost the same and the probabilities are reliable.
:::

## Exercises {#esercizi}

::: esercizio From the boxes to the shares [base]
$VP=40$, $FN=10$, $FP=30$, $VN=120$. Calculate recall, false alarms, precision and $F_1$.
>>> soluzione
**The first ones.** Recall $\tfrac{40}{50}=0.80$; false alarms $\tfrac{30}{150}=0.20$.
---
**The others.** Precision $\tfrac{40}{70}\approx 0.57$; $F_1=\tfrac{80}{120}\approx 0.67$.
:::

::: esercizio Thresholds from costs [base]
Find the threshold on the probability when (a) the two errors cost the same; (b) missing costs $4$ times a false alarm; (c) a false alarm costs $9$ times missing.
>>> soluzione
**(a)** $0.5$. **(b)** $\tfrac1{1+4}=0.2$.
---
**(c)** $\tfrac9{9+1}=0.9$. It is the case of someone blocking a payment: we want near certainty.
:::

::: esercizio Two curves that cross [medio]
Screening A passes through $(0.05,\,0.60)$ and $(0.30,\,0.80)$, screening B through $(0.05,\,0.40)$ and $(0.30,\,0.95)$. The positives are $20\%$. Which do you choose if missing costs as much as a false alarm? And if it costs $10$ times as much?
>>> soluzione
**The cost per case.** $c_M\cdot0.2(1-R)+0.8F$.
---
**Equal costs.** A: $0.08+0.04=0.12$ and $0.04+0.24=0.28$. B: $0.12+0.04=0.16$ and $0.01+0.24=0.25$. A wins at the first point.
---
**Ten to one.** A: $0.84$ and $0.64$. B: $1.24$ and $0.34$. B wins at the second point. The better screening depends on the use.
:::

::: esercizio Any score at all [medio]
In place of the score $s$ we use $s^3$, or $\sigma(s)$, or $-s$. What happens to the curve and to the area?
>>> soluzione
**The first two** are increasing: the order of the cases stays, and with it the curve and the area. Only the values of the thresholds change.
---
**The third** reverses the order: the area becomes $1$ minus the previous one. An area of $0.2$ points to a good score read the wrong way round.
:::

::: esercizio Two bells and their area [avanzato]
The scores of the negatives are $N(0,1)$, those of the positives $N(d,1)$. Show that the area is $\Phi\big(\tfrac d{\sqrt2}\big)$ and calculate it for $d=1.8$. Which $d$ is needed to reach $0.95$?
>>> soluzione
**The difference.** Positive minus negative is normal with mean $d$ and variance $2$, so it is positive with probability $\Phi\big(\tfrac d{\sqrt2}\big)$.
---
**The value.** $\Phi(1.273)\approx 0.898$. The laboratory's five hundred cases give $0.900$.
---
**The other way.** $\Phi^{-1}(0.95)\approx 1.645$, so $d\approx 2.33$.
:::

## Did you get it? {#domande}

::: domanda What changes with the frequency
The same screening, with the same threshold, moves from a hospital to a test for everyone, where the ill are much rarer. Which share changes most?
( ) Recall. | It is calculated among the ill alone, and is not affected by how many are healthy.
( ) The share of false alarms among the healthy. | It concerns the healthy alone: it stays the same.
(x) Precision. | With few ill people, almost all the alarms come from the healthy.
:::

::: domanda An area of one half
A score has area $0.5$. What does it mean?
( ) It gets half the cases right, so it is fine for half the people. | The area concerns pairs of cases, and one half is what chance gives.
(x) It puts a positive ahead of a negative one time in two, like a coin. | A different score may work; this one does not order.
( ) The threshold is wrong. | The area looks at all the thresholds together.
:::

::: domanda Lowering the threshold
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

**Before this lesson**: [From the line to probability](unit:classificazione-2); [Trees, tables, ratios](unit:probabilita-e-teorema-di-bayes-3).

**After this lesson**: [Ten classes, written by hand](unit:classificazione-4).

**Further reading**: T. Fawcett, “An Introduction to ROC Analysis”, *Pattern Recognition Letters*, 2006; D. M. Green, J. A. Swets, *Signal Detection Theory and Psychophysics*, 1966.
