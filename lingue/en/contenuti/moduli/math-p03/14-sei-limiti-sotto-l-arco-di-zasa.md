---
id: m14
titolo: Six limits under the Arcus Zasa
sottotitolo: Six points where the tools of this planet stop guaranteeing what they seem to promise; a message recognised without being decrypted, an encrypted message that can be modified, a factor that slips out, Euler’s function that is worth as much as the key, a correction sure of itself and wrong, and a computer that is still missing
tipo: limiti
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: RSA: correctness and limits; Reed–Solomon error-correcting codes; Euclid's algorithm; Euler's theorem and Fermat's little theorem; secret sharing
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Un messaggio particolare lascia riconoscere un divisore”, “Correttezza algebrica e protezione dei dati”, “Seguire una modifica attraverso la cifratura”, “Ricavare i fattori dalla funzione di Eulero” and “Perdite note, alterazioni e ipotesi della garanzia”; P. W. Shor, quantum factorisation algorithm (1994)
---
## An arch and the line of thrust {#arco}

The Arcus Zasa is a rock bridge about thirty metres wide and eighteen high, carved by the swings of temperature between day and night, which have crumbled a soft layer beneath a more resistant one. The rock of the arch is compressed along the curve, like the wedge-shaped blocks of a stone arch, and it holds as long as its shape follows the line of thrust. On a planet with a gravity {{gRel|2}} times that of the Earth, an arch of the same rock and the same shape has to be smaller than one on Earth in order to stand. Smeralda Ricciotti takes the class under the arch and compares its stability with that of the tools studied: each holds as long as its hypotheses are valid. She announces six limits, and asks Dalila Giacomazzi to find for each the hypothesis that is missing.

## First limit: a message that is recognised {#deterministico}

Remigio Castagnoli uses the laboratory’s key again, $(187;7)$. Suppose that the Excubitorium Dumar has to answer only “yes” or “no”, encoded as 21 and 30. A listener knows the public key and works out the two encrypted messages alone: $21^7\equiv98$ and $30^7\equiv123 \pmod{187}$. On intercepting 98, the listener knows that the answer is “yes”, without having decrypted anything. The correctness of RSA guarantees that the recipient finds the message again, and no theorem guarantees that the listener will not guess it. The elementary method is deterministic: the same message always gives the same encrypted one, and a small set of messages can be listed. Enlarging the modulus changes nothing. The schemes used in practice, such as RSAES-OAEP, prepare the message by adding a random part before the power.

## Second limit: an encrypted message that is modified {#malleabile}

Message 42 gives the encrypted 15. If an intruder multiplies the encrypted message by $2^7=128$, which can be calculated with the public key alone, the result is $15\cdot128=1920\equiv50$. The recipient decrypts 50 and finds 84, twice the original message: $(2\cdot42)^7=2^7\cdot42^7$. The decryption is correct, because it gives back exactly the class represented by the encrypted message received, and this is precisely why the modification goes unnoticed. Dalila finds the missing hypothesis: no part of the method checks that the encrypted message has arrived intact. Integrity and authenticity require further constructions.

## Third limit: a factor that slips out {#fattore}

Message 11 is correctly encrypted as 88, and correctly decrypted as 11. But whoever intercepts 88 can calculate $\gcd(88,187)$ with Euclid’s algorithm: $187=2\cdot88+11$ and $88=8\cdot11$, and the greatest common divisor is 11, one of the two primes of the key. From there 17 follows, then $\varphi(187)=160$ and finally the private exponent. In general, if $c\equiv m^e \pmod{pq}$, each prime divides $c$ exactly when it divides $m$, and so $\gcd(c,n)=\gcd(m,n)$. Among the messages from 1 to 186 those that reveal a factor are 26, the 16 multiples of 11 and the 10 multiples of 17. With primes of three hundred digits the probability of meeting one at random is negligible, but the limit remains: the transformation preserves divisibility by the primes of the modulus, and a badly chosen message makes it visible.

Dalila works out the fraction of dangerous messages. The classes without an inverse are $n-\varphi(n)=p+q-1$, and their fraction is about $1/p+1/q$. For the laboratory’s key it is $27/187$, almost 15%: one message in seven would reveal the key. With two primes of 309 digits the fraction is of the order of $10^{-308}$, and a message chosen at random will practically never reveal it. The limit becomes dangerous when the messages are not chosen at random, for example when an attacker can have numbers of their own choosing encrypted.

## Fourth limit: Euler’s function is worth the key {#eulero}

Dalila asks whether $\varphi(n)$ can be published, for example to help in checking the keys. Smeralda answers with a calculation. For $n=pq$ we have $\varphi(n)=pq-p-q+1$, so $p+q=n+1-\varphi(n)$. Knowing the sum and the product of the two primes, the relations between roots and coefficients say that $p$ and $q$ solve
$$X^2-\bigl(n+1-\varphi(n)\bigr)X+n=0.$$
With $n=187$ and $\varphi(n)=160$ the sum is 28, the discriminant $28^2-4\cdot187=36$, and the roots $(28\pm6)/2$ are 17 and 11. For a modulus that is the product of two primes, knowing $\varphi(n)$ is equivalent to knowing the factorisation, and therefore to having the private key.

## Fifth limit: a correction sure of itself {#correzione}

The code of the Rava station transmits the values at five x-coordinates of a polynomial of degree at most 2 in $\mathbb F_{17}$, and corrects one altered symbol. The word sent is $(10,2,15,15,2)$. Another valid word, given by the polynomial $P+(x-1)(x-2)$, is $(10,2,0,4,14)$, at distance 3 from the first. If two bursts of interference alter positions 4 and 5 and the colony receives $(10,2,15,4,14)$, the word received is at distance 2 from the true one and 1 from the other. The decoder chooses the nearest and confidently gives back the wrong message, without any warning signal. The guarantee held for a single error; beyond that threshold the correction may make things worse. Dalila observes that an additional check, such as a check digit on the message, would at least make it possible to notice.

## Sixth limit: a computer that is still missing {#quantistico}

The last limit concerns the future. The security of RSA rests on the difficulty of factorising numbers with hundreds of digits with existing computers. In 1994 Peter Shor described an algorithm that, on a sufficiently large and reliable quantum computer, would factorise in a time that grows only as a power of the number of digits. So far no quantum computer that has been built has come close to factorising moduli of that size, but the possibility has prompted the development of public-key methods founded on different problems. Remigio notes that a message encrypted today and kept by someone could be read when that computer exists, and that for data to be protected for a long time the question is already a present one.

Smeralda adds that Shamir’s sharing escapes this limit: its confidentiality comes from the randomness of the coefficients and holds against any computing power, quantum included. It has other limits, however, such as the false shares discussed for the Fodina Elto.

## What remains {#bilancio}

The correctness of RSA guarantees that the recipient finds the message again and leaves other questions open: a small set of messages can be recognised without decrypting, an encrypted message can be modified in a predictable way, a message that is a multiple of a prime reveals the key, and Euler’s function is worth as much as the factorisation. An error-correcting code beyond its threshold confidently corrects towards the wrong word. The difficulty of factorisation depends on the computers available, and a sufficiently large quantum computer would wipe it out. Every tool holds within its hypotheses, like the arch within the line of thrust.

## Check questions {#controllo}

::: esercizio A third message [base]
With the key $(187;7)$, the possible answers are “yes”, “no” and “perhaps”, encoded as 21, 30 and 63. Knowing that $3^7\equiv130$, obtain the encrypted form of “perhaps” from that of “yes” without calculating $63^7$.
>>> soluzione
$63=3\cdot21$, so $63^7=3^7\cdot21^7\equiv130\cdot98=12740\equiv24 \pmod{187}$, because $12740=68\cdot187+24$. “Perhaps” too can be recognised from its encrypted form.
:::

::: esercizio Another key uncovered [medio]
A modulus $n=221$ has $\varphi(n)=192$. Find the two primes.
>>> soluzione
$p+q=221+1-192=30$. The equation $X^2-30X+221=0$ has discriminant $900-884=16$ and roots $(30\pm4)/2$, that is 17 and 13. Check: $13\cdot17=221$.
:::

::: esercizio The hidden factor [medio]
With $n=221=13\cdot17$ and $e=5$, message 26 gives an encrypted message $c$. Without calculating it, what is $\gcd(c,221)$?
>>> soluzione
$\gcd(c,n)=\gcd(m,n)=\gcd(26,221)=13$: the encrypted message reveals the prime 13.
:::

::: esercizio The dangerous fraction [base]
For a modulus $n=pq$ with $p=101$ and $q=103$, how many messages between 1 and $n-1$ reveal a factor, and what fraction do they represent?
>>> soluzione
They are the multiples of 101 or of 103 between 1 and $n-1=10{,}402$: $102$ multiples of 101 and $100$ multiples of 103, in all $202=p+q-2$. The fraction is $202/10{,}403\approx1.9\%$, close to $1/101+1/103$.
:::
