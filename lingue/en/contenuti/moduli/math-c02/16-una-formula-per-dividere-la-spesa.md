---
id: m16
titolo: A formula to share the bill
sottotitolo: [sottotitolo] Science and society at the outpost that studies the populations of the islands, where the colony, the researchers and the neighbouring village have to divide the cost of a new radio repeater, to see how an algebraic expression written into an agreement makes a choice transparent, verifiable and open to change
tipo: societa
livello: base
minuti: 25
luogo: sito:avamposto
concetti: polynomials and degree; common factoring and factoring by grouping; algebraic fractions and domain; operations with algebraic fractions
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs “Monomials and polynomials”, “Factorising: reading distributivity backwards” and “Algebraic fractions and domain”; the meeting and the figures are invented
---
## [tit] An aerial after the storm {#antenna}

At the Excubitorium Lolo, 1.7 kilometres from the base, ten researchers study how isolation changes the populations of the islands in the lagoon, and a species that lives only here, Octoluria insularis. Their data reach {{colonia}} by radio link, through the outpost’s aerial. The last storm bent it, and it has to be replaced with a taller repeater, which would also cover the {{villaggio}}. The people who live there have long been asking to receive the storm warnings of the weather station, which today reach only the colony.

The colony’s council calls a meeting at the outpost. Taking part are Bianca Santamaria for the researchers, Gianmaria Tavernari for the colony’s store, who keeps the accounts, and Oromeni, whom the {{villaggio}} has asked to follow the matter. Ludovica Braghieri chairs, and Lucilla Arcangeli takes the minutes. The question is simple to ask and hard to settle: how should the cost be divided?

## [tit] The cost as a polynomial {#costo}

Gianmaria presents the numbers. The repeater has a fixed cost, the tower and its installation, which he calls $F$. Each receiving station connected then has a cost, which he calls $r$. If there are $n$ stations, the total cost is
$$C=F+r\,n,$$
a polynomial of the first degree in $n$. The colony wants to connect $c$ stations, the outpost $a$, the village $v$, and so $n=c+a+v$. Gianmaria writes letters instead of numbers on purpose: the quotations will change, and a formula remains valid with any quotation.

## [tit] Three proposals {#proposte}

The first proposal, from the council, is the simplest: each of the three pays a third of the total,
$$\frac{F+r(c+a+v)}{3}.$$
Bianca objects that the outpost connects few stations and the colony many: with an equal division, those who use less pay as much as those who use more.

The second proposal, Bianca’s, divides everything in proportion to the stations. The colony’s share is
$$\frac{c}{c+a+v}\,\big(F+r(c+a+v)\big)=\frac{c\,F}{c+a+v}+r\,c.$$
Lucilla notes that the expression is an algebraic fraction, defined only if $c+a+v\neq0$, that is if at least one station is connected: a condition that is obvious in practice, but has to be written into the agreement. Oromeni remarks that with this proposal the village, which would connect a single station in its common hall, would pay very little of the tower, even though the tower serves above all to reach it. He finds this unfair to the others.

The third proposal arises from the discussion, and it is Oromeni’s own: the tower, which serves everyone, is divided into equal parts; the stations are paid for by those who use them. The village’s share is
$$\frac F3+r\,v,$$
and likewise for the others. Adding the three shares gives the total back: $\frac F3+rc+\frac F3+ra+\frac F3+rv=F+r(c+a+v)$. The check is important: a formula for sharing that does not rebuild the total leaves part of the cost uncovered, or has it paid twice.

## [tit] Comparing the proposals {#confronto}

Gianmaria wants to know for whom something changes in passing from the first proposal to the third. For the colony, the difference between its share in the first and its share in the third is
$$\frac{F+r(c+a+v)}{3}-\Big(\frac F3+rc\Big)=\frac{r(c+a+v)}{3}-rc=\frac{r\,(a+v-2c)}{3}.$$
Taking out $r/3$ makes the difference readable. If the colony connects more stations than the average of the other two, that is if $2c>a+v$, the difference is negative: with the third proposal the colony pays more, and this is fair, because it uses more. With the numbers of the quotation, $c=12$, $a=3$ and $v=1$, we have $a+v-2c=-20$, and the colony pays $20r/3$ more than with the equal division, while the outpost and the village pay less.

## [tit] Why a formula {#formula}

In the end the council approves the third proposal, and the agreement sets out the formula beside the figures of the quotation. Ludovica explains the reason in the minutes. A written formula makes the division transparent: anyone can put in their own numbers and check. It makes it stable: if the cost of the tower changes, or if the village connects a second station, the rule stays the same, and nobody has to discuss everything again. And it makes it open to discussion in the best sense: a rule written with letters can be criticised and improved, while a figure agreed by word of mouth can only be disputed.

Oromeni asks for a clause to be added: if ten years from now the tower has to be replaced, the formula will be applied again, with the numbers of that time. Bianca suggests another addition: the annual maintenance costs too, which Gianmaria estimates to be proportional to the number of stations, will follow the same logic, that is the fixed part in three and the variable part according to use. The formula becomes
$$\frac{F+M}{3}+(r+m)\,v,$$
with $M$ the fixed maintenance and $m$ the maintenance per station. It is still a polynomial of the first degree in the number of stations, and the factorised form shows at a glance the common part and the individual part.

## [tit] The rounded shares {#arrotondamenti}

A practical detail takes up the last half hour. The shares are paid in whole credits, and the formula produces numbers with decimals. If everyone rounds their own share to the nearest integer, the sum of the rounded shares may differ from the total by one credit. Gianmaria proposes a simple rule: all the shares are rounded down, and the difference left over is assigned, one credit at a time, to those who had the largest decimal part. It is a method known in many contexts, from the allocation of seats in assemblies to the division of the costs of an apartment block.

Oromeni asks whether this rule might create injustices. Lucilla works it out: the difference between the exact share and the rounded one never exceeds one credit per participant, a tiny fraction of a cost of thousands of credits. The assembly approves this rule too, and writes it into the agreement beside the main formula, because even a rounding, if it is not written down, can become a cause for argument.

## What remains {#bilancio}

The meeting has turned a disagreement into a comparison between algebraic expressions. Each proposal is a formula; the check with the sum of the shares verifies that each one covers the total exactly; factorising makes it evident who gains and who loses in passing from one rule to another; the domain of a fraction is a reminder of a condition to be written down. The agreement approved contains a formula that the {{villaggio}}, the colony and the outpost can apply by themselves in the future too. Lucilla closes the minutes with the formula in a frame and the signatures of those present.

## Check questions {#controllo}

::: esercizio [blocco] The outpost’s share [base]
With the third proposal, write the outpost’s share and work it out with $F=9000$, $r=200$ and $a=3$.
>>> soluzione
The share is $\frac F3+ra=3000+600=3600$. Anyone who divides the variable part by three as well, writing $\frac{F+ra}{3}=3200$, applies to the stations the rule that holds only for the tower, and the sum of the shares would no longer give back the total.
:::

::: esercizio [blocco] The check on the total [base]
With the second proposal, check that the shares of colony, outpost and village add up to the total $F+r(c+a+v)$.
>>> soluzione
The three shares are $\frac{cF}{c+a+v}+rc$, $\frac{aF}{c+a+v}+ra$, $\frac{vF}{c+a+v}+rv$. The fractions have the same denominator, and their sum is $\frac{(c+a+v)F}{c+a+v}=F$, provided that $c+a+v\neq0$; the variable parts add up to $r(c+a+v)$. The total works out.
:::

::: esercizio [blocco] A second station [base]
With the third proposal, by how much does the village’s share grow if it connects a second station? And the shares of the others?
>>> soluzione
The village’s share is $\frac F3+rv$, and passing from $v=1$ to $v=2$ it grows by $r$, the cost of one station. The shares of the colony and of the outpost do not change, because the fixed part is always divided in three and their stations stay the same. This is one of the merits of the formula: a change in one part does not touch the others.
:::
