---
id: m06
titolo: The pegs in the Alnor crater
sottotitolo: An estimate of the number of pegs of a square grid that fall inside the circular rim of a crater, with the area of the circle and a band of error; then the pegs at the same distance from the centre counted with the Gaussian integers, the mean that approaches pi and the distances that never appear in the grid
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: sums of two squares; Gaussian integers and units; unique factorisation and Wilson's theorem
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraphs “Norma, divisibilità e quattro unità”, “Dalla divisione alla fattorizzazione” and “Quali interi sono somme di due quadrati”; the survey of the crater is invented
---
## A grid on the bottom {#griglia}

The Alnor crater is 53 metres wide and 5 deep, with a rim that is still sharp, the sign of a recent impact. A body that arrives from far away strikes the planet at least at the escape velocity, 13.4 kilometres per second, and carries an energy of about 89 megajoules for every kilogram; since an impact digs a cavity about twenty times as wide as the body, the one that dug Alnor measured a little less than three metres. Along the rim metallic splinters of iron and nickel can still be gathered.

Wanda Ricchiuti wants to measure the depth of the crater at many points to reconstruct its shape, and decides to plant a peg at every point of a square grid with a step of one metre, with one peg at the centre of the crater. Before leaving the colony {{colonia}} she needs to know how many pegs to take. She asks Ermelinda Saporiti’s class for an estimate: how many points of the grid fall inside the circle of the rim, with a radius of 26.5 metres?

## How many pegs inside the rim {#conteggio}

Kesiro proposes a quick argument. Every peg can be thought of as the centre of a little square of one square metre, and the little squares cover the plane without overlapping. The number of pegs inside the circle should therefore be close to the area of the circle in square metres:
$$\pi\cdot26.5^2\approx2206.$$
Ermelinda asks how far this estimate can be trusted. The error comes from the little squares cut by the rim: some have their centre inside the circle and stick out, others have their centre outside and a part inside. A little square has diagonal $\sqrt2$, so every point of it is at most $\sqrt2/2\approx0.71$ metres from the centre of the little square.

A range follows. All the little squares of the inner pegs lie inside the circle of radius $26.5+0.71$, and all the little squares that touch the circle of radius $26.5-0.71$ have their centre inside the rim. The number of pegs is therefore between
$$\pi\cdot25.79^2\approx2090\qquad\text{and}\qquad\pi\cdot27.21^2\approx2326.$$
The width of the range is about the length of the circumference multiplied by $\sqrt2$, a little more than 230 pegs, that is about ten per cent of the total. The exact count, made by a program that tries all the pairs of integers $(a,b)$ with $a^2+b^2\le702$, gives 2217 pegs: the estimate by area is wrong by 11, much less than the range allows. Wanda decides to take 2300 of them.

Kesiro asks why the true error is so small. Ermelinda explains that along the rim excesses and defects largely compensate each other, and that the problem of estimating this error precisely, for larger and larger circles, bears the name of Gauss and is still open. The range obtained with the diagonal of the little square is coarse; it does, however, guarantee the result without any computer calculation.

## Pegs at the same distance {#cerchi}

To reconstruct the shape of the crater, which is almost symmetrical about the centre, Wanda wants to compare the depths of the pegs that are at the same distance from the centre. A peg in position $(a,b)$ is $\sqrt{a^2+b^2}$ metres from the centre, that is the root of the norm of the Gaussian integer $a+bi$. The pegs at distance $\sqrt n$ are the Gaussian integers of norm $n$.

For $n=25$ the class finds 12 pegs: the four on the axes, $(\pm5,0)$ and $(0,\pm5)$, and the eight like $(3,4)$, $(4,3)$ with all the signs. For $n=65$ it finds 16 of them, because $65=4^2+7^2=8^2+1^2$, and every pair gives eight pegs with exchanges and signs. Ermelinda links the count to factorisation. In $\mathbb Z[i]$ we have $5=(2+i)(2-i)$ and $13=(3+2i)(3-2i)$, and a Gaussian integer of norm 65 is obtained by choosing a factor of 5 and one of 13, then multiplying by one of the four units. The choices are $2\cdot2\cdot4=16$. Unique factorisation guarantees that there are no other ways.

There is also a formula, due to Jacobi: the number of pairs with $a^2+b^2=n$ is four times the difference between the number of the divisors of $n$ of the form $4k+1$ and that of the divisors of the form $4k+3$. For 65 the divisors 1, 5, 13 and 65 are all of the first form, and we obtain $4\cdot4=16$. For 325, which has the divisors 1, 5, 13, 25, 65 and 325, we obtain 24 pegs; for 21, with the divisors 1, 3, 7 and 21, we obtain $4\cdot(2-2)=0$.

## A mean that approaches pi {#media}

Kesiro notes that some circles contain many pegs and others none. Ermelinda asks for the mean. Leaving out the central peg, the 2216 pegs are distributed over the 702 possible norms from 1 to 702, and the mean is
$$\frac{2216}{702}\approx3.16.$$
The coincidence with $\pi$ has a simple reason: the number of pegs with norm up to $N$ is about the area $\pi N$ of the circle of radius $\sqrt N$, and dividing by $N$ leaves $\pi$. The count of the pegs in the crater is therefore also an experimental measurement of pi, with an error of a few hundredths.

The mean, however, hides a very irregular distribution. The norms that really appear are few: between 1 and 702 only 240 integers are sums of two squares, counting the perfect squares too, about a third. Between 1 and 100 there are 43 of them, between 1 and 1000 there are 330. The proportion goes down slowly as the numbers grow, because a large integer has more occasions to contain a prime of the form $4k+3$ with an odd exponent. On every circle actually occupied, therefore, the pegs are on average more than nine.

## Distances that do not appear {#mancanti}

Wanda asks finally whether the depths can be compared between pegs at distance $\sqrt{702}$ from the centre, just inside the rim. The class applies the criterion of two squares: $702=2\cdot3^3\cdot13$ contains the prime 3 with an odd exponent, and no peg of the grid is at that distance. The same goes for 700, which contains 7 with exponent one. Instead $697=17\cdot41$ and $689=13\cdot53$ are products of primes of the form $4k+1$, and their circles contain 16 pegs each. Wanda chooses for the comparisons the most crowded circles, such as those of norm 325 and 625, which contain respectively 24 and 20 pegs.

## What remains {#bilancio}

The area of the circle estimates the number of points of the grid with an error that a band as wide as the diagonal of a little square keeps under control, and in practice the error is much smaller. The points at the same distance from the centre are the Gaussian integers of the same norm, and unique factorisation counts them; their mean tends to pi, while the single distances are crowded or missing according to the primes of the form $4k+3$.

## Check questions {#controllo}

::: esercizio An estimate for a smaller crater [base]
Estimate how many points of a grid with a step of one metre fall in a circle with a radius of 10 metres, and give the range obtained with the diagonal of the little square.
>>> soluzione
The area is $\pi\cdot100\approx314$. The range goes from $\pi\cdot9.29^2\approx271$ to $\pi\cdot10.71^2\approx360$. The exact count gives 317.
:::

::: esercizio Pegs on the circle of norm 50 [medio]
How many points of the grid have $a^2+b^2=50$? Check with Jacobi’s formula.
>>> soluzione
$50=1+49=25+25$. The pair $(1,7)$ gives eight points with exchanges and signs, the pair $(5,5)$ gives four: 12 in all. The divisors of 50 are 1, 2, 5, 10, 25 and 50; the odd ones, 1, 5 and 25, are all of the form $4k+1$, and $4\cdot3=12$.
:::

::: esercizio An empty circle [medio]
Explain why no point of the grid is at distance $\sqrt{147}$ from the origin.
>>> soluzione
$147=3\cdot7^2$ contains the prime 3, of the form $4k+3$, with an odd exponent. By the criterion of two squares 147 is not a sum of two squares.
:::
