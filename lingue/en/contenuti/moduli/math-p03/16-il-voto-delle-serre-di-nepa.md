---
id: m16
titolo: The vote of the Domus vitreae Nepa
sottotitolo: A common decision taken with a secret vote; every ballot divided into three random pieces modulo 11, three scrutineers who add without being able to read any vote, the total reconstructed from the three remainders, and what the method guarantees and what it leaves to trust between people
tipo: societa
livello: base
minuti: 35
luogo: sito:serre
concetti: operations modulo n; secret sharing; congruences and residue classes; Chinese remainder theorem
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Calcolare senza conservare tutti gli interi”, “Un segreto recuperabile da tre persone” and “Perdite note, alterazioni e ipotesi della garanzia”; the method of additive division of the votes and the ballot are invented
---
## A decision to be taken {#decisione}

In the Domus vitreae Nepa nine growers produce food for the colony {{colonia}}, under lamps with red and blue light that supplement the weak light of the star. Not far away stand the Domus vitreae Isto, abandoned fifteen years ago after a parasitic fungus had destroyed three crops in a row. The council of the colony proposes reopening them with more resistant varieties, but the decision belongs to the growers, who would have to split up between two greenhouses. There is a vote: “yes” to reopen, “no” to wait.

The growers want a secret vote. In a small colony everyone knows everyone else, and a recognisable ballot paper, or a scrutineer who sees the votes, could weigh on choices and on working relationships for years. Smeralda Ricciotti proposes that the class design a method in which nobody, not even those who count the votes, can read another person’s vote.

## A ballot in three pieces {#pezzi}

The method uses three scrutineers, A, B and C, chosen so that it is difficult to get them to collude: Gaudenzio Spadavecchia, Remigio Castagnoli and Ottavina Bartolozzi. Every vote is a number: 1 for “yes”, 0 for “no”. Each grower chooses at random two numbers between 0 and 10, hands them in sealed envelopes to A and to B, and hands to C a third number worked out so that the sum of the three, modulo 11, is the grower’s vote.

The first grower votes “yes”. The numbers drawn are 5 and 2, and 5 is handed to C, because $5+2+5=12\equiv1 \pmod{11}$. The second votes “no”: the numbers drawn are 6 and 10, and 6 is handed to C, because $6+10+6=22\equiv0$. Dalila Giacomazzi observes that, looking at the envelopes, the two growers handed in numbers that look alike, and nothing distinguishes a yes from a no.

## Three sums and a total {#somme}

Each scrutineer adds up the numbers received from the nine growers and announces only the remainder of the sum divided by 11. In the class’s vote, A received numbers that add up to 34, B to 38 and C to 44; the scrutineers therefore announce 1, 5 and 0. The total of the votes in favour is
$$1+5+0=6 \pmod{11}.$$
Since there are nine growers, the number of “yes” votes is between 0 and 9, and the remainder modulo 11 identifies it without ambiguity: six votes in favour and three against. The Domus vitreae Isto will be reopened.

Smeralda explains why the count works. Every vote is the sum of its three pieces modulo 11, and the sum respects congruences: the sum of all the pieces, grouped by scrutineer or by grower, gives the same remainder. The scrutineers add without knowing what they are adding, and the result is the sum of the votes.

## What a scrutineer sees {#segreto}

Dalila asks what Gaudenzio, scrutineer A, knows after opening his envelopes. He has nine numbers chosen at random, equally probable between 0 and 10, which would have been the same with any vote: he knows nothing. Ottavina, who acts as scrutineer C, receives numbers calculated starting from the vote, but each of them contains B’s number, chosen at random, and it too is uniformly distributed between 0 and 10. She learns nothing either.

And if two scrutineers colluded? A and B together see the two random numbers of every grower, independent of the vote. A and C see the first number and the third, which depends on the vote and on B’s number, unknown to both: for every possible vote there is exactly one number of B’s that explains what they see. Two scrutineers, even in agreement, stay in the dark. Only all three together could put a ballot back together. It is the same idea as the sharing of a secret seen for the Rava Station, in its simplest form: a polynomial of degree zero divided into pieces that are added.

## If a scrutineer is missing {#assente}

Remigio points out a weak point: if one of the three scrutineers falls ill or loses the envelopes, the count is impossible, because all three remainders are needed. Dalila proposes using the sharing with a polynomial seen for the Rava Station: every grower chooses a polynomial of first degree with constant term equal to their own vote and hands each scrutineer its value at a different x-coordinate. The scrutineers’ sums are then the values, at the same x-coordinates, of the sum of the polynomials, and any two scrutineers are enough to reconstruct the total by interpolation. Smeralda points out the price: two scrutineers in agreement could, in the same way, reconstruct the single votes too. Protecting oneself from an absence and protecting oneself from collusion are opposite needs, and the threshold decides the compromise.

## What the method leaves to trust {#fiducia}

Gaudenzio raises a problem. A dishonest grower could hand in pieces that add up to 5 instead of 0 or 1, and that vote would count five times. No scrutineer could notice, because nobody sees the votes. Smeralda confirms it: the method protects the secret and leaves the correctness of the single votes open. There are mathematical constructions that allow a voter to prove that their vote is 0 or 1 without revealing which of the two, but they are much more complex. In the greenhouses’ ballot the class chooses a simple solution: if the total exceeds the number of voters, the vote is repeated with paper ballots.

Ottavina adds that the secret also depends on behaviour. If a grower showed their own numbers to someone, they could be forced to vote in a certain way and to prove it. Traditional ballot boxes protect against this risk because nobody can prove how they voted. Mathematics shifts trust from the people who count to those who keep the pieces, and reduces it without eliminating it altogether.

Dalila sums up the class’s debate. The method guarantees that no group of two scrutineers knows a vote; that the total is exact, if everyone follows the rules; and that the count is made with one sum each. It leaves to people the choice of independent scrutineers, the check on anomalous votes and the respect of secrecy by those who vote.

## What remains {#bilancio}

A vote can be divided into three random pieces whose sum, modulo a number greater than the number of voters, is the vote itself. Each scrutineer adds the pieces received and announces the remainder; the sum of the three remainders gives the total, because the sum respects congruences. One or two scrutineers see only numbers uniformly distributed and independent of the votes. The method protects the secret, while the correctness of the single votes and the independence of the scrutineers require other checks and trust between people.

## Check questions {#controllo}

::: esercizio The third piece [base]
A grower votes “yes” and draws the numbers 8 and 1. What number is handed to C?
>>> soluzione
We need $8+1+x\equiv1 \pmod{11}$, that is $x\equiv-8\equiv3$. The number handed over is 3: $8+1+3=12\equiv1$.
:::

::: esercizio Why modulo 11 [base]
What would happen if we worked modulo 5 with nine voters?
>>> soluzione
The number of “yes” votes goes from 0 to 9, and modulo 5 the values 1 and 6, for example, would give the same remainder: the total would be ambiguous. The modulus must exceed the number of voters.
:::

::: esercizio An inflated vote [medio]
In the class’s ballot a grower hands in pieces that add up to 5 in place of their “no”. What do the scrutineers announce in total, and how does the class notice the anomaly?
>>> soluzione
The total becomes $6+5=11\equiv0 \pmod{11}$: it would seem that nobody voted “yes”, and the check on the total would stay silent, because 0 is a possible result. With pieces that add up to 4 the total would be 10, more than the nine voters, and the anomaly would be evident. The check on the total reveals some cheating and lets some through.
:::
