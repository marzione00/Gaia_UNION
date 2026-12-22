---
id: m09
titolo: From excavation tables to Bolzano
sottotitolo: At the camp from which the search for the site of the colony set out, the story of how people learned to narrow down a root; the Old Babylonian tables for excavation problems, the cubic of Leonardo of Pisa solved with six sexagesimal digits, Stevin’s digit-by-digit procedure and the proofs of Bolzano and of Cauchy
tipo: scoperta
livello: base
minuti: 30
luogo: sito:spedizione
concetti: tabulation and sign changes; approximations of irrational roots; intermediate value theorem for zeros; continuity as a hypothesis; interval containing the root; comparison between methods
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraph “Existence and uniqueness are distinct results”; tablet MS 3048 of the Schøyen collection (Larsa, 19th century BC); Leonardo of Pisa, Flos (about 1225); Simon Stevin, Appendice algébraique (1594); Bernard Bolzano, Rein analytischer Beweis (Prague, 1817); Augustin-Louis Cauchy, Cours d’analyse (1821), Note III
---
## Narrowing the zone {#zona}

Of the Castrum primae expeditionis there remain the shells of the modules, deformed and half buried by the dust. Thirty-nine years ago eleven people lived here for some months with a precise task: choosing where to build the colony {{colonia}}. Nerina Orlandini tells the class how they proceeded. The first surveys excluded whole regions, too exposed or too far from water; every campaign of measurements narrowed the candidate zone, until one was left that was small enough to mark out the modules on it. Iacopo Testoni recognises the procedure: it is the same one with which a root is closed in an ever shorter interval. Nerina proposes seeing where it comes from.

## The excavation tables {#tabelle}

Old Babylonian scribes solved some third-degree problems with tables already calculated. A tablet of the Schøyen collection, MS 3048, probably written in Larsa in the 19th century BC, lists the products $n(n+1)(n+2)$ for $n$ from 1 to 30: in the sixth row, for example, there appears $6\cdot7\cdot8=336$. Problems of the same type, usually on the volume of an excavation with sides linked to one another, appear on other tablets of the same period. Those who had to solve one reduced it to the form of the table and looked for the row with the right number.

Iacopo observes that such a table works only when the solution is a whole number, or when the problem has been built on purpose to have a whole one. Nerina confirms: the table finds the exact row, or else it shows between which two rows the number sought falls. That second use, the solution between two tabulated values, is the first step of every method for locating a root.

## Leonardo’s cubic {#leonardo}

Around 1225 Leonardo of Pisa, known as Fibonacci, wrote a short treatise, the Flos, in which he tackled a problem that had been put to him: finding a number $x$ with $x^3+2x^2+10x=20$. Leonardo first proved that the solution could not be a whole number or a fraction, nor one of the irrational magnitudes classified by Euclid. Then he gave an approximation in sexagesimal digits: 1;22,7,42,33,4,40, that is,
$$1+\frac{22}{60}+\frac{7}{60^2}+\frac{42}{60^3}+\frac{33}{60^4}+\frac{4}{60^5}+\frac{40}{60^6}.$$
The last correct digit would be 38, and the relative error of the approximation is of the order of a billionth. Leonardo did not explain how he had got there.

Nerina invites the class to repeat the calculation in base ten, with the method of the table. For $f(x)=x^3+2x^2+10x-20$ we have $f(1)=-7$ and $f(2)=16$: the root lies between 1 and 2. Among the tenths, $f(1.3)\approx-1.42$ and $f(1.4)\approx0.66$; among the hundredths, $f(1.36)\approx-0.185$ and $f(1.37)\approx0.025$. The root is about 1.368, and the function is increasing, so the positive root is unique. Leonardo’s value, converted into decimals, is 1.3688081.

## Digit by digit: Stevin {#stevin}

In 1594 Simon Stevin, an engineer and mathematician from Bruges who worked in the Netherlands, published a booklet of a few pages, the Appendice algébraique. In it he described a procedure for approximating a root of a polynomial equation: we look for the whole numbers between which the two sides of the equation exchange their order, then for the tenths, then for the hundredths, and so on. It was the method just used by the class, made systematic, and it did without any solution formula. Nine years earlier, in 1585, Stevin had published De Thiende, the little book that spread the use of decimal fractions in Europe: the digit-by-digit procedure was a natural application of it.

Iacopo counts the calculations. To find one decimal digit, Stevin tries up to nine values. Bisection, which at every step divides the interval into two instead of ten, gains one decimal digit every three or four steps, because $2^{10}=1024$ is just more than $10^3$: ten steps give three digits. Nerina adds that with calculations by hand Stevin’s choice was reasonable, because the decimal digits are read directly, while the midpoints of bisection have more and more digits.

## The question that nobody had asked {#domanda}

For centuries those who calculated took it for granted that, if an expression is negative at one point and positive at another, it must vanish in between. They took it for granted because for polynomials it is true, and because the drawing of the curve suggests it. In 1817 Bernard Bolzano, a priest and mathematician of Prague, published a work whose title states precisely this: between two values that give results of opposite sign lies at least one real root of the equation. Bolzano wanted to prove it without resorting to geometrical considerations, starting only from a precise definition of continuous function.

Four years later Augustin-Louis Cauchy, in Note III of the Cours d’analyse, gave a different proof, closer to the methods of calculation: he divided the interval into equal parts, chose one with ends of opposite sign and repeated the division, obtaining two sequences of ends that approach the same number. Stevin’s procedure, with ten parts at a time, thus became a proof. One point remained to be clarified, the existence of the number that the ends approach, which was made precise in the second half of the nineteenth century with the rigorous construction of the real numbers.

## The root as a sequence of digits {#cifre}

Iacopo observes that Stevin’s procedure produces a sequence of intervals: $[1;2]$, then $[1.3;1.4]$, then $[1.36;1.37]$, then $[1.368;1.369]$, each inside the previous one and ten times shorter. The left ends, 1, 1.3, 1.36, 1.368, are the approximations of the root from below, and they grow; the right ends are the approximations from above, and they decrease. The root is the only number that lies in all the intervals.

For an irrational root the sequence never ends, and the decimal digits do not repeat with a period. Saying that the root of Leonardo’s cubic “is” 1.3688081078… means precisely this: it is the number identified by that infinite chain of intervals. Nerina points out that the idea, clear in Stevin’s calculations, waited almost three centuries to become a definition of the real numbers, and that Bolzano’s question, whether the number identified by the intervals really exists, is the same question.

## What remains {#bilancio}

The Babylonian tables found the whole solutions and indicated between which values the others fell. Leonardo showed that a root can escape every known exact expression and be calculated all the same with great precision. Stevin made the digit-by-digit search systematic. Bolzano and Cauchy showed that the procedure rests on a hypothesis, continuity, and on a property of the real numbers. The expedition, Nerina concludes, chose the site of the colony with the same method: excluding the part that could not contain the answer and measuring the rest again.

## Check questions {#controllo}

::: esercizio The row of the table [base]
Use the products $n(n+1)(n+2)$ to find the whole number $n$ with $n(n+1)(n+2)=990$.
>>> soluzione
$8\cdot9\cdot10=720$, $9\cdot10\cdot11=990$: $n=9$.
:::

::: esercizio Between two rows [base]
Between which rows of the same table does the number 1500 fall? What does this say about the solution of $n(n+1)(n+2)=1500$?
>>> soluzione
$10\cdot11\cdot12=1320$ and $11\cdot12\cdot13=1716$: the solution lies between 10 and 11 and is not a whole number.
:::

::: esercizio Leonardo’s thousandths [base]
Calculate $f(1.368)$ and $f(1.369)$ for $f(x)=x^3+2x^2+10x-20$ and decide the third decimal digit of the root.
>>> soluzione
$f(1.368)\approx-0.017$ and $f(1.369)\approx0.004$: the root lies between 1.368 and 1.369, and the third digit is 8.
:::
