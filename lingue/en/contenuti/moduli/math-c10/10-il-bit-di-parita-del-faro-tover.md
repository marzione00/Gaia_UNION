---
id: m10
titolo: The parity bit of the Tover lighthouse
sottotitolo: [sottotitolo] The encoding board of the lighthouse that guided the ships of the first expedition added a check bit to every word; the binomial distribution says how many words arrive intact, how many arrive wrong but recognised and how many wrong without anyone noticing, and what it costs to repeat every bit three times
tipo: strumento
livello: applica
minuti: 35
luogo: sito:faro
concetti: binomial distribution; combinations; independence; union and complement; relative frequency and the law of large numbers
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Ordine e ripetizione”, “Condizionamento e indipendenza”, “Prove ripetute e modello binomiale” and “Probabilità teorica e frequenza osservata”; Richard W. Hamming, Error detecting and error correcting codes, Bell System Technical Journal, volume 29, 1950
c-wd: dayH*3600
c-un1: 28*pow(0.001,2)*pow(0.999,6)*dayH*3600
c-un2: 28*pow(0.01,2)*pow(0.99,6)*dayH*3600
c-rep: (3*pow(0.01,2)*0.99+pow(0.01,3))*dayH*3600
---
## [tit] The board in the rubble {#scheda}

The Pharus Tover guided the ships of the first expedition towards the site of the colony {{colonia}}. It collapsed twenty-nine years ago, when the colony switched on its own lighthouse, and nobody has repaired it since. Leopoldo Cicognani recovered from the rubble the board that encoded the messages, and brought it to the radio room together with the manual. The lighthouse transmitted words of eight bits: seven for the information, the eighth for the check. Annunziata Varchi asks the class to understand how that bit works and how far it can be relied on.

## [tit] The parity rule {#parita}

The rule is simple. Before transmitting, the board counts how many 1s appear in the seven information bits, and chooses the eighth bit so that the total number of 1s in the word is even. The receiver counts the 1s again: if their number is odd, the word was damaged on the way, and the receiver discards it and asks for it to be repeated. For example, the seven bits 1011001 contain four 1s, and the check bit is 0; the seven bits 1011011 contain five, and the check bit is 1.

One wrong bit changes the parity, and the check reveals it. Two wrong bits make it even again, and the check lets them through. In general the check reveals every odd number of errors and ignores every even number. To know how much the instrument is worth we must therefore calculate the probability of each number of errors in a word.

## [tit] The binomial model {#binomiale}

The manual states that, with a clear sky, each bit arrives wrong with probability $p=0.001$, and that during storms the probability rises to $p=0.01$. If the errors on the different bits are independent, the number $X$ of wrong bits in a word of eight follows the binomial distribution:

$$P(X=k)=\binom8k\,p^k\,(1-p)^{8-k}.$$

The binomial coefficient counts in how many positions the $k$ errors may fall; the product of the powers gives the probability of any one of those configurations.

With $p=0.001$:

- $P(X=0)=0.999^8\approx0.99203$: the word arrives intact;
- $P(X=1)=8\cdot0.001\cdot0.999^7\approx0.00794$: one error, revealed;
- $P(X=2)=28\cdot0.001^2\cdot0.999^6\approx0.0000278$: two errors, which pass the check.

The cases with three or more errors have probabilities that are much smaller still. With $p=0.01$ the numbers become $0.9227$, $0.0746$ and $0.00264$. The expected value of the number of wrong bits per word is $8p$, that is 0.008 with a clear sky and 0.08 during storms.

## [tit] How many words slip through in a day {#giorno}

The lighthouse transmitted one word per second. In a day of the planet, {{dayH|2}} hours long, the words are {{wd|0}}. The expected number of words with two errors, accepted by the receiver as good, is obtained by multiplying the number of words by the probability: with a clear sky about {{un1|1}} words a day, during a storm about {{un2|0}}. The words discarded and repeated are many more, about eight in every thousand with a clear sky, and their only cost is a delay.

The law of large numbers gives meaning to these averages: over many days the fraction of words accepted by mistake approaches the calculated probability. The number for a single day may depart from it, and a day without any error does not prove that the board is better than the model.

## [tit] The model tested against the register {#registro}

The register of the lighthouse keeps, for some days, the number of words discarded by the receiver. On one day of storm, out of about ninety thousand words, 6750 were discarded. The probability that a word contains an odd number of errors is $\tfrac12\,[1-(1-2p)^8]$, as can be checked by subtracting the expansions of $(q+p)^8$ and $(q-p)^8$ with $q=1-p$: the terms with an even number of errors cancel out. With $p=0.01$ the probability is about 0.0746, that is about 6700 words out of ninety thousand, and the agreement is good. On another day of storm the discarded words were 9800, a fraction of about 0.109. From the equation $\tfrac12\,[1-(1-2p)^8]=0.109$ we obtain $(1-2p)^8\approx0.783$ and $p\approx0.015$. Leopoldo observes that the figure can be explained in two ways: a more violent storm, with more frequent errors, or errors in bursts, which the independent model translates into a higher apparent probability. The count of the discarded words alone is not enough to tell the two explanations apart; we would need to know how many discarded words had several errors close together.

## [tit] Repeating three times {#ripetizione}

For important messages the manual provided another mode: each bit was transmitted three times, and the receiver chose the value that appeared at least twice. The decoded bit is wrong when at least two of the three copies are wrong:

$$P(\text{error})=\binom32p^2(1-p)+\binom33p^3=3p^2(1-p)+p^3.$$

With $p=0.01$ the probability falls to about $0.000298$, more than thirty times less than for a single bit. Out of {{wd|0}} bits transmitted in this mode during a storm, the expected errors are about {{rep|0}}. The price is the length: to transmit the same information three times as many bits are needed, and the lighthouse transmits a third of the words.

Repetition corrects the error without asking for a new transmission, and the parity bit only reveals it. In 1950 Richard Hamming published codes that correct an error with far fewer added bits: the best known uses three check bits for four information bits, against the eight bits added by the triple repetition of the same four.

## [tit] When the model gives way {#limiti}

The calculation assumes that the errors on the different bits are independent. During an electrical discharge of the storm, however, the disturbance lasts longer than the time of one bit and spoils several of them in a row. The errors then arrive in bursts, and two errors close together become much more probable than the binomial distribution says: the parity bit lets more of them through. Leopoldo recalls that for this reason the lighthouse interleaved the words, transmitting the bits of different words one after the other, so that a burst would hit one bit of each word and the check could reveal it.

The distance between lighthouse and colony, a little less than 0.8 km, matters little: the signal covers it in 2.6 µs, a time that is negligible compared with the duration of a bit. The noise along the path matters much more than the length of the path.

## What remains {#bilancio}

A parity bit reveals every odd number of errors and lets every even number through. With independent errors, the number of wrong bits in a word follows the binomial distribution, and the words accepted by mistake are dominated by the case of two errors, with a probability close to $28p^2$. Repeating each bit three times reduces the error to about $3p^2$ and triples the length. When errors arrive in bursts independence is lost, and the calculation has to be redone with another model. Leopoldo proposes giving the board a place in the colony’s radio room, next to the receiver that replaces it.

## Check questions {#controllo}

::: esercizio [blocco] The check bit [medio]
Which check bit must be added to the seven bits 0110111? The receiver gets the word 01100110: does it accept it?
>>> soluzione
The seven bits contain five 1s, and the check bit is 1. The word received contains four 1s, an even number: the receiver accepts it. Compared with the word transmitted, 01101111, two bits have changed, and the check cannot notice it.
:::

::: esercizio [blocco] Three errors [medio]
With $p=0.01$, work out the probability of exactly three errors in a word of eight bits. Does the check reveal them?
>>> soluzione
$\binom83p^3(1-p)^5=56\cdot10^{-6}\cdot0.951\approx5.3\cdot10^{-5}$. Three is odd: the check reveals them.
:::

::: esercizio At least one error [medio]
With $p=0.001$, what is the probability that a word contains at least one error? And with $p=0.01$?
>>> soluzione
By the complement, $1-0.999^8\approx0.0080$ and $1-0.99^8\approx0.0773$.
:::

::: esercizio [blocco] Longer words [medio]
A word of sixteen bits with a single parity bit, with $p=0.001$: estimate the probability that two errors pass the check, and compare it with the word of eight bits.
>>> soluzione
$\binom{16}2p^2(1-p)^{14}\approx120\cdot10^{-6}\approx1.2\cdot10^{-4}$, about four times the value for eight bits, because the pairs of positions go from 28 to 120.
:::
