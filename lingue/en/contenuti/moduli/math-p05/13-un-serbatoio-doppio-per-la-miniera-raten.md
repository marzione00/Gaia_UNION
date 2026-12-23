---
id: m13
titolo: A double tank for the Raten mine
sottotitolo: An advanced case on the reuse of an abandoned mine, where a cubic tank of double volume with respect to those left is needed; three solutions compared, the exact edge that straightedge and compass do not construct, the fractions that approximate it, Newton’s method that calculates it and the workshop’s tolerance that decides how much precision is needed
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: impossibility of doubling the cube; Newton's method in two distances; continued fractions and convergents; minimal polynomial and algebraic conjugates
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraphs “Il cubo doppio e un ostacolo di grado tre”, “Sollevare una radice da una cifra alla successiva” and “La correzione di Newton attraverso due distanze”; the reuse project and the constraints of the pump room are invented
---
## Tanks left in the mine {#serbatoi}

The Raten mine was closed twenty-two years ago, when the vein of copper and iron ran out. The cost of taking the ore beyond the planet’s escape velocity, 13.4 kilometres per second, had already exceeded the value of the load. In the galleries containers, machines at a standstill and a row of cubic steel tanks have remained, each with an inner edge of 1.60 metres. The colony {{colonia}} wants to turn the mine’s pump room into a water reserve for the greenhouses, and Fausto Caporaso has been given the task of designing it.

The water plan provides for a reserve of at least $2\cdot1.6^3=8.192$ cubic metres, double that of an existing tank. The pump room imposes two constraints: the ceiling is at 2.40 metres, and the free space between two pillars is 2.20 metres wide in both directions. Fausto brings the problem to Ermelinda Saporiti’s class, who at once recognises the workshop version of the Delian problem.

## Three solutions {#opzioni}

The class lists three solutions. The first is to connect two existing tanks with a pipe: the volume is exactly double, without any new construction. But two 1.60-metre cubes side by side take up 3.20 metres in one direction, more than the width available, and stacked they reach 3.20 metres in height, beyond the ceiling. The second is a tank with the same base as the old ones and double the height, 3.20 metres: the volume is double with rational measures, but this tank too goes beyond the ceiling.

The third is a new cubic tank, with edge $\ell$ such that $\ell^3=8.192$, that is $\ell=1.6\sqrt[3]2$. The cube is also the shape that, for the same volume, requires the least sheet metal: among boxes with a square base and the same volume, the surface is smallest when the height is equal to the side. Kesiro works out that the edge should be a little more than two metres, compatible both with the ceiling and with the distance between the pillars. The third solution is the only one that respects all the constraints, and the problem becomes: how long, in millimetres, must the edge be?

## An edge that cannot be constructed {#delo}

Kesiro recalls that the duplication of the cube is impossible. Ermelinda makes clear what the theorem says. The number $\sqrt[3]2$ has minimal polynomial $x^3-2$, of degree 3, and a length constructible with straightedge and compass has a degree that is a power of 2. The colony’s workshop, however, works with other tools. It cuts sheet metal with a numerically controlled machine that reads a length written in millimetres, with a tolerance of one millimetre. The theorem says that the exact edge cannot be obtained with a finite number of moves of straightedge and compass; for the workshop a sufficiently close decimal number is enough.

The polynomial $x^3-2$ has three roots: one real, $\sqrt[3]2\approx1.26$, and two complex conjugates, obtained by multiplying the real root by the non-real cube roots of unity. The three roots are the algebraic conjugates of $\sqrt[3]2$, and only one is a length. The calculation has to find that one.

## Fractions for the edge {#frazioni}

A first road is that of fractions. The continued fraction of $\sqrt[3]2$ begins with the terms 1, 3, 1, 5, 1, 1, 4, and its convergents are
$$1,\quad\frac43,\quad\frac54,\quad\frac{29}{23},\quad\frac{34}{27},\quad\frac{63}{50},\quad\frac{286}{227},\ \dots$$
Unlike the square root of two, the terms do not repeat periodically, because $\sqrt[3]2$ has degree 3, and there is no simple rule either that generates the convergents one from another. The class obtains them from a decimal value of $\sqrt[3]2$ calculated beforehand.

With $5/4$ the edge would be 2.000 metres and the volume 8.000 cubic metres, 2.3 per cent less than required: unacceptable, because the water plan asks for at least double. With $29/23$ the edge would be about 2.0174 metres, a millimetre and a half more than necessary. With $63/50=1.26$ the edge is $1.6\cdot1.26=2.016$ metres, and the cube of $1.26$ is $2.000376$: the volume exceeds the one required by less than two ten-thousandths. The exact edge is about 2.01587 metres, and the fraction $63/50$ is wrong by little more than a tenth of a millimetre.

## Newton and the cube root {#newton}

Fausto asks for a method that does not depend on a value already known. Ermelinda proposes Newton’s method for $f(x)=x^3-2$: from the tangent to the graph at the point $x$ the correction is obtained
$$x_{\text{new}}=x-\frac{x^3-2}{3x^2}=\frac{2x+2/x^2}{3}.$$
Starting from $x_0=1.25$ we obtain $x_1=1.26$, then $x_2\approx1.2599210548$, then $x_3\approx1.2599210499$, which already has ten correct digits. The right digits roughly double at every step, because the new error is proportional to the square of the old error. Kesiro notes that the first step has produced precisely the convergent $63/50$.

Ermelinda recalls that the same formula can be read with the $p$-adic distance. Among the 5-adic integers, $3^3=27$ is congruent to 2 modulo 25, and the derivative $3x^2$ at $x=3$ is 27, a number coprime with 5. Starting from 3, Newton’s formula builds a cube root of 2 among the 5-adic integers: the first step gives $56/27$, whose cube differs from 2 by $136250/19683$, a number divisible by $5^4$. In the real numbers and among the 5-adic ones the formula is the same; what changes is the distance in which the error is squared. The 5-adic root, however, is not a length, and for the tank only the real root counts.

## The decision {#decisione}

It remains to choose the precision. The machine cuts with a tolerance of one millimetre in 2016 millimetres, that is with a relative error of about five ten-thousandths in the edge and of about one and a half thousandths in the volume, because the volume depends on the cube of the edge. The welding of the sheets takes away a few more millimetres. Fausto decides to cut the sheets at 2018 millimetres, to have the inner edge of 2016 after welding, and to check the volume by filling the tank with a water meter.

Ermelinda points out the hierarchy of precisions. The convergent $5/4$ is insufficient. The convergent $63/50$ is wrong by less than the machine’s tolerance. Newton’s value with ten digits is needlessly precise: no tool in the colony distinguishes the tenth decimal place. The right choice is the simplest among those that lie within the tolerance, and here it coincides with the first Newton step.

## What the exact construction teaches {#esatto}

Kesiro asks whether the theorem on the duplication of the cube is then useless. Ermelinda answers that the theorem says something precise about the nature of $\sqrt[3]2$: it is a number of degree 3, which no chain of square roots reaches. This is why no drawing with straightedge and compass, however ingenious, gives the exact edge, and whoever looked for such a construction would be wasting their time. The theorem instead leaves arithmetic intact: continued fractions and Newton’s method approximate $\sqrt[3]2$ with any precision, and the practical problem comes down to choosing which precision is needed. Fausto concludes that the abandoned mine has taught him two trades, that of someone who knows what cannot be done exactly and that of someone who knows how close it is necessary to come.

## Check questions {#controllo}

::: esercizio A Newton step [base]
Apply the formula $x\mapsto(2x+2/x^2)/3$ once starting from $x=1.3$, and compare the result with $\sqrt[3]2\approx1.25992$.
>>> soluzione
$1.3^2=1.69$ and $2/1.69\approx1.1834$. We obtain $(2.6+1.1834)/3\approx1.2611$, with an error of about $0.0012$ against the initial $0.04$.
:::

::: esercizio The box with a square base [medio]
A closed box has a square base of side $a$ and height $h$, with a volume of 8.192 cubic metres. Compare the surface of the cube with an edge of 2.016 metres with that of the box with a base of 2.2 metres per side.
>>> soluzione
The cube has surface $6\cdot2.016^2\approx24.39$ square metres. The box has height $8.192/4.84\approx1.693$ metres and surface $2\cdot4.84+4\cdot2.2\cdot1.693\approx24.58$ square metres, about 0.8 per cent more.
:::

::: esercizio The edge of a triple tank [medio]
What edge should a cubic tank of triple volume with respect to those of the mine have? Use two Newton steps for $x^3-3$ starting from $1.4$.
>>> soluzione
The formula is $x\mapsto(2x+3/x^2)/3$. From $1.4$ we obtain about $1.4435$, then about $1.44225$, close to $\sqrt[3]3\approx1.44225$. The edge is $1.6\cdot1.44225\approx2.308$ metres, below the ceiling of the pump room and wider than the space between the pillars.
:::
