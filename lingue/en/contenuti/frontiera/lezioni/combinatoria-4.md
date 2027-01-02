---
unit: combinatoria-4
titolo: Probability, security, testing
sottotitolo: Counting at work: how rare a hand is, how much a rule costs, how to test ten options with six trials
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Pairwise combinatorial testing
A program has ten options, each on or off. Faults almost always arise from the encounter of **two** options. Testing all the configurations takes $1024$ trials. How many are enough to see every combination of every pair of options at least once?
:::

**Six** are enough. Every trial tests in one stroke all the $45$ pairs of options, and by choosing the six well all the $180$ possible encounters are covered. Finding the choice is a problem of combinatorics, and at the end of the lesson we shall know why six are enough and why an eleventh option would require a seventh. The same arsenal measures the rarity of a poker hand, the price of a rule on passwords, the size of a network.

## The idea in words {#idea}

::: idea Probability as a ratio of two counts
When all outcomes are equally possible, the probability of an event is the number of favourable outcomes divided by the total number. The work is all in counting twice **by the same criterion**: if the order is ignored in the total, it must be ignored above the fraction line too.
:::

Weighing two sacks on the same scales gives a fair comparison even if the scales are badly calibrated. Counting both sets with order, or both without, gives the same ratio. Weighing them on two different scales does not.

The analogy has two limits.

- The ratio is a probability only if the outcomes counted are equally possible. Card hands are; the eleven sums of two dice are not.
- A count measures possibilities, and is silent about habits. The permitted passwords are many, those that people actually choose are few.

## The guided experiment {#esperimento}

::: previsione Comparison of flush and straight
In poker, with five cards from a deck of $52$, a **flush** (five cards of the same suit) beats a **straight** (five consecutive values). For what reason?
( ) It is a convention.
(x) The flush is about twice as rare.
( ) The flush is ten times rarer.
( ) They have the same frequency, and it was decided by lot.
>>> esito
The flushes are $4\binom{13}5-40=5108$, the straights $10\cdot4^5-40=10\,200$; the $40$ cases removed are the straights all of one suit, which count separately. The poker ranking follows rarity, and it has been verified by counting.
:::

::: laboratorio contare
{"vista":"insiemi","scelte":[{"nome":"miniature passwords","quanti":[625,625,1296,16,81,81,0],"nomi":["no lower case","no upper case","no digits"]},{"nome":"open ports in a network","quanti":[120,90,60,40,25,20,12],"nomi":["port 80","port 443","port 22"]}]}
---
In the first example the passwords have $4$ symbols taken from $\{a,b,c,A,B,C,1,2\}$, and in all they are $8^4=4096$. The circles gather those to be **discarded**. How many remain, if the rule requires at least one lower-case letter, one upper-case letter and one digit? Why is the centre empty?
:::

The discarded passwords are $2368$, the accepted ones $1728$: the rule eliminates more than half of the possibilities. The centre is empty because a password without lower case, upper case and digits would have no symbols. With longer passwords and real alphabets the price of the rule falls, and shortly we calculate it.

## The formalism {#formalismo}

::: legge Number of five-card hands
The possible hands are $\binom{52}5=2\,598\,960$, all equally probable. Every type is built by choosing first the values, then the suits.
:::

| Hand | Count | How many | Frequency |
|---|---|---|---|
| straight flush | $10\cdot4$ | $40$ | $0.0015\%$ |
| four of a kind | $13\cdot48$ | $624$ | $0.024\%$ |
| full house | $13\binom43\cdot12\binom42$ | $3744$ | $0.14\%$ |
| flush | $4\binom{13}5-40$ | $5108$ | $0.20\%$ |
| straight | $10\cdot4^5-40$ | $10\,200$ | $0.39\%$ |
| three of a kind | $13\binom43\binom{12}2\cdot4^2$ | $54\,912$ | $2.1\%$ |
| two pairs | $\binom{13}2\binom42^2\cdot44$ | $123\,552$ | $4.8\%$ |
| one pair | $13\binom42\binom{12}3\cdot4^3$ | $1\,098\,240$ | $42\%$ |
| nothing | the rest | $1\,302\,540$ | $50\%$ |

Two pairs deserve attention: the two values of the pairs are chosen together, $\binom{13}2$, because they have the same role. In the full house the roles are different, and we write $13\cdot12$.

**Samples without replacement.** The same scheme holds for every draw. From $N$ objects, $K$ of which are special, we take $n$. The probability of having exactly $k$ special ones is $\dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$: count the special ones and the others separately.

Back to the trials. They are written as rows of a table, with one column per option. The requirement is that, for any two columns, all four encounters $00,01,10,11$ appear among the rows.

::: lettura Six trials, ten options
{"w":380,"h":210,"items":[{"t":"text","p":[216,18],"s":"ten options","c":"muted","size":14},{"t":"text","p":[38,49],"s":"trial 1","c":"force3","size":14,"parte":"z"},{"t":"text","p":[38,77],"s":"trial 2","c":"muted","size":14},{"t":"text","p":[38,105],"s":"trial 3","c":"muted","size":14},{"t":"text","p":[38,133],"s":"trial 4","c":"muted","size":14},{"t":"text","p":[38,161],"s":"trial 5","c":"muted","size":14},{"t":"text","p":[38,189],"s":"trial 6","c":"muted","size":14},{"t":"poly","pts":[[78,32],[102,32],[102,56],[78,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[78,60,24,24],"c":"force4","parte":"u"},{"t":"rect","p":[78,88,24,24],"c":"force4","parte":"u"},{"t":"rect","p":[78,116,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[78,144],[102,144],[102,168],[78,168]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[78,172],[102,172],[102,196],[78,196]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[106,32],[130,32],[130,56],[106,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[106,60,24,24],"c":"force4","parte":"u"},{"t":"rect","p":[106,88,24,24],"c":"force4","parte":"u"},{"t":"poly","pts":[[106,116],[130,116],[130,140],[106,140]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[106,144,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[106,172],[130,172],[130,196],[106,196]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[134,32],[158,32],[158,56],[134,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[134,60,24,24],"c":"force","parte":"c"},{"t":"rect","p":[134,88,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[134,116],[158,116],[158,140],[134,140]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[134,144],[158,144],[158,168],[134,168]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[134,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[162,32],[186,32],[186,56],[162,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[162,60,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[162,88],[186,88],[186,112],[162,112]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[162,116,24,24],"c":"force","parte":"c"},{"t":"rect","p":[162,144,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[162,172],[186,172],[186,196],[162,196]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[190,32],[214,32],[214,56],[190,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[190,60,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[190,88],[214,88],[214,112],[190,112]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[190,116,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[190,144],[214,144],[214,168],[190,168]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[190,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[218,32],[242,32],[242,56],[218,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[218,60,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[218,88],[242,88],[242,112],[218,112]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[218,116],[242,116],[242,140],[218,140]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[218,144,24,24],"c":"force","parte":"c"},{"t":"rect","p":[218,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[246,32],[270,32],[270,56],[246,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"poly","pts":[[246,60],[270,60],[270,84],[246,84]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[246,88,24,24],"c":"force","parte":"c"},{"t":"rect","p":[246,116,24,24],"c":"force","parte":"c"},{"t":"rect","p":[246,144,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[246,172],[270,172],[270,196],[246,196]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[274,32],[298,32],[298,56],[274,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"poly","pts":[[274,60],[298,60],[298,84],[274,84]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[274,88,24,24],"c":"force","parte":"c"},{"t":"rect","p":[274,116,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[274,144],[298,144],[298,168],[274,168]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[274,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[302,32],[326,32],[326,56],[302,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"poly","pts":[[302,60],[326,60],[326,84],[302,84]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[302,88,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[302,116],[326,116],[326,140],[302,140]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[302,144,24,24],"c":"force","parte":"c"},{"t":"rect","p":[302,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[330,32],[354,32],[354,56],[330,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"poly","pts":[[330,60],[354,60],[354,84],[330,84]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[330,88],[354,88],[354,112],[330,112]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[330,116,24,24],"c":"force","parte":"c"},{"t":"rect","p":[330,144,24,24],"c":"force","parte":"c"},{"t":"rect","p":[330,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[74,28],[134,28],[134,200],[74,200]],"close":true,"c":"force4","w":2.2,"parte":"u"}]}
---
$$\parte{z}{\text{row of zeros}}\;+\;\parte{c}{\binom53=10}\;\text{columns with three 1s over five rows}$$

[z] $00$ : the first row, all off, covers the encounter $00$ of every pair
[c] $\binom53$ : every column lights three of the other five rows, and the possible choices are ten
[u] $11$ : two triples taken from five rows always have a row in common, because $3+3>5$
:::

Two different columns have different triples, of the same size: each has a row that the other lacks, and so $01$ and $10$ appear. Everything else is counting. With $n$ trials the same construction holds up to $\binom{n-1}{\lceil n/2\rceil}$ options: $10$ with six, $35$ with eight, $126$ with ten. The trials grow like the logarithm of the options.

**Networks.** Among $n$ computers the possible direct links are $\binom n2$, and every subset of links is a different network: $2^{\binom n2}$. With $5$ nodes they are $1024$, with $10$ more than $35$ trillion. A version $4$ Internet address has $32$ bits; if the first $24$ are fixed, the nodes are distinguished by the last $8$: $2^8=256$ addresses, two of which are reserved.

::: approfondimento Number of orderings of a deck
The orderings of a deck of $52$ cards are $52!$, about $8\cdot10^{67}$. If since the origin of the universe ten billion people had shuffled one deck per second, they would have seen about $4\cdot10^{27}$ orderings, an entirely negligible part. A well-shuffled deck is therefore, almost certainly, in an order that has never existed. "Well shuffled" is the delicate expression. Persi Diaconis, a mathematician and magician, studied with David Bayer the usual shuffle, the one that divides the deck in two and interleaves it. After one shuffle the reachable orders are only $2^{52}-52$, a drop in the ocean. Their calculation showed that about seven shuffles are needed for the deck to become almost uniform, and that the passage from order to disorder happens abruptly. Here too the reasoning begins by counting: how many orders can be reached, and in how many ways each.
:::

## The proofs {#dimostrazione}

**The construction of the trials works.** Let $X$ and $Y$ be two different triples of rows among $2,\dots,6$. *Encounter $11$*: $|X\cap Y|=|X|+|Y|-|X\cup Y|\ge3+3-5=1$. *Encounters $10$ and $01$*: if $X\subseteq Y$, having the same size they would be equal; so there is a row in $X$ and outside $Y$, and by symmetry one in $Y$ and outside $X$. *Encounter $00$*: the first row. $\square$

**Why ten is the maximum** is a deeper theorem, linked to a result of Erdős, Ko and Rado: in a set of $5$ elements a family of subsets that always meet in pairs, none of which contains another, has at most $\binom53$ of them. Here we accept it.

## Worked examples {#esempi}

::: esempio Effect of a rule on passwords
Passwords of $8$ characters from $26$ lower-case letters, $26$ upper-case letters and $10$ digits, with at least one character of each type.

**All.** $62^8\approx2.18\cdot10^{14}$.

**The accepted ones.** $62^8-2\cdot36^8-52^8+10^8+2\cdot26^8\approx1.60\cdot10^{14}$, $73\%$.

**The balance.** For passwords chosen at random the rule removes about half a bit of security, $\log_2 0.73\approx-0.45$. It adds some when people, left free, would use only lower-case letters. One extra character is worth almost six bits.
:::

::: esempio Quality control by sampling
In a batch of $100$ pieces $5$ are defective. $10$ are checked at random. With what probability do they all pass?

**The ratio.** $\binom{95}{10}/\binom{100}{10}$.

**The convenient count.** Look at where the defective ones end up: $\tfrac{90\cdot89\cdot88\cdot87\cdot86}{100\cdot99\cdot98\cdot97\cdot96}\approx0.584$.

**The reading.** More than half of the time the sample is clean and the batch is not. To go below $10\%$ takes $37$ checks.
:::

::: esempio Combinations of six numbers out of ninety
A combination of six numbers between $1$ and $90$.

**How many.** $\binom{90}6=622\,614\,630$.

**In concrete terms.** Playing a thousand different ones a year, it would take hundreds of thousands of years on average.

**"Strange" combinations.** $1,2,3,4,5,6$ has the same probability as any other. It seems rarer because we compare it with "any disordered one", which is an enormous set.
:::

The program builds the six trials and checks all the pairs, then counts the poker hands by values, without listing two and a half million cases.

```python Trials and card hands
from collections import Counter
from itertools import combinations, combinations_with_replacement
from math import comb, prod

columns = [[0] + [int(r in t) for r in range(5)] for t in combinations(range(5), 3)]
rows = list(zip(*columns))
print(*("".join(map(str, r)) for r in rows))
print("pairs covered:", all(len(set(zip(a, b))) == 4 for a, b in combinations(columns, 2)))

hands = Counter()
for values in combinations_with_replacement(range(13), 5):
    m = Counter(values).values()
    if max(m) <= 4:
        hands[tuple(sorted(m, reverse=True))] += prod(comb(4, k) for k in m)
for shape, count in sorted(hands.items(), key=lambda x: x[1]):
    print(shape, count, f"{count / comb(52, 5):.4%}")
>>> uscita
0000000000 1111110000 1110001110 1001101101 0101011011 0010110111
pairs covered: True
(4, 1) 624 0.0240%
(3, 2) 3744 0.1441%
(3, 1, 1) 54912 2.1128%
(2, 2, 1) 123552 4.7539%
(2, 1, 1, 1) 1098240 42.2569%
(1, 1, 1, 1, 1) 1317888 50.7083%
```

The last line gathers the hands with five different values: nothing, straights, flushes and straight flushes, $1\,302\,540+10\,200+5108+40=1\,317\,888$.

## Common mistakes {#errori}

::: errore Different criteria for favourable and possible cases
Two aces in two cards: $\tfrac{4\cdot3}{\binom{52}2}$ puts lines above and groups below, and doubles the probability. The correct ratios are $\tfrac{4\cdot3}{52\cdot51}$ and $\tfrac{\binom42}{\binom{52}2}$, both $\tfrac1{221}$.
:::

::: errore Memory attributed to the draws
Every draw starts afresh. The possible combinations are the same as yesterday, and the urn has no memory.
:::

::: errore Pair coverage mistaken for full coverage
Six trials discover the faults due to one or two options. A fault that requires three together may escape, and to look for it longer tables are needed.
:::

## Exercises {#esercizi}

::: esercizio Probability of aces in a hand [base]
With five cards from a deck of $52$, with what probability is there at least one ace? And with what exactly two?
>>> soluzione
**At least one.** $1-\binom{48}5/\binom{52}5=1-\tfrac{1\,712\,304}{2\,598\,960}\approx0.341$.
---
**Exactly two.** $\binom42\binom{48}3/\binom{52}5=\tfrac{6\cdot17\,296}{2\,598\,960}\approx0.040$.
:::

::: esercizio Addresses in a subnet [base]
In a network with the first $20$ bits fixed out of $32$, how many addresses remain? Into how many subnets of $256$ addresses can it be divided?
>>> soluzione
**The addresses.** $2^{12}=4096$.
---
**The subnets.** A subnet uses $8$ bits; $4$ remain to distinguish them: $2^4=16$, and indeed $16\cdot256=4096$.
:::

::: esercizio Counting a three of a kind [medio]
Justify the count of three of a kind, $13\binom43\binom{12}2\cdot4^2$. Why is writing $13\binom43\cdot48\cdot44$ wrong, and by how much?
>>> soluzione
**The construction.** The value of the three, $13$; its suits, $\binom43$; two other different values, $\binom{12}2$; a suit for each, $4^2$.
---
**The mistake.** $48\cdot44$ chooses the last two cards in order, and every hand comes out twice: $109\,824$, double.
---
**Why $44$ rather than $47$.** The second loose card must also avoid the value of the first, otherwise we have a full house.
:::

::: esercizio Number of networks connected to a centre [medio]
Among $6$ computers, how many sets of links are there in all? In how many is a fixed computer linked to all the others? In how many is it isolated?
>>> soluzione
**In all.** $\binom62=15$ possible links, $2^{15}=32\,768$ networks.
---
**Linked to all.** Its $5$ links are fixed, the other $10$ free: $1024$.
---
**Isolated.** Here too five are fixed, all absent: $1024$. Every network of the first type has its twin in the second.
:::

::: esercizio Construction of a pairwise test [avanzato]
Build $4$ trials that cover all the encounters of pairs among $3$ options. Then prove that fewer than $4$ is impossible, and that with $4$ the options are at most $3$.
>>> soluzione
**The construction.** Rows $000$, $011$, $101$, $110$: the third digit is the $\oplus$ of the first two. In every pair of columns the four encounters appear once.
---
**Fewer than four.** A pair of options has four encounters, and every trial shows one.
---
**At most three.** With $4$ rows every encounter appears exactly once, so every column has two $0$s and two $1$s. Swapping $0$ and $1$ in a column the requirement remains satisfied: we may suppose that the first row is all zeros.
---
**The conclusion.** Every column chooses where to put two $1$s among three rows: $\binom32=3$ ways, and two equal columns are forbidden. $\square$
:::

## Did you get it? {#domande}

::: domanda Equiprobability of the outcomes
With two dice the possible sums are eleven, from $2$ to $12$. Why is the probability of $7$ different from $\tfrac1{11}$?
(x) The sums have a different number of pairs that produce them. | $7$ has six out of $36$.
( ) Dice are imperfect. | The argument holds for perfect dice.
( ) $7$ is in the middle, and central values always come out more. | It is true here, and the reason lies in the count of the pairs.
:::

::: domanda Password constraint and security
A site forbids passwords that contain repeated letters. For passwords chosen at random, the possibilities:
( ) Increase, because the rule makes them more varied. | The variety of a single password is another matter from their number.
( ) Stay the same. | Some were accepted and are now excluded.
(x) Decrease. | Every prohibition removes elements from the set.
:::

::: domanda Pairs covered by eight tests
With eight trials the construction of the lesson covers the pairs among at most:
( ) $28$ options | It is $\binom82$, the number of pairs among eight rows.
(x) $35$ options | $\binom74$: four $1$s chosen among the seven rows after the first.
( ) $256$ options | $2^8$ counts all the possible columns, and many pairs would fail.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With equally possible outcomes probability is a ratio of counts made by the same criterion.
- A hand is built by choosing first the values, then the suits; equal roles are chosen together.
- A rule on passwords removes possibilities; an extra character adds many.
- To cover all the pairs few trials are enough: they grow like a logarithm.
:::

**Before this lesson**: [Inclusion and exclusion](unit:combinatoria-3).

**After this lesson**: [Occupancy, attempts, collisions](unit:variabili-discrete-4), [Passwords, models, transmission channels](unit:entropia-e-informazione-4).

**Further reading**: D. R. Kuhn, R. Kacker and Y. Lei, *Introduction to Combinatorial Testing*; D. Bayer and P. Diaconis, *Trailing the Dovetail Shuffle to its Lair*.
