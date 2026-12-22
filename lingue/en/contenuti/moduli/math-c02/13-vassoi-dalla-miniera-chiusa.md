---
id: m13
titolo: Trays from the closed mine
sottotitolo: [sottotitolo] Case of the colony discussed among the containers of an abandoned mine, whose metal sheets can become trays for the greenhouses, to translate a project into a polynomial of the third degree, find with Ruffini the dimensions that give a required volume and choose between different solutions with the constraints of the store
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: polynomials and degree; Ruffini's rule; rational roots of a polynomial; zeros and multiplicity; quadratic trinomial
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs “Division of polynomials and the meaning of the remainder” and “Zeros and multiplicity”; the measurements of the sheets are invented
c-r21: sqrt(21)
c-xb: (11-r21)/2
c-lb: 12-2*xb
---
## [tit] Sheets to be salvaged {#lamiere}

The Fodina Veris was abandoned twelve years ago, when the vein of ore in the coastal seabed ran out. Taking the ore into orbit required exceeding the planet’s escape velocity, {{vesc|1}} km/s, and the cost had by then exceeded the value of the load. The tanks, the containers and the idle machines are left. Gianmaria Tavernari, the storekeeper of {{colonia}}, has an idea: the walls of the containers are stainless steel sheets in excellent condition, and the greenhouses need trays for growing seedlings. The sheets, cut into squares with a side of 12 decimetres, could become trays without a lid: cut an equal small square out of each corner and fold the flaps upwards.

Ermanno Castelvetro and Lucilla Arcangeli join him at the mine to study the project. Gianmaria’s question is precise: the greenhouses ask for trays of 100 litres. How big should the small squares to be cut out be?

## The polynomial of the volume {#modello}

Let us call $x$ the side of the small squares cut out, in decimetres. When the flaps are folded, the tray has height $x$ and a square base of side $12-2x$, because two small squares are removed from each side of the sheet. The volume, in cubic decimetres, that is in litres, is
$$V(x)=x\,(12-2x)^2=4x^3-48x^2+144x.$$
Before calculating, Lucilla writes the domain. A side $x$ must be positive, and the base must have a positive side, so $12-2x>0$: the model makes sense for $0<x<6$. Outside that interval the polynomial still gives numbers, but it describes no tray at all.

## [tit] The largest tray {#massimo}

Gianmaria first asks which is the most capacious tray obtainable from one sheet. Lucilla tries a few values: $V(1)=100$, $V(2)=2\cdot64=128$, $V(3)=3\cdot36=108$. The maximum seems close to $x=2$. To find out whether 128 litres really is the maximum, she solves $V(x)=128$:
$$4x^3-48x^2+144x-128=0\quad\Longleftrightarrow\quad x^3-12x^2+36x-32=0.$$
The value $x=2$ is a zero, because $8-48+72-32=0$. Ruffini’s rule with 2 gives the quotient $x^2-10x+16=(x-2)(x-8)$, and so
$$x^3-12x^2+36x-32=(x-2)^2(x-8).$$
The zero $x=2$ is double. Remembering the meaning of multiplicity, the polynomial $V(x)-128$ touches zero at $x=2$ without changing sign: near 2 it is negative on both sides, because $(x-2)^2\ge0$ and $x-8<0$ in the domain. So $V(x)\le128$ for every $x$ in the domain, and the tray of 128 litres, with small squares of 2 dm, is the most capacious possible. The other zero, $x=8$, falls outside the domain. Lucilla notes with satisfaction that she has found a maximum without any method of calculus, with a factorisation alone.

## [tit] Two trays of one hundred litres {#cento}

Now the request of the greenhouses: $V(x)=100$.
$$4x^3-48x^2+144x-100=0\quad\Longleftrightarrow\quad x^3-12x^2+36x-25=0.$$
The candidate rational zeros are the divisors of 25: $\pm1,\pm5,\pm25$. With $x=1$ we obtain $1-12+36-25=0$. Ruffini with 1 gives the quotient $x^2-11x+25$. This trinomial cannot be factorised with integers, because no pair of integers has sum $-11$ and product 25; its zeros are
$$x=\frac{11\pm\sqrt{21}}{2},$$
that is about {{xb|2}} and about 7.79. The second falls outside the domain. Two solutions are left: $x=1$ and $x\approx{{xb|2}}$.

The two trays have the same volume and very different shapes:

| design | side of the small squares | base | height | volume |
|---|---|---|---|---|
| A | 1 dm | 10 dm × 10 dm | 1 dm | 100 L |
| B | {{xb|2}} dm | {{lb|2}} dm × {{lb|2}} dm | {{xb|2}} dm | 100 L |

## [tit] The choice {#scelta}

Neither of the two solutions is wrong, and the choice depends on the constraints. Gianmaria lists three of them. The racks of the greenhouses have shelves 2.5 dm apart, and a tray more than 2 dm high would leave the seedlings no room; design B, more than 3 dm high, is ruled out. Seedlings need surface more than depth, because the roots grow little in the first weeks: this too favours A. Finally, welding the vertical edges costs in proportion to their total length, $4x$, which is 4 dm for A and almost 13 for B.

Ermanno adds a constraint on the material. The sheet used is always the same, but the waste, that is the four small squares cut out, amounts to $4x^2$ square decimetres: 4 for A, more than 40 for B. With design A less steel is wasted, and the offcuts can become the labels of the trays.

The decision falls on A. Ermanno points out to Lucilla that the polynomial gave two mathematically valid solutions, and that only the external constraints, shelves, roots, welds, waste, made it possible to choose. A real case is solved like this: mathematics narrows the possibilities, knowledge of the context decides.

## [tit] Rectangular sheets {#rettangolari}

Some containers have rectangular walls, and Gianmaria asks whether the method also works with sheets of 12 decimetres by 8. The volume becomes
$$V(x)=x\,(12-2x)(8-2x),$$
and the domain shrinks to $0<x<4$, because the short side runs out first. Expanded, it is $4x^3-40x^2+96x$, again a polynomial of the third degree. Lucilla tries a few values: $V(1)=60$, $V(1.5)=67.5$, $V(2)=64$. The maximum lies between 1 and 2, close to 1.6, and is a little more than 67 litres. This time the check is less elegant than for the square sheet. Solving $V(x)=67.5$ gives two solutions close together in the domain, 1.5 and about 1.64, and no double zero: the maximum lies between the two, at an irrational point, and its exact value requires a method of calculus, which Lucilla will meet later on.

The comparison is instructive. With the square sheet the maximum coincided with a rational double zero, and algebra was enough to find it; with the rectangular one the maximum falls at an irrational point. Gianmaria decides to use the rectangular sheets for lower trays, with $x=1$, of 60 litres, meant for freshly sown seedlings.

## What remains {#bilancio}

The project has been translated into a polynomial of the third degree with a precise domain. Ruffini’s rule and the rational root criterion found the solutions; the domain discarded the meaningless ones; the multiplicity of a zero revealed the tray of greatest volume; the constraints of the store chose between two valid solutions. Gianmaria leaves with the list of containers to be dismantled, one for every thirty trays.

## Check questions {#controllo}

::: esercizio [blocco] An impossible volume [avanzato]
The greenhouses ask for trays of 150 litres made from the same sheets. What does Lucilla answer, and on which result of the module does she rely?
>>> soluzione
That it is impossible: it has been proved that $V(x)\le128$ for every $x$ in the domain, thanks to the factorisation $V(x)-128=4(x-2)^2(x-8)$, which in the domain is never positive. For 150 litres larger sheets are needed. Anyone who tries to solve $V(x)=150$ finds a single real zero, between 8 and 9, outside the domain: the polynomial reaches 150 only for values of $x$ that describe no tray at all.
:::

::: esercizio [blocco] Another sheet [avanzato]
With square sheets of side 6 dm, what side must the small squares have for a tray of 16 litres? Does the quotient trinomial have solutions in the domain?
>>> soluzione
$V(x)=x(6-2x)^2=16$, that is $4x^3-24x^2+36x-16=0$, or $x^3-6x^2+9x-4=0$. With $x=1$: $1-6+9-4=0$. Ruffini gives the quotient $x^2-5x+4=(x-1)(x-4)$, so $(x-1)^2(x-4)$. The domain is $0<x<3$: the only solution is $x=1$, and it is double, so 16 litres is the greatest volume for those sheets.
:::

::: esercizio [blocco] The domain of the tray [avanzato]
Why does the polynomial $V(x)=x(12-2x)^2$ give positive values for $x=7$ too, and what does this mean?
>>> soluzione
$V(7)=7\cdot(-2)^2=28$: the factor $12-2x$ is negative, but it appears squared, and the product is positive again. The number is meaningless for the problem, because a negative side of the base is impossible; the domain $0<x<6$ is part of the model, and a value of the polynomial outside the domain is no solution of the problem, even though it is a correct number.
:::
