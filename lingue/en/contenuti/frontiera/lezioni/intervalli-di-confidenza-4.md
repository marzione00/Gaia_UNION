---
unit: intervalli-di-confidenza-4
titolo: Interpretation of the margin of error
sottotitolo: Polls, overlapping bars and many studies on the same question
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Lead between two options of a poll
A poll of a thousand listeners gives song A $46\%$ and song B $43\%$, with a “margin of error of $3$ points”. Three newspaper headlines: “A is in the lead”, “Technical tie”, “The margin equals the gap: A won by a hair”. Which is justified?
:::

The declared margin concerns one percentage at a time. The gap is another quantity, with an error of its own, almost double. Whoever reads numbers with a margin must always ask three things: what the error is of, what it leaves out, and what the other studies say.

## The idea in words {#idea}

::: idea The margin covers a single risk
A margin of error describes how much the number would change by choosing at random another thousand people in the same way. It is silent about everything else: who refuses to answer, a badly worded question, a list from which half the public is missing. It is the part of the uncertainty that we know how to calculate.
:::

It is like the precision written on a thermometer: “$\pm 0.1$ degrees”. It holds if the thermometer is in the shade and in the open air. Leaning on a wall in the sun it is ten degrees off, and the label stays the same.

The analogy has two limits.

- The wall in the sun can be seen. The biases of a poll are often discovered only by comparing several polls, or after the event.
- The thermometer has an error due to the factory. The margin of a poll depends on the number of answers, and that of a subgroup is much larger.

## The guided experiment {#esperimento}

::: previsione Overlap of two intervals
Two independent means have $95\%$ intervals $[8.0;\ 12.0]$ and $[11.0;\ 15.0]$. They overlap. What can be said of the difference between the two quantities?
( ) That it could be zero, because they have values in common.
(x) That at $95\%$ it is different from zero.
( ) Nothing, without knowing $n$.
( ) That it is exactly $3$.
>>> esito
The difference is $3$, and its margin is $2\sqrt2\approx 2.8$, smaller than the sum of the two margins, $4$: it is rare for both estimates to be very wrong and in opposite directions. The interval goes from $0.2$ to $5.8$ and leaves zero outside. Two separate intervals imply a difference; two overlapping intervals leave the question open, and to close it we calculate the interval of the difference.
:::

::: laboratorio intervalli
{"vista":"studi","scelte":[{"nome":"Six studies in agreement","studi":[{"nome":"Study 1","stima":-3.2,"errore":1.8},{"nome":"Study 2","stima":-1.1,"errore":1.2},{"nome":"Study 3","stima":-4.5,"errore":2.6},{"nome":"Study 4","stima":-2.0,"errore":0.9},{"nome":"Study 5","stima":0.4,"errore":2.1},{"nome":"Study 6","stima":-2.8,"errore":1.5}]},{"nome":"Five studies in disagreement","studi":[{"nome":"Study 1","stima":-6,"errore":1},{"nome":"Study 2","stima":-0.5,"errore":1.2},{"nome":"Study 3","stima":-5,"errore":1.6},{"nome":"Study 4","stima":0.5,"errore":0.9},{"nome":"Study 5","stima":-3,"errore":1.4}]}],"neutro":0,"grandezza":"change in blood pressure"}
---
The data are constructed: each row is a study of the same drug, the diamond is their weighted mean. In the first group how many studies, taken alone, exclude zero? And together? In the second switch on the variety between the studies: what happens to the diamond?
:::

In the first group five studies out of six, on their own, leave zero inside, and yet all together they give a reduction of $2.0$ with interval from $0.9$ to $3.1$. Counting “five negative studies and one positive” would be a serious error. In the second group the studies contradict one another more than their margins allow, and the simple mean hides the most interesting fact.

## The formalism {#formalismo}

**A percentage.** The margin at $95\%$ is $1.96\sqrt{\tfrac{p(1-p)}n}$, at most $\tfrac{0.98}{\sqrt n}$, that is about $\tfrac1{\sqrt n}$: $10$ points with a hundred answers, $5$ with four hundred, $3$ with a thousand.

**The gap within the same poll.** Whoever chooses A takes an answer away from B: the two shares are linked, and the standard error of $\hat p_A-\hat p_B$ is $\sqrt{\tfrac{p_A+p_B-(p_A-p_B)^2}n}$. When the two shares cover almost everything, the margin is about double that of a single one.

::: lettura Two intervals and their difference
{"w":424,"h":204,"items":[{"t":"line","p":[20,118,404,118],"c":"muted","w":1.6},{"t":"line","p":[140,114,140,122],"c":"muted","w":1.4},{"t":"text","p":[140,138],"s":"5","size":13.5,"c":"muted"},{"t":"line","p":[260,114,260,122],"c":"muted","w":1.4},{"t":"text","p":[260,138],"s":"10","size":13.5,"c":"muted"},{"t":"line","p":[380,114,380,122],"c":"muted","w":1.4},{"t":"text","p":[380,138],"s":"15","size":13.5,"c":"muted"},{"t":"line","p":[213.0,44,307.0,44],"c":"force","w":5,"parte":"a"},{"t":"circle","p":[260,44,6.5],"c":"force","parte":"a"},{"t":"text","p":[260,30],"s":"A","size":16,"c":"force","parte":"a"},{"t":"line","p":[285.0,82,379.0,82],"c":"force2","w":5,"parte":"b"},{"t":"circle","p":[332,82,6.5],"c":"force2","parte":"b"},{"t":"text","p":[332,68],"s":"B","size":16,"c":"force2","parte":"b"},{"t":"line","p":[25.5,166,158.5,166],"c":"force3","w":5,"parte":"d"},{"t":"circle","p":[92,166,6.5],"c":"force3","parte":"d"},{"t":"text","p":[92,152],"s":"B − A","size":16,"c":"force3","parte":"d"},{"t":"line","p":[20,118,20,190],"c":"accent","w":2.2,"dash":true,"parte":"z"},{"t":"text","p":[27,194],"s":"0","size":16,"c":"accent","a":"start","parte":"z"}]}
---
$$\parte{d}{3}\pm\sqrt{\parte{a}{1.96^2}+\parte{b}{1.96^2}}=\parte{d}{3}\pm 2.77$$

[a] $10\pm 1.96$ : the first quantity, with standard error $1$
[b] $13\pm 1.96$ : the second, which overlaps with the first between $11.04$ and $11.96$
[d] $B-A$ : the interval of the difference, from $0.23$ to $5.77$
[z] $0$ : no difference: it stays outside
:::

::: definizione Weighted mean of the studies
If $k$ independent studies estimate the same quantity with estimates $y_i$ and standard errors $e_i$, the most precise combination weighs each with $w_i=\tfrac1{e_i^2}$: $\bar y=\dfrac{\sum w_iy_i}{\sum w_i}$, with standard error $\dfrac1{\sqrt{\sum w_i}}$. The quantity $Q=\sum w_i(y_i-\bar y)^2$ measures the disagreement: with studies in agreement it is about $k-1$.
:::

When $Q$ is much larger than $k-1$ the studies measure slightly different things: other patients, other doses. Then we add to each $e_i^2$ a variance $\tau^2$ between the studies. The weights become more similar and the interval widens. In the second group of the laboratory $Q=28.7$ with four degrees of freedom, and the interval passes from $[-3.4;\,-1.4]$ to $[-5.5;\ 0.0]$.

::: approfondimento Youden and underestimated uncertainties
In an article that appeared in $1972$, after his death, the statistician William Youden lined up fifteen measurements of the mean distance between the Earth and the Sun, published between $1895$ and $1961$. Each declared its own limits of error, and each fell outside the limits of the one before it. The authors were excellent astronomers. Their margins described the repeatability of their own instrument and ignored the systematic errors, which changed from one method to another. The remedy proposed by Youden still holds: have the same thing measured by different laboratories and look at how much they contradict one another.
:::

## The proofs {#dimostrazione}

**The error of the gap.** To each answer we associate $D=1$ if it chooses A, $-1$ if it chooses B, $0$ otherwise. $E(D)=p_A-p_B$ and $E(D^2)=p_A+p_B$, so $\operatorname{Var}(D)=p_A+p_B-(p_A-p_B)^2$. The observed gap is the mean of $n$ independent copies of $D$. $\square$

**The best weights.** With $\sum a_i=1$ the variance of $\sum a_iy_i$ is $\sum a_i^2e_i^2$. By the Cauchy and Schwarz inequality

$$1=\Big(\sum_ia_ie_i\cdot\frac1{e_i}\Big)^2\le\sum_ia_i^2e_i^2\cdot\sum_i\frac1{e_i^2},$$

with equality when $a_ie_i$ is proportional to $\tfrac1{e_i}$, that is $a_i\propto\tfrac1{e_i^2}$. The minimum variance is $\tfrac1{\sum w_i}$, smaller than that of any single study. $\square$

## Worked examples {#esempi}

::: esempio Interval for a lead
A thousand answers, A at $46\%$ and B at $43\%$. Find the interval at $95\%$ for the gap and choose the headline.

**The standard error.** $\sqrt{\tfrac{0.89-0.0009}{1000}}\approx 0.0298$.

**The interval.** $3\pm 5.8$ points: from $-2.8$ to $+8.8$.

**The headline.** None of the three. “A slight favourite” is honest: the data are somewhat more probable if A is ahead, and very compatible with the opposite. “Tie” would say that the two songs have the same chances, and the data say otherwise.
:::

::: esempio Practical relevance and significance
Four treatments against headache are compared with a placebo. The minutes of pain saved are: $[1;\ 3]$, $[-5;\ 45]$, $[20;\ 40]$, $[-2;\ 2]$. Below ten minutes a patient notices nothing. What do we conclude?

**The first.** The effect exists and is too small to matter.

**The second.** It may be useless or excellent: more data are needed.

**The third.** The effect exists and is important.

**The fourth.** Absence of useful effects, proven: the whole interval lies below ten minutes.

**The reading.** The second and the fourth both contain zero and say opposite things. The width of the interval distinguishes “we do not know” from “it is of little account”.
:::

The program joins the six studies of the laboratory.

```python Six studies together
from math import sqrt

studies = [(-3.2, 1.8), (-1.1, 1.2), (-4.5, 2.6), (-2.0, 0.9), (0.4, 2.1), (-2.8, 1.5)]
for y, e in studies:
    a, b = y - 1.96 * e, y + 1.96 * e
    zero = "zero inside" if a <= 0 <= b else "zero outside"
    print(f"{y:5.1f} [{a:5.1f}, {b:5.1f}] {zero}")
weights = [1 / e**2 for _, e in studies]
total = sum(weights)
m = sum(w * y for w, (y, _) in zip(weights, studies)) / total
Q = sum(w * (y - m) ** 2 for w, (y, _) in zip(weights, studies))
print("together", f"{m:.2f} [{m - 1.96 / sqrt(total):.2f}, {m + 1.96 / sqrt(total):.2f}]")
print("disagreement", f"{Q:.1f}", "expected", len(studies) - 1)
>>> uscita
 -3.2 [ -6.7,   0.3] zero inside
 -1.1 [ -3.5,   1.3] zero inside
 -4.5 [ -9.6,   0.6] zero inside
 -2.0 [ -3.8,  -0.2] zero outside
  0.4 [ -3.7,   4.5] zero inside
 -2.8 [ -5.7,   0.1] zero inside
together -1.98 [-3.10, -0.85]
disagreement 3.5 expected 5
```

The fourth study, the most precise, alone weighs $40\%$. The disagreement is below the expected value: the studies tell the same story with voices of different strength.

## Common mistakes {#errori}

::: errore Margin mistaken for the total error
The calculated margin covers only chance in the choice of the people. Refusals, leading questions and incomplete lists often weigh more, and a growing $n$ leaves them where they are.
:::

::: errore Overall margin applied to a subgroup
“Among young people A rises to $60\%$, margin $3$ points.” If the young are $90$ of the thousand interviewed, the margin is about $10$ points.
:::

::: errore Counting the significant studies
“Three studies find the effect and seven do not.” With small studies, each very uncertain, it is what we expect from a real effect. We join the estimates, with their weights.
:::

## Exercises {#esercizi}

::: esercizio Margin of four hundred responses [base]
A poll collects $400$ answers. Calculate the margin at $95\%$ for a share of $50\%$ and for one of $10\%$. Which relative margin is worse?
>>> soluzione
**At $50\%$.** $1.96\cdot\sqrt{\tfrac{0.25}{400}}=0.049$: $4.9$ points.
---
**At $10\%$.** $1.96\cdot\sqrt{\tfrac{0.09}{400}}\approx 0.029$: $2.9$ points.
---
**The relative one.** $\tfrac{4.9}{50}\approx 10\%$ and $\tfrac{2.9}{10}=29\%$: the small share is known less well, although the margin is shorter.
:::

::: esercizio Weighted mean of two laboratories [base]
Two laboratories find $10.2$ with standard error $0.2$ and $10.8$ with standard error $0.4$. Find the weighted mean, its error and $Q$.
>>> soluzione
**The weights.** $25$ and $6.25$.
---
**The mean.** $\tfrac{255+67.5}{31.25}=10.32$, with error $\tfrac1{\sqrt{31.25}}\approx 0.18$.
---
**The disagreement.** $25\cdot 0.12^2+6.25\cdot 0.48^2=0.36+1.44=1.8$, to be compared with $1$: normal.
:::

::: esercizio Significance of a lead [medio]
In a poll with $2000$ answers two options have $38\%$ and $35\%$, and the rest is undecided. Find the interval for the gap. How many answers would be needed for an observed gap of $3$ points to exclude zero?
>>> soluzione
**The standard error.** $\sqrt{\tfrac{0.73-0.0009}{2000}}\approx 0.0191$.
---
**The interval.** $3\pm 3.7$ points: zero is inside.
---
**The number.** $1.96\sqrt{\tfrac{0.729}n}<0.03$ gives $n>\left(\tfrac{1.96}{0.03}\right)^2\cdot 0.729\approx 3112$.
:::

::: esercizio Weight of a dominant study [medio]
Ten small studies with standard error $3$ find on average $-5$. A large study with error $0.5$ finds $-1$. Calculate the weighted mean. What suspicion arises about the small ones?
>>> soluzione
**The weights.** The ten together: $\tfrac{10}9\approx 1.11$. The large one: $4$.
---
**The mean.** $\tfrac{-5.56-4}{5.11}\approx -1.87$.
---
**The suspicion.** The mean of the small ones has error $\tfrac3{\sqrt{10}}\approx 0.95$ and is $4$ away from the large one: too much for chance alone. Perhaps the small studies with disappointing results stayed in a drawer, and only the lucky ones are seen.
:::

::: esercizio Level of the intervals for visual comparison [avanzato]
Two independent means have the same standard error $e$. At what level must the bars be drawn so that two bars just touching correspond to a difference at the limit of $95\%$? And to what level do two $95\%$ intervals that touch correspond?
>>> soluzione
**The condition.** Bars of length $c\,e$ touch when the distance is $2ce$. The limit of $95\%$ for the difference is $1.96\sqrt2\,e$.
---
**The level.** $c=\tfrac{1.96}{\sqrt2}\approx 1.386$, that is bars at $83\%$.
---
**The other question.** With $c=1.96$ the distance is $3.92\,e$, equal to $\tfrac{3.92}{\sqrt2}\approx 2.77$ standard errors of the difference: only $6$ times in a thousand if the quantities are equal. Demanding separate bars at $95\%$ amounts to asking for $99.4\%$.
:::

## Did you get it? {#domande}

::: domanda Errors excluded from the margin
A telephone poll has margin $\pm 1$ point, with ten thousand answers out of a hundred thousand calls. What is the main doubt?
( ) The margin should have been $3$ points. | Three points is the margin of a thousand answers.
(x) Those who answered may differ from the $90\%$ who refused. | It is a bias, and the calculated margin ignores it.
( ) Ten thousand answers are few for a large country. | The margin depends on the answers, and the size of the country hardly matters.
:::

::: domanda Conclusions from separate intervals
The $95\%$ intervals of two independent means are entirely separate. What follows?
( ) The difference is important in practice. | It may be tiny, if both means are very precise.
(x) The $95\%$ interval of the difference also excludes zero. | The margin of the difference is smaller than the sum of the two margins.
( ) Nothing, until the difference is calculated. | The calculation is needed when the intervals overlap.
:::

::: domanda Heterogeneity between studies
Eight studies give $Q=41$ with seven degrees of freedom. What is best to do?
( ) Remove the farthest studies until $Q$ goes down. | It is choosing the data according to the result.
( ) Publish the weighted mean with its small error. | That error assumes a single common quantity, and the data refute it.
(x) Look for what distinguishes the studies and, if they are joined, add the variety between them. | The disagreement is information: perhaps the effect depends on the dose or on the patients.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The margin of a gap within the same poll is about double that of a percentage.
- Two overlapping intervals leave the question open: we calculate that of the difference.
- The width separates “it is small” from “we do not know”.
- Several studies are joined by weighting with the inverse of the variance, after looking at how much they contradict one another.
:::

**Before this lesson**: [Proportions, differences, resampling](unit:intervalli-di-confidenza-3); [The Monte Carlo method and sample bias](unit:teoremi-limite-4).

**After this lesson**: [The null hypothesis and the p-value](unit:test-di-ipotesi-1).

**Further reading**: W. J. Youden, “Enduring Values”, *Technometrics*, 1972; G. Cumming, *Understanding the New Statistics*, chapters 2 and 6.
