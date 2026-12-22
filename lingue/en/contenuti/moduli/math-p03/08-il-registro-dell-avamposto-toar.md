---
id: m08
titolo: The register of the Excubitorium Toar
sottotitolo: Six mistakes found in the calculation register of an abandoned outpost; a congruence divided without changing the modulus, a cancellation modulo a composite number, a Fermat test taken for a certification, the forgotten sign of i squared, two lost roots and blocks too large for the modulus
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: modular inverses and zero divisors; Bézout's identity and linear Diophantine equations; Euler's theorem and Fermat's little theorem; complex numbers and complex plane; nth roots and roots of unity; RSA: correctness and limits
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Divisori dello zero e perdita della cancellazione”, “Una congruenza lineare con più soluzioni”, “Un ritorno delle potenze non certifica la primalità”, “Un numero con due coordinate”, “Potenze, radici e poligoni regolari” and “Dalle lettere agli interi: una convenzione da conservare”; the register of the outpost is invented
---
## A register left under the dust {#registro}

The Excubitorium Toar was left thirteen years ago. Under the ground of the site there was a layer of ice, the only water reserve of the place, and when it ran out the water would have had to come every time from the colony {{colonia}}, at a cost that nobody could bear. The instruments have stayed where they were, under a layer of regolith dust. Remigio Castagnoli recovered the outpost’s computer and found in it a register of calculations, written by the staff in the last years of activity. Smeralda Ricciotti has chosen six of them, each with a mistake, and sets them to the class. The task is to find the mistake, correct it and say which rule would have avoided it.

## First calculation: a congruence divided by half {#divisione}

To synchronise two instruments, the register solves $6x\equiv9 \pmod{15}$. It divides both sides by 3 and writes $2x\equiv3 \pmod{15}$; then, since the inverse of 2 modulo 15 is 8, it finds $x\equiv24\equiv9$, and declares that 9 is the only solution.

Dalila Giacomazzi checks with 4: $6\cdot4=24$, which leaves remainder 9 when divided by 15. 4 too is a solution, and the register lost it. The mistake is having divided the coefficients by 3 while leaving the modulus as it was. The equation $6x\equiv9 \pmod{15}$ means $6x+15y=9$ for some integer $y$, and dividing everything by 3 we obtain $2x+5y=3$, that is $2x\equiv3 \pmod 5$. The inverse of 2 modulo 5 is 3, so $x\equiv9\equiv4 \pmod 5$, and modulo 15 the solutions are three: 4, 9 and 14. In general, if $g=\gcd(a,n)$ divides $b$, the congruence $ax\equiv b \pmod n$ has exactly $g$ solutions modulo $n$, and dividing by $g$ requires dividing the modulus too.

## Second calculation: a forbidden cancellation {#cancellazione}

The register compares two readings of a counter that works modulo 6. From $4x\equiv4y \pmod 6$ it concludes that $x\equiv y$, cancelling the 4. But with $x=1$ and $y=4$ we have $4\equiv16 \pmod 6$, and the two classes $[1]$ and $[4]$ are different. Cancellation requires the factor cancelled to have an inverse, while 4 and 6 have the factor 2 in common, and modulo 6 multiplication by 4 gathers the classes in pairs and loses information. From the equality we can deduce only that $x\equiv y \pmod 3$, that is modulo 6 divided by the greatest common divisor of 4 and 6.

## Third calculation: a prime that was not prime {#fermat}

For an experimental key the register looks for a prime close to 340. It tries the number 341 with the Fermat test in base 2: it calculates $2^{340}$ modulo 341, finds 1, and notes “341 is prime”. Smeralda invites the class to divide 341 by 11: the result is exactly 31.

The register’s calculation is right, because $2^{10}=1024=3\cdot341+1$ and therefore $2^{340}=\bigl(2^{10}\bigr)^{34}\equiv1$. The mistake is one of logic. Fermat’s little theorem states that, if $p$ is prime, then $a^{p-1}\equiv1$; the register used the implication backwards. The test can prove that a number is composite, when it fails, and its success remains a clue. To certify a prime stronger procedures are needed.

## Fourth calculation: the square of i {#segno}

To rotate the coordinates of an image, the register multiplies $(2+i)(1-3i)$ and writes $2-6i+i-3=-1-5i$. Dalila finds the point at once: the term $i\cdot(-3i)$ is $-3i^2=+3$, because $i^2=-1$. The correct product is $5-5i$. A quick check uses the moduli, which are multiplied: $|2+i|\cdot|1-3i|=\sqrt5\cdot\sqrt{10}=\sqrt{50}$. The right result has modulus $\sqrt{25+25}=\sqrt{50}$, the register’s $\sqrt{1+25}=\sqrt{26}$, and the check would have unmasked it.

## Fifth calculation: lost roots {#radici}

To arrange three aerials on a circle with a radius of 2 m, the register solves $z^3=8$ and finds only $z=2$, used to real equations, in which the cube root of 8 is unique. Among the complex numbers the equation has three solutions, with modulus 2 and angles 0°, 120° and 240°: $2$, $-1+i\sqrt3$ and $-1-i\sqrt3$. The three aerials go at the vertices of an equilateral triangle, and the outpost had mounted the other two by eye. An equation of degree $n$ has $n$ solutions among the complex numbers, counted with their multiplicity, and those of $z^n=w$ form a regular polygon.

## Sixth calculation: blocks that are too large {#blocchi}

The last calculation tries an RSA encryption with the modulus $n=187$. The register encodes the twenty-six letters in pairs with $m=26a+b$, and reduces the largest blocks modulo 187 before encrypting them. The largest block is $26\cdot25+25=675$. Reduced modulo 187 it becomes $675-3\cdot187=114$, the same number as another block, the pair $(4;10)$. After the reduction, two different messages have the same representation, and decryption, however correct, gives back a single number. The information was erased even before encrypting. The encoding must be injective: every admissible block must correspond to a different number less than $n$, by choosing shorter blocks or a larger modulus.

## Where the errors come from {#origine}

Smeralda groups the six mistakes. The first and the second treat a congruence as an equality between numbers, forgetting that dividing requires an inverse. The third inverts an implication. The fourth applies the rules of the real numbers to the letter $i$. The fifth looks for the solutions in the wrong set. The sixth confuses the correctness of a transformation with the reversibility of the encoding that precedes it. Dalila observes that five mistakes out of six arise from having forgotten in which set of numbers one was working.

Smeralda asks the class to turn the mistakes into habits of checking. Dalila proposes three of them. Before dividing a congruence, work out the greatest common divisor of the coefficient and the modulus, and if it is different from 1 divide the modulus too. After every calculation with complex numbers compare the moduli, which are multiplied in the product. Before encrypting, check that the largest block of the encoding is less than the modulus. Remigio Castagnoli adds a fourth habit, valid for all the outpost’s calculations: every result that serves for a decision should be obtained by two roads, and a disagreement stops the work until its cause is found. In the register of Toar every calculation bore a single signature and no check.

## Check questions {#controllo}

::: esercizio Another congruence [base]
Solve $4x\equiv6 \pmod{10}$, giving all the solutions modulo 10.
>>> soluzione
$\gcd(4,10)=2$ divides 6. Dividing everything by 2: $2x\equiv3 \pmod 5$, so $x\equiv3\cdot3=9\equiv4 \pmod 5$. Modulo 10 the solutions are 4 and 9: $16\equiv6$ and $36\equiv6$.
:::

::: esercizio A check with the moduli [base]
A student writes $(1+2i)(3-i)=1+5i$. Use the moduli to decide whether the result can be right.
>>> soluzione
$|1+2i|\cdot|3-i|=\sqrt5\cdot\sqrt{10}=\sqrt{50}$, while $|1+5i|=\sqrt{26}$: the result is wrong. The correct product is $3-i+6i-2i^2=5+5i$, with modulus $\sqrt{50}$.
:::

::: esercizio Another false prime [medio]
Check that $2^{560}\equiv1 \pmod{561}$, knowing that $561=3\cdot11\cdot17$ and that $2^2\equiv1 \pmod 3$, $2^{10}\equiv1 \pmod{11}$, $2^{16}\equiv1 \pmod{17}$.
>>> soluzione
560 is a multiple of 2, of 10 and of 16, so $2^{560}\equiv1$ modulo 3, 11 and 17. The three primes are distinct, and $2^{560}-1$ is divisible by their product 561. And yet 561 is composite.
:::

::: esercizio The fifth mistake modulo 7 [medio]
A register solves $x^2\equiv2 \pmod 7$ and finds only $x\equiv3$. Find all the solutions and explain which rule was forgotten.
>>> soluzione
$3^2=9\equiv2$ and $4^2=16\equiv2$: the solutions are 3 and 4, that is $3$ and $-3$. As among the real numbers, if $x$ is a solution so is $-x$, and modulo a prime an equation of second degree has at most two solutions.
:::
