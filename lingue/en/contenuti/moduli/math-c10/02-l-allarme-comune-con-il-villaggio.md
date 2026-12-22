---
id: m02
titolo: The alarm shared with the village
sottotitolo: [sottotitolo] A field chapter on the storm alarm system that the colony shares with the village, with two stations that may be wrong, to learn the sample space and events, classical probability with its hypotheses, union and complement, conditional probability, independence and draws without replacement
tipo: capitolo
livello: applica
minuti: 45
luogo: villaggio
concetti: sample space and events; classical probability; union and complement; conditional probability; independence
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Modelli di probabilità”, with the sub-paragraph “Spazio campionario ed eventi”, and “Condizionamento e indipendenza”, with the sub-paragraph “Il gruppo di riferimento”; unit “Combinatorics, probability and statistics” of the guided path
---
## [tit] The shared alarm {#allarme}

Storms arrive from the sea, and the colony {{colonia}} and the {{villaggio}} have built an alarm system together: two stations on the coast, each with its own sensors for pressure and wind, send a signal when a storm approaches, and the sirens sound in the colony and in the village. The village has put Oseme in charge of following the system, and Leopoldo Cicognani runs it from the colony’s radio room. Oseme asks a simple question: how far can the sirens be trusted?

Annunziata Varchi accompanies the class to the meeting. To answer, she says, we must first build a model: which outcomes are possible, which probabilities to assign to each, which hypotheses are made.

## [tit] Sample space and events {#spazio}

The set of all the possible outcomes of an experiment is called the sample space, and is indicated by $\Omega$. An event is a set of outcomes. For the throw of a die the sample space is $\{1,2,3,4,5,6\}$, and the event “an even number comes up” is the set $\{2,4,6\}$. The certain event is $\Omega$, the impossible one the empty set.

With events we build other events. The union $A\cup B$ occurs when at least one of the two events occurs, the intersection $A\cap B$ when both occur, the complement $\bar A$ when $A$ does not occur. For the two stations, calling $A$ the event “the first station gives the alarm” and $B$ the event “the second gives the alarm”, the event “at least one siren sounds” is $A\cup B$, and the event “no station gives the alarm” is the complement of the union.

A probability assigns to each event a number between 0 and 1, with $P(\Omega)=1$, and adds the probabilities of events that have no outcomes in common. From these rules follow two formulas used all the time:
$$P(\bar A)=1-P(A),\qquad P(A\cup B)=P(A)+P(B)-P(A\cap B).$$
In the second the intersection is subtracted because the outcomes common to the two events have been counted both in $A$ and in $B$.

## [tit] Classical probability and its hypotheses {#classica}

Ippolito Gualandi recalls the formula learned at lower secondary school: favourable divided by possible. Annunziata writes it with its condition:
$$P(A)=\frac{\text{number of favourable outcomes}}{\text{number of possible outcomes}},$$
valid when the outcomes are finite in number and all equally probable. Equal probability is a hypothesis of the model, and it has to be checked.

To show this, the class throws two dice. The ordered pairs of outcomes are 36, and with fair and independent dice they are equally probable, each with probability $1/36$. The sums go from 2 to 12, with probabilities different from one another: the 2 comes only from the pair $(1,1)$, the 7 from six pairs, $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$, $(6,1)$. The probability of the sum 7 is $6/36=1/6$, that of the sum 8, which comes from five pairs, is $5/36$, and saying that each sum has probability $1/11$ would be a mistake, because the eleven sums are not equally probable outcomes.

Annunziata adds an example of the formula for the union. On the die, let $A$ be the event “even” and $B$ the event “greater than four”, that is $\{5,6\}$. The intersection is $\{6\}$, and $P(A\cup B)=\tfrac36+\tfrac26-\tfrac16=\tfrac23$. Ippolito checks by counting: the union is $\{2,4,5,6\}$, four outcomes out of six.

## [tit] Two stations and the complement {#stazioni}

Leopoldo supplies the data of the tests. When a storm really arrives, the first station gives the alarm in 90% of cases, the second in 80%: the sensors may break down, or the storm may arrive from a badly covered direction. The two stations have separate power supplies and sensors, and their failures can be considered independent.

Two events are called independent when $P(A\cap B)=P(A)\,P(B)$. With this hypothesis, the probability that both stations give the alarm during a storm is $0.9\cdot0.8=0.72$. For the siren one station is enough, and the complement is the best way: both stay silent with probability $0.1\cdot0.2=0.02$, so at least one gives the alarm with probability
$$1-0.02=0.98.$$
Oseme remarks that two mediocre stations together do better than one good one. Annunziata recalls that the result depends on independence: if the two stations were powered by the same line, a single failure would switch them both off, and the calculation would be wrong.

## [tit] False alarms {#falsi}

Oseme has a second worry: sirens that sound without a storm. Leopoldo estimates that, on a calm day, each station gives a false alarm with probability 0.05, because of an isolated gust or a disturbed sensor, and these errors too are independent between the two stations. The siren sounds by mistake if at least one of the two is wrong, and the complement gives
$$1-0.95\cdot0.95=1-0.9025\approx0.098.$$
Almost one calm day in ten would have a useless siren. The system that sounds the siren at the first signal protects better from storms and is wrong more often on calm days. Leopoldo proposes the opposite alternative, the siren only when both stations sound: false alarms would fall to $0.05^2=0.0025$, one every four hundred calm days, but a storm would be left without a siren with probability $1-0.72=0.28$. Oseme and Leopoldo choose the rule of the first signal, because a storm without an alarm costs much more than a useless siren, and they decide to explain to the families of the colony and of the village that some alarms will be false.

## [tit] Frequencies and probabilities {#frequenze}

Annunziata points out that the numbers in the register are frequencies observed over 120 days, and that the probabilities of the model are an idealisation of them. With another season the register would give slightly different numbers: 29 or 32 days instead of 30. Frequencies estimate probabilities the better the longer the period observed, provided that the conditions stay the same; an unusually stormy season would shift all the estimates.

## [tit] Conditional probability {#condizionata}

Oseme brings the register of the past season: 120 days of observation. The first station gave the alarm on 30 days, the second on 24, both on 18. Choosing one of the 120 days at random, the probability that both sounded is $18/120=0.15$.

If we know that the second station sounded, the reference group narrows to its 24 days, and on 18 of these the first sounded too. The probability of the first station, knowing that the second sounded, is therefore $18/24=0.75$. Annunziata writes the general definition: for $P(B)>0$,
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}.$$
With the frequencies of the register, $P(A\mid B)=0.15/0.20=0.75$. In the opposite direction, $P(B\mid A)=18/30=0.6$: the two conditional probabilities have the same numerator and different denominators, because the known information changes.

Are the alarms of the register independent? Without information, the first station sounds with probability $30/120=0.25$; knowing that the second sounded, with probability $0.75$. The two probabilities are very different, and indeed $P(A)\,P(B)=0.25\cdot0.20=0.05$, far from $0.15$. The alarms are strongly dependent, and rightly so: they respond to the same storms. Ippolito finds the difference from the previous calculation. The failures of the two stations are independent given a storm; the alarms, considered over all days, depend on the presence of the storm, which makes them sound together.

## [tit] Incompatible and independent {#incompatibili}

Ippolito confuses two words for a moment, and Annunziata separates them. Two incompatible events exclude each other, like “the storm arrives before noon” and “the storm arrives after noon”, for one and the same storm. Two independent events have nothing to do with each other, in the sense that knowing that one has occurred leaves the probability of the other unchanged. If two incompatible events both have positive probability, they are dependent: knowing that one has occurred makes the other impossible, and the conditional probability falls to zero.

## [tit] A draw without replacement {#urna}

For the annual test of the stations two inspectors are drawn from eight volunteers, five from the colony and three from the village. Oseme wants to know how likely it is that the village will be left without inspectors. One name is drawn, then a second from those left. The probability that the first is from the colony is $5/8$; knowing that it is, seven names are left, four of them from the colony, and the probability that the second is too is $4/7$. Along a path of the tree the probabilities are multiplied:
$$P(\text{two from the colony})=\frac58\cdot\frac47=\frac{20}{56}=\frac5{14}.$$
Two inspectors from the village come out with probability $\tfrac38\cdot\tfrac27=\tfrac6{56}$, one from each side with probability $\tfrac{15}{56}+\tfrac{15}{56}=\tfrac{15}{28}$, adding the two distinct paths. The four final probabilities add up to 1. With replacement, that is putting the first name back into the urn, the probability of two names from the colony would be $(5/8)^2=25/64$: the hypothesis about the procedure changes the result. The joint council decides to draw one inspector from each side.

## What remains {#bilancio}

A model of probability starts from the sample space and from the events; the formula of favourable cases over possible cases requires equally probable outcomes, and the sums of two dice show that the hypothesis has to be checked. The complement turns “at least one” into “none”, and the formula for the union subtracts the intersection counted twice. Conditional probability narrows the reference group to the known information, and two events are independent when conditioning leaves the probability unchanged. Incompatibility and independence are different concepts. In draws without replacement the probabilities change after each draw. Oseme takes the answer back to the village: with the two stations independent, a storm is left without an alarm twice in a hundred.

## Check questions {#controllo}

::: esercizio [blocco] The sum 10 [medio]
With two fair dice, what is the probability that the sum is 10? And that it is at least 10?
>>> soluzione
The sum 10 comes from $(4,6)$, $(5,5)$, $(6,4)$: $3/36=1/12$. At least 10: adding the sums 11, two pairs, and 12, one pair, we obtain $6/36=1/6$.
:::

::: esercizio [blocco] Three stations [medio]
If a third independent station were added, which gives the alarm with probability 0.7, what would be the probability that at least one of the three sounds during a storm?
>>> soluzione
All stay silent with probability $0.1\cdot0.2\cdot0.3=0.006$; at least one sounds with probability $0.994$.
:::

::: esercizio [blocco] From the register [medio]
With the data of the register, what is the probability that neither of the two stations sounded on a day chosen at random?
>>> soluzione
At least one sounded on $30+24-18=36$ days. Neither on $120-36=84$ days: probability $84/120=0.7$.
:::
