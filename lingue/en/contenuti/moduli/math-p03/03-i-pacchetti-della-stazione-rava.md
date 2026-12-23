---
id: m03
titolo: The packets of the Rava Station
sottotitolo: An advanced chapter on polynomials as tools for information, starting from the data and the access code of an automatic station; Euclid’s algorithm among polynomials, a field with four elements, Lagrange interpolation, what a finite number of samples leaves undetermined, a secret divided among five people and a code that corrects one altered value
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: GCD of polynomials and finite fields; Lagrange interpolation; secret sharing; Reed–Solomon error-correcting codes; modular inverses and zero divisors
fonti: Matematica di base, course book, advanced topic P03 “Complessi, aritmetica e polinomi”, paragraphs “Lo stesso algoritmo dentro i polinomi”, “Dai valori osservati a una legge”, “Dai valori di un polinomio ai suoi coefficienti”, “Dati finiti e famiglie indistinguibili sui campioni”, “L’interpolazione sopravvive in un campo finito”, “Un segreto recuperabile da tre persone”, “Dimostrare che due parti non rivelano il segreto”, “La stessa ridondanza può correggere un errore” and “Perdite note, alterazioni e ipotesi della garanzia”; the station and its technicians are invented
---
## A station that works on its own {#stazione}

The Statio tempestatum Rava is automatic. The technicians of the colony {{colonia}} reach it once a month, and for the rest of the time the station records and transmits. Its measurements tell of a planet almost without an atmosphere: a surface pressure of {{pBar|3}} bar and a mean temperature of {{Tc|0}} degrees, very close to the one the ground would reach by exchanging only radiation with space. Remigio Castagnoli, who looks after the transmission of the data, brings two of the station’s problems to Smeralda Ricciotti’s class.

The first concerns the instrument cabinet, locked by a numerical code. Five technicians take turns in the visits, and the council of the colony wants any three of them, together, to be able to open the cabinet, while two alone, even in agreement, must stay completely in the dark about the code. The second concerns the packets of data that the station sends to the colony: the radio link sometimes suffers interference, and a few values arrive altered without its being known which. Smeralda announces that both problems are solved with polynomials, provided that the set from which the coefficients are taken is well chosen.

## Euclid among the polynomials {#euclide}

Among integers Euclid’s algorithm reduces the size of the remainder; among polynomials with coefficients in a field it reduces the degree. If $P=DQ+R$, the common divisors of $P$ and $D$ coincide with those of $D$ and $R$, because the multiple $DQ$ can always be subtracted. With $P=x^3-1$ and $D=x^2-1$ the first division gives
$$x^3-1=x\,(x^2-1)+(x-1),$$
and then $x^2-1=(x+1)(x-1)$, with zero remainder. The greatest common divisor, chosen with leading coefficient 1, is $x-1$, and the first equality already supplies a Bézout relation: $x-1=P-x\,D$. If two polynomials are coprime, climbing back up gives $UP+VD=1$, with $U$ and $V$ polynomials, and $U$ acts as the inverse of $P$ when we calculate modulo $D$, exactly as happened modulo an integer.

Dalila Giacomazzi asks for an example of a field different from those already known. Smeralda takes the polynomials with coefficients in $\mathbb F_2$, the classes modulo 2, and reduces them modulo $h=x^2+x+1$. The possible remainders have degree less than 2: $0$, $1$, $x$ and $x+1$. Modulo 2 subtracting is the same as adding, so from $x^2+x+1\equiv0$ it follows that $x^2\equiv x+1$. Then $x\,(x+1)=x^2+x\equiv1$: the two classes are inverses of each other. And $(x+1)^2=x^2+2x+1=x^2+1\equiv x$, because $2x$ is zero. Every non-zero class has an inverse, and we obtain a field with four elements. The powers of $x$ run through $1$, $x$, $x+1$ and return to 1. In general, reducing modulo an irreducible polynomial, that is one without factors of lower positive degree, produces a field; reducing modulo a polynomial that factorises produces zero divisors, like reducing modulo a composite number.

## From three values to a law {#lagrange}

Remigio shows three values recorded by the station at three instants, coded as 0, 1 and 2: the numbers 1, 2 and 7. Is there a polynomial of degree at most 2 that passes through the three points? We could write $p(x)=ax^2+bx+c$ and solve a system. Smeralda prefers a construction that works for any number of points. For each x-coordinate she looks for a polynomial that is 1 at that x-coordinate and 0 at the others:
$$L_0=\frac{(x-1)(x-2)}{2},\qquad L_1=-x\,(x-2),\qquad L_2=\frac{x\,(x-1)}{2}.$$
Each is a product of factors that vanish at the other x-coordinates, divided by the value that this product takes at its own. The combination $L_0+2L_1+7L_2$ is 1 at 0, 2 at 1 and 7 at 2; expanding we obtain $2x^2-x+1$. Dalila checks: $p(0)=1$, $p(1)=2-1+1=2$, $p(2)=8-2+1=7$. It is Lagrange’s interpolation formula: with $d+1$ distinct x-coordinates and the respective values, the sum of the values multiplied by the polynomials $L_j$ gives a polynomial of degree at most $d$ that takes them all.

The polynomial is unique. If two polynomials of degree at most $d$ coincided at $d+1$ distinct x-coordinates, their difference, of degree at most $d$, would have $d+1$ roots. Each root produces a factor of first degree, and degrees add up: a non-zero polynomial of degree at most $d$ has at most $d$ roots. The difference is therefore the zero polynomial.

## What the samples leave open {#famiglie}

Dalila asks what the quantity will be at instant 3. Smeralda answers with a question: what is the value at instant 3 of the polynomial
$$p_t(x)=2x^2-x+1+t\,x\,(x-1)(x-2)?$$
The term added vanishes at 0, 1 and 2, so $p_t$ reproduces the three data for every value of $t$; at 3, instead, it is $16+6t$, and it can take any value. All the polynomials that reproduce the data have this form, with any polynomial in place of $t$, because their difference from $p$ vanishes at the three x-coordinates and is divisible by $x(x-1)(x-2)$. The limit on the degree chooses a single representative of the family, but it is an extra hypothesis with respect to the data. Remigio adds that for the station’s measurements, affected by errors, models that pass close to the points without going through them all are usually preferred, and that a prediction far from the observed interval depends almost entirely on these choices.

## A polynomial in a finite field {#finito}

Lagrange’s construction uses sums, products and inverses of differences other than zero, and does without any order of the numbers and any distance. It therefore works also in the field $\mathbb F_{17}$ of the classes modulo 17. Smeralda takes $P(x)=5+3x+2x^2$ and works out its values at the x-coordinates from 1 to 5, reducing modulo 17: $P(1)=10$, $P(2)=19\equiv2$, $P(3)=32\equiv15$, $P(4)=49\equiv15$, $P(5)=70\equiv2$. Equal values at different x-coordinates are allowed: Lagrange requires distinct x-coordinates, while the values may be repeated.

With only the points of x-coordinate 1, 2 and 4, the value at zero is reconstructed without calculating the other coefficients:
$$P(0)=10\cdot\frac{(-2)(-4)}{(1-2)(1-4)}+2\cdot\frac{(-1)(-4)}{(2-1)(2-4)}+15\cdot\frac{(-1)(-2)}{(4-1)(4-2)}.$$
The three fractions are $8/3$, $-2$ and $1/3$. Modulo 17 the inverse of 3 is 6, because $18\equiv1$, and the three weights become 14, 15 and 6. The result is $140+30+90=260=15\cdot17+5$, that is 5: the constant term of $P$.

## A code for five technicians {#segreto}

Now Smeralda solves the problem of the cabinet with the construction proposed by Adi Shamir in 1979. Let $s$ be the code, an element of $\mathbb F_{17}$ in this small example. Two coefficients $a$ and $b$ are chosen at random, independently of each other and of the code, and we form $P(x)=s+ax+bx^2$. Technician number $j$, for $j$ from 1 to 5, receives the pair $(j;P(j))$. With $s=5$, $a=3$ and $b=2$ the shares are those just calculated: $(1;10)$, $(2;2)$, $(3;15)$, $(4;15)$ and $(5;2)$. The point of x-coordinate zero is not handed to anyone, because its value is the code itself.

Any three technicians have three values at distinct x-coordinates and can interpolate the only polynomial of degree at most 2, and therefore calculate $P(0)=s$: technicians 1, 2 and 4 find 5 again with the weights 14, 15 and 6. If two technicians are absent, the other three open the cabinet all the same.

Two technicians alone, instead, stay in the dark. Dalila checks it with the shares $(1;10)$ and $(2;2)$. For a hypothetical code $s$, the coefficients would have to satisfy $a+b=10-s$ and $2a+4b=2-s$. Subtracting from the second twice the first we obtain $2b=s-18\equiv s-1$, and since the inverse of 2 modulo 17 is 9 we get $b=9\,(s-1)$ and then $a=10-s-b$. With $s=5$ we find $b=2$ and $a=3$ again; with $s=0$ we find $b=8$ and $a=2$, and the polynomial $2x+8x^2$ gives precisely 10 at 1 and $36\equiv2$ at 2. For each of the seventeen possible codes there is exactly one pair of coefficients compatible with the two shares. If the coefficients were chosen uniformly, every code explains the two shares with the same probability, and reading them leaves the probabilities of the codes as they were before. The confidentiality comes from the randomness of the construction, and no computing power, however great, allows two shares to do better.

## An altered value in the packet {#correzione}

The second problem uses the same idea in another direction. Remigio represents three symbols of a message as the coefficients of a polynomial of degree at most 2 and transmits its values at five x-coordinates: the word sent for $P=5+3x+2x^2$ is $(10,2,15,15,2)$. Two different polynomials of degree at most 2 coincide at no more than two x-coordinates, so two valid words differ in at least three positions. The number of positions in which two words differ is called the Hamming distance; here the minimum distance between valid words is 3.

After a night of interference the colony receives $(10,2,16,15,2)$. Remigio interpolates the values in positions 1, 2 and 4 and finds $P$ again; its value at 5 coincides with the one received, while at 3 it should be 15 instead of 16. The polynomial agrees with four of the five values. A second polynomial of degree at most 2 that agreed with four received values would have at least three positions in common with $P$, because two groups of four positions out of five share at least three of them, and so it would coincide with $P$. The correction is unique. It is the principle of Reed–Solomon codes, published by Irving Reed and Gustave Solomon in 1960. In general, with $k$ coefficients and $n$ values the minimum distance is $n-k+1$, and up to $\lfloor (n-k)/2\rfloor$ symbols altered in unknown positions can be corrected.

Dalila notes that with five values of a polynomial of degree 2 two lost values could also be recovered, if it were known which they are: three correct x-coordinates would be left. A value lost in a known position costs less than a value altered in an unknown one. With $s$ known lost positions and $t$ alterations to be corrected, the guarantee requires $2t+s<n-k+1$: every error that has not been located weighs twice as much as an erasure.

Smeralda closes with a warning. Shamir’s construction protects the code if the shares presented are those received and if the randomness was generated well; three people who present a false value reconstruct a wrong number. Confidentiality, error correction and authenticity of the data are different properties, and each has to be proved for the construction adopted.

## Check questions {#controllo}

::: esercizio A parabola through three points [base]
Find with Lagrange the polynomial of degree at most 2 that is 1 at 0, 2 at 1 and 2 at 2.
>>> soluzione
$1\cdot L_0+2L_1+2L_2=\tfrac12(x-1)(x-2)-2x(x-2)+x(x-1)=-\tfrac12x^2+\tfrac32x+1$. Check: $p(1)=-\tfrac12+\tfrac32+1=2$, $p(2)=-2+3+1=2$.
:::

::: esercizio Another three technicians [medio]
Technicians 3, 4 and 5 have the shares $(3;15)$, $(4;15)$ and $(5;2)$ in $\mathbb F_{17}$. Check that the weights for the value at zero are $10$, $-15$ and $6$ and reconstruct the code.
>>> soluzione
$L_3(0)=\frac{(-4)(-5)}{(3-4)(3-5)}=10$, $L_4(0)=\frac{(-3)(-5)}{(4-3)(4-5)}=-15$, $L_5(0)=\frac{(-3)(-4)}{(5-3)(5-4)}=6$. Then $15\cdot10-15\cdot15+2\cdot6=150-225+12=-63\equiv-63+68=5$.
:::

::: esercizio Two alterations [avanzato]
With five values of a polynomial of degree at most 2, why can two symbols altered in unknown positions deceive the correction?
>>> soluzione
The minimum distance is 3. A word received with two alterations may lie at distance 1 from another valid word, which the correction would choose as the nearest: the guarantee $2t<n-k+1$ requires $4<3$, which is false.
:::
