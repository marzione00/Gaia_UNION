---
id: m10
titolo: Ruffini's scheme at the Mois outpost
sottotitolo: The recorder of the outpost that studies erosion converts every reading of turbidity into a concentration of sediments with a fourth-degree polynomial; Ruffini’s scheme evaluates it with four multiplications instead of ten, supplies the quotient at the same time, checks the candidate zeros and reduces rounding errors
tipo: strumento
livello: applica
minuti: 35
luogo: sito:avamposto
concetti: Ruffini's rule; remainder theorem; zeros of a polynomial; factorisation and zeros; rational root test
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, worked exercise A.10; chapter “Algebra”, paragraphs on the remainder theorem and on Ruffini’s rule; William George Horner, A new method of solving numerical equations of all orders, Philosophical Transactions, 1819; the calibration polynomial is invented
---
## The recorder of the sediments {#registratore}

The Excubitorium Mois stands 1.9 km from the base of {{colonia}}, and the six researchers who work there study the erosion of the slopes, the transport of sediments and the endemic species Hexaponeella collina. In the stream that comes down from the hills Tiberio Sangalli has installed a probe that measures the turbidity of the water, that is, how much the water scatters light, ten times a second. The quantity of interest is another one: the concentration of the suspended sediments, in grams per litre. In the laboratory Tiberio has calibrated the probe, and has found that a good relation between the reading $T$ of the probe and the concentration $C$ is a fourth-degree polynomial:
$$C(T)=0.002\,T^4-0.05\,T^3+0.4\,T^2+1.2\,T+0.5.$$
The recorder of the outpost is old and slow, and must convert every reading before the next one arrives. Ilde Vaccari, visiting with Graziella Ingrassia, asks how it manages to keep up.

## Counting the operations {#operazioni}

Evaluating the polynomial in the most obvious way means calculating the powers of $T$, multiplying them by the coefficients and adding. Calculating every power from scratch, $T^4$ requires three multiplications, $T^3$ two, $T^2$ one, and then four multiplications by the coefficients are needed: ten in all, plus four additions. Keeping the powers already calculated we go down to seven multiplications. The recorder makes four.

The trick lies in taking out common factors: 
$$C(T)=\Big(\big((0.002\,T-0.05)\,T+0.4\big)\,T+1.2\Big)\,T+0.5.$$
We start from the leading coefficient, multiply by $T$, add the next coefficient, and repeat. These are exactly the steps of Ruffini’s rule, where the number by which we multiply is the value of $T$. For a polynomial of degree $n$ we need $n$ multiplications and $n$ additions.

## An example with the probe {#esempio}

With a reading $T=10$, the Ruffini table with the coefficients 0.002, $-0.05$, 0.4, 1.2 and 0.5 gives:

| | 0.002 | $-0.05$ | 0.4 | 1.2 | 0.5 |
|---|---|---|---|---|---|
| $T=10$ | | 0.02 | $-0.3$ | 1 | 22 |
| | 0.002 | $-0.03$ | 0.1 | 2.2 | 22.5 |

The last number is the value: $C(10)=22.5$ g/L. Ilde checks with the powers: $0.002\cdot10{,}000-0.05\cdot1000+0.4\cdot100+12+0.5=20-50+40+12+0.5=22.5$. The same number, with more effort. Graziella points out that the result is the remainder of the division of $C(T)$ by $T-10$, as the remainder theorem says, and that the intermediate numbers of the row, 0.002, $-0.03$, 0.1 and 2.2, are the coefficients of the quotient.

## Fewer rounding errors {#arrotondamenti}

The recorder works with few digits, and every operation rounds the result. The method of the powers adds large numbers of opposite sign, such as 20, $-50$ and 40, to obtain a result smaller than some of them: the rounding errors on the large numbers weigh heavily on the result. Ruffini’s scheme keeps the intermediate numbers smaller, and makes fewer operations, so it accumulates fewer errors. Tiberio has compared the two roads on the recorder, with four significant figures: the scheme always gives the correct value to the third figure, the powers sometimes get the second wrong for high readings.

## The tool for looking for zeros {#zeri}

The same scheme serves to try the candidates for a zero. Tiberio, for another model, that of the volume of sediment deposited in a basin as a function of time, has to solve $t^3-6t^2+11t-6=0$. The rational root criterion gives the candidates $\pm1,\pm2,\pm3,\pm6$. The scheme with $t=1$, on the coefficients 1, $-6$, 11, $-6$, produces 1, $-5$, 6 and remainder 0: $t=1$ is a zero, and the quotient is $t^2-5t+6=(t-2)(t-3)$. The polynomial factorises as $(t-1)(t-2)(t-3)$ with a single table and a second-degree factorisation. Every candidate tried costs three multiplications, and when the remainder is zero it leaves us with the quotient ready for the next step.

## The repeated scheme {#ripetuto}

Tiberio shows a less well-known use of the scheme. The readings of the probe, on normal days, stay close to 10, and he is interested in knowing how the concentration changes for small deviations from that value. We start again from the quotient just found, 0.002, $-0.03$, 0.1, 2.2, and divide it once more by $T-10$: the row gives 0.002, $-0.01$, 0, and remainder 2.2. Dividing the new quotient again we obtain the remainder 0.1, then the remainder 0.03, and the leading coefficient 0.002 is left. The successive remainders are the coefficients of the polynomial written in powers of $T-10$:
$$C(T)=22.5+2.2\,(T-10)+0.1\,(T-10)^2+0.03\,(T-10)^3+0.002\,(T-10)^4.$$
Ilde checks with $T=11$: $22.5+2.2+0.1+0.03+0.002=24.832$, and with the powers the same number is obtained. The new form says at once that, near 10, every additional unit of reading is worth about 2.2 g/L, and that the other terms count for little as long as the deviation is small: for $T=10.5$ the terms after the second add up to about 0.03 g/L. It is the same polynomial, rewritten around the point that matters, with four Ruffini tables.

## Two quick checks {#controlli}

Tiberio uses two checks that require no tables. The value at 1 is the sum of the coefficients: for the calibration of the probe, $C(1)=0.002-0.05+0.4+1.2+0.5=2.052$, and the scheme with $T=1$ must give the same number. The value at $-1$ is the sum of the coefficients with the signs alternated starting from the constant term. If the sum of the coefficients of a polynomial is zero, 1 is a zero, and the factor $x-1$ is extracted at once: it is the case of $t^3-6t^2+11t-6$, whose sum of coefficients is $1-6+11-6=0$. Ilde adds the check to her list: before trying the candidates with the scheme, look at the sum of the coefficients.

## The scheme and the sign table {#tabella}

For the intervals in which the concentration exceeds a threshold, Tiberio can avoid solving fourth-degree equations, because the scheme calculates in a few instants a hundred values of the calibration, one for every possible reading of the probe, and the sign table of $C(T)-s$, with $s$ the threshold, is read directly from the values. Where two consecutive values have opposite signs there is a zero, and there the recorder makes the calculations denser. Ilde observes that the scheme, born for dividing, has become a tool for exploring: evaluating is the first step of every search for zeros.

## A double history {#storia}

Ilde has read at the colony that the scheme has different names in different countries. Paolo Ruffini described it in 1804, in a memoir on the determination of the roots of numerical equations; William George Horner presented it to the Royal Society in 1819, as part of a method for approximating roots. Equivalent procedures were known centuries earlier to Chinese mathematicians, who used them to extract roots of numerical equations. The tool was born several times for the same reason: those who calculated by hand wanted to make as few operations as possible.

## What remains {#bilancio}

Ruffini’s scheme evaluates a polynomial of degree $n$ with $n$ multiplications and $n$ additions, taking out the variable starting from the leading coefficient. The last number of the row is the value of the polynomial, that is, the remainder of the division by $x-r$, and the others are the coefficients of the quotient. The method is fast, reduces rounding errors and serves to try the candidate zeros, leaving the quotient ready. The recorder of the outpost goes on converting ten readings a second, four multiplications at a time.

## Check questions {#controllo}

::: esercizio Evaluating with the scheme [medio]
Evaluate $P(x)=2x^4-3x^3+x-5$ at $x=2$ with Ruffini’s scheme, and write the quotient of the division by $x-2$.
>>> soluzione
Coefficients 2, $-3$, 0, 1, $-5$. Row: 2, 1, 2, 5, remainder 5. $P(2)=5$; quotient $2x^3+x^2+2x+5$.
:::

::: esercizio Counting the multiplications [medio]
How many multiplications are needed to evaluate a polynomial of degree 10 with the scheme, and how many calculating every power from scratch?
>>> soluzione
With the scheme 10. From scratch, the powers require $9+8+\dots+1=45$ multiplications, plus 10 for the coefficients: 55.
:::

::: esercizio A zero among the candidates [medio]
Factorise $x^3-2x^2-5x+6$ by trying the candidates with the scheme.
>>> soluzione
Candidates $\pm1,\pm2,\pm3,\pm6$. With 1: row 1, $-1$, $-6$, remainder 0. Quotient $x^2-x-6=(x-3)(x+2)$. Factorisation $(x-1)(x-3)(x+2)$.
:::

::: esercizio The sum of the coefficients [medio]
Without tables, decide whether 1 or $-1$ are zeros of $2x^4-3x^3-x^2+3x-1$.
>>> soluzione
Sum of the coefficients $2-3-1+3-1=0$: 1 is a zero. With $-1$: $2+3-1-3-1=0$: $-1$ is a zero too.
:::
