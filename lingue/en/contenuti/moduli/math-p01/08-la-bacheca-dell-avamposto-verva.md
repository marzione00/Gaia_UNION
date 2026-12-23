---
id: m08
titolo: The notice board of the Verva outpost
sottotitolo: In the outpost abandoned after a storm surge, the notice board of the problems of the month keeps six wrong solutions; a rule deduced from a few cases, an induction without an initial case, a step that fails once, a count that forgets a constraint, density mistaken for an obstacle to the list and an invariant taken for a guarantee
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: principle of induction; exhaustive check on a finite domain; Catalan numbers; countable sets; invariant; necessary condition and sufficient condition
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraphs “Una dimostrazione che accompagna il successore”, “Un’impossibilità che si legge attraverso un invariante”, “Parentesi, cammini e alberi: i numeri di Catalan” and “Mettere in fila tutte le frazioni”; the notice board and the solutions are invented
---
## The notice board of the problems {#bacheca}

The Excubitorium Verva was abandoned twenty-one years ago, after a storm surge flooded its lower floors and the salt corroded its systems. On the upper floors the instruments have stayed in their places, under the dark dust of the volcanic plateau. In a corridor there is still a notice board: every month someone from the staff pinned up a mathematics problem on it, and whoever wished added their own solution on a slip of paper. Cesira Bellincioni photographed six solutions still pinned there and brings them to the class of the colony {{colonia}}, with one question for each: where is the mistake?

## First solution: the rule of the circles {#cerchi}

The problem asked into how many regions a circle is divided when $n$ points are marked on the circumference and all the chords that join them are drawn, with points chosen so that three chords never pass through the same inner point. The solution on the board counts the regions for $n=1,2,3,4,5$: 1, 2, 4, 8, 16. And it concludes that the regions are $2^{n-1}$.

Taoni draws the case $n=6$ carefully and counts 31 regions, one fewer than 32. The correct formula, which is proved by counting crossings and chords, is $\binom n4+\binom n2+1$: for $n=6$ it gives $15+15+1=31$. Five successful checks had suggested a rule, and the rule was false. The cases checked were a sample of an infinite set, and a sample is not a proof.

## Second solution: a step without a beginning {#inizio}

The problem asked for a decision on whether $n^2+n$ is even or odd. The solution proves the step: if $n^2+n$ is odd, then $(n+1)^2+(n+1)=(n^2+n)+2(n+1)$ is odd, because an even number is added. And it concludes, by induction, that $n^2+n$ is always odd.

The step is correct. The initial case is missing: for $n=1$ we have $1^2+1=2$, even. In fact $n^2+n=n(n+1)$ is the product of two consecutive integers, one of which is even, so it is always even. The inductive step carries truth from one case to the next, and without a first true case it travels empty.

## Third solution: the step that skips {#salta}

The most amusing solution proves that all the test tubes of a group contain cultures of the same species. For a group of a single test tube it is obvious. Supposing the statement true for groups of $n$ test tubes, we take a group of $n+1$: once the first test tube is removed, the other $n$ are of the same species; once the last is removed, the first $n$ are too; and since the two subgroups have test tubes in common, all are of the same species.

Taoni finds the point. In passing from $n=1$ to $n=2$, the two subgroups are the second test tube and the first, without any test tube in common. The step fails precisely there, and the chain breaks at the first link. The inductive step has to be proved for every $n$, including the first values, where general arguments often jam.

## Fourth solution: a forgotten constraint {#vincolo}

The problem asked how many correct strings can be formed with three pairs of parentheses. The solution argues like this: six symbols are written, and we have to choose which three are open parentheses, so the strings are $\binom63=20$.

The count forgets the constraint that makes a string correct: in every initial stretch the openings must be at least as many as the closings. The twenty cases include strings such as $)(()()$ or $())(()$, which close a parenthesis when none is open. The correct strings are five, the Catalan number $C_3$. The reflection principle shows that the cases to be removed are exactly fifteen. A count should be checked against the definition of the objects, every time a condition risks being left out of the calculation.

## Fifth solution: too dense for a list {#fitte}

The problem asked whether the positive fractions can be put in a list that contains them all. The solution answers no: between two fractions there is always another, so there is no next fraction, and a list is impossible.

The argument confuses two properties. It is true that the rational numbers are dense and that there is no next fraction in the order of size. A list, however, is free to ignore the order of size, and the diagonal visit of the table $p/q$ reaches every fraction after a finite number of steps. The rational numbers are dense and countable at once. The impossibility of a list, which holds for the real numbers, requires a different argument, such as Cantor’s diagonal one.

## Sixth solution: the invariant as a guarantee {#garanzia}

The problem asked whether a strip of six squares, from which the second and the fifth have been removed, can be covered with tiles as large as two adjacent squares. The solution colours the squares alternately white and black, observes that the four remaining squares are two white and two black, and concludes that the covering is possible, because each tile covers one white and one black.

The remaining squares are the first, the third, the fourth and the sixth. The first and the sixth are isolated: no adjacent square is left free beside them, and no tile can cover them. The covering is impossible, although the colours are balanced. The balance of the colours is an invariant, and it gives a necessary condition: if the colours were unbalanced, the covering would be impossible. On its own it does not guarantee that the covering exists. To prove the possibility a construction is needed.

## Where the errors come from {#origine}

Cesira groups the six mistakes. The first takes a few cases for a proof. The second and the third use half of induction, without an initial case or with a step that fails. The fourth counts objects different from those required. The fifth mistakes a property of order for a property of quantity. The sixth reads a necessary condition as if it were sufficient. Taoni observes that every wrong solution contained a piece of correct reasoning, the inductive step, the count of the colours, density, and that the mistake lay in connecting that piece to the conclusion. Before leaving the outpost, the class pins six new slips to the notice board, one under each solution.

## Check questions {#controllo}

::: esercizio Seven points on the circle [base]
With the formula $\binom n4+\binom n2+1$ work out the regions for $n=7$ and compare them with $2^{6}$.
>>> soluzione
$\binom74+\binom72+1=35+21+1=57$, while $2^6=64$.
:::

::: esercizio The initial case [base]
For the statement “$n^2+n$ is even”, prove the initial case and the inductive step.
>>> soluzione
For $n=1$: $2$ is even. If $n^2+n$ is even, $(n+1)^2+(n+1)=(n^2+n)+2(n+1)$ is a sum of two even numbers, so it is even.
:::

::: esercizio A different strip [base]
A strip of eight squares loses the second and the seventh. Can the six remaining squares be covered with tiles of two?
>>> soluzione
What is left is 1, 3, 4, 5, 6, 8. The first and the eighth are isolated, so the covering is impossible, even though the colours are balanced (1, 3, 5 on one side and 4, 6, 8 on the other).
:::
