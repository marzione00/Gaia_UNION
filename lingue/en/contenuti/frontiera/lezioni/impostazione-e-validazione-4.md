---
unit: impostazione-e-validazione-4
titolo: Data leakage and distribution shift
sottotitolo: Answers that leak, worlds that change
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Result incompatible with the difficulty
A group measures a thousand substances in the blood of fifty people, half of them ill. It keeps the twenty that best distinguish the two groups, then judges the rule with five parts in rotation: it gets $93\%$ right. In another hospital the same rule is right one time in two. Where is the mistake?
:::

The parts in rotation were correct. The mistake happened earlier: the twenty substances were chosen by looking at the answers of all fifty people, including those who would later act as examiners. This lesson gathers the ways in which an answer leaks, and those in which a world changes underneath an honest rule.

## The idea in words {#idea}

::: idea The note in the pencil case
A student finds in the pencil case a note with some of the exam answers. They get an excellent mark without knowing anything, and do not even know they have copied. A machine does the same every time that, during preparation, some information gets through that will be missing at the moment of use.
:::

The question to ask is always the same: **at the moment of answering, would I have this information?**

The analogy has two limits.

- A teacher can discover the note at a glance. In a table with a thousand columns the answer may be hidden in a file number or in a date.
- Whoever copies does so on purpose. Here usually nobody notices, and the first signal is a surprising result.

## The guided experiment {#esperimento}

::: previsione Variable selection on all the data
In the laboratory the thousand columns are random numbers and the labels are drawn by lot: no rule can do better than a coin. We keep the twenty columns that best separate the two groups, then hold five parts in rotation. What share of right answers results?
( ) About $50\%$, because the parts in rotation unmask chance.
( ) About $60\%$.
(x) More than $90\%$.
( ) Less than $50\%$.
>>> esito
Among a thousand random columns there are always twenty that, on these fifty cases, agree with the labels. They were chosen for this, thanks also to the cases that later judge.
:::

::: laboratorio validazione
{"vista":"fuga","n":50,"colonne":1000,"tenute":20,"k":5,"volte":8}
---
Compare the two rows. Then go down from a thousand columns to ten: is the leak still visible? And if you keep a single column?
:::

Making the choice of the columns again inside every round, without looking at the part left out, we go back to about $50\%$. The extra calculation is modest, and the result goes from triumphant to honest.

## The formalism {#formalismo}

A **recipe** is everything that, from the data, leads to the rule: filling gaps, bringing the columns to the same scale, choosing them, turning the knobs, fitting. Every step that looks at the data belongs to it.

::: definizione Information leak
There is a leak when the recipe uses, for the cases on which it will be judged, some information that depends on their answers or that will be absent at the moment of use.
:::

| Leak | Example | Remedy |
|---|---|---|
| choice made on everything | columns chosen before dividing | the choice goes inside the round |
| duplicates | the same photo in two parts | divide by person, place, document |
| future in the past | the year's mean used in March | only data earlier than the prediction |
| the answer in disguise | the “ward” column when predicting admission | remove what is born after the outcome |

::: lettura How easy it is to go wrong
{"w":406,"h":224,"items":[{"t":"line","p":[48,105.0,392,105.0],"c":"muted","w":1},{"t":"line","p":[48,32,392,32],"c":"muted","w":1},{"t":"line","p":[48.0,178,391.4,178],"c":"muted","w":1.4},{"t":"line","p":[48.0,178,48.0,26.2],"c":"muted","w":1.4},{"t":"text","p":[40,183],"s":"0","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[40,110.0],"s":"50%","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[40,37],"s":"100%","size":13.5,"c":"muted","a":"end"},{"t":"line","p":[48.0,174,48.0,182],"c":"muted","w":1.4},{"t":"text","p":[48.0,198],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[116.0,174,116.0,182],"c":"muted","w":1.4},{"t":"text","p":[116.0,198],"s":"20","size":13.5,"c":"muted"},{"t":"line","p":[184.0,174,184.0,182],"c":"muted","w":1.4},{"t":"text","p":[184.0,198],"s":"40","size":13.5,"c":"muted"},{"t":"line","p":[252.0,174,252.0,182],"c":"muted","w":1.4},{"t":"text","p":[252.0,198],"s":"60","size":13.5,"c":"muted"},{"t":"line","p":[320.0,174,320.0,182],"c":"muted","w":1.4},{"t":"text","p":[320.0,198],"s":"80","size":13.5,"c":"muted"},{"t":"line","p":[388.0,174,388.0,182],"c":"muted","w":1.4},{"t":"text","p":[388.0,198],"s":"100","size":13.5,"c":"muted"},{"t":"line","p":[48.0,170.7,388.0,170.7],"c":"force","w":2.4,"dash":true,"parte":"u"},{"t":"poly","pts":[[48.0,178.0],[53.7,166.0],[59.3,155.1],[65.0,145.0],[70.7,135.7],[76.3,127.2],[82.0,119.4],[87.7,112.3],[93.3,105.7],[99.0,99.6],[104.7,94.1],[110.3,89.0],[116.0,84.3],[121.7,80.1],[127.3,76.1],[133.0,72.5],[138.7,69.2],[144.3,66.1],[150.0,63.3],[155.7,60.8],[161.3,58.4],[167.0,56.2],[172.7,54.3],[178.3,52.4],[184.0,50.8],[189.7,49.2],[195.3,47.8],[201.0,46.5],[206.7,45.3],[212.3,44.2],[218.0,43.2],[223.7,42.3],[229.3,41.5],[235.0,40.7],[240.7,40.0],[246.3,39.3],[252.0,38.7],[257.7,38.2],[263.3,37.7],[269.0,37.2],[274.7,36.8],[280.3,36.4],[286.0,36.0],[291.7,35.7],[297.3,35.4],[303.0,35.1],[308.7,34.9],[314.3,34.6],[320.0,34.4],[325.7,34.2],[331.3,34.0],[337.0,33.9],[342.7,33.7],[348.3,33.6],[354.0,33.4],[359.7,33.3],[365.3,33.2],[371.0,33.1],[376.7,33.0],[382.3,32.9],[388.0,32.9]],"c":"force2","w":3.4,"parte":"t"},{"t":"circle","p":[95.6,103.2,6],"c":"force2","parte":"t"},{"t":"text","p":[107.6,121.5],"s":"14 columns","size":15.5,"c":"force2","a":"start","parte":"t"},{"t":"text","p":[388,160.7],"s":"a single column: 5%","size":15,"c":"force","a":"end","parte":"u"},{"t":"text","p":[218,216],"s":"columns of pure noise tried","size":14,"c":"muted"}]}
---
With $m$ columns of noise and a test at level $5\%$, we expect $0.05\,m$ “significant” columns. If they are independent, the probability of finding at least one is

$$\parte{t}{P_m}=1-(1-\parte{u}{0.05})^m$$

[u] a single column : it deceives one time in twenty
[t] at least one among $m$ : with fourteen columns it exceeds one half, with a hundred $99\%$
:::

**The world changes.** A rule without leaks holds for the population it comes from. If the one of use is different, three things may have changed: the distribution of the $x$, the frequency of the answers, or the link between $x$ and $y$. For the second case there is an exact remedy.

::: legge Correction for a change of frequency
If only the share of positive cases changes, from $\pi$ to $\pi'$, and the law of $x$ within each group stays the same, then the right probabilities are obtained from the learned ones by multiplying the odds $\tfrac{p}{1-p}$ by $\tfrac{\pi'/(1-\pi')}{\pi/(1-\pi)}$.
:::

In the other two cases we need new data from the new place. It is worth setting some aside from the start, collected elsewhere or later.

::: approfondimento Spurious correlation with the hospital of origin
In $2018$ John Zech and others trained a neural network to recognise pneumonia in more than a hundred and fifty thousand chest X-rays, collected in three American institutions. Within the hospitals of origin it did well, elsewhere worse. Looking for the reason, they discovered that the network could say almost without error in which hospital the image had been taken, from details foreign to the lungs, such as the metal tokens placed by the technicians. Where pneumonia was more frequent, recognising the hospital helped to guess. No division of the data of a single group of hospitals would have revealed the trick.
:::

## The proofs {#dimostrazione}

**The correction of the odds.** By Bayes' theorem, $\tfrac{P(1\mid x)}{P(0\mid x)}=\tfrac{\pi}{1-\pi}\cdot\tfrac{p(x\mid 1)}{p(x\mid 0)}$. The second factor stays the same by hypothesis. Dividing the formula with $\pi'$ by the one with $\pi$, the second factor cancels and the ratio of the initial odds remains. $\square$

**Why an early choice deceives.** With labels independent of the columns, any rule built without the answers of part $j$ guesses them with probability $\tfrac12$ each. If instead the columns are chosen also with the answers of part $j$, the rule depends on those answers and the argument fails: we keep precisely the columns in which part $j$ agrees with the others. $\square$

## Worked examples {#esempi}

::: esempio Duplicates between training and test
In a collection $20\%$ of the exam photos also appear among those learned from, and there the machine always answers well. The measured error is $12\%$. What is it on the truly new photos?

**The calculation.** Let $e$ be the error on the new ones. Then $0.8\,e+0.2\cdot0=0.12$.

**The result.** $e=15\%$.

**The reading.** A quarter more than declared. When comparing two machines, duplicates reward the one that memorises better.
:::

::: esempio Change of class frequency
A rule was learned with half positive and half negative cases. In life the positives are $1$ in $100$. For one case the rule declares $p=0.90$. What is the right probability?

**The declared odds.** $\tfrac{0.90}{0.10}=9$.

**The factor.** $\tfrac{0.01/0.99}{1}=\tfrac1{99}$.

**The result.** Odds $\tfrac9{99}=\tfrac1{11}$, that is $p=\tfrac1{12}\approx 0.083$.

**The reading.** The rule still orders the cases well, from the least to the most suspicious. The numbers it declares must be translated.
:::

::: esempio Variable recorded after the event
To predict who will cancel a subscription, a rule gets $99\%$ right and uses almost only the column “number of calls to the cancellations office”. What is wrong?

**Time.** The calls happen when the decision has already been taken.

**The use.** The service wants to know who will cancel in a month, and for those customers the column is zero.

**The reading.** The most important column of a model that is too good is the first place to look.
:::

```python A leak, measured
from random import Random

chance = Random(11)
n, m, k = 40, 400, 5
y = [i % 2 for i in range(n)]
chance.shuffle(y)
X = [[chance.gauss(0, 1) for _ in range(m)] for _ in range(n)]

def means(who, j):
    g = [[X[i][j] for i in who if y[i] == c] for c in (0, 1)]
    return [sum(v) / len(v) for v in g]

def choose(who):
    d = {j: abs(means(who, j)[0] - means(who, j)[1]) for j in range(m)}
    return sorted(d, key=d.get)[-10:]

def mark(choice):
    right = 0
    for p in range(k):
        inside = [i for i in range(n) if i % k != p]
        c = {j: means(inside, j) for j in choice(inside)}
        for i in range(p, n, k):
            d = [sum((X[i][j] - c[j][g]) ** 2 for j in c) for g in (0, 1)]
            right += (d[1] < d[0]) == (y[i] == 1)
    return right / n

all = choose(range(n))
print("chosen on everyone", mark(lambda _: all))
print("chosen in the round", mark(choose))
>>> uscita
chosen on everyone 0.825
chosen in the round 0.4
```

The two lines use the same classifier and the same random numbers. Only the moment when the ten columns are chosen changes.

## Common mistakes {#errori}

::: errore Standardisation before the split
Mean and deviation calculated on all the data also contain the exam ones. The effect is usually small, and the habit is bad: with the choice of columns the same gesture ruins everything.
:::

::: errore Exceptional result accepted without checking
A difficult problem solved at $99\%$ by an afternoon's work almost always contains a leak. Before publishing it we look for the column that knows too much.
:::

::: errore Model never re-examined
Prices, diseases and ways of writing change. A rule in use must be measured again at regular intervals, on recent cases with a known answer.
:::

## Exercises {#esercizi}

::: esercizio Availability of the variables at prediction time [base]
To predict, on arrival at the emergency room, who will be admitted, which columns can you use? (a) age; (b) time of arrival; (c) bed assigned; (d) temperature measured on entry; (e) total duration of the visit.
>>> soluzione
**You can use** (a), (b) and (d): they exist at the moment of the prediction.
---
**The ones that betray** are (c), assigned to those admitted, and (e), known only at the end.
:::

::: esercizio Variables significant by chance [base]
On a thousand columns of pure noise you make a thousand tests at level $5\%$. How many turn out significant on average? If there were a real discovery, ten useful columns all identified, what share of the significant ones would be false?
>>> soluzione
**Only noise.** $0.05\cdot1000=50$.
---
**With ten useful ones.** The false ones are $0.05\cdot990\approx 49.5$ out of $59.5$: about $83\%$.
:::

::: esercizio Correction of a probability for different frequencies [medio]
A rule learned with $30\%$ of positives declares $p=0.60$. In the new place the positives are $10\%$. What is the corrected probability?
>>> soluzione
**The factor.** $\tfrac{0.1/0.9}{0.3/0.7}=\tfrac{0.1111}{0.4286}\approx 0.259$.
---
**The odds.** $1.5\cdot0.259\approx 0.389$.
---
**The probability.** $\tfrac{0.389}{1.389}=0.28$.
:::

::: esercizio Splitting by subject [medio]
You have a thousand photos of a hundred dogs, ten per dog, and want to recognise the breed. Dividing at random into five parts, what is the probability that an exam dog has at least one photo among those learned from? How do you divide?
>>> soluzione
**At random.** The other nine photos all stay in the exam part with probability about $0.2^9$, half a millionth. Practically every dog is already known.
---
**By dog.** Twenty dogs per part, with all their photos together, and the breeds spread in a similar way.
:::

::: esercizio Importance weights [avanzato]
The $x$ of use have density $q(x)$ in place of $p(x)$, and the link $P(y\mid x)$ is the same. Show that the risk in the world of use is the mean, over the old data, of the losses multiplied by $w(x)=\tfrac{q(x)}{p(x)}$. When does this correction work badly?
>>> soluzione
**The calculation.** $\int q(x)\,E[L\mid x]\,dx=\int p(x)\,\tfrac{q(x)}{p(x)}E[L\mid x]\,dx=E_p[w(x)L]$.
---
**Where it fails.** If $p(x)=0$ where $q(x)>0$, the old data are silent about that zone and no weight makes them speak.
---
**Where it trembles.** If $p(x)$ is tiny, a few cases receive enormous weights, and the estimate depends on them alone.
:::

## Did you get it? {#domande}

::: domanda Position of the selection in the procedure
You want to keep the ten columns most linked to the answer and then judge with parts in rotation. When do you choose the columns?
( ) Only once, at the start, on all the data. | The parts that judge would already have helped to choose.
( ) At the end, on the part left out. | It would be the biggest leak of all.
(x) At every round, without the part left out. | The ten columns may change from one round to the next, and that is normal.
:::

::: domanda Degradation of a model over time
A rule against unwanted mail works well for a year, then gets worse. The data were divided impeccably. What is the most likely explanation?
(x) The link between words and intentions has changed, also because those who write adapt to the rule. | We need to learn again, from recent messages.
( ) Overfitting, which shows up over time. | Overfitting is visible at once on new cases.
( ) The luck of the initial division. | It would weigh from the first day.
:::

::: domanda Type of distribution shift
The frequency of the positives falls from one half to one tenth, and the rest is the same. What remains valid of the old rule?
(x) The order of the cases, from the least to the most likely. | The correction multiplies all the odds by the same number, and the order stays.
( ) Nothing: everything must be redone. | The ratio between the laws of the two groups is the same, and the correction is exact.
( ) The declared probabilities. | They are all too high.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Every step that looks at the answers belongs to the recipe, and must be done again inside every round.
- The test of a column: at the moment of answering, would I have it?
- If only the frequency of the cases changes, a multiplication corrects the odds.
- A result that is too good is an invitation to look for the leak.
:::

**Before this lesson**: [Cross-validation](unit:impostazione-e-validazione-3); [Multiple comparisons](unit:test-di-ipotesi-4).

**After this lesson**: [The Bayes rule and nearest neighbours](unit:classificazione-1).

**Further reading**: S. Kapoor, A. Narayanan, “Leakage and the Reproducibility Crisis in Machine-Learning-Based Science”, *Patterns*, 2023; J. R. Zech and others, “Variable Generalization Performance of a Deep Learning Model to Detect Pneumonia in Chest Radiographs”, *PLOS Medicine*, 2018.
