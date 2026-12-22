---
id: m07
titolo: Three proofs on the slabs of the Monolithus Tergi
sottotitolo: Three complete proofs; Euler’s theorem obtained by shuffling the invertible classes, the correctness of RSA for every message, including those that have no inverse, and the proof that two shares of a secret divided with a polynomial reveal nothing
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: Euler's theorem and Fermat's little theorem; RSA: correctness and limits; Chinese remainder theorem; secret sharing; order of an element and groups
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Potenze che ritornano all’unità”, “La dimostrazione per ogni messaggio”, “Quando un fattore primo compare due volte” and “Dimostrare che due parti non rivelano il segreto”
---
## A blackboard of granite {#lastre}

The Monolithus Tergi is a block of granite about fifty metres high and more than a hundred long, left standing while erosion wore away the more fractured rocks around it. At its base the rock bears the weight of the whole column above. Freed from the load of the eroded rocks, the granite expanded slightly, and curved slabs come away from its surface, one after another. Smeralda Ricciotti takes the class to the foot of the monolith during an outing, and uses a fallen slab, smooth and flat, as a blackboard. She announces three proofs, each built on the previous one like the slabs of the monolith.

Dalila Giacomazzi asks why proofs are needed, seeing that in the examples everything worked. Smeralda answers that examples check single cases, and that RSA is used with numbers that nobody will ever be able to try one by one.

## First proof: Euler’s theorem {#eulero}

**Statement.** Let $n\ge2$ and let $a$ be an integer coprime with $n$. Then $a^{\varphi(n)}\equiv1 \pmod n$, where $\varphi(n)$ is the number of the invertible classes modulo $n$.

**Proof.** Let $u_1,\dots,u_k$ be the invertible classes modulo $n$, with $k=\varphi(n)$. The classes $au_1,\dots,au_k$ are still invertible, because they are products of two invertible classes. They are also all different from one another: if $au_i\equiv au_j$, multiplying by the inverse of $a$ we obtain $u_i\equiv u_j$. They are therefore $k$ distinct invertible classes, that is once again all the $u_1,\dots,u_k$, possibly in another order. Multiplying them all we obtain
$$a^k\,u_1u_2\cdots u_k\equiv u_1u_2\cdots u_k \pmod n.$$
The product $u_1\cdots u_k$ is invertible and can be cancelled: $a^k\equiv1$ is left.

Dalila tries with $n=10$, whose invertible classes are 1, 3, 7 and 9. Multiplied by 3 they become 3, 9, 21 and 27, that is 3, 9, 1 and 7 modulo 10: the same four classes in another order. The product $1\cdot3\cdot7\cdot9=189$ and the product $3\cdot9\cdot1\cdot7$ are equal, and the comparison with the product of the multiplied classes gives $3^4\equiv1$, that is $81\equiv1 \pmod{10}$.

Two consequences follow at once. If $n=p$ is prime, $\varphi(p)=p-1$ and we obtain Fermat’s little theorem. Moreover the smallest positive exponent $r$ with $a^r\equiv1$, called the order of $a$, divides every exponent of return: dividing $\varphi(n)=qr+s$ with $0\le s<r$, we find $a^s\equiv1$, and the minimality of $r$ imposes $s=0$.

Smeralda notes that the proof uses only four properties of the invertible classes with the product: the product of two of them is still invertible, the product is associative, there is a neutral element, the class 1, and every element has an inverse. A set with an operation that has these properties is called a group, and the same proof shows that in every finite commutative group with $k$ elements the $k$-th power of every element is the neutral one. Dalila asks whether the powers of a single class always reach all the others. Smeralda answers with the invertible classes modulo 8, that is 1, 3, 5 and 7: the squares of 3, 5 and 7 are all 1, and no class generates the other three on its own. The return to unity is guaranteed, while the structure of the group may be different from that of a clock.

## Second proof: RSA for every message {#rsa}

**Statement.** Let $p$ and $q$ be distinct primes, $n=pq$, and let $e$ and $d$ be positive integers with $ed\equiv1 \pmod{(p-1)(q-1)}$. Then $m^{ed}\equiv m \pmod n$ for every integer $m$.

**Proof.** We write $ed=1+t\,(p-1)(q-1)$ with $t\ge0$. If $m$ is coprime with $n$, Euler’s theorem gives at once $m^{ed}=m\cdot\bigl(m^{\varphi(n)}\bigr)^t\equiv m$. But among the messages there are also the multiples of $p$ and of $q$, and about them Euler is silent. We then argue separately modulo $p$ and modulo $q$. Modulo $p$: if $p$ divides $m$, both sides are congruent to zero, because $ed$ is positive; if $p$ does not divide $m$, Fermat’s little theorem gives $m^{p-1}\equiv1$, and since $ed-1$ is a multiple of $p-1$ we have once again $m^{ed}\equiv m$. The same argument holds modulo $q$. The difference $m^{ed}-m$ is therefore divisible by $p$ and by $q$, distinct primes, and so by their product $n$.

Smeralda checks the delicate case with the laboratory’s key, $n=187=11\cdot17$, $e=7$ and $d=23$. Message 11 has no inverse modulo 187. Its coordinates modulo 11 and modulo 17 are $(0;11)$. Modulo 11 the first coordinate stays zero; modulo 17 we have $11^2=121\equiv2$, $11^4\equiv4$ and $11^7\equiv4\cdot2\cdot11=88\equiv3$. The encrypted message has coordinates $(0;3)$, and is 88. Decrypting, modulo 17 the exponent 23 is reduced to 7 and $3^7=2187\equiv11$: the coordinates become $(0;11)$ again, and the message goes back to 11.

Dalila asks why the two primes have to be distinct. Smeralda answers with a counterexample. Modulo $9=3^2$ we have $\varphi(9)=6$, and the exponents $e=d=5$ satisfy $ed=25\equiv1 \pmod 6$. Message 3, however, gives $3^5=243\equiv0 \pmod 9$, and decrypting zero leaves zero: the message is lost. Knowing the remainder modulo 3 twice is the same as knowing that remainder only once, while the proof used two independent coordinates. The hypothesis of distinct primes is precisely the point on which the proof rests.

## Third proof: two shares are silent {#segreto}

**Statement.** Let $p$ be a prime, let $s$ be an element of $\mathbb F_p$ and let $a$ and $b$ be chosen in $\mathbb F_p$ uniformly and independently. Setting $P(x)=s+ax+bx^2$, for two distinct non-zero x-coordinates $u$ and $v$, the probability of observing two given values $P(u)=y_u$ and $P(v)=y_v$ is the same for every value of $s$.

**Proof.** With $s$ fixed, the two observations ask for
$$ua+u^2b=y_u-s,\qquad va+v^2b=y_v-s.$$
The determinant of the matrix of the coefficients is $uv^2-vu^2=uv\,(v-u)$, different from zero because $u$ and $v$ are distinct and non-zero and $\mathbb F_p$ is a field. The system therefore has exactly one solution $(a;b)$ for every $s$. Since every pair of coefficients has probability $1/p^2$, the probability of the two observations is $1/p^2$ whatever $s$ is.

Smeralda stresses that this conclusion is stronger than the mere existence of many solutions. The two shares leave the relative probabilities of the codes unchanged: even if someone knew in advance that certain codes are more probable than others, after reading the two shares they would know exactly as much as before. The proof uses the randomness of the construction and no hypothesis about the difficulty of a calculation.

## What remains {#bilancio}

Multiplying by an invertible element shuffles the invertible classes without repeating them, and this is enough for Euler’s theorem and for Fermat’s little theorem. The correctness of RSA holds for every message, including the multiples of $p$ or of $q$, because it is proved separately modulo each prime and put together again with the Chinese remainder theorem; the hypothesis of distinct primes is indispensable. Two shares of a secret divided with a polynomial of second degree leave one compatible polynomial for every secret, and the randomness of the coefficients makes the observations equally probable for every value.

## Check questions {#controllo}

::: esercizio The shuffling modulo 7 [base]
Multiply the invertible classes modulo 7 by 3 and check that the same classes are obtained. What does the proof say about $3^6$?
>>> soluzione
$3\cdot\{1,2,3,4,5,6\}=\{3,6,9,12,15,18\}\equiv\{3,6,2,5,1,4\}$: the same six classes. The proof gives $3^6\equiv1 \pmod 7$, and indeed $729=104\cdot7+1$.
:::

::: esercizio Message 17 [medio]
With $n=187$, $e=7$, $d=23$, message 17 has coordinates $(6;0)$. Follow the second proof coordinate by coordinate.
>>> soluzione
Modulo 17 the coordinate stays 0. Modulo 11: $6^7$ with $6^2\equiv3$, $6^4\equiv9$, $6^7\equiv9\cdot3\cdot6=162\equiv8$. Decrypting, $8^{23}\equiv8^3=512\equiv6$, because the exponent is reduced modulo 10. The coordinates become $(6;0)$ again: the encrypted message is 85 and the message goes back to 17.
:::

::: esercizio Three shares [avanzato]
Why does the third proof stop holding with three shares at distinct non-zero x-coordinates?
>>> soluzione
With three equations in the two unknowns $a$ and $b$, the system is compatible for only one value of $s$, because the three unknowns $s$, $a$ and $b$ are fixed by the three shares through an invertible Vandermonde matrix. Only the true secret explains all three shares, which therefore determine $s$.
:::
