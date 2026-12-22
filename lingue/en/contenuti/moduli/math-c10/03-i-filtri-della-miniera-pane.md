---
id: m03
titolo: The filters of the Pane mine
sottotitolo: [sottotitolo] An advanced chapter in the sea-floor mine, where the pump filters come from two suppliers and some of them are faulty, to learn how to invert conditioning with Bayes’ formula, repeated trials and the binomial distribution, the comparison between theoretical probability and observed frequency and the law of large numbers
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:miniera
concetti: conditional probability; Bayes' formula; binomial distribution; relative frequency and the law of large numbers; independence
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Condizionamento e indipendenza”, with the sub-paragraph “Un’inversione del condizionamento, con numeri controllabili”, “Prove ripetute e modello binomiale” and “Probabilità teorica e frequenza osservata”; unit “Combinatorics, probability and statistics” of the guided path
---
## [tit] The filters of the pumps {#filtri}

In the Fodina Pane five people extract ore from the coastal sea floor, and a rover carries it to {{colonia}}, 1.3 kilometres away. The pumps that keep the digging shafts dry have filters that are replaced every week. The filters come from two suppliers: the colony’s workshop, which produces 70% of them, and the shipments from orbit, which supply the remaining 30%. The acceptance tests show that 3% of the workshop’s filters are faulty, against 6% of those shipped.

One morning a pump stops because of a faulty filter. The head of the mine asks Leopoldo Cicognani where the filter probably comes from, and whether it is worth reviewing the orders. Annunziata Varchi takes the class to the mine, because the question requires reversing a conditional probability.

## [tit] Reversing the conditioning {#bayes}

Ippolito Gualandi answers at once: the filter probably comes from the shipments, because their filters are faulty twice as often. Annunziata asks him to check with the numbers, translating the percentages into a reference batch of 1000 filters.

| origin | filters | faulty | good |
|---|---|---|---|
| workshop | 700 | $700\cdot0.03=21$ | 679 |
| shipments | 300 | $300\cdot0.06=18$ | 282 |
| total | 1000 | 39 | 961 |

The filter of the stopped pump belongs to the group of the 39 faulty ones, and 21 of these come from the workshop. The probability that it comes from the workshop, knowing that it is faulty, is therefore $21/39=7/13$, about 54%. Ippolito was wrong: the workshop produces better filters, but it produces so many of them that most of the faulty ones come from there all the same.

Annunziata finds the result again with probabilities. Let us call $O$ the event “the filter comes from the workshop”, $S$ the event “it comes from the shipments” and $D$ the event “it is faulty”. The two groups of faulty filters are disjoint and together form $D$:
$$P(D)=P(O)\,P(D\mid O)+P(S)\,P(D\mid S)=0.7\cdot0.03+0.3\cdot0.06=0.039.$$
The definition of conditional probability, read in both directions, gives $P(O\cap D)=P(D\mid O)\,P(O)$, and so
$$P(O\mid D)=\frac{P(D\mid O)\,P(O)}{P(D)}=\frac{0.021}{0.039}=\frac7{13}.$$
This is Bayes’ formula: it makes it possible to pass from the probability of the effect given the cause, the workshop’s 3% of faults, to the probability of the cause given the effect, the 54% of faulty filters coming from the workshop. The 3% and the 54% answer different questions, with different denominators: the first counts among the workshop’s filters, the second among the faulty filters. Mixing them up is one of the most common mistakes in probabilistic reasoning. The other 18 faulty filters come from the shipments, $P(S\mid D)=18/39=6/13$, and the two conditional probabilities add up to 1, because the workshop and the shipments exhaust the origins of the filters.

The head of the mine draws his conclusion: it is best to improve the workshop, from which more than half of the failures come, even though the shipments have twice the fault rate.

## [tit] Repeated trials {#binomiale}

The second question concerns the boxes. The shipments arrive in boxes of 10 filters, and the head of the mine wants to know how often a box contains at least two faulty filters. Annunziata introduces a random variable: a number associated with each outcome, here the number $X$ of faulty filters in the box.

If the filters are faulty independently of one another, each with probability $p=0.06$, a particular sequence with $k$ faulty and $10-k$ good filters has probability $p^k(1-p)^{10-k}$. The positions of the faulty ones in the box can be chosen in $\binom{10}k$ ways, and the sequences are disjoint, so
$$P(X=k)=\binom{10}k\,p^k\,(1-p)^{10-k}.$$
This is the binomial distribution, which describes the number of successes in $n$ independent trials with the same probability $p$; here the “success” is a faulty filter, and the word has no sense of approval at all.

For the box:
$$P(X=0)=0.94^{10}\approx0.539,\qquad P(X=1)=10\cdot0.06\cdot0.94^9\approx0.344.$$
The probability of at least two faulty filters is the complement: $1-0.539-0.344\approx0.118$. About one box in eight contains two or more. Ippolito checks that all the probabilities add up to 1: adding the cases from two to ten as well, the total is $(0.06+0.94)^{10}=1$, by the expansion of the binomial.

::: figura calcolo-math-c10
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,280,552,280],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52,284,52,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,314],"s":"[fig] faulty filters in the box","c":"ax","size":13,"a":"end"},{"t":"text","p":[61,22],"s":"P(X = k)","c":"ax","size":13,"a":"start"},{"t":"line","p":[92.5,280,92.5,285],"c":"ax"},{"t":"text","p":[92.5,299],"s":"0","c":"muted","size":12,"a":"middle"},{"t":"line","p":[160,280,160,285],"c":"ax"},{"t":"text","p":[160,299],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[227.5,280,227.5,285],"c":"ax"},{"t":"text","p":[227.5,299],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[295,280,295,285],"c":"ax"},{"t":"text","p":[295,299],"s":"3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[362.5,280,362.5,285],"c":"ax"},{"t":"text","p":[362.5,299],"s":"4","c":"muted","size":12,"a":"middle"},{"t":"line","p":[430,280,430,285],"c":"ax"},{"t":"text","p":[430,299],"s":"5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[497.5,280,497.5,285],"c":"ax"},{"t":"text","p":[497.5,299],"s":"6","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47,198.71,52,198.71],"c":"ax"},{"t":"text","p":[43,202.71],"s":"0.2","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,117.42,52,117.42],"c":"ax"},{"t":"text","p":[43,121.42],"s":"0.4","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,36.13,52,36.13],"c":"ax"},{"t":"text","p":[43,40.13],"s":"0.6","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[70.9,280],[70.9,61.08],[114.1,61.08],[114.1,280]],"c":"force2","w":2.4},{"t":"text","p":[92.5,54.08],"s":"0.539","c":"force2","size":12,"a":"middle"},{"t":"poly","pts":[[138.4,280],[138.4,140.26],[181.6,140.26],[181.6,280]],"c":"force2","w":2.4},{"t":"text","p":[160,133.26],"s":"0.344","c":"force2","size":12,"a":"middle"},{"t":"poly","pts":[[205.9,280],[205.9,239.86],[249.1,239.86],[249.1,280]],"c":"force","w":2.4},{"t":"text","p":[227.5,232.86],"s":"0.099","c":"force","size":12,"a":"middle"},{"t":"poly","pts":[[273.4,280],[273.4,273.17],[316.6,273.17],[316.6,280]],"c":"force","w":2.4},{"t":"text","p":[295,266.17],"s":"0.017","c":"force","size":12,"a":"middle"},{"t":"poly","pts":[[340.9,280],[340.9,279.24],[384.1,279.24],[384.1,280]],"c":"force","w":2.4},{"t":"text","p":[362.5,272.24],"s":"0.002","c":"force","size":12,"a":"middle"}]}
---
The distribution of the number of faulty filters in a box of ten, with $p=0.06$. The bars from two upwards, in orange, add up to about 0.118: one box in eight. Beyond four faulty filters the probabilities are too small to appear.
:::

## [tit] The conditions of the model {#condizioni}

Annunziata insists on the conditions. The binomial model requires a fixed number of trials, independence between the trials and the same probability at each trial. If the faults came from a problem in a whole production batch, the filters of one box would be all good or faulty together, and independence would be missing.

Draws without replacement from a small population also fall outside the model. In a box of 20 filters there are 2 faulty ones, and the head of the mine takes 5 of them for a test. The probability of not taking any faulty one is the number of groups of 5 good filters divided by the number of all the groups of 5:
$$\frac{\binom{18}5}{\binom{20}5}=\frac{8568}{15{,}504}\approx0.553.$$
The binomial model, with $p=2/20=0.1$, would give $0.9^5\approx0.590$: a different value, because after each draw the composition of the box changes. With a very large population the difference becomes negligible, and the binomial model is once again a good approximation.

## [tit] The test bench and the base rate {#collaudo}

The workshop’s new test bench flags as faulty 95% of the faulty filters, but it is also wrong with 2% of the good filters, which are discarded by mistake. Ippolito asks how probable it is that a flagged filter is really faulty, and proposes 95%. Annunziata has him redo the calculation with a batch of 10,000 filters, with the overall fault rate of 3.9%. The faulty filters are 390, and the bench flags about 370 of them; the good ones are 9610, and the bench flags about 192 of them by mistake. Among the 562 flagged filters, the faulty ones are about 370:
$$P(\text{faulty}\mid\text{flagged})\approx\frac{370}{562}\approx66\%.$$
One flagged filter in three is good, even though the bench recognises almost all the faulty ones. The reason is the base rate: the good filters are so numerous that even 2% of errors produces many flags. Annunziata adds that the same reasoning holds for every control test applied to a rare problem, from alarms to medical tests, and that this is why a first positive result is usually confirmed with a second independent test. Ippolito redoes the calculation for a filter flagged twice, supposing the errors of the two tests to be independent: the starting probability becomes 66%, and the update gives about $0.66\cdot0.95/(0.66\cdot0.95+0.34\cdot0.02)\approx99\%$.

## [tit] How many faulty filters on average {#media}

The head of the mine also wants a simple number for the orders. In a box of 10 filters from the shipments, the average number of faulty ones is $10\cdot0.06=0.6$; over 50 boxes, about 30 filters to be discarded. In general the average number of successes in $n$ binomial trials is $np$. The mean value may not be one of the possible values, because no box contains 0.6 faulty filters: it describes the behaviour of many boxes together.

## [tit] Probability and frequency {#frequenza}

At the end of the year the mine has used 400 filters, and 15 have turned out to be faulty: a relative frequency of $15/400=3.75\%$. The model predicted $P(D)=3.9\%$, that is 15.6 filters out of 400. Ippolito asks whether the difference disproves the model. Annunziata answers that an observed frequency oscillates around the probability, and that the deviation of a little more than half a filter is entirely normal.

The law of large numbers, which Annunziata states without proof, concerns independent trials with the same probability $p$: for every fixed threshold, the probability that the relative frequency departs from $p$ by more than the threshold tends to zero when the number of trials grows. The law does not say that every new trial brings the frequency closer to the probability, nor that after a run of good filters a faulty one becomes more probable. The next filter always has probability 0.039 of being faulty, whatever the history of the previous ones, because the trials are independent.

The head of the mine tells how a colleague of his, after ten good filters in a row, had discarded the eleventh “because it was the turn of a faulty one”. Annunziata calls this reasoning the gambler’s fallacy: attributing to the trials a memory they do not have. The compensation described by the law of large numbers comes from dilution, and later trials leave the earlier ones intact: over thousands of trials, a few dozen initial deviations weigh less and less.

## What remains {#bilancio}

Bayes’ formula reverses a conditional probability, and a reference batch with whole numbers makes the calculation checkable: the denominator is the total of the cases that have the observed effect, collected from all the causes. The probability of the effect given the cause and that of the cause given the effect are different, and mixing them up leads to wrong conclusions. The binomial distribution counts the successes in a fixed number of independent trials with the same probability, and its terms are those of the expansion of the binomial. The base rate decides how much a positive check is worth. Draws without replacement from a small population require another model. The observed frequency oscillates around the probability, and the law of large numbers concerns long series, without giving the trials any memory. After the meeting, the colony’s workshop received a new test bench for its filters.

## Check questions {#controllo}

::: esercizio [blocco] Another supplier [avanzato]
If the workshop produced 50% of the filters with 3% of faults and the shipments 50% with 6%, what would be the probability that a faulty filter comes from the workshop?
>>> soluzione
Out of 1000 filters: 15 faulty ones from the workshop and 30 from the shipments. $P(O\mid D)=15/45=1/3$.
:::

::: esercizio [blocco] Exactly two [avanzato]
With $p=0.06$, what is the probability that a box of 10 filters contains exactly two faulty ones?
>>> soluzione
$\binom{10}2\cdot0.06^2\cdot0.94^8=45\cdot0.0036\cdot0.6096\approx0.099$.
:::

::: esercizio [blocco] At least one faulty filter [avanzato]
How many filters from the shipments must be examined for the probability of finding at least one faulty one to exceed 50%?
>>> soluzione
We need $1-0.94^n>0.5$, that is $0.94^n<0.5$. $0.94^{11}\approx0.506$ and $0.94^{12}\approx0.476$: 12 filters are needed.
:::
