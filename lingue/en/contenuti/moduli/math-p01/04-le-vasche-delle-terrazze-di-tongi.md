---
id: m04
titolo: The pools of the Tongi terraces
sottotitolo: A flight of travertine pools that fill one from another as an image of the principle of induction; the spring at the top as the initial case, the overflow from one pool to the next as the step, and the points where the image gives way, from the cracked pool to the pool fed by many others
tipo: analogia
livello: base
minuti: 30
luogo: raro:travertino
concetti: principle of induction; strong induction; necessary condition and sufficient condition; recursive definition
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraph “Una dimostrazione che accompagna il successore”
---
## Six pools on the slope {#vasche}

At the Scalae Tongi the water of a spring goes down the slope through six travertine pools, arranged in steps. The groundwater, laden with carbon dioxide, has dissolved the limestone of the rocks; when it emerges it releases the gas, and calcium carbonate is deposited. On the edges, where the water flows fastest, the deposit grows more quickly, and so every pool raises its own bank by itself. Cesira Bellincioni brings the class of the colony {{colonia}} here for a lesson that has nothing to do with chemistry.

When the spring begins to flow again after a dry season, the first pool fills up. When it is full, the water goes over the edge and down into the second, which fills up in its turn and overflows into the third. Taoni observes that it is enough to look at two things to know that all the pools will fill: that the water reaches the first, and that every full pool overflows into the next.

## The spring and the overflow {#induzione}

Cesira asks the class to imagine a flight of pools without end, numbered 1, 2, 3 and so on, like the natural numbers. To know that every pool fills, nobody can check them one by one: after the thousandth there would be the millionth, and then still others. Two facts are enough instead. The first is that the spring fills pool 1. The second is that, whatever $n$ is, if pool $n$ is full then it overflows and fills pool $n+1$.

It is the structure of the principle of induction. The spring is the initial case, the fact that the statement is true for the first number. The overflow is the inductive step, the implication from case $n$ to case $n+1$, proved for any $n$. From the two facts it follows that the statement holds for every natural number, as from the spring and the overflow it follows that every pool fills. For the sum of the first $n$ odd numbers, the initial case was $1=1^2$ and the step was the addition of the border of $2n+1$ pebbles to the square of side $n$.

Taoni notes an important detail: the overflow must be guaranteed for every pool, even for those that nobody has ever seen. In the argument, this corresponds to proving the step for a generic $n$, without fixing its value. A step verified only for the first ten pools would leave the eleventh in doubt.

## What is missing when the chain stops {#rottura}

Cesira uses the pools to show that both parts are necessary. If the spring is dry, the overflow works perfectly in every pool, but no pool fills, because none receives water. It is the case of the false statement “$n>n+1$”: the step is formally valid, because if one case were true the next would be, but the initial case is missing, and the chain does not begin.

If instead one pool is cracked and loses water faster than it receives it, the spring fills the pools down to the cracked one, and there the chain stops: the pools further down stay dry. It is a step that fails for one value of $n$. The initial case and the step are not enough if the step fails even once. Real pools also show the most insidious case: a pool that is full may overflow sideways through a lower stretch of bank, out of the flight, and the next pool stays empty. The step must lead precisely to the next case, and the proof must check it.

## A pool that receives from all the others {#forte}

Adelmo Sabbatini, the researcher of the outpost who studies the micro-organisms of salt waters, accompanies the class and points to a pool further down, fed by several small channels, each coming from a different pool above it. It fills only when all the pools that feed it are full. Cesira uses it for strong induction, in which to prove case $n$ all the previous cases are supposed true, from the first to the last. It was the argument by which one proves that every integer greater than 1 is a product of prime numbers: a composite number breaks up into two smaller factors, and both are needed, whichever they are.

Strong induction does not require a new principle. It is enough to apply the ordinary principle to the statement “all the pools up to number $n$ are full”: if this holds for $n$, pool $n+1$ receives from full pools and fills up, and then the statement holds for $n+1$.

## Where the image gives way {#limiti}

The pools fill in time, one after the other, and an infinite flight would never be full at any instant. Induction, instead, is outside time and proves in a single stroke that the statement holds for all the natural numbers, and no case has to wait for the previous one. The image suggests a process that goes on; the proof is an argument that comes to an end.

The second limit concerns direction. Water goes only downwards, and a full pool says nothing about those above it. Induction too proceeds in one direction, from the initial case towards the following ones; a statement true for $n=100$ says nothing about the previous cases, and the initial case has to be chosen at the beginning of the chain. Finally, on the real terraces there are six pools, and for six pools it would be enough to look at them all. The principle is needed precisely when the cases are infinite, where no check one by one is possible.

## A spring further down {#altrove}

Adelmo tells that, in the rainiest seasons, a second spring emerges further down, directly into the fourth pool, while the first three stay dry. From there the water goes down as always, and the fourth, the fifth, the sixth fill up. Cesira draws from it a variant of induction: the initial case need not be the number 1. A statement true for $n=4$, with a step valid for every $n\ge4$, holds for all the natural numbers from 4 onwards and is silent about the first three. It was the case of the inequality $2^n>n+5$, false for the first three values and true from 4 onwards.

## What remains {#bilancio}

A flight of pools that fill by overflowing into one another shows the structure of the principle of induction: an initial case, the spring, and a step proved for every $n$, the overflow. Without a spring the chain does not begin; with a cracked pool it is interrupted. A pool fed by all those above represents strong induction. The image gives way on time, because the proof holds all at once, and on the number of pools, because the principle is needed when the cases are infinite. On the terraces of Tongi, meanwhile, the sixth pool has begun to overflow towards the valley.

## Check questions {#controllo}

::: esercizio The dry spring [base]
The step “if $2^n>n+5$ then $2^{n+1}>n+6$” holds for every $n\ge1$. From which first value of $n$ is it best to begin the induction?
>>> soluzione
$2^1=2$, $2^2=4$, $2^3=8$ against $6$, $7$, $8$: the inequality is false for $n=1,2,3$ and true for $n=4$, where $16>9$. The induction begins from $n=4$.
:::

::: esercizio The cracked pool [base]
A statement holds for $n=1$, and the step from $n$ to $n+1$ is proved for all $n$ except $n=5$. For which $n$ can we conclude that the statement holds?
>>> soluzione
For $n=1,2,3,4,5$. The step from 5 to 6 is missing, and from case 6 onwards nothing is proved.
:::

::: esercizio The step proved [base]
Prove the step of the first question: if $2^n>n+5$, then $2^{n+1}>n+6$.
>>> soluzione
$2^{n+1}=2\cdot2^n>2(n+5)=2n+10>n+6$, because $2n+10-(n+6)=n+4>0$.
:::
