---
id: m09
titolo: From Babylonian tablets to chaos
sottotitolo: How the ideas of this planet entered mathematics: the square root of two on a Babylonian tablet and Heron’s mean, the tangent of Newton and Raphson, the roots in the complex plane from Cayley to Julia, Banach’s contractions, the logistic population from Verhulst to May, Turing’s conditioning with the analysis of rounding, and automatic derivatives from Clifford to Wengert
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: Newton's method and quadratic convergence; contractions and error estimates; basins of attraction in the complex plane; logistic map; bifurcations; sensitivity to initial conditions; conditioning; backward stability; dual numbers and automatic differentiation
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”; A. Cayley, “The Newton-Fourier imaginary problem”, American Journal of Mathematics 2 (1879); G. Julia, “Mémoire sur l’itération des fonctions rationnelles”, Journal de Mathématiques Pures et Appliquées (1918); R. M. May, “Simple mathematical models with very complicated dynamics”, Nature 261 (1976); A. M. Turing, “Rounding-off errors in matrix processes”, Quarterly Journal of Mechanics and Applied Mathematics 1 (1948); R. E. Wengert, “A simple automatic derivative evaluation program”, Communications of the ACM 7 (1964); N. J. Higham, “Who Invented the Matrix Condition Number?” (2019)
---
## Nine people and a site to be chosen {#campo}

Sixteen years ago nine people lived for some months in this camp, to choose the place where the colony {{colonia}} would arise. They measured the soil, the water and the radiation, and of their modules the shells remain, bent and covered with dust. Benvenuta Lazzarotto brings the class here to tell how the ideas of the path entered mathematics. Soravi, a student who comes from the {{villaggio}}, asks to begin with the oldest.

## A root on the tablet {#babilonia}

A collection at Yale University holds a small Babylonian clay tablet, catalogued as YBC 7289, written in the first half of the second millennium BC. On it a square with its diagonals is drawn, and beside the diagonal is written, in sexagesimal numerals, the number 1;24,51,10, that is about 1.41421296: the square root of 2 with five correct decimal places. We do not know with certainty how the scribes had obtained it. A procedure that produces values of this kind is described many centuries later by Heron of Alexandria, in the first century AD: for the root of a number we take an approximate value and replace it by the mean of the value and the number divided by the value. It is exactly Newton’s method for the square root, written about sixteen centuries before Newton.

## Newton’s tangent {#newton}

Isaac Newton described his method in 1669, in a manuscript entitled “De analysi”, which was published only in 1711. The example was the equation $x^3-2x-5=0$: starting from the value 2, Newton wrote $x=2+p$, neglected the powers of $p$ higher than the first, obtained a correction and repeated the procedure on the new polynomial. In 1690 Joseph Raphson published a simpler version, which always worked on the starting polynomial, and in the eighteenth century Thomas Simpson gave the general formulation with derivatives, valid also for functions that are not polynomials. The name by which the method is known today recalls both Newton and Raphson.

## The roots in the complex plane {#cayley}

In 1879 Arthur Cayley asked from which points of the complex plane Newton’s method converges to each root of a polynomial. For a polynomial of degree two the answer is simple: the plane is divided into two halves, separated by the perpendicular bisector of the segment that joins the roots. For $z^3-1$ Cayley admitted that he had not managed to find the division. The problem was taken up again in 1918 by Gaston Julia and, in the same years, by Pierre Fatou, who studied the iterations of rational functions of the complex plane. The boundaries of the Newton basins for $z^3-1$ are today typical examples of the sets that bear Julia’s name, and computer pictures made their intricate structure visible only in the 1980s. In 2001 John Hubbard, Dierk Schleicher and Scott Sutherland showed how to choose a finite set of initial points from which Newton finds all the roots of a polynomial.

## Fixed points and contractions {#banach}

The idea of approximating a solution with successive iterations was used in 1890 by Émile Picard to prove the existence of the solutions of differential equations. In 1922 the Polish mathematician Stefan Banach, in his doctoral thesis, isolated its principle in abstract form: a contraction of a complete space into itself has a single fixed point, reached by every orbit. The contraction theorem is one of the most widely used results of analysis, because it turns many questions of existence into questions about the convergence of an iteration.

## From population to chaos {#caos}

In 1838 the Belgian mathematician Pierre-François Verhulst proposed the logistic equation to describe a population that grows up to a limit, in a continuous-time version. The discrete-time version became famous in 1976 with an article by Robert May in the journal “Nature”, entitled “Simple mathematical models with very complicated dynamics”: May showed biologists that a very simple model can produce equilibria, cycles and irregular behaviour as a single parameter varies. The year before, Tien-Yien Li and James Yorke had published an article with the title “Period three implies chaos”, and in the second half of the 1970s Mitchell Feigenbaum discovered that the intervals between successive bifurcations shrink with a ratio that tends to about 4.669, the same for many families of functions with a single maximum. As early as 1963 the meteorologist Edward Lorenz had observed, in a model of the atmosphere, the sensitivity to initial conditions that makes long-term predictions impossible.

## Rounding errors {#arrotondamento}

With the first electronic computers rounding errors became a practical problem. In 1948 Alan Turing published “Rounding-off errors in matrix processes”, in which he introduced the term “condition number” to measure the sensitivity of a linear system. James Wilkinson, who had worked with Turing, developed in the 1950s and 1960s the backward analysis of errors, gathered in 1963 in the book “Rounding Errors in Algebraic Processes”: instead of following every error forwards, one shows that the result calculated is the exact solution of a nearby problem. In 1985 the IEEE 754 standard for floating-point arithmetic was adopted, to which William Kahan made a decisive contribution, and which fixed common rounding rules for computers all over the world.

## Differentiating with machines {#duali}

In 1873 William Clifford introduced, while studying the geometry of movements in space, numbers of the form $a+b\epsilon$ with $\epsilon^2=0$, today called dual numbers. Their use for calculating derivatives on a computer arrived almost a century later. In 1964 Robert Wengert, an engineer at General Electric, published an article of two pages entitled “A simple automatic derivative evaluation program”: by breaking a function down into elementary operations, the program calculated the derivative together with the value. It is forward automatic differentiation, which today, together with its backward version, supports the training of neural networks.

## What remains {#bilancio}

Benvenuta points out that many ideas waited a long time for their final form: Heron’s mean became Newton’s method, Cayley’s problem waited for computers in order to be seen, Clifford’s numbers found a practical use ninety years later. Soravi observes that the first expedition, choosing a site with few measurements, had made an iteration of its own: a provisional choice, corrected by the data, until a sufficiently stable decision was reached.

## Check questions {#controllo}

::: esercizio Heron’s mean [base]
Apply Heron’s method twice for the square root of 2 starting from 1. What is the error of the second value?
>>> soluzione
The first step gives $\frac12(1+2)=\frac32$, the second $\frac12(\frac32+\frac43)=\frac{17}{12}\approx1.41667$, with an error of about $0.0025$.
:::

::: esercizio The tablet in decimals [base]
Convert into decimals the sexagesimal number 1;24,51,10, that is $1+\frac{24}{60}+\frac{51}{60^2}+\frac{10}{60^3}$.
>>> soluzione
$1+0.4+0.0141667+0.0000463\approx1.4142130$.
:::

::: esercizio Newton’s first step [medio]
Carry out one step of Newton’s method for $x^3-2x-5=0$ starting from $x_0=2$.
>>> soluzione
$f(2)=8-4-5=-1$ and $f'(2)=12-2=10$, so $x_1=2+\frac1{10}=2.1$.
:::

::: esercizio Cayley’s simple case [medio]
Apply two steps of Newton to $z^2-1$ starting from $z_0=2$. To which root does the orbit converge, and in which half of the plane is the initial point?
>>> soluzione
The step is $z_{n+1}=\frac12(z_n+1/z_n)$: $z_1=\frac12(2+\frac12)=1.25$ and $z_2=\frac12(1.25+0.8)=1.025$. The orbit converges to 1, and the initial point is in the half-plane to the right of the imaginary axis, which is the basin of the root 1.
:::
