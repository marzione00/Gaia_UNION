---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from a truth table with four rows to the counting of a vote, with the domes of the stromatolites to be identified with a few questions, an octagon to be divided into triangles, a mutilated chessboard, the coins of 3 and of 5 and the infinite chains of bases
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: Boolean algebra; exhaustive check on a finite domain; principle of induction; strong induction; towers of Hanoi and optimality; invariant; decision tree and lower bound; Catalan numbers; Dyck paths and the reflection principle; formal series; countable sets; diagonal argument
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraph “Problemi: riconoscere la struttura prima di contare” and problems AV-P01.01–AV-P01.05; original problems written for this planet
---
## The data {#dati}

Some of the problems are set in the colony {{colonia}} and in the places nearby. At the Crustae Ulcor there are 28 domes. The load counter of the Fodina Ismo has a register of eight binary digits. The ballot papers, the coins and the chessboards of the problems are invented for the exercises, and so are the results of the votes.

## How to check a result {#verifica}

A statement about a finite number of cases is verified by checking them all, and the check is a proof. A formula for all the natural numbers is checked on a few values and proved by induction, verifying both the initial case and the step. A count is verified on small cases, by listing them, and by comparing the result of the recurrence with that of the explicit formula. An impossibility is proved with an invariant; a possibility with a construction. For infinite sets, check that every element appears after a finite number of steps.

## Basic level {#base}

::: esercizio One of De Morgan’s laws [base]
Prove with a truth table that $\neg(a\wedge b)$ and $(\neg a)\vee(\neg b)$ always have the same value. Why is the check a proof?
>>> soluzione
The combinations are four: for $(0,0)$, $(0,1)$, $(1,0)$ both are 1, for $(1,1)$ both are 0. The possible cases are exactly four and all of them have been checked.
:::

::: esercizio The powers of 2 [base]
Prove by induction that $1+2+4+\dots+2^{n-1}=2^n-1$ for every $n\ge1$.
>>> soluzione
For $n=1$: $1=2^1-1$. If it holds for $n$, adding $2^n$ we obtain $2^n-1+2^n=2^{n+1}-1$.
:::

::: esercizio Six discs [base]
How many moves does the tower of Hanoi with six discs require? How many times does the smallest disc move?
>>> soluzione
$2^6-1=63$ moves. The smallest disc moves $2^5=32$ times, every other move.
:::

::: esercizio The domes of the stromatolites [base]
Taoni thinks of one of the 28 domes of the Crustae Ulcor. How many questions with a yes or no answer are needed, in the worst case, to identify it?
>>> soluzione
$2^4=16<28\le32=2^5$: 5 questions are needed.
:::

::: esercizio The eight-digit counter [base]
Write 200 with eight binary digits. What does the mine’s counter read after 300 loads, without an overflow signal?
>>> soluzione
$200=128+64+8$, that is $11001000$. After 300 loads it reads $300-256=44$, that is $00101100$.
:::

## Intermediate level {#medio}

::: esercizio The sixth Catalan number [medio]
Work out $C_6$ with the recurrence, starting from $C_0,\dots,C_5$, and check the result with the explicit formula.
>>> soluzione
$C_6=C_0C_5+C_1C_4+C_2C_3+C_3C_2+C_4C_1+C_5C_0=42+14+10+10+14+42=132$. The formula gives $\binom{12}{6}/7=924/7=132$.
:::

::: esercizio An octagon [medio]
In how many ways is a convex octagon divided into triangles by diagonals that do not cross? How many diagonals does each division use, and how many triangles?
>>> soluzione
A polygon with $n+2$ vertices gives $C_n$: with 8 vertices, $C_6=132$. Each division uses $8-3=5$ diagonals and forms $8-2=6$ triangles.
:::

::: esercizio The fraction three quarters [medio]
In the list of the positive fractions in lowest terms by diagonals $p+q=2,3,4,\dots$, with $p$ increasing on each diagonal, in which position does $\tfrac34$ appear?
>>> soluzione
The diagonals from 2 to 6 give 1; $\tfrac12$, 2; $\tfrac13$, 3; $\tfrac14$, $\tfrac23$, $\tfrac32$, 4; $\tfrac15$, 5: eleven fractions. Diagonal 7 begins with $\tfrac16$, $\tfrac25$, $\tfrac34$: the fraction is the fourteenth.
:::

::: esercizio The mutilated chessboard [medio]
Two opposite corner squares are removed from an $8\times8$ chessboard. Explain why the 62 remaining squares cannot be covered with 31 tiles of two adjacent squares.
>>> soluzione
Two opposite corners have the same colour. 32 squares of one colour and 30 of the other are left, while each tile covers one square of each colour. The difference between the two colours is an invariant equal to zero for any set of tiles, and here it is 2.
:::

::: esercizio Two rows of the register [medio]
The rows $1011011$ with parity 1 and $1001011$ with parity 1 are read from the memory. Which one certainly contains an error? What can be said of the other?
>>> soluzione
The first has $5+1=6$ ones, an even number: no error detected, or an even number of errors. The second has $4+1=5$ ones, an odd number: it certainly contains an error.
:::

## Advanced level {#avanzato}

::: esercizio Coins of 3 and of 5 [avanzato]
Prove with strong induction that every whole amount of at least 8 units can be paid with coins of 3 and of 5.
>>> soluzione
Initial cases: $8=3+5$, $9=3+3+3$, $10=5+5$. For $n\ge11$, the amount $n-3$ is at least 8 and by hypothesis it can be paid; adding a coin of 3 we pay $n$.
:::

::: esercizio The Fibonacci series [avanzato]
The sequence $f_0=0$, $f_1=1$, $f_{n+2}=f_{n+1}+f_n$ defines the formal series $F(z)=\sum f_nz^n$. Prove that $(1-z-z^2)F(z)=z$ and find the coefficient of $z^8$.
>>> soluzione
At degree 0 the product gives $f_0=0$, at degree 1 it gives $f_1-f_0=1$, at every degree $n\ge2$ it gives $f_n-f_{n-1}-f_{n-2}=0$. The constant coefficient of $1-z-z^2$ is 1, so the series is invertible and $F(z)=z/(1-z-z^2)$. The terms are 0, 1, 1, 2, 3, 5, 8, 13, 21: the coefficient of $z^8$ is 21.
:::

::: esercizio A balance with three answers [avanzato]
A weighing on a two-pan balance has three answers: it tips to the left, it tips to the right, equilibrium. Among 27 coins one is heavier. How many weighings are needed at least? Describe a strategy that achieves this number.
>>> soluzione
A tree with three branches per node and depth $k$ has at most $3^k$ leaves; with $3^3=27$ at least 3 weighings are needed. The coins are divided into three groups of 9, and two of them are weighed: the heavier group, or the one left out if there is equilibrium, contains the coin. The same is repeated with 3 groups of 3, then of 1.
:::

::: esercizio Chains of bases [avanzato]
Prove that the finite chains of bases A, U, G, C form a countable set, and that the infinite chains do not.
>>> soluzione
The finite chains are listed by length: each group of length $n$ has $4^n$ elements, a finite number. Given a list of infinite chains, we build a chain that in position $n$ has a base different from that of chain number $n$: it is missing from the list, by the diagonal argument.
:::

::: esercizio A count of nine to six [avanzato]
A vote ends 9 to 6. How many orders of the ballot papers keep the winner always strictly in the lead, and with what probability?
>>> soluzione
The orders are $\binom{15}{6}=5005$. The probability is $(9-6)/15=1/5$, so the favourable orders are $5005/5=1001$.
:::
