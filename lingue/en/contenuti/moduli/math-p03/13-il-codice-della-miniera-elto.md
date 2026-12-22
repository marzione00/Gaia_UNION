---
id: m13
titolo: The code of the Fodina Elto
sottotitolo: A case of decision on the sharing of a secret; the code that restarts the plants of an abandoned mine, divided with a polynomial among several people, the choice of the threshold between the risk of being unable to open and the risk that the wrong people may open, the field to work in and the check on false shares
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: secret sharing; Lagrange interpolation; Reed–Solomon error-correcting codes; GCD of polynomials and finite fields
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Un segreto recuperabile da tre persone”, “Dimostrare che due parti non rivelano il segreto”, “La stessa ridondanza può correggere un errore” and “Perdite note, alterazioni e ipotesi della garanzia”; the probabilities are working hypotheses of the colony, and the case is invented
---
## Plants at a standstill and ready to start again {#impianti}

The Fodina Elto was abandoned eight years ago, when the vein of ore and rare earths ran out. The ore would have had to be taken away from the planet by exceeding the escape velocity, more than fourteen kilometres per second, and the expense had by then exceeded the value of the load. The tanks, the containers and the machines at a standstill have stayed, but the control system of the plants still works: with a six-digit code the pumps and the heaters of the tanks can be restarted. A wrong restart could damage them, and the colony {{colonia}} wants the code to stay protected, without running the risk of losing it.

Gaudenzio Spadavecchia, who worked at Elto before it closed, brings the case to the council of the colony and to Smeralda Ricciotti’s class. He proposes dividing the code with Shamir’s method: a polynomial of degree $k-1$ with constant term equal to the code, coefficients chosen at random and one share for each of the $n$ custodians. Any group of $k$ custodians reconstructs the code; $k-1$ custodians learn nothing. It remains to decide $n$ and $k$.

## The field to work in {#campo}

Dalila Giacomazzi observes that the field $\mathbb F_{17}$ of the examples in class is too small: the code has six digits and can be as large as 999,999. The field must contain all the possible codes and have more elements than the number of custodians, and its modulus must be prime, because interpolation requires dividing by the differences between the x-coordinates. Smeralda points to the smallest prime greater than a million, 1,000,003. Dalila checks it by another road: a divisor of 1,000,003 would have to be less than 1001, its square root rounded up, and the school’s computer tries all the primes up to 997 without finding one.

With a field of 1,000,003 elements, $k-1$ shares leave every code equally probable, as in the proof seen in class: guessing the code at random succeeds once in a million.

## Two opposite risks {#rischi}

The council fears two events. The first is that at the moment of need the necessary custodians are missing, because someone is on a shift far away, someone is ill, someone has lost their share. The second is that the code ends up in the wrong hands: enough shares stolen, copied or put together by people in agreement with one another. Gaudenzio proposes two working hypotheses: every custodian is out of reach with probability 0.2, and every share may be compromised with probability 0.05, independently of the others.

Dalila calculates with the binomial distribution. The probability of finding at least $k$ custodians out of $n$ is the sum of the terms $\binom{n}{j}\,0.8^j\,0.2^{n-j}$ for $j$ from $k$ to $n$; the probability that at least $k$ shares are compromised is calculated in the same way with 0.05 in place of 0.8. With five custodians and threshold 3, for example, the first is
$$\binom53 0.8^3\,0.2^2+\binom54 0.8^4\,0.2+0.8^5=0.2048+0.4096+0.32768\approx0.942.$$
The table sums up the choices discussed by the council.

| custodians $n$ | threshold $k$ | opening possible | code compromised |
|---|---|---|---|
| 5 | 2 | 99.3% | 2.3% |
| 5 | 3 | 94.2% | 0.12% |
| 5 | 4 | 73.7% | 0.003% |
| 7 | 3 | 99.5% | 0.38% |
| 7 | 4 | 96.7% | 0.019% |
| 7 | 5 | 85.2% | 0.0006% |

## Reading the table {#lettura}

With five custodians the two columns move in opposite directions: raising the threshold protects the code better and makes it more probable to be left without it. Threshold 3 out of 5 is a compromise: almost nineteen times out of twenty the code is recovered, and it is compromised about once in nine hundred.

Smeralda points out the row 4 out of 7. Compared with 3 out of 5 it is better in both columns: opening rises from 94.2% to 96.7%, the risk of compromise falls about six times. Increasing the custodians and the threshold together improves both guarantees, because the probability of an event that requires many independent cases decreases rapidly. The price is one of organisation: seven reliable people are needed, and four of them have to meet for every opening.

Remigio Castagnoli warns that the hypotheses weigh more than the calculations. If the custodians all worked in the same team, a single long outing would put them out of reach together, and independence would fall. The same goes for shares kept in the same cabinet. The council decides to choose the custodians from different teams and modules.

## A false share {#falsa}

A risk remains that the probabilities leave uncovered. A custodian might present a wrong value, by mistake or by deceit. With exactly $k$ shares, interpolation produces a polynomial all the same, and therefore a code, without any signal. Dalila recalls the Rava station: the shares are the values of a polynomial at different x-coordinates, like the symbols of a Reed–Solomon code. If more shares than necessary are presented, the redundancy becomes a check. With threshold 4, that is a polynomial of degree 3, and all seven shares, two valid words differ in at least $7-4+1=4$ positions, and one false share can be corrected, or up to three revealed. With five shares presented the residual distance is 2: one false share is revealed, but to identify it a sixth share is needed.

Gaudenzio proposes a rule: for every opening at least five custodians meet, all the groups of four shares that can be formed are interpolated and it is checked that they give the same code. A disagreement signals a false share, and the opening is put off.

## The decision {#decisione}

The council adopts the scheme with seven custodians and threshold 4, in the field of the classes modulo 1,000,003, with the custodians chosen from different teams and the rule of five shares for every opening. The share of x-coordinate zero, that is the code, is erased from the computer that generated the shares, and the random coefficients with it. Smeralda asks the class to write the reason in one line, and Dalila writes: “We chose the numbers by looking at the two risks together, and the people by looking at the hypotheses”.

## What remains {#bilancio}

Dividing a secret with a polynomial requires a field with a prime modulus greater than the secret and than the number of custodians. The choice of the threshold balances two opposite risks, the absence of custodians and the compromise of shares, which are calculated with the binomial distribution under hypotheses of independence to be verified. Increasing the custodians and the threshold together can improve both guarantees. Presenting more shares than the minimum turns the redundancy into a check against false shares, as in an error-correcting code.

## Check questions {#controllo}

::: esercizio Threshold 2 out of 3 [base]
With three custodians, each out of reach with probability 0.2, what is the probability of finding at least two of them?
>>> soluzione
$3\cdot0.8^2\cdot0.2+0.8^3=0.384+0.512=0.896$, about 89.6%.
:::

::: esercizio The risk with 4 out of 7 [medio]
Check the value 0.019% in the table by adding the terms with four or more compromised shares out of seven, with probability 0.05.
>>> soluzione
$\binom74 0.05^4 0.95^3\approx35\cdot6.25\cdot10^{-6}\cdot0.857\approx1.88\cdot10^{-4}$; the terms with five, six and seven shares add about $6\cdot10^{-6}$. The total is about $1.94\cdot10^{-4}$, that is 0.019%.
:::

::: esercizio A field that is too small [avanzato]
Why would the scheme not work with the modulus 1,000,000?
>>> soluzione
1,000,000 is composite, and the differences between the x-coordinates, for example 2 or 5, are zero divisors without an inverse: Lagrange interpolation requires dividing by them. Moreover the proof of confidentiality uses the fact that a non-zero determinant has an inverse, which holds in a field.
:::
