---
id: m04
titolo: Tiles in the flower bed
sottotitolo: [sottotitolo] Guided analogy with the rectangular beds of one of the colony’s greenhouses, paved with tiles of three shapes, to see multiplications and factorisations of polynomials as rectangles to be filled and to understand where the picture of the tiles stops working
tipo: analogia
livello: base
minuti: 25
luogo: sito:serre
concetti: distributive property; quadratic trinomial; common factoring and factoring by grouping; identity and checking by expansion
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs “Distributivity generates products” and “Factorising: reading distributivity backwards”; unit “Algebra” of the guided path
---
## [tit] The beds of the Domus vitreae Tento {#aiuole}

In the Domus vitreae Tento seven growers produce the food of {{colonia}}. The star, of type F, gives at this distance a little more energy than the Earth receives from the Sun, and the greenhouses work without lamps; a year on this planet lasts more than three Earth years, and the crops follow very long seasons. Marisa Odescalchi, who coordinates the greenhouses, is remaking the paths between the beds with stone tiles cut from the deposits of the lagoon. The tiles come in three shapes: large squares of side $x$, which she calls “big squares”; long rectangles with sides $x$ and 1, which she calls “strips”; small squares of side 1, which she calls “little squares”. The side $x$ does not correspond to a whole number of little squares; the tiles were cut from the same slab, and Marisa chose $x$ so that the strips fit along the big squares.

Ludovica Braghieri takes her class there, because those tiles are a perfect model for algebra. The area of a big square is $x^2$, that of a strip $x$, that of a little square 1.

## [tit] Where the picture works {#funziona}

An arrangement of tiles represents a polynomial. Two big squares, five strips and three little squares represent $2x^2+5x+3$. Adding two polynomials means putting the tiles together, and like monomials are tiles of the same shape: $3x+2x=5x$ is the union of three strips and two strips.

Multiplication becomes a rectangle. To work out $(x+2)(x+3)$, Lucilla Arcangeli lays along one side a big square and two little squares next to it, which measure $x+2$, and along the other side a big square and three little squares, which measure $x+3$. Then she fills the rectangle: a big square in the corner, two rows of strips on one side and three on the other, and a block of six little squares in the opposite corner. Counting the tiles she obtains one big square, five strips and six little squares, that is
$$(x+2)(x+3)=x^2+5x+6.$$
Every tile of the rectangle corresponds to one of the partial products of the distributive property: the big square to $x\cdot x$, the strips to $x\cdot3$ and $2\cdot x$, the little squares to $2\cdot3$. The rule “every term by every term” becomes “every piece of one side meets every piece of the other”.

Factorising is the reverse game. Marisa hands over a pile of tiles, for example one big square, seven strips and ten little squares, and asks for all of them to be arranged in a rectangle without gaps. After a few attempts Lucilla finds the arrangement: two rows of strips on one side, five on the other, and a two by five block of little squares in the corner. The sides measure $x+2$ and $x+5$:
$$x^2+7x+10=(x+2)(x+5).$$
The game makes the rule of sum and product visible: the two numbers we are looking for are the dimensions of the block of little squares, which must contain 10 tiles, and their sum gives the number of strips, 7. A pile of one big square, four strips and five little squares, by contrast, resists every attempt: with five little squares the only possible block is one by five, which would require six strips. The trinomial $x^2+4x+5$ cannot be factorised with integers.

Taking out a common factor has its picture too. Three strips and six little squares, that is $3x+6$, can be arranged in a rectangle of height 3 and length $x+2$: it is $3(x+2)$. The common factor is the side shared by the pieces.

## [tit] Where the picture stops working {#limiti}

Ludovica asks the class to look for the limits of the model, as one does with every analogy.

The first concerns signs. A tile always has a positive area, and the polynomial $x^2-4$ cannot be built by putting tiles together. Some teachers use tiles of a second colour that count as negative areas, and that cancel out with an equal tile of the normal colour. The device works for calculations, but the figure stops being a real area: a rectangle with negative tiles cannot be paved. For polynomials with mixed signs the picture becomes a bookkeeping rule more than a drawing.

The second concerns the degree. The tiles are flat, and represent polynomials of the second degree well. The third degree would need solid blocks, cubes of side $x$, beams with a cross-section of $x$ by $x$, and so on: a tank at the station could be built in this way, but a garden could not. For the fourth degree there is no picture in the space we live in, and the distributive property remains the only guide.

The third concerns measurements. The side $x$ of the tiles is one precise number, chosen by Marisa. The model shows that the equality holds for that measurement, and for any other positive measurement that could be chosen by cutting the tiles differently. It says nothing for $x$ negative or zero, where a big square would have a meaningless side. The identity $(x+2)(x+3)=x^2+5x+6$, however, holds for every real number, and this is proved with the distributive property, which holds for all numbers. The figure convinces; the proof guarantees.

The fourth concerns the coefficients. Whole tiles can represent only positive integer coefficients. A polynomial such as $x^2+\tfrac12x$ would require half a strip, and $x^2+\sqrt2\,x$ a strip of irrational length. Algebra works with coefficients of any kind, and the tiles show only a small part of them.

## [tit] From the tiles to the board {#lavagna}

Back in the classroom, Ludovica asks the class to pass from the tiles to the symbols, because the reverse passage, from symbols to tiles, soon stops working. The rectangle with sides $2x+1$ and $3x+2$ would require six big squares, seven strips and two little squares, and arranging them is still possible. The rectangle with sides $5x+4$ and $7x+3$ would require thirty-five big squares, forty-three strips and twelve little squares: nobody would build it in a greenhouse, but the expansion with the distributive property takes four products and one sum, $35x^2+15x+28x+12=35x^2+43x+12$.

Lucilla remarks that the tiles have taught her one thing above all: why the product of two binomials has four pieces. Once the reason is understood, the rule remains even when the figure becomes unmanageable. Ludovica nods: a concrete model serves to build the meaning of a rule, and is then put aside, like the scaffolding of a finished jetty. Marisa, who has come to the classroom to take her tiles back, offers to leave a box of them to the school for the younger children.

## What remains {#bilancio}

The tiles make three facts concrete: like monomials are pieces of the same shape, the product of two polynomials is a rectangle in which every piece of one side meets every piece of the other, factorising is the search for a rectangle that uses all the pieces. The model stops working with negative signs, with degrees above the second, with non-positive values of the letter and with non-integer coefficients. Marisa finishes the path with a rectangle of $(x+3)(x+4)$ tiles, and leaves in a corner, for visitors, the impossible pile of one big square, four strips and five little squares.

## Check questions {#controllo}

::: esercizio [blocco] The rectangle of tiles [base]
Can a rectangle be formed with one big square, eight strips and fifteen little squares? If so, what are its sides, and which factorisation is obtained?
>>> soluzione
Yes. The block of little squares must contain 15 tiles, and its dimensions must add up to 8, that is the number of strips: we need 3 and 5. The sides are $x+3$ and $x+5$, and $x^2+8x+15=(x+3)(x+5)$. The pair 1 and 15 also gives a product of 15, but it would require sixteen strips, and so it does not work.
:::

::: esercizio [blocco] Two big squares [base]
Draw, or describe in words, the rectangle that represents $(2x+1)(x+3)$, and count the tiles.
>>> soluzione
One side contains two big squares and one little square, the other one big square and three little squares. The rectangle contains two big squares, $2\cdot3+1\cdot1=7$ strips and three little squares: $2x^2+7x+3$. Anyone who counts only six strips has forgotten the one produced by the little square of the first side with the big square of the second.
:::

::: esercizio [blocco] The square with the tiles [base]
How many tiles of each type are needed to build the square of side $x+3$? Which special product do we find again?
>>> soluzione
The square contains one big square in the corner, two rows of three strips each, that is six strips, and a three by three block of little squares, that is nine little squares: $x^2+6x+9$. It is the square of a binomial, $(x+3)^2=x^2+2\cdot3x+9$: the two rows of strips are the double product, which anyone who writes $x^2+9$ forgets, leaving two gaps along the sides of the square.
:::
