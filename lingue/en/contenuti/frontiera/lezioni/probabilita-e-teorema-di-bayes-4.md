---
unit: probabilita-e-teorema-di-bayes-4
titolo: Bayesian classification and decision thresholds
sottotitolo: Many weak clues, one decision, and how a right calculation becomes unjust
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Spam filter
Out of a hundred messages received forty are unwanted. No single word is enough to recognise them: “free” also appears in some honest messages, “meeting” in some scams. How can a program put together dozens of such weak clues and decide in a thousandth of a second?
:::

The answer uses the odds of the previous lesson and a bold simplification. After the calculation a choice remains: at what confidence should a message be hidden? Losing an important letter costs more than reading an advertisement. The same structure, clues plus costs, returns in fault finding, in diagnoses and in trials, where a correct number badly used has produced unjust convictions.

## The idea in words {#idea}

::: idea Every word votes
Every word in the message votes, with a weight that depends on how much more frequent it is among the unwanted than among the good. The votes add up, and the total is compared with a threshold. A word equally frequent in the two groups votes zero; a word typical of only one of the two weighs a lot.
:::

It is an assembly in which every participant has a modest opinion. No one is convincing alone, and together they reach a clear decision.

The analogy has two limits.

- In an assembly people influence one another. The filter assumes that, within each group of messages, words appear independently: it is false, and usually good enough.
- The assembly decides by majority. Here the threshold depends on how much the two kinds of error cost.

## The guided experiment {#esperimento}

::: previsione Combination of two words
“Free” appears in thirty unwanted messages in a hundred and in two good ones in a hundred; “meeting” in one unwanted in a hundred and in ten good in a hundred. A message contains both, and the unwanted are forty in a hundred. How likely is it to be unwanted?
( ) About $90\%$: “free” is a strong signal.
(x) $50\%$.
( ) $40\%$: the two words cancel out.
( ) About $9\%$: “meeting” acquits.
>>> esito
The odds: start $40:60=2:3$. “Free” multiplies by $\tfrac{30}{2}=15$, “meeting” by $\tfrac1{10}$. The product is $\tfrac23\cdot 15\cdot\tfrac1{10}=1$, that is odds of $1:1$. The two votes almost balance, with a small advantage for “free” that makes up for the start.
:::

::: laboratorio bayes
{"storia":"posta","prima":40,"vero":30,"falso":2}
---
The signal is the word “free”. Read the confidence after the signal, then put in its place the data for “meeting”: one in a hundred among the unwanted, ten in a hundred among the good. Which of the two words shifts confidence more?
:::

With “free” the confidence rises from $40\%$ to $90.9\%$; with “meeting” it falls to $6.3\%$. To compare the shifts it is best to look at the factors: $15$ on one side, $10$ on the other. In percentages the comparison misleads, because near zero and one hundred the same push produces small shifts. Programs in fact work with the logarithms of the odds, where every word has a fixed weight.

## The formalism {#formalismo}

::: definizione Conditional independence
$E_1$ and $E_2$ are **independent given** $H$ if $P(E_1\cap E_2\mid H)=P(E_1\mid H)\,P(E_2\mid H)$.
:::

Two words typical of unwanted messages often appear together in the whole mailbox, so they are dependent; within the group of the unwanted they may ignore each other. The **naive Bayes classifier** assumes that this is always so.

::: legge Additivity of the weights
If the signals $w_1,\dots,w_n$ are independent given $H$ and given $H^c$, the logarithm of the final odds is $\ln\dfrac{P(H)}{P(H^c)}+\sum_{i=1}^{n}\ln\dfrac{P(w_i\mid H)}{P(w_i\mid H^c)}$.
:::

::: lettura The votes on the line of weights
{"w":422,"h":252,"items":[{"t":"line","p":[14,196,408,196],"c":"muted","w":1.6},{"t":"line","p":[54,191,54,201],"c":"muted","w":1.6},{"t":"text","p":[54,218],"s":"−2","size":13,"c":"muted"},{"t":"line","p":[112,191,112,201],"c":"muted","w":1.6},{"t":"text","p":[112,218],"s":"−1","size":13,"c":"muted"},{"t":"line","p":[170,191,170,201],"c":"muted","w":1.6},{"t":"text","p":[170,218],"s":"0","size":13,"c":"muted"},{"t":"line","p":[228,191,228,201],"c":"muted","w":1.6},{"t":"text","p":[228,218],"s":"1","size":13,"c":"muted"},{"t":"line","p":[286,191,286,201],"c":"muted","w":1.6},{"t":"text","p":[286,218],"s":"2","size":13,"c":"muted"},{"t":"line","p":[344,191,344,201],"c":"muted","w":1.6},{"t":"text","p":[344,218],"s":"3","size":13,"c":"muted"},{"t":"line","p":[170,24,170,196],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[170,52,146.5,52],"c":"force","w":4,"parte":"t"},{"t":"text","p":[136.5,57],"s":"start","size":14.5,"c":"force","a":"end","parte":"t"},{"t":"arrow","p":[146.5,100,303.5,100],"c":"force3","w":4,"parte":"g"},{"t":"text","p":[237.0,89],"s":"“free”","size":14.5,"c":"force3","parte":"g"},{"t":"arrow","p":[303.5,148,173.0,148],"c":"force2","w":4,"parte":"r"},{"t":"text","p":[247.0,137],"s":"“meeting”","size":14.5,"c":"force2","parte":"r"},{"t":"text","p":[52,240],"s":"good","size":14,"c":"muted"},{"t":"text","p":[364,240],"s":"unwanted","size":14,"c":"muted"}]}
---
$$\parte{t}{\ln\tfrac{40}{60}}+\parte{g}{\ln\tfrac{30}{2}}+\parte{r}{\ln\tfrac{1}{10}}=0$$

[t] $\ln\tfrac{40}{60}\approx{-0.41}$ : the starting point, before reading
[g] $\ln 15\approx 2.71$ : the vote of “free”, towards the unwanted
[r] $\ln\tfrac1{10}\approx{-2.30}$ : the vote of “meeting”, towards the good
:::

The probabilities $P(w\mid H)$ are estimated by counting in an archive of already classified messages. A word never seen among the good ones would have frequency zero and an infinite weight, capable of cancelling all the other votes. This is corrected by adding one imaginary observation on each side: with $k$ occurrences in $n$ messages we use $\tfrac{k+1}{n+2}$.

::: legge Optimal decision threshold
If hiding a good message costs $c$ times as much as letting an unwanted one through, it is best to hide it when the final odds exceed $c$, that is when the probability exceeds $\tfrac{c}{1+c}$.
:::

| Field | Hypothesis | Signals | Costlier error |
|---|---|---|---|
| mail | unwanted | words, sender | losing a letter |
| workshop | fault in a module | noises, measurements | dismantling the sound part or restarting with the fault |
| surgery | disease | symptoms, tests | depends on the disease and the treatment |
| courtroom | guilt | evidence, witnesses | convicting an innocent person |

::: approfondimento Statistical error in an English trial
In England, at the end of the 1990s, a mother lost two children in the cot and was accused of having killed them. An expert told the jury that the probability of two natural deaths was one in $73$ million: he had squared the estimate of one in $8543$ valid for a single case. The errors were two. The two deaths could have a common family cause, so the square was illegitimate. Moreover that number was the probability of the fact if the accused was innocent, and it was heard as the probability that she was innocent. A double murder is extremely rare too, and the comparison had to be made between the two rarities. The Royal Statistical Society protested publicly in 2001; the conviction was quashed in 2003.
:::

## The proofs {#dimostrazione}

**The sum.** The odds rule gives final odds $=\tfrac{P(H)}{P(H^c)}\prod_i\tfrac{P(w_i\mid H)}{P(w_i\mid H^c)}$, where the product is justified by conditional independence. The logarithm turns the product into a sum. $\square$

**The threshold.** Let $p$ be the probability that the message is unwanted, and let one be the cost of letting it through. Hiding it costs $c\,(1-p)$ on average, letting it through costs $p$. Hiding is worthwhile when $c\,(1-p)<p$, that is $\tfrac{p}{1-p}>c$. $\square$

**The correction $\tfrac{k+1}{n+2}$.** If before counting every frequency $x$ between $0$ and $1$ is equally credible, after $k$ occurrences in $n$ the credibility of $x$ is proportional to $x^k(1-x)^{n-k}$. The probability of the next occurrence is the mean of $x$ with these weights, $\tfrac{\int_0^1x^{k+1}(1-x)^{n-k}dx}{\int_0^1x^k(1-x)^{n-k}dx}$. With the formula $\int_0^1x^a(1-x)^b\,dx=\tfrac{a!\,b!}{(a+b+1)!}$ the quotient equals $\tfrac{k+1}{n+2}$. $\square$

## Worked examples {#esempi}

::: esempio Match of a genetic trace
A genetic trace matches that of one person in a million. In a city of two million inhabitants someone who matches is found, searching at random in an archive and with no other clues. How likely are they to be the source of the trace?

**The crowd.** Suppose the source lives in the city. Besides them we expect another $\tfrac{2\,000\,000-1}{1\,000\,000}\approx 2$ people to match.

**The odds.** $1:2$, that is about $\tfrac13$.

**The comparison.** “One in a million” describes the rarity of the match. A few ordinary clues, such as presence at the scene, are enough to raise the odds a great deal: genetic evidence is very strong together with something else, weak alone.
:::

::: esempio Decision threshold with unequal costs
Losing a good message costs as much as reading fifty unwanted ones. With “free” the confidence is $90.9\%$. Should it be hidden?

**The threshold.** Odds greater than $50$, that is a probability greater than $\tfrac{50}{51}\approx 98\%$.

**The decision.** The odds with “free” are $\tfrac23\cdot 15=10$: the message stays visible.

**Another clue.** A second word with a factor of $6$ would take the odds to $60$, above the threshold.
:::

::: esempio Bayesian search for a lost object
A ship has lost a container: in zone A with probability $0.6$, in zone B with probability $0.4$. Every day one zone can be explored, and if the container is there it is found with probability $0.8$. In what order should we search?

**The first day.** In A success has probability $0.48$, in B $0.32$: we start from A.

**After a fruitless day.** The odds become $0.6\cdot 0.2:0.4=3:10$. The confidence in B is $\tfrac{10}{13}\approx 0.77$, and success in B is worth $0.62$ against $0.18$ in A: we move to B.

**After two fruitless days.** $0.12:0.08=3:2$, the starting odds: we go back to A, and the cycle starts again.
:::

A complete filter fits in a few lines. It learns from six already classified messages and judges two new ones.

```python A naive Bayes filter
from math import exp, log

bad = ["win prize now", "free prize now", "free tomorrow"]
good = ["meeting tomorrow office", "meeting notes", "lunch tomorrow"]

def share(word, messages):          # (k + 1) / (n + 2)
    k = sum(word in m.split() for m in messages)
    return (k + 1) / (len(messages) + 2)

def judge(text):
    weight = log(len(bad) / len(good))
    for word in text.split():
        vote = log(share(word, bad) / share(word, good))
        print(f"  {word:9} {vote:+.2f}")
        weight += vote
    return 1 / (1 + exp(-weight))

for text in ["free prize", "free meeting tomorrow"]:
    print(f"{text}: {judge(text):.2f}")
>>> uscita
  free      +1.10
  prize     +1.10
free prize: 0.90
  free      +1.10
  meeting   -1.10
  tomorrow  -0.41
free meeting tomorrow: 0.40
```

The function $\tfrac1{1+e^{-x}}$, which turns the total weight back into a probability, is the same one met in logistic regression and in neural networks.

## Common mistakes {#errori}

::: errore Dependent words counted separately
“Prize” and “win” often come together. The naive filter adds two full votes and becomes overconfident. The ranking of the messages usually stays good, and the declared probabilities should be taken with caution.
:::

::: errore Zero estimates from missing data
A word absent from the archive of good messages would have probability zero, and a single proper name would condemn any letter. The imaginary observation added to every count avoids the problem.
:::

::: errore Prosecutor's fallacy
A fact that is rare if the accused is innocent may be rare even if they are guilty. What counts is the ratio between the two rarities, and then the starting odds.
:::

## Exercises {#esercizi}

::: esercizio Product of three factors [base]
Starting odds $2:3$. A message contains three words with factors $15$, $4$ and $0.5$. How likely is it to be unwanted?
>>> soluzione
**The product.** $\tfrac23\cdot 15\cdot 4\cdot 0.5=20$.
---
**The probability.** $\tfrac{20}{21}\approx 95.2\%$.
:::

::: esercizio Laplace's rule of succession [base]
A component has passed ten tests out of ten. What probability of failure at the next test does the rule $\tfrac{k+1}{n+2}$ give? And after a hundred tests passed?
>>> soluzione
**Ten.** Zero failures: $\tfrac{0+1}{10+2}=\tfrac1{12}\approx 8.3\%$.
---
**A hundred.** $\tfrac1{102}\approx 1\%$. The absence of failures reassures in proportion to the number of trials, and never completely.
:::

::: esercizio Optimal threshold for an alarm [medio]
Stopping a sound plant costs $2000$ euros; leaving a faulty plant running costs $100\,000$ euros. From what probability of a fault is it worth stopping it?
>>> soluzione
**The two mean costs.** Stopping: $2000\,(1-p)$. Continuing: $100\,000\,p$.
---
**The threshold.** Stopping is worthwhile if $\tfrac{p}{1-p}>\tfrac{2000}{100\,000}=\tfrac1{50}$, that is $p>\tfrac1{51}\approx 2\%$.
---
**The reading.** Here we act even when the fault is unlikely, the opposite of the mail.
:::

::: esercizio Comparison of two rare explanations [medio]
A fact has probability $10^{-6}$ if the accused is innocent and $10^{-7}$ if guilty. The prosecution says: “the innocent explanation has one chance in a million”. What does the ratio say?
>>> soluzione
**The ratio.** $\tfrac{10^{-7}}{10^{-6}}=\tfrac1{10}$ in favour of guilt: the fact is ten times more expected if the accused is innocent.
---
**The conclusion.** The evidence clears the accused, although the innocent explanation is extremely rare.
:::

::: esercizio Correction for correlated words [avanzato]
Among the unwanted “prize” and “win” always appear together, in thirty messages in a hundred; among the good they always appear together, in two in a hundred. Compare the true odds and those of the naive filter for a message that contains them, starting from $2:3$.
>>> soluzione
**The true ones.** The two words are a single clue, with factor $15$: odds $10$, probability $90.9\%$.
---
**The naive ones.** Two factors of $15$: odds $\tfrac23\cdot 225=150$, probability $99.3\%$.
---
**The consequence.** With the threshold at odds of $50$ the naive filter hides the message and the right calculation lets it through. This is why closely linked words are merged, or the threshold is learned from the data.
:::

## Did you get it? {#domande}

::: domanda Assumption of the naive classifier
The naive filter assumes that words are:
( ) Independent in the whole mailbox. | If they were independent there, the words typical of the unwanted would be scattered at random, and useless.
(x) Independent within each of the two groups. | It is conditional independence, which allows the weights to be added.
( ) Equally frequent in the two groups. | In this case every weight would be zero.
:::

::: domanda Threshold as the costs vary
The cost of losing a good message doubles. What changes?
( ) The probability that a message is unwanted. | Probabilities describe the facts; costs concern the choice.
( ) The weights of the words. | They come from the counts in the archive, which stay the same.
(x) The threshold, whose odds double. | From $c$ to $2c$: stronger clues are needed to hide.
:::

::: domanda Word without informative value
“The” appears in ninety unwanted messages in a hundred and in ninety good ones in a hundred. How much does it weigh?
(x) Zero: $\ln 1=0$. | What counts is the comparison between the groups, and here they are equal.
( ) A lot, because it is very frequent. | High frequency, equal in the two groups, leaves the odds as they were.
( ) Less than zero, because it is a common word. | A negative weight requires it to be more frequent among the good.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With clues independent within each group, the logarithms of the ratios add up.
- Frequencies are estimated by counting, with a correction that avoids zeros.
- Probability describes; the decision also requires the costs.
- The rarity of a fact proves something only in the comparison between two explanations.
:::

**Before this lesson**: [Trees, tables, likelihood ratios](unit:probabilita-e-teorema-di-bayes-3).

**After this lesson**: [Random variables and expected value](unit:variabili-discrete-1), where outcomes become numbers.

**Further reading**: L. Schneps and C. Colmez, *Math on Trial*, on numbers misused in trials; C. D. Manning, P. Raghavan and H. Schütze, *Introduction to Information Retrieval*, chapter 13.
