---
unit: probabilita-e-teorema-di-bayes-2
titolo: Events, rules, independence
sottotitolo: Three axioms are enough to calculate with chance
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Chevalier de Méré's bets
A gambler of the seventeenth century won by betting that he would get at least one six in four throws of a die. He moved to a bet that seemed identical to him: at least one double six in twenty-four throws of two dice. The double six is six times rarer, and the throws are six times as many. Yet he began to lose. Why?
:::

The question, linked to the name of the Chevalier de Méré, reached Pascal and Fermat, and from their letters the calculus of probability was born. The answer requires precise rules: when probabilities add up, when they multiply, what it means for two events to ignore each other. The rules are few. The difficulty lies in recognising which one is needed, and a mistake of recognition produces plausible and wrong numbers.

## The idea in words {#idea}

::: idea A kilogram of sand to spread
Let us draw all the possible outcomes as a floor and spread a kilogram of sand over it, denser where the outcomes are more probable. An event is a region of the floor, and its probability is the weight of the sand it contains. Separate regions are weighed one at a time and added; if two regions overlap, the common part must be counted only once.
:::

The clue of the previous lesson has a simple picture here: knowing that $B$ has happened means keeping only the sand of $B$ and bringing it back to one kilogram. Two events are independent when this operation leaves $A$ with the same share it had on the whole floor.

The analogy has two limits.

- Sand can be seen and weighed. Probabilities are obtained from symmetries, from observed frequencies or from a model, and two people may spread it differently.
- Independence cannot be seen in the drawing: it depends on the weights, and two overlapping regions can be independent or linked.

## The guided experiment {#esperimento}

::: previsione Four throws and twenty-four double throws
Which of the two bets exceeds one half?
( ) Both, with the same value: $\tfrac46=\tfrac{24}{36}$.
(x) Only the first, by a little.
( ) Only the second, by a little.
( ) Neither.
>>> esito
It is best to calculate the probability of losing. Four throws without a six: $\left(\tfrac56\right)^4\approx 0.482$. Twenty-four without a double six: $\left(\tfrac{35}{36}\right)^{24}\approx 0.509$. The wins are worth $0.518$ and $0.491$: one just above one half, the other just below.
:::

::: laboratorio leggi
{"legge":"binomiale","n":4,"p":0.1667,"intervallo":[1,4]}
---
The bars say how likely it is to get $0,1,2,\dots$ sixes in four throws. The light part is the win. Then take $n$ to $24$, write $0.0278$ in place of $p$ and widen the interval up to $24$: it is the second bet.
:::

In the two bets the mean number of successes is the same, two thirds. What changes is how it is distributed: in the second, double hits are slightly more frequent, and with the same mean they leave us empty-handed more often. Adding $\tfrac16$ four times gives the mean number of successes, $\tfrac46$, and the mean number of successes exceeds the probability of having at least one, because it counts twice the series with two sixes. With seven throws the sum would give $\tfrac76$, more than one, and the absurdity reveals the wrong rule.

## The formalism {#formalismo}

::: definizione Probability space
The **sample space** $\Omega$ is the set of outcomes; an **event** is a subset of $\Omega$. A probability assigns to every event a number $P(A)$ with three rules. First, $P(A)\ge 0$. Second, $P(\Omega)=1$. Third, if $A_1,A_2,\dots$ are pairwise disjoint, $P(A_1\cup A_2\cup\dots)=P(A_1)+P(A_2)+\dots$
:::

When the outcomes are finite and equally likely, $P(A)$ is the number of favourable outcomes divided by the total number. It is a special case, convenient and rare: it holds for dice and well-shuffled packs of cards, and must be justified each time.

::: lettura Counting only once
{"w":420,"h":232,"items":[{"t":"rect","vuoto":true,"p":[16,14,388,204],"c":"muted","r":10},{"t":"circle","vuoto":true,"p":[162,116,78],"c":"force","parte":"a"},{"t":"circle","vuoto":true,"p":[258,116,78],"c":"force2","parte":"b"},{"t":"poly","pts":[[210.0,54.5],[217.5,61.2],[224.2,68.9],[229.7,77.3],[234.2,86.4],[237.4,96.0],[239.3,105.9],[240.0,116.0],[239.3,126.1],[237.4,136.0],[234.2,145.6],[229.7,154.7],[224.2,163.1],[217.5,170.8],[210.0,177.5],[202.5,170.8],[195.8,163.1],[190.3,154.7],[185.8,145.6],[182.6,136.0],[180.7,126.1],[180.0,116.0],[180.7,105.9],[182.6,96.0],[185.8,86.4],[190.3,77.3],[195.8,68.9],[202.5,61.2]],"close":true,"fill":true,"c":"accent","parte":"c"},{"t":"text","p":[124,122],"s":"A","size":24,"i":true,"c":"force","parte":"a"},{"t":"text","p":[296,122],"s":"B","size":24,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[210,33],"s":"A ∩ B","size":15.5,"i":true,"c":"accent","parte":"c"},{"t":"text","p":[380,42],"s":"Ω","size":20,"c":"muted"}]}
---
$$P(A\cup B)=\parte{a}{P(A)}+\parte{b}{P(B)}-\parte{c}{P(A\cap B)}$$

[a] $P(A)$ : all the sand of $A$, including the common part
[b] $P(B)$ : all the sand of $B$, including the common part
[c] $P(A\cap B)$ : the common part, counted twice by the sum and removed once
:::

::: definizione Independent events
$A$ and $B$ are **independent** if $P(A\cap B)=P(A)\,P(B)$. If $P(B)>0$, this is equivalent to $P(A\mid B)=P(A)$. Several events are independent if the product rule holds for every group that can be chosen from them.
:::

::: legge Total probability
If the events $H_1,\dots,H_n$ are disjoint and cover $\Omega$, then $P(E)=\sum_i P(E\mid H_i)\,P(H_i)$ and $P(H_k\mid E)=\dfrac{P(E\mid H_k)\,P(H_k)}{\sum_i P(E\mid H_i)\,P(H_i)}$.
:::

| We want | Rule | Condition |
|---|---|---|
| $A$ does not happen | $1-P(A)$ | always |
| $A$ or $B$ | $P(A)+P(B)$ | disjoint |
| $A$ and $B$ | $P(A)\,P(B)$ | independent |
| $A$ and $B$ | $P(A\mid B)\,P(B)$ | always |
| at least one of $n$ | $1-(1-p)^n$ | independent, all with probability $p$ |

::: approfondimento Interpretations of probability
For some, probability is a frequency: the share approached by the number of successes when the experiment is repeated many times. For others it is a degree of confidence, the one a coherent person translates into acceptable bets. The first reading suits dice and the parts from a factory; the second also applies to unique facts, such as the outcome of a trial or the presence of water on a certain planet. The axioms, written by Kolmogorov in 1933, hold for both: Bruno de Finetti showed that whoever bets while violating them can be led to a certain loss. The disagreement concerns the meaning of the numbers, and the rules of calculation remain shared.
:::

## The proofs {#dimostrazione}

**The opposite.** $A$ and its complement $A^c$ are disjoint and together make $\Omega$. From the second and third rules $P(A)+P(A^c)=1$. $\square$

**The union.** $A\cup B$ is made of three disjoint pieces: $A\setminus B$, $B\setminus A$, $A\cap B$. Moreover $P(A)=P(A\setminus B)+P(A\cap B)$ and $P(B)=P(B\setminus A)+P(A\cap B)$. Adding, the common part appears twice; removing it once leaves $P(A\cup B)$. $\square$

**Total probability.** $E$ is the union of the disjoint pieces $E\cap H_i$. Hence $P(E)=\sum_iP(E\cap H_i)=\sum_iP(E\mid H_i)P(H_i)$. The second formula is Bayes' theorem with this denominator. $\square$

**Independence passes to the opposites.** If $A$ and $B$ are independent, $P(A\cap B^c)=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)\,(1-P(B))=P(A)P(B^c)$. The same reasoning, repeated, gives the independence of $A^c$ and $B^c$, and this is what allows us to write $(1-p)^n$ for “no success in $n$ trials”. $\square$

## Worked examples {#esempi}

::: esempio Total probability and cause of an error
A site distributes its requests to three servers: $50\%$ to the first, $30\%$ to the second, $20\%$ to the third. The requests that fail are one in a thousand, five in a thousand and twenty in a thousand. How many fail in all? A request has failed: where does it come from?

**The total.** $0.5\cdot 0.001+0.3\cdot 0.005+0.2\cdot 0.02=0.0005+0.0015+0.004=0.006$.

**The origin.** $\tfrac{0.004}{0.006}=\tfrac23$ from the third server, $\tfrac14$ from the second, $\tfrac1{12}$ from the first.

**The decision.** It is best to repair the third, which receives a fifth of the traffic and causes two thirds of the failures.
:::

::: esempio Pairwise and mutual independence
Two fair coins are tossed. $A$: the first gives heads. $B$: the second gives heads. $C$: the two coins give the same result. Are they independent?

**The pairs.** Each event has probability $\tfrac12$. $A\cap B$, $A\cap C$ and $B\cap C$ coincide with “heads and heads”, of probability $\tfrac14=\tfrac12\cdot\tfrac12$: two by two they are independent.

**The three.** $A\cap B\cap C$ is also “heads and heads”: $\tfrac14$, while the product of the three is $\tfrac18$. Two events together determine the third.

**The use.** Disk arrays with a parity bit rely on this property: each disk, alone, says nothing about the contents of the others, and two together rebuild the third.
:::

::: esempio Reliability of multiple copies
A disk fails within a year with probability $0.02$. With three copies on independent disks, how likely is it to lose everything? And if the three disks were in the same room, with one fire a year in a thousand?

**Independent.** $0.02^3=0.000008$: eight cases in a million.

**With the fire.** Conditioning on the fire: $0.001\cdot 1+0.999\cdot 0.000008\approx 0.001008$.

**The reading.** The common cause dominates, and the risk grows by a factor of one hundred and twenty-six. A fourth copy in the same room would be almost useless; one copy elsewhere changes everything.
:::

## Common mistakes {#errori}

::: errore Disjoint events believed independent
Two disjoint events of positive probability are as linked as they can be: if one happens, the other becomes impossible. Independence requires their common part to have weight $P(A)P(B)$, greater than zero.
:::

::: errore Sum of probabilities of overlapping events
The sum $P(A)+P(B)$ is always an upper limit for $P(A\cup B)$, and can exceed one. For “at least one” it is almost always best to go through the opposite, “none”.
:::

::: errore Product rule without independence
The product rule is an assumption about the world. Before using it we ask whether there is a cause capable of moving the two events together: the same electric supply, the same weather, the same programmer.
:::

## Exercises {#esercizi}

::: esercizio Union of two events on a deck [base]
From a pack of $52$ cards, with three picture cards per suit, one card is drawn. How likely is it to be a heart or a picture card? Are the two events independent?
>>> soluzione
**The union.** $\tfrac{13}{52}+\tfrac{12}{52}-\tfrac{3}{52}=\tfrac{22}{52}=\tfrac{11}{26}$.
---
**Independence.** $\tfrac14\cdot\tfrac{12}{52}=\tfrac{3}{52}$, exactly the common part: they are independent, because each suit has the same share of picture cards.
:::

::: esercizio Packet loss in a sequence [base]
Each data packet is lost with probability $0.02$, independently of the others. How likely is it that out of ten at least one is lost?
>>> soluzione
**The opposite.** They all arrive: $0.98^{10}\approx 0.817$.
---
**The answer.** About $0.183$. The sum $10\cdot 0.02=0.2$ is an upper limit, close because double losses are rare.
:::

::: esercizio Independence from the intersection [medio]
$P(A)=0.5$, $P(B)=0.4$, $P(A\cup B)=0.7$. Are the two events independent? What is $P(A\mid B^c)$?
>>> soluzione
**The intersection.** $0.5+0.4-0.7=0.2$.
---
**The comparison.** $0.5\cdot 0.4=0.2$: they are independent.
---
**The conditional.** $P(A\mid B^c)=\tfrac{0.5-0.2}{0.6}=0.5$, as it must be.
:::

::: esercizio Bounds on the probability of a union [medio]
Three failures have probability $0.1$ each. Between which values can the probability that at least one happens lie? What is it if they are independent?
>>> soluzione
**The largest.** Disjoint: $0.3$.
---
**The smallest.** A single event with three names: $0.1$.
---
**Independent.** $1-0.9^3=0.271$.
:::

::: esercizio Birthday paradox [avanzato]
In a class of $23$ people, with $365$ equally likely days, how likely is it that two celebrate on the same day? Find also a simple approximation for $n$ people.
>>> soluzione
**The opposite.** All different: the second person avoids one day, the third two, and so on. $\prod_{k=1}^{22}\left(1-\tfrac{k}{365}\right)\approx 0.493$.
---
**The answer.** About $0.507$, already more than one half.
---
**The approximation.** Since $1-x\approx e^{-x}$ for small $x$, the product is about $e^{-(1+2+\dots+(n-1))/365}=e^{-n(n-1)/730}$. With $n=23$: $e^{-506/730}\approx 0.500$.
---
**The reason.** What counts is the pairs, $\tfrac{23\cdot 22}{2}=253$, many more than the people. The same calculation sets the length of the digital fingerprints of files.
:::

## Did you get it? {#domande}

::: domanda Properties of two disjoint events
$A$ and $B$ are disjoint, with $P(A)=0.3$ and $P(B)=0.2$. What can we say?
( ) They are independent, because they have nothing in common. | If $A$ happens, the probability of $B$ goes from $0.2$ to zero: the link is strong.
(x) $P(A\cup B)=0.5$, and they are dependent. | The sum holds because they are disjoint; $P(A\cap B)=0$ differs from $0.06$.
( ) $P(A\cup B)=0.44$. | This would be the value for independent events: $0.5-0.06$.
:::

::: domanda Absence of memory in coin tosses
A fair coin has given heads ten times in a row. How likely is heads at the eleventh toss?
( ) Less than $\tfrac12$: tails is overdue. | The coin has no memory: the tosses are independent.
(x) $\tfrac12$. | Fairness is given as certain. If it were in doubt, ten heads would cast suspicion on the coin.
( ) $\tfrac1{2^{11}}$. | It is the probability, calculated at the beginning, of eleven heads; ten have already happened.
:::

::: domanda Probability of at least one success
A target is hit with probability $0.2$ at each shot, independently. How likely is it to be hit at least once in three shots?
( ) $0.6$. | It is the mean number of hits; it counts the lucky series two or three times.
( ) $0.008$. | It is the probability of three hits out of three.
(x) $0.488$. | $1-0.8^3=1-0.512$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A probability is a total weight of one spread over the outcomes.
- We add when the events are disjoint; otherwise we remove the common part.
- We multiply when they are independent; otherwise we need the conditional.
- “At least one” is calculated by going through “none”.
- The total probability formula divides a problem into cases and weighs them.
:::

**Before this lesson**: [Conditional probability and Bayes' theorem](unit:probabilita-e-teorema-di-bayes-1).

**After this lesson**: [Trees, tables, likelihood ratios](unit:probabilita-e-teorema-di-bayes-3).

**Further reading**: G. Grimmett and D. Stirzaker, *Probability and Random Processes*, the opening chapter; W. Feller, *An Introduction to Probability Theory and Its Applications*, volume 1.
