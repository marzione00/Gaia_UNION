---
id: m05
titolo: The tie rods of the Tose mine
sottotitolo: A laboratory on the square frames that support the galleries, closed by diagonal tie rods cut to multiples of ten centimetres; the measurement of the deviation between tie rod and diagonal, the convergents of the square root of two, the sign of the norm that says whether the tie rod is long or short and the identity that calculates the deviation with a division
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:miniera
concetti: continued fractions and convergents; Pell's equation and descent; quadratic fields and norm
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraphs “Una frazione che contiene la propria coda”, “Una quasi uguaglianza diventa un’equazione esatta” and “Abitare un campo quadratico”; the kit of frames and the measurements are invented
---
## Square frames and diagonal tie rods {#telai}

In the Tose mine four people extract copper and iron ore, which a rover takes to the colony {{colonia}}, 2.3 kilometres away. With a gravity 1.20 times that of the Earth, every tonne of rock above the galleries presses more than on Earth, and the galleries are supported by square steel frames. Fausto Caporaso, who directs the mine, explains to Ermelinda Saporiti’s class that a square frame on its own is easily deformed into a rhombus, and that a tie rod along one diagonal is enough to lock it.

The mine’s store uses a modular kit: all the bars are cut to multiples of ten centimetres, so that they can be exchanged between one site and another. The sides of the frames are therefore multiples of a decimetre, and so are the tie rods. But the diagonal of a square of side $q$ decimetres measures $q\sqrt2$ decimetres, never a whole number. Fausto asks the class to choose, for every frame, the most suitable whole tie rod, and to measure how far it is from the diagonal.

## The materials and the method {#metodo}

On the bench of the mine’s laboratory there are four frames, with sides of 1, 5, 12 and 29 decimetres, mounted on a jig that keeps the angles right with a precision of a tenth of a millimetre over a metre. The tie rods available measure 1, 7, 17 and 41 decimetres. For every frame the tie rod is laid along the diagonal, with one end fixed at a vertex. If the tie rod is short, the distance between its free end and the opposite vertex is measured with feeler gauges; if it is long, we measure how far the end sticks out beyond the vertex. Every measurement is repeated three times, and the estimated uncertainty is two tenths of a millimetre.

Kesiro asks why precisely those lengths. Ermelinda answers that they are numerators and denominators of the convergents of the square root of two, $1/1$, $7/5$, $17/12$ and $41/29$, and that the laboratory serves to see whether the theory predicts the deviations to a tenth of a millimetre.

## The measurements {#misure}

The class notes the measurements; a negative deviation indicates a short tie rod, a positive one a tie rod that sticks out.

| side of the frame (dm) | 1 | 5 | 12 | 29 |
|---|---|---|---|---|
| tie rod (dm) | 1 | 7 | 17 | 41 |
| calculated diagonal (mm) | 141.42 | 707.11 | 1697.06 | 4101.22 |
| predicted deviation (mm) | −41.42 | −7.11 | +2.94 | −1.22 |
| measured deviation (mm) | −41.3 | −7.2 | +2.8 | −1.3 |

The first frame serves only for comparison: a tie rod as long as the side is entirely unsuitable. In the other three the deviation goes down from seven millimetres to little more than one, while the frame becomes larger. The measurements coincide with the predictions within the uncertainty. Fausto comments that a tie rod short by one millimetre is recovered with a shim under the bolt, while a tie rod that sticks out by three millimetres makes it necessary to force the frame, and the forcing deforms it.

## The sign of the norm {#segno}

Ermelinda asks the class to work out, for every pair of tie rod $p$ and side $q$, the quantity $p^2-2q^2$. For $(1,1)$ it is $-1$, for $(7,5)$ it is $49-50=-1$, for $(17,12)$ it is $289-288=1$, for $(41,29)$ it is $1681-1682=-1$. It is the norm of $p+q\sqrt2$ in the field $\mathbb Q(\sqrt2)$, and it is always $\pm1$. The sign coincides with the sign of the deviation measured: with norm $-1$ we have $p^2<2q^2$, that is $p<q\sqrt2$, and the tie rod is short; with norm $+1$ the tie rod sticks out. The pair $(17,12)$ is a solution of Pell’s equation $x^2-2y^2=1$, and the next solution, $(99,70)$, would require a frame of seven metres.

Kesiro notes that the convergents alternate: short, short, long, short. Ermelinda points out to him that the convergent $3/2$, with norm $9-8=1$, is missing from the table: a 2-decimetre frame with a 3-decimetre tie rod would stick out by more than 17 millimetres. With that frame the complete sequence would be short, long, short, long, short, as the change of sign of the norm at every step predicts.

## A division in place of the root {#identita}

The predicted deviation was calculated with the square root of two up to the fifth decimal place. Ermelinda shows a way that avoids the root. Since $(p-q\sqrt2)(p+q\sqrt2)=p^2-2q^2=\pm1$, the deviation in decimetres is
$$|p-q\sqrt2|=\frac{1}{p+q\sqrt2},$$
and the denominator is about $2p$. In millimetres, the deviation is about $100/(2p)$, that is $50/p$. For the 7-decimetre tie rod we obtain about 7.1 millimetres, for the 17 one about 2.9, for the 41 one about 1.2. A division is enough to predict the deviation, and it shows that the deviation decreases like the inverse of the length of the tie rod: doubling the tie rod halves the deviation, provided that a convergent is chosen.

Fausto tries with a tie rod taken at random, 30 decimetres for a frame of 21: $30^2-2\cdot21^2=900-882=18$. The norm is 18, and the deviation is $18/(30+21\sqrt2)\approx0.30$ decimetres, that is about 30 millimetres. The same identity works for every pair, and explains why the convergents are special: their norm is the smallest possible, 1 in absolute value, while a pair taken at random has a larger norm and a deviation in proportion.

## What decides the choice {#scelta}

The class compares the deviations with other effects. Steel expands by about twelve millionths of its length for every degree of temperature: a 4.1-metre tie rod, heated by ten degrees, grows longer by about half a millimetre. For the 29-decimetre frame the deviation of 1.2 millimetres and the expansion are of the same order, and Fausto decides to mount those tie rods in the deepest galleries, where the temperature is stable. For the 12-decimetre frame, with a tie rod that sticks out by almost three millimetres, the class proposes turning the tie rod on an eccentric pin that recovers a few millimetres, or accepting a 5-decimetre frame with the short tie rod and a shim.

Kesiro observes that for a 10-decimetre frame, the most common in the narrow galleries, no whole tie rod is good: the diagonal is 14.14 decimetres, and the tie rods of 14 and 15 decimetres are wrong by 14 and by 86 millimetres. The convergents say which sides of the frame it is best to choose, if a whole tie rod is wanted.

## What remains {#bilancio}

The laboratory has shown three things. The convergents of the square root of two give whole tie rods with deviations of a few millimetres, which can be measured and which coincide with the theory. The sign of the norm $p^2-2q^2$ says in advance whether the tie rod will be short or long. And the identity $|p-q\sqrt2|=1/(p+q\sqrt2)$ turns the calculation of a deviation into a division, without extracting roots, and explains why no pair of integers does better than a convergent with tie rods of similar length.

## Check questions {#controllo}

::: esercizio The next frame [base]
With a frame of 70 decimetres and a tie rod of 99, by how much does the tie rod stick out or fall short? Use the identity of the norm.
>>> soluzione
$99^2-2\cdot70^2=1$, so the tie rod sticks out by $1/(99+70\sqrt2)\approx1/198$ decimetres, about 0.5 millimetres.
:::

::: esercizio Any tie rod [medio]
For a frame of 8 decimetres, compare the tie rods of 11 and 12 decimetres by working out the norm and the deviation.
>>> soluzione
$11^2-2\cdot64=-7$ and $12^2-128=16$. The deviations are $7/(11+8\sqrt2)\approx0.31$ dm and $16/(12+8\sqrt2)\approx0.69$ dm: the first tie rod is short by about 31 mm, the second sticks out by about 69 mm.
:::

::: esercizio The sign from the recurrence [medio]
Explain why, going from a convergent $p/q$ to the next $(p+2q)/(p+q)$, the tie rod goes from short to long or vice versa.
>>> soluzione
$(p+2q)^2-2(p+q)^2=-(p^2-2q^2)$: the norm changes sign, and with it the sign of $p-q\sqrt2$, that is the position of the tie rod with respect to the diagonal.
:::
