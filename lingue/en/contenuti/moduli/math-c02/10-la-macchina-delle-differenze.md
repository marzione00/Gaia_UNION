---
id: m10
titolo: The difference engine
sottotitolo: [sottotitolo] Biography of an instrument told beside an atmospheric probe whose calibration table contained a printing error, to follow the machine with which Charles Babbage wanted to calculate tables of polynomials using only additions, and to understand why the successive differences of a polynomial become constant
tipo: strumento
livello: applica
minuti: 30
luogo: sito:sonda
concetti: polynomials and degree; operations with monomials and polynomials; identity and checking by expansion
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraph “Monomials and polynomials”; D. Swade, The Cogwheel Brain, Little, Brown, 2000; Science Museum, London, records of Difference Engine No. 2, built between 1985 and 2000
---
## [tit] A table with an error {#tabella}

The Bolis Oraar was launched from {{colonia}} to study the atmosphere. Twenty-six years ago it lost contact and came down by parachute, measuring pressure and temperature all the way to the ground, where it recorded {{pBar|2}} bar and {{Tc|0}} °C. The on-board memory, recovered by the technicians, also holds the calibration table of the pressure sensor: a column of numbers that converted the electrical signal into bars, calculated before the launch with a polynomial. Ermanno Castelvetro copies it out for Lucilla Arcangeli, and asks her to look for an error that, in his view, someone introduced while transcribing the values.

Lucilla does not know the polynomial. Ermanno teaches her a method that does without it, the same with which, two hundred years ago, an English mathematician wanted to build a machine.

## Successive differences {#differenze}

Take the polynomial $P(n)=n^2$ and work out its values for $n=0,1,2,3,4,5$: 0, 1, 4, 9, 16, 25. The differences between consecutive values, called first differences, are 1, 3, 5, 7, 9. The differences between these, the second differences, are 2, 2, 2, 2: constant.

This is no accident. For a polynomial of the second degree $P(n)=an^2+bn+c$ the first difference is
$$P(n+1)-P(n)=a(2n+1)+b=2an+(a+b),$$
a polynomial of the first degree, and the second difference is $2a$, a constant. In general each difference lowers the degree by one, and for a polynomial of degree $k$ the differences of order $k$ are constant. The calculation uses only the expansion of $(n+1)^2$, that is a special product.

The property works backwards too, and here lies the stroke of genius. If we know the first value, the first of the first differences and the constant second difference, we can rebuild the whole table with additions alone: add the second difference to the first difference, and the first difference to the value. For $n^2$: starting from 0, with first difference 1 and second difference 2, we obtain $0+1=1$, then the difference becomes $1+2=3$ and the value $1+3=4$, then $3+2=5$ and $4+5=9$, and so on, without a single multiplication.

## [tit] Checking the table {#controllo-tabella}

Lucilla applies the method to the probe’s table. She works out the first differences, then the second, then the third. The third differences are almost all equal, except for four consecutive values, which oscillate: one larger, one smaller, one larger again, one smaller again. A single wrong value in the table produces exactly this pattern in the third differences, with coefficients 1, −3, 3, −1, the same as in the third row of Pascal’s triangle with alternating signs. From the position of the pattern Lucilla traces the wrong value: two digits swapped in the transcription. The calibration polynomial was of the third degree, and she has discovered it without knowing its coefficients.

## [tit] Differences backwards: sums {#somme}

Successive differences have an inverse operation, the sum, and Babbage’s method works in that direction too. With an example Lucilla discovers a fact that had been presented to her as a formula to be remembered. The sum of the first $n$ squares, $S(n)=1^2+2^2+\dots+n^2$, has first differences $S(n+1)-S(n)=(n+1)^2$, which are a polynomial of the second degree. The differences of $S$ become constant at the third order, and so $S$ is a polynomial of the third degree in $n$.

To find it, it is enough to know four of its values, by the identity principle: $S(0)=0$, $S(1)=1$, $S(2)=5$, $S(3)=14$. Looking for $an^3+bn^2+cn$, Lucilla obtains an easy system, and finds the formula
$$S(n)=\frac{n(n+1)(2n+1)}{6}.$$
She checks with $n=4$: $4\cdot5\cdot9/6=30$, and indeed $1+4+9+16=30$. The formula, which appears ready-made in books, has become a result to be discovered with differences and with the theorem on polynomials determined by a few values. With his machine Babbage could have calculated the table of $S(n)$ for a thousand values, with additions alone, starting from four initial numbers.

## [tit] Charles Babbage and the errors in the tables {#babbage}

In 1821 Charles Babbage, a Cambridge mathematician, was checking with his friend the astronomer John Herschel some astronomical tables calculated by hand. The errors were so numerous that Babbage, by his own account, exclaimed that he wished they had been calculated by steam. Numerical tables, of logarithms, of trigonometric functions, of astronomical positions, were at the time indispensable tools for navigation and engineering, and every error of calculation or printing could wreck a ship.

Babbage noticed that many functions used in the tables can be approximated, over an interval, by polynomials, and that polynomials are tabulated with additions alone thanks to the method of differences. In 1822 he proposed a machine that would carry out those additions with gears, and that would print the results directly, removing both the errors of calculation and those of transcription. He called it the difference engine. He obtained funding from the British government and had thousands of parts made, but the project ran aground because of costs, disputes with the builder and the difficulty of working metals to the required precision. In 1832 only a small demonstration part of it was assembled, and it worked.

Between 1847 and 1849 Babbage designed a second version, simpler and more elegant, which he never built. In the meantime, in Sweden, Georg Scheutz and his son Edvard, inspired by an article on Babbage’s ideas, built a working difference engine, completed in 1853.

## [tit] The machine built a hundred and fifty years later {#londra}

To check whether Babbage’s design could have been built with the techniques of his time, the Science Museum in London built the second difference engine following the original drawings, with tolerances achievable in the nineteenth century. The calculating part was completed in 1991, in time for the bicentenary of Babbage’s birth, and the printer in 2000. The machine has about eight thousand parts, weighs about five tonnes, and tabulates polynomials up to the seventh degree with numbers of thirty-one digits. It works: at the turn of a handle, it calculates and prints the tables as Babbage had planned.

In the meantime Babbage had imagined a far more ambitious machine, the analytical engine, programmable with punched cards, which many consider the ancestor of modern computers; Ada Lovelace described its possibilities in notes published in 1843. The mathematical heart of the first machine was simpler, though, and lay entirely in an observation about the differences of polynomials.

## What remains {#bilancio}

The successive differences of a polynomial of degree $k$ become constant at order $k$. The property makes it possible to recognise the degree of a polynomial from a table of equally spaced values, to discover a wrong value and to rebuild the whole table with additions alone. On this idea Babbage designed his machine, which the Science Museum has shown could be built. Ermanno corrects the probe’s table and files it with a note by Lucilla on the method used.

## Check questions {#controllo}

::: esercizio [blocco] The degree from the table [medio]
A table gives the values 2, 5, 10, 17, 26, 37 for $n=0,1,2,3,4,5$. What is the degree of the polynomial that generates it? Rebuild the value for $n=6$ with additions alone.
>>> soluzione
The first differences are 3, 5, 7, 9, 11, the second all 2: the polynomial is of the second degree, and indeed the table is that of $n^2+2n+2$. The next first difference is $11+2=13$, and the value for $n=6$ is $37+13=50$, the same given by the formula, $36+12+2$. Additions alone are enough even without knowing the polynomial, provided that we know which differences are constant.
:::

::: esercizio [blocco] The signature of an error [avanzato]
In the table of $n^3$ for $n=0,\dots,6$, that is 0, 1, 8, 27, 64, 125, 216, the value 64 is transcribed as 65. What happens to the third differences?
>>> soluzione
Without errors the first differences are 1, 7, 19, 37, 61, 91, the second 6, 12, 18, 24, 30, the third all 6. With the error the first become 1, 7, 19, 38, 60, 91, the second 6, 12, 19, 22, 31, the third 6, 7, 3, 9. The deviations from 6 are +1, −3, +3, and with one more value in the table −1 would appear as well: it is the signature 1, −3, 3, −1 of an error of one unit, which leads back to the wrong value.
:::
