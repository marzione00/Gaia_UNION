---
unit: test-di-ipotesi-4
titolo: Multiple comparisons
sottotitolo: Why so many published discoveries vanish, and how to defend ourselves
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema False positives in twenty tests
A group tests whether a spice protects against colds. It tests twenty, one per experiment, with threshold $0.05$. Nineteen results are disappointing. One, cardamom, gives $p=0.03$. The press release says: “Cardamom prevents colds, significant result”. What is missing from the press release?
:::

The other nineteen are missing. If no spice were any use, a result with $p<0.05$ would still come out once in twenty tests, on average. The cardamom test is correct, and its reading wrong: the threshold was calibrated for a single question.

## The idea in words {#idea}

::: idea More tickets, more wins
Every test without effect is a ticket in a lottery with a $5\%$ chance of winning, and the win is called “significant”. Whoever buys twenty tickets wins at least one almost two times out of three. Showing only the winning ticket, without saying how many were bought, is the most common trick in statistics and often the most innocent.
:::

An archer who shoots at a wall and then draws the target around the arrow always hits the centre. Merit is measured by drawing the target first.

The analogy has two limits.

- The archer knows he is cheating. Whoever analyses data buys tickets without noticing: removes an odd case, splits by age, tries another measure.
- A target drawn afterwards is useless. A hypothesis born of the data is precious, provided it is put to the test with new data.

## The guided experiment {#esperimento}

::: previsione True discoveries among a hundred hypotheses
A hundred hypotheses are tested. In ten the effect exists, and the test sees it $85$ times out of $100$. With the threshold $0.05$, how many of the declared hypotheses will be false alarms, more or less?
( ) $5\%$
(x) About a third.
( ) About $90\%$.
( ) None, if the test is correct.
>>> esito
Of the ninety without effect $5\%$ pass the threshold: $4.5$. Of the ten true ones $8.5$ are found. In all $13$ declared, of which about a third false. The $5\%$ is the share of false alarms among the hypotheses without effect; the share among those declared is another thing, and it is the one that interests the reader.
:::

::: laboratorio verifica
{"vista":"molte","quanti":100,"veri":10,"effetto":0.6,"n":25,"regola":"nessuna","seme":1}
---
Each box is a hypothesis. Repeat the hundred tests several times with the simple threshold and count the false alarms. Then try the three rules: which removes almost all of them, and how many true effects does it lose? Finally bring the true hypotheses to zero.
:::

With zero true hypotheses the simple threshold goes on declaring five discoveries out of a hundred, all false. Bonferroni's rule is almost always silent. That of Benjamini and Hochberg is in between: it accepts a few false alarms in exchange for many more discoveries.

## The formalism {#formalismo}

With $m$ independent tests without any effect, the probability of at least one false alarm is $1-(1-\alpha)^m$: $64\%$ with $m=20$, $99.4\%$ with $m=100$.

::: definizione Family-wise error and false discovery rate
**Family-wise error**: the probability of even a single false alarm among the $m$ tests. **False discovery rate**: the expected value of the ratio between false alarms and declared hypotheses.
:::

We sort the values: $p_{(1)}\le p_{(2)}\le\dots\le p_{(m)}$.

| Rule | What it declares | Guarantee |
|---|---|---|
| Bonferroni | the $p\le\tfrac\alpha m$ | family-wise error |
| Holm | from the smallest, as long as $p_{(k)}\le\tfrac\alpha{m-k+1}$ | family-wise error |
| Benjamini and Hochberg | all up to the last $k$ with $p_{(k)}\le\tfrac{k\,\alpha}m$ | false discovery rate |

Holm guarantees as much as Bonferroni and always declares at least as much. The first family of rules is best when a single error is serious, the second when the declared hypotheses will be checked again.

**How much to believe a discovery.** If a share $\pi$ of the hypotheses tested is true, among those declared the true ones are

$$\frac{\pi\,(1-\beta)}{\pi\,(1-\beta)+(1-\pi)\,\alpha}.$$

::: lettura A thousand hypotheses
{"w":430,"h":196,"items":[{"t":"rect","vuoto":true,"p":[24,30,62,130],"c":"force3","parte":"v"},{"t":"rect","p":[24,56,62,104],"c":"force3","parte":"d"},{"t":"rect","vuoto":true,"p":[96,30,310,130],"c":"muted","parte":"f"},{"t":"rect","p":[96,153.5,310,6.5],"c":"force2","parte":"a"},{"t":"text","p":[55,20],"s":"100 real","size":15,"c":"force3","parte":"v"},{"t":"text","p":[251,20],"s":"900 non-existent","size":15,"c":"muted","parte":"f"},{"t":"text","p":[24,184],"s":"80 declared","size":15,"c":"force3","a":"start","parte":"d"},{"t":"text","p":[406,184],"s":"45 false alarms","size":15,"c":"force2","a":"end","parte":"a"}]}
---
$$\frac{\parte{d}{80}}{\parte{d}{80}+\parte{a}{45}}=0.64$$

[v] $\pi=0.1$ : a hundred hypotheses out of a thousand are true
[d] $100\cdot 0.8$ : the true ones that the test sees, with power $80\%$
[f] $1-\pi=0.9$ : nine hundred hypotheses without effect
[a] $900\cdot 0.05$ : those that pass the threshold by chance
:::

With power $20\%$ the share falls to $0.31$: two discoveries out of three are false, and every single test was performed correctly. It is Bayes' theorem, with power in place of the sensitivity of a medical test.

**Peeking.** Looking at the data every ten observations and stopping at the first $p<0.05$ multiplies the tickets. With a hundred observations in all, the false alarms pass from $5\%$ to $20\%$; looking after every observation they exceed $35\%$.

::: approfondimento Brain activation of a salmon
In $2009$ a group of American researchers put into a magnetic resonance scanner a whole Atlantic salmon, bought at the market and dead. It was shown photographs of people in various situations, with the request to guess what they were feeling. The analysis divides the brain into thousands of small cubes and performs a test for each. Without corrections a small “active” area appeared in the salmon's brain. With the corrections for multiple tests everything vanished. The joke was serious: in those years many studies of the brain published results without correction. The authors won an Ig Nobel prize, and correction has become the norm.
:::

## The proofs {#dimostrazione}

**Bonferroni.** Let $m_0\le m$ be the number of hypotheses without effect. Each passes $\tfrac\alpha m$ with probability at most $\tfrac\alpha m$. The probability of a union is at most the sum: $m_0\cdot\tfrac\alpha m\le\alpha$. Independence is superfluous. $\square$

**Holm.** Let $k$ be the place, in the order, of the first hypothesis without effect. Before it there are $k-1$ hypotheses with effect, so $k-1\le m-m_0$ and its threshold is $\tfrac\alpha{m-k+1}\le\tfrac\alpha{m_0}$. To have a false alarm the smallest of the $p$ without effect must be under $\tfrac\alpha{m_0}$, and this has probability at most $m_0\cdot\tfrac\alpha{m_0}=\alpha$. $\square$

**Benjamini and Hochberg, with independent tests.** Let $R$ be the number of declared hypotheses and $i$ one without effect. If $i$ is declared, $R$ is equal to the number $R_i$ that would be obtained by setting $p_i=0$, and $R_i$ depends only on the other $p$. So

$$E\left(\frac{\mathbf 1(i\ \text{declared})}R\right)=\sum_{k=1}^m\frac1k\,P\Big(p_i\le\frac{k\alpha}m\Big)P(R_i=k)=\sum_{k=1}^m\frac1k\cdot\frac{k\alpha}m\,P(R_i=k)=\frac\alpha m.$$

Adding over the $m_0$ hypotheses without effect we obtain $\tfrac{m_0}m\,\alpha\le\alpha$. $\square$

## Worked examples {#esempi}

::: esempio Bonferroni, Holm, Benjamini-Hochberg
Ten tests give $p$ equal to $0.001$; $0.008$; $0.012$; $0.030$; $0.040$; $0.20$; $0.35$; $0.50$; $0.70$; $0.90$. Which are declared with $\alpha=0.05$?

**Without correction.** The first five.

**Bonferroni.** The threshold is $0.005$: only the first.

**Holm.** $0.001\le 0.005$; then $0.008\le\tfrac{0.05}9\approx 0.0056$ is false: we stop at one.

**Benjamini and Hochberg.** The thresholds are $0.005;\ 0.010;\ 0.015;\ 0.020;\dots$ The last place that satisfies the rule is the third: three are declared.
:::

::: esempio Results expected by chance in a study
One study lists a hundred planned comparisons and thirteen with $p<0.05$. A second study lists a single comparison, with $p=0.04$, and in the footnote we read: “other measures were also explored”. Which is more informative?

**The first.** If there were nothing five were expected. Thirteen are many more: $P(X\ge 13)\approx 0.0015$ for a binomial. A part is almost certainly true, and a rule helps to say which.

**The second.** The number of tickets is unknown, and $0.04$ stops having a calculable meaning.
:::

The program measures the cost of peeking, on experiments in which the effect is entirely absent.

```python The price of peeking
import random
from math import sqrt

random.seed(8)

def alarms(n, every, trials=4000):
    caught = 0
    for _ in range(trials):
        s = 0.0
        for i in range(1, n + 1):
            s += random.gauss(0, 1)
            if i % every == 0 and abs(s) / sqrt(i) > 1.96:
                caught += 1
                break
    return caught / trials

for every in (100, 50, 20, 10, 5):
    print("a look every", every, f"{alarms(100, every):.2f}")
>>> uscita
a look every 100 0.05
a look every 50 0.08
a look every 20 0.15
a look every 10 0.19
a look every 5 0.25
```

A single final look keeps the promised $5\%$. Whoever wants to look during the collection can do so honestly with stricter thresholds at each check, set beforehand: it is the practice in clinical trials.

## Common mistakes {#errori}

::: errore Publication of successful tests only
The number of attempts is part of the result. A report says how many measures, how many groups and how many exclusions were tried.
:::

::: errore Confirmation on the data that suggested the hypothesis
A curious pattern found while exploring will almost certainly pass the test on the same data: it was chosen for that. We split the sample, or collect another.
:::

::: errore Excessive extension of the correction
The family to correct for is the set of questions answered together. Putting in it every test ever performed leads to impossible thresholds and makes even the true effects vanish. The choice must be declared and justified.
:::

## Exercises {#esercizi}

::: esercizio Probability of a false positive over $14$ questions [base]
A questionnaire compares two groups on $14$ independent questions, with $\alpha=0.05$. If the groups are equal in everything, with what probability is at least one “significant” difference found? What threshold would Bonferroni use?
>>> soluzione
**The probability.** $1-0.95^{14}\approx 0.51$: more likely than not.
---
**The threshold.** $\tfrac{0.05}{14}\approx 0.0036$.
:::

::: esercizio Application of three corrections [base]
Apply the three rules, with $\alpha=0.05$, to $0.003;\ 0.012;\ 0.021;\ 0.040;\ 0.30$.
>>> soluzione
**Bonferroni.** Threshold $0.01$: only one.
---
**Holm.** $0.003\le 0.01$; $0.012\le 0.0125$; $0.021\le 0.0167$ is false: two.
---
**Benjamini and Hochberg.** Thresholds $0.01;\ 0.02;\ 0.03;\ 0.04;\ 0.05$. The fourth is satisfied, with equality: four.
:::

::: esercizio Share of true results in a new field [medio]
In a new field one hypothesis in twenty is true and the power is $50\%$. With $\alpha=0.05$, what share of the discoveries is true? And with $\alpha=0.005$, if the power falls to $20\%$?
>>> soluzione
**With $0.05$.** Out of a thousand: $25$ true ones found, $47.5$ false alarms. $\tfrac{25}{72.5}\approx 0.34$.
---
**With $0.005$.** $10$ true and $4.75$ false: $\tfrac{10}{14.75}\approx 0.68$.
---
**The reading.** The discoveries are more reliable and far fewer. More data are needed to have as many.
:::

::: esercizio Researcher degrees of freedom [medio]
An analyst can choose between two measures, three subgroups and two criteria for excluding far values. How many different analyses are available? If they were independent and without effect, with what probability would at least one have $p<0.05$? Is the true number higher or lower?
>>> soluzione
**The analyses.** $2\cdot 3\cdot 2=12$.
---
**The probability.** $1-0.95^{12}\approx 0.46$.
---
**The comparison.** Lower, because the analyses use largely the same data and tend to agree. It still remains well above $5\%$, even for an analyst who performs only one after looking at the data to choose it.
:::

::: esercizio Šidák correction [avanzato]
With $m$ independent tests find the threshold $\alpha'$ that makes the family-wise error exactly $\alpha$. Compare it with $\tfrac\alpha m$ for $m=20$ and explain which of the two also holds when the tests are linked.
>>> soluzione
**The threshold.** $1-(1-\alpha')^m=\alpha$ gives $\alpha'=1-(1-\alpha)^{1/m}$.
---
**The comparison.** With $m=20$: $0.00256$ against $0.00250$. By the inequality $(1-x)^m\ge 1-mx$ the exact one is always slightly more generous.
---
**The validity.** Bonferroni uses only the union inequality and always holds. The other uses the product of the probabilities, that is independence.
:::

## Did you get it? {#domande}

::: domanda False alarms in a year of checks
A technician tests every day for a year whether a machine is out of calibration, with $\alpha=0.01$. The machine is perfect. What do you expect?
(x) Three or four alarms in the year. | $365\cdot 0.01\approx 3.7$, all false.
( ) One alarm every hundred years. | It is once every hundred tests.
( ) No alarm: the threshold is strict. | Strict for one day, and there are three hundred and sixty-five days.
:::

::: domanda Choice between two guarantees
A study examines twenty thousand genes to choose a hundred or so to be studied in the laboratory, one by one. Which rule is suitable?
(x) Benjamini and Hochberg. | A few false alarms are acceptable, provided the share is under control.
( ) None, because everything is checked again. | With $\alpha=0.05$ a thousand genes would pass by pure chance.
( ) Bonferroni, because the tests are many. | It would remove almost all the interesting genes to avoid even a single error.
:::

::: domanda Data collection stopped according to the result
A colleague says: “At $60$ observations $p$ was $0.08$, I added $20$ and it became $0.04$”. What is the problem?
(x) The sample grew because the first result was not enough. | There are two tickets: the false alarms exceed the declared $5\%$.
( ) None: more data always improve the test. | They improve it when the decision to collect them is independent of the result.
( ) Eighty observations are few. | The number is good or bad depending on the effect sought.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A threshold of $5\%$ holds for a single question; with many questions the false alarms pile up.
- Bonferroni and Holm avoid any family-wise error; Benjamini and Hochberg control the false discovery rate.
- How credible a discovery is depends on how many hypotheses were plausible and on the power.
- Analyses, thresholds and the moment to stop are decided before looking.
:::

**Before this lesson**: [Choice of the test](unit:test-di-ipotesi-3); [Conditional probability and Bayes' theorem](unit:probabilita-e-teorema-di-bayes-1).

**After this lesson**: [Simple linear regression](unit:regressione-1).

**Further reading**: Y. Benjamini and Y. Hochberg, “Controlling the False Discovery Rate”, *Journal of the Royal Statistical Society B*, 1995; J. P. A. Ioannidis, “Why Most Published Research Findings Are False”, *PLoS Medicine*, 2005.
