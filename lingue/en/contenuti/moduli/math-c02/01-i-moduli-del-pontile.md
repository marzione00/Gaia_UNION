---
id: m01
titolo: The modules of the jetty
sottotitolo: [sottotitolo] Field chapter in the colony’s harbour, where jetties and platforms are built by setting standard modules side by side, to learn what monomials and polynomials are, how their degree is worked out, how like terms are collected and how to find the greatest common divisor and the least common multiple of monomials
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: monomials and degree; like monomials and reduction; polynomials and degree; operations with monomials and polynomials; GCD and LCM of monomials
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs “Monomials and polynomials” and “Divisibility, GCD and least common multiple”; unit “Algebra” of the guided path
c-p4: 4^2+4*4
c-pl: 2*4+2*(4+4)
c-dh: dayH/24
---
## [tit] The harbour of {{colonia}} {#porto}

The colony {{colonia}} is a harbour. It stands on an atoll, around a lagoon where the planet’s storms arrive softened by the coral barrier, and almost every activity passes along the jetties: the boats of the seabed mine, the supplies from the ship in orbit, the biologists’ trips to the islands. Ermanno Castelvetro, the harbour engineer, decided from the start to build everything out of standard modules: square platforms, rectangular walkways, box-shaped tanks. In this way the parts are easy to replace, and every design can be described with a few letters.

Ludovica Braghieri, the school teacher, takes her class to the building site. On Ermanno’s table there is a sheet of paper that reads $x^2+4x$: it is the area, in square metres, of a jetty made of a square platform with side $x$ metres and of a walkway $x$ metres wide and 4 metres long. The letter $x$ stands for a measurement still to be decided, and the formula holds for every platform, large or small. With $x=4$ the area is ${{p4|0}}$ square metres. The lesson of the day explains what expressions like this one are and how to work with them.

## [tit] Monomials {#monomi}

A monomial is the product of a numerical coefficient and of powers of letters with natural exponents. Monomials include $5x^2$, $-3ab$, $\tfrac12x^3y$, and also a number on its own, such as 7. The following are not monomials: $x^{-1}$, because the exponent is negative; $\sqrt x$, because the exponent would be a fraction; and $x+1$, which is a sum.

In a monomial we distinguish the coefficient, that is the number, and the literal part, that is the product of the letters with their exponents. In $-3x^2y$ the coefficient is $-3$ and the literal part is $x^2y$. The degree of the monomial with respect to a letter is the exponent of that letter; the total degree is the sum of the exponents of all the letters. In $-3x^2y$ the degree with respect to $x$ is 2, with respect to $y$ it is 1, and the total degree is 3. A number different from zero is a monomial of degree zero, because it can be thought of as multiplied by $x^0=1$. The zero monomial, that is zero itself, is by convention given no degree at all.

The degree often has a concrete meaning. On Ermanno’s site a length has degree 1, an area degree 2, a volume degree 3: the volume of a tank with a square base of side $x$ and a depth of $x$ metres is $x^3$, a monomial of degree three, and it is measured in cubic metres.

## [tit] Like monomials and collecting terms {#simili}

Two monomials are called like monomials when they have the same literal part: $3x^2y$ and $-5x^2y$ are alike, $3x^2y$ and $3xy^2$ are unlike. The sum of like monomials is again a monomial, which has the same literal part and, as its coefficient, the sum of the coefficients:
$$3x^2y-5x^2y=(3-5)x^2y=-2x^2y.$$
The rule is a consequence of the distributive property: the common literal part is taken out as a factor. On site this is easy to see. Two walkways of width $x$, one 3 metres long and the other 2 metres long, placed one after the other, form a walkway of width $x$ and length 5 metres: $3x+2x=5x$. Two monomials with different literal parts, such as $3x$ and $2y$, are added by writing $3x+2y$, and the sum remains made of two terms, just as a walkway of width $x$ and one of width $y$ set end to end do not form a single rectangle.

## [tit] Polynomials {#polinomi}

A polynomial is a sum of monomials. Once the like terms have been collected, the monomials that are left are called the terms of the polynomial. The degree of a polynomial is the highest degree among its non-zero terms. The area of the jetty, $x^2+4x$, is a polynomial of the second degree in $x$; the perimeter of the same jetty, $2x+2(x+4)$, simplifies to $4x+8$, a polynomial of the first degree. The term that contains no letters is called the constant term, and here it is 8; the term of highest degree is called the leading term, and its coefficient the leading coefficient.

A polynomial may contain several letters. A rectangular platform with sides $x$ and $y$, with a service strip 2 metres wide along the side $x$, has area $xy+2x$: a polynomial of total degree two, and of first degree with respect to each letter. When speaking of the degree of a polynomial in several letters it is always best to state whether the total degree is meant or the degree with respect to one letter, because the two numbers can be different.

A polynomial in one letter is usually written in descending powers, for example $2x^3-x^2+5x-7$. It is called complete if it contains all the powers from the highest down to the constant term; $x^3-1$ is incomplete, because the terms in $x^2$ and in $x$ are missing, and they can be thought of as having coefficient zero. This habit will prove useful in division and in Ruffini’s rule, where the missing coefficients have to be written out explicitly.

A polynomial is evaluated by replacing the letter with a number. With $x=4$ the perimeter of the jetty is $4\cdot4+8=24$ metres, the same result obtained by adding the sides: $2\cdot4+2\cdot(4+4)={{pl|0}}$. Checking with one particular value is the quickest way to discover a mistake in a simplification. If the two forms give different values for even one number, they are certainly different; if they give the same value, the check is too weak to prove that they are equal for every $x$, and the full expansion is needed.

## [tit] Sums and differences of polynomials {#somme}

Ermanno has to choose between two designs for the new jetty of the mine. The first is made of two square platforms of side $x$ and of a walkway of width $x$ and length 6 metres, with area $2x^2+6x$. The second is made of one square platform of side $x$, of a walkway of width $x$ and length 10 metres and of a service jetty of 12 square metres, with area $x^2+10x+12$. Which design needs more panels? The difference of the areas is worked out by removing the brackets and collecting like terms:
$$(2x^2+6x)-(x^2+10x+12)=2x^2+6x-x^2-10x-12=x^2-4x-12.$$
The minus sign in front of the bracket changes the sign of all the terms inside it, and this is where most mistakes are made: anyone who writes $-x^2+10x+12$ has forgotten to change the sign of the last two terms. The result says that the difference depends on $x$. For $x=8$ it is $64-32-12=20$, and the first design needs 20 square metres more; for $x=4$ it is $16-16-12=-12$, and the second needs 12 square metres more. The chapter on factorising will show that $x^2-4x-12=(x-6)(x+2)$, and therefore that the two designs are exactly equivalent for platforms with a side of 6 metres.

## [tit] Products and quotients of monomials {#operazioni}

To multiply two monomials, multiply the coefficients and add the exponents of the same letters, because $x^m\cdot x^n=x^{m+n}$:
$$(2x^2y)\cdot(-3xy^3)=-6x^3y^4.$$
To raise a monomial to a power, raise each factor: $(-2xy^2)^3=-8x^3y^6$. The sign of the result depends on the exponent: an odd power of a negative coefficient is negative, an even one is positive.

The quotient calls for care. $6x^3y:(2xy)=3x^2$, provided that $x\neq0$ and $y\neq0$. If the exponent of a letter in the divisor is greater than the one in the dividend, the result leaves the set of monomials, as in $x^2:x^3=1/x$, an algebraic fraction, which the chapter devoted to it studies separately. A polynomial is multiplied by a monomial by multiplying every term: $3x(x^2-2x+5)=3x^3-6x^2+15x$.

Lucilla Arcangeli asks why the exponents are added. Ludovica answers by writing the factors out in full: $x^2\cdot x^3=(x\cdot x)\cdot(x\cdot x\cdot x)$, that is five factors $x$. The rule is a quick way of counting.

## [tit] Greatest common divisor and least common multiple {#mcd}

A monomial $A$ divides a monomial $B$ if $B=A\cdot C$ for some monomial $C$. The greatest common divisor of two or more monomials, written GCD, contains the letters common to all of them, each with the smallest exponent with which it appears; the least common multiple, LCM, contains all the letters present, each with the largest exponent. For integer coefficients one takes the GCD and the LCM of the absolute values, and by convention a positive coefficient. For $8a^2b^3$ and $12ab^2c$:
$$\text{MCD}=4ab^2,\qquad \text{mcm}=24a^2b^3c.$$
The letter $c$ is absent from the GCD, because it is not common to both, and appears in the LCM, which has to be divisible by both monomials. The check is immediate: $24a^2b^3c:(8a^2b^3)=3c$ and $24a^2b^3c:(12ab^2c)=2ab$, both monomials.

The GCD is used to take out what the terms of a polynomial have in common, and the LCM to build common denominators without superfluous factors. Gianmaria Tavernari, the storekeeper, uses them every week without calling them by name: the boxes of screws come in packs of 12 and those of bolts in packs of 18, and the smallest number of pieces that gives whole packs of both is 36, the LCM.

## [tit] From the words to the formula {#tradurre}

Ludovica ends the visit with an exercise in translation, the hardest step for a beginner. Ermanno describes a new jetty aloud: “A square platform, with two walkways as wide as the platform, one twice as long as the side and the other 3 metres long, and a service deck of 2 metres by 2.” Lucilla has to write the total area. She calls the side of the platform $x$ and translates one piece at a time: the platform is $x^2$; the first walkway, of width $x$ and length $2x$, is $2x^2$; the second, of width $x$ and length 3, is $3x$; the deck is 4. Adding and collecting like terms:
$$x^2+2x^2+3x+4=3x^2+3x+4.$$
Ermanno checks it with a jetty he has already built, with $x=5$: the formula gives $75+15+4=94$ square metres, and the panels used were exactly 94.

The translation requires three decisions, which Ludovica writes on the board. First, choose what the letter stands for and in which unit. Second, translate each part separately, checking that every term has the right dimensions, here square metres. Third, simplify and check against a known case. A mistake in any of the three stages produces a formula that is tidy and wrong, and only the final check reveals it.

## What remains {#bilancio}

Monomials and polynomials are the words with which algebra describes measurements still to be decided. The degree tells what kind of quantity it is; like monomials are combined by adding the coefficients; products add the exponents; the GCD takes the smallest exponents of the common letters, and the LCM the largest exponents of all the letters. Ermanno ends the visit with a practical note: a day on this planet lasts about {{dh|1}} Earth days, and his workers have learnt to check every formula at the start of the shift, putting in a convenient number before cutting the first panel.

## Check questions {#controllo}

::: esercizio [blocco] The right degree [base]
State the total degree and the degree with respect to $x$ of $-4x^3y^2z$ and of $7$. What is the degree of the polynomial $x^4y-3x^2y^4+2$?
>>> soluzione
$-4x^3y^2z$ has total degree $3+2+1=6$ and degree 3 with respect to $x$. The number 7 has degree zero. In the polynomial the terms have degrees 5, 6 and 0, so the polynomial has degree 6: the degree is read from the term of highest degree, which here is not the first one written.
:::

::: esercizio [blocco] Collecting and multiplying [base]
Simplify $5a^2b-2ab^2+3a^2b+ab^2$ and work out $(-3a^2b)^2\cdot2ab$.
>>> soluzione
The like terms are $5a^2b$ and $3a^2b$, which give $8a^2b$, and $-2ab^2$ and $ab^2$, which give $-ab^2$: the result is $8a^2b-ab^2$. Then $(-3a^2b)^2=9a^4b^2$ and $9a^4b^2\cdot2ab=18a^5b^3$.
:::

::: esercizio [blocco] GCD and LCM [base]
Find the GCD and the LCM of $6x^2y$, $9xy^3$ and $15x^3$.
>>> soluzione
The GCD contains only $x$, the one common letter, with smallest exponent 1, and the coefficient 3: GCD $=3x$. The LCM contains $x^3$ and $y^3$ with coefficient $\text{mcm}(6,9,15)=90$: LCM $=90x^3y^3$.
:::
