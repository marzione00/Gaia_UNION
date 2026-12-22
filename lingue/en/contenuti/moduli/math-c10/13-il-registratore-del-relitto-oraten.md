---
id: m13
titolo: The recorder of the Oraten wreck
sottotitolo: [sottotitolo] The flight recorder of a crashed tug lies in one of the four sectors of the lagoon; every day of searching without result updates the probabilities with Bayes’ formula, the sector to explore is the one with the highest product of probability and detection capability, and always searching in the most probable sector leaves the search stuck at forty per cent
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:relitto
concetti: Bayes' formula; conditional probability; union and complement; independence; conclusions proportionate to the data
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Condizionamento e indipendenza” and “Scegliere una conclusione proporzionata ai dati”; Lawrence D. Stone, Colleen M. Keller, Thomas M. Kratzke and Johan P. Strumpfer, Search for the wreckage of Air France flight AF 447, Statistical Science, volume 29, 2014; the probabilities of the lagoon are invented
---
## [tit] The tug and the question {#relitto}

The Naufragium Oraten is a mining tug of the same class as the one that serves the system today. Twenty-six years ago, during the descent towards {{colonia}}, the braking engines failed; the dense atmosphere slowed the fall, and the hull reached the ground broken in two on the shore of the lagoon. The flight recorder was mounted close to the line of the break, and nobody has found it since. Today the engineers who look after the tugs of the same class want to read it, because the data of the braking engines could clarify a fault that has come back in a mild form.

The recorder’s acoustic beacon went silent a few weeks after the accident. What is left is the search with the sonar towed by a boat, which in one day covers one sector of the lagoon. Fiorenza Malatesta knows the sea floor and steers the boat; Leopoldo Cicognani prepares the calculations; Annunziata Varchi’s class follows the search from the radio room.

## [tit] The initial map {#mappa}

The lagoon is divided into four sectors. The reconstruction of the trajectory and of the breaking of the hull assigns to each an initial probability that the recorder is there:

| Sector | Sea floor | Initial probability | Detection in one day |
|---|---|---|---|
| A, channel close to the wreck | deep mud | 0.40 | 0.5 |
| B, sandy shoal | sand | 0.30 | 0.8 |
| C, reef flat | rock and sand | 0.20 | 0.8 |
| D, outer margin | compact sand | 0.10 | 0.9 |

The last column is the probability that one day of sonar finds the recorder, knowing that it is in that sector. In the mud of the channel a half-buried object escapes the sonar one time out of two; on compact sand almost never.

## [tit] Where to search on the first day {#primo}

The probability of finding the recorder by searching in sector $i$ is the product of the probability that it is there and the probability of detecting it if it is: $p_i\,d_i$. The four products are 0.20 for A, 0.24 for B, 0.16 for C and 0.09 for D. The most probable sector is A, but on the first day it is best to search in B, because the sand makes the search more effective.

## [tit] The update after an empty day {#bayes}

The first day in B ends without result. The observed event, let us call it $N$, has probability $1-0.24=0.76$. By Bayes’ formula the new probability of B is

$$P(B\mid N)=\frac{P(N\mid B)\,P(B)}{P(N)}=\frac{0.2\cdot0.30}{0.76}\approx0.079.$$

A search in B was incapable of finding the recorder in the other sectors, so $P(N\mid A)=1$, and the same holds for C and D. The probability of A becomes $0.40/0.76\approx0.526$, that of C $0.20/0.76\approx0.263$, that of D $0.10/0.76\approx0.132$. The sum is still 1. The empty day has taken probability away from B and has shared it out among the other sectors, in proportion to their previous probabilities.

## [tit] The following days {#giorni}

On the second day the products are 0.263 for A, 0.063 for B, 0.211 for C and 0.118 for D: the search goes to A. Without result, A falls to 0.357 and C rises to the same value. On the third day the search goes to C, which with its high detection gives the greatest product, 0.286. After a third empty day the probabilities are exactly 0.50 for A, 0.15 for B, 0.10 for C and 0.25 for D. On the fourth day the search returns to A, and after another empty day A and D reach equal probabilities, one third each.

On the fifth day the highest product is that of D, 0.30, the sector that at the beginning was worth only 0.10. Fiorenza’s boat goes over it, and in the afternoon the sonar shows an object of the right size under a few centimetres of sand. The recorder was in the least probable sector of the initial map.

## [tit] The comparison with the naive strategy {#confronto}

Leopoldo shows the class what would have happened by searching every day in the sector that was initially the most probable. If the recorder is in A, the probability of not finding it after $n$ days is $0.5^n$; if it is elsewhere, the search in A will never find it. The probability of success after $n$ days is therefore

$$0.40\,(1-0.5^n),$$

which never exceeds 40%, however long the search is extended. With the rule of the products, the probability of having found the recorder within five days was instead about 79%, and within eight days it would have reached 92%. Even exploring the four sectors in turn, twice each, would have given about 88% in eight days: the rule of the products does better than both strategies, because it uses every empty day to correct the map.

## [tit] What may go wrong {#rischi}

The method depends on the numbers of the table. If the detection in the mud were 0.3 instead of 0.5, every empty day in A would take less probability away from the channel, and the search would return there more often. Overestimating the detection capability is the most dangerous mistake: a badly explored sector seems to be excluded, and the probability is shifted elsewhere. Independence matters too: the calculation treats every day of sonar in a sector as a new trial, but if the recorder were buried too deep for any pass, the repetitions would add nothing.

The search for flight AF 447, which crashed into the Atlantic in June 2009, shows the weight of these choices. After more than a year of searches without result, the French investigation authority entrusted a group of analysts with a map built by the Bayesian method, which took account of all the previous searches and of the possibility that the acoustic beacons of the recorders had not worked. The search guided by that map, in 2011, found the wreck in one week of exploration of the sea floor.

## What remains {#bilancio}

A search without result is a piece of information: Bayes’ formula lowers the probability of the sector explored, by an amount that is greater the more effective the search was, and raises those of the others. The sector to explore is the one that maximises the product of probability and detection, and it changes from day to day. Insisting on the most probable sector leaves the probability of success stuck at its initial probability. The numbers of the map should be stated and discussed, because an overestimated detection shifts the search to the wrong place. The recorder is now in the radio room, and Leopoldo has already asked the engineers to let him copy the register of the descent.

## Check questions {#controllo}

::: esercizio [blocco] The second update [avanzato]
Starting from the probabilities after the first day, 0.526, 0.079, 0.263 and 0.132, check the probabilities after a second empty day in sector A.
>>> soluzione
The probability of finding nothing in A is $1-0.526\cdot0.5=0.737$. The new probabilities are $0.263/0.737\approx0.357$ for A, $0.079/0.737\approx0.107$ for B, $0.263/0.737\approx0.357$ for C and $0.132/0.737\approx0.179$ for D.
:::

::: esercizio [blocco] Three days in A [avanzato]
With the naive strategy, what is the probability of having found the recorder within three days? And what is, after three empty days in A, the probability that the recorder is in A?
>>> soluzione
Success within three days: $0.40\,(1-0.5^3)=0.35$. After three empty days: $P(A\mid N)=\dfrac{0.40\cdot0.125}{0.40\cdot0.125+0.60}=\dfrac{0.05}{0.65}\approx0.077$.
:::

::: esercizio [blocco] An overestimated detection [avanzato]
The analysts assume $d_A=0.5$, but in the mud the true detection is 0.2. After an empty day in A with the initial probabilities, what probability do they assign to A, and what would be the correct one?
>>> soluzione
With $d_A=0.5$: $\dfrac{0.20}{1-0.20}=0.25$. With $d_A=0.2$: $\dfrac{0.40\cdot0.8}{1-0.08}=\dfrac{0.32}{0.92}\approx0.348$. The analysts underestimate A by about 28%, and the search moves away from it too soon.
:::
