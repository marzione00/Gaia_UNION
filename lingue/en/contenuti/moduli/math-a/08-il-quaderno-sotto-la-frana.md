---
id: m08
titolo: The notebook under the landslide
sottotitolo: In the calculation notebook of an outpost partly buried by a landslide, six errors about zeros and signs: a cancellation that forgets the domain, a double zero treated as a crossing, a zero coefficient skipped in Ruffini’s rule, Descartes’ rule read as a promise, a forgotten rational candidate and an inequality divided by a factor of unknown sign
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: cancellations and excluded points; sign change and parity of the multiplicity; Ruffini's rule; Descartes' rule of signs; rational root test; polynomial inequalities
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraphs “Multiplicity and change of sign”, “Rational roots and quadratic factors” and “Cancellations and excluded points”, and worked exercises A.02, A.04, A.07, A.10 and A.11
---
## The buried outpost {#avamposto}

The Excubitorium Lone was abandoned twenty-seven years ago. After a season of heavy rains a landslide covered the road and the lowest modules, and the colony {{colonia}} decided not to reopen it. In the upper modules, still accessible, the instruments have stayed where they were, under a layer of dust that has come down from the hills. Tiberio Sangalli, who studies the erosion of slopes, has recovered there the researchers’ calculation notebook, full of the models with which they tried to predict landslides. He brings it to the school, because Graziella Ingrassia has asked him for material for a lesson on errors.

The notebook is written with care, and contains six errors. The class must find them, explain them and indicate for each the check that would have revealed it.

## First error: the excluded point {#escluso}

One page solves $\dfrac{x^2-9}{x-3}=6$. The researcher factorises $x^2-9=(x-3)(x+3)$, simplifies and obtains $x+3=6$, that is, $x=3$, and writes it as the solution. The fraction, however, is defined only for $x\neq3$, where the denominator is different from zero: the simplification is valid on the domain, and the value found is excluded from it. The equation has no solutions. The check is to write the domain before simplifying, and to substitute the solution found in the original equation: at $x=3$ the fraction becomes $0/0$, which has no value.

## Second error: the double zero crossed {#doppio}

Another page solves $(x-2)^2(x+1)>0$. The researcher marks the zeros $-1$ and 2, and alternates the signs at every zero: positive to the right of 2, negative between $-1$ and 2, positive to the left of $-1$. The solution that he writes is $(-\infty;-1)\cup(2;+\infty)$. The alternation is valid only for zeros of odd multiplicity. The factor $(x-2)^2$ is positive on both sides of 2, and the sign of the product, for $x\neq2$, is that of $x+1$: positive for $x>-1$. The correct solution is $(-1;2)\cup(2;+\infty)$, that is, all the $x>-1$ except 2, where the product is zero and the strict inequality is not satisfied. The check is a trial value: $x=0$ gives $4\cdot1=4>0$, and contradicts the negative sign between $-1$ and 2.

## Third error: the forgotten zero coefficient {#ruffini}

To divide $x^3-7x+6$ by $x-1$, the researcher writes in the Ruffini table the coefficients 1, $-7$, 6, forgetting that the term in $x^2$ is missing. He obtains the row 1, $-6$, 0, and concludes that the quotient is $x-6$. The quotient of a third-degree polynomial divided by a first-degree one must have degree two: this already signals the error. With the complete coefficients, 1, 0, $-7$, 6, the row becomes 1, 1, $-6$, 0, and the quotient is $x^2+x-6=(x+3)(x-2)$. The polynomial factorises as $(x-1)(x-2)(x+3)$. The check is to count the coefficients: a polynomial of degree $n$ has $n+1$ of them, including the zero ones.

## Fourth error: Descartes as a promise {#cartesio}

For $x^2-2x+3$ the notebook counts two changes of sign and writes: “two positive roots”. Descartes’ rule says that the positive roots are two or none, that is, the number of changes or a number less than it by an even amount. The discriminant, $4-12=-8$, is negative: the polynomial has no real roots, and there are no positive roots. The check is to remember that the rule gives an upper limit and the parity of the number, and that a direct calculation must decide between the possibilities.

## Fifth error: the forgotten candidate {#candidato}

For $2x^3+3x^2-1$ the researcher lists the rational candidates $\pm1$, finds the zero $-1$ and writes that the other roots “are irrational”. The rational root criterion asks for numerators that divide the constant term and denominators that divide the leading coefficient, here 2: the candidates are $\pm1$ and $\pm\tfrac12$. With $x=\tfrac12$ we obtain $\tfrac14+\tfrac34-1=0$. Ruffini with the root $-1$ gives the quotient $2x^2+x-1=(2x-1)(x+1)$, and the polynomial is $(x+1)^2(2x-1)$: $-1$ is a double zero and $\tfrac12$ a simple zero, both rational. The check is to write the candidates with both conditions, and to calculate the discriminant of the quotient before declaring it irreducible: here it is $1+8=9$, a perfect square.

## Sixth error: the division by a factor of unknown sign {#divisione}

The last page solves $(x-4)(x+1)>2(x-4)$. The researcher divides both sides by $x-4$ and obtains $x+1>2$, that is, $x>1$. Dividing an inequality by a quantity keeps its direction only if the quantity is positive, and $x-4$ changes sign at 4. The correct road brings everything to one side and takes out the common factor: $(x-4)(x+1)-2(x-4)>0$, that is, $(x-4)(x-1)>0$. The product is positive outside the roots: $x<1$ or $x>4$. The result of the notebook included, for example, $x=2$, where the first side is $-6$ and the second $-4$, and the inequality is false. The check is never to divide by an expression with the variable without studying its sign, and to try a value of the solution found.

## A correct page {#corretta}

Among the wrong pages there is one that is exemplary, and Graziella shows it to the class as a model. The researcher had to establish for which values of the rain index $p$ his indicator of instability $\dfrac{(p-1)(p-6)}{p-4}$ was positive or zero. He first writes the domain, $p\neq4$; then he lists the critical points in order, 1, 4 and 6; he builds the table with the signs of $p-1$, $p-6$ and $p-4$ in each of the four intervals; and he multiplies the signs. He obtains negative for $p<1$, positive between 1 and 4, negative between 4 and 6, positive beyond 6. He adds the zeros of the numerator, 1 and 6, which belong to the domain, and excludes 4. The solution, $[1;4)\cup[6;+\infty)$, is followed by a check: with $p=2$ the indicator is $\tfrac{1\cdot(-4)}{-2}=2$, positive, as expected. In the margin the researcher notes that the value 4 of the index corresponds to an event never observed, and that there the model loses its meaning. Ilde observes that the correct page follows the same steps that, when skipped, produced the errors of the others.

## Where the errors come from {#origine}

Graziella groups the errors into three families. The first and the sixth forget a condition on the variable: the domain of the fraction, the sign of the factor by which we divide. The second and the fourth apply a rule beyond its hypotheses: the alternation of the signs without looking at the multiplicity, Descartes’ rule as if it gave the exact number. The third and the fifth are errors of listing: a zero coefficient skipped, a denominator forgotten. For all of them the most effective check is the same: a trial value substituted in the original expression.

Tiberio adds an observation about the models of the notebook. Even the correct pages predicted the landslides only in part: the rains of that season exceeded every value recorded before, and the researchers’ polynomials, built on the data of the previous years, were silent about everything that lay beyond those data. A correct calculation on a model that does not cover the real case remains a correct calculation, and a wrong prediction.

## What remains {#bilancio}

A fraction is simplified on its domain, and the solutions must be compared with the excluded points. The sign alternates only at zeros of odd multiplicity. In Ruffini’s rule all the coefficients are written, even the zero ones. Descartes’ rule gives possibilities, never certainties. The rational candidates have numerators from the constant term and denominators from the leading coefficient. An inequality is not divided by an expression of unknown sign. Tiberio takes the notebook back to the archive, with the class’s corrections attached.

## Check questions {#controllo}

::: esercizio A rational equation [base]
Solve $\dfrac{x^2-1}{x+1}=-2$.
>>> soluzione
Domain $x\neq-1$. On the domain the fraction is equal to $x-1$, and $x-1=-2$ gives $x=-1$, excluded. No solutions.
:::

::: esercizio Complete Ruffini [base]
Divide $x^3-4x+3$ by $x-1$ with Ruffini’s rule.
>>> soluzione
Coefficients 1, 0, $-4$, 3. Row: 1, 1, $-3$, remainder 0. Quotient $x^2+x-3$.
:::

::: esercizio An inequality not to be divided [base]
Solve $x(x-3)\ge2x$.
>>> soluzione
$x(x-3)-2x\ge0$, that is, $x(x-5)\ge0$: solution $x\le0$ or $x\ge5$. Dividing by $x$ the interval of the negatives would have been lost.
:::

::: esercizio Descartes under control [base]
Apply Descartes’ rule to $x^3+2x^2+x+5$. How many positive roots does it have?
>>> soluzione
Signs $+$, $+$, $+$, $+$: no changes, so no positive roots. Indeed for $x>0$ all the terms are positive.
:::

::: esercizio The fractional candidate [base]
Check that $\tfrac13$ is a root of $3x^3-x^2+3x-1$ and factorise the polynomial.
>>> soluzione
$3\cdot\tfrac1{27}-\tfrac19+1-1=0$. Taking out the common factor: $x^2(3x-1)+(3x-1)=(3x-1)(x^2+1)$. The only real root is $\tfrac13$.
:::
