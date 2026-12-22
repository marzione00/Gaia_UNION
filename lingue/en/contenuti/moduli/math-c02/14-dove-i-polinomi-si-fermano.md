---
id: m14
titolo: Where polynomials stop
sottotitolo: [sottotitolo] Model and limits discussed in an outpost flooded by a storm surge that its tide model had failed to predict, to see where the algebra of polynomials meets precise limits, from the quintic equations without a solution formula to the curves that oscillate outside the data, and on to the roots that change after a tiny adjustment
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:abbandonato
concetti: polynomials and degree; zeros and multiplicity; rational roots of a polynomial; identity and checking by expansion
fonti: [fonti] Matematica di base, course book, chapter “Algebra”; P. Ruffini, Teoria generale delle equazioni, Bologna, 1799; N. H. Abel, Journal für die reine und angewandte Mathematik 1, 1826; C. Runge, Zeitschrift für Mathematik und Physik 46, 1901; J. H. Wilkinson, Rounding Errors in Algebraic Processes, Her Majesty’s Stationery Office, 1963
---
## [tit] A model that looked backwards {#avamposto}

The Excubitorium Marca was abandoned nine years ago. A storm surge flooded the lower floors, and the salt corroded the systems; the instruments have stayed in place, under the dust of the forest that has since invaded the clearing. Ermanno Castelvetro takes Ludovica Braghieri and Lucilla Arcangeli there, and in the archive he finds the calculation with which the designers had chosen the level of the lower floors. They had collected the highest tides for a few years and had interpolated them with a polynomial of high degree, which passed exactly through all the data. Then they had used the polynomial to predict the tides of the following years.

The prediction was wrong, with no calculation error at all. The polynomial was correct, it passed through every point, and for that very reason it was a poor forecasting tool. Ludovica suggests taking the opportunity to discuss the limits of polynomials, which are more numerous than the elegant formulas of the previous chapters might suggest.

## [tit] First limit: no formula beyond the fourth degree {#abel}

For equations of the second degree there is a solution formula, which is studied in the chapter on equations; for the third and the fourth degree similar formulas were found in the sixteenth century by Scipione del Ferro, Tartaglia, Cardano and Ludovico Ferrari. For two and a half centuries mathematicians looked for a formula for the fifth degree, one that would express the solutions through the coefficients, the four operations and roots of any index.

In 1799 Paolo Ruffini, the same as in the rule, published in Bologna a proof that such a formula cannot exist. The proof had a gap, which Ruffini tried to fill in later works; in 1824 the young Norwegian Niels Henrik Abel gave a complete one, published in a longer version in 1826. Today the theorem bears the names of both. A few years later Évariste Galois, who died at twenty in 1832, explained which particular equations can be solved by radicals and which cannot; his works were published only in 1846.

Equations of the fifth degree still have solutions, which are worked out with numerical methods to any desired precision. The theorem rules out only a general formula made of radicals. It is a limit of the language of formulas, proved with mathematics itself.

## [tit] Second limit: the roots that escape the reals {#reali}

A polynomial of degree $n$ has at most $n$ real zeros, and may even have none, like $x^2+1$, which is always positive. The fundamental theorem of algebra, proved in almost complete form by Carl Friedrich Gauss in his thesis of 1799, ensures that every polynomial of degree $n\ge1$ has exactly $n$ zeros if they are counted with their multiplicity and if complex numbers are allowed. Over the reals, every polynomial factorises into factors of the first degree and factors of the second degree without real zeros. A polynomial such as $x^4+1$ has no real zeros and factorises all the same, into two factors of the second degree with irrational coefficients: $(x^2+\sqrt2\,x+1)(x^2-\sqrt2\,x+1)$. The rational root criterion would never have discovered it.

## [tit] Third limit: the curve that oscillates outside the data {#runge}

The trouble at the Excubitorium Marca is of another kind. Given $n+1$ points with different abscissae, there is always a polynomial of degree at most $n$ that passes through all of them: it is the interpolating polynomial, and by the identity principle it is unique. It would seem the perfect tool for describing data. In 1901 the German mathematician Carl Runge showed an example that contradicts this impression. Interpolating a smooth and harmless function with polynomials of ever higher degree, on equally spaced points, the error at the centre of the interval decreases, while near the ends it grows without limit, with wider and wider oscillations.

Outside the interval of the data the situation gets worse. A polynomial of high degree, for large $x$, is dominated by its leading term, and runs towards enormous values, positive or negative, without any link with the phenomenon described. The designers of the outpost had built a polynomial that reproduced the past perfectly, and had used it for a future in which its oscillations had lost all meaning; for the year of the storm surge it predicted a highest tide lower than those already observed.

The lesson is that a model is chosen for its ability to describe the phenomenon, whatever the number of points it passes through. A polynomial of low degree that passes close to the data, without touching all of them, often predicts better than one of high degree that touches them all. It is the same prudence with which, in the module on the arch, Lucilla used a polynomial of the second degree for nine measurements.

## [tit] Fourth limit: fragile roots {#wilkinson}

Even when the roots exist and are worked out, they can be fragile. In the 1950s the English mathematician James Wilkinson studied the polynomial of the twentieth degree
$$W(x)=(x-1)(x-2)\cdots(x-20),$$
whose zeros are the numbers from 1 to 20. Expanded, it has enormous coefficients. Wilkinson observed that when the coefficient of $x^{19}$, which is $-210$, was changed by a tiny quantity, little more than one ten-millionth, some zeros moved a great deal, and ten of them stopped being real. A rounding error in the last digit of one coefficient was enough to change the nature of the solutions. Wilkinson later recounted that this discovery was for him the most traumatic experience of his career as a numerical analyst.

The lesson is practical. The factorised form of $W$ shows the zeros exactly; the expanded form, which contains the same information, makes them almost impossible to calculate with rounded numbers. Choosing the right form is a matter of convenience, and at times it also decides whether a computer calculation is reliable.

## What remains {#bilancio}

Polynomials have precise and proven limits. Beyond the fourth degree there is no general solution formula by radicals. The zeros may fail to be real, and then the real factorisation contains factors of the second degree. A polynomial that interpolates many data may oscillate between one point and the next and diverge outside the interval. The roots of an expanded polynomial may change drastically after a minimal adjustment of the coefficients. Ermanno writes in his report that the new outpost will be designed with a tide model founded on the physics of storms, and with a declared safety margin.

## Check questions {#controllo}

::: esercizio [blocco] An interpolating polynomial [avanzato]
Find the polynomial of degree at most 2 that passes through $(0,1)$, $(1,2)$ and $(2,5)$, and work out its value at $x=10$. What do you think of the prediction, if the data were measurements of a phenomenon that oscillates?
>>> soluzione
Looking for $ax^2+bx+c$: $c=1$; $a+b+1=2$; $4a+2b+1=5$. From the second $a+b=1$, from the third $2a+b=2$, so $a=1$, $b=0$: the polynomial is $x^2+1$, and at $x=10$ it equals 101. If the phenomenon oscillates, the prediction is groundless: three points determine the polynomial, and nothing in the polynomial knows that the phenomenon will turn back.
:::

::: esercizio [blocco] The form that counts [avanzato]
Why is it better, when working out the zeros of $(x-1)(x-2)(x-3)$ on a computer, to keep the factorised form instead of expanding the product?
>>> soluzione
Because in the factorised form the zeros can be read without calculation, while in the expanded form, $x^3-6x^2+11x-6$, an equation has to be solved, and small rounding errors in the coefficients shift the solutions. For three zeros the shift is small; for twenty, as in Wilkinson’s polynomial, it can change the nature of the solutions.
:::

::: esercizio [blocco] Counted zeros [avanzato]
How many real zeros does $x^4-1$ have? Factorise it over the reals and state the factor without real zeros.
>>> soluzione
$x^4-1=(x^2-1)(x^2+1)=(x-1)(x+1)(x^2+1)$. There are two real zeros, 1 and $-1$; the factor $x^2+1$ is at least 1 and is never zero. The polynomial has degree 4 and only two real zeros, in agreement with the fact that a polynomial of degree $n$ has at most $n$ of them; counting the complex ones as well, which are met elsewhere on the path, there are four zeros.
:::
