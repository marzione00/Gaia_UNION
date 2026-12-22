---
id: m09
titolo: From Euclid to public keys
sottotitolo: How the ideas of this planet entered mathematics; the chain of divisions in the Elements, a riddle of remainders in a Chinese manual, Fermat’s letter and Euler’s proofs, Gauss’s symbol of congruence, the root of a negative number in Bombelli and Wessel’s plane, up to the public keys and the polynomial codes of the twentieth century
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: Euclid's algorithm; Chinese remainder theorem; Euler's theorem and Fermat's little theorem; congruences and residue classes; complex numbers and complex plane; RSA: correctness and limits; Reed–Solomon error-correcting codes
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”; Euclid, Elements, book VII; Sunzi suanjing, problem of the remainders 2, 3 and 2; letter from P. de Fermat to B. Frénicle de Bessy of 18 October 1640; L. Euler, proofs of 1736 and of 1763; C. F. Gauss, Disquisitiones arithmeticae (1801); R. Bombelli, L’Algebra (1572); C. Wessel, memoir presented in 1797 and published in 1799; J.-R. Argand, Essai (1806); R. Rivest, A. Shamir and L. Adleman (1977); A. Shamir, “How to share a secret”, Communications of the ACM 22 (1979); I. S. Reed and G. Solomon, “Polynomial codes over certain finite fields”, Journal of SIAM 8 (1960)
---
## The traces of an expedition {#campo}

Sixteen years ago nine people lived for some months in a camp of modules, at some distance from the place where the colony {{colonia}} stands today. They measured the soil, the water and the radiation, and chose the site of the colony. Of the camp only the shells of the modules survive, deformed and half buried by the dust. Smeralda Ricciotti takes the class to the Castrum primae expeditionis and proposes a comparison: ideas too had their first expeditions, and of some only a few written traces remain. Dalila Giacomazzi notes the dates, and for each date she asks which document it comes from.

## A chain of divisions {#euclide}

Euclid’s Elements, written in Greek around 300 BC, describe in the seventh book the procedure for finding the greatest common measure of two numbers: the smaller is repeatedly taken away from the larger, until the two numbers become equal or the subtraction stops. It is the algorithm that still bears his name, and it is one of the oldest calculation procedures still in use. Smeralda notes that Euclid uses it to decide whether two numbers are coprime, the same question that today serves for choosing the exponents of an RSA key.

## A riddle of remainders {#sunzi}

The Sunzi suanjing, a Chinese manual of arithmetic written between the third and the fifth century, contains a problem that has remained famous: there is a certain number of things, unknown; counted in threes 2 are left over, in fives 3 are left over, in sevens 2 are left over. How many are there? The manual gives the answer, 23, and also the method. For the remainder modulo 3 we take 70, which is 1 modulo 3 and a multiple of 5 and of 7; for the remainder modulo 5 we take 21; for the remainder modulo 7 we take 15. We calculate $2\cdot70+3\cdot21+2\cdot15=233$ and take away 210, twice $3\cdot5\cdot7$, as many times as possible: 23 is left.

Dalila recognises the selectors of RSA decryption through two remainders: each number is 1 for one modulus and 0 for the others. The result that the manual applies to this case is today called the Chinese remainder theorem.

## Powers, congruences and a symbol {#fermat}

On 18 October 1640 Pierre de Fermat wrote a letter to his friend Bernard Frénicle de Bessy with a statement about prime numbers, equivalent to the one that today is called Fermat’s little theorem. As often happened, Fermat did not send the proof. The first published proof was Leonhard Euler’s, in 1736, although an almost identical one is found in an unpublished manuscript by Gottfried Wilhelm Leibniz, some decades earlier. In 1763 Euler extended the result to composite moduli, with the theorem that bears his name.

It was Carl Friedrich Gauss who gave these ideas a systematic form, in the Disquisitiones arithmeticae of 1801. There he defined the congruence between two numbers with respect to a modulus and introduced the symbol $\equiv$, chosen, as he explained in a note, because of the great analogy between equality and congruence. In the same work the letter $\varphi$ also appears for the number of the numbers less than a modulus and coprime with it, the function that today bears Euler’s name. Smeralda observes that a well-chosen symbol makes it possible to handle congruences almost like equations, and Dalila adds that precisely that “almost” produced the mistakes of the register of the Excubitorium Toar.

## The root of a negative number {#bombelli}

The square roots of negative numbers appeared in the sixteenth century, in the formulas for equations of third degree. Rafael Bombelli, in his Algebra of 1572, studied the equation $x^3=15x+4$, which has the evident solution $x=4$. The formula published by Cardano some decades earlier, however, wrote the solution as a sum of two cube roots, of $2+\sqrt{-121}$ and of $2-\sqrt{-121}$. Bombelli gave rules for calculating with these quantities, which he called “più di meno” and “meno di meno” (plus of minus and minus of minus), and discovered that $(2+\sqrt{-1})^3=2+\sqrt{-121}$. Dalila checks it with modern notation: $(2+i)^2=3+4i$, and $(3+4i)(2+i)=2+11i$. The two cube roots are $2+i$ and $2-i$, and their sum is precisely 4.

For more than two centuries these numbers remained tools of calculation without an image. The Norwegian Caspar Wessel presented in 1797 a memoir, published in 1799, in which complex numbers became directed segments of the plane, with the product composing rotations. The memoir went almost unnoticed, and the same idea was proposed again by Jean-Robert Argand in a booklet of 1806 and then by Gauss in 1831.

Between the two stages comes Leonhard Euler. In the Introductio in analysin infinitorum of 1748 he published the relation between the exponential, the cosine and the sine that today bears his name, and with it complex numbers entered the calculations of analysis for good, even before they had a geometrical image. Dalila notes that the historical order is the reverse of the one followed in class at the Observatorium Mopa, where the rotations of the plane had come first and the formula afterwards.

## Public keys and polynomial codes {#novecento}

In 1977 Ron Rivest, Adi Shamir and Leonard Adleman, at the Massachusetts Institute of Technology, described the encryption method that bears their initials, RSA. In 1997 the British communications service made it known that one of its mathematicians, Clifford Cocks, had devised an equivalent system as early as 1973, which had been kept secret. Two years after RSA, in 1979, Shamir published in an article of a few pages the division of a secret with a polynomial, and George Blakley proposed in the same year a different method with the same purpose.

As early as 1960 Irving Reed and Gustave Solomon had published an article of five pages on the codes built with the values of a polynomial in a finite field. Their codes were used in 1977 for the transmissions of the Voyager probes, entered compact discs in 1982, and today protect QR codes too. Smeralda notes that the theory preceded its applications by almost twenty years.

## What remains {#bilancio}

Euclid’s algorithm is more than two thousand years old, the problem of remainders of the Sunzi suanjing more than fifteen centuries, Fermat’s little theorem a little less than four centuries; complex numbers were born of an equation of third degree and became points of the plane two centuries later. The cryptographic applications and the error-correcting codes are of the second half of the twentieth century, and use almost only much older ideas. Dalila closes her notebook with an observation: for many of these discoveries the date of the first idea and that of its publication differ, and the story of Cocks shows that they may differ by decades.

## Check questions {#controllo}

::: esercizio The method of the Sunzi suanjing [base]
With the same method, find the smallest number that divided by 3, 5 and 7 leaves remainders 1, 2 and 3.
>>> soluzione
$1\cdot70+2\cdot21+3\cdot15=157$, and $157-105=52$. Check: $52=17\cdot3+1=10\cdot5+2=7\cdot7+3$.
:::

::: esercizio Bombelli’s calculation [base]
Check that $x=4$ solves $x^3=15x+4$ and that $(2-i)^3=2-11i$.
>>> soluzione
$64=60+4$. Then $(2-i)^2=4-4i+i^2=3-4i$ and $(3-4i)(2-i)=6-3i-8i+4i^2=2-11i$.
:::

::: esercizio The selector of 7 [medio]
Why does the Sunzi suanjing use 15 for the remainder modulo 7?
>>> soluzione
15 is a multiple of 3 and of 5, and $15=2\cdot7+1$ is 1 modulo 7: it contributes only to the remainder modulo 7.
:::

::: esercizio Gauss’s symbol [base]
Write with Gauss’s symbol the three conditions of the problem of the Sunzi suanjing and check that 128 satisfies them.
>>> soluzione
$x\equiv2 \pmod 3$, $x\equiv3 \pmod 5$, $x\equiv2 \pmod 7$. Since $128=23+105$, it leaves the same remainders as 23: $128=42\cdot3+2=25\cdot5+3=18\cdot7+2$.
:::
