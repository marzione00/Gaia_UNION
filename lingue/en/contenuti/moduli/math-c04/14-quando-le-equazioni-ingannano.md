---
id: m14
titolo: When equations mislead
sottotitolo: [sottotitolo] In the abandoned greenhouses of Rane two almost identical water meters produced negative consumptions; the case opens a review of the limits of equations and systems, from ill-conditioned systems to the quadratic formula that loses digits, from equations without a formula to data that are too many or too few
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:serre-abbandonate
concetti: linear systems and position of the lines; Cramer's method; quadratic formula and discriminant; relations between coefficients and roots; solution set
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Proportions and systems”, “Relations between coefficients and roots” and “Review and connections”; IEEE standard 754 for floating-point arithmetic
c-fl: flux
---
## [tit] The meters of the Domus vitreae Rane {#contatori}

The Domus vitreae Rane were abandoned thirty years ago, after a parasitic fungus had destroyed three harvests in a row. There was light enough, because the star’s flux, {{fl|2}} times the one the Earth receives from the Sun, was sufficient for the crops. The water, on the other hand, came from {{colonia}}, and every litre was counted. On the paths, among the fallen panes, the species once cultivated have reproduced by themselves and gone back to the wild.

Romolo Bevilacqua, who worked here as a young man, takes Livia Righini through the ruins and shows her two water meters mounted on two mixed pipes. Each pipe served both the legume sector and the cereal sector, in almost equal proportions. The technicians of the time wanted to obtain the consumption of each sector from the two readings, and wrote a system. With the proportions of the plant, writing $x$ and $y$ for the daily consumptions in cubic metres, the readings of one day gave
$$\begin{cases}x+y=2\\x+1.001\,y=2.001,\end{cases}$$
with solution $x=1$, $y=1$. The next day the second meter showed 2.002, one thousandth more, within the uncertainty of the instrument. The system gave $x=0$ and $y=2$. One day later, with 2.000 on the second meter, the result was $x=2$, $y=0$. On other days negative consumptions appeared. Romolo recalls that the technicians took the meters apart, convinced that they were broken; the meters worked, and the fault was in the system.

## [tit] First limit: ill-conditioned systems {#condizionamento}

The two equations describe two almost parallel lines: the first has slope $-1$, the second $-1/1.001$. The point where they meet is defined with great uncertainty, because moving one of the two lines slightly is enough to make the intersection slide far away. The determinant signals it: $D=1\cdot1.001-1\cdot1=0.001$, a number very small compared with the coefficients, which are close to 1. In Cramer’s rule the determinant is in the denominator, and a small denominator amplifies every error in the numerators. In this case an error of one thousandth in the data produces an error of one unit in the solution: a factor of a thousand.

Such a system is called ill-conditioned. The problem lies in the question, and no method of solution cures it: two meters that measure almost the same mixture give almost the same information. The practical solution is to change the measurements, for example by mounting a meter on a pipe that serves a single sector. Romolo says that in the Domus vitreae Orasol, built later, the meters were mounted in exactly this way.

## [tit] Recognising a fragile system {#riconoscere}

Romolo asks how an ill-conditioned system can be recognised in advance, before the meters are mounted. A first indication comes from the determinant compared with the coefficients: a determinant of one thousandth, with coefficients close to 1, is an alarm signal. A second comes from geometry: if the lines have almost equal slopes, the intersection is uncertain. A third comes from a practical test, which anyone can carry out: change one figure slightly, within the uncertainty of the instruments, and see how much the solution changes. If a variation of one thousandth shifts the solution by one unit, the system amplifies errors by a factor of a thousand, and its results have to be taken with extreme caution.

## [tit] Second limit: the formula that loses digits {#cifre}

A correct formula can give wrong results when we calculate with a limited number of digits. Consider the equation $x^2-10^8x+1=0$, which describes a phenomenon with two very different scales. The roots are close to $10^8$ and to $10^{-8}$. With the quadratic formula, the small root is
$$x=\frac{10^8-\sqrt{10^{16}-4}}2,$$
a difference between two almost equal numbers. A computer in double precision, with about sixteen significant figures, obtains $7.45\cdot10^{-9}$ instead of $1.00\cdot10^{-8}$: an error of 25%. In single precision, with seven digits, the analogous equation $x^2-10^4x+1=0$ gives a small root exactly equal to zero.

The cure comes from the relations between coefficients and roots. The product of the roots is $c/a=1$, so the small root is the reciprocal of the large one, which the formula calculates well because it adds two positive numbers. With this step the computer returns $10^{-8}$ with all its digits correct. Algebraically equivalent formulas are not equivalent for a computer, and the choice between them is part of the solution.

## [tit] Third limit: equations without a formula {#formula}

Linear and quadratic equations have solution formulas, those of the third and fourth degree too, far more complicated. For polynomial equations of degree five or higher a general formula by radicals does not exist, as Ruffini and Abel proved. Many equations of physics, moreover, leave the world of polynomials altogether. An equation such as $\cos x=x$, in which the unknown appears both inside a function and outside it, resists every algebraic manipulation.

In all these cases the solution set exists, and can be calculated to any desired precision with numerical methods, such as bisection or Newton’s method. Knowing that a solution exists, how many there are and where they lie is often more important than the formula: a graph, the intermediate zero theorem and a check on the signs give this information even when the formula is missing.

## [tit] Fourth limit: too many or too few equations {#numero}

A system with more unknowns than independent equations has infinitely many solutions, and choosing one of them requires an external criterion: the lowest cost, the simplest solution, a physical constraint. A system with more equations than unknowns, on the other hand, is usually impossible, because real measurements have errors and three lines with measured data almost never pass through the same point. If Romolo had had three meters for two sectors, the three equations would have been incompatible, and the right question would have been another: which pair of consumptions makes the overall residuals smallest. This is the least-squares problem, which leads to a new system, with as many equations as unknowns.

In both cases the system, taken literally, gives a useless answer: infinitely many solutions or none. Mathematics offers a better question, and the real problem suggests which one.

## [tit] The limit of exact answers {#esatte}

Romolo remarks that in the greenhouses nobody needed consumptions with six digits. A well-conditioned system, solved with two correct digits, was enough to decide how much water to order. The lesson of Rane is that the precision of a result depends on three things together: the precision of the data, the conditioning of the problem and the way in which we calculate. A result that is exact in the algebraic sense, obtained from uncertain data through a fragile system, may have no practical value, while an estimate obtained from a well-posed problem can guide safe decisions.

## What remains {#bilancio}

Equations and systems work well when the questions are well posed: data that are sufficiently independent, calculations with enough digits, formulas suited to the quantities at play. A small determinant warns that the solution is fragile; the relations between coefficients and roots save the digits that the formula would lose; numerical methods solve what formulas do not reach; least squares turn contradictory data into a reasonable answer. The case of the Rane meters teaches that an absurd result, such as a negative consumption, has to be taken seriously: it says something about the question even before the instruments.

## Check questions {#controllo}

::: esercizio [blocco] A fragile system [avanzato]
Solve $x+y=2$, $x+1.001\,y=2.003$ and compare with the solution obtained for the constant term 2.001. What is the determinant?
>>> soluzione
Subtracting the first equation from the second: $0.001\,y=0.003$, so $y=3$ and $x=-1$. With 2.001 we had $x=y=1$: two thousandths of difference in the data shift the solution by two units. The determinant is $0.001$.
:::

::: esercizio [blocco] The small root [avanzato]
The equation $x^2-1000x+1=0$ has a root close to 1000. Use the product of the roots to find the other with four significant figures.
>>> soluzione
The large root is $(1000+\sqrt{999{,}996})/2\approx999.999$. The product of the roots is 1, so the small root is about $1/999.999\approx1.000\cdot10^{-3}$. With the direct formula we would subtract two numbers close to 1000, losing digits.
:::

::: esercizio [blocco] Three meters [avanzato]
Three meters give the equations $x+y=2$, $x-y=0$ and $x+2y=3.1$. Does the system have a solution? What would you suggest doing?
>>> soluzione
The first two give $x=y=1$; the third would give $1+2=3$, different from 3.1: the system is impossible. The gap is small and compatible with an error of measurement; it is best to look for the pair that makes the sum of the squares of the residuals in the three equations smallest, instead of discarding one measurement at random.
:::
