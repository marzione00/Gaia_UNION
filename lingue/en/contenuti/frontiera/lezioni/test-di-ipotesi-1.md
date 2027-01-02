---
unit: test-di-ipotesi-1
titolo: The null hypothesis and the p-value
sottotitolo: A cup of tea, a supposition to put in difficulty and the meaning of p
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Lady tasting tea experiment
A lady claims to recognise from the taste whether the milk or the tea was poured into the cup first. Eight cups are prepared for her, four of each kind, in random order, and she is told that there are four and four. She gets them all right. Do you believe her?
:::

Anyone, by guessing, can get it right. The useful question is how often it happens. If luck is enough to explain the result one time in two, the experiment says nothing. If it is enough one time in seventy, the explanation “she was guessing” begins to cost dear.

## The idea in words {#idea}

::: idea Supposing there is nothing, and seeing whether it holds
We start from the most boring supposition: the lady guesses, the treatment is useless, the coin is fair. It is the **null hypothesis**. Under that supposition we calculate how often a result at least this far from normal would come out. If the answer is “almost never”, the supposition is in difficulty.
:::

It is the way a player who receives four aces three hands in a row at the table is unmasked. With an honest deck it can happen. It is so rare that people start looking at the deck.

The analogy has two limits.

- At the table the suspicion also depends on who the player is. The calculation ignores reputation, and whoever reads the result must put it back into the account.
- Four aces are noticed because they were expected as a sign of cheating. If we go hunting for oddities after seeing the cards, every hand has one.

## The guided experiment {#esperimento}

::: previsione Permutation test
Ten similar plants: five at random receive a fertiliser, the others do not. The fertilised ones grow on average $4.4$ centimetres more. To judge the fertiliser without formulas, what is best to do with the ten numbers?
( ) Check whether $4.4$ is a large number.
( ) Repeat the measurement of the same plants.
(x) Divide the ten numbers into two groups of five in all possible ways and see how many divisions give a difference this large.
( ) Remove the tallest plant and redo the mean.
>>> esito
If the fertiliser is useless every plant would have grown the same with or without it: the labels “fertilised” and “not” were attached at random, and each of the $252$ divisions was equally probable. Among these, $16$ give a difference of at least $4.4$ in one direction or the other: $\tfrac{16}{252}\approx 0.063$.
:::

::: laboratorio verifica
{"vista":"rimescola","gruppi":[[12,15,17,18,21],[9,11,12,14,15]],"nomi":["fertilised","not fertilised"],"unita":"cm","mescolate":0}
---
Increase the shuffles one at a time and see where the differences fall. Then show them all: is the observed difference in the heap or in a tail? Count the extreme divisions in the two tails.
:::

The method is called a **permutation test**. Shuffling uses one thing only: that the labels were assigned at random. No bells, no standard deviations. It is also the reason why in experiments we draw lots: the draw authorises the calculation.

## The formalism {#formalismo}

::: definizione Hypothesis, statistic, p-value
The **null hypothesis** $H_0$ describes a world without the effect sought. A **test statistic** $T$ measures how far the data move away from that world. The **p-value** is the probability, calculated supposing $H_0$ true, of a value of $T$ at least as extreme as the one observed: $p=P_{H_0}(T\ge t)$.
:::

::: lettura Seventy ways of choosing four cups
{"w":430,"h":230,"items":[{"t":"line","p":[44,176,400,176],"c":"muted","w":1.6},{"t":"rect","p":[60,172.4,48,3.6],"c":"force","parte":"b"},{"t":"text","p":[84,164.4],"s":"1","size":16,"c":"force","parte":"b"},{"t":"text","p":[84,196],"s":"0","size":15,"c":"muted"},{"t":"rect","p":[128,118.4,48,57.6],"c":"force","parte":"b"},{"t":"text","p":[152,110.4],"s":"16","size":16,"c":"force","parte":"b"},{"t":"text","p":[152,196],"s":"1","size":15,"c":"muted"},{"t":"rect","p":[196,46.400000000000006,48,129.6],"c":"force","parte":"b"},{"t":"text","p":[220,38.400000000000006],"s":"36","size":16,"c":"force","parte":"b"},{"t":"text","p":[220,196],"s":"2","size":15,"c":"muted"},{"t":"rect","p":[264,118.4,48,57.6],"c":"force","parte":"b"},{"t":"text","p":[288,110.4],"s":"16","size":16,"c":"force","parte":"b"},{"t":"text","p":[288,196],"s":"3","size":15,"c":"muted"},{"t":"rect","p":[332,172.4,48,3.6],"c":"force2","parte":"e"},{"t":"text","p":[356,164.4],"s":"1","size":16,"c":"force2","parte":"e"},{"t":"text","p":[356,196],"s":"4","size":15,"c":"muted"},{"t":"text","p":[222,218],"s":"cups guessed out of four","size":15,"c":"muted"}]}
---
$$p=\frac{\parte{e}{1}}{\parte{b}{1+16+36+16}+\parte{e}{1}}=\frac1{70}\approx 0.014$$

[b] $\binom 4k\binom 4{4-k}$ : the choices with $k$ right cups, for someone who guesses
[e] $k=4$ : the only right choice among the seventy possible
:::

With three right cups out of four the calculation changes: the choices with three and those with four must be added, $\tfrac{17}{70}\approx 0.24$. A single mistake takes away all value from the test. Fisher had chosen eight cups for this reason: with six the perfect test would have $p=\tfrac1{20}$, barely convincing.

**One or two directions.** If deviations in both directions count, we add the two tails. The direction is decided before looking at the data.

**A threshold.** Whoever must decide fixes in advance a level $\alpha$, often $0.05$, and declares the result **significant** if $p\le\alpha$. The word means “hard to attribute to chance”, and is silent about the importance of the effect.

**Tests and intervals.** An interval at $95\%$ contains precisely the values that a test at $5\%$ would not reject. The interval says more, because it also shows how large the effect may be.

::: approfondimento Ronald Fisher at Rothamsted
The episode is true, or almost. In the nineteen-twenties, at the agricultural station of Rothamsted, the algae specialist Muriel Bristol refused a cup offered by Ronald Fisher because the milk had been poured in first. Fisher said that the difference was impossible to taste, and a colleague proposed a trial. In $1935$ Fisher opened with this story the second chapter of *The Design of Experiments*, without naming the lady and without saying how it had gone. A witness recounted many years later that she had recognised them all. The chapter explains above all how to prepare the trial: how many cups, in what order, and why only the draw protects against the differences nobody has thought of.
:::

## The proofs {#dimostrazione}

**Why the seventy choices are equally probable.** The order of the cups was drawn by lot: each of the $\binom84=70$ positions of the four “milk first” cups has probability $\tfrac1{70}$. The lady who guesses gives an answer that does not depend on the draw, whatever her way of choosing. The probability that it coincides with the right one is $\tfrac1{70}$. $\square$

**How often p is small.** Suppose $H_0$ is true and let $G(t)=P_{H_0}(T\ge t)$, so that $p=G(T)$. If $T$ is continuous, $G(T)$ is uniform between $0$ and $1$: $P(p\le\alpha)=\alpha$. If $T$ has discrete values, $p$ can take only some values and $P(p\le\alpha)\le\alpha$. In both cases the threshold $\alpha$ is a ceiling on the frequency of false alarms. $\square$

**Tests and intervals correspond.** The two-sided test of $H_0:\mu=m$ rejects when $|\bar x-m|>t\,\tfrac s{\sqrt n}$. The values $m$ that survive are those with $|\bar x-m|\le t\,\tfrac s{\sqrt n}$, that is Student's interval. $\square$

## Worked examples {#esempi}

::: esempio Test for the fairness of a coin
A coin tossed twenty times gives fifteen heads. We want to know whether it is loaded, in one direction or the other.

**The null hypothesis.** $p_{\text{head}}=\tfrac12$. The statistic is the distance from ten: $5$.

**The tails.** At least fifteen heads: $\tfrac{21700}{2^{20}}\approx 0.0207$. At most five: the same.

**The p-value.** $0.041$. With a fair coin a deviation like this happens one time in twenty-four.

**The reading.** If the coin comes from your pocket, the suspicion stays weak. If it comes from a juggler's stall, it is enough to ask for another.
:::

::: esempio Paired $t$ test
The ten sleep differences have mean $1.58$ and standard error $0.389$. Test the hypothesis that the second substance is equivalent to the first.

**The statistic.** $t=\tfrac{1.58-0}{0.389}\approx 4.06$, with nine degrees of freedom.

**The p-value.** $P(|T_9|\ge 4.06)\approx 0.0028$: about three times in a thousand.

**The link.** The interval at $95\%$ was $[0.70;\ 2.46]$ and leaves zero outside, in agreement with $p<0.05$.
:::

The program lists all the divisions of the ten plants, and then the seventy choices of the cups.

```python All the divisions
from itertools import combinations

fertilised = [12, 15, 17, 18, 21]
without = [9, 11, 12, 14, 15]
data = fertilised + without
seen = sum(fertilised) / 5 - sum(without) / 5

everything = extreme = 0
for chosen in combinations(range(10), 5):
    a = sum(data[i] for i in chosen)
    d = a / 5 - (sum(data) - a) / 5
    everything += 1
    extreme += abs(d) >= abs(seen) - 1e-9
print(f"{seen:.1f}", extreme, everything, f"{extreme / everything:.3f}")

cups = list(combinations(range(8), 4))
right = {0, 1, 2, 3}
for k in range(5):
    print(k, sum(len(right & set(s)) == k for s in cups), end="  ")
print()
>>> uscita
4.4 16 252 0.063
0 1  1 16  2 36  3 16  4 1
```

With larger groups the divisions become too many: twenty against twenty has over a hundred billion. We then draw a few thousand shuffles at random, and the frequency approximates $p$.

## Common mistakes {#errori}

::: errore $p$-value read as the probability of the hypothesis
$p$ is calculated supposing $H_0$ true, so it is silent about its probability. It is the same exchange between $P(A\mid B)$ and $P(B\mid A)$ as for [rare diseases](unit:probabilita-e-teorema-di-bayes-1).
:::

::: errore Large $p$-value read as proof of equality
With $p=0.40$ the data are compatible with the absence of effect, and perhaps also with a considerable effect. A small experiment almost always gives a large $p$. To maintain “no difference” we look at whether the interval is narrow around zero.
:::

::: errore Direction chosen after the data
Counting only one tail because the difference turned out positive halves $p$ without any merit. If we were also willing to declare the opposite direction, there are two tails.
:::

## Exercises {#esercizi}

::: esercizio Number of choices with twelve cups [base]
With twelve cups, six of each kind, how many choices are there? What is $p$ if the lady recognises them all? And if she gets one of each kind wrong?
>>> soluzione
**The choices.** $\binom{12}6=924$.
---
**All right.** $\tfrac1{924}\approx 0.0011$.
---
**Five out of six.** $\binom65\binom61=36$ choices, plus the perfect one: $\tfrac{37}{924}\approx 0.040$. With twelve cups one mistake is still tolerable.
:::

::: esercizio Correct statements about the $p$-value [base]
A study finds $p=0.03$. Which sentences are right? (a) There is a $3\%$ probability that the effect is absent. (b) Without an effect, a result at least this extreme would happen $3$ times in $100$. (c) The effect is important. (d) At the level $0.01$ the result would not be declared significant.
>>> soluzione
**The right ones.** The second, which is the definition, and the fourth, because $0.03>0.01$.
---
**The wrong ones.** The first swaps the condition. The third confuses how visible an effect is with how large it is.
:::

::: esercizio Minimum $p$-value with six plants [medio]
An experiment has three treated plants and three controls. What is the smallest two-sided $p$ that shuffling can give? What do you deduce?
>>> soluzione
**The divisions.** $\binom63=20$.
---
**The minimum.** When the treated are the three tallest, the observed division and the opposite one are the most extreme: $\tfrac2{20}=0.10$.
---
**The deduction.** With three per group no result can go below $0.05$: the experiment was decided before it began.
:::

::: esercizio Correspondence between interval and test [medio]
An interval at $95\%$ for a mean difference is $[0.4;\ 3.6]$, from a large sample. Derive the standard error, the statistic of the test of “no difference” and an approximation of $p$.
>>> soluzione
**The estimate.** The centre: $2$. The half-width: $1.6=1.96\,e$, so $e\approx 0.816$.
---
**The statistic.** $z=\tfrac2{0.816}\approx 2.45$.
---
**The p-value.** $P(|Z|\ge 2.45)\approx 0.014$, less than $0.05$ as it had to be.
:::

::: esercizio Distribution of the $p$-value [avanzato]
In a test with a continuous right-tailed statistic show that, if the effect exists and the density of $T$ shifts to the right, small $p$ become more frequent than large ones. What does the histogram of a thousand $p$-values look like when in $700$ cases the effect is absent?
>>> soluzione
**The density of $p$.** With $p=G(T)$, where $G$ is the tail under $H_0$, the density of $p$ in the world with the effect is the ratio $\tfrac{f_1(t)}{f_0(t)}$ calculated at $t=G^{-1}(p)$.
---
**The direction.** If $f_1$ is $f_0$ shifted to the right, for example two bells, the ratio increases with $t$, and large $t$ corresponds to small $p$.
---
**The histogram.** A flat floor, as high as $700$ values spread uniformly, plus a peak near zero. The height of the floor allows us to estimate how many null hypotheses are true.
:::

## Did you get it? {#domande}

::: domanda Rationale of randomisation
In the comparison between plants, why must the fertiliser be assigned by lot?
( ) To have two identical groups. | The draw produces different groups, with differences governed by a known law.
(x) Because under the null hypothesis it makes all the divisions equally probable, and therefore $p$ calculable. | And it protects against the differences nobody has thought of.
( ) Because it serves to hide the treatment from whoever measures. | It is another precaution, also useful, which is obtained with covered labels.
:::

::: domanda Comparison of two $p$-values
Study A has $p=0.04$, study B $p=0.06$, on the same treatment and with similar estimates. What do we conclude?
( ) A confirms the treatment and B refutes it. | The difference between the two is minimal; the threshold magnifies it.
(x) The two studies say almost the same thing, and together they weigh more. | It is best to join the estimates, as with margins of error.
( ) B used fewer data. | Possible, but from the $p$ alone it is impossible to know.
:::

::: domanda Journalistic interpretation of a test
A newspaper writes: “Significant result: the probability that it is due to chance is $2\%$”. How should the sentence be corrected?
( ) “The treatment works in $98\%$ of patients.” | It confuses the evidence with the effectiveness.
(x) “If there were only chance, a result this extreme would happen $2$ times in $100$.” | The condition “if” is the missing part.
( ) “The probability that the treatment works is $98\%$.” | It is the same exchange, seen from the other side.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A test puts to the proof a world without effect and asks how strange the data would be in it.
- $p$ is a probability of the data, calculated supposing the null hypothesis true.
- With a draw, shuffling the labels gives $p$ without other hypotheses.
- Significant means hard to attribute to chance; how much it matters is told by the interval.
:::

**Before this lesson**: [Interpretation of the margin of error](unit:intervalli-di-confidenza-4).

**After this lesson**: [Type I and type II errors](unit:test-di-ipotesi-2).

**Further reading**: R. A. Fisher, *The Design of Experiments*, chapter 2; R. L. Wasserstein and N. A. Lazar, “The ASA Statement on p-Values”, *The American Statistician*, 2016.
