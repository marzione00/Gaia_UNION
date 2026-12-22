---
id: m16
titolo: The ballot count of the Liora greenhouses
sottotitolo: Among the frames of the abandoned greenhouses, the memory of the public ballot count with which the colony decided to close them; an outcome in the lead from the first ballot paper to the last, the probability of its happening calculated with the reflection principle, the illusions of partial counts and the value of a count that anyone can check
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: Dyck paths and the reflection principle; one-to-one correspondence; exhaustive check on a finite domain; Catalan numbers
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraph “Parentesi, cammini e alberi: i numeri di Catalan”, with the sub-paragraph “La riflessione separa i cammini ammessi da quelli esclusi”; for the ballot problem, William Whitworth (1878), Joseph Bertrand and Désiré André (1887); the vote is invented
---
## The evening of the count {#spoglio}

The Domus vitreae Liora were closed eight years ago, after a parasitic fungus had destroyed three crops in a row. The problem was the water, brought by a pipeline from the colony {{colonia}}: after three lost crops, that expense seemed unjustified to many. Today, amid the fallen glass, a few vegetables run wild still come up every season. Elvira Montanaro, who at that time sat on the council of the colony, accompanies Cesira Bellincioni’s class and tells how the decision was taken.

Twenty-five people, the growers of the greenhouses and the members of the council, voted by secret ballot on whether to close the greenhouses or attempt a fourth crop. The count was made in public, in the common room, reading the ballot papers aloud one at a time and marking the votes on a board. It ended fifteen to ten for the closure. Elvira remembers one detail: the closure was in the lead from the first ballot paper to the last, without ever being caught up. Some, that evening, said that the result had been clear from the beginning.

## How probable it was {#probabilita}

Taoni asks how probable that detail was. Cesira translates the count into a path: we start from zero, and at each ballot paper for the closure we go up one step, at each ballot paper for the fourth crop we go down one step. The height reached is the lead of the closure at that moment. With 15 votes against 10 the path has 25 steps and ends at height 5. The possible orders of the ballot papers are as many as the ways of choosing the 10 positions of the opposing papers among 25, that is $\binom{25}{10}=3{,}268{,}760$, all equally probable if the papers are well mixed.

The closure is always in the lead when the path stays strictly above zero after the first step. To count these paths Cesira uses reflection, the same as for Dyck paths. A path that touches zero at least once after the start is “bad”. The bad paths that begin with an opposing paper go below zero at once; those that begin with a paper in favour touch zero further on, and by reversing the stretch up to the first return to zero they become paths that begin with an opposing paper. The reversal is a one-to-one correspondence: the bad paths are twice as many as those that begin with an opposing paper.

The calculation gives a very simple formula. With $a$ votes for the winner and $b$ for the loser, the probability that the winner is always in the lead is
$$\frac{a-b}{a+b}.$$
With 15 and 10 the probability is $5/25$, that is 20%: the orders in which the closure stays always in the lead are 653,752 out of more than three million. Taoni checks the formula on a small case, 3 votes against 2: of the ten possible orders only two, AAABB and AABAB, keep A always in the lead, and $(3-2)/5\cdot10=2$. Checking all the cases, here, can be done by hand.

## The illusion of the early lead {#illusione}

Elvira reflects on that evening. The closure always in the lead seemed to many the sign of an overwhelming decision, and those who were in favour of the fourth crop felt defeated already after the first papers. And yet, given the final result, that sequence had a probability of 20%: in four counts out of five, with the same papers mixed differently, the fourth crop would have been level or in the lead at least for a moment.

Cesira draws two lessons. The first: the progress of a count depends on the random order in which the papers are read, and it adds only noise to the final result. An early lead, even a long one, is compatible with a very different outcome. With 13 votes against 12 the probability that the winner is always in the lead falls to $1/25$, 4%: in a count like that, almost always both sides are in the lead at some moment. The second: whoever announces the outcome from a partial count takes a risk that calculation can measure, and that risk is great precisely when the result is close.

## A count that anyone can check {#controllo-pubblico}

Taoni asks why the count was made in public, paper by paper, instead of being entrusted to a computer that would have given the result in an instant. Elvira answers that the colony had decided so since its founding, for the decisions that concern someone’s work. Each of those present could count for themselves, and at the end the number on the board had been checked by twenty-five people. A computer would have given the same sum, but nobody present could have seen it take shape.

Cesira connects the choice to the path. A public count is an exhaustive check: every paper is seen, no case is left out, and the result does not depend on trust in an instrument. With twenty-five papers it is easy; with many thousands it requires time and organisation, but it remains possible, because the number of papers is finite. Nazzareno Pagliarani, who looks after the archive, adds that the papers of that vote are still kept, sealed, and that anyone could ask for them to be counted again.

Elvira closes the story with an observation that does not concern mathematics. Some growers left the room convinced that the colony had decided in a hurry. Two years later the council approved a fund for the greenhouses of Rilo, with an irrigation system that does not depend on the colony’s pipeline, and two of those growers still work there.

## What remains {#bilancio}

A count is described by a path that goes up for every vote for the winner and down for every vote for the loser. The reflection principle counts the paths that stay always above zero, and gives the probability $(a-b)/(a+b)$ that the winner is always in the lead. The lead during the count depends on the random order of the papers and may deceive, especially when the result is close. A public count is an exhaustive check that anyone can repeat, and its strength lies in the finite number of the papers.

## Check questions {#controllo}

::: esercizio Always in the lead [base]
In a vote that ended 7 to 3, what is the probability that the winner is always in the lead during the count?
>>> soluzione
$(7-3)/(7+3)=4/10$, that is 40%.
:::

::: esercizio Four ballot papers [base]
With 3 votes for A and 1 for B, list the four possible orders and find those in which A is always in the lead. Compare with the formula.
>>> soluzione
BAAA, ABAA, AABA, AAAB. A is always in the lead in AABA and AAAB: two out of four. The formula gives $(3-1)/4=1/2$.
:::

::: esercizio The final tie [base]
What does the formula say when the two candidates have the same number of votes? Explain why the result is reasonable.
>>> soluzione
With $a=b$ the formula gives 0: if at the end there is a tie, the path returns to zero at the last step, and neither of the two can have been strictly in the lead for the whole count.
:::
