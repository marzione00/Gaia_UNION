---
id: m08
titolo: The accounts of the Domus vitreae Arver
sottotitolo: [sottotitolo] Colonist’s error reconstructed from the calculation notebook of an abandoned greenhouse, where five wrong algebraic steps had produced wrong orders of water and materials, to recognise the forgotten double product, the cancelled addends, the lost domain, the sign in front of the bracket and the multiplied exponents
tipo: errore
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: notable products; algebraic fractions and domain; operations with algebraic fractions; operations with monomials and polynomials; zero-product property
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs “Distributivity generates products”, “Algebraic fractions and domain” and “Zeros and multiplicity”
---
## [tit] Gustavo’s notebook {#quaderno}

The Domus vitreae Arver were abandoned seventeen years ago. A parasitic fungus had ruined three harvests in a row, and the cost of the water, which arrived through a long and fragile pipeline from {{colonia}}, had by then exceeded the value of the harvest, even though the light of the star was enough for the crops. Among the empty benches Marisa Odescalchi has found the calculation notebook of Gustavo Fioravanti, the last person in charge, who now works at the harbour workshop. She takes it to Ludovica Braghieri, because some of the sums look strange to her, and with Lucilla Arcangeli the three of them read it through page by page.

The notebook contains five algebra mistakes. None is serious on its own, and each of them produced a wrong order to the store. Gustavo, consulted by radio, laughs about it: “I used to do them in the evening, when I was tired.”

## [tit] First mistake: the forgotten square {#quadrato}

Gustavo wanted to enlarge the square beds of side $a$ by a strip of width $b$ on two sides. He wrote: “New area $=(a+b)^2=a^2+b^2$”. With $a=3$ m and $b=1$ m he ordered soil for $9+1=10$ square metres per bed, while the true area was $16$.

The square of a binomial contains the double product: $(a+b)^2=a^2+2ab+b^2$. The two rectangles $a$ by $b$ along the sides are precisely the part of the extension that Gustavo was forgetting, and 6 square metres were missing for each bed. The mistake is plausible because in a product, $(ab)^2=a^2b^2$, the power really is distributed over the factors; over a sum it is not. A check with small numbers would have revealed it at once: $(1+1)^2=4$, while Gustavo’s rule would give 2.

## [tit] Second mistake: the cancelled addends {#addendi}

To work out the ratio between two water consumptions, Gustavo wrote:
$$\frac{x+3}{x}=3.$$
He had “cancelled” the $x$ in the numerator with the one in the denominator. Yet the $x$ in the numerator is an addend, and cancelling is possible only between factors that multiply the whole numerator and the whole denominator. The correct rewriting divides each addend by the denominator:
$$\frac{x+3}{x}=\frac xx+\frac3x=1+\frac3x\qquad(x\neq0).$$
With $x=6$ the ratio is 1.5 instead of 3. One example is enough to unmask the illegitimate cancellation: $\frac{2+3}{2}=2.5$, while Gustavo’s rule would give 3.

## [tit] Third mistake: the vanishing point {#dominio}

A formula for the flow rate of the pumps contained the fraction $\frac{x^2-4}{x-2}$. Gustavo simplified it correctly:
$$\frac{x^2-4}{x-2}=\frac{(x-2)(x+2)}{x-2}=x+2,$$
and then used it with $x=2$, obtaining 4. The trouble is that for $x=2$ the starting fraction has no value, because the denominator and the numerator are zero together, and $0/0$ is not a number. The simplification holds only for $x\neq2$, and that condition should have been written beside the result:
$$\frac{x^2-4}{x-2}=x+2\qquad(x\neq2).$$
The domain of an algebraic fraction is determined before simplifying, and stays the same afterwards. In Gustavo’s case the value $x=2$ corresponded to a pump at rest, a situation in which the flow formula lost its meaning, and his 4 was a number with no physical counterpart.

## [tit] Fourth mistake: the sign in front of the bracket {#segno}

For the water balance Gustavo wrote: “There remain $20-(x-5)=20-x-5=15-x$ cubic metres”. The minus sign in front of the bracket changes the sign of all the terms inside it, including the second:
$$20-(x-5)=20-x+5=25-x.$$
The mistake was worth 10 cubic metres in every calculation. It is the most common algebraic mistake of all, and it is prevented by a mechanical rule: before removing a bracket preceded by a minus, rewrite every term with its sign changed, and only then collect like terms.

## [tit] Fifth mistake: the exponents {#esponenti}

The last page concerns the volume of the cubic tanks. Gustavo worked out the volume of a tank of side $x^2$, writing $(x^2)^3=x^5$, and the product $x^2\cdot x^3=x^6$. The two rules have been swapped. In a product of powers with the same base the exponents are added: $x^2\cdot x^3=x^5$, because $2+3$ factors are counted. In a power of a power the exponents are multiplied: $(x^2)^3=x^2\cdot x^2\cdot x^2=x^6$. Writing the factors out in full, as Ludovica does on the board, is the safest check when memory falters.

## Where the errors come from {#origine}

Ludovica asks the class why these very mistakes are so frequent, even among those who know the rules. Lucilla suggests an explanation: each of them comes from a true rule, applied outside its field. The power of a product is distributed over the factors, $(ab)^2=a^2b^2$, and the hand applies it to the sum as well. Cancelling factors is legitimate, and the eye extends it to addends. The simplification of $x-2$ is correct, and the mind forgets the condition that came with it. The minus in front of a number is handled without thinking, and the one in front of a bracket is treated in the same way.

For this reason the best defence consists in remembering where each rule comes from, more than in a list of prohibitions. Those who know that the square of a binomial is the area of a square with a border do not forget the two rectangles of the border; those who know that simplifying means dividing numerator and denominator by the same number do not divide just one piece of the numerator. Gustavo, listening by radio, adds his personal rule: a sum done in the evening is checked again in the morning, with a convenient number and a rested mind.

## What remains {#bilancio}

Ludovica sums up the five corrections on the inside of the notebook’s cover. The square of a sum has the double product. Factors are cancelled, addends never. The domain of a fraction is written before simplifying and stays valid afterwards. The minus in front of a bracket changes all the signs. In a product the exponents are added, in a power of a power they are multiplied. Each of these mistakes is discovered by substituting a convenient number different from 0 and from 1, and Gustavo, having heard the list, promises to adopt the check at the workshop too.

## Check questions {#controllo}

::: esercizio [blocco] To simplify or not [base]
Which of these simplifications are correct? (a) $\frac{2x+6}{2}=x+3$; (b) $\frac{x+5}{x+2}=\frac52$; (c) $\frac{x^2-x}{x}=x-1$.
>>> soluzione
(a) is correct: the 2 is a factor common to the whole numerator, $2(x+3)$. (b) is wrong: $x$ is an addend, and for example with $x=1$ the fraction equals 2 instead of 2.5. (c) is correct provided that we add $x\neq0$: the numerator is $x(x-1)$, and the $x$ is a factor; without the condition, the result would give the fraction the value $-1$ at a point where it is undefined.
:::

::: esercizio [blocco] The sign and the square [base]
Simplify $(x+2)^2-(x^2-4)$ and check the result with $x=3$.
>>> soluzione
$(x+2)^2=x^2+4x+4$; removing the bracket with the signs changed, $x^2+4x+4-x^2+4=4x+8$. With $x=3$: on the left $25-5=20$, on the right $12+8=20$. Anyone who forgets the double product obtains 8, and anyone who forgets to change the sign of the 4 obtains $4x$.
:::

::: esercizio [blocco] Powers and products [base]
Simplify $\dfrac{(x^2)^3\cdot x}{x^4}$, stating the domain.
>>> soluzione
$(x^2)^3=x^6$, because in a power of a power the exponents are multiplied; $x^6\cdot x=x^7$, because in a product they are added; $x^7:x^4=x^3$, with $x\neq0$, because the denominator cannot be zero. Anyone who writes $(x^2)^3=x^5$ obtains $x^2$, and anyone who forgets the domain gives the fraction a value at zero, where it is undefined.
:::
