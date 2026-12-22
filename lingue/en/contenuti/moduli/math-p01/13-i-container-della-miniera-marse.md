---
id: m13
titolo: The containers of the Marse mine
sottotitolo: To recover the containers of a closed mine only a track with a dead-end siding is left; which delivery orders can be obtained, why they are counted by the Catalan numbers, which configuration makes them impossible and how small their share becomes when the containers grow in number
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: Catalan numbers; one-to-one correspondence; Dyck paths and the reflection principle; necessary condition and sufficient condition; exhaustive check on a finite domain
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraph “Parentesi, cammini e alberi: i numeri di Catalan”; for the orders obtainable with a stack, Donald Knuth, The Art of Computer Programming, volume 1 (1968); the case and the containers are invented
---
## The case {#caso}

The Fodina Marse has been closed for eighteen years, since the vein of ore of the coastal sea floor ran out. On the yard tanks, idle machinery and a row of containers still in good condition were left. Elvira Montanaro wants to take some of them to the colony {{colonia}}, where they are needed as storerooms, but the crane of the yard is out of order. Only the service track still works, with a motor trolley and a siding: a short dead-end side track, into which the containers can be pushed and then taken out again.

The containers stand on the main track in a row, numbered 1, 2, 3, 4 starting from the one closest to the siding. The trolley can do two things: push the first container of the row into the siding, or pull out of the siding the last container that went in and send it towards the rover that will take it to the colony. A container that went in last must come out first, because the siding is closed at one end. Elvira has a preferred order for the deliveries, because some containers are needed before others, and asks which orders are possible.

## Three containers, six orders {#tre}

Cesira Bellincioni brings the case to class and begins with three containers. The orders possible on paper are $3!=6$. Taoni tries them all with three boxes and a shoebox open at one end, which acts as the siding. The order 1, 2, 3 is obtained by pushing in and pulling out each container at once. The order 3, 2, 1 is obtained by pushing in all three and then pulling them out. 1, 3, 2, then 2, 1, 3 and 2, 3, 1 succeed too.

The order 3, 1, 2 is impossible. To deliver container 3 first, 1 and 2, which stand in front of it, have to be pushed into the siding too; once 3 has come out, in the siding there is 2 on top of 1, and the next to come out is necessarily 2. Out of six orders, five can be obtained. Checking all the cases, on a set of six elements, is a complete proof.

## The siding as a parenthesis {#parentesi}

With four containers there are 24 cases, and Taoni finds 14 possible orders. Five and fourteen are Catalan numbers, and Cesira asks the class to understand why.

Every delivery is described by the sequence of the moves of the trolley. Taoni writes an open parenthesis for each push into the siding and a closed one for each pull out. Every container goes in and comes out only once, so with $n$ containers the open ones are $n$ and the closed ones are $n$. In every initial stretch the pulls are at most as many as the pushes, because it is impossible to pull from an empty siding, and so the openings are at least as many as the closings. The admitted sequences of moves are therefore exactly the correct strings of parentheses with $n$ pairs, and every correct string is a sequence of moves that can be carried out.

It remains to be seen that different sequences produce different orders. Cesira proposes an argument. We look at two different sequences and at the first point where they differ: at that point one pushes a container and the other pulls out the one at the top of the siding. Before that point the two sequences have made the same moves, so they have delivered the same containers and have the same siding. The sequence that pulls delivers the top container at once; the one that pushes leaves it in the siding, under other containers, and will be able to deliver it only after delivering those that went in on top of it. The position of that container in the final order is therefore different in the two sequences. Sequences and orders correspond one to one: it is a one-to-one correspondence between obtainable orders and correct strings.

The number of orders obtainable with $n$ containers is therefore the Catalan number $C_n=\frac{1}{n+1}\binom{2n}{n}$. The problem was studied by Donald Knuth in the first volume of his work on computer programming, of 1968, where the siding is a data structure called a stack: the last element inserted is the first to come out.

## Which orders are impossible {#impossibili}

Elvira would like to deliver the four containers in the order 3, 1, 4, 2. Taoni tries it: to make 3 come out first 1, 2 and 3 have to be pushed in and 3 pulled out, and at that point at the top of the siding there is 2, while the order asks for 1. The order is impossible, for the same reason as 3, 1, 2.

Cesira formulates the general rule. An order is impossible when it contains three containers, even far apart in the order, that appear as the largest, then the smallest, then the middle one: the pattern 3, 1, 2. If the largest container comes out before the other two, the other two are both in the siding, with the smallest under the middle one, and the smallest cannot come out second. It is a sufficient condition for an order to be impossible. Knuth also proved the converse: an order in which the pattern does not appear can always be obtained. The two directions together give a complete characterisation. The class checks it on the ten impossible orders of four containers: each contains the pattern, for example 4, 1, 2, 3 contains 4, 1, 2, and 2, 4, 1, 3 contains 4, 1, 3.

## Elvira’s choice {#scelta}

Elvira has to give up the order 3, 1, 4, 2. The colony’s priorities are these: container 3 is needed first, then any other. The possible orders that begin with 3 are those which, once 3 has come out, pull out 2 before 1: 3, 2, 1, 4, then 3, 2, 4, 1, then 3, 4, 2, 1. Elvira chooses 3, 2, 4, 1, because 4 contains tools that the colony needs before those of container 1. The sequence of moves is: push, push, push, pull, pull, push, pull, pull, that is the string $((())())$.

## When the containers are many {#molti}

On the yard there are in reality twelve containers. The possible orders are $C_{12}=208{,}012$, against $12!=479{,}001{,}600$ orders in all. The share of the obtainable orders is about 0.04%: an order chosen without thinking about the siding is almost certainly impossible. Taoni observes the contrast between the two growths. The Catalan numbers grow almost like $4^n$, the factorials much faster, and the share of the obtainable orders tends to zero. Nazzareno Pagliarani adds that with two sidings in series the obtainable orders increase a great deal, and that in a case like this it is best to plan the order of the deliveries before starting the manoeuvres.

Finally Elvira asks how long the manoeuvres take. Each container is pushed into the siding and pulled out once, so with twelve containers the moves of the trolley are always twenty-four, whatever order is chosen. What changes, from one order to another, is only the sequence, and the calculation shows which sequences exist. The difficulty of the case lay entirely in the choice: once an admissible order has been found, carrying it out costs the same as all the others.

## What remains {#bilancio}

A track with a dead-end siding is a stack: the last container that went in comes out first. The sequences of moves correspond to the correct strings of parentheses, and different sequences give different orders: the orders obtainable with $n$ containers are $C_n$. An order is impossible exactly when it contains the pattern 3, 1, 2, and the share of the obtainable orders becomes tiny when the containers grow in number. Elvira delivers the four containers in the order 3, 2, 4, 1, and plans the manoeuvres for the other eight.

## Check questions {#controllo}

::: esercizio Five containers [avanzato]
How many orders can be obtained with five containers, and what fraction of all the orders do they represent?
>>> soluzione
$C_5=42$ out of $5!=120$, that is 35%.
:::

::: esercizio A hidden pattern [avanzato]
Can the order 2, 5, 3, 1, 4 be obtained with the siding? Justify the answer.
>>> soluzione
It contains the pattern 3, 1, 2 in containers 5, 3, 4 (or 5, 1, 4): the largest first, then the smallest, then the middle one. It is impossible.
:::

::: esercizio From the string to the order [avanzato]
Which delivery order does the sequence of moves $(()(()))$ produce with four containers?
>>> soluzione
Push 1, push 2, pull 2, push 3, push 4, pull 4, pull 3, pull 1: the order is 2, 4, 3, 1.
:::
