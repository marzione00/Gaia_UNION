---
unit: spiegabilita-e-limiti-4
titolo: Fairness and reliability of models
sottotitolo: Different groups, cases never seen, decisions that change the data
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Incompatible definitions of fairness
A program helps judges to estimate who will commit another crime. A newspaper accuses it: among those who did **not**, one group had been flagged almost twice as often as the other. The company replies: among those flagged, the share of those who did is equal in the two groups. You check the numbers, and both are exact. Is the program fair or unfair?
:::

So far we have tried to understand a model and to put it in difficulty. The question that comes first remains: for this decision, about these people, is it wise to use it?

## The idea in words {#idea}

::: idea The map of a changing city
A map from $2010$ is still useful. It is fine in the centre, and wrong in the new districts. It is silent when you use it beyond its edge, because where the sheet ends someone has drawn plausible streets. And if the council uses it to decide where to put the buses, houses will be built along those lines, and the map will seem to have been right.
:::

Three warnings in one: a model is good **where** it has seen data, it answers even where it has seen none, and it may **produce** the world it claims to describe.

The analogy has two limits.

- A wrong map wastes the time of whoever uses it. A wrong model often makes someone else pay.
- A map is looked at with one's own eyes. A number on a screen already looks like a conclusion.

## The guided experiment {#esperimento}

Two groups of people. In group A the event to be predicted concerns $25\%$, in group B $43\%$. The score is perfect: among all the people to whom it gives $0.4$, in **both** groups, the event really happens $40$ times out of $100$. We choose those above $0.4$.

::: previsione Different base rates and false positives
Among the people in whom the event will **not** happen, how many are chosen by mistake in the two groups?
( ) The same share: the score is perfect and the threshold is one.
( ) None.
(x) $11\%$ in A and $42\%$ in B.
( ) $42\%$ in A and $11\%$ in B.
>>> esito
In B many more people lie near the threshold, even among those to whom nothing will then happen. No defect in the score, no ill will: it is arithmetic.
:::

::: laboratorio lente
{"vista":"soglie"}
---
Use the buttons to level one row at a time. Every time a row becomes equal in the two groups, which others move apart? What threshold does B need to have the same false alarms as A?
:::

To level the false alarms B needs $0.59$: two people with the **same** risk, $0.5$, would be treated differently according to the group. Something is always lost.

## The formalism {#formalismo}

::: lettura One threshold, two crowds
{"w":424,"h":222,"items":[{"t":"poly","pts":[[174.8,96],[174.8,64.6],[180.1,67.3],[185.4,69.9],[190.6,72.4],[195.9,74.7],[201.2,76.9],[206.5,79.0],[211.8,80.9],[217.0,82.6],[222.3,84.3],[227.6,85.8],[232.9,87.1],[238.2,88.4],[243.4,89.5],[248.7,90.5],[254.0,91.3],[259.3,92.1],[264.6,92.8],[269.8,93.4],[275.1,93.9],[280.4,94.3],[285.7,94.6],[291.0,94.9],[296.2,95.2],[301.5,95.4],[306.8,95.5],[312.1,95.7],[317.4,95.8],[322.6,95.8],[327.9,95.9],[333.2,95.9],[338.5,96.0],[343.8,96.0],[349.0,96.0],[354.3,96.0],[359.6,96.0],[364.9,96.0],[370.2,96.0],[375.4,96.0],[380.7,96.0],[386.0,96.0],[386,96]],"close":true,"fill":true,"c":"force3","parte":"a"},{"t":"poly","pts":[[174.8,96],[174.8,77.2],[180.1,79.2],[185.4,81.1],[190.6,82.9],[195.9,84.5],[201.2,86.0],[206.5,87.3],[211.8,88.5],[217.0,89.6],[222.3,90.5],[227.6,91.4],[232.9,92.1],[238.2,92.8],[243.4,93.4],[248.7,93.8],[254.0,94.2],[259.3,94.6],[264.6,94.9],[269.8,95.1],[275.1,95.3],[280.4,95.5],[285.7,95.6],[291.0,95.7],[296.2,95.8],[301.5,95.9],[306.8,95.9],[312.1,95.9],[317.4,96.0],[322.6,96.0],[327.9,96.0],[333.2,96.0],[338.5,96.0],[343.8,96.0],[349.0,96.0],[354.3,96.0],[359.6,96.0],[364.9,96.0],[370.2,96.0],[375.4,96.0],[380.7,96.0],[386.0,96.0],[386,96]],"close":true,"fill":true,"c":"force2","parte":"f"},{"t":"poly","pts":[[34.0,96.0],[39.9,80.6],[45.7,67.6],[51.6,57.0],[57.5,48.4],[63.3,41.6],[69.2,36.5],[75.1,32.8],[80.9,30.3],[86.8,28.9],[92.7,28.5],[98.5,28.9],[104.4,29.9],[110.3,31.6],[116.1,33.7],[122.0,36.2],[127.9,39.0],[133.7,42.0],[139.6,45.2],[145.5,48.4],[151.3,51.8],[157.2,55.1],[163.1,58.3],[168.9,61.5],[174.8,64.6],[180.7,67.6],[186.5,70.5],[192.4,73.2],[198.3,75.7],[204.1,78.1],[210.0,80.2],[215.9,82.3],[221.7,84.1],[227.6,85.8],[233.5,87.3],[239.3,88.6],[245.2,89.8],[251.1,90.9],[256.9,91.8],[262.8,92.6],[268.7,93.2],[274.5,93.8],[280.4,94.3],[286.3,94.7],[292.1,95.0],[298.0,95.3],[303.9,95.5],[309.7,95.6],[315.6,95.7],[321.5,95.8],[327.3,95.9],[333.2,95.9],[339.1,96.0],[344.9,96.0],[350.8,96.0],[356.7,96.0],[362.5,96.0],[368.4,96.0],[374.3,96.0],[380.1,96.0],[386.0,96.0]],"c":"ax","w":2.4},{"t":"line","p":[34,96,386,96],"c":"ax","w":1.6},{"t":"line","p":[174.8,96,174.8,26.4],"c":"accent","w":2.8},{"t":"text","p":[16,92],"s":"A","size":17,"c":"ax"},{"t":"poly","pts":[[174.8,190],[174.8,140.2],[180.1,140.3],[185.4,140.7],[190.6,141.3],[195.9,142.0],[201.2,143.0],[206.5,144.1],[211.8,145.5],[217.0,146.9],[222.3,148.6],[227.6,150.3],[232.9,152.2],[238.2,154.1],[243.4,156.1],[248.7,158.2],[254.0,160.3],[259.3,162.5],[264.6,164.6],[269.8,166.8],[275.1,168.9],[280.4,170.9],[285.7,173.0],[291.0,174.9],[296.2,176.7],[301.5,178.5],[306.8,180.1],[312.1,181.7],[317.4,183.1],[322.6,184.4],[327.9,185.5],[333.2,186.5],[338.5,187.3],[343.8,188.1],[349.0,188.7],[354.3,189.1],[359.6,189.5],[364.9,189.7],[370.2,189.9],[375.4,190.0],[380.7,190.0],[386.0,190.0],[386,190]],"close":true,"fill":true,"c":"force3","parte":"b"},{"t":"poly","pts":[[174.8,190],[174.8,160.1],[180.1,161.0],[185.4,161.9],[190.6,162.9],[195.9,164.1],[201.2,165.3],[206.5,166.6],[211.8,168.0],[217.0,169.3],[222.3,170.7],[227.6,172.1],[232.9,173.5],[238.2,174.9],[243.4,176.3],[248.7,177.6],[254.0,178.9],[259.3,180.1],[264.6,181.2],[269.8,182.3],[275.1,183.3],[280.4,184.3],[285.7,185.1],[291.0,185.9],[296.2,186.6],[301.5,187.2],[306.8,187.8],[312.1,188.3],[317.4,188.7],[322.6,189.0],[327.9,189.3],[333.2,189.5],[338.5,189.6],[343.8,189.8],[349.0,189.9],[354.3,189.9],[359.6,190.0],[364.9,190.0],[370.2,190.0],[375.4,190.0],[380.7,190.0],[386.0,190.0],[386,190]],"close":true,"fill":true,"c":"force2","parte":"f"},{"t":"poly","pts":[[34.0,190.0],[39.9,189.6],[45.7,188.6],[51.6,186.9],[57.5,184.8],[63.3,182.3],[69.2,179.5],[75.1,176.5],[80.9,173.3],[86.8,170.1],[92.7,166.9],[98.5,163.6],[104.4,160.5],[110.3,157.5],[116.1,154.7],[122.0,152.0],[127.9,149.6],[133.7,147.4],[139.6,145.5],[145.5,143.9],[151.3,142.6],[157.2,141.6],[163.1,140.8],[168.9,140.4],[174.8,140.2],[180.7,140.4],[186.5,140.8],[192.4,141.5],[198.3,142.4],[204.1,143.6],[210.0,145.0],[215.9,146.6],[221.7,148.4],[227.6,150.3],[233.5,152.4],[239.3,154.6],[245.2,156.8],[251.1,159.2],[256.9,161.5],[262.8,163.9],[268.7,166.3],[274.5,168.6],[280.4,170.9],[286.3,173.2],[292.1,175.3],[298.0,177.3],[303.9,179.2],[309.7,181.0],[315.6,182.6],[321.5,184.1],[327.3,185.4],[333.2,186.5],[339.1,187.4],[344.9,188.2],[350.8,188.8],[356.7,189.3],[362.5,189.6],[368.4,189.8],[374.3,190.0],[380.1,190.0],[386.0,190.0]],"c":"ax","w":2.4},{"t":"line","p":[34,190,386,190],"c":"ax","w":1.6},{"t":"line","p":[174.8,190,174.8,120.4],"c":"accent","w":2.8},{"t":"text","p":[16,186],"s":"B","size":17,"c":"ax"},{"t":"text","p":[182,24],"s":"threshold 0.4","size":14.5,"c":"accent","a":"start"},{"t":"text","p":[290,64],"s":"chosen: 16%","size":15,"c":"force3","a":"start","parte":"a"},{"t":"text","p":[312,140],"s":"chosen: 54%","size":15,"c":"force3","a":"start","parte":"b"},{"t":"text","p":[212,212],"s":"in blue those chosen by mistake","size":14.5,"c":"force2","parte":"f"}]}
---
The sum of the two coloured areas is the share of people chosen. The blue part is made of people to whom the event will not happen.
[a] chosen in A : few beyond the threshold, because the event is rarer
[b] chosen in B : the crowd is shifted to the right, and many exceed it
[f] chosen by mistake : in B they are more in absolute terms and in proportion to those who should not have been there
:::

**Three ideas of fairness**, all reasonable.

- **The number means the same thing** in every group: $0.4$ is always $40$ out of $100$.
- **The errors are shared equally**: same false alarms, same missed cases.
- **The same share of people chosen** in every group.

::: legge Incompatibility of fairness criteria
If the frequency $p$ of the event differs in the two groups and the score sometimes errs, precision $V$, share of events found $T$ and false alarms $F$ cannot all three be equal, because in every group

$$F=\frac p{1-p}\cdot\frac{1-V}V\cdot T.$$
:::

Which of the three counts most is a question for those who undergo the decision, for those who take it and for the law. Mathematics shows the price of every choice.

**Beyond the edge.** A network that distinguishes ten digits always gives one of the ten. To a thousand images of pure noise the laboratory's network answers with an average confidence of $83\%$, and on $528$ it exceeds $90\%$. To a sheet fully lit it says “seven”, $100\%$ confident. The confidence compares the ten digits with one another, and “none of these” is missing from the list.

**What to ask before using it.**

- **On whom was it tested?** Places, years, groups, instruments: they must be written on a card that accompanies the model.
- **What does the label really measure?** An arrest is less than a crime, a medical expense is other than health.
- **What does it do when it is uncertain?** It must be able to abstain, and pass the case to a person who has the time and the power to decide otherwise.
- **Who can challenge it, and who answers for it?**
- **And afterwards?** The world changes: performance must be measured every month, on new cases.

::: approfondimento Debate on the COMPAS program
The program at the start really existed. In $2016$ a newsroom collected the scores of thousands of defendants in a county of Florida, and found that among those not arrested again Black defendants had been flagged almost twice as often as white ones. The company showed that for the same score the share of new arrests was similar. In the following months several groups of scholars proved, each independently, that the two properties are incompatible when the starting frequencies differ. And the frequencies, in turn, counted arrests, which also depend on where the police go to look. In the European Union a law of $2024$ divides the uses of these systems by risk: some are forbidden, others allowed with precise obligations.
:::

## The proofs {#dimostrazione}

**The identity.** In a group of $N$ people the event concerns $Np$. Those found are $NpT$, the false alarms $N(1-p)F$. The precision is $V=\tfrac{pT}{pT+(1-p)F}$, whence $\tfrac{1-V}V=\tfrac{(1-p)F}{pT}$, and so the formula. $\square$

**The incompatibility.** If $V$, $T$ and $F$ are equal in the two groups, with $T\ne0$ and $V<1$, then $\tfrac p{1-p}$ is equal, and so is $p$. With different $p$ two cases remain: $V=1$, that is no false alarms, or $T=0$, that is nobody found. Only an oracle or a useless system avoid the choice. $\square$

**Why noise receives confidence.** The softmax depends only on the differences between the scores: $\tfrac{p_a}{p_b}=e^{z_a-z_b}$. A network with straight pieces, far from the data, is linear along every direction: moving away by $t$ the differences grow in proportion to $t$, and the highest probability tends to $1$. The further a case is from everything seen, the more confident the network may be about it. $\square$

## Worked examples {#esempi}

::: esempio False positives at equal precision
A system has precision $0.6$ and finds $60\%$ of the events in both groups. The event concerns $25\%$ in A and $43\%$ in B. How many false alarms are there?

**In A.** $\tfrac{0.25}{0.75}\cdot\tfrac{0.4}{0.6}\cdot0.6\approx 0.133$.

**In B.** $\tfrac{0.43}{0.57}\cdot\tfrac{0.4}{0.6}\cdot0.6\approx 0.302$.

**The reading.** Two and a quarter times as many, with nobody having rigged anything. The company quotes the $60\%$, the newspaper the $13\%$ against the $30\%$.
:::

::: esempio Prediction with abstention
A model is confident on $800$ cases out of $1000$, and there it guesses $99\%$. On the other $200$ it guesses $70\%$. A person, with time, would guess $95\%$ of them. How much is gained by passing them the uncertain cases?

**The model alone.** $0.8\cdot0.99+0.2\cdot0.70=93.2\%$.

**Together.** $0.8\cdot0.99+0.2\cdot0.95=98.2\%$.

**The reading.** Better than both, provided the person really looks. With the model's answer already on the screen and ten seconds per case, many simply confirm it.
:::

::: esempio Extraneous images and documents
In an office $5\%$ of the images reaching the digit reader are noise: stains, edges of sheets. The network exceeds $0.9$ confidence on $86\%$ of the true digits and on $53\%$ of the noise. Among the accepted answers, how many are noise? Is raising the threshold enough?

**The sum.** $\tfrac{0.05\cdot0.53}{0.05\cdot0.53+0.95\cdot0.86}\approx 3.1\%$.

**The reading.** One accepted answer in thirty is invented. Raising the threshold also discards good digits, and part of the noise exceeds any threshold. A different check is needed, one that asks whether the image resembles those of the training.
:::

```python Looking where we have already looked
from random import Random

def patrol(rule, seed, days=2000):
    r = Random(seed)
    found, visits = [6, 4], [60, 40]
    first = 0
    for _ in range(days):
        if rule == "where there are more":
            q = [found[0] >= found[1], found[0] < found[1]]
        elif rule == "in proportion":
            q = found
        else:
            q = [a / b for a, b in zip(found, visits)]
        k = 0 if r.random() * sum(q) < q[0] else 1
        first += k == 0
        visits[k] += 1
        found[k] += r.random() < 0.1
    return round(100 * first / days)

for rule in ("where there are more", "in proportion", "found per visit"):
    print(f"{rule:24}", [patrol(rule, k) for k in range(8)])
>>> uscita
where there are more     [100, 100, 100, 100, 100, 100, 100, 100]
in proportion            [46, 60, 73, 51, 50, 64, 54, 66]
found per visit          [45, 51, 53, 51, 47, 55, 49, 51]
```

Two identical districts, with one visible crime every ten visits. For every rule, the percentage of days spent in the first in eight simulations. The data collected confirm the choice from which they came, until someone divides by the number of visits.

## Common mistakes {#errori}

::: errore Exclusion of the sensitive variable
Deleting sex or origin from the data leaves the other measurements that reveal them: district, school, name, hours. And without that column nobody can check any longer whether the groups are treated differently.
:::

::: errore Merely formal human oversight
It holds if that person has time, information different from the model's and the power to say no. If they must justify themselves only when they contradict it, the decision already belongs to the model.
:::

::: errore Comparison with an unattainable ideal
A model with defects may be worse or better than what it replaces: tired judges, antiquated rules, chance. The useful question is compared with what, for whom, and with what remedy when it errs.
:::

## Exercises {#esercizi}

::: esercizio Calibration check in one band [base]
A model gives a risk between $0.6$ and $0.8$ to $250$ people, and the event happens to $130$. Between $0.1$ and $0.3$ there are $400$ people, and it happens to $84$. Is it calibrated in the two bands? What does whoever trusts the first number risk?
>>> soluzione
**The high band.** $\tfrac{130}{250}=52\%$, against the $70\%$ promised: too alarmist.
---
**The low band.** $\tfrac{84}{400}=21\%$, in line with $20\%$.
---
**The risk** is intervening on people for whom half the alarms are unjustified.
:::

::: esercizio False positives in two schools [base]
In two schools a system flags those at risk of dropping out. Precision $0.5$ and share found $0.8$ in both. In the first $10\%$ drop out, in the second $30\%$. How many students who would not have dropped out are flagged, as a percentage? If the flag brings help, is it a harm?
>>> soluzione
**The first.** $\tfrac{0.1}{0.9}\cdot1\cdot0.8\approx 8.9\%$. **The second.** $\tfrac{0.3}{0.7}\cdot0.8\approx 34.3\%$.
---
**It depends on what follows.** An extra interview is a false alarm that costs little. A label that lowers the teachers' expectations costs a lot. Errors must be compared by their consequences.
:::

::: esercizio Yearly degradation of a model [medio]
A model guesses $92\%$ of the cases. Every month $2\%$ of the cases change nature, and on those it guesses $50\%$. After how many months does it fall below $85\%$, if nobody intervenes? How many new labelled cases a month are needed to notice a fall of $5$ points?
>>> soluzione
**The fall.** After $m$ months the changed cases are $1-0.98^m$ and the accuracy $0.92-0.42(1-0.98^m)$. It falls below $0.85$ when $1-0.98^m>\tfrac{0.07}{0.42}=\tfrac16$, that is $m>\tfrac{\ln(5/6)}{\ln0.98}\approx 9.02$: in the tenth month.
---
**The cases.** The error of a share is about $\sqrt{\tfrac{0.92\cdot0.08}n}$. For $5$ points to be two errors we need $n\approx\tfrac{0.0736}{0.025^2}\approx 118$.
:::

::: esercizio Feedback between prediction and data [medio]
Two districts have the same rate of visible crimes per visit. The register contains $60$ and $40$, and the next day the visits are divided in proportion to the register. How many crimes do we expect to add to each with $1000$ visits and one crime in ten? What does the proportion become? What must be recorded to get out of it?
>>> soluzione
**Added.** $600$ visits and $60$ crimes, $400$ visits and $40$ crimes. The register becomes $120$ and $80$.
---
**The proportion** stays $60\%$: the new data, however many, repeat the initial situation and seem to confirm it.
---
**To get out of it** we record the visits, and compare the number of crimes **per visit**: $0.1$ and $0.1$.
:::

::: esercizio Compatible and incompatible criteria [avanzato]
With frequencies $p_A\ne p_B$, suppose we choose a rule with the same shares found $T$ and false alarms $F$ in the two groups. Write the precision as a function of $p$ and show that it grows with $p$. Compute it for $T=0.7$, $F=0.2$, $p_A=0.25$, $p_B=0.43$. What does it mean for a person chosen in group A?
>>> soluzione
**The precision.** $V=\tfrac{pT}{pT+(1-p)F}=\tfrac1{1+\frac{1-p}p\cdot\frac FT}$. As $p$ grows the term $\tfrac{1-p}p$ falls, so $V$ grows.
---
**The numbers.** $V_A=\tfrac{0.175}{0.175+0.15}\approx 0.54$; $V_B=\tfrac{0.301}{0.301+0.114}\approx 0.73$.
---
**For someone chosen in A** the flag is worth less: almost one in two is wrong, against one in four in B. Errors shared equally have made the signal different.
:::

## Did you get it? {#domande}

::: domanda Impossibility of three simultaneous guarantees
Two groups have different frequencies of the event. A supplier promises the same precision, the same false alarms and the same share found. What do you think?
( ) That more data are needed. | More data improve the model, and the identity remains.
(x) That the promise is impossible, short of a system that never errs. | With different frequencies at least one of the three must change.
( ) That they have a very advanced model. | The formula holds for any model.
:::

::: domanda Input outside the domain
A model trained on human chests receives by mistake the X-ray of a cat, and answers “pneumonia, $97\%$”. What does that $97\%$ indicate?
( ) That the cat is almost certainly ill. | The model has never seen a cat.
( ) That the model is poorly calibrated on patients. | It could be very well calibrated on them.
(x) That, having to choose among its entries, that one wins by far. | The number compares the entries with one another, and is silent about the case being alien.
:::

::: domanda Data selected by past decisions
A bank trains the model only on the customers to whom it has already granted a loan. What problem arises?
(x) It knows nothing of those refused, and will go on not knowing whether the refusal was right. | Yesterday's choice decides which data will exist tomorrow.
( ) None: they are the most reliable data. | They are reliable about those who were accepted.
( ) The data are too few. | It may have millions, and the problem remains.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With different frequencies in the groups, precision, false alarms and events found can be levelled two at a time, never all together.
- Which equality to choose is a decision for people, and must be made public.
- A model answers even beyond its edge, and there the confidence it declares is worth little.
- An automatic decision may create the data that confirm it.
- Before using it: on whom it was tested, what it measures, when it abstains, who can challenge it.
:::

**Before this lesson**: [Adversarial examples](unit:spiegabilita-e-limiti-3); [Choice of the threshold and the ROC curve](unit:classificazione-3).

**After this lesson**: [Test design and coverage](unit:test-versioni-e-progettazione-1); [Bayesian classification and decision thresholds](unit:probabilita-e-teorema-di-bayes-4).

**Further reading**: A. Chouldechova, “Fair prediction with disparate impact”, 2017; J. Kleinberg, S. Mullainathan, M. Raghavan, “Inherent Trade-Offs in the Fair Determination of Risk Scores”, 2017; M. Mitchell and others, “Model Cards for Model Reporting”, 2019; S. Barocas, M. Hardt, A. Narayanan, *Fairness and Machine Learning*.
