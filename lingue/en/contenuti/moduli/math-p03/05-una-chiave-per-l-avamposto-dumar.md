---
id: m05
titolo: A key for the Excubitorium Dumar
sottotitolo: A laboratory on RSA built by hand with small numbers; the choice of the two primes and of the exponents with Euclid’s algorithm, the encoding of the symbols in blocks, encryption with powers by repeated squaring and decryption checked by two roads, directly and through two remainders
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: RSA: correctness and limits; powers by repeated squaring; Bézout's identity and linear Diophantine equations; Chinese remainder theorem; operations modulo n
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Il prodotto di due primi come sistema di coordinate”, “Potenze grandi attraverso pochi quadrati”, “Una coppia di esponenti per cifrare e decifrare”, “Dalle lettere agli interi: una convenzione da conservare” and “Decifrare attraverso i due resti”; the outpost and its messages are invented
---
## A radio link to be protected {#ponte}

The Excubitorium Dumar stands two kilometres from the colony {{colonia}}. Four researchers study there how rocks break up under frost and under the strong swings of temperature between day and night, and their data reach the colony through the outpost’s aerial and a radio link. Anyone with a receiver could listen to the transmissions. Remigio Castagnoli, who looks after the radio link, wants to show Smeralda Ricciotti’s class how a public-key encryption method, RSA, works, by building one by hand. He warns at once that the numbers of the laboratory are so small that anyone would break the key in a few seconds: they serve for following every step, and the real numbers have hundreds of digits.

The materials are simple: paper, pencil and a table of squares prepared in advance. Dalila Giacomazzi is given one more task: every result has to be checked by two different roads.

## First stage: the key {#chiave}

Remigio chooses two distinct primes, $p=11$ and $q=17$, and calculates their product $n=187$. The classes modulo 187 that have an inverse are those coprime with 187, that is those divisible neither by 11 nor by 17. Among the numbers from 0 to 186 there are 17 multiples of 11 and 11 multiples of 17, with zero counted in both groups, and so
$$\varphi(187)=187-17-11+1=(11-1)(17-1)=160.$$
Then he chooses an exponent $e$ coprime with 160: $e=7$ will do, because $\gcd(7,160)=1$. With Euclid’s algorithm the class finds the inverse exponent: from $160=22\cdot7+6$ and $7=6+1$, climbing back up, $1=23\cdot7-160$. So $d=23$, and indeed $7\cdot23=161=1+160$. The pair $(187;7)$ is the public key, which Remigio writes on the board; the exponent $d=23$ and the two primes stay with the recipient, that is with the colony.

Dalila notes that there are two moduli and that they have different roles. Messages are handled modulo 187; the inverse between the exponents is looked for modulo 160, the number that governs the return of the powers. Swapping them would give a method that in general loses the message.

## Second stage: from symbols to numbers {#codifica}

Before encrypting, a text has to become a number according to a shared convention. Remigio uses an alphabet of ten symbols, indicated by the digits from 0 to 9, and forms blocks of two symbols: the pair $(a;b)$ becomes $m=10a+b$, a number between 0 and 99, always less than 187. To go back we divide by 10: the quotient is the first symbol, the remainder the second. The number 7 is to be read as the pair $(0;7)$, because the length of the blocks is fixed at two.

Dalila proposes using the twenty-six letters of the alphabet, with $m=26a+b$. Remigio has her work out the largest block: $26^2-1=675$, beyond 186. Reducing modulo 187 would confuse different blocks, for example 0 and 187, and no decryption could tell them apart again. A larger modulus or shorter blocks would be needed. The class’s first message is block 42.

## Third stage: encrypting by squares {#cifrare}

Encrypting means calculating the remainder of $42^7$ modulo 187. Multiplying 42 by itself seven times is possible, but with real exponents, hundreds of digits long, it would take an enormous time. Remigio shows the road of repeated squaring. The exponent is written in base 2, $7=4+2+1$, and the powers $42^2$ and $42^4$ are calculated by squaring and reducing after every step:
$$42^2=1764\equiv81,\qquad 42^4\equiv81^2=6561\equiv16 \pmod{187}.$$
Then the chosen powers are multiplied, reducing again: $16\cdot81=1296\equiv174$ and $174\cdot42=7308\equiv15$. The encrypted message is 15, and the number $42^7$, twelve digits long, has never appeared on the sheet. With an exponent of $t$ binary digits at most $t-1$ squarings and $t-1$ other products are needed.

## Fourth stage: decrypting in two ways {#decifrare}

The recipient calculates $15^{23}$ modulo 187. With $23=16+4+2+1$ the class builds the chain of squares: 15, 38, 135, 86 and 103, for exponents 1, 2, 4, 8 and 16. The chosen ones are multiplied, skipping exponent 8: $15\cdot38=570\equiv9$, then $9\cdot135=1215\equiv93$, then $93\cdot103=9579\equiv42$. The message has come back.

Dalila carries out the second road, which works with two smaller remainders. Modulo 11 the base 15 becomes 4, and the exponent can be reduced modulo 10 thanks to Fermat’s little theorem: $4^{23}\equiv4^3=64\equiv9$. Modulo 17 the base becomes $-2$, and the exponent is reduced modulo 16: $(-2)^7=-128\equiv8$. The message therefore has remainders 9 and 8. To put it together again two numbers acting as selectors are needed: 34 is 1 modulo 11 and 0 modulo 17, while 154 is 0 modulo 11 and 1 modulo 17. Then
$$34\cdot9+154\cdot8=1538\equiv42 \pmod{187}.$$
The two roads coincide. Remigio explains that with large moduli the second is much faster, because it works with numbers of half the length, and that the comparison between the two is a valuable check: a disagreement would signal an error of calculation or a badly built key.

## Fifth stage: the outpost’s answer {#risposta}

Dalila asks how the colony would answer the outpost. Remigio explains that two keys are needed: whoever wants to receive encrypted messages builds their own and publishes its public part. The class prepares the outpost’s key with $p=7$ and $q=13$: $n=91$, $\varphi(91)=6\cdot12=72$, $e=5$, which is coprime with 72, and $d=29$, because $5\cdot29=145=2\cdot72+1$. The colony encrypts block 10 for the outpost: $10^2=100\equiv9$, $10^4\equiv81$, and $10^5\equiv81\cdot10=810\equiv82 \pmod{91}$. Dalila decrypts with exponent 29 and the chain of squares, and finds 10 again. Each of the two parties keeps only its own private exponent, and neither of the two ever has to be transmitted.

## A message that stays the same {#fisso}

Out of curiosity the class encrypts block 186, which is $-1$ modulo 187. Since the exponent is odd, $(-1)^7=-1$, and the encrypted block is 186 again. 0 and 1 too always stay put. Encryption exchanges the classes with one another without confusing any two, because decryption brings them all back, but some classes stay still. Dalila concludes that a transformation that can be inverted does not necessarily hide every message, and Remigio announces that protection requires much more, as will be seen when the limits of the method are analysed.

## What remains {#bilancio}

An RSA key is born of two distinct primes $p$ and $q$: the modulus is $n=pq$, the public exponent $e$ is coprime with $(p-1)(q-1)$, and the private one $d$ is its inverse modulo $(p-1)(q-1)$, found with Euclid’s algorithm. Encrypting and decrypting are powers modulo $n$, calculated by repeated squaring and reducing after every step. Decryption can also be carried out through the remainders modulo $p$ and modulo $q$, and the comparison between the two roads checks the calculation. First of all a reversible encoding of the symbols into numbers less than $n$ is needed.

## Check questions {#controllo}

::: esercizio Another exponent [base]
With $n=187$ and $\varphi(n)=160$, is the exponent $e=3$ admissible? Check that its inverse modulo 160 is 107.
>>> soluzione
$\gcd(3,160)=1$, so it is admissible. $3\cdot107=321=2\cdot160+1$, hence $3\cdot107\equiv1 \pmod{160}$.
:::

::: esercizio Block 2 [medio]
Encrypt block 2 with the key $(187;7)$ and explain why the result is obtained without reductions.
>>> soluzione
$2^7=128$, already less than 187: the encrypted block is 128. The decryption $128^{23}$ modulo 187 gives back 2, as can be checked with the chain of squares.
:::

::: esercizio A forbidden exponent [medio]
Why is $e=10$ unusable with $n=187$? Find two blocks with the same encrypted value.
>>> soluzione
$\gcd(10,160)=10$, so there is no inverse modulo 160. Moreover $1^{10}=1$ and $(-1)^{10}=1$: blocks 1 and 186 have the same encrypted value, and no decryption could tell them apart.
:::
