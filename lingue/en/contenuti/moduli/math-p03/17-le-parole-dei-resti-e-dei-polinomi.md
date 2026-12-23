---
id: m17
titolo: The words of remainders and polynomials
sottotitolo: A reasoned glossary of the terms met in the modules of the planet, from congruences to error-correcting codes, with the definition of each term, an example taken from the modules and the most frequent misunderstanding
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: congruences and residue classes; operations modulo n; Euclid's algorithm; Bézout's identity and linear Diophantine equations; modular inverses and zero divisors; Euler's theorem and Fermat's little theorem; order of an element and groups; Chinese remainder theorem; powers by repeated squaring; RSA: correctness and limits; complex numbers and complex plane; modulus, conjugate and division; polar form and product as rotation; complex exponential and Euler's formula; nth roots and roots of unity; Chebyshev polynomials; GCD of polynomials and finite fields; Lagrange interpolation; secret sharing; Reed–Solomon error-correcting codes
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs from “Numeri diversi che lasciano lo stesso resto” to “Perdite note, alterazioni e ipotesi della garanzia”
---
At the end of the path Dalila Giacomazzi had filled a notebook with terms, and beside each one she had written two examples obtained by different roads, because this was her habit. Smeralda Ricciotti helped her turn it into thirty entries for the school of the colony {{colonia}}. For every term the entry offers a definition, an example taken from the places of the path and, where it is useful, the mistake most often made.

## How the entries are ordered {#ordine}

The entries follow the order of the path. The first group concerns remainders and the greatest common divisor, the second inverses and the powers that return, the third the keys and the checks built with remainders. The fourth group gathers the words of the complex plane, the fifth those of the polynomials used to protect and reconstruct information. Within each group the entries go from the more general notions to the more specific ones.

## Remainders and greatest common divisor {#resti}

**Congruence.** Two integers are congruent modulo $n$ when $n$ divides their difference, that is when they leave the same remainder divided by $n$. The end of the night shift, $23+5=28\equiv4 \pmod{24}$, is a congruence; the notation states an equality between remainders, and 28 and 4 remain different integers.

**Class of remainders.** The set of all the integers congruent to a given integer modulo $n$. The class of 3 modulo 7 contains 3, 10, 38 and also $-4$. There are $n$ classes modulo $n$, and each contains infinitely many integers.

**Ring.** A set with a sum and a product that have the usual properties of the integers: associativity, commutativity, zero, opposites, unity and distributivity. The classes modulo $n$ form a ring, indicated by $\mathbb Z/n\mathbb Z$, in which, however, division is not always possible.

**Euclid’s algorithm.** The procedure that replaces the pair $(a;b)$ with $(b;r)$, where $r$ is the remainder of $a$ divided by $b$, until the remainder becomes zero; the last non-zero remainder is the greatest common divisor. The tiles of the radio module, 20 cm, came out of $260$ and $100$ in four divisions.

**Bézout’s identity.** The writing of the greatest common divisor $g$ of $a$ and $b$ as $ua+vb$ with $u$ and $v$ integers, obtained by climbing back up Euclid’s algorithm. From 160 and 7 we get $1=23\cdot7-160$. One of the two coefficients is usually negative.

**Linear Diophantine equation.** An equation $ax+by=c$ whose integer solutions are sought. It has some exactly when the greatest common divisor of $a$ and $b$ divides $c$, and then the solutions form a sequence of equally spaced points on a line. The 21 kg load of the Fodina Oraver allowed only one solution with a positive or zero number of crates.

## Inverses and powers {#potenze}

**Modular inverse.** A class $[u]$ such that $au\equiv1 \pmod n$. It exists exactly when $a$ and $n$ are coprime, and it is found with Bézout. The inverse of 7 modulo 160 is 23; the frequent misunderstanding is writing it as the fraction $1/7$.

**Zero divisor.** A class different from zero which, multiplied by another class different from zero, gives zero, like $[2]\cdot[3]=[0]$ modulo 6. With a zero divisor cancellation fails, as was shown by the counter in the register of the Excubitorium Toar.

**Field.** A ring in which every element different from zero has an inverse. The rationals, the reals, the complex numbers, the classes modulo a prime and the field of four elements built with $x^2+x+1$ are fields. In fields interpolation and determinants can be used.

**Euler’s function.** The number $\varphi(n)$ of the invertible classes modulo $n$. It is $p-1$ for a prime and $(p-1)(q-1)$ for the product of two distinct primes: $\varphi(187)=160$. For an RSA modulus, knowing it is equivalent to knowing the factorisation.

**Order.** The smallest positive exponent $r$ with $a^r\equiv1$. It divides every exponent of return, and so $\varphi(n)$: modulo 10 the order of 3 is 4, that of 9 is 2. Euler’s theorem guarantees a common exponent of return, which may exceed the order.

**Chinese remainder theorem.** If $r$ and $s$ are coprime, every pair of remainders modulo $r$ and modulo $s$ corresponds to only one class modulo $rs$. With the drums of 3 and 5 sectors of the screen, the pair $(2,3)$ identified crate 8. With moduli that have a common factor some pairs are missing.

## Keys and checks {#chiavi}

**Power by repeated squaring.** The calculation of $a^k$ modulo $n$ that writes $k$ in base 2, squares repeatedly and multiplies the chosen powers, reducing after every step. For $42^7$ two squarings and two products were enough, and the integer was never written.

**Public key.** In RSA, the pair $(n;e)$ with which anyone can encrypt: for the laboratory of the Excubitorium Dumar it was $(187;7)$. Publishing it is safe as long as nobody can factorise $n$.

**Private exponent.** The inverse $d$ of the public exponent modulo $(p-1)(q-1)$, with which the recipient decrypts: $d=23$ in the laboratory. It is looked for modulo $\varphi(n)$, and the message is handled modulo $n$; swapping the two moduli is a frequent mistake.

**Reversible encoding.** The convention that turns symbols into numbers less than the modulus, so that different blocks give different numbers. Blocks of two decimal digits stay below 187; blocks of two letters out of twenty-six reach 675 and are confused after the reduction.

**Deterministic encryption.** A method in which the same message always gives the same encrypted one. Elementary RSA is deterministic, and this is why the encrypted forms of “yes” and “no” are recognised without decrypting. The schemes used in practice add a random part.

**Check digit.** A symbol added to a code to reveal copying errors. With weights from 10 to 1 and modulo 11, as in the labels of the Fodina Casol, it reveals every wrong digit and every swap of two digits; modulo 10 some errors escape.

## The complex plane {#complessi}

**Complex number.** An expression $a+ib$ with $a$ and $b$ real and $i^2=-1$, represented by the point $(a;b)$ of the plane. The stars of the archive of the Observatorium Mopa became complex numbers. In the product, the term with $i^2$ changes sign.

**Modulus.** The distance $|z|=\sqrt{a^2+b^2}$ of the point from the origin. The modulus of a product is the product of the moduli, and this offers a quick check on calculations. Among the complex numbers there is no order compatible with the operations, and moduli are compared.

**Conjugate.** The number $\bar z=a-ib$, the reflection of $z$ in the real axis. The product $z\bar z=|z|^2$ makes division possible: $1/(2+i)=(2-i)/5$. Reflection inverts orientation, and no multiplication produces it.

**Polar form.** The writing $z=r(\cos\theta+i\sin\theta)$, with $r$ the modulus and $\theta$ the angle. In the product the moduli are multiplied and the angles are added: multiplying by $1+i$ rotates by 45° and stretches by $\sqrt2$, like the new camera with respect to the archive.

**Euler’s formula.** The equality $e^{i\theta}=\cos\theta+i\sin\theta$, consistent with the rule $e^{z+w}=e^ze^w$. With $\theta=\pi$ it gives $e^{i\pi}=-1$, half a turn. The complex exponential repeats its values every $2\pi i$, and the complex logarithm has infinitely many values.

**Roots of unity.** The $n$ solutions of $z^n=1$, powers of $\zeta=e^{2\pi i/n}$, at the vertices of a regular polygon. Their sum is zero for $n\ge2$. The symmetries of a crystal lattice are only those of order 1, 2, 3, 4 and 6.

## Polynomials and information {#polinomi}

**Irreducible polynomial.** A polynomial without factors of lower positive degree. Reducing modulo an irreducible polynomial produces a field, as with $x^2+x+1$ with coefficients modulo 2; reducing modulo a polynomial that factorises produces zero divisors.

**Lagrange interpolation.** The construction of the only polynomial of degree at most $d$ that takes given values at $d+1$ distinct x-coordinates, as a sum of the values times polynomials that are 1 at one x-coordinate and 0 at the others. It holds in every field. Outside the given points the polynomial chosen is a hypothesis.

**Chebyshev polynomials.** The polynomials $T_n$ with $T_n(\cos\theta)=\cos(n\theta)$, defined by $T_{n+1}=2xT_n-T_{n-1}$. Their zeros, cosines of equally spaced angles, are good interpolation nodes: on the benches of the Domus vitreae Isto II they reduced the error eight times.

**Threshold sharing.** The division of a secret into $n$ shares, values of a random polynomial with constant term equal to the secret, so that $k$ shares reconstruct it and $k-1$ give no information. The code of the Fodina Elto was divided among seven custodians with threshold 4.

**Hamming distance.** The number of positions in which two words of the same length differ. A code with minimum distance $d$ between valid words corrects up to $\lfloor(d-1)/2\rfloor$ errors in unknown positions, and recovers up to $d-1$ symbols lost in known positions.

**Reed–Solomon code.** A code that transmits the values of a polynomial of degree less than $k$ at $n$ x-coordinates of a finite field, with minimum distance $n-k+1$. The packet of the Bolis Ridu, with seven values of a polynomial of degree 2, could correct two errors. Beyond the threshold the correction may choose the wrong word.

## To check the entries {#verifica}

::: esercizio Two entries compared [base]
Explain with an example the difference between a zero divisor and a class without an inverse.
>>> soluzione
Modulo 6 the class $[2]$ has no inverse and is also a zero divisor, because $[2]\cdot[3]=[0]$. Modulo $n$ the two properties coincide for the classes different from zero: a non-zero class has no inverse exactly when it has a common factor with $n$, and then multiplied by $n$ divided by that factor it gives zero.
:::

::: esercizio Which entry explains [base]
A listener recognises the outpost’s answer without knowing the private key. Which entries of the glossary help us understand why this happens?
>>> soluzione
“Deterministic encryption”, because the same message always gives the same encrypted one, and “Public key”, because anyone can work out the encrypted forms of the few possible messages and compare them.
:::
