---
id: m06
titolo: The volume of the tanks
sottotitolo: [sottotitolo] Worked example on the travertine terraces that step down the slope, to build step by step a polynomial that gives the volume of water in each pool, evaluate it, add it up, invert it with Ruffini’s rule and check its units
tipo: esempio
livello: applica
minuti: 35
luogo: raro:travertino
concetti: polynomials and degree; operations with monomials and polynomials; Ruffini's rule; rational roots of a polynomial; identity and checking by expansion
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs “Monomials and polynomials”, “Distributivity generates products” and “Division of polynomials and the meaning of the remainder”; the measurements of the pools are invented
c-v2: 2^2*(2+3)/4
c-v3: 3^2*(3+3)/4
c-v4: 4^2*(4+3)/4
c-v5: 5^2*(5+3)/4
c-s4: 2*4^2+4.5*4
---
## [tit] Nine pools on the slope {#vasche}

The Scalae Bequa are nine travertine pools that step down a slope, a few kilometres from {{colonia}}. The groundwater, rich in carbon dioxide, dissolves limestone at depth; when it comes to the surface it loses the gas, and calcium carbonate precipitates and forms the rims of the pools. The rims grow faster where the water flows quickly, and so the pools rise and stay full. Gianmaria Tavernari, the storekeeper, would like to know how much water they contain in all: if the desalination plant broke down, the terraces could serve as a reserve for irrigating the greenhouses.

Lucilla Arcangeli offers to do the calculation. She has measured the nine pools with a tape and a graduated rod, and has noticed a regularity: the length of each pool exceeds its width by about 3 metres, and the mean depth is about a quarter of the width. The wider pools are also deeper, because the rims grow together with the walls. The model is approximate, and Lucilla declares it as a hypothesis.

## [tit] First step: the polynomial of the volume {#polinomio}

Let us call $x$ the width of a pool, in metres. Then the length is $x+3$ and the depth $x/4$. Treating the pool as a rectangular box, the volume is the product of the three dimensions:
$$V(x)=x\cdot(x+3)\cdot\frac x4=\frac{x^2(x+3)}{4}=\frac{x^3+3x^2}{4}.$$
The volume is a polynomial of the third degree in $x$, as we expect for a quantity measured in cubic metres. The check on the units confirms it: metres times metres times metres give cubic metres. The check with a convenient value confirms the expansion: with $x=2$ the factorised form gives $4\cdot5/4=5$, the expanded one $(8+12)/4=5$.

## [tit] Second step: evaluating {#valutare}

The measured widths go from 2 to 5 metres. Lucilla works out the volume for four typical values:

| width $x$ (m) | length (m) | depth (m) | volume $V(x)$ (m³) |
|---|---|---|---|
| 2 | 5 | 0.5 | {{v2|1}} |
| 3 | 6 | 0.75 | {{v3|1}} |
| 4 | 7 | 1 | {{v4|1}} |
| 5 | 8 | 1.25 | {{v5|1}} |

The table shows a fact that the polynomial explains: doubling the width from 2 to 4 metres takes the volume from {{v2|0}} to {{v4|0}} cubic metres, almost six times as much. For large widths the term $x^3/4$ prevails over $3x^2/4$, and the volume grows roughly as the cube of the width: the large pools count much more than the small ones. For the total, Lucilla adds the volumes of the nine pools with the widths measured one by one; the result is about 160 cubic metres, that is 160,000 litres.

## [tit] Third step: the inverse problem {#inverso}

Gianmaria asks a question in the opposite direction: the emergency tank of the greenhouses holds 28 cubic metres. How wide should a pool be, according to the model, to hold the same quantity? We have to solve
$$\frac{x^3+3x^2}{4}=28,\qquad\text{that is}\qquad x^3+3x^2-112=0.$$
It is an equation of the third degree. The polynomial has integer coefficients, leading coefficient 1 and constant term $-112$, and so any rational zeros it has are divisors of 112. Lucilla starts from the values that are plausible for a width, that is from the small positive divisors: 1, 2, 4, 7, 8. With $x=4$ she obtains $64+48-112=0$. Ruffini’s table with 4:

| coefficient | 1 | 3 | 0 | −112 |
|---|---|---|---|---|
| product by 4 | | 4 | 28 | 112 |
| sum | 1 | 7 | 28 | 0 |

The quotient is $x^2+7x+28$. Are there two numbers with sum 7 and product 28? The pairs of positive integers with product 28 are 1 and 28, 2 and 14, 4 and 7, with sums 29, 16 and 11; no pair gives 7, and indeed the quotient is never zero for real $x$, because $x^2+7x+28=(x+3.5)^2+15.75$, a sum of a square and a positive number. The only real solution of the equation is $x=4$, consistent with the table in the second step: a pool 4 metres wide, 7 long and 1 deep holds 28 cubic metres.

## [tit] Fourth step: the walls to be sealed {#pareti}

To use the pools as a reserve the cracks in the travertine would have to be sealed with a resin. How much surface has to be treated in one pool? The bottom measures $x(x+3)$; the two long walls $2\cdot(x+3)\cdot\frac x4$; the two short walls $2\cdot x\cdot\frac x4$. Adding and collecting terms:
$$S(x)=x^2+3x+\frac{x^2+3x}{2}+\frac{x^2}{2}=2x^2+4.5x.$$
The surface is a polynomial of the second degree, consistent with the fact that it is measured in square metres. For $x=4$ it is $32+18={{s4|0}}$ square metres.

## [tit] How far off the box is {#errore}

Gianmaria asks how far the 160 cubic metres can be trusted. Lucilla distinguishes two kinds of error. The first comes from the measurements: widths and depths were read with a tape and a rod, and an error of a few centimetres on a pool 4 metres wide amounts to about one per cent of the width, and to about three per cent of the volume, because the volume depends on the cube of the width. The second comes from the model: travertine pools have rounded rims and a concave bottom, and the box fills them even in the corners where there is no water.

To estimate the second error Lucilla empties a small pool with a calibrated pump and measures the water taken out: 4.1 cubic metres against the 5 predicted by the model, that is about a fifth less. If the gap holds for all the pools, the true reserve is close to 130 cubic metres. Lucilla leaves the polynomial unchanged, since it is still useful for comparing the pools with one another, and adds to the report a measured correction factor, 0.8, with the warning that it was obtained from a single pool. A simple algebraic model and a declared empirical factor are often more honest than a complicated model that pretends to know everything.

## What remains {#bilancio}

The example has gone through four operations on polynomials: building them from a geometric model, evaluating them for given values, solving a polynomial equation with the rational root criterion and Ruffini’s rule, adding and collecting terms for a surface. Every result was checked with the units and with a convenient value. Gianmaria writes the 160 cubic metres into the emergency plan, with the warning that the model of the pools as boxes overestimates the volume, because the travertine rims are rounded and the bottom is uneven.

## Check questions {#controllo}

::: esercizio [blocco] A wider pool [medio]
With Lucilla’s model, what is the volume of a pool 6 metres wide? How many times the volume of the pool 3 metres wide is it, and why is the ratio different from 2?
>>> soluzione
$V(6)=36\cdot9/4=81$ m³, and $V(3)=13.5$ m³: the ratio is 6. The volume is a polynomial of the third degree, and doubling the width multiplies the term $x^3$ by 8 and the term $3x^2$ by 4. The overall ratio lies between 4 and 8, and here it is 6; thinking that it doubles would mean treating the volume as a quantity of the first degree.
:::

::: esercizio [blocco] Another tank [medio]
Which width gives, according to the model, a volume of 50 m³? Use the rational root criterion.
>>> soluzione
$x^3+3x^2=200$, that is $x^3+3x^2-200=0$. The positive divisors of 200 to be tried are 1, 2, 4, 5, 8, 10. With $x=5$ we have $125+75-200=0$. Ruffini with 5 gives the quotient $x^2+8x+40=(x+4)^2+24$, always positive: the only real solution is $x=5$, in agreement with the table.
:::
