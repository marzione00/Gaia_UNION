---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from a day of the week worked out with remainders to an error-correcting code with two hundred and fifty-five symbols, by way of a modular inverse, an RSA key with a non-invertible message, the roots of a negative number, a divided secret and Chebyshev polynomials
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: congruences and residue classes; Euclid's algorithm; Bézout's identity and linear Diophantine equations; modular inverses and zero divisors; Euler's theorem and Fermat's little theorem; order of an element and groups; Chinese remainder theorem; powers by repeated squaring; RSA: correctness and limits; modulus, conjugate and division; nth roots and roots of unity; Chebyshev polynomials; Lagrange interpolation; secret sharing; Reed–Solomon error-correcting codes
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraph “Problemi e svolgimenti” and problems AV-P03.01–AV-P03.05; original problems written for this planet
---
## The data {#dati}

Some problems are set in the colony {{colonia}} and in the surrounding sites, with data reduced to the essentials. In the problems on remainders the numbers are integers; in the problems on finite fields all the operations are carried out modulo the prime indicated. The keys, the messages and the codes of the problems are invented for the exercises, and their numbers are deliberately small.

## How to check a result {#verifica}

A congruence is checked by substituting the solution and working out the remainder. A modular inverse is checked by multiplying and making sure that the product leaves remainder 1. An RSA decryption is checked by two roads, directly and through the remainders modulo the two primes. A product of complex numbers is checked with the moduli, which are multiplied. An interpolating polynomial is checked by calculating it at the given x-coordinates. A result about an error-correcting code is checked with the minimum distance between valid words.

## Basic level {#base}

::: esercizio The day of the delivery [base]
In the colony’s calendar the days of the week are numbered from 0 to 6. A delivery leaves on day 2 and arrives 250 days later. On which day of the week does it arrive?
>>> soluzione
$2+250=252=36\cdot7$, so $252\equiv0 \pmod 7$: it arrives on day 0. By the other road, $250=35\cdot7+5$, and $2+5=7\equiv0$.
:::

::: esercizio Euclid and Bézout [base]
Work out the greatest common divisor of 84 and 30 and write it as an integer combination of the two numbers.
>>> soluzione
$84=2\cdot30+24$, $30=1\cdot24+6$, $24=4\cdot6$: the greatest common divisor is 6. Climbing back up, $6=30-24=30-(84-2\cdot30)=3\cdot30-84$. Check: $90-84=6$.
:::

::: esercizio A division between complex numbers [base]
Work out $\dfrac{1+2i}{1-i}$ and check the result with the moduli.
>>> soluzione
We multiply by the conjugate of the denominator: $\frac{(1+2i)(1+i)}{2}=\frac{1+3i+2i^2}{2}=\frac{-1+3i}2$. The modulus of the result is $\sqrt{10}/2$, equal to the ratio $\sqrt5/\sqrt2$.
:::

::: esercizio An inverse modulo 12 [base]
Find the inverse of 5 modulo 12 and solve $5x\equiv7 \pmod{12}$. Why does 4 have no inverse modulo 12?
>>> soluzione
$5\cdot5=25\equiv1$, so the inverse is 5, and $x\equiv35\equiv11$; check: $55=4\cdot12+7$. The class 4 has the factor 4 in common with 12, and $4\cdot3\equiv0$: it is a zero divisor.
:::

::: esercizio A parabola through three points [base]
Find the polynomial of degree at most 2 that passes through $(-1;2)$, $(0;1)$ and $(1;2)$.
>>> soluzione
The Lagrange polynomials are $L_{-1}=\tfrac12x(x-1)$, $L_0=1-x^2$, $L_1=\tfrac12x(x+1)$. The sum is $2L_{-1}+L_0+2L_1=x^2-x+1-x^2+x^2+x=x^2+1$. Check: it is 2, 1 and 2 at the three x-coordinates.
:::

## Intermediate level {#medio}

::: esercizio A congruence and an integer line [medio]
Solve $14x\equiv21 \pmod{35}$ and describe all the integer solutions of $14x+35y=21$.
>>> soluzione
$\gcd(14,35)=7$ divides 21. Dividing coefficients and modulus by 7: $2x\equiv3 \pmod 5$, so $x\equiv4 \pmod 5$, and modulo 35 the solutions are 4, 9, 14, 19, 24, 29 and 34. The integer equation becomes $2x+5y=3$, with the solution $(4;-1)$ and all the others $(4+5t;-1-2t)$, with $t$ an integer.
:::

::: esercizio Two remainders [medio]
Find the number between 0 and 35 that leaves remainder 1 when divided by 4 and remainder 2 when divided by 9.
>>> soluzione
The numbers between 0 and 35 with remainder 2 when divided by 9 are 2, 11, 20 and 29; only 29 leaves remainder 1 when divided by 4. Since 4 and 9 are coprime, the solution is unique modulo 36.
:::

::: esercizio A power by squaring [medio]
Work out $3^{13}$ modulo 23 by repeated squaring and check it with Fermat’s little theorem.
>>> soluzione
$13=8+4+1$. $3^2=9$, $3^4=81\equiv12$, $3^8\equiv144\equiv6$. Then $3^{13}\equiv6\cdot12\cdot3=216\equiv9$. Check: $3^{22}\equiv1$, so $3^{13}\cdot3^9\equiv1$; with $3^9=3^8\cdot3\equiv18$ we find $9\cdot18=162=7\cdot23+1$.
:::

::: esercizio Four roots of a negative number [medio]
Find the solutions of $z^4=-16$, check one of them and describe the effect of multiplication by $i$ on the set of the solutions.
>>> soluzione
$-16=16\,e^{i\pi}$, so $z_k=2\,e^{i(\pi/4+k\pi/2)}$ with $k=0,1,2,3$: the numbers $\pm\sqrt2\pm i\sqrt2$. For example $(\sqrt2+i\sqrt2)^2=2+4i-2=4i$, and $(4i)^2=-16$. Multiplying by $i$ adds a quarter turn and takes every vertex of the square to the next.
:::

::: esercizio Another compatible secret [medio]
In the scheme on $\mathbb F_{17}$ with threshold 3 the shares $(1;10)$ and $(2;2)$ are known. Find the polynomial compatible with the secret 9 and the probability of the two shares when the secret is fixed.
>>> soluzione
We need $a+b=1$ and $2a+4b=2-9=-7\equiv10$. Subtracting twice the first: $2b=8$, $b=4$, $a=-3\equiv14$. The polynomial $9+14x+4x^2$ is $27\equiv10$ at 1 and $9+28+16=53\equiv2$ at 2. For every secret only one of the $17^2=289$ equally probable pairs of coefficients produces the two shares: the probability is $1/289$ whatever the secret is.
:::

## Advanced level {#avanzato}

::: esercizio RSA with a non-invertible message [avanzato]
With $p=5$, $q=11$ and $e=3$, build a private exponent, encrypt $m=5$ and decrypt through the two remainders. What does the greatest common divisor of the encrypted message and the modulus reveal?
>>> soluzione
$n=55$, $\varphi(n)=40$, and from $3\cdot27-2\cdot40=1$ we choose $d=27$. The encrypted message is $5^3=125\equiv15$. Modulo 5 the encrypted message and its powers stay 0; modulo 11, $15\equiv4$ and $4^{27}\equiv4^7$, because the exponent is reduced modulo 10; $4^2\equiv5$, $4^4\equiv3$, $4^7\equiv3\cdot5\cdot4=60\equiv5$. The only number between 0 and 54 with remainders 0 and 5 is 5: the decryption is correct. But $\gcd(15,55)=5$ reveals a factor of the modulus, and with it the private key.
:::

::: esercizio Two indistinguishable errors [avanzato]
For the code that evaluates polynomials of degree at most 2 at 1, 2, 3, 4, 5 on $\mathbb F_{17}$, compare the words of $P(x)=0$ and of $Q(x)=(x-1)(x-2)$, and find a received word at distance at most 2 from both.
>>> soluzione
The words are $(0,0,0,0,0)$ and $(0,0,2,6,12)$, different in three positions. The word $(0,0,2,6,0)$ is at distance 2 from the first and 1 from the second. If two errors were admitted, both would be compatible; with the guarantee of a single error, only the second is at distance at most 1, and the correction stays unambiguous.
:::

::: esercizio Orders modulo 13 [avanzato]
Find the order of 2 and that of 3 modulo 13, and explain why both divide 12.
>>> soluzione
For 2: $2^4=16\equiv3$, $2^6=64\equiv12$, both different from 1, and $2^{12}\equiv1$; the divisors of 12 less than 12 are 1, 2, 3, 4 and 6, and none works, so the order is 12. For 3: $3^3=27\equiv1$, order 3. The order divides every exponent of return, and by Fermat $a^{12}\equiv1$.
:::

::: esercizio The fifth Chebyshev polynomial [avanzato]
Work out $T_5$ and prove by induction that, for $n\ge1$, $T_n$ has degree $n$ and leading coefficient $2^{n-1}$.
>>> soluzione
$T_5=2x\,T_4-T_3=2x(8x^4-8x^2+1)-(4x^3-3x)=16x^5-20x^3+5x$. For $n=1$ and $n=2$ the property holds: $T_1=x$, $T_2=2x^2-1$. If it holds for $n$ and $n-1$, the term $2x\,T_n$ has degree $n+1$ and coefficient $2\cdot2^{n-1}=2^n$, while $T_{n-1}$ has lower degree and does not change it.
:::

::: esercizio A long code [avanzato]
A Reed–Solomon code transmits 255 symbols that represent 223 symbols of message. How many errors does it correct? With 10 symbols lost in known positions, how many errors does it still correct?
>>> soluzione
The minimum distance is $255-223+1=33$, and without losses it corrects up to 16 errors, because $2\cdot16=32<33$. With $s=10$ losses we need $2t+10<33$, that is $t\le11$.
:::
