---
id: m08
titolo: The buried notes of the Toto outpost
sottotitolo: Six mistakes found in the notebooks of an outpost abandoned after a landslide: a fraction taken for the root, an inverse looked for where there is none, a cube doubled by eye, an exchange of roots that breaks a relation, a divisibility deduced from the norms and a lifting attempted without the condition on the derivative
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: continued fractions and convergents; quadratic fields and norm; impossibility of doubling the cube; automorphisms of a field; Gaussian integers and units; Hensel lifting
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraphs “Una frazione che contiene la propria coda”, “Abitare un campo quadratico”, “Il cubo doppio e un ostacolo di grado tre”, “Quattro radici e soltanto quattro simmetrie”, “Norma, divisibilità e quattro unità” and “Sollevare una radice da una cifra alla successiva”; the notebooks of the outpost are invented
---
## A road covered by the landslide {#avamposto}

The Toto outpost was abandoned twenty-six years ago, after a season of exceptional rains: a landslide covered the road that linked it to the colony {{colonia}} and buried the lowest modules. The instruments have stayed in their places, covered by the dust of the moor. Ermelinda Saporiti obtains permission to take the class there, and in a cupboard that stayed dry Kesiro finds the notebooks of one of the researchers of that time, who in his free evenings practised on the new number systems. Beside many correct calculations there are six mistakes, and Ermelinda proposes analysing them one by one: each is a mistake that anyone may make.

## First mistake: a fraction declared equal to the root {#frazione}

The first notebook contains the sentence: “$99/70=\sqrt2$, checked with the calculator: both give 1.414”. The calculator showed three decimal places. With more digits, $99/70=1.4142857\ldots$ and $\sqrt2=1.4142135\ldots$: the two numbers differ at the fifth decimal place. Two numbers that coincide at a fixed precision may be different, and in this case they certainly are, because no fraction has square 2. The right calculation is that of the error: $99^2-2\cdot70^2=1$, so $99/70$ exceeds $\sqrt2$ by $1/(70^2(99/70+\sqrt2))$, about $7.2\cdot10^{-5}$. Ermelinda points out that the correct sentence, “$99/70$ approximates $\sqrt2$ from above with an error of less than $1/4900$”, says more than the wrong one.

## Second mistake: an inverse looked for among the integers {#inverso}

On the next page the researcher writes: “$3+\sqrt2$ is invertible in $\mathbb Q(\sqrt2)$, so it is a unit of $\mathbb Z[\sqrt2]$”. The first half is true, because every non-zero element of a field is invertible, and the inverse is $(3-\sqrt2)/7$. The second half confuses two environments. A unit of $\mathbb Z[\sqrt2]$ must have its inverse with integer coefficients, and this happens exactly when the norm is $\pm1$. Here the norm is $9-2=7$, and the inverse has coefficients $3/7$ and $-1/7$. Kesiro proposes a quick check to be kept in mind: before declaring a unit, work out the norm. With $1+\sqrt2$, of norm $-1$, the check succeeds, and the inverse $\sqrt2-1$ does have integer coefficients; with $3+\sqrt2$ it fails at once, without any need to write the inverse. Ermelinda adds that the same misunderstanding arises between the rational numbers and the integers: 3 is invertible among the rational numbers, with inverse $1/3$, and among the integers the only divisors of 1 are the numbers $1$ and $-1$.

## Third mistake: a cube doubled by eye {#cubo}

A folded sheet contains a very careful construction with straightedge and compass, entitled “Duplication of the cube”. The researcher constructs a segment $1.26$ times as long as the given edge, measures the result with a ruler and concludes that the problem is solved. The segment constructed is rational, and therefore constructible, but its cube is $1.26^3=2.000376$, different from 2. Ermelinda makes clear what the theorem states: the exact edge $\sqrt[3]2$ has degree 3 over the rational numbers, and a constructible length has a degree that is a power of 2. An approximate construction, however good, solves another problem. The correct sentence would be: “I have constructed an edge whose cube differs from 2 by less than four ten-thousandths”. Ermelinda observes that in the workshop an error of two hundredths of a percentage point on the volume would be negligible; the classical problem, however, asks for an exact equality, and it is to that request that the theorem replies.

## Fourth mistake: an exchange that breaks a relation {#scambio}

In the second notebook the researcher lists the “symmetries” of the field $\mathbb Q(\sqrt2,\sqrt3)$ and includes the exchange of $\sqrt2$ with $\sqrt3$, on the grounds that both are square roots. Kesiro applies the exchange to the equality $\sqrt2\cdot\sqrt2=2$ and obtains $\sqrt3\cdot\sqrt3=2$, that is $3=2$. An exchange that is allowed must preserve all the relations with rational coefficients, and so send every root of $x^2-2$ to a root of the same polynomial. The symmetries of the field are four: we choose the sign of $\sqrt2$ and the sign of $\sqrt3$, and that is all. Ermelinda observes that the mistake arises from looking at the symbols instead of the equations: two numbers “of the same type” may satisfy different equations.

## Fifth mistake: divisible norms, indivisible numbers {#norme}

A table in the third notebook lists divisibilities between Gaussian integers. One line says: “$2-i$ divides $2+i$, because the norms are equal, 5 and 5”. Divisibility of the norms is necessary: if $\beta$ divides $\alpha$, the norm of $\beta$ divides that of $\alpha$. The converse is false. The quotient
$$\frac{2+i}{2-i}=\frac{(2+i)^2}{5}=\frac{3+4i}{5}$$
has fractional coordinates, so $2-i$ does not divide $2+i$. The two numbers have the same norm without being associates. Multiplying $2-i$ by the four units we obtain $2-i$, $-2+i$, $1+2i$ and $-1-2i$, and none is $2+i$. Precisely this difference makes it possible to write 65 as a sum of two squares in two different ways. Kesiro looks for an example in which the quotient works: $1+i$ has norm 2, which divides the norm 4 of 2, and indeed $2/(1+i)=1-i$ has integer coordinates. The check on the norms says when a division is possible; only the calculation of the quotient says whether it works.

## Sixth mistake: a lifting without a derivative {#sollevamento}

The last notebook contains an attempt to build a root of $x^2=2$ among the 2-adic integers. The researcher notes that $0^2\equiv2\pmod2$ and writes: “by Hensel’s lemma the root lifts”. Then he looks in vain for the remainder modulo 4. Indeed $0^2=0$ and $2^2=4\equiv0$, while 2 would be needed. Hensel lifting requires the derivative of the polynomial at the initial root not to be divisible by $p$. For $f(x)=x^2-2$ the derivative is $2x$, which at $x=0$ is 0, and the condition is missing. Without the condition the conclusion may fall, and here it does. An opposite case confirms the weight of the condition. For $x^2-1$ modulo 2 the remainder 1 admits two continuations modulo 4, 1 and 3, and the uniqueness promised by the lemma is lost.

## Where the errors come from {#origine}

The class groups the six mistakes. The first and the third take an approximation for an equality, in one case between numbers and in the other between lengths. The second and the fifth take one environment for another: the field for the ring of its integers, divisibility of the norms for that of the numbers. The fourth and the sixth apply a procedure without checking its hypotheses: an exchange without verifying the relations, a lifting without verifying the derivative. Ermelinda proposes three questions to be asked in front of every new number system: is an equality or an estimate being stated? In which environment does each object live? Are the hypotheses of the theorem being used satisfied? Kesiro adds a fourth question, the one that the outpost’s researcher could have asked himself on every page: does the result pass an independent check?

## Check questions {#controllo}

::: esercizio An estimate in place of an equality [base]
Rewrite the sentence “$17/12=\sqrt2$” in a correct form, giving the direction and an estimate of the error.
>>> soluzione
$17^2-2\cdot12^2=1$, so $17/12$ exceeds $\sqrt2$, with an error of less than $1/144$, about $0.0069$. The actual value is about $0.0025$.
:::

::: esercizio Unit or not [base]
Establish which of $3+2\sqrt2$, $2+\sqrt2$ and $5+3\sqrt2$ are units of $\mathbb Z[\sqrt2]$.
>>> soluzione
The norms are $9-8=1$, $4-2=2$ and $25-18=7$. Only $3+2\sqrt2$ is a unit, with inverse $3-2\sqrt2$.
:::

::: esercizio A root that lifts [medio]
We have $3^2=9\equiv2\pmod7$. Check Hensel’s condition for $x^2-2$ and find the remainder modulo 49 that extends 3.
>>> soluzione
The derivative $2x$ is 6 at $x=3$, and 6 is coprime with 7. With $r_2=3+7c$ we need $9+42c\equiv2\pmod{49}$, that is $6c\equiv-1\equiv6\pmod7$, so $c=1$ and $r_2=10$. Indeed $100=2\cdot49+2$.
:::

::: esercizio Associates or not [medio]
The numbers $1+2i$ and $2+i$ have the same norm. Are they associates?
>>> soluzione
No. The quotient $(1+2i)/(2+i)=(1+2i)(2-i)/5=(4+3i)/5$ has fractional coordinates. The number $1+2i$ is instead an associate of $2-i$, because $i(2-i)=1+2i$.
:::
